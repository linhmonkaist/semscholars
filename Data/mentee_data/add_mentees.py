#!/usr/bin/env python3
"""Thêm dòng tab "Hall of fame" (Google Sheet SEM Scholars) vào public/data/mentees.json.

Mỗi dòng Hall of fame là một kết quả (một trường hoặc một học bổng). Website gộp theo email:
mỗi email là một mục, các trường/học bổng/ngành/mentor được gộp lại không trùng lặp.

Cách dùng:
  # Thêm các dòng cụ thể (file JSON là list, khoá là tên cột của tab Hall of fame)
  python3 Data/mentee_data/add_mentees.py --rows rows.json [--dry-run]

  # Đồng bộ từ file xlsx tải về: thêm mọi email có trong Hall of fame mà web chưa có
  python3 Data/mentee_data/add_mentees.py --xlsx "SEM Scholars.xlsx" --missing-only [--dry-run]

Cột dùng: Email, Name, Country, Scholarship, Program, University, Major, Mentor.
Dòng không có email hợp lệ (trống, "N/A") bị bỏ qua và được báo lại.
"""
import argparse
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
MENTEES = REPO / "public" / "data" / "mentees.json"

COUNTRY = {
    "KR": "Korea", "KOREA": "Korea", "JP": "Japan", "JAPAN": "Japan", "VN": "Vietnam",
    "HK": "Hong Kong", "SG": "Singapore", "SINGAPORE": "Singapore", "US": "USA", "USA": "USA",
    "UK": "England", "TW": "Taiwan", "UAE": "UAE", "CH": "Switzerland",
}
DEGREE = {"bachelor - exchange": "Bachelor"}


def clean(v):
    if v is None:
        return ""
    s = re.sub(r"\s+", " ", str(v)).strip()
    return "" if s.upper() in ("N/A", "NA", "-") else s


def norm_scholarship(s):
    s = clean(s)
    if not s:
        return ""
    s = re.sub(r"(?i)scholarsh[ui]ps?$", "Scholarship", s)        # "scholarship", lỗi gõ "Scholarshup"
    m = re.match(r"(?i)^(GKS-[GU])\b", s)                         # "GKS-G 2025 Scholarship" -> "GKS-G"
    if m:
        return m.group(1).upper()
    if re.fullmatch(r"(?i)(.+\s)?admiss?i?on", s):                # "Ewha Admission", "Admisson" -> "Admission"
        return "Admission"                                        # (trường đã nằm ở cột University)
    return s


def norm_country(s):
    s = clean(s)
    return COUNTRY.get(s.upper(), s)


def norm_degree(s):
    s = clean(s)
    return DEGREE.get(s.lower(), s)


def split_mentors(s):
    return [m.strip() for m in re.split(r"\s*(?:&|,|\+)\s*", clean(s)) if m.strip()]


def add_unique(lst, value):
    if value and value.lower() not in (x.lower() for x in lst):
        lst.append(value)
        return True
    return False


def apply_rows(mentees, rows):
    by_id = {m["id"].strip().lower(): m for m in mentees}
    report = {"added": [], "updated": [], "unchanged": [], "skipped": []}
    for row in rows:
        email = clean(row.get("Email"))
        name = clean(row.get("Name"))
        if not email or "@" not in email:
            report["skipped"].append(f"{name or '(không tên)'}: không có email hợp lệ")
            continue
        entry = by_id.get(email.lower())
        is_new = entry is None
        if is_new:
            entry = {"id": email, "name": name, "image": "", "scholarships": [], "universities": [],
                     "countries": [], "majors": [], "mentors": [], "degree": norm_degree(row.get("Program"))}
        changed = False
        changed |= add_unique(entry["scholarships"], norm_scholarship(row.get("Scholarship")))
        changed |= add_unique(entry["universities"], clean(row.get("University")))
        changed |= add_unique(entry["countries"], norm_country(row.get("Country")))
        changed |= add_unique(entry["majors"], clean(row.get("Major")))
        for m in split_mentors(row.get("Mentor")):
            changed |= add_unique(entry["mentors"], m)
        if not entry.get("degree"):
            deg = norm_degree(row.get("Program"))
            if deg:
                entry["degree"] = deg
                changed = True
        if is_new:
            mentees.append(entry)
            by_id[email.lower()] = entry
            report["added"].append(entry)
        elif changed:
            if entry not in report["updated"]:
                report["updated"].append(entry)
        else:
            report["unchanged"].append(entry["name"])
    # mục vừa thêm rồi được cập nhật thêm ở dòng sau thì chỉ tính là "added"
    report["updated"] = [e for e in report["updated"] if e not in report["added"]]
    return report


def rows_from_xlsx(path, sheet="Hall of fame"):
    import openpyxl
    wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
    it = wb[sheet].iter_rows(values_only=True)
    header = [clean(h) for h in next(it)]
    rows = []
    for r in it:
        d = {h: r[i] for i, h in enumerate(header) if h and i < 12 and i < len(r)}
        if any(clean(v) for k, v in d.items() if k not in ("Email",)):
            rows.append(d)
    return rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--rows", help="file JSON: list các dòng Hall of fame")
    ap.add_argument("--xlsx", help="file xlsx của Google Sheet SEM Scholars")
    ap.add_argument("--missing-only", action="store_true", help="chỉ thêm email web chưa có")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    if not (a.rows or a.xlsx):
        ap.error("cần --rows hoặc --xlsx")

    mentees = json.loads(MENTEES.read_text(encoding="utf-8"))
    rows = json.loads(Path(a.rows).read_text(encoding="utf-8")) if a.rows else rows_from_xlsx(a.xlsx)
    if a.missing_only:
        have = {m["id"].strip().lower() for m in mentees}
        rows = [r for r in rows if clean(r.get("Email")).lower() not in have]

    report = apply_rows(mentees, rows)
    for e in report["added"]:
        print("THÊM  ", json.dumps(e, ensure_ascii=False))
    for e in report["updated"]:
        print("SỬA   ", json.dumps(e, ensure_ascii=False))
    for n in report["unchanged"]:
        print("ĐÃ CÓ ", n)
    for s in report["skipped"]:
        print("BỎ QUA", s)
    if not a.dry_run and (report["added"] or report["updated"]):
        MENTEES.write_text(json.dumps(mentees, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Đã ghi {MENTEES.relative_to(REPO)} ({len(mentees)} mentee)")


if __name__ == "__main__":
    sys.exit(main())
