// Ilustrações vetoriais (SVG) dos cards de "Selecione a fase".
// Em data.js, o campo "icone" de cada projeto escolhe uma delas: arduino | site | jogo | app.
// Elas são vetores, então ficam nítidas em qualquer tamanho de tela.

const MASCOTE = "assets/mascote-512.png";
const OUT = 'stroke="#651424" stroke-width="3" stroke-linejoin="round"';

const ART = {
  // ---------- Semáforo com Arduino ----------
  arduino: `
<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ard-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3ee"/><stop offset="1" stop-color="#ffd3c2"/></linearGradient>
    <pattern id="ard-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#ffffff" opacity=".55"/></pattern>
    <pattern id="ard-holes" width="8" height="8" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="3" height="3" rx=".8" fill="#b9b0a0"/></pattern>
    <radialGradient id="glow-r"><stop offset="0" stop-color="#ff6b5b" stop-opacity=".9"/><stop offset="1" stop-color="#ff6b5b" stop-opacity="0"/></radialGradient>
    <radialGradient id="glow-y"><stop offset="0" stop-color="#ffd84d" stop-opacity=".9"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient>
    <radialGradient id="glow-g"><stop offset="0" stop-color="#5cf07a" stop-opacity=".9"/><stop offset="1" stop-color="#5cf07a" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="320" height="200" fill="url(#ard-bg)"/>
  <rect width="320" height="200" fill="url(#ard-dots)"/>
  <ellipse cx="160" cy="184" rx="150" ry="10" fill="#651424" opacity=".12"/>

  <!-- protoboard -->
  <rect x="16" y="118" width="150" height="62" rx="6" fill="#f6f1e6" ${OUT}/>
  <rect x="24" y="126" width="134" height="18" fill="url(#ard-holes)"/>
  <rect x="24" y="154" width="134" height="18" fill="url(#ard-holes)"/>
  <line x1="22" y1="149" x2="160" y2="149" stroke="#d8cfbe" stroke-width="3"/>
  <line x1="24" y1="122" x2="158" y2="122" stroke="#e94b3c" stroke-width="2"/>
  <line x1="24" y1="176" x2="158" y2="176" stroke="#3b7ddd" stroke-width="2"/>

  <!-- semáforo -->
  <rect x="70" y="96" width="10" height="30" fill="#5d5d7a" ${OUT}/>
  <rect x="50" y="14" width="50" height="88" rx="12" fill="#2a2f4a" ${OUT}/>
  <rect x="56" y="20" width="38" height="76" rx="8" fill="#22263f"/>
  <g class="tl-red"><circle cx="75" cy="34" r="20" fill="url(#glow-r)"/><circle cx="75" cy="34" r="10" fill="#ff5a4a" stroke="#651424" stroke-width="2.5"/><circle cx="71.5" cy="30.5" r="3" fill="#fff" opacity=".7"/></g>
  <g class="tl-yellow"><circle cx="75" cy="58" r="20" fill="url(#glow-y)"/><circle cx="75" cy="58" r="10" fill="#ffcf3f" stroke="#651424" stroke-width="2.5"/><circle cx="71.5" cy="54.5" r="3" fill="#fff" opacity=".7"/></g>
  <g class="tl-green"><circle cx="75" cy="82" r="20" fill="url(#glow-g)"/><circle cx="75" cy="82" r="10" fill="#45e07a" stroke="#651424" stroke-width="2.5"/><circle cx="71.5" cy="78.5" r="3" fill="#fff" opacity=".7"/></g>

  <!-- fios -->
  <g fill="none" stroke-linecap="round" stroke-width="5">
    <path d="M110 134 C 140 134, 160 70, 222 74" stroke="#651424" stroke-width="8"/>
    <path d="M110 134 C 140 134, 160 70, 222 74" stroke="#e94b3c"/>
    <path d="M122 140 C 150 140, 170 76, 236 74" stroke="#651424" stroke-width="8"/>
    <path d="M122 140 C 150 140, 170 76, 236 74" stroke="#ffcf3f"/>
    <path d="M134 146 C 162 146, 182 82, 250 74" stroke="#651424" stroke-width="8"/>
    <path d="M134 146 C 162 146, 182 82, 250 74" stroke="#45e07a"/>
    <path d="M146 162 C 176 166, 200 150, 266 150" stroke="#651424" stroke-width="8"/>
    <path d="M146 162 C 176 166, 200 150, 266 150" stroke="#2a2f4a"/>
  </g>

  <!-- Arduino Uno -->
  <rect x="190" y="80" width="118" height="84" rx="8" fill="#1f8fae" ${OUT}/>
  <rect x="196" y="86" width="106" height="72" rx="5" fill="#2aa3c4"/>
  <rect x="176" y="92" width="30" height="24" rx="3" fill="#cfd8e3" ${OUT}/>
  <rect x="180" y="126" width="22" height="22" rx="3" fill="#2a2f4a" ${OUT}/>
  <rect x="214" y="70" width="80" height="12" rx="2" fill="#2a2f4a" ${OUT}/>
  <g fill="#ffcf3f"><rect x="220" y="73" width="4" height="6"/><rect x="234" y="73" width="4" height="6"/><rect x="248" y="73" width="4" height="6"/><rect x="262" y="73" width="4" height="6"/><rect x="276" y="73" width="4" height="6"/></g>
  <rect x="226" y="146" width="70" height="10" rx="2" fill="#2a2f4a"/>
  <rect x="240" y="118" width="52" height="16" rx="2" fill="#651424"/>
  <g fill="#9aa9b8"><rect x="244" y="114" width="3" height="4"/><rect x="252" y="114" width="3" height="4"/><rect x="260" y="114" width="3" height="4"/><rect x="268" y="114" width="3" height="4"/><rect x="276" y="114" width="3" height="4"/><rect x="284" y="114" width="3" height="4"/></g>
  <g fill="none" stroke="#fff" stroke-width="3"><circle cx="223" cy="104" r="6"/><circle cx="235" cy="104" r="6"/></g>
  <text x="250" y="108" font-family="'Press Start 2P', monospace" font-size="9" fill="#fff">UNO</text>
  <circle cx="214" cy="146" r="3" fill="#45e07a" class="tl-blink"/>
</svg>`,

  // ---------- Este portfólio ----------
  site: `
<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="site-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3ee"/><stop offset="1" stop-color="#ffc2aa"/></linearGradient>
    <linearGradient id="site-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fe5826"/><stop offset="1" stop-color="#ffd3c2"/></linearGradient>
    <clipPath id="site-clip"><rect x="128" y="44" width="164" height="132"/></clipPath>
  </defs>
  <rect width="320" height="200" fill="url(#site-bg)"/>
  <g fill="#fff" opacity=".8">
    <path d="M22 30 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/>
    <path d="M300 150 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z"/>
    <circle cx="296" cy="26" r="3"/><circle cx="24" cy="168" r="2.5"/>
  </g>
  <ellipse cx="160" cy="188" rx="130" ry="8" fill="#651424" opacity=".12"/>

  <!-- janela -->
  <rect x="26" y="22" width="268" height="158" rx="10" fill="#fff" ${OUT}/>
  <path d="M26 32 a10 10 0 0 1 10 -10 h248 a10 10 0 0 1 10 10 v12 h-268z" fill="#2a2f4a" stroke="#651424" stroke-width="3"/>
  <circle cx="40" cy="33" r="4" fill="#e94b3c"/><circle cx="53" cy="33" r="4" fill="#ffcf3f"/><circle cx="66" cy="33" r="4" fill="#57c84d"/>
  <rect x="84" y="27" width="150" height="12" rx="6" fill="#44496b"/>
  <text x="92" y="36" font-family="monospace" font-size="8" fill="#c9cde6">meu-portfolio/index.html</text>

  <!-- editor de código -->
  <rect x="28" y="44" width="100" height="134" fill="#22263f"/>
  <g font-family="monospace" font-size="7" fill="#5d6390"><text x="33" y="58">1</text><text x="33" y="72">2</text><text x="33" y="86">3</text><text x="33" y="100">4</text><text x="33" y="114">5</text><text x="33" y="128">6</text><text x="33" y="142">7</text><text x="33" y="156">8</text></g>
  <g>
    <rect x="44" y="53" width="30" height="6" rx="3" fill="#c792ea"/><rect x="78" y="53" width="38" height="6" rx="3" fill="#82aaff"/>
    <rect x="50" y="67" width="24" height="6" rx="3" fill="#ffcb6b"/><rect x="78" y="67" width="22" height="6" rx="3" fill="#c3e88d"/>
    <rect x="50" y="81" width="50" height="6" rx="3" fill="#89ddff"/>
    <rect x="56" y="95" width="34" height="6" rx="3" fill="#f78c6c"/><rect x="94" y="95" width="18" height="6" rx="3" fill="#c3e88d"/>
    <rect x="56" y="109" width="56" height="6" rx="3" fill="#c792ea"/>
    <rect x="50" y="123" width="20" height="6" rx="3" fill="#ffcb6b"/>
    <rect x="44" y="137" width="40" height="6" rx="3" fill="#82aaff"/>
    <rect x="44" y="151" width="8" height="8" fill="#45e07a" class="tl-blink"/>
  </g>

  <!-- prévia do site -->
  <g clip-path="url(#site-clip)">
    <rect x="128" y="44" width="164" height="132" fill="url(#site-sky)"/>
    <circle cx="270" cy="64" r="11" fill="#ffcf3f" stroke="#ff8a3d" stroke-width="3"/>
    <g fill="#fff"><rect x="150" y="56" width="34" height="8" rx="4"/><rect x="158" y="51" width="18" height="8" rx="4"/></g>
    <rect x="138" y="76" width="80" height="44" rx="3" fill="#fff8e7" stroke="#651424" stroke-width="2.5"/>
    <rect x="144" y="83" width="30" height="4" rx="2" fill="#e94b3c"/>
    <rect x="144" y="91" width="62" height="7" rx="2" fill="#651424"/>
    <rect x="144" y="102" width="50" height="4" rx="2" fill="#9a9ab5"/>
    <g><rect x="144" y="110" width="8" height="5" fill="#e94b3c"/><rect x="153" y="110" width="8" height="5" fill="#ff8a3d"/><rect x="162" y="110" width="8" height="5" fill="#ffcf3f"/><rect x="171" y="110" width="8" height="5" fill="#3d4363"/><rect x="180" y="110" width="8" height="5" fill="#3d4363"/></g>
    <image href="${MASCOTE}" x="214" y="68" width="82" height="82"/>
    <rect x="234" y="136" width="44" height="8" fill="#57c84d" stroke="#651424" stroke-width="2"/>
    <rect x="128" y="152" width="164" height="24" fill="#ffffff"/>
    <g stroke="#651424" stroke-width="2"><rect x="138" y="157" width="44" height="16" fill="#ffe1d6"/><rect x="188" y="157" width="44" height="16" fill="#ffc2aa"/><rect x="238" y="157" width="44" height="16" fill="#ffe1d6"/></g>
  </g>
  <line x1="128" y1="44" x2="128" y2="178" stroke="#651424" stroke-width="3"/>

  <!-- cursor -->
  <path d="M232 112 l0 30 8 -8 6 13 6 -3 -6 -12 11 0z" fill="#fff" stroke="#651424" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`,

  // ---------- Meu primeiro jogo ----------
  jogo: `
<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="jogo-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#651424"/><stop offset=".55" stop-color="#fe5826"/><stop offset="1" stop-color="#ffb59a"/></linearGradient>
    <linearGradient id="jogo-coin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f0a800"/></linearGradient>
  </defs>
  <rect width="320" height="200" fill="url(#jogo-sky)"/>
  <circle cx="246" cy="78" r="30" fill="#ffe9a8" opacity=".9"/>
  <g fill="#fff" opacity=".9"><circle cx="40" cy="22" r="1.6"/><circle cx="96" cy="14" r="1.2"/><circle cx="150" cy="30" r="1.4"/><circle cx="290" cy="20" r="1.6"/><circle cx="200" cy="12" r="1.2"/></g>
  <path d="M0 132 L40 92 L72 118 L118 70 L170 124 L214 96 L262 130 L300 104 L320 120 L320 200 L0 200z" fill="#8e2a3d" opacity=".85"/>
  <path d="M0 150 C 50 120, 90 140, 140 128 S 240 118, 320 140 L320 200 L0 200z" fill="#4a0f1b"/>

  <!-- chão -->
  <rect x="-4" y="166" width="328" height="40" fill="#9a5b2c" ${OUT}/>
  <rect x="-4" y="166" width="328" height="10" fill="#57c84d" ${OUT}/>

  <!-- plataformas -->
  <g>
    <rect x="34" y="122" width="76" height="16" rx="3" fill="#9a5b2c" ${OUT}/><rect x="34" y="122" width="76" height="6" rx="3" fill="#57c84d" stroke="#651424" stroke-width="3"/>
    <rect x="196" y="106" width="92" height="16" rx="3" fill="#9a5b2c" ${OUT}/><rect x="196" y="106" width="92" height="6" rx="3" fill="#57c84d" stroke="#651424" stroke-width="3"/>
  </g>

  <!-- moedas -->
  <g class="coin-spin">
    <circle cx="140" cy="96" r="8" fill="url(#jogo-coin)" stroke="#651424" stroke-width="2.5"/><rect x="138" y="91" width="4" height="10" rx="2" fill="#fff5c2"/>
    <circle cx="162" cy="84" r="8" fill="url(#jogo-coin)" stroke="#651424" stroke-width="2.5"/><rect x="160" y="79" width="4" height="10" rx="2" fill="#fff5c2"/>
    <circle cx="184" cy="96" r="8" fill="url(#jogo-coin)" stroke="#651424" stroke-width="2.5"/><rect x="182" y="91" width="4" height="10" rx="2" fill="#fff5c2"/>
  </g>

  <!-- baú -->
  <rect x="244" y="82" width="34" height="24" rx="3" fill="#c97a2b" ${OUT}/>
  <path d="M244 90 a17 10 0 0 1 34 0z" fill="#e0913a" stroke="#651424" stroke-width="3"/>
  <rect x="244" y="89" width="34" height="5" fill="#ffcf3f" stroke="#651424" stroke-width="2"/>
  <rect x="257" y="92" width="8" height="9" rx="1.5" fill="#ffcf3f" stroke="#651424" stroke-width="2"/>

  <!-- bandeira -->
  <rect x="296" y="120" width="4" height="48" fill="#cfd8e3" stroke="#651424" stroke-width="2"/>
  <path d="M300 122 l18 7 -18 7z" fill="#e94b3c" stroke="#651424" stroke-width="2"/>

  <!-- herói: o mascote -->
  <image href="${MASCOTE}" x="22" y="58" width="88" height="88"/>

</svg>`,

  // ---------- App (para um projeto futuro) ----------
  app: `
<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs><linearGradient id="app-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3ee"/><stop offset="1" stop-color="#ffc2aa"/></linearGradient></defs>
  <rect width="320" height="200" fill="url(#app-bg)"/>
  <ellipse cx="160" cy="190" rx="70" ry="7" fill="#651424" opacity=".15"/>
  <rect x="116" y="14" width="88" height="172" rx="16" fill="#2a2f4a" ${OUT}/>
  <rect x="124" y="30" width="72" height="140" rx="6" fill="#fff8e7"/>
  <rect x="148" y="20" width="24" height="5" rx="2.5" fill="#651424"/>
  <g stroke="#651424" stroke-width="2.5">
    <rect x="132" y="40" width="24" height="24" rx="6" fill="#e94b3c"/><rect x="164" y="40" width="24" height="24" rx="6" fill="#ffcf3f"/>
    <rect x="132" y="72" width="24" height="24" rx="6" fill="#57c84d"/><rect x="164" y="72" width="24" height="24" rx="6" fill="#3b7ddd"/>
    <rect x="132" y="104" width="24" height="24" rx="6" fill="#8e5ad6"/><rect x="164" y="104" width="24" height="24" rx="6" fill="#ff8a3d"/>
  </g>
  <rect x="132" y="140" width="56" height="20" rx="10" fill="#651424"/>
</svg>`,
};

// Cadeado (para fases bloqueadas)
const LOCK_SVG = `
<svg viewBox="0 0 80 96" width="72" height="86" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M20 44 V30 a20 20 0 0 1 40 0 V44" fill="none" stroke="#651424" stroke-width="14" stroke-linecap="round"/>
  <path d="M20 44 V30 a20 20 0 0 1 40 0 V44" fill="none" stroke="#cfd8e3" stroke-width="7" stroke-linecap="round"/>
  <rect x="6" y="40" width="68" height="52" rx="10" fill="#ffcf3f" stroke="#651424" stroke-width="4"/>
  <rect x="12" y="46" width="56" height="10" rx="5" fill="#fff" opacity=".45"/>
  <circle cx="40" cy="64" r="7" fill="#651424"/><rect x="36.5" y="66" width="7" height="14" rx="3" fill="#651424"/>
</svg>`;
