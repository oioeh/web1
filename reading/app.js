(function () {
  'use strict';

  /* ============================================================
   *  oioeh.com/reading/  (학생용)  ·  oioeh.com/readinga/ (보호자용)
   *  - 오늘의 지문: GET https://auth.oioeh.com/reading/today
   *        -> { ok, date: "YYYY-MM-DD", passages: [p1, p2], source: "generated"|"cache" }
   *  - AI 기능:     POST https://auth.oioeh.com/reading/ask
   *        explain_sentence / explain_wrong / summary_feedback / generate_passage
   *  - 화면에는 오늘 날짜 지문 2개만 표시합니다. (날짜 선택기/지난 날짜 목록 없음)
   *  - passages.js: 미리 준비된 예비 지문 (뉴스 API 오류 시에만 조용히 대체)
   *  - 학생용 페이지는 ?parent=1 로만 보호자용 화면을 볼 수 있고,
   *    보호자용 화면으로 가는 버튼/링크는 노출하지 않습니다.
   * ============================================================ */

  var STORAGE_KEY = 'oioeh_reading_v1';
  var AI_STORAGE_KEY = 'oioeh_reading_ai_v1';
  var NEWS_CACHE_KEY = 'oioeh_reading_news_v1';
  var VOCAB_STORAGE_KEY = 'oioeh_reading_vocab_v1';
  var RESET_FLAG_KEY = 'oioeh_reading_reset_20261218_2';
  try {
    var shouldReset = false;
    try {
      if (new URLSearchParams(window.location.search).get('reset') === '1') shouldReset = true;
    } catch (e) {}
    if (!localStorage.getItem(RESET_FLAG_KEY)) shouldReset = true;
    if (shouldReset) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(AI_STORAGE_KEY);
      localStorage.removeItem(NEWS_CACHE_KEY);
      localStorage.setItem(RESET_FLAG_KEY, '1');
    }
  } catch (e) {}
  var START_Y = 2026, START_M = 11, START_D = 18; // 예비 지문 1일차 = 2026-12-18 (KST)
  var TOTAL_DAYS = 30;
  var API_BASE = 'https://auth.oioeh.com/reading';
  var READING_API = API_BASE + '/ask';
  var TODAY_API = API_BASE + '/today';
  var KST_OFFSET_MS = 9 * 60 * 60 * 1000;
  var AI_TIMEOUT_MS = 120000;
  var TODAY_TIMEOUT_MS = 120000;

  var IS_PARENT_PAGE = !!window.READING_PARENT_PAGE || /\/readinga(\/|$)/.test(location.pathname);

  var PASSAGES = (window.READING_PASSAGES || []).slice().sort(function (a, b) { return a.id - b.id; });
  var TYPE_LABELS = {
    main: '주제·제목·목적',
    title: '제목',
    purpose: '목적',
    detail: '내용 파악',
    detail2: '내용 파악 ②',
    reference: '지칭',
    flow: '흐름·순서',
    vocab: '어휘',
    vocabulary: '어휘',
    blank: '빈칸 추론',
    inference: '추론',
    summary: '요약'
  };

  /* ---------- tiny helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function sameId(a, b) { return a !== null && a !== undefined && b !== null && b !== undefined && String(a) === String(b); }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stripMarkup(t) { return String(t === null || t === undefined ? '' : t).replace(/\{\{(.+?)\}\}/g, '$1'); }
  function speechText(t) {
    return stripMarkup(t)
      .replace(/\n+/g, '. ')
      .replace(/_{2,}/g, ' blank ')
      .replace(/\.\s*\./g, '.')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function countWords(text) {
    var s = stripMarkup(text).replace(/_+/g, ' ');
    var toks = s.split(/\s+/).filter(function (x) { return /[A-Za-z0-9]/.test(x); });
    return toks.length;
  }
  function markupToHtml(s) {
    var h = esc(s);
    h = h.replace(/\{\{(.+?)\}\}/g, '<span class="ctx-word">$1</span>');
    h = h.replace(/_____/g, '<span class="blank" aria-label="빈칸">_____</span>');
    return h;
  }
  function typeLabel(t) { return TYPE_LABELS[t] || '문항'; }
  function makeDraft(n) { var a = []; for (var i = 0; i < n; i++) a.push(null); return a; }

  function splitSentences(raw) {
    var t = String(raw === null || raw === undefined ? '' : raw);
    t = t.replace(/\b(U\.S\.|St\.|Mr\.|Mrs\.|Ms\.|Dr\.)/g, function (m) { return m.replace(/\./g, '\u0001'); });
    t = t.replace(/(\d)\.(\d)/g, '$1\u0001$2');
    var parts = t.match(/[^.!?]+(?:[.!?]+["'”’)\]]*|$)/g) || [t];
    return parts.map(function (s) { return s.replace(/\u0001/g, '.').trim(); }).filter(function (s) { return s.length > 0; });
  }

  function tokenizeWordsHtml(raw, sentIdx) {
    var html = markupToHtml(raw);
    return html.replace(/(<[^>]+>)|([A-Za-z]+(?:['’][A-Za-z]+)*)/g, function (m, tag, word) {
      if (tag) return tag;
      return '<span class="w-tok" role="button" tabindex="0" data-word="' + esc(word) + '" data-sent-idx="' + sentIdx + '">' + word + '</span>';
    });
  }

  var currentSentences = [];
  function renderPassageTextHtml(text, clickable) {
    var paras = String(text || '').split(/\n\n/);
    var flat = [];
    var html = '';
    paras.forEach(function (para) {
      var sents = splitSentences(para);
      var inner = '';
      sents.forEach(function (raw) {
        if (clickable) {
          var idx = flat.length;
          flat.push(stripMarkup(raw).trim());
          inner += tokenizeWordsHtml(raw, idx) + ' ';
        } else {
          inner += markupToHtml(raw) + ' ';
        }
      });
      html += '<p>' + inner.trim() + '</p>';
    });
    if (clickable) currentSentences = flat;
    return html;
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg, ms) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('hidden'); }, ms || 2400);
  }

  /* ---------- storage ---------- */
  function defaultStore() {
    return { answers: {}, prefs: { fontSize: 'normal', rate: 1, theme: 'auto' }, summaries: {}, daily: {} };
  }
  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var base = defaultStore();
      if (!raw) return base;
      var obj = JSON.parse(raw);
      if (obj && typeof obj === 'object') {
        if (obj.answers && typeof obj.answers === 'object') base.answers = obj.answers;
        if (obj.summaries && typeof obj.summaries === 'object') base.summaries = obj.summaries;
        if (obj.daily && typeof obj.daily === 'object') base.daily = obj.daily;
        if (obj.prefs && typeof obj.prefs === 'object') {
          if (obj.prefs.fontSize === 'large') base.prefs.fontSize = 'large';
          if (obj.prefs.rate === 0.85 || obj.prefs.rate === 1) base.prefs.rate = obj.prefs.rate;
          if (obj.prefs.theme === 'auto' || obj.prefs.theme === 'light' || obj.prefs.theme === 'dark') base.prefs.theme = obj.prefs.theme;
        }
      }
      return base;
    } catch (e) { return defaultStore(); }
  }
  var store = loadStore();
  function saveStore() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ } }

  function loadAiPassages() {
    try {
      var raw = localStorage.getItem(AI_STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (p) { return p && typeof p === 'object' && p.id && Array.isArray(p.questions) && p.text && p.date; });
    } catch (e) { return []; }
  }
  var aiPassages = loadAiPassages();
  function saveAiPassages() { try { localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(aiPassages)); } catch (e) { /* ignore */ } }

  function loadVocab() {
    try {
      var raw = localStorage.getItem(VOCAB_STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (x) { return x && x.word; }) : [];
    } catch (e) { return []; }
  }
  var vocabList = loadVocab();
  function saveVocab() { try { localStorage.setItem(VOCAB_STORAGE_KEY, JSON.stringify(vocabList)); } catch (e) { /* ignore */ } }
  function hasVocabWord(word) {
    var key = String(word || '').trim().toLowerCase();
    return vocabList.some(function (x) { return String(x.word || '').trim().toLowerCase() === key; });
  }
  function addVocabWord(item) {
    if (!item || !item.word) return false;
    if (hasVocabWord(item.word)) return false;
    vocabList.unshift({
      word: String(item.word).trim(),
      pos: String(item.pos || '').trim(),
      meaning: String(item.meaning || '').trim(),
      passageTitle: String(item.passageTitle || '').trim(),
      savedAt: kstTodayStr()
    });
    saveVocab();
    return true;
  }
  function speakText(text, lang) {
    if (!text || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'en-US';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }
  function speakWord(word) { speakText(word, 'en-US'); }

  var vtest = { active: false, items: [], idx: 0, revealed: false, ok: 0, wrong: [], input: '', done: false };
  function startVocabTest(onlyItems) {
    var src = (onlyItems && onlyItems.length) ? onlyItems.slice() : vocabList.slice();
    if (!src.length) return;
    for (var i = src.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = src[i]; src[i] = src[j]; src[j] = tmp;
    }
    var items = src.map(function (w) {
      return { word: w.word, pos: w.pos || '', meaning: w.meaning || '', dir: Math.random() < 0.5 ? 'en2ko' : 'ko2en' };
    });
    vtest = { active: true, items: items, idx: 0, revealed: false, ok: 0, wrong: [], input: '', done: false };
    renderVocab();
    speakCurrentVtest();
  }
  function speakCurrentVtest() {
    if (!vtest.active || vtest.done) return;
    var cur = vtest.items[vtest.idx];
    if (!cur) return;
    if (cur.dir === 'en2ko') speakText(cur.word, 'en-US');
    else speakText(cur.meaning, 'ko-KR');
  }

  /* ---------- date helpers (KST) ---------- */
  function kstDateParts(now) {
    var t = new Date((now ? now.getTime() : Date.now()) + KST_OFFSET_MS);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function kstTodayStr(now) {
    var p = kstDateParts(now);
    return p.y + '-' + pad2(p.m) + '-' + pad2(p.d);
  }
  function dateStrInfo(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || ''));
    if (!m) return { y: 0, m: 0, d: 0, wd: '' };
    var dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), wd: '일월화수목금토'.charAt(dt.getUTCDay()) };
  }
  function kstRawDayNumber(now) {
    var p = kstDateParts(now);
    var todayUTC = Date.UTC(p.y, p.m - 1, p.d);
    var startUTC = Date.UTC(START_Y, START_M, START_D);
    return Math.floor((todayUTC - startUTC) / 86400000) + 1;
  }
  function computeTimeState(now) {
    var rawDay = kstRawDayNumber(now);
    var afterCycle = rawDay > TOTAL_DAYS;
    var todayDay;
    if (rawDay < 1) todayDay = 1;
    else if (afterCycle) todayDay = ((rawDay - 1) % TOTAL_DAYS) + 1;
    else todayDay = rawDay;
    return { rawDay: rawDay, afterCycle: afterCycle, todayDay: todayDay };
  }
  function fmtShortTime(iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      }).format(d);
    } catch (e) { return ''; }
  }

  /* ---------- built-in (예비) passages: API 오류 시 오늘 몫만 사용 ---------- */
  function builtinFallbackToday() {
    var day = state.time.todayDay;
    return PASSAGES.filter(function (p) { return p.day === day; }).sort(function (a, b) { return a.slot - b.slot; });
  }

  /* ---------- today's news data ---------- */
  var news = {
    todayDate: null,
    source: null,
    loading: false,
    error: null,
    passages: []      // 오늘 뉴스 지문 (정규화됨)
  };
  var fallbackPassages = []; // API 오류 시 보여 줄 예비 지문
  var usingFallback = false;

  function effectiveTodayDate() { return news.todayDate || kstTodayStr(); }

  function aiPassagesForDate(date) {
    if (!date) return [];
    return aiPassages.filter(function (p) { return p && p.date === date; }).slice().sort(function (a, b) {
      return String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    });
  }
  function todayList() {
    var base = (news.passages && news.passages.length) ? news.passages.slice() : (usingFallback ? fallbackPassages.slice() : []);
    var date = usingFallback ? kstTodayStr() : news.todayDate;
    var extra = aiPassagesForDate(date).filter(function (p) {
      return !base.some(function (b) { return String(b.id) === String(p.id); });
    });
    return base.concat(extra);
  }

  /* ---------- global state ---------- */
  var initialParent = IS_PARENT_PAGE;
  if (!initialParent) {
    try { initialParent = new URLSearchParams(location.search).get('parent') === '1'; } catch (e) { initialParent = false; }
  }
  var state = {
    view: initialParent ? 'parent' : 'student',
    time: computeTimeState(),
    lastRawDay: 0,
    lastKstDate: kstTodayStr(),
    selectedPassageId: null,
    draft: {},
    summaryDraft: {},
    calOpen: false,
    vocabOpen: false,
    calY: 0,
    calM: 0
  };
  state.lastRawDay = state.time.rawDay;
  (function initCalMonth() {
    var p = kstDateParts();
    state.calY = p.y;
    state.calM = p.m;
  })();

  /* ---------- theme ---------- */
  function applyTheme() {
    var t = store.prefs.theme;
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
    var btn = $('themeBtn');
    if (btn) btn.textContent = t === 'auto' ? '🌓' : (t === 'dark' ? '🌙' : '☀️');
    var dark = t === 'dark' || (t === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#11151d' : '#f6f3ec');
  }

  /* ---------- AI reply formatting ---------- */
  function formatReply(raw) {
    var t = String(raw === null || raw === undefined ? '' : raw).replace(/\r\n/g, '\n').trim();
    t = esc(t);
    t = t.replace(/```[a-zA-Z]*\n?([\s\S]*?)```/g, '$1');
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    var lines = t.split('\n');
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var s = lines[i].trim();
      if (!s) { out.push(''); continue; }
      if (/^#{1,4}\s+/.test(s)) { out.push('<div class="ai-h">' + s.replace(/^#{1,4}\s+/, '') + '</div>'); continue; }
      if (/^([•\-*])\s+/.test(s)) { out.push('<div class="ai-li">' + s.replace(/^([•\-*])\s+/, '• ') + '</div>'); continue; }
      out.push('<div class="ai-p">' + s + '</div>');
    }
    return out.join('');
  }

  /* ---------- HTTP ---------- */
  function requestJson(url, options, timeoutMs) {
    options = options || {};
    return new Promise(function (resolve, reject) {
      var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) { /* ignore */ } } }, timeoutMs || AI_TIMEOUT_MS);
      var opts = { method: options.method || 'GET', headers: options.headers || {} };
      if (options.body !== undefined) opts.body = options.body;
      if (ctrl) opts.signal = ctrl.signal;
      fetch(url, opts).then(function (res) {
        clearTimeout(timer);
        return res.text().then(function (txt) {
          var data = null;
          try { data = txt ? JSON.parse(txt) : null; } catch (e) { /* ignore */ }
          if (!res.ok) {
            var detail = data && data.error ? (' · ' + data.error + (data.detail ? ' · ' + String(data.detail).slice(0, 180) : '')) : '';
            var e = new Error('HTTP ' + res.status + detail);
            e.status = res.status;
            throw e;
          }
          return data || {};
        });
      }).then(function (data) {
        if (data && data.ok === false) throw new Error(data.error || 'api error');
        resolve(data || {});
      }).catch(function (err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }
  function askReading(payload) {
    function once() {
      return requestJson(READING_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }, AI_TIMEOUT_MS);
    }
    return once().catch(function (err) {
      var st = err && err.status ? err.status : 0;
      if (st === 502 || st === 503 || st === 504) {
        return new Promise(function (resolve) { setTimeout(resolve, 900); }).then(once);
      }
      throw err;
    });
  }
  function getTodayApi() { return requestJson(TODAY_API, { method: 'GET' }, TODAY_TIMEOUT_MS); }

  function extractReply(data) {
    if (!data) return '';
    if (typeof data === 'string') return data;
    var r = data.reply !== null && data.reply !== undefined ? data.reply : (data.text !== null && data.text !== undefined ? data.text : data.message);
    return r === null || r === undefined ? '' : String(r);
  }
  function friendlyAiError(err) {
    var name = err && err.name ? String(err.name) : '';
    var msg = err && err.message ? String(err.message) : '';
    if (name === 'AbortError' || /abort/i.test(msg)) return '응답이 너무 늦어요. 잠시 후 다시 시도해 주세요.';
    if (/HTTP 429/.test(msg)) return '지금 AI 선생님이 바빠요. 잠시 후 다시 시도해 주세요.';
    if (name === 'TypeError' || /Failed to fetch|NetworkError|Load failed|fetch/i.test(msg)) {
      return 'AI 선생님과 연결이 안 돼요. 인터넷 연결을 확인하거나 잠시 후 다시 시도해 주세요.';
    }
    var code = msg ? ' (' + msg + ')' : '';
    return 'AI 선생님이 지금 대답하지 못했어요. 잠시 후 다시 시도해 주세요.' + code;
  }

  /* ---------- passage normalization (news / AI generated) ---------- */
  function parsePassageMaybeString(raw) {
    var p = raw;
    if (typeof p === 'string') {
      var s = p.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
      p = JSON.parse(s);
    }
    return p;
  }
  function normalizeAiPassage(raw, topic, level) {
    var p = parsePassageMaybeString(raw);
    if (!p || typeof p !== 'object') throw new Error('no passage');
    var arr = function (v) { return Array.isArray(v) ? v : []; };
    var qs = arr(p.questions).map(function (q) {
      q = q && typeof q === 'object' ? q : {};
      var ans = q.answer;
      if (typeof ans === 'string') {
        var s = ans.trim();
        if (/^[A-Da-d]$/.test(s)) ans = s.toUpperCase().charCodeAt(0) - 65;
        else ans = parseInt(s, 10);
      }
      if (typeof ans !== 'number' || !isFinite(ans)) ans = 0;
      ans = Math.max(0, Math.min(3, Math.round(ans)));
      var opts = arr(q.options).map(function (x) { return String(x); });
      while (opts.length < 4) opts.push('—');
      opts = opts.slice(0, 4);
      return {
        type: String(q.type || 'detail'),
        prompt: String(q.prompt || '다음 중 가장 적절한 것은?'),
        options: opts,
        answer: ans,
        explanation: String(q.explanation || ''),
        evidence: String(q.evidence || ''),
        tip: String(q.tip || '')
      };
    }).filter(function (q) { return q.prompt && q.options.length === 4; });
    if (qs.length < 1) throw new Error('bad passage');
    var text = String(p.text || p.passage || '');
    if (!text.trim()) throw new Error('bad passage');
    return {
      id: 'ai-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      aiGenerated: true,
      fromNews: false,
      createdAt: new Date().toISOString(),
      topic: String(p.topic || topic || 'AI 지문'),
      level: String(p.level || level || 'A2'),
      title: String(p.title || 'AI Passage'),
      titleKo: String(p.titleKo || ''),
      text: text,
      translation: String(p.translation || ''),
      vocab: arr(p.vocab).map(function (v) {
        v = v && typeof v === 'object' ? v : {};
        return { word: String(v.word || ''), pos: String(v.pos || ''), meaning: String(v.meaning || ''), tip: String(v.tip || '') };
      }).filter(function (v) { return v.word; }),
      grammar: arr(p.grammar).map(function (g) {
        g = g && typeof g === 'object' ? g : {};
        return { point: String(g.point || ''), quote: String(g.quote || ''), explain: String(g.explain || ''), tip: String(g.tip || '') };
      }).filter(function (g) { return g.point || g.quote; }),
      questions: qs.slice(0, 8)
    };
  }
  function normalizeNewsPassage(raw, date, idx) {
    var p = normalizeAiPassage(raw, '오늘의 뉴스', 'A2');
    p.id = 'news-' + date + '-' + (idx + 1);
    p.fromNews = true;
    p.aiGenerated = false;
    p.date = date;
    if (!p.topic || p.topic === '오늘의 뉴스') p.topic = '뉴스';
    return p;
  }

  /* ---------- news cache (오늘 날짜만) ---------- */
  function slimPassage(p) {
    return {
      topic: p.topic, level: p.level, title: p.title, titleKo: p.titleKo, text: p.text, translation: p.translation,
      vocab: p.vocab, grammar: p.grammar, questions: p.questions
    };
  }
  function saveNewsCache() {
    try {
      if (!news.todayDate || !news.passages || !news.passages.length) return;
      var cache = {
        date: news.todayDate,
        source: news.source || '',
        passages: news.passages.map(slimPassage)
      };
      localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify(cache));
    } catch (e) { /* quota or private mode: ignore */ }
  }
  function restoreTodayCache() {
    var cache = null;
    try {
      var raw = localStorage.getItem(NEWS_CACHE_KEY);
      cache = raw ? JSON.parse(raw) : null;
    } catch (e) { cache = null; }
    if (!cache || typeof cache !== 'object') return;
    if (cache.date !== kstTodayStr() || !Array.isArray(cache.passages)) return;
    var list = [];
    cache.passages.forEach(function (rawP, i) {
      try { list.push(normalizeNewsPassage(rawP, cache.date, i)); } catch (e) { /* skip */ }
    });
    if (list.length) {
      news.todayDate = cache.date;
      news.source = cache.source || 'cache';
      news.passages = list;
    }
  }

  /* ---------- fetch today ---------- */
  function fetchToday() {
    news.loading = true;
    return getTodayApi().then(function (data) {
      if (!data || data.ok === false || !Array.isArray(data.passages) || !data.passages.length) throw new Error('bad today response');
      var date = (typeof data.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.date)) ? data.date : kstTodayStr();
      var list = [];
      data.passages.forEach(function (rawP, i) {
        try { list.push(normalizeNewsPassage(rawP, date, i)); } catch (e) { /* skip invalid */ }
      });
      if (!list.length) throw new Error('no valid passages');
      var changedDay = news.todayDate !== date;
      news.todayDate = date;
      news.source = data.source || 'cache';
      news.passages = list;
      news.loading = false;
      news.error = null;
      usingFallback = false;
      fallbackPassages = [];
      if (changedDay) { state.selectedPassageId = null; }
      saveNewsCache();
      renderAll();
    }).catch(function () {
      news.loading = false;
      if (!(news.passages && news.passages.length)) {
        news.error = '오늘의 뉴스 지문을 불러오지 못했어요.';
        fallbackPassages = builtinFallbackToday();
        usingFallback = fallbackPassages.length > 0;
        state.selectedPassageId = null;
      }
      renderAll();
    });
  }

  function loadToday(force) {
    if (!force) restoreTodayCache();
    news.loading = true;
    if (force) { news.error = null; }
    renderAll();
    fetchToday();
  }

  /* ---------- AI bottom sheet ---------- */
  var aiCache = new Map();
  var sheetRetry = null;

  function openSheet(title, bodyHtml) {
    if (!$('sheetOverlay')) return;
    $('sheetTitle').textContent = title;
    var body = $('sheetBody');
    body.innerHTML = bodyHtml;
    body.scrollTop = 0;
    $('sheetOverlay').classList.remove('hidden');
    document.body.classList.add('no-scroll');
  }
  function closeSheet() {
    if (!$('sheetOverlay')) return;
    $('sheetOverlay').classList.add('hidden');
    document.body.classList.remove('no-scroll');
    sheetRetry = null;
  }
  function showSheetLoading(title, text) {
    openSheet(title, '<div class="ai-loading"><span class="spinner"></span><span>' + esc(text || 'AI 선생님이 생각하고 있어요…') + '</span></div>');
  }
  function showSheetError(msg, retry) {
    if (!$('sheetBody')) return;
    sheetRetry = retry || null;
    $('sheetBody').innerHTML = '<div class="ai-error"><div class="ai-error-ic">😥</div><div>' + esc(msg) + '</div>' +
      '<button type="button" class="btn btn-ghost" id="sheetRetryBtn" style="margin-top:12px">🔄 다시 시도</button></div>';
  }
  function runAi(opts) {
    var title = opts.title;
    if (opts.cacheKey && aiCache.has(opts.cacheKey)) {
      openSheet(title, '<div class="ai-reply">' + formatReply(aiCache.get(opts.cacheKey)) + '</div>');
      return;
    }
    showSheetLoading(title, opts.loadingText);
    askReading(opts.payload).then(function (data) {
      var reply = extractReply(data).trim();
      if (!reply) throw new Error('empty reply');
      if (opts.cacheKey) aiCache.set(opts.cacheKey, reply);
      openSheet(title, '<div class="ai-reply">' + formatReply(reply) + '</div>');
    }).catch(function (err) {
      showSheetError(friendlyAiError(err), function () { runAi(opts); });
    });
  }

  var lastSentenceWords = [];
  var lastSentencePassageTitle = '';
  function renderSingleWordSheet(data, passageTitle) {
    var w = data && data.word ? data : { word: '', pos: '', meaning: '' };
    lastSentenceWords = [w];
    lastSentencePassageTitle = passageTitle || '';
    var saved = hasVocabWord(w.word);
    var html = '<div class="word-list">' +
      '<div class="word-item">' +
        '<div class="word-main">' +
          '<div class="word-top"><span class="word-en">' + esc(w.word) + '</span>' +
          (w.pos ? '<span class="word-pos">' + esc(w.pos) + '</span>' : '') + '</div>' +
          '<div class="word-ko">' + esc(w.meaning || '') + '</div>' +
        '</div>' +
        '<div class="word-acts">' +
          '<button type="button" class="word-tts-btn" data-speak-word="' + esc(w.word) + '" aria-label="발음 듣기">🔊</button>' +
          '<button type="button" class="word-save-btn' + (saved ? ' is-saved' : '') + '" data-save-word="0">' +
            (saved ? '✓ 저장됨' : '+ 단어장') + '</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div style="margin-top:12px;display:flex;justify-content:flex-end">' +
      '<button type="button" class="chip-btn" id="openVocabFromSheetBtn">📖 내 단어장 보기 (' + vocabList.length + ')</button>' +
    '</div>';
    openSheet('📝 단어 뜻', html);
  }
  function explainWord(p, word, sentIdx) {
    var sent = currentSentences[sentIdx] || '';
    if (!word) return;
    var cacheKey = 'word:' + p.id + ':' + word.toLowerCase();
    if (aiCache.has(cacheKey)) {
      renderSingleWordSheet(aiCache.get(cacheKey), p.title);
      return;
    }
    showSheetLoading('📝 단어 뜻', '"' + word + '" 뜻을 찾고 있어요…');
    askReading({ mode: 'explain_word', word: word, sentence: sent }).then(function (resp) {
      if (resp && resp.data && typeof resp.data === 'object') {
        aiCache.set(cacheKey, resp.data);
        renderSingleWordSheet(resp.data, p.title);
      } else {
        throw new Error('empty reply');
      }
    }).catch(function (err) {
      showSheetError(friendlyAiError(err), function () { explainWord(p, word, sentIdx); });
    });
  }
  function explainWrong(p, qi) {
    var rec = store.answers[String(p.id)];
    var q = (p.questions || [])[qi];
    if (!rec || !rec.done || !q) return;
    var userChoice = rec.answers ? rec.answers[qi] : null;
    if (userChoice === null || userChoice === undefined) return;
    runAi({
      title: '🤖 AI 오답 코칭',
      payload: {
        mode: 'explain_wrong',
        passageText: stripMarkup(p.text),
        question: q.prompt,
        options: q.options,
        userChoice: userChoice,
        correctIndex: q.answer
      },
      loadingText: '왜 틀렸는지 차근차근 짚어 주고 있어요…',
      cacheKey: 'wrong:' + p.id + ':' + qi + ':' + userChoice
    });
  }

  /* ---------- speech synthesis (학생용) ---------- */
  var speechState = { speaking: false, passageId: null };

  function updateSpeechButtons() {
    var b = $('speakBtn');
    if (!b) return;
    var cur = getCurrentStudentPassage();
    var speaking = !!(speechState.speaking && cur && sameId(speechState.passageId, cur.id));
    b.textContent = speaking ? '⏹ 듣기 멈추기' : '🔊 지문 듣기';
    b.classList.toggle('speaking', speaking);
  }
  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
    speechState.speaking = false;
    speechState.passageId = null;
    updateSpeechButtons();
  }
  function speakPassage(p) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      toast('이 브라우저에서는 지문 듣기를 지원하지 않아요.');
      return;
    }
    var synth = window.speechSynthesis;
    if (speechState.speaking && sameId(speechState.passageId, p.id)) { stopSpeech(); return; }
    try { synth.cancel(); } catch (e) { /* ignore */ }
    var u = new SpeechSynthesisUtterance(speechText(p.text));
    u.lang = 'en-US';
    u.rate = store.prefs.rate === 0.85 ? 0.85 : 1.0;
    try {
      var voices = synth.getVoices() || [];
      var enUS = voices.filter(function (x) { return x.lang === 'en-US' || x.lang === 'en_US'; });
      var v = null;
      for (var i = 0; i < enUS.length; i++) {
        if (/Samantha|Ava|Allison|Alex|Google US English|Aria|Jenny/i.test(enUS[i].name || '')) { v = enUS[i]; break; }
      }
      if (!v && enUS.length) v = enUS[0];
      if (!v) {
        for (var j = 0; j < voices.length; j++) {
          if (voices[j].lang && voices[j].lang.indexOf('en') === 0) { v = voices[j]; break; }
        }
      }
      if (v) u.voice = v;
    } catch (e) { /* ignore */ }
    var pid = p.id;
    u.onend = function () {
      if (sameId(speechState.passageId, pid)) { speechState.speaking = false; speechState.passageId = null; updateSpeechButtons(); }
    };
    u.onerror = function () {
      if (sameId(speechState.passageId, pid)) { speechState.speaking = false; speechState.passageId = null; updateSpeechButtons(); }
    };
    speechState.speaking = true;
    speechState.passageId = pid;
    try { synth.speak(u); } catch (e) {
      speechState.speaking = false;
      speechState.passageId = null;
      toast('지문 듣기를 시작하지 못했어요.');
    }
    updateSpeechButtons();
  }
  function toggleRate() {
    store.prefs.rate = store.prefs.rate === 0.85 ? 1 : 0.85;
    saveStore();
    var p = getCurrentStudentPassage();
    var wasSpeaking = !!(speechState.speaking && p && sameId(speechState.passageId, p.id));
    if (wasSpeaking) stopSpeech();
    var rb = $('rateBtn');
    if (rb) rb.textContent = '속도 ' + (store.prefs.rate === 0.85 ? '0.85x' : '1.0x');
    if (wasSpeaking && p) speakPassage(p);
    toast('듣기 속도: ' + (store.prefs.rate === 0.85 ? '0.85x (천천히)' : '1.0x (보통)'), 1400);
  }
  function toggleFont() {
    store.prefs.fontSize = store.prefs.fontSize === 'large' ? 'normal' : 'large';
    saveStore();
    renderStudent();
  }

  /* ---------- current passage helpers ---------- */
  function getCurrentStudentPassage() {
    var list = todayList();
    if (!list.length) return null;
    for (var i = 0; i < list.length; i++) {
      if (sameId(list[i].id, state.selectedPassageId)) return list[i];
    }
    return list[0];
  }
  function passageDisplayName(p, dayList) {
    if (p.fromNews) {
      var i = dayList.filter(function (x) { return x.fromNews; }).map(function (x) { return String(x.id); }).indexOf(String(p.id));
      return '지문 ' + (i + 1);
    }
    if (p.aiGenerated) {
      var j = dayList.filter(function (x) { return x.aiGenerated; }).map(function (x) { return String(x.id); }).indexOf(String(p.id));
      return '✨ AI 지문 ' + (j + 1);
    }
    return '지문 ' + p.slot;
  }
  function isDone(pid) {
    var rec = store.answers[String(pid)];
    return !!(rec && rec.done);
  }
  /* ---------- daily score record & calendar ---------- */
  function scoreDateKey(p) {
    return (p && p.fromNews && p.date && /^\d{4}-\d{2}-\d{2}$/.test(p.date)) ? p.date : kstTodayStr();
  }
  function recomputeDay(day) {
    var sum = 0, max = 0;
    Object.keys(day.passages).forEach(function (k) {
      sum += Number(day.passages[k].score) || 0;
      max += Number(day.passages[k].total) || 0;
    });
    day.total = sum;
    day.max = max;
    day.updatedAt = new Date().toISOString();
  }
  function recordDailyScore(p, score, total) {
    var d = scoreDateKey(p);
    if (!store.daily || typeof store.daily !== 'object') store.daily = {};
    var day = store.daily[d];
    if (!day || typeof day !== 'object' || !day.passages || typeof day.passages !== 'object') day = { passages: {} };
    day.passages[String(p.id)] = { score: score, total: total, title: p.title || '' };
    recomputeDay(day);
    store.daily[d] = day;
    saveStore();
  }
  function removeDailyScore(p) {
    var d = scoreDateKey(p);
    var day = store.daily ? store.daily[d] : null;
    if (!day || !day.passages) return;
    delete day.passages[String(p.id)];
    if (Object.keys(day.passages).length) {
      recomputeDay(day);
    } else {
      delete store.daily[d];
    }
    saveStore();
  }
  function monthStats(y, m) {
    var days = 0, sum = 0, max = 0;
    var prefix = y + '-' + pad2(m) + '-';
    if (store.daily && typeof store.daily === 'object') {
      Object.keys(store.daily).forEach(function (k) {
        if (k.indexOf(prefix) !== 0) return;
        var rec = store.daily[k];
        if (!rec || !rec.max) return;
        days += 1;
        sum += Number(rec.total) || 0;
        max += Number(rec.max) || 0;
      });
    }
    return { days: days, sum: sum, max: max };
  }
  function renderCalendar() {
    var panel = $('calendarPanel');
    if (!panel) return;
    var btn = $('calToggleBtn');
    if (btn) btn.textContent = state.calOpen ? '📅 학습 달력 닫기' : '📅 학습 달력';
    panel.classList.toggle('hidden', !state.calOpen);
    if (!state.calOpen) { panel.innerHTML = ''; return; }

    var y = state.calY, m = state.calM;
    var todayParts = kstDateParts();
    var isCurrentMonth = (y === todayParts.y && m === todayParts.m);
    var isFutureBlocked = (y > todayParts.y || (y === todayParts.y && m > todayParts.m));
    var first = new Date(Date.UTC(y, m - 1, 1));
    var startDow = first.getUTCDay();
    var daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
    var todayStr = kstTodayStr();
    var stats = monthStats(y, m);

    var html = '';
    html += '<div class="cal-head">' +
      '<button type="button" class="cal-nav" id="calPrevBtn" aria-label="이전 달">‹</button>' +
      '<div class="cal-title">📅 ' + y + '년 ' + m + '월 학습 달력</div>' +
      '<button type="button" class="cal-nav" id="calNextBtn" aria-label="다음 달"' + (isCurrentMonth || isFutureBlocked ? ' disabled' : '') + '>›</button>' +
      '</div>';
    html += '<div class="cal-sum">' + (stats.days
      ? '이번 달 학습 <b>' + stats.days + '일</b> · 총점 <b>' + stats.sum + ' / ' + stats.max + '</b>점'
      : '이번 달에는 아직 기록이 없어요. 지문을 풀고 채점하면 날짜별 점수가 여기에 표시돼요.') + '</div>';
    html += '<div class="cal-grid">';
    var dows = ['일', '월', '화', '수', '목', '금', '토'];
    for (var w = 0; w < 7; w++) {
      html += '<div class="cal-dow' + (w === 0 ? ' sun' : (w === 6 ? ' sat' : '')) + '">' + dows[w] + '</div>';
    }
    for (var e = 0; e < startDow; e++) html += '<div class="cal-cell empty"></div>';
    for (var d = 1; d <= daysInMonth; d++) {
      var ds = y + '-' + pad2(m) + '-' + pad2(d);
      var rec = store.daily ? store.daily[ds] : null;
      var cls = 'cal-cell';
      if (ds === todayStr) cls += ' today';
      if (rec && rec.max) {
        cls += ' has-score';
        cls += (rec.total === rec.max) ? ' perfect' : ((rec.total / rec.max >= 0.6) ? ' mid' : ' low');
      }
      html += '<div class="' + cls + '"><div class="cal-day">' + d + '</div>';
      if (rec && rec.max) {
        var keys = Object.keys(rec.passages || {});
        var per = keys.map(function (k) { return rec.passages[k].score; }).join('·');
        html += '<div class="cal-score">' + rec.total + '/' + rec.max + '</div>';
        if (per) html += '<div class="cal-per">' + esc(per) + '</div>';
      }
      html += '</div>';
    }
    html += '</div>';
    html += '<div class="cal-legend"><span class="lg perfect"></span>만점 <span class="lg mid"></span>60% 이상 <span class="lg low"></span>60% 미만 · 칸 아래 숫자는 지문별 점수</div>';
    panel.innerHTML = html;
  }

  function passagePillHtml(p) {
    if (p.fromNews) return '<span class="pill ai-pill">📰 뉴스 지문</span>';
    if (p.aiGenerated) return '<span class="pill ai-pill">✨ AI 생성</span>';
    return '<span class="pill">📚 예비 지문</span>';
  }

  /* ---------- banners / today line ---------- */
  function buildNewsBanner() {
    var el = $('newsBanner');
    if (!el) return;
    var html = '';
    if (news.error) {
      html = '<div><b>📰 ' + esc(news.error) + '</b> ' +
        (usingFallback ? '지금은 예비 지문을 보여 주고 있어요.' : '잠시 후 다시 시도해 주세요.') + '</div>' +
        '<button type="button" id="newsRetryBtn">🔄 다시 시도</button>';
    }
    if (html) {
      el.innerHTML = html;
      el.classList.remove('hidden');
    } else {
      el.innerHTML = '';
      el.classList.add('hidden');
    }
  }

  function buildTodayLine() {
    var infos = [];
    var list = todayList();
    var info = dateStrInfo(effectiveTodayDate());
    var doneCount = 0;
    list.forEach(function (p) { if (isDone(p.id)) doneCount++; });
    var badge;
    if (news.passages.length) badge = '<span class="badge-now">📰 오늘의 뉴스 지문</span>';
    else if (usingFallback) badge = '<span class="badge-now badge-review">예비 지문 · 오늘</span>';
    else badge = '<span class="badge-now">📰 오늘의 최신 뉴스</span>';
    var dateTxt = info.y + '년 ' + info.m + '월 ' + info.d + '일 (' + info.wd + ')';
    if (!list.length) {
      infos.push('<span>' + dateTxt + '</span> ' + badge + ' <span>· 최신 뉴스로 지문을 준비하고 있어요</span>');
    } else {
      infos.push('<span>' + dateTxt + '</span> ' + badge + ' <span>· ' + list.length + '지문 중 ' + doneCount + '개 완료</span>');
    }
    var html = infos[0];
    ['todayLine', 'todayLineParent'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.innerHTML = html;
    });
  }

  /* ---------- student render ---------- */
  function studentPassageHtml(p, dayList) {
    var wc = countWords(p.text);
    var rec = store.answers[String(p.id)];
    var graded = !!(rec && rec.done);
    var qs = p.questions || [];
    var answers = graded ? (rec.answers || []) : (state.draft[String(p.id)] || makeDraft(qs.length));
    var name = passageDisplayName(p, dayList);
    var fsClass = store.prefs.fontSize === 'large' ? ' fs-large' : '';
    var textHtml = renderPassageTextHtml(p.text, true);
    var rate = store.prefs.rate === 0.85 ? '0.85x' : '1.0x';
    var total = qs.length;
    var html = '';

    html += '<section class="card reading-card">';
    html += '<div class="meta-row"><span class="pill">' + esc(name) + '</span><span class="pill">' + esc(p.topic || '') + '</span><span class="pill">' + esc(p.level || '') + '</span><span class="pill">' + wc + '단어</span>' + passagePillHtml(p) + '</div>';
    html += '<h1 class="p-title">' + esc(p.title || '') + '</h1>';
    if (p.titleKo) html += '<div class="p-title-ko">' + esc(p.titleKo) + '</div>';
    html += '<div class="ctl-row">';
    html += '<button type="button" class="ctl-btn" id="speakBtn">🔊 지문 듣기</button>';
    html += '<button type="button" class="ctl-btn" id="rateBtn">속도 ' + rate + '</button>';
    html += '<button type="button" class="ctl-btn" id="fontToggleBtn">' + (store.prefs.fontSize === 'large' ? '🔤 글자 크게 ✓' : '🔤 글자 크게') + '</button>';
    html += '</div>';
    html += '<div class="p-text' + fsClass + '" id="passageText" lang="en">' + textHtml + '</div>';
    html += '</section>';

    /* quiz */
    html += '<section class="card quiz-card" style="margin-top:10px">';
    html += '<div class="card-title">확인 문제 <span style="color:var(--muted);font-weight:700;font-size:12.5px">' + total + '문항 · ' + total + '점 만점</span></div>';
    var answered = 0;
    qs.forEach(function (q, i) { if (answers[i] !== null && answers[i] !== undefined) answered++; });
    qs.forEach(function (q, qi) {
      var sel = answers[qi];
      var ok = graded && sel === q.answer;
      html += '<div class="q-block" data-q="' + qi + '">';
      html += '<div class="q-head"><span class="q-no">Q' + (qi + 1) + '</span><span class="q-type">' + esc(typeLabel(q.type)) + '</span></div>';
      html += '<div class="q-prompt">' + esc(q.prompt || '') + '</div>';
      html += '<div class="q-opts">';
      (q.options || []).forEach(function (opt, oi) {
        var cls = 'q-opt';
        if (graded) {
          if (oi === q.answer) cls += ' is-correct';
          if (sel === oi && sel !== q.answer) cls += ' is-wrong';
        } else if (sel === oi) {
          cls += ' is-selected';
        }
        var mark = '';
        if (graded && oi === q.answer) mark = '<span class="opt-mark ok">✓</span>';
        else if (graded && sel === oi && sel !== q.answer) mark = '<span class="opt-mark bad">✗</span>';
        html += '<button type="button" class="' + cls + '" data-q="' + qi + '" data-o="' + oi + '"' + (graded ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + 'ABCD'.charAt(oi) + '</span>' +
          '<span class="opt-text">' + esc(opt) + '</span>' + mark + '</button>';
      });
      html += '</div>';
      if (graded) {
        html += '<div class="q-feedback ' + (ok ? 'ok' : 'bad') + '">';
        html += '<div class="fb-head">' + (ok ? '✅ 정답이에요!' : '❌ 아쉬워요. 정답은 ' + 'ABCD'.charAt(q.answer) + '번이에요.') + '</div>';
        if (q.explanation) html += '<div class="fb-explain">' + esc(q.explanation) + '</div>';
        if (!ok) html += '<button type="button" class="ai-coach-btn" data-q="' + qi + '">🤖 왜 틀렸는지 AI에게 물어보기</button>';
        html += '</div>';
      }
      html += '</div>';
    });
    html += '<div class="grade-bar">';
    if (graded) {
      var score = rec.score !== null && rec.score !== undefined ? rec.score : 0;
      var msg;
      if (score === total) msg = '모두 맞혔어요! 완벽해요 🎉';
      else if (score >= total - 1) msg = '거의 다 맞혔어요! 틀린 문항은 AI에게 물어보세요 💪';
      else if (score >= Math.ceil(total / 2)) msg = '절반 이상 맞혔어요! 틀린 문항을 AI 선생님과 함께 짚어 봐요 📖';
      else msg = '틀린 문항을 AI 선생님과 함께 하나씩 짚어 봐요 📖';
      html += '<div class="score-box' + (score === total ? ' allok' : '') + '"><div class="score-big">' + score + ' / ' + total + '점</div><div class="score-msg">' + msg + '</div><button type="button" class="btn btn-ghost" id="retryBtn">🔄 다시 풀기</button></div>';
    } else {
      var allSel = total > 0 && answered === total;
      html += '<button type="button" class="btn btn-primary" id="gradeBtn"' + (allSel ? '' : ' disabled') + '>채점하기</button>';
      html += '<div class="grade-hint" id="gradeHint">' + answered + ' / ' + total + ' 문항 선택됨' + (allSel ? ' · 채점 버튼을 눌러요!' : '') + '</div>';
    }
    html += '</div>';
    html += '</section>';

    /* one-line summary practice */
    var sumRec = store.summaries[String(p.id)];
    var draftKey = String(p.id);
    var sumText = Object.prototype.hasOwnProperty.call(state.summaryDraft, draftKey)
      ? state.summaryDraft[draftKey]
      : (sumRec && sumRec.text ? sumRec.text : '');
    html += '<section class="card summary-card" style="margin-top:10px">';
    html += '<div class="card-title">✍️ 한 줄 요약 연습</div>';
    html += '<div class="hint">이 글을 한 문장으로 요약해 보세요(한국어 또는 영어). AI 선생님이 첨삭해 줘요.</div>';
    html += '<textarea id="summaryInput" class="textarea" rows="2" placeholder="예: Bees pollinate flowers, so they help us grow much of our food.">' + esc(sumText) + '</textarea>';
    html += '<button type="button" class="btn btn-ai" id="summaryBtn">✨ AI 첨삭 받기</button>';
    html += '<div id="summaryFeedback" class="sum-feedback' + (sumRec && sumRec.feedback ? '' : ' hidden') + '">' +
      (sumRec && sumRec.feedback ? '<div class="ai-reply">' + formatReply(sumRec.feedback) + '</div>' : '') + '</div>';
    html += '</section>';
    return html;
  }

  function renderVocab() {
    var panel = $('vocabPanel');
    var btn = $('vocabToggleBtn');
    if (btn) btn.textContent = (state.vocabOpen ? '📖 단어장 닫기' : '📖 단어장') + (vocabList.length ? ' (' + vocabList.length + ')' : '');
    if (!panel) return;
    panel.classList.toggle('hidden', !state.vocabOpen);
    if (!state.vocabOpen) { panel.innerHTML = ''; return; }

    var html = '<div class="vocab-head"><div class="card-title" style="margin:0">📖 내 단어장 (' + vocabList.length + '개)</div>';
    if (vocabList.length) {
      html += '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
        (vtest.active
          ? '<button type="button" class="chip-btn" id="vtestStopBtn">← 단어장 목록</button>'
          : '<button type="button" class="chip-btn" id="vtestStartBtn" style="border-color:var(--accent);color:var(--accent);font-weight:800">🎯 단어 테스트</button>') +
        '<button type="button" class="chip-btn" id="vocabClearBtn">🗑️ 전체 비우기</button></div>';
    }
    html += '</div>';
    if (vtest.active && vocabList.length) {
      if (vtest.done) {
        var total = vtest.items.length;
        html += '<div class="vtest-box">' +
          '<div class="vtest-prompt">🎉 테스트 완료! ' + vtest.ok + ' / ' + total + '점</div>' +
          '<div class="vtest-actions">' +
            (vtest.wrong.length ? '<button type="button" class="btn btn-primary" id="vtestRetryWrongBtn">🔄 틀린 단어만 다시 (' + vtest.wrong.length + '개)</button>' : '') +
            '<button type="button" class="btn btn-ghost" id="vtestStartBtn">🔁 전체 다시 테스트</button>' +
          '</div></div>';
      } else {
        var cur = vtest.items[vtest.idx];
        var isEn = cur.dir === 'en2ko';
        html += '<div class="vtest-box">' +
          '<div class="vtest-top"><span>' + (isEn ? '🇺🇸 영어 → 한국어' : '🇰🇷 한국어 → 영어') + '</span>' +
          '<span>' + (vtest.idx + 1) + ' / ' + vtest.items.length + '</span></div>' +
          '<div class="vtest-prompt">' + esc(isEn ? cur.word : cur.meaning) + '</div>' +
          '<div class="vtest-sub">' +
            '<button type="button" class="word-tts-btn" id="vtestSpeakPromptBtn">🔊 문제 다시 듣기</button> ' +
            '<button type="button" class="word-tts-btn" data-speak-word="' + esc(cur.word) + '">🔊 영어 발음 듣기</button>' +
          '</div>';
        if (!vtest.revealed) {
          html += '<input type="text" id="vtestInput" class="tutor-ask-input" style="width:100%;box-sizing:border-box" placeholder="' + (isEn ? '한국어 뜻을 적어 보세요 (바로 정답 보기 가능)' : '영어 단어를 적어 보세요') + '" value="' + esc(vtest.input) + '">' +
            '<div class="vtest-actions">' +
              '<button type="button" class="btn btn-primary" id="vtestRevealBtn">👀 정답 확인</button>' +
            '</div>';
        } else {
          html += '<div class="vtest-ans">' +
            '<div class="vtest-ans-main">' + esc(isEn ? cur.meaning : cur.word) + '</div>' +
            '<div class="vtest-ans-sub">' + esc(cur.word) + (cur.pos ? ' · ' + esc(cur.pos) : '') + ' · ' + esc(cur.meaning) + '</div>' +
          '</div>' +
          '<div class="vtest-actions">' +
            '<button type="button" class="btn btn-primary" id="vtestOkBtn">⭕ 맞혔어요</button>' +
            '<button type="button" class="btn btn-ghost" id="vtestWrongBtn">❌ 헷갈려요</button>' +
          '</div>';
        }
        html += '</div>';
      }
      panel.innerHTML = html;
      return;
    }
    if (!vocabList.length) {
      html += '<div class="vocab-empty">아직 저장된 단어가 없어요.<br>지문에서 모르는 단어를 누르고 <b>+ 단어장</b>을 눌러 모아 보세요!</div>';
    } else {
      html += '<div class="word-list">';
      vocabList.forEach(function (w, i) {
        html += '<div class="word-item">' +
          '<div class="word-main">' +
            '<div class="word-top"><span class="word-en">' + esc(w.word) + '</span>' +
            (w.pos ? '<span class="word-pos">' + esc(w.pos) + '</span>' : '') + '</div>' +
            '<div class="word-ko">' + esc(w.meaning || '') + '</div>' +
            (w.passageTitle ? '<div class="vocab-meta">' + esc(w.passageTitle) + (w.savedAt ? ' · ' + esc(w.savedAt) : '') + '</div>' : '') +
          '</div>' +
          '<div class="word-acts">' +
            '<button type="button" class="word-tts-btn" data-speak-word="' + esc(w.word) + '" aria-label="발음 듣기">🔊</button>' +
            '<button type="button" class="word-del-btn" data-del-vocab="' + i + '" aria-label="삭제">✕</button>' +
          '</div>' +
        '</div>';
      });
      html += '</div>';
    }
    panel.innerHTML = html;
  }

  function renderStudent() {
    var el;
    if ((el = $('fontBtn'))) el.textContent = store.prefs.fontSize === 'large' ? '🔤 글자 크게 ✓' : '🔤 글자 보통';
    buildTodayLine();
    renderCalendar();
    renderVocab();

    var list = todayList();
    var tabsEl = $('passageTabs');
    var areaEl = $('passageArea');
    if (!tabsEl || !areaEl) return;

    if (!list.length) {
      if (news.loading || (!news.error && !news.passages.length)) {
        tabsEl.innerHTML = '';
        areaEl.innerHTML = '<section class="card loading-card">' +
          '<span class="spinner"></span>' +
          '<div class="loading-title">📰 오늘의 최신 뉴스로 새 영어 지문을 만들고 있어요...</div>' +
          '<div class="loading-sub">처음 한 번은 5~10초 정도 걸릴 수 있어요. 잠시만 기다려 주세요.</div>' +
          '</section>';
      } else {
        tabsEl.innerHTML = '';
        areaEl.innerHTML = '<div class="card parent-empty">오늘의 지문이 아직 없어요. 잠시 후 다시 시도해 주세요.</div>';
      }
      return;
    }

    var cur = getCurrentStudentPassage();
    state.selectedPassageId = cur.id;

    tabsEl.innerHTML = list.map(function (p) {
      var active = sameId(p.id, cur.id);
      var done = isDone(p.id);
      var name = passageDisplayName(p, list);
      return '<button type="button" class="ptab' + (active ? ' active' : '') + (p.aiGenerated ? ' ai-tab' : '') + '" data-pid="' + esc(String(p.id)) + '">' +
        '<span class="ptab-name">' + esc(name) + (done ? ' <span aria-label="풀이 완료">✅</span>' : '') + '</span>' +
        '<span class="ptab-title">' + esc(p.title || '') + '</span></button>';
    }).join('');

    areaEl.innerHTML = studentPassageHtml(cur, list);
    updateSpeechButtons();
  }

  /* ---------- quiz handlers ---------- */
  function ensureDraft(key, n) {
    var d = state.draft[key];
    if (!d || !Array.isArray(d) || d.length !== n) {
      var fresh = makeDraft(n);
      if (d && Array.isArray(d)) {
        for (var i = 0; i < Math.min(n, d.length); i++) fresh[i] = d[i];
      }
      state.draft[key] = fresh;
      return fresh;
    }
    return d;
  }
  function onOptionClick(qi, oi) {
    var p = getCurrentStudentPassage();
    if (!p || isDone(p.id)) return;
    var key = String(p.id);
    var qs = p.questions || [];
    var draft = ensureDraft(key, qs.length);
    draft[qi] = oi;
    renderStudent();
  }
  function onGradeClick() {
    var p = getCurrentStudentPassage();
    if (!p) return;
    var key = String(p.id);
    var qs = p.questions || [];
    var draft = state.draft[key] || makeDraft(qs.length);
    var answers = [];
    for (var i = 0; i < qs.length; i++) {
      if (draft[i] === null || draft[i] === undefined) {
        toast(qs.length + '문항 모두 선택하면 채점할 수 있어요.');
        return;
      }
      answers.push(draft[i]);
    }
    var score = 0;
    qs.forEach(function (q, i) { if (answers[i] === q.answer) score++; });
    store.answers[key] = { answers: answers, score: score, done: true, at: new Date().toISOString() };
    saveStore();
    recordDailyScore(p, score, qs.length);
    state.draft[key] = answers.slice();
    renderStudent();
    toast('📅 오늘 ' + score + '/' + qs.length + '점이 학습 달력에 기록됐어요.', 2000);
    var sb = document.querySelector('.score-box');
    if (sb && sb.scrollIntoView) { try { sb.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } }
  }
  function onRetryClick() {
    var p = getCurrentStudentPassage();
    if (!p) return;
    var key = String(p.id);
    delete store.answers[key];
    delete state.draft[key];
    saveStore();
    removeDailyScore(p);
    renderStudent();
  }
  function onSummaryClick() {
    var p = getCurrentStudentPassage();
    if (!p) return;
    var ta = $('summaryInput');
    var btn = $('summaryBtn');
    var box = $('summaryFeedback');
    var text = ta ? ta.value.trim() : '';
    if (text.length < 2) {
      toast('한 줄 요약을 먼저 적어 주세요.');
      if (ta) ta.focus();
      return;
    }
    state.summaryDraft[String(p.id)] = ta.value;
    if (btn) { btn.disabled = true; btn.textContent = 'AI 선생님이 첨삭하고 있어요…'; }
    if (box) {
      box.classList.remove('hidden');
      box.innerHTML = '<div class="sum-loading"><span class="spinner"></span><span>AI가 요약을 읽고 첨삭을 쓰고 있어요…</span></div>';
    }
    askReading({ mode: 'summary_feedback', passageText: stripMarkup(p.text), userSummary: text }).then(function (data) {
      var reply = extractReply(data).trim();
      if (!reply) throw new Error('empty reply');
      store.summaries[String(p.id)] = { text: text, feedback: reply, at: new Date().toISOString() };
      saveStore();
      if (box) box.innerHTML = '<div class="ai-reply">' + formatReply(reply) + '</div>';
    }).catch(function (err) {
      var msg = friendlyAiError(err);
      if (box) {
        box.classList.remove('hidden');
        box.innerHTML = '<div class="ai-error" style="padding:6px 2px"><div>😥 ' + esc(msg) + '</div>' +
          '<div style="margin-top:8px"><button type="button" class="chip-btn" id="summaryRetryBtn">🔄 다시 시도</button></div></div>';
      }
    }).then(function () {
      var b2 = $('summaryBtn');
      if (b2) { b2.disabled = false; b2.textContent = '✨ AI 첨삭 받기'; }
    });
  }

  /* ---------- AI generate (new passage, 오늘 탭에 추가) ---------- */
  var GEN_TOPICS = [
    { value: '__custom__', label: '✏️ 직접 입력' },
    { value: '과학·우주', label: '과학·우주' },
    { value: '환경·자연', label: '환경·자연' },
    { value: '동물', label: '동물' },
    { value: '역사·인물', label: '역사·인물' },
    { value: '세계 문화', label: '세계 문화' },
    { value: '기술·AI', label: '기술·AI' },
    { value: '스포츠', label: '스포츠' },
    { value: '음식·요리', label: '음식·요리' },
    { value: '일상·학교생활', label: '일상·학교생활' },
    { value: '재미있는 짧은 이야기', label: '재미있는 짧은 이야기' }
  ];
  var genLevel = 'A2';
  var genBusy = false;

  function initGenModal() {
    var sel = $('genTopicSelect');
    if (!sel) return;
    sel.innerHTML = GEN_TOPICS.map(function (t) {
      return '<option value="' + esc(t.value) + '">' + esc(t.label) + '</option>';
    }).join('');
    sel.value = '__custom__';
    sel.addEventListener('change', function () {
      $('genTopicInput').classList.toggle('hidden', sel.value !== '__custom__');
    });
    var chips = document.querySelectorAll('#genLevelSeg .chip');
    for (var i = 0; i < chips.length; i++) {
      (function (c) {
        c.addEventListener('click', function () {
          genLevel = c.getAttribute('data-level') || 'A2';
          for (var j = 0; j < chips.length; j++) chips[j].classList.toggle('active', chips[j] === c);
        });
      })(chips[i]);
    }
  }
  function openGenModal() {
    if (genBusy || !$('genOverlay')) return;
    $('genError').classList.add('hidden');
    $('genTopicSelect').value = '__custom__';
    $('genTopicInput').classList.remove('hidden');
    $('genTopicInput').value = '';
    $('genOverlay').classList.remove('hidden');
    setTimeout(function () { try { $('genTopicInput').focus(); } catch (e) { /* ignore */ } }, 60);
  }
  function closeGenModal() {
    if (genBusy || !$('genOverlay')) return;
    $('genOverlay').classList.add('hidden');
  }
  function setGenBusy(b) {
    genBusy = b;
    $('genOkBtn').disabled = b;
    $('genCancelBtn').disabled = b;
    $('genLoading').classList.toggle('hidden', !b);
    $('genOkBtn').textContent = b ? 'AI가 지문을 쓰는 중…' : '지문 만들기';
  }
  function submitGen() {
    if (genBusy) return;
    var sel = $('genTopicSelect');
    var topic = sel.value === '__custom__' ? $('genTopicInput').value.trim() : sel.value;
    var errEl = $('genError');
    if (!topic) {
      errEl.textContent = '주제를 입력하거나 목록에서 골라 주세요.';
      errEl.classList.remove('hidden');
      try { $('genTopicInput').focus(); } catch (e) { /* ignore */ }
      return;
    }
    errEl.classList.add('hidden');
    setGenBusy(true);
    askReading({ mode: 'generate_passage', topic: topic, level: genLevel }).then(function (data) {
      var rawPassage = data ? data.passage : null;
      if (rawPassage === null || rawPassage === undefined) throw new Error('no passage');
      var p = normalizeAiPassage(rawPassage, topic, genLevel);
      var targetDate = usingFallback ? kstTodayStr() : effectiveTodayDate();
      p.date = targetDate;
      p.day = state.time.todayDay;
      aiPassages.push(p);
      saveAiPassages();
      state.selectedPassageId = p.id;
      state.draft[String(p.id)] = makeDraft(p.questions.length);
      setGenBusy(false);
      closeGenModal();
      if (state.view !== 'student') state.view = 'student';
      renderAll();
      toast('✨ AI 새 지문이 도착했어요! 지문 탭에서 확인하세요.', 2800);
      try { $('passageTabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* ignore */ }
    }).catch(function (err) {
      setGenBusy(false);
      var msg = friendlyAiError(err);
      if (err && /empty|no passage|bad passage|JSON/i.test(String(err.message || ''))) {
        msg = 'AI가 지문 형식을 맞추지 못했어요. 다시 한 번 만들어 볼까요?';
      }
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    });
  }

  var parentSentenceMap = {};
  function renderParentPassageTextHtml(p) {
    var paras = String(p.text || '').split(/\n\n/);
    var flat = [];
    var html = '';
    paras.forEach(function (para) {
      var sents = splitSentences(para);
      var inner = '';
      sents.forEach(function (raw) {
        var idx = flat.length;
        flat.push(stripMarkup(raw).trim());
        inner += '<span class="p-sent" role="button" tabindex="0" data-p-id="' + esc(String(p.id)) + '" data-p-sent="' + idx + '">' + markupToHtml(raw) + '</span> ';
      });
      html += '<p>' + inner.trim() + '</p>';
    });
    parentSentenceMap[String(p.id)] = flat;
    return html;
  }
  var TUTOR_TERMS = [
    '간접의문문', '간접 의문문', '현재완료', '과거완료', '수동태', '관계대명사', '관계부사',
    'to부정사', '동명사', '분사구문', '현재분사', '과거분사', '가정법', '비교급', '최상급',
    '사역동사', '지각동사', '감각동사', '조동사', '병렬구조', '강조구문', '도치', '5형식', '4형식'
  ];
  var tutorCtx = { title: '', reply: '', sentence: '', passageText: '', pId: '' };
  function extractTutorTerms(text) {
    var src = String(text || '');
    var out = [];
    var seen = {};
    TUTOR_TERMS.forEach(function (term) {
      var norm = term.replace(/\s+/g, '');
      if (src.indexOf(term) !== -1 && !seen[norm]) {
        seen[norm] = true;
        out.push(term);
      }
    });
    return out.slice(0, 6);
  }
  function linkifyTutorGrammar(html) {
    var marker = '핵심 문법';
    var idx = html.indexOf(marker);
    if (idx === -1) return html;
    var before = html.slice(0, idx + marker.length);
    var after = html.slice(idx + marker.length);
    after = after.replace(/<strong>([^<]+)<\/strong>/g, function (_, inner) {
      var clean = inner.replace(/[:：]\s*$/, '').trim();
      if (!clean) return '<strong>' + inner + '</strong>';
      return '<button type="button" class="tutor-inline-link" data-tutor-term="' + clean + '">' + clean + ' ↗</button>';
    });
    return before + after;
  }
  function renderTutorSheet(title, reply, isFollowup) {
    var terms = extractTutorTerms(reply);
    var html = '';
    if (isFollowup && tutorCtx.reply) {
      html += '<div style="margin-bottom:10px"><button type="button" class="chip-btn" id="tutorBackBtn">← 원래 문장 해설로</button></div>';
    }
    if (!isFollowup && tutorCtx.sentence) {
      html += '<div class="tutor-sentence-box">' + esc(tutorCtx.sentence) + '</div>';
    }
    var formatted = formatReply(reply);
    if (!isFollowup) formatted = linkifyTutorGrammar(formatted);
    html += '<div class="ai-reply">' + formatted + '</div>';
    html += '<div class="tutor-follow">' +
      '<div class="tutor-follow-title">🔍 더 궁금한 문법이나 표현이 있나요?</div>';
    if (terms.length) {
      html += '<div class="tutor-chips">';
      terms.forEach(function (term) {
        html += '<button type="button" class="tutor-chip" data-tutor-term="' + esc(term) + '">' + esc(term) + ' 자세히 →</button>';
      });
      html += '</div>';
    }
    html += '<div class="tutor-ask-row">' +
      '<input type="text" id="tutorAskInput" class="tutor-ask-input" placeholder="예: 간접의문문이 뭐예요?" maxlength="120">' +
      '<button type="button" class="btn btn-primary tutor-ask-btn" id="tutorAskBtn">물어보기</button>' +
      '</div></div>';
    openSheet(title, html);
  }
  function askTutorFollowup(topic) {
    var q = String(topic || '').trim();
    if (!q) return;
    var cacheKey = 'tfollow:' + tutorCtx.pId + ':' + q;
    if (aiCache.has(cacheKey)) {
      renderTutorSheet('🔍 ' + q, aiCache.get(cacheKey), true);
      return;
    }
    showSheetLoading('🔍 ' + q, '"' + q + '" 설명을 정리하고 있어요…');
    askReading({
      mode: 'ask_tutor_followup',
      topic: q,
      sentence: tutorCtx.sentence,
      passageText: tutorCtx.passageText
    }).then(function (data) {
      var reply = extractReply(data).trim();
      if (!reply) throw new Error('empty reply');
      aiCache.set(cacheKey, reply);
      renderTutorSheet('🔍 ' + q, reply, true);
    }).catch(function (err) {
      showSheetError(friendlyAiError(err), function () { askTutorFollowup(q); });
    });
  }
  function explainParentSentence(p, idx) {
    var list = parentSentenceMap[String(p.id)] || [];
    var sent = list[idx];
    if (!sent) return;
    var cacheKey = 'psent:' + p.id + ':' + idx;
    var pText = stripMarkup(p.text);
    tutorCtx = { title: '🤖 AI 튜터 · 문장 지도 해설', reply: '', sentence: sent, passageText: pText, pId: String(p.id) };
    if (aiCache.has(cacheKey)) {
      tutorCtx.reply = aiCache.get(cacheKey);
      renderTutorSheet(tutorCtx.title, tutorCtx.reply, false);
      return;
    }
    showSheetLoading(tutorCtx.title, '끊어 읽기·핵심 단어·문법 포인트를 정리하고 있어요…');
    askReading({ mode: 'explain_parent_sentence', sentence: sent, passageText: pText }).then(function (data) {
      var reply = extractReply(data).trim();
      if (!reply) throw new Error('empty reply');
      aiCache.set(cacheKey, reply);
      tutorCtx.reply = reply;
      renderTutorSheet(tutorCtx.title, reply, false);
    }).catch(function (err) {
      showSheetError(friendlyAiError(err), function () { explainParentSentence(p, idx); });
    });
  }

  /* ---------- parent render ---------- */
  function passageParentDetailHtml(p, name) {
    var wc = countWords(p.text);
    var rec = store.answers[String(p.id)];
    var qs = p.questions || [];
    var h = '<article class="p-detail">';

    h += '<div class="pd-head"><div class="meta-row"><span class="pill">' + esc(name) + '</span><span class="pill">' + esc(p.topic || '') + '</span><span class="pill">' + esc(p.level || '') + '</span><span class="pill">' + wc + '단어</span>' + passagePillHtml(p) + '</div>';
    h += '<div class="pd-title">' + esc(p.title || '') + '</div>';
    if (p.titleKo) h += '<div class="pd-title-ko">' + esc(p.titleKo) + '</div>';
    h += '</div>';

    /* English passage with clickable sentences for AI tutor */
    h += '<div class="pd-sec"><div class="pd-sec-title">📖 영어 지문 <span style="font-size:12px;font-weight:600;color:var(--muted)">(문장을 누르면 AI 튜터가 떠요)</span></div>';
    h += '<div class="passage-body">' + renderParentPassageTextHtml(p) + '</div>';
    h += '</div>';

    /* questions */
    h += '<div class="pd-sec"><div class="pd-sec-title">✏️ 문항별 정답 · 단서 · 지도 팁 (' + qs.length + '문항)</div>';
    if (qs.length) {
      var ua2 = rec && rec.done && rec.answers ? rec.answers : null;
      qs.forEach(function (q, i) {
        h += '<div class="pq"><div class="pq-head"><span>Q' + (i + 1) + '</span><span class="q-type">' + esc(typeLabel(q.type)) + '</span></div>';
        h += '<div class="pq-prompt">' + esc(q.prompt || '') + '</div>';
        (q.options || []).forEach(function (opt, oi) {
          var cls = 'pq-opt';
          var mark = '';
          var note = '';
          if (oi === q.answer) { cls += ' correct'; mark = '✓ '; }
          if (ua2 && ua2[i] === oi) {
            note = oi === q.answer ? ' (학생 정답)' : ' (학생 선택)';
            if (oi !== q.answer) { cls += ' student-wrong'; mark = '✗ '; }
          }
          h += '<div class="' + cls + '">' + mark + 'ABCD'.charAt(oi) + '. ' + esc(opt) + note + '</div>';
        });
        h += '<div class="pq-meta"><span class="pq-meta-label">정답</span>' + 'ABCD'.charAt(q.answer) + '. ' + esc((q.options && q.options[q.answer]) || '') + '</div>';
        if (q.evidence) h += '<div class="pq-meta"><span class="pq-meta-label">단서 문장</span><div class="pq-evidence">“' + esc(q.evidence) + '”</div></div>';
        if (q.explanation) h += '<div class="pq-meta"><span class="pq-meta-label">해설</span>' + esc(q.explanation) + '</div>';
        if (q.tip) h += '<div class="pq-meta"><span class="pq-meta-label">오답 지도 팁</span><div class="pq-tip">' + esc(q.tip) + '</div></div>';
        h += '</div>';
      });
    } else {
      h += '<div class="pstatus empty">문항이 없어요.</div>';
    }
    h += '</div>';

    /* student status */
    h += '<div class="pd-sec"><div class="pd-sec-title">📊 학생 풀이 현황</div>';
    if (rec && rec.done) {
      var total = qs.length;
      var score = rec.score !== null && rec.score !== undefined ? rec.score : 0;
      h += '<div class="pstatus' + (score === total ? ' allok' : '') + '">';
      h += '<div class="pstatus-score">' + score + ' / ' + total + '점 <span class="pstatus-when">' + esc(fmtShortTime(rec.at)) + ' 풀이</span></div>';
      qs.forEach(function (q, i) {
        var ua = rec.answers ? rec.answers[i] : null;
        var ok = ua === q.answer;
        var uTxt = (ua !== null && ua !== undefined && q.options && q.options[ua] !== null && q.options[ua] !== undefined) ? q.options[ua] : '—';
        var aTxt = (q.options && q.options[q.answer] !== null && q.options[q.answer] !== undefined) ? q.options[q.answer] : '';
        h += '<div class="pst-row"><span class="pst-no">' + (i + 1) + '번</span> <span class="' + (ok ? 'ok-t' : 'bad-t') + '">' + (ok ? '✅ 정답' : '❌ 오답') + '</span>' +
          '<span class="pst-detail">학생 선택: ' + esc(uTxt) + ' ｜ 정답: ' + esc(aTxt) + '</span></div>';
      });
      h += '</div>';
    } else {
      h += '<div class="pstatus empty">아직 이 지문을 풀지 않았어요.</div>';
    }
    var sumRec = store.summaries[String(p.id)];
    if (sumRec && sumRec.text) {
      h += '<div class="psum-box"><b>✍️ 학생 한 줄 요약' + (sumRec.feedback ? ' · AI 첨삭 있음' : '') + '</b>' + esc(sumRec.text) + '</div>';
    }
    h += '</div>';

    /* collapsible reference: full translation, vocab, grammar */
    h += '<div class="pd-sec"><details><summary style="cursor:pointer;font-weight:800;font-size:14px;color:var(--muted)">📂 전체 해석 · 단어 · 문법 모아보기 (필요할 때 펼치기)</summary>';
    h += '<div style="margin-top:10px"><div class="pd-sec-title">📝 전체 한국어 해석</div>';
    if (p.translation) {
      String(p.translation).split(/\n\n/).forEach(function (t) {
        h += '<p class="trans-p">' + esc(t).replace(/\n/g, '<br>') + '</p>';
      });
    } else {
      h += '<div class="pstatus empty">해석이 제공되지 않았어요.</div>';
    }
    h += '</div>';
    h += '<div style="margin-top:12px"><div class="pd-sec-title">📚 핵심 단어 · 숙어</div>';
    if (p.vocab && p.vocab.length) {
      p.vocab.forEach(function (v) {
        h += '<div class="voc-item"><div class="voc-head"><span class="voc-word">' + esc(v.word || '') + '</span>' +
          '<span class="voc-pos">' + esc(v.pos || '') + '</span><span class="voc-mean">' + esc(v.meaning || '') + '</span></div>';
        if (v.tip) h += '<div class="voc-tip">💬 ' + esc(v.tip) + '</div>';
        h += '</div>';
      });
    } else {
      h += '<div class="pstatus empty">단어 목록이 없어요.</div>';
    }
    h += '</div>';
    h += '<div style="margin-top:12px"><div class="pd-sec-title">🧩 꼭 짚어 줄 문법 포인트</div>';
    if (p.grammar && p.grammar.length) {
      p.grammar.forEach(function (g) {
        h += '<div class="gra-card"><div class="gra-point">' + esc(g.point || '') + '</div>';
        if (g.quote) h += '<div class="gra-quote">“' + esc(g.quote) + '”</div>';
        if (g.explain) h += '<div class="gra-explain">' + esc(g.explain) + '</div>';
        if (g.tip) h += '<div class="gra-tip"><b>🗣️ 아이가 헷갈릴 때 이렇게 설명해 주세요</b>' + esc(g.tip) + '</div>';
        h += '</div>';
      });
    } else {
      h += '<div class="pstatus empty">문법 포인트가 없어요.</div>';
    }
    h += '</div></details></div>';

    h += '</article>';
    return h;
  }

  function renderParent() {
    var area = $('parentArea');
    var tabsEl = $('parentTabs');
    if (!area) return;
    buildTodayLine();
    var list = todayList();

    if (!list.length) {
      if (tabsEl) tabsEl.innerHTML = '';
      if (news.loading || (!news.error && !news.passages.length)) {
        area.innerHTML = '<section class="card loading-card">' +
          '<span class="spinner"></span>' +
          '<div class="loading-title">📰 오늘의 최신 뉴스로 새 영어 지문을 만들고 있어요...</div>' +
          '<div class="loading-sub">처음 한 번은 5~10초 정도 걸릴 수 있어요. 잠시만 기다려 주세요.</div>' +
          '</section>';
      } else {
        area.innerHTML = '<div class="card parent-empty">오늘의 지문이 아직 없어요. 잠시 후 다시 시도해 주세요.</div>';
      }
      return;
    }

    var cur = getCurrentStudentPassage();
    if (!cur) cur = list[0];
    state.selectedPassageId = cur.id;

    var labelMap = {};
    var nIdx = 0, aIdx = 0;
    list.forEach(function (p) {
      if (p.aiGenerated) { aIdx += 1; labelMap[String(p.id)] = '✨ AI 지문 ' + aIdx; }
      else if (p.fromNews) { nIdx += 1; labelMap[String(p.id)] = '지문 ' + nIdx; }
      else { labelMap[String(p.id)] = '지문 ' + (p.slot || 1); }
    });

    if (tabsEl) {
      var th = '';
      list.forEach(function (p) {
        var active = sameId(p.id, cur.id);
        var rec = store.answers[String(p.id)];
        var done = !!(rec && rec.done);
        var lbl = labelMap[String(p.id)] || '지문';
        th += '<button class="ptab' + (active ? ' active' : '') + (done ? ' done' : '') + (p.aiGenerated ? ' ai' : '') + '" type="button" data-pid="' + esc(String(p.id)) + '">' +
          '<span>' + esc(lbl) + ' · ' + esc(p.topic || '') + '</span>' +
          (done ? '<span class="ptab-score">' + rec.score + '/' + (p.questions || []).length + '</span>' : '') +
          '</button>';
      });
      tabsEl.innerHTML = th;
    }

    area.innerHTML = passageParentDetailHtml(cur, labelMap[String(cur.id)] || '지문');
  }

  /* ---------- views ---------- */
  function renderAll() {
    applyTheme();
    var sv = $('studentView');
    var pv = $('parentView');
    if (sv) sv.classList.toggle('hidden', state.view !== 'student');
    if (pv) pv.classList.toggle('hidden', state.view !== 'parent');
    buildNewsBanner();
    if (state.view === 'student' && sv) renderStudent();
    else if (pv) renderParent();
  }

  function exitParentView() {
    if (!$('studentView')) return;
    state.view = 'student';
    renderAll();
    try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
  }

  /* ---------- date rollover (KST 자정) ---------- */
  function checkDateRollover() {
    var localToday = kstTodayStr();
    var t = computeTimeState();
    if (localToday !== state.lastKstDate || t.rawDay !== state.lastRawDay) {
      var prevDate = state.lastKstDate;
      state.lastKstDate = localToday;
      state.lastRawDay = t.rawDay;
      state.time = t;
      if (localToday !== prevDate) {
        news.todayDate = null;
        news.passages = [];
        news.error = null;
        usingFallback = false;
        fallbackPassages = [];
        state.selectedPassageId = null;
        stopSpeech();
        toast('🌙 날짜가 바뀌었어요! 오늘의 뉴스 지문을 불러올게요.', 2600);
        loadToday(true);
      } else {
        renderAll();
      }
    }
  }

  /* ---------- delegated events ---------- */
  function closestEl(target, sel) {
    if (!target || !target.closest) return null;
    return target.closest(sel);
  }
  function onDocClick(e) {
    var t = e.target;

    if (t && t.id === 'newsRetryBtn') {
      loadToday(true);
      return;
    }
    if (closestEl(t, '#calToggleBtn')) {
      state.calOpen = !state.calOpen;
      if (state.calOpen) state.vocabOpen = false;
      renderCalendar();
      renderVocab();
      return;
    }
    if (closestEl(t, '#vocabToggleBtn')) {
      state.vocabOpen = !state.vocabOpen;
      if (state.vocabOpen) state.calOpen = false;
      renderCalendar();
      renderVocab();
      return;
    }
    if (closestEl(t, '#openVocabFromSheetBtn')) {
      closeSheet();
      state.vocabOpen = true;
      state.calOpen = false;
      renderCalendar();
      renderVocab();
      var vp = $('vocabPanel');
      if (vp && vp.scrollIntoView) vp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    var spk = closestEl(t, '[data-speak-word]');
    if (spk) {
      speakWord(spk.getAttribute('data-speak-word'));
      return;
    }
    var sv = closestEl(t, '[data-save-word]');
    if (sv) {
      var idx = Number(sv.getAttribute('data-save-word'));
      var item = lastSentenceWords[idx];
      if (item) {
        var added = addVocabWord({
          word: item.word,
          pos: item.pos,
          meaning: item.meaning,
          passageTitle: lastSentencePassageTitle
        });
        sv.classList.add('is-saved');
        sv.textContent = '✓ 저장됨';
        var ovBtn = $('openVocabFromSheetBtn');
        if (ovBtn) ovBtn.textContent = '📖 내 단어장 보기 (' + vocabList.length + ')';
        renderVocab();
        toast(added ? '단어장에 저장했어요!' : '이미 단어장에 있는 단어예요');
      }
      return;
    }
    var dv = closestEl(t, '[data-del-vocab]');
    if (dv) {
      var di = Number(dv.getAttribute('data-del-vocab'));
      if (!isNaN(di) && di >= 0 && di < vocabList.length) {
        vocabList.splice(di, 1);
        saveVocab();
        renderVocab();
      }
      return;
    }
    if (closestEl(t, '#vtestStartBtn')) { startVocabTest(); return; }
    if (closestEl(t, '#vtestStopBtn')) { vtest.active = false; renderVocab(); return; }
    if (closestEl(t, '#vtestSpeakPromptBtn')) { speakCurrentVtest(); return; }
    if (closestEl(t, '#vtestRetryWrongBtn')) { startVocabTest(vtest.wrong); return; }
    if (closestEl(t, '#vtestRevealBtn')) {
      var vinp = $('vtestInput');
      vtest.input = vinp ? vinp.value.trim() : '';
      vtest.revealed = true;
      renderVocab();
      var curV = vtest.items[vtest.idx];
      if (curV) speakWord(curV.word);
      return;
    }
    if (closestEl(t, '#vtestOkBtn') || closestEl(t, '#vtestWrongBtn')) {
      var isOk = !!closestEl(t, '#vtestOkBtn');
      var curW = vtest.items[vtest.idx];
      if (isOk) vtest.ok += 1;
      else if (curW) vtest.wrong.push(curW);
      vtest.idx += 1;
      vtest.revealed = false;
      vtest.input = '';
      if (vtest.idx >= vtest.items.length) vtest.done = true;
      renderVocab();
      speakCurrentVtest();
      return;
    }
    if (closestEl(t, '#vocabClearBtn')) {
      if (confirm('단어장의 모든 단어를 비울까요?')) {
        vocabList = [];
        saveVocab();
        renderVocab();
        toast('단어장을 비웠어요');
      }
      return;
    }
    if (closestEl(t, '#calPrevBtn')) {
      state.calM -= 1;
      if (state.calM < 1) { state.calM = 12; state.calY -= 1; }
      renderCalendar();
      return;
    }
    if (closestEl(t, '#calNextBtn')) {
      var tp = kstDateParts();
      if (state.calY < tp.y || (state.calY === tp.y && state.calM < tp.m)) {
        state.calM += 1;
        if (state.calM > 12) { state.calM = 1; state.calY += 1; }
        renderCalendar();
      }
      return;
    }
    if (t && t.id === 'sheetRetryBtn') {
      if (sheetRetry) { var fn = sheetRetry; sheetRetry = null; fn(); }
      return;
    }
    if (t && t.id === 'summaryRetryBtn') { onSummaryClick(); return; }

    var tTerm = closestEl(t, '[data-tutor-term]');
    if (tTerm) {
      askTutorFollowup(tTerm.getAttribute('data-tutor-term'));
      return;
    }
    if (closestEl(t, '#tutorAskBtn')) {
      var inp = $('tutorAskInput');
      if (inp && inp.value.trim()) askTutorFollowup(inp.value.trim());
      return;
    }
    if (closestEl(t, '#tutorBackBtn')) {
      if (tutorCtx.reply) renderTutorSheet(tutorCtx.title, tutorCtx.reply, false);
      return;
    }
    var pSentEl = closestEl(t, '.p-sent');
    if (pSentEl) {
      var pid = pSentEl.getAttribute('data-p-id');
      var psIdx = parseInt(pSentEl.getAttribute('data-p-sent'), 10);
      var pMatch = todayList().filter(function (x) { return String(x.id) === String(pid); })[0];
      if (pMatch && !isNaN(psIdx)) explainParentSentence(pMatch, psIdx);
      return;
    }
    var wordEl = closestEl(t, '.w-tok');
    if (wordEl) {
      var w = wordEl.getAttribute('data-word');
      var sIdx = parseInt(wordEl.getAttribute('data-sent-idx'), 10);
      var p0 = getCurrentStudentPassage();
      if (p0 && state.view === 'student' && w) explainWord(p0, w, isNaN(sIdx) ? 0 : sIdx);
      return;
    }
    var optEl = closestEl(t, '.q-opt');
    if (optEl && !optEl.disabled) {
      onOptionClick(parseInt(optEl.getAttribute('data-q'), 10), parseInt(optEl.getAttribute('data-o'), 10));
      return;
    }
    var coach = closestEl(t, '.ai-coach-btn');
    if (coach) {
      var p1 = getCurrentStudentPassage();
      if (p1) explainWrong(p1, parseInt(coach.getAttribute('data-q'), 10));
      return;
    }
    var tab = closestEl(t, '.ptab');
    if (tab) {
      var pid = tab.getAttribute('data-pid');
      var list = todayList();
      var found = null;
      for (var i = 0; i < list.length; i++) {
        if (String(list[i].id) === String(pid)) { found = list[i]; break; }
      }
      if (found) {
        stopSpeech();
        state.selectedPassageId = found.id;
        if (state.view === 'parent') renderParent();
        else renderStudent();
      }
      return;
    }
    if (closestEl(t, '#gradeBtn')) { onGradeClick(); return; }
    if (closestEl(t, '#retryBtn')) { onRetryClick(); return; }
    if (closestEl(t, '#summaryBtn')) { onSummaryClick(); return; }
    if (closestEl(t, '#speakBtn')) { var p2 = getCurrentStudentPassage(); if (p2) speakPassage(p2); return; }
    if (closestEl(t, '#rateBtn')) { toggleRate(); return; }
    if (closestEl(t, '#fontToggleBtn')) { toggleFont(); return; }
  }
  function onDocKeydown(e) {
    if (e.key === 'Escape') {
      if ($('sheetOverlay') && !$('sheetOverlay').classList.contains('hidden')) { closeSheet(); return; }
      if ($('genOverlay') && !$('genOverlay').classList.contains('hidden')) { closeGenModal(); return; }
      return;
    }
    if (e.key === 'Enter' && e.target && e.target.id === 'tutorAskInput') {
      e.preventDefault();
      var v = e.target.value.trim();
      if (v) askTutorFollowup(v);
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('w-tok')) {
      e.preventDefault();
      var w = e.target.getAttribute('data-word');
      var sIdx = parseInt(e.target.getAttribute('data-sent-idx'), 10);
      var p = getCurrentStudentPassage();
      if (p && w) explainWord(p, w, isNaN(sIdx) ? 0 : sIdx);
    }
  }

  function openDictSheet() {
    var recent = [];
    try { recent = JSON.parse(localStorage.getItem('reading_dict_recent') || '[]'); } catch (e) { recent = []; }
    if (!Array.isArray(recent)) recent = [];

    function renderDictBody(resultHtml) {
      var chips = recent.length
        ? '<div class="tutor-chips" style="margin-top:8px">' +
            recent.map(function (w) {
              return '<button type="button" class="tutor-chip dict-recent-chip" data-q="' + esc(w) + '">' + esc(w) + '</button>';
            }).join('') +
          '</div>'
        : '';
      return '' +
        '<div class="tutor-ask-row">' +
          '<input type="text" class="tutor-ask-input" id="dictInput" placeholder="영어·한글 단어나 표현 입력 (예: reliable)" maxlength="80">' +
          '<button type="button" class="btn btn-primary tutor-ask-btn" id="dictSearchBtn">찾기</button>' +
        '</div>' +
        chips +
        '<div id="dictResult" style="margin-top:12px">' +
          (resultHtml || '<p class="hint" style="margin:0">궁금한 영어 단어나 한글 뜻을 입력해 보세요.</p>') +
        '</div>';
    }

    openSheet('📖 영한·한영 사전', renderDictBody(''));

    function saveRecent(q) {
      recent = [q].concat(recent.filter(function (x) { return x.toLowerCase() !== q.toLowerCase(); })).slice(0, 6);
      try { localStorage.setItem('reading_dict_recent', JSON.stringify(recent)); } catch (e) {}
    }

    function runLookup(q) {
      q = String(q || '').trim();
      if (!q) return;
      saveRecent(q);
      var resEl = $('dictResult');
      if (resEl) resEl.innerHTML = '<div class="ai-loading"><span class="spinner"></span><span>사전을 찾고 있어요…</span></div>';
      var curP = typeof getCurrentParentPassage === 'function' ? getCurrentParentPassage() : null;
      var passageText = curP ? speechText(curP.text).slice(0, 800) : '';
      var isSingleEng = /^[a-zA-Z'-]+$/.test(q);
      var payload = isSingleEng
        ? { mode: 'explain_word', word: q, sentence: passageText }
        : { mode: 'ask_tutor_followup', topic: '사전 뜻과 예문: ' + q, sentence: passageText };

      askReading(payload).then(function (res) {
        var box = $('dictResult');
        if (!box) return;
        if (isSingleEng && res && res.data) {
          var d = res.data;
          var baseWord = String(d.word || q);
          box.innerHTML =
            '<div class="ai-box" style="margin-top:0">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
                '<div><strong style="font-size:18px">' + esc(baseWord) + '</strong>' +
                (d.pos ? ' <span class="badge" style="margin-left:6px">' + esc(d.pos) + '</span>' : '') +
                '</div>' +
                '<button type="button" class="btn btn-sm" id="dictSpeakBtn" style="width:auto;margin:0">🔊 발음</button>' +
              '</div>' +
              '<div style="margin-top:8px;font-size:15px;font-weight:700">' + esc(d.meaning || '') + '</div>' +
            '</div>';
          if ($('dictSpeakBtn')) $('dictSpeakBtn').addEventListener('click', function () { speakWord(baseWord); });
        } else {
          var replyText = (res && res.reply) ? res.reply : extractReply(res);
          box.innerHTML = '<div class="ai-box" style="margin-top:0">' + formatReply(replyText || '') + '</div>';
        }
      }).catch(function (err) {
        var box = $('dictResult');
        if (box) box.innerHTML = '<p class="ai-err">사전을 불러오지 못했어요. (' + esc((err && err.message) || err) + ')</p>';
      });
    }

    function wireDictEvents() {
      var inp = $('dictInput');
      var btn = $('dictSearchBtn');
      if (btn && inp) {
        btn.addEventListener('click', function () { runLookup(inp.value); });
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') runLookup(inp.value); });
      }
      var chips = document.querySelectorAll('.dict-recent-chip');
      for (var i = 0; i < chips.length; i++) {
        chips[i].addEventListener('click', function () {
          var q = this.getAttribute('data-q') || '';
          if ($('dictInput')) $('dictInput').value = q;
          runLookup(q);
        });
      }
      if (inp) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
    }
    wireDictEvents();
  }

  /* ---------- init ---------- */
  function init() {
    if ($('genTopicSelect')) initGenModal();
    applyTheme();
    if ($('dictBtn')) $('dictBtn').addEventListener('click', openDictSheet);

    if ($('themeBtn')) {
      $('themeBtn').addEventListener('click', function () {
        var order = ['auto', 'light', 'dark'];
        var next = order[(order.indexOf(store.prefs.theme) + 1) % order.length];
        store.prefs.theme = next;
        saveStore();
        applyTheme();
        toast(next === 'auto' ? '화면 모드: 기기 설정 따름' : (next === 'light' ? '화면 모드: 라이트' : '화면 모드: 다크'), 1400);
      });
    }
    if ($('backToStudentBtn')) $('backToStudentBtn').addEventListener('click', exitParentView);

    /* student-only controls */
    if ($('studentView')) {
      if ($('fontBtn')) $('fontBtn').addEventListener('click', toggleFont);
      if ($('aiGenBtn')) $('aiGenBtn').addEventListener('click', openGenModal);
    }
    if ($('genOverlay')) {
      $('genCancelBtn').addEventListener('click', closeGenModal);
      $('genOkBtn').addEventListener('click', submitGen);
      $('genOverlay').addEventListener('click', function (e) { if (e.target === this) closeGenModal(); });
      $('genTopicInput').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); submitGen(); }
      });
      $('genTopicSelect').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); submitGen(); }
      });
    }
    if ($('sheetOverlay')) {
      $('sheetCloseBtn').addEventListener('click', closeSheet);
      $('sheetOverlay').addEventListener('click', function (e) { if (e.target === this) closeSheet(); });
    }

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onDocKeydown);
    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'summaryInput') {
        var p = getCurrentStudentPassage();
        if (p) state.summaryDraft[String(p.id)] = e.target.value;
      }
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) checkDateRollover(); });
    setInterval(checkDateRollover, 60000);

    loadToday(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
