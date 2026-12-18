#!/usr/bin/env python3
"""Build auto scene decks (bullets + quiz items) for investment_ep2..ep6 from lesson scripts.

Outputs remotion/src/decks/investment_epN.json:
  { lessonId, brand, sub, slides: [{ id, label, themeKey, bullets: [{ text, key, occ }] }],
    quiz: { items: [{ q, a }] } }

Each bullet key is the first words of the sentence inside the clip script, with its
occurrence index, so the render can sync the bullet entrance to the spoken words.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

THEMES = ["night", "paper", "teal", "coral", "midnight", "plum"]
AR_DIGITS = "٠١٢٣٤٥٦٧٨٩"

EPISODE_META = {
    2: {
        "themes": ["night", "paper", "teal", "coral", "midnight", "plum"],
        "titles": {
            "scene1_intro": "المدخل: الأسواق المالية ووظائفها",
            "scene1_functions_detail": "الوظائف الأربع بالتفصيل",
            "scene2_money_vs_capital_markets": "أسواق النقد vs أسواق رأس المال",
            "scene2_market_instruments_detail": "أدوات كل سوق",
            "scene3_spot_markets": "الأسواق الحاضرة: 5 مفاهيم",
            "scene3_market_types_examples": "أمثلة تصنيف الأسواق",
            "scene4_futures_vs_options": "المستقبلية vs الخيارات",
            "scene4_derivatives_examples": "أمثلة المشتقات",
            "scene5_market_efficiency": "كفاءة السوق: 5 شروط",
            "scene5_efficiency_forms_detail": "الأشكال الثلاثة للكفاءة",
            "scene6_price_movements": "مستويات المعلومات الأربعة",
            "scene6_price_levels_examples": "تصنيف الأخبار امتحانياً",
        },
    },
    3: {
        "themes": ["teal", "paper", "night", "coral", "plum", "midnight"],
        "titles": {
            "scene1_intro": "المدخل: الأوراق المالية",
            "scene1_debt_vs_equity_detail": "المديونية vs الملكية",
            "scene2_tbills_intro": "أذون الخزانة",
            "scene2_tbills_problem1": "مسألة أذون الخزانة 1",
            "scene2_tbills_problem2": "مسألة أذون الخزانة 2",
            "scene3_bonds_types": "أنواع السندات",
            "scene3_bonds_comparison_table": "جدول مقارنة السندات",
            "scene4_equity_types": "الأسهم العادية والممتازة",
            "scene4_equity_examples": "أمثلة امتحانية على الأسهم",
            "scene5_money_market_instruments": "أدوات سوق النقد الحديثة",
            "scene5_instruments_comparison": "مقارنة أدوات سوق النقد",
            "scene6_options_intro": "عقود الخيارات",
            "scene6_call_option_problems": "حق الشراء (Call): مسائل",
            "scene7_put_options": "حق البيع (Put)",
            "scene7_put_option_rules": "قواعد حق البيع",
        },
    },
    4: {
        "themes": ["coral", "paper", "night", "teal", "midnight", "plum"],
        "titles": {
            "scene1_intro": "المدخل: عائد الأسهم",
            "scene1_return_sources": "مصدرا العائد",
            "scene2_portfolio_return_basic": "القانون العام لعائد المحفظة",
            "scene2_portfolio_return_problem2": "مسألة عائد المحفظة",
            "scene3_stock_split_concept": "تجزئة الأسهم: الفكرة",
            "scene3_stock_split_problems": "مسائل تجزئة الأسهم",
            "scene4_preferred_stock_return": "عائد السهم الممتاز",
            "scene4_preferred_stock_inverse_rule": "العلاقة العكسية",
            "scene5_common_stock_one_period": "عائد السهم العادي لفترة",
            "scene5_common_stock_examples": "مسائل إضافية",
            "scene6_common_stock_infinite": "السهم العادي لما لا نهاية",
            "scene6_infinite_examples": "مسائل النمو الثابت",
            "scene7_gordon_model": "نموذج جوردون",
            "scene7_gordon_trick": "تريكة جوردون",
            "scene8_egypt_stock_exchange_assignment": "تكليف البورصة المصرية",
        },
    },
    5: {
        "themes": ["midnight", "paper", "teal", "coral", "night", "plum"],
        "titles": {
            "scene1_intro": "المدخل: تقييم السندات",
            "scene1_key_distinction": "الاسمية vs السوقية",
            "scene2_current_yield": "العائد الجاري",
            "scene2_current_yield_examples": "مسائل العائد الجاري",
            "scene3_yield_to_maturity_concept": "العائد حتى الاستحقاق (YTM)",
            "scene3_ytm_sign_rule": "قاعدة الإشارة في YTM",
            "scene4_sheet_trap": "فخّا مسألة الشيت",
            "scene4_traps_summary": "ملخص الفخاخ",
            "scene5_last_section_problem": "مسألة السكشن الأخيرة",
            "scene5_additional_ytm_problems": "مسائل YTM إضافية",
            "scene6_golden_rules_summary": "القواعد الذهبية الثلاث",
            "scene6_exam_checklist": "قائمة مراجعة الامتحان",
        },
    },
    6: {
        "themes": ["plum", "paper", "teal", "coral", "night", "midnight"],
        "titles": {
            "scene1_intro": "المدخل: مخاطر الاستثمار",
            "scene1_risk_map": "خريطة المخاطر الكاملة",
            "scene2_unsystematic_vs_market_risk": "مخاطر الإدارة vs مخاطر السوق",
            "scene2_risk_examples": "أمثلة تصنيف المخاطر",
            "scene3_inflation_risk": "مخاطر التضخم",
            "scene3_inflation_problems": "مسائل التضخم",
            "scene4_interest_rate_risk": "مخاطر سعر الفائدة",
            "scene4_interest_rate_problems": "مسائل سعر الفائدة",
            "scene5_golden_prescription": "الروشتة الذهبية",
            "scene5_prescription_examples": "تطبيق الروشتة",
        },
    },
}

FINAL_META = {
    "final_inv_part1": {
        "themes": ["night", "paper", "teal", "coral", "midnight", "plum"],
        "brand": "الشرح النهائي · الجزء الأول",
        "sub": "المفاهيم والأسواق والأوراق المالية",
        "titles": {
            "scene1_intro": "المدخل: موسوعة الشرح النهائي",
            "scene2_exam_rules": "القواعد الذهبية السبع",
            "scene_m1": "م1: أذون الخزانة بالشهور",
            "scene_m2": "م2: أذون الخزانة بالأيام",
            "scene_m3": "م3: أذون الخزانة بتسعة شهور",
            "scene_m4": "م4: عائد الأسهم مع الربح والتوزيعات",
            "scene_m5": "م5: عائد الأسهم مع خسارة رأسمالية",
            "scene_m6": "م6: تجزئة 3:1 بدون توزيعات",
            "scene_m7": "م7: تجزئة 2:1 مع توزيعات",
        },
    },
    "final_inv_part2": {
        "themes": ["plum", "paper", "teal", "coral", "midnight", "night"],
        "brand": "الشرح النهائي · الجزء الثاني",
        "sub": "الخيارات والسوق الكفء وعوائد السندات",
        "titles": {
            "scene1_intro": "المدخل: موسوعة الشرح النهائي — الجزء الثاني",
            "scene2_exam_rules": "قواعد الخيارات والسوق الكفء",
            "scene3_bond_rules": "قواعد عوائد السندات وYTM",
            "scene_m8": "م8: حق شراء رابح (Call)",
            "scene_m9": "م9: حق شراء خاسر (Call)",
            "scene_m10": "م10: حق بيع رابح (Put)",
            "scene_m11": "م11: حق بيع خاسر (Put) مع تصحيح الحساب",
            "scene_m12": "م12: العائد الجاري والعلاقة العكسية",
            "scene_ytm_p24": "مثال ص24: YTM بربح رأسمالي",
            "scene_m13": "م13: YTM لـ 18 سنداً وطرح السنوات",
            "scene_m14": "م14: YTM بخسارة رأسمالية",
        },
    },
    "final_inv_part3": {
        "themes": ["teal", "paper", "night", "coral", "plum", "midnight"],
        "brand": "الشرح النهائي · الجزء الثالث",
        "sub": "تقييم الأسهم والمخاطر والاحتمالات",
        "titles": {
            "scene1_intro": "المدخل: موسوعة الشرح النهائي — الجزء الثالث",
            "scene2_stock_rules": "قواعد الأسهم الممتازة والعادية والمخاطر",
            "quiz_intro": "بدء الاختبار: صح وخطأ واختيار",
            "quiz_q1": "السؤال 26: الأسهم الممتازة أوراق مختلطة",
            "quiz_q2": "السؤال 27: حقوق التصويت الممتازة محدودة",
            "quiz_q3": "السؤال 28: علاقة عكسية سعر وعائد ممتاز",
            "quiz_q4": "السؤال 29: جوردون يفترض نمو ثابت",
            "quiz_q5": "السؤال 30: ناتج جوردون سعر لا نسبة",
            "quiz_q6": "السؤال 31: مخاطر الإدارة قابلة للسيطرة",
            "quiz_q7": "السؤال 32: تقادم منتجات = مخاطر إدارة",
            "quiz_q8": "السؤال 33: التضخم يقلل القوة الشرائية",
            "quiz_q9": "السؤال 34: السندات الأكثر تأثراً بسعر الفائدة",
            "quiz_q10": "السؤال 35: ارتفاع الفائدة يخفض سعر السند",
            "quiz_q11": "السؤال 17: عائد الممتاز = توزيع ÷ سوقي",
            "quiz_q12": "السؤال 18: عائد العادي لفترة = توزيع + ربح رأسمالي",
            "quiz_q13": "السؤال 19: عائد المتوقع جوردون = توزيع/سعر + نمو",
            "quiz_q14": "السؤال 20: جوردون السعر = توزيع ÷ (عائد - نمو)",
            "quiz_q15": "السؤال 21: مخاطر الإدارة أمثلة",
            "quiz_q16": "السؤال 22: فيشر الدقيق = (1+ظ)/(1+ت)-1",
            "quiz_q17": "السؤال 23: ظاهري مطلوب = حقيقي + تضخم",
            "scene_m15": "م15: سهم ممتاز حالتا سعر",
            "scene_m16": "م16: سهم عادي لفترة ولما لا نهاية",
            "scene_m17": "م17: نموذج جوردون حالتان",
            "scene_m18": "م18: مخاطر التضخم تدريبات",
            "scene_m19a": "م19أ: ارتفاع الفائدة قيمة السند",
            "scene_m19b": "م19ب: انخفاض الفائدة قيمة السند",
        },
    },
    "final_inv_part4": {
        "themes": ["coral", "paper", "night", "teal", "midnight", "plum"],
        "brand": "الشرح النهائي · الجزء الرابع",
        "sub": "العائد المتوقع ومعامل الاختلاف والمراجعة الشاملة",
        "titles": {
            "scene1_intro": "المدخل: موسوعة الشرح النهائي — الجزء الرابع والأخير",
            "scene2_rules": "قواعد الاحتمالات والسلاسل الزمنية والمفاضلة",
            "quiz_intro": "بدء الاختبار النهائي: صح وخطأ واختيار",
            "quiz_q1": "السؤال 36: المخاطرة انحراف أو خسارة",
            "quiz_q2": "السؤال 37: تباين الاحتمالات لا يقسم على ناقص واحد",
            "quiz_q3": "السؤال 38: تباين السلاسل الزمنية يقسم على ناقص واحد",
            "quiz_q4": "السؤال 39: الانحراف المعياري جذر التباين",
            "quiz_q5": "السؤال 40: معامل الاختلاف انحراف على عائد",
            "quiz_q6": "السؤال 41: نختار الأقل معامل اختلاف",
            "quiz_q7": "السؤال 42: السندات غير المضمونة عائد أعلى",
            "quiz_q8": "السؤال 43: تجزئة 3:1 تضاعف الأسهم",
            "quiz_q9": "السؤال 44: فيشر الدقيقة أقل من التقريبية",
            "quiz_q10": "السؤال 45: تساوى العائد نختار الأقل انحراف",
            "quiz_q11": "السؤال 46: مجموع الاحتمالات = 100%",
            "quiz_q12": "السؤال 47: تباين 0.005 -> انحراف 7.07%",
            "quiz_q13": "السؤال 48: عائد 23% انحراف 7.4% -> CV 32%",
            "quiz_q14": "السؤال 49: CV 37% أفضل من 41%",
            "quiz_q15": "السؤال 50: السندات كوبون ثابت",
            "quiz_q16": "السؤال 51: فائدة انخفضت -> سعر السند ارتفع",
            "quiz_q17": "السؤال 52: سلاسل زمنية 6 سنوات تقسم على 5",
            "scene_board36": "ورشة ص36: الجنوب vs الوحدة (احتمالات)",
            "scene_board37": "ورشة ص37: العربي vs العبور (سلاسل زمنية)",
            "scene_m20": "م20: ألفا vs بيتا (احتمالات)",
            "scene_m21": "م21: النيل vs الدلتا (سلاسل زمنية)",
            "scene_review": "ورقة مراجعة القوانين قبل الامتحان",
        },
    },
}

MAX_BULLETS = 7
MAX_BULLET_LEN = 88
MIN_BULLET_LEN = 26


def normalize_ar(value: str) -> str:
    s = str(value or "")
    s = re.sub(r"[\u064B-\u065F\u0670\u0640]", "", s)
    s = s.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ٱ", "ا")
    s = s.replace("ى", "ي").replace("ة", "ه").replace("ؤ", "ء").replace("ئ", "ء")
    s = re.sub(r"[٠-٩]", lambda m: str(AR_DIGITS.index(m.group(0))), s)
    s = re.sub(r"[،,.؛;:!?؟\"'«»()\[\]\-–—]", " ", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


def split_long(part: str, limit: int) -> list[str]:
    if len(part) <= limit:
        return [part]
    # Prefer breaking at Arabic comma or dash near the middle.
    candidates = []
    for m in re.finditer(r"[،—]| - ", part):
        candidates.append(m.start())
    if not candidates:
        # fall back: break at space near middle
        mid = len(part) // 2
        left = part.rfind(" ", 0, mid)
        right = part.find(" ", mid)
        cut = left if left > 20 else right
        if cut <= 0:
            return [part]
        pos = cut
    else:
        mid = len(part) // 2
        pos = min(candidates, key=lambda c: abs(c - mid))
    head = part[:pos].strip(" ،—")
    tail = part[pos:].lstrip(" ،—")
    tail = re.sub(r"^-\s*", "", tail).strip()
    if not head or not tail:
        return [part]
    return split_long(head, limit) + split_long(tail, limit)


def split_bullets(text: str) -> list[str]:
    t = text.replace("\n", " ").strip()
    t = re.sub(r"\s+", " ", t)
    # numbered markers like "1)" "2)" or "1." (not decimals like 48.5)
    t = re.sub(r"(?<![\d.,])(?:\d{1,2}\s*[\)\.]|[١-٩]\s*[\)\.])\s*", " | ", t)
    t = re.sub(r"\s*\|\s*", " | ", t)
    raw = re.split(r"(?<=[.؟!؛:])\s+|\s\|\s", t)
    parts = [re.sub(r"^[|\s]+", "", p).strip() for p in raw]
    parts = [p for p in parts if p]

    # split over-long segments first
    expanded: list[str] = []
    for p in parts:
        expanded.extend(split_long(p, MAX_BULLET_LEN))
    parts = expanded

    # merge fragments that are too short
    merged: list[str] = []
    for p in parts:
        if merged and len(p) < MIN_BULLET_LEN and len(merged[-1]) + len(p) + 1 <= MAX_BULLET_LEN:
            merged[-1] = f"{merged[-1]} {p}"
        elif merged and len(merged[-1]) < MIN_BULLET_LEN and len(merged[-1]) + len(p) + 1 <= MAX_BULLET_LEN + 8:
            merged[-1] = f"{merged[-1]} {p}"
        else:
            merged.append(p)
    parts = [p.replace(" | ", " ") for p in merged]

    # cap bullet count by merging shortest adjacent pairs
    while len(parts) > MAX_BULLETS:
        best_i = min(range(len(parts) - 1), key=lambda i: len(parts[i]) + len(parts[i + 1]))
        parts[best_i : best_i + 2] = [f"{parts[best_i]} {parts[best_i + 1]}"]
    return parts


def make_key(text: str) -> str:
    words = normalize_ar(text).split(" ")
    words = [w for w in words if w]
    return " ".join(words[:4])


def build_slide(clip_id: str, text: str, label: str, theme: str) -> dict:
    hay = normalize_ar(text)
    bullets = split_bullets(text)
    out = []
    pointer = 0
    for b in bullets:
        key = make_key(b)
        idx = hay.find(key, pointer) if key else -1
        # fallback to shorter keys when the first words were altered
        if idx < 0 and key:
            words = key.split(" ")
            for n in (3, 2):
                short = " ".join(words[:n])
                idx = hay.find(short, 0)
                if idx >= 0:
                    key = short
                    break
        if idx < 0 or not key:
            occ = 0
            key = make_key(b) or normalize_ar(b)[:20]
        else:
            occ = hay[:idx].count(key)
            pointer = idx + len(key)
        out.append({"text": b, "key": key, "occ": occ})
    return {"id": clip_id, "label": label, "themeKey": theme, "bullets": out}


def strip_q_prefix(text: str) -> str:
    t = re.sub(r"^السؤال\s+(?:ال\S+)\s*[،,:\-]\s*", "", text.strip())
    return t.strip()


def strip_a_prefix(text: str) -> str:
    t = re.sub(r"^الإجابة\s*[،,:\-]\s*", "", text.strip())
    return t.strip()


def build_episode(n: int) -> dict:
    clips = json.loads((ROOT / "lessons" / f"investment_ep{n}.json").read_text(encoding="utf-8"))
    meta = EPISODE_META[n]
    themes = meta["themes"]
    slides = []
    quiz_items = []
    idx = 0
    for clip in clips:
        cid = clip["id"]
        text = clip["text"]
        if cid.startswith("quiz_"):
            continue
        label = meta["titles"].get(cid)
        if not label:
            raise SystemExit(f"Missing title for {cid} in ep{n}")
        slides.append(build_slide(cid, text, label, themes[idx % len(themes)]))
        idx += 1
    qmap = {c["id"]: c["text"] for c in clips if c["id"].startswith("quiz_q")}
    amap = {c["id"]: c["text"] for c in clips if c["id"].startswith("quiz_a")}
    i = 1
    while f"quiz_q{i}" in qmap and f"quiz_a{i}" in amap:
        quiz_items.append({"q": strip_q_prefix(qmap[f"quiz_q{i}"]), "a": strip_a_prefix(amap[f"quiz_a{i}"])})
        i += 1
    return {
        "lessonId": f"investment_ep{n}",
        "brand": f"مبادئ الاستثمار · الحلقة {n}",
        "sub": "الشرح الكامل والمعمّق",
        "slides": slides,
        "quiz": {"items": quiz_items},
    }


def build_final_episode(key: str) -> dict:
    clips = json.loads((ROOT / "lessons" / f"{key}.json").read_text(encoding="utf-8"))
    meta = FINAL_META[key]
    themes = meta["themes"]
    slides = []
    quiz_items = []
    idx = 0
    for clip in clips:
        cid = clip["id"]
        text = clip["text"]
        if cid.startswith("quiz_"):
            continue
        label = meta["titles"].get(cid)
        if not label:
            raise SystemExit(f"Missing title for {cid} in {key}")
        slides.append(build_slide(cid, text, label, themes[idx % len(themes)]))
        idx += 1
    qmap = {c["id"]: c["text"] for c in clips if c["id"].startswith("quiz_q")}
    amap = {c["id"]: c["text"] for c in clips if c["id"].startswith("quiz_a")}
    i = 1
    while f"quiz_q{i}" in qmap and f"quiz_a{i}" in amap:
        quiz_items.append({"q": strip_q_prefix(qmap[f"quiz_q{i}"]), "a": strip_a_prefix(amap[f"quiz_a{i}"])})
        i += 1
    return {
        "lessonId": key,
        "brand": meta["brand"],
        "sub": meta["sub"],
        "slides": slides,
        "quiz": {"items": quiz_items},
    }


def main() -> None:
    out_dir = ROOT / "remotion" / "src" / "decks"
    out_dir.mkdir(parents=True, exist_ok=True)
    for n in sorted(EPISODE_META):
        deck = build_episode(n)
        (out_dir / f"investment_ep{n}.json").write_text(
            json.dumps(deck, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        counts = [(s["id"], len(s["bullets"]), max((len(b["text"]) for b in s["bullets"]), default=0)) for s in deck["slides"]]
        print(f"ep{n}: {len(deck['slides'])} slides, {len(deck['quiz']['items'])} quiz items")
        for cid, cnt, mx in counts:
            print(f"   {cid}: {cnt} bullets, max {mx} chars")
    for key in sorted(FINAL_META):
        deck = build_final_episode(key)
        (out_dir / f"{key}.json").write_text(
            json.dumps(deck, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        counts = [(s["id"], len(s["bullets"]), max((len(b["text"]) for b in s["bullets"]), default=0)) for s in deck["slides"]]
        print(f"{key}: {len(deck['slides'])} slides, {len(deck['quiz']['items'])} quiz items")
        for cid, cnt, mx in counts:
            print(f"   {cid}: {cnt} bullets, max {mx} chars")


if __name__ == "__main__":
    main()
