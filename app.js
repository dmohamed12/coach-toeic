{
const CATS = window.TOEIC_CATEGORIES, QS = window.TOEIC_QUESTIONS, PASS = window.TOEIC_PASSAGES;
const BYID = Object.fromEntries(QS.map(q => [q.id, q]));
const KEY = 'toeic-coach.v1';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LETTERS = 'ABCD';

// ---------- Stockage ----------
let saved = true, state = { answers: [] };
try { const raw = localStorage.getItem(KEY); if (raw) state = JSON.parse(raw); if (!Array.isArray(state.answers)) state.answers = []; }
catch (e) { saved = false; }
function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { saved = false; } }
function record(q, ok) { state.answers.push({ id: q.id, c: q.c, ok, t: Date.now() }); if (state.answers.length > 3000) state.answers.splice(0, state.answers.length - 3000); persist(); }

// ---------- Analyse des erreurs ----------
// Taux d'erreur pondéré : les réponses récentes comptent plus (facteur 0,8 par réponse plus ancienne),
// avec un a priori de 50 % (poids 2) pour ne pas tirer de conclusion sur 1 ou 2 réponses.
function catStats(c) {
  const list = state.answers.filter(a => a.c === c);
  const n = list.length, right = list.filter(a => a.ok).length;
  let w = 1, sw = 0, swrong = 0;
  for (let i = list.length - 1, k = 0; i >= 0 && k < 20; i--, k++) { sw += w; if (!list[i].ok) swrong += w; w *= 0.8; }
  const err = (swrong + 1) / (sw + 2);
  const recent = list.slice(-10), recentWrong = recent.filter(a => !a.ok).length;
  return { c, n, right, rate: n ? right / n : null, err, recent: recent.length, recentWrong };
}
function allStats() { return Object.keys(CATS).map(catStats); }
function lastResult() { const m = {}; for (const a of state.answers) m[a.id] = a.ok; return m; }

function recommendation() {
  const st = allStats(), tried = st.filter(s => s.n >= 2);
  if (!state.answers.length) return { kind: 'start' };
  const weak = tried.filter(s => s.err >= 0.3).sort((a, b) => b.err - a.err);
  if (weak.length) return { kind: 'weak', main: weak[0], others: weak.slice(1, 3) };
  const untried = st.filter(s => s.n < 2);
  if (untried.length) return { kind: 'untried', main: untried[0], others: untried.slice(1, 3) };
  return { kind: 'good', main: [...st].sort((a, b) => b.err - a.err)[0] };
}

// ---------- Choix des questions ----------
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function weightedPick(pool, weight, n) {
  const out = [], items = pool.map(q => ({ q, w: Math.max(weight(q), 0.001) }));
  while (out.length < n && items.length) {
    let r = Math.random() * items.reduce((s, x) => s + x.w, 0), i = 0;
    while ((r -= items[i].w) > 0 && i < items.length - 1) i++;
    out.push(items.splice(i, 1)[0].q);
  }
  return out;
}
// Regroupe les questions d'un même texte pour ne pas sauter d'un texte à l'autre.
const groupPassages = list => [...list].sort((a, b) => (a.p ? 1 : 0) - (b.p ? 1 : 0) || String(a.p).localeCompare(String(b.p)));

function buildTargeted(n = 10) {
  const errs = Object.fromEntries(allStats().map(s => [s.c, s.err])), last = lastResult();
  return groupPassages(weightedPick(QS, q => {
    let w = errs[q.c] ** 2;
    if (last[q.id] === false) w *= 3; else if (last[q.id] === undefined) w *= 1.5; else w *= 0.4;
    return w;
  }, n));
}
function buildDiagnostic() {
  const out = [];
  for (const c of Object.keys(CATS)) out.push(...shuffle(QS.filter(q => q.c === c)).slice(0, 2));
  return groupPassages(out);
}
function buildCategory(c, n = 8) {
  const last = lastResult();
  return groupPassages(weightedPick(QS.filter(q => q.c === c), q => last[q.id] === false ? 3 : last[q.id] === undefined ? 2 : 1, n));
}
function buildMistakes() { const last = lastResult(); return groupPassages(shuffle(QS.filter(q => last[q.id] === false))); }

// ---------- Audio (écoute) ----------
// Chaque question d'écoute a un enregistrement audio/<id>.mp3 (voix neuronales, accents US et UK).
// Si le fichier ne se charge pas, on se rabat sur la synthèse vocale (Claude, puis navigateur).
let tts = null;
if (window.claude && typeof window.claude.use === 'function') window.claude.use('tts').then(t => { tts = t; }).catch(() => {});
const synth = window.speechSynthesis;
const player = new Audio();
player.preload = 'auto';
function audioAvailable() { return true; }
function preloadAudio(q) { if (q && q.l) { const a = new Audio(); a.preload = 'auto'; a.src = `audio/${q.id}.mp3`; } }
function speakFallback(q) {
  const lines = [q.q, ...q.o.map((o, i) => LETTERS[i] + '. ' + o)];
  if (tts) return tts.speak(lines.map(text => ({ text, language: 'en' }))).catch(() => {});
  if (synth) {
    synth.cancel();
    const voices = synth.getVoices().filter(v => /^en[-_](US|GB)/i.test(v.lang));
    const voice = voices.find(v => /natural|neural|google|samantha|daniel/i.test(v.name)) || voices[0];
    lines.forEach(text => { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = 0.92; synth.speak(u); });
  } else { S.showText = true; renderQuestion(); }
}
function speakQuestion(q) {
  stopAudio();
  player.src = `audio/${q.id}.mp3`;
  player.onerror = () => speakFallback(q);
  player.play().catch(() => speakFallback(q));
}
function stopAudio() { try { player.pause(); player.onerror = null; if (tts) tts.stop(); if (synth) synth.cancel(); } catch (e) {} }

// ---------- Session de quiz ----------
let S = null;
function startSession(qs, title) {
  if (!qs.length) return home();
  S = { title, qs: qs.map(q => ({ q, order: q.l ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i)) })), i: 0, answered: null, results: [], showText: false };
  renderQuestion();
  window.scrollTo(0, 0);
}

function renderQuestion() {
  const { q, order } = S.qs[S.i];
  const cat = CATS[q.c], passage = q.p && PASS[q.p];
  const hideText = q.l && audioAvailable() && !S.showText && S.answered === null;
  $('#hero').innerHTML = `<h1>${esc(S.title)}</h1><p class="lead">Question ${S.i + 1} sur ${S.qs.length}</p>`;
  $('#topnav').innerHTML = `<button class="ghost" id="quit">Quitter</button>`;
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
  const listen = q.l ? `<div class="listen">${audioAvailable() ? `<button id="play">Écouter</button>${hideText ? '<button class="ghost" id="show">Afficher le texte</button>' : ''}<span class="note">Écoute la question puis les réponses A, B et C. Tu peux réécouter autant que tu veux.</span>` : '<span class="note">Audio indisponible dans ce navigateur : lis la question et les réponses.</span>'}</div>` : '';
  $('#main').innerHTML = `<div class="card">
    <div class="qhead"><span class="chip">${esc(cat.group)} · ${esc(cat.label)}</span><span class="note">${S.results.filter(r => r.ok).length} bonne(s) réponse(s)</span></div>
    <div class="prog"><i style="width:${(S.i / S.qs.length) * 100}%"></i></div>
    ${passage ? `<div class="passage"><b>${esc(passage.title)}</b>\n\n${esc(passage.text)}</div>` : ''}
    ${listen}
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
  stopAudio();
  if (S.i + 1 >= S.qs.length) return results();
  S.i++; S.answered = null; S.showText = false;
  renderQuestion();
}

function results() {
  const r = S.results, good = r.filter(x => x.ok).length;
  const byCat = {};
  for (const x of r) { const b = byCat[x.q.c] ||= { n: 0, ok: 0 }; b.n++; if (x.ok) b.ok++; }
  const wrong = r.filter(x => !x.ok);
  $('#topnav').innerHTML = `<button class="ghost" id="home">Accueil</button>`;
  $('#hero').innerHTML = `<h1>Session terminée</h1><p class="lead">${esc(S.title)}</p>`;
  $('#main').innerHTML = `<div class="card">
    <div class="row" style="gap:24px;align-items:flex-end"><div class="res-score">${good}/${r.length}</div><p class="muted" style="margin:0 0 8px">${Math.round(good / r.length * 100)} % de bonnes réponses</p></div>
    <h3 style="margin-top:22px">Par compétence</h3>
    <div class="cats">${Object.entries(byCat).map(([c, b]) => catRow(CATS[c].label, CATS[c].group, b.ok / b.n, `${b.ok}/${b.n}`, '')).join('')}</div>
    ${wrong.length ? `<h3 style="margin-top:22px">À revoir</h3><div class="revlist">${wrong.map(x => revItem(x.q)).join('')}</div>` : ''}
    <div class="row" style="margin-top:22px"><button data-act="targeted">Continuer avec un entraînement ciblé</button><button class="ghost" id="home2">Voir mes recommandations</button></div></div>`;
  S = null;
  window.scrollTo(0, 0);
}

function revItem(q) {
  return `<div class="rev"><span class="chip">${esc(CATS[q.c].label)}</span><p><b>${esc(q.q)}</b></p><p>Bonne réponse : ${esc(q.o[q.a])}</p><p class="muted">${esc(q.e)}</p></div>`;
}
function catRow(label, group, rate, count, btn) {
  const pct = rate === null ? null : Math.round(rate * 100);
  const cls = pct === null ? '' : pct < 60 ? 'low' : pct < 80 ? 'mid' : '';
  return `<div class="cat"><div>${esc(label)}<small>${esc(group)}</small></div>
    <div class="meter" aria-hidden="true"><i class="${cls}" style="width:${pct ?? 0}%"></i></div>
    <div class="pct">${pct === null ? '<span class="muted">pas encore</span>' : pct + ' %'}<small class="muted">${count}</small></div>${btn}</div>`;
}

// ---------- Accueil ----------
function home() {
  stopAudio(); S = null;
  const st = allStats(), total = state.answers.length, ok = state.answers.filter(a => a.ok).length;
  const rec = recommendation(), last = lastResult();
  const mistakes = QS.filter(q => last[q.id] === false).length;
  let title, text, actions;
  if (rec.kind === 'start') {
    title = 'Commence par le test de positionnement';
    text = `18 questions, 2 par compétence, pour repérer tes points faibles. Ensuite je te dirai quoi travailler en priorité.`;
    actions = `<button data-act="diag">Lancer le test (18 questions)</button><button class="ghost" data-act="quick">Juste 10 questions au hasard</button>`;
  } else if (rec.kind === 'weak') {
    const m = rec.main, cat = CATS[m.c];
    title = `Travaille en priorité : ${cat.label}`;
    text = `Tu as raté ${m.recentWrong} question(s) sur tes ${m.recent} dernières dans cette compétence. ${cat.tip}` +
      (rec.others.length ? ` Ensuite : ${rec.others.map(o => CATS[o.c].label).join(' et ')}.` : '');
    actions = `<button data-act="cat" data-c="${m.c}">Travailler ${esc(cat.label.toLowerCase())}</button><button class="ghost" data-act="targeted">Entraînement ciblé (10 questions)</button>`;
  } else if (rec.kind === 'untried') {
    const cat = CATS[rec.main.c];
    title = `Essaie maintenant : ${cat.label}`;
    text = `Tes résultats sont bons sur ce que tu as déjà travaillé. Je n'ai pas encore assez de réponses sur cette compétence pour la juger. ${cat.tip}`;
    actions = `<button data-act="cat" data-c="${rec.main.c}">Travailler ${esc(cat.label.toLowerCase())}</button><button class="ghost" data-act="targeted">Entraînement ciblé</button>`;
  } else {
    title = 'Très bon niveau partout';
    text = `Aucune compétence ne ressort comme faible. Continue l'entraînement ciblé pour garder le rythme ; ta compétence la moins solide est ${CATS[rec.main.c].label.toLowerCase()}.`;
    actions = `<button data-act="targeted">Entraînement ciblé (10 questions)</button>`;
  }
  $('#topnav').innerHTML = mistakes ? `<button class="ghost" data-act="review">Mes erreurs (${mistakes})</button>` : '';
  $('#hero').innerHTML = `<h1>Entraîne-toi là où tu perds des points</h1>
    <p class="lead">Chaque réponse est analysée par compétence. Plus tu t'entraînes, plus la recommandation est précise.</p>
    <div class="reco"><span class="tag">Recommandation</span><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row">${actions}</div></div>
    <div class="kpis"><div class="kpi"><b>${total}</b><span>réponses</span></div><div class="kpi"><b>${total ? Math.round(ok / total * 100) + ' %' : '–'}</b><span>de réussite</span></div><div class="kpi"><b>${mistakes}</b><span>questions à revoir</span></div></div>`;
  const order = [...st].sort((a, b) => (b.n ? b.err : -1) - (a.n ? a.err : -1));
  $('#main').innerHTML = `<div class="card">
      <div class="row" style="justify-content:space-between"><h2>Mes compétences</h2><span class="note">Triées de la plus fragile à la plus solide</span></div>
      <div class="cats">${order.map(s => catRow(CATS[s.c].label, CATS[s.c].group, s.rate, s.n ? `${s.right}/${s.n}` : `${QS.filter(q => q.c === s.c).length} questions`, `<button class="ghost" data-act="cat" data-c="${s.c}">Pratiquer</button>`)).join('')}</div>
    </div>
    <div class="row" style="margin-top:18px;justify-content:space-between">
      <div class="row"><button class="ghost" data-act="diag">Test de positionnement</button><button class="ghost" data-act="quick">10 questions au hasard</button></div>
      <div id="resetbox">${total ? '<button class="ghost" id="reset">Effacer ma progression</button>' : ''}</div>
    </div>
    ${saved ? '' : '<p class="note">Ce navigateur bloque l\'enregistrement local : ta progression sera perdue en fermant la page.</p>'}`;
}

function review() {
  const list = buildMistakes();
  if (!list.length) return home();
  $('#topnav').innerHTML = `<button class="ghost" id="home">Accueil</button>`;
  $('#hero').innerHTML = `<h1>Mes erreurs</h1><p class="lead">${list.length} question(s) ratée(s) la dernière fois que tu les as vues.</p>
    <div class="row" style="margin-top:18px"><button data-act="redo">Refaire ces questions</button></div>`;
  $('#main').innerHTML = `<div class="revlist">${list.map(revItem).join('')}</div>`;
  window.scrollTo(0, 0);
}

// ---------- Événements ----------
document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.classList.contains('opt')) return answer(Number(t.dataset.oi));
  if (t.id === 'next') return next();
  if (t.id === 'play' && S) return speakQuestion(S.qs[S.i].q);
  if (t.id === 'show' && S) { S.showText = true; return renderQuestion(); }
  if (t.id === 'quit' || t.id === 'home' || t.id === 'home2') { home(); return window.scrollTo(0, 0); }
  if (t.id === 'reset') { $('#resetbox').innerHTML = `<div class="confirm row">Tout effacer ? <button id="reset-yes">Oui, effacer</button><button class="ghost" id="reset-no">Annuler</button></div>`; return; }
  if (t.id === 'reset-yes') { state = { answers: [] }; persist(); return home(); }
  if (t.id === 'reset-no') return home();
  const act = t.dataset.act;
  if (act === 'diag') startSession(buildDiagnostic(), 'Test de positionnement');
  else if (act === 'quick') startSession(shuffle(QS).slice(0, 10), '10 questions au hasard');
  else if (act === 'targeted') startSession(buildTargeted(10), 'Entraînement ciblé');
  else if (act === 'cat') startSession(buildCategory(t.dataset.c), CATS[t.dataset.c].label);
  else if (act === 'review') review();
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

home();
}
