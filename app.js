{
const KEY = 'family-workshop-v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAMES = { sonya: 'Sonya', arnold: 'Arnold' };

// What each person does is saved in their own browser only.
let S = { who: '', big: false, done: { sonya: {}, arnold: {} }, idea: { sonya: {}, arnold: {} }, ask: { sonya: {}, arnold: {} }, step: { sonya: 0, arnold: 0 } };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.done) S = { ...S, ...o }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const who = () => S.who || 'sonya';
const isDone = id => !!S.done[who()][id];

/* ---------- small pieces ---------- */
let copies = [];
const marks = t => esc(t).replace(/\[[^\]]+\]/g, m => `<mark>${m}</mark>`);
const promptBox = (text, title = 'Copy this into Claude', id = '') => {
  copies.push(text);
  return `<div class="prompt"><h3>${esc(title)}</h3><pre ${id ? `id="${id}"` : ''}>${marks(text)}</pre>
  <button class="btn" type="button" data-copy="${copies.length - 1}">Copy prompt</button></div>`;
};
const doneBox = (id, label = 'I finished this') => `<label class="done"><input type="checkbox" data-done="${id}" ${isDone(id) ? 'checked' : ''}> ${label}</label>`;
const LIGHTS = 12;
const litCount = w => { const ids = idsFor(w), n = ids.filter(x => S.done[w][x]).length; return n ? Math.max(1, Math.floor(n / ids.length * LIGHTS)) : 0; };
const back = () => `<p class="next"><a class="btn" href="#path">Back to ${S.who ? 'your shelves' : 'the shelves'}</a></p>`;

/* A topic is one box on a shelf. */
const PAGE_DONE = { idea: IDEA.map((_, i) => 'id' + i), prompting: ['pr1'], tools: ['to1'], safe: ['sf0'], practice: ['sc'], spinner: ['sp'] };
function topic(t0, w) {
  const t = t0.slice(0, -1), icon = t0[t0.length - 1], [kind, a, b, c] = t;
  return { icon, ...build(kind, a, b, c, w) };
}
function build(kind, a, b, c, w) {
  if (kind === 'path') { const p = PATHS[w].steps[a]; return { id: 'pa' + a, title: p.t, tag: p.tag, html: p.p + promptBox(p.prompt) + (p.end || '') }; }
  if (kind === 'move') { const m = MOVES[a]; return { id: 'mv' + a, title: m[0], html: `<p>${m[1]}</p>${promptBox(m[2])}` }; }
  if (kind === 'work') { const k = WORKSHOPS[a]; return { id: 'ws' + a, title: k.title, tag: k.tag, html: k.html + (EXTRA[k.extra] ? EXTRA[k.extra]() : '') + k.prompts.map(p => promptBox(p[1], p[0])).join('') + `<div class="note tip"><p><b>Good to know:</b> ${k.how}</p></div>` + (k.end || '') }; }
  if (kind === 'talk') return { id: 'iv', title: 'Let Claude interview you', html: `<p>Good when you know you want help but can't say with what. Answer its questions and it will tell you where to begin.</p>${promptBox(INTERVIEW[w])}` };
  if (kind === 'lib') { const i = LIBRARY.findIndex(l => l[0] === a), l = LIBRARY[i]; return { id: 'lb' + i, title: l[0], html: promptBox(l[2]) }; }
  return { id: 'pg-' + a, page: a, title: b, tag: c, ids: PAGE_DONE[a] };
}
const EXTRA = {
  sites: () => `<h2>Good ones to start with</h2><ul>${SITES.map(x => `<li><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>: ${x[2].toLowerCase()}</li>`).join('')}</ul>`,
  table: () => `<div class="sources">${SITES.map(x => `<div><h3><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a></h3><p><b>${x[2]}</b></p><p>${x[3]}</p></div>`).join('')}</div>`,
  voice: () => `<div class="hear"><div><h3>Written for the eye</h3><p>"In this video, I am going to explain the various features that are available on this website."</p><audio controls preload="none" src="voice-flat.mp3"></audio></div><div><h3>Written for the ear</h3><p>"Got an idea? <b>Good.</b> Pick a door... and let's build it."</p><audio controls preload="none" src="voice-ear.mp3"></audio></div></div>`,
  pads: () => `<div class="pads">${['click', 'door', 'box', 'copy', 'done', 'card', 'right', 'wrong'].map(k => `<button type="button" data-pad="${k}">${SOUNDS[k][0]}</button>`).join('')}</div>`
};
const topics = w => SHELVES[w].map(([name, list]) => [name, list.map(t => topic(t, w))]);
const boxDone = (t, w = who()) => (t.ids || [t.id]).every(id => S.done[w][id]);
const idsFor = w => { const keep = copies; const ids = topics(w).flatMap(s => s[1]).flatMap(t => t.ids || [t.id]); copies = keep; return [...new Set([...ids, ...SAFE_SETUP.map(s => s[0])])]; };
const boxes = list => `<ul>${list.map(t => `<li><a class="box ${boxDone(t) ? 'ok' : ''}" href="#${t.page || 't-' + t.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[t.icon]}"/></svg><span><b>${t.title}</b>${t.tag ? `<small>${t.tag}</small>` : ''}</span>${boxDone(t) ? '<em>Done</em>' : ''}</a></li>`).join('')}</ul>`;
const film = id => `<figure class="film"><video id="v-${id}" controls preload="none" playsinline poster="${id}.jpg?v=8" src="${id}.mp4?v=8"></video><figcaption><b>${VIDEOS[id][0]}</b> ${VIDEOS[id][1]}</figcaption></figure>`;
const bulbs = w => { const n = litCount(w); return `<div class="bulbs" role="img" aria-label="${n} of ${LIGHTS} shop lights are on">${Array.from({ length: LIGHTS }, (_, i) => `<i class="${i < n ? 'lit' : ''}"></i>`).join('')}</div>`; };

function toast(html) {
  const t = $('#toast'); t.innerHTML = html; t.classList.add('on');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 6000);
}
async function copy(text) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select();
    try { ok = document.execCommand('copy'); } catch {} a.remove();
  }
  sfx(ok ? 'copy' : 'wrong');
  toast(ok ? 'Copied. Now paste it into Claude.<a href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a>' : 'Your browser blocked copying. Select the text and copy it yourself.');
}

/* ---------- the two shops ---------- */
const shop = (id, color, pale, windowArt, sign) => `<button class="shop" type="button" data-shop="${id}" aria-label="Open ${NAMES[id]}'s shop">
<svg viewBox="0 0 320 300" aria-hidden="true">
<rect x="8" y="30" width="304" height="270" fill="${color}"/><rect x="0" y="18" width="320" height="16" fill="#1c2430"/>${Array.from({ length: LIGHTS }, (_, i) => `<circle cx="${17 + i * 26}" cy="40" r="6.500" fill="${i < litCount(id) ? '#ffc83d' : '#8a95a5'}" stroke="#1c2430" stroke-width="2"/>`).join('')}
<rect x="24" y="52" width="272" height="48" fill="#fff"/><text x="160" y="87" text-anchor="middle" font-size="31" fill="#1c2430">${sign}</text>
${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${16 + i * 36} 108h36v26a18 14 0 0 1-36 0z" fill="${i % 2 ? '#fff' : '#ffc83d'}"/>`).join('')}
<rect x="24" y="160" width="160" height="104" fill="${pale}" stroke="#fff" stroke-width="7"/>${windowArt}
<rect x="206" y="160" width="84" height="140" fill="#fff4cf" stroke="#fff" stroke-width="7"/>
<path d="M226 296v-70h16v70zM254 296v-44h18v44z" fill="#ffc83d"/>
<g class="leaf"><rect x="210" y="164" width="76" height="136" fill="#1c2430"/><rect x="221" y="176" width="54" height="62" fill="${pale}"/>
<circle cx="248" cy="206" r="19" fill="none" stroke="#1d6b4f" stroke-width="11"/><path d="M248 222l-13 13 5-15zM248 222l13 13-5-15z" fill="#d3232f"/><circle cx="248" cy="221" r="5" fill="#d3232f"/>
<circle cx="276" cy="256" r="4.500" fill="#ffc83d"/></g>
<rect x="24" y="276" width="160" height="24" fill="#1c2430" opacity=".25"/>
</svg></button>`;
const doors = () => `<div class="shops">${shop('sonya', '#a8245a', '#fbe9f0', LAPTOP, "Sonya's")}${shop('arnold', '#1f4fb5', '#e7eefb', WEIGHTS, "Arnold's")}</div>`;
const LAPTOP = `<rect x="50" y="180" width="82" height="54" rx="4" fill="#1c2430"/><rect x="56" y="186" width="70" height="42" fill="#fff"/><rect x="62" y="192" width="28" height="7" fill="#a8245a"/><path d="M62 206h56M62 213h56M62 220h36" stroke="#8a95a5" stroke-width="3"/><path d="M40 234h102l6 12H34z" fill="#4d5868"/><rect x="146" y="196" width="26" height="50" rx="4" fill="#1c2430"/><rect x="150" y="202" width="18" height="36" fill="#ffc83d"/>`;
const WEIGHTS = `<path d="M74 212h60" stroke="#1c2430" stroke-width="8"/><g fill="#1f4fb5"><rect x="58" y="184" width="14" height="56" rx="3"/><rect x="136" y="184" width="14" height="56" rx="3"/></g><g fill="#1c2430"><rect x="46" y="194" width="11" height="36" rx="3"/><rect x="151" y="194" width="11" height="36" rx="3"/></g><path d="M32 250h144" stroke="#4d5868" stroke-width="6"/>`;

/* ---------- pages ---------- */
const V = {
  welcome() {
    const picked = S.who;
    return `<section class="street"><div class="scene"><div><h1>${LETTER.hello}</h1><p>${picked ? `Welcome back, ${NAMES[picked]}. ${litCount(picked) ? `You have ${litCount(picked)} of ${LIGHTS} lights on.` : 'Finish things inside to light up your shop.'}` : 'You each have a shop. Open your door to begin.'}</p>
    ${doors()}</div><div class="host"><p class="bubble">Hi, I'm Dibs! I look after the shelves. <button type="button" data-play="tour">Watch my one-minute tour</button></p><div class="bot">${dibs({ mouth: .5, arm: 105 })}</div></div></div></section>
    <div class="page">${film('tour')}</div>
    <div class="page letter"><div>${LETTER.text.map(p => `<p>${p}</p>`).join('')}<p class="sign">${LETTER.sign}</p></div>
    <div><h2 style="margin-top:0">${picked ? 'Where to go' : 'What is inside'}</h2><ul class="steps-mini" style="margin-top:.8rem">
      <li><a href="#path"><b>Your shelves</b>Browse by topic and take what you need</a></li>
      <li><a href="#workshops"><b>Workshops</b>Add real photos, voices, sounds and video to what you build</a></li>
      <li><a href="#spinner"><b>Idea spinner</b>Three reels, hundreds of small business ideas</a></li>
      <li><a href="#practice"><b>Tricky customer</b>Pick your replies and see how it goes</a></li>
      <li><a href="#challenge"><b>10-minute challenges</b>Draw a card and try it with Claude</a></li></ul></div></div>`;
  },
  prompting() {
    const c = COMPARE[who()], a = S.ask[who()];
    return `<div class="page"><h1>Better answers</h1><p class="lead">You already know how to ask. These get you work you can use with less back-and-forth.</p>
    ${film('ask')}<h2>Moves worth stealing</h2>${MOVES.map((m, i) => `<details class="lesson" ${i ? '' : 'open'}><summary><h3>${m[0]}</h3></summary><div class="body" style="padding-left:0"><p>${m[1]}</p>${promptBox(m[2])}</div></details>`).join('')}
    <h2>What a strong prompt includes</h2><p>When an answer comes back bland, one of these is usually missing.</p>
    <div class="parts">${PARTS.map(p => `<div><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div>
    <h2>See the difference</h2><div class="toggle" role="group" aria-label="Compare prompts"><button type="button" data-cmp="rough" aria-pressed="true">Quick ask</button><button type="button" data-cmp="good" aria-pressed="false">Better ask</button></div>
    <div id="cmp"></div>
    <h2>Build your own</h2><p>Fill in what you can. Your prompt writes itself underneath.</p>
    <div class="fields">${[['Ask', 'What do you want?', 'Start with a verb: write, plan, explain, compare'], ['Background', 'What should Claude know?', 'Who you are, who it is for'], ['Limits', 'Anything to include or avoid?', 'Leave blank if not'], ['Format', 'What should it look like?', 'For example: a short list, or an email under 100 words']].map(f => `<label class="f">${f[1]}<small>${f[2]}</small><textarea id="ask-${f[0]}" data-ask="${f[0]}">${esc(a[f[0]])}</textarea></label>`).join('')}
    <label class="done"><input type="checkbox" id="ask-first" data-askfirst ${a.first ? 'checked' : ''}> Have Claude ask me questions first</label></div>
    <div id="built"></div>
    <h2>Quick replies</h2><p>For when a draft is close but not there. Tap one to copy it.</p>
    <div class="filters">${FOLLOWUPS.map(f => { copies.push(f); return `<button type="button" data-copy="${copies.length - 1}">${esc(f)}</button>`; }).join('')}</div>
    ${doneBox('pr1', 'I built a prompt and tried it')}${back()}</div>`;
  },
  safe() {
    return `<div class="page"><h1>Stay safe</h1><p class="lead">The more you use Claude for real work, the more this matters. Most trouble comes from sharing the wrong thing or trusting an answer without checking it.</p>
    ${film('safe')}<h2>Never paste these</h2><ul class="no">${SAFE_NEVER.map(s => `<li>${s}</li>`).join('')}</ul>
    <div class="note"><p>${who() === 'sonya' ? '<b>For you, Sonya:</b> customers trust you with their money details. Practice with a made-up bakery and made-up numbers, and follow your employer\'s rules on AI tools.' : '<b>For you, Arnold:</b> clients will tell you about their health. Keep that on your own private forms. Tell Claude "a client with knee pain", never who it is, and send medical questions to their doctor.'}</p></div>
    <h2>Practice: would you paste it?</h2><div data-game="paste"></div><h2>Practice: use it or check it?</h2><p>Would you use Claude's answer as it is, or check it first?</p><div data-game="trust"></div>${doneBox('sf0', 'I did both practice rounds')}
    <h2>Six habits worth having</h2><div class="kinds">${SAFE_RULES.map(r => `<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div>
    <h2>Set these up once</h2><ul class="checks">${SAFE_SETUP.map(s => `<li><label><input type="checkbox" data-done="${s[0]}" ${isDone(s[0]) ? 'checked' : ''}><span>${s[1]}</span></label></li>`).join('')}</ul>${back()}</div>`;
  },
  path() {
    if (!S.who) return `<div class="page"><h1>Whose shop?</h1><p class="lead">Pick a door and I'll set up the shelves for you.</p></div><section class="street">${doors()}</section>`;
    const w = who(), all = topics(w);
    return `<header class="hub"><div class="signboard">${bulbs(w)}<h1>${NAMES[w]}'s shop</h1></div></header><div class="page inside"><p class="lead">Take anything off the shelf, in any order. Each thing you finish helps light up your shop.</p>
    <div class="filters" role="group" aria-label="Choose a shelf"><button type="button" data-shelf="" aria-pressed="true">Everything</button>${all.map(s => `<button type="button" data-shelf="${s[0]}" aria-pressed="false">${s[0]}</button>`).join('')}<button type="button" class="dice" data-surprise>Surprise me</button></div>
    ${all.map((s, k) => `<section class="shelf c${k}" data-name="${s[0]}"><h2>${s[0]}</h2>${boxes(s[1])}</section>`).join('')}</div>`;
  },
  topic(id) {
    const all = topics(who()), sh = all.find(s => s[1].some(t => t.id === id)), k = all.indexOf(sh); if (!sh) return V.path();
    const t = sh[1].find(x => x.id === id); 
    return `<div class="page"><p><a href="#path">Back to the shelves</a></p><h1>${t.title}</h1>${t.tag ? `<p class="lead">${t.tag}</p>` : ''}<div>${t.html}</div>${doneBox(id, 'Done. Light it up')}
    <section class="shelf c${k}"><h2>Also on this shelf</h2>${boxes(sh[1].filter(x => x !== t).slice(0, 3))}</section></div>`;
  },
  workshops() {
    const w = who(), list = topics(w).find(x => x[0] === 'Make it real')[1];
    return `<div class="page"><h1>Workshops</h1><p class="lead">This is the hands-on stuff: real photos, voices, sounds, videos, and getting it all online. It's also how most of this site got made.</p><section class="shelf c3"><h2>Make it real</h2>${boxes(list)}</section>${back()}</div>`;
  },
  spinner() {
    return `<div class="page"><h1>Idea spinner</h1><p class="lead">Spin for a small business idea. Keep the parts you like and spin the rest.</p>
    <div class="machine"><div class="reels">${['What', 'Who for', 'So they can'].map((h, i) => `<div class="reel"><h3>${h}</h3><p data-reel="${i}">${spin[i]}</p><button type="button" data-hold="${i}" aria-pressed="${!!held[i]}">${held[i] ? 'Kept' : 'Keep this'}</button></div>`).join('')}</div>
    <button class="btn lever" type="button" data-spin>Spin</button></div><p id="spun" class="spun" aria-live="polite">${sentence()}</p>
    <div class="row"><button class="btn" type="button" data-useidea>Turn this into a plan</button><button class="btn line" type="button" data-askidea>Copy a prompt to test it</button></div>
    ${film('plan')}<p>Most spins will be silly. You're looking for the one that makes you say "wait, I know someone who needs that."</p>${back()}</div>`;
  },
  practice() {
    const s = SCENES[who()];
    return `<div class="page"><h1>Tricky customer</h1><p class="lead">${s.about}</p><div id="scene"></div>
    <h2>Now try it live</h2><p>Claude can play any customer you want, and it won't go easy on you if you tell it not to.</p>${promptBox(who() === 'sonya' ? `Play a small business owner who signed up for a QuickBooks intro session but thinks they don't need it. Be polite but hard to convince. Stay in character and answer one message at a time. When I say "stop", score me out of 10 and tell me my best and worst line.` : `Play a potential personal training client who is skeptical and worried about the price. Be polite but hard to convince. Stay in character and answer one message at a time. When I say "stop", score me out of 10 and tell me my best and worst line.`)}${back()}</div>`;
  },
  challenge() {
    return `<div class="page"><h1>10-minute challenges</h1><p class="lead">Turn over a card and try it with Claude. Don't like it? Draw another.</p><div id="deck"></div>${back()}</div>`;
  },
  idea() {
    const n = S.step[who()], d = S.idea[who()], last = n >= IDEA.length, empty = !Object.values(d).some(Boolean);
    const nav = `<ul class="steps">${IDEA.map((s, i) => `<li><button type="button" data-step="${i}" class="${isDone('id' + i) ? 'ok' : ''}" ${i === n ? 'aria-current="step"' : ''}>${s.t}</button></li>`).join('')}</ul>`;
    let body;
    if (last) {
      const rows = [['The idea', d.idea], ['Who it is for', d.who], ['The problem', d.problem], ['What they do today', d.now], ['The offer', [d.name, d.gets].filter(Boolean).join('\n')], ['Why me', d.why], ['The numbers', money(d).text], ['Where I will find them', d.where], ['Opening date', d.date], ['First people to contact', d.ten]];
      const text = 'My one-page business plan\n\n' + rows.map(r => `${r[0]}:\n${r[1] || '(not filled in yet)'}`).join('\n\n');
      copies.push(text + '\n\nRead this plan. Tell me the biggest risk, the first thing to do this week, and what I should stop worrying about.');
      body = `<h2>Your one-page plan</h2><p>Copy it into Claude and keep it in a project, so every chat about this business starts with it.</p><div class="sheet"><dl style="margin:0">${rows.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1]) || 'Not filled in yet'}</dd>`).join('')}</dl></div>
      <div class="row noprint"><button class="btn" type="button" data-copy="${copies.length - 1}">Copy my plan</button><button class="btn line" type="button" data-print>Print it</button><button class="btn line" type="button" data-step="0">Go back and edit</button></div>`;
    } else {
      const s = IDEA[n];
      body = `<h2>${s.t}</h2><p>${s.intro}</p>${n === 0 && empty ? '<p><button class="btn line" type="button" data-example>Show me a filled-in example</button></p>' : ''}
      <div class="fields ${s.money ? 'two' : ''}">${s.fields.map(f => `<label class="f">${f[1]}<small>${f[2] || '&nbsp;'}</small>${f[3] === 1 ? `<textarea id="i-${f[0]}" data-idea="${f[0]}">${esc(d[f[0]])}</textarea>` : `<input id="i-${f[0]}" data-idea="${f[0]}" ${f[3] === 'n' ? 'type="number" min="0" step="any" inputmode="decimal"' : 'type="text"'} value="${esc(d[f[0]])}">`}</label>`).join('')}</div>
      ${s.money ? '<div class="money" id="money" aria-live="polite"></div><p>This is before taxes and it doesn\'t count the hours you put in.</p>' : ''}<div id="ideaprompt"></div>${doneBox('id' + n, 'I did this part')}
      <div class="row">${n ? `<button class="btn line" type="button" data-step="${n - 1}">Back</button>` : ''}<button class="btn" type="button" data-step="${n + 1}">${n === IDEA.length - 1 ? 'See my one-page plan' : 'Next: ' + IDEA[n + 1].t.toLowerCase()}</button>${empty ? '' : '<button class="plain" style="margin:0" type="button" data-clear>Clear this idea and start over</button>'}</div>`;
    }
    return `<div class="page"><div class="noprint"><h1>Idea to business</h1><p class="lead">Bring any idea. Jump to whichever part you need. Each one writes a prompt for Claude using your answers.</p>${nav}</div>${body}</div>`;
  },
  tools() {
    return `<div class="page"><h1>Power tools</h1><p class="lead">This is where Claude goes from answering questions to doing parts of the job. Add one at a time.</p>
    <div class="kinds">${KINDS.map(k => `<div><h3>${k[0]}</h3><p><b>${k[1]}.</b> ${k[2]}</p><p>${k[3]}</p></div>`).join('')}</div>
    ${film('tools')}<h2>What to set up first, ${NAMES[who()]}</h2><ol>${SETUPS[who()].map(s => `<li><b>${s[0]}.</b> ${s[1]}</li>`).join('')}</ol>
    <h2>How to add a connector or plugin</h2><ol><li>On your computer, open <a href="https://claude.ai/plugins" target="_blank" rel="noopener">claude.ai/plugins</a>, or click Plugins in the left sidebar.</li><li>Search for the app by name.</li><li>Click Add or Connect, and sign in to that app when it asks.</li><li>Go back to a chat and ask for something small, like "What is on my calendar tomorrow?"</li></ol>
    <p>Buttons move around as Claude is updated. If you can't find something, ask Claude: "Where do I find connectors? Check the help center."</p>
    <div class="note"><p><b>Before you connect anything:</b> add only what you will use. Let Claude read before you let it change things. Choose "Always ask" for sending, deleting or paying. You can disconnect at any time from the same page.</p></div>
    <h2>Who does what</h2><div class="kinds three">${WHO_DOES_WHAT.map(k => `<div><h3>${k[0]}</h3><p>${k[1]}</p></div>`).join('')}</div>
    <h2>Make your plan last longer</h2><p>Every plan has usage limits. Long chats use them up faster, so start a new chat for each new job. Use a lower effort setting for quick questions and save the higher one for building and planning. Turn off connectors a chat doesn't need.</p>
    <h2>Put a project to work</h2>${promptBox(who() === 'sonya' ? `I'm setting up a project for my app. Interview me, one question at a time, then write project instructions I can paste in. Cover: what the app does, who uses it, how I like things explained, and what to never change without asking me.` : `I'm setting up a project for my personal trainer certification. Interview me, one question at a time, then write project instructions I can paste in. Cover: which exam, when it is, how I learn best, and that my textbook always wins if you disagree with it.`)}
    ${doneBox('to1', 'I set up one of these')}${back()}</div>`;
  },
  library() {
    return `<div class="page"><h1>Prompt library</h1><p class="lead">Copy one, fill in the parts in brackets, and send it.</p>
    <label class="f" style="max-width:30rem">Search<input id="lib-q" type="search" placeholder="Try: email, error, exam"></label>
    <div class="filters" role="group" aria-label="Filter prompts">${[['mine', `For ${NAMES[who()]}`], ['business', 'Business'], ['everyday', 'Everyday'], ['all', 'All']].map((f, i) => `<button type="button" data-filter="${f[0]}" aria-pressed="${i === 0}">${f[1]}</button>`).join('')}</div><div id="lib"></div></div>`;
  },
  fix() {
    return `<div class="page"><h1>When it goes wrong</h1><p class="lead">It will sometimes, and it's not your fault. Find what is happening and copy the reply.</p>
    ${FIX.map((f, i) => `<details class="lesson"><summary><h2>${f[0]}</h2></summary><div class="body" style="padding-left:0"><p>${f[1]}</p>${f[2] ? promptBox(f[2], 'Reply with this') : ''}</div></details>`).join('')}
    <h2>Still stuck?</h2><p>Look in the <a href="https://support.claude.com" target="_blank" rel="noopener">Claude Help Center</a>, or call Nick.</p></div>`;
  },
  cheatsheet() {
    return `<div class="page"><h1>Cheat sheet</h1><p class="noprint"><button class="btn" type="button" data-print>Print this page</button></p><div class="cheat" style="margin-top:1.4rem">
    <section><h2>A good ask has four parts</h2><ul>${PARTS.map(p => `<li><b>${p[0]}:</b> ${p[1]}</li>`).join('')}</ul></section>
    <section><h2>Replies that fix most answers</h2><ul>${FOLLOWUPS.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>
    <section><h2>Never paste</h2><ul>${SAFE_NEVER.map(s => `<li>${s}</li>`).join('')}</ul></section>
    <section><h2>Always check</h2><ul><li>Money, tax and legal answers</li><li>Health and injury answers</li><li>Dates, prices and statistics</li><li>Anything going to a customer or client</li></ul></section>
    <section><h2>Which tool?</h2><ul>${KINDS.map(k => `<li><b>${k[0]}:</b> ${k[1].toLowerCase()}</li>`).join('')}</ul></section>
    <section><h2>Idea to business</h2><ul>${IDEA.map(s => `<li>${s.t}</li>`).join('')}</ul></section>
    <section><h2>Emergency call from "family"?</h2><p>Hang up. Call them back on the number you already have. Ask for the code word.</p></section></div></div>`;
  }
};

/* ---------- live parts ---------- */
const usd = n => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
function money(d) {
  const p = +d.price || 0, s = +d.sales || 0, e = +d.each || 0, f = +d.fixed || 0;
  if (!p) return { text: '' };
  const profit = (p - e) * s - f, even = p > e ? Math.ceil(f / (p - e)) : null;
  return { inn: p * s, profit, even, text: `${usd(p)} a sale, ${s} sales a month: about ${usd(p * s)} in and ${usd(profit)} left before taxes` };
}
function drawMoney() {
  const el = $('#money'); if (!el) return; const m = money(S.idea[who()]);
  el.innerHTML = m.text ? `<div><b>${usd(m.inn)}</b>comes in each month</div><div><b>${usd(m.profit)}</b>is left after costs</div><div><b>${m.even === null ? 'Never' : m.even}</b>${m.even === null ? 'breaks even: each sale costs more than it brings in' : `${m.even === 1 ? 'sale' : 'sales'} a month to cover costs`}</div>` : '<div style="grid-column:1/-1">Enter a price to see your numbers.</div>';
}
function drawIdeaPrompt() {
  const el = $('#ideaprompt'), n = S.step[who()]; if (!el || !IDEA[n]) return;
  const raw = S.idea[who()], d = new Proxy(raw, { get: (o, k) => String(o[k] ?? '').trim() || `[${({ idea: 'your idea', who: 'who it is for', problem: 'their problem', now: 'what they do now', name: 'name of your offer', gets: 'what they get', why: 'why you', price: 'price', sales: 'number', each: 'cost', fixed: 'monthly costs', where: 'where they are', date: 'date', say: 'your words' })[k] || k}]` });
  copies = copies.slice(0, base); el.innerHTML = promptBox(IDEA[n].prompt(d, money(raw).text || '[fill in the numbers above]'), 'Your prompt for this step');
}
function drawBuilt() {
  const el = $('#built'); if (!el) return; const a = S.ask[who()];
  const t = [a.Ask, a.Background && 'Background: ' + a.Background, a.Limits && 'Please keep in mind: ' + a.Limits, a.Format && 'Format: ' + a.Format, a.first && 'Before you start, ask me any questions you need, one at a time.'].filter(Boolean).join('\n\n');
  copies = copies.slice(0, base); el.innerHTML = a.Ask ? promptBox(t, 'Your prompt') : '<div class="prompt"><p style="margin:0">Fill in the first box and your prompt appears here.</p></div>';
}
function drawCompare(k) {
  const c = COMPARE[who()];
  $('#cmp').innerHTML = k === 'rough' ? `<div class="prompt"><pre>${esc(c.rough)}</pre><p style="margin:0">Claude has to guess who it's for, how long it should be and what you care about. You'll get something bland.</p></div>`
    : `<div class="prompt">${c.good.map(g => `<p><b>${g[0]}:</b> ${esc(g[1])}</p>`).join('')}<button class="btn" type="button" data-text="${esc(c.good.map(g => g[1]).join(' '))}">Copy prompt</button></div>`;
}
let libFilter = 'mine';
function drawLib() {
  const el = $('#lib'); if (!el) return; const q = $('#lib-q').value.trim().toLowerCase();
  const list = LIBRARY.filter(p => q ? (p[0] + p[2]).toLowerCase().includes(q) : libFilter === 'all' || p[1] === (libFilter === 'mine' ? who() : libFilter));
  copies = copies.slice(0, base);
  el.innerHTML = list.map(p => promptBox(p[2], p[0])).join('') || '<p>Nothing matches that. Try one simpler word, or clear the search.</p>';
}
function game(el) {
  const g = GAMES[el.dataset.game]; let i = 0, right = 0;
  const ask = () => {
    if (i >= g.items.length) { el.innerHTML = `<div class="game"><p class="q">You got ${right} of ${g.items.length}.</p><p>${right === g.items.length ? 'Every one. You have good instincts for this.' : 'The ones you missed are the ones worth remembering.'}</p><button class="btn line" type="button">Play again</button></div>`; $('button', el).onclick = () => { i = right = 0; ask(); }; return; }
    const it = g.items[i];
    el.innerHTML = `<div class="game"><p class="count">${i + 1} of ${g.items.length}</p><p class="q">${esc(it[0])}</p><div class="row" style="margin:0">${g.choices.map((c, k) => `<button class="btn line" type="button" data-k="${k}">${c}</button>`).join('')}</div><div aria-live="polite"></div></div>`;
    $$('[data-k]', el).forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === it[1]; right += ok; sfx(ok ? 'right' : 'wrong'); $$('[data-k]', el).forEach(x => { x.disabled = true; if (+x.dataset.k === it[1]) { x.classList.remove('line'); x.style.opacity = 1; } });
      $('[aria-live]', el).innerHTML = `<div class="verdict"><p><b>${ok ? 'Right.' : `Better answer: ${g.choices[it[1]].toLowerCase()}.`}</b> ${esc(it[2])}</p><button class="btn" type="button">${i === g.items.length - 1 ? 'See how I did' : 'Next one'}</button></div>`;
      const nb = $('.verdict button', el); nb.onclick = () => { i++; ask(); }; nb.focus({ preventScroll: true });
    });
  };
  ask();
}

/* ---------- games ---------- */
let spin = [], held = [], spinWho = '';
const rnd = a => a[Math.floor(Math.random() * a.length)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const sentence = () => `${spin[0]} that helps ${spin[1]} ${spin[2]}.`;
function freshSpin() { if (spinWho !== who()) { spinWho = who(); held = []; spin = REELS[spinWho].map(rnd); } }
function pull() {
  const R = REELS[who()], btn = $('[data-spin]'); btn.disabled = true; $('#spun').textContent = '';
  R.forEach((list, i) => { if (held[i]) return; let v; do v = rnd(list); while (v === spin[i]); spin[i] = v; });
  const finish = () => { $$('[data-reel]').forEach(el => { el.textContent = spin[el.dataset.reel]; el.classList.remove('go'); }); if ($('#spun')) { $('#spun').textContent = sentence(); $('[data-spin]').disabled = false; } mark('sp'); };
  if (calm) return finish();
  $$('[data-reel]').forEach(el => { const i = +el.dataset.reel; if (held[i]) return; el.classList.add('go'); const t = setInterval(() => { el.textContent = rnd(R[i]); if (!R.some((_, j) => j < i && !held[j]) || Math.random() < .3) sfx('tick'); }, 70); setTimeout(() => { clearInterval(t); el.textContent = spin[i]; el.classList.remove('go'); sfx('land'); }, 500 + i * 350); });
  setTimeout(finish, 1300);
}
function scene() {
  const s = SCENES[who()], el = $('#scene'); let i = 0, pts = 0; const log = [];
  const show = () => {
    if (i >= s.turns.length) {
      const max = s.turns.length * 2, line = pts === max ? `${s.who} wants to start this week, and is telling a friend about you.` : pts >= max * .6 ? `${s.who} is coming back. One or two answers could be warmer or clearer.` : `${s.who} said "I'll think about it." Try again and slow down.`;
      el.innerHTML = `<div class="chat">${log.join('')}<div class="ending"><p class="q">${pts} out of ${max}</p><p>${line}</p><button class="btn" type="button">Play again</button></div></div>`; $('.ending button', el).onclick = () => { i = pts = 0; log.length = 0; show(); }; mark('sc', true); return;
    }
    const t = s.turns[i], opts = t[1].map((o, k) => k);
    el.innerHTML = `<div class="chat">${log.join('')}<p class="them"><b>${s.who}</b>${esc(t[0])}</p><div class="replies">${opts.map(k => `<button type="button" data-r="${k}">${esc(t[1][k][0])}</button>`).join('')}</div></div>`;
    $$('[data-r]', el).forEach(b => b.onclick = () => {
      const o = t[1][+b.dataset.r]; pts += o[1]; sfx(['wrong', 'almost', 'right'][o[1]]);
      log.push(`<p class="them"><b>${s.who}</b>${esc(t[0])}</p><p class="me">${esc(o[0])}</p><p class="coach"><b>${['Not that one.', 'Close.', 'Great answer.'][o[1]]}</b> ${esc(o[2])}</p>`); i++; show();
      const c = $$('.coach', el).pop(); c.tabIndex = -1; c.focus({ preventScroll: true }); $('.replies,.ending', el).scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
    });
  };
  show();
}
let card = null;
function deck() {
  const el = $('#deck'), all = [...CHALLENGES[who()], ...CHALLENGES.both];
  if (card === null) { el.innerHTML = `<button class="card face" type="button" data-draw><span>Draw a card</span></button>`; return; }
  const c = all[card % all.length];
  copies = copies.slice(0, base);
  el.innerHTML = `<div class="card up"><h2>${c[0]}</h2><p>${c[1]}</p></div><div class="row"><button class="btn" type="button" data-draw>Draw another</button><button class="btn line" type="button" data-didit>I did it</button><a class="btn line" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a></div><p id="tally">${tally()}</p>`;
}
const tally = () => { const n = S.wins?.[who()] || 0; return n ? `Challenges finished: ${n}` : ''; };
function burst(x, y) {
  if (calm) return;
  for (let i = 0; i < 26; i++) { const p = document.createElement('i'); p.className = 'bit'; p.style.cssText = `left:${x}px;top:${y}px;background:${['#ffc83d', '#a8245a', '#1f4fb5', '#1d6b4f'][i % 4]};--x:${(Math.random() - .5) * 320}px;--y:${-60 - Math.random() * 200}px;--r:${Math.random() * 700}deg`; document.body.append(p); setTimeout(() => p.remove(), 1100); }
}
function mark(id, party) { if (!isDone(id)) { S.done[who()][id] = 1; save(); chrome(); if (party) burst(innerWidth / 2, innerHeight / 2); } }

/* ---------- drawing the page ---------- */
let base = 0, page = '';
function chrome() {
  document.body.className = S.who; document.documentElement.classList.toggle('big', S.big);
  soundOn = !S.mute; $('#sound-btn').textContent = soundOn ? 'Turn sounds off' : 'Turn sounds on'; $('#size-btn').textContent = S.big ? 'Make text smaller' : 'Make text bigger'; $('#size-btn').setAttribute('aria-pressed', S.big);
  $('.who').innerHTML = Object.keys(NAMES).map(k => `<button type="button" data-who="${k}" aria-pressed="${S.who === k}">${NAMES[k]}</button>`).join('');
  const ids = idsFor(who()), n = ids.filter(isDone).length;
  $('#progress').innerHTML = S.who ? `${n} of ${ids.length} things done<div class="bar"><i style="width:${n / ids.length * 100}%"></i></div>` : 'Choose your name to save your progress.';
  let g = ''; $('#nav').innerHTML = PAGES.map(p => { const h = p[2] !== g ? `<h2>${g = p[2]}</h2>` : ''; return `${h}<a href="#${p[0]}" ${p[0] === page ? 'aria-current="page"' : ''}>${p[1]}</a>`; }).join('');
}
function draw(keep) {
  const h = location.hash.slice(1); const tid = h.startsWith('t-') ? h.slice(2) : ''; page = tid ? 'path' : V[h] && h !== 'topic' ? h : 'welcome'; freshSpin(); chrome(); copies = [];
  const main = $('#main-content');
  main.innerHTML = (tid ? V.topic(tid) : V[page]()) + `<footer class="page" style="padding-top:0">Your answers stay on this device. Nick can't see them, and neither can anyone else online. Claude details checked December 25, 2026.</footer>`;
  base = copies.length; $$('[data-game]').forEach(game);
  if (page === 'prompting') { drawCompare('rough'); drawBuilt(); } if (page === 'idea') { drawMoney(); drawIdeaPrompt(); } if (page === 'practice') scene(); if (page === 'challenge') { card = null; deck(); } if (page === 'library') { libFilter = 'mine'; drawLib(); }
  document.title = (page === 'welcome' ? '' : PAGES.find(p => p[0] === page)[1] + ' | ') + "AI Workshop";
  $('#side').classList.remove('open'); $('#menu-btn').setAttribute('aria-expanded', false);
  if (!keep) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
function pick(w) { S.who = w; save(); }

document.addEventListener('click', e => {
  const t = e.target.closest('button,a,summary'); if (!t) return; const d = t.dataset;
  if (t.tagName === 'SUMMARY') return sfx('open');
  if (d.pad) { const was = soundOn; soundOn = true; sfx(d.pad); soundOn = was; t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); return; }
  if (t.id === 'sound-btn') { S.mute = soundOn; soundOn = !soundOn; save(); chrome(); return sfx('click'); }
  // these play their own sound once we know the result
  if (!(d.copy || d.text || d.k || d.r || 'spin' in d || 'didit' in d)) sfx(d.shop ? 'door' : t.classList.contains('box') || d.shelf !== undefined ? 'box' : 'draw' in d || 'surprise' in d ? 'card' : 'click');
  if (t.classList.contains('skip')) { e.preventDefault(); $('#main-content').focus(); }
  else if (d.copy) copy(copies[+d.copy]);
  else if (d.text) copy(d.text);
  else if (d.who) { pick(d.who); draw(true); }
  else if (d.shop) { t.classList.add('open'); pick(d.shop); setTimeout(() => { location.hash = 'path'; }, 480); }
  else if ('shelf' in d) { $$('[data-shelf]').forEach(b => b.setAttribute('aria-pressed', b === t)); $$('.shelf[data-name]').forEach(s => { s.hidden = !!d.shelf && s.dataset.name !== d.shelf; }); }
  else if ('surprise' in d) { const o = $$('.box:not(.ok)'), b = rnd(o.length ? o : $$('.box')); $$('.shelf').forEach(s => { s.hidden = false; }); b.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); b.classList.add('pick'); setTimeout(() => { location.hash = b.hash; }, calm ? 200 : 1100); }
  else if (d.play) { const v = $('#v-' + d.play); v.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); v.play().catch(() => {}); }
  else if ('spin' in d) pull();
  else if (d.hold) { held[d.hold] = !held[d.hold]; t.setAttribute('aria-pressed', held[d.hold]); t.textContent = held[d.hold] ? 'Kept' : 'Keep this'; }
  else if ('askidea' in d) copy(`I have an idea for a small business: ${sentence()}\n\nBe honest. Who would actually pay for this, what would they pay, and what's the cheapest way to test it this week? If it's weak, tell me how to twist it into something better.`);
  else if ('useidea' in d) { const I = S.idea[who()]; if (Object.values(I).some(Boolean) && !d.sure) { d.sure = 1; t.textContent = 'Click again to replace your current plan'; } else { S.idea[who()] = { idea: sentence(), who: spin[1] }; S.step[who()] = 0; IDEA.forEach((_, i) => delete S.done[who()]['id' + i]); save(); location.hash = 'idea'; } }
  else if ('draw' in d) { const n = CHALLENGES[who()].length + CHALLENGES.both.length; let c; do c = Math.floor(Math.random() * n); while (c === card); card = c; deck(); }
  else if ('didit' in d) { S.wins = { ...S.wins, [who()]: (S.wins?.[who()] || 0) + 1 }; save(); sfx('done'); $('#tally').textContent = tally(); t.disabled = true; const b = t.getBoundingClientRect(); burst(b.x + b.width / 2, b.y); }
  else if (d.cmp) { $$('[data-cmp]').forEach(b => b.setAttribute('aria-pressed', b === t)); drawCompare(d.cmp); }
  else if (d.step) { S.step[who()] = +d.step; save(); draw(true); $('.steps').scrollIntoView({ block: 'start' }); }
  else if ('example' in d) { S.idea[who()] = { ...EXAMPLES[who()] }; save(); draw(true); toast('Example added. Type over it with your own idea.'); }
  else if ('clear' in d) { if (d.sure) { S.idea[who()] = {}; S.step[who()] = 0; IDEA.forEach((_, i) => delete S.done[who()]['id' + i]); save(); draw(true); } else { d.sure = 1; t.textContent = 'Click again to erase it'; } }
  else if ('print' in d) print();
  else if (d.filter) { libFilter = d.filter; $('#lib-q').value = ''; $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === t)); drawLib(); }
  else if (t.id === 'size-btn') { S.big = !S.big; save(); chrome(); }
  else if (t.id === 'menu-btn') t.setAttribute('aria-expanded', $('#side').classList.toggle('open'));
});
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.done) { S.done[who()][d.done] = t.checked ? 1 : 0; if (!t.checked) delete S.done[who()][d.done]; else { const q = t.getBoundingClientRect(); burst(q.x, q.y); } sfx(t.checked ? 'done' : 'undo'); const n = $(`[data-num="${d.done}"]`); if (n) { n.classList.toggle('ok', t.checked); n.textContent = t.checked ? '✓' : $$('[data-num]').indexOf(n) + 1; } const b = $('.steps [aria-current]'); if (b) b.classList.toggle('ok', t.checked); chrome(); }
  else if (d.idea) { S.idea[who()][d.idea] = t.value; drawMoney(); drawIdeaPrompt(); }
  else if (d.ask) { S.ask[who()][d.ask] = t.value.trim(); drawBuilt(); }
  else if ('askfirst' in d) { S.ask[who()].first = t.checked; drawBuilt(); }
  else if (t.id === 'lib-q') drawLib(); else return;
  save();
});
addEventListener('hashchange', () => draw());
draw(true);
}
