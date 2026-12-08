#!/usr/bin/env python3
"""
Curated Google Noto Animated Emoji (Lottie JSON) Sticker Library Downloader.

Fetches ~85 high-utility Lottie stickers across 8 production categories into
remotion/public/stickers/ using pure Python 3 stdlib, minifies JSON to keep the
repository lean, preserves existing stickers as cache hits, and outputs
remotion/public/stickers/catalog.json.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_STICKERS_DIR = REPO_ROOT / "remotion" / "public" / "stickers"
NOTO_CDN_BASE = "https://fonts.gstatic.com/s/e/notoemoji/latest"
LICENSE_STR = "CC-BY-4.0 (Google Noto Animated Emoji)"

# (id, codepoint, category, arabic_hint)
STICKER_SPECS: list[tuple[str, str, str, str]] = [
    # 1. reactions (14)
    ("mind_blown", "1f92f", "reactions", "مذهل / صدمة إيجابية"),
    ("thinking", "1f914", "reactions", "تفكير / سؤال"),
    ("partying_face", "1f973", "reactions", "احتفال / نجاح"),
    ("star_struck", "1f929", "reactions", "إعجاب / انبهار"),
    ("sunglasses", "1f60e", "reactions", "احترافية / ثقة"),
    ("nerd", "1f913", "reactions", "برمجة / تعلّم"),
    ("monocle", "1f9d0", "reactions", "تدقيق / تحليل"),
    ("money_face", "1f911", "reactions", "أرباح / عائد مادي"),
    ("salute", "1fae1", "reactions", "تحية / التزام"),
    ("shushing", "1f92b", "reactions", "سر / ميزة خفية"),
    ("raised_eyebrow", "1f928", "reactions", "شك / مقارنة"),
    ("wink", "1f609", "reactions", "تلميح ذكي"),
    ("laughing", "1f606", "reactions", "تفاعل مرح"),
    ("rolling_eyes", "1f644", "reactions", "ملل / طريقة قديمة"),
    # 2. gestures_ux (12)
    ("thumbs_up", "1f44d", "gestures_ux", "ممتاز / موافق"),
    ("clap", "1f44f", "gestures_ux", "تصفيق / تشجيع"),
    ("thumbs_down", "1f44e", "gestures_ux", "رفض / تجنّب"),
    ("wave", "1f44b", "gestures_ux", "ترحيب / أهلاً"),
    ("raised_hand", "270b", "gestures_ux", "توقف / انتبه"),
    ("raised_fist", "270a", "gestures_ux", "قوة / إصرار"),
    ("muscle", "1f4aa", "gestures_ux", "قوة الأداء"),
    ("crossed_fingers", "1f91e", "gestures_ux", "تمني التوفيق"),
    ("snap_fingers", "1faf0", "gestures_ux", "بلمسة واحدة / فوراً"),
    ("pinched_fingers", "1f90c", "gestures_ux", "دقة / جودة عالية"),
    ("heart_hands", "1faf6", "gestures_ux", "شكر / دعم"),
    ("eyes", "1f440", "gestures_ux", "راقب / شوف هنا"),
    # 3. tech_ai (10)
    ("robot", "1f916", "tech_ai", "ذكاء اصطناعي / أتمتة"),
    ("brain", "1f9e0", "tech_ai", "تفكير ذكي / منطق"),
    ("gear", "2699_fe0f", "tech_ai", "إعدادات / نظام"),
    ("hammer_wrench", "1f6e0_fe0f", "tech_ai", "بناء / أدوات"),
    ("zap", "26a1", "tech_ai", "سرعة فائقة / طاقة"),
    ("magnifying_glass", "1f50e", "tech_ai", "بحث / فحص"),
    ("locked", "1f512", "tech_ai", "أمان / حماية"),
    ("magic_wand", "1fa84", "tech_ai", "سحر الأتمتة"),
    ("crystal_ball", "1f52e", "tech_ai", "توقّع / تحليل مستقبلي"),
    ("flying_saucer", "1f6f8", "tech_ai", "تقنية مستقبلية"),
    # 4. finance_growth (11)
    ("chart_up", "1f4c8", "finance_growth", "نمو / ارتفاع"),
    ("target", "1f3af", "finance_growth", "هدف / دقة"),
    ("chart_down", "1f4c9", "finance_growth", "انخفاض التكاليف / خسارة"),
    ("bar_chart", "1f4ca", "finance_growth", "إحصائيات / تقارير"),
    ("money_wings", "1f4b8", "finance_growth", "تدفق مالي / توفير"),
    ("shopping_cart", "1f6d2", "finance_growth", "متجر إلكتروني / مبيعات"),
    ("balance_scale", "2696_fe0f", "finance_growth", "مقارنة / توازن"),
    ("crown", "1f451", "finance_growth", "الأفضل / ريادة"),
    ("trophy", "1f3c6", "finance_growth", "فوز / إنجاز"),
    ("gold_medal", "1f947", "finance_growth", "المركز الأول"),
    ("hundred", "1f4af", "finance_growth", "١٠٠٪ جودة"),
    # 5. education_ideas (9)
    ("lightbulb", "1f4a1", "education_ideas", "فكرة / نصيحة"),
    ("books", "1f4da", "education_ideas", "دروس / محتوى تعليمي"),
    ("graduation_cap", "1f393", "education_ideas", "تخرّج / إتقان"),
    ("pencil", "270f_fe0f", "education_ideas", "كتابة / تعديل"),
    ("question_mark", "2753", "education_ideas", "سؤال / اختبار"),
    ("interrobang", "2049_fe0f", "education_ideas", "سؤال مفاجئ"),
    ("speech_bubble", "1f4ac", "education_ideas", "محادثة / واتساب"),
    ("linked_paperclips", "1f587_fe0f", "education_ideas", "ربط / تكامل"),
    ("infinity", "267e_fe0f", "education_ideas", "بلا حدود / استمرارية"),
    # 6. celebration_social (10)
    ("fire", "1f525", "celebration_social", "ترند / حماس"),
    ("sparkles", "2728", "celebration_social", "تميّز / لمسة"),
    ("party_popper", "1f389", "celebration_social", "تهنئة / إطلاق"),
    ("confetti_ball", "1f38a", "celebration_social", "احتفال النجاح"),
    ("fireworks", "1f386", "celebration_social", "إنجاز كبير"),
    ("star", "2b50", "celebration_social", "تقييم / نجمة"),
    ("glowing_star", "1f31f", "celebration_social", "ميزة لامعة"),
    ("wrapped_gift", "1f381", "celebration_social", "هدية / بونص"),
    ("sparkling_heart", "1f496", "celebration_social", "حب العملاء"),
    ("fire_heart", "2764_fe0f_200d_1f525", "celebration_social", "شغف / تفاعل قوي"),
    # 7. alerts_speed (11)
    ("check_mark", "2705", "alerts_speed", "تم بنجاح / صح"),
    ("bell", "1f514", "alerts_speed", "تنبيه / إشعار"),
    ("police_light", "1f6a8", "alerts_speed", "تحذير عاجل"),
    ("exclamation", "2757", "alerts_speed", "انتباه مهم"),
    ("rocket", "1f680", "alerts_speed", "انطلاق / سرعة"),
    ("cross_mark", "274c", "alerts_speed", "خطأ / مرفوض"),
    ("warning", "26a0_fe0f", "alerts_speed", "تنبيه / خطأ شائع"),
    ("double_exclamation", "203c_fe0f", "alerts_speed", "مهم جداً"),
    ("stop_sign", "1f6d1", "alerts_speed", "توقّف فوراً"),
    ("alarm_clock", "23f0", "alerts_speed", "الوقت / استعجال"),
    ("hourglass", "23f3", "alerts_speed", "انتظار / مهلة"),
    # 8. objects_workflow (8)
    ("megaphone", "1f4e3", "objects_workflow", "إعلان / تسويق"),
    ("package_box", "1f4e6", "objects_workflow", "شحن / طلبات"),
    ("delivery_truck", "1f69a", "objects_workflow", "توصيل سريع"),
    ("camera_flash", "1f4f8", "objects_workflow", "لقطة / عرض"),
    ("new_badge", "1f195", "objects_workflow", "جديد"),
    ("free_badge", "1f193", "objects_workflow", "مجاني"),
    ("up_badge", "1f199", "objects_workflow", "تحديث / ترقية"),
    ("ok_badge", "1f197", "objects_workflow", "موافق / جاهز"),
]


def _validate_lottie(data: object) -> bool:
    return (
        isinstance(data, dict)
        and "v" in data
        and isinstance(data.get("layers"), list)
        and len(data["layers"]) > 0
    )


def _download_json(url: str, timeout: float = 30.0) -> dict | None:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "video-factory-sticker-fetcher/2.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status != 200:
                return None
            raw = resp.read().decode("utf-8")
            parsed = json.loads(raw)
            return parsed if _validate_lottie(parsed) else None
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError):
        return None


def fetch_one(spec: tuple[str, str, str, str], out_dir: Path, force: bool) -> dict | None:
    sid, cp, cat, hint = spec
    dst = out_dir / f"{sid}.json"

    if not force and dst.is_file() and dst.stat().st_size > 512:
        try:
            existing = json.loads(dst.read_text(encoding="utf-8"))
            if _validate_lottie(existing):
                return {
                    "id": sid,
                    "file": dst.name,
                    "category": cat,
                    "codepoint": cp,
                    "bytes": dst.stat().st_size,
                    "fr": existing.get("fr", 60),
                    "op": existing.get("op", 60),
                    "arabicHint": hint,
                    "license": LICENSE_STR,
                    "status": "cached",
                }
        except (OSError, json.JSONDecodeError):
            pass

    cp_clean = cp.replace("_fe0f", "")
    candidates = [f"{NOTO_CDN_BASE}/{cp_clean}/lottie.json"]
    if cp_clean != cp:
        candidates.append(f"{NOTO_CDN_BASE}/{cp}/lottie.json")

    parsed = None
    for url in candidates:
        parsed = _download_json(url)
        if parsed is not None:
            break

    if parsed is None:
        return {"id": sid, "codepoint": cp, "category": cat, "status": "failed"}

    minified = json.dumps(parsed, separators=(",", ":"), ensure_ascii=False)
    dst.write_text(minified, encoding="utf-8")
    return {
        "id": sid,
        "file": dst.name,
        "category": cat,
        "codepoint": cp,
        "bytes": dst.stat().st_size,
        "fr": parsed.get("fr", 60),
        "op": parsed.get("op", 60),
        "arabicHint": hint,
        "license": LICENSE_STR,
        "status": "downloaded",
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Download curated Noto Animated Emoji stickers")
    parser.add_argument("--out-dir", default=str(DEFAULT_STICKERS_DIR))
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--workers", type=int, default=6)
    args = parser.parse_args()

    out_dir = Path(args.out_dir).expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    results: list[dict] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futures = [pool.submit(fetch_one, spec, out_dir, args.force) for spec in STICKER_SPECS]
        for fut in concurrent.futures.as_completed(futures):
            res = fut.result()
            if res is not None:
                results.append(res)

    order_map = {spec[0]: idx for idx, spec in enumerate(STICKER_SPECS)}
    ok_entries = [r for r in results if r["status"] in ("cached", "downloaded")]
    failed_entries = [r for r in results if r["status"] == "failed"]
    ok_entries.sort(key=lambda r: order_map.get(r["id"], 999))

    cached_count = sum(1 for r in ok_entries if r["status"] == "cached")
    dl_count = sum(1 for r in ok_entries if r["status"] == "downloaded")
    total_bytes = sum(r["bytes"] for r in ok_entries)

    categories: dict[str, list[str]] = {}
    clean_entries = []
    for r in ok_entries:
        categories.setdefault(r["category"], []).append(r["id"])
        clean_entries.append({k: v for k, v in r.items() if k != "status"})

    catalog = {
        "version": "2.0.0",
        "license": LICENSE_STR,
        "totalStickers": len(clean_entries),
        "totalBytes": total_bytes,
        "categories": categories,
        "stickers": clean_entries,
    }
    catalog_path = out_dir / "catalog.json"
    catalog_path.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(
        f"STICKERS_READY: total={len(clean_entries)} (cached={cached_count}, downloaded={dl_count}, "
        f"failed={len(failed_entries)}), size={total_bytes / 1024 / 1024:.2f} MB"
    )
    if failed_entries:
        print("FAILED_STICKERS:", ", ".join(f"{r['id']}({r['codepoint']})" for r in failed_entries), file=sys.stderr)
    return 0 if len(clean_entries) >= 75 else 1


if __name__ == "__main__":
    raise SystemExit(main())
