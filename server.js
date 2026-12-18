const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile } = require('child_process');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const GALLERY_DIR = path.join(ROOT, 'assets', 'exam_gallery');
const MANIFEST_PATH = path.join(GALLERY_DIR, 'manifest.json');
const DATA_JS_PATH = path.join(ROOT, 'exam_gallery_data.js');
const PROCESSOR_SCRIPT = path.join(ROOT, 'scripts', 'process_exam_images.py');

const PYTHON_CANDIDATES = [
  'C:\\Users\\Lê Nguyễn Trung Hiếu\\AppData\\Local\\Programs\\Python\\Python312\\python.exe',
  'python',
  'python3'
];

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
};

const MAX_BODY_BYTES = 90 * 1024 * 1024;
const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,64}$/;
const ALLOWED_IMG_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

function resolvePythonBin() {
  for (const candidate of PYTHON_CANDIDATES) {
    if (!candidate.includes('\\') && !candidate.includes('/')) return candidate;
    if (fs.existsSync(candidate)) return candidate;
  }
  return 'python';
}

function runSingleImageProcessor(srcPath, highresPath, thumbPath) {
  return new Promise((resolve) => {
    const py = resolvePythonBin();
    execFile(
      py,
      [PROCESSOR_SCRIPT, '--process-single', srcPath, '--highres', highresPath, '--thumb', thumbPath],
      { timeout: 60000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout, stderr) => {
        if (err) {
          console.warn('[ImageProcessor fallback]', err.message, stderr);
          try {
            fs.mkdirSync(path.dirname(highresPath), { recursive: true });
            fs.mkdirSync(path.dirname(thumbPath), { recursive: true });
            fs.copyFileSync(srcPath, highresPath);
            fs.copyFileSync(srcPath, thumbPath);
          } catch (_) {}
          const sz = fs.existsSync(srcPath) ? fs.statSync(srcPath).size : 0;
          resolve({
            origWidth: 0,
            origHeight: 0,
            origBytes: sz,
            highresWidth: 0,
            highresHeight: 0,
            highresBytes: sz,
            thumbWidth: 0,
            thumbHeight: 0,
            thumbBytes: sz,
            qualityWarning: 'Không thể tối ưu tự động qua Python, đã giữ nguyên bản gốc.'
          });
          return;
        }
        try {
          const parsed = JSON.parse(String(stdout).trim());
          resolve(parsed);
        } catch (parseErr) {
          resolve({ qualityWarning: 'Đã xử lý ảnh nhưng không đọc được metadata chi tiết.' });
        }
      }
    );
  });
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=UTF-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function readManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return {
      version: 1,
      generatedAt: new Date().toISOString(),
      subject: 'MAD101',
      processing: { totalExams: 0, totalImages: 0, totalOrigBytes: 0, totalHighresBytes: 0, totalThumbBytes: 0, qualityWarnings: [] },
      exams: []
    };
  }
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
}

function writeManifestAndJs(manifest) {
  let totalImages = 0;
  let totalOrigBytes = 0;
  let totalHighresBytes = 0;
  let totalThumbBytes = 0;
  const warnings = [];

  for (const ex of manifest.exams) {
    ex.images.forEach((img, idx) => {
      img.order = idx + 1;
      totalImages += 1;
      totalOrigBytes += Number(img.origBytes || 0);
      totalHighresBytes += Number(img.highresBytes || 0);
      totalThumbBytes += Number(img.thumbBytes || 0);
      if (img.qualityWarning) {
        warnings.push({ id: img.id, filename: img.filename, warning: img.qualityWarning });
      }
    });
  }

  manifest.generatedAt = new Date().toISOString();
  manifest.processing = Object.assign({}, manifest.processing || {}, {
    totalExams: manifest.exams.length,
    totalImages,
    totalOrigBytes,
    totalHighresBytes,
    totalThumbBytes,
    qualityWarnings: warnings
  });

  fs.mkdirSync(GALLERY_DIR, { recursive: true });
  const jsonText = JSON.stringify(manifest, null, 2);
  fs.writeFileSync(MANIFEST_PATH, jsonText, 'utf8');
  const jsContent =
    '// Auto-generated MAD101 Exam Image Gallery Manifest\n' +
    '// Preserves original exam image ordering and points to lazy thumbnails + high-res assets\n' +
    'window.EXAM_GALLERY_DATA = ' + jsonText + ';\n';
  fs.writeFileSync(DATA_JS_PATH, jsContent, 'utf8');
  return manifest;
}

function sanitizeId(raw) {
  const cleaned = String(raw || '').trim().replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
  return cleaned.slice(0, 64);
}

function sanitizeFilename(raw) {
  const base = path.basename(String(raw || '').trim());
  const ext = path.extname(base).toLowerCase();
  if (!ALLOWED_IMG_EXTS.has(ext)) return null;
  const stem = path.basename(base, path.extname(base))
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '') || ('img_' + Date.now());
  return { stem, ext, filename: stem + ext };
}

function naturalCompare(a, b) {
  return String(a || '').localeCompare(String(b || ''), undefined, { numeric: true, sensitivity: 'base' });
}

function decodeBase64Image(dataStr) {
  const raw = String(dataStr || '');
  const idx = raw.indexOf('base64,');
  const b64 = idx >= 0 ? raw.slice(idx + 7) : raw;
  return Buffer.from(b64, 'base64');
}

function ensureInsideGallery(targetPath) {
  const resolved = path.resolve(targetPath);
  const rootResolved = path.resolve(GALLERY_DIR);
  return resolved === rootResolved || resolved.startsWith(rootResolved + path.sep);
}

function archiveFileSafe(relPath, archiveDir) {
  if (!relPath) return;
  const absPath = path.resolve(ROOT, relPath);
  if (!ensureInsideGallery(absPath) || !fs.existsSync(absPath)) return;
  fs.mkdirSync(archiveDir, { recursive: true });
  const dest = path.join(archiveDir, Date.now() + '_' + path.basename(absPath));
  fs.renameSync(absPath, dest);
}

function removeDerivedFileSafe(relPath) {
  if (!relPath) return;
  const absPath = path.resolve(ROOT, relPath);
  if (ensureInsideGallery(absPath) && fs.existsSync(absPath)) {
    try { fs.unlinkSync(absPath); } catch (_) {}
  }
}

async function handleApiRequest(req, res, reqPath) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  // GET /api/health
  if (req.method === 'GET' && reqPath === '/api/health') {
    const pyExists = fs.existsSync(PROCESSOR_SCRIPT);
    return sendJson(res, 200, { ok: true, mode: 'server', pythonProcessor: pyExists });
  }

  // GET /api/exams
  if (req.method === 'GET' && reqPath === '/api/exams') {
    return sendJson(res, 200, readManifest());
  }

  // POST /api/exams
  if (req.method === 'POST' && reqPath === '/api/exams') {
    const body = await readJsonBody(req);
    const manifest = readManifest();
    const title = String(body.title || '').trim();
    const code = String(body.code || title || '').trim();
    if (!title) return sendJson(res, 400, { error: 'Thiếu tên bộ đề (title).' });

    let examId = sanitizeId(body.id || code || ('De_Custom_' + Date.now()));
    if (!examId || !SAFE_ID_RE.test(examId)) examId = 'De_' + Date.now();
    if (manifest.exams.some((e) => e.id === examId)) {
      examId = examId + '_' + String(Date.now()).slice(-4);
    }

    for (const sub of ['originals', 'highres', 'thumbs']) {
      fs.mkdirSync(path.join(GALLERY_DIR, sub, examId), { recursive: true });
    }

    const newExam = {
      id: examId,
      folder: examId,
      code: code || examId,
      title,
      badge: String(body.badge || 'TỰ TẢI LÊN').trim(),
      sourceUrl: '',
      createdAt: new Date().toISOString().slice(0, 19),
      images: []
    };
    manifest.exams.push(newExam);
    const updated = writeManifestAndJs(manifest);
    return sendJson(res, 201, { ok: true, exam: newExam, manifest: updated });
  }

  // Match /api/exams/:examId/...
  const parts = reqPath.split('/').filter(Boolean); // ['api', 'exams', examId, ...]
  if (parts.length < 3 || parts[0] !== 'api' || parts[1] !== 'exams') {
    return sendJson(res, 404, { error: 'API endpoint not found' });
  }

  const examId = parts[2];
  if (!SAFE_ID_RE.test(examId)) {
    return sendJson(res, 400, { error: 'examId không hợp lệ.' });
  }

  const manifest = readManifest();
  const examIdx = manifest.exams.findIndex((e) => e.id === examId);
  if (examIdx < 0) {
    return sendJson(res, 404, { error: 'Không tìm thấy bộ đề: ' + examId });
  }
  const exam = manifest.exams[examIdx];

  // PUT /api/exams/:examId
  if (parts.length === 3 && req.method === 'PUT') {
    const body = await readJsonBody(req);
    if (body.title) exam.title = String(body.title).trim();
    if (body.code) exam.code = String(body.code).trim();
    if (body.badge !== undefined) exam.badge = String(body.badge).trim();
    const updated = writeManifestAndJs(manifest);
    return sendJson(res, 200, { ok: true, exam, manifest: updated });
  }

  // DELETE /api/exams/:examId
  if (parts.length === 3 && req.method === 'DELETE') {
    const archiveBase = path.join(GALLERY_DIR, '_archived', examId + '_' + Date.now());
    for (const sub of ['originals', 'highres', 'thumbs']) {
      const srcDir = path.join(GALLERY_DIR, sub, examId);
      if (ensureInsideGallery(srcDir) && fs.existsSync(srcDir)) {
        fs.mkdirSync(archiveBase, { recursive: true });
        fs.renameSync(srcDir, path.join(archiveBase, sub));
      }
    }
    manifest.exams.splice(examIdx, 1);
    const updated = writeManifestAndJs(manifest);
    return sendJson(res, 200, { ok: true, archivedTo: path.relative(ROOT, archiveBase), manifest: updated });
  }

  // POST /api/exams/:examId/upload
  if (parts.length === 4 && parts[3] === 'upload' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const files = Array.isArray(body.files) ? body.files : [];
    const autoSort = body.autoSort !== false;
    if (files.length === 0) return sendJson(res, 400, { error: 'Danh sách file tải lên trống.' });

    const added = [];
    for (const fileObj of files) {
      const safe = sanitizeFilename(fileObj.filename);
      if (!safe) {
        return sendJson(res, 400, { error: 'Định dạng file không hợp lệ (chỉ nhận PNG/JPG/WEBP): ' + (fileObj.filename || '') });
      }
      const buf = decodeBase64Image(fileObj.dataBase64);
      if (!buf || buf.length === 0) {
        return sendJson(res, 400, { error: 'Dữ liệu ảnh trống: ' + safe.filename });
      }

      // Non-destructive: never overwrite existing original file
      let finalStem = safe.stem;
      let finalFilename = safe.filename;
      const origDir = path.join(GALLERY_DIR, 'originals', examId);
      fs.mkdirSync(origDir, { recursive: true });
      if (fs.existsSync(path.join(origDir, finalFilename))) {
        finalStem = safe.stem + '_' + Date.now().toString().slice(-5);
        finalFilename = finalStem + safe.ext;
      }

      const relOrig = `assets/exam_gallery/originals/${examId}/${finalFilename}`;
      const relHr = `assets/exam_gallery/highres/${examId}/${finalStem}.webp`;
      const relThumb = `assets/exam_gallery/thumbs/${examId}/${finalStem}.webp`;

      const absOrig = path.join(ROOT, relOrig);
      const absHr = path.join(ROOT, relHr);
      const absThumb = path.join(ROOT, relThumb);

      fs.writeFileSync(absOrig, buf);
      const metrics = await runSingleImageProcessor(absOrig, absHr, absThumb);

      const newId = sanitizeId(`${examId}_${finalStem}_${Date.now().toString().slice(-4)}`);
      const entry = {
        id: newId,
        order: exam.images.length + 1,
        label: String(fileObj.label || finalStem).trim(),
        filename: finalFilename,
        original: relOrig,
        highres: relHr,
        thumb: relThumb,
        ...metrics
      };
      exam.images.push(entry);
      added.push(entry);
    }

    if (autoSort) {
      exam.images.sort((a, b) => naturalCompare(a.filename, b.filename));
    }

    const updated = writeManifestAndJs(manifest);
    return sendJson(res, 201, { ok: true, addedCount: added.length, added, exam, manifest: updated });
  }

  // PUT /api/exams/:examId/reorder
  if (parts.length === 4 && parts[3] === 'reorder' && req.method === 'PUT') {
    const body = await readJsonBody(req);
    if (body.sortMode === 'natural_filename') {
      exam.images.sort((a, b) => naturalCompare(a.filename, b.filename));
    } else if (Array.isArray(body.orderIds)) {
      const byId = new Map(exam.images.map((img) => [img.id, img]));
      const next = [];
      for (const id of body.orderIds) {
        if (byId.has(id)) {
          next.push(byId.get(id));
          byId.delete(id);
        }
      }
      for (const leftover of byId.values()) next.push(leftover);
      exam.images = next;
    } else {
      return sendJson(res, 400, { error: 'Thiếu orderIds hoặc sortMode.' });
    }
    const updated = writeManifestAndJs(manifest);
    return sendJson(res, 200, { ok: true, exam, manifest: updated });
  }

  // PUT / DELETE /api/exams/:examId/images/:imageId
  if (parts.length === 5 && parts[3] === 'images') {
    const imageId = parts[4];
    if (!SAFE_ID_RE.test(imageId)) return sendJson(res, 400, { error: 'imageId không hợp lệ.' });
    const imgIdx = exam.images.findIndex((img) => img.id === imageId);
    if (imgIdx < 0) return sendJson(res, 404, { error: 'Không tìm thấy ảnh: ' + imageId });
    const imgObj = exam.images[imgIdx];

    if (req.method === 'DELETE') {
      archiveFileSafe(imgObj.original, path.join(GALLERY_DIR, 'originals', examId, '_deleted'));
      removeDerivedFileSafe(imgObj.highres);
      removeDerivedFileSafe(imgObj.thumb);
      exam.images.splice(imgIdx, 1);
      const updated = writeManifestAndJs(manifest);
      return sendJson(res, 200, { ok: true, exam, manifest: updated });
    }

    if (req.method === 'PUT') {
      const body = await readJsonBody(req);
      if (body.label !== undefined && String(body.label).trim() !== '') {
        imgObj.label = String(body.label).trim();
      }
      if (body.dataBase64 && body.filename) {
        const safe = sanitizeFilename(body.filename);
        if (!safe) return sendJson(res, 400, { error: 'Định dạng file thay thế không hợp lệ.' });
        const buf = decodeBase64Image(body.dataBase64);
        if (!buf || buf.length === 0) return sendJson(res, 400, { error: 'Dữ liệu file thay thế trống.' });

        // Preserve old original in _history/
        archiveFileSafe(imgObj.original, path.join(GALLERY_DIR, 'originals', examId, '_history'));
        removeDerivedFileSafe(imgObj.highres);
        removeDerivedFileSafe(imgObj.thumb);

        const uniqueStem = safe.stem + '_v' + Date.now().toString().slice(-5);
        const newFilename = uniqueStem + safe.ext;
        const relOrig = `assets/exam_gallery/originals/${examId}/${newFilename}`;
        const relHr = `assets/exam_gallery/highres/${examId}/${uniqueStem}.webp`;
        const relThumb = `assets/exam_gallery/thumbs/${examId}/${uniqueStem}.webp`;

        const absOrig = path.join(ROOT, relOrig);
        const absHr = path.join(ROOT, relHr);
        const absThumb = path.join(ROOT, relThumb);
        fs.mkdirSync(path.dirname(absOrig), { recursive: true });
        fs.writeFileSync(absOrig, buf);

        const metrics = await runSingleImageProcessor(absOrig, absHr, absThumb);
        imgObj.filename = safe.filename;
        imgObj.original = relOrig;
        imgObj.highres = relHr;
        imgObj.thumb = relThumb;
        Object.assign(imgObj, metrics);
      }

      const updated = writeManifestAndJs(manifest);
      return sendJson(res, 200, { ok: true, image: imgObj, exam, manifest: updated });
    }
  }

  return sendJson(res, 404, { error: 'API route not found' });
}

const server = http.createServer(async (req, res) => {
  try {
    let reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (reqPath.startsWith('/api/')) {
      await handleApiRequest(req, res, reqPath);
      return;
    }

    if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
    const filePath = path.resolve(ROOT, '.' + reqPath);
    const rootResolved = path.resolve(ROOT);

    if (filePath !== rootResolved && !filePath.startsWith(rootResolved + path.sep)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    fs.stat(filePath, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('404 Not Found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const isGalleryAsset = reqPath.startsWith('/assets/exam_gallery/') && !reqPath.endsWith('manifest.json');

      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': isGalleryAsset ? 'public, max-age=86400' : 'no-store',
        'Access-Control-Allow-Origin': '*'
      });
      fs.createReadStream(filePath).pipe(res);
    });
  } catch (err) {
    console.error('[Server Error]', err);
    sendJson(res, 500, { error: err.message || 'Internal Server Error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }

  console.log('=====================================================');
  console.log('🚀 MÁY CHỦ WEB ÔN THI MAD101 ĐÃ KHỞI CHẠY THÀNH CÔNG!');
  console.log('=====================================================');
  console.log(`\n👉 Bạn truy cập trên máy này:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`\n👉 Người khác cùng mạng Wi-Fi truy cập trên điện thoại/laptop:`);
  ips.forEach((ip) => {
    console.log(`   http://${ip}:${PORT}`);
  });
  console.log('\n(Để người khác truy cập được, hãy giữ cửa sổ này mở)');
  console.log('Nhấn Ctrl + C để dừng máy chủ.');
  console.log('=====================================================');
});
