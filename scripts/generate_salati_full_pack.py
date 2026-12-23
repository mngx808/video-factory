#!/usr/bin/env python3
"""
Standalone generator for the full 20-sentence Salati Arabic voice pack across
3 voice profiles (60 OGG Opus clips total, stdlib + ffmpeg only).

- Loads Gemini API keys from env vars (never prints raw keys):
  1. GEMINI_API_KEYS (comma- or newline-separated)
  2. GEMINI_API_KEY
  3. GEMINI_KEY_1 .. GEMINI_KEY_10 (video-factory GitHub Secrets compatibility)
- Calls Gemini TTS model-first across all healthy keys:
  1. gemini-3.1-flash-tts-preview
  2. gemini-2.5-flash-preview-tts
- Smart 429 handling:
  - Daily quota (RPD/PERDAY/DAILY) marks (model, key) exhausted for 6h.
  - Per-minute quota (RPM) cools down (model, key) for 65s (or Retry-After).
  - If all keys across both models are only in short cooldown (<=120s),
    sleeps min_wait + 2s and retries (up to 6 wait cycles per call).
- Strict 1.0x natural speed (NO atempo speedup).
- Sentence 17 Quran stitch:
  - Downloads Maher Al-Muaiqly 001001.mp3, 074042.mp3, 074043.mp3 ONCE.
  - Does NOT apply silenceremove or trim ANY of the Quran MP3 files.
  - Decodes all segments to unified WAV (44100 Hz, mono, pcm_s16le),
    inserts clean silence gaps (0.35s / 0.25s / 0.20s / 0.35s),
    normalizes loudness cleanly, and encodes to .ogg (Opus 32kbps @ 48kHz).
- Skips any output file that already exists (> 1024 bytes) for resilient resumes.
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave
from dataclasses import dataclass
from pathlib import Path
from typing import Any

GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta"
TTS_MODELS: tuple[str, ...] = (
    "gemini-3.1-flash-tts-preview",
    "gemini-2.5-flash-preview-tts",
    "gemini-3.8-flash-tts",
    "gemini-3.8-flash-lite-tts",
)
LITERAL_TTS_MODEL_PREFIXES: tuple[str, ...] = ("gemini-3.8-",)


@dataclass(frozen=True)
class VoiceProfile:
    folder: str
    voice: str
    style_prefix: str
    description: str


VOICE_PROFILES: tuple[VoiceProfile, ...] = (
    VoiceProfile(
        folder="pack_puck_gentle",
        voice="Puck",
        style_prefix="اقرأ الجملة العربية التالية بصوت لطيف ودافئ وخفيف ومشجّع وبسرعة طبيعية سلسة، دون أي إضافات: ",
        description="Gentle, warm, light, encouraging Arabic tone",
    ),
    VoiceProfile(
        folder="pack_zephyr_soft",
        voice="Zephyr",
        style_prefix="اقرأ الجملة العربية التالية بصوت ناعم وهادئ وعذب وبسرعة طبيعية سلسة، دون أي إضافات: ",
        description="Soft, calm, sweet Arabic tone",
    ),
    VoiceProfile(
        folder="pack_puck_calm",
        voice="Puck",
        style_prefix="اقرأ الجملة العربية التالية بصوت واضح وهادئ وعميق وصادق ومتزن وبسرعة طبيعية سلسة، دون أي إضافات: ",
        description="Clear, calm, deep, sincere and composed Arabic tone",
    ),
)

SENTENCES: dict[int, str | None] = {
    1: "حيّ على الصلاة.. اترك ما في يدك لبضع دقائق، فوالله لا راحة للقلب إلا في سجدة بين يدي الله.",
    2: "ربك ينتظر وقوفك بين يديه ليغسل همّك ويريح قلبك.. قم إلى صلاتك يرحمك الله.",
    3: "أرحنا بها يا بلال.. ارتفع نداء السماء، فاجعل صلاتك الآن راحة لروحك ونوراً لقلبك.",
    4: "كل شيء في الدنيا سينتظرك إلا صلاتك.. بادر إليها الآن يبارك الله لك في وقتك ويومك.",
    5: "هنيئاً لك أن أحياك الله حتى أدركت الصلاة.. كم من نفس تحت التراب الآن تتمنى لو تعود إلى الدنيا لتسجد سجدة واحدة، فلا تضيع هذه النعمة وقم إلى ربك.",
    6: "مضت نصف ساعة كاملة منذ نادى المنادي للصلاة.. أي شيء في هذه الدنيا الفانية أغلى عندك من لقاء الله؟ لا تجعل الله أهون الناظرين إليك وقم الآن.",
    7: "لو ناداك شخص مهم لأسرعت إليه، فكيف يناديك ملك الملوك وتؤجّله من أجل شاشة؟ قم الآن.",
    8: "الوقت يمر والشيطان يعدك ببعد قليل.. اكسر قيد التسويف الآن، ولا تؤخر صلاتك.",
    9: "تمهل واسأل قلبك: ماذا لو قُبضت روحك في هذه اللحظة وأنت قد أجّلت صلاتك؟ كيف ستلقى الله وأنت قد قدمت حطام الدنيا على فرضه؟ قم وتوضأ الآن.",
    10: "البركة في التبكير.. لا تترك غبار التأجيل يطفئ نور قلبك، أدرك صلاتك الآن.",
    11: "هل تشعر بضيق في صدرك؟ إنه ثقل الصلوات المؤجلة.. قُم الآن وبدّد هذا الضيق بركعتين.",
    12: "تذكّر أن إضاعة الصلاة تبدأ بتأخيرها عن وقتها.. حافظ على صلاتك ولا تتركها تضيع منك.",
    13: "كل تأجيل يثقل قلبك ويبعدك عن التوفيق.. انتفض الآن واطرد الشيطان بسجدة خاشعة.",
    14: "لماذا تقسو على روحك؟ لا دواء لضيقها إلا أن تقوم فوراً، تتوضأ، وتقف بين يدي الله.",
    15: "ما زال في العمر بقية.. قم الآن، واجعل صلاتك شاهدة لك لا عليك.",
    16: "استيقظ قبل فوات الأوان.. أول ما يُحاسب عليه العبد يوم القيامة صلاته، فأنقذ صلاتك الآن.",
    17: None,  # Quran stitch (Basmalah + Al-Muddaththir 42-43 by Sheikh Maher Al-Muaiqly)
    18: "باب التوبة ما زال مفتوحاً.. لا تقطع حبلك مع الله، تُب إليه وقُم وصلِّ الآن.",
    19: "تأمل مصيرك.. سترحل عن هذه الدنيا وحدك، وتُترك في ظلمة اللحد وحدك، ولن يدخل معك مالك ولا هاتفك ولا أهلك، لن يؤنس وحشتك إلا صلاتك التي ضيعتها.. عد إلى الله قبل أن يُغلق الباب.",
    20: "رحمة الله أوسع من كل تقصير.. قُم الآن، توضأ بصدق، واقضِ ما فاتك وابدأ صفحة جديدة.",
}

S17_PART_A = (
    "قف مع نفسك وقفة صدق.. ماذا ستقول لربك حين يسألك الملائكة في القبر عن صلاتك؟ "
    "وبأي وجه ستسمع قول أهل النار:"
)
S17_PART_B = "أنقذ رقبتك من النار اليوم."

QURAN_VERSES: tuple[tuple[str, str], ...] = (
    ("001001.mp3", "https://everyayah.com/data/MaherAlMuaiqly128kbps/001001.mp3"),
    ("074042.mp3", "https://everyayah.com/data/MaherAlMuaiqly128kbps/074042.mp3"),
    ("074043.mp3", "https://everyayah.com/data/MaherAlMuaiqly128kbps/074043.mp3"),
)

CONTINUITY_HINTS: tuple[str, ...] = (
    "",
    "حافظ على تدفق الكلام بسلاسة طبيعية دون توقف طويل أو صمت مفاجئ: ",
    "اقرأ الجملة متواصلة وهادئة بنطق واضح ومستقر من البداية حتى النهاية: ",
)

DEFAULT_OUTPUT_DIR = Path("salati_voice_pack")
DEFAULT_DELAY_SEC = 1.5
WAV_SAMPLE_RATE = 44100
OPUS_SAMPLE_RATE = 48000
QC_MIN_DURATION_SEC = 0.6
QC_MAX_DURATION_SEC = 45.0
QC_MIN_MAX_VOLUME_DB = -40.0
QC_MAX_INTERNAL_SILENCE_SEC = 2.0
DAILY_COOLDOWN_SEC = 6 * 3600.0
RPM_COOLDOWN_SEC = 65.0
SERVER_COOLDOWN_SEC = 20.0
MAX_COOLDOWN_WAIT_SEC = 120.0
MAX_COOLDOWN_WAIT_CYCLES = 6


class PackError(RuntimeError):
    """Fatal error during key loading, download, TTS, or audio processing."""


class EmptyAudioResponseError(PackError):
    """Raised when Gemini TTS returns HTTP 200 without inline audio content parts."""


def _has_inline_audio(resp_data: dict[str, Any]) -> tuple[bool, str]:
    """Verify response contains inline audio data; otherwise return a concise diagnostic."""
    candidates = resp_data.get("candidates") or []
    if not candidates:
        feedback = resp_data.get("promptFeedback") or resp_data.get("prompt_feedback") or {}
        if feedback:
            return False, f"no candidates, promptFeedback={_short_err(json.dumps(feedback, ensure_ascii=False))}"
        return False, f"no candidates, keys={list(resp_data.keys())}"
    cand = candidates[0]
    parts = (cand.get("content") or {}).get("parts") or []
    for part in parts:
        inline = part.get("inlineData") or part.get("inline_data")
        if inline and inline.get("data"):
            return True, "ok"
    reason = cand.get("finishReason") or cand.get("finish_reason") or "UNKNOWN"
    message = cand.get("finishMessage") or cand.get("finish_message") or ""
    feedback = resp_data.get("promptFeedback") or resp_data.get("prompt_feedback") or {}
    diag = f"finishReason={reason}"
    if message:
        diag += f", finishMessage={_short_err(str(message))}"
    if feedback:
        diag += f", promptFeedback={_short_err(json.dumps(feedback, ensure_ascii=False))}"
    return False, diag


def _soften_punctuation_for_tts(sentence: str) -> str:
    """Keep spoken Arabic words identical while softening ellipsis and trailing colons."""
    cleaned = sentence.replace("..", "، ")
    cleaned = re.sub(r":\s*$", ".", cleaned.strip())
    cleaned = re.sub(r"\s+", " ", cleaned)
    return cleaned.strip()


@dataclass(frozen=True)
class ApiKeyEntry:
    label: str
    value: str


def load_api_keys(environ: dict[str, str] | None = None) -> list[ApiKeyEntry]:
    """Load deduplicated Gemini API keys in priority order without printing secrets."""
    env = os.environ if environ is None else environ
    entries: list[ApiKeyEntry] = []
    seen: set[str] = set()

    def _add(label: str, raw: str) -> None:
        key = raw.strip()
        if not key or key in seen:
            return
        seen.add(key)
        entries.append(ApiKeyEntry(label=label, value=key))

    multi_raw = env.get("GEMINI_API_KEYS", "")
    if multi_raw:
        parts = re.split(r"[,\r\n]+", multi_raw)
        idx = 1
        for part in parts:
            cleaned = part.strip()
            if cleaned:
                _add(f"GEMINI_API_KEYS[{idx}]", cleaned)
                idx += 1

    single = env.get("GEMINI_API_KEY", "")
    if single:
        _add("GEMINI_API_KEY", single)

    for idx in range(1, 11):
        name = f"GEMINI_KEY_{idx}"
        val = env.get(name, "")
        if val:
            _add(name, val)

    return entries


def build_tts_payload(text: str, voice: str) -> dict[str, Any]:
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


def _short_err(text: str, limit: int = 220) -> str:
    return " ".join(text.split())[:limit]


def _is_daily_quota_error(err_body: str) -> bool:
    upper = err_body.upper()
    return any(
        token in upper
        for token in (
            "PERDAY",
            "PER_DAY",
            "DAILY",
            "RPD",
            "PER_MODEL_PER_DAY",
            "REQUESTSPERDAY",
        )
    )


class GeminiTtsClient:
    def __init__(
        self,
        keys: list[ApiKeyEntry],
        models: tuple[str, ...] = TTS_MODELS,
        delay_sec: float = DEFAULT_DELAY_SEC,
    ) -> None:
        if not keys:
            raise PackError(
                "No Gemini API keys found. Checked env vars: "
                "GEMINI_API_KEYS, GEMINI_API_KEY, GEMINI_KEY_1..GEMINI_KEY_10."
            )
        self.keys = keys
        self.models = models
        self.delay_sec = max(0.0, delay_sec)
        self._next_key_idx = 0
        self._cooldowns: dict[tuple[str, int], float] = {}
        self._disabled: set[tuple[str, int]] = set()
        self._last_call_ts = 0.0

    def _pace_request(self) -> None:
        if self.delay_sec <= 0.0 or self._last_call_ts <= 0.0:
            return
        elapsed = time.time() - self._last_call_ts
        remaining = self.delay_sec - elapsed
        if remaining > 0.0:
            time.sleep(remaining)

    def _ordered_key_indices(self, model: str) -> list[int]:
        now = time.time()
        n = len(self.keys)
        indices: list[int] = []
        for offset in range(n):
            idx = (self._next_key_idx + offset) % n
            if (model, idx) in self._disabled:
                continue
            if self._cooldowns.get((model, idx), 0.0) <= now:
                indices.append(idx)
        return indices

    def _shortest_cooldown_wait(self) -> float | None:
        now = time.time()
        waits: list[float] = []
        for model in self.models:
            for idx in range(len(self.keys)):
                if (model, idx) in self._disabled:
                    continue
                until = self._cooldowns.get((model, idx), 0.0)
                if until > now:
                    waits.append(until - now)
        if not waits:
            return None
        return min(waits)

    def synthesize(
        self,
        text: str,
        voice: str,
        timeout: int = 90,
        literal_text: str | None = None,
    ) -> tuple[dict[str, Any], str, str]:
        """Try 3.1/2.5/3.8 TTS models across healthy keys, sending literal text to 3.8 models."""
        all_errors: list[str] = []
        empty_hits_by_model: dict[str, int] = {}
        had_non_empty_error = False

        for wait_cycle in range(MAX_COOLDOWN_WAIT_CYCLES + 1):
            attempted_any = False

            for model in self.models:
                candidates = self._ordered_key_indices(model)
                if not candidates:
                    continue

                prompt_text = (
                    literal_text
                    if (literal_text is not None and model.startswith(LITERAL_TTS_MODEL_PREFIXES))
                    else text
                )
                payload = build_tts_payload(text=prompt_text, voice=voice)
                body = json.dumps(payload).encode("utf-8")

                url = f"{GEMINI_BASE_URL}/models/{model}:generateContent"
                skip_model = False

                for idx in candidates:
                    attempted_any = True
                    entry = self.keys[idx]
                    headers = {
                        "x-goog-api-key": entry.value,
                        "Content-Type": "application/json",
                    }
                    for net_attempt in range(2):  # Initial attempt + at most 1 network retry
                        self._pace_request()
                        self._last_call_ts = time.time()
                        req = urllib.request.Request(url=url, data=body, headers=headers, method="POST")
                        try:
                            with urllib.request.urlopen(req, timeout=timeout) as resp:
                                raw = resp.read().decode("utf-8")
                            data = json.loads(raw)
                            has_audio, audio_diag = _has_inline_audio(data)
                            if not has_audio:
                                msg = f"{model} [{entry.label}] empty audio ({audio_diag})"
                                all_errors.append(msg)
                                print(f"  WARN: {msg}", flush=True)
                                empty_hits_by_model[model] = empty_hits_by_model.get(model, 0) + 1
                                self._next_key_idx = (idx + 1) % len(self.keys)
                                time.sleep(1.5)
                                if empty_hits_by_model[model] >= 2:
                                    skip_model = True
                                break
                            self._next_key_idx = (idx + 1) % len(self.keys)
                            self._cooldowns.pop((model, idx), None)
                            return data, model, entry.label
                        except urllib.error.HTTPError as exc:
                            had_non_empty_error = True
                            err_body = ""
                            try:
                                err_body = exc.read().decode("utf-8", errors="replace")
                            except Exception:
                                err_body = str(exc)
                            detail = _short_err(err_body)
                            msg = f"{model} [{entry.label}] HTTP {exc.code}: {detail}"
                            all_errors.append(msg)
                            print(f"  WARN: {msg}", flush=True)

                            if exc.code == 429:
                                if _is_daily_quota_error(err_body):
                                    cd = DAILY_COOLDOWN_SEC
                                    print(
                                        f"  INFO: Daily quota reached for {model} [{entry.label}] (cooldown 6h).",
                                        flush=True,
                                    )
                                else:
                                    cd = RPM_COOLDOWN_SEC
                                    retry_after = exc.headers.get("Retry-After") if exc.headers else None
                                    if retry_after:
                                        try:
                                            cd = max(cd, min(float(retry_after), 180.0))
                                        except ValueError:
                                            pass
                                self._cooldowns[(model, idx)] = time.time() + cd
                                self._next_key_idx = (idx + 1) % len(self.keys)
                                break
                            if exc.code in (500, 502, 503, 504):
                                self._cooldowns[(model, idx)] = time.time() + SERVER_COOLDOWN_SEC
                                self._next_key_idx = (idx + 1) % len(self.keys)
                                break
                            if exc.code in (401, 403):
                                self._disabled.add((model, idx))
                                self._next_key_idx = (idx + 1) % len(self.keys)
                                break
                            if exc.code in (404, 400):
                                # Model missing or payload incompatible with this model; try fallback model.
                                skip_model = True
                                break
                            break
                        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as exc:
                            had_non_empty_error = True
                            reason = getattr(exc, "reason", exc)
                            msg = f"{model} [{entry.label}] NET(attempt {net_attempt + 1}/2): {reason}"
                            all_errors.append(msg)
                            print(f"  WARN: {msg}", flush=True)
                            if net_attempt == 0:
                                time.sleep(2.0)
                                continue
                            raise PackError(
                                f"Network error persisted after 1 retry ({reason}). Stopping."
                            ) from exc
                        except json.JSONDecodeError as exc:
                            had_non_empty_error = True
                            msg = f"{model} [{entry.label}] invalid JSON response: {exc}"
                            all_errors.append(msg)
                            print(f"  WARN: {msg}", flush=True)
                            break

                    if skip_model:
                        break

            # If all failures were empty-audio responses (no quota exhaustion), let caller retry with adjusted prompt.
            if empty_hits_by_model and not had_non_empty_error:
                raise EmptyAudioResponseError(
                    f"All Gemini TTS models returned empty audio for voice '{voice}': "
                    + " | ".join(all_errors[-8:])
                )

            # No ready key succeeded in this cycle; wait only if a short RPM cooldown will clear soon.
            min_wait = self._shortest_cooldown_wait()
            if min_wait is not None and min_wait <= MAX_COOLDOWN_WAIT_SEC and wait_cycle < MAX_COOLDOWN_WAIT_CYCLES:
                sleep_sec = min_wait + 2.0
                print(
                    f"  WAIT: All keys cooling down; sleeping {sleep_sec:.1f}s "
                    f"(cycle {wait_cycle + 1}/{MAX_COOLDOWN_WAIT_CYCLES})...",
                    flush=True,
                )
                time.sleep(sleep_sec)
                continue

            if not attempted_any and min_wait is None:
                break
            break

        raise PackError(
            f"All Gemini TTS models/keys exhausted for voice '{voice}': "
            + " | ".join(all_errors[-8:])
        )


def extract_pcm_to_wav(resp_data: dict[str, Any], raw_wav: Path) -> None:
    """Decode Gemini inlineData audio payload into a WAV file."""
    candidates = resp_data.get("candidates") or []
    if not candidates:
        raise PackError(f"No candidates in TTS response: {list(resp_data.keys())}")
    parts = (candidates[0].get("content") or {}).get("parts") or []
    if not parts:
        raise PackError(f"No content parts in TTS response: {list(candidates[0].keys())}")

    audio_b64 = None
    mime = ""
    for part in parts:
        inline = part.get("inlineData") or part.get("inline_data")
        if inline and inline.get("data"):
            audio_b64 = inline["data"]
            mime = inline.get("mimeType") or inline.get("mime_type") or ""
            break
    if not audio_b64:
        raise PackError(f"No inline audio data in TTS response: {list(resp_data.keys())}")

    raw_bytes = base64.b64decode(audio_b64)
    if raw_bytes[:4] == b"RIFF":
        raw_wav.write_bytes(raw_bytes)
        return

    rate = 24000
    if "rate=" in mime:
        try:
            rate = int(mime.split("rate=", 1)[1].split(";", 1)[0].strip())
        except ValueError:
            pass
    with wave.open(str(raw_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(raw_bytes)


def detect_ogg_codec() -> tuple[str, list[str]]:
    """Prefer libopus 32kbps @ 48kHz; fall back to libvorbis only if libopus is unavailable."""
    proc = subprocess.run(
        ["ffmpeg", "-hide_banner", "-encoders"],
        capture_output=True,
        text=True,
        check=True,
    )
    if re.search(r"\blibopus\b", proc.stdout):
        return (
            "libopus",
            ["-ar", str(OPUS_SAMPLE_RATE), "-ac", "1", "-c:a", "libopus", "-b:a", "32k", "-vbr", "on", "-application", "audio"],
        )
    return (
        "libvorbis",
        ["-ar", str(WAV_SAMPLE_RATE), "-ac", "1", "-c:a", "libvorbis", "-q:a", "2"],
    )


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def clean_tts_wav(src_audio: Path, dst_wav: Path) -> None:
    """Clean/normalize TTS audio at strict 1.0x speed to 44100 Hz mono pcm_s16le WAV."""
    af = (
        "highpass=f=70,"
        "adeclick=w=55:o=75:a=2:t=2,"
        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-55dB,"
        "areverse,"
        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-55dB,"
        "areverse,"
        "loudnorm=I=-16:TP=-1.5:LRA=11,"
        "alimiter=limit=-1.5dB:level=disabled"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(src_audio),
            "-af", af,
            "-ar", str(WAV_SAMPLE_RATE),
            "-ac", "1",
            "-c:a", "pcm_s16le",
            str(dst_wav),
        ],
        check=True,
    )


def decode_quran_mp3_no_trim(src_mp3: Path, dst_wav: Path) -> None:
    """Decode Quran MP3 directly to 44100 Hz mono pcm_s16le WAV with ZERO trimming/silenceremove."""
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(src_mp3),
            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11,alimiter=limit=-1.5dB:level=disabled",
            "-ar", str(WAV_SAMPLE_RATE),
            "-ac", "1",
            "-c:a", "pcm_s16le",
            str(dst_wav),
        ],
        check=True,
    )


def run_lightweight_qc(wav_path: Path) -> tuple[bool, str, float]:
    """Check duration, peak loudness (not silent), and internal dropouts (> 2.0s)."""
    duration = ffprobe_duration(wav_path)
    if duration < QC_MIN_DURATION_SEC or duration > QC_MAX_DURATION_SEC:
        return False, f"duration {duration:.2f}s outside [{QC_MIN_DURATION_SEC}, {QC_MAX_DURATION_SEC}]s", duration

    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-nostats",
            "-i", str(wav_path),
            "-af", f"volumedetect,silencedetect=n=-45dB:d={QC_MAX_INTERNAL_SILENCE_SEC:.2f}",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    log = proc.stderr

    max_vol_match = re.search(r"max_volume:\s*(-?[0-9]+(?:\.[0-9]+)?|-inf)\s*dB", log)
    if not max_vol_match or max_vol_match.group(1) == "-inf":
        return False, "audio appears completely silent (max_volume=-inf)", duration
    max_vol = float(max_vol_match.group(1))
    if max_vol <= QC_MIN_MAX_VOLUME_DB:
        return False, f"max_volume too low ({max_vol:.1f} dB <= {QC_MIN_MAX_VOLUME_DB} dB)", duration

    starts = [float(x) for x in re.findall(r"silence_start:\s*([0-9]+(?:\.[0-9]+)?)", log)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([0-9]+(?:\.[0-9]+)?)", log)]
    for idx, s_start in enumerate(starts):
        s_end = ends[idx] if idx < len(ends) else duration
        if s_start > 0.20 and s_end < (duration - 0.20):
            return False, f"internal silence dropout {s_start:.2f}s..{s_end:.2f}s ({s_end - s_start:.2f}s)", duration

    return True, f"ok (dur={duration:.2f}s, max_vol={max_vol:.1f}dB)", duration


def encode_ogg_atomic(src_wav: Path, dst_ogg: Path, codec_args: list[str]) -> None:
    """Encode to a temp file and atomically replace destination so partial files never remain."""
    tmp_ogg = dst_ogg.with_suffix(".tmp.ogg")
    try:
        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error",
                "-i", str(src_wav),
                *codec_args,
                str(tmp_ogg),
            ],
            check=True,
        )
        os.replace(tmp_ogg, dst_ogg)
    finally:
        if tmp_ogg.exists():
            tmp_ogg.unlink(missing_ok=True)


def synthesize_clean_wav(
    client: GeminiTtsClient,
    style_prefix: str,
    sentence: str,
    voice: str,
    tmp_dir: Path,
    tag: str,
) -> tuple[Path, str, str, float]:
    """Generate TTS -> extract WAV -> clean/normalize -> QC (retries on empty audio or QC fail)."""
    softened = _soften_punctuation_for_tts(sentence)
    neutral_style = "اقرأ النص العربي التالي بصوت واضح وهادئ وبسرعة طبيعية سلسة، دون أي إضافات: "
    prompts = (
        (f"{style_prefix}{sentence}", sentence),
        (f"{style_prefix}{CONTINUITY_HINTS[1]}{softened}", softened),
        (f"{neutral_style}{softened}", softened),
    )
    last_reason = "unknown"
    for attempt, (prompt, literal) in enumerate(prompts):
        try:
            resp, model_used, key_label = client.synthesize(text=prompt, voice=voice, literal_text=literal)
        except EmptyAudioResponseError as exc:
            last_reason = str(exc)
            print(f"  EMPTY AUDIO RETRY {attempt + 1}/{len(prompts)} [{tag}]: {last_reason}", flush=True)
            continue
        raw_wav = tmp_dir / f"{tag}_raw_{attempt}.wav"
        clean_wav = tmp_dir / f"{tag}_clean_{attempt}.wav"
        extract_pcm_to_wav(resp, raw_wav)
        clean_tts_wav(raw_wav, clean_wav)
        ok, qc_msg, dur = run_lightweight_qc(clean_wav)
        if ok:
            print(f"  OK [{tag}] voice={voice} model={model_used} key={key_label} {qc_msg}", flush=True)
            return clean_wav, model_used, key_label, dur
        last_reason = qc_msg
        print(f"  QC RETRY {attempt + 1}/{len(prompts)} [{tag}]: {qc_msg}", flush=True)

    raise PackError(f"Audio generation/QC failed for '{tag}' (voice={voice}) after {len(prompts)} attempts: {last_reason}")


def download_file(url: str, dst: Path, min_bytes: int = 4096) -> None:
    """Download a file with max 1 retry on network error."""
    headers = {"User-Agent": "Mozilla/5.0"}
    last_err: Exception | None = None
    for attempt in range(2):
        req = urllib.request.Request(url=url, headers=headers, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                if resp.status != 200:
                    raise PackError(f"HTTP {resp.status} downloading {url}")
                data = resp.read()
            if len(data) <= min_bytes:
                raise PackError(f"Downloaded file too small ({len(data)} bytes) from {url}")
            dst.write_bytes(data)
            return
        except urllib.error.HTTPError as exc:
            raise PackError(f"HTTP {exc.code} downloading {url}") from exc
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as exc:
            last_err = exc
            print(f"  WARN: Download attempt {attempt + 1}/2 failed for {url}: {exc}", flush=True)
            if attempt == 0:
                time.sleep(2.0)
                continue
    raise PackError(f"Failed to download {url} after 1 retry: {last_err}")


def stitch_sentence_17(
    part_a_wav: Path,
    basmalah_wav: Path,
    verse_42_wav: Path,
    verse_43_wav: Path,
    part_b_wav: Path,
    stitched_wav: Path,
    dst_ogg: Path,
    codec_args: list[str],
) -> None:
    """Concatenate 5 unified 44.1kHz mono WAVs with exact clean silences (0.35 / 0.25 / 0.20 / 0.35s)."""
    filter_complex = (
        f"anullsrc=r={WAV_SAMPLE_RATE}:cl=mono:d=0.35[g1];"
        f"anullsrc=r={WAV_SAMPLE_RATE}:cl=mono:d=0.25[g2];"
        f"anullsrc=r={WAV_SAMPLE_RATE}:cl=mono:d=0.20[g3];"
        f"anullsrc=r={WAV_SAMPLE_RATE}:cl=mono:d=0.35[g4];"
        "[0:a][g1][1:a][g2][2:a][g3][3:a][g4][4:a]"
        "concat=n=9:v=0:a=1,"
        "loudnorm=I=-16:TP=-1.5:LRA=11,"
        "alimiter=limit=-1.5dB:level=disabled[out]"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(part_a_wav),
            "-i", str(basmalah_wav),
            "-i", str(verse_42_wav),
            "-i", str(verse_43_wav),
            "-i", str(part_b_wav),
            "-filter_complex", filter_complex,
            "-map", "[out]",
            "-ar", str(WAV_SAMPLE_RATE),
            "-ac", "1",
            "-c:a", "pcm_s16le",
            str(stitched_wav),
        ],
        check=True,
    )
    encode_ogg_atomic(stitched_wav, dst_ogg, codec_args)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate full 20-sentence Salati Arabic voice pack (3 profiles, 60 .ogg clips)."
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=DEFAULT_OUTPUT_DIR,
        help="Destination root folder for voice packs (default: salati_voice_pack)",
    )
    parser.add_argument(
        "--delay",
        type=float,
        default=DEFAULT_DELAY_SEC,
        help="Minimum delay in seconds between Gemini TTS API requests (default: 1.5)",
    )
    parser.add_argument(
        "--dry-run-check",
        action="store_true",
        help="Validate configuration, sentences, profiles, and key loading without network calls.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    keys = load_api_keys()

    if args.dry_run_check:
        print(f"Profiles ({len(VOICE_PROFILES)}): {[p.folder for p in VOICE_PROFILES]}")
        print(f"Sentences: {len(SENTENCES)} (keys={sorted(SENTENCES.keys())})")
        print(f"Quran verses: {[name for name, _ in QURAN_VERSES]}")
        print(f"Loaded {len(keys)} key(s): {[k.label for k in keys]}")
        print(f"Delay: {args.delay:.2f}s")
        print(f"ffmpeg present: {bool(shutil.which('ffmpeg') and shutil.which('ffprobe'))}")
        return 0

    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise PackError("ffmpeg and ffprobe must be installed and on PATH.")

    if not keys:
        raise PackError(
            "No Gemini API keys found. Checked env vars: "
            "GEMINI_API_KEYS, GEMINI_API_KEY, GEMINI_KEY_1..GEMINI_KEY_10."
        )

    codec_name, codec_args = detect_ogg_codec()
    print(f"Loaded {len(keys)} Gemini API key(s): {[k.label for k in keys]}", flush=True)
    print(f"Using OGG encoder: {codec_name} (args={codec_args}, 1.0x natural speed)", flush=True)
    print(f"Request pacing delay: {args.delay:.2f}s", flush=True)

    client = GeminiTtsClient(keys=keys, delay_sec=args.delay)
    out_root: Path = args.output_dir
    out_root.mkdir(parents=True, exist_ok=True)

    generated_count = 0
    skipped_count = 0
    quran_wavs: dict[str, Path] = {}

    with tempfile.TemporaryDirectory(prefix="salati_full_pack_") as tmp_name:
        tmp_dir = Path(tmp_name)

        for profile in VOICE_PROFILES:
            pack_dir = out_root / profile.folder
            pack_dir.mkdir(parents=True, exist_ok=True)
            print(f"\n=== Profile: {profile.folder} (voice={profile.voice}) ===", flush=True)

            for num in range(1, 21):
                ogg_path = pack_dir / f"s{num:02d}.ogg"
                if ogg_path.is_file() and ogg_path.stat().st_size > 1024:
                    print(f"  SKIP [{profile.folder}/s{num:02d}.ogg] already exists ({ogg_path.stat().st_size} bytes)", flush=True)
                    skipped_count += 1
                    continue

                if num == 17:
                    # Download and decode Quran verses ONCE (ZERO silenceremove / trimming).
                    if not quran_wavs:
                        print("  [Quran] Downloading EveryAyah verses (001001, 074042, 074043)...", flush=True)
                        for filename, url in QURAN_VERSES:
                            mp3_path = tmp_dir / filename
                            wav_path = tmp_dir / f"{Path(filename).stem}_quran.wav"
                            download_file(url, mp3_path)
                            decode_quran_mp3_no_trim(mp3_path, wav_path)
                            quran_wavs[filename] = wav_path
                            print(
                                f"    Decoded (untrimmed) {filename} -> {ffprobe_duration(wav_path):.2f}s",
                                flush=True,
                            )

                    part_a_wav, _, _, _ = synthesize_clean_wav(
                        client=client,
                        style_prefix=profile.style_prefix,
                        sentence=S17_PART_A,
                        voice=profile.voice,
                        tmp_dir=tmp_dir,
                        tag=f"{profile.folder}_s17_a",
                    )
                    part_b_wav, _, _, _ = synthesize_clean_wav(
                        client=client,
                        style_prefix=profile.style_prefix,
                        sentence=S17_PART_B,
                        voice=profile.voice,
                        tmp_dir=tmp_dir,
                        tag=f"{profile.folder}_s17_b",
                    )
                    stitched_wav = tmp_dir / f"{profile.folder}_s17_stitched.wav"
                    stitch_sentence_17(
                        part_a_wav=part_a_wav,
                        basmalah_wav=quran_wavs["001001.mp3"],
                        verse_42_wav=quran_wavs["074042.mp3"],
                        verse_43_wav=quran_wavs["074043.mp3"],
                        part_b_wav=part_b_wav,
                        stitched_wav=stitched_wav,
                        dst_ogg=ogg_path,
                        codec_args=codec_args,
                    )
                    dur = ffprobe_duration(ogg_path)
                    kb = ogg_path.stat().st_size / 1024.0
                    print(f"  DONE [{profile.folder}/s17.ogg] (Quran stitch) {dur:.2f}s {kb:.1f}KB", flush=True)
                    generated_count += 1
                    continue

                sentence = SENTENCES[num]
                assert sentence is not None
                wav_path, _, _, _ = synthesize_clean_wav(
                    client=client,
                    style_prefix=profile.style_prefix,
                    sentence=sentence,
                    voice=profile.voice,
                    tmp_dir=tmp_dir,
                    tag=f"{profile.folder}_s{num:02d}",
                )
                encode_ogg_atomic(wav_path, ogg_path, codec_args)
                dur = ffprobe_duration(ogg_path)
                kb = ogg_path.stat().st_size / 1024.0
                print(f"  DONE [{profile.folder}/s{num:02d}.ogg] {dur:.2f}s {kb:.1f}KB", flush=True)
                generated_count += 1

    print(
        f"\n=== Completed: generated={generated_count}, skipped={skipped_count}, "
        f"total_expected={len(VOICE_PROFILES) * 20} ===",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except PackError as exc:
        print(f"ERROR: {exc}", file=sys.stderr, flush=True)
        raise SystemExit(1)
