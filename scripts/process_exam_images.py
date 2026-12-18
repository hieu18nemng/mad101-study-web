import argparse
import concurrent.futures
import json
import os
import re
import shutil
import sys
import time
from datetime import datetime
from PIL import Image, ImageFilter, ImageStat, ImageOps

EXAM_CATALOG_META = {
    "De_03": {"code": "MAD101_FA26_FE_521063", "title": "Đề 03 — MAD101 FA26 FE (521063)", "badge": "FE • #8266"},
    "De_04": {"code": "MAD101_FA26_RE_864043", "title": "Đề 04 — MAD101 FA26 RE (864043)", "badge": "RETAKE • #8444"},
    "De_05": {"code": "MAD101_SU26_B5_FE_334451", "title": "Đề 05 — MAD101 SU26 B5 FE (334451)", "badge": "B5 FE • #2337"},
    "De_06": {"code": "MAD101_-_SU26_-_FE", "title": "Đề 06 — MAD101 SU26 FE", "badge": "FE • #2339"},
    "De_07": {"code": "MAD101_SU26_B5_FE_451", "title": "Đề 07 — MAD101 SU26 B5 FE (451)", "badge": "B5 FE • #6856"},
    "De_08": {"code": "MAD101_SU26_FE_892", "title": "Đề 08 — MAD101 SU26 FE (892)", "badge": "FE • #6858"},
    "De_09": {"code": "MAD101_-_SU26_-_B5_-_FE_-_RE", "title": "Đề 09 — MAD101 SU26 B5 FE RE", "badge": "RETAKE • #2336"},
    "De_10": {"code": "MAD101_SU26_RE_289152", "title": "Đề 10 — MAD101 SU26 RE (289152)", "badge": "RETAKE • #2338"},
}


def natural_sort_key(text: str):
    parts = re.split(r"(\d+)", str(text or ""))
    return [int(p) if p.isdigit() else p.lower() for p in parts]


def safe_open_rgb(src_path: str) -> Image.Image:
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
            rgba = im.convert("RGBA")
            bg = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
            bg.alpha_composite(rgba)
            return bg.convert("RGB")
        return im.convert("RGB")


def compute_quality_audit(rgb_img: Image.Image, file_size: int) -> dict:
    w, h = rgb_img.size
    gray = rgb_img.convert("L")
    gray_stat = ImageStat.Stat(gray)
    # Sample center region for edge clarity to ignore outer browser chrome if dark/light
    cx0, cy0 = int(w * 0.08), int(h * 0.12)
    cx1, cy1 = int(w * 0.92), int(h * 0.92)
    center = gray.crop((cx0, cy0, max(cx0 + 10, cx1), max(cy0 + 10, cy1)))
    edges = center.filter(ImageFilter.FIND_EDGES)
    edge_stat = ImageStat.Stat(edges)

    edge_mean = round(float(edge_stat.mean[0]), 2)
    std_dev = round(float(gray_stat.stddev[0]), 2)

    warnings = []
    if w < 700 or h < 450:
        warnings.append(f"Độ phân giải gốc thấp ({w}x{h})")
    if file_size < 18000:
        warnings.append(f"Dung lượng ảnh gốc bất thường ({file_size} bytes)")
    if edge_mean < 1.2 or std_dev < 8.0:
        warnings.append("Độ tương phản/độ nét vùng nội dung thấp")

    return {
        "edgeClarity": edge_mean,
        "contrastStd": std_dev,
        "qualityWarning": "; ".join(warnings) if warnings else None,
    }


def compute_target_highres_size(w: int, h: int) -> tuple[int, int]:
    # Deterministic super-sampling factor: 1.5x for 1646x1254 -> 2469x1881; up to 2.0x for smaller images
    if w <= 1100:
        scale = 2.0
    elif w <= 1900:
        scale = 1.5
    else:
        scale = 1.25
    target_w = max(w, min(3200, int(round(w * scale))))
    target_h = max(h, int(round(h * (target_w / float(w)))))
    return target_w, target_h


def optimize_single_image(
    src_path: str,
    highres_path: str,
    thumb_path: str,
    orig_copy_path: str | None = None,
    lossless: bool = True,
    webp_quality: int = 95,
) -> dict:
    src_size = os.path.getsize(src_path)
    if orig_copy_path:
        os.makedirs(os.path.dirname(orig_copy_path), exist_ok=True)
        if os.path.abspath(src_path) != os.path.abspath(orig_copy_path):
            if not (os.path.exists(orig_copy_path) and os.path.getsize(orig_copy_path) == src_size):
                shutil.copy2(src_path, orig_copy_path)

    rgb = safe_open_rgb(src_path)
    orig_w, orig_h = rgb.size
    audit = compute_quality_audit(rgb, src_size)

    # 1. Deterministic High-Resolution Upscale + Diagram-Safe UnsharpMask
    hr_w, hr_h = compute_target_highres_size(orig_w, orig_h)
    highres_img = rgb.resize((hr_w, hr_h), Image.Resampling.LANCZOS)
    highres_img = highres_img.filter(ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=4))

    os.makedirs(os.path.dirname(highres_path), exist_ok=True)
    if lossless:
        highres_img.save(highres_path, format="WEBP", lossless=True, method=4)
    else:
        highres_img.save(highres_path, format="WEBP", quality=webp_quality, method=4)

    # 2. Fast Lazy-Load Thumbnail (~480px width, exact aspect ratio preserved)
    thumb_w = min(480, orig_w)
    thumb_h = max(1, int(round(orig_h * (thumb_w / float(orig_w)))))
    thumb_img = rgb.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
    thumb_img = thumb_img.filter(ImageFilter.UnsharpMask(radius=0.6, percent=40, threshold=4))

    os.makedirs(os.path.dirname(thumb_path), exist_ok=True)
    thumb_img.save(thumb_path, format="WEBP", quality=84, method=4)

    return {
        "origWidth": orig_w,
        "origHeight": orig_h,
        "origBytes": src_size,
        "highresWidth": hr_w,
        "highresHeight": hr_h,
        "highresBytes": os.path.getsize(highres_path),
        "thumbWidth": thumb_w,
        "thumbHeight": thumb_h,
        "thumbBytes": os.path.getsize(thumb_path),
        "edgeClarity": audit["edgeClarity"],
        "contrastStd": audit["contrastStd"],
        "qualityWarning": audit["qualityWarning"],
    }


def make_qa_comparison(samples: list[tuple[str, str]], out_dir: str):
    os.makedirs(out_dir, exist_ok=True)
    summary = []
    for label, src_path in samples:
        rgb = safe_open_rgb(src_path)
        w, h = rgb.size
        hr_w, hr_h = compute_target_highres_size(w, h)
        base = rgb.resize((hr_w, hr_h), Image.Resampling.LANCZOS)
        sharpened = base.filter(ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=4))

        ll_path = os.path.join(out_dir, f"{label}_lossless.webp")
        q95_path = os.path.join(out_dir, f"{label}_q95.webp")
        thumb_path = os.path.join(out_dir, f"{label}_thumb.webp")
        sharpened.save(ll_path, format="WEBP", lossless=True, method=4)
        sharpened.save(q95_path, format="WEBP", quality=95, method=4)

        tw = 480
        th = int(round(h * tw / float(w)))
        rgb.resize((tw, th), Image.Resampling.LANCZOS).filter(
            ImageFilter.UnsharpMask(radius=0.6, percent=40, threshold=4)
        ).save(thumb_path, format="WEBP", quality=84, method=4)

        # Create 200% & 300% crop comparison strips in center content area (text/symbols/lines)
        # Re-open encoded lossless & q95 to verify decoded visual fidelity
        ll_dec = Image.open(ll_path).convert("RGB")
        q95_dec = Image.open(q95_path).convert("RGB")

        # Crop a 400x260 region of content from original -> scale up 2x Nearest vs Processed 2x/3x visual strip
        ox0, oy0, ox1, oy1 = int(w * 0.08), int(h * 0.28), int(w * 0.44), int(h * 0.56)
        orig_crop = rgb.crop((ox0, oy0, ox1, oy1))
        cw, ch = orig_crop.size
        # Target panel size = 300% of orig_crop pixel size (simulating 300% zoom)
        panel_w, panel_h = cw * 2, ch * 2
        orig_zoom = orig_crop.resize((panel_w, panel_h), Image.Resampling.BICUBIC)

        sx0, sy0, sx1, sy1 = int(hr_w * 0.08), int(hr_h * 0.28), int(hr_w * 0.44), int(hr_h * 0.56)
        ll_zoom = ll_dec.crop((sx0, sy0, sx1, sy1)).resize((panel_w, panel_h), Image.Resampling.BICUBIC)
        q95_zoom = q95_dec.crop((sx0, sy0, sx1, sy1)).resize((panel_w, panel_h), Image.Resampling.BICUBIC)

        # Side-by-side: [Original 200%+] | [Processed Lossless 1.5x -> 200%+] | [Processed Q95]
        gap = 8
        sheet = Image.new("RGB", (panel_w * 3 + gap * 2, panel_h), (197, 160, 89))
        sheet.paste(orig_zoom, (0, 0))
        sheet.paste(ll_zoom, (panel_w + gap, 0))
        sheet.paste(q95_zoom, (panel_w * 2 + gap * 2, 0))
        sheet_path = os.path.join(out_dir, f"qa_compare_{label}.png")
        sheet.save(sheet_path, format="PNG")

        summary.append({
            "label": label,
            "origBytes": os.path.getsize(src_path),
            "losslessBytes": os.path.getsize(ll_path),
            "q95Bytes": os.path.getsize(q95_path),
            "thumbBytes": os.path.getsize(thumb_path),
            "sheetPath": sheet_path,
        })
    print(json.dumps(summary, indent=2, ensure_ascii=False))


def write_js_manifest(app_dir: str, manifest: dict):
    manifest_json_path = os.path.join(app_dir, "assets", "exam_gallery", "manifest.json")
    os.makedirs(os.path.dirname(manifest_json_path), exist_ok=True)
    with open(manifest_json_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    js_path = os.path.join(app_dir, "exam_gallery_data.js")
    payload = json.dumps(manifest, indent=2, ensure_ascii=False)
    content = (
        "// Auto-generated MAD101 Exam Image Gallery Manifest\n"
        "// Preserves original exam image ordering and points to lazy thumbnails + high-res assets\n"
        f"window.EXAM_GALLERY_DATA = {payload};\n"
    )
    with open(js_path, "w", encoding="utf-8") as f:
        f.write(content)


def _worker_process(task):
    src_path, orig_copy_path, highres_path, thumb_path, lossless, webp_quality = task
    return optimize_single_image(
        src_path=src_path,
        highres_path=highres_path,
        thumb_path=thumb_path,
        orig_copy_path=orig_copy_path,
        lossless=lossless,
        webp_quality=webp_quality,
    )


def import_root(src_root: str, app_dir: str, lossless: bool = True, webp_quality: int = 95, workers: int = 6):
    t0 = time.time()
    dirs = [
        d for d in os.listdir(src_root)
        if os.path.isdir(os.path.join(src_root, d))
    ]
    dirs.sort(key=natural_sort_key)

    gallery_root = os.path.join(app_dir, "assets", "exam_gallery")
    exams = []
    tasks = []
    task_refs = []

    for exam_dir in dirs:
        exam_path = os.path.join(src_root, exam_dir)
        meta_path = os.path.join(exam_path, "metadata.json")
        meta = {}
        if os.path.exists(meta_path):
            with open(meta_path, "r", encoding="utf-8") as mf:
                meta = json.load(mf)

        pngs = [
            f for f in os.listdir(exam_path)
            if os.path.isfile(os.path.join(exam_path, f))
            and os.path.splitext(f)[1].lower() in (".png", ".jpg", ".jpeg", ".webp")
        ]
        pngs.sort(key=natural_sort_key)

        cat = EXAM_CATALOG_META.get(exam_dir, {})
        exam_id = re.sub(r"[^a-zA-Z0-9_-]", "_", exam_dir)
        exam_obj = {
            "id": exam_id,
            "folder": exam_dir,
            "code": cat.get("code") or exam_dir,
            "title": cat.get("title") or exam_dir,
            "badge": cat.get("badge") or "EXAM",
            "sourceUrl": meta.get("page_url", ""),
            "createdAt": meta.get("created_at") or datetime.now().isoformat(timespec="seconds"),
            "images": [],
        }

        for idx, fname in enumerate(pngs, start=1):
            stem = os.path.splitext(fname)[0]
            img_id = re.sub(r"[^a-zA-Z0-9_-]", "_", f"{exam_id}_{stem}")
            src_file = os.path.join(exam_path, fname)

            rel_orig = f"assets/exam_gallery/originals/{exam_id}/{fname}"
            rel_hr = f"assets/exam_gallery/highres/{exam_id}/{stem}.webp"
            rel_thumb = f"assets/exam_gallery/thumbs/{exam_id}/{stem}.webp"

            orig_copy = os.path.join(app_dir, rel_orig.replace("/", os.sep))
            hr_out = os.path.join(app_dir, rel_hr.replace("/", os.sep))
            th_out = os.path.join(app_dir, rel_thumb.replace("/", os.sep))

            img_entry = {
                "id": img_id,
                "order": idx,
                "label": f"Câu {idx:02d}",
                "filename": fname,
                "original": rel_orig,
                "highres": rel_hr,
                "thumb": rel_thumb,
            }
            exam_obj["images"].append(img_entry)
            tasks.append((src_file, orig_copy, hr_out, th_out, lossless, webp_quality))
            task_refs.append(img_entry)

        exams.append(exam_obj)

    print(f"Processing {len(tasks)} images across {len(exams)} exams (lossless={lossless}, workers={workers})...")
    warnings_list = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
        results = list(ex.map(_worker_process, tasks))

    total_orig = 0
    total_hr = 0
    total_thumb = 0
    for img_entry, res in zip(task_refs, results):
        img_entry.update(res)
        total_orig += res["origBytes"]
        total_hr += res["highresBytes"]
        total_thumb += res["thumbBytes"]
        if res.get("qualityWarning"):
            warnings_list.append({
                "id": img_entry["id"],
                "filename": img_entry["filename"],
                "warning": res["qualityWarning"],
            })

    manifest = {
        "version": 1,
        "generatedAt": datetime.now().isoformat(timespec="seconds"),
        "subject": "MAD101",
        "processing": {
            "method": "Deterministic Lanczos Super-Sampling + Conservative UnsharpMask (Zero AI Hallucination)",
            "losslessHighres": lossless,
            "webpQuality": None if lossless else webp_quality,
            "totalExams": len(exams),
            "totalImages": len(task_refs),
            "totalOrigBytes": total_orig,
            "totalHighresBytes": total_hr,
            "totalThumbBytes": total_thumb,
            "qualityWarnings": warnings_list,
        },
        "exams": exams,
    }
    write_js_manifest(app_dir, manifest)
    elapsed = time.time() - t0
    print(
        f"DONE in {elapsed:.1f}s | "
        f"Orig: {total_orig/1024/1024:.2f} MB | "
        f"Highres: {total_hr/1024/1024:.2f} MB | "
        f"Thumbs: {total_thumb/1024/1024:.2f} MB | "
        f"Warnings: {len(warnings_list)}"
    )


def main():
    parser = argparse.ArgumentParser(description="Deterministic MAD101 Exam Image Optimizer")
    parser.add_argument("--calibrate", action="store_true", help="Run calibration & QA crops on sample images")
    parser.add_argument("--out-dir", default="", help="Output directory for calibration sheets")
    parser.add_argument("--import-root", default="", help="Source folder containing De_03..De_10")
    parser.add_argument("--app-dir", default="", help="Target web app root folder")
    parser.add_argument("--process-single", default="", help="Process single image path")
    parser.add_argument("--highres", default="", help="Output highres WebP path for single mode")
    parser.add_argument("--thumb", default="", help="Output thumb WebP path for single mode")
    parser.add_argument("--q95", action="store_true", help="Use WebP quality=95 instead of lossless")
    parser.add_argument("--workers", type=int, default=6)
    args = parser.parse_args()

    lossless = not args.q95

    if args.calibrate:
        root = args.import_root or r"c:\Ảnh đề các môn\MAD PT3\De_03"
        samples = [
            ("De03_Cau008", os.path.join(root, "De_03", "Cau_008.png")),
            ("De04_Cau028", os.path.join(root, "De_04", "Cau_028.png")),
            ("De09_Cau015", os.path.join(root, "De_09", "Cau_015.png")),
        ]
        make_qa_comparison(samples, args.out_dir or os.path.join(os.getcwd(), "qa_calibrate"))
        return

    if args.process_single:
        res = optimize_single_image(
            src_path=args.process_single,
            highres_path=args.highres,
            thumb_path=args.thumb,
            orig_copy_path=None,
            lossless=lossless,
            webp_quality=95,
        )
        print(json.dumps(res, ensure_ascii=False))
        return

    if args.import_root and args.app_dir:
        import_root(args.import_root, args.app_dir, lossless=lossless, webp_quality=95, workers=args.workers)
        return

    if args.app_dir:
        mp = os.path.join(args.app_dir, "assets", "exam_gallery", "manifest.json")
        with open(mp, "r", encoding="utf-8") as f:
            manifest = json.load(f)
        write_js_manifest(args.app_dir, manifest)
        print("Regenerated exam_gallery_data.js")


if __name__ == "__main__":
    main()
