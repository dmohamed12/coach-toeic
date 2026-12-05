{
const CATS = window.TOEIC_CATEGORIES, QS = window.TOEIC_QUESTIONS, PASS = window.TOEIC_PASSAGES;
const PARTS = window.TOEIC_PARTS, LEVELS = window.TOEIC_LEVELS, WEEK = window.TOEIC_WEEK;
const KEY = 'toeic-coach.v1';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LETTERS = 'ABCD';
const partOf = q => CATS[q.c].part;
const SECTIONS = { listening: { label: 'Listening', parts: [2, 3, 4] }, reading: { label: 'Reading', parts: [5, 6, 7] } };

// ---------- Stockage ----------
const DEFAULT_PROFILE = { L: 265, R: 186, target: 785, history: [] };
let saved = true, state = { answers: [], profile: { ...DEFAULT_PROFILE } };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) state = JSON.parse(raw);
  if (!Array.isArray(state.answers)) state.answers = [];
  state.profile = { ...DEFAULT_PROFILE, ...(state.profile || {}) };
} catch (e) { saved = false; }
function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { saved = false; } }
function record(q, ok) { state.answers.push({ id: q.id, c: q.c, ok, t: Date.now() }); if (state.answers.length > 3000) state.answers.splice(0, state.answers.length - 3000); persist(); }

// ---------- Analyse des erreurs ----------
// Taux d'erreur pondéré : les réponses récentes comptent plus (×0,8 par réponse plus ancienne),
// avec un a priori de 50 % (poids 2) pour ne pas conclure sur 1 ou 2 réponses.
function stats(list) {
  const n = list.length, right = list.filter(a => a.ok).length;
  let w = 1, sw = 0, swrong = 0;
  for (let i = n - 1, k = 0; i >= 0 && k < 20; i--, k++) { sw += w; if (!list[i].ok) swrong += w; w *= 0.8; }
  const recent = list.slice(-10);
  return { n, right, rate: n ? right / n : null, err: (swrong + 1) / (sw + 2), recent: recent.length, recentWrong: recent.filter(a => !a.ok).length };
}
const known = a => CATS[a.c];
const catStats = c => ({ c, ...stats(state.answers.filter(a => a.c === c)) });
const partStats = p => ({ p, ...stats(state.answers.filter(a => known(a) && CATS[a.c].part === p)) });
function lastResult() { const m = {}; for (const a of state.answers) m[a.id] = a.ok; return m; }
const levelFor = (section, score) => LEVELS[section].find(l => score <= l.max) || LEVELS[section].at(-1);

// Objectif découpé en Listening / Reading (le Listening monte en général plus vite).
function targetSplit() {
  const { target } = state.profile;
  const L = Math.min(495, Math.round(target * 0.55 / 5) * 5);
  return { L, R: Math.min(495, target - L) };
}

// Priorité d'une partie = taux d'erreur × poids de la partie à l'examen × bonus si ton niveau ETS la désigne
// × bonus pour la section la plus loin de son objectif.
function priorities() {
  const pr = state.profile, ts = targetSplit();
  const gapL = Math.max(0, ts.L - pr.L) / Math.max(ts.L, 1), gapR = Math.max(0, ts.R - pr.R) / Math.max(ts.R, 1);
  return Object.keys(PARTS).map(Number).map(p => {
    const part = PARTS[p], st = partStats(p), lvl = levelFor(part.section, part.section === 'listening' ? pr.L : pr.R);
    const focus = lvl.focus.includes(p);
    const gap = part.section === 'listening' ? gapL : gapR;
    const score = st.err * Math.sqrt(part.exam / 30) * (focus ? 1.35 : 1) * (0.7 + gap);
    return { p, st, focus, score, lvl };
  }).sort((a, b) => b.score - a.score);
}

// ---------- Choix des questions (les questions d'un même texte ou audio restent ensemble) ----------
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function units(list) {
  const m = new Map();
  for (const q of list) { const k = q.p || q.id; if (!m.has(k)) m.set(k, []); m.get(k).push(q); }
  return [...m.values()];
}
function weightedUnits(list, weight, n) {
  const items = units(list).map(u => ({ u, w: Math.max(u.reduce((s, q) => s + weight(q), 0) / u.length, 0.001) }));
  const out = [];
  while (out.length < n && items.length) {
    let r = Math.random() * items.reduce((s, x) => s + x.w, 0), i = 0;
    while ((r -= items[i].w) > 0 && i < items.length - 1) i++;
    out.push(...items.splice(i, 1)[0].u);
  }
  return out;
}
const qWeight = last => q => last[q.id] === false ? 3 : last[q.id] === undefined ? 1.5 : 0.5;
function buildTargeted(n = 10) {
  const last = lastResult(), pri = Object.fromEntries(priorities().map(x => [x.p, x.score]));
  return weightedUnits(QS, q => (pri[partOf(q)] ** 2) * qWeight(last)(q), n);
}
const buildPart = (p, n = 10) => weightedUnits(QS.filter(q => partOf(q) === p), qWeight(lastResult()), n);
const buildCategory = (c, n = 8) => weightedUnits(QS.filter(q => q.c === c), qWeight(lastResult()), n);
const buildSection = (s, n = 12) => weightedUnits(QS.filter(q => SECTIONS[s].parts.includes(partOf(q))), qWeight(lastResult()), n);
function buildMistakes() { const last = lastResult(); return units(QS.filter(q => last[q.id] === false)).flat(); }

// ---------- Audio ----------
// Partie 2 : audio/<id question>.mp3 ; Parties 3 et 4 : audio/<id du texte>.mp3. Repli : synthèse vocale.
let tts = null;
if (window.claude && typeof window.claude.use === 'function') window.claude.use('tts').then(t => { tts = t; }).catch(() => {});
const synth = window.speechSynthesis;
const player = new Audio();
player.preload = 'auto';
const audioId = q => q.p && PASS[q.p]?.audio ? q.p : q.id;
const hasAudio = q => q.l || (q.p && PASS[q.p]?.audio);
function preloadAudio(q) { if (q && hasAudio(q)) { const a = new Audio(); a.preload = 'auto'; a.src = `audio/${audioId(q)}.mp3`; } }
function fallbackLines(q) {
  if (q.l) return [q.q, ...q.o.map((o, i) => LETTERS[i] + '. ' + o)];
  return PASS[q.p].script.map(l => l[1]);
}
function speakFallback(q) {
  const lines = fallbackLines(q);
  if (tts) return tts.speak(lines.map(text => ({ text, language: 'en' }))).catch(() => {});
  if (synth) {
    synth.cancel();
    const voices = synth.getVoices().filter(v => /^en[-_](US|GB)/i.test(v.lang));
    const voice = voices.find(v => /natural|neural|google|samantha|daniel/i.test(v.name)) || voices[0];
    lines.forEach(text => { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = 0.92; synth.speak(u); });
  } else if (S) { S.showText = true; renderQuestion(); }
}
function play(q) {
  stopAudio();
  player.src = `audio/${audioId(q)}.mp3`;
  player.onerror = () => speakFallback(q);
  player.play().catch(() => speakFallback(q));
}
function stopAudio() { try { player.pause(); player.onerror = null; if (tts) tts.stop(); if (synth) synth.cancel(); } catch (e) {} }

// ---------- Session de quiz ----------
let S = null;
function startSession(qs, title) {
  if (!qs.length) return route();
  S = { title, qs: qs.map(q => ({ q, order: q.l ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i)) })), i: 0, answered: null, results: [], showText: false };
  renderQuestion();
  window.scrollTo(0, 0);
}
function setNav(html) { $('#topnav').innerHTML = html; }

function renderQuestion() {
  const { q, order } = S.qs[S.i];
  const p = partOf(q), part = PARTS[p], passage = q.p && PASS[q.p];
  const isAudioSet = passage && passage.audio;
  const hideText = q.l && !S.showText && S.answered === null;
  const prevSame = S.i > 0 && S.qs[S.i - 1].q.p && S.qs[S.i - 1].q.p === q.p;
  $('#hero').innerHTML = `<h1>${esc(S.title)}</h1><p class="lead">Question ${S.i + 1} sur ${S.qs.length} · Partie ${p} · ${esc(part.name)}</p>`;
  setNav(`<button class="ghost" id="quit">Quitter</button>`);
  const opts = order.map((oi, pos) => {
    let cls = '';
    if (S.answered !== null) { if (oi === q.a) cls = 'ok'; else if (oi === S.answered) cls = 'bad'; }
    const label = hideText ? `Réponse ${LETTERS[pos]}` : esc(q.o[oi]);
    return `<button class="opt ${cls}" data-oi="${oi}" ${S.answered !== null ? 'disabled' : ''}><span class="bub">${LETTERS[pos]}</span><span>${label}</span></button>`;
  }).join('');
  let fb = '';
  if (S.answered !== null) {
    const ok = S.answered === q.a, good = LETTERS[order.indexOf(q.a)];
    fb = `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Bonne réponse' : 'Pas tout à fait : la bonne réponse était ' + good}</b>${esc(q.e)}</div>
      <div class="row" style="margin-top:16px"><button id="next">${S.i + 1 < S.qs.length ? 'Question suivante' : 'Voir mes résultats'}</button><span class="note">ou touche Entrée</span></div>`;
  }
  let media = '';
  if (q.l) media = `<div class="listen"><button id="play">Écouter</button>${hideText ? '<button class="ghost" id="show">Afficher le texte</button>' : ''}<span class="note">À l'examen, tout est oral et passe une seule fois. Ici tu peux réécouter.</span></div>`;
  else if (isAudioSet) {
    const tip = prevSame ? 'Même enregistrement que la question précédente.' : 'Lis d\'abord la question, puis écoute.';
    const script = S.answered !== null ? `<details class="script"><summary>Voir la transcription</summary>${passage.script.map(([sp, t]) => `<p><b>${sp === 'W' ? 'Woman' : 'Man'} :</b> ${esc(t)}</p>`).join('')}</details>` : '';
    media = `<div class="listen"><button id="play">Écouter ${passage.intro === 'conversation' ? 'la conversation' : 'le message'}</button><span class="note">${tip}</span></div>${script}`;
  } else if (passage) media = `<div class="passage"><b>${esc(passage.title)}</b>\n\n${esc(passage.text)}</div>`;
  $('#main').innerHTML = `<div class="card">
    <div class="qhead"><span class="chip">Partie ${p} · ${esc(CATS[q.c].label)}</span><span class="note">${S.results.filter(r => r.ok).length} bonne(s) réponse(s)</span></div>
    <div class="prog"><i style="width:${(S.i / S.qs.length) * 100}%"></i></div>
    <p class="tipline"><b>Stratégie :</b> ${esc(part.strategies[0])}</p>
    ${media}
    <p class="qtext">${hideText ? 'Écoute la question.' : esc(q.q)}</p>
    <div class="opts">${opts}</div>${fb}</div>`;
  if (S.answered !== null) $('#next').focus();
  else { preloadAudio(q); preloadAudio(S.qs[S.i + 1]?.q); }
}

function answer(oi) {
  if (!S || S.answered !== null) return;
  const { q } = S.qs[S.i];
  S.answered = oi;
  const ok = oi === q.a;
  S.results.push({ q, ok });
  record(q, ok);
  renderQuestion();
}
function next() {
  const cur = S.qs[S.i].q, nxt = S.qs[S.i + 1]?.q;
  if (!(nxt && cur.p && nxt.p === cur.p && PASS[cur.p]?.audio)) stopAudio();
  if (S.i + 1 >= S.qs.length) return results();
  S.i++; S.answered = null; S.showText = false;
  renderQuestion();
}

function results() {
  stopAudio();
  const r = S.results, good = r.filter(x => x.ok).length;
  const byPart = {};
  for (const x of r) { const b = byPart[partOf(x.q)] ||= { n: 0, ok: 0 }; b.n++; if (x.ok) b.ok++; }
  const wrong = r.filter(x => !x.ok);
  setNav(`<button class="ghost" data-go="plan">Mon plan</button>`);
  $('#hero').innerHTML = `<h1>Session terminée</h1><p class="lead">${esc(S.title)}</p>`;
  $('#main').innerHTML = `<div class="card">
    <div class="row" style="gap:24px;align-items:flex-end"><div class="res-score">${good}/${r.length}</div><p class="muted" style="margin:0 0 8px">${Math.round(good / r.length * 100)} % de bonnes réponses</p></div>
    <h3 style="margin-top:22px">Par partie</h3>
    <div class="cats">${Object.entries(byPart).map(([p, b]) => meterRow(`Partie ${p}`, PARTS[p].name, b.ok / b.n, `${b.ok}/${b.n}`, '')).join('')}</div>
    ${wrong.length ? `<h3 style="margin-top:22px">À revoir</h3><div class="revlist">${wrong.map(x => revItem(x.q)).join('')}</div>` : ''}
    <div class="row" style="margin-top:22px"><button data-act="targeted">Continuer avec un entraînement ciblé</button><button class="ghost" data-go="plan">Voir mon plan</button></div></div>`;
  S = null;
  window.scrollTo(0, 0);
}

function revItem(q) {
  return `<div class="rev"><span class="chip">Partie ${partOf(q)} · ${esc(CATS[q.c].label)}</span><p><b>${esc(q.q)}</b></p><p>Bonne réponse : ${esc(q.o[q.a])}</p><p class="muted">${esc(q.e)}</p></div>`;
}
function meterRow(label, sub, rate, count, btn) {
  const pct = rate === null ? null : Math.round(rate * 100);
  const cls = pct === null ? '' : pct < 60 ? 'low' : pct < 80 ? 'mid' : '';
  return `<div class="cat"><div>${esc(label)}<small>${esc(sub)}</small></div>
    <div class="meter" aria-hidden="true"><i class="${cls}" style="width:${pct ?? 0}%"></i></div>
    <div class="pct">${pct === null ? '<span class="muted">pas encore</span>' : pct + ' %'}<small class="muted">${count}</small></div>${btn}</div>`;
}

// ---------- Navigation ----------
function nav(active) {
  const last = lastResult(), mistakes = QS.filter(q => last[q.id] === false).length;
  const tabs = [['plan', 'Mon plan'], ['listening', 'Listening'], ['reading', 'Reading'], ['erreurs', `Mes erreurs${mistakes ? ' (' + mistakes + ')' : ''}`]];
  setNav(`<nav class="tabs">${tabs.map(([k, l]) => `<button class="tab ${k === active ? 'on' : ''}" data-go="${k}" ${k === active ? 'aria-current="page"' : ''}>${l}</button>`).join('')}</nav>`);
}
function route() {
  stopAudio(); S = null;
  const h = location.hash.slice(1);
  if (h === 'listening' || h === 'reading') sectionView(h);
  else if (h === 'erreurs') review();
  else plan();
  window.scrollTo(0, 0);
}
function go(name) { if (location.hash.slice(1) === name) route(); else location.hash = name; }

// ---------- Mon plan ----------
function scoreBar(label, cur, tgt) {
  return `<div class="sbar"><div class="row" style="justify-content:space-between"><b>${label}</b><span>${cur} <span class="dim">/ objectif ${tgt}</span></span></div>
    <div class="track"><i style="width:${Math.min(100, cur / 495 * 100)}%"></i><em style="left:${Math.min(100, tgt / 495 * 100)}%"></em></div></div>`;
}
function plan() {
  nav('plan');
  const pr = state.profile, ts = targetSplit(), total = pr.L + pr.R, gap = Math.max(0, pr.target - total);
  const pri = priorities(), top = pri[0], part = PARTS[top.p];
  const secScore = part.section === 'listening' ? pr.L : pr.R;
  const why = top.st.n >= 2
    ? `Sur le site, tu réussis ${Math.round(top.st.rate * 100)} % de cette partie (${top.st.right}/${top.st.n}).`
    : `Ton score ${SECTIONS[part.section].label} (${secScore}) correspond au niveau ETS ${top.lvl.band}. Ce qui te coûte des points : ${top.lvl.hard.charAt(0).toLowerCase() + top.lvl.hard.slice(1)}`;
  $('#hero').innerHTML = `
    <h1>${gap ? `Objectif ${pr.target} : encore ${gap} points à gagner` : `Objectif ${pr.target} atteint, bravo`}</h1>
    <p class="lead">Dernier score : ${total} (Listening ${pr.L}, Reading ${pr.R}). Le site analyse tes erreurs partie par partie et te dit quelle stratégie travailler.</p>
    <div class="scores">${scoreBar('Listening', pr.L, ts.L)}${scoreBar('Reading', pr.R, ts.R)}
      <div id="editbox"><button class="ghost" id="edit">Modifier mon score ou mon objectif</button></div></div>
    <div class="reco"><span class="tag">Ta priorité maintenant</span>
      <h2>Partie ${top.p} · ${esc(part.name)}</h2>
      <p>${esc(why)}</p>
      <p class="key"><b>La stratégie à appliquer :</b> ${esc(part.strategies[0])}</p>
      <div class="row"><button data-act="part" data-p="${top.p}">S'entraîner sur la Partie ${top.p}</button><button class="ghost" data-go="${part.section}">Toutes les stratégies ${SECTIONS[part.section].label}</button></div></div>`;
  const lv = s => { const sc = s === 'listening' ? pr.L : pr.R, l = levelFor(s, sc); return `<div class="card lvl"><h3>${SECTIONS[s].label} · ${sc} points <span class="dim">(niveau ETS ${l.band})</span></h3>
      <p><b>Ce que tu sais faire :</b> ${esc(l.can)}</p><p><b>Ce qui te coûte des points :</b> ${esc(l.hard)}</p>
      <p><b>Parties à travailler en premier :</b> ${l.focus.map(p => `<a href="#${s}">Partie ${p}</a>`).join(', ')}</p></div>`; };
  $('#main').innerHTML = `
    <h2>Ce que dit ton score</h2>
    <p class="muted">D'après les <a href="https://www.ets.org/pdfs/toeic/toeic-listening-reading-score-descriptors.pdf">descripteurs officiels d'ETS</a> pour ton niveau.</p>
    <div class="grid2">${lv('listening')}${lv('reading')}</div>
    <h2 style="margin-top:32px">Tes priorités, de la plus urgente à la moins urgente</h2>
    <div class="card"><div class="cats">${pri.map(x => meterRow(`Partie ${x.p} · ${PARTS[x.p].name}`, `${SECTIONS[PARTS[x.p].section].label}${x.focus ? ' · conseillée pour ton niveau' : ''}`, x.st.rate, x.st.n ? `${x.st.right}/${x.st.n}` : `${QS.filter(q => partOf(q) === x.p).length} questions`, `<button class="ghost" data-act="part" data-p="${x.p}">S'entraîner</button>`)).join('')}</div></div>
    <h2 style="margin-top:32px">Ton programme de la semaine (20 à 30 min par jour)</h2>
    <div class="card"><ul class="week">${WEEK.map(([d, t]) => `<li><b>${d}</b><span>${esc(t)}</span></li>`).join('')}</ul></div>
    ${pr.history.length ? `<h2 style="margin-top:32px">Historique de mes scores</h2><div class="card"><ul class="week">${pr.history.map(h => `<li><b>${esc(h.d)}</b><span>${h.L + h.R} (L ${h.L}, R ${h.R})</span></li>`).join('')}</ul></div>` : ''}
    <div class="row" style="margin-top:22px;justify-content:space-between">
      <div class="row"><button data-act="targeted">Entraînement ciblé (10 questions)</button></div>
      <div id="resetbox">${state.answers.length ? '<button class="ghost" id="reset">Effacer mes réponses</button>' : ''}</div></div>
    ${saved ? '' : '<p class="note">Ce navigateur bloque l\'enregistrement local : ta progression sera perdue en fermant la page.</p>'}`;
}
function editForm() {
  const pr = state.profile;
  $('#editbox').innerHTML = `<form class="edit" id="scoreform">
    <label>Listening<input type="number" id="fL" min="5" max="495" step="5" value="${pr.L}" required></label>
    <label>Reading<input type="number" id="fR" min="5" max="495" step="1" value="${pr.R}" required></label>
    <label>Objectif total<input type="number" id="fT" min="10" max="990" step="5" value="${pr.target}" required></label>
    <div class="row"><button type="submit">Enregistrer</button><button type="button" class="ghost" id="cancel">Annuler</button></div></form>`;
  $('#fL').focus();
}
document.addEventListener('submit', e => {
  if (e.target.id !== 'scoreform') return;
  e.preventDefault();
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));
  const pr = state.profile, L = clamp($('#fL').value, 5, 495), R = clamp($('#fR').value, 5, 495);
  if (L !== pr.L || R !== pr.R) {
    const d = new Date(), day = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    if (!pr.history.length) pr.history.push({ d: 'Score de départ', L: pr.L, R: pr.R });
    pr.history.push({ d: day, L, R });
  }
  pr.L = L; pr.R = R; pr.target = clamp($('#fT').value, 10, 990);
  persist(); plan();
});

// ---------- Onglets Listening / Reading ----------
function sectionView(s) {
  nav(s);
  const sec = SECTIONS[s], pr = state.profile, ts = targetSplit();
  const cur = s === 'listening' ? pr.L : pr.R, tgt = s === 'listening' ? ts.L : ts.R, lvl = levelFor(s, cur);
  $('#hero').innerHTML = `<h1>${sec.label} · Parties ${sec.parts.join(', ')}</h1>
    <p class="lead">Ton score : ${cur} sur 495, objectif ${tgt}. Niveau ETS ${lvl.band} : commence par la Partie ${lvl.focus[0]}.</p>
    <div class="row" style="margin-top:18px"><button data-act="section" data-s="${s}">Série mixte ${sec.label} (12 questions)</button></div>`;
  $('#main').innerHTML = sec.parts.map(p => {
    const part = PARTS[p], st = partStats(p), focus = lvl.focus.includes(p), n = QS.filter(q => partOf(q) === p).length;
    const skills = p === 5 ? `<h3 style="margin-top:22px">Tes compétences en Partie 5</h3><div class="cats">${Object.keys(CATS).filter(c => CATS[c].part === 5).map(catStats).sort((a, b) => (b.n ? b.err : -1) - (a.n ? a.err : -1)).map(x => meterRow(CATS[x.c].label, CATS[x.c].group, x.rate, x.n ? `${x.right}/${x.n}` : `${QS.filter(q => q.c === x.c).length} q.`, `<button class="ghost" data-act="cat" data-c="${x.c}">Pratiquer</button>`)).join('')}</div>` : '';
    return `<section class="card part" id="partie-${p}">
      <div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2>Partie ${p} · ${esc(part.name)}</h2><p class="muted" style="margin:6px 0 0">${esc(part.what)} ${part.exam} questions à l'examen.</p></div>${focus ? '<span class="badge">Priorité pour ton niveau</span>' : ''}</div>
      <div style="margin:10px 0">${meterRow('Tes résultats sur le site', `${n} questions disponibles`, st.rate, st.n ? `${st.right}/${st.n}` : '', '')}</div>
      <h3>Stratégies pour gagner des points</h3>
      <ol class="strat">${part.strategies.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
      <div class="row"><button data-act="part" data-p="${p}">S'entraîner sur la Partie ${p}</button></div>${skills}</section>`;
  }).join('');
}

function review() {
  nav('erreurs');
  const list = buildMistakes();
  $('#hero').innerHTML = `<h1>Mes erreurs</h1><p class="lead">${list.length ? `${list.length} question(s) ratée(s) la dernière fois que tu les as vues.` : 'Aucune erreur à revoir pour l\'instant.'}</p>
    ${list.length ? '<div class="row" style="margin-top:18px"><button data-act="redo">Refaire ces questions</button></div>' : ''}`;
  $('#main').innerHTML = list.length ? `<div class="revlist">${list.map(revItem).join('')}</div>` : '<div class="card"><p>Lance une série depuis « Mon plan » : tes erreurs apparaîtront ici avec leur explication.</p></div>';
}

// ---------- Événements ----------
document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.classList.contains('opt')) return answer(Number(t.dataset.oi));
  if (t.id === 'next') return next();
  if (t.id === 'play' && S) return play(S.qs[S.i].q);
  if (t.id === 'show' && S) { S.showText = true; return renderQuestion(); }
  if (t.id === 'quit') return route();
  if (t.id === 'edit') return editForm();
  if (t.id === 'cancel') return plan();
  if (t.id === 'reset') { $('#resetbox').innerHTML = `<div class="confirm row">Effacer toutes tes réponses ? <button id="reset-yes">Oui, effacer</button><button class="ghost" id="reset-no">Annuler</button></div>`; return; }
  if (t.id === 'reset-yes') { state.answers = []; persist(); return plan(); }
  if (t.id === 'reset-no') return plan();
  if (t.dataset.go) return go(t.dataset.go);
  const act = t.dataset.act;
  if (act === 'targeted') startSession(buildTargeted(10), 'Entraînement ciblé');
  else if (act === 'part') startSession(buildPart(Number(t.dataset.p)), `Partie ${t.dataset.p} · ${PARTS[t.dataset.p].name}`);
  else if (act === 'section') startSession(buildSection(t.dataset.s), `Série mixte ${SECTIONS[t.dataset.s].label}`);
  else if (act === 'cat') startSession(buildCategory(t.dataset.c), `Partie 5 · ${CATS[t.dataset.c].label}`);
  else if (act === 'redo') startSession(buildMistakes(), 'Revoir mes erreurs');
});
document.addEventListener('keydown', e => {
  if (!S || e.target.closest('input,textarea')) return;
  if (S.answered === null) {
    const k = e.key.toUpperCase(), pos = '1234'.includes(k) ? Number(k) - 1 : LETTERS.indexOf(k);
    const btns = document.querySelectorAll('.opt');
    if (pos >= 0 && pos < btns.length) { e.preventDefault(); btns[pos].click(); }
  } else if (e.key === 'Enter' && document.activeElement?.id !== 'next') { e.preventDefault(); next(); }
});
window.addEventListener('hashchange', route);
route();
}
