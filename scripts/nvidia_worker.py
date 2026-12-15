#!/usr/bin/env python3
"""
NVIDIA NIM Isolated Executor + Automated Gate + Cross-Model Reviewer.

Stdlib-only worker script (zero pip installs) using OpenAI-compatible NVIDIA NIM
endpoints (https://integrate.api.nvidia.com/v1) and the NVIDIA_API_KEY env var.

Architecture:
  1. Static Rules + Plan   - Auto-injects Video_Factory_Standard.md + --plan <path>
  2. Isolated Execution    - Executor writes ONLY to --target <file>
  3. Automated Gate        - Free compile/lint/V3 gate (up to 3 retries on failure)
  4. Cross-Model Review    - Different-family Reviewer (strict max 2 fix rounds)
  5. Concise Final Report  - Prints git diff --stat + compact status (or escalation)
"""
from __future__ import annotations

import argparse
import ast
import base64
import difflib
import importlib.util
import json
import os
import py_compile
import re
import shlex
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.request
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable, Optional, Sequence

REPO_ROOT = Path(__file__).resolve().parent.parent
REMOTION_DIR = REPO_ROOT / "remotion"
STICKERS_DIR = REMOTION_DIR / "public" / "stickers"
STICKER_CATALOG_PATH = STICKERS_DIR / "catalog.json"
CANVA_KIT_PATH = REMOTION_DIR / "src" / "lib" / "CanvaMotionKit.jsx"

DEFAULT_BASE_URL = os.environ.get(
    "NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1"
).rstrip("/")

DEFAULT_PROFILE = "video"
DEFAULT_READ_TIMEOUT = 45.0
CREATIVE_READ_TIMEOUT = 90.0
CREATIVE_PRIMARY_MODEL = "moonshotai/kimi-k3.1-pro"

# Verified active multi-profile routing chains
MODEL_PROFILES: dict[str, dict[str, tuple[str, ...]]] = {
    "code": {
        "executors": (
            "minimaxai/minimax-m3.1-flash",
            "z-ai/glm-5.3-flash",
            "moonshotai/kimi-k3.1-pro",
            "nvidia/nemotron-3-ultra-550b-a55b",
        ),
        "reviewers": (
            "z-ai/glm-5.3-flash",
            "minimaxai/minimax-m3.1-flash",
            "nvidia/nemotron-3-ultra-550b-a55b",
            "thinkingmachines/inkling-2-small",
        ),
    },
    "video": {
        "executors": (
            "minimaxai/minimax-m3.1-flash",
            "moonshotai/kimi-k3.1-pro",
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
            "z-ai/glm-5.3-flash",
        ),
        "reviewers": (
            "z-ai/glm-5.3-flash",
            "minimaxai/minimax-m3.1-flash",
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
        ),
    },
    "vision": {
        "executors": (
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
            "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
        ),
        "reviewers": (
            "minimaxai/minimax-m3.1-flash",
            "z-ai/glm-5.3-flash",
        ),
    },
    "analysis": {
        "executors": (
            "thinkingmachines/inkling-2-small",
            "moonshotai/kimi-k3.1-pro",
            "stepfun-ai/step-5-preview",
        ),
        "reviewers": (
            "z-ai/glm-5.3-flash",
            "minimaxai/minimax-m3.1-flash",
            "moonshotai/kimi-k3.1-pro",
            "thinkingmachines/inkling-2-small",
        ),
    },
}

DEFAULT_EXECUTOR_MODELS: tuple[str, ...] = MODEL_PROFILES[DEFAULT_PROFILE]["executors"]
DEFAULT_REVIEWER_MODELS: tuple[str, ...] = MODEL_PROFILES[DEFAULT_PROFILE]["reviewers"]

REMOTION_V3_COMPACT_PROP_SCHEMA = """Imports from "../lib":
- Tokens/helpers: LIGHT_THEME ({baseBg, cardSurface, cardBorder, textPrimary, textSecondary, textMuted, codeBg, codeHeaderBg, codeText, codeBorder, syntax: {keyword, func, string, param, plain, comment, danger}}), MOOD_PALETTES, getMoodPalette(mood), FONT_AR, FONT_MONO, Ltr, getScene, secToFrame, getCueElementState(frame, fps, duration, cue, opts), getGroupCueStates(frame, fps, duration, cues, opts) (exact 4+1 args), getHighlightStrength, getExplainerTransition.
- NEVER use LIGHT_THEME.palettes (does not exist); use MOOD_PALETTES[mood] or getMoodPalette(mood) for mood in: hook_excited | concept_thinking | aha_surprised | warning_pitfall | quiz_challenge.
- Layout & Shell:
  * V3SceneShell({mood, lessonLabel, sectionTitle, footerLabel, sceneNum, totalScenes, from, duration, totalFrames, fps, audioFile, enterSfx, children}) — sectionTitle and lessonLabel MUST be plain strings (NEVER JSX elements); inside <TransitionSeries>, use ONLY <TransitionSeries.Sequence durationInFrames={...}> and <TransitionSeries.Transition .../> (NEVER raw <Sequence>).
  * HeroHeader({badge, title, subtitle, mood, accent, badgeBg})
  * SurfaceCard({children, borderAccent, bg, padding, style})
  * CalmBadge({label, accent, bg, style}) — prop is `label` (NOT `text`).
  * CueMotionBox({state, style, children}), BeatLayer({state, style, children})
  * CueCalloutBanner({state, icon, title, pill, accent, bg, style}) — prop is `title` (NOT `text`).
- Stickers & Motion:
  * AnimatedSticker({name, size, delay, exitFrame, exitDuration, scale, rotateDeg, loop, playbackRate, entrance, style}) — prop is `size` (NOT `width`/`height`).
  * HighlighterSwipe, ExplainerMusicLoop, ProceduralSfxCue
- Rich Story Beats (v3SceneKit):
  * RichStoryGridBeat({frame, fps, startSec, endSec, headerSticker, headerTitle, headerSub, accent, bg, tiles, footerIcon, footerText, inline, center})
  * RichMiniTableBeat({frame, fps, startSec, endSec, title, badge, accent, sticker, headers, rows, activeColIdx, activeRowIdx, note, dir, inline}) — rows MUST be [{cells: [...], enterSec?}] (NEVER bare nested arrays).
  * RichStepFlowBeat({frame, fps, startSec, endSec, title, accent, bg, steps, activeStepIdx, bottomNote, bottomSticker, inline})
  * RichCompareDemoBeat({frame, fps, startSec, endSec, left, right, bottomNote, bottomAccent, bottomSticker, inline})
  * RichSidePanelBeat({frame, fps, startSec, endSec, sticker, secondSticker, title, accent, bg, pills})
  * RichCodeVisualBeat({frame, fps, startSec, endSec, title, codeText, outputTitle, outputText, sticker, accent, inline})
- Code, Diagrams & Quiz:
  * LiveCodePanel({filename, languageBadge, lines, charsPerFrame, startFrame, accent, activeLine, fontSize}) — lines MUST be [[{t, c?, b?}, ...]] token arrays (NEVER bare strings).
  * LiveOutputPanel({title, badge, accent, rows, startFrame, revealIntervalFrames, fontSize})
  * JsonKeyValueExplorer({header, statusBadge, rows, activeIndex, extractedExpr, accent})
  * AnimatedFlowDiagram({leftNode, rightNode, ...})
  * V3QuizIntroWrapper({introFrames, quizFrom, totalFrames, fps, lessonLabel, footerLabel, totalScenes, sceneNum, sectionTitle, badge, title, subtitle, cues, categories}) — each category uses CSS hex string `col: "#059669"` (NOT numeric `col`).
  * V3QuizQuestionWrapper({item, qFrames, cdFrames, dur, globalStart, totalFrames, fps, totalQuestions, lessonLabel, footerLabel, totalScenes, sceneNum, countdownSec})"""


def _model_thinking_params(model: str, enable_thinking: bool = False) -> dict[str, Any]:
    """Return model-specific thinking-control kwargs to prevent reasoning token exhaustion."""
    if model.startswith("stepfun-ai/"):
        return {"reasoning_effort": "low"}
    if enable_thinking:
        return {}
    if model.startswith("moonshotai/"):
        return {"chat_template_kwargs": {"thinking": False}}
    if model.startswith("nvidia/nemotron-"):
        return {"chat_template_kwargs": {"enable_thinking": False}}
    if model.startswith("mistralai/"):
        return {"reasoning_effort": "low"}
    return {}

# Fallback copy kept synced with scripts/audit_v3_video.py
_FALLBACK_FORBIDDEN_PATTERNS: list[tuple[str, str]] = [
    ("useBeatIndex", r"\buseBeatIndex\b"),
    ("getFocusState", r"\bgetFocusState\b"),
    ("FocusSplitCompare", r"\bFocusSplitCompare\b"),
    ("PulseBadge", r"\bPulseBadge\b"),
    ("SpringReveal", r"\bSpringReveal\b"),
    ("StaggerList", r"\bStaggerList\b"),
    ("SplitCompare", r"\bSplitCompare\b"),
    ("CalloutBanner (legacy)", r"<CalloutBanner\b|\bCalloutBanner\b"),
    ("StepChecklist", r"\bStepChecklist\b"),
    ("guideWaypoints", r"\bguideWaypoints\b"),
    ("Math.sin", r"\bMath\.sin\b"),
    ("QuizIntroSlide", r"\bQuizIntroSlide\b"),
    ("Non-zero breatheAmplitude", r"breatheAmplitude=\{\s*0?\.[0-9]"),
]

_SECRET_PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("NVIDIA API key (nvapi-)", re.compile(r"\bnvapi-[A-Za-z0-9_-]{6,}")),
    ("Google/Gemini API key (AIza)", re.compile(r"\bAIza[0-9A-Za-z_-]{20,}")),
    ("GitHub classic PAT (ghp_)", re.compile(r"\bghp_[A-Za-z0-9]{10,}")),
    ("GitHub fine-grained PAT (github_pat_)", re.compile(r"\bgithub_pat_[A-Za-z0-9_]{10,}")),
    ("OpenAI-style secret key (sk-)", re.compile(r"\bsk-[A-Za-z0-9]{20,}")),
)

_RETRYABLE_HTTP_CODES = {429, 500, 502, 503, 504}
_COOLDOWN_SECONDS = 30.0


class NIMError(RuntimeError):
    """Base error for NVIDIA NIM API operations."""


class NIMAuthError(NIMError):
    """Raised immediately on HTTP 401/403 or missing NVIDIA_API_KEY."""


class NIMEmptyContentError(NIMError):
    """Raised when a NIM model emits empty assistant content."""


class NIMExecutionError(NIMError):
    """Raised when all candidate models in a chain fail."""


@dataclass
class NIMResponse:
    content: str
    reasoning_content: str
    model: str
    latency_s: float
    prompt_tokens: int = 0
    completion_tokens: int = 0
    total_tokens: int = 0
    finish_reason: str = ""


@dataclass
class GateResult:
    passed: bool
    gate_name: str
    errors: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
    metrics: dict[str, Any] = field(default_factory=dict)


def _load_audit_rules() -> tuple[list[tuple[str, str]], Callable[[str], str]]:
    """Import FORBIDDEN_PATTERNS and strip_comments from sibling audit_v3_video.py."""
    audit_path = Path(__file__).resolve().parent / "audit_v3_video.py"
    if audit_path.is_file():
        try:
            spec = importlib.util.spec_from_file_location("audit_v3_video", audit_path)
            if spec and spec.loader:
                mod = importlib.util.module_from_spec(spec)
                spec.loader.exec_module(mod)
                patterns = getattr(mod, "FORBIDDEN_PATTERNS", None)
                stripper = getattr(mod, "strip_comments", None)
                if isinstance(patterns, list) and callable(stripper):
                    return patterns, stripper
        except Exception:
            pass

    def _fallback_strip_comments(text: str) -> str:
        text = re.sub(r"/\*[\s\S]*?\*/", "", text)
        text = re.sub(r"//.*", "", text)
        return text

    return list(_FALLBACK_FORBIDDEN_PATTERNS), _fallback_strip_comments


FORBIDDEN_PATTERNS, strip_comments = _load_audit_rules()


def model_family(model_id: str) -> str:
    """Return normalized provider/model family name (e.g., 'mistralai', 'nvidia')."""
    if "/" in model_id:
        return model_id.split("/", 1)[0].strip().lower()
    return model_id.strip().lower()


def parse_model_chain(raw: Optional[str], default: Sequence[str]) -> tuple[str, ...]:
    if not raw:
        return tuple(default)
    out: list[str] = []
    seen: set[str] = set()
    for part in raw.split(","):
        m = part.strip()
        if m and m not in seen:
            seen.add(m)
            out.append(m)
    return tuple(out) if out else tuple(default)


def resolve_profile_config(
    profile: str = DEFAULT_PROFILE,
    creative: bool = False,
    executor_override: Optional[str] = None,
    reviewer_override: Optional[str] = None,
) -> tuple[tuple[str, ...], tuple[str, ...], float]:
    if profile not in MODEL_PROFILES:
        raise ValueError(
            f"Unknown profile {profile!r}; expected one of {tuple(MODEL_PROFILES.keys())}"
        )
    cfg = MODEL_PROFILES[profile]
    executors = parse_model_chain(executor_override, cfg["executors"])
    reviewers = parse_model_chain(reviewer_override, cfg["reviewers"])
    read_timeout = CREATIVE_READ_TIMEOUT if creative else DEFAULT_READ_TIMEOUT
    if creative and not (executor_override or "").strip() and profile == "video":
        promoted = [CREATIVE_PRIMARY_MODEL]
        promoted.extend(m for m in executors if m != CREATIVE_PRIMARY_MODEL)
        executors = tuple(promoted)
    return executors, reviewers, read_timeout


def validate_video_audio_sync_context(
    plan_text: str,
    context_files: Sequence[Path],
    context_texts: Sequence[str],
) -> tuple[bool, list[str]]:
    """Enforce Single Source of Truth: video tasks must include TTS narration script and per-scene durations."""
    has_tts_script = False
    has_audio_durations = False
    timing_keys = {"duration_sec", "audioDurationSec", "durationFrames", "totalFrames", "enterSec"}

    def _has_timing_keys(obj: Any) -> bool:
        if isinstance(obj, dict):
            if any(k in obj for k in timing_keys):
                return True
            return any(_has_timing_keys(v) for v in obj.values())
        if isinstance(obj, list):
            return any(_has_timing_keys(item) for item in obj)
        return False

    for cf, raw_txt in zip(context_files, context_texts):
        if not raw_txt.strip():
            continue
        name_l = cf.name.lower()
        if "lessons" in cf.parts:
            has_tts_script = True
        if name_l in ("audio_manifest.json", "timings.json") or any(
            tok in name_l for tok in ("cues", "timing", "manifest")
        ):
            has_audio_durations = True

        if cf.suffix.lower() == ".json":
            try:
                parsed = json.loads(raw_txt)
                if isinstance(parsed, list) and any(
                    isinstance(x, dict) and "id" in x and "text" in x for x in parsed
                ):
                    has_tts_script = True
                elif isinstance(parsed, dict) and isinstance(parsed.get("scenes"), list) and any(
                    isinstance(x, dict) and "id" in x and "text" in x for x in parsed["scenes"]
                ):
                    has_tts_script = True
                if _has_timing_keys(parsed):
                    has_audio_durations = True
            except Exception:
                pass

    combined = "\n".join([plan_text, *context_texts])
    if not has_tts_script:
        if (
            re.search(r'"id"\s*:\s*"[^"]+"[\s\S]{0,400}"text"\s*:\s*"[^"]{10,}"', combined)
            or re.search(r"(?im)^(?:#+\s*)?(?:tts\s+)?(?:narration|spoken)\s*(?:script)?\b", combined)
            or re.search(r"(?i)(?:tts_script|narration_script)\s*:", combined)
        ):
            has_tts_script = True

    if not has_audio_durations:
        if (
            re.search(
                r'"(?:duration_sec|audioDurationSec|durationFrames|totalDurationSec|totalFrames|enterSec)"|audio_manifest\.json',
                combined,
            )
            or re.search(
                r"(?i)\bscene\s*\d+\b[^\n]{0,60}\b\d+(?:\.\d+)?\s*(?:s|sec|seconds|frames)\b",
                combined,
            )
        ):
            has_audio_durations = True

    missing: list[str] = []
    if not has_tts_script:
        missing.append(
            "Missing TTS narration script: pass lessons/<lesson_id>.json via --context-file or include the exact spoken narration script in --plan."
        )
    if not has_audio_durations:
        missing.append(
            "Missing per-scene audio durations/timings: pass audio_manifest.json or scene timing JSON (*_full_cues.json / timings.json) via --context-file or include explicit per-scene durations in --plan."
        )
    return len(missing) == 0, missing


def discover_static_rules(
    explicit_rules: Optional[Path] = None,
    no_rules: bool = False,
    repo_root: Path = REPO_ROOT,
    home_dir: Optional[Path] = None,
) -> Optional[Path]:
    """Locate Video_Factory_Standard.md in priority order unless disabled."""
    if no_rules:
        return None
    if explicit_rules is not None:
        if not explicit_rules.is_file():
            raise FileNotFoundError(f"--rules file not found: {explicit_rules}")
        return explicit_rules.resolve()

    env_path = os.environ.get("VIDEO_FACTORY_RULES_PATH", "").strip()
    home = home_dir or Path.home()
    candidates: list[Path] = []
    if env_path:
        candidates.append(Path(env_path))
    candidates.extend(
        [
            repo_root.parent
            / "Second_Brain_Vault"
            / "03_Lessons_&_Fixes"
            / "Video_Factory_Standard.md",
            home
            / "Second_Brain_Vault"
            / "03_Lessons_&_Fixes"
            / "Video_Factory_Standard.md",
            home
            / "storage"
            / "shared"
            / "Documents"
            / "Second_Brain_Vault"
            / "03_Lessons_&_Fixes"
            / "Video_Factory_Standard.md",
            repo_root
            / "Second_Brain_Vault"
            / "03_Lessons_&_Fixes"
            / "Video_Factory_Standard.md",
        ]
    )
    for cand in candidates:
        if cand.is_file():
            return cand.resolve()
    return None


def load_verified_stickers() -> tuple[set[str], dict[str, list[str]]]:
    """
    Mirror scripts/audit_v3_video.py: sticker is valid iff .json exists on disk
    AND its quoted name appears inside remotion/src/lib/CanvaMotionKit.jsx.
    """
    disk_stickers: set[str] = set()
    if STICKERS_DIR.is_dir():
        disk_stickers = {
            p.stem for p in STICKERS_DIR.glob("*.json") if p.stem != "catalog"
        }

    kit_text = ""
    if CANVA_KIT_PATH.is_file():
        kit_text = CANVA_KIT_PATH.read_text(encoding="utf-8")

    if disk_stickers and kit_text:
        verified = {s for s in disk_stickers if f'"{s}"' in kit_text}
    else:
        verified = set(disk_stickers)

    categories: dict[str, list[str]] = {}
    if STICKER_CATALOG_PATH.is_file():
        try:
            cat_data = json.loads(STICKER_CATALOG_PATH.read_text(encoding="utf-8"))
            raw_cats = cat_data.get("categories", {})
            if isinstance(raw_cats, dict):
                for cat, items in raw_cats.items():
                    if isinstance(items, list):
                        kept = [
                            str(s)
                            for s in items
                            if isinstance(s, str) and (not verified or s in verified)
                        ]
                        if kept:
                            categories[str(cat)] = kept
        except Exception:
            pass
    return verified, categories


def format_sticker_catalog_prompt(
    categories: dict[str, list[str]], verified: set[str]
) -> str:
    if categories:
        return "\n".join(f"- {cat}: {', '.join(items)}" for cat, items in categories.items())
    if verified:
        return ", ".join(sorted(verified))
    return "(catalog unavailable)"


def extract_code_block(text: str) -> str:
    """Strip markdown code fences cleanly if present."""
    s = (text or "").strip()
    if not s:
        return ""
    blocks = re.findall(r"```(?:[A-Za-z0-9_+-]+)?\s*\n([\s\S]*?)```", s)
    if blocks:
        return max(blocks, key=len).strip()
    if s.startswith("```") and s.endswith("```"):
        lines = s.splitlines()
        if len(lines) >= 2:
            return "\n".join(lines[1:-1]).strip()
    return s


def extract_json_payload(text: str) -> Any:
    """Parse strict JSON, fenced JSON block, or outermost {...} / [...] payload."""
    s = (text or "").strip()
    if not s:
        raise ValueError("Empty response cannot be parsed as JSON")
    try:
        return json.loads(s)
    except json.JSONDecodeError:
        pass

    fenced = re.findall(r"```(?:json|JSON)?\s*\n([\s\S]*?)```", s)
    for block in sorted(fenced, key=len, reverse=True):
        try:
            return json.loads(block.strip())
        except json.JSONDecodeError:
            pass

    decoder = json.JSONDecoder()
    for idx, ch in enumerate(s):
        if ch in "{[":
            try:
                obj, _ = decoder.raw_decode(s, idx)
                return obj
            except json.JSONDecodeError:
                continue

    raise ValueError("No valid JSON object or array found in response")


def scan_secret_leaks(text: str) -> list[str]:
    """Flag accidental hardcoded secrets or live NVIDIA_API_KEY leakage."""
    hits: list[str] = []
    if not text:
        return hits
    for label, pat in _SECRET_PATTERNS:
        if pat.search(text):
            hits.append(f"Potential secret detected matching pattern: {label}")
    live_key = os.environ.get("NVIDIA_API_KEY", "").strip()
    if live_key and len(live_key) >= 12 and live_key in text:
        hits.append("Live NVIDIA_API_KEY value leaked into generated target")
    return hits


def check_balanced_delimiters(code: str) -> list[str]:
    """Verify balanced {}, (), [] while skipping comments, templates, and strings."""
    errors: list[str] = []
    pairs = {"{": "}", "(": ")", "[": "]"}
    closing = {"}": "{", ")": "(", "]": "["}
    stack: list[tuple[str, int]] = []

    n = len(code)
    i = 0
    line = 1
    in_line_comment = False
    in_block_comment = False
    in_template = False
    quote_char: Optional[str] = None

    while i < n:
        ch = code[i]
        nxt = code[i + 1] if i + 1 < n else ""

        if ch == "\n":
            line += 1
            in_line_comment = False
            quote_char = None
            i += 1
            continue

        if in_line_comment:
            i += 1
            continue

        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
                continue
            i += 1
            continue

        if quote_char is not None:
            if ch == "\\":
                i += 2
                continue
            if ch == quote_char:
                quote_char = None
            i += 1
            continue

        if in_template:
            if ch == "\\":
                i += 2
                continue
            if ch == "`":
                in_template = False
            i += 1
            continue

        if ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue
        if ch == "`":
            in_template = True
            i += 1
            continue

        if ch in ("'", '"'):
            eol = code.find("\n", i + 1)
            end_lim = n if eol == -1 else eol
            j = i + 1
            found_close = False
            while j < end_lim:
                if code[j] == "\\":
                    j += 2
                    continue
                if code[j] == ch:
                    found_close = True
                    break
                j += 1
            if found_close:
                quote_char = ch
            i += 1
            continue

        if ch in pairs:
            stack.append((ch, line))
        elif ch in closing:
            expected_open = closing[ch]
            if not stack:
                errors.append(f"Unmatched closing '{ch}' at line {line}")
                if len(errors) >= 5:
                    return errors
            else:
                top, top_line = stack.pop()
                if top != expected_open:
                    errors.append(
                        f"Mismatched delimiter: opened '{top}' at line {top_line}, closed with '{ch}' at line {line}"
                    )
                    if len(errors) >= 5:
                        return errors
        i += 1

    if in_block_comment:
        errors.append("Unclosed block comment /* ... */")
    if in_template:
        errors.append("Unclosed template literal `...`")
    for top, top_line in stack[:3]:
        errors.append(f"Unclosed '{top}' opened at line {top_line}")
    return errors


class NvidiaNIMClient:
    """Thread-safe OpenAI-compatible NVIDIA NIM client (pure stdlib)."""

    def __init__(
        self,
        api_key: Optional[str] = None,
        base_url: str = DEFAULT_BASE_URL,
        transport: Optional[
            Callable[[str, Optional[bytes], dict[str, str], float], tuple[int, bytes]]
        ] = None,
        cooldown_seconds: float = _COOLDOWN_SECONDS,
    ) -> None:
        self._api_key = (
            os.environ.get("NVIDIA_API_KEY", "") if api_key is None else api_key
        ).strip()
        self.base_url = base_url.rstrip("/")
        self._transport = transport
        self.cooldown_seconds = cooldown_seconds
        self._lock = threading.Lock()
        self._unavailable_models: set[str] = set()
        self._cooldowns: dict[str, float] = {}
        self.telemetry: dict[str, int] = {
            "calls": 0,
            "fallbacks": 0,
            "prompt_tokens": 0,
            "completion_tokens": 0,
            "total_tokens": 0,
        }

    def __repr__(self) -> str:
        return f"<NvidiaNIMClient base_url={self.base_url!r}>"

    def _require_key(self) -> str:
        if not self._api_key:
            raise NIMAuthError(
                "NVIDIA_API_KEY environment variable is unset or empty."
            )
        return self._api_key

    def _headers(self, accept: str = "application/json") -> dict[str, str]:
        return {
            "Authorization": f"Bearer {self._require_key()}",
            "Content-Type": "application/json",
            "Accept": accept,
            "User-Agent": "video-factory-nvidia-worker/2.1",
        }

    def _http_call(
        self,
        url: str,
        payload: Optional[bytes],
        timeout: float,
        accept: str = "application/json",
    ) -> tuple[int, bytes]:
        headers = self._headers(accept=accept)
        if self._transport is not None:
            return self._transport(url, payload, headers, timeout)

        req = urllib.request.Request(
            url,
            data=payload,
            headers=headers,
            method="POST" if payload is not None else "GET",
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return int(getattr(resp, "status", 200)), resp.read()
        except urllib.error.HTTPError as exc:
            body = b""
            try:
                body = exc.read()
            except Exception:
                pass
            return int(exc.code), body
        except (urllib.error.URLError, socket.timeout, TimeoutError) as exc:
            raise TimeoutError(f"NIM request failed: {exc}") from exc

    @staticmethod
    def _parse_sse_lines(
        lines: Sequence[bytes] | Any, deadline: Optional[float] = None
    ) -> tuple[str, str, str, dict[str, Any]]:
        content_parts: list[str] = []
        reasoning_parts: list[str] = []
        finish_reason = ""
        usage: dict[str, Any] = {}
        fallback_lines: list[str] = []
        saw_sse = False

        for raw_line in lines:
            if deadline is not None and time.monotonic() > deadline:
                raise TimeoutError("Overall NIM stream deadline exceeded")
            line = (
                raw_line.decode("utf-8", errors="replace")
                if isinstance(raw_line, (bytes, bytearray))
                else str(raw_line)
            ).strip()
            if not line:
                continue
            if not line.startswith("data:"):
                if not saw_sse:
                    fallback_lines.append(line)
                continue

            saw_sse = True
            data_s = line[5:].strip()
            if data_s == "[DONE]":
                break
            obj = json.loads(data_s)
            if isinstance(obj.get("usage"), dict) and obj["usage"]:
                usage = obj["usage"]
            choices = obj.get("choices") or []
            if choices:
                ch = choices[0] or {}
                if ch.get("finish_reason"):
                    finish_reason = str(ch["finish_reason"])
                delta = ch.get("delta")
                if isinstance(delta, dict):
                    if delta.get("content"):
                        content_parts.append(str(delta["content"]))
                    if delta.get("reasoning_content"):
                        reasoning_parts.append(str(delta["reasoning_content"]))
                elif isinstance(ch.get("message"), dict):
                    msg = ch["message"]
                    if msg.get("content"):
                        content_parts.append(str(msg["content"]))
                    if msg.get("reasoning_content"):
                        reasoning_parts.append(str(msg["reasoning_content"]))

        if not saw_sse and fallback_lines:
            data = json.loads("\n".join(fallback_lines))
            choice = (data.get("choices") or [{}])[0]
            msg = choice.get("message") or {}
            return (
                str(msg.get("content") or "").strip(),
                str(msg.get("reasoning_content") or "").strip(),
                str(choice.get("finish_reason") or ""),
                data.get("usage") or {},
            )

        return (
            "".join(content_parts).strip(),
            "".join(reasoning_parts).strip(),
            finish_reason,
            usage,
        )

    def _chat_http(
        self,
        url: str,
        payload_bytes: bytes,
        timeout: float,
        stream: bool,
        read_timeout: float = DEFAULT_READ_TIMEOUT,
    ) -> tuple[int, str, str, str, dict[str, Any], bytes]:
        accept = "text/event-stream" if stream else "application/json"
        if self._transport is not None:
            status, raw = self._transport(
                url, payload_bytes, self._headers(accept=accept), timeout
            )
            if status >= 400:
                return status, "", "", "", {}, raw
            content, reasoning, finish_reason, usage = self._parse_sse_lines(
                raw.splitlines()
            )
            return status, content, reasoning, finish_reason, usage, raw

        per_read_timeout = min(float(read_timeout), float(timeout))
        deadline = time.monotonic() + float(timeout)
        req = urllib.request.Request(
            url,
            data=payload_bytes,
            headers=self._headers(accept=accept),
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=per_read_timeout) as resp:
                status = int(getattr(resp, "status", 200))
                if stream:
                    content, reasoning, finish_reason, usage = self._parse_sse_lines(
                        resp, deadline=deadline
                    )
                    return status, content, reasoning, finish_reason, usage, b""
                raw = resp.read()
                content, reasoning, finish_reason, usage = self._parse_sse_lines(
                    raw.splitlines()
                )
                return status, content, reasoning, finish_reason, usage, raw
        except urllib.error.HTTPError as exc:
            body = b""
            try:
                body = exc.read()
            except Exception:
                pass
            return int(exc.code), "", "", "", {}, body
        except (urllib.error.URLError, socket.timeout, TimeoutError) as exc:
            raise TimeoutError(f"NIM request failed: {exc}") from exc

    def list_models(self, timeout: float = 20.0) -> list[str]:
        status, raw = self._http_call(f"{self.base_url}/models", None, timeout)
        if status in (401, 403):
            raise NIMAuthError(f"NVIDIA NIM authentication failed (HTTP {status}).")
        if status >= 400:
            snippet = raw.decode("utf-8", errors="replace")[:200]
            raise NIMError(f"GET /models returned HTTP {status}: {snippet}")
        data = json.loads(raw.decode("utf-8"))
        return sorted(
            str(item["id"])
            for item in data.get("data", [])
            if isinstance(item, dict) and item.get("id")
        )

    def _select_candidates(self, model_chain: Sequence[str]) -> list[str]:
        now = time.monotonic()
        ready: list[str] = []
        cooling: list[tuple[float, str]] = []
        with self._lock:
            for m in model_chain:
                if m in self._unavailable_models:
                    continue
                until = self._cooldowns.get(m, 0.0)
                if until > now:
                    cooling.append((until, m))
                else:
                    ready.append(m)
        if ready:
            return ready
        cooling.sort(key=lambda pair: pair[0])
        return [m for _, m in cooling]

    def _mark_unavailable(self, model: str) -> None:
        with self._lock:
            self._unavailable_models.add(model)

    def _mark_cooldown(self, model: str) -> None:
        with self._lock:
            self._cooldowns[model] = time.monotonic() + self.cooldown_seconds

    def _record_usage(self, usage: dict[str, Any], had_fallback: bool) -> None:
        with self._lock:
            self.telemetry["calls"] += 1
            if had_fallback:
                self.telemetry["fallbacks"] += 1
            self.telemetry["prompt_tokens"] += int(usage.get("prompt_tokens") or 0)
            self.telemetry["completion_tokens"] += int(usage.get("completion_tokens") or 0)
            self.telemetry["total_tokens"] += int(usage.get("total_tokens") or 0)

    def chat(
        self,
        messages: list[dict[str, Any]],
        model_chain: Sequence[str],
        temperature: float = 0.2,
        max_tokens: int = 8192,
        response_format: Optional[dict[str, Any]] = None,
        timeout: float = 180.0,
        enable_thinking: bool = False,
        stream: bool = True,
        read_timeout: float = DEFAULT_READ_TIMEOUT,
    ) -> NIMResponse:
        chain = [m for m in model_chain if m]
        if not chain:
            raise NIMExecutionError("Empty model_chain provided.")

        candidates = self._select_candidates(chain)
        if not candidates:
            raise NIMExecutionError(
                f"All models in chain are marked unavailable (HTTP 404): {chain}"
            )

        attempts_plan = [candidates[0], candidates[0]] if len(chain) == 1 else candidates
        errors: list[str] = []
        url = f"{self.base_url}/chat/completions"

        for idx, model in enumerate(attempts_plan):
            use_extras = True
            for extra_try in range(2):
                payload_dict: dict[str, Any] = {
                    "model": model,
                    "messages": messages,
                    "temperature": temperature,
                    "max_tokens": max_tokens,
                    "stream": stream,
                }
                if use_extras:
                    if response_format is not None:
                        payload_dict["response_format"] = response_format
                    if stream:
                        payload_dict["stream_options"] = {"include_usage": True}
                    payload_dict.update(_model_thinking_params(model, enable_thinking))

                has_optional_params = any(
                    k in payload_dict
                    for k in (
                        "response_format",
                        "chat_template_kwargs",
                        "reasoning_effort",
                        "stream_options",
                    )
                )
                payload_bytes = json.dumps(payload_dict).encode("utf-8")
                t0 = time.monotonic()
                try:
                    status, content, reasoning, finish_reason, usage, raw = self._chat_http(
                        url,
                        payload_bytes,
                        timeout,
                        stream=stream,
                        read_timeout=read_timeout,
                    )
                except TimeoutError as exc:
                    self._mark_cooldown(model)
                    errors.append(f"{model}: timeout ({exc})")
                    break
                except Exception as exc:
                    errors.append(f"{model}: malformed stream/JSON ({exc})")
                    break

                latency_s = time.monotonic() - t0

                if status in (401, 403):
                    raise NIMAuthError(
                        f"NVIDIA NIM authorization failed (HTTP {status}) on model {model}."
                    )

                if status == 400 and use_extras and has_optional_params and extra_try == 0:
                    use_extras = False
                    continue

                if status == 404:
                    self._mark_unavailable(model)
                    errors.append(f"{model}: HTTP 404 (marked unavailable)")
                    break

                if status in _RETRYABLE_HTTP_CODES or status >= 500:
                    self._mark_cooldown(model)
                    snippet = raw.decode("utf-8", errors="replace")[:160]
                    errors.append(f"{model}: HTTP {status} ({snippet})")
                    break

                if status >= 400:
                    snippet = raw.decode("utf-8", errors="replace")[:160]
                    errors.append(f"{model}: HTTP {status} ({snippet})")
                    break

                if not content:
                    self._mark_cooldown(model)
                    try:
                        raise NIMEmptyContentError(
                            f"{model}: empty assistant content (finish_reason={finish_reason!r}, "
                            f"reasoning_len={len(reasoning)})"
                        )
                    except NIMEmptyContentError as exc:
                        errors.append(str(exc))
                        break

                self._record_usage(usage, had_fallback=(idx > 0))
                return NIMResponse(
                    content=content,
                    reasoning_content=reasoning,
                    model=model,
                    latency_s=round(latency_s, 3),
                    prompt_tokens=int(usage.get("prompt_tokens") or 0),
                    completion_tokens=int(usage.get("completion_tokens") or 0),
                    total_tokens=int(usage.get("total_tokens") or 0),
                    finish_reason=finish_reason,
                )

        raise NIMExecutionError(
            "All NVIDIA NIM model attempts failed: " + " | ".join(errors)
        )


def _find_tool(name: str) -> Optional[str]:
    """Find CLI tool on PATH or inside remotion/node_modules/.bin."""
    local_bin = REMOTION_DIR / "node_modules" / ".bin" / name
    if local_bin.is_file() and os.access(local_bin, os.X_OK):
        return str(local_bin)
    return shutil.which(name)


def _find_tsconfig(target: Path) -> Optional[Path]:
    for parent in [target.resolve().parent, *target.resolve().parents]:
        cand = parent / "tsconfig.json"
        if cand.is_file():
            return cand
        if parent == REPO_ROOT or parent == Path("/"):
            break
    return None


def _safe_subprocess_env() -> dict[str, str]:
    """Return environment stripped of NVIDIA_API_KEY."""
    return {k: v for k, v in os.environ.items() if k != "NVIDIA_API_KEY"}


class AutomatedGate:
    """Free deterministic compile/lint/V3 quality gate running directly on --target."""

    VALID_GATES = ("auto", "v3_jsx", "lesson_json", "json", "python", "js", "ts", "sh", "text")

    def __init__(
        self,
        verified_stickers: Optional[set[str]] = None,
        gate_mode: str = "auto",
        gate_cmd: Optional[str] = None,
        gate_timeout: int = 60,
        lesson_json: bool = False,
    ) -> None:
        if verified_stickers is None:
            stickers, _ = load_verified_stickers()
            self.verified_stickers = stickers
        else:
            self.verified_stickers = set(verified_stickers)
        self.gate_mode = gate_mode
        self.gate_cmd = gate_cmd.strip() if gate_cmd else None
        self.gate_timeout = max(1, int(gate_timeout))
        self.lesson_json = lesson_json

    def resolve_gate_name(self, target: Path) -> str:
        if self.gate_mode and self.gate_mode != "auto":
            return self.gate_mode
        suf = target.suffix.lower()
        if suf == ".py":
            return "python"
        if suf in (".js", ".mjs", ".cjs"):
            return "js"
        if suf == ".jsx":
            return "v3_jsx"
        if suf in (".ts", ".tsx"):
            return "ts"
        if suf == ".json":
            if self.lesson_json or "lessons" in target.parts or "lesson" in target.name.lower():
                return "lesson_json"
            return "json"
        if suf == ".sh":
            return "sh"
        return "text"

    def evaluate_target(self, target: Path) -> GateResult:
        """Validate the written --target file using built-in gates and/or --gate-cmd."""
        if not target.is_file():
            return GateResult(
                passed=False,
                gate_name=self.resolve_gate_name(target),
                errors=[f"Target file does not exist: {target}"],
            )

        content = target.read_text(encoding="utf-8", errors="replace")
        gate_name = self.resolve_gate_name(target)

        if self.gate_cmd and self.gate_mode == "auto":
            # Custom --gate-cmd overrides default extension gate while preserving secret scan
            errors = scan_secret_leaks(content)
            res = GateResult(
                passed=len(errors) == 0,
                gate_name="custom_cmd",
                errors=errors,
                metrics={"chars": len(content), "lines": len(content.splitlines())},
            )
            if res.passed:
                cmd_err = self._run_external_gate(target)
                if cmd_err:
                    res.passed = False
                    res.errors.append(cmd_err)
            return res

        if gate_name == "python":
            res = self._gate_python(target, content)
        elif gate_name == "js":
            res = self._gate_js(target, content)
        elif gate_name == "v3_jsx":
            res = self._gate_v3_jsx(target, content)
        elif gate_name == "ts":
            res = self._gate_ts(target, content)
        elif gate_name == "lesson_json":
            res = self._gate_lesson_json(content)
        elif gate_name == "json":
            res = self._gate_json(content)
        elif gate_name == "sh":
            res = self._gate_sh(target, content)
        else:
            res = self._gate_text(content)

        if res.passed and self.gate_cmd:
            cmd_err = self._run_external_gate(target)
            if cmd_err:
                res.passed = False
                res.errors.append(cmd_err)
                res.metrics["external_gate"] = "failed"
            else:
                res.metrics["external_gate"] = "passed"

        return res

    def _run_external_gate(self, target: Path) -> Optional[str]:
        assert self.gate_cmd is not None
        q_target = shlex.quote(str(target))
        q_dir = shlex.quote(str(target.parent))
        cmd = self.gate_cmd
        if any(tok in cmd for tok in ("{target}", "{file}", "{output_path}", "{dir}", "{output_dir}")):
            cmd = (
                cmd.replace("{target}", q_target)
                .replace("{file}", q_target)
                .replace("{output_path}", q_target)
                .replace("{dir}", q_dir)
                .replace("{output_dir}", q_dir)
            )
        else:
            cmd = f"{cmd} {q_target}"

        env = _safe_subprocess_env()
        env["NVIDIA_GATE_TARGET"] = str(target)
        try:
            proc = subprocess.run(
                cmd,
                shell=True,
                cwd=str(REPO_ROOT),
                env=env,
                capture_output=True,
                text=True,
                timeout=self.gate_timeout,
            )
        except subprocess.TimeoutExpired:
            return f"External gate timed out after {self.gate_timeout}s"

        if proc.returncode != 0:
            combined = "\n".join(
                p for p in ((proc.stdout or "").strip(), (proc.stderr or "").strip()) if p
            )
            tail = "\n".join(combined.splitlines()[-25:])
            return f"External gate failed (exit {proc.returncode}):\n{tail}"
        return None

    def _gate_python(self, target: Path, code: str) -> GateResult:
        errors: list[str] = []
        metrics = {"chars": len(code), "lines": len(code.splitlines())}
        if not code.strip():
            return GateResult(False, "python", ["Target Python file is empty."], [], metrics)

        errors.extend(scan_secret_leaks(code))
        try:
            ast.parse(code, filename=str(target))
        except SyntaxError as exc:
            errors.append(f"Python SyntaxError at line {exc.lineno}, col {exc.offset}: {exc.msg}")
            return GateResult(False, "python", errors, [], metrics)

        # Isolate bytecode output inside a temporary directory to avoid repo __pycache__ clutter
        with tempfile.TemporaryDirectory(prefix="nv_pyc_") as tmp_dir:
            pyc_path = Path(tmp_dir) / "check.pyc"
            try:
                py_compile.compile(str(target), cfile=str(pyc_path), doraise=True)
            except py_compile.PyCompileError as exc:
                errors.append(f"py_compile failed: {exc.msg}")

        return GateResult(len(errors) == 0, "python", errors, [], metrics)

    def _gate_js(self, target: Path, code: str) -> GateResult:
        errors: list[str] = []
        metrics = {"chars": len(code), "lines": len(code.splitlines())}
        if not code.strip():
            return GateResult(False, "js", ["Target JS file is empty."], [], metrics)

        errors.extend(scan_secret_leaks(code))
        node_bin = _find_tool("node")
        if node_bin:
            proc = subprocess.run(
                [node_bin, "--check", str(target)],
                env=_safe_subprocess_env(),
                capture_output=True,
                text=True,
                timeout=self.gate_timeout,
            )
            if proc.returncode != 0:
                tail = "\n".join((proc.stderr or proc.stdout or "").splitlines()[-20:])
                errors.append(f"node --check failed:\n{tail}")
        else:
            errors.extend(check_balanced_delimiters(code))

        return GateResult(len(errors) == 0, "js", errors, [], metrics)

    def _gate_ts(self, target: Path, code: str) -> GateResult:
        errors: list[str] = []
        warnings: list[str] = []
        metrics = {"chars": len(code), "lines": len(code.splitlines())}
        if not code.strip():
            return GateResult(False, "ts", ["Target TypeScript file is empty."], [], metrics)

        errors.extend(scan_secret_leaks(code))
        if target.suffix.lower() == ".tsx":
            v3_res = self._gate_v3_jsx(target, code, gate_label="tsx")
            errors.extend(e for e in v3_res.errors if e not in errors)
            warnings.extend(v3_res.warnings)
            metrics.update(v3_res.metrics)
        else:
            errors.extend(check_balanced_delimiters(code))

        tsc_bin = _find_tool("tsc")
        tsconfig = _find_tsconfig(target)
        if tsc_bin and tsconfig:
            proc = subprocess.run(
                [tsc_bin, "--noEmit", "-p", str(tsconfig)],
                env=_safe_subprocess_env(),
                capture_output=True,
                text=True,
                timeout=self.gate_timeout,
            )
            if proc.returncode != 0:
                tail = "\n".join((proc.stdout or proc.stderr or "").splitlines()[-20:])
                errors.append(f"tsc --noEmit failed:\n{tail}")
        else:
            esbuild_bin = _find_tool("esbuild")
            if esbuild_bin:
                loader = "tsx" if target.suffix.lower() == ".tsx" else "ts"
                proc = subprocess.run(
                    [esbuild_bin, str(target), f"--loader={loader}", "--outfile=/dev/null"],
                    env=_safe_subprocess_env(),
                    capture_output=True,
                    text=True,
                    timeout=self.gate_timeout,
                )
                if proc.returncode != 0:
                    tail = "\n".join((proc.stderr or proc.stdout or "").splitlines()[-15:])
                    errors.append(f"esbuild parse failed:\n{tail}")

        return GateResult(len(errors) == 0, "ts", errors, warnings, metrics)

    def _gate_v3_jsx(
        self, target: Path, code: str, gate_label: str = "v3_jsx"
    ) -> GateResult:
        errors: list[str] = []
        warnings: list[str] = []
        metrics: dict[str, Any] = {"chars": len(code), "lines": len(code.splitlines())}

        if len(code.strip()) < 20:
            errors.append("Generated JSX output is empty or too short (< 20 chars).")
            return GateResult(False, gate_label, errors, warnings, metrics)

        errors.extend(scan_secret_leaks(code))
        cleaned = strip_comments(code)

        # 1. Exact parity with scripts/audit_v3_video.py FORBIDDEN_PATTERNS
        for label, pat in FORBIDDEN_PATTERNS:
            for m in re.finditer(pat, cleaned):
                line_no = cleaned[: m.start()].count("\n") + 1
                errors.append(f"[line {line_no}] Forbidden V3 pattern: {label}")

        # 2. Sticker catalog integrity (ignoring audio components like audit_v3_video.py)
        checked_stickers = 0
        for m in re.finditer(r'name="([a-z0-9_]+)"', code):
            ctx = code[max(0, m.start() - 60) : m.start()]
            if "ProceduralSfxCue" in ctx or "SfxCue" in ctx or "ExplainerMusicLoop" in ctx:
                continue
            if "AnimatedSticker" in ctx or "sticker:" in ctx:
                checked_stickers += 1
                st_name = m.group(1)
                if self.verified_stickers and st_name not in self.verified_stickers:
                    suggestions = difflib.get_close_matches(
                        st_name, sorted(self.verified_stickers), n=3, cutoff=0.45
                    )
                    hint = f" (closest: {', '.join(suggestions)})" if suggestions else ""
                    errors.append(f"Unknown sticker name '{st_name}'{hint}")

        for pat in (
            r'sticker\s*:\s*"([a-z0-9_]+)"',
            r'(?:headerSticker|footerIcon|bottomSticker|iconSticker)\s*=\s*"([a-z0-9_]+)"',
        ):
            for m in re.finditer(pat, code):
                checked_stickers += 1
                st_name = m.group(1)
                if self.verified_stickers and st_name not in self.verified_stickers:
                    suggestions = difflib.get_close_matches(
                        st_name, sorted(self.verified_stickers), n=3, cutoff=0.45
                    )
                    hint = f" (closest: {', '.join(suggestions)})" if suggestions else ""
                    errors.append(f"Unknown sticker '{st_name}'{hint}")
        metrics["stickers_checked"] = checked_stickers

        # 3. Locked V3 Typography, Arabic RTL & Visual bans
        for m in re.finditer(
            r"""letterSpacing\s*:\s*['"]?\s*([0-9]*\.?[0-9]+)(?:px|em|rem)?\s*['"]?""",
            cleaned,
        ):
            try:
                if float(m.group(1)) > 0:
                    line_no = cleaned[: m.start()].count("\n") + 1
                    errors.append(
                        f"[line {line_no}] Forbidden positive letterSpacing ({m.group(1)}) breaks Arabic glyph shaping."
                    )
            except ValueError:
                pass

        for m in re.finditer(r"\btextTransform\b", cleaned):
            line_no = cleaned[: m.start()].count("\n") + 1
            errors.append(f"[line {line_no}] Forbidden textTransform property.")

        for m in re.finditer(r"\bscaleX\s*\(", cleaned):
            line_no = cleaned[: m.start()].count("\n") + 1
            errors.append(f"[line {line_no}] Forbidden scaleX() text/layout stretch.")

        for m in re.finditer(r"""\.split\(\s*(?:""|'')\s*\)""", cleaned):
            line_no = cleaned[: m.start()].count("\n") + 1
            errors.append(f"[line {line_no}] Forbidden .split('') breaks Arabic ligatures.")

        for m in re.finditer(r"\bbackdropFilter\b|\bblur\s*\(", cleaned):
            line_no = cleaned[: m.start()].count("\n") + 1
            errors.append(f"[line {line_no}] Forbidden CSS blur()/backdropFilter.")

        for m in re.finditer(r"\b(?:sectionTitle|lessonLabel)\s*=\s*\{\s*<", cleaned):
            line_no = cleaned[: m.start()].count("\n") + 1
            errors.append(
                f"[line {line_no}] Non-string JSX passed to sectionTitle/lessonLabel causes [object Object] header bug; pass a plain string."
            )

        for m in re.finditer(r"<tspan\b[^>]*\bdirection\b", cleaned):
            line_no = cleaned[: m.start()].count("\n") + 1
            errors.append(
                f"[line {line_no}] Forbidden <tspan direction=...> inside SVG causes glyph overlap in Chromium; keep SVG <text> single-script and place mixed RTL+LTR titles in HTML <div> above <svg>."
            )

        for svg_m in re.finditer(r"<svg\b[^>]*>([\s\S]*?)</svg>", cleaned):
            svg_body = svg_m.group(1)
            svg_base = svg_m.start(1)
            for txt_m in re.finditer(r"<text\b[^>]*>([\s\S]*?)</text>", svg_body):
                inner_no_tags = re.sub(r"<[^>]+>", " ", txt_m.group(1))
                literal_txt = re.sub(r"\{[A-Za-z_][\w.]*\}", " ", inner_no_tags)
                if re.search(r"[\u0600-\u06FF]", literal_txt) and re.search(r"[A-Za-z]", literal_txt):
                    line_no = cleaned[: svg_base + txt_m.start()].count("\n") + 1
                    errors.append(
                        f"[line {line_no}] Mixed Arabic+Latin inside a single SVG <text> causes overlapping glyphs in Chromium; place mixed titles in an HTML <div dir=\"rtl\"> above <svg> and keep every SVG <text> strictly single-script."
                    )

        if not re.search(r"\bexport\s+(?:default|const|function|class|\{)", cleaned):
            errors.append("JSX module must contain at least one 'export' declaration.")

        errors.extend(check_balanced_delimiters(code))

        # Optional free syntax parse via esbuild if installed
        esbuild_bin = _find_tool("esbuild")
        if esbuild_bin and target.suffix.lower() == ".jsx":
            proc = subprocess.run(
                [esbuild_bin, str(target), "--loader=jsx", "--outfile=/dev/null"],
                env=_safe_subprocess_env(),
                capture_output=True,
                text=True,
                timeout=self.gate_timeout,
            )
            if proc.returncode != 0:
                tail = "\n".join((proc.stderr or proc.stdout or "").splitlines()[-15:])
                errors.append(f"esbuild JSX syntax error:\n{tail}")

        if "interpolate(" in cleaned and "extrapolateRight" not in cleaned:
            warnings.append("interpolate() used without explicit extrapolateRight clamp.")

        return GateResult(len(errors) == 0, gate_label, errors, warnings, metrics)

    def _gate_lesson_json(self, content: str) -> GateResult:
        errors = scan_secret_leaks(content)
        metrics: dict[str, Any] = {}
        try:
            payload = json.loads(content)
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid JSON syntax: {exc}")
            return GateResult(False, "lesson_json", errors, [], metrics)

        if isinstance(payload, dict) and isinstance(payload.get("scenes"), list):
            scenes = payload["scenes"]
        elif isinstance(payload, list):
            scenes = payload
        else:
            errors.append("Lesson JSON must be a list of {id, text} or {'scenes': [...]}.")
            return GateResult(False, "lesson_json", errors, [], metrics)

        if not scenes:
            errors.append("Lesson JSON scene list is empty.")

        seen_ids: set[str] = set()
        for idx, item in enumerate(scenes, start=1):
            if not isinstance(item, dict):
                errors.append(f"Scene #{idx} is not an object.")
                continue
            sid = item.get("id")
            text = item.get("text")
            if not isinstance(sid, str) or not re.match(r"^[a-zA-Z0-9_-]+$", sid):
                errors.append(f"Scene #{idx} invalid id {sid!r}.")
            elif sid in seen_ids:
                errors.append(f"Duplicate scene id: {sid!r}")
            else:
                seen_ids.add(sid)

            if not isinstance(text, str) or not text.strip():
                errors.append(f"Scene {sid or idx} has empty 'text'.")
                continue
            t_clean = text.strip()
            if not re.search(r"[\u0600-\u06FF]", t_clean):
                errors.append(f"Scene {sid or idx} 'text' must contain Arabic script.")
            if len(t_clean) < 20 or len(t_clean) > 950:
                errors.append(f"Scene {sid or idx} 'text' length {len(t_clean)} outside 20..950.")
            if "```" in t_clean or "**" in t_clean or re.search(r"(?m)^\s*#", t_clean):
                errors.append(f"Scene {sid or idx} 'text' contains markdown leakage.")
            if re.search(r"\b(?:TODO|TBD|FIXME|XXX)\b", t_clean, re.IGNORECASE):
                errors.append(f"Scene {sid or idx} 'text' contains placeholder markers.")

        metrics["scene_count"] = len(scenes)
        return GateResult(len(errors) == 0, "lesson_json", errors, [], metrics)

    def _gate_json(self, content: str) -> GateResult:
        errors = scan_secret_leaks(content)
        try:
            payload = json.loads(content)
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid JSON syntax: {exc}")
            return GateResult(False, "json", errors)
        if isinstance(payload, (dict, list)) and len(payload) == 0:
            errors.append("JSON payload is empty.")
        elif payload is None:
            errors.append("JSON payload is null.")
        return GateResult(len(errors) == 0, "json", errors)

    def _gate_sh(self, target: Path, code: str) -> GateResult:
        errors = scan_secret_leaks(code)
        if not code.strip():
            return GateResult(False, "sh", ["Target shell script is empty."])
        bash_bin = _find_tool("bash") or "bash"
        proc = subprocess.run(
            [bash_bin, "-n", str(target)],
            env=_safe_subprocess_env(),
            capture_output=True,
            text=True,
            timeout=self.gate_timeout,
        )
        if proc.returncode != 0:
            errors.append(f"bash -n failed: {(proc.stderr or proc.stdout).strip()}")
        return GateResult(len(errors) == 0, "sh", errors)

    def _gate_text(self, content: str) -> GateResult:
        errors = scan_secret_leaks(content)
        if len(content.strip()) < 10:
            errors.append("Target file is empty or too short (< 10 chars).")
        return GateResult(len(errors) == 0, "text", errors)


class IsolatedWorkerRunner:
    """
    Runs Isolated Executor -> Automated Gate (max 3 retries) -> Cross-Model Reviewer
    (strict max 2 fix rounds) writing ONLY to --target.
    """

    def __init__(
        self,
        client: NvidiaNIMClient,
        gate: AutomatedGate,
        executor_models: Sequence[str] = DEFAULT_EXECUTOR_MODELS,
        reviewer_models: Sequence[str] = DEFAULT_REVIEWER_MODELS,
        max_gate_retries: int = 3,
        max_review_rounds: int = 2,
        skip_review: bool = False,
        temperature: float = 0.2,
        max_tokens: int = 8192,
        timeout: float = 180.0,
        enable_thinking: bool = False,
        sticker_categories: Optional[dict[str, list[str]]] = None,
        profile: str = DEFAULT_PROFILE,
        creative: bool = False,
        read_timeout: float = DEFAULT_READ_TIMEOUT,
        require_audio_sync: bool = True,
    ) -> None:
        self.client = client
        self.gate = gate
        self.executor_models = tuple(executor_models)
        self.reviewer_models = tuple(reviewer_models)
        self.max_gate_retries = max(0, int(max_gate_retries))
        self.max_review_rounds = max(0, int(max_review_rounds))
        self.skip_review = skip_review
        self.temperature = temperature
        self.max_tokens = max_tokens
        self.timeout = timeout
        self.enable_thinking = enable_thinking
        self.profile = profile
        self.creative = creative
        self.read_timeout = read_timeout
        self.require_audio_sync = require_audio_sync
        if sticker_categories is None:
            _, cats = load_verified_stickers()
            self.sticker_categories = cats
        else:
            self.sticker_categories = sticker_categories

    @staticmethod
    def _log(msg: str) -> None:
        print(f"[nvidia_worker] {msg}", file=sys.stderr, flush=True)

    def _build_executor_system_prompt(
        self, target: Path, rules_text: str, gate_name: str
    ) -> str:
        parts = [
            f"You are the Isolated Executor model generating ONLY the complete contents of `{target.name}`.",
            "Output ONLY the raw file code/content (no prose, no explanations before or after).",
            "NEVER invent, hardcode, print, or echo API keys or secrets.",
        ]
        is_jsx_target = target.suffix.lower() in (".jsx", ".tsx")
        if gate_name in ("v3_jsx", "ts") and is_jsx_target:
            sticker_txt = format_sticker_catalog_prompt(
                self.sticker_categories, self.gate.verified_stickers
            )
            parts.append(
                "REMOTION V3 STICKER ALLOWLIST (use ONLY these exact verified names):\n"
                + sticker_txt
            )
        if is_jsx_target and (self.profile == "video" or gate_name in ("v3_jsx", "ts")):
            parts.append(
                "AUDIO-TO-SLIDE SYNC (SINGLE SOURCE OF TRUTH — VERBATIM LOCK):\n"
                "- 100% VERBATIM SPOKEN = WRITTEN IDENTITY: EVERY visible headline, card title, SVG label/example, code variable/value, callout, and quiz item MUST match the exact spoken TTS narration and examples verbatim. NEVER invent unrelated names/examples not spoken in the audio, and NEVER paraphrase away from the script.\n"
                "- Align scene durations, element enterSec/startSec/endSec timestamps, and any on-screen total duration labels strictly to the real audio lengths in the provided audio_manifest.json / timings.json.\n"
                "- Pass PLAIN STRINGS ONLY to `sectionTitle` and `lessonLabel` (NEVER JSX like `<Ltr>` or `<>` — avoids `[object Object]` header bugs)."
            )
            parts.append(
                "FIXED THEME + HIGH VISUAL CREATIVITY & KINETIC MOTION (MANDATORY):\n"
                "- Keep the exact proven Modern Light V3 layout (`V3SceneShell`, `HeroHeader` + non-overlapping corner sticker <= 44px, `SurfaceCard` animated inline `<svg>`, 2-column feature cards, `CueCalloutBanner`, and `Scene04QuizBank` with all 4 quiz `<Audio>` tracks).\n"
                "- Rich multi-element `<svg>` diagrams (`>= 6` distinct/animated primitives per content scene): draw-on connector paths (`strokeDashoffset`), moving data tokens/dots travelling along paths, layered badges/gauges/checkmarks, stepped state transitions, and visual metaphors directly tied to spoken beats (NEVER minimal 2-3 static boxes or plain flat bars!).\n"
                "- Place mixed Arabic+English titles in an HTML `<div dir=\"rtl\">` ABOVE `<svg>`, and keep EVERY `<svg><text>` strictly SINGLE-SCRIPT (NO mixed Arabic+Latin inside one `<text>` and NO `<tspan direction=...>`).\n"
                "- NEVER draw scanner circles/shapes over text, keep SVG bars/labels cleanly inside `viewBox`, keep vertical content compact (`<= 680px`) above the footer, and keep blank whitespace under 35%."
            )
            parts.append(
                "ANIMATION POLISH & KINETIC CHOREOGRAPHY (MANDATORY):\n"
                "- Use lively beat-synced choreography: staggered spring entrances (`getCueElementState`), focus/dim scaling + highlight borders (`getGroupCueStates`), `HighlighterSwipe` emphasis where helpful, verified `AnimatedSticker` accents (`<= 44px`), smooth 8-12f `getExitMotion` exits, <TransitionSeries> T=10 spring transitions via `getExplainerTransition`, and clamped `interpolate` (`extrapolateLeft/Right: 'clamp'`).\n"
                "- ZERO abrupt hard cuts or sudden un-eased pop-outs."
            )
        if rules_text.strip():
            parts.append("=== STATIC PROJECT RULES ===\n" + rules_text.strip())
        return "\n\n".join(parts)

    def _clean_output(self, raw: str, gate_name: str) -> str:
        if gate_name in ("json", "lesson_json"):
            try:
                parsed = extract_json_payload(raw)
                return json.dumps(parsed, ensure_ascii=False, indent=2) + "\n"
            except ValueError:
                pass
        code = extract_code_block(raw)
        if code and not code.endswith("\n"):
            code += "\n"
        return code

    def _write_target(self, target: Path, content: str) -> None:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8")

    def _execute_until_gate_passes(
        self,
        target: Path,
        gate_name: str,
        exec_messages: list[dict[str, str]],
    ) -> tuple[bool, GateResult, str, int]:
        """Run Executor + Automated Gate with up to max_gate_retries retries."""
        last_model = ""
        last_gate = GateResult(False, gate_name, ["Not executed"])
        attempts = 0

        for attempt_idx in range(1 + self.max_gate_retries):
            attempts = attempt_idx + 1
            self._log(
                f"Executor attempt {attempts}/{1 + self.max_gate_retries} -> {target.name}"
            )
            resp = self.client.chat(
                messages=exec_messages,
                model_chain=self.executor_models,
                temperature=self.temperature,
                max_tokens=self.max_tokens,
                timeout=self.timeout,
                enable_thinking=self.enable_thinking,
                stream=True,
                read_timeout=self.read_timeout,
            )
            last_model = resp.model
            cleaned = self._clean_output(resp.content, gate_name)
            self._write_target(target, cleaned)

            last_gate = self.gate.evaluate_target(target)
            if last_gate.passed:
                self._log(
                    f"Automated Gate PASS ({last_gate.gate_name}) via {last_model} in {resp.latency_s}s"
                )
                return True, last_gate, last_model, attempts

            self._log(
                f"Automated Gate FAIL ({last_gate.gate_name}) attempt {attempts}: {len(last_gate.errors)} error(s)"
            )
            if attempt_idx < self.max_gate_retries:
                err_text = "\n".join(f"- {e}" for e in last_gate.errors)
                exec_messages.append({"role": "assistant", "content": resp.content})
                exec_messages.append(
                    {
                        "role": "user",
                        "content": (
                            f"AUTOMATED GATE ({last_gate.gate_name}) FAILED on `{target.name}`.\n"
                            f"Fix EVERY error below and output ONLY the complete corrected file:\n"
                            f"{err_text}"
                        ),
                    }
                )

        return False, last_gate, last_model, attempts

    def _review_code(
        self,
        target: Path,
        plan_text: str,
        rules_text: str,
        code_text: str,
        executor_model: str,
        context_text: str = "",
    ) -> tuple[str, str, list[dict[str, str]], str]:
        """Run Cross-Model Reviewer (different family) and return (verdict, summary, issues, reviewer_model)."""
        exec_fam = model_family(executor_model)
        # Prefer reviewer models from a different family than the executor that produced the code
        diff_fam_chain = [m for m in self.reviewer_models if model_family(m) != exec_fam]
        reviewer_chain = tuple(diff_fam_chain) if diff_fam_chain else self.reviewer_models

        sys_prompt = (
            "You are a STRICT, ADVERSARIAL Independent Cross-Model Code Reviewer.\n"
            "Assume subtle defects exist; verify the target code ruthlessly against the Task Plan and Static Project Rules.\n"
            "Do NOT rubber-stamp passing code — report every concrete typo, alignment, or visual-depth flaw.\n"
        )
        if self.profile == "video" and target.suffix.lower() in (".jsx", ".tsx"):
            sys_prompt += (
                "AUDIO-VISUAL SYNC REJECTION GATE (MANDATORY): REJECT (return verdict \"REQUEST_CHANGES\") "
                "any .jsx/.tsx where on-screen titles, bullets, SVG labels/examples, code snippets, callouts, quiz answers, or on-screen total duration labels "
                "do NOT match the spoken TTS narration script verbatim (including invented names/examples not in the audio), OR where scene durations / element timestamps "
                "(enterSec/startSec/endSec) do NOT match the provided per-scene audio durations (audio_manifest.json / timings JSON).\n"
                "STRICT ADVERSARIAL VISUAL & TYPO GATE (MANDATORY): Hunt for and REJECT (return verdict \"REQUEST_CHANGES\") "
                "any .jsx/.tsx with ANY subtle Arabic typo/grammatical error, unisolated English/number/bracket inside Arabic text (missing `<Ltr>`), "
                "double-wrapped `<CueMotionBox>`, non-string JSX (e.g. `<Ltr>` or `<>`) passed to `sectionTitle` or `lessonLabel` (`[object Object]`), "
                "mixed Arabic+Latin inside a single SVG `<text>` or `<tspan direction=...>` (word overlap), shapes/circles drawn over text, "
                "vertical crowding near the bottom progress bar (`> 680px` stack), rigid repetitive text-only cards, `> 35%` blank whitespace, "
                "OR visually flat/minimal SVGs (`< 6` distinct/animated primitives, missing animated draw-on `strokeDashoffset` paths, moving tokens, or spoken-beat visual metaphors).\n"
                "ANIMATION POLISH CHECK: Verify lively beat-synced choreography and smooth spring/easing transitions (`getExitMotion`, `TransitionSeries` + `getExplainerTransition`, clamped `interpolate`) with NO abrupt hard cuts.\n"
            )
        sys_prompt += (
            "Return ONLY valid JSON with exact structure:\n"
            '{"verdict": "APPROVE" | "REQUEST_CHANGES", "summary": "1-2 concise sentences", '
            '"issues": [{"severity": "high|medium|low", "location": "line/symbol", '
            '"detail": "concrete defect", "fix": "minimal fix"}]}'
        )
        rules_block = (
            rules_text.strip()
            if rules_text.strip()
            else "(No external static rules file provided)"
        )
        context_section = (
            f"AUDIO & TIMING CONTEXT (SINGLE SOURCE OF TRUTH):\n{context_text.strip()}\n\n"
            if context_text.strip()
            else ""
        )
        user_msg = (
            f"TARGET FILE: {target.name}\n\n"
            f"TASK PLAN:\n{plan_text.strip()}\n\n"
            f"STATIC RULES:\n{rules_block}\n\n"
            f"{context_section}"
            f"CURRENT CODE IN `{target.name}`:\n```\n{code_text}\n```"
        )
        messages = [
            {"role": "system", "content": sys_prompt},
            {"role": "user", "content": user_msg},
        ]

        self._log(f"Cross-Model Reviewer checking {target.name}...")
        for fmt_try in range(2):
            resp = self.client.chat(
                messages=messages,
                model_chain=reviewer_chain,
                temperature=0.1,
                max_tokens=min(4096, self.max_tokens),
                response_format={"type": "json_object"} if fmt_try == 0 else None,
                timeout=self.timeout,
                enable_thinking=self.enable_thinking,
                stream=True,
                read_timeout=self.read_timeout,
            )
            try:
                parsed = extract_json_payload(resp.content)
                if not isinstance(parsed, dict) or "verdict" not in parsed:
                    raise ValueError("Missing 'verdict' key in Reviewer JSON")
                raw_verdict = str(parsed.get("verdict") or "").strip().upper()
                verdict = (
                    "APPROVE"
                    if raw_verdict in ("APPROVE", "APPROVED", "PASS")
                    else "REQUEST_CHANGES"
                )
                summary = str(parsed.get("summary") or "").strip() or verdict
                raw_issues = parsed.get("issues") or []
                issues: list[dict[str, str]] = []
                if isinstance(raw_issues, list):
                    for item in raw_issues:
                        if isinstance(item, dict):
                            issues.append(
                                {
                                    "severity": str(item.get("severity") or "medium"),
                                    "location": str(item.get("location") or target.name),
                                    "detail": str(item.get("detail") or ""),
                                    "fix": str(item.get("fix") or ""),
                                }
                            )
                        elif str(item).strip():
                            issues.append(
                                {
                                    "severity": "medium",
                                    "location": target.name,
                                    "detail": str(item),
                                    "fix": "",
                                }
                            )
                if verdict == "REQUEST_CHANGES" and not issues:
                    issues.append(
                        {
                            "severity": "medium",
                            "location": target.name,
                            "detail": summary,
                            "fix": "Address the reviewer summary above.",
                        }
                    )
                if verdict == "APPROVE" and (
                    any(i["severity"].lower() in ("high", "medium") for i in issues)
                    or len(issues) >= 2
                ):
                    verdict = "REQUEST_CHANGES"
                    if not summary.startswith("[STRICT_OVERRIDE]"):
                        summary = f"[STRICT_OVERRIDE] {summary}"
                return verdict, summary, issues, resp.model
            except ValueError as exc:
                if fmt_try == 0:
                    messages.append({"role": "assistant", "content": resp.content})
                    messages.append(
                        {
                            "role": "user",
                            "content": f"Invalid JSON ({exc}). Reply ONLY with valid JSON containing verdict, summary, and issues.",
                        }
                    )
                    continue
                return (
                    "REQUEST_CHANGES",
                    f"Reviewer output could not be parsed as JSON ({exc}).",
                    [
                        {
                            "severity": "high",
                            "location": target.name,
                            "detail": f"Unparseable reviewer JSON: {exc}",
                            "fix": "Escalate to Neon for manual inspection.",
                        }
                    ],
                    resp.model,
                )

        raise RuntimeError("Unreachable reviewer state")

    def run(
        self,
        plan_path: Path,
        target_path: Path,
        rules_path: Optional[Path] = None,
        context_files: Sequence[Path] = (),
        fresh: bool = False,
        review_only: bool = False,
    ) -> dict[str, Any]:
        t0 = time.monotonic()
        plan_text = plan_path.read_text(encoding="utf-8", errors="replace").strip()
        if not plan_text:
            raise ValueError(f"Task plan file is empty: {plan_path}")

        rules_text = ""
        if rules_path is not None and rules_path.is_file():
            rules_text = rules_path.read_text(encoding="utf-8", errors="replace")

        target = target_path.resolve()
        gate_name = self.gate.resolve_gate_name(target)

        auto_injected_jsx_schema = False
        audio_sync_verified = False
        raw_context_texts: list[str] = []
        review_context_chunks: list[str] = []
        context_chunks: list[str] = []
        for cf in context_files:
            raw_txt = cf.read_text(encoding="utf-8", errors="replace")
            raw_context_texts.append(raw_txt)
            txt = raw_txt
            if len(txt) > 12000:
                txt = txt[:12000] + "\n...[truncated]..."
            chunk = f"=== CONTEXT FILE: {cf.name} ===\n{txt}"
            context_chunks.append(chunk)
            review_context_chunks.append(chunk)

        is_video_jsx = (
            self.profile == "video" and target.suffix.lower() in (".jsx", ".tsx")
        )
        if is_video_jsx:
            if self.require_audio_sync:
                sync_ok, missing = validate_video_audio_sync_context(
                    plan_text, context_files, raw_context_texts
                )
                if not sync_ok:
                    raise ValueError(
                        "VIDEO AUDIO-SYNC GUARD FAILED (Single Source of Truth): "
                        + " ".join(missing)
                    )
            audio_sync_verified = True

        has_jsx_context = any(
            cf.suffix.lower() in (".jsx", ".tsx") for cf in context_files
        )
        if is_video_jsx and not has_jsx_context:
            context_chunks.append(
                "=== AUTO-INJECTED REMOTION V3 COMPACT PROP SCHEMA (use ONLY exact props) ===\n"
                + REMOTION_V3_COMPACT_PROP_SCHEMA
            )
            auto_injected_jsx_schema = True
            self._log(
                "Auto-injected compact Remotion V3 JSX prop schema (no .jsx/.tsx --context-file provided)"
            )

        if not fresh and target.is_file():
            existing = target.read_text(encoding="utf-8", errors="replace")
            if existing.strip():
                if len(existing) > 16000:
                    existing = existing[:16000] + "\n...[truncated]..."
                context_chunks.append(
                    f"=== EXISTING TARGET `{target.name}` (update in place) ===\n{existing}"
                )

        sys_prompt = self._build_executor_system_prompt(target, rules_text, gate_name)
        user_prompt = f"TARGET PATH: {target.name}\n\nTASK PLAN:\n{plan_text}"
        if context_chunks:
            user_prompt += "\n\n" + "\n\n".join(context_chunks)

        exec_messages: list[dict[str, str]] = [
            {"role": "system", "content": sys_prompt},
            {"role": "user", "content": user_prompt},
        ]

        # Warn if explicitly configured chains share the same family
        exec_fam0 = model_family(self.executor_models[0])
        rev_fam0 = model_family(self.reviewer_models[0])
        family_warning = ""
        if exec_fam0 == rev_fam0 and not self.skip_review:
            family_warning = (
                f"Configured primary executor and reviewer share family '{exec_fam0}'."
            )

        # Phase 1: Isolated Execution + Automated Gate (max 3 retries)
        total_gate_attempts = 0
        if review_only and target.is_file():
            gate_res = self.gate.evaluate_target(target)
            total_gate_attempts = 1
            exec_model = self.executor_models[0]
            if gate_res.passed:
                self._log(
                    f"Automated Gate PASS ({gate_res.gate_name}) on existing {target.name} (--review-only)"
                )
                gate_ok = True
            else:
                self._log(
                    f"Existing {target.name} failed initial gate ({len(gate_res.errors)} error(s)); invoking Executor"
                )
                err_text = "\n".join(f"- {e}" for e in gate_res.errors)
                exec_messages.append(
                    {
                        "role": "user",
                        "content": (
                            f"EXISTING `{target.name}` FAILED AUTOMATED GATE ({gate_res.gate_name}):\n"
                            f"{err_text}\nFix EVERY error and output ONLY the complete corrected file."
                        ),
                    }
                )
                gate_ok, gate_res, exec_model, attempts = self._execute_until_gate_passes(
                    target, gate_name, exec_messages
                )
                total_gate_attempts += attempts
        else:
            gate_ok, gate_res, exec_model, attempts = self._execute_until_gate_passes(
                target, gate_name, exec_messages
            )
            total_gate_attempts += attempts

        if not gate_ok:
            return {
                "exit_code": 1,
                "status": "GATE_FAILED",
                "profile": self.profile,
                "creative": self.creative,
                "read_timeout": self.read_timeout,
                "auto_injected_jsx_schema": auto_injected_jsx_schema,
                "audio_sync_verified": audio_sync_verified,
                "target": str(target),
                "rules_path": str(rules_path) if rules_path else "none",
                "executor_model": exec_model,
                "executor_family": model_family(exec_model or self.executor_models[0]),
                "reviewer_model": "not_run",
                "reviewer_family": "n/a",
                "family_warning": family_warning,
                "gate_name": gate_res.gate_name,
                "gate_passed": False,
                "gate_attempts": total_gate_attempts,
                "gate_errors": list(gate_res.errors),
                "review_verdict": "NOT_RUN",
                "review_fix_rounds": 0,
                "max_review_rounds": self.max_review_rounds,
                "review_summary": "Skipped because Automated Gate failed after retries.",
                "review_issues": [],
                "escalation_summary": list(gate_res.errors[:5]),
                "telemetry": dict(self.client.telemetry),
                "duration_s": round(time.monotonic() - t0, 3),
                "git_diff": collect_git_diff_summary(target),
            }

        if self.skip_review:
            return {
                "exit_code": 0,
                "status": "APPROVED",
                "profile": self.profile,
                "creative": self.creative,
                "read_timeout": self.read_timeout,
                "auto_injected_jsx_schema": auto_injected_jsx_schema,
                "audio_sync_verified": audio_sync_verified,
                "target": str(target),
                "rules_path": str(rules_path) if rules_path else "none",
                "executor_model": exec_model,
                "executor_family": model_family(exec_model),
                "reviewer_model": "skipped",
                "reviewer_family": "n/a",
                "family_warning": family_warning,
                "gate_name": gate_res.gate_name,
                "gate_passed": True,
                "gate_attempts": total_gate_attempts,
                "gate_errors": [],
                "review_verdict": "SKIPPED",
                "review_fix_rounds": 0,
                "max_review_rounds": self.max_review_rounds,
                "review_summary": "Cross-model review skipped (--skip-review).",
                "review_issues": [],
                "escalation_summary": [],
                "telemetry": dict(self.client.telemetry),
                "duration_s": round(time.monotonic() - t0, 3),
                "git_diff": collect_git_diff_summary(target),
            }

        # Phase 2: Cross-Model Review (strict max 2 fix rounds)
        fix_rounds = 0
        reviewer_model = ""
        verdict = "REQUEST_CHANGES"
        review_summary = ""
        issues: list[dict[str, str]] = []

        for round_idx in range(1 + self.max_review_rounds):
            current_code = target.read_text(encoding="utf-8", errors="replace")
            verdict, review_summary, issues, reviewer_model = self._review_code(
                target=target,
                plan_text=plan_text,
                rules_text=rules_text,
                code_text=current_code,
                executor_model=exec_model,
                context_text="\n\n".join(review_context_chunks),
            )
            if verdict == "APPROVE":
                return {
                    "exit_code": 0,
                    "status": "APPROVED",
                    "profile": self.profile,
                    "creative": self.creative,
                    "read_timeout": self.read_timeout,
                    "auto_injected_jsx_schema": auto_injected_jsx_schema,
                    "audio_sync_verified": audio_sync_verified,
                    "target": str(target),
                    "rules_path": str(rules_path) if rules_path else "none",
                    "executor_model": exec_model,
                    "executor_family": model_family(exec_model),
                    "reviewer_model": reviewer_model,
                    "reviewer_family": model_family(reviewer_model),
                    "family_warning": family_warning,
                    "gate_name": gate_res.gate_name,
                    "gate_passed": True,
                    "gate_attempts": total_gate_attempts,
                    "gate_errors": [],
                    "review_verdict": verdict,
                    "review_fix_rounds": fix_rounds,
                    "max_review_rounds": self.max_review_rounds,
                    "review_summary": review_summary,
                    "review_issues": [],
                    "escalation_summary": [],
                    "telemetry": dict(self.client.telemetry),
                    "duration_s": round(time.monotonic() - t0, 3),
                    "git_diff": collect_git_diff_summary(target),
                }

            if round_idx >= self.max_review_rounds:
                break

            fix_rounds += 1
            issue_lines = []
            for idx, iss in enumerate(issues, start=1):
                line = f"{idx}. [{iss.get('severity', 'medium')}] {iss.get('location', target.name)}: {iss.get('detail', '')}"
                if iss.get("fix"):
                    line += f" -> Fix: {iss['fix']}"
                issue_lines.append(line)

            exec_messages.append(
                {
                    "role": "user",
                    "content": (
                        f"CROSS-MODEL REVIEWER ({reviewer_model}) REQUESTED CHANGES "
                        f"(Fix Round {fix_rounds}/{self.max_review_rounds}):\n"
                        f"Summary: {review_summary}\n"
                        + "\n".join(issue_lines)
                        + f"\n\nFix ALL issues above in `{target.name}` while preserving full compliance "
                        "with Static Rules and Task Plan. Output ONLY the complete updated file."
                    ),
                }
            )
            gate_ok, gate_res, exec_model, attempts = self._execute_until_gate_passes(
                target, gate_name, exec_messages
            )
            total_gate_attempts += attempts
            if not gate_ok:
                return {
                    "exit_code": 1,
                    "status": "GATE_FAILED",
                    "profile": self.profile,
                    "creative": self.creative,
                    "read_timeout": self.read_timeout,
                    "auto_injected_jsx_schema": auto_injected_jsx_schema,
                    "audio_sync_verified": audio_sync_verified,
                    "target": str(target),
                    "rules_path": str(rules_path) if rules_path else "none",
                    "executor_model": exec_model,
                    "executor_family": model_family(exec_model),
                    "reviewer_model": reviewer_model,
                    "reviewer_family": model_family(reviewer_model),
                    "family_warning": family_warning,
                    "gate_name": gate_res.gate_name,
                    "gate_passed": False,
                    "gate_attempts": total_gate_attempts,
                    "gate_errors": list(gate_res.errors),
                    "review_verdict": "REQUEST_CHANGES",
                    "review_fix_rounds": fix_rounds,
                    "max_review_rounds": self.max_review_rounds,
                    "review_summary": review_summary,
                    "review_issues": issues,
                    "escalation_summary": list(gate_res.errors[:5]),
                    "telemetry": dict(self.client.telemetry),
                    "duration_s": round(time.monotonic() - t0, 3),
                    "git_diff": collect_git_diff_summary(target),
                }

        # Still unresolved after strict max 2 fix rounds -> escalate to Neon
        escalation = [
            f"[{i.get('severity', 'medium')}] {i.get('location', target.name)}: {i.get('detail', '')}"
            for i in issues[:5]
        ] or [review_summary]

        return {
            "exit_code": 2,
            "status": "ESCALATED_TO_NEON",
            "profile": self.profile,
            "creative": self.creative,
            "read_timeout": self.read_timeout,
            "auto_injected_jsx_schema": auto_injected_jsx_schema,
            "audio_sync_verified": audio_sync_verified,
            "target": str(target),
            "rules_path": str(rules_path) if rules_path else "none",
            "executor_model": exec_model,
            "executor_family": model_family(exec_model),
            "reviewer_model": reviewer_model,
            "reviewer_family": model_family(reviewer_model),
            "family_warning": family_warning,
            "gate_name": gate_res.gate_name,
            "gate_passed": True,
            "gate_attempts": total_gate_attempts,
            "gate_errors": [],
            "review_verdict": verdict,
            "review_fix_rounds": fix_rounds,
            "max_review_rounds": self.max_review_rounds,
            "review_summary": review_summary,
            "review_issues": issues,
            "escalation_summary": escalation,
            "telemetry": dict(self.client.telemetry),
            "duration_s": round(time.monotonic() - t0, 3),
            "git_diff": collect_git_diff_summary(target),
        }


def collect_git_diff_summary(target: Path) -> str:
    """Return concise git diff --stat (or untracked new-file stat) without full code dumps."""
    resolved = target.resolve()
    env = _safe_subprocess_env()
    try:
        top_proc = subprocess.run(
            ["git", "-C", str(resolved.parent), "rev-parse", "--show-toplevel"],
            env=env,
            capture_output=True,
            text=True,
            timeout=10,
        )
    except Exception:
        top_proc = None

    lines_cnt = len(resolved.read_text(encoding="utf-8", errors="replace").splitlines()) if resolved.is_file() else 0
    bytes_cnt = resolved.stat().st_size if resolved.is_file() else 0

    if not top_proc or top_proc.returncode != 0:
        return f"outside git repo: {resolved} ({lines_cnt} lines, {bytes_cnt} bytes)"

    git_root = Path(top_proc.stdout.strip()).resolve()
    try:
        rel = str(resolved.relative_to(git_root))
    except ValueError:
        rel = str(resolved)

    diff_proc = subprocess.run(
        ["git", "-C", str(git_root), "diff", "--stat", "--", rel],
        env=env,
        capture_output=True,
        text=True,
        timeout=10,
    )
    stat_out = (diff_proc.stdout or "").strip()
    if stat_out:
        return stat_out

    st_proc = subprocess.run(
        ["git", "-C", str(git_root), "status", "--short", "--", rel],
        env=env,
        capture_output=True,
        text=True,
        timeout=10,
    )
    st_out = (st_proc.stdout or "").strip()
    if st_out.startswith("??"):
        return f"untracked new file: {rel} ({lines_cnt} lines, {bytes_cnt} bytes) [{st_out}]"
    if st_out:
        return f"{st_out} ({lines_cnt} lines, {bytes_cnt} bytes)"
    return f"no working-tree diff: {rel} ({lines_cnt} lines, {bytes_cnt} bytes)"


def format_concise_report(report: dict[str, Any]) -> str:
    """Render concise status + git diff --stat summary for Neon."""
    tel = report.get("telemetry", {})
    gate_flag = "PASS" if report.get("gate_passed") else "FAIL"
    profile_name = report.get("profile", DEFAULT_PROFILE)
    read_timeout = int(report.get("read_timeout", DEFAULT_READ_TIMEOUT))
    profile_extras: list[str] = []
    if report.get("creative"):
        profile_extras.append(f"creative, read_timeout={read_timeout}s")
    else:
        profile_extras.append(f"read_timeout={read_timeout}s")
    if report.get("auto_injected_jsx_schema"):
        profile_extras.append("auto_jsx_schema=True")
    if report.get("audio_sync_verified"):
        profile_extras.append("audio_sync=LOCKED")
    lines = [
        f"STATUS: {report['status']}",
        f"PROFILE: {profile_name} ({', '.join(profile_extras)})",
        f"TARGET: {report['target']}",
        f"RULES: {report['rules_path']}",
        f"EXECUTOR: {report['executor_model']} (family={report['executor_family']})",
        f"REVIEWER: {report['reviewer_model']} (family={report['reviewer_family']})",
        f"GATE: {report['gate_name']} | {gate_flag} | attempts={report['gate_attempts']}",
        (
            f"REVIEW: verdict={report['review_verdict']} | "
            f"fix_rounds={report['review_fix_rounds']}/{report['max_review_rounds']} | "
            f"{report['review_summary']}"
        ),
        (
            f"TELEMETRY: calls={tel.get('calls', 0)} | fallbacks={tel.get('fallbacks', 0)} | "
            f"tokens={tel.get('total_tokens', 0)} | elapsed={report['duration_s']}s"
        ),
    ]
    if report.get("family_warning"):
        lines.append(f"WARNING: {report['family_warning']}")
    if report.get("escalation_summary"):
        lines.append("ESCALATION (Neon):")
        for item in report["escalation_summary"]:
            lines.append(f"  - {item}")
    lines.append("GIT DIFF STAT:")
    for dl in str(report.get("git_diff", "")).splitlines():
        lines.append(f"  {dl}")
    return "\n".join(lines)


_CLIP_ORDER: dict[str, int] = {
    "scene1": 1,
    "scene2": 2,
    "scene3": 3,
    "quiz_intro": 4,
    "quiz_q1": 5,
    "quiz_a1": 6,
}


def _extract_script_and_manifest(
    context_files: Sequence[Path],
) -> tuple[dict[str, str], dict[str, float]]:
    """Load clip_id -> expected Arabic text and clip_id -> duration_sec from context JSONs."""
    scripts: dict[str, str] = {}
    durations: dict[str, float] = {}
    for cf in context_files:
        if not cf.is_file() or cf.suffix.lower() != ".json":
            continue
        try:
            data = json.loads(cf.read_text(encoding="utf-8", errors="replace"))
        except Exception:
            continue
        if isinstance(data, list):
            for item in data:
                if isinstance(item, dict) and item.get("id") and item.get("text"):
                    scripts[str(item["id"])] = str(item["text"])
        elif isinstance(data, dict):
            if isinstance(data.get("scenes"), list):
                for item in data["scenes"]:
                    if isinstance(item, dict) and item.get("id") and item.get("text"):
                        scripts[str(item["id"])] = str(item["text"])
            if isinstance(data.get("clips"), dict):
                for cid, meta in data["clips"].items():
                    if isinstance(meta, dict) and "duration_sec" in meta:
                        try:
                            durations[str(cid)] = float(meta["duration_sec"])
                        except (TypeError, ValueError):
                            pass
    return scripts, durations


def _clip_sort_key(stem: str) -> tuple[int, int, str]:
    s = stem.lower()
    m_sc = re.match(r"^scene(\d+)$", s)
    if m_sc:
        return (0, int(m_sc.group(1)), stem)
    if s == "quiz_intro":
        return (1, 0, stem)
    m_q = re.match(r"^quiz_q(\d+)$", s)
    if m_q:
        return (2, int(m_q.group(1)) * 2, stem)
    m_a = re.match(r"^quiz_a(\d+)$", s)
    if m_a:
        return (2, int(m_a.group(1)) * 2 + 1, stem)
    return (9, _CLIP_ORDER.get(s, 99), stem)


def _map_still_stem_to_clip_id(stem: str) -> str:
    s = stem.lower()
    if s in _CLIP_ORDER:
        return s
    m = re.match(r"^(scene\d+|quiz_intro|quiz_q\d+|quiz_a\d+)(?:_|$)", s)
    if m:
        return m.group(1)
    return stem


def listen_audio_with_omni(
    audio_path: Path,
    client: NvidiaNIMClient,
    context_files: Sequence[Path] = (),
    brief_out: Optional[Path] = None,
    model: str = "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
    timeout: float = 90.0,
) -> dict[str, Any]:
    """Send generated .wav audio clips to Omni Audio NIM model for real listening & beat timing extraction."""
    if not audio_path.exists():
        raise FileNotFoundError(f"--listen-audio path not found: {audio_path}")

    wav_files = (
        [audio_path]
        if audio_path.is_file()
        else sorted(
            [p for p in audio_path.iterdir() if p.is_file() and p.suffix.lower() == ".wav"],
            key=lambda p: _clip_sort_key(p.stem),
        )
    )
    if not wav_files:
        raise FileNotFoundError(f"No .wav files found in: {audio_path}")

    scripts, durations = _extract_script_and_manifest(context_files)
    t0 = time.monotonic()
    clips_out: dict[str, Any] = {}
    clip_order: list[str] = []
    all_matched = True

    sys_prompt = (
        "You are an Arabic + Python Technical Audio Alignment Listener. "
        "Listen carefully to the WAV audio clip and return ONLY valid JSON with exact structure:\n"
        '{"clip_id": "...", "duration_sec": 0.0, "heard_text": "...", '
        '"matches_script": true, "mispronunciations": [], '
        '"beats": [{"phrase": "...", "startSec": 0.0, "endSec": 0.0}]}'
    )

    for wav_p in wav_files:
        cid = wav_p.stem
        clip_order.append(cid)
        expected_text = scripts.get(cid, "(Not provided)")
        manifest_dur = durations.get(cid, 0.0)
        wav_b64 = base64.b64encode(wav_p.read_bytes()).decode("ascii")
        user_text = (
            f"Listen to clip `{cid}` (manifest duration={manifest_dur:.2f}s).\n"
            f"Expected narration script: {expected_text}\n"
            "Transcribe what you actually hear, verify whether every word matches cleanly, "
            "flag any mispronunciation, and return 2-4 key visual beat timestamps (startSec, endSec) "
            "inside the clip duration."
        )
        messages: list[dict[str, Any]] = [
            {"role": "system", "content": sys_prompt},
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": user_text},
                    {"type": "input_audio", "input_audio": {"data": wav_b64, "format": "wav"}},
                ],
            },
        ]
        resp = client.chat(
            messages=messages,
            model_chain=[model],
            temperature=0.1,
            max_tokens=1024,
            response_format={"type": "json_object"},
            timeout=timeout,
            enable_thinking=False,
            stream=False,
            read_timeout=timeout,
        )
        parsed: dict[str, Any] = {}
        try:
            obj = extract_json_payload(resp.content)
            if isinstance(obj, dict):
                parsed = obj
        except ValueError:
            parsed = {"heard_text": resp.content.strip(), "matches_script": False, "beats": []}

        entry = {
            "clip_id": str(parsed.get("clip_id") or cid),
            "duration_sec": float(parsed.get("duration_sec") or manifest_dur or 0.0),
            "heard_text": str(parsed.get("heard_text") or "").strip(),
            "matches_script": bool(parsed.get("matches_script", True)),
            "mispronunciations": list(parsed.get("mispronunciations") or []),
            "beats": list(parsed.get("beats") or []),
            "model": resp.model,
        }
        if not entry["matches_script"]:
            all_matched = False
        clips_out[cid] = entry

    result: dict[str, Any] = {
        "exit_code": 0,
        "status": "AUDIO_BRIEF_READY",
        "model": model,
        "clip_count": len(clip_order),
        "clip_order": clip_order,
        "all_matched": all_matched,
        "clips": clips_out,
        "telemetry": dict(client.telemetry),
        "duration_s": round(time.monotonic() - t0, 3),
    }
    if brief_out is not None:
        brief_out.parent.mkdir(parents=True, exist_ok=True)
        brief_out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return result


def review_stills_with_vision(
    stills_path: Path,
    client: NvidiaNIMClient,
    context_files: Sequence[Path] = (),
    model_chain: Optional[Sequence[str]] = None,
    timeout: float = 90.0,
    strict: bool = True,
    dual_check: bool = True,
    min_richness: int = 7,
) -> dict[str, Any]:
    """Visually inspect rendered Remotion PNG stills via dual Vision NIMs for overlap, BiDi, typos, clipping, richness, and script alignment."""
    if not stills_path.exists():
        raise FileNotFoundError(f"--vision-review path not found: {stills_path}")

    png_files = (
        [stills_path]
        if stills_path.is_file()
        else sorted(
            [p for p in stills_path.iterdir() if p.is_file() and p.suffix.lower() == ".png"],
            key=lambda p: p.stem,
        )
    )
    if not png_files:
        raise FileNotFoundError(f"No .png files found in: {stills_path}")

    scripts, _ = _extract_script_and_manifest(context_files)
    chain = list(model_chain or MODEL_PROFILES["vision"]["executors"])
    t0 = time.monotonic()
    frames_report: dict[str, Any] = {}
    all_approved = True
    failed_frames: list[str] = []

    strict_sys_prompt = (
        "You are a STRICT, ADVERSARIAL Visual QA Inspector for Arabic/Python educational frames (720x900).\n"
        "List up to 6 key visible headings/numbers in `ocr_visible_text` (keep concise so JSON never truncates), "
        "rate SVG/layout visual creativity (`visual_richness_score` 1-10), and hunt ruthlessly for REAL visual defects (NEVER invent typos or report words not visibly rendered):\n"
        "1. text_overlap: ANY colliding, touching, or stacked Arabic/English words, icons, or SVG shapes.\n"
        "2. bidi_broken: detached/reversed Arabic letters, inverted numbers/brackets, or mangled footer/header BiDi.\n"
        "3. clipping_overflow: cut-off labels, bars exceeding box limits, or content colliding with top/bottom chrome.\n"
        "4. literal_bug: `[object Object]`, literal `<Ltr>` tags, raw syntax colors, or missing text.\n"
        "5. typo: ONLY clearly misrendered/garbled text visibly present in the image (do not invent spelling complaints).\n"
        "6. script_mismatch: visible text/examples/numbers diverging from the scene's expected Arabic narration script.\n"
        "7. low_visual_richness: minimal/flat 2-3 static boxes without animated draw-on paths, moving tokens, or rich visual metaphors (score < 7).\n"
        "8. spacing_alignment: uneven padding, cramped cards, or misaligned SVG labels.\n"
        "NEVER rubber-stamp. Return ONLY valid JSON (<= 5 issues):\n"
        '{"ocr_visible_text": ["..."], "visual_richness_score": 8, '
        '"verdict": "APPROVE" | "REQUEST_CHANGES", "summary": "1 concise sentence", '
        '"issues": [{"type": "text_overlap|bidi_broken|clipping_overflow|literal_bug|typo|script_mismatch|low_visual_richness|spacing_alignment", '
        '"severity": "high|medium|low", "detail": "concrete issue", "fix": "minimal fix"}]}'
    )
    critic_sys_prompt = (
        "You are an ADVERSARIAL SECOND-OPINION Visual Critic inspecting a 720x900 Arabic/Python slide.\n"
        "Assume there IS at least one subtle defect missed by the first reviewer: inspect every SVG label edge, "
        "every English/number badge, every box/border margin, and overall visual richness (`visual_richness_score` 1-10).\n"
        "List up to 6 key visible labels in `ocr_visible_text` (keep concise to avoid JSON truncation) and report ONLY verified defects (do not hallucinate unseen Arabic typos).\n"
        "Return ONLY valid JSON with exact keys (<= 5 issues):\n"
        '{"ocr_visible_text": ["..."], "visual_richness_score": 8, '
        '"verdict": "APPROVE" | "REQUEST_CHANGES", "summary": "1 concise sentence", '
        '"issues": [{"type": "text_overlap|bidi_broken|clipping_overflow|literal_bug|typo|script_mismatch|low_visual_richness|spacing_alignment", '
        '"severity": "high|medium|low", "detail": "concrete issue", "fix": "minimal fix"}]}'
    )

    hard_fail_types = {
        "text_overlap",
        "bidi_broken",
        "clipping_overflow",
        "literal_bug",
        "typo",
        "script_mismatch",
    }

    for png_p in png_files:
        cid = _map_still_stem_to_clip_id(png_p.stem)
        expected_text = scripts.get(cid, "(Not provided)")
        png_b64 = base64.b64encode(png_p.read_bytes()).decode("ascii")
        user_text = (
            f"Inspect frame `{png_p.name}` (scene `{cid}`).\n"
            f"Expected spoken Arabic narration script: {expected_text}\n"
            "List up to 6 key visible labels in `ocr_visible_text`, score `visual_richness_score` (1-10), "
            "and check strictly for typos, word overlap, broken Arabic BiDi, clipping/overflow, `[object Object]`, and spoken=written alignment."
        )
        user_content: list[dict[str, Any]] = [
            {"type": "text", "text": user_text},
            {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{png_b64}"}},
        ]

        resp1 = client.chat(
            messages=[
                {"role": "system", "content": strict_sys_prompt},
                {"role": "user", "content": user_content},
            ],
            model_chain=chain,
            temperature=0.1,
            max_tokens=6144,
            response_format={"type": "json_object"},
            timeout=timeout,
            enable_thinking=False,
            stream=False,
            read_timeout=timeout,
        )

        def _parse_vision_resp(resp_obj: NIMResponse) -> tuple[str, str, list[dict[str, Any]], list[str], Optional[int]]:
            v = "REQUEST_CHANGES"
            s = resp_obj.content.strip()[:220]
            iss: list[dict[str, Any]] = []
            ocr: list[str] = []
            score: Optional[int] = None
            try:
                obj = extract_json_payload(resp_obj.content)
                if isinstance(obj, dict):
                    raw_v = str(obj.get("verdict") or "REQUEST_CHANGES").strip().upper()
                    v = "APPROVE" if raw_v in ("APPROVE", "APPROVED", "PASS") else "REQUEST_CHANGES"
                    s = str(obj.get("summary") or s)
                    raw_ocr = obj.get("ocr_visible_text") or []
                    if isinstance(raw_ocr, list):
                        ocr = [str(x) for x in raw_ocr if str(x).strip()]
                    if obj.get("visual_richness_score") is not None:
                        try:
                            score = int(round(float(obj["visual_richness_score"])))
                        except (TypeError, ValueError):
                            score = None
                    for raw_i in (obj.get("issues") or []):
                        if isinstance(raw_i, dict):
                            item = dict(raw_i)
                            item["model"] = resp_obj.model
                            iss.append(item)
            except ValueError:
                iss = [
                    {
                        "type": "parse_error",
                        "severity": "high",
                        "detail": "Non-JSON vision response",
                        "fix": "Retry",
                        "model": resp_obj.model,
                    }
                ]
            return v, s, iss, ocr, score

        v1, s1, iss1, ocr1, sc1 = _parse_vision_resp(resp1)
        models_checked = [resp1.model]
        combined_issues = list(iss1)
        scores = [sc for sc in (sc1,) if sc is not None]
        ocr_texts = list(ocr1)
        verdict = v1
        summary = s1

        if strict and dual_check and len(chain) >= 2:
            secondary_model = chain[1] if chain[1] != resp1.model else (chain[0] if len(chain) == 1 else chain[1])
            try:
                resp2 = client.chat(
                    messages=[
                        {"role": "system", "content": critic_sys_prompt},
                        {"role": "user", "content": user_content},
                    ],
                    model_chain=[secondary_model],
                    temperature=0.1,
                    max_tokens=6144,
                    response_format={"type": "json_object"},
                    timeout=timeout,
                    enable_thinking=False,
                    stream=False,
                    read_timeout=timeout,
                )
            except NIMError as exc:
                if "503" in str(exc) or "429" in str(exc):
                    time.sleep(2.5)
                    resp2 = client.chat(
                        messages=[
                            {"role": "system", "content": critic_sys_prompt},
                            {"role": "user", "content": user_content},
                        ],
                        model_chain=[secondary_model],
                        temperature=0.1,
                        max_tokens=6144,
                        response_format={"type": "json_object"},
                        timeout=timeout,
                        enable_thinking=False,
                        stream=False,
                        read_timeout=timeout,
                    )
                else:
                    raise
            v2, s2, iss2, ocr2, sc2 = _parse_vision_resp(resp2)
            models_checked.append(resp2.model)
            combined_issues.extend(iss2)
            if sc2 is not None:
                scores.append(sc2)
            for t_item in ocr2:
                if t_item not in ocr_texts:
                    ocr_texts.append(t_item)
            if v2 != "APPROVE":
                verdict = "REQUEST_CHANGES"
                summary = f"{summary} | Critic({resp2.model}): {s2}"

        visual_richness_score: Optional[int] = min(scores) if scores else None

        if strict:
            if (
                cid.startswith("scene")
                and visual_richness_score is not None
                and visual_richness_score < min_richness
            ):
                combined_issues.append(
                    {
                        "type": "low_visual_richness",
                        "severity": "medium",
                        "detail": f"Visual richness score {visual_richness_score} < required minimum {min_richness}",
                        "fix": "Add richer animated SVG primitives, draw-on paths, and moving tokens.",
                        "model": "strict_gate",
                    }
                )
            has_hard_issue = any(
                str(i.get("severity") or "").lower() in ("high", "medium")
                or str(i.get("type") or "").lower() in hard_fail_types
                for i in combined_issues
            )
            if verdict == "APPROVE" and (has_hard_issue or len(combined_issues) >= 2):
                verdict = "REQUEST_CHANGES"
                if not summary.startswith("[STRICT_OVERRIDE]"):
                    summary = f"[STRICT_OVERRIDE] {summary}"

        if verdict != "APPROVE":
            all_approved = False
            failed_frames.append(png_p.name)

        frames_report[png_p.name] = {
            "scene_id": cid,
            "model": resp1.model,
            "models_checked": models_checked,
            "ocr_visible_text": ocr_texts,
            "visual_richness_score": visual_richness_score,
            "verdict": verdict,
            "summary": summary,
            "issues": combined_issues,
        }

    return {
        "exit_code": 0 if all_approved else 2,
        "status": "VISION_APPROVED" if all_approved else "VISION_CHANGES_REQUESTED",
        "strict": strict,
        "dual_check": dual_check and strict,
        "min_richness": min_richness,
        "frame_count": len(png_files),
        "approved": all_approved,
        "failed_frames": failed_frames,
        "frames": frames_report,
        "telemetry": dict(client.telemetry),
        "duration_s": round(time.monotonic() - t0, 3),
    }


def run_self_test() -> int:
    """Deterministic zero-network self-test suite verifying all architecture contracts."""
    with tempfile.TemporaryDirectory(prefix="nv_worker_test_") as tmp:
        root = Path(tmp)

        # 1. Static rules discovery priority + explicit missing error
        vault_rules = (
            root / "Second_Brain_Vault" / "03_Lessons_&_Fixes" / "Video_Factory_Standard.md"
        )
        vault_rules.parent.mkdir(parents=True, exist_ok=True)
        vault_rules.write_text("# V3 Standard\nUse <Ltr>.", encoding="utf-8")
        vf_repo = root / "video-factory"
        vf_repo.mkdir()
        found = discover_static_rules(repo_root=vf_repo, home_dir=root / "empty_home")
        assert found == vault_rules.resolve(), f"Expected {vault_rules}, got {found}"
        assert discover_static_rules(no_rules=True, repo_root=vf_repo) is None
        try:
            discover_static_rules(explicit_rules=root / "missing.md")
            raise AssertionError("Expected FileNotFoundError for missing --rules")
        except FileNotFoundError:
            pass

        # 2. Automated Gate .py checks + ZERO __pycache__ creation
        py_ok = root / "ok.py"
        py_ok.write_text("def greet(name: str) -> str:\n    return f'hi {name}'\n", encoding="utf-8")
        gate = AutomatedGate(verified_stickers={"rocket", "electric_plug", "zap"})
        g_ok = gate.evaluate_target(py_ok)
        assert g_ok.passed, f"Expected py pass, got {g_ok.errors}"
        assert not (root / "__pycache__").exists(), "__pycache__ must NEVER be created in target dir"

        # 3. Secret hygiene + NIM key stripping from --gate-cmd subprocess env
        leak_py = root / "leak.py"
        leak_py.write_text("TOKEN = 'nvapi-FAKEKEY1234567890'\n", encoding="utf-8")
        g_leak = gate.evaluate_target(leak_py)
        assert not g_leak.passed and "nvapi-" in "\n".join(g_leak.errors)

        old_env_key = os.environ.get("NVIDIA_API_KEY")
        try:
            os.environ["NVIDIA_API_KEY"] = "nvapi-SUPERSECRETVALUE12345"
            cmd_gate = AutomatedGate(
                gate_cmd="python3 -c 'import os, sys; sys.exit(1 if \"NVIDIA_API_KEY\" in os.environ else 0)'"
            )
            g_env = cmd_gate.evaluate_target(py_ok)
            assert g_env.passed, "NVIDIA_API_KEY must be stripped from --gate-cmd env"
        finally:
            if old_env_key is None:
                os.environ.pop("NVIDIA_API_KEY", None)
            else:
                os.environ["NVIDIA_API_KEY"] = old_env_key

        # 4. V3 JSX gate (forbidden patterns + sticker suggestion + RTL/blur bans + apostrophe safety)
        bad_jsx = root / "BadBeat.jsx"
        bad_jsx.write_text(
            """import React from "react";
export const BadBeat = ({ frame }) => {
  const v = Math.sin(frame);
  return (
    <div style={{ letterSpacing: "2px", textTransform: "uppercase", transform: "scaleX(1.2)", backdropFilter: "blur(4px)" }}>
      {"مرحبا".split("")}
      <PulseBadge />
      <AnimatedSticker name="rockett" />
      <ProceduralSfxCue name="whoosh_soft" />
    </div>
  );
""",
            encoding="utf-8",
        )
        g_bad_jsx = gate.evaluate_target(bad_jsx)
        assert not g_bad_jsx.passed
        err_blob = "\n".join(g_bad_jsx.errors)
        for token in (
            "Math.sin",
            "PulseBadge",
            "Unknown sticker name 'rockett'",
            "closest: rocket",
            "letterSpacing",
            "textTransform",
            "scaleX",
            ".split('')",
            "blur()",
            "Unclosed '{'",
        ):
            assert token in err_blob, f"Missing {token!r} in:\n{err_blob}"
        assert "whoosh_soft" not in err_blob

        good_jsx = root / "GoodBeat.jsx"
        good_jsx.write_text(
            """import React from "react";
export const GoodBeat = () => (
  <div dir="rtl">It's clean <AnimatedSticker name="rocket" /></div>
);
""",
            encoding="utf-8",
        )
        assert gate.evaluate_target(good_jsx).passed

        # 5. NIM client fallback + SSE stream parser + thinking params
        assert _model_thinking_params("nvidia/nemotron-3.5-super-vl-120b-a12b", False) == {
            "chat_template_kwargs": {"enable_thinking": False}
        }
        assert _model_thinking_params("stepfun-ai/step-5-preview", False) == {
            "reasoning_effort": "low"
        }
        assert _model_thinking_params("stepfun-ai/step-5-preview", True) == {
            "reasoning_effort": "low"
        }
        assert _model_thinking_params("nvidia/nemotron-3.5-super-vl-120b-a12b", True) == {}

        seen_calls: list[tuple[str, bool]] = []

        def mock_nim(url, payload, headers, timeout):
            b = json.loads(payload.decode("utf-8"))
            m = b["model"]
            has_rf = "response_format" in b
            seen_calls.append((m, has_rf))
            if m == "m-404":
                return 404, b"not found"
            if m == "m-503":
                return 503, b"overloaded"
            if m == "m-empty":
                return 200, json.dumps(
                    {"choices": [{"message": {"content": "", "reasoning_content": "think"}, "finish_reason": "length"}]}
                ).encode("utf-8")
            if m == "m-rf400" and has_rf:
                return 400, b"unsupported extra params"
            if m == "m-sse":
                sse_body = (
                    'data: {"choices":[{"delta":{"content":"OK_"}}]}\n\n'
                    'data: {"choices":[{"delta":{"content":"SSE"},"finish_reason":"stop"}]}\n\n'
                    'data: {"choices":[],"usage":{"prompt_tokens":5,"completion_tokens":2,"total_tokens":7}}\n\n'
                    "data: [DONE]\n\n"
                ).encode("utf-8")
                return 200, sse_body
            return 200, json.dumps(
                {"choices": [{"message": {"content": "OK"}, "finish_reason": "stop"}], "usage": {"total_tokens": 12}}
            ).encode("utf-8")

        c = NvidiaNIMClient(api_key="dummy", transport=mock_nim)
        r = c.chat(
            [{"role": "user", "content": "hi"}],
            model_chain=("m-404", "m-503", "m-empty", "m-rf400"),
            response_format={"type": "json_object"},
        )
        assert r.model == "m-rf400" and ("m-rf400", False) in seen_calls
        r_sse = c.chat([{"role": "user", "content": "hi"}], model_chain=("m-sse",))
        assert r_sse.content == "OK_SSE" and r_sse.total_tokens == 7
        try:
            NvidiaNIMClient(api_key="bad", transport=lambda u, p, h, t: (401, b"unauth")).chat(
                [{"role": "user", "content": "hi"}], model_chain=("m1",)
            )
            raise AssertionError("Expected NIMAuthError on 401")
        except NIMAuthError:
            pass

        # 6. Automated Gate retry loop: fails twice, passes on 3rd attempt (within 3 retries)
        plan_file = root / "plan.md"
        plan_file.write_text("Write add(a, b) returning a + b.", encoding="utf-8")
        target_file = root / "calc.py"
        state_retry = {"exec_n": 0, "rev_n": 0}

        def mock_gate_retry(url, payload, headers, timeout):
            b = json.loads(payload.decode("utf-8"))
            m = b["model"]
            if m.startswith("nvidia/"):
                state_retry["exec_n"] += 1
                if state_retry["exec_n"] <= 2:
                    code = "def add(a, b):\n    return a +\n"
                else:
                    code = "def add(a: int, b: int) -> int:\n    return a + b\n"
                return 200, json.dumps({"choices": [{"message": {"content": code}}]}).encode("utf-8")
            state_retry["rev_n"] += 1
            return 200, json.dumps(
                {"choices": [{"message": {"content": json.dumps({"verdict": "APPROVE", "summary": "Clean.", "issues": []})}}]}
            ).encode("utf-8")

        runner_retry = IsolatedWorkerRunner(
            client=NvidiaNIMClient(api_key="dummy", transport=mock_gate_retry),
            gate=AutomatedGate(),
            executor_models=("nvidia/nemotron-3.5-super-vl-120b-a12b",),
            reviewer_models=("z-ai/glm-5.3-flash",),
            max_gate_retries=3,
            max_review_rounds=2,
        )
        rep_retry = runner_retry.run(plan_file, target_file, rules_path=vault_rules, fresh=True)
        assert rep_retry["exit_code"] == 0 and rep_retry["status"] == "APPROVED"
        assert rep_retry["gate_attempts"] == 3 and state_retry["rev_n"] == 1
        assert rep_retry["executor_family"] == "nvidia" and rep_retry["reviewer_family"] == "z-ai"

        # 7. Automated Gate failure after 3 retries (1 + 3 = 4 attempts) skips Reviewer
        state_fail = {"rev_n": 0}

        def mock_gate_fail(url, payload, headers, timeout):
            b = json.loads(payload.decode("utf-8"))
            if b["model"].startswith("z-ai/"):
                state_fail["rev_n"] += 1
            return 200, json.dumps({"choices": [{"message": {"content": "def broken(:\n"}}]}).encode("utf-8")

        runner_fail = IsolatedWorkerRunner(
            client=NvidiaNIMClient(api_key="dummy", transport=mock_gate_fail),
            gate=AutomatedGate(),
            executor_models=("nvidia/nemotron-3.5-super-vl-120b-a12b",),
            reviewer_models=("z-ai/glm-5.3-flash",),
            max_gate_retries=3,
        )
        rep_fail = runner_fail.run(plan_file, target_file, fresh=True)
        assert rep_fail["exit_code"] == 1 and rep_fail["status"] == "GATE_FAILED"
        assert rep_fail["gate_attempts"] == 4 and state_fail["rev_n"] == 0

        # 8. Cross-model review fix loop passing on Fix Round 1
        state_fix = {"exec_n": 0, "rev_n": 0}

        def mock_fix_round1(url, payload, headers, timeout):
            b = json.loads(payload.decode("utf-8"))
            if b["model"].startswith("nvidia/"):
                state_fix["exec_n"] += 1
                if state_fix["exec_n"] == 1:
                    code = "def add(a, b):\n    return a - b\n"
                else:
                    code = "def add(a, b):\n    return a + b\n"
                return 200, json.dumps({"choices": [{"message": {"content": code}}]}).encode("utf-8")
            state_fix["rev_n"] += 1
            if state_fix["rev_n"] == 1:
                rev = {
                    "verdict": "REQUEST_CHANGES",
                    "summary": "Uses subtraction instead of addition.",
                    "issues": [{"severity": "high", "location": "line 2", "detail": "returns a - b", "fix": "return a + b"}],
                }
            else:
                rev = {"verdict": "APPROVE", "summary": "Fixed.", "issues": []}
            return 200, json.dumps({"choices": [{"message": {"content": json.dumps(rev)}}]}).encode("utf-8")

        runner_fix = IsolatedWorkerRunner(
            client=NvidiaNIMClient(api_key="dummy", transport=mock_fix_round1),
            gate=AutomatedGate(),
            executor_models=("nvidia/nemotron-3.5-super-vl-120b-a12b",),
            reviewer_models=("z-ai/glm-5.3-flash",),
            max_gate_retries=3,
            max_review_rounds=2,
        )
        rep_fix = runner_fix.run(plan_file, target_file, fresh=True)
        assert rep_fix["exit_code"] == 0 and rep_fix["status"] == "APPROVED"
        assert rep_fix["review_fix_rounds"] == 1 and state_fix["rev_n"] == 2

        # 9. Cross-model review escalation strictly after 2 unresolved fix rounds (3 reviewer calls)
        state_esc = {"rev_n": 0}

        def mock_escalate(url, payload, headers, timeout):
            b = json.loads(payload.decode("utf-8"))
            if b["model"].startswith("nvidia/"):
                return 200, json.dumps({"choices": [{"message": {"content": "def add(a, b):\n    return a + b\n"}}]}).encode("utf-8")
            state_esc["rev_n"] += 1
            rev = {
                "verdict": "REQUEST_CHANGES",
                "summary": "Still missing type hints.",
                "issues": [{"severity": "medium", "location": "add", "detail": "missing annotations", "fix": "add types"}],
            }
            return 200, json.dumps({"choices": [{"message": {"content": json.dumps(rev)}}]}).encode("utf-8")

        runner_esc = IsolatedWorkerRunner(
            client=NvidiaNIMClient(api_key="dummy", transport=mock_escalate),
            gate=AutomatedGate(),
            executor_models=("nvidia/nemotron-3.5-super-vl-120b-a12b",),
            reviewer_models=("z-ai/glm-5.3-flash",),
            max_gate_retries=3,
            max_review_rounds=2,
        )
        rep_esc = runner_esc.run(plan_file, target_file, fresh=True)
        assert rep_esc["exit_code"] == 2 and rep_esc["status"] == "ESCALATED_TO_NEON"
        assert rep_esc["review_fix_rounds"] == 2 and state_esc["rev_n"] == 3

        # 10. Multi-profile routing chains, excluded models removal, creative mode, CLI flags
        c_exec, c_rev, c_rt = resolve_profile_config("code")
        assert c_exec == (
            "minimaxai/minimax-m3.1-flash",
            "z-ai/glm-5.3-flash",
            "moonshotai/kimi-k3.1-pro",
            "nvidia/nemotron-3-ultra-550b-a55b",
        )
        assert c_rev == (
            "z-ai/glm-5.3-flash",
            "minimaxai/minimax-m3.1-flash",
            "nvidia/nemotron-3-ultra-550b-a55b",
            "thinkingmachines/inkling-2-small",
        )
        assert c_rt == 45.0

        v_exec, v_rev, v_rt = resolve_profile_config("video")
        assert v_exec == (
            "minimaxai/minimax-m3.1-flash",
            "moonshotai/kimi-k3.1-pro",
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
            "z-ai/glm-5.3-flash",
        )
        assert v_rev == (
            "z-ai/glm-5.3-flash",
            "minimaxai/minimax-m3.1-flash",
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
        )
        assert v_rt == 45.0

        vc_exec, vc_rev, vc_rt = resolve_profile_config("video", creative=True)
        assert vc_exec[0] == "moonshotai/kimi-k3.1-pro"
        assert vc_exec == (
            "moonshotai/kimi-k3.1-pro",
            "minimaxai/minimax-m3.1-flash",
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
            "z-ai/glm-5.3-flash",
        )
        assert vc_rev == v_rev and vc_rt == 90.0

        vis_exec, vis_rev, _ = resolve_profile_config("vision")
        assert vis_exec == (
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
            "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
        )
        assert vis_rev == ("minimaxai/minimax-m3.1-flash", "z-ai/glm-5.3-flash")

        an_exec, an_rev, _ = resolve_profile_config("analysis")
        assert an_exec == (
            "thinkingmachines/inkling-2-small",
            "moonshotai/kimi-k3.1-pro",
            "stepfun-ai/step-5-preview",
        )
        assert an_rev == (
            "z-ai/glm-5.3-flash",
            "minimaxai/minimax-m3.1-flash",
            "moonshotai/kimi-k3.1-pro",
            "thinkingmachines/inkling-2-small",
        )

        excluded_models = {
            "poolside/laguna-xs-2.1",
            "mistralai/mistral-large-4-1t-a52b",
            "nvidia/nemotron-3.5-bolt-e4b",
            "nvidia/nemotron-3.5-lightning-30b-a3b",
        }
        all_configured = set(DEFAULT_EXECUTOR_MODELS) | set(DEFAULT_REVIEWER_MODELS)
        for p_cfg in MODEL_PROFILES.values():
            all_configured.update(p_cfg["executors"])
            all_configured.update(p_cfg["reviewers"])
        assert not (excluded_models & all_configured), (
            f"Excluded model(s) found in chains: {excluded_models & all_configured}"
        )

        cli_parser = build_parser()
        ns_default = cli_parser.parse_args([])
        assert ns_default.profile == "video" and ns_default.creative is False
        for prof_name in ("code", "video", "vision", "analysis"):
            ns_p = cli_parser.parse_args(["--profile", prof_name])
            assert ns_p.profile == prof_name
        ns_vc = cli_parser.parse_args(["--profile", "video", "--creative"])
        assert ns_vc.profile == "video" and ns_vc.creative is True

        # 11. Dynamic strict cross-family Reviewer after Executor fallback in code profile
        cf_calls: list[tuple[str, str]] = []

        def mock_cross_family_fallback(url, payload, headers, timeout):
            b = json.loads(payload.decode("utf-8"))
            m = b["model"]
            sys_msg = (b["messages"][0]["content"] if b.get("messages") else "")
            role_kind = "reviewer" if "Cross-Model Code Reviewer" in sys_msg else "executor"
            cf_calls.append((role_kind, m))
            if m == "minimaxai/minimax-m3.1-flash":
                return 503, b"busy"
            if role_kind == "executor":
                return 200, json.dumps(
                    {"choices": [{"message": {"content": "def add(a: int, b: int) -> int:\n    return a + b\n"}}]}
                ).encode("utf-8")
            return 200, json.dumps(
                {"choices": [{"message": {"content": json.dumps({"verdict": "APPROVE", "summary": "Cross-family OK.", "issues": []})}}]}
            ).encode("utf-8")

        runner_cf = IsolatedWorkerRunner(
            client=NvidiaNIMClient(api_key="dummy", transport=mock_cross_family_fallback),
            gate=AutomatedGate(),
            executor_models=c_exec,
            reviewer_models=c_rev,
            profile="code",
            read_timeout=c_rt,
        )
        rep_cf = runner_cf.run(plan_file, target_file, fresh=True)
        assert rep_cf["exit_code"] == 0 and rep_cf["status"] == "APPROVED"
        assert rep_cf["executor_model"] == "z-ai/glm-5.3-flash"
        assert rep_cf["executor_family"] == "z-ai"
        assert rep_cf["reviewer_family"] != "z-ai"
        assert ("reviewer", "z-ai/glm-5.3-flash") not in cf_calls

        # 12. Compact JSX prop schema + Audio-Sync prompt injection in video profile
        jsx_plan = root / "jsx_plan.md"
        jsx_plan.write_text("Create SampleBeat component.", encoding="utf-8")
        jsx_target = root / "SampleBeat.jsx"
        lessons_dir = root / "lessons"
        lessons_dir.mkdir(exist_ok=True)
        sample_lesson = lessons_dir / "sample_lesson.json"
        sample_lesson.write_text(
            json.dumps(
                [{"id": "scene1", "text": "شرح عملي سريع للقائمة والقاموس في بايثون مع مثال واضح."}],
                ensure_ascii=False,
            ),
            encoding="utf-8",
        )
        sample_manifest = root / "audio_manifest.json"
        sample_manifest.write_text(
            json.dumps({"clips": {"scene1": {"duration_sec": 14.2}}}),
            encoding="utf-8",
        )
        captured_exec_sys: list[str] = []
        captured_user_prompts: list[str] = []
        captured_rev_prompts: list[tuple[str, str]] = []

        def mock_jsx_schema(url, payload, headers, timeout):
            b = json.loads(payload.decode("utf-8"))
            sys_msg = (b["messages"][0]["content"] if b.get("messages") else "")
            if "Cross-Model Code Reviewer" in sys_msg:
                captured_rev_prompts.append((sys_msg, b["messages"][1]["content"]))
                return 200, json.dumps(
                    {"choices": [{"message": {"content": json.dumps({"verdict": "APPROVE", "summary": "OK.", "issues": []})}}]}
                ).encode("utf-8")
            captured_exec_sys.append(sys_msg)
            captured_user_prompts.append(b["messages"][1]["content"])
            code = (
                'import React from "react";\n'
                'export const SampleBeat = () => (\n'
                '  <div dir="rtl"><AnimatedSticker name="rocket" /></div>\n'
                ");\n"
            )
            return 200, json.dumps({"choices": [{"message": {"content": code}}]}).encode("utf-8")

        runner_jsx = IsolatedWorkerRunner(
            client=NvidiaNIMClient(api_key="dummy", transport=mock_jsx_schema),
            gate=AutomatedGate(verified_stickers={"rocket"}),
            executor_models=v_exec,
            reviewer_models=v_rev,
            profile="video",
            read_timeout=v_rt,
        )
        rep_jsx_auto = runner_jsx.run(
            jsx_plan,
            jsx_target,
            context_files=[sample_lesson, sample_manifest],
            fresh=True,
        )
        assert rep_jsx_auto["exit_code"] == 0
        assert rep_jsx_auto["auto_injected_jsx_schema"] is True
        assert rep_jsx_auto["audio_sync_verified"] is True
        assert "AUDIO-TO-SLIDE SYNC" in captured_exec_sys[-1]
        assert "ANIMATION POLISH" in captured_exec_sys[-1]
        assert "AUTO-INJECTED REMOTION V3 COMPACT PROP SCHEMA" in captured_user_prompts[-1]
        assert "V3SceneShell" in captured_user_prompts[-1]
        assert "LIGHT_THEME" in captured_user_prompts[-1]
        assert "REJECT" in captured_rev_prompts[-1][0]
        assert "35%" in captured_rev_prompts[-1][0]
        assert "SVG" in captured_rev_prompts[-1][0]
        assert "sectionTitle" in captured_rev_prompts[-1][0]
        assert "audio_manifest.json" in captured_rev_prompts[-1][1]
        assert "sample_lesson.json" in captured_rev_prompts[-1][1]
        assert _model_thinking_params("moonshotai/kimi-k3.1-pro", False) == {
            "chat_template_kwargs": {"thinking": False}
        }
        bad_header_jsx = root / "BadHeaderScene.jsx"
        bad_header_jsx.write_text(
            "export const Bad = () => <V3SceneShell sectionTitle={<>JSX</>} />;\n",
            encoding="utf-8",
        )
        bad_header_res = AutomatedGate(verified_stickers={"rocket"}).evaluate_target(bad_header_jsx)
        assert not bad_header_res.passed
        assert any("[object Object]" in e for e in bad_header_res.errors)

        rep_jsx_ctx = runner_jsx.run(
            jsx_plan,
            jsx_target,
            context_files=[sample_lesson, sample_manifest, good_jsx],
            fresh=True,
        )
        assert rep_jsx_ctx["exit_code"] == 0
        assert rep_jsx_ctx["auto_injected_jsx_schema"] is False
        assert rep_jsx_ctx["audio_sync_verified"] is True
        assert "AUTO-INJECTED REMOTION V3 COMPACT PROP SCHEMA" not in captured_user_prompts[-1]
        assert good_jsx.name in captured_user_prompts[-1]

        # 13. Audio-Sync Single Source of Truth Guard in video profile
        try:
            runner_jsx.run(jsx_plan, jsx_target, fresh=True)
            raise AssertionError("Expected ValueError when video task lacks narration & timing context")
        except ValueError as exc:
            assert "VIDEO AUDIO-SYNC GUARD FAILED" in str(exc)

        synced_plan = root / "synced_plan.md"
        synced_plan.write_text(
            'TTS Narration Script:\n[{"id": "scene1", "text": "شرح عملي سريع للقائمة والقاموس في بايثون."}]\n'
            'Scene 1: 14.2s ("duration_sec": 14.2)\n',
            encoding="utf-8",
        )
        rep_synced_plan = runner_jsx.run(synced_plan, jsx_target, fresh=True)
        assert rep_synced_plan["exit_code"] == 0
        assert rep_synced_plan["audio_sync_verified"] is True
        assert rep_synced_plan["auto_injected_jsx_schema"] is True

        # 14. AutomatedGate SVG anti-overlap rules (ban <tspan direction> & mixed-script SVG <text>)
        bad_tspan = root / "BadTspan.jsx"
        bad_tspan.write_text(
            'export const B = () => (<svg><text><tspan style={{ direction: "ltr" }}>List</tspan></text></svg>);\n',
            encoding="utf-8",
        )
        res_tspan = AutomatedGate(verified_stickers={"rocket"}).evaluate_target(bad_tspan)
        assert not res_tspan.passed and any("tspan" in e for e in res_tspan.errors)

        bad_mixed_svg = root / "BadMixedSvg.jsx"
        bad_mixed_svg.write_text(
            "export const M = () => (<svg><text x={10} y={20}>القائمة List</text></svg>);\n",
            encoding="utf-8",
        )
        res_mixed = AutomatedGate(verified_stickers={"rocket"}).evaluate_target(bad_mixed_svg)
        assert not res_mixed.passed and any("Mixed Arabic+Latin" in e for e in res_mixed.errors)

        good_single_svg = root / "GoodSingleSvg.jsx"
        good_single_svg.write_text(
            'export const G = () => (<><div dir="rtl">القائمة List</div><svg><text x={10} y={20}>O(1)</text><text x={10} y={40}>خطوة {step}</text></svg></>);\n',
            encoding="utf-8",
        )
        res_single = AutomatedGate(verified_stickers={"rocket"}).evaluate_target(good_single_svg)
        assert res_single.passed, f"Expected clean single-script SVG pass, got {res_single.errors}"

        # 15. Omni audio-listening mock test (listen_audio_with_omni -> input_audio + brief JSON)
        omni_wav = root / "scene1.wav"
        omni_wav.write_bytes(b"RIFF\x24\x00\x00\x00WAVEfmt \x10\x00\x00\x00\x01\x00\x01\x00\x80\x3e\x00\x00\x00\x7d\x00\x00\x02\x00\x10\x00data\x00\x00\x00\x00")
        omni_brief = root / "audio_brief.json"
        captured_omni: list[dict[str, Any]] = []

        def mock_omni_transport(url, body_bytes, headers, timeout):
            req_obj = json.loads(body_bytes.decode("utf-8"))
            captured_omni.append(req_obj)
            reply_json = json.dumps({
                "clip_id": "scene1",
                "duration_sec": 12.4,
                "heard_text": "شرح عملي سريع",
                "matches_script": True,
                "mispronunciations": [],
                "beats": [{"phrase": "شرح عملي", "startSec": 0.5, "endSec": 5.2}],
            }, ensure_ascii=False)
            return 200, json.dumps({"choices": [{"message": {"content": reply_json}}]}).encode("utf-8")

        omni_rep = listen_audio_with_omni(
            audio_path=omni_wav,
            client=NvidiaNIMClient(api_key="dummy", transport=mock_omni_transport),
            context_files=[sample_lesson, sample_manifest],
            brief_out=omni_brief,
        )
        assert omni_rep["exit_code"] == 0 and omni_rep["all_matched"] is True
        assert captured_omni[-1]["model"] == "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning"
        user_blocks = captured_omni[-1]["messages"][1]["content"]
        assert any(isinstance(b, dict) and b.get("type") == "input_audio" for b in user_blocks)
        assert omni_brief.is_file() and json.loads(omni_brief.read_text(encoding="utf-8"))["clip_count"] == 1

        # 16. Dual-model Super-VL + Omni vision frame inspection mock test (APPROVE + REQUEST_CHANGES)
        stills_dir = root / "stills"
        stills_dir.mkdir()
        (stills_dir / "scene1_mid.png").write_bytes(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR")
        vision_calls: list[dict[str, Any]] = []
        vision_verdict_holder = ["APPROVE"]

        def mock_vision_transport(url, body_bytes, headers, timeout):
            req_obj = json.loads(body_bytes.decode("utf-8"))
            vision_calls.append(req_obj)
            verdict_now = vision_verdict_holder[0]
            issues_now = [] if verdict_now == "APPROVE" else [{"type": "text_overlap", "severity": "high", "detail": "Overlap", "fix": "Move label"}]
            reply_json = json.dumps({
                "ocr_visible_text": ["القائمة"],
                "visual_richness_score": 8,
                "verdict": verdict_now,
                "summary": "Checked frame",
                "issues": issues_now,
            }, ensure_ascii=False)
            return 200, json.dumps({"choices": [{"message": {"content": reply_json}}]}).encode("utf-8")

        vis_ok = review_stills_with_vision(
            stills_path=stills_dir,
            client=NvidiaNIMClient(api_key="dummy", transport=mock_vision_transport),
            context_files=[sample_lesson],
        )
        assert vis_ok["exit_code"] == 0 and vis_ok["approved"] is True
        assert vis_ok["strict"] is True and vis_ok["dual_check"] is True
        assert len(vision_calls) == 2
        assert vision_calls[0]["model"] == "nvidia/nemotron-3.5-super-vl-120b-a12b"
        assert vision_calls[0].get("chat_template_kwargs") == {"enable_thinking": False}
        assert vision_calls[1]["model"] == "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning"
        assert vis_ok["frames"]["scene1_mid.png"]["models_checked"] == [
            "nvidia/nemotron-3.5-super-vl-120b-a12b",
            "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
        ]
        assert vis_ok["frames"]["scene1_mid.png"]["visual_richness_score"] == 8
        assert any(isinstance(b, dict) and b.get("type") == "image_url" for b in vision_calls[0]["messages"][1]["content"])

        vision_verdict_holder[0] = "REQUEST_CHANGES"
        vis_fail = review_stills_with_vision(
            stills_path=stills_dir,
            client=NvidiaNIMClient(api_key="dummy", transport=mock_vision_transport),
            context_files=[sample_lesson],
        )
        assert vis_fail["exit_code"] == 2 and vis_fail["approved"] is False

        # 17. Strict Vision Anti-Rubber-Stamp overrides (low richness, low typo, secondary overlap)
        strict_dir = root / "strict_stills"
        strict_dir.mkdir()
        (strict_dir / "scene1_peak.png").write_bytes(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR")
        override_mode = ["low_richness"]

        def mock_vision_override_transport(url, body_bytes, headers, timeout):
            req_obj = json.loads(body_bytes.decode("utf-8"))
            model_now = req_obj["model"]
            mode_now = override_mode[0]
            if mode_now == "low_richness":
                payload = {"ocr_visible_text": ["abc"], "visual_richness_score": 5, "verdict": "APPROVE", "summary": "Looks fine", "issues": []}
            elif mode_now == "low_typo":
                iss = [{"type": "typo", "severity": "low", "detail": "Small typo", "fix": "Fix spelling"}] if "super-vl" in model_now else []
                payload = {"ocr_visible_text": ["abc"], "visual_richness_score": 8, "verdict": "APPROVE", "summary": "Minor typo", "issues": iss}
            else:
                iss = [{"type": "text_overlap", "severity": "low", "detail": "Edge overlap", "fix": "Pad box"}] if "omni" in model_now else []
                payload = {"ocr_visible_text": ["abc"], "visual_richness_score": 9, "verdict": "APPROVE", "summary": "Secondary flagged", "issues": iss}
            return 200, json.dumps({"choices": [{"message": {"content": json.dumps(payload)}}]}).encode("utf-8")

        for mode_name in ("low_richness", "low_typo", "secondary_overlap"):
            override_mode[0] = mode_name
            v_res = review_stills_with_vision(
                stills_path=strict_dir,
                client=NvidiaNIMClient(api_key="dummy", transport=mock_vision_override_transport),
                context_files=[sample_lesson],
            )
            assert v_res["exit_code"] == 2 and v_res["approved"] is False, f"Expected override reject for {mode_name}: {v_res}"
            assert "[STRICT_OVERRIDE]" in v_res["frames"]["scene1_peak.png"]["summary"]

        # 18. Strict Code Reviewer Anti-Rubber-Stamp override (APPROVE + medium / >=2 low issues -> REQUEST_CHANGES)
        code_override_mode = ["medium"]

        def mock_strict_code_rev(url, body_bytes, headers, timeout):
            req_obj = json.loads(body_bytes.decode("utf-8"))
            sys_m = req_obj["messages"][0]["content"]
            if "Strict, Adversarial" in sys_m or "Cross-Model Code Reviewer" in sys_m:
                if code_override_mode[0] == "medium":
                    rev_j = {"verdict": "APPROVE", "summary": "Mostly ok", "issues": [{"severity": "medium", "location": "Scene1", "detail": "Flat SVG", "fix": "Add path"}]}
                else:
                    rev_j = {"verdict": "APPROVE", "summary": "Two nits", "issues": [{"severity": "low", "location": "L1", "detail": "Nit 1", "fix": "f1"}, {"severity": "low", "location": "L2", "detail": "Nit 2", "fix": "f2"}]}
                return 200, json.dumps({"choices": [{"message": {"content": json.dumps(rev_j)}}]}).encode("utf-8")
            return 200, json.dumps({"choices": [{"message": {"content": good_jsx.read_text(encoding="utf-8")}}]}).encode("utf-8")

        for c_mode in ("medium", "two_low"):
            code_override_mode[0] = c_mode
            runner_strict = IsolatedWorkerRunner(
                client=NvidiaNIMClient(api_key="dummy", transport=mock_strict_code_rev),
                gate=AutomatedGate(verified_stickers={"rocket"}),
                executor_models=v_exec,
                reviewer_models=v_rev,
                profile="video",
                max_review_rounds=0,
            )
            rep_strict = runner_strict.run(
                jsx_plan,
                root / f"StrictCheck_{c_mode}.jsx",
                context_files=[sample_lesson, sample_manifest, good_jsx],
                fresh=True,
            )
            assert rep_strict["exit_code"] == 2 and rep_strict["review_verdict"] == "REQUEST_CHANGES"
            assert "[STRICT_OVERRIDE]" in rep_strict["review_summary"]

    print("SELF-TEST OK: All 18 deterministic test suites passed.")
    return 0


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        description="NVIDIA NIM Isolated Executor + Automated Gate + Cross-Model Reviewer"
    )
    p.add_argument("--plan", type=Path, help="Path to detailed task plan file")
    p.add_argument("--target", type=Path, help="Target file path to write/modify")
    p.add_argument("--rules", type=Path, help="Override path to Video_Factory_Standard.md")
    p.add_argument("--no-rules", action="store_true", help="Disable auto-injection of static rules")
    p.add_argument(
        "--context-file",
        action="append",
        default=[],
        help="Optional read-only context file (repeatable)",
    )
    p.add_argument(
        "--fresh",
        action="store_true",
        help="Ignore existing --target file contents and generate from scratch",
    )
    p.add_argument(
        "--profile",
        choices=tuple(MODEL_PROFILES.keys()),
        default=(os.environ.get("NVIDIA_WORKER_PROFILE") or DEFAULT_PROFILE),
        help="Routing profile: code, video, vision, analysis (default: video)",
    )
    p.add_argument(
        "--creative",
        action="store_true",
        help="Promote moonshotai/kimi-k3.1-pro to #1 Executor for video profile with 90s per-chunk read timeout (stream=True)",
    )
    p.add_argument(
        "--executor-model",
        default=os.environ.get("NVIDIA_EXECUTOR_MODEL", ""),
        help="Executor model ID or comma-separated fallback chain",
    )
    p.add_argument(
        "--reviewer-model",
        default=os.environ.get("NVIDIA_REVIEWER_MODEL", ""),
        help="Cross-family Reviewer model ID or comma-separated fallback chain",
    )
    p.add_argument(
        "--gate",
        choices=AutomatedGate.VALID_GATES,
        default="auto",
        help="Automated Gate mode (default: auto from --target extension)",
    )
    p.add_argument(
        "--gate-cmd",
        help="Custom shell command gate (supports {target}/{file}/{dir})",
    )
    p.add_argument("--gate-timeout", type=int, default=60, help="Gate command timeout seconds")
    p.add_argument("--lesson-json", action="store_true", help="Treat .json target as lesson_json")
    p.add_argument(
        "--max-gate-retries",
        type=int,
        default=3,
        help="Max Executor retries on Automated Gate failure (default: 3)",
    )
    p.add_argument(
        "--max-review-rounds",
        type=int,
        default=2,
        help="Strict max fix rounds between Reviewer and Executor (default: 2)",
    )
    p.add_argument("--skip-review", action="store_true", help="Skip cross-model review phase")
    p.add_argument(
        "--review-only",
        action="store_true",
        help="Validate existing --target via Automated Gate first, then run Cross-Model Review (invoking Executor only on gate failure or requested changes)",
    )
    p.add_argument(
        "--enable-thinking",
        action="store_true",
        help="Allow full reasoning tokens on thinking models (disabled by default to avoid latency/truncation)",
    )
    p.add_argument("--temperature", type=float, default=0.2)
    p.add_argument("--max-tokens", type=int, default=8192)
    p.add_argument("--timeout", type=float, default=180.0, help="HTTP stream/request deadline seconds")
    p.add_argument("--json-summary", action="store_true", help="Print JSON summary instead of text")
    p.add_argument("--list-models", action="store_true", help="Query active NVIDIA NIM /v1/models")
    p.add_argument("--self-test", action="store_true", help="Run offline deterministic self-tests")
    p.add_argument(
        "--listen-audio",
        type=Path,
        help="Path to WAV file or directory to transcribe & align via Omni Audio NIM",
    )
    p.add_argument(
        "--audio-brief-out",
        type=Path,
        help="Optional path to save aggregated Omni audio brief JSON",
    )
    p.add_argument(
        "--vision-review",
        type=Path,
        help="Path to PNG still file or directory to inspect via Super-VL Vision NIM",
    )
    p.add_argument(
        "--lenient-vision",
        action="store_true",
        help="Disable strict dual-model adversarial Vision overrides and rich-visual threshold",
    )
    p.add_argument(
        "--min-richness",
        type=int,
        default=7,
        help="Minimum visual_richness_score (1-10) required for content scenes in strict vision review (default: 7)",
    )
    return p


def main(argv: Optional[Sequence[str]] = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    if args.self_test:
        return run_self_test()

    client = NvidiaNIMClient()

    if args.list_models:
        try:
            for model_id in client.list_models(timeout=min(30.0, args.timeout)):
                print(model_id)
            return 0
        except NIMError as exc:
            print(f"ERROR: {exc}", file=sys.stderr)
            return 1

    context_paths: list[Path] = []
    for raw_cf in args.context_file:
        p = Path(raw_cf)
        if not p.is_file():
            print(f"ERROR: --context-file not found: {p}", file=sys.stderr)
            return 2
        context_paths.append(p)

    if args.listen_audio is not None:
        try:
            res = listen_audio_with_omni(
                audio_path=args.listen_audio,
                client=client,
                context_files=context_paths,
                brief_out=args.audio_brief_out,
                timeout=min(120.0, args.timeout),
            )
        except Exception as exc:
            print(f"ERROR: --listen-audio failed: {exc}", file=sys.stderr)
            return 1
        if args.json_summary:
            print(json.dumps(res, ensure_ascii=False, indent=2))
        else:
            print(
                f"AUDIO_BRIEF: model={res['model']} clips={res['clip_count']} "
                f"all_matched={res['all_matched']} out={args.audio_brief_out or 'stdout'}"
            )
        return int(res["exit_code"])

    if args.vision_review is not None:
        try:
            vis_execs, _, _ = resolve_profile_config(
                profile="vision",
                executor_override=args.executor_model,
            )
            res = review_stills_with_vision(
                stills_path=args.vision_review,
                client=client,
                context_files=context_paths,
                model_chain=vis_execs,
                timeout=min(120.0, args.timeout),
                strict=not args.lenient_vision,
                dual_check=not args.lenient_vision,
                min_richness=max(1, min(10, int(args.min_richness))),
            )
        except Exception as exc:
            print(f"ERROR: --vision-review failed: {exc}", file=sys.stderr)
            return 2 if "not found" in str(exc).lower() else 1
        if args.json_summary:
            print(json.dumps(res, ensure_ascii=False, indent=2))
        else:
            print(
                f"VISION_REVIEW: status={res['status']} frames={res['frame_count']} "
                f"failed={res['failed_frames']}"
            )
        return int(res["exit_code"])

    if not args.plan or not args.target:
        parser.error("Provide --plan <path> and --target <file> (or --listen-audio / --vision-review / --list-models / --self-test)")

    if not args.plan.is_file():
        print(f"ERROR: --plan file not found: {args.plan}", file=sys.stderr)
        return 2

    try:
        rules_path = discover_static_rules(
            explicit_rules=args.rules, no_rules=args.no_rules
        )
    except FileNotFoundError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    verified_stickers, sticker_categories = load_verified_stickers()
    gate = AutomatedGate(
        verified_stickers=verified_stickers,
        gate_mode=args.gate,
        gate_cmd=args.gate_cmd,
        gate_timeout=args.gate_timeout,
        lesson_json=args.lesson_json,
    )
    executors, reviewers, read_timeout = resolve_profile_config(
        profile=args.profile,
        creative=args.creative,
        executor_override=args.executor_model,
        reviewer_override=args.reviewer_model,
    )
    runner = IsolatedWorkerRunner(
        client=client,
        gate=gate,
        executor_models=executors,
        reviewer_models=reviewers,
        max_gate_retries=args.max_gate_retries,
        max_review_rounds=args.max_review_rounds,
        skip_review=args.skip_review,
        temperature=args.temperature,
        max_tokens=args.max_tokens,
        timeout=args.timeout,
        enable_thinking=args.enable_thinking,
        sticker_categories=sticker_categories,
        profile=args.profile,
        creative=args.creative,
        read_timeout=read_timeout,
    )

    try:
        report = runner.run(
            plan_path=args.plan,
            target_path=args.target,
            rules_path=rules_path,
            context_files=context_paths,
            fresh=args.fresh,
            review_only=args.review_only,
        )
    except NIMError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1
    except Exception as exc:
        print(f"ERROR: Worker failed: {exc}", file=sys.stderr)
        return 1

    if args.json_summary:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    else:
        print(format_concise_report(report))

    return int(report["exit_code"])


if __name__ == "__main__":
    sys.exit(main())
