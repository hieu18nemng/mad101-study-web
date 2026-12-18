/* ==========================================================================
   MAD101 EXAM IMAGE GALLERY, PRO HIGH-RES VIEWER & IMAGE MANAGER
   - Lazy-loads lightweight WebP thumbnails in grid/filmstrip
   - Loads high-resolution WebP on demand when viewing/zooming (never stretches thumb)
   - Supports 50%-400% zoom, cursor-anchored wheel zoom, drag pan, mobile pinch-to-zoom
   - Supports Fullscreen API, Original vs Enhanced live toggle, and Server Image CRUD
   ========================================================================== */
(function () {
  'use strict';

  var state = {
    data: null,
    selectedExamId: null,
    viewMode: 'grid', // 'grid' | 'reader'
    readerIndex: 0,
    searchQuery: '',
    jumpQuery: '',
    managerEditMode: false,
    serverOnline: null,
    uploadQueue: [],
    viewer: {
      isOpen: false,
      mode: 'exam', // 'exam' | 'standalone'
      examId: null,
      index: 0,
      standaloneSrc: '',
      standaloneTitle: '',
      useOriginal: false,
      scale: 1,
      fitScale: 1,
      tx: 0,
      ty: 0,
      naturalW: 0,
      naturalH: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      dragOriginTx: 0,
      dragOriginTy: 0,
      pinchDist: 0,
      pinchStartScale: 1
    }
  };

  function getGalleryData() {
    if (state.data && Array.isArray(state.data.exams)) return state.data;
    if (window.EXAM_GALLERY_DATA && Array.isArray(window.EXAM_GALLERY_DATA.exams)) {
      state.data = window.EXAM_GALLERY_DATA;
      return state.data;
    }
    return { exams: [], processing: { totalExams: 0, totalImages: 0 } };
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBytes(bytes) {
    var b = Number(bytes || 0);
    if (b <= 0) return '—';
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(0) + ' KB';
    return (b / 1024 / 1024).toFixed(2) + ' MB';
  }

  function naturalCompare(a, b) {
    return String(a || '').localeCompare(String(b || ''), undefined, { numeric: true, sensitivity: 'base' });
  }

  function getActiveExam() {
    var data = getGalleryData();
    if (!data.exams.length) return null;
    var found = data.exams.find(function (e) { return e.id === state.selectedExamId; });
    if (!found) {
      found = data.exams[0];
      state.selectedExamId = found.id;
    }
    return found;
  }

  function getFilteredImages(exam) {
    if (!exam || !Array.isArray(exam.images)) return [];
    var q = state.searchQuery.trim().toLowerCase();
    var list = exam.images.slice();
    if (q) {
      list = list.filter(function (img) {
        return (
          String(img.label || '').toLowerCase().includes(q) ||
          String(img.filename || '').toLowerCase().includes(q) ||
          String(img.order || '').includes(q)
        );
      });
    }
    return list;
  }

  async function checkServerHealth() {
    if (window.location.protocol === 'file:') {
      state.serverOnline = false;
      return false;
    }
    try {
      var res = await fetch('/api/health', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var json = await res.json();
      state.serverOnline = Boolean(json && json.ok);
      return state.serverOnline;
    } catch (_) {
      state.serverOnline = false;
      return false;
    }
  }

  async function refreshManifestFromServer() {
    if (!(await checkServerHealth())) return false;
    try {
      var res = await fetch('/api/exams', { cache: 'no-store' });
      if (!res.ok) return false;
      var manifest = await res.json();
      if (manifest && Array.isArray(manifest.exams)) {
        state.data = manifest;
        window.EXAM_GALLERY_DATA = manifest;
        return true;
      }
    } catch (_) {}
    return false;
  }

  /* ========================================================================
     SETUP ENTRY CARD & HEADER SYNC
     ======================================================================== */
  function renderEntryCard() {
    var container = document.getElementById('examGalleryEntryCard');
    var headerBtn = document.getElementById('btnOpenExamGallery');
    var data = getGalleryData();
    var totalImgs = (data.exams || []).reduce(function (acc, ex) { return acc + (ex.images ? ex.images.length : 0); }, 0);
    var totalExams = (data.exams || []).length;

    if (headerBtn) {
      headerBtn.innerHTML = '🖼️ KHO ẢNH ĐỀ THI (' + totalImgs + ' ẢNH)';
    }

    if (!container) return;
    if (totalExams === 0) {
      container.style.display = 'none';
      return;
    }

    var pillsHtml = data.exams.map(function (ex) {
      return (
        '<button type="button" class="eg-pill-btn" onclick="window.ExamGallery.openView(\'' +
        escHtml(ex.id) +
        '\')">' +
        escHtml(ex.id.replace('_', ' ')) +
        ' (' +
        (ex.images ? ex.images.length : 0) +
        ')</button>'
      );
    }).join('');

    container.style.display = 'block';
    container.innerHTML =
      '<div class="eg-entry-head">' +
      '  <div>' +
      '    <div class="eg-entry-title">🖼️ KHO ẢNH ĐỀ THI CHÍNH THỨC MAD101 (' + totalExams + ' BỘ ĐỀ • ' + totalImgs + ' ẢNH)</div>' +
      '    <div class="eg-entry-sub">Tối ưu độ phân giải cao bằng bộ lọc bảo toàn chi tiết toán học &amp; sơ đồ (không vẽ lại), tải lười bằng thumbnail, hỗ trợ zoom 50%–400%, kéo xem, toàn màn hình và đối chiếu trực tiếp ảnh gốc.</div>' +
      '  </div>' +
      '  <div style="display:flex; gap:10px; flex-wrap:wrap;">' +
      '    <button type="button" class="btn btn-gold" onclick="window.ExamGallery.openView()">MỞ KHO ẢNH ĐỀ THI ➔</button>' +
      '    <button type="button" class="btn" onclick="window.ExamGallery.openManager()">⚙️ QUẢN LÝ ẢNH</button>' +
      '  </div>' +
      '</div>' +
      '<div class="eg-quick-pills">' + pillsHtml + '</div>';
  }

  /* ========================================================================
     GALLERY VIEW RENDERING
     ======================================================================== */
  function openView(examId) {
    if (examId) state.selectedExamId = examId;
    if (typeof examTimerInterval !== 'undefined' && examTimerInterval) {
      clearInterval(examTimerInterval);
    }

    ['setupView', 'quizView', 'resultView'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    var galleryView = document.getElementById('examGalleryView');
    if (galleryView) galleryView.style.display = 'block';
    var topBtn = document.getElementById('restartTopBtn');
    if (topBtn) topBtn.style.display = 'inline-flex';

    state.readerIndex = 0;
    renderGalleryView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectExam(examId) {
    state.selectedExamId = examId;
    state.readerIndex = 0;
    state.searchQuery = '';
    renderGalleryView();
  }

  function setViewMode(mode) {
    state.viewMode = mode === 'reader' ? 'reader' : 'grid';
    renderGalleryView();
  }

  function toggleManagerEditMode() {
    state.managerEditMode = !state.managerEditMode;
    renderGalleryView();
  }

  function jumpToQuestion() {
    var input = document.getElementById('egJumpInput');
    if (!input) return;
    var num = parseInt(input.value, 10);
    var exam = getActiveExam();
    if (!exam || !exam.images.length || isNaN(num)) return;
    var idx = Math.max(0, Math.min(exam.images.length - 1, num - 1));
    if (state.viewMode === 'reader') {
      state.readerIndex = idx;
      renderGalleryView();
    } else {
      openViewer(exam.id, idx);
    }
  }

  function renderGalleryView() {
    var host = document.getElementById('examGalleryView');
    if (!host) return;
    var data = getGalleryData();
    var exams = data.exams || [];
    var activeExam = getActiveExam();
    var totalImgs = exams.reduce(function (s, e) { return s + (e.images ? e.images.length : 0); }, 0);

    var tabsHtml = exams.map(function (ex) {
      var active = activeExam && ex.id === activeExam.id ? ' active' : '';
      return (
        '<button type="button" class="eg-exam-tab' + active + '" onclick="window.ExamGallery.selectExam(\'' + escHtml(ex.id) + '\')">' +
        '  <div class="eg-exam-tab-top">' +
        '    <span class="eg-exam-tab-name">' + escHtml(ex.id.replace('_', ' ')) + '</span>' +
        '    <span class="eg-exam-tab-count">' + (ex.images ? ex.images.length : 0) + ' ảnh</span>' +
        '  </div>' +
        '  <div class="eg-exam-tab-code">' + escHtml(ex.code || ex.title) + '</div>' +
        '</button>'
      );
    }).join('');

    var bodyHtml = '';
    if (!activeExam || !activeExam.images.length) {
      bodyHtml =
        '<div style="padding:40px; text-align:center; border:1px solid var(--border); color:var(--text-muted);">' +
        'Chưa có ảnh nào trong bộ đề này. Nhấn <b>⚙️ Quản lý ảnh</b> để tải ảnh lên.' +
        '</div>';
    } else if (state.viewMode === 'reader') {
      var imgs = activeExam.images;
      if (state.readerIndex >= imgs.length) state.readerIndex = imgs.length - 1;
      if (state.readerIndex < 0) state.readerIndex = 0;
      var cur = imgs[state.readerIndex];
      var filmHtml = imgs.map(function (im, i) {
        return (
          '<div class="eg-film-item' + (i === state.readerIndex ? ' active' : '') + '" onclick="window.ExamGallery.setReaderIndex(' + i + ')">' +
          '  <img src="' + escHtml(im.thumb) + '" loading="lazy" decoding="async" alt="' + escHtml(im.label) + '">' +
          '  <div class="eg-film-label">' + (i + 1) + '</div>' +
          '</div>'
        );
      }).join('');

      // Preload next image in reader
      if (imgs[state.readerIndex + 1]) {
        var pre = new Image();
        pre.src = imgs[state.readerIndex + 1].highres;
      }

      bodyHtml =
        '<div class="eg-reader-wrap">' +
        '  <div class="eg-reader-controls">' +
        '    <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">' +
        '      <button type="button" class="btn" onclick="window.ExamGallery.setReaderIndex(' + (state.readerIndex - 1) + ')" ' + (state.readerIndex === 0 ? 'disabled' : '') + '>← TRANG TRƯỚC</button>' +
        '      <span class="badge-plaque badge-gold">' + escHtml(cur.label) + ' / ' + imgs.length + ' • ' + escHtml(cur.filename) + '</span>' +
        '      <button type="button" class="btn btn-gold" onclick="window.ExamGallery.setReaderIndex(' + (state.readerIndex + 1) + ')" ' + (state.readerIndex >= imgs.length - 1 ? 'disabled' : '') + '>TRANG SAU →</button>' +
        '    </div>' +
        '    <div style="display:flex; gap:8px; flex-wrap:wrap;">' +
        '      <button type="button" class="btn btn-gold-outline" onclick="window.ExamGallery.openViewer(\'' + escHtml(activeExam.id) + '\', ' + state.readerIndex + ')">🔍 PHÓNG TO / ZOOM 300%</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="eg-reader-stage" onclick="window.ExamGallery.openViewer(\'' + escHtml(activeExam.id) + '\', ' + state.readerIndex + ')" title="Bấm để mở trình xem phóng to 50%–400% &amp; toàn màn hình">' +
        '    <img class="eg-reader-img" src="' + escHtml(cur.highres) + '" alt="' + escHtml(cur.label) + '">' +
        '  </div>' +
        '  <div class="eg-filmstrip">' + filmHtml + '</div>' +
        '</div>';
    } else {
      var filtered = getFilteredImages(activeExam);
      var cardsHtml = filtered.map(function (img) {
        var realIdx = activeExam.images.indexOf(img);
        var dimsText = img.highresWidth ? img.highresWidth + '×' + img.highresHeight : (img.origWidth ? img.origWidth + '×' + img.origHeight : '');
        var mgrControls = state.managerEditMode
          ? (
            '<div class="eg-card-actions">' +
            '  <button type="button" class="eg-mini-btn" onclick="window.ExamGallery.moveImage(\'' + escHtml(activeExam.id) + '\', \'' + escHtml(img.id) + '\', -1)" title="Đưa lên trước">↑</button>' +
            '  <button type="button" class="eg-mini-btn" onclick="window.ExamGallery.moveImage(\'' + escHtml(activeExam.id) + '\', \'' + escHtml(img.id) + '\', 1)" title="Đẩy xuống sau">↓</button>' +
            '  <button type="button" class="eg-mini-btn" onclick="window.ExamGallery.triggerReplaceImage(\'' + escHtml(activeExam.id) + '\', \'' + escHtml(img.id) + '\')" title="Thay thế ảnh">🔄 Thay</button>' +
            '  <button type="button" class="eg-mini-btn danger" onclick="window.ExamGallery.deleteImage(\'' + escHtml(activeExam.id) + '\', \'' + escHtml(img.id) + '\')" title="Xóa ảnh khỏi đề">🗑️</button>' +
            '</div>'
          )
          : '';

        return (
          '<article class="eg-card">' +
          '  <div class="eg-thumb-wrap" onclick="window.ExamGallery.openViewer(\'' + escHtml(activeExam.id) + '\', ' + realIdx + ')" title="Mở ảnh độ phân giải cao (' + escHtml(dimsText) + ')">' +
          '    <img class="eg-thumb-img" src="' + escHtml(img.thumb) + '" loading="lazy" decoding="async" alt="' + escHtml(img.label + ' - ' + img.filename) + '">' +
          '    <span class="eg-card-badge">#' + (realIdx + 1) + '</span>' +
          (img.qualityWarning ? '<span class="eg-card-warn" title="' + escHtml(img.qualityWarning) + '">⚠ Lưu ý nét</span>' : '') +
          '  </div>' +
          '  <div class="eg-card-body">' +
          '    <div class="eg-card-meta">' +
          '      <span class="eg-card-title">' + escHtml(img.label || img.filename) + '</span>' +
          '      <span class="eg-card-dims">' + escHtml(dimsText) + '</span>' +
          '    </div>' +
          '    <div class="eg-card-actions">' +
          '      <button type="button" class="eg-mini-btn" onclick="window.ExamGallery.openViewer(\'' + escHtml(activeExam.id) + '\', ' + realIdx + ')">🔍 Xem HD</button>' +
          '      <button type="button" class="eg-mini-btn" onclick="window.ExamGallery.openViewer(\'' + escHtml(activeExam.id) + '\', ' + realIdx + ', 2.0)">200%</button>' +
          '      <button type="button" class="eg-mini-btn" onclick="window.ExamGallery.openViewer(\'' + escHtml(activeExam.id) + '\', ' + realIdx + ', 3.0)">300%</button>' +
          '    </div>' +
          mgrControls +
          '  </div>' +
          '</article>'
        );
      }).join('');

      bodyHtml =
        '<div class="eg-grid">' +
        (cardsHtml || '<div style="grid-column:1/-1; padding:30px; text-align:center; color:var(--text-muted);">Không khớp ảnh nào với từ khóa tìm kiếm.</div>') +
        '</div>';
    }

    var warnCount = (activeExam && activeExam.images ? activeExam.images.filter(function (x) { return Boolean(x.qualityWarning); }).length : 0);
    var examMatch = activeExam && activeExam.id ? String(activeExam.id).match(/^De_0?(\d+)$/i) : null;
    var chNum = examMatch ? parseInt(examMatch[1], 10) : 0;
    var quizLaunchBtns = (chNum >= 3 && chNum <= 10 && typeof window.startExamByChapter === 'function')
      ? (
        '    <button type="button" class="btn btn-gold" onclick="window.startExamByChapter(' + chNum + ', \'practice\')">📝 LÀM ĐỀ NÀY TRÊN WEB (' + (activeExam.images ? activeExam.images.length : 50) + ' CÂU)</button>' +
        '    <button type="button" class="btn btn-gold-outline" onclick="window.startExamByChapter(' + chNum + ', \'exam\')">⏱️ THI THỬ 60 PHÚT</button>'
      )
      : '';

    host.innerHTML =
      '<div class="eg-topbar">' +
      '  <div class="eg-topbar-left">' +
      '    <button type="button" class="btn" onclick="goToHome()">← QUAY LẠI LUYỆN ĐỀ</button>' +
      '    <div>' +
      '      <div class="eg-view-title">🖼️ KHO ẢNH ĐỀ THI MAD101 (' + exams.length + ' ĐỀ • ' + totalImgs + ' ẢNH)</div>' +
      '      <div class="eg-view-sub">' + escHtml(activeExam ? activeExam.title + ' • ' + (activeExam.badge || '') : '') + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="eg-topbar-right">' +
      quizLaunchBtns +
      '    <button type="button" class="btn ' + (state.managerEditMode ? 'btn-gold' : 'btn-gold-outline') + '" onclick="window.ExamGallery.toggleManagerEditMode()">' +
      (state.managerEditMode ? '✓ ĐANG BẬT SỬA NHANH' : '✏️ SỬA / XÓA / ĐỔI THỨ TỰ') +
      '    </button>' +
      '    <button type="button" class="btn btn-gold" onclick="window.ExamGallery.openManager()">📤 TẢI ẢNH &amp; QUẢN LÝ</button>' +
      '  </div>' +
      '</div>' +
      '<div class="eg-exam-tabs">' + tabsHtml + '</div>' +
      '<div class="eg-toolbar">' +
      '  <div class="eg-toolbar-group">' +
      '    <div class="eg-mode-toggle">' +
      '      <button type="button" class="eg-mode-btn' + (state.viewMode === 'grid' ? ' active' : '') + '" onclick="window.ExamGallery.setViewMode(\'grid\')">▦ LƯỚI THUMBNAIL</button>' +
      '      <button type="button" class="eg-mode-btn' + (state.viewMode === 'reader' ? ' active' : '') + '" onclick="window.ExamGallery.setViewMode(\'reader\')">📖 ĐỌC TỪNG TRANG</button>' +
      '    </div>' +
      '    <input id="egSearchInput" class="eg-input" type="text" placeholder="Lọc theo số câu hoặc tên file..." value="' + escHtml(state.searchQuery) + '" oninput="window.ExamGallery.onSearchInput(this.value)">' +
      '  </div>' +
      '  <div class="eg-toolbar-group">' +
      '    <input id="egJumpInput" class="eg-input" style="min-width:110px; width:120px;" type="number" min="1" max="' + (activeExam ? activeExam.images.length : 50) + '" placeholder="Đến câu..." onkeydown="if(event.key===\'Enter\') window.ExamGallery.jumpToQuestion()">' +
      '    <button type="button" class="btn" onclick="window.ExamGallery.jumpToQuestion()">ĐI TỚI</button>' +
      '  </div>' +
      '</div>' +
      '<div class="eg-info-strip">' +
      '  <span>⚡ Danh sách dùng thumbnail WebP nhẹ (~12KB/ảnh) + Lazy Loading; khi mở hoặc phóng to tự tải ảnh độ phân giải cao (2469×1881 Lossless WebP).</span>' +
      '  <span>' + (warnCount > 0 ? '⚠ ' + warnCount + ' ảnh độ nét thấp' : '✓ 100% ảnh đạt chuẩn rõ nét, giữ nguyên toàn bộ nội dung gốc') + '</span>' +
      '</div>' +
      bodyHtml;
  }

  function onSearchInput(val) {
    state.searchQuery = val || '';
    renderGalleryView();
    var el = document.getElementById('egSearchInput');
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }

  function setReaderIndex(idx) {
    var exam = getActiveExam();
    if (!exam || !exam.images.length) return;
    state.readerIndex = Math.max(0, Math.min(exam.images.length - 1, idx));
    renderGalleryView();
  }

  /* ========================================================================
     PRO HIGH-RES VIEWER MODAL (ZOOM / PAN / FULLSCREEN / COMPARE ORIGINAL)
     ======================================================================== */
  function ensureViewerDom() {
    if (document.getElementById('proExamViewerModal')) return;
    var modal = document.createElement('div');
    modal.id = 'proExamViewerModal';
    modal.className = 'eg-viewer-modal';
    modal.innerHTML =
      '<div class="eg-viewer-header">' +
      '  <div class="eg-viewer-title-block">' +
      '    <span class="eg-viewer-title" id="egViewerTitle">Đề thi</span>' +
      '    <span class="eg-viewer-badge" id="egViewerModeBadge">HD TỐI ƯU</span>' +
      '  </div>' +
      '  <div class="eg-viewer-actions">' +
      '    <button type="button" class="eg-vbtn" id="egToggleOrigBtn" onclick="window.ExamGallery.toggleViewerOriginal()" title="Chuyển đổi qua lại giữa ảnh đã tối ưu và ảnh gốc PNG (Phím O)">🔍 SO SÁNH ẢNH GỐC [O]</button>' +
      '    <button type="button" class="eg-vbtn" id="egFullscreenBtn" onclick="window.ExamGallery.toggleFullscreen()" title="Toàn màn hình (Phím F)">⛶ TOÀN MÀN HÌNH [F]</button>' +
      '    <button type="button" class="eg-vbtn close" onclick="window.ExamGallery.closeViewer()" title="Đóng trình xem (Phím Esc)">✕ ĐÓNG [ESC]</button>' +
      '  </div>' +
      '</div>' +
      '<div class="eg-viewer-stage" id="egViewerStage">' +
      '  <button type="button" class="eg-viewer-nav-arrow prev" id="egViewerPrev" onclick="window.ExamGallery.viewerStep(-1)" title="Trang trước (←)">‹</button>' +
      '  <img id="egViewerImg" class="eg-viewer-img" alt="Đề thi độ phân giải cao" draggable="false">' +
      '  <div id="egViewerLoader" class="eg-viewer-loader">⏳ ĐANG TẢI ẢNH ĐỘ PHÂN GIẢI CAO...</div>' +
      '  <button type="button" class="eg-viewer-nav-arrow next" id="egViewerNext" onclick="window.ExamGallery.viewerStep(1)" title="Trang sau (→)">›</button>' +
      '</div>' +
      '<div class="eg-viewer-footer">' +
      '  <div class="eg-zoom-group">' +
      '    <button type="button" class="eg-vbtn" onclick="window.ExamGallery.setZoomFit()">VỪA KHUNG [0]</button>' +
      '    <button type="button" class="eg-vbtn" onclick="window.ExamGallery.zoomByFactor(0.8)">−</button>' +
      '    <span class="eg-zoom-readout" id="egZoomReadout">100%</span>' +
      '    <button type="button" class="eg-vbtn" onclick="window.ExamGallery.zoomByFactor(1.25)">+</button>' +
      '    <button type="button" class="eg-vbtn" onclick="window.ExamGallery.setAbsoluteZoom(1.0)">100%</button>' +
      '    <button type="button" class="eg-vbtn" onclick="window.ExamGallery.setAbsoluteZoom(1.5)">150%</button>' +
      '    <button type="button" class="eg-vbtn" onclick="window.ExamGallery.setAbsoluteZoom(2.0)">200% [2]</button>' +
      '    <button type="button" class="eg-vbtn" onclick="window.ExamGallery.setAbsoluteZoom(3.0)">300% [3]</button>' +
      '  </div>' +
      '  <div class="eg-viewer-hint">Kéo ảnh để di chuyển • Cuộn chuột hoặc nháy đúp để phóng to 200% • Phím ←/→ chuyển trang</div>' +
      '</div>';
    document.body.appendChild(modal);
    bindViewerEvents();
  }

  function applyViewerTransform() {
    var imgEl = document.getElementById('egViewerImg');
    var stage = document.getElementById('egViewerStage');
    var readout = document.getElementById('egZoomReadout');
    if (!imgEl || !stage) return;

    var v = state.viewer;
    // Clamp pan so image never completely leaves viewport
    if (v.naturalW > 0 && v.naturalH > 0) {
      var rect = stage.getBoundingClientRect();
      var scaledW = v.naturalW * v.scale;
      var scaledH = v.naturalH * v.scale;
      var maxTx = Math.max(0, (scaledW - rect.width) / 2 + 80);
      var maxTy = Math.max(0, (scaledH - rect.height) / 2 + 80);
      if (scaledW <= rect.width) v.tx = 0;
      else v.tx = Math.max(-maxTx, Math.min(maxTx, v.tx));
      if (scaledH <= rect.height) v.ty = 0;
      else v.ty = Math.max(-maxTy, Math.min(maxTy, v.ty));
    }

    imgEl.style.transform =
      'translate(-50%, -50%) translate3d(' +
      v.tx.toFixed(1) +
      'px, ' +
      v.ty.toFixed(1) +
      'px, 0) scale(' +
      v.scale.toFixed(4) +
      ')';

    if (readout) {
      var logicalScale = (!v.useOriginal && v.mode === 'exam' && v.origRefW && v.naturalW > v.origRefW)
        ? (v.scale * (v.naturalW / v.origRefW))
        : v.scale;
      readout.innerText = Math.round(logicalScale * 100) + '%';
    }
  }

  function computeFitScale(nw, nh) {
    var stage = document.getElementById('egViewerStage');
    if (!stage || !nw || !nh) return 1;
    var rect = stage.getBoundingClientRect();
    var padW = Math.max(200, rect.width - 36);
    var padH = Math.max(200, rect.height - 28);
    return Math.min(padW / nw, padH / nh, 1.0);
  }

  function setZoomAtPoint(targetScale, clientX, clientY) {
    var stage = document.getElementById('egViewerStage');
    var v = state.viewer;
    var clamped = Math.max(0.2, Math.min(4.5, targetScale));
    if (stage && typeof clientX === 'number' && typeof clientY === 'number') {
      var rect = stage.getBoundingClientRect();
      var cx = clientX - (rect.left + rect.width / 2);
      var cy = clientY - (rect.top + rect.height / 2);
      var ratio = clamped / v.scale;
      v.tx = cx - (cx - v.tx) * ratio;
      v.ty = cy - (cy - v.ty) * ratio;
    }
    v.scale = clamped;
    applyViewerTransform();
  }

  function setZoomFit() {
    var v = state.viewer;
    v.fitScale = computeFitScale(v.naturalW, v.naturalH);
    v.scale = v.fitScale;
    v.tx = 0;
    v.ty = 0;
    applyViewerTransform();
  }

  function setAbsoluteZoom(z) {
    // Notice: if enhanced highres image is 1.5x upscaled (2469x1881 vs 1646x1254),
    // 2.0x of original inspection = 2.0/1.5 CSS scale on the 2469px image, OR direct scale z.
    // Treating z as logical screen zoom relative to original pixel dimensions gives consistent 100%/200%/300% reading!
    var v = state.viewer;
    var ratioFactor = (!v.useOriginal && v.mode === 'exam' && v.origRefW && v.naturalW > v.origRefW)
      ? (v.origRefW / v.naturalW)
      : 1;
    setZoomAtPoint(z * ratioFactor);
  }

  function zoomByFactor(factor) {
    setZoomAtPoint(state.viewer.scale * factor);
  }

  function loadViewerImage(initialLogicalZoom) {
    var v = state.viewer;
    var imgEl = document.getElementById('egViewerImg');
    var loader = document.getElementById('egViewerLoader');
    var titleEl = document.getElementById('egViewerTitle');
    var badgeEl = document.getElementById('egViewerModeBadge');
    var origBtn = document.getElementById('egToggleOrigBtn');
    var prevBtn = document.getElementById('egViewerPrev');
    var nextBtn = document.getElementById('egViewerNext');

    var src = '';
    if (v.mode === 'standalone') {
      src = v.standaloneSrc;
      v.origRefW = 0;
      if (titleEl) titleEl.innerText = v.standaloneTitle || 'HÌNH MINH HỌA MAD101';
      if (badgeEl) {
        badgeEl.className = 'eg-viewer-badge';
        badgeEl.innerText = 'SƠ ĐỒ / ĐỒ THỊ';
      }
      if (origBtn) origBtn.style.display = 'none';
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
    } else {
      var data = getGalleryData();
      var exam = (data.exams || []).find(function (e) { return e.id === v.examId; }) || getActiveExam();
      if (!exam || !exam.images.length) return;
      if (v.index < 0) v.index = 0;
      if (v.index >= exam.images.length) v.index = exam.images.length - 1;

      var item = exam.images[v.index];
      v.origRefW = item.origWidth || 1646;
      src = v.useOriginal ? (item.original || item.highres) : item.highres;

      if (titleEl) {
        titleEl.innerText = exam.id.replace('_', ' ') + ' • ' + (item.label || item.filename) + ' (' + (v.index + 1) + '/' + exam.images.length + ')';
      }
      if (badgeEl) {
        badgeEl.className = v.useOriginal ? 'eg-viewer-badge orig' : 'eg-viewer-badge';
        badgeEl.innerText = v.useOriginal
          ? 'ẢNH GỐC PNG • ' + (item.origWidth || '?') + '×' + (item.origHeight || '?') + ' • ' + formatBytes(item.origBytes)
          : 'HD TỐI ƯU • ' + (item.highresWidth || '?') + '×' + (item.highresHeight || '?') + ' • ' + formatBytes(item.highresBytes);
      }
      if (origBtn) {
        origBtn.style.display = 'inline-flex';
        origBtn.classList.toggle('active', v.useOriginal);
        origBtn.innerText = v.useOriginal ? '✓ ĐANG XEM ẢNH GỐC [O]' : '🔍 SO SÁNH ẢNH GỐC [O]';
      }
      if (prevBtn) {
        prevBtn.style.display = 'flex';
        prevBtn.disabled = v.index === 0;
      }
      if (nextBtn) {
        nextBtn.style.display = 'flex';
        nextBtn.disabled = v.index >= exam.images.length - 1;
      }

      // Preload adjacent high-res pages silently for instant paging
      [v.index - 1, v.index + 1].forEach(function (adj) {
        if (exam.images[adj]) {
          var pImg = new Image();
          pImg.src = v.useOriginal ? exam.images[adj].original : exam.images[adj].highres;
        }
      });
    }

    if (loader) loader.style.display = 'block';
    var prevNormScale = v.naturalW ? v.scale / Math.max(0.01, v.fitScale) : 1;
    var keepCoords = Boolean(v.keepTransformOnSwitch);
    v.keepTransformOnSwitch = false;

    imgEl.onload = function () {
      if (loader) loader.style.display = 'none';
      v.naturalW = imgEl.naturalWidth || 1646;
      v.naturalH = imgEl.naturalHeight || 1254;
      v.fitScale = computeFitScale(v.naturalW, v.naturalH);
      if (initialLogicalZoom && initialLogicalZoom > 0) {
        setAbsoluteZoom(initialLogicalZoom);
      } else if (keepCoords) {
        v.scale = v.fitScale * prevNormScale;
        applyViewerTransform();
      } else {
        setZoomFit();
      }
    };
    imgEl.onerror = function () {
      if (v.mode === 'exam' && v.useOriginal) {
        var curExam = (getGalleryData().exams || []).find(function (e) { return e.id === v.examId; }) || getActiveExam();
        var curItem = curExam && curExam.images ? curExam.images[v.index] : null;
        if (curItem && curItem.highres && imgEl.getAttribute('data-fb') !== '1') {
          imgEl.setAttribute('data-fb', '1');
          v.useOriginal = false;
          if (origBtn) {
            origBtn.classList.remove('active');
            origBtn.innerText = '🔍 ẢNH GỐC CHỈ CÓ TRÊN BẢN CỤC BỘ';
          }
          if (badgeEl) {
            badgeEl.className = 'eg-viewer-badge';
            badgeEl.innerText = 'HD TỐI ƯU • ' + (curItem.highresWidth || '?') + '×' + (curItem.highresHeight || '?') + ' • ' + formatBytes(curItem.highresBytes);
          }
          imgEl.src = curItem.highres;
          return;
        }
      }
      if (loader) loader.innerText = '⚠ Không tải được ảnh';
    };
    imgEl.removeAttribute('data-fb');
    imgEl.src = src;
  }

  function openViewer(examId, index, initialZoom) {
    ensureViewerDom();
    state.viewer.isOpen = true;
    state.viewer.mode = 'exam';
    state.viewer.examId = examId || state.selectedExamId;
    state.viewer.index = Number(index || 0);
    state.viewer.useOriginal = false;
    state.viewer.naturalW = 0;
    state.viewer.naturalH = 0;
    state.viewer.tx = 0;
    state.viewer.ty = 0;

    var modal = document.getElementById('proExamViewerModal');
    if (modal) modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    loadViewerImage(initialZoom);
  }

  function openStandaloneImage(src, title) {
    ensureViewerDom();
    state.viewer.isOpen = true;
    state.viewer.mode = 'standalone';
    state.viewer.standaloneSrc = src;
    state.viewer.standaloneTitle = title || 'HÌNH MINH HỌA ĐỀ THI MAD101';
    state.viewer.useOriginal = false;
    state.viewer.naturalW = 0;
    state.viewer.naturalH = 0;
    state.viewer.tx = 0;
    state.viewer.ty = 0;

    var modal = document.getElementById('proExamViewerModal');
    if (modal) modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    loadViewerImage();
  }

  function closeViewer() {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
    state.viewer.isOpen = false;
    var modal = document.getElementById('proExamViewerModal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function viewerStep(delta) {
    if (state.viewer.mode !== 'exam') return;
    var exam = (getGalleryData().exams || []).find(function (e) { return e.id === state.viewer.examId; });
    if (!exam) return;
    var next = state.viewer.index + delta;
    if (next < 0 || next >= exam.images.length) return;
    state.viewer.index = next;
    state.viewer.naturalW = 0;
    loadViewerImage();
  }

  function toggleViewerOriginal() {
    if (state.viewer.mode !== 'exam') return;
    state.viewer.useOriginal = !state.viewer.useOriginal;
    state.viewer.keepTransformOnSwitch = true;
    loadViewerImage();
  }

  function toggleFullscreen() {
    var modal = document.getElementById('proExamViewerModal');
    if (!modal) return;
    if (!document.fullscreenElement) {
      if (modal.requestFullscreen) modal.requestFullscreen().catch(function () {});
    } else {
      if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
    }
  }

  function bindViewerEvents() {
    var stage = document.getElementById('egViewerStage');
    if (!stage) return;

    stage.addEventListener('wheel', function (e) {
      if (!state.viewer.isOpen) return;
      e.preventDefault();
      var factor = e.deltaY < 0 ? 1.16 : 0.86;
      setZoomAtPoint(state.viewer.scale * factor, e.clientX, e.clientY);
    }, { passive: false });

    stage.addEventListener('dblclick', function (e) {
      if (!state.viewer.isOpen) return;
      var v = state.viewer;
      if (v.scale > v.fitScale * 1.25) {
        setZoomFit();
      } else {
        var target = (!v.useOriginal && v.mode === 'exam' && v.origRefW && v.naturalW > v.origRefW)
          ? (2.0 * v.origRefW / v.naturalW)
          : 2.0;
        setZoomAtPoint(target, e.clientX, e.clientY);
      }
    });

    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      state.viewer.isDragging = true;
      state.viewer.dragStartX = e.clientX;
      state.viewer.dragStartY = e.clientY;
      state.viewer.dragOriginTx = state.viewer.tx;
      state.viewer.dragOriginTy = state.viewer.ty;
      stage.classList.add('panning');
      if (stage.setPointerCapture) {
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    stage.addEventListener('pointermove', function (e) {
      if (!state.viewer.isDragging) return;
      state.viewer.tx = state.viewer.dragOriginTx + (e.clientX - state.viewer.dragStartX);
      state.viewer.ty = state.viewer.dragOriginTy + (e.clientY - state.viewer.dragStartY);
      applyViewerTransform();
    });

    function endDrag() {
      state.viewer.isDragging = false;
      stage.classList.remove('panning');
    }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // Touch pinch-to-zoom for mobile devices
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        state.viewer.isDragging = false;
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        state.viewer.pinchDist = Math.hypot(dx, dy);
        state.viewer.pinchStartScale = state.viewer.scale;
      }
    }, { passive: true });

    stage.addEventListener('touchmove', function (e) {
      if (e.touches.length === 2 && state.viewer.pinchDist > 0) {
        e.preventDefault();
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        var dist = Math.hypot(dx, dy);
        var cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        var cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        setZoomAtPoint(state.viewer.pinchStartScale * (dist / state.viewer.pinchDist), cx, cy);
      }
    }, { passive: false });

    window.addEventListener('resize', function () {
      if (state.viewer.isOpen && state.viewer.naturalW) {
        var wasFit = Math.abs(state.viewer.scale - state.viewer.fitScale) < 0.03;
        state.viewer.fitScale = computeFitScale(state.viewer.naturalW, state.viewer.naturalH);
        if (wasFit) setZoomFit();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!state.viewer.isOpen) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target && e.target.tagName) || '')) return;

    if (e.key === 'Escape') { closeViewer(); e.preventDefault(); return; }
    if (e.key === 'ArrowLeft') { viewerStep(-1); e.preventDefault(); return; }
    if (e.key === 'ArrowRight') { viewerStep(1); e.preventDefault(); return; }
    if (e.key === '+' || e.key === '=') { zoomByFactor(1.2); e.preventDefault(); return; }
    if (e.key === '-' || e.key === '_') { zoomByFactor(0.84); e.preventDefault(); return; }
    if (e.key === '0') { setZoomFit(); e.preventDefault(); return; }
    if (e.key === '2') { setAbsoluteZoom(2.0); e.preventDefault(); return; }
    if (e.key === '3') { setAbsoluteZoom(3.0); e.preventDefault(); return; }
    if (e.key === 'o' || e.key === 'O') { toggleViewerOriginal(); e.preventDefault(); return; }
    if (e.key === 'f' || e.key === 'F') { toggleFullscreen(); e.preventDefault(); return; }
  });

  /* ========================================================================
     IMAGE MANAGER MODAL (MULTI-UPLOAD, AUTO-SORT, CREATE EXAM, REPLACE, DELETE)
     ======================================================================== */
  function ensureManagerDom() {
    if (document.getElementById('examManagerModal')) return;
    var modal = document.createElement('div');
    modal.id = 'examManagerModal';
    modal.className = 'eg-mgr-modal';
    modal.onclick = function (e) {
      if (e.target === modal) closeManager();
    };
    modal.innerHTML = '<div class="eg-mgr-dialog" id="examManagerDialog"></div>';
    document.body.appendChild(modal);
  }

  async function openManager() {
    ensureManagerDom();
    await checkServerHealth();
    var modal = document.getElementById('examManagerModal');
    if (modal) modal.classList.add('open');
    renderManagerDialog();
  }

  function closeManager() {
    var modal = document.getElementById('examManagerModal');
    if (modal) modal.classList.remove('open');
  }

  function renderManagerDialog() {
    var dialog = document.getElementById('examManagerDialog');
    if (!dialog) return;
    var activeExam = getActiveExam();
    var exams = getGalleryData().exams || [];
    var online = Boolean(state.serverOnline);

    var bannerHtml = online
      ? '<div class="eg-status-banner online">✓ Đang kết nối máy chủ cục bộ (<b>' + escHtml(window.location.origin) + '</b>): Mọi thao tác tải lên, tối ưu ảnh, đổi thứ tự, thay thế hoặc xóa đều được lưu trực tiếp lên ổ cứng và giữ nguyên ảnh gốc.</div>'
      : (window.location.protocol === 'file:'
        ? '<div class="eg-status-banner offline">⚠ Đang chạy ở chế độ file tĩnh (<b>file://</b>): Bạn vẫn xem và phóng to toàn bộ 400 ảnh bình thường. Để lưu ảnh tải lên/chỉnh sửa vào ổ cứng, hãy mở web bằng <b>Chia_Se_Web_Cung_Wifi.bat</b> (http://localhost:8080).</div>'
        : '<div class="eg-status-banner offline">🌐 Đang chạy trên phiên bản Web công khai (chỉ đọc): Mọi người có thể làm toàn bộ 531 câu hỏi, xem &amp; phóng to 400 ảnh đề thi thoải mái. Tính năng tải lên/xóa file trên ổ cứng được khóa an toàn ở chế độ trực tuyến.</div>');

    var optionsHtml = exams.map(function (ex) {
      return '<option value="' + escHtml(ex.id) + '"' + (activeExam && ex.id === activeExam.id ? ' selected' : '') + '>' + escHtml(ex.id + ' — ' + ex.title + ' (' + (ex.images ? ex.images.length : 0) + ' ảnh)') + '</option>';
    }).join('');

    var queueHtml = state.uploadQueue.map(function (file, i) {
      return (
        '<div class="eg-queue-item">' +
        '  <span>' + (i + 1) + '. ' + escHtml(file.name) + ' (' + formatBytes(file.size) + ')</span>' +
        '  <button type="button" class="eg-mini-btn danger" style="flex:0 0 auto; padding:2px 8px;" onclick="window.ExamGallery.removeQueueItem(' + i + ')">✕</button>' +
        '</div>'
      );
    }).join('');

    dialog.innerHTML =
      '<div class="eg-mgr-head">' +
      '  <div>' +
      '    <div class="eg-view-title" style="font-size:17px;">⚙️ QUẢN LÝ KHO ẢNH ĐỀ THI</div>' +
      '    <div class="eg-view-sub">Tải lên nhiều ảnh cùng lúc, tự sắp xếp theo tên file, thay thế, đổi thứ tự và bảo toàn ảnh gốc</div>' +
      '  </div>' +
      '  <button type="button" class="eg-vbtn close" onclick="window.ExamGallery.closeManager()">✕ ĐÓNG</button>' +
      '</div>' +
      bannerHtml +
      '<div class="eg-mgr-section">' +
      '  <div class="eg-mgr-section-title">1. TẠO BỘ ĐỀ MỚI</div>' +
      '  <div class="eg-form-row">' +
      '    <input id="egNewExamTitle" class="eg-input" type="text" placeholder="Tên đề (VD: Đề 11 — MAD101 SP27 FE)">' +
      '    <input id="egNewExamCode" class="eg-input" type="text" placeholder="Mã đề (VD: MAD101_SP27_FE)">' +
      '    <button type="button" class="btn btn-gold" ' + (online ? '' : 'disabled') + ' onclick="window.ExamGallery.createNewExam()">+ TẠO ĐỀ MỚI</button>' +
      '  </div>' +
      '</div>' +
      '<div class="eg-mgr-section">' +
      '  <div class="eg-mgr-section-title">2. TẢI LÊN NHIỀU ẢNH VÀO BỘ ĐỀ ĐANG CHỌN</div>' +
      '  <div class="eg-form-row">' +
      '    <select id="egMgrExamSelect" class="eg-input" onchange="window.ExamGallery.selectExamFromMgr(this.value)">' + optionsHtml + '</select>' +
      '    <button type="button" class="btn" ' + (online ? '' : 'disabled') + ' onclick="window.ExamGallery.sortExamByFilename()">⇅ SẮP XẾP THEO TÊN FILE</button>' +
      '  </div>' +
      '  <div id="egDropzone" class="eg-dropzone" onclick="document.getElementById(\'egMultiFileInput\').click()">' +
      '    <div style="font-weight:700; color:var(--gold); margin-bottom:4px;">📤 KÉO THẢ NHIỀU ẢNH VÀO ĐÂY HOẶC BẤM ĐỂ CHỌN FILE</div>' +
      '    <div style="font-size:11.5px; color:var(--text-muted);">Hỗ trợ PNG, JPG, WEBP • Tự động sắp xếp theo tên (Cau_001, Cau_002...) • Tạo thumbnail &amp; tăng nét giữ nguyên chi tiết</div>' +
      '    <input id="egMultiFileInput" type="file" multiple accept="image/png,image/jpeg,image/webp" style="display:none;" onchange="window.ExamGallery.onFilesPicked(this.files)">' +
      '  </div>' +
      (queueHtml ? '<div class="eg-queue-list">' + queueHtml + '</div>' : '') +
      '  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
      '    <label style="font-size:12px; color:var(--text-muted); display:flex; align-items:center; gap:6px;">' +
      '      <input type="checkbox" id="egAutoSortCheck" checked> Tự động sắp xếp tự nhiên theo tên file sau khi tải lên' +
      '    </label>' +
      '    <div style="display:flex; gap:8px;">' +
      (state.uploadQueue.length ? '<button type="button" class="btn" onclick="window.ExamGallery.clearQueue()">XÓA HÀNG ĐỢI</button>' : '') +
      '      <button type="button" id="egStartUploadBtn" class="btn btn-gold" ' + (online && state.uploadQueue.length ? '' : 'disabled') + ' onclick="window.ExamGallery.startBatchUpload()">🚀 TẢI LÊN &amp; TỐI ƯU (' + state.uploadQueue.length + ' ẢNH)</button>' +
      '    </div>' +
      '  </div>' +
      '  <div id="egUploadProgressMsg" style="font-size:12px; color:var(--gold);"></div>' +
      '</div>';

    var dz = document.getElementById('egDropzone');
    if (dz) {
      dz.ondragover = function (e) { e.preventDefault(); dz.classList.add('dragover'); };
      dz.ondragleave = function () { dz.classList.remove('dragover'); };
      dz.ondrop = function (e) {
        e.preventDefault();
        dz.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files) onFilesPicked(e.dataTransfer.files);
      };
    }
  }

  function selectExamFromMgr(examId) {
    state.selectedExamId = examId;
    renderGalleryView();
  }

  function onFilesPicked(fileList) {
    var files = Array.from(fileList || []).filter(function (f) {
      return /\.(png|jpe?g|webp)$/i.test(f.name);
    });
    files.sort(function (a, b) { return naturalCompare(a.name, b.name); });
    state.uploadQueue = state.uploadQueue.concat(files);
    state.uploadQueue.sort(function (a, b) { return naturalCompare(a.name, b.name); });
    renderManagerDialog();
  }

  function removeQueueItem(idx) {
    state.uploadQueue.splice(idx, 1);
    renderManagerDialog();
  }

  function clearQueue() {
    state.uploadQueue = [];
    renderManagerDialog();
  }

  function fileToBase64(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function createNewExam() {
    if (!state.serverOnline) return;
    var titleEl = document.getElementById('egNewExamTitle');
    var codeEl = document.getElementById('egNewExamCode');
    var title = titleEl ? titleEl.value.trim() : '';
    var code = codeEl ? codeEl.value.trim() : '';
    if (!title) { alert('Vui lòng nhập tên bộ đề.'); return; }

    var res = await fetch('/api/exams', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title, code: code || title })
    });
    var json = await res.json();
    if (!res.ok) { alert(json.error || 'Lỗi tạo bộ đề.'); return; }
    state.data = json.manifest;
    window.EXAM_GALLERY_DATA = json.manifest;
    state.selectedExamId = json.exam.id;
    renderEntryCard();
    renderGalleryView();
    renderManagerDialog();
  }

  async function startBatchUpload() {
    if (!state.serverOnline || !state.uploadQueue.length) return;
    var exam = getActiveExam();
    if (!exam) return;
    var autoSort = document.getElementById('egAutoSortCheck') ? document.getElementById('egAutoSortCheck').checked : true;
    var msgEl = document.getElementById('egUploadProgressMsg');
    var btn = document.getElementById('egStartUploadBtn');
    if (btn) btn.disabled = true;

    try {
      var batchSize = 5;
      var total = state.uploadQueue.length;
      for (var i = 0; i < total; i += batchSize) {
        var slice = state.uploadQueue.slice(i, i + batchSize);
        if (msgEl) msgEl.innerText = '⏳ Đang tải lên & tối ưu ảnh ' + (i + 1) + '–' + Math.min(total, i + slice.length) + ' / ' + total + '...';
        var payloadFiles = [];
        for (var j = 0; j < slice.length; j++) {
          var f = slice[j];
          var b64 = await fileToBase64(f);
          payloadFiles.push({ filename: f.name, dataBase64: b64 });
        }
        var res = await fetch('/api/exams/' + encodeURIComponent(exam.id) + '/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ files: payloadFiles, autoSort: autoSort })
        });
        var json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Upload thất bại');
        state.data = json.manifest;
        window.EXAM_GALLERY_DATA = json.manifest;
      }
      state.uploadQueue = [];
      if (msgEl) msgEl.innerText = '✓ Đã tải lên & tối ưu thành công!';
      renderEntryCard();
      renderGalleryView();
      renderManagerDialog();
    } catch (err) {
      if (msgEl) msgEl.innerText = '❌ Lỗi: ' + err.message;
      if (btn) btn.disabled = false;
    }
  }

  async function sortExamByFilename() {
    var exam = getActiveExam();
    if (!exam || !(await checkServerHealth())) {
      alert('Chức năng sắp xếp lưu ổ cứng yêu cầu chạy máy chủ cục bộ (Chia_Se_Web_Cung_Wifi.bat).');
      return;
    }
    var res = await fetch('/api/exams/' + encodeURIComponent(exam.id) + '/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sortMode: 'natural_filename' })
    });
    var json = await res.json();
    if (res.ok && json.manifest) {
      state.data = json.manifest;
      window.EXAM_GALLERY_DATA = json.manifest;
      renderGalleryView();
      renderManagerDialog();
    }
  }

  async function moveImage(examId, imageId, dir) {
    if (!(await checkServerHealth())) {
      alert('Chức năng đổi thứ tự lưu ổ cứng yêu cầu chạy qua máy chủ http://localhost:8080.');
      return;
    }
    var exam = (getGalleryData().exams || []).find(function (e) { return e.id === examId; });
    if (!exam) return;
    var ids = exam.images.map(function (x) { return x.id; });
    var idx = ids.indexOf(imageId);
    var target = idx + dir;
    if (idx < 0 || target < 0 || target >= ids.length) return;
    var tmp = ids[idx];
    ids[idx] = ids[target];
    ids[target] = tmp;

    var res = await fetch('/api/exams/' + encodeURIComponent(examId) + '/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderIds: ids })
    });
    var json = await res.json();
    if (res.ok && json.manifest) {
      state.data = json.manifest;
      window.EXAM_GALLERY_DATA = json.manifest;
      renderGalleryView();
    }
  }

  async function deleteImage(examId, imageId) {
    if (!(await checkServerHealth())) {
      alert('Chức năng xóa ảnh yêu cầu chạy qua máy chủ http://localhost:8080.');
      return;
    }
    if (!confirm('Xóa ảnh này khỏi danh sách đề thi? (Ảnh gốc vẫn được lưu dự phòng trong _deleted/)')) return;
    var res = await fetch('/api/exams/' + encodeURIComponent(examId) + '/images/' + encodeURIComponent(imageId), {
      method: 'DELETE'
    });
    var json = await res.json();
    if (res.ok && json.manifest) {
      state.data = json.manifest;
      window.EXAM_GALLERY_DATA = json.manifest;
      renderEntryCard();
      renderGalleryView();
    }
  }

  function triggerReplaceImage(examId, imageId) {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp';
    input.onchange = async function () {
      var file = input.files && input.files[0];
      if (!file) return;
      if (!(await checkServerHealth())) {
        alert('Chức năng thay thế ảnh yêu cầu chạy qua máy chủ http://localhost:8080.');
        return;
      }
      var b64 = await fileToBase64(file);
      var res = await fetch('/api/exams/' + encodeURIComponent(examId) + '/images/' + encodeURIComponent(imageId), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, dataBase64: b64 })
      });
      var json = await res.json();
      if (!res.ok) { alert(json.error || 'Không thể thay thế ảnh.'); return; }
      state.data = json.manifest;
      window.EXAM_GALLERY_DATA = json.manifest;
      renderEntryCard();
      renderGalleryView();
    };
    input.click();
  }

  async function init() {
    renderEntryCard();
    await refreshManifestFromServer();
    renderEntryCard();
  }

  window.ExamGallery = {
    init: init,
    openView: openView,
    selectExam: selectExam,
    setViewMode: setViewMode,
    setReaderIndex: setReaderIndex,
    toggleManagerEditMode: toggleManagerEditMode,
    onSearchInput: onSearchInput,
    jumpToQuestion: jumpToQuestion,
    openViewer: openViewer,
    openStandaloneImage: openStandaloneImage,
    closeViewer: closeViewer,
    viewerStep: viewerStep,
    toggleViewerOriginal: toggleViewerOriginal,
    toggleFullscreen: toggleFullscreen,
    setZoomFit: setZoomFit,
    setAbsoluteZoom: setAbsoluteZoom,
    zoomByFactor: zoomByFactor,
    openManager: openManager,
    closeManager: closeManager,
    selectExamFromMgr: selectExamFromMgr,
    onFilesPicked: onFilesPicked,
    removeQueueItem: removeQueueItem,
    clearQueue: clearQueue,
    createNewExam: createNewExam,
    startBatchUpload: startBatchUpload,
    sortExamByFilename: sortExamByFilename,
    moveImage: moveImage,
    deleteImage: deleteImage,
    triggerReplaceImage: triggerReplaceImage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
