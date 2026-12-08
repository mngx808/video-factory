#!/usr/bin/env python3
"""
Reusable Gemini API Key Rotator with 4-Tier Model+Voice TTS Fallback Chain
(stdlib-only, zero pip installs).

Loads keys from ~/.secrets/gemini_keys.json, rotates automatically across healthy
keys on HTTP 429 / quota / transient 5xx errors (with per-model cooldown tracking),
and steps down through the locked 4-tier (model, voice) TTS fallback chain ONLY
after all keys exhaust the current tier's model quota.
"""
from __future__ import annotations

import hashlib
import http.client
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any, Optional, Sequence

SECRETS_DIR = Path.home() / ".secrets"
DEFAULT_KEYS_PATH = Path(os.environ.get("GEMINI_KEYS_PATH", SECRETS_DIR / "gemini_keys.json"))
DEFAULT_STATE_PATH = Path(
    os.environ.get(
        "GEMINI_ROTATOR_STATE_PATH",
        (SECRETS_DIR / "rotator_state.json") if SECRETS_DIR.exists() else Path("/tmp/rotator_state.json"),
    )
)

GEMINI_AI_STUDIO_BASE = "https://generativelanguage.googleapis.com/v1beta"
VERTEX_EXPRESS_BASE = "https://aiplatform.googleapis.com/v1beta1/publishers/google"

# Locked 4-Tier Model+Voice TTS Fallback Chain (Model-First across ALL keys on HTTP 429 before stepping down)
# Rules: natural 1.0x speed (NO ffmpeg speedup), mandatory post-TTS audio_qc_gate.py.
# Note: gemini-3.0-flash-tts and gemini-3.0-flash-lite-tts return HTTP 404 on v1beta;
# the live verified Gemini 3.x Flash/Lite TTS IDs are gemini-3.8-flash-tts & gemini-3.8-flash-lite-tts.
DEFAULT_TTS_TIER_CHAIN: tuple[tuple[str, str], ...] = (
    ("gemini-3.1-flash-tts-preview", "Charon"),
    ("gemini-2.5-flash-preview-tts", "Charon"),
    ("gemini-3.8-flash-tts", "Schedar"),
    ("gemini-3.8-flash-lite-tts", "Alnilam"),
)
DEFAULT_TTS_MODEL_CHAIN: tuple[str, ...] = tuple(m for m, _ in DEFAULT_TTS_TIER_CHAIN)
DEFAULT_TTS_VOICE_MAP: dict[str, str] = dict(DEFAULT_TTS_TIER_CHAIN)
DEFAULT_VOICE = DEFAULT_TTS_TIER_CHAIN[0][1]


class RotatorError(RuntimeError):
    """Base error raised when Gemini API call fails across keys or hits a fatal error."""


class QuotaExhaustedError(RotatorError):
    """Raised when all keys are rate-limited, cooling down, or hit transient 5xx for a model."""


class ModelNotFoundError(RotatorError):
    """Raised when the requested model returns HTTP 404."""


class NetworkError(RotatorError):
    """Raised on network/DNS errors without retrying (protects mobile data)."""


def mask_key(k: str) -> str:
    k = k.strip()
    return f"fp:{_fp(k)}" if k else "***"


def _fp(k: str) -> str:
    return hashlib.sha256(k.encode("utf-8")).hexdigest()[:12]


class GeminiKeyRotator:
    def __init__(
        self,
        keys_path: Path = DEFAULT_KEYS_PATH,
        state_path: Path = DEFAULT_STATE_PATH,
        base_url: str = GEMINI_AI_STUDIO_BASE,
        tts_model_chain: Optional[Sequence[str]] = None,
        tts_tier_chain: Optional[Sequence[tuple[str, str]]] = None,
    ) -> None:
        self.keys_path = Path(keys_path)
        self.state_path = Path(state_path)
        self.base_url = base_url.rstrip("/")
        if tts_tier_chain is not None:
            self.tts_tier_chain = tuple(
                (m.removeprefix("models/"), v) for m, v in tts_tier_chain
            )
        elif tts_model_chain is not None:
            self.tts_tier_chain = tuple(
                (
                    m.removeprefix("models/"),
                    DEFAULT_TTS_VOICE_MAP.get(m.removeprefix("models/"), DEFAULT_VOICE),
                )
                for m in tts_model_chain
            )
        else:
            self.tts_tier_chain = DEFAULT_TTS_TIER_CHAIN
        self.tts_model_chain = tuple(m for m, _ in self.tts_tier_chain)
        self.tts_voice_map = dict(self.tts_tier_chain)
        self.keys = self._load_keys()
        self.state = self._load_state()

    def _load_keys(self) -> list[dict[str, Any]]:
        items: list[Any] = []
        if self.keys_path.is_file():
            raw = json.loads(self.keys_path.read_text(encoding="utf-8"))
            items = raw.get("keys", []) if isinstance(raw, dict) else raw
        else:
            # Fallback to environment variables (e.g., GitHub Actions GEMINI_KEY_1..N)
            for idx in range(1, 11):
                val = os.environ.get(f"GEMINI_KEY_{idx}", "").strip()
                if val:
                    items.append({"name": f"GEMINI_KEY_{idx}", "key": val, "enabled": True})
            single = os.environ.get("GEMINI_API_KEY", "").strip()
            if single:
                items.append({"name": "GEMINI_API_KEY", "key": single, "enabled": True})
            if not items:
                raise RotatorError(
                    f"Keys file not found ({self.keys_path}) and no GEMINI_KEY_1..N env vars set"
                )
        out: list[dict[str, Any]] = []
        seen: set[str] = set()
        for idx, item in enumerate(items, start=1):
            if isinstance(item, str) and item.strip():
                k = item.strip()
                entry = {"name": f"key_{idx}", "key": k, "enabled": True}
            elif isinstance(item, dict) and str(item.get("key", "")).strip():
                k = str(item["key"]).strip()
                entry = {
                    "name": str(item.get("name") or f"key_{idx}"),
                    "key": k,
                    "enabled": bool(item.get("enabled", True)),
                }
            else:
                continue
            if k in seen or not entry["enabled"]:
                continue
            seen.add(k)
            entry["fp"] = _fp(k)
            out.append(entry)
        if not out:
            raise RotatorError(f"No enabled keys found in {self.keys_path}")
        return out

    def _load_state(self) -> dict[str, Any]:
        if self.state_path.is_file():
            try:
                data = json.loads(self.state_path.read_text(encoding="utf-8"))
                if isinstance(data, dict):
                    data.setdefault("next_index", 0)
                    data.setdefault("cooldowns", {})
                    return data
            except (json.JSONDecodeError, OSError):
                pass
        return {"next_index": 0, "cooldowns": {}}

    def _save_state(self) -> None:
        self.state_path.parent.mkdir(parents=True, exist_ok=True)
        tmp = self.state_path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.state, indent=2) + "\n", encoding="utf-8")
        try:
            os.chmod(tmp, 0o600)
        except OSError:
            pass
        tmp.replace(self.state_path)

    def _cd_key(self, fp: str, scope: str = "global") -> str:
        return f"{scope}:{fp}"

    def _ordered_candidates(self, scope: str = "global") -> list[tuple[int, dict[str, Any]]]:
        now = time.time()
        n = len(self.keys)
        start = int(self.state.get("next_index", 0)) % n
        ready: list[tuple[int, dict[str, Any]]] = []
        for off in range(n):
            idx = (start + off) % n
            entry = self.keys[idx]
            until = float(self.state.get("cooldowns", {}).get(self._cd_key(entry["fp"], scope), 0.0))
            if until <= now:
                ready.append((idx, entry))
        return ready

    def ready_count(self, scope: str = "global") -> int:
        return len(self._ordered_candidates(scope=scope))

    def request_json(
        self,
        path: str,
        payload: Optional[dict[str, Any]] = None,
        method: Optional[str] = None,
        query_params: Optional[dict[str, str]] = None,
        timeout: int = 90,
        key_in_query: bool = False,
        scope: str = "global",
        ci_network_retries: Optional[int] = None,
    ) -> tuple[dict[str, Any], str]:
        """Execute a Gemini REST request, rotating to the next key on HTTP 429/quota/5xx."""
        if ci_network_retries is None:
            try:
                max_net_retries = max(0, int(os.environ.get("GEMINI_CI_NETWORK_RETRIES", "0")))
            except ValueError:
                max_net_retries = 0
        else:
            max_net_retries = max(0, int(ci_network_retries))
        net_failures = 0

        candidates = self._ordered_candidates(scope=scope)
        if not candidates:
            now = time.time()
            prefix = f"{scope}:"
            waits = [
                max(0.0, float(v) - now)
                for k, v in self.state.get("cooldowns", {}).items()
                if k.startswith(prefix) and float(v) > now
            ]
            min_w = int(min(waits)) if waits else 60
            raise QuotaExhaustedError(
                f"All keys cooling down for '{scope}'. Earliest retry in ~{min_w}s."
            )

        http_method = method or ("POST" if payload is not None else "GET")
        body = json.dumps(payload).encode("utf-8") if payload is not None else None
        errors: list[str] = []

        for idx, entry in candidates:
            params = dict(query_params or {})
            headers: dict[str, str] = {}
            if key_in_query:
                params["key"] = entry["key"]
            else:
                headers["x-goog-api-key"] = entry["key"]
            if body is not None:
                headers["Content-Type"] = "application/json"

            qs = f"?{urllib.parse.urlencode(params)}" if params else ""
            url = f"{self.base_url}/{path.lstrip('/')}{qs}"
            req = urllib.request.Request(url=url, data=body, headers=headers, method=http_method)

            try:
                with urllib.request.urlopen(req, timeout=timeout) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                    self.state["next_index"] = (idx + 1) % len(self.keys)
                    self.state.setdefault("cooldowns", {}).pop(self._cd_key(entry["fp"], scope), None)
                    self._save_state()
                    return data, entry["name"]
            except urllib.error.HTTPError as e:
                err_txt = ""
                try:
                    err_txt = e.read().decode("utf-8", errors="replace")
                except Exception:
                    err_txt = str(e)
                short_err = " ".join(err_txt.split())[:240]
                errors.append(f"{entry['name']}(fp:{entry['fp']}) HTTP {e.code}: {short_err}")
                if e.code in (429, 500, 502, 503, 504):
                    now = time.time()
                    cd = 65.0 if e.code == 429 else 20.0
                    retry_after = e.headers.get("Retry-After") if e.headers else None
                    if retry_after:
                        try:
                            cd = max(cd, min(float(retry_after), 300.0))
                        except ValueError:
                            pass
                    if e.code == 429 and any(
                        t in err_txt.upper()
                        for t in (
                            "PERDAY",
                            "PER_DAY",
                            "DAILY",
                            "RPD",
                            "PER_MODEL_PER_DAY",
                            "REQUESTSPERDAY",
                        )
                    ):
                        cd = 3600.0 * 6
                    self.state.setdefault("cooldowns", {})[self._cd_key(entry["fp"], scope)] = now + cd
                    self.state["next_index"] = (idx + 1) % len(self.keys)
                    self._save_state()
                    continue
                if e.code == 404:
                    raise ModelNotFoundError(
                        f"HTTP 404 on {entry['name']} ({url.split('?')[0]}): {short_err}"
                    ) from e
                # Non-quota error (e.g. 400/401/403): raise immediately so caller sees exact reason
                raise RotatorError(
                    f"HTTP {e.code} on {entry['name']} ({url.split('?')[0]}): {short_err}"
                ) from e
            except (
                urllib.error.URLError,
                TimeoutError,
                ConnectionError,
                http.client.HTTPException,
                json.JSONDecodeError,
            ) as e:
                reason = getattr(e, "reason", e)
                if max_net_retries <= 0:
                    raise NetworkError(
                        f"Network error ({reason}) — stopped without retrying."
                    ) from e
                net_failures += 1
                errors.append(f"{entry['name']}(fp:{entry['fp']}) NET: {reason}")
                if net_failures <= max_net_retries:
                    self.state.setdefault("cooldowns", {})[
                        self._cd_key(entry["fp"], scope)
                    ] = time.time() + 20.0
                    self.state["next_index"] = (idx + 1) % len(self.keys)
                    self._save_state()
                    time.sleep(5.0)
                    continue
                raise NetworkError(
                    f"Network error ({reason}) after {net_failures} CI attempts."
                ) from e

        raise QuotaExhaustedError(
            f"All available keys exhausted for '{scope}': " + " | ".join(errors)
        )

    def list_models(self, page_size: int = 200) -> tuple[list[dict[str, Any]], str]:
        data, key_name = self.request_json(
            "models",
            method="GET",
            query_params={"pageSize": str(page_size)},
            timeout=30,
            scope="models_list",
        )
        return list(data.get("models", [])), key_name

    def generate_content(
        self,
        model: str,
        payload: dict[str, Any],
        timeout: int = 90,
        key_in_query: bool = False,
    ) -> tuple[dict[str, Any], str]:
        clean_model = model.removeprefix("models/")
        return self.request_json(
            f"models/{clean_model}:generateContent",
            payload=payload,
            method="POST",
            timeout=timeout,
            key_in_query=key_in_query,
            scope=clean_model,
        )

    def generate_content_with_fallback(
        self,
        payload: dict[str, Any],
        models: Optional[Sequence[str]] = None,
        timeout: int = 90,
        key_in_query: bool = False,
        fallback_on_404: bool = True,
    ) -> tuple[dict[str, Any], str, str]:
        """
        Execute generateContent across an ordered model fallback chain.

        For each model in `models` (defaults to the 4-model `tts_model_chain`),
        rotates through all ready keys first. Only falls back to the next model
        when all keys are exhausted/cooling down (QuotaExhaustedError) or on
        HTTP 404 (if fallback_on_404=True). Never swallows network or payload errors.

        Returns: (response_json, key_name, model_used)
        """
        chain = tuple(m.removeprefix("models/") for m in (models or self.tts_model_chain))
        if not chain:
            raise RotatorError("Model fallback chain is empty.")

        fallback_errors: list[str] = []
        for model in chain:
            try:
                data, key_name = self.generate_content(
                    model=model,
                    payload=payload,
                    timeout=timeout,
                    key_in_query=key_in_query,
                )
                return data, key_name, model
            except QuotaExhaustedError as e:
                fallback_errors.append(f"{model}: {e}")
                continue
            except ModelNotFoundError as e:
                if fallback_on_404:
                    fallback_errors.append(f"{model}: {e}")
                    continue
                raise

        raise QuotaExhaustedError(
            "All models in fallback chain exhausted: " + " || ".join(fallback_errors)
        )

    @staticmethod
    def build_tts_payload(text: str, voice: str = DEFAULT_VOICE) -> dict[str, Any]:
        return {
            "contents": [{"parts": [{"text": text}]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {
                    "voiceConfig": {
                        "prebuiltVoiceConfig": {
                            "voiceName": voice,
                        }
                    }
                },
            },
        }

    def get_voice_for_model(self, model: str) -> str:
        clean_model = model.removeprefix("models/")
        return self.tts_voice_map.get(
            clean_model, DEFAULT_TTS_VOICE_MAP.get(clean_model, DEFAULT_VOICE)
        )

    def generate_tts_with_fallback(
        self,
        text: str,
        voice: Optional[str] = None,
        models: Optional[Sequence[str]] = None,
        tiers: Optional[Sequence[tuple[str, str]]] = None,
        timeout: int = 90,
        key_in_query: bool = False,
        fallback_on_404: bool = True,
    ) -> tuple[dict[str, Any], str, str, str]:
        """
        Generate TTS audio across the locked 4-Tier Model+Voice Fallback Chain.

        For each (model, tier_voice) tier, exhausts ALL ready keys in
        ~/.secrets/gemini_keys.json (rotating on HTTP 429 / transient 5xx)
        before stepping down to the next tier with its exact paired voice.
        If `voice` is explicitly provided, it overrides the tier's default voice.

        Returns: (response_json, key_name, model_used, voice_used)
        """
        if tiers is not None:
            resolved_tiers = tuple(
                (m.removeprefix("models/"), voice or v) for m, v in tiers
            )
        elif models is not None:
            resolved_tiers = tuple(
                (m.removeprefix("models/"), voice or self.get_voice_for_model(m))
                for m in models
            )
        else:
            resolved_tiers = tuple(
                (m, voice or v) for m, v in self.tts_tier_chain
            )

        if not resolved_tiers:
            raise RotatorError("TTS tier fallback chain is empty.")

        fallback_errors: list[str] = []
        for model, tier_voice in resolved_tiers:
            payload = self.build_tts_payload(text=text, voice=tier_voice)
            try:
                data, key_name = self.generate_content(
                    model=model,
                    payload=payload,
                    timeout=timeout,
                    key_in_query=key_in_query,
                )
                return data, key_name, model, tier_voice
            except QuotaExhaustedError as e:
                fallback_errors.append(f"{model}({tier_voice}): {e}")
                continue
            except ModelNotFoundError as e:
                if fallback_on_404:
                    fallback_errors.append(f"{model}({tier_voice}): {e}")
                    continue
                raise

        raise QuotaExhaustedError(
            "All TTS tiers in fallback chain exhausted: " + " || ".join(fallback_errors)
        )


if __name__ == "__main__":
    rot = GeminiKeyRotator()
    print(f"Loaded {len(rot.keys)} key(s) from {rot.keys_path}:")
    for k in rot.keys:
        print(f"  - {k['name']}: fp:{k['fp']}")
    print("4-Tier Model+Voice TTS Fallback Chain (Model-First across ALL keys, 1.0x speed):")
    for idx, (m, v) in enumerate(rot.tts_tier_chain, start=1):
        print(f"  Tier {idx}: {m} -> Voice: {v} ({rot.ready_count(m)}/{len(rot.keys)} keys ready)")
