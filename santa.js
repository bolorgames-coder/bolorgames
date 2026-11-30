// Bolor Games — Хүслийн захиа (автоматаар нэгтгэсэн: santa/build.sh)
import { doc, setDoc, getDocs, collection, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { ref as sRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";
// ══ Хүслийн захиа — SVG дүрслэлүүд (бүгд өөрсдийн зурсан, хөдөлгөөнийг CSS-ээр) ══
const REINDEER = (x, lead) => `
<g transform="translate(${x},38)">
  <g class="sx-leg sx-leg-a"><rect x="40" y="54" width="5" height="26" rx="2.5" fill="#6B4423"/><rect x="39" y="77" width="7" height="5" rx="2" fill="#3B2615"/></g>
  <g class="sx-leg sx-leg-b"><rect x="50" y="54" width="5" height="26" rx="2.5" fill="#7A4E2A"/><rect x="49" y="77" width="7" height="5" rx="2" fill="#3B2615"/></g>
  <g class="sx-leg sx-leg-b"><rect x="76" y="52" width="5" height="26" rx="2.5" fill="#6B4423"/><rect x="75" y="75" width="7" height="5" rx="2" fill="#3B2615"/></g>
  <g class="sx-leg sx-leg-a"><rect x="86" y="52" width="5" height="26" rx="2.5" fill="#7A4E2A"/><rect x="85" y="75" width="7" height="5" rx="2" fill="#3B2615"/></g>
  <ellipse cx="34" cy="42" rx="6" ry="4" fill="#fff"/>
  <ellipse cx="64" cy="46" rx="32" ry="15" fill="#8B5A2B"/>
  <ellipse cx="66" cy="52" rx="22" ry="7" fill="#B07A45"/>
  <rect x="58" y="31" width="9" height="30" rx="3" fill="#C8102E"/>
  <circle cx="62.5" cy="62" r="3.4" fill="#E8B23A"/><circle cx="62.5" cy="62" r="1.2" fill="#8A6312"/>
  <path d="M88 40 Q96 22 101 14" stroke="#8B5A2B" stroke-width="13" stroke-linecap="round" fill="none"/>
  <path d="M100 6 L97 -10 M97 -2 L90 -8 M99 -6 L106 -14" stroke="#6B4423" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M106 7 L110 -8 M109 -3 L116 -7" stroke="#6B4423" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <ellipse cx="96" cy="8" rx="4" ry="2.4" fill="#B07A45" transform="rotate(-30 96 8)"/>
  <ellipse cx="108" cy="12" rx="11" ry="8" fill="#8B5A2B"/>
  <ellipse cx="117" cy="15" rx="6" ry="5" fill="#B07A45"/>
  <circle cx="122" cy="14" r="${lead ? 4 : 2.6}" fill="${lead ? '#E53935' : '#3B2615'}" class="${lead ? 'sx-nose' : ''}"/>
  <circle cx="109" cy="9" r="1.7" fill="#1E1E28"/>
  <path d="M99 18 Q104 22 110 20" stroke="#C8102E" stroke-width="2.4" fill="none"/>
</g>`;

const SANTA_SLEIGH = `
<g transform="translate(0,28)">
  <path d="M30 70 Q16 70 18 82 L150 82 Q160 82 160 74" stroke="#E8B23A" stroke-width="4" fill="none" stroke-linecap="round"/>
  <rect x="44" y="64" width="4" height="16" fill="#E8B23A"/><rect x="118" y="64" width="4" height="16" fill="#E8B23A"/>
  <g class="sx-sack">
    <path d="M28 40 Q20 20 40 14 Q58 10 64 30 L62 52 L30 54 Z" fill="#9C6B3C"/>
    <rect x="34" y="6" width="13" height="13" rx="2" fill="#2E86DE"/><rect x="39" y="6" width="3" height="13" fill="#FFD166"/>
    <rect x="47" y="2" width="12" height="15" rx="2" fill="#1F7A4D"/><rect x="51.5" y="2" width="3" height="15" fill="#FFD166"/>
  </g>
  <path d="M26 40 L140 40 Q160 40 156 22 Q170 28 166 46 Q160 68 128 68 L40 68 Q24 68 26 52 Z" fill="#C8102E"/>
  <path d="M26 46 L148 46" stroke="#E8B23A" stroke-width="3"/>
  <path d="M60 56 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" stroke="#FFD166" stroke-width="2" fill="none"/>
  <g transform="translate(86,0)">
    <ellipse cx="22" cy="34" rx="20" ry="17" fill="#C8102E"/>
    <rect x="4" y="30" width="36" height="5" fill="#3B2615"/><rect x="19" y="29" width="7" height="7" rx="1" fill="#E8B23A"/>
    <g class="sx-wave"><path d="M36 26 Q48 14 50 2" stroke="#C8102E" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="50" cy="0" r="5" fill="#F6C9A6"/><path d="M45 6 L55 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
    <circle cx="22" cy="6" r="11" fill="#F6C9A6"/>
    <path d="M10 6 Q12 26 22 28 Q32 26 34 6 Q28 14 22 12 Q16 14 10 6 Z" fill="#fff"/>
    <circle cx="18" cy="3" r="1.5" fill="#1E1E28"/><circle cx="27" cy="3" r="1.5" fill="#1E1E28"/>
    <circle cx="22.5" cy="7" r="2.4" fill="#E9967A"/>
    <path d="M10 -2 Q22 -26 40 -14 L34 -4 Z" fill="#C8102E"/><circle cx="41" cy="-14" r="4" fill="#fff"/>
    <rect x="8" y="-5" width="28" height="6" rx="3" fill="#fff"/>
  </g>
</g>`;

export const FLYER = `<svg class="sx-flyer" viewBox="-10 -40 560 160" aria-hidden="true">
  <path d="M166 70 Q240 60 318 64 M166 74 Q260 74 428 62" stroke="#3B2615" stroke-width="1.6" fill="none"/>
  ${SANTA_SLEIGH}${REINDEER(300, false)}${REINDEER(410, true)}
</svg>`;

export const TREE = (h, delay) => `<svg class="sx-tree" style="height:${h}px;animation-delay:${delay}s" viewBox="0 0 100 150" aria-hidden="true">
  <rect x="44" y="124" width="12" height="20" rx="2" fill="#7A4E2A"/>
  <path d="M50 10 L88 70 L66 70 L94 110 L70 110 L98 130 L2 130 L30 110 L6 110 L34 70 L12 70 Z" fill="#1F7A4D"/>
  <path d="M50 10 L70 42 L30 42 Z M30 42 Q50 52 70 42" fill="#2E9B62"/>
  <path d="M14 70 Q30 78 50 72 Q70 78 86 70 M8 110 Q30 120 50 112 Q70 120 92 110 M4 130 Q50 138 96 130" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".95"/>
  <path d="M26 58 Q50 66 74 56 M20 96 Q50 106 80 94" stroke="#E8B23A" stroke-width="2" fill="none" stroke-dasharray="2 5"/>
  <circle class="sx-orn" cx="34" cy="64" r="4.2" fill="#E53935"/><circle class="sx-orn" style="animation-delay:.4s" cx="62" cy="60" r="4.2" fill="#2E86DE"/>
  <circle class="sx-orn" style="animation-delay:.8s" cx="48" cy="88" r="4.2" fill="#FFD166"/><circle class="sx-orn" style="animation-delay:1.2s" cx="26" cy="102" r="4.2" fill="#9B5DE5"/>
  <circle class="sx-orn" style="animation-delay:1.6s" cx="72" cy="100" r="4.2" fill="#E53935"/><circle class="sx-orn" style="animation-delay:.2s" cx="56" cy="120" r="4.2" fill="#2E86DE"/>
  <circle class="sx-orn" style="animation-delay:1s" cx="36" cy="122" r="4.2" fill="#FFD166"/>
  <polygon class="sx-star" points="50,0 54,9 64,9 56,15 59,25 50,19 41,25 44,15 36,9 46,9" fill="#FFC93C"/>
</svg>`;

export const ELF_WAVE = `<svg class="sx-elf" viewBox="0 0 80 130" aria-hidden="true">
  <path d="M28 104 L26 122 Q18 126 12 120 M48 104 L50 122 Q58 126 64 120" stroke="#C8102E" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M22 66 Q40 58 58 66 L62 106 L18 106 Z" fill="#1F7A4D"/>
  <path d="M18 106 L24 98 L30 106 L36 98 L42 106 L48 98 L54 106 L60 98 L62 106 Z" fill="#2E9B62"/>
  <rect x="20" y="84" width="40" height="6" fill="#3B2615"/><rect x="36" y="83" width="8" height="8" rx="1" fill="#E8B23A"/>
  <path d="M22 70 Q12 82 16 94" stroke="#1F7A4D" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="16" cy="96" r="5" fill="#F6C9A6"/>
  <g class="sx-elf-arm"><path d="M58 70 Q70 60 72 46" stroke="#1F7A4D" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="72" cy="43" r="5.5" fill="#F6C9A6"/></g>
  <path d="M20 44 L8 36 L22 52 Z M60 44 L72 36 L58 52 Z" fill="#F6C9A6"/>
  <circle cx="40" cy="46" r="18" fill="#F6C9A6"/>
  <circle cx="33" cy="44" r="2.2" fill="#1E1E28"/><circle cx="47" cy="44" r="2.2" fill="#1E1E28"/>
  <circle cx="29" cy="51" r="3.4" fill="#F4A3A3" opacity=".7"/><circle cx="51" cy="51" r="3.4" fill="#F4A3A3" opacity=".7"/>
  <path d="M33 53 Q40 60 47 53" stroke="#9C3B2E" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M20 36 Q36 -4 70 8 Q52 14 60 34 Z" fill="#C8102E"/>
  <path d="M20 36 Q40 26 60 34" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>
  <circle class="sx-bell" cx="71" cy="10" r="5" fill="#FFC93C"/>
</svg>`;

export const ELF_GIFT = `<svg class="sx-elf sx-elf2" viewBox="0 0 80 130" aria-hidden="true">
  <path d="M30 104 L28 122 Q20 126 14 120 M50 104 L52 122 Q60 126 66 120" stroke="#1F7A4D" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M22 66 Q40 58 58 66 L62 106 L18 106 Z" fill="#C8102E"/>
  <rect x="20" y="86" width="40" height="6" fill="#3B2615"/>
  <g class="sx-gift-up">
    <rect x="22" y="52" width="36" height="28" rx="3" fill="#2E86DE"/><rect x="37" y="52" width="6" height="28" fill="#FFD166"/><rect x="22" y="62" width="36" height="6" fill="#FFD166"/>
    <path d="M40 52 Q30 40 34 38 Q40 38 40 52 Q40 38 46 38 Q50 40 40 52" fill="#FFD166"/>
    <circle cx="20" cy="66" r="5" fill="#F6C9A6"/><circle cx="60" cy="66" r="5" fill="#F6C9A6"/>
  </g>
  <path d="M20 38 L8 30 L22 46 Z M60 38 L72 30 L58 46 Z" fill="#F6C9A6"/>
  <circle cx="40" cy="38" r="17" fill="#F6C9A6"/>
  <circle cx="34" cy="36" r="2.2" fill="#1E1E28"/><circle cx="46" cy="36" r="2.2" fill="#1E1E28"/>
  <path d="M34 44 Q40 49 46 44" stroke="#9C3B2E" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M22 28 Q30 -6 64 2 Q50 10 58 26 Z" fill="#1F7A4D"/>
  <path d="M22 28 Q40 18 58 26" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>
  <circle class="sx-bell" cx="65" cy="3" r="5" fill="#FFC93C"/>
</svg>`;

export const SNOWMAN = `<svg class="sx-snowman" viewBox="0 0 90 130" aria-hidden="true">
  <circle cx="45" cy="98" r="30" fill="#fff" stroke="#DCE8F2" stroke-width="2"/>
  <circle cx="45" cy="52" r="21" fill="#fff" stroke="#DCE8F2" stroke-width="2"/>
  <circle cx="45" cy="90" r="2.6" fill="#3B2615"/><circle cx="45" cy="102" r="2.6" fill="#3B2615"/>
  <path d="M24 64 Q45 74 66 64 L66 71 Q45 80 24 71 Z" fill="#C8102E"/><rect x="54" y="68" width="8" height="20" rx="2" fill="#C8102E"/>
  <circle cx="38" cy="48" r="2.2" fill="#1E1E28"/><circle cx="52" cy="48" r="2.2" fill="#1E1E28"/>
  <path d="M45 54 L60 57 L45 58 Z" fill="#F28C28"/>
  <rect x="30" y="16" width="30" height="20" rx="2" fill="#2B2B35"/><rect x="24" y="34" width="42" height="5" rx="2" fill="#2B2B35"/><rect x="30" y="28" width="30" height="4" fill="#C8102E"/>
  <path d="M22 84 L4 70 M68 84 L86 70" stroke="#7A4E2A" stroke-width="3" stroke-linecap="round"/>
</svg>`;

export const GIFTS = `<svg class="sx-gifts" viewBox="0 0 150 80" aria-hidden="true">
  <rect x="4" y="34" width="50" height="44" rx="3" fill="#C8102E"/><rect x="25" y="34" width="8" height="44" fill="#FFD166"/><rect x="4" y="50" width="50" height="8" fill="#FFD166"/>
  <path d="M29 34 Q14 18 20 14 Q29 14 29 34 Q29 14 38 14 Q44 18 29 34" fill="#FFD166"/>
  <rect x="58" y="18" width="44" height="60" rx="3" fill="#1F7A4D"/><rect x="76" y="18" width="8" height="60" fill="#fff"/>
  <rect x="104" y="44" width="42" height="34" rx="3" fill="#2E86DE"/><rect x="121" y="44" width="8" height="34" fill="#FFC93C"/><rect x="104" y="56" width="42" height="7" fill="#FFC93C"/>
</svg>`;

export const HOLLY = `<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M30 22 Q16 4 2 10 Q8 14 6 20 Q12 18 16 24 Q22 20 30 22 Z" fill="#1F7A4D"/><path d="M30 22 Q44 4 58 10 Q52 14 54 20 Q48 18 44 24 Q38 20 30 22 Z" fill="#2E9B62"/><circle cx="26" cy="24" r="4.5" fill="#C8102E"/><circle cx="34" cy="24" r="4.5" fill="#E53935"/><circle cx="30" cy="30" r="4.5" fill="#B3122B"/></svg>`;

export const SANTA_FACE = `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="44" r="20" fill="#F6C9A6"/><path d="M18 44 Q20 76 40 78 Q60 76 62 44 Q52 58 40 54 Q28 58 18 44 Z" fill="#fff"/><path d="M28 56 Q40 50 52 56 Q40 62 28 56 Z" fill="#fff" stroke="#E5E5E5"/><circle cx="33" cy="40" r="2.4" fill="#1E1E28"/><circle cx="47" cy="40" r="2.4" fill="#1E1E28"/><circle cx="40" cy="47" r="3.6" fill="#E9967A"/><path d="M16 32 Q36 -8 66 10 L58 26 Z" fill="#C8102E"/><circle cx="67" cy="10" r="6" fill="#fff"/><rect x="14" y="26" width="52" height="10" rx="5" fill="#fff"/></svg>`;

export const STAMP = `<svg class="lt-stamp" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ltc" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4"/><circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" stroke-width="2"/><text font-size="13" font-weight="700" letter-spacing="2" fill="currentColor"><textPath href="#ltc">ХОЙД ТУЙЛ ✦ ӨВЛИЙН ӨВГӨН ✦ ШУУДАН ✦</textPath></text><text x="60" y="58" text-anchor="middle" font-size="20" fill="currentColor">★</text><text x="60" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">2027</text></svg>`;
// ══ Хүслийн захиа — загвар (бүх класс sx- / lt- угтвартай) ══
const SX_CSS = `
#santaScreen.screen.active{display:block;padding:60px 0 0!important;min-height:100vh;background:#FFFBF5;color:#2B2B35;font-family:Nunito,system-ui,sans-serif}
.sx{--red:#C8102E;--red2:#9E0F26;--green:#1F7A4D;--gold:#E8B23A;--ink:#2B2B35;--muted:#6B6B78;--paper:#FFFBF5;--card:#FFFFFF;--line:#EFE3D6;--soft:#FFF4E8;--ok:#1F7A4D;--bad:#C8102E;font-size:16px;line-height:1.5}
.sx *{box-sizing:border-box}
.sx button{font-family:inherit}
.sx h1,.sx h2,.sx h3{font-family:Lobster,Georgia,serif;font-weight:400;letter-spacing:.3px;margin:0}
/* ── Тайз ── */
.sx-hero{position:relative;overflow:hidden;min-height:560px;background:linear-gradient(180deg,#DDEEFF 0%,#EEF6FF 45%,#FFF6EC 100%);display:flex;flex-direction:column;align-items:center;text-align:center;padding:54px 16px 0}
.sx-garland{position:absolute;top:0;left:0;right:0;height:46px;z-index:3;pointer-events:none}
.sx-garland svg{width:100%;height:100%}
.sx-bulb{animation:sxBlink 1.6s ease-in-out infinite}
.sx-hero-badge{position:relative;z-index:4;display:inline-flex;gap:8px;align-items:center;background:#fff;border:1.5px solid #F3D7C2;color:var(--red);font-weight:800;font-size:13px;letter-spacing:.6px;padding:7px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(200,16,46,.08)}
.sx-hero h1{position:relative;z-index:4;font-size:clamp(38px,7vw,68px);color:var(--red);margin-top:14px;line-height:1.05;text-shadow:0 3px 0 #fff}
.sx-hero p.sx-lead{position:relative;z-index:4;max-width:620px;margin:12px auto 0;color:#4A4A58;font-size:clamp(15px,2.2vw,18px)}
.sx-cta-row{position:relative;z-index:4;display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:20px}
.sx-btn{border:none;cursor:pointer;border-radius:999px;padding:14px 26px;font-weight:800;font-size:16px;transition:transform .15s,box-shadow .15s,background .15s;display:inline-flex;align-items:center;gap:8px;justify-content:center}
.sx-btn:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.sx-btn-main{background:linear-gradient(180deg,#E0213F,#B3122B);color:#fff;box-shadow:0 6px 0 #7E0C1F,0 12px 24px rgba(200,16,46,.25)}
.sx-btn-main:hover{transform:translateY(-2px)}
.sx-btn-main:active{transform:translateY(3px);box-shadow:0 2px 0 #7E0C1F}
.sx-btn-main:disabled{opacity:.55;cursor:default;transform:none}
.sx-btn-ghost{background:#fff;color:var(--ink);border:1.5px solid var(--line)}
.sx-btn-ghost:hover{border-color:var(--red);color:var(--red)}
.sx-btn-green{background:linear-gradient(180deg,#2A9461,#1F7A4D);color:#fff;box-shadow:0 6px 0 #135236}
.sx-price-tag{background:#FFC93C;color:#5A3A00;border-radius:999px;padding:2px 10px;font-size:14px}
.sx-scene{position:relative;width:calc(100% + 32px);margin:auto -16px 0;height:270px;z-index:2}
.sx-hills{position:absolute;left:0;right:0;bottom:0;height:120px;z-index:0}
.sx-hills svg{width:100%;height:100%;display:block}
.sx-trees{position:absolute;z-index:1;left:0;right:0;bottom:30px;display:flex;justify-content:space-between;align-items:flex-end;padding:0 2vw;pointer-events:none}
.sx-tree{transform-origin:50% 100%;animation:sxSway 4s ease-in-out infinite alternate;filter:drop-shadow(0 6px 4px rgba(31,122,77,.18))}
.sx-orn{animation:sxBlink 1.8s ease-in-out infinite}
.sx-star{transform-box:fill-box;transform-origin:center;animation:sxTwinkle 1.6s ease-in-out infinite}
.sx-elfs{position:absolute;z-index:2;bottom:22px;left:50%;transform:translateX(-50%);display:flex;align-items:flex-end;gap:4px}
.sx-elf{height:118px;animation:sxHop 1.1s ease-in-out infinite alternate}
.sx-elf2{animation-delay:.55s}
.sx-elf-arm{transform-box:fill-box;transform-origin:0% 100%;animation:sxWave .5s ease-in-out infinite alternate}
.sx-gift-up{animation:sxLift 1.1s ease-in-out infinite alternate}
.sx-bell{animation:sxBlink 1.2s ease-in-out infinite}
.sx-gifts{height:70px}
.sx-snowman{height:120px;animation:sxSway 3s ease-in-out infinite alternate}
.sx-fly-lane{position:absolute;top:-10px;left:0;right:0;height:120px;z-index:3;pointer-events:none;overflow:hidden}
.sx-flyer{position:absolute;width:340px;left:-380px;top:0;animation:sxFly 17s linear infinite}
.sx-flyer>g{animation:sxBob 1.2s ease-in-out infinite alternate}
.sx-leg{transform-box:fill-box;transform-origin:50% 0;animation:sxGallop .45s ease-in-out infinite alternate}
.sx-leg-b{animation-direction:alternate-reverse}
.sx-nose{animation:sxBlink 1s ease-in-out infinite}
.sx-wave{transform-box:fill-box;transform-origin:0% 100%;animation:sxWave .6s ease-in-out infinite alternate}
.sx-snow{position:absolute;inset:0;pointer-events:none;z-index:5;overflow:hidden}
.sx-flake{position:absolute;top:-12px;color:#fff;text-shadow:0 0 4px rgba(120,160,200,.6);animation:sxFall linear infinite;user-select:none}
@keyframes sxFly{0%{transform:translateX(0)}100%{transform:translateX(calc(100vw + 420px))}}
@keyframes sxBob{from{transform:translateY(0)}to{transform:translateY(-10px)}}
@keyframes sxGallop{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
@keyframes sxWave{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
@keyframes sxSway{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}
@keyframes sxHop{from{transform:translateY(0)}to{transform:translateY(-8px)}}
@keyframes sxLift{from{transform:translateY(0)}to{transform:translateY(-4px)}}
@keyframes sxBlink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes sxTwinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.18) rotate(8deg)}}
@keyframes sxFall{0%{transform:translate(0,-10px) rotate(0)}100%{transform:translate(var(--dx,30px),110vh) rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.sx *,.sx *::before{animation:none!important}.sx-flyer{left:10%}}
@media (max-width:640px){.sx-hero{min-height:600px;padding-top:50px}.sx-scene{height:210px}.sx-trees .sx-tree:nth-child(n+4):not(:last-child){display:none}.sx-elf{height:92px}.sx-snowman{height:90px}.sx-gifts{height:52px}.sx-flyer{width:250px}.sx-fly-lane{top:-30px}.sx-snowman,.sx-gifts{display:none}.sx-sum{padding:10px 12px;flex-wrap:nowrap}.sx-sum .t{font-size:14px}.sx-sum .t b{font-size:18px}.sx-sum .t small{display:none}.sx-sum .sx-btn{padding:12px 16px;font-size:14px}}
/* ── Хэрхэн ажилладаг ── */
.sx-wrap{max-width:980px;margin:0 auto;padding:0 16px}
.sx-how{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:34px auto 8px}
.sx-how div{background:#fff;border:1.5px solid var(--line);border-radius:18px;padding:16px;text-align:center}
.sx-how b{display:block;font-size:28px}
.sx-how strong{display:block;color:var(--red);margin:4px 0 2px}
.sx-how span{color:var(--muted);font-size:14px}
@media (max-width:640px){.sx-how{grid-template-columns:1fr}}
/* ── Алхам ── */
.sx-steps{display:flex;justify-content:space-between;max-width:640px;margin:30px auto 8px;position:relative}
.sx-steps::before{content:'';position:absolute;left:8%;right:8%;top:17px;height:2px;background:var(--line)}
.sx-step{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.6px;color:#A5A0A8;text-transform:uppercase;text-align:center;width:25%}
.sx-step i{font-style:normal;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#F1ECE6;color:#8E8A92;font-size:14px}
.sx-step.on{color:var(--red)}.sx-step.on i{background:var(--red);color:#fff;box-shadow:0 0 0 5px #F9D5DB}
.sx-step.done i{background:var(--green);color:#fff}
.sx-h2{font-size:30px;color:var(--green);margin:24px 0 12px}
.sx-card{background:var(--card);border:1.5px solid #F3D3D8;border-radius:18px;padding:20px;margin-bottom:16px;box-shadow:0 4px 18px rgba(120,60,40,.05)}
.sx-card h3{font-family:Nunito,sans-serif;font-weight:800;font-size:18px;color:var(--green);display:flex;align-items:center;gap:8px;margin-bottom:12px;justify-content:space-between}
.sx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px}
.sx-grid.g3{grid-template-columns:2fr 1fr 1fr}
.sx-f{display:flex;flex-direction:column;gap:5px;min-width:0}
.sx-f.full{grid-column:1/-1}
.sx-f label{font-size:13px;font-weight:800;color:#3A3A46}
.sx-f label em{color:var(--red);font-style:normal}
.sx-f small{color:var(--muted);font-size:12px}
.sx input[type=text],.sx input[type=tel],.sx input[type=email],.sx input[type=number],.sx input[type=date],.sx select,.sx textarea{font:inherit;font-size:15px;padding:11px 13px;border-radius:11px;border:1.5px solid #E4DCD3;background:#fff;color:var(--ink);width:100%;min-width:0}
.sx textarea{min-height:76px;resize:vertical}
.sx input:focus,.sx select:focus,.sx textarea:focus{outline:none;border-color:var(--red);box-shadow:0 0 0 4px #FBE0E5}
.sx .bad{border-color:var(--bad)!important;background:#FFF5F6!important}
.sx-err{color:var(--bad);font-size:12px;font-weight:700;min-height:0}
@media (max-width:640px){.sx-grid,.sx-grid.g3{grid-template-columns:1fr}}
.sx-seg{display:flex;gap:8px;flex-wrap:wrap}
.sx-seg button{flex:1;min-width:150px;border:1.5px solid #E4DCD3;background:#fff;border-radius:12px;padding:11px 12px;cursor:pointer;font-weight:800;color:#55505C;text-align:left;display:flex;gap:10px;align-items:center}
.sx-seg button span{font-size:22px}
.sx-seg button small{display:block;font-weight:600;color:var(--muted);font-size:12px}
.sx-seg button[aria-pressed=true]{border-color:var(--red);background:#FFF1F3;color:var(--red)}
.sx-tpls{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.sx-tpl{border:2px solid #E4DCD3;border-radius:14px;padding:8px;background:#fff;cursor:pointer;text-align:center;font-weight:800;font-size:13px;color:#55505C}
.sx-tpl[aria-pressed=true]{border-color:var(--red);box-shadow:0 0 0 4px #FBE0E5;color:var(--red)}
.sx-tpl .lt{pointer-events:none;margin-bottom:6px}
@media (max-width:640px){.sx-tpls{grid-template-columns:repeat(2,1fr)}}
.sx-drop{display:block;border:2px dashed #E9B9C2;border-radius:14px;padding:20px;text-align:center;background:#FFF8F9;cursor:pointer;color:#7A5A62}
.sx-drop:hover,.sx-drop.over{border-color:var(--red);background:#FFF0F2}
.sx-drop b{color:var(--red)}
.sx-files{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}
.sx-file{position:relative;width:92px;height:110px;border-radius:10px;border:1.5px solid var(--line);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;padding:4px;overflow:hidden;text-align:center;word-break:break-all}
.sx-file img{width:100%;height:78px;object-fit:cover;border-radius:6px}
.sx-file .pdf{font-size:34px}
.sx-file button{position:absolute;top:3px;right:3px;width:22px;height:22px;border-radius:50%;border:none;background:rgba(0,0,0,.6);color:#fff;cursor:pointer;font-size:12px;line-height:1}
.sx-add{width:100%;border:2px dashed #E9B9C2;background:#fff;color:var(--red);font-weight:800;border-radius:16px;padding:14px;cursor:pointer;font-size:15px;margin-bottom:16px}
.sx-add:hover{background:#FFF1F3}
.sx-x{border:none;background:none;color:#A5A0A8;cursor:pointer;font-weight:800;font-size:13px}
.sx-x:hover{color:var(--red)}
.sx-sum{position:sticky;bottom:10px;z-index:20;background:#fff;border:1.5px solid #F3D3D8;border-radius:18px;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 10px 30px rgba(120,40,40,.14);margin:8px 0 30px;flex-wrap:wrap}
.sx-sum .t{font-weight:800}.sx-sum .t b{color:var(--red);font-size:22px}
.sx-sum .t small{display:block;color:var(--muted);font-weight:600}
.sx-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.sx-note{background:#FFF8E6;border:1.5px solid #F6E0A8;border-radius:12px;padding:10px 14px;color:#6A5420;font-size:14px}
/* ── Хянах ── */
.sx-rev{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media (max-width:760px){.sx-rev{grid-template-columns:1fr}}
.sx-dl{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:14px}
.sx-dl dt{color:var(--muted);font-weight:700}.sx-dl dd{margin:0;font-weight:700;word-break:break-word}
.sx-check{display:flex;gap:10px;align-items:flex-start;font-weight:700;font-size:14px;margin:6px 0 14px}
.sx-check input{width:20px;height:20px;accent-color:var(--red);margin-top:1px}
/* ── Төлбөр ── */
.sx-pay{display:grid;grid-template-columns:260px 1fr;gap:20px;align-items:start}
@media (max-width:700px){.sx-pay{grid-template-columns:1fr}}
.sx-qr{background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:14px;text-align:center}
.sx-qr img{width:220px;height:220px;max-width:100%;display:block;margin:0 auto;border-radius:8px}
.sx-banks{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
.sx-bank{display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:var(--ink);font-size:12px;font-weight:700;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 6px;text-align:center}
.sx-bank img{width:44px;height:44px;border-radius:10px;object-fit:contain}
.sx-bank:hover{border-color:var(--red)}
.sx-big{font-size:28px;font-weight:900;color:var(--red)}
.sx-spin{width:40px;height:40px;border-radius:50%;border:4px solid #F3D3D8;border-top-color:var(--red);animation:sxRot 1s linear infinite;margin:20px auto}
@keyframes sxRot{to{transform:rotate(360deg)}}
.sx-msg{padding:12px 14px;border-radius:12px;font-weight:700;font-size:14px;margin:10px 0}
.sx-msg.bad{background:#FFF0F2;color:var(--bad);border:1.5px solid #F7C6CF}
.sx-msg.ok{background:#EAF7F0;color:var(--ok);border:1.5px solid #BFE5D0}
.sx-msg.info{background:#EEF5FF;color:#24508F;border:1.5px solid #CADDF7}
.sx-done{text-align:center;padding:30px 10px}
.sx-done .e{font-size:64px}
/* ── Модал ── */
.sx-modal{position:fixed;inset:0;z-index:400;background:rgba(30,20,25,.55);display:flex;align-items:flex-start;justify-content:center;padding:70px 14px 20px;overflow:auto}
.sx-modal-in{background:#fff;border-radius:20px;max-width:640px;width:100%;padding:16px;position:relative}
.sx-modal-x{position:absolute;top:10px;right:12px;width:34px;height:34px;border-radius:50%;border:none;background:#F3ECE6;cursor:pointer;font-size:16px;z-index:2}
/* ── Админ ── */
.sx-adm-tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.sx-adm-tools button{border:1.5px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font-weight:800;cursor:pointer;font-size:13px}
.sx-adm-tools button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
.sx-ord{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:14px;margin-bottom:10px}
.sx-ord-h{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center}
.sx-pill{display:inline-block;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:800}
.sx-pill.pending{background:#FFF4D6;color:#8A6312}.sx-pill.paid{background:#E3F6EC;color:#1F7A4D}.sx-pill.printed{background:#E7EEFF;color:#24508F}.sx-pill.delivered{background:#EEE;color:#444}.sx-pill.cancelled{background:#FFE8EA;color:#9E0F26}
.sx-ord ul{margin:8px 0 0;padding-left:18px;font-size:14px}
.sx-ord a{color:var(--red);font-weight:700}
/* ── Захидлын загварууд (lt-) — container-ийн өргөнөөр томорч жижгэрнэ ── */
.lt{container-type:inline-size;position:relative;width:100%;aspect-ratio:1/1.414;overflow:hidden;border-radius:6px}
.lt-p{position:absolute;inset:0;color:#3A2A20;background:#FFFDF6;font-family:Caveat,'Comic Sans MS',cursive}
.lt-in{position:absolute;inset:7cqw;display:flex;flex-direction:column}
.lt-top{display:flex;align-items:center;gap:2.4cqw;font-family:Nunito,sans-serif;font-weight:800;font-size:2.4cqw;letter-spacing:.3cqw;text-transform:uppercase;color:#9E0F26}
.lt-top svg{width:8cqw;height:8cqw;flex:none}
.lt-title{font-family:Lobster,Georgia,serif;font-size:6.4cqw;color:#C8102E;margin:1.6cqw 0 .6cqw;line-height:1.05}
.lt-date{font-family:Nunito,sans-serif;font-size:2.2cqw;color:#8A7A70;margin-bottom:2.6cqw}
.lt-body{font-size:4.3cqw;line-height:1.32;flex:1;overflow:hidden}
.lt-body p{margin:0 0 1.6cqw}
.lt-m .lt-body{font-size:3.8cqw}.lt-l .lt-body{font-size:3.3cqw}.lt-xl .lt-body{font-size:2.8cqw}.lt-xxl .lt-body{font-size:2.4cqw}.lt-p.lt-classic .lt-sign{padding-right:8cqw}
.lt-greet{font-size:5cqw;font-weight:700}
.lt-sign{margin-top:auto;text-align:right;font-size:4.2cqw;line-height:1.1}
.lt-sign b{display:block;font-size:7.2cqw;color:#C8102E}
.lt-stamp{position:absolute;left:5cqw;bottom:5cqw;width:20cqw;height:20cqw;color:#C8102E;opacity:.55;transform:rotate(-14deg)}
.lt-corner{position:absolute;width:16cqw;height:11cqw}
.lt-corner svg{width:100%;height:100%}
.lt-c1{top:1.4cqw;left:1.4cqw;transform:rotate(-24deg)}.lt-c2{top:1.4cqw;right:1.4cqw;transform:rotate(24deg)}.lt-c3{bottom:1.4cqw;right:1.4cqw;transform:rotate(160deg)}
.lt-p.lt-mini .lt-body,.lt-mini .lt-sign,.lt-mini .lt-date{opacity:.7}
/* Сонгодог */
.lt-p.lt-classic{background:#FFFDF6;box-shadow:inset 0 0 0 2.2cqw #C8102E,inset 0 0 0 3cqw #fff,inset 0 0 0 3.5cqw #E8B23A}
/* Цасан ширхэг */
.lt-p.lt-snow{background:#F2F8FF url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cg stroke='%23C9DEF5' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M30 18v24M18 30h24M21.5 21.5l17 17M38.5 21.5l-17 17'/%3E%3C/g%3E%3C/svg%3E");background-size:12cqw;box-shadow:inset 0 0 0 2.2cqw #7FB2E5,inset 0 0 0 3cqw #fff}
.lt-p.lt-snow .lt-in{background:rgba(255,255,255,.86);border-radius:3cqw;padding:4cqw;inset:6cqw}
.lt-p.lt-snow .lt-title{color:#24508F}.lt-p.lt-snow .lt-top{color:#24508F}.lt-p.lt-snow .lt-sign b{color:#24508F}.lt-p.lt-snow .lt-stamp{color:#24508F}
/* Алтан од */
.lt-p.lt-gold{background:radial-gradient(circle at 50% 0%,#B3122B 0%,#7E0C1F 70%);color:#FFF3D6;box-shadow:inset 0 0 0 2.2cqw #E8B23A,inset 0 0 0 2.8cqw #7E0C1F,inset 0 0 0 3.2cqw #E8B23A}
.lt-p.lt-gold::before{content:'✦  ★  ✦  ★  ✦';position:absolute;top:3.6cqw;left:0;right:0;text-align:center;color:#E8B23A;font-size:3cqw;letter-spacing:2cqw}
.lt-p.lt-gold .lt-title,.lt-p.lt-gold .lt-sign b{color:#FFD166}.lt-p.lt-gold .lt-top{color:#FFD166}.lt-p.lt-gold .lt-date{color:#F3D9A8}.lt-p.lt-gold .lt-stamp{color:#FFD166}
/* Элфийн захидал */
.lt-p.lt-elf{background:#F3FBF5;box-shadow:inset 0 0 0 3cqw transparent}
.lt-p.lt-elf::before{content:'';position:absolute;inset:0;padding:2.6cqw;background:repeating-linear-gradient(45deg,#C8102E 0 2.4cqw,#fff 2.4cqw 4.8cqw);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.lt-p.lt-elf .lt-title{color:#1F7A4D}.lt-p.lt-elf .lt-top{color:#1F7A4D}.lt-p.lt-elf .lt-sign b{color:#1F7A4D}.lt-p.lt-elf .lt-stamp{color:#1F7A4D}
.lt-up{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqw;height:100%;text-align:center;font-family:Nunito,sans-serif;font-size:3.4cqw;color:#5A4A40}
.lt-up img{max-width:70%;max-height:60%;border-radius:2cqw;box-shadow:0 1cqw 3cqw rgba(0,0,0,.15)}
`;
// ══ Хүслийн захиа — үндсэн логик ══

const PRICE = 9900;                 // 1 захидлын үнэ (₮). Сервер талд ч мөн адил тооцно.
const MAX_KIDS = 10, MAX_FILES = 3, MAX_MB = 10;
const FN = 'https://us-central1-bolorgames-21a1a.cloudfunctions.net';
const CREATE_URL = FN + '/createSantaInvoice', CHECK_URL = FN + '/checkSantaPayment';
const CONTACT = 'bolorgames@gmail.com';
const DRAFT_KEY = 'sx_draft_v1';
const TPLS = [
  { id: 'classic', name: 'Сонгодог' },
  { id: 'snow', name: 'Цасан ширхэг' },
  { id: 'gold', name: 'Алтан од' },
  { id: 'elf', name: 'Элфийн захидал' }
];
const STATUS = { pending: 'Төлөгдөөгүй', paid: 'Төлсөн', printed: 'Хэвлэсэн', delivered: 'Хүргэсэн', cancelled: 'Цуцалсан' };

let C = null, root = null, S = null, payTimer = null, admOrders = [], admFilter = 'paid';
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = n => '₮' + Number(n).toLocaleString('en-US');
const newKid = () => ({ last: '', first: '', age: '', gender: '', mode: 'template', tpl: 'classic', acc: '', chal: '', likes: '', note: '', files: [] });
const fresh = () => ({ step: 1, buyer: { name: '', phone: '', email: '' }, kids: [newKid()], deliv: { type: 'home', address: '', school: '', cls: '', date: '', time: '', note: '' }, agree: false, orderId: null, orderNo: null });
const ubToday = () => { const d = new Date(Date.now() + 8 * 3600e3); return d.toISOString().slice(0, 10); };
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const mnDate = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${y} оны ${+m}-р сарын ${+d}`; };

function saveDraft() { try { const c = JSON.parse(JSON.stringify(S)); c.kids.forEach(k => k.files = []); c.orderId = null; c.orderNo = null; c.step = Math.min(c.step, 2); localStorage.setItem(DRAFT_KEY, JSON.stringify(c)); } catch (e) { } }
function loadDraft() { try { const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); if (d && d.kids && d.kids.length) { const f = fresh(); return { ...f, ...d, buyer: { ...f.buyer, ...d.buyer }, deliv: { ...f.deliv, ...d.deliv }, kids: d.kids.map(k => ({ ...newKid(), ...k, files: [] })), step: 1 }; } } catch (e) { } return null; }
function clearDraft() { try { localStorage.removeItem(DRAFT_KEY); } catch (e) { } }

/* ══════════ Захидлын текст ══════════ */
const clean = s => String(s || '').trim().replace(/\s+/g, ' ').replace(/[.。!]+$/, '');
const lc1 = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
function letterParts(k) {
  const name = clean(k.first) || '…', age = parseInt(k.age, 10) || 0;
  const acc = clean(k.acc), chal = clean(k.chal), likes = clean(k.likes), note = String(k.note || '').trim();
  const P = [];
  P.push('Хойд туйлаас халуун мэнд хүргэе! Би бол Санта Клаус буюу Өвлийн өвгөн байна.' + (age ? ` Чамайг энэ жил ${age} нас хүрч, бүр томорсон гэж элфүүд маань надад дуулгасан.` : ' Элфүүд маань энэ жил чамайг хэр сайн хүүхэд байсныг надад байнга дуулгадаг.'));
  if (acc) P.push(`Чи энэ жил ${lc1(acc)}. Үүнийг сонсоод би маш их бахархсан шүү!`);
  if (chal) P.push(`Бас чамайг «${chal}» тал дээр хичээж байгааг мэднэ. Битгий шантар, чи заавал чадна гэдэгт би итгэж байна.`);
  if (likes) P.push(`Элфүүд маань чиний дуртай зүйлсийг надад хэлсэн: ${lc1(likes)}. Ямар сонирхолтой юм бэ! Миний цаа бугууд ч бас сонирхож байна.`);
  if (note) P.push(note);
  P.push('Шинэ онд ээж аавынхаа үгэнд орж, найзуудтайгаа эелдэг, эрүүл саруул байгаарай. Чамд Шинэ оны баярын мэнд хүргэе!');
  return { greet: `Хайрт ${name} минь ээ,`, P };
}
function letterHTML(k, o) {
  o = o || {}; const tpl = o.tpl || k.tpl || 'classic';
  const corners = tpl === 'classic' ? `<div class="lt-corner lt-c1">${HOLLY}</div><div class="lt-corner lt-c2">${HOLLY}</div><div class="lt-corner lt-c3">${HOLLY}</div>` : '';
  if (k.mode === 'upload' && !o.forceTpl) {
    const img = (k.files || []).find(f => f.type && f.type.startsWith('image/'));
    const url = img ? (img._url || (img._url = URL.createObjectURL(img))) : '';
    return `<div class="lt"><div class="lt-p lt-${tpl}">${corners}<div class="lt-in"><div class="lt-up">${url ? `<img src="${url}" alt="">` : '<div style="font-size:12cqw">📄</div>'}<div><b>Таны оруулсан захидал</b><br>${(k.files || []).length} файл · хэвлэж хүргэнэ</div></div></div></div></div>`;
  }
  const L = letterParts(k), len = L.P.join(' ').length;
  const sz = len > 1350 ? ' lt-xxl' : len > 1100 ? ' lt-xl' : len > 800 ? ' lt-l' : len > 600 ? ' lt-m' : '';
  return `<div class="lt"><div class="lt-p lt-${tpl}${sz}${o.mini ? ' lt-mini' : ''}">${corners}<div class="lt-in">
    <div class="lt-top">${SANTA_FACE}<span>Хойд туйл · Өвлийн өвгөний өргөө</span></div>
    <div class="lt-title">Сантагаас ирсэн захидал</div>
    <div class="lt-date">${esc(o.date ? mnDate(o.date) : 'Шинэ оны баярын өмнөхөн')}</div>
    <div class="lt-body"><p class="lt-greet">${esc(L.greet)}</p>${L.P.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="lt-sign">Чамайг үргэлж санаж явдаг,<b>Санта Клаус</b></div>
  </div>${STAMP}</div></div>`;
}

/* ══════════ Тайз ══════════ */
function heroHTML() {
  const bulbs = Array.from({ length: 22 }, (_, i) => { const x = 2 + i * 4.6, y = 14 + Math.sin(i * 0.9) * 4; const c = ['#E53935', '#FFC93C', '#2E86DE', '#1F7A4D'][i % 4]; return `<g><line x1="${x}" y1="${y - 4}" x2="${x}" y2="${y}" stroke="#555" stroke-width=".4"/><ellipse class="sx-bulb" style="animation-delay:${(i % 5) * 0.3}s" cx="${x}" cy="${y + 3}" rx="1.3" ry="2.2" fill="${c}"/></g>`; }).join('');
  return `<section class="sx-hero" aria-labelledby="sxTitle">
    <div class="sx-garland"><svg viewBox="0 0 104 30" preserveAspectRatio="none"><path d="M0 10 Q13 22 26 10 T52 10 T78 10 T104 10" stroke="#2E5E3E" stroke-width=".8" fill="none"/>${bulbs}</svg></div>
    <div class="sx-snow" id="sxSnow"></div>
        <span class="sx-hero-badge">🎄 ШИНЭ ОНЫ ГАЙХАМШИГ</span>
    <h1 id="sxTitle">Сантагаас ирэх хүслийн захиа</h1>
    <p class="sx-lead">Хүүхдэдээ Хойд туйлаас, Санта Клаусаас (Өвлийн өвгөн) нэрийн захидал хүргүүлээрэй. Өөрийн бичсэн захидлыг оруулах эсвэл бидний гоё загвараар бичүүлэх боломжтой.</p>
    <div class="sx-cta-row"><button class="sx-btn sx-btn-main" onclick="sxGoForm()">✉️ Захидал захиалах <span class="sx-price-tag">${money(PRICE)}</span></button>
      ${C.isAdmin() ? '<button class="sx-btn sx-btn-ghost" onclick="sxAdmin()">📋 Захиалгууд (админ)</button>' : ''}</div>
    <div class="sx-scene">
      <div class="sx-fly-lane">${FLYER}</div>
      <div class="sx-trees">${TREE(150, 0)}${TREE(110, .6)}${SNOWMAN}${TREE(90, 1.1)}<span style="flex:1"></span>${GIFTS}${TREE(120, .3)}${TREE(160, .9)}</div>
      <div class="sx-elfs">${ELF_WAVE}${ELF_GIFT}</div>
      <div class="sx-hills"><svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 60 Q160 10 330 50 T660 40 T1000 50 L1000 120 L0 120 Z" fill="#fff"/><path d="M0 85 Q250 50 500 80 T1000 75 L1000 120 L0 120 Z" fill="#F3F8FD"/></svg></div>
    </div>
  </section>
  <div class="sx-wrap"><div class="sx-how">
    <div><b>📝</b><strong>1. Мэдээллээ бөглө</strong><span>Хүүхдийн нэр, нас, сонирхол эсвэл өөрийн захидлаа оруулна</span></div>
    <div><b>💳</b><strong>2. Төлбөрөө төл</strong><span>QPay эсвэл банкны аппаар ${money(PRICE)} / захидал</span></div>
    <div><b>🎁</b><strong>3. Захидал хүрнэ</strong><span>Сонгосон өдрөө гэр эсвэл сургууль, ангид нь хүргэнэ</span></div>
  </div></div>`;
}
function startSnow() {
  const box = $('sxSnow'); if (!box || box.childElementCount) return;
  const n = window.innerWidth < 640 ? 26 : 46;
  for (let i = 0; i < n; i++) { const f = document.createElement('span'); f.className = 'sx-flake'; f.textContent = Math.random() < .5 ? '❄' : '•';
    f.style.left = (Math.random() * 100) + '%'; f.style.fontSize = (8 + Math.random() * 14) + 'px'; f.style.opacity = .5 + Math.random() * .5;
    f.style.animationDuration = (7 + Math.random() * 9) + 's'; f.style.animationDelay = (-Math.random() * 14) + 's'; f.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px'); box.appendChild(f); }
}

/* ══════════ Маягт (1-р алхам) ══════════ */
function stepsHTML() {
  const L = ['Захидал үүсгэх', 'Хянах', 'Төлбөр', 'Баталгаажсан'];
  return `<div class="sx-steps" aria-label="Захиалгын алхам">${L.map((t, i) => `<div class="sx-step${S.step === i + 1 ? ' on' : S.step > i + 1 ? ' done' : ''}"${S.step === i + 1 ? ' aria-current="step"' : ''}><i>${S.step > i + 1 ? '✓' : i + 1}</i>${t}</div>`).join('')}</div>`;
}
const fld = (key, label, o) => { o = o || {}; const v = o.val != null ? o.val : '';
  const inp = o.area ? `<textarea id="${key}" data-k="${key}" placeholder="${esc(o.ph || '')}"${o.attrs || ''}>${esc(v)}</textarea>`
    : o.select ? `<select id="${key}" data-k="${key}">${o.select.map(([a, b]) => `<option value="${a}"${a === v ? ' selected' : ''}>${b}</option>`).join('')}</select>`
    : `<input id="${key}" data-k="${key}" type="${o.type || 'text'}" value="${esc(v)}" placeholder="${esc(o.ph || '')}"${o.attrs || ''}>`;
  return `<div class="sx-f${o.full ? ' full' : ''}"><label for="${key}">${label}${o.req ? ' <em>*</em>' : ''}</label>${inp}${o.help ? `<small>${o.help}</small>` : ''}<div class="sx-err" id="${key}E"></div></div>`; };

function kidHTML(k, i) {
  const n = S.kids.length;
  return `<div class="sx-card" id="kid${i}">
    <h3><span>🧒 ${n > 1 ? (i + 1) + '-р хүүхэд' : 'Хүүхдийн мэдээлэл'}</span>${n > 1 ? `<button class="sx-x" onclick="sxKidDel(${i})">✕ Хасах</button>` : ''}</h3>
    <div class="sx-grid g3">${fld(`k${i}.first`, 'Нэр', { req: 1, val: k.first, ph: 'Жишээ: Тэмүүлэн' })}${fld(`k${i}.age`, 'Нас', { req: 1, val: k.age, type: 'number', attrs: ' min="1" max="17" inputmode="numeric"' })}${fld(`k${i}.gender`, 'Хүйс', { req: 1, val: k.gender, select: [['', 'Сонгох…'], ['boy', 'Хүү'], ['girl', 'Охин']] })}</div>
    <div class="sx-grid" style="margin-top:12px">${fld(`k${i}.last`, 'Овог', { req: 1, val: k.last, ph: 'Жишээ: Батбаяр' })}</div>
    <div style="margin:16px 0 8px;font-weight:800;font-size:14px">Захидлаа хэрхэн бэлдэх вэ?</div>
    <div class="sx-seg" role="group" aria-label="Захидлын төрөл">
      <button type="button" aria-pressed="${k.mode === 'template'}" onclick="sxMode(${i},'template')"><span>🎅</span><div>Сантагаар бичүүлэх<small>Хүүхдийнхээ тухай товч бичнэ</small></div></button>
      <button type="button" aria-pressed="${k.mode === 'upload'}" onclick="sxMode(${i},'upload')"><span>📎</span><div>Өөрийн захидлаа оруулах<small>Зураг эсвэл PDF файл</small></div></button>
    </div>
    <div style="margin-top:14px">${k.mode === 'upload' ? uploadHTML(k, i) : tplFormHTML(k, i)}</div>
  </div>`;
}
function tplFormHTML(k, i) {
  return `<div style="font-weight:800;font-size:14px;margin-bottom:8px">Захидлын загвар</div>
    <div class="sx-tpls">${TPLS.map(t => `<button type="button" class="sx-tpl" aria-pressed="${k.tpl === t.id}" onclick="sxTpl(${i},'${t.id}')">${letterHTML({ ...k, mode: 'template', first: k.first || 'Тэмүүлэн' }, { tpl: t.id, mini: 1 })}${t.name}</button>`).join('')}</div>
    <div class="sx-grid" style="margin-top:14px">
      ${fld(`k${i}.acc`, 'Энэ жил юу амжуулсан бэ?', { area: 1, full: 1, attrs: ' maxlength="220"', val: k.acc, ph: 'Жишээ: дугуй унаж сурсан, математикийн олимпиадад шагнал авсан' })}
      ${fld(`k${i}.chal`, 'Юун дээр хичээж байна вэ?', { area: 1, attrs: ' maxlength="220"', val: k.chal, ph: 'Жишээ: өрөөгөө цэвэрхэн байлгах' })}
      ${fld(`k${i}.likes`, 'Юунд дуртай вэ?', { area: 1, attrs: ' maxlength="220"', val: k.likes, ph: 'Жишээ: үлэг гүрвэл, зураг зурах, хөл бөмбөг' })}
      ${fld(`k${i}.note`, 'Сантагаас хэлүүлэх нэмэлт үг', { area: 1, full: 1, attrs: ' maxlength="300"', val: k.note, ph: 'Заавал биш. Энд бичсэн үгийг захидалд яг байгаагаар нь оруулна.' })}
    </div>
    <div class="sx-row" style="margin-top:10px"><button type="button" class="sx-btn sx-btn-ghost" onclick="sxPreview(${i})">👀 Захидлыг урьдчилан харах</button><small style="color:var(--muted)">Мэдээлэл бага байсан ч Санта гоё захидал бичнэ.</small></div>`;
}
function uploadHTML(k, i) {
  const files = (k.files || []).map((f, j) => {
    const isImg = f.type && f.type.startsWith('image/'); const url = isImg ? (f._url || (f._url = URL.createObjectURL(f))) : '';
    return `<div class="sx-file">${isImg ? `<img src="${url}" alt="">` : '<span class="pdf">📄</span>'}<span>${esc(f.name.slice(0, 22))}</span><button type="button" aria-label="Устгах" onclick="sxFileDel(${i},${j})">✕</button></div>`; }).join('');
  return `<label class="sx-drop" id="drop${i}" for="file${i}"><div style="font-size:30px">📤</div><b>Файл сонгох</b> эсвэл энд чирж оруулна уу<br><small>Зураг (JPG, PNG) эсвэл PDF · ${MAX_FILES} хүртэл файл · тус бүр ${MAX_MB}MB хүртэл</small></label>
    <input type="file" id="file${i}" accept="image/*,application/pdf" multiple hidden onchange="sxFiles(${i},this.files);this.value=''">
    <div class="sx-err" id="k${i}.filesE"></div><div class="sx-files">${files}</div>
    <div class="sx-grid" style="margin-top:12px">${fld(`k${i}.note`, 'Нэмэлт тайлбар (заавал биш)', { area: 1, full: 1, val: k.note, ph: 'Жишээ: 2 дахь хуудсыг ар талд нь хэвлэх' })}</div>`;
}
function delivHTML() {
  const d = S.deliv, min = addDays(ubToday(), 1);
  return `<div class="sx-card"><h3><span>🏠 Захидал хүлээн авах газар</span></h3>
    <div class="sx-seg" role="group" aria-label="Хүргэх газар">
      <button type="button" aria-pressed="${d.type === 'home'}" onclick="sxDeliv('home')"><span>🏡</span><div>Гэрийн хаяг</div></button>
      <button type="button" aria-pressed="${d.type === 'school'}" onclick="sxDeliv('school')"><span>🏫</span><div>Сургууль, цэцэрлэг</div></button>
    </div>
    <div class="sx-grid" style="margin-top:14px">
      ${d.type === 'school' ? fld('d.school', 'Сургууль / цэцэрлэгийн нэр', { req: 1, val: d.school, ph: 'Жишээ: 1-р сургууль' }) + fld('d.cls', 'Анги, бүлэг, танхим', { req: 1, val: d.cls, ph: 'Жишээ: 3Б анги, 204 тоот' }) : ''}
      ${fld('d.address', d.type === 'school' ? 'Сургуулийн хаяг' : 'Гэрийн хаяг', { req: 1, area: 1, full: 1, val: d.address, ph: 'Дүүрэг, хороо, гудамж, байр, орц, тоот' })}
      ${fld('d.date', 'Хүлээн авах өдөр', { req: 1, type: 'date', val: d.date, attrs: ` min="${min}"` })}
      ${fld('d.time', 'Тохиромжтой цаг', { val: d.time, select: [['', 'Хамаагүй'], ['morning', 'Өглөө (09–12)'], ['day', 'Өдөр (12–17)'], ['evening', 'Орой (17–21)']] })}
      ${fld('d.note', 'Хүргэлтийн нэмэлт тайлбар', { area: 1, full: 1, val: d.note, ph: 'Жишээ: хүүхэдтээ мэдэгдэлгүйгээр багшид нь өгөх' })}
    </div></div>`;
}
function formHTML() {
  return `${stepsHTML()}
    <h2 class="sx-h2">Захиалагчийн мэдээлэл</h2>
    <div class="sx-card"><div class="sx-grid">
      ${fld('b.name', 'Таны нэр', { req: 1, val: S.buyer.name, ph: 'Захиалагчийн нэр' })}
      ${fld('b.phone', 'Утасны дугаар', { req: 1, type: 'tel', val: S.buyer.phone, ph: '8 оронтой дугаар', attrs: ' inputmode="tel" autocomplete="tel"' })}
      ${fld('b.email', 'Имэйл хаяг', { req: 1, type: 'email', val: S.buyer.email, ph: 'name@gmail.com', full: 1, attrs: ' autocomplete="email"' })}
    </div></div>
    <h2 class="sx-h2">Хүүхэд ба захидал</h2>
    ${S.kids.map(kidHTML).join('')}
    ${S.kids.length < MAX_KIDS ? '<button type="button" class="sx-add" onclick="sxKidAdd()">＋ Өөр хүүхэд нэмэх</button>' : ''}
    <h2 class="sx-h2">Хүргэлт</h2>
    ${delivHTML()}
    ${sumHTML('Дараах: Хянах →', 'sxNext()')}`;
}
function sumHTML(label, act, disabled) {
  const n = S.kids.length;
  return `<div class="sx-sum"><div class="t">${n} захидал × ${money(PRICE)} = <b>${money(n * PRICE)}</b><small>Нийт төлөх дүн</small></div>
    <div class="sx-row">${S.step === 2 ? '<button class="sx-btn sx-btn-ghost" onclick="sxBack()">← Засах</button>' : ''}<button class="sx-btn sx-btn-main" id="sxMainBtn" onclick="${act}"${disabled ? ' disabled' : ''}>${label}</button></div></div>`;
}

/* ══ Оролт → төлөв (дахин зурахгүй, фокус алдагдахгүй) ══ */
function onInput(e) {
  const k = e.target.dataset && e.target.dataset.k; if (!k) return;
  const v = e.target.value; e.target.classList.remove('bad'); const er = $(k + 'E'); if (er) er.textContent = '';
  if (k.startsWith('b.')) S.buyer[k.slice(2)] = v;
  else if (k.startsWith('d.')) S.deliv[k.slice(2)] = v;
  else { const m = k.match(/^k(\d+)\.(\w+)$/); if (m) S.kids[+m[1]][m[2]] = v; }
  if (/^k\d+\.first$/.test(k)) refreshTplThumbs(+k.match(/\d+/)[0]);
  saveDraft();
}
let _thT = null;
function refreshTplThumbs(i) { clearTimeout(_thT); _thT = setTimeout(() => { const card = $('kid' + i); if (!card) return; card.querySelectorAll('.sx-tpl').forEach((b, j) => { const t = TPLS[j]; b.innerHTML = letterHTML({ ...S.kids[i], mode: 'template', first: S.kids[i].first || 'Тэмүүлэн' }, { tpl: t.id, mini: 1 }) + t.name; }); }, 250); }

function render() {
  const f = $('sxFlow'); if (!f) return;
  if (S.step === 1) f.innerHTML = formHTML();
  else if (S.step === 2) f.innerHTML = reviewHTML();
  else if (S.step === 3) f.innerHTML = `${stepsHTML()}<h2 class="sx-h2">Төлбөр төлөх</h2><div class="sx-card" id="sxPay"><div class="sx-spin"></div><p style="text-align:center;color:var(--muted)">Захиалгыг бүртгэж, QR код үүсгэж байна…</p></div>`;
  else f.innerHTML = doneHTML();
  if (S.step === 1) S.kids.forEach((k, i) => bindDrop(i));
}
function bindDrop(i) {
  const d = $('drop' + i); if (!d) return;
  ['dragenter', 'dragover'].forEach(ev => d.addEventListener(ev, e => { e.preventDefault(); d.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => d.addEventListener(ev, e => { e.preventDefault(); d.classList.remove('over'); }));
  d.addEventListener('drop', e => sxFiles(i, e.dataTransfer.files));
}
function sxFiles(i, list) {
  const k = S.kids[i], er = $(`k${i}.filesE`); let msg = '';
  for (const f of Array.from(list || [])) {
    if (!(f.type.startsWith('image/') || f.type === 'application/pdf')) { msg = `«${f.name}» — зөвхөн зураг эсвэл PDF оруулна уу.`; continue; }
    if (f.size > MAX_MB * 1048576) { msg = `«${f.name}» ${MAX_MB}MB-аас том байна.`; continue; }
    if (k.files.length >= MAX_FILES) { msg = `Нэг захидалд ${MAX_FILES} хүртэл файл оруулна.`; break; }
    k.files.push(f);
  }
  render(); const e2 = $(`k${i}.filesE`); if (e2) e2.textContent = msg; if (msg) $('kid' + i)?.scrollIntoView({ block: 'nearest' });
}

/* ══ Шалгалт ══ */
function validate() {
  const errs = []; const mark = (key, msg) => { errs.push(key); const el = $(key); if (el) el.classList.add('bad'); const e = $(key + 'E'); if (e) e.textContent = msg; };
  document.querySelectorAll('.sx .bad').forEach(x => x.classList.remove('bad')); document.querySelectorAll('.sx-err').forEach(x => x.textContent = '');
  const b = S.buyer;
  if (!clean(b.name)) mark('b.name', 'Нэрээ бичнэ үү');
  if (!/^\+?\d{8,12}$/.test(String(b.phone).replace(/[\s-]/g, ''))) mark('b.phone', '8 оронтой утасны дугаар бичнэ үү');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(b.email).trim())) mark('b.email', 'Имэйл хаяг буруу байна');
  S.kids.forEach((k, i) => {
    if (!clean(k.first)) mark(`k${i}.first`, 'Нэрийг бичнэ үү');
    if (!clean(k.last)) mark(`k${i}.last`, 'Овгийг бичнэ үү');
    const a = parseInt(k.age, 10); if (!(a >= 1 && a <= 17)) mark(`k${i}.age`, '1–17');
    if (!k.gender) mark(`k${i}.gender`, 'Сонгоно уу');
    if (k.mode === 'upload' && !k.files.length) mark(`k${i}.files`, 'Захидлынхаа зураг эсвэл PDF-ийг оруулна уу');
  });
  const d = S.deliv;
  if (!clean(d.address) || clean(d.address).length < 8) mark('d.address', 'Хаягаа дэлгэрэнгүй бичнэ үү');
  if (d.type === 'school') { if (!clean(d.school)) mark('d.school', 'Сургуулийн нэрийг бичнэ үү'); if (!clean(d.cls)) mark('d.cls', 'Анги, бүлгийг бичнэ үү'); }
  if (!d.date || d.date < addDays(ubToday(), 1)) mark('d.date', 'Маргаашаас хойших өдөр сонгоно уу');
  if (errs.length) { const first = $(errs[0]) || $(errs[0] + 'E'); if (first) { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (first.focus) setTimeout(() => first.focus({ preventScroll: true }), 350); } C.notify('Улаанаар тэмдэглэсэн талбаруудыг бөглөнө үү', 3500); }
  return !errs.length;
}

/* ══════════ Хянах (2-р алхам) ══════════ */
function reviewHTML() {
  const b = S.buyer, d = S.deliv;
  const tm = { '': 'Хамаагүй', morning: 'Өглөө (09–12)', day: 'Өдөр (12–17)', evening: 'Орой (17–21)' }[d.time || ''];
  return `${stepsHTML()}<h2 class="sx-h2">Мэдээллээ шалгана уу</h2>
    <div class="sx-rev">
      <div class="sx-card"><h3><span>👤 Захиалагч</span><button class="sx-x" onclick="sxBack()">✎ Засах</button></h3>
        <dl class="sx-dl"><dt>Нэр</dt><dd>${esc(b.name)}</dd><dt>Утас</dt><dd>${esc(b.phone)}</dd><dt>Имэйл</dt><dd>${esc(b.email)}</dd></dl></div>
      <div class="sx-card"><h3><span>🏠 Хүргэлт</span><button class="sx-x" onclick="sxBack()">✎ Засах</button></h3>
        <dl class="sx-dl"><dt>Газар</dt><dd>${d.type === 'school' ? 'Сургууль, цэцэрлэг' : 'Гэрийн хаяг'}</dd>
        ${d.type === 'school' ? `<dt>Сургууль</dt><dd>${esc(d.school)}</dd><dt>Анги</dt><dd>${esc(d.cls)}</dd>` : ''}
        <dt>Хаяг</dt><dd>${esc(d.address)}</dd><dt>Өдөр</dt><dd>${esc(mnDate(d.date))}</dd><dt>Цаг</dt><dd>${esc(tm)}</dd>${d.note ? `<dt>Тайлбар</dt><dd>${esc(d.note)}</dd>` : ''}</dl></div>
    </div>
    ${S.kids.map((k, i) => `<div class="sx-card"><h3><span>✉️ ${esc(k.last)} ${esc(k.first)} · ${esc(k.age)} настай ${k.gender === 'girl' ? 'охин' : 'хүү'}</span><button class="sx-x" onclick="sxBack()">✎ Засах</button></h3>
      <div style="max-width:430px;margin:0 auto">${letterHTML(k, { date: d.date })}</div>
      <p style="text-align:center;color:var(--muted);font-size:13px;margin:8px 0 0">${k.mode === 'upload' ? `Таны оруулсан ${k.files.length} файлыг хэвлэж хүргэнэ.` : `«${(TPLS.find(t => t.id === k.tpl) || TPLS[0]).name}» загвар · Хэвлэмэл хувилбар ийм харагдана.`}</p></div>`).join('')}
    <label class="sx-check"><input type="checkbox" id="sxAgree" ${S.agree ? 'checked' : ''} onchange="sxAgree(this.checked)"> Дээрх мэдээлэл зөв бөгөөд захидлыг заасан өдөр, хаягт хүргүүлэхийг зөвшөөрч байна.</label>
    ${sumHTML('Төлбөр төлөх →', 'sxPay()', !S.agree)}`;
}

/* ══════════ Төлбөр (3-р алхам) ══════════ */
function rid(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return Array.from(a, x => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join(''); }
async function createOrder() {
  const id = 'sx_' + Date.now().toString(36) + '_' + rid(6);
  const no = 'S-' + ubToday().slice(5).replace('-', '') + '-' + rid(4).toUpperCase();
  const letters = [];
  for (let i = 0; i < S.kids.length; i++) {
    const k = S.kids[i], files = [];
    if (k.mode === 'upload') for (let j = 0; j < k.files.length; j++) {
      const f = k.files[j], safe = f.name.replace(/[^A-Za-z0-9._-]/g, '_').slice(-60) || ('file' + j);
      const path = `santa/${id}/${i}_${j}_${safe}`;
      await uploadBytes(sRef(C.fstorage, path), f, { contentType: f.type });
      files.push({ name: f.name.slice(0, 120), path, type: f.type, size: f.size });
    }
    letters.push({ last: clean(k.last), first: clean(k.first), age: parseInt(k.age, 10), gender: k.gender, mode: k.mode,
      tpl: k.mode === 'template' ? k.tpl : null, acc: k.mode === 'template' ? String(k.acc || '').trim().slice(0, 600) : '', chal: k.mode === 'template' ? String(k.chal || '').trim().slice(0, 600) : '',
      likes: k.mode === 'template' ? String(k.likes || '').trim().slice(0, 600) : '', note: String(k.note || '').trim().slice(0, 1000), files });
  }
  const u = C.user();
  const data = { orderNo: no, createdAt: Date.now(), status: 'pending',
    buyer: { name: clean(S.buyer.name).slice(0, 80), phone: String(S.buyer.phone).replace(/[\s-]/g, ''), email: String(S.buyer.email).trim().slice(0, 120) },
    letters, delivery: { type: S.deliv.type, address: String(S.deliv.address).trim().slice(0, 400), school: S.deliv.type === 'school' ? clean(S.deliv.school).slice(0, 120) : '', cls: S.deliv.type === 'school' ? clean(S.deliv.cls).slice(0, 80) : '', date: S.deliv.date, time: S.deliv.time || '', note: String(S.deliv.note || '').trim().slice(0, 400) },
    count: letters.length, amount: letters.length * PRICE, uid: u ? u.uid : null };
  await setDoc(doc(C.fsdb, 'santa_orders', id), data);
  S.orderId = id; S.orderNo = no;
}
async function sxPay() {
  if (!S.agree) return;
  S.step = 3; render(); window.scrollTo({ top: $('sxFlow').offsetTop - 70, behavior: 'smooth' });
  const box = $('sxPay');
  try { if (!S.orderId) await createOrder(); }
  catch (e) { console.error('[santa] order', e); box.innerHTML = `<div class="sx-msg bad">Захиалгыг бүртгэж чадсангүй. Интернэтээ шалгаад дахин оролдоно уу.<br><small>${esc(e.code || e.message || '')}</small></div><button class="sx-btn sx-btn-ghost" onclick="sxBack()">← Буцах</button> <button class="sx-btn sx-btn-main" onclick="sxPay()">Дахин оролдох</button>`; return; }
  let data = null;
  try {
    const r = await fetch(CREATE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: S.orderId }) });
    data = await r.json().catch(() => ({})); if (!r.ok || !data.success) throw new Error(data.error || ('HTTP ' + r.status));
  } catch (e) {
    console.error('[santa] invoice', e);
    box.innerHTML = `<div class="sx-msg bad">QR код үүсгэж чадсангүй (${esc(e.message)}).</div><p>Таны захиалга <b>${esc(S.orderNo)}</b> дугаартайгаар бүртгэгдсэн. Хэдэн минутын дараа «Дахин оролдох» дарна уу. Давтагдвал <a href="mailto:${CONTACT}">${CONTACT}</a> хаягаар захиалгын дугаараа илгээгээрэй.</p><button class="sx-btn sx-btn-main" onclick="sxPay()">Дахин оролдох</button>`; return;
  }
  if (data.paid) { onPaid(); return; }
  const mob = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  const banks = (data.urls || []).map(u => `<a class="sx-bank" href="${esc(u.link)}" rel="noopener">${u.logo ? `<img src="${esc(u.logo)}" alt="" loading="lazy">` : '🏦'}<span>${esc(u.description || u.name)}</span></a>`).join('');
  box.innerHTML = `<div class="sx-pay">
      <div class="sx-qr">${data.qr_image ? `<img src="data:image/png;base64,${data.qr_image}" alt="QPay QR код">` : ''}<div style="margin-top:8px;font-weight:800">QPay QR</div><small style="color:var(--muted)">Банкны аппаараа уншуулна уу</small></div>
      <div><div style="color:var(--muted);font-weight:700">Захиалга ${esc(S.orderNo)} · ${S.kids.length} захидал</div><div class="sx-big">${money(data.amount || S.kids.length * PRICE)}</div>
        <p style="margin:6px 0 12px">${mob ? 'Доорх банкны апп дээр дарж төлнө үү. Төлсний дараа энэ хуудас руу буцаж орно уу.' : 'Утасныхаа банкны аппаар QR кодыг уншуулж төлнө үү.'}</p>
        <div class="sx-banks" ${mob ? '' : 'style="display:none" id="sxBankList"'}>${banks}</div>${mob || !banks ? '' : '<button class="sx-x" onclick="this.previousElementSibling.style.display=\'grid\';this.remove()">Банкны апп-ын холбоос харах</button>'}
        <div id="sxPayMsg" class="sx-msg info" style="margin-top:14px">⏳ Төлбөрийг автоматаар шалгаж байна…</div>
        <button class="sx-btn sx-btn-green" onclick="sxCheck(true)">✓ Төлбөр шалгах</button></div></div>`;
  clearInterval(payTimer); let n = 0; payTimer = setInterval(() => { if (++n > 240 || S.step !== 3) { clearInterval(payTimer); return; } sxCheck(false); }, 5000);
}
async function sxCheck(manual) {
  if (!S.orderId) return;
  try {
    const r = await fetch(CHECK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: S.orderId }) });
    const d = await r.json().catch(() => ({}));
    if (d.paid) { onPaid(); return; }
    if (manual) { const m = $('sxPayMsg'); if (m) { m.className = 'sx-msg info'; m.textContent = 'Төлбөр хараахан орж ирээгүй байна. Төлсөн бол хэдэн секунд хүлээгээд дахин шалгана уу.'; } }
  } catch (e) { if (manual) { const m = $('sxPayMsg'); if (m) { m.className = 'sx-msg bad'; m.textContent = 'Шалгаж чадсангүй. Интернэтээ шалгана уу.'; } } }
}
function onPaid() { clearInterval(payTimer); S.step = 4; clearDraft(); render(); window.scrollTo({ top: $('sxFlow').offsetTop - 70, behavior: 'smooth' }); }
function doneHTML() {
  return `${stepsHTML()}<div class="sx-card sx-done"><div class="e">🎉🎅</div><h2 class="sx-h2" style="color:var(--red)">Баярлалаа! Захиалга баталгаажлаа</h2>
    <p>Захиалгын дугаар: <b>${esc(S.orderNo)}</b></p>
    <p>${S.kids.length} захидлыг <b>${esc(mnDate(S.deliv.date))}</b>-нд ${S.deliv.type === 'school' ? esc(S.deliv.school + ', ' + S.deliv.cls) : 'таны гэрийн хаяг'} руу хүргэнэ. Асуух зүйл гарвал <a href="mailto:${CONTACT}">${CONTACT}</a> хаягаар захиалгын дугаараа бичээрэй.</p>
    <button class="sx-btn sx-btn-main" onclick="sxNewOrder()">＋ Шинэ захиалга</button></div>`;
}

/* ══════════ Админ ══════════ */
async function sxAdmin() {
  if (!C.isAdmin()) return;
  const f = $('sxFlow'); f.innerHTML = `<h2 class="sx-h2">Захиалгууд</h2><div class="sx-spin"></div>`; f.scrollIntoView({ behavior: 'smooth' });
  try { const snap = await getDocs(query(collection(C.fsdb, 'santa_orders'), orderBy('createdAt', 'desc'))); admOrders = []; snap.forEach(d => admOrders.push({ id: d.id, ...d.data() })); }
  catch (e) { f.innerHTML = `<div class="sx-msg bad">Уншиж чадсангүй: ${esc(e.code || e.message)}. Firestore-ийн дүрмийг шинэчилсэн эсэхээ шалгана уу.</div>`; return; }
  admRender();
}
function admRender() {
  const f = $('sxFlow'); const cnt = s => admOrders.filter(o => s === 'all' || o.status === s).length;
  const list = admOrders.filter(o => admFilter === 'all' || o.status === admFilter);
  const paidSum = admOrders.filter(o => o.status !== 'pending' && o.status !== 'cancelled').reduce((a, o) => a + (o.amount || 0), 0);
  f.innerHTML = `<h2 class="sx-h2">Захиалгууд</h2>
    <div class="sx-note" style="margin-bottom:12px">Нийт ${admOrders.length} захиалга · Төлөгдсөн орлого <b>${money(paidSum)}</b></div>
    <div class="sx-adm-tools">${['paid', 'printed', 'delivered', 'pending', 'cancelled', 'all'].map(s => `<button aria-pressed="${admFilter === s}" onclick="sxAdmF('${s}')">${s === 'all' ? 'Бүгд' : STATUS[s]} (${cnt(s)})</button>`).join('')}
      <button onclick="sxCsv()">⬇ CSV (хүргэлтийн жагсаалт)</button><button onclick="sxAdmin()">↻ Шинэчлэх</button><button onclick="sxCloseAdm()">✕ Хаах</button></div>
    ${list.length ? list.map(admOrderHTML).join('') : '<p style="color:var(--muted)">Энэ төлөвт захиалга алга.</p>'}`;
}
function admOrderHTML(o) {
  const d = o.delivery || {}, b = o.buyer || {};
  return `<div class="sx-ord"><div class="sx-ord-h"><div><b>${esc(o.orderNo)}</b> <span class="sx-pill ${esc(o.status)}">${esc(STATUS[o.status] || o.status)}</span><br><small style="color:var(--muted)">${new Date(o.createdAt).toLocaleString('mn-MN')} · ${o.count} захидал · ${money(o.amount || 0)}</small></div>
    <select onchange="sxSetStatus('${o.id}',this.value)" aria-label="Төлөв">${Object.keys(STATUS).map(s => `<option value="${s}"${s === o.status ? ' selected' : ''}>${STATUS[s]}</option>`).join('')}</select></div>
    <div style="font-size:14px;margin-top:8px"><b>${esc(b.name)}</b> · <a href="tel:${esc(b.phone)}">${esc(b.phone)}</a> · <a href="mailto:${esc(b.email)}">${esc(b.email)}</a><br>
    🏠 ${d.type === 'school' ? esc(d.school) + ', ' + esc(d.cls) + ' — ' : ''}${esc(d.address)}<br>📅 <b>${esc(mnDate(d.date))}</b>${d.time ? ' · ' + esc(d.time) : ''}${d.note ? ' · ' + esc(d.note) : ''}</div>
    <ul>${(o.letters || []).map((l, i) => `<li><b>${esc(l.last)} ${esc(l.first)}</b>, ${esc(l.age)} нас, ${l.gender === 'girl' ? 'охин' : 'хүү'} — ${l.mode === 'upload' ? `өөрийн захидал: ${(l.files || []).map((f, j) => `<a href="#" onclick="sxOpenFile('${esc(f.path)}');return false">${esc(f.name)}</a>`).join(', ')}` : `загвар «${esc((TPLS.find(t => t.id === l.tpl) || TPLS[0]).name)}»`}${l.note ? ` <small>(${esc(l.note.slice(0, 80))})</small>` : ''}</li>`).join('')}</ul>
    <div class="sx-row" style="margin-top:8px"><button class="sx-btn sx-btn-ghost" style="padding:8px 14px;font-size:13px" onclick="sxPrint('${o.id}')">🖨 Захидал хэвлэх</button></div></div>`;
}
async function sxSetStatus(id, s) {
  try { await setDoc(doc(C.fsdb, 'santa_orders', id), { status: s, statusAt: Date.now() }, { merge: true }); const o = admOrders.find(x => x.id === id); if (o) o.status = s; C.notify('Төлөв шинэчлэгдлээ ✓'); admRender(); }
  catch (e) { C.notify('Алдаа: ' + (e.code || e.message)); }
}
async function sxOpenFile(path) { try { window.open(await getDownloadURL(sRef(C.fstorage, path)), '_blank', 'noopener'); } catch (e) { C.notify('Файлыг нээж чадсангүй: ' + (e.code || e.message)); } }
async function sxPrint(id) {
  const o = admOrders.find(x => x.id === id); if (!o) return;
  const w = window.open('', '_blank'); if (!w) { C.notify('Pop-up хаалттай байна. Зөвшөөрөөд дахин дарна уу.'); return; }
  const pages = [];
  for (const l of o.letters || []) {
    if (l.mode === 'upload') { for (const f of l.files || []) { try { const url = await getDownloadURL(sRef(C.fstorage, f.path)); pages.push(f.type.startsWith('image/') ? `<div class="pg"><img src="${url}" style="width:100%;height:100%;object-fit:contain"></div>` : `<div class="pg" style="display:flex;align-items:center;justify-content:center;font:20px Nunito">PDF файлыг тусад нь хэвлэнэ үү:&nbsp;<a href="${url}" target="_blank">${esc(f.name)}</a></div>`); } catch (e) { } } }
    else pages.push(`<div class="pg">${letterHTML({ ...l, mode: 'template' }, { tpl: l.tpl, date: o.delivery && o.delivery.date })}</div>`);
  }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(o.orderNo)}</title><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Lobster&family=Nunito:wght@400;800&display=swap" rel="stylesheet"><style>${SX_CSS}
    @page{size:A4;margin:0}body{margin:0;background:#888}.pg{width:210mm;height:297mm;margin:0 auto 10px;background:#fff;page-break-after:always;overflow:hidden}.pg .lt{width:210mm;height:297mm;aspect-ratio:auto;border-radius:0}
    @media print{body{background:#fff}.pg{margin:0}}</style></head><body>${pages.join('')}<script>document.fonts.ready.then(()=>setTimeout(()=>print(),400))<\/script></body></html>`);
  w.document.close();
}
function sxCsv() {
  const rows = [['Дугаар', 'Төлөв', 'Огноо', 'Захиалагч', 'Утас', 'Имэйл', 'Хүүхэд', 'Нас', 'Төрөл', 'Газар', 'Сургууль', 'Анги', 'Хаяг', 'Хүргэх өдөр', 'Цаг', 'Тайлбар', 'Дүн']];
  admOrders.filter(o => admFilter === 'all' || o.status === admFilter).forEach(o => (o.letters || []).forEach(l => rows.push([o.orderNo, STATUS[o.status] || o.status, new Date(o.createdAt).toISOString().slice(0, 10), o.buyer?.name, o.buyer?.phone, o.buyer?.email, `${l.last} ${l.first}`, l.age, l.mode === 'upload' ? 'Өөрийн' : 'Загвар:' + l.tpl, o.delivery?.type === 'school' ? 'Сургууль' : 'Гэр', o.delivery?.school, o.delivery?.cls, o.delivery?.address, o.delivery?.date, o.delivery?.time, o.delivery?.note, o.amount])));
  const csv = '﻿' + rows.map(r => r.map(v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = `santa-${admFilter}-${ubToday()}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ══════════ Глобал үйлдлүүд ══════════ */
Object.assign(window, {
  sxGoForm() { if (S.step > 3) S = fresh(); if (!$('sxFlow').querySelector('.sx-steps')) render(); $('sxFlow').scrollIntoView({ behavior: 'smooth' }); },
  sxKidAdd() { if (S.kids.length >= MAX_KIDS) return; S.kids.push(newKid()); saveDraft(); render(); setTimeout(() => $('kid' + (S.kids.length - 1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); },
  sxKidDel(i) { if (S.kids.length <= 1) return; if (!confirm('Энэ хүүхдийн захидлыг хасах уу?')) return; S.kids.splice(i, 1); saveDraft(); render(); },
  sxMode(i, m) { S.kids[i].mode = m; saveDraft(); render(); },
  sxTpl(i, t) { S.kids[i].tpl = t; saveDraft(); $('kid' + i).querySelectorAll('.sx-tpl').forEach((b, j) => b.setAttribute('aria-pressed', TPLS[j].id === t)); },
  sxDeliv(t) { S.deliv.type = t; saveDraft(); render(); $('d.address')?.closest('.sx-card')?.scrollIntoView({ block: 'nearest' }); },
  sxFiles, sxFileDel(i, j) { S.kids[i].files.splice(j, 1); render(); },
  sxPreview(i) {
    const m = document.createElement('div'); m.className = 'sx-modal'; m.innerHTML = `<div class="sx-modal-in" role="dialog" aria-modal="true" aria-label="Захидлын урьдчилсан харагдац"><button class="sx-modal-x" aria-label="Хаах">✕</button>${letterHTML(S.kids[i], { date: S.deliv.date })}</div>`;
    const close = () => { m.remove(); document.removeEventListener('keydown', onKey); }; const onKey = e => { if (e.key === 'Escape') close(); };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('.sx-modal-x')) close(); }); document.addEventListener('keydown', onKey); document.body.appendChild(m); m.querySelector('.sx-modal-x').focus();
  },
  sxNext() { if (!validate()) return; S.step = 2; S.agree = false; render(); window.scrollTo({ top: $('sxFlow').offsetTop - 70, behavior: 'smooth' }); },
  sxBack() { clearInterval(payTimer); S.step = 1; S.orderId = null; S.orderNo = null; render(); window.scrollTo({ top: $('sxFlow').offsetTop - 70, behavior: 'smooth' }); },
  sxAgree(v) { S.agree = v; const b = $('sxMainBtn'); if (b) b.disabled = !v; },
  sxPay, sxCheck, sxNewOrder() { S = fresh(); render(); $('sxFlow').scrollIntoView({ behavior: 'smooth' }); },
  sxAdmin, sxAdmF(s) { admFilter = s; admRender(); }, sxSetStatus, sxOpenFile, sxPrint, sxCsv, sxCloseAdm() { render(); }
});

/* ══════════ Холбох ══════════ */
export async function santaMount(el, ctx) {
  C = ctx;
  if (!document.getElementById('sxStyle')) { const st = document.createElement('style'); st.id = 'sxStyle'; st.textContent = SX_CSS; document.head.appendChild(st); }
  if (!document.getElementById('sxFonts')) { const l = document.createElement('link'); l.id = 'sxFonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Lobster&display=swap'; document.head.appendChild(l); }
  if (!S) S = loadDraft() || fresh();
  if (S.step === 3 && !S.orderId) S.step = 1;
  root = el; el.innerHTML = `<div class="sx">${heroHTML()}<div class="sx-wrap" id="sxFlow" style="scroll-margin-top:70px"></div></div>`;
  el.querySelector('.sx').addEventListener('input', onInput);
  el.querySelector('.sx').addEventListener('change', onInput);
  startSnow(); render();
}
