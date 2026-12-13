// Monta o site a partir do data.js. Normalmente você não precisa editar aqui.

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<mark>$1</mark>");
const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =============================================================
   PIXEL ART — cada letra é uma cor, "." é transparente
   ============================================================= */
const PAL = {
  k: "#651424", w: "#ffffff", l: "#e3ecf7",
  s: "#f5c9a0", S: "#d99a6c", h: "#4a2c17",
  b: "#3b7ddd", B: "#25509c", c: "#7fd3ff",
  r: "#fe5826", R: "#651424", e: "#fe5826",
  y: "#ffa585", Y: "#e04a1c",
  g: "#fe5826", G: "#c23e14", t: "#45e07a",
  a: "#c9d4e3", A: "#8593ab", m: "#e6ecf2",
  o: "#8e2a3d", O: "#4a0f1b",
  p: "#8e5ad6", P: "#5f36a3",
  n: "#22263f", q: "#9aa9e6", Q: "#7083c9",
};

function sprite(rows, scale = 4, pal = PAL) {
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  let rects = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const c = row[x];
      if (!(c in pal)) { x++; continue; }
      let n = 1;
      while (row[x + n] === c) n++;
      rects += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${pal[c]}"/>`;
      x += n;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="${w * scale}" height="${h * scale}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
const mono = (rows, scale, color = "currentColor") => sprite(rows.map((r) => r.replace(/[^.]/g, "k")), scale, { k: color });

const S = {
  coin: [".kkkk.", "kyyyyk", "kywyYk", "kywyYk", "kywyYk", "kyyyYk", ".kkkk."],
  heart: [".kk.kk.", "krrkrrk", "krwrrrk", "krrrrrk", ".krrrk.", "..krk..", "...k..."],
  star: ["...k...", "..kyk..", "kkkyykk", "kyyyyyk", ".kyyyk.", ".kykyk.", "kk...kk"],
  lock: ["..kkk..", ".kA.Ak.", ".kA.Ak.", "kkkkkkk", "kyyyyyk", "kyykyyk", "kyyyyyk", "kkkkkkk"],
  check: ["......k", ".....kg", "k...kgk", "kgkkgk.", ".kggk..", "..kk..."],
  trophy: [
    "...kkkkkkkkkk...",
    "kkkkywwyyyyYkkkk",
    "k..kywyyyyyYk..k",
    "k..kyywyyyyYk..k",
    ".k.kyyyyyyyYk.k.",
    "..kkkyyyyyYkkk..",
    "....kyyyyyYk....",
    ".....kyyyYk.....",
    "......kyYk......",
    "......kyYk......",
    ".....kyyyYk.....",
    "....kkkkkkkk....",
    "....koooooOk....",
    "...koyyyyyyOk...",
    "...kkkkkkkkkk...",
  ],
  speakerOn: ["...k....k.", "..kk..k..k", "kkkk.k.k.k", "kkkk.k.k.k", "kkkk.k.k.k", "..kk..k..k", "...k....k."],
  speakerOff: ["...k......", "..kk.k...k", "kkkk..k.k.", "kkkk...k..", "kkkk..k.k.", "..kk.k...k", "...k......"],
  // ícones das fases
};


/* =============================================================
   SOM 8-BIT (Web Audio, só toca depois que a pessoa interage)
   ============================================================= */
const Sound = {
  on: localStorage.getItem("som") !== "off",
  ready: false,
  ctx: null,
  beep(freq = 660, dur = 0.08, when = 0, vol = 0.05, type = "square") {
    if (!this.on || !this.ready) return;
    try {
      this.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === "suspended") this.ctx.resume();
      const t = this.ctx.currentTime + when;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch { /* sem áudio, sem problema */ }
  },
  seq(notes, step = 0.09) { notes.forEach((f, i) => f && this.beep(f, step * 0.95, i * step)); },
  select() { this.beep(988, 0.05); },
  coin() { this.seq([988, 1319], 0.07); },
  open() { this.seq([659, 988], 0.06); },
  close() { this.seq([988, 659], 0.06); },
  fanfare() { this.seq([523, 523, 523, 523, 0, 415, 0, 466, 0, 523, 0, 466, 523, 523, 784, 1047], 0.1); },
};
const unlock = () => { Sound.ready = true; };
addEventListener("pointerdown", unlock, { once: true });
addEventListener("keydown", unlock, { once: true });

function paintSoundBtn() {
  $("#sound-btn").innerHTML = mono(Sound.on ? S.speakerOn : S.speakerOff, 3);
  $("#sound-btn").setAttribute("aria-pressed", Sound.on);
}
$("#sound-btn").addEventListener("click", () => {
  Sound.ready = true;
  Sound.on = !Sound.on;
  localStorage.setItem("som", Sound.on ? "on" : "off");
  paintSoundBtn();
  Sound.select();
});

/* =============================================================
   MISSÃO
   ============================================================= */
const etapas = MISSAO.etapas;
const feitas = etapas.filter((e) => e.feita).length;
const progresso = Math.round((feitas / etapas.length) * 100);
const proxima = etapas.findIndex((e) => !e.feita); // -1 = tudo feito
// do laranja ao vinho
const SEG_COLORS = ["#fe5826", "#f2532a", "#e54d2d", "#d74630", "#c73f31", "#b53732", "#a12e31", "#8d252f", "#791c2a", "#651424"];

function segbar(el, total, filled) {
  el.innerHTML = Array.from({ length: total }, (_, i) =>
    `<i class="${i < filled ? "on" : ""}" style="--c:${SEG_COLORS[i % SEG_COLORS.length]}"></i>`).join("");
}

/* =============================================================
   CONTEÚDO
   ============================================================= */
const redes = REDES.filter((r) => r.url);
const firstName = SITE.nome.split(" ")[0];

document.title = SITE.nome;
$("#brand-name").textContent = SITE.nome;
$("#hud-name").textContent = firstName.toUpperCase();
$("#hud-lv").textContent = SITE.nivel ?? "";
$("#hud-hearts").innerHTML = sprite(S.heart, 3).repeat(3);
$("#hud-coin").innerHTML = sprite(S.coin, 3);
$("#hud-coins").textContent = String(feitas).padStart(2, "0");
$("#hero-sub").textContent = SITE.subtitulo;
$("#footer-name").textContent = SITE.nome;
paintSoundBtn();

// céu

// barra da missão (1 segmento = 1 conquista)
$("#quest-star").innerHTML = sprite(S.star, 2);
$("#quest-title").textContent = MISSAO.objetivo;
$("#quest-pct").textContent = "0%";
segbar($("#quest-bar"), etapas.length, 0);


// mascote: balão com a próxima missão + pulo ao clicar
const FALAS = [
  progresso >= 100 ? "MISSÃO COMPLETA!" : `${progresso}% DA MISSÃO!`,
  proxima >= 0 ? `PRÓXIMA: ${etapas[proxima].texto}` : "DE CAMINHONEIRO A PROGRAMADOR!",
  "BORA CODAR!",
];
let fala = 0;
$("#speech").textContent = FALAS[0];
const mascot = $("#mascot");
mascot.addEventListener("click", () => {
  mascot.classList.remove("jump");
  void mascot.offsetWidth; // reinicia a animação
  mascot.classList.add("jump");
  fala = (fala + 1) % FALAS.length;
  $("#speech").textContent = FALAS[fala];
  Sound.coin();
});
if (!reduced) setInterval(() => { fala = (fala + 1) % FALAS.length; $("#speech").textContent = FALAS[fala]; }, 5000);

// ficha do player
$("#class-star").innerHTML = sprite(S.star, 5);
$("#class-name").textContent = SITE.classe || "";
$("#stats").innerHTML = (SITE.stats || []).map((s) => `<div><dt>${esc(s.rotulo)}</dt><dd>${esc(s.valor)}</dd></div>`).join("");
$("#bio").innerHTML = SITE.bio.map((l) => `<p>${bold(l)}</p>`).join("");

const classBtn = $("#class-btn");
classBtn.addEventListener("click", () => {
  classBtn.classList.remove("jump");
  void classBtn.offsetWidth; // reinicia a animação
  classBtn.classList.add("jump");
  Sound.coin();
});

const destaque = VIDEOS[0];
const feature = $("#feature");
if (destaque) {
  feature.href = `https://www.youtube.com/watch?v=${destaque.id}`;
  feature.innerHTML = `<span class="feature-tag">▶ ÚLTIMO REPLAY</span><img src="${thumb(destaque.id)}" alt=""><span class="feature-title">${esc(destaque.titulo)}</span>`;
} else feature.remove();

/* ---------- fases (projetos) ---------- */
const STATUS = { pronto: "CLEAR!", fazendo: "JOGANDO", ideia: "EM BREVE" };
const FILTROS = { todas: "TODAS", pronto: "CONCLUÍDAS", fazendo: "EM JOGO", ideia: "BLOQUEADAS" };

function renderProjects(filter = "todas") {
  const list = PROJETOS.map((p, i) => ({ ...p, n: i + 1 })).filter((p) => filter === "todas" || p.status === filter);
  $("#projects").innerHTML = list.map((p) => {
    const art = p.imagem ? `<img src="${esc(p.imagem)}" alt="">` : (ART[p.icone] || ART.app);
    const links = p.links?.length
      ? `<div class="card-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nome)} ▶</a>`).join("")}</div>`
      : "";
    return `
    <article class="card ${p.status} reveal">
      <div class="card-art">
        ${art}
        ${p.status === "ideia" ? `<span class="card-lock">${LOCK_SVG}</span>` : ""}
        <span class="card-stage">FASE 1-${p.n}</span>
      </div>
      <div class="card-body">
        <div class="card-head">
          <h3>${esc(p.titulo)}</h3>
          <span class="card-status">${STATUS[p.status] || esc(p.status)}</span>
        </div>
        <p>${esc(p.descricao)}</p>
        ${p.tags?.length ? `<div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
        ${links}
      </div>
    </article>`;
  }).join("");
  observe();
}

const filtros = ["todas", ...Object.keys(STATUS).filter((s) => PROJETOS.some((p) => p.status === s))];
$("#filters").innerHTML = filtros.map((f, i) =>
  `<button role="tab" data-f="${f}" class="${i ? "" : "active"}" aria-selected="${!i}">${FILTROS[f]}</button>`).join("");
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  Sound.select();
  $$("#filters button").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
  renderProjects(b.dataset.f);
});

/* ---------- vídeos ---------- */
$("#videos-grid").innerHTML = VIDEOS.map((v, i) => `
  <article class="panel video reveal">
    <div class="video-frame" data-id="${esc(v.id)}">
      <img src="${thumb(v.id)}" alt="" loading="lazy">
      <button class="play" aria-label="Assistir ${esc(v.titulo)}">▶</button>
      <span class="video-n">REPLAY ${String(i + 1).padStart(2, "0")}</span>
    </div>
    <h3>${esc(v.titulo)}</h3>
  </article>`).join("");

$("#videos-grid").addEventListener("click", (e) => {
  const frame = e.target.closest(".video-frame");
  if (!frame || frame.querySelector("iframe")) return;
  Sound.select();
  frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${frame.dataset.id}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
});

/* ---------- redes ---------- */
const ICONS = {
  YouTube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>',
  Instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>',
  TikTok: '<path d="M12.5 0h4a5.6 5.6 0 0 0 5 5v4a9.4 9.4 0 0 1-5-1.5v7.8A7.7 7.7 0 1 1 9 7.6v4.1a3.7 3.7 0 1 0 3.5 3.6V0z"/>',
  GitHub: '<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/>',
  LinkedIn: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
};
$("#socials").innerHTML = redes.map((r) => `
  <a class="px-btn social ${r.nome.toLowerCase()} reveal" href="${esc(r.url)}" target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[r.nome] || ""}</svg>${esc(r.nome)}
  </a>`).join("");

/* =============================================================
   DIÁRIO DE MISSÕES
   ============================================================= */
const log = $("#quest-log");

function buildLog() {
  $("#log-goal").innerHTML = `OBJETIVO: <b>${esc(MISSAO.objetivo)}</b>`;
  segbar($("#log-bar"), etapas.length, feitas);
  $("#log-pct").textContent = `${feitas}/${etapas.length} · ${progresso}%`;
  $("#log-list").innerHTML = etapas.map((e, i) => {
    const pct = Math.round(((i + 1) / etapas.length) * 100);
    const state = e.feita ? "done" : i === proxima ? "next" : "locked";
    const ico = e.feita ? sprite(S.check, 3) : i === proxima ? sprite(S.star, 3) : sprite(S.lock, 3);
    const tag = state === "done" ? "DESBLOQUEADA" : state === "next" ? "PRÓXIMA MISSÃO" : "BLOQUEADA";
    return `<li class="${state}" style="--i:${i};--c:${SEG_COLORS[i]}">
      <span class="log-ico">${ico}</span>
      <span class="log-pct">${pct}%</span>
      <span class="log-text">${esc(e.texto)}</span>
      <span class="log-tag">${tag}</span>
    </li>`;
  }).join("");
}

function openLog() {
  if (log.open) return;
  buildLog();
  Sound.open();
  log.showModal();
}
function closeLog() {
  if (!log.open) return;
  Sound.close();
  log.close();
}
$("#log-close").addEventListener("click", closeLog);
log.addEventListener("click", (e) => { if (e.target === log) closeLog(); });
log.addEventListener("cancel", (e) => { e.preventDefault(); closeLog(); });

/* =============================================================
   MISSION COMPLETE (100%)
   ============================================================= */
const complete = $("#complete");
$("#trophy").innerHTML = sprite(S.trophy, 10, { ...PAL, k: "#ffffff" });

function showComplete() {
  $("#complete-title").textContent = MISSAO.final.titulo;
  $("#complete-msg").textContent = MISSAO.final.mensagem;
  $("#confetti").innerHTML = Array.from({ length: 48 }, (_, i) => {
    const x = Math.random() * 100, d = 1.8 + Math.random() * 2.5, delay = Math.random() * 2;
    return `<i style="left:${x}%;background:${i % 3 === 0 ? "#ffffff" : SEG_COLORS[i % SEG_COLORS.length]};animation-duration:${d}s;animation-delay:${delay}s"></i>`;
  }).join("");
  complete.hidden = false;
  requestAnimationFrame(() => complete.classList.add("show"));
  Sound.fanfare();
  $("#complete-btn").focus();
}
function hideComplete() {
  complete.classList.remove("show");
  setTimeout(() => (complete.hidden = true), 300);
}
$("#complete-btn").addEventListener("click", () => { hideComplete(); setTimeout(openLog, 320); });

$("#quest-btn").addEventListener("click", () => {
  if (progresso >= 100 && complete.hidden) showComplete();
  else openLog();
});

// Código secreto: ↑ ↑ ↓ ↓ ← → ← → B A  → mostra a tela de 100%
const CODE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let codePos = 0;
addEventListener("keydown", (e) => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  codePos = k === CODE[codePos] ? codePos + 1 : k === CODE[0] ? 1 : 0;
  if (codePos === CODE.length) { codePos = 0; showComplete(); }
  if (e.key === "Escape" && !complete.hidden) hideComplete();
});

/* =============================================================
   ANIMAÇÕES DO TOPO
   ============================================================= */
function typeTitle() {
  const el = $("#typed");
  const text = SITE.titulo.toUpperCase();
  if (reduced) { el.textContent = text; return; }
  let i = 0;
  const tick = () => {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 60);
  };
  tick();
}

function fillQuestBar() {
  const segs = $$("#quest-bar i");
  const pct = $("#quest-pct");
  segs.forEach((s, i) => {
    if (i >= feitas) return;
    setTimeout(() => {
      s.classList.add("on");
      pct.textContent = Math.round(((i + 1) / etapas.length) * 100) + "%";
    }, reduced ? 0 : 500 + i * 220);
  });
}

/* =============================================================
   ANIMAÇÃO AO ROLAR
   ============================================================= */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.1 });
function observe() { $$(".reveal:not(.in)").forEach((el) => io.observe(el)); }

renderProjects();
observe();
typeTitle();
fillQuestBar();
if (/[?&](100|complete)\b/.test(location.search) || (progresso >= 100 && !sessionStorage.getItem("complete-visto"))) {
  sessionStorage.setItem("complete-visto", "1");
  setTimeout(showComplete, 1200 + feitas * 220);
}
