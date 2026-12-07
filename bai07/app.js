(() => {
const D = window.DATA, W = D.W, K = D.CFG;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gau = (n, cls = "gau", style = "") => `<img class="${cls}" src="../shared/gau/${n}.png" alt="" style="${style}">`;
const pic = (n) => `media/img/${n}`;
const C = (i) => "c" + (i % 6);
const nl = (s) => s.replace(/\s+B：/g, "\nB：").replace(/\n/g, "<br>");

/* ---------- biểu tượng riêng ---------- */
const P = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  home: '<path d="M3 11l9-8 9 8M6 10v10h12V10"/>',
  heart: '<path d="M12 20S3 14.500 3 8.500A4.800 4.800 0 0 1 12 6a4.800 4.800 0 0 1 9 2.500C21 14.500 12 20 12 20z"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>',
  sound: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.500 0 13"/>',
  mute: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
  full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  eye: '<path d="M2 12q10-13 20 0Q12 25 2 12z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  redo: '<path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/>', check: '<path d="M4 13l5 5L20 6"/>', cross: '<path d="M5 5l14 14M19 5L5 19"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
  tag: '<path d="M3 4h8l10 10-7 7L4 11z"/><circle cx="8" cy="9" r="1.6" fill="currentColor"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="M8 14l-2 7 6-3 6 3-2-7"/>',
  trend: '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>', route: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h8a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h8"/>',
  device: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>', one: '<circle cx="12" cy="12" r="9"/><path d="M10 9l2-2v10"/>',
  real: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5M8 11l2 2 4-4"/>',
  cold: '<path d="M12 2v20M3 7l18 10M21 7L3 17M9 3l3 3 3-3M9 21l3-3 3 3"/>',
  result: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>', think: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11l.5 2h5l.5-2a6 6 0 0 0-3-11z"/>',
  scale: '<path d="M12 4v16M6 20h12M4 8h16M4 8l-2 6h6zM20 8l-3 6h6z"/>', age: '<circle cx="12" cy="7" r="4"/><path d="M4 21q1-8 8-8t8 8"/>',
  waste: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>', star: '<path d="M12 3l2.800 5.700 6.200.9-4.500 4.4 1.1 6.2L12 17.300 6.400 20.2l1.1-6.2L3 9.600l6.2-.9z"/>',
  any: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/>',
  invite: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 7 9-7"/>',
  art: '<path d="M12 3a9 9 0 1 0 0 18c2 0 1-3 3-3h2a4 4 0 0 0 4-4c0-6-4-11-9-11z"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.500" r="1.3"/><circle cx="16" cy="10" r="1.3"/>',
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>', cart: '<path d="M3 4h3l2.500 11h10L21 7H7"/><circle cx="10" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', book: '<path d="M4 5q4-2 8 1 4-3 8-1v14q-4-2-8 1-4-3-8-1zM12 6v14"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>'
};
const I = (n, s = 24) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${P[n] || P.tag}</svg>`;
const thumb = (key) => `<img src="${pic(key)}" alt="">`;
const scene = thumb;

/* ---------- âm thanh ---------- */
let audio = null, sfxOn = true, ctx = null, volume = 1;
try { const v = parseFloat(localStorage.getItem("hsk4.vol")); if (v >= 0 && v <= 1) volume = v; } catch (e) {}
function stopAudio() { if (audio) { audio.pause(); audio = null; } $$(".playing").forEach(x => x.classList.remove("playing")); }
function play(name, node) {
  stopAudio();
  return new Promise(res => {
    const a = audio = new Audio(`media/a/${name}.mp3`);
    a.volume = volume;
    node && node.classList.add("playing");
    a.onended = a.onerror = a.onpause = () => { node && node.classList.remove("playing"); res(); };
    a.play().catch(() => { node && node.classList.remove("playing"); res(); });
  });
}
/* trình phát: phát / tạm dừng, tua, âm lượng */
const mmss = (t) => `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, "0")}`;
function player(name, { label, node, onTime, onEnd } = {}) {
  const p = el(`<div class="player">
    <div class="pbtns"><button class="skip" data-s="-5" aria-label="Lùi 5 giây">${I("left", 16)}5s</button><button class="pp big">${I("play", 22)}<span>${label || "Phát"}</span></button><button class="skip" data-s="5" aria-label="Tới 5 giây">5s${I("right", 16)}</button></div>
    <div class="seek"><b class="now">0:00</b><input type="range" class="sk" min="0" max="1000" value="0" aria-label="Tua"><b class="len">0:00</b></div>
    <div class="vol"><button class="mt" aria-label="Tắt tiếng"></button><button class="vd" aria-label="Giảm âm lượng">−</button><input type="range" class="vl" min="0" max="100" aria-label="Âm lượng"><button class="vu" aria-label="Tăng âm lượng">+</button><b class="pc"></b></div></div>`);
  const a = new Audio(`media/a/${name}.mp3`), pp = $(".pp", p), sk = $(".sk", p), vl = $(".vl", p);
  a.preload = "auto";
  let before = volume || 1;
  const icon = (on) => { pp.innerHTML = `${I(on ? "pause" : "play", 22)}<span>${on ? "Tạm dừng" : a.currentTime > 0 && !a.ended ? "Nghe tiếp" : label || "Phát"}</span>`; node && node.classList.toggle("playing", on); };
  const time = () => { const d = a.duration || 0; $(".now", p).textContent = mmss(a.currentTime); $(".len", p).textContent = mmss(d); sk.value = d ? a.currentTime / d * 1000 : 0; sk.style.setProperty("--v", sk.value / 10 + "%"); };
  const vol = (v) => { volume = Math.max(0, Math.min(1, Math.round(v * 20) / 20)); a.volume = volume; vl.value = volume * 100; vl.style.setProperty("--v", volume * 100 + "%"); $(".pc", p).textContent = vl.value + "%"; $(".mt", p).innerHTML = I(volume ? "sound" : "mute", 20); try { localStorage.setItem("hsk4.vol", volume); } catch (e) {} };
  const start = () => { if (audio !== a) stopAudio(); audio = a; a.volume = volume; a.play().catch(() => icon(false)); };
  pp.onclick = () => a.paused ? start() : a.pause();
  $$(".skip", p).forEach(b => b.onclick = () => { a.currentTime = Math.max(0, Math.min((a.duration || 0) - .05, a.currentTime + +b.dataset.s)); time(); onTime && onTime(a.currentTime); });
  sk.oninput = () => { if (a.duration) { a.currentTime = sk.value / 1000 * a.duration; time(); onTime && onTime(a.currentTime); } };
  vl.oninput = () => vol(vl.value / 100);
  $(".vd", p).onclick = () => vol(volume - .1); $(".vu", p).onclick = () => vol(volume + .1);
  $(".mt", p).onclick = () => { if (volume) { before = volume; vol(0); } else vol(before); };
  [sk, vl].forEach(x => x.onchange = () => x.blur());
  a.onplay = () => icon(true); a.onpause = () => icon(false);
  a.onloadedmetadata = time; a.ontimeupdate = () => { time(); onTime && !a.paused && onTime(a.currentTime); };
  a.onended = () => { icon(false); onEnd && onEnd(); };
  vol(volume);
  p.stop = () => a.pause();
  return p;
}
function note(f, t, dur, type = "sine", vol = .12, to) {
  const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + dur);
  g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.0001, s + dur);
  o.connect(g).connect(ctx.destination); o.start(s); o.stop(s + dur);
}
function sfx(k) {
  if (!sfxOn) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (k === "ok") { note(1320, 0, .09, "square", .05); note(1760, .09, .22, "triangle"); }       /* tiếng quét mã */
    else if (k === "no") note(220, 0, .25, "sawtooth", .07, 120);
    else if (k === "coin") { note(988, 0, .08, "square", .05); note(1319, .08, .3, "square", .05); }
    else if (k === "door") { note(660, 0, .25, "sine", .1); note(880, .22, .4, "sine", .1); }
    else if (k === "page") note(420, 0, .07, "triangle", .06, 620);
    else if (k === "tick") note(900, 0, .03, "square", .03);
    else if (k === "win") [523, 659, 784, 1047].forEach((f, i) => note(f, i * .13, .35, "triangle"));
    else note(600, 0, .06, "triangle", .08);
  } catch (e) {}
}

/* ---------- xu & phản hồi ---------- */
const got = new Set();
const drawCoins = () => $("#coins").textContent = got.size * 10;
function earn(key) {
  if (got.has(key)) return;
  got.add(key); drawCoins(); setTimeout(() => sfx("coin"), 200);
  const c = el(`<i class="coin">+10${I("heart", 18)}</i>`); $("#stage").appendChild(c); setTimeout(() => c.remove(), 1500);
}
function react(good) {
  $$(".react").forEach(x => x.remove());
  const r = gau(good ? ["thich", "votay", "mungro", "reo", "ok"][Math.random() * 5 | 0] : ["suyngam", "ngacnhien", "hoi"][Math.random() * 3 | 0], "react");
  $("#stage").appendChild(el(r)); setTimeout(() => $$(".react").forEach(x => x.remove()), 1400);
}
const right = (n) => { n && n.classList.add("good"); sfx("ok"); react(true); };
const wrong = (n) => { sfx("no"); react(false); if (n) { n.classList.remove("shake"); void n.offsetWidth; n.classList.add("shake"); } };

/* ---------- thành phần dùng chung ---------- */
function board(label = "Bảng ghi chú") {
  const w = el(`<div class="board"><div class="bbar"><b>${label}</b>${["#2B2440", "#D9453B", "#2563C9", "#1E8E5A"].map((c, i) => `<button class="dot${i ? "" : " on"}" data-c="${c}" style="--d:${c}" aria-label="Bút màu ${i + 1}"></button>`).join("")}<button class="bb" data-m="type">Gõ chữ</button><button class="bb" data-m="clear">Xoá</button></div><div class="sheet"><div class="btext" spellcheck="false"></div><canvas aria-label="Bảng viết tay"></canvas></div></div>`);
  const cv = $("canvas", w), text = $(".btext", w), g = cv.getContext("2d");
  let color = "#3F3358", down = false;
  const size = () => { const x = cv.offsetWidth * 2, y = cv.offsetHeight * 2; if (x && y && (cv.width !== x || cv.height !== y)) { cv.width = x; cv.height = y; } };
  const xy = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = (e) => { size(); down = true; cv.setPointerCapture(e.pointerId); g.lineWidth = 8; g.lineCap = g.lineJoin = "round"; g.strokeStyle = color; const [x, y] = xy(e); g.beginPath(); g.moveTo(x, y); g.lineTo(x + .1, y); g.stroke(); };
  cv.onpointermove = (e) => { if (down) { g.lineTo(...xy(e)); g.stroke(); } };
  cv.onpointerup = cv.onpointercancel = () => down = false;
  const typing = (on) => { w.classList.toggle("typing", on); $('[data-m="type"]', w).classList.toggle("on", on); text.contentEditable = on; on ? text.focus() : text.blur(); };
  $$(".dot", w).forEach(d => d.onclick = () => { color = d.dataset.c; text.style.color = color; $$(".dot", w).forEach(x => x.classList.toggle("on", x === d)); });
  $('[data-m="type"]', w).onclick = () => typing(!w.classList.contains("typing"));
  $('[data-m="clear"]', w).onclick = () => { g.clearRect(0, 0, cv.width, cv.height); text.textContent = ""; };
  ["keydown", "keyup"].forEach(ev => w.addEventListener(ev, (e) => e.stopPropagation()));
  return w;
}
const tools = (...h) => { $("#head .tools").innerHTML = h.join(""); return $("#head .tools"); };
const tbtn = (id, label, icon, on) => `<button class="tbtn${on ? " on" : ""}" id="${id}">${icon ? I(icon, 20) : ""}<span>${label}</span></button>`;
/* Tự dịch: ẩn chữ Hán + pinyin, bấm vào câu để hiện lại */
function selfTest(target, btn, item) {
  btn.onclick = () => {
    const on = target.classList.toggle("self"); btn.classList.toggle("on", on);
    $("span", btn).textContent = on ? "Hiện chữ Hán + pinyin" : "Tự dịch";
    $$(".peek", target).forEach(x => x.classList.remove("peek"));
    if (on) target.classList.remove("hide-vi");
  };
  target.addEventListener("click", (e) => { if (!target.classList.contains("self")) return; const x = e.target.closest(item); x && x.classList.toggle("peek"); });
}
const toggle = (btn, target, cls) => btn.onclick = () => { btn.classList.toggle("on"); target.classList.toggle(cls); };

/* điền từ: chọn ô trống rồi bấm từ */
function blanks(root, answers, key) {
  const slots = $$(".slot", root), bank = $$(".bank button", root);
  let at = 0, left = slots.length;
  const focus = (i) => { at = i; slots.forEach((s, k) => s.classList.toggle("cur", k === i && !s.classList.contains("good"))); };
  slots.forEach((s, i) => s.onclick = () => focus(i));
  bank.forEach(b => b.onclick = () => {
    const s = slots[at];
    if (!s || s.classList.contains("good")) return;
    if (answers[at].split(" ").includes(b.dataset.w)) {
      s.textContent = answers[at].includes(" ") ? answers[at].replace(" ", " / ") : b.dataset.w; s.classList.remove("cur"); right(s);
      if (--left === 0) earn(key); else focus(slots.findIndex(x => !x.classList.contains("good")));
    } else wrong(s);
  });
  focus(0);
}

/* ---------- tầng ---------- */
const FLOORS = K.floors;

/* ---------- danh sách slide ---------- */
const slides = [];
const add = (type, floor, title, extra = {}) => slides.push({ type, floor, title, ...extra });
add("cover", 0, "");
add("goals", 0, K.goalsTitle);
add("match", 0, K.matchTitle);
add("rate", 0, K.rateTitle);
let wi = 0;
for (let n = 1; n <= 5; n++) {
  const t = D.TEXTS[n], count = t.words.split(" ").length, start = wi;
  add("floor", n, "", { n, start, count });
  add("shelf", n, `生词 · Từ mới bài khoá ${n}`, { start, count });
  for (let k = 0; k < count; k++) add("word", n, "生词 · " + W[start + k].h, { i: start + k, no: k + 1, count });
  wi += count;
  add("listen", n, `听一听 · Nghe trước khi đọc (bài ${n})`, { n });
  add("text", n, `课文 ${n} · ${t.title}`, { n });
  add("qa", n, `回答问题 · Hiểu bài khoá ${n}`, { n });
  if (n === K.clozeAt) add("cloze", n, "复习课文 1 · Điền vào đoạn văn");
  if (n <= K.retellMax) add("retell", n, `复述 · Kể lại bài khoá ${n}`, { n });
  add("gram", n, "语言点 · " + D.GRAM[n - 1].title, { g: n - 1 });
  add("gramx", n, "练一练 · " + D.GRAM[n - 1].title, { g: n - 1 });
  if (n === K.compareAfter) { add("compare", n, `比一比 · ${K.compare.join(" — ")}`); add("choose", n, `做一做 · Chọn ${K.compare.join(" hay ")}`); }
}
add("tf", 6, "判断对错 · Đúng hay sai?");
add("fill", 6, "选词填空 (1)", { k: 0 });
add("fill", 6, "选词填空 (2)", { k: 1 });
add("zhun", 6, K.zhunTitle);
add("order", 6, "组句 · Sắp xếp thành câu");
add("spin", 6, "转盘 · Vòng quay nói");
add("translate", 6, "翻译 · Luyện dịch Việt → Trung");
add("survey", 7, "双人活动 · Khảo sát theo cặp");
add("group", 7, K.groupTitle);
add("culture", 7, K.cultureTitle);
add("advice", 7, K.adviceTitle);
add("review", 7, `总复习 · Bảng từ vựng (${W.length} từ)`);
add("receipt", 7, `${K.ticket.title} · Tổng kết buổi học`);
add("bye", 7, "");

let cur = 0, cleanup = null;
const body = $("#slide");
const R = {
  cover() {
    const c = K.cover;
    body.innerHTML = `<div class="cover">
      <div class="shopwin"><div class="awning"></div><div class="sign"><small>${c.small}</small><h1>${c.title}</h1><p class="py">${c.py}</p><p>${c.vi}</p></div>
        <button class="big" id="go">${I(c.icon || "film", 30)} ${c.btn}</button></div>
      <div class="coverside">${c.imgs.map((x, i) => `<img class="ph${i === 2 ? " wide" : ""}" src="${pic(x)}" alt="">`).join("")}</div>
      ${gau("chao", "covergau")}</div>`;
    $("#go").onclick = () => { sfx("door"); go(1); };
  },
  goals() {
    const rows = K.goals;
    body.innerHTML = `<div class="goals"><div class="list">${rows.map(([t, ic], i) => `<button class="goal ${C(i)}">${I(ic, 34)}<span>${t}</span><i class="tick">${I("check", 30)}</i></button>`).join("")}</div>
      <div class="gside"><img src="${pic(K.goalsImg)}" alt=""><p>${K.goalsQ[0]}<br><span class="zh">${K.goalsQ[1]}</span></p></div></div>`;
    $$(".goal", body).forEach(b => b.onclick = () => { b.classList.toggle("on"); sfx("tick"); if ($$(".goal.on", body).length === rows.length) earn("goals"); });
  },
  match() {
    const words = K.match.words;
    body.innerHTML = `<div class="match"><div class="pics">${"ABCDEF".split("").map(k => `<button class="mp" data-k="${k}"><img src="${pic(K.match.imgs[k])}" alt="Tranh ${k}"><span class="cap zh"></span></button>`).join("")}</div>
      <div class="side">${words.map(([h, p, k], i) => `<button class="opt ${C(i)}" data-k="${k}"><span class="zh">${h}</span><small>${p}</small></button>`).join("")}</div></div>`;
    const t = tools(tbtn("ans", "Xem đáp án", "eye"));
    let sel = null, left = 6;
    const solve = (m) => { const o = $(`.opt[data-k="${m.dataset.k}"]`, body); o.classList.add("used"); o.classList.remove("sel"); m.classList.add("good"); $(".cap", m).textContent = $(".zh", o).textContent; left--; };
    $$(".opt", body).forEach(o => o.onclick = () => { $$(".opt", body).forEach(x => x.classList.remove("sel")); o.classList.add("sel"); sel = o.dataset.k; sfx("tick"); });
    $$(".mp", body).forEach(m => m.onclick = () => { if (!sel || m.classList.contains("good")) return; if (m.dataset.k === sel) { solve(m); sel = null; sfx("ok"); react(true); if (!left) earn("match"); } else wrong(m); });
    $("#ans", t).onclick = () => $$(".mp:not(.good)", body).forEach(solve);
  },
  rate() {
    const R_ = K.rate;
    body.innerHTML = `<div class="rate"><div class="cols">${R_.cols.map(([z, v, os], c) => `<div class="rcol ${C(c)}"><h3><span class="zh">${z}</span><small>${v}</small></h3>${os.map(([o, p]) => `<button data-c="${c}" data-v="${o}"><span class="zh">${o}</span><small class="py">${p}</small></button>`).join("")}</div>`).join("")}</div>
      <div class="say"><p class="zh" id="out"></p><small>${R_.note}</small></div></div>`;
    const pick = [];
    const draw = () => $("#out", body).textContent = R_.tpl.replace(/\{(\d)\}/g, (_, i) => pick[i] || "____");
    $$(".rcol button", body).forEach(b => b.onclick = () => { const c = +b.dataset.c; $$(`button[data-c="${c}"]`, body).forEach(x => x.classList.toggle("on", x === b)); pick[c] = b.dataset.v; sfx("tick"); draw(); if (pick.filter(Boolean).length === R_.cols.length) earn("rate"); });
    draw();
  },
  floor(s) {
    const f = FLOORS[s.floor], t = D.TEXTS[s.n];
    body.innerHTML = `<div class="lift"><div class="inside"><div class="fno">${f.f}</div><div class="zh fz">${f.zh}</div><h2>${t.vi}</h2>
        <div class="chips">${W.slice(s.start, s.start + s.count).map((w, i) => `<span class="zh ${C(i)}">${w.h}</span>`).join("")}</div>
        <button class="big" id="enter">${K.enter} ${I("right", 26)}</button></div>
      <div class="fscene">${scene(t.img)}${gau(K.mascots[s.n - 1])}</div>
      <div class="door l"></div><div class="door r"></div></div>`;
    $("#enter").onclick = () => go(cur + 1);
    setTimeout(() => sfx("door"), 150);
  },
  shelf(s) {
    const list = W.slice(s.start, s.start + s.count);
    body.innerHTML = `<div class="shelf n${s.count}">${list.map((w, k) => `<div class="tagcard ${C(k)}" tabindex="0" role="button" data-i="${s.start + k}"><i class="hole"></i>
        <div class="front"><span class="zh">${w.h}</span><span class="py">${w.p}</span></div><div class="back">${thumb(w.img)}<b>${w.vi}</b><small>Hán Việt: ${w.hv}</small></div>
        <button class="spk" aria-label="Nghe">${I("sound", 24)}</button></div>`).join("")}</div>`;
    const t = tools(tbtn("all", "Nghe cả bảng", "play"), tbtn("flip", "Lật hết", "redo"), tbtn("py", "Pinyin", "", true), tbtn("hz", "Chữ Hán", "", true));
    const seen = new Set(), shelf = $(".shelf", body);
    let run = 0;
    $$(".tagcard", body).forEach((c) => {
      const i = +c.dataset.i;
      c.onclick = (e) => { if (e.target.closest(".spk")) { play("w" + i, c); return; } c.classList.toggle("turn"); sfx("tick"); seen.add(i); if (seen.size === s.count) earn("shelf" + s.floor); };
    });
    $("#all", t).onclick = async () => { const me = ++run; for (const c of $$(".tagcard", body)) { if (me !== run || !c.isConnected) return; await play("w" + c.dataset.i, c); await new Promise(r => setTimeout(r, 400)); } };
    $("#flip", t).onclick = () => $$(".tagcard", body).forEach(c => c.classList.toggle("turn"));
    toggle($("#py", t), shelf, "hide-py"); toggle($("#hz", t), shelf, "hide-zh");
    cleanup = () => run++;
  },
  word(s) {
    const w = W[s.i];
    body.innerHTML = `<div class="word">
      <section class="wl">
        <div class="wcard"><div class="wthumb">${thumb(w.img)}</div><div class="wmain"><span class="zh">${w.h}</span><span class="py">${w.p}</span></div><button class="spk" id="say" aria-label="Nghe">${I("sound", 28)}</button>
          <p><b>${w.vi}</b><small>${w.pos} · Hán Việt: ${w.hv}</small></p></div>
        <div class="chartabs">${w.chars.map(([c]) => `<button class="zh">${c}</button>`).join("")}</div>
        <div class="charbox"></div>
      </section>
      <section class="wr"></section>
      <section class="wm">
        <h3>Cụm hay dùng</h3><div class="coll">${w.coll.map(([h, p, v], i) => `<div class="ex ${C(i)}"><span class="zh">${h}</span><span class="py">${p}</span><span class="vi">${v}</span></div>`).join("")}</div>
        <h3>Ví dụ</h3><div class="exs">${w.ex.map(([h, p, v], i) => `<div class="ex line ${C(i + 3)}"><span class="zh">${h}</span><span class="py">${p}</span><span class="vi">${v}</span><span class="deco">${i ? gau(["doc", "chibang", "thich", "ok", "nhaymat", "tim", "cuoivay"][s.i % 7], "") : thumb(w.img)}</span></div>`).join("")}</div>
      </section>
      </div>`;
    $(".wr", body).appendChild(board("Bảng"));
    const t = tools(`<span class="count">Từ ${s.no}/${s.count}</span>`, tbtn("py", "Pinyin", "", true), tbtn("self", "Tự dịch", "eye"));
    const wm = $(".wm", body);
    toggle($("#py", t), wm, "hide-py"); selfTest(wm, $("#self", t), ".ex");
    $("#say").onclick = (e) => play("w" + s.i, e.currentTarget);
    const show = (k) => {
      const [c, parts] = w.chars[k], g = D.GIF[c], box = $(".charbox", body);
      $$(".chartabs button", body).forEach((b, j) => b.classList.toggle("on", j === k));
      box.innerHTML = `<div class="grid">${g ? `<video src="media/gif/${g}.mp4" poster="media/gif/${g}.jpg" muted playsinline autoplay></video>` : `<span class="zh glyph">${c}</span>`}</div>
        <div class="gbtns">${g ? `<button class="mini" id="again">${I("redo", 18)} Xem nét</button>` : ""}<button class="mini" id="trace">${I("pen", 18)} Tự tô</button><button class="mini" id="join">Ghép bộ</button></div>
        <div class="puzzle">${parts.map(([p, m], j) => `<span class="pz ${C(j + k)}"><b class="zh">${p}</b><small>${m}</small></span>`).join("")}<span class="pz res"><b class="zh">${c}</b></span></div>
`;
      const grid = $(".grid", box), v = $("video", box);
      if (g) $("#again", box).onclick = () => { $$("canvas,.ghost", grid).forEach(x => x.remove()); v.style.display = ""; v.currentTime = 0; v.play(); };
      $("#trace", box).onclick = () => {
        grid.innerHTML = g ? grid.innerHTML : ""; const vv = $("video", grid); if (vv) vv.style.display = "none"; $$("canvas,.ghost,.glyph", grid).forEach(x => x.remove());
        grid.append(el(`<span class="zh ghost">${c}</span>`), el(`<canvas width="360" height="360"></canvas>`));
        const cv = $("canvas", grid), gx = cv.getContext("2d"); gx.lineWidth = 18; gx.lineCap = gx.lineJoin = "round"; gx.strokeStyle = "#B86C9F";
        const xy = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 360 / r.width, (e.clientY - r.top) * 360 / r.height]; };
        let down = false;
        cv.onpointerdown = (e) => { down = true; cv.setPointerCapture(e.pointerId); gx.beginPath(); gx.moveTo(...xy(e)); };
        cv.onpointermove = (e) => { if (down) { gx.lineTo(...xy(e)); gx.stroke(); } };
        cv.onpointerup = cv.onpointercancel = () => down = false;
      };
      $("#join", box).onclick = () => { $(".puzzle", box).classList.toggle("joined"); sfx("door"); };
    };
    $$(".chartabs button", body).forEach((b, k) => b.onclick = () => show(k));
    show(0);
    setTimeout(() => { if (body.contains(wm)) earn("word" + s.i); }, 4000);
  },
  listen(s) {
    body.innerHTML = `<div class="listen"><div class="radio"><div class="screen"><span class="zh">广播</span><div class="eq">${"<i></i>".repeat(14)}</div><small>Chưa nhìn chữ, nghe để tìm câu trả lời</small></div>
        <div id="pbox"></div>${gau("kinhram")}</div>
      <div class="qs">${D.PRE[s.n].map((q, i) => `<div class="q ${C(i)}"><b>${i + 1}</b><span class="zh">${q}</span></div>`).join("")}</div></div>`;
    const sc = $(".radio", body), pl = player("t" + s.n, { label: `Nghe bài khoá ${s.n}`, node: sc, onEnd: () => earn("listen" + s.n) });
    $("#pbox").replaceWith(pl);
    cleanup = pl.stop;
  },
  text(s) {
    const t = D.TEXTS[s.n], who = [...new Set(t.lines.map(l => l[0]))];
    body.innerHTML = `<div class="text ${t.para ? "para" : ""}"><aside><div class="sc">${scene(t.img)}</div><p class="zh">${t.title}</p><small>${t.vi}</small>
        <div id="pbox"></div>
        ${t.para ? "" : `<div class="roles"><small>Đóng vai (che lời):</small>${who.map(w => `<button class="mini zh mask" data-w="${w}">${w}</button>`).join("")}</div>`}</aside>
      <div class="talk">${t.lines.map((l, i) => `<div class="row ${l[0] && l[0] !== who[0] ? "r" : ""}">${l[0] ? `<span class="who zh ${l[0] === who[0] ? "w0" : "w1"}">${l[0]}</span>` : `<span class="who num">${i + 1}</span>`}
        <div class="bub line ${l[0] === who[0] || !l[0] ? C(l[0] ? 0 : i) : "c1"}" tabindex="0" data-w="${l[0]}"><span class="zh">${l[1]}</span><span class="py">${l[2]}</span><span class="vi">${l[3]}</span></div></div>`).join("")}</div></div>`;
    const tl = tools(tbtn("py", "Pinyin", "", true), tbtn("vi", "Nghĩa", "", true), tbtn("self", "Tự dịch", "eye"));
    const talk = $(".talk", body), bubs = $$(".bub", body), heard = new Set();
    toggle($("#py", tl), talk, "hide-py"); toggle($("#vi", tl), talk, "hide-vi"); selfTest(talk, $("#self", tl), ".bub");
    bubs.forEach((b, i) => b.onclick = () => { b.classList.remove("masked"); play(`t${s.n}_${i}`, b); heard.add(i); if (heard.size === bubs.length) earn("text" + s.n); });
    const off = t.lines[0][4] - .31;
    const pl = player("t" + s.n, { label: "Nghe cả bài", onEnd: () => { bubs.forEach(b => b.classList.remove("playing")); earn("text" + s.n); },
      onTime: (x) => { let k = 0; t.lines.forEach((l, i) => { if (x + off >= l[4] - .3) k = i; }); bubs.forEach((b, i) => b.classList.toggle("playing", i === k)); } });
    $("#pbox").replaceWith(pl);
    $$(".mask", body).forEach(m => m.onclick = () => { m.classList.toggle("on"); bubs.filter(b => b.dataset.w === m.dataset.w).forEach(b => b.classList.toggle("masked", m.classList.contains("on"))); });
    cleanup = () => pl.stop();
  },
  qa(s) {
    body.innerHTML = `<div class="qa">${D.QA[s.n].map(([q, a], i) => `<div class="qacard ${C(i * 2)}"><div class="q"><b>问</b><span class="zh">${q}</span></div><button class="a"><b>答</b><span class="zh blur">${a}</span></button></div>`).join("")}</div>`;
    const seen = new Set();
    $$(".qa .a", body).forEach((b, i) => b.onclick = () => { $(".blur", b).classList.toggle("show"); sfx("tick"); seen.add(i); if (seen.size === D.QA[s.n].length) earn("qa" + s.n); });
  },
  cloze() {
    const txt = D.CLOZE.text.replace(/\{(\d)\}/g, '<button class="slot" aria-label="Ô trống"></button>');
    const bank = shuffle([...new Set(D.CLOZE.ans)]);
    body.innerHTML = `<div class="fill"><div class="bank">${bank.map((w, i) => `<button class="zh ${C(i)}" data-w="${w}">${w}</button>`).join("")}</div><div class="parag zh">${txt}</div></div>`;
    blanks(body, D.CLOZE.ans, "cloze");
  },
  retell(s) {
    const [who, start, keys] = D.RETELL[s.n];
    body.innerHTML = `<div class="retell"><div class="rl"><div class="sc">${scene(D.TEXTS[s.n].img)}</div><p>Kể lại bằng giọng của <b class="zh">${who}</b></p><div class="timer"><b id="sec">60</b><button class="mini" id="run">Bấm giờ</button></div></div>
      <div class="rr"><p class="zh starter">${start}……</p><div class="keys">${keys.split("|").map((k, i) => `<button class="zh ${C(i)}">${k}</button>`).join("")}</div></div></div>`;
    $(".rr", body).appendChild(board("Nháp ý"));
    $$(".keys button", body).forEach(b => b.onclick = () => { b.classList.toggle("used"); sfx("tick"); if (!$$(".keys button:not(.used)", body).length) earn("retell" + s.n); });
    let iv = 0;
    $("#run").onclick = () => { clearInterval(iv); let n = 60; $("#sec").textContent = n; iv = setInterval(() => { $("#sec").textContent = --n; if (n <= 0) { clearInterval(iv); sfx("win"); } }, 1000); };
    cleanup = () => clearInterval(iv);
  },
  gram(s) {
    const g = D.GRAM[s.g];
    body.innerHTML = `<div class="gram n${g.uses.length}">${g.uses.map(([name, form, ex], i) => `<div class="use ${C(i + s.g)}"><div class="uh"><b>${name}</b><span class="form zh">${form}</span></div>
      ${ex.map(([h, p, v]) => `<div class="line"><span class="zh">${h}</span><span class="py">${p}</span><span class="vi">${v}</span></div>`).join("")}</div>`).join("")}</div>`;
    const t = tools(tbtn("py", "Pinyin", "", true), tbtn("self", "Tự dịch", "eye"));
    const box = $(".gram", body);
    toggle($("#py", t), box, "hide-py"); selfTest(box, $("#self", t), ".line");
  },
  gramx(s) {
    const g = D.GRAM[s.g];
    body.innerHTML = `<div class="gramx">${g.practice.map(([q, a], i) => `<div class="gx ${C(i + s.g)}"><b>${i + 1}</b><p class="zh">${nl(q.replace(/____/g, '<u></u>'))}</p><button class="ans"><span class="zh blur">${a}</span><small>${I("eye", 16)} Đáp án mẫu</small></button></div>`).join("")}</div>`;
    const seen = new Set();
    $$(".gx .ans", body).forEach((b, i) => b.onclick = () => { $(".blur", b).classList.toggle("show"); seen.add(i); if (seen.size === g.practice.length) earn("gramx" + s.g); });
  },
  compare() {
    const c = D.COMPARE;
    body.innerHTML = `<div class="compare"><div class="same c4"><b>Giống nhau</b><span>${c.same[0]}</span><p class="zh">${c.same[1]}</p></div>
      <table><tr><th>Khác nhau</th><th class="zh">${K.compare[0]}</th><th class="zh">${K.compare[1]}</th></tr>${c.diff.map(([k, a, b, ex]) => `<tr><td><b>${k}</b></td><td class="zh">${a}</td><td class="zh">${b}</td></tr><tr class="exrow"><td colspan="3" class="zh">${ex}</td></tr>`).join("")}</table></div>`;
  },
  choose() {
    body.innerHTML = `<div class="choose">${D.TABLE.map(([q, a], i) => `<div class="cq ${C(i)}"><span class="zh">${q.replace("____", "<u></u>")}</span><span class="two">${K.compare.map(x => `<button class="zh" data-w="${x}">${x}</button>`).join("")}</span></div>`).join("")}</div>`;
    const need = D.TABLE.map(([, a]) => new Set(a.split(" ")));
    let left = need.reduce((n, x) => n + x.size, 0);
    $$(".cq", body).forEach((row, i) => $$("button", row).forEach(b => b.onclick = () => {
      if (b.classList.contains("good")) return;
      if (need[i].has(b.dataset.w)) { right(b); if (!--left) earn("choose"); } else { b.classList.add("bad"); wrong(row); }
    }));
  },
  tf() {
    let i = 0, ok = 0; const done = new Set();
    const draw = () => {
      const [q, a, why] = D.TF[i];
      body.innerHTML = `<div class="tf"><div class="prog">${D.TF.map((_, k) => `<i class="${done.has(k) ? "done" : k === i ? "cur" : ""}"></i>`).join("")}</div><div class="card ${C(i)}"><p class="zh">${q}</p><small id="why"></small></div>
        <div class="two"><button class="yes" data-v="1">${I("check", 40)}<span class="zh">对</span></button><button class="no" data-v="0">${I("cross", 40)}<span class="zh">错</span></button></div>
        <div class="nav2"><button class="mini" id="p" ${i ? "" : "disabled"}>${I("left", 16)} Câu trước</button><b>${ok}/${D.TF.length}</b><button class="mini" id="n" ${i < D.TF.length - 1 ? "" : "disabled"}>Câu sau ${I("right", 16)}</button></div></div>`;
      $$(".two button", body).forEach(b => b.onclick = () => {
        if (done.has(i)) return;
        if (!!+b.dataset.v === a) { right(b); done.add(i); ok++; $("#why").textContent = "Đúng! " + why; $(".nav2 b", body).textContent = `${ok}/${D.TF.length}`; if (ok === D.TF.length) earn("tf"); }
        else wrong(b);
      });
      $("#p").onclick = () => { i--; draw(); }; $("#n").onclick = () => { i++; draw(); };
    };
    draw();
  },
  fill(s) {
    const [bank, qs] = D.FILL[s.k];
    body.innerHTML = `<div class="fill"><div class="bank">${bank.split(" ").map((w, i) => `<button class="zh ${C(i)}" data-w="${w}">${w}</button>`).join("")}</div>
      <ol class="rows">${qs.map(([q]) => `<li class="zh">${nl(q.replace("____", '<button class="slot" aria-label="Ô trống"></button>'))}</li>`).join("")}</ol></div>`;
    blanks(body, qs.map(q => q[1]), "fill" + s.k);
  },
  zhun() {
    const z = D.ZHUN;
    body.innerHTML = `<div class="zhun"><div class="zex">${z.ex.map(([h, w, v], i) => `<div class="${C(i)}"><b class="zh">${w}</b><small>${v}</small><span class="zh">${nl(h.replace(w, `<em>${w}</em>`))}</span></div>`).join("")}</div>
      <div class="fill"><div class="bank">${K.zhunWords.map((w, i) => `<button class="zh ${C(i + 3)}" data-w="${w}">${w}</button>`).join("")}</div><ol class="rows">${z.qs.map(([q]) => `<li class="zh">${q.replace("____", '<button class="slot" aria-label="Ô trống"></button>')}</li>`).join("")}</ol></div></div>`;
    blanks(body, z.qs.map(q => q[1]), "zhun");
  },
  order() {
    let i = 0; const done = new Set();
    const draw = () => {
      const [vi, parts] = D.ORDER[i], p = parts.split("|"), picked = [];
      let mix = shuffle(p.map((_, k) => k)); if (mix.every((k, n) => k === n)) mix.reverse();
      body.innerHTML = `<div class="order"><div class="prog">${D.ORDER.map((_, k) => `<i class="${done.has(k) ? "done" : k === i ? "cur" : ""}"></i>`).join("")}</div><p class="vi">${vi}</p><div class="line"></div>
        <div class="pool">${mix.map(k => `<button class="zh ${C(k + i)}" data-k="${k}">${p[k]}</button>`).join("")}</div>
        <div class="nav2"><button class="mini" id="p" ${i ? "" : "disabled"}>${I("left", 16)} Câu trước</button><button class="mini" id="u">${I("redo", 16)} Gỡ mảnh cuối</button><button class="mini" id="n" ${i < D.ORDER.length - 1 ? "" : "disabled"}>Câu sau ${I("right", 16)}</button></div></div>`;
      const line = $(".line", body), show = () => line.innerHTML = picked.map(k => `<span class="zh ${C(k + i)}">${p[k]}</span>`).join("");
      $$(".pool button", body).forEach(b => b.onclick = () => {
        picked.push(+b.dataset.k); b.disabled = true; show(); sfx("tick");
        if (picked.length < p.length) return;
        if (picked.map(k => p[k]).join("") === p.join("")) { right(line); line.appendChild(el('<b class="zh">。</b>')); done.add(i); if (done.size === D.ORDER.length) earn("order"); } else wrong(line);
      });
      $("#u").onclick = () => { if (!picked.length || line.classList.contains("good")) return; const k = picked.pop(); $(`.pool button[data-k="${k}"]`, body).disabled = false; show(); };
      $("#p").onclick = () => { i--; draw(); }; $("#n").onclick = () => { i++; draw(); };
    };
    draw();
  },
  spin() {
    const n = D.SPIN.length, cs = ["#F4C2D7", "#D6E7F9", "#F1E8D9", "#E0BBE4", "#B9D6F3", "#E4EEFB", "#F8DAE9", "#FFDFD3"];
    body.innerHTML = `<div class="spin"><div class="wheelbox"><i class="pin"></i><div class="wheel" style="background:conic-gradient(${cs.map((c, i) => `${c} ${i * 360 / n}deg ${(i + 1) * 360 / n}deg`).join(",")})">${D.SPIN.map(([k], i) => `<span class="zh" style="transform:rotate(${(i + .5) * 360 / n}deg)"><em>${k}</em></span>`).join("")}</div><button class="hub" id="sp">Quay</button></div>
      <div class="prompt"><small>Quay để nhận đề nói. Mỗi bạn nói ít nhất 3 câu, có dùng từ mới.</small><h3 class="zh" id="pk">？</h3><p class="zh" id="pt">按“Quay”开始！</p></div></div>`;
    let deg = 0, turns = 0, timer = 0, tick = 0;
    $("#sp").onclick = () => {
      const k = Math.random() * n | 0;
      deg += 1800 + ((360 - (k + .5) * 360 / n) - (deg % 360) + 360) % 360;
      $(".wheel", body).style.transform = `rotate(${deg}deg)`;
      let c = 0; clearInterval(tick); tick = setInterval(() => { sfx("tick"); if (++c > 22) clearInterval(tick); }, 130);
      clearTimeout(timer); timer = setTimeout(() => { $("#pk").textContent = D.SPIN[k][0]; $("#pt").textContent = D.SPIN[k][1]; sfx("win"); if (++turns >= 3) earn("spin"); }, 3300);
    };
    cleanup = () => { clearInterval(tick); clearTimeout(timer); };
  },
  translate() {
    let i = -1; const seen = new Set();
    const list = () => {
      i = -1;
      body.innerHTML = `<ol class="tlist">${D.DICH.map(([v], k) => `<li><button data-k="${k}" class="${seen.has(k) ? "done" : ""}">${k + 1}. ${v}</button></li>`).join("")}</ol>`;
      $$(".tlist button", body).forEach(b => b.onclick = () => ticket(+b.dataset.k));
    };
    const ticket = (k) => {
      i = k; const [v, h, p] = D.DICH[k];
      body.innerHTML = `<div class="tticket"><small>Câu ${k + 1}/${D.DICH.length}</small><p class="v">${v}</p><div class="a blur"><span class="zh">${h}</span><span class="py">${p}</span></div>
        <div class="nav2"><button class="mini" id="p" ${k ? "" : "disabled"}>${I("left", 16)} Câu trước</button><button class="mini solid" id="s">${I("eye", 16)} Đáp án mẫu</button><button class="mini" id="n" ${k < D.DICH.length - 1 ? "" : "disabled"}>Câu sau ${I("right", 16)}</button><button class="mini" id="l">Cả danh sách</button></div></div>`;
      $(".tticket", body).appendChild(board("Học sinh dịch"));
      $("#s").onclick = () => { $(".a", body).classList.toggle("show"); seen.add(k); if (seen.size === D.DICH.length) earn("translate"); };
      $("#p").onclick = () => ticket(k - 1); $("#n").onclick = () => ticket(k + 1); $("#l").onclick = list;
    };
    list();
  },
  survey() {
    body.innerHTML = `<div class="survey"><div class="sh"><input placeholder="Tên bạn A"><b class="zh">问 · 答</b><input placeholder="Tên bạn B"></div>${D.SURVEY.map((q, i) => `<div class="sr ${C(i)}"><b>${i + 1}</b><span class="zh">${q}</span><input class="zh" aria-label="Câu trả lời ${i + 1}" placeholder="回答……"></div>`).join("")}</div>`;
    const inp = $$(".sr input", body);
    inp.forEach(x => x.oninput = () => { if (inp.every(y => y.value.trim())) earn("survey"); });
  },
  group() {
    body.innerHTML = `<div class="group"><div class="gl"><p class="zh">${K.group.zh}</p><small>${K.group.vi}</small>
      <div class="st">${D.STRUCT.map((x, i) => `<button class="zh ${C(i)}">${"abcdefgh"[i]}. ${x}</button>`).join("")}</div><div class="meter"><i></i><b>0/4</b></div></div><div class="gr"></div></div>`;
    $(".gr", body).appendChild(board("Dàn ý của nhóm"));
    $$(".st button", body).forEach(b => b.onclick = () => { b.classList.toggle("on"); sfx("tick"); const n = $$(".st button.on", body).length; $(".meter i", body).style.width = Math.min(100, n * 25) + "%"; $(".meter b", body).textContent = `${n}/4`; if (n >= 4) earn("group"); });
  },
  culture() {
    body.innerHTML = `<div class="culture"><div class="ctext">${D.CULTURE.map(x => `<span class="zh">${x}</span>`).join("")}<p class="vi">${D.CULTURE_VI}</p></div>
      <div class="cpics">${K.cultureImgs.map(x => `<img src="${pic(x)}" alt="">`).join("")}</div>
      <div class="cq2">${K.cultureQ.map((q, i) => `<span class="zh c${i}">${q}</span>`).join("")}</div></div>`;
    const t = tools(tbtn("vi", "Bản dịch", "eye"));
    toggle($("#vi", t), $(".culture", body), "show-vi");
    $$(".ctext span", body).forEach(x => x.onclick = () => x.classList.toggle("mark"));
  },
  advice() {
    const A = D.ADVICE;
    body.innerHTML = `<div class="advice">${A.map(([q, qp, qv, a, ap, av], i) => `<div class="adv ${C(i)}"><div class="ex line prob"><span class="zh">${q}</span><span class="py">${qp}</span><span class="vi">${qv}</span></div>
      <button class="reply"><span class="hint">${I("chat", 22)} Hãy khuyên bạn ấy, rồi bấm để xem câu mẫu</span><span class="sol"><span class="zh">${a}</span><span class="py">${ap}</span><span class="vi">${av}</span></span></button></div>`).join("")}</div>`;
    const t = tools(tbtn("py", "Pinyin", "", true), tbtn("self", "Tự dịch", "eye"));
    const box = $(".advice", body), seen = new Set();
    toggle($("#py", t), box, "hide-py"); selfTest(box, $("#self", t), ".ex");
    $$(".reply", body).forEach((b, i) => b.onclick = () => { b.classList.toggle("open"); sfx("tick"); seen.add(i); if (seen.size === A.length) earn("advice"); });
  },
  review() {
    let page = 0;
    body.innerHTML = `<div class="review"></div>`;
    const t = tools(tbtn("p1", "Trang 1 (1–16)", "", true), tbtn("p2", `Trang 2 (17–${W.length})`), tbtn("hz", "Che chữ Hán"), tbtn("vi", "Che nghĩa"));
    const box = $(".review", body);
    const draw = () => {
      const a = page ? 16 : 0, list = W.slice(a, page ? W.length : 16);
      box.innerHTML = `<div class="col">${list.slice(0, 8).map((w, i) => row(w, a + i)).join("")}</div><div class="col">${list.slice(8).map((w, i) => row(w, a + 8 + i)).join("")}</div>`;
      $$(".vr", box).forEach(r => r.onclick = () => { r.classList.add("open"); play("w" + r.dataset.i, r); });
    };
    const row = (w, i) => `<button class="vr ${C(i)}" data-i="${i}"><b>${i + 1}</b><span class="zh">${w.h}</span><span class="py">${w.p}</span><span class="vi">${w.vi}</span></button>`;
    ["p1", "p2"].forEach((id, k) => $("#" + id, t).onclick = () => { page = k; $("#p1", t).classList.toggle("on", !k); $("#p2", t).classList.toggle("on", !!k); draw(); if (k) earn("review"); });
    toggle($("#hz", t), box, "hide-zh"); toggle($("#vi", t), box, "hide-vi");
    draw();
  },
  receipt() {
    const done = (i) => [...got].filter(k => keyFloor(k) === i).length;
    const keyFloor = (k) => { const m = k.match(/^word(\d+)$/); if (m) return slides.find(x => x.type === "word" && x.i === +m[1]).floor;
      const g = k.match(/^gramx(\d)$/); if (g) return +g[1] + 1; const f = k.match(/^fill(\d)$/); if (f) return 6; const n = k.match(/^(shelf|listen|text|qa|retell)(\d)$/); if (n) return +n[2];
      if (["goals", "match", "rate"].includes(k)) return 0; if (k === "cloze") return K.clozeAt; if (k === "choose") return K.compareAfter;
      if (["survey", "group", "advice", "review"].includes(k)) return 7; return 6; };
    const T = K.ticket;
    body.innerHTML = `<div class="receipt"><div class="paper"><h2 class="zh">${T.title}</h2><small>${T.small}</small>
        ${FLOORS.map((f, i) => `<div class="it"><span><b>${f.f}</b> <span class="zh">${f.zh}</span></span><i></i><span>${done(i) * 10} ${I("heart", 17)}</span></div>`).join("")}
        <div class="sum"><span class="zh">一共</span><span>${got.size * 10} ${I("heart", 26)}</span></div><div class="bar"></div></div>
      <div class="rside">${gau("anmung")}<p class="zh">${T.slogan}</p>
        <div class="hw"><b>Bài về nhà</b>${T.hw.map(x => `<span>${x}</span>`).join("")}</div></div></div>`;
    sfx("win");
  },
  bye() {
    body.innerHTML = `<div class="bye">${gau("cuichao")}<div><h1 class="zh">${K.bye.h}</h1><p>Hẹn gặp lại ở bài sau</p><button class="big" id="re">${I("redo", 22)} Về trang đầu</button></div><img src="${pic(K.bye.img)}" alt=""></div>`;
    $("#re").onclick = () => restart();
  }
};
const HINT = { match: "Chọn một từ → bấm vào tranh", shelf: "Bấm thẻ giá để lật · loa để nghe", listen: "Nghe lần 1 không nhìn chữ", text: "Bấm vào câu để nghe",
  qa: "Trả lời miệng trước, rồi bấm để xem đáp án", cloze: "Bấm ô trống → bấm từ", fill: "Bấm ô trống → bấm từ", zhun: "Bấm ô trống → bấm từ", choose: "Có câu dùng được cả hai", rate: "Chọn rồi đọc to cả câu",
  retell: "Bấm từ khoá khi đã dùng", advice: "Học sinh khuyên trước, rồi mở câu mẫu", gramx: "Học sinh nói trước, rồi mở đáp án mẫu", translate: "Chọn câu để dịch", culture: "Bấm vào câu để đánh dấu", review: "Bấm một dòng để nghe", survey: "Hỏi bạn rồi ghi câu trả lời" };

function go(i) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  stopAudio(); cleanup && cleanup(); cleanup = null; $$(".react").forEach(x => x.remove());
  cur = i;
  const s = slides[i], f = FLOORS[s.floor], stage = $("#stage");
  stage.style.setProperty("--f", f.c);
  stage.className = "t-" + s.type;
  $("#head").innerHTML = s.title ? `<span class="chip"><b>${f.f}</b><span class="zh">${f.zh}</span></span><div class="ttl"><h2>${s.title}</h2><small>${HINT[s.type] || ""}</small></div><div class="tools"></div>` : `<div class="tools"></div>`;
  body.className = "";
  void body.offsetWidth; body.className = "in";
  R[s.type](s);
  $("#count").textContent = `${i + 1} / ${slides.length}`;
  $("#prevBtn").disabled = !i; $("#nextBtn").disabled = i === slides.length - 1;
  $$("#floors button").forEach((b, k) => { b.classList.toggle("on", k === s.floor); b.classList.toggle("past", k < s.floor); });
  history.replaceState(null, "", "#" + (i + 1));
}
const restart = () => { got.clear(); drawCoins(); go(0); };
function fit() { const k = Math.min(innerWidth / 1600, innerHeight / 900); $("#stage").style.transform = `translate(-50%,-50%) scale(${k})`; }

$("#floors").innerHTML = FLOORS.map((f, i) => `<button style="--c:${f.c}"><b>${f.f}</b><span><span class="zh">${f.zh}</span><small>${f.vi}</small></span></button>`).join("");
$$("#floors button").forEach((b, i) => b.onclick = () => { sfx("door"); go(i ? slides.findIndex(x => x.floor === i) : 1); });
const stageEl = $("#stage"), menu = (on) => stageEl.classList.toggle("menu", on);
$$(".logo").forEach(x => x.onclick = () => { location.href = "../index.html"; });
$("#menuBtn").innerHTML = I("menu", 22) + "<span>Mục lục</span>";
$("#menuBtn").onclick = () => { sfx("tick"); menu(); };
$("#scrim").onclick = $("#dirClose").onclick = () => menu(false);
$("#dirClose").innerHTML = I("cross", 18);
$("#toStart").innerHTML = I("redo", 18) + "<span>Về đầu bài</span>"; $("#toStart").onclick = restart;
$("#toHome").innerHTML = I("home", 18) + "<span>Trang chủ 20 bài</span>"; $("#toHome").onclick = () => { location.href = "../index.html"; };
$("#heartIc").innerHTML = I("heart", 18);
$("#prevBtn").innerHTML = I("left", 28); $("#nextBtn").innerHTML = I("right", 28); $("#fullBtn").innerHTML = I("full", 24);
const sfxIcon = () => $("#sfxBtn").innerHTML = I(sfxOn ? "sound" : "mute", 24);
$("#sfxBtn").onclick = () => { sfxOn = !sfxOn; sfxIcon(); }; sfxIcon();
$("#prevBtn").onclick = () => { sfx("page"); go(cur - 1); };
$("#nextBtn").onclick = () => { sfx("page"); go(cur + 1); };
$("#fullBtn").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); sfx("page"); go(cur + 1); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); sfx("page"); go(cur - 1); }
});
addEventListener("resize", fit);
window.APP = { go, n: () => slides.length, slide: () => slides[cur] };
fit(); drawCoins();
const h = parseInt(location.hash.slice(1), 10);
go(h ? h - 1 : 0);
})();
