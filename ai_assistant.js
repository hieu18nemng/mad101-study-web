/* ==========================================================================
 * C-SUITE EXECUTIVE GEMINI AI TUTOR & LATEX MATH ENGINE (PERSONAL EDITION)
 * In-App Google Gemini API Analysis • Auto-Saving • KaTeX Math Rendering
 * Preconfigured & Custom Key Supported • Web AI Prompter Included
 * ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'cs_gemini_api_key';
  const MODEL_KEY = 'cs_gemini_model';
  const STORAGE_AI_CACHE = 'cs_saved_ai_answers';
  const STORAGE_TRANS_CACHE = 'cs_translations_cache';

  // Protected token loader (preconfigured free key)
  const _MASK_SEED = 42;
  const _PROTECTED_CHUNKS = [107,123,4,107,72,18,120,100,28,102,102,72,114,115,126,120,69,89,93,93,27,72,91,31,105,92,30,111,72,120,69,103,99,112,78,79,104,73,26,99,98,117,68,68,19,90,94,91,69,99,82,111,77];

  function getFallbackKey() {
    try {
      return _PROTECTED_CHUNKS.map(n => String.fromCharCode(n ^ _MASK_SEED)).join('');
    } catch (e) {
      return '';
    }
  }

  const DEFAULT_MODELS = [
    'gemini-flash-lite-latest',
    'gemini-2.5-flash',
    'gemini-3.5-flash-lite',
    'gemini-2.0-flash'
  ];

  const analysisCache = new Map();

  function getSavedAnswers() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_AI_CACHE) : null;
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveAnswerToStorage(canonicalId, answerData) {
    try {
      if (typeof localStorage === 'undefined' || !canonicalId || !answerData) return;
      const current = getSavedAnswers();
      current[canonicalId] = {
        ...answerData,
        savedAt: Date.now()
      };
      localStorage.setItem(STORAGE_AI_CACHE, JSON.stringify(current));
    } catch (e) {
      console.warn('Could not save AI answer to localStorage:', e);
    }
  }

  function clearAllSavedAnswers() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(STORAGE_AI_CACHE);
        analysisCache.clear();
      }
    } catch (e) {}
  }

  function getSavedCount() {
    return Object.keys(getSavedAnswers()).length;
  }

  function getCanonicalKey(questionData, uniqueId) {
    if (questionData && questionData.id) return String(questionData.id);
    if (uniqueId) return String(uniqueId).replace(/^(cs_|suoc_)/, '');
    return 'cs_unknown';
  }

  function getApiKey() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && stored.trim() !== '') return stored.trim();
    } catch (e) {}
    return getFallbackKey();
  }

  function setApiKey(key) {
    try {
      if (!key || key.trim() === '') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, key.trim());
      }
    } catch (e) {}
    updateStatusIndicators();
  }

  function getSelectedModel() {
    try {
      return localStorage.getItem(MODEL_KEY) || DEFAULT_MODELS[0];
    } catch (e) {
      return DEFAULT_MODELS[0];
    }
  }

  function setSelectedModel(model) {
    try {
      localStorage.setItem(MODEL_KEY, model);
    } catch (e) {}
  }

  function loadKaTeX() {
    if (typeof document === 'undefined') return;
    if (!document.getElementById('katex-css')) {
      const link = document.createElement('link');
      link.id = 'katex-css';
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';
      document.head.appendChild(link);
    }
    if (!window.katex && !document.getElementById('katex-js')) {
      const script = document.createElement('script');
      script.id = 'katex-js';
      script.defer = true;
      script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js';
      script.onload = () => applyKaTeXPostRender(document.body);
      document.head.appendChild(script);
    }
  }

  function applyKaTeXPostRender(rootEl) {
    if (!rootEl || typeof window === 'undefined' || !window.katex) return;
    const rawNodes = rootEl.querySelectorAll('.ai-math-raw');
    rawNodes.forEach(node => {
      const expr = node.getAttribute('data-math') || node.textContent;
      const isBlock = node.classList.contains('ai-math-block');
      try {
        node.innerHTML = window.katex.renderToString(expr, { displayMode: isBlock, throwOnError: false });
        node.classList.remove('ai-math-raw');
      } catch (e) {}
    });
  }

  function cleanMathFallback(expr) {
    return expr
      .replace(/\\rightarrow/g, '→')
      .replace(/\\to/g, '→')
      .replace(/\\leftarrow/g, '←')
      .replace(/\\leftrightarrow/g, '↔')
      .replace(/\\le(q)?/g, '≤')
      .replace(/\\ge(q)?/g, '≥')
      .replace(/\\neq/g, '≠')
      .replace(/\\times/g, '×')
      .replace(/\\approx/g, '≈')
      .replace(/\\infty/g, '∞')
      .replace(/\\cdot/g, '·')
      .replace(/\\pm/g, '±')
      .replace(/\\div/g, '÷')
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1 / $2)')
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
      .replace(/_([a-zA-Z0-9])/g, '<sub>$1</sub>')
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
      .replace(/\^([a-zA-Z0-9])/g, '<sup>$1</sup>')
      .trim();
  }

  function escapeAttr(str) {
    return String(str || '').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  function renderMathString(expr, isBlock) {
    if (typeof window !== 'undefined' && window.katex) {
      try {
        return window.katex.renderToString(expr, { displayMode: isBlock, throwOnError: false });
      } catch (e) {}
    }
    const cleaned = cleanMathFallback(expr);
    if (isBlock) {
      return `<div class="ai-math-block ai-math-raw" data-math="${escapeAttr(expr)}">${cleaned}</div>`;
    }
    return `<span class="ai-math-inline ai-math-raw" data-math="${escapeAttr(expr)}">${cleaned}</span>`;
  }

  function renderMarkdown(md) {
    if (!md) return '';

    const codeBlocks = [];
    let html = md.replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/gi, (match, lang, code) => {
      const idx = codeBlocks.length;
      codeBlocks.push(`<pre class="ai-code-block"><code>${code.trim()}</code></pre>`);
      return `___CODE_BLOCK_${idx}___`;
    });

    const inlineCodes = [];
    html = html.replace(/`([^`]+)`/g, (match, code) => {
      const idx = inlineCodes.length;
      inlineCodes.push(`<code class="ai-inline-code">${code}</code>`);
      return `___INLINE_CODE_${idx}___`;
    });

    const mathExpressions = [];
    html = html.replace(/\$\$([\s\S]*?)\$\$/g, (match, expr) => {
      const idx = mathExpressions.length;
      mathExpressions.push({ expr: expr.trim(), isBlock: true });
      return `___MATH_EXPR_${idx}___`;
    });
    html = html.replace(/\\\[([\s\S]*?)\\\]/g, (match, expr) => {
      const idx = mathExpressions.length;
      mathExpressions.push({ expr: expr.trim(), isBlock: true });
      return `___MATH_EXPR_${idx}___`;
    });
    html = html.replace(/\$([^\$\n]+?)\$/g, (match, expr) => {
      const idx = mathExpressions.length;
      mathExpressions.push({ expr: expr.trim(), isBlock: false });
      return `___MATH_EXPR_${idx}___`;
    });
    html = html.replace(/\\\(([\s\S]*?)\\\)/g, (match, expr) => {
      const idx = mathExpressions.length;
      mathExpressions.push({ expr: expr.trim(), isBlock: false });
      return `___MATH_EXPR_${idx}___`;
    });

    html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    html = html.replace(/^### (.*$)/gim, '<h4 class="ai-h4">$1</h4>');
    html = html.replace(/^## (.*$)/gim, '<h3 class="ai-h3">$1</h3>');
    html = html.replace(/^# (.*$)/gim, '<h2 class="ai-h2">$1</h2>');

    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

    html = html.replace(/^>\s*(.*$)/gim, '<blockquote class="ai-quote">$1</blockquote>');

    html = html.replace(/^[-*+] (.*$)/gim, '<li class="ai-li">$1</li>');
    html = html.replace(/((?:<li class="ai-li">.*<\/li>\n?)+)/g, '<ul class="ai-ul">$1</ul>');

    html = html.replace(/\n\n+/g, '</p><p class="ai-p">');
    html = '<p class="ai-p">' + html + '</p>';
    html = html.replace(/<p class="ai-p"><\/p>/g, '');
    html = html.replace(/<p class="ai-p">(<(?:h2|h3|h4|ul|pre|blockquote)[^>]*>)/g, '$1');
    html = html.replace(/(<\/(?:h2|h3|h4|ul|pre|blockquote)>)<\/p>/g, '$1');

    mathExpressions.forEach((item, idx) => {
      const placeholder = `___MATH_EXPR_${idx}___`;
      html = html.replace(placeholder, renderMathString(item.expr, item.isBlock));
    });

    inlineCodes.forEach((code, idx) => {
      html = html.replace(`___INLINE_CODE_${idx}___`, code);
    });

    codeBlocks.forEach((block, idx) => {
      html = html.replace(`___CODE_BLOCK_${idx}___`, block);
    });

    return html;
  }

  function extractResponseText(data) {
    if (!data) return '';
    try {
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const parts = data.candidates[0].content.parts;
        if (parts && parts.length > 0) {
          return parts.map(p => p.text || '').join('');
        }
      }
      if (data.text) return data.text;
    } catch (e) {}
    return '';
  }

  async function callGeminiApi(prompt, modelOverride) {
    const apiKey = getApiKey();
    if (!apiKey) throw new Error('CHUA_CO_KEY');

    const preferredModel = modelOverride || getSelectedModel();
    const candidateModels = [
      preferredModel,
      ...DEFAULT_MODELS.filter(m => m !== preferredModel)
    ];

    let lastErr = null;
    for (const model of candidateModels) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.25,
              maxOutputTokens: 2048
            }
          })
        });

        const data = await response.json();
        if (response.ok) {
          const text = extractResponseText(data);
          if (text && text.trim().length > 0) {
            return { text: text, modelUsed: model };
          }
        }
        if (data.error) lastErr = new Error(data.error.message || 'Lỗi Gemini API');
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error('Không thể kết nối đến máy chủ Google Gemini lúc này.');
  }

  async function testApiKey(keyToTest, modelToTest) {
    const cleanKey = (keyToTest || '').trim();
    if (!cleanKey) return { success: false, message: 'Vui lòng nhập API Key.' };

    const model = modelToTest || DEFAULT_MODELS[0];
    const testUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${cleanKey}`;

    try {
      const res = await fetch(testUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Trả lời đúng 1 chữ: OK' }] }],
          generationConfig: { maxOutputTokens: 10 }
        })
      });
      const data = await res.json();
      if (res.ok) {
        return { success: true, message: 'Kết nối thành công! API Key & Model hoạt động chuẩn xác.' };
      }
      return { success: false, message: (data.error && data.error.message) || 'Mã lỗi ' + res.status };
    } catch (e) {
      return { success: false, message: 'Lỗi mạng hoặc không thể kết nối tới Google API.' };
    }
  }

  function buildPrompt(q) {
    if (!q) return '';
    const course = q.course || q.topic || 'Hệ thống Máy tính & CNTT';
    const qText = q.question || '';
    const qVn = q.question_vn ? `\n- Bản dịch tiếng Việt: ${q.question_vn}` : '';
    
    let optsText = '';
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const optionsObj = q.displayOptions || q.options || {};
    const optionsVnObj = q.displayOptionsVn || q.options_vn || {};

    letters.forEach(letter => {
      if (optionsObj[letter] !== undefined) {
        optsText += `  ${letter}. ${optionsObj[letter]}`;
        if (optionsVnObj && optionsVnObj[letter]) {
          optsText += `  (Dịch: ${optionsVnObj[letter]})`;
        }
        optsText += '\n';
      }
    });

    const correct = q.displayCorrect || q.correct || '';
    const note = q.note ? `\n- Ghi chú đề thi: ${q.note}` : '';

    return `Bạn là một giảng viên đại học xuất sắc, nhiệt tình và sư phạm, chuyên giảng dạy môn Toán Rời Rạc (MAD101 - Discrete Mathematics: Lý thuyết đồ thị, Cây, Thuật toán Dijkstra/Prim/Kruskal, Chu trình Euler/Hamilton, Đẳng cấu đồ thị, Mã tiền tố & Huffman).

Hãy phân tích câu hỏi trắc nghiệm dưới đây một cách chi tiết, mạch lạc và súc tích bằng tiếng Việt:

### THÔNG TIN CÂU HỎI:
- Môn học / Chủ đề: ${course}
- Câu hỏi tiếng Anh: ${qText}${qVn}
- Các phương án lựa chọn:
${optsText}
- Đáp án chính xác: Phương án ${correct}${note}

### YÊU CẦU TRÌNH BÀY (DÙNG MARKDOWN, RÕ RÀNG):
1. **🎯 Tại sao đáp án ${correct} là chính xác?**
   - Trình bày bản chất kiến thức cốt lõi, định nghĩa, cơ chế hoạt động hoặc công thức toán học/logic liên quan.
   - Nếu là code lập trình C hoặc lệnh Terminal/Linux, hãy giải thích từng bước chạy hoặc giá trị biến qua từng dòng.

2. **⚠️ Phân tích điểm sai / Bẫy ở các phương án còn lại:**
   - Nêu ngắn gọn vì sao từng phương án khác là sai hoặc bẫy thường gặp.

3. **💡 Mẹo ghi nhớ khi đi thi (Takeaway):**
   - Đưa ra 1-2 từ khóa (Keywords) mấu chốt hoặc mẹo liên hệ thực tế để sinh viên nhìn vào đề là nhận diện ngay được đáp án.
   - Ký hiệu suy luận & toán học: Hãy dùng ký tự mũi tên trực quan chuẩn (như → hoặc ⇒) thay vì viết mã code \rightarrow. Với độ phức tạp giải thuật Big-O hãy viết rõ ràng: $O(1)$, $O(N)$, $O(\log N)$ (hoặc O(1), O(N)). Nếu có công thức toán học hoặc lũy thừa phức tạp, hãy đặt trong chuẩn LaTeX $...$ (inline) hoặc $$...$$ (block) để trình duyệt hiển thị sắc nét nhất.`;
  }

  function notify(msg) {
    alert(msg);
  }

  function askGeminiWeb(q) {
    const prompt = buildPrompt(q);
    if (!prompt) return;
    try {
      navigator.clipboard.writeText(prompt);
      window.open('https://gemini.google.com/app', '_blank');
      notify('📋 Đã sao chép nội dung phân tích vào Clipboard!\n\nTrang Gemini Web đã được mở. Bạn chỉ cần nhấn Ctrl + V và Enter.');
    } catch (e) {
      window.open('https://gemini.google.com/app', '_blank');
    }
  }

  function askChatGPTWeb(q) {
    const prompt = buildPrompt(q);
    if (!prompt) return;
    try {
      navigator.clipboard.writeText(prompt);
      window.open('https://chatgpt.com', '_blank');
      notify('📋 Đã sao chép nội dung phân tích vào Clipboard!\n\nTrang ChatGPT Web đã được mở. Bạn chỉ cần nhấn Ctrl + V và Enter.');
    } catch (e) {
      window.open('https://chatgpt.com', '_blank');
    }
  }

  function copyPromptToClipboard(q) {
    const prompt = buildPrompt(q);
    if (!prompt) return;
    try {
      navigator.clipboard.writeText(prompt);
      notify('📋 Đã sao chép prompt sư phạm thành công!');
    } catch (e) {
      notify('Không thể truy cập Clipboard tự động.');
    }
  }

  // Inject Styles (Gentleman's Study Atelier — Warm Ivory, Oxford Navy & Cognac Bronze)
  function injectStyles() {
    if (document.getElementById('cs-ai-personal-styles')) return;
    const style = document.createElement('style');
    style.id = 'cs-ai-personal-styles';
    style.innerHTML = `
      .ai-trigger-btn {
        background: #ffffff;
        border: 1px solid var(--gold, #9a6f39);
        color: var(--navy, #16243e) !important;
        padding: 9px 18px;
        border-radius: 8px;
        font-family: var(--font-title, 'Plus Jakarta Sans', sans-serif);
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        transition: all 0.25s ease;
      }
      .ai-trigger-btn:hover {
        background: var(--navy, #16243e);
        color: #f7f3ea !important;
      }
      .ai-btn-sm {
        background: #faf8f3;
        border: 1px solid #d6cdb8;
        color: #1a2438;
        padding: 6px 12px;
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 12px;
        font-weight: 600;
        border-radius: 7px;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .ai-btn-sm:hover {
        border-color: var(--navy, #16243e);
        background: #efe8da;
        color: var(--navy, #16243e);
      }
      .ai-box {
        margin-top: 16px;
        background: #ffffff;
        border: 1px solid #d6cdb8;
        border-left: 4px solid var(--navy, #16243e);
        border-radius: 10px;
        padding: 20px;
        box-shadow: 0 6px 20px rgba(22, 36, 62, 0.06);
      }
      .ai-box-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 12px;
        margin-bottom: 14px;
        border-bottom: 1px solid #e5dec9;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ai-box-title {
        font-family: var(--font-title, 'Plus Jakarta Sans', sans-serif);
        font-size: 13.5px;
        font-weight: 800;
        color: var(--navy, #16243e);
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .ai-content {
        color: #1a2438;
        font-family: var(--font-body, 'Inter', sans-serif);
        font-size: 14px;
        line-height: 1.72;
      }
      .ai-content .ai-h2, .ai-content .ai-h3, .ai-content .ai-h4 {
        color: #16243e;
        font-family: var(--font-title, 'Plus Jakarta Sans', sans-serif);
        margin: 14px 0 8px 0;
      }
      .ai-content .ai-quote {
        border-left: 3px solid var(--gold, #9a6f39);
        margin: 10px 0;
        padding: 8px 14px;
        background: #faf5ea;
        border-radius: 6px;
        color: #4f3a1c;
      }
      .ai-loading-box {
        padding: 24px;
        text-align: center;
        color: var(--navy, #16243e);
        font-family: var(--font-title, 'Plus Jakarta Sans', sans-serif);
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: 0.03em;
      }
      /* Modal Styles */
      .ai-modal-overlay {
        position: fixed;
        inset: 0;
        background: rgba(22, 36, 62, 0.56);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 16px;
      }
      .ai-modal {
        background: #ffffff;
        border: 1px solid #d6cdb8;
        width: 100%;
        max-width: 540px;
        border-radius: 14px;
        box-shadow: 0 24px 60px rgba(22, 36, 62, 0.28);
      }
      .ai-modal-header {
        padding: 18px 24px;
        border-bottom: 1px solid #e5dec9;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .ai-modal-title {
        font-family: var(--font-title, 'Plus Jakarta Sans', sans-serif);
        font-size: 14.5px;
        font-weight: 800;
        color: var(--navy, #16243e);
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .ai-status-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #10b981;
        display: inline-block;
      }
    `;
    document.head.appendChild(style);
  }

  // Inject Config Modal DOM
  function injectModal() {
    if (document.getElementById('aiConfigModalCs')) return;
    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'aiConfigModalCs';
    modalOverlay.className = 'ai-modal-overlay';
    modalOverlay.style.display = 'none';
    modalOverlay.innerHTML = `
      <div class="ai-modal">
        <div class="ai-modal-header">
          <div class="ai-modal-title">⚙️ THIẾT LẬP GIA SƯ AI (GOOGLE GEMINI)</div>
          <button style="background:transparent; border:none; font-size:20px; color:#5a6577; cursor:pointer;" id="aiModalCloseCs">&times;</button>
        </div>
        <div style="padding: 24px;">
          <div style="margin-bottom: 16px;">
            <label style="display:block; font-size:11.5px; font-weight:800; color:#16243e; margin-bottom:8px; letter-spacing:0.05em; text-transform:uppercase;">
              Google Gemini API Key:
            </label>
            <input type="password" id="aiApiKeyCs" placeholder="AIzaSy... (Để trống để dùng key tích hợp sẵn)" style="width:100%; padding:10px 14px; background:#faf8f3; border:1px solid #d6cdb8; border-radius:8px; color:#1a2438; font-family:'JetBrains Mono',monospace; font-size:13px; outline:none;" />
            <div style="font-size:11px; color:#5a6577; margin-top:6px;">
              💡 Hệ thống đã tích hợp sẵn API Key miễn phí. Nếu muốn dùng quota cá nhân, bạn có thể lấy key tại <a href="https://aistudio.google.com/app/apikey" target="_blank" style="color:#8b6432; text-decoration:underline;">Google AI Studio</a>.
            </div>
          </div>

          <div style="margin-bottom: 20px;">
            <label style="display:block; font-size:11.5px; font-weight:800; color:#16243e; margin-bottom:8px; letter-spacing:0.05em; text-transform:uppercase;">
              Mô hình AI:
            </label>
            <select id="aiModelSelectCs" style="width:100%; padding:9px 12px; background:#faf8f3; border:1px solid #d6cdb8; border-radius:8px; color:#1a2438; font-size:13px;">
              <option value="gemini-flash-lite-latest">gemini-flash-lite-latest (Khuyên dùng - Nhanh &amp; Ổn định)</option>
              <option value="gemini-2.5-flash">gemini-2.5-flash (Thông minh, giải thích sâu)</option>
              <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Siêu tốc độ)</option>
              <option value="gemini-2.0-flash">gemini-2.0-flash (Cân bằng tốt)</option>
            </select>
          </div>

          <div style="background: #fbf7ee; border: 1px solid #e5dec9; border-radius:8px; padding: 12px 16px; margin-bottom: 20px;">
            <div style="font-size: 12.5px; color: #1a2438;">
              💾 Bộ nhớ cache: <strong><span id="aiSavedCountTextCs">0</span> câu hỏi</strong> đã được lưu (mở xem ngay tức thì, không tốn quota).
            </div>
            <div style="margin-top: 8px; display: flex; gap: 10px;">
              <button type="button" class="ai-btn-sm" id="aiClearSavedCacheCs" style="color: #b42336; border-color: rgba(180,35,54,0.3);">
                🗑️ Xóa Lời Giải Đã Lưu
              </button>
            </div>
          </div>

          <div id="aiTestFeedbackCs" style="display:none; padding:10px 14px; border-radius:8px; font-size:12.5px; font-weight:700; margin-bottom:16px;"></div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; border-top:1px solid #e5dec9; padding-top:16px;">
            <button type="button" id="aiTestBtnCs" class="ai-btn-sm">🧪 Kiểm Tra Kết Nối</button>
            <div style="display:flex; gap:10px;">
              <button type="button" id="aiCancelCs" class="ai-btn-sm">Đóng</button>
              <button type="button" id="aiSaveCs" class="ai-trigger-btn" style="padding:7px 18px; font-size:12.5px; background:#16243e; color:#f7f3ea !important; border-color:#16243e;">LƯU THIẾT LẬP</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalOverlay);

    const closeModal = () => { modalOverlay.style.display = 'none'; };
    document.getElementById('aiModalCloseCs').onclick = closeModal;
    document.getElementById('aiCancelCs').onclick = closeModal;

    document.getElementById('aiClearSavedCacheCs').onclick = () => {
      if (confirm('Xác nhận xóa toàn bộ các câu trả lời AI đã lưu?')) {
        clearAllSavedAnswers();
        document.getElementById('aiSavedCountTextCs').innerText = '0';
        alert('Đã xóa bộ nhớ đệm!');
      }
    };

    document.getElementById('aiTestBtnCs').onclick = async () => {
      const fb = document.getElementById('aiTestFeedbackCs');
      fb.style.display = 'block';
      fb.style.background = '#fbf6ec';
      fb.style.color = '#8b6432';
      fb.innerText = 'Đang kiểm tra kết nối tới Google Gemini...';

      const keyVal = document.getElementById('aiApiKeyCs').value.trim() || getFallbackKey();
      const modelVal = document.getElementById('aiModelSelectCs').value;
      const res = await testApiKey(keyVal, modelVal);

      if (res.success) {
        fb.style.background = 'rgba(21,127,85,0.10)';
        fb.style.color = '#157f55';
        fb.innerText = '✅ ' + res.message;
      } else {
        fb.style.background = 'rgba(180,35,54,0.10)';
        fb.style.color = '#b42336';
        fb.innerText = '❌ ' + res.message;
      }
    };

    document.getElementById('aiSaveCs').onclick = () => {
      const keyVal = document.getElementById('aiApiKeyCs').value.trim();
      const modelVal = document.getElementById('aiModelSelectCs').value;
      setApiKey(keyVal);
      setSelectedModel(modelVal);
      closeModal();
      alert('Đã lưu thiết lập Gia Sư AI!');
    };
  }

  function openConfigModal() {
    injectModal();
    const modal = document.getElementById('aiConfigModalCs');
    if (!modal) return;
    document.getElementById('aiApiKeyCs').value = localStorage.getItem(STORAGE_KEY) || '';
    document.getElementById('aiModelSelectCs').value = getSelectedModel();
    document.getElementById('aiSavedCountTextCs').innerText = getSavedCount();
    document.getElementById('aiTestFeedbackCs').style.display = 'none';
    modal.style.display = 'flex';
  }

  function updateStatusIndicators() {
    const hasKey = !!getApiKey();
    document.querySelectorAll('.ai-status-dot').forEach(dot => {
      dot.style.background = hasKey ? '#10b981' : '#f59e0b';
    });
  }

  // Render Widget in Quiz Card
  function renderWidget(targetContainer, questionData, uniqueId) {
    if (!targetContainer || !questionData) return;

    let widgetWrapper = targetContainer.querySelector('.ai-widget-wrapper');
    if (!widgetWrapper) {
      widgetWrapper = document.createElement('div');
      widgetWrapper.className = 'ai-widget-wrapper';
      targetContainer.appendChild(widgetWrapper);
    }

    const canonicalId = getCanonicalKey(questionData, uniqueId);
    const savedAnswers = getSavedAnswers();
    let currentResult = savedAnswers[canonicalId] || analysisCache.get(canonicalId);

    function updateWidgetUI() {
      const hasSaved = !!currentResult;
      widgetWrapper.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-top:14px; padding-top:14px; border-top:1px solid #e5dec9;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <button type="button" class="ai-trigger-btn" id="aiBtn_${uniqueId}" style="${hasSaved ? 'border-color:#157f55; color:#157f55 !important;' : ''}">
              <span>✨ 🤖</span>
              <span>${hasSaved ? '📖 Xem Lời Giải AI' : 'Nhờ AI Phân Tích &amp; Giải Thích'}</span>
              <kbd style="font-size:10.5px; font-family:'JetBrains Mono',monospace; padding:1px 6px; margin-left:6px; border:1px solid #d6cdb8; background:#efeae0; color:#16243e; border-radius:4px;">H</kbd>
              ${hasSaved ? '<span style="background:rgba(21,127,85,0.14); color:#157f55; padding:2px 7px; border-radius:5px; font-size:11px; font-weight:800; margin-left:4px;">💾 ĐÃ LƯU</span>' : ''}
            </button>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="ai-btn-sm" id="aiOpenGeminiBtn_${uniqueId}" title="Mở trên Google Gemini Web">
              💬 Gemini Web ↗
            </button>
            <button type="button" class="ai-btn-sm" id="aiOpenChatGptBtn_${uniqueId}" title="Mở trên ChatGPT Web">
              💬 ChatGPT ↗
            </button>
            <button type="button" class="ai-btn-sm" id="aiCopyPromptBtn_${uniqueId}" title="Sao chép prompt câu hỏi">
              📋 Copy Prompt
            </button>
          </div>
        </div>
        <div id="aiBoxContainer_${uniqueId}"></div>
      `;

      const triggerBtn = widgetWrapper.querySelector(`#aiBtn_${uniqueId}`);
      const openGeminiBtn = widgetWrapper.querySelector(`#aiOpenGeminiBtn_${uniqueId}`);
      const openChatGptBtn = widgetWrapper.querySelector(`#aiOpenChatGptBtn_${uniqueId}`);
      const copyPromptBtn = widgetWrapper.querySelector(`#aiCopyPromptBtn_${uniqueId}`);
      const boxContainer = widgetWrapper.querySelector(`#aiBoxContainer_${uniqueId}`);

      openGeminiBtn.onclick = () => askGeminiWeb(questionData);
      openChatGptBtn.onclick = () => askChatGPTWeb(questionData);
      copyPromptBtn.onclick = () => copyPromptToClipboard(questionData);

      triggerBtn.onclick = async () => {
        if (currentResult) {
          if (boxContainer.innerHTML.trim() !== '') {
            boxContainer.innerHTML = '';
          } else {
            renderAnalysisBox(boxContainer, currentResult, questionData, uniqueId, triggerBtn);
          }
          return;
        }
        await runAnalysis();
      };

      async function runAnalysis() {
        triggerBtn.classList.add('loading');
        triggerBtn.innerHTML = '<span>⏳ Đang phân tích...</span>';
        boxContainer.innerHTML = `
          <div class="ai-box">
            <div class="ai-loading-box">
              🧠 Gia sư AI đang kích hoạt phân tích bản chất &amp; suy luận cho câu hỏi này...
            </div>
          </div>
        `;

        try {
          const prompt = buildPrompt(questionData);
          const result = await callGeminiApi(prompt);

          currentResult = {
            text: result.text,
            modelUsed: result.modelUsed,
            timestamp: Date.now()
          };

          analysisCache.set(canonicalId, currentResult);
          saveAnswerToStorage(canonicalId, currentResult);

          renderAnalysisBox(boxContainer, currentResult, questionData, uniqueId, triggerBtn);
          updateWidgetUI();
        } catch (err) {
          boxContainer.innerHTML = `
            <div class="ai-box" style="border-color:#b42336;">
              <div class="ai-box-header">
                <div class="ai-box-title" style="color:#b42336;">⚠️ KHÔNG THỂ KẾT NỐI GIA SƯ AI</div>
                <button type="button" class="ai-btn-sm" onclick="this.closest('.ai-box').remove()">✕ Đóng</button>
              </div>
              <div class="ai-content" style="color:#b42336; font-size:13px;">
                ${err.message || 'Lỗi kết nối'}. Bạn có thể bấm <strong>Cài Đặt AI</strong> trên thanh menu để kiểm tra API Key hoặc dùng các nút <strong>Gemini Web / ChatGPT</strong> bên cạnh.
              </div>
            </div>
          `;
          triggerBtn.classList.remove('loading');
          triggerBtn.innerHTML = '<span>✨ 🤖 Thử Lại</span>';
        }
      }
    }

    function renderAnalysisBox(boxContainer, result, questionData, uniqueId, triggerBtn) {
      boxContainer.innerHTML = `
        <div class="ai-box">
          <div class="ai-box-header">
            <div class="ai-box-title">
              🧠 PHÂN TÍCH TỪ GIA SƯ AI (${result.modelUsed || 'GEMINI'})
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="ai-btn-sm" id="aiReanalyzeBtn_${uniqueId}">🔄 Phân Tích Lại</button>
              <button type="button" class="ai-btn-sm" id="aiCloseBoxBtn_${uniqueId}">✕ Đóng</button>
            </div>
          </div>
          <div class="ai-content">
            ${renderMarkdown(result.text)}
          </div>
        </div>
      `;

      applyKaTeXPostRender(boxContainer);

      boxContainer.querySelector(`#aiCloseBoxBtn_${uniqueId}`).onclick = () => {
        boxContainer.innerHTML = '';
      };

      boxContainer.querySelector(`#aiReanalyzeBtn_${uniqueId}`).onclick = async () => {
        analysisCache.delete(canonicalId);
        const currentSaved = getSavedAnswers();
        delete currentSaved[canonicalId];
        localStorage.setItem(STORAGE_AI_CACHE, JSON.stringify(currentSaved));
        currentResult = null;
        triggerBtn.click();
      };
    }

    updateWidgetUI();
  }

  // Bilingual Translation Engine
  function getTranslationsCache() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_TRANS_CACHE) : null;
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function getTranslation(qId) {
    if (!qId) return null;
    const cache = getTranslationsCache();
    return cache[String(qId)] || null;
  }

  function saveTranslationToCache(qId, transData) {
    try {
      if (typeof localStorage === 'undefined' || !qId || !transData) return;
      const cache = getTranslationsCache();
      cache[String(qId)] = {
        question_vn: transData.question_vn,
        options_vn: transData.options_vn || {},
        savedAt: Date.now()
      };
      localStorage.setItem(STORAGE_TRANS_CACHE, JSON.stringify(cache));
    } catch (e) {}
  }

  async function translateQuestion(q) {
    if (!q) return null;
    const qId = String(q.id);
    const cached = getTranslation(qId);
    if (cached) return cached;

    const apiKey = getApiKey();
    if (!apiKey) throw new Error('CHUA_CO_KEY');

    const prompt = `Bạn là chuyên gia dịch thuật đề thi đại học khối ngành Công nghệ Thông tin, Khoa học Máy tính & Kỹ thuật Máy tính (FPTU). Dịch câu hỏi trắc nghiệm sau và các đáp án sang tiếng Việt chuẩn xác, tự nhiên, đúng thuật ngữ chuyên ngành kỹ thuật/phần cứng/phần mềm.

⚠️ QUY TẮC BẮT BUỘC ĐỂ TRÁNH LỖI HIỂN THỊ:
1. "question_vn": CHỈ dịch phần đề bài câu hỏi.
2. "options_vn": CHỈ dịch riêng từng phương án A, B, C, D, E.
3. TUYỆT ĐỐI KHÔNG lặp lại đề bài câu hỏi hoặc dịch cả câu hỏi vào bên trong phương án "A". Phương án "A" chỉ được chứa bản dịch của riêng phương án A!
4. TUYỆT ĐỐI KHÔNG thêm chữ "A. ", "B. ", "Câu hỏi: " vào đầu các giá trị.
5. Giữ nguyên các thuật ngữ kỹ thuật chuẩn (cache, pipeline, register, bus, flip-flop, boolean...) kèm giải nghĩa hoặc từ tiếng Anh trong ngoặc đơn ở lần xuất hiện đầu.

Trả về đúng 1 đối tượng JSON duy nhất, KHÔNG dùng markdown (không bọc trong \`\`\`json), KHÔNG có bất kỳ văn bản nào khác.

Định dạng JSON:
{
  "question_vn": "Nội dung câu hỏi tiếng Việt",
  "options_vn": {
    "A": "Nội dung A tiếng Việt",
    "B": "Nội dung B tiếng Việt"
  }
}

Câu hỏi:
${q.question}

Các lựa chọn (Options):
${JSON.stringify(q.options || {})}`;

    const preferredModel = getSelectedModel();
    const candidateModels = [
      preferredModel,
      ...DEFAULT_MODELS.filter(m => m !== preferredModel)
    ];

    let lastErr = null;
    for (const model of candidateModels) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.1
            }
          })
        });

        const data = await response.json();
        if (response.ok) {
          const rawText = extractResponseText(data);
          if (rawText) {
            const cleaned = rawText.replace(/\`\`\`json/gi, '').replace(/\`\`\`/g, '').trim();
            const parsed = JSON.parse(cleaned);
            if (parsed && parsed.question_vn) {
              saveTranslationToCache(qId, parsed);
              return parsed;
            }
          }
        }
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error('Không thể dịch tự động bằng AI lúc này.');
  }

  // Public Interface
  window.AIAssistant = {
    init: function () {
      injectStyles();
      injectModal();
      loadKaTeX();
      updateStatusIndicators();
    },
    openConfigModal: openConfigModal,
    getApiKey: getApiKey,
    setApiKey: setApiKey,
    renderWidget: renderWidget,
    buildPrompt: buildPrompt,
    askGeminiWeb: askGeminiWeb,
    askChatGPTWeb: askChatGPTWeb,
    copyPromptToClipboard: copyPromptToClipboard,
    getSavedCount: getSavedCount,
    getSavedAnswers: getSavedAnswers,
    clearAllSavedAnswers: clearAllSavedAnswers,
    callGeminiApi: callGeminiApi,
    translateQuestion: translateQuestion,
    getTranslation: getTranslation
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => window.AIAssistant.init());
    } else {
      window.AIAssistant.init();
    }
  }

})();
