#!/usr/bin/env python3
"""
Lesson 3 Arabic TTS Generator (APIs, JSON & Solid Code)
- Uses locked 4-Tier Model+Voice Fallback Chain via gemini_key_rotator.py
- Natural 1.0x speed (NO ffmpeg speedup)
- Mandatory Post-TTS Audio QC Gate (audio_qc_gate.py) with up to 2 same-tier retries
- Immediate chunk-by-chunk Drive caching + sync
"""
import base64
import json
import math
import os
import shutil
import subprocess
import sys
import time
import wave
from pathlib import Path

DRIVE = Path("/content/drive/MyDrive/Colab_Factory")
CACHE_DIR = DRIVE / "cache" / "lesson_03_v4_light"
DRIVE_AUDIO_DIR = CACHE_DIR / "audio"
LOCAL_AUDIO_DIR = Path("/content/l3_audio")
QC_SCRIPT = DRIVE / "audio_qc_gate.py"
SECRETS_DIR = DRIVE / ".secrets"

sys.path.insert(0, str(SECRETS_DIR))
from gemini_key_rotator import GeminiKeyRotator  # noqa: E402

FPS = 24
QUIZ_COUNTDOWN_SEC = 4.0

STYLE_BASE = (
    "اقرأ النص العربي التالي بأسلوب مدرب تقني فصيح، واضح، وحيوي، بنبرة شابة واثقة "
    "وإيقاع طبيعي سلس دون توقفات طويلة أو صمت ممتد بين الجمل، مع نطق سليم للمصطلحات الإنجليزية: "
)
STYLE_RETRY_HINTS = [
    "",
    "حافظ على تدفق الكلام بسلاسة مستمرة دون أي وقفة صمت تتجاوز نصف ثانية: ",
    "اقرأ النص بترابط سريع وواضح وبنفس طبيعي متواصل بدون فراغات صامتة: ",
]

CLIPS = [
    (
        "scene1",
        "أهلاً بك في الدرس الثالث من مسار الأتمتة ببايثون! اليوم ننتقل من الكود المعزول على جهازك إلى ربط برنامجك بالعالم الخارجي عبر واجهات البرمجة APIs وبيانات JSON. تخيّل الـ API كالمطعم تماماً: كودك هو العميل، ومكتبة requests dot get هي النادل الذي يحمل طلبك إلى رابط الخدمة أو المطبخ، مثل موقع agify dot io، ثم يعود لك بالوجبة الجاهزة بصيغة JSON لتستخرج منها القيمة التي تريدها مثل العمر بكل بساطة.",
    ),
    (
        "scene2",
        "ولكن ما هي صيغة JSON بالضبط؟ إنها اللغة العالمية المشتركة بين جميع تطبيقات الإنترنت، وتُكتب على شكل أزواج من المفتاح والقيمة Key و Value، تماماً مثل القاموس في بايثون. فعندما يرد علينا الخادم بكائن يحتوي على الاسم محمد والعمر اثنين وثلاثين، نحوله بدالة response dot json إلى قاموس بايثون مباشر، ثم نكتب data بين قوسين age لنحصل فوراً على الرقم اثنين وثلاثين.",
    ),
    (
        "scene3",
        "لنجرب ذلك عملياً في أربعة أسطر فقط! نستورد مكتبة requests، ثم نحدد رابط الـ API مع الاسم محمد، ونرسل الطلب عبر requests dot get مع مهلة خمس ثوانٍ. بعدها نحول الرد بدالة response dot json، ونطبع قيمة المفتاح age. انظر إلى شاشة الطرفية: استجابة سريعة برمز مئتين، والنتيجة الفورية اثنان وثلاثون! هكذا يتحدث بايثون مع العالم.",
    ),
    (
        "scene4",
        "الآن ننتقل إلى سر المهندسين المحترفين: بناء الكود الصلب! المبتدئ يفترض أن المستخدم سيكتب اسماً سليماً دائماً، لكن في الواقع قد يكتب رقماً مثل ستين أو يترك الحقل فارغاً فينهار البرنامج. الحل الأول: نضع الإدخال داخل حلقة الأمان while True، ثم نفحص النص بشرط if not name dot isalpha. إذا احتوى على أرقام أو رموز نرفضه بلطف ونعيد السؤال تلقائياً دون أي انهيار.",
    ),
    (
        "scene5",
        "الحل الثاني يحمي برنامجك من مفاجآت الخادم والإنترنت! ماذا لو أدخل المستخدم حروفاً عشوائية غير معروفة للخادم؟ سيرد الـ API بقيمة فارغة None. لذلك نتحقق فوراً بشرط if age is None لنعرض رسالة واضحة بدلاً من طباعة خطأ مزعج. وفوق كل ذلك، نحيط اتصال الإنترنت بكتلة try و except مع timeout يساوي خمس ثوانٍ حتى لا يتجمد برنامجك أبداً عند انقطاع الشبكة.",
    ),
    (
        "scene6",
        "قبل أن تسلّم أي أداة أتمتة، اختبرها بلوحة السيناريوهات الثلاثة! السيناريو الأول: ندخل الاسم الصحيح mohmad، فيتصل البوت بنجاح ويعيد العمر، والاختبار ناجح. السيناريو الثاني: ندخل الرقم ستين، فيكتشفه شرط isalpha ويرفضه ويعيد الطلب بأمان، والاختبار ناجح. السيناريو الثالث: ندخل حروفاً عشوائية mngx، فيلتقط شرط is None القيمة الفارغة برسالة أنيقة، والاختبار ناجح بامتياز!",
    ),
    (
        "scene7",
        "بهذه الركائز الأربع أصبحت تملك وصفة الكود الصلب لأي مشروع أتمتة حقيقي: اتصال منظم عبر requests dot get، وتحويل ذكي بالـ response dot json، وتنظيف صارم للمدخلات بـ while True و isalpha، وحماية كاملة للبيانات المفقودة والشبكة بـ is None و try except مع timeout. هذه القواعد نفسها هي التي تشغّل بوتات تيليجرام، ومراقبات الأسعار، ووكلاء الذكاء الاصطناعي على مدار الساعة.",
    ),
    (
        "scene8_intro",
        "والآن حان وقت تحدي الفهم التفاعلي! أمامك خمسة أسئلة عملية متدرجة، ومع كل سؤال عداد لأربع ثوانٍ لتختار إجابتك قبل كشف الحل. استعد ولنبدأ فوراً!",
    ),
    (
        "scene8_q1",
        "السؤال الأول: في تشبيه المطعم، ما وظيفة الدالة requests dot get عند التواصل مع أي API؟",
    ),
    (
        "scene8_a1",
        "الإجابة الصحيحة هي باء! الدالة requests dot get تعمل كالنادل الذي يرسل طلبك إلى رابط الخدمة ويعيد لك الاستجابة.",
    ),
    (
        "scene8_q2",
        "السؤال الثاني: لماذا نستدعي الدالة response dot json بعد استلام الرد من الخادم؟",
    ),
    (
        "scene8_a2",
        "الإجابة الصحيحة هي ألف! لأنها تحوّل نص JSON القادم من الخادم إلى قاموس بايثون يسهل قراءة مفاتيحه وقيمه مباشرة.",
    ),
    (
        "scene8_q3",
        "السؤال الثالث: ما فائدة الشرط if not name dot isalpha داخل حلقة while True في بوت العمر؟",
    ),
    (
        "scene8_a3",
        "الإجابة الصحيحة هي جيم! يتحقق من أن الإدخال حروف فقط، فيرفض الأرقام مثل ستين ويعيد سؤال المستخدم بأمان.",
    ),
    (
        "scene8_q4",
        "السؤال الرابع: متى نستخدم الشرط if age is None بعد قراءة النتيجة من API مثل agify؟",
    ),
    (
        "scene8_a4",
        "الإجابة الصحيحة هي باء! للتعامل الآمن مع الأسماء غير المعروفة مثل mngx عندما يعيد الخادم قيمة فارغة بدل رقم العمر.",
    ),
    (
        "scene8_q5",
        "السؤال الخامس والأخير: لماذا نضيف timeout يساوي خمساً داخل كتلة try و except عند استدعاء الـ API؟",
    ),
    (
        "scene8_a5",
        "الإجابة الصحيحة هي ألف! لمنع تجمد البرنامج للأبد عند بطء أو انقطاع الإنترنت، ومعالجة الخطأ بهدوء دون انهيار.",
    ),
    (
        "scene9",
        "تحديك العملي اليوم سهل وممتع: افتح ملف بوت العمر على هاتفك، أضف إليه الدروع الأربعة التي تعلمناها، ثم اختبره بالمدخلات الثلاثة mohmad وستين و mngx وتأكد من نجاحها جميعاً! أحسنت يا بطل، وأراك في الدرس الرابع لنبني مشروعنا التطبيقي المتكامل.",
    ),
]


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


def run_audio_qc(wav_path: Path, transcript: str) -> tuple[bool, str]:
    proc = subprocess.run(
        [
            sys.executable,
            str(QC_SCRIPT),
            str(wav_path),
            "--mode", "raw_ref",
            "--max-silence", "0.6",
            "--transcript", transcript,
        ],
        capture_output=True,
        text=True,
    )
    out = (proc.stdout + "\n" + proc.stderr).strip()
    return proc.returncode == 0, out


def extract_pcm_to_raw_wav(resp_data: dict, raw_wav: Path) -> None:
    parts = resp_data["candidates"][0]["content"]["parts"]
    audio_b64 = None
    mime = ""
    for p in parts:
        inline = p.get("inlineData") or p.get("inline_data")
        if inline and inline.get("data"):
            audio_b64 = inline["data"]
            mime = inline.get("mimeType") or inline.get("mime_type") or ""
            break
    if not audio_b64:
        raise RuntimeError(f"No inline audio data in TTS response: {list(resp_data.keys())}")
    raw_bytes = base64.b64decode(audio_b64)
    if raw_bytes[:4] == b"RIFF":
        raw_wav.write_bytes(raw_bytes)
    else:
        # Raw 24kHz 16-bit mono PCM (audio/L16; rate=24000)
        rate = 24000
        if "rate=" in mime:
            try:
                rate = int(mime.split("rate=")[1].split(";")[0].strip())
            except ValueError:
                pass
        with wave.open(str(raw_wav), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(rate)
            wf.writeframes(raw_bytes)


def clean_wav_natural_1x(raw_wav: Path, out_wav: Path) -> None:
    """Natural 1.0x speed ONLY (NO atempo speedup): trim dead edges + highpass + -1.5dB peak limiter."""
    af = (
        "highpass=f=70,"
        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-50dB,"
        "areverse,"
        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-50dB,"
        "areverse,"
        "alimiter=limit=-1.5dB:level=disabled"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(raw_wav),
            "-af", af,
            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le",
            str(out_wav),
        ],
        check=True,
    )


def ensure_sfx() -> None:
    # 1) 4-second countdown ticks (0s, 1s, 2s, 3s) via pure ffmpeg lavfi (0 downloads)
    cd_dst = DRIVE_AUDIO_DIR / "countdown_4s.mp3"
    if not cd_dst.is_file():
        local_cd = LOCAL_AUDIO_DIR / "countdown_4s.mp3"
        flt = (
            "sine=f=780:d=0.09,afade=t=out:st=0.04:d=0.05,volume=0.35[t0];"
            "sine=f=780:d=0.09,afade=t=out:st=0.04:d=0.05,volume=0.35,adelay=1000|1000[t1];"
            "sine=f=780:d=0.09,afade=t=out:st=0.04:d=0.05,volume=0.35,adelay=2000|2000[t2];"
            "sine=f=980:d=0.12,afade=t=out:st=0.05:d=0.07,volume=0.40,adelay=3000|3000[t3];"
            "anullsrc=r=44100:cl=stereo:d=4.0[bg];"
            "[bg][t0][t1][t2][t3]amix=inputs=5:duration=first:normalize=0"
        )
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-filter_complex", flt, "-t", "4.0", "-c:a", "libmp3lame", "-b:a", "128k", str(local_cd)],
            check=True,
        )
        shutil.copy2(local_cd, cd_dst)
        os.sync()
        print("SFX_CREATED: countdown_4s.mp3")

    # 2) Reuse cached chime.mp3 from Drive
    chime_dst = DRIVE_AUDIO_DIR / "chime.mp3"
    if not chime_dst.is_file():
        chime_src = DRIVE / "cache/lesson_02_v4/audio/chime.mp3"
        shutil.copy2(chime_src, chime_dst)
        os.sync()
        print("SFX_COPIED: chime.mp3")


def main() -> None:
    LOCAL_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    DRIVE_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    ensure_sfx()

    rot = GeminiKeyRotator(
        keys_path=SECRETS_DIR / "keys.json",
        state_path=SECRETS_DIR / "rotator_state.json",
    )
    print(f"ROTATOR_READY: {len(rot.keys)} keys, 4-tier chain={rot.tts_tier_chain}")

    manifest_path = CACHE_DIR / "audio_manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.is_file() else {"clips": {}}

    passed_count = 0
    for clip_id, script_text in CLIPS:
        drive_wav = DRIVE_AUDIO_DIR / f"{clip_id}.wav"
        local_raw = LOCAL_AUDIO_DIR / f"{clip_id}_raw.wav"
        local_wav = LOCAL_AUDIO_DIR / f"{clip_id}.wav"

        # Resume from Drive cache if already QC-verified
        if drive_wav.is_file() and drive_wav.stat().st_size > 4096:
            ok, qc_out = run_audio_qc(drive_wav, script_text)
            if ok:
                dur = ffprobe_duration(drive_wav)
                info = manifest["clips"].get(clip_id, {})
                info["duration_sec"] = round(dur, 3)
                info["qc_passed"] = True
                manifest["clips"][clip_id] = info
                passed_count += 1
                print(f"[CACHE_HIT] {clip_id}.wav ({dur:.2f}s) QC=PASS")
                continue

        locked_tier = None  # Never switch models silently during QC retries
        last_qc_out = ""
        success = False

        for attempt in range(3):
            prompt_text = f"{STYLE_BASE}{STYLE_RETRY_HINTS[attempt]}{script_text}"
            if locked_tier is None:
                data, key_name, model_used, voice_used = rot.generate_tts_with_fallback(
                    text=prompt_text,
                    timeout=120,
                )
                locked_tier = (model_used, voice_used)
            else:
                # Same-tier QC retry (still rotates across keys on 429)
                m_lock, v_lock = locked_tier
                data, key_name, model_used, voice_used = rot.generate_tts_with_fallback(
                    text=prompt_text,
                    tiers=[(m_lock, v_lock)],
                    timeout=120,
                )

            extract_pcm_to_raw_wav(data, local_raw)
            clean_wav_natural_1x(local_raw, local_wav)
            ok, qc_out = run_audio_qc(local_wav, script_text)
            last_qc_out = qc_out
            if ok:
                dur = ffprobe_duration(local_wav)
                shutil.copy2(local_wav, drive_wav)
                os.sync()
                manifest["clips"][clip_id] = {
                    "model": model_used,
                    "voice": voice_used,
                    "key": key_name,
                    "attempt": attempt + 1,
                    "duration_sec": round(dur, 3),
                    "qc_passed": True,
                }
                manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
                os.sync()
                passed_count += 1
                print(f"[OK] {clip_id}.wav ({dur:.2f}s) tier={model_used}/{voice_used} key={key_name} try={attempt+1} QC=PASS")
                success = True
                break
            else:
                short_reason = " | ".join(qc_out.splitlines()[-3:])[:220]
                print(f"[QC_RETRY {attempt+1}/3] {clip_id} ({model_used}/{voice_used}): {short_reason}")
                time.sleep(1.5)

        if not success:
            print(f"[HARD_FAIL] {clip_id} failed Audio QC after 3 attempts:\n{last_qc_out}")
            sys.exit(1)

    # Build exact timings.json for 9 scenes + 3-scene render chunks
    def sec_to_f(sec: float, pad_sec: float = 0.45) -> int:
        return int(math.ceil((sec + pad_sec) * FPS))

    clips_m = manifest["clips"]
    scenes = {}
    cursor = 0
    for sid in ("scene1", "scene2", "scene3", "scene4", "scene5", "scene6", "scene7"):
        dur_f = sec_to_f(clips_m[sid]["duration_sec"], pad_sec=0.55)
        scenes[sid] = {"from": cursor, "duration": dur_f}
        cursor += dur_f

    # Scene 8: 5 progressive quizzes with 4-second countdown
    cd_f = int(round(QUIZ_COUNTDOWN_SEC * FPS))  # 96 frames = 4.0s
    s8_cfg = {
        "from": cursor,
        "introFrames": sec_to_f(clips_m["scene8_intro"]["duration_sec"], pad_sec=0.45),
        "cdFrames": cd_f,
    }
    s8_total = s8_cfg["introFrames"]
    for i in range(1, 6):
        qf = sec_to_f(clips_m[f"scene8_q{i}"]["duration_sec"], pad_sec=0.35)
        af = sec_to_f(clips_m[f"scene8_a{i}"]["duration_sec"], pad_sec=0.55)
        s8_cfg[f"q{i}Frames"] = qf
        s8_cfg[f"a{i}Frames"] = af
        s8_total += qf + cd_f + af
    s8_cfg["duration"] = s8_total
    scenes["scene8"] = s8_cfg
    cursor += s8_total

    # Scene 9: Practical Challenge & Outro
    s9_f = sec_to_f(clips_m["scene9"]["duration_sec"], pad_sec=0.80)
    scenes["scene9"] = {"from": cursor, "duration": s9_f}
    cursor += s9_f

    p1_end = scenes["scene3"]["from"] + scenes["scene3"]["duration"] - 1
    p2_start = scenes["scene4"]["from"]
    p2_end = scenes["scene6"]["from"] + scenes["scene6"]["duration"] - 1
    p3_start = scenes["scene7"]["from"]
    p3_end = cursor - 1

    timings = {
        "fps": FPS,
        "width": 720,
        "height": 900,
        "totalFrames": cursor,
        "totalDurationSec": round(cursor / FPS, 2),
        "scenes": scenes,
        "chunks": {
            "part1": [0, p1_end],
            "part2": [p2_start, p2_end],
            "part3": [p3_start, p3_end],
        },
    }
    src_dir = CACHE_DIR / "src"
    src_dir.mkdir(parents=True, exist_ok=True)
    (src_dir / "timings.json").write_text(json.dumps(timings, indent=2) + "\n", encoding="utf-8")
    os.sync()

    tiers_used = sorted({f"{v.get('model')}/{v.get('voice')}" for v in clips_m.values()})
    print(f"ALL_AUDIO_DONE: {passed_count}/{len(CLIPS)} QC=PASS | tiers={tiers_used} | total={timings['totalDurationSec']}s ({cursor}f)")


if __name__ == "__main__":
    main()
