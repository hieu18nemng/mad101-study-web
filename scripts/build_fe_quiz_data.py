import json
import os
import re
from PIL import Image

BATCH_DIR = r"C:\Users\Lê Nguyễn Trung Hiếu\.gemini\antigravity\brain\4164bc7e-3684-4151-900d-ed5a224b21cc\scratch\fe_batches"
APP_DIR = r"C:\Users\Lê Nguyễn Trung Hiếu\OneDrive\Desktop\Computer_Systems_Quiz_App_CaNhan"
OUT_JS = os.path.join(APP_DIR, "mad101_fe_exams_data.js")
OUT_DIAG_DIR = os.path.join(APP_DIR, "assets", "mad101_fe_diagrams")

EXAMS = ["De_03", "De_04", "De_05", "De_06", "De_07", "De_08", "De_09", "De_10"]


def trim_bottom_green_spoiler(crop_img: Image.Image) -> Image.Image:
    """If the very bottom edge accidentally catches green 'Đáp án: X' pixels, trim safely."""
    rgb = crop_img.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    # Check bottom 18% of cropped region for green answer text (R < 95, G > 95, G-R > 35)
    cut_y = h
    start_check = max(0, int(h * 0.78))
    for y in range(start_check, h):
        green_hits = 0
        for x in range(0, w, 2):
            r, g, b = px[x, y]
            if g > 95 and (g - r) > 35 and (g - b) > 20 and r < 95:
                green_hits += 1
        if green_hits >= 8:
            cut_y = min(cut_y, max(40, y - 6))
            break
    if cut_y < h:
        return crop_img.crop((0, 0, w, cut_y))
    return crop_img


def main():
    os.makedirs(OUT_DIAG_DIR, exist_ok=True)
    all_questions = []
    seen_ids = set()
    diagrams_cropped = 0

    for exam_idx, ex in enumerate(EXAMS):
        expected_ch = 3 + exam_idx
        ex_questions = []
        for part in (1, 2):
            fpath = os.path.join(BATCH_DIR, f"{ex}_part{part}.json")
            if not os.path.exists(fpath):
                raise FileNotFoundError(f"Missing batch file: {fpath}")
            with open(fpath, "r", encoding="utf-8") as f:
                arr = json.load(f)
            if not isinstance(arr, list) or len(arr) != 25:
                raise ValueError(f"{fpath} expected 25 items, got {len(arr) if isinstance(arr, list) else type(arr)}")
            ex_questions.extend(arr)

        if len(ex_questions) != 50:
            raise ValueError(f"{ex} total count {len(ex_questions)} != 50")

        for q_num, q in enumerate(ex_questions, start=1):
            qid = str(q.get("id", "")).strip()
            if not qid or qid in seen_ids:
                raise ValueError(f"Invalid or duplicate id: {qid} in {ex}")
            seen_ids.add(qid)

            q["chapter"] = expected_ch
            q["course"] = "MAD101"
            if not q.get("question") or not q.get("question_vn") or not q.get("note"):
                raise ValueError(f"Missing text/translation/note in {qid}")
            opts = q.get("options") or {}
            corr = str(q.get("correct", "")).strip().upper()
            if not isinstance(opts, dict) or len(opts) < 2 or corr not in opts:
                raise ValueError(f"Invalid options/correct in {qid}: correct={corr}, keys={list(opts.keys())}")
            q["correct"] = corr

            src_rel = q.get("source_image") or f"assets/exam_gallery/highres/{ex}/Cau_{q_num:03d}.webp"
            q["source_image"] = src_rel

            has_diag = bool(q.get("has_diagram"))
            bbox = q.get("diagram_bbox")
            if has_diag and isinstance(bbox, (list, tuple)) and len(bbox) == 4:
                y0, y1, x0, x1 = [float(v) for v in bbox]
                y0 = max(0.06, min(0.88, y0))
                y1 = max(y0 + 0.05, min(0.92, y1))
                x0 = max(0.02, min(0.90, x0))
                x1 = max(x0 + 0.05, min(0.98, x1))

                src_abs = os.path.join(APP_DIR, src_rel.replace("/", os.sep))
                if not os.path.exists(src_abs):
                    src_abs = os.path.join(APP_DIR, "assets", "exam_gallery", "originals", ex, f"Cau_{q_num:03d}.png")
                with Image.open(src_abs) as im:
                    iw, ih = im.size
                    crop_box = (int(x0 * iw), int(y0 * ih), int(x1 * iw), int(y1 * ih))
                    cropped = im.crop(crop_box)
                    cropped = trim_bottom_green_spoiler(cropped)
                    diag_rel = f"assets/mad101_fe_diagrams/{qid}.webp"
                    diag_abs = os.path.join(APP_DIR, diag_rel.replace("/", os.sep))
                    cropped.save(diag_abs, format="WEBP", lossless=True, method=4)
                    q["image"] = diag_rel
                    diagrams_cropped += 1

            # Strip internal extraction helper keys
            q.pop("has_diagram", None)
            q.pop("diagram_bbox", None)
            all_questions.append(q)

    payload = json.dumps(all_questions, indent=2, ensure_ascii=False)
    js_content = (
        "/**\n"
        " * KHO DỮ LIỆU 8 ĐỀ THI MAD101 (ĐỀ 03 - ĐỀ 10 • 400 CÂU HỎI CHUẨN HÓA)\n"
        " * Chuyển thể từ ảnh đề gốc De_03..De_10 kèm song ngữ Anh-Việt, KaTeX, lời giải chi tiết & hình cắt sạch\n"
        " */\n\n"
        f"var MAD101_FE_QUESTIONS = {payload};\n"
        "if (typeof window !== 'undefined') window.MAD101_FE_QUESTIONS = MAD101_FE_QUESTIONS;\n"
    )
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write(js_content)

    print(f"SUCCESS: Wrote {len(all_questions)} questions across {len(EXAMS)} exams to {OUT_JS}")
    print(f"Cropped diagrams: {diagrams_cropped}")


if __name__ == "__main__":
    main()
