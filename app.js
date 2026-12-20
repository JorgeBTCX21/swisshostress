/* SwissHostress — francés y alemán suizo para hostelería. Vanilla JS, sin dependencias. */
(() => {
  'use strict';

  const COURSES = { fr: window.COURSE_FR, de: window.COURSE_DE, fr_eng: window.COURSE_FR_ENG, de_eng: window.COURSE_DE_ENG };
  const SECTIONS = [
    { id: 'tour', icon: '🏨', title: 'Turismo y hostelería', sub: 'Recepción · Restaurante · Eventos · Especial Suiza', courses: ['fr', 'de'] },
    { id: 'eng', icon: '⚙️', title: 'Ingeniería', sub: 'Sensores y medición de presión · Laboratorio · Calidad · Proyectos', courses: ['fr_eng', 'de_eng'] }
  ];
  const KEY = 'swisshost.v1';
  const DEFAULTS = {
    xp: 0, streak: 0, lastDay: null,
    today: { day: null, xp: 0 },
    stars: {}, reading: {},
    mistakes: {},
    settings: { slow: false, sfx: true, goal: 50 }
  };
  const RANKS = [
    [0, '🧳 Becario/a'], [150, '🛎️ Recepcionista'], [400, '🍽️ Jefe/a de sala'],
    [800, '🎉 Event manager'], [1500, '🏨 Director/a de hotel'], [3000, '👑 Leyenda suiza']
  ];

  // ---------- Estado persistente ----------
  const clone = (o) => JSON.parse(JSON.stringify(o));
  function load() {
    const base = clone(DEFAULTS);
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}');
      Object.assign(base, s);
      base.settings = Object.assign(clone(DEFAULTS.settings), s.settings || {});
      base.mistakes = Object.assign({}, s.mistakes || {});
      base.today = s.today || base.today;
    } catch (e) { /* estado corrupto: empezar de cero */ }
    Object.keys(COURSES).forEach((k) => { if (!Array.isArray(base.mistakes[k])) base.mistakes[k] = []; });
    return base;
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
  function todayXP() { return S.today.day === dayStr() ? S.today.xp : 0; }
  function currentStreak() { return (S.lastDay === dayStr() || S.lastDay === yesterday()) ? S.streak : 0; }
  function addXP(n) {
    const t = dayStr();
    if (S.today.day !== t) S.today = { day: t, xp: 0 };
    S.today.xp += n; S.xp += n;
  }
  function markPracticed() {
    const t = dayStr();
    if (S.lastDay === t) return;
    S.streak = S.lastDay === yesterday() ? S.streak + 1 : 1;
    S.lastDay = t;
  }
  function rank(xp = S.xp) { let r = RANKS[0][1]; for (const [min, name] of RANKS) if (xp >= min) r = name; return r; }
  function nextRank(xp = S.xp) { return RANKS.find(([min]) => min > xp); }

  // ---------- Utilidades ----------
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const js = (v) => esc(JSON.stringify(v));
  const clean = (s) => String(s).replace(/[\[\]]/g, '');
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const blankOf = (s) => { const m = /\[([^\]]+)\]/.exec(s); return m ? m[1] : null; };
  const starsHTML = (n, max = 3) => `<span class="stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(max - n)}</span></span>`;
  function toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  }
  function norm(s) {
    return String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:¿¡«»"]/g, '').replace(/\s+/g, ' ').trim();
  }
  function loose(s) {
    return norm(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');
  }
  function lev(a, b) {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  // Devuelve { ok, note }
  function compareTyped(given, expected) {
    if (norm(given) === norm(expected)) return { ok: true };
    if (loose(given) === loose(expected)) return { ok: true, note: 'Ojo con los acentos/diéresis.' };
    if (expected.length >= 5 && lev(loose(given), loose(expected)) <= 1) return { ok: true, note: '¡Casi! Revisa la ortografía.' };
    return { ok: false };
  }

  // ---------- Audio ----------
  // 1) MP3 grabados con voces neuronales suizas (audio/<idioma>/<hash>.mp3, ver tools/generate_audio.py)
  // 2) Si falta un archivo, voz del sistema como respaldo.
  function fnv1a(text) {
    let h = 0x811c9dc5;
    for (const b of new TextEncoder().encode(text)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
  }
  const audioUrl = (text, c) => `audio/${COURSES[c].audio || c}/${fnv1a(clean(text).trim())}.mp3`;
  const player = new Audio();
  player.preload = 'auto';
  let seqToken = null;
  function playFile(url, slow) {
    const rate = slow ? 0.7 : (S.settings.slow ? 0.85 : 1);
    player.src = url;
    player.defaultPlaybackRate = rate; player.playbackRate = rate;
    player.preservesPitch = true; player.webkitPreservesPitch = true;
    return player.play();
  }
  function speak(text, courseId, slow = false) {
    stopAudio();
    playFile(audioUrl(text, courseId), slow).catch((e) => {
      // Solo si el MP3 no existe: si se interrumpe (AbortError) o el navegador lo bloquea, no usar voz robótica
      if (e && e.name === 'NotSupportedError') ttsSpeak(text, courseId, slow);
    });
  }
  function speakSeq(texts, courseId) {
    // Lee varios párrafos seguidos
    stopAudio();
    const token = seqToken = {};
    let i = 0;
    const nextOne = () => {
      if (seqToken !== token || i >= texts.length) return;
      playFile(audioUrl(texts[i++], courseId)).catch(() => nextOne());
    };
    player.onended = () => { if (seqToken === token) nextOne(); };
    nextOne();
  }
  function stopAudio() {
    seqToken = null; player.onended = null;
    try { player.pause(); } catch (e) {}
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }

  // Respaldo: voz del sistema (solo si falta el MP3)
  let voices = [];
  function loadVoices() { voices = ('speechSynthesis' in window) ? speechSynthesis.getVoices() : []; }
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice(courseId) {
    const c = COURSES[courseId];
    for (const pref of [c.lang, ...c.fallbackLangs]) {
      const p = pref.toLowerCase();
      const list = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(p));
      if (list.length) return list.find((v) => /premium|enhanced|mejorad/i.test(v.name)) || list.find((v) => v.localService) || list[0];
    }
    return null;
  }
  function ttsSpeak(text, courseId, slow = false) {
    if (!('speechSynthesis' in window)) return;
    loadVoices();
    const u = new SpeechSynthesisUtterance(clean(text));
    const v = pickVoice(courseId);
    // Nunca dejar "de-CH"/"fr-CH" sin voz: el iPhone caería en la voz inglesa.
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = COURSES[courseId].fallbackLangs[0];
    u.rate = slow ? 0.6 : (S.settings.slow ? 0.8 : 0.95);
    speechSynthesis.speak(u);
  }
  function downloadAllAudio(btn) {
    const urls = new Set();
    for (const id of Object.keys(COURSES)) {
      for (const lv of COURSES[id].levels) {
        lv.units.forEach((u) => [...u.words, ...u.phrases].forEach((it) => urls.add(audioUrl(it.t, id))));
        if (lv.reading) paragraphs(lv.reading.text).forEach((p) => urls.add(audioUrl(p, id)));
      }
    }
    const list = [...urls]; let done = 0, fail = 0;
    btn.disabled = true;
    const worker = async () => {
      while (list.length) {
        const u = list.pop();
        try { const r = await fetch(u); if (!r.ok) fail++; } catch (e) { fail++; }
        done++; btn.textContent = `📥 Descargando… ${done}/${urls.size}`;
      }
    };
    Promise.all([1, 2, 3, 4, 5, 6].map(worker)).then(() => {
      btn.textContent = fail ? `⚠️ ${fail} audios no se pudieron descargar` : '✅ Audios listos para usar sin conexión';
      btn.disabled = false;
    });
  }

  // Efectos de sonido sencillos
  let actx;
  function beep(ok) {
    if (!S.settings.sfx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = ok ? [660, 880] : [300, 220];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
        const t0 = actx.currentTime + i * 0.11;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) {}
  }
  function confetti() {
    const em = ['🎉', '⭐', '🇨🇭', '🧀', '🍫', '✨'];
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('div'); s.className = 'confetti';
      s.textContent = em[i % em.length];
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
      s.style.animationDelay = Math.random() * 0.4 + 's';
      document.body.appendChild(s); setTimeout(() => s.remove(), 3800);
    }
  }

  // ---------- Progreso ----------
  const unitKey = (c, li, ui) => `${c}/${li}/${ui}`;
  const unitStars = (c, li, ui) => S.stars[unitKey(c, li, ui)] || 0;
  function levelUnlocked(c, li) {
    return true; // todos los niveles (A1–C1) abiertos desde el principio
  }
  function courseProgress(c) {
    let got = 0, max = 0;
    COURSES[c].levels.forEach((lv, li) => lv.units.forEach((_, ui) => { got += unitStars(c, li, ui); max += 3; }));
    return max ? got / max : 0;
  }
  function itemRef(c, li, ui, kind, idx) { return `${li}|${ui}|${kind}|${idx}`; }
  function resolveRef(c, ref) {
    const [li, ui, kind, idx] = ref.split('|');
    const unit = COURSES[c].levels[+li] && COURSES[c].levels[+li].units[+ui];
    if (!unit) return null;
    const item = (kind === 'w' ? unit.words : unit.phrases)[+idx];
    return item ? { li: +li, ui: +ui, kind, idx: +idx, item, unit } : null;
  }
  function addMistake(c, ref) { if (ref && !S.mistakes[c].includes(ref)) S.mistakes[c].push(ref); }
  function removeMistake(c, ref) { S.mistakes[c] = S.mistakes[c].filter((r) => r !== ref); }

  // ---------- Generación de preguntas ----------
  // Cada entrada lleva su referencia para el repaso de errores.
  function entries(c, li, ui) {
    const u = COURSES[c].levels[li].units[ui];
    return {
      unit: u,
      words: u.words.map((it, i) => ({ it, ref: itemRef(c, li, ui, 'w', i), dialect: !!u.dialect })),
      phrases: u.phrases.map((it, i) => ({ it, ref: itemRef(c, li, ui, 'p', i), dialect: !!u.dialect }))
    };
  }
  function distractors(pool, correct, field, n = 3) {
    const vals = [...new Set(pool.map((e) => e.it[field]).filter((v) => v !== correct.it[field]))];
    return pick(vals, n);
  }
  function mc(type, e, pool, promptField, answerField, extra = {}) {
    const answer = e.it[answerField];
    return Object.assign({
      type, ref: e.ref, item: e.it, dialect: e.dialect,
      prompt: e.it[promptField], answer,
      options: shuffle([answer, ...distractors(pool, e, answerField)])
    }, extra);
  }
  function tokenize(s) { return clean(s).split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t)); }
  function makeQuestion(type, e, wordsPool, phrasesPool) {
    switch (type) {
      case 'w2es': return mc('w2es', e, wordsPool, 't', 'es', { audio: e.it.t, label: '¿Qué significa?' });
      case 'es2w': return mc('es2w', e, wordsPool, 'es', 't', { label: 'Elige la traducción', speakAnswer: true });
      case 'listen': return mc('listen', e, wordsPool, 't', 'es', { audio: e.it.t, label: '🎧 Escucha y elige el significado', hidePrompt: true });
      case 'p2es': return mc('p2es', e, phrasesPool, 't', 'es', { audio: e.it.t, label: '¿Qué significa esta frase?' });
      case 'es2p': return mc('es2p', e, phrasesPool, 'es', 't', { label: 'Elige la frase correcta', speakAnswer: true });
      case 'dict': return { type: 'dict', ref: e.ref, item: e.it, audio: e.it.t, answer: blankOf(e.it.t), label: '🎧 Escucha y escribe la palabra que falta' };
      case 'order': {
        const toks = tokenize(e.it.t);
        return { type: 'order', ref: e.ref, item: e.it, audio: e.it.t, prompt: e.it.es, answer: toks, bank: shuffle(toks.map((t, i) => ({ t, i }))), label: 'Ordena la frase' };
      }
    }
  }
  function buildUnitLesson(c, li, ui) {
    const { unit, words, phrases } = entries(c, li, ui);
    // Distractores extra de todo el nivel por si la unidad es pequeña
    const lvl = COURSES[c].levels[li];
    const lvlWords = lvl.units.flatMap((_, j) => entries(c, li, j).words.filter((x) => x.dialect === !!unit.dialect));
    const lvlPhr = lvl.units.flatMap((_, j) => entries(c, li, j).phrases.filter((x) => x.dialect === !!unit.dialect));
    const wp = words.length >= 4 ? words : lvlWords;
    const pp = phrases.length >= 4 ? phrases : lvlPhr;
    const W = shuffle(words), P = shuffle(phrases);
    const plan = unit.dialect
      ? [['w2es', 3], ['es2w', 3], ['listen', 1], ['p2es', 3], ['es2p', 2]]
      : [['w2es', 3], ['es2w', 2], ['listen', 2], ['dict', 2], ['order', 2], ['p2es', 1]];
    const qs = []; let wi = 0, pi = 0;
    for (const [type, n] of plan) {
      for (let k = 0; k < n; k++) {
        const isWord = ['w2es', 'es2w', 'listen'].includes(type);
        const e = isWord ? W[wi++ % W.length] : P[pi++ % P.length];
        qs.push(makeQuestion(type, e, wp, pp));
      }
    }
    return shuffle(qs);
  }
  function buildReviewLesson(c) {
    const refs = pick(S.mistakes[c], 12);
    const qs = [];
    for (const ref of refs) {
      const r = resolveRef(c, ref); if (!r) { removeMistake(c, ref); continue; }
      const { words, phrases } = entries(c, r.li, r.ui);
      const e = (r.kind === 'w' ? words : phrases)[r.idx];
      let type;
      if (r.kind === 'w') type = pick(['w2es', 'es2w', 'listen'], 1)[0];
      else type = r.unit.dialect ? pick(['p2es', 'es2p'], 1)[0] : pick(['dict', 'order', 'p2es'], 1)[0];
      qs.push(makeQuestion(type, e, words, phrases.length >= 4 ? phrases : COURSES[c].levels[r.li].units.flatMap((_, j) => entries(c, r.li, j).phrases.filter((x) => x.dialect === e.dialect))));
    }
    save();
    return qs;
  }
  function buildDictation(c, li) {
    const all = COURSES[c].levels[li].units.flatMap((u, ui) => u.dialect ? [] : entries(c, li, ui).phrases);
    return pick(all, 10).map((e) => makeQuestion('dict', e));
  }

  // ---------- Navegación ----------
  let V = { name: 'home' };   // vista actual
  let L = null;               // lección en curso
  function go(name, params = {}) {
    stopAudio();
    V = Object.assign({ name }, params);
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    const app = $('#app');
    const views = { home: viewHome, course: viewCourse, study: viewStudy, lesson: viewLesson, result: viewResult, reading: viewReading, settings: viewSettings };
    app.innerHTML = (views[V.name] || viewHome)();
    after();
  }
  function after() {
    // Enganches tras pintar
    const inp = $('#answer');
    if (inp && !inp.disabled) {
      inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); A.check(); } });
      inp.addEventListener('input', () => { L.input = inp.value; const b = $('#checkBtn'); if (b) b.disabled = !inp.value.trim(); });
    }
  }

  // ---------- Vistas ----------
  function viewHome() {
    const goal = S.settings.goal, tx = todayXP(), nr = nextRank();
    const card = (id) => {
      const c = COURSES[id], p = Math.round(courseProgress(id) * 100);
      return `<button class="lang-card ${id}" onclick="A.go('course',{c:'${id}'})">
        <div class="cross">✚</div>
        <div class="flag">${c.flag}🇨🇭</div>
        <h2>${c.name}</h2>
        <p>${c.subtitle} · ${p}% completado</p>
        <div class="bar"><i style="width:${p}%"></i></div>
      </button>`;
    };
    return `
      <div class="brand">
        <div class="logo">✚</div>
        <div><h1>SwissHostress</h1><div class="muted small">Idiomas para hostelería en Suiza</div></div>
        <div class="spacer"></div>
        <button class="icon-btn" onclick="A.go('settings')" aria-label="Ajustes">⚙️</button>
      </div>
      <div class="stats">
        <div class="stat"><b>🔥 ${currentStreak()}</b><span>días de racha</span></div>
        <div class="stat"><b>⭐ ${S.xp}</b><span>XP total</span></div>
        <div class="stat"><b style="font-size:15px;padding:4px 0">${rank()}</b><span>${nr ? `${nr[0] - S.xp} XP para subir` : 'Rango máximo'}</span></div>
      </div>
      <div class="goal">
        <div class="row" style="margin-bottom:8px"><b>🎯 Objetivo diario</b><div class="spacer"></div><span class="muted small">${Math.min(tx, goal)} / ${goal} XP</span></div>
        <div class="bar"><i style="width:${Math.min(100, tx / goal * 100)}%"></i></div>
        ${tx >= goal ? '<div class="small" style="margin-top:6px;color:var(--ok)">¡Objetivo cumplido hoy! 🎉</div>' : ''}
      </div>
      ${SECTIONS.map((sec) => `
        <div class="section-head"><span>${sec.icon}</span><div><h3>${sec.title}</h3><div class="muted small">${sec.sub}</div></div></div>
        ${sec.courses.map(card).join('')}`).join('')}`;
  }

  function viewCourse() {
    const c = COURSES[V.c];
    let html = `
      <div class="topbar">
        <button class="icon-btn" onclick="A.go('home')" aria-label="Volver">‹</button>
        <div><h2>${c.section === 'eng' ? '⚙️' : '🏨'} ${c.flag} ${c.name}</h2><div class="muted small">${c.subtitle}</div></div>
      </div>`;
    c.levels.forEach((lv, li) => {
      const open = levelUnlocked(V.c, li);
      const got = lv.units.reduce((s, _, ui) => s + unitStars(V.c, li, ui), 0);
      html += `<div class="level"><h3>${lv.name}</h3><div class="spacer"></div>
        <span class="lock">${open ? `⭐ ${got}/${lv.units.length * 3}` : '🔒 Completa el nivel anterior'}</span></div>`;
      lv.units.forEach((u, ui) => {
        const st = unitStars(V.c, li, ui);
        html += `<div class="unit ${open ? '' : 'locked'}">
          <div class="head"><div class="emoji">${u.icon}</div>
            <div style="flex:1"><div class="title">${esc(u.title)}</div>
            <div class="row small muted">${starsHTML(st)} · ${u.words.length} palabras · ${u.phrases.length} frases</div></div></div>
          ${open ? `<div class="actions">
            <button class="btn" onclick="A.go('study',{c:'${V.c}',li:${li},ui:${ui}})">📖 Estudiar</button>
            <button class="btn primary" onclick="A.startUnit('${V.c}',${li},${ui})">🎮 Practicar</button>
          </div>` : ''}
        </div>`;
      });
      if (lv.reading) {
        const rs = S.reading[`${V.c}/${li}`] || {};
        html += `<div class="unit ${open ? '' : 'locked'}">
          <div class="head"><div class="emoji">${lv.reading.icon || '📰'}</div>
            <div style="flex:1"><div class="title">Lectura: ${esc(lv.reading.title)}</div>
            <div class="small muted">Comprensión ${rs.q != null ? rs.q + '%' : '—'} · Escucha y completa ${rs.c != null ? rs.c + '%' : '—'}</div></div></div>
          ${open ? `<div class="actions"><button class="btn primary" onclick="A.go('reading',{c:'${V.c}',li:${li},tab:'read'})">📰 Abrir texto</button></div>` : ''}
        </div>`;
      }
      if (open) html += `<div class="extra">
          <button class="btn" onclick="A.startDictation('${V.c}',${li})">🎧 Dictado del nivel</button>
          <button class="btn" onclick="A.startReview('${V.c}')">🔁 Repasar errores (${S.mistakes[V.c].length})</button>
        </div>`;
    });
    return html;
  }

  function viewStudy() {
    const course = COURSES[V.c], u = course.levels[V.li].units[V.ui];
    const row = (it) => `<div class="item">
      <button class="play" onclick="A.say(${js(clean(it.t))})" aria-label="Escuchar">▶</button>
      <div style="flex:1"><div class="t">${esc(clean(it.t))}</div><div class="es">${esc(it.es)}</div>
      ${it.ch ? `<div class="ch">🇨🇭 Dialecto: ${esc(it.ch)}</div>` : ''}
      ${it.hd ? `<div class="ch">Alemán estándar: ${esc(it.hd)}</div>` : ''}</div></div>`;
    return `
      <div class="topbar">
        <button class="icon-btn" onclick="A.go('course',{c:'${V.c}'})" aria-label="Volver">‹</button>
        <div><h2>${u.icon} Estudiar</h2><div class="muted small">${esc(u.title)}</div></div>
      </div>
      ${u.note ? `<div class="note">💡 ${esc(u.note)}</div>` : ''}
      <div class="section-title">Palabras</div>${u.words.map(row).join('')}
      <div class="section-title">Frases</div>${u.phrases.map(row).join('')}
      <div class="lesson-foot"><button class="btn primary block" onclick="A.startUnit('${V.c}',${V.li},${V.ui})">🎮 Practicar esta unidad</button></div>`;
  }

  // ----- Lección -----
  function startLesson(c, qs, meta) {
    if (!qs.length) { toast('No hay nada que repasar. ¡Bien hecho!'); return; }
    L = { c, queue: qs.map((q) => Object.assign(q, { retry: false })), i: 0, total: qs.length, firstOk: 0, xp: 0, answered: false, sel: null, input: '', picked: [], meta, wrongRefs: [] };
    go('lesson');
    autoPlay();
  }
  function autoPlay() {
    const q = L && L.queue[L.i];
    // Se llama dentro del toque del usuario para que iOS permita reproducir
    if (q && q.audio && ['w2es', 'listen', 'dict', 'p2es'].includes(q.type)) speak(q.audio, L.c);
  }
  function viewLesson() {
    const q = L.queue[L.i];
    const done = Math.min(L.i, L.queue.length);
    const pct = done / L.queue.length * 100;
    const c = L.c;
    let body = '';
    const playBtns = (txt) => `<div class="audio-row">
        <button class="play big" onclick="A.say(${js(clean(txt))})" aria-label="Escuchar">🔊</button>
        <button class="play slow" onclick="A.say(${js(clean(txt))},true)" aria-label="Lento">🐢</button></div>`;

    if (['w2es', 'es2w', 'listen', 'p2es', 'es2p'].includes(q.type)) {
      const showAudio = q.type === 'listen';
      const targetPrompt = ['w2es', 'p2es'].includes(q.type);
      body += `<div class="qlabel">${q.label}</div>`;
      if (showAudio) body += playBtns(q.audio);
      else body += `<div class="prompt ${targetPrompt ? '' : 'es'}">
          ${targetPrompt ? `<button class="play" onclick="A.say(${js(clean(q.prompt))})">▶</button>` : ''}
          <span>${esc(clean(q.prompt))}</span></div>
          ${q.dialect && targetPrompt && q.item.hd ? `<div class="sub">🇨🇭 Dialecto suizo</div>` : '<div class="sub"></div>'}`;
      body += `<div class="options">${q.options.map((o, k) => {
        let cls = '';
        if (L.answered) { if (o === q.answer) cls = 'right'; else if (k === L.sel) cls = 'wrong'; }
        else if (k === L.sel) cls = 'sel';
        return `<button class="opt ${cls}" ${L.answered ? 'disabled' : ''} onclick="A.select(${k})">${esc(clean(o))}</button>`;
      }).join('')}</div>`;
    } else if (q.type === 'dict') {
      const shown = esc(q.item.t).replace(/\[([^\]]+)\]/, '<span class="blank">&nbsp;?&nbsp;</span>');
      body += `<div class="qlabel">${q.label}</div>${playBtns(q.audio)}
        <div class="gap-text">${shown}</div>
        ${L.showHint ? `<div class="sub">🇪🇸 ${esc(q.item.es)}</div>` : `<button class="hint-btn" onclick="A.hint()">Ver traducción</button>`}
        <input id="answer" class="answer ${L.answered ? (L.lastOk ? 'right' : 'wrong') : ''}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          placeholder="Escribe aquí…" value="${esc(L.input)}" ${L.answered ? 'disabled' : ''}>
        ${L.answered ? '' : `<div class="chars">${COURSES[c].chars.map((ch) => `<button onclick="A.insert('${ch}')">${ch}</button>`).join('')}</div>`}`;
    } else if (q.type === 'order') {
      body += `<div class="qlabel">${q.label}</div>
        <div class="prompt es"><span>${esc(q.prompt)}</span></div>
        <div class="tiles answer-line">${L.picked.map((bi, k) => `<button class="tile" ${L.answered ? 'disabled' : ''} onclick="A.unpick(${k})">${esc(q.bank[bi].t)}</button>`).join('')}</div>
        <div class="tiles">${q.bank.map((b, bi) => `<button class="tile ${L.picked.includes(bi) ? 'used' : ''}" ${L.answered ? 'disabled' : ''} onclick="A.pickTile(${bi})">${esc(b.t)}</button>`).join('')}</div>`;
    }

    // Pie: comprobar o feedback
    let foot;
    if (!L.answered) {
      const ready = q.type === 'dict' ? !!L.input.trim() : q.type === 'order' ? L.picked.length === q.bank.length : L.sel !== null;
      foot = `<button id="checkBtn" class="btn primary block" ${ready ? '' : 'disabled'} onclick="A.check()">Comprobar</button>`;
    } else {
      const full = clean(q.item.t);
      const extra = [
        `<div>${esc(full)} <button class="play" onclick="A.say(${js(full)})">▶</button></div>`,
        `<div class="muted">🇪🇸 ${esc(q.item.es)}</div>`,
        q.item.ch ? `<div class="muted">🇨🇭 Dialecto: ${esc(q.item.ch)}</div>` : '',
        q.item.hd ? `<div class="muted">Alemán estándar: ${esc(q.item.hd)}</div>` : ''
      ].join('');
      foot = `<div class="feedback ${L.lastOk ? 'ok' : 'bad'}">
          <b>${L.lastOk ? pick(['¡Correcto! 🎉', '¡Muy bien! 👏', '¡Perfecto! ⭐', '¡Genial! 💪'], 1)[0] : '❌ Respuesta correcta:'}</b>
          ${!L.lastOk && q.type === 'dict' ? `<div class="detail"><b style="font-size:16px">${esc(q.answer)}</b></div>` : ''}
          ${L.note ? `<div class="detail">${esc(L.note)}</div>` : ''}
          <div class="detail" style="margin-top:6px">${extra}</div>
        </div>
        <button class="btn ${L.lastOk ? 'ok' : 'bad'} block" onclick="A.next()">Continuar</button>`;
    }

    return `<div class="lesson-top">
        <button class="icon-btn" onclick="A.quit()" aria-label="Salir">✕</button>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <span class="small muted">${L.xp} XP</span>
      </div>
      ${body}
      <div class="lesson-foot">${foot}</div>`;
  }

  function viewResult() {
    const R = V.r;
    const msg = R.stars === 3 ? '¡Impecable! Los clientes estarán encantados.' : R.stars === 2 ? '¡Muy bien! Sigue practicando.' : '¡Lección completada! Repite para conseguir más estrellas.';
    return `<div class="result">
      <div class="big-emoji">${R.stars === 3 ? '🏆' : R.stars === 2 ? '🎉' : '💪'}</div>
      <h2>${esc(R.title)}</h2>
      ${R.showStars ? `<div>${starsHTML(R.stars)}</div>` : ''}
      <p class="muted">${msg}</p>
      <div class="result-grid">
        <div class="stat"><b>+${R.xp}</b><span>XP ganados</span></div>
        <div class="stat"><b>${R.acc}%</b><span>aciertos a la primera</span></div>
        <div class="stat"><b>🔥 ${currentStreak()}</b><span>días de racha</span></div>
        <div class="stat"><b>🎯 ${Math.min(todayXP(), S.settings.goal)}/${S.settings.goal}</b><span>objetivo de hoy</span></div>
      </div>
      ${R.rankUp ? `<div class="note">🎖️ ¡Has subido de rango: <b>${esc(rank())}</b>!</div>` : ''}
      <button class="btn primary block" onclick="A.go('course',{c:'${R.c}'})">Continuar</button>
      ${R.again ? `<button class="btn block" style="margin-top:10px" onclick="A.again()">🔄 Repetir</button>` : ''}
    </div>`;
  }

  // ----- Lectura -----
  function paragraphs(text) { return text.split('\n').filter((p) => p.trim()); }
  function viewReading() {
    const c = V.c, lv = COURSES[c].levels[V.li], rd = lv.reading, tab = V.tab;
    const paras = paragraphs(rd.text);
    let body = '';
    if (tab === 'read') {
      body = `<div class="row" style="margin-bottom:10px">
          <button class="btn primary" onclick="A.readAll()">▶ Escuchar todo</button>
          <button class="btn" onclick="A.stop()">⏹ Parar</button></div>
        ${paras.map((p) => `<div class="para"><button class="play" onclick="A.say(${js(clean(p))})">▶</button><div>${esc(clean(p))}</div></div>`).join('')}
        <p class="muted small">Consejo: escucha primero sin leer, luego lee y vuelve a escuchar. Toca ▶ en cada párrafo para repetirlo.</p>`;
    } else if (tab === 'cloze') {
      const res = V.cloze; let gi = 0;
      body = `<div class="note">🎧 Escucha cada párrafo y escribe las palabras que faltan.</div>
        ${paras.map((p) => {
          const html = esc(p).replace(/\[([^\]]+)\]/g, (_, w) => {
            const k = gi++;
            if (res) {
              const ok = res[k].ok;
              return `<input class="${ok ? 'right' : 'wrong'}" value="${esc(res[k].given)}" disabled>${ok ? '' : ` <span class="fix">${esc(w)}</span>`}`;
            }
            return `<input data-gap="${k}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`;
          });
          return `<div class="para"><button class="play" onclick="A.say(${js(clean(p))})">▶</button><div>${html}</div></div>`;
        }).join('')}
        ${res ? `<div class="feedback ${res.score >= 60 ? 'ok' : 'bad'}"><b>${res.score}% correcto</b><div class="detail">+${res.xp} XP</div></div>
          <button class="btn block" onclick="A.go('reading',{c:'${c}',li:${V.li},tab:'cloze'})">🔄 Repetir</button>`
        : `<div class="chars">${COURSES[c].chars.map((ch) => `<button onclick="A.insertGap('${ch}')">${ch}</button>`).join('')}</div>
          <div class="lesson-foot"><button class="btn primary block" onclick="A.checkCloze()">Comprobar</button></div>`}`;
    } else {
      const res = V.quiz, ans = V.ans || {};
      body = rd.questions.map((q, qi) => {
        const order = V.orders[qi];
        return `<div class="q-block"><b>${qi + 1}. ${esc(q.q)}</b><div class="options">${order.map((oi) => {
          let cls = '';
          if (res) { if (oi === q.a) cls = 'right'; else if (ans[qi] === oi) cls = 'wrong'; }
          else if (ans[qi] === oi) cls = 'sel';
          return `<button class="opt ${cls}" ${res ? 'disabled' : ''} onclick="A.answerQ(${qi},${oi})">${esc(q.options[oi])}</button>`;
        }).join('')}</div></div>`;
      }).join('') + (res
        ? `<div class="feedback ${res.score >= 60 ? 'ok' : 'bad'}"><b>${res.score}% correcto</b><div class="detail">+${res.xp} XP</div></div>
           <button class="btn block" onclick="A.go('reading',{c:'${c}',li:${V.li},tab:'quiz'})">🔄 Repetir</button>`
        : `<div class="lesson-foot"><button class="btn primary block" ${Object.keys(ans).length === rd.questions.length ? '' : 'disabled'} onclick="A.checkQuiz()">Comprobar</button></div>`);
    }
    return `<div class="topbar">
        <button class="icon-btn" onclick="A.go('course',{c:'${c}'})" aria-label="Volver">‹</button>
        <div><h2>${rd.icon || '📰'} Lectura</h2><div class="muted small">${esc(rd.title)}</div></div>
      </div>
      <div class="tabs">
        <button class="${tab === 'read' ? 'on' : ''}" onclick="A.go('reading',{c:'${c}',li:${V.li},tab:'read'})">📖 Leer</button>
        <button class="${tab === 'cloze' ? 'on' : ''}" onclick="A.go('reading',{c:'${c}',li:${V.li},tab:'cloze'})">🎧 Completa</button>
        <button class="${tab === 'quiz' ? 'on' : ''}" onclick="A.go('reading',{c:'${c}',li:${V.li},tab:'quiz'})">❓ Preguntas</button>
      </div>${body}`;
  }

  // ----- Ajustes -----
  function viewSettings() {
    const sw = (key, label, sub) => `<div class="setting"><div style="flex:1"><b>${label}</b>${sub ? `<div class="muted small">${sub}</div>` : ''}</div>
      <button class="switch ${S.settings[key] ? 'on' : ''}" onclick="A.toggle('${key}')" aria-label="${label}"></button></div>`;
    return `<div class="topbar">
        <button class="icon-btn" onclick="A.go('home')" aria-label="Volver">‹</button><h2>⚙️ Ajustes</h2></div>
      ${sw('slow', 'Audio más lento', 'Reproduce todas las frases un poco más despacio')}
      ${sw('sfx', 'Efectos de sonido', 'Sonidos de acierto y error')}
      <div class="setting"><div style="flex:1"><b>Objetivo diario</b></div>
        <select onchange="A.setGoal(this.value)">${[30, 50, 100, 150].map((g) => `<option value="${g}" ${S.settings.goal === g ? 'selected' : ''}>${g} XP</option>`).join('')}</select></div>
      <div class="section-title">Audio</div>
      <div class="setting"><div style="flex:1"><b>🇫🇷 Francés</b><div class="muted small">Voz suiza (Ariane / Fabrice)</div></div>
        <button class="play" onclick="A.testVoice('fr')">▶</button></div>
      <div class="setting"><div style="flex:1"><b>🇩🇪 Alemán</b><div class="muted small">Voz suiza (Leni / Jan)</div></div>
        <button class="play" onclick="A.testVoice('de')">▶</button></div>
      <button class="btn block" onclick="A.downloadAudio(this)">📥 Descargar todos los audios (para usar sin conexión)</button>
      <div class="help" style="margin-top:8px">
        Los audios están grabados con voces neuronales de Suiza romanda y Suiza alemana. Se descargan al escucharlos por primera vez; con el botón de arriba los guardas todos de golpe (unos 15 MB).
        <br><br>Nota: no existen voces sintéticas que hablen dialecto suizo alemán; en las unidades de <i>Schwiizerdütsch</i> la voz suiza lee el texto en dialecto y el resultado es aproximado.
      </div>
      <div class="section-title">Instalar en el iPhone</div>
      <div class="help">Abre la app en <b>Safari</b> y:
        <ol><li>Toca el botón <b>Compartir</b> (cuadrado con flecha).</li>
        <li>Elige <b>Añadir a pantalla de inicio</b>.</li>
        <li>Ábrela desde el icono: funciona a pantalla completa y sin conexión.</li></ol></div>
      <div class="section-title">Datos</div>
      <button class="btn block" style="color:var(--bad)" onclick="A.reset()">🗑️ Borrar todo mi progreso</button>
      <p class="muted small" style="text-align:center;margin-top:16px">SwissHostress · tu progreso se guarda solo en este dispositivo</p>`;
  }

  // ---------- Acciones (API global para los onclick) ----------
  const A = window.A = {
    go,
    say: (t, slow) => speak(t, V.c || (L && L.c) || 'fr', slow),
    stop: stopAudio,
    downloadAudio: (btn) => downloadAllAudio(btn),
    testVoice: (id) => speak(id === 'fr' ? 'Bonjour et bienvenue à l\'hôtel !' : 'Grüezi und herzlich willkommen im Hotel!', id),
    startUnit(c, li, ui) {
      const u = COURSES[c].levels[li].units[ui];
      startLesson(c, buildUnitLesson(c, li, ui), { kind: 'unit', c, li, ui, title: u.title });
    },
    startReview(c) { startLesson(c, buildReviewLesson(c), { kind: 'review', c, title: 'Repaso de errores' }); },
    startDictation(c, li) { startLesson(c, buildDictation(c, li), { kind: 'dict', c, li, title: 'Dictado ' + COURSES[c].levels[li].name }); },
    again() { const m = V.r.meta; if (m.kind === 'unit') A.startUnit(m.c, m.li, m.ui); else if (m.kind === 'dict') A.startDictation(m.c, m.li); else A.startReview(m.c); },
    select(k) {
      if (L.answered) return;
      L.sel = k; render();
      const q = L.queue[L.i];
      if (q.speakAnswer) speak(q.options[k], L.c);
    },
    hint() { L.showHint = true; render(); const i = $('#answer'); if (i) i.focus(); },
    insert(ch) {
      const i = $('#answer'); if (!i) return;
      const s = i.selectionStart ?? i.value.length, e = i.selectionEnd ?? i.value.length;
      i.value = i.value.slice(0, s) + ch + i.value.slice(e);
      L.input = i.value; i.focus(); i.setSelectionRange(s + 1, s + 1);
      const b = $('#checkBtn'); if (b) b.disabled = !i.value.trim();
    },
    pickTile(bi) {
      if (L.answered || L.picked.includes(bi)) return;
      L.picked.push(bi); render();
    },
    unpick(k) { if (L.answered) return; L.picked.splice(k, 1); render(); },
    check() {
      if (L.answered) return;
      const q = L.queue[L.i];
      let ok = false; L.note = '';
      if (q.type === 'dict') {
        const i = $('#answer'); if (i) L.input = i.value;
        if (!L.input.trim()) return;
        const r = compareTyped(L.input, q.answer); ok = r.ok; L.note = r.note || '';
      } else if (q.type === 'order') {
        const given = L.picked.map((bi) => q.bank[bi].t);
        ok = norm(given.join(' ')) === norm(q.answer.join(' '));
      } else {
        if (L.sel === null) return;
        ok = q.options[L.sel] === q.answer;
      }
      L.answered = true; L.lastOk = ok;
      beep(ok);
      if (ok) {
        const pts = q.retry ? 5 : 10; L.xp += pts;
        if (!q.retry) L.firstOk++;
        if (L.meta.kind === 'review') removeMistake(L.c, q.ref);
      } else {
        addMistake(L.c, q.ref);
        if (!q.retry) {
          // Se repite al final de la lección
          const copy = Object.assign({}, q, { retry: true });
          if (copy.options) copy.options = shuffle(copy.options);
          if (copy.bank) copy.bank = shuffle(copy.bank);
          L.queue.push(copy);
        }
      }
      render();
      speak(q.item.t, L.c);
    },
    next() {
      L.i++; L.answered = false; L.sel = null; L.input = ''; L.picked = []; L.note = ''; L.showHint = false;
      if (L.i >= L.queue.length) return finishLesson();
      render(); window.scrollTo(0, 0); autoPlay();
    },
    quit() {
      if (L.i === 0 || confirm('¿Salir de la lección? Perderás el progreso de esta ronda.')) go('course', { c: L.c });
    },
    // Lectura
    readAll() { speakSeq(paragraphs(COURSES[V.c].levels[V.li].reading.text), V.c); },
    insertGap(ch) {
      const el = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.gap != null
        ? document.activeElement : A._lastGap;
      if (!el) { toast('Toca primero un hueco'); return; }
      const s = el.selectionStart ?? el.value.length;
      el.value = el.value.slice(0, s) + ch + el.value.slice(el.selectionEnd ?? s);
      el.focus(); el.setSelectionRange(s + 1, s + 1);
    },
    checkCloze() {
      const rd = COURSES[V.c].levels[V.li].reading;
      const answers = [...rd.text.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
      const res = answers.map((w, k) => {
        const el = document.querySelector(`[data-gap="${k}"]`); const given = el ? el.value : '';
        return { given, ok: given.trim() ? compareTyped(given, w).ok : false };
      });
      const good = res.filter((r) => r.ok).length;
      res.score = Math.round(good / answers.length * 100);
      res.xp = good * 5;
      saveReading('c', res.score, res.xp);
      beep(res.score >= 60);
      if (res.score === 100) confetti();
      V.cloze = res; render();
    },
    answerQ(qi, oi) { if (V.quiz) return; V.ans = V.ans || {}; V.ans[qi] = oi; render(); },
    checkQuiz() {
      const rd = COURSES[V.c].levels[V.li].reading;
      const good = rd.questions.filter((q, qi) => V.ans[qi] === q.a).length;
      const score = Math.round(good / rd.questions.length * 100), xp = good * 10;
      saveReading('q', score, xp);
      beep(score >= 60); if (score === 100) confetti();
      V.quiz = { score, xp }; render();
    },
    // Ajustes
    toggle(k) { S.settings[k] = !S.settings[k]; save(); render(); },
    setGoal(v) { S.settings.goal = +v; save(); },
    reset() {
      if (confirm('¿Seguro que quieres borrar todo tu progreso? No se puede deshacer.')) {
        localStorage.removeItem(KEY); S = load(); save(); toast('Progreso borrado'); go('home');
      }
    }
  };

  function saveReading(field, score, xp) {
    const k = `${V.c}/${V.li}`;
    S.reading[k] = S.reading[k] || {};
    S.reading[k][field] = Math.max(S.reading[k][field] || 0, score);
    const before = rank();
    addXP(xp); markPracticed(); save();
    if (rank() !== before) setTimeout(() => toast('🎖️ Nuevo rango: ' + rank()), 600);
  }

  function finishLesson() {
    const acc = Math.round(L.firstOk / L.total * 100);
    const stars = acc >= 90 ? 3 : acc >= 70 ? 2 : 1;
    let xp = L.xp + (acc === 100 ? 20 : 0);
    const before = rank();
    addXP(xp); markPracticed();
    if (L.meta.kind === 'unit') {
      const k = unitKey(L.c, L.meta.li, L.meta.ui);
      S.stars[k] = Math.max(S.stars[k] || 0, stars);
    }
    save();
    const r = { c: L.c, title: L.meta.title, stars, xp, acc, showStars: L.meta.kind === 'unit', rankUp: rank() !== before, again: true, meta: L.meta };
    L = null;
    go('result', { r, c: r.c });
    if (stars >= 2) confetti();
  }

  // Para reading: recordar el último hueco tocado (iOS pierde el foco al tocar un botón)
  document.addEventListener('focusin', (e) => { if (e.target.dataset && e.target.dataset.gap != null) A._lastGap = e.target; });

  // Preparar estado de las vistas de lectura al entrar
  const _go = go;
  A.go = (name, params = {}) => {
    if (name === 'reading') {
      const rd = COURSES[params.c].levels[params.li].reading;
      params.orders = rd.questions.map((q) => shuffle(q.options.map((_, i) => i)));
      params.ans = {}; params.quiz = null; params.cloze = null;
    }
    _go(name, params);
  };

  // ---------- Inicio ----------
  render();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
