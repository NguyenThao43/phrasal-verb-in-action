// Verb Feed: a social feed for learning phrasal verbs. Plain JavaScript, no build step.
// State lives in one object, is saved to localStorage, and the screen is redrawn after each change.

const KEY = 'verb-feed-v2';
const ACTIVITIES = ['listen', 'poll', 'cap', 'gap', 'speak', 'mem'];
const GOAL = ACTIVITIES.length + 1; // the six activities plus writing
const PASS_RATE = 0.8;
const AVATARS = ['#FFD25E', '#BFE9FF', '#C9F2DC', '#FFD9DE', '#D6D3E0'];

const round = () => ({ i: 0, picked: null, tries: 0, stage: 'open', typedRight: false, right: 0, text: '', heard: null, ok: false, score: 0, paid: false, error: '' });
const freshUnit = () => ({ open: {}, liked: {}, saved: {}, listen: round(), poll: round(), cap: round(), gap: round(), speak: round(), mem: round(), wText: '', wMarked: false, wWarn: false, wPaid: false });
const freshCheckpoint = () => ({ q: 0, picked: null, score: 0, missed: [] });
const checkpointState = () => state.cps[state.cp] || (state.cps[state.cp] = freshCheckpoint());

let state = JSON.parse(localStorage.getItem(KEY)) || { view: 'feed', unit: 1, points: 0, streak: 0, lastDay: '', showWords: false, units: {}, cp: 1, cps: {} };

const $ = (id) => document.getElementById(id);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const wordsOf = (t) => t.toLowerCase().match(/[a-z']+/g) || [];

function unitState() {
  return state.units[state.unit] || (state.units[state.unit] = freshUnit());
}

function commit() {
  localStorage.setItem(KEY, JSON.stringify(state));
  render();
}

function addPoints(pts) {
  state.points += pts;
  const today = new Date().toDateString();
  if (state.lastDay === today) return;
  const yesterday = new Date(Date.now() - 864e5).toDateString();
  state.streak = state.lastDay === yesterday ? state.streak + 1 : 1;
  state.lastDay = today;
}

function update(key, patch, pts) {
  Object.assign(unitState()[key], patch);
  if (pts) addPoints(pts);
  commit();
}

// Memory reviews the unit before, so its number of rounds follows that unit.
const rounds = (n, key) => UNITS[key === 'mem' ? Math.max(0, n - 2) : n - 1].verbs.length;
const total = (key) => rounds(state.unit, key);

function doneCount(n) {
  const u = state.units[n];
  if (!u) return 0;
  return ACTIVITIES.filter((k) => u[k].i >= rounds(n, k)).length + (u.wPaid ? 1 : 0);
}

// ---------- Content built from data.js ----------

function prep(v) {
  const fill = v.story[1];
  const particle = v.base.split(' ').slice(1).join('\\s+');
  return {
    ...v, fill,
    full: v.story.join(''),
    answer: fill.toLowerCase(),
    blank: fill.replace(/\S/g, '_'),
    hint: fill.split(' ').map((w) => w.charAt(0) + w.slice(1).replace(/./g, '_')).join(' '),
    why: '"' + cap1(v.base) + '" means ' + v.mean + '.',
    regex: new RegExp('\\b(' + v.forms + ')\\s+(\\w+\\s+){0,3}' + particle + '\\b'),
  };
}

// The same list, starting from item k.
const turn = (list, k) => list.map((_, i) => list[(i + k) % list.length]);

// Up to three options: the right verb at position pos, plus the next verbs of the same unit.
function choices(verbs, v, pos, pick) {
  const opts = turn(verbs, verbs.indexOf(v) + 1).slice(0, Math.min(2, verbs.length - 1)).map(pick);
  const correct = pos % (opts.length + 1);
  opts.splice(correct, 0, pick(v));
  return { opts, correct };
}

function content() {
  const unit = UNITS[state.unit - 1];
  const prev = UNITS[Math.max(0, state.unit - 2)]; // Memory reviews the unit before; Unit 1 reviews itself
  const V = unit.verbs.map(prep);
  const grid = turn(V, 1); // picture order in the listening grid
  return {
    unit, prev, V,
    listen: turn(V, 2).map((v) => ({ say: v.full, fill: v.fill, opts: grid, correct: grid.indexOf(v) })),
    poll: turn(V, 2).map((v, k) => ({ v, ...choices(V, v, k, (x) => cap1(x.mean)) })),
    cap: turn(V, 3).map((v, k) => ({ v, ...choices(V, v, k + 1, (x) => x.post[1]) })),
    gap: turn(V, 1),
    speak: V,
    mem: turn(prev.verbs.map(prep), 3),
  };
}

// ---------- Small pieces of markup ----------

const ICON = {
  flame: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#2B2540"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/></svg>',
  star: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#5B3FE0"><path d="M12 2l3 6.500 7 .800-5.200 4.700 1.500 7L12 17.500 5.700 21l1.500-7L2 9.300l7-.800z"/></svg>',
  sound: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#5B3FE0" stroke="#5B3FE0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12" fill="none"/></svg>',
  soundOff: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#8E88A3" stroke="#8E88A3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6" fill="none"/></svg>',
  play: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>',
  mic: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
};

const button = (act, label, cls = '', data = '') => `<button class="btn ${cls}" data-act="${act}" ${data}>${label}</button>`;
const picture = (v, cls = '') => `<img class="pic ${cls}" src="${v.img}" alt="${esc(v.alt)}">`;

function cardHead(key, name, color, r) {
  const count = r.i >= total(key) ? 'Done' : 'Verb ' + (r.i + 1) + ' of ' + total(key);
  return `<div class="row between"><span class="pill" style="background:${color}">${name}</span><span class="small">${count}</span></div>`;
}

function nextButton(key, r) {
  return button('next', r.i === total(key) - 1 ? 'Finish' : 'Next verb', 'primary', `data-key="${key}"`);
}

function options(key, r, item, inner) {
  return item.opts.map((o, j) => {
    const answered = r.picked !== null;
    const cls = !answered ? '' : j === item.correct ? ' right' : j === r.picked ? ' wrong' : '';
    const tag = !answered ? '' : j === item.correct ? 'Right answer' : j === r.picked ? 'Your pick' : '';
    return `<button class="opt${cls}" data-act="pick" data-key="${key}" data-j="${j}">${inner(o)}<small>${tag}</small></button>`;
  }).join('');
}

function sentence(pre, blank, post) {
  return `<p class="text">${esc(pre)}<span class="blank">${esc(blank)}</span>${esc(post)}</p>`;
}

function typing(key, r, v) {
  if (r.stage !== 'open') {
    const msg = r.typedRight ? 'Correct! ' + v.why : 'The answer is "' + v.answer + '". ' + v.why;
    return `<p class="msg">${esc(msg)}</p>`;
  }
  const hint = r.tries > 1 ? 'Hint: ' + v.hint : 'Not yet. Look at the picture and try again.';
  return `<form class="col" data-key="${key}" style="gap:8px">
    <label class="small" for="${key}-input" style="color:var(--ink)">Type the ${v.answer.split(' ').length} missing words</label>
    <div class="row"><input class="field" id="${key}-input" name="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the verb" value="${esc(r.text)}">
    <button class="btn primary" type="submit">Check</button></div>
  </form>` + (r.tries ? `<div class="row between"><span class="msg">${esc(hint)}</span>${button('show', 'Show answer', 'round', `data-key="${key}"`)}</div>` : '');
}

function recorder(key, r, label) {
  if (r.stage === 'recording') return button('stop', '<span aria-hidden="true" style="width:14px;height:14px;background:#C22A4E;border-radius:3px"></span>Listening... tap when you finish', 'stop');
  return button('record', ICON.mic + label, 'primary', `data-key="${key}"`) + (r.error ? `<p class="msg">${esc(r.error)}</p>${button('next', 'Skip this one', '', `data-key="${key}"`)}` : '');
}

function voiceResult(key, r, rows) {
  const body = r.heard === null
    ? '<span>The voice check needs Chrome or Edge. This one is counted as practised.</span>'
    : `<span>We heard: <strong>"${esc(r.heard)}"</strong></span>` + rows;
  return `<div class="result">${body}</div>
    <div class="row">${r.ok ? '' : button('retry', 'Try again', '', `data-key="${key}" style="flex:1"`)}${button('next', r.i === total(key) - 1 ? 'Finish' : 'Next verb', 'primary', `data-key="${key}" style="flex:1"`)}</div>`;
}

const resultRow = (label, value) => `<div class="row between"><span>${label}</span><strong>${value}</strong></div>`;

// ---------- Feed ----------

function story(v, n, u) {
  const liked = u.liked[n], saved = u.saved[n];
  return `<article class="card">
    <div class="row"><div class="avatar" aria-hidden="true" style="background:${AVATARS[v.who.length % AVATARS.length]}">${v.who.charAt(0)}</div>
      <strong style="flex:1">${esc(v.who)}</strong><span class="small" style="color:var(--violet)">Story ${n + 1} of ${total('speak')}</span></div>
    ${picture(v, 'story')}
    <p class="text" style="font-weight:600">${esc(v.post[0])}<button class="verb" data-act="toggle" data-n="${n}" aria-expanded="${!!u.open[n]}">${esc(v.post[1])}</button>${esc(v.post[2])}</p>
    ${u.open[n] ? `<div class="meaning"><strong>${v.base}</strong> means ${v.mean}.</div>` : '<span class="small">Tap the yellow verb to see what it means</span>'}
    <span class="small" style="font-weight:600">The story: "${esc(v.full)}"</span>
    <div class="row">${button('like', liked ? 'Liked' : 'Like', 'round' + (liked ? ' on' : ''), `data-n="${n}" aria-pressed="${!!liked}"`)}
      ${button('save', saved ? 'Saved for review' : 'Save verb', 'round' + (saved ? ' on' : ''), `data-n="${n}" aria-pressed="${!!saved}"`)}</div>
  </article>`;
}

function finished(text) {
  return `<p class="msg">${text}</p>`;
}

function listenCard(r, items) {
  const item = items[Math.min(r.i, items.length - 1)];
  let body = finished(`All verbs done. You got ${r.right} right on the first try.`);
  if (r.i < items.length) {
    const feedback = r.picked === null ? '' : `<p class="msg">${esc(r.picked === item.correct ? 'Good ears! You heard: "' + item.say + '"' : 'Not this one. Play it again and listen for "' + item.fill + '".')}</p>${nextButton('listen', r)}`;
    body = `<strong>Listen to the voice post from the story</strong>
      ${button('play', ICON.play + 'Play', 'primary')}
      ${state.showWords ? `<p class="meaning">"${esc(item.say)}"</p>` : '<button class="link" data-act="words">No sound? Show the words</button>'}
      <strong class="small" style="color:var(--ink)">Which picture does it describe?</strong>
      <div class="grid2">${options('listen', r, item, (v) => `<img src="${v.img}" alt="${esc(v.alt)}">`)}</div>${feedback}`;
  }
  return `<article class="card">${cardHead('listen', 'Listening', 'var(--violet-soft)', r)}${body}</article>`;
}

function choiceCard(key, name, color, r, items, top, yes) {
  const item = items[Math.min(r.i, items.length - 1)];
  let body = finished(`All verbs done. You got ${r.right} right on the first try.`);
  if (r.i < items.length) {
    const feedback = r.picked === null ? '' : `<p class="msg">${esc((r.picked === item.correct ? yes : 'Not quite. ') + item.v.why)}</p>${nextButton(key, r)}`;
    body = `${top(item)}<div class="opts">${options(key, r, item, (o) => `<span>${esc(o)}</span>`)}</div>${feedback}`;
  }
  return `<article class="card">${cardHead(key, name, color, r)}${body}</article>`;
}

function gapCard(r, items) {
  const v = items[Math.min(r.i, items.length - 1)];
  const body = r.i >= items.length ? finished(`All verbs done. You typed ${r.right} from memory.`)
    : picture(v) + sentence(v.story[0], r.stage === 'open' ? v.blank : v.fill, v.story[2]) + typing('gap', r, v) + (r.stage === 'open' ? '' : nextButton('gap', r));
  return `<article class="card">${cardHead('gap', 'Story gap fill', 'var(--mint)', r)}${body}</article>`;
}

function speakCard(r, items) {
  const v = items[Math.min(r.i, items.length - 1)];
  let body = finished('All verbs spoken. Nice speaking!');
  if (r.i < items.length) {
    const result = r.stage !== 'scored' ? recorder('speak', r, 'Record my voice')
      : voiceResult('speak', r, resultRow('Used the verb', r.ok ? 'Yes' : 'Not yet') + (r.score ? resultRow('Clarity', r.score + ' / 100') : ''));
    body = `<img class="pic art" src="${pictureUrl('speaking')}" alt="A speech bubble with a light bulb, next to a microphone">
      <span class="text" style="font-size:18px">Use the verb <span class="blank">${v.base}</span></span>
      <span class="small">Say any sentence of your own with this verb.</span>${result}`;
  }
  return `<article class="card">${cardHead('speak', 'Speaking', 'var(--pink)', r)}${body}</article>`;
}

function memoryCard(r, items, c) {
  const v = items[Math.min(r.i, items.length - 1)];
  const note = state.unit === 1 ? 'This is the first unit, so Memory reviews Unit 1 itself.' : `From the unit before this one. Unit ${c.prev.n}, ${c.prev.title}`;
  let body = finished(`All verbs done. You typed ${r.right} from memory.`);
  if (r.i < items.length) {
    const voice = r.stage === 'open' ? '' : r.stage === 'scored' ? voiceResult('mem', r, resultRow('Words matched', r.score + '%')) : recorder('mem', r, 'Now say the sentence aloud');
    body = `<span class="small">${esc(note)}</span>${picture(v)}${sentence(v.story[0], r.stage === 'open' ? v.blank : v.fill, v.story[2])}${typing('mem', r, v)}${voice}`;
  }
  return `<article class="card memory">${cardHead('mem', 'Memory', '#fff', r)}${body}</article>`;
}

function writingStats(c, text) {
  const low = text.toLowerCase();
  const used = c.V.map((v) => v.regex.test(low));
  return { used, usedCount: used.filter(Boolean).length, words: (text.trim().match(/\S+/g) || []).length, sentences: (text.match(/[^.!?]+[.!?]+/g) || []).length };
}

const writingTags = (c, s) => c.V.map((v, n) => `<span class="tag${s.used[n] ? ' used' : ''}">${s.used[n] ? '✓ ' : ''}${v.base}</span>`).join('');
const writingStatus = (u, s) => u.wWarn ? `Write at least 15 words first. You have ${s.words}.` : `${s.words} words, ${s.usedCount} of ${s.used.length} verbs used`;

function writingCard(u, c) {
  const s = writingStats(c, u.wText);
  const missing = c.V.filter((v, n) => !s.used[n]).map((v) => v.base);
  const body = u.wMarked
    ? `<p class="quote">${esc(u.wText)}</p>
      <div class="result">${resultRow('Unit verbs used', s.usedCount + ' of ' + s.used.length)}${resultRow('Length', s.words + ' words, ' + s.sentences + ' sentences')}
        <span>${s.usedCount === s.used.length ? 'You used every verb from this unit. Excellent!' : 'Next time, try to add: ' + missing.join(', ') + '.'}</span>
        <span class="small">AI feedback on grammar is not connected yet. The README explains what it needs.</span></div>
      <p class="msg">Paragraph posted!</p>${button('wedit', 'Edit my paragraph')}`
    : `<textarea class="field" id="w-text" rows="6" placeholder="Start writing here...">${esc(u.wText)}</textarea>
      <span class="small" id="w-status">${writingStatus(u, s)}</span>${button('wmark', 'Mark my writing', 'primary')}`;
  return `<article class="card"><span class="pill" style="background:var(--sun-soft)">Writing</span>
    <img class="pic art" src="${pictureUrl('writing')}" alt="A sheet of paper with a big pencil">
    <label class="text" for="w-text">Write a short paragraph. Try to use all ${c.V.length} verbs.</label>
    <div class="tags" id="w-tags">${writingTags(c, s)}</div>${body}</article>`;
}

function feed() {
  const u = unitState();
  const c = content();
  const next = UNITS[state.unit];
  const done = doneCount(state.unit);
  const cpN = state.unit / 5;
  const end = done < GOAL ? `<p class="small" style="text-align:center">Finish the ${GOAL} challenges to complete this unit</p>`
    : `<section class="card end"><h2 class="h2" style="font-size:24px">Unit ${c.unit.n} done!</h2>
        <p>${Number.isInteger(cpN) ? `You are ready for Checkpoint ${cpN}!` : `Next up: Unit ${next.n}, ${esc(next.title)}`}</p>
        ${Number.isInteger(cpN) ? button('checkpoint', 'Go to Checkpoint ' + cpN, '', `data-n="${cpN}"`) : ''}
        ${next ? button('unit', 'Start Unit ' + next.n, '', `data-n="${next.n}"`) : ''}</section>`;
  return `<div class="row"><span class="badge">UNIT ${c.unit.n}</span><h2 class="h2">${esc(c.unit.title)}</h2></div>
    ${c.V.map((v, n) => story(v, n, u)).join('')}
    <div class="row"><span class="badge violet">YOUR TURN</span><h2 class="h2">${GOAL} mini challenges</h2></div>
    ${listenCard(u.listen, c.listen)}
    ${choiceCard('poll', 'Poll', 'var(--sun)', u.poll, c.poll, (it) => `<p class="text">${esc(it.v.full + ' What does "' + it.v.fill + '" mean here?')}</p>`, 'Yes! ')}
    ${choiceCard('cap', 'Fill the caption', 'var(--sky)', u.cap, c.cap, (it) => picture(it.v) + sentence(it.v.post[0], u.cap.picked === null ? it.v.post[1].replace(/\S/g, '_') : it.v.post[1], it.v.post[2]), 'Posted! ')}
    ${gapCard(u.gap, c.gap)}
    ${speakCard(u.speak, c.speak)}
    ${memoryCard(u.mem, c.mem, c)}
    <div class="row"><span class="badge">LAST STEP</span><h2 class="h2">Write your own post</h2></div>
    ${writingCard(u, c)}
    ${end}`;
}

// ---------- Checkpoint ----------

// Checkpoint n covers Units 5n-4 to 5n: one question for each verb, taking the first verb of each unit, then the second, and so on.
function questions(n) {
  const units = UNITS.slice(n * 5 - 5, n * 5);
  const list = [];
  for (let k = 0; k < 4; k++) units.forEach((u) => { if (u.verbs[k]) list.push([u, u.verbs[k]]); });
  return list.map(([u, v], i) => ({
    ...choices(u.verbs, v, i, (x) => x.base),
    label: 'Unit ' + u.n + ' ' + v.base,
    why: '"' + cap1(v.base) + '" means ' + v.mean + '.',
    tag: 'Unit ' + u.n + (v.test ? ', new sentence' : ', meaning only'),
    text: v.test || 'Which verb means ' + v.mean + '?',
  }));
}

const passMark = (list) => Math.ceil(list.length * PASS_RATE);

function checkpoint() {
  const cp = checkpointState();
  const list = questions(state.cp);
  const count = list.length;
  const tabs = UNITS.filter((u) => u.n % 5 === 0).map((u) => `<button data-act="checkpoint" data-n="${u.n / 5}" aria-label="Checkpoint ${u.n / 5}" aria-pressed="${u.n / 5 === state.cp}">${u.n / 5}</button>`).join('');
  const head = `<div class="row tabs"><strong class="small" style="color:var(--ink)">Checkpoint</strong>${tabs}</div>`;
  if (cp.q >= count) {
    const passed = cp.score >= passMark(list);
    return `${head}<section class="card ${passed ? 'end' : ''}" style="text-align:center">
      <h2 class="h2" style="font-size:26px">${passed ? 'Checkpoint passed!' : 'So close!'}</h2>
      <strong>${cp.score} of ${count} correct. You need ${passMark(list)} to pass.</strong>
      <p>${passed ? `Great work on Units ${state.cp * 5 - 4} to ${state.cp * 5}.` : 'Review these verbs in their units, then try again.'}</p>
      ${cp.missed.length ? `<p class="small" style="color:inherit">To review: ${cp.missed.join(', ')}.</p>` : ''}
      ${button('cprestart', 'Play again')}</section>`;
  }
  const q = list[cp.q];
  const answered = cp.picked !== null;
  const feedback = !answered ? '' : `<p class="msg">${esc((cp.picked === q.correct ? 'Yes! ' : 'Not quite. ') + q.why)}</p>${button('cpnext', cp.q === count - 1 ? 'See my result' : 'Next question', 'primary')}`;
  const opts = q.opts.map((o, j) => {
    const cls = !answered ? '' : j === q.correct ? ' right' : j === cp.picked ? ' wrong' : '';
    const tag = !answered ? '' : j === q.correct ? 'Right answer' : j === cp.picked ? 'Your pick' : '';
    return `<button class="opt${cls}" data-act="cppick" data-j="${j}"><span>${esc(o)}</span><small>${tag}</small></button>`;
  }).join('');
  return `${head}<div class="row"><div class="bar" style="flex:1"><div style="width:${Math.round(((cp.q + (answered ? 1 : 0)) / count) * 100)}%"></div></div><strong class="small" style="color:var(--ink)">Question ${cp.q + 1} of ${count}</strong></div>
    <section class="card"><span class="pill" style="background:var(--sun)">${q.tag}</span><p class="text" style="font-size:19px">${esc(q.text)}</p><div class="opts">${opts}</div>${feedback}</section>
    <p class="small" style="text-align:center">No story pictures here. Each question uses a new sentence or only the meaning.</p>`;
}

// ---------- Screen ----------

function render() {
  const isFeed = state.view === 'feed';
  const done = doneCount(state.unit);
  const tabs = UNITS.map((u) => {
    const complete = doneCount(u.n) === GOAL;
    return `<button class="${complete ? 'done' : ''}" data-act="unit" data-n="${u.n}" aria-label="Unit ${u.n}" aria-pressed="${u.n === state.unit}">${complete ? '✓ ' : ''}${u.n}</button>`;
  }).join('');
  $('top').innerHTML = `<div class="row between"><h1 class="title">${isFeed ? 'Verb Feed' : 'Checkpoints'}</h1>
      <div class="row"><button class="chip" data-act="mute" aria-pressed="${!state.muted}" aria-label="Sound effects" title="Sound effects">${state.muted ? ICON.soundOff : ICON.sound}</button><span class="chip sun">${ICON.flame}${state.streak} ${state.streak === 1 ? 'day' : 'days'}</span><span class="chip">${ICON.star}${state.points} pts</span></div></div>`
    + (isFeed ? `<div class="row tabs"><strong class="small" style="color:var(--ink)">Unit</strong>${tabs}</div>
      <div class="row goal"><div class="bar"><div style="width:${Math.max(4, Math.round((done / GOAL) * 100))}%"></div></div><span class="small">${done} of ${GOAL} done</span></div>`
      : `<span class="small">Checkpoint ${state.cp} reviews Units ${state.cp * 5 - 4} to ${state.cp * 5}.</span>`);
  $('feed').innerHTML = isFeed ? feed() : checkpoint();
  $('nav').innerHTML = [['feed', 'Feed'], ['checkpoint', 'Checkpoints']].map(([v, name]) => `<button data-act="view" data-view="${v}" ${state.view === v ? 'aria-current="page"' : ''}>${name}</button>`).join('');
  // The tab rows are redrawn each time, so bring the chosen tab back into view.
  document.querySelector('.tabs [aria-pressed="true"]').scrollIntoView({ block: 'nearest', inline: 'center' });
}

function goTop() {
  $('feed').scrollTop = 0;
}

// ---------- Voice ----------

// One recordings file per unit (GitHub's web upload takes at most 100 files); the device voice is the fallback.
const recordings = {};
let player;

function recording(text) {
  const n = state.unit;
  recordings[n] = recordings[n] || fetch(`audio/u${n}.json`).then((r) => r.json());
  return recordings[n].then((clips) => clips[text]);
}

function speak(text) {
  recording(text).then((clip) => {
    if (player) player.pause();
    player = new Audio('data:audio/mpeg;base64,' + clip);
    return player.play();
  }).catch(() => deviceSpeak(text));
}

function deviceSpeak(text) {
  if (!window.speechSynthesis) { state.showWords = true; commit(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  speechSynthesis.speak(u);
}

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
const readyStage = (key) => (key === 'mem' ? 'solved' : 'open');

function scoreVoice(key, heard) {
  const r = unitState()[key];
  const v = content()[key][r.i];
  if (heard === null) return { ok: true, score: 0 };
  if (key === 'speak') return { ok: v.regex.test(heard.transcript.toLowerCase()), score: Math.round(heard.confidence * 100) };
  const said = wordsOf(heard.transcript);
  const expected = wordsOf(v.full);
  const score = Math.round((expected.filter((w) => said.includes(w)).length / expected.length) * 100);
  return { ok: score >= 70, score };
}

function finishRecording(key, heard) {
  const r = unitState()[key];
  const result = scoreVoice(key, heard);
  const pay = result.ok && !r.paid;
  if (heard) sound(result.ok ? 'right' : 'wrong');
  update(key, { stage: 'scored', heard: heard && heard.transcript, ...result, paid: r.paid || pay }, pay ? 10 : 0);
}

function record(key) {
  if (!Recognition) { finishRecording(key, null); return; }
  let got = false;
  recognition = new Recognition();
  recognition.lang = 'en-US';
  recognition.onresult = (e) => { got = true; finishRecording(key, e.results[0][0]); };
  recognition.onend = () => {
    recognition = null;
    if (!got) update(key, { stage: readyStage(key), error: 'I could not hear you. Allow the microphone and try again.' });
  };
  recognition.start();
  update(key, { stage: 'recording', error: '' });
}

// ---------- Sound effects ----------

// Each sound has a wave shape and notes: [frequency in Hz, start in seconds, length in seconds, frequency to slide to].
const SOUNDS = {
  // a quick sparkle going up
  right: { wave: 'triangle', notes: [[784, 0, 0.09], [988, 0.08, 0.09], [1175, 0.16, 0.09], [1568, 0.24, 0.35]] },
  // a cartoon "wah-wah" sliding down
  wrong: { wave: 'sawtooth', notes: [[330, 0, 0.22, 247], [247, 0.24, 0.45, 131]] },
  // a little "bloop" sliding up
  next: { wave: 'sine', notes: [[300, 0, 0.13, 900]] },
  // a video game fanfare
  finish: { wave: 'square', notes: [[392, 0, 0.1], [523, 0.1, 0.1], [659, 0.2, 0.1], [784, 0.3, 0.2], [659, 0.52, 0.1], [784, 0.62, 0.5], [1047, 0.62, 0.5]] },
};
let audio = null;

function sound(name) {
  if (state.muted) return;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const { wave, notes } = SOUNDS[name];
  notes.forEach(([freq, at, length, slideTo]) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const start = audio.currentTime + at;
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + length);
    gain.gain.setValueAtTime(wave === 'triangle' || wave === 'sine' ? 0.25 : 0.1, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + length);
  });
}

// ---------- Actions ----------

const actions = {
  mute: () => { state.muted = !state.muted; commit(); sound('next'); },
  view: (d) => { state.view = d.view; commit(); goTop(); },
  checkpoint: (d) => { state.cp = Number(d.n); state.view = 'checkpoint'; commit(); goTop(); },
  unit: (d) => { state.unit = Number(d.n); state.view = 'feed'; state.showWords = false; commit(); goTop(); },
  toggle: (d) => { const o = unitState().open; o[d.n] = !o[d.n]; commit(); },
  like: (d) => { const o = unitState().liked; o[d.n] = !o[d.n]; commit(); },
  save: (d) => { const o = unitState().saved; o[d.n] = !o[d.n]; commit(); },
  play: () => { const r = unitState().listen; speak(content().listen[r.i].say); },
  words: () => { state.showWords = true; commit(); },
  pick: (d) => {
    const r = unitState()[d.key];
    if (r.picked !== null) return;
    const ok = Number(d.j) === content()[d.key][r.i].correct;
    sound(ok ? 'right' : 'wrong');
    update(d.key, { picked: Number(d.j), right: r.right + (ok ? 1 : 0) }, ok ? 10 : 0);
  },
  next: (d) => {
    const r = unitState()[d.key];
    sound(r.i + 1 === total(d.key) ? 'finish' : 'next');
    update(d.key, { ...round(), i: r.i + 1, right: r.right });
  },
  check: (d) => {
    const r = unitState()[d.key];
    const typed = d.text.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!typed) return;
    const ok = typed === content()[d.key][r.i].answer;
    sound(ok ? 'right' : 'wrong');
    if (ok) update(d.key, { stage: 'solved', typedRight: true, right: r.right + 1 }, d.key === 'gap' ? 15 : 5);
    else update(d.key, { tries: r.tries + 1, text: d.text });
  },
  show: (d) => update(d.key, { stage: 'solved' }),
  record: (d) => record(d.key),
  stop: () => recognition.stop(),
  retry: (d) => update(d.key, { stage: readyStage(d.key), heard: null }),
  wmark: () => {
    const u = unitState();
    if (writingStats(content(), u.wText).words < 15) { u.wWarn = true; commit(); return; }
    if (!u.wPaid) addPoints(20);
    u.wMarked = u.wPaid = true;
    sound('finish');
    commit();
  },
  wedit: () => { unitState().wMarked = false; commit(); },
  cppick: (d) => {
    const cp = checkpointState();
    if (cp.picked !== null) return;
    const q = questions(state.cp)[cp.q];
    cp.picked = Number(d.j);
    if (cp.picked === q.correct) cp.score += 1; else cp.missed.push(q.label);
    sound(cp.picked === q.correct ? 'right' : 'wrong');
    commit();
  },
  cpnext: () => {
    const cp = checkpointState();
    cp.q += 1;
    cp.picked = null;
    sound(cp.q === questions(state.cp).length ? 'finish' : 'next');
    commit();
  },
  cprestart: () => { state.cps[state.cp] = freshCheckpoint(); commit(); },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el) actions[el.dataset.act](el.dataset);
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  actions.check({ key: e.target.dataset.key, text: e.target.elements.answer.value });
});

// Typing in the writing box updates the verb tags without redrawing, so the cursor stays in place.
document.addEventListener('input', (e) => {
  if (e.target.id !== 'w-text') return;
  const u = unitState();
  const c = content();
  u.wText = e.target.value;
  u.wWarn = false;
  localStorage.setItem(KEY, JSON.stringify(state));
  const s = writingStats(c, u.wText);
  $('w-tags').innerHTML = writingTags(c, s);
  $('w-status').textContent = writingStatus(u, s);
});

// A recording cannot survive a page reload, so put any interrupted one back to its ready state.
Object.values(state.units).forEach((u) => ['speak', 'mem'].forEach((k) => { if (u[k].stage === 'recording') u[k].stage = readyStage(k); }));
render();
