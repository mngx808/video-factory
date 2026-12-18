#!/usr/bin/env python3
"""Deterministic curriculum audit for investment episodes (ep1..ep6) vs the exam sheet.

Scans lessons/investment_ep*.json (normalized Arabic term matching), computes
FOUND / ERROR / MISSING per check, and writes AUDIT_INVESTMENT_GAPS.md at the
repo root with the gap register mapped to the final 4-part series
(final_inv_part1..4). No network, no randomness: same input -> same report.
"""
from __future__ import annotations

import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AR_DIGITS = "٠١٢٣٤٥٦٧٨٩"


def normalize_ar(value: str) -> str:
    s = str(value or "")
    s = re.sub(r"[\u064B-\u065F\u0670\u0640]", "", s)
    s = s.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ٱ", "ا")
    s = s.replace("ى", "ي").replace("ة", "ه")
    s = re.sub(r"[٠-٩]", lambda m: str(AR_DIGITS.index(m.group(0))), s)
    s = s.replace(",", "").replace("،", " ")
    s = re.sub(r"[«»()\[\]{}\"'\-–—_:؛;؟?!,]", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()


def load_episode_text(n: int) -> str:
    path = ROOT / "lessons" / f"investment_ep{n}.json"
    if not path.is_file():
        return ""
    clips = json.loads(path.read_text(encoding="utf-8"))
    return " ".join(str(c.get("text", "")) for c in clips)


# Each check: required terms must ALL appear in EVERY listed episode (or in ANY
# episode when "any": True). error_terms mark contradictions found in episodes.
CHECKS = [
    {
        "id": "CHK01",
        "title": "حق البيع: ثمن الحق 2,000×9 = 18,000 ج (لا 180,000)",
        "episodes": [3],
        "required": ["حق البيع"],
        "error_terms": ["180000"],
        "any": False,
        "target": "final_inv_part2 · مسألة م11",
        "fix": "تصحيح الحساب في المشهد: ثمن الحق = 2,000×9 = 18,000 ج، والخسارة = ثمن الحق المدفوع فقط.",
        "severity": "خطأ حسابي",
    },
    {
        "id": "CHK02",
        "title": "قيمة السند (ص34): القسط 8.93 + 7.97 + 7.12 + 71.18 = 95.20 ج",
        "episodes": [6],
        "required": ["95.20", "71.18", "8.93"],
        "any": False,
        "target": "final_inv_part1 · م7 (تقييم السند)",
        "severity": "مغطى",
    },
    {
        "id": "CHK03",
        "title": "مثال YTM (ص24): 26 ÷ 185 = 14.05%",
        "episodes": [5],
        "required": ["14.05"],
        "any": True,
        "target": "final_inv_part2 · م12/م13 (YTM)",
        "severity": "فجوة",
    },
    {
        "id": "CHK04",
        "title": "جوردون (ص30): 90 ÷ (40%−8%) = 281.25 ج",
        "episodes": [4],
        "required": ["281.25"],
        "any": True,
        "target": "final_inv_part1 · م6 (جوردون بالجنيه)",
        "severity": "فجوة",
    },
    {
        "id": "CHK05",
        "title": "جوردون (ص30): السلام 15÷(17%−3%) = 107.14 ج ووحدة الجنيه لا %",
        "episodes": [4],
        "required": ["107.14"],
        "error_terms": ["107.14%"],
        "any": True,
        "target": "final_inv_part1 · م6 (جوردون بالجنيه)",
        "severity": "مغطى",
    },
    {
        "id": "CHK06",
        "title": "السبورة ص36: الجنوب/الوحدة، عوائد 23%/24.2% وCV نحو 32%/26.4%",
        "episodes": [1, 2, 3, 4, 5, 6],
        "required": ["الجنوب"],
        "any": True,
        "target": "final_inv_part4 · السبورة ص36 (م20/م21)",
        "severity": "فجوة",
    },
    {
        "id": "CHK07",
        "title": "السبورة ص36: CV الوحدة = 26.4% (الورقة المقلوبة)",
        "episodes": [1, 2, 3, 4, 5, 6],
        "required": ["26.4"],
        "any": True,
        "target": "final_inv_part4 · السبورة ص36 (م20/م21)",
        "severity": "فجوة",
    },
    {
        "id": "CHK08",
        "title": "السبورة ص37: العربي 19% والعبور 20.17% وCV نحو 37%",
        "episodes": [1, 2, 3, 4, 5, 6],
        "required": ["العبور"],
        "any": True,
        "target": "final_inv_part4 · السبورة ص37 (م20/م21)",
        "severity": "فجوة",
    },
    {
        "id": "CHK09",
        "title": "العبور: CV الدقيق 41.06% مقابل 39.6% على السبورة",
        "episodes": [1, 2, 3, 4, 5, 6],
        "required": ["41.06"],
        "any": True,
        "target": "final_inv_part4 · السبورة ص37 (تصحيح 39.6%)",
        "severity": "فجوة",
    },
    {
        "id": "CHK10",
        "title": "العبور: تصحيح قيمة السبورة 39.6% يجب عرضه صراحة",
        "episodes": [1, 2, 3, 4, 5, 6],
        "required": ["39.6"],
        "any": True,
        "target": "final_inv_part4 · السبورة ص37 (تصحيح 39.6%)",
        "severity": "فجوة",
    },
    {
        "id": "CHK11",
        "title": "الورقة المقلوبة (تعليق الوحدة) غير مذكورة في أي حلقة",
        "episodes": [1, 2, 3, 4, 5, 6],
        "required": ["مقلوبة"],
        "any": True,
        "target": "final_inv_part4 · الورقة المقلوبة",
        "severity": "فجوة",
    },
    {
        "id": "CHK12",
        "title": "YTM: قاعدة الإشارة (بيع بخصم/علاوة) موجودة في ep5",
        "episodes": [5],
        "required": ["علاوة"],
        "any": True,
        "target": "final_inv_part2 · م12/م13 (YTM)",
        "severity": "مغطى",
    },
    {
        "id": "CHK13",
        "title": "مخاطر الاستثمار الأربعة (تضخم/فائدة/سوق/إدارة) في ep6",
        "episodes": [6],
        "required": ["مخاطر التضخم", "مخاطر سعر الفائدة", "مخاطر السوق", "مخاطر اداره"],
        "any": False,
        "target": "final_inv_part1 · م1–م5 (المخاطر)",
        "severity": "مغطى",
    },
    {
        "id": "CHK14",
        "title": "أذون الخزانة والعائد الجاري مغطيان (ep3/ep5)",
        "episodes": [3, 5],
        "required": ["اذون الخزانه", "العائد الجاري"],
        "any": True,
        "target": "final_inv_part1 · م3/م4 (العائد الجاري)",
        "severity": "مغطى",
    },
]

# Static distribution of sheet file 06 across the 4 final parts (no abbreviation).
DISTRIBUTION = [
    ("final_inv_part1", "صح/خطأ 1–15 + اختيار 1–8 + مسائل م1–م7"),
    ("final_inv_part2", "صح/خطأ 16–25 + اختيار 9–16 + مسائل م8–م14"),
    ("final_inv_part3", "صح/خطأ 26–35 + اختيار 17–23 + مسائل م15–م19ب"),
    ("final_inv_part4", "صح/خطأ 36–45 + اختيار 24–30 + مسائل م20–م21 + السبورتان ص36/ص37 + الورقة المقلوبة"),
]


def check_status(check: dict, texts: dict[int, str]) -> tuple[str, str]:
    eps = check["episodes"]
    scopes = eps
    required = [normalize_ar(t) for t in check["required"]]
    present_in = []
    for n in scopes:
        hay = normalize_ar(texts.get(n, ""))
        if all(term in hay for term in required):
            present_in.append(n)
    if check.get("any"):
        ok = bool(present_in)
        where = f"ep{present_in[0]}" if present_in else "لا شيء"
    else:
        ok = len(present_in) == len(eps)
        where = "، ".join(f"ep{n}" for n in eps) if ok else (
            "ناقص في " + "، ".join(f"ep{n}" for n in eps if n not in present_in)
        )
    for n in eps:
        hay = normalize_ar(texts.get(n, ""))
        for bad in [normalize_ar(t) for t in check.get("error_terms", [])]:
            if bad in hay:
                return "ERROR", f"{where} — تناقض: '{bad}' موجود"
    if ok:
        return "FOUND", where
    return "MISSING", where


def main() -> None:
    texts = {n: load_episode_text(n) for n in range(1, 7)}
    rows = []
    for check in CHECKS:
        status, where = check_status(check, texts)
        rows.append((check, status, where))

    counts = {s: sum(1 for _, st, _ in rows if st == s) for s in ("FOUND", "ERROR", "MISSING")}
    lines: list[str] = []
    lines.append("# AUDIT_INVESTMENT_GAPS.md — تدقيق الحلقات الست مقابل منهج مبادئ الاستثمار")
    lines.append("")
    lines.append(f"تاريخ التوليد: {date.today().isoformat()} · سكربت: `scripts/audit_investment_curriculum.py` (حتمي، بلا شبكة).")
    lines.append("")
    lines.append("## 1) ملخص")
    lines.append("")
    lines.append(f"- FOUND (مغطى): **{counts['FOUND']}**")
    lines.append(f"- ERROR (خطأ يجب تصحيحه): **{counts['ERROR']}**")
    lines.append(f"- MISSING (فجوة يجب تغطيتها): **{counts['MISSING']}**")
    lines.append("")
    lines.append("## 2) جدول الفحوصات")
    lines.append("")
    lines.append("| ID | النقطة | الحالة | أين | الوجهة في السلسلة الجديدة |")
    lines.append("|---|---|---|---|---|")
    for check, status, where in rows:
        title = check["title"].replace("|", "\\|")
        target = check.get("target", "—")
        lines.append(f"| {check['id']} | {title} | {status} | {where} | {target} |")
    lines.append("")
    lines.append("## 3) سجل الفجوات والتصحيحات")
    lines.append("")
    for check, status, where in rows:
        if status == "FOUND":
            continue
        lines.append(f"### {check['id']} — {check['title']}")
        lines.append("")
        lines.append(f"- الحالة: **{status}** ({check.get('severity', '—')})")
        lines.append(f"- الدليل: {where}")
        lines.append(f"- الوجهة: {check.get('target', '—')}")
        if check.get("fix"):
            lines.append(f"- التصحيح المطلوب: {check['fix']}")
        lines.append("")
    lines.append("## 4) توزيع ملف 06 على الأجزاء الأربعة (دون اختصار)")
    lines.append("")
    lines.append("| الجزء | المحتوى |")
    lines.append("|---|---|")
    for part, content in DISTRIBUTION:
        lines.append(f"| {part} | {content} |")
    lines.append("")
    lines.append("قاعدة «لا فجوة»: كل بند ERROR/MISSING أعلاه مُسند إلى جزء محدد ومشهد محدد في السلسلة الجديدة،")
    lines.append("وتُدمج قيمه في «الشرح النهائي» داخل الجزء المعني. الحلقات القديمة investment_ep1..6 لا تُعدّل.")
    lines.append("")

    out = ROOT / "AUDIT_INVESTMENT_GAPS.md"
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"WROTE {out} ({counts['FOUND']} found, {counts['ERROR']} error, {counts['MISSING']} missing)")


if __name__ == "__main__":
    sys.exit(main())
