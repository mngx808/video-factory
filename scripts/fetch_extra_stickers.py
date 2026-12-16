#!/usr/bin/env python3
"""
Fetch the extra regular (static SVG) Twemoji stickers used by the investment
series into remotion/public/stickers/regular/ and write a catalog file.

Source: https://github.com/jdecked/twemoji (CC-BY 4.0)
Pure Python 3 stdlib; existing files are treated as cache hits.
"""
from __future__ import annotations

import json
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = REPO_ROOT / "remotion" / "public" / "stickers" / "regular"
BASE_URL = "https://raw.githubusercontent.com/jdecked/twemoji/main/assets/svg"
LICENSE_STR = "CC-BY 4.0 (Twemoji, jdecked/twemoji)"

# (id, codepoint, arabic_hint)
REGULAR_STICKERS: list[tuple[str, str, str]] = [
    ("bank", "1f3e6", "بنك / مؤسسة مالية"),
    ("money_bag", "1f4b0", "كيس نقود / ادخار"),
    ("credit_card", "1f4b3", "بطاقة / دفع"),
    ("calendar", "1f4c6", "مدة زمنية / جدول"),
    ("key", "1f511", "مفتاح القرار"),
    ("shield", "1f6e1", "حماية وأمان"),
    ("receipt", "1f9fe", "نفقات وفاتورة"),
    ("abacus", "1f9ee", "حساب وأرقام"),
    ("mobile_phone", "1f4f1", "تطبيق وسيولة سريعة"),
    ("banknote", "1f4b5", "دخل ونقود"),
    ("briefcase", "1f4bc", "عمل ووظيفة"),
    ("classical_building", "1f3db", "أصل مادي / عقار"),
    ("stopwatch", "23f1", "سرعة ووقت"),
    ("umbrella", "2602", "احتياطي أمان"),
    ("compass", "1f9ed", "قرار واتجاه"),
    ("money_mouth", "1f911", "أرباح وعائد"),
    ("handshake", "1f91d", "تعاملات مالية"),
    ("balance", "2696", "مقارنة وتوازن"),
    ("chart_increasing", "1f4c8", "نمو وارتفاع"),
    ("graduation", "1f393", "تعلّم وامتحان"),
]


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    entries = []
    failed = []
    downloaded = 0
    for sid, cp, hint in REGULAR_STICKERS:
        dst = OUT_DIR / f"{sid}.svg"
        if dst.is_file() and dst.stat().st_size > 200:
            status = "cached"
        else:
            url = f"{BASE_URL}/{cp}.svg"
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "video-factory-sticker-fetcher/2.0"})
                data = urllib.request.urlopen(req, timeout=25).read()
                if b"<svg" not in data[:600]:
                    raise ValueError("not an SVG")
                dst.write_bytes(data)
                status = "downloaded"
                downloaded += 1
            except Exception as exc:  # noqa: BLE001
                failed.append(f"{sid}: {exc}")
                continue
        entries.append({
            "id": sid,
            "file": f"regular/{sid}.svg",
            "codepoint": cp,
            "arabicHint": hint,
            "bytes": dst.stat().st_size,
            "license": LICENSE_STR,
        })

    catalog = {
        "version": "1.0.0",
        "license": LICENSE_STR,
        "totalStickers": len(entries),
        "stickers": entries,
    }
    (OUT_DIR / "catalog.json").write_text(
        json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"REGULAR_STICKERS_READY: total={len(entries)} downloaded={downloaded} failed={len(failed)}")
    if failed:
        print("FAILED:", "; ".join(failed))
    return 0 if not failed else 1


if __name__ == "__main__":
    raise SystemExit(main())
