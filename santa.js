// Bolor Games — Хүслийн захиа (автоматаар нэгтгэсэн: santa/build.sh)
import { doc, setDoc, getDoc, getDocs, collection, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { ref as sRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";
// ══ Хүслийн захиа — SVG дүрслэлүүд (бүгд өөрсдийн зурсан, хөдөлгөөнийг CSS-ээр) ══
/* ── Чарга ба цаа бугууд (сүүдэр, гэрэлтэлттэй «3D» хэв маяг) ── */
const DEER = (x, y, sc, lead, dim) => `
<g transform="translate(${x},${y}) scale(${sc})"${dim ? ' filter="url(#fDim)"' : ''}>
  <g class="sx-lg sx-lg-b1"><path d="M30 62 Q22 78 14 88 L10 100" stroke="url(#gDeerLeg)" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="9" cy="102" rx="5" ry="3" fill="#2A1A0E"/></g>
  <g class="sx-lg sx-lg-f1"><path d="M84 62 Q96 74 106 76 L116 84" stroke="url(#gDeerLeg)" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="118" cy="85" rx="5" ry="3" fill="#2A1A0E"/></g>
  <path d="M22 44 Q8 38 6 26 Q16 30 24 38 Z" fill="#F4ECE0"/>
  <path d="M18 50 C18 30 44 26 64 30 C82 33 96 36 98 52 C100 68 80 74 58 74 C34 74 18 68 18 50 Z" fill="url(#gDeerBody)"/>
  <path d="M30 66 C46 76 74 76 90 64 C84 72 66 78 52 77 C42 76 34 72 30 66 Z" fill="#E9D2B0" opacity=".85"/>
  <path d="M30 38 C46 30 70 30 88 38" stroke="#C99A62" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
  <g class="sx-lg sx-lg-b2"><path d="M36 64 Q26 82 20 92 L18 104" stroke="url(#gDeerLeg2)" stroke-width="7.5" stroke-linecap="round" fill="none"/><ellipse cx="17" cy="106" rx="5.5" ry="3.2" fill="#1E1209"/></g>
  <g class="sx-lg sx-lg-f2"><path d="M80 64 Q92 80 102 84 L112 94" stroke="url(#gDeerLeg2)" stroke-width="7.5" stroke-linecap="round" fill="none"/><ellipse cx="114" cy="95" rx="5.5" ry="3.2" fill="#1E1209"/></g>
  <path d="M84 44 C92 30 100 20 108 12 L120 20 C112 30 104 44 98 56 Z" fill="url(#gDeerBody)"/>
  <path d="M94 48 C100 38 106 30 112 22" stroke="#F4ECE0" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <path d="M84 50 Q96 56 102 46" stroke="#B3122B" stroke-width="7" fill="none" stroke-linecap="round"/>
  <circle cx="92" cy="56" r="3.6" fill="url(#gGold)"/><circle cx="99" cy="52" r="3.6" fill="url(#gGold)"/><circle cx="86" cy="57" r="3.2" fill="url(#gGold)"/>
  <path d="M30 48 L58 46 L60 54 L30 56 Z" fill="#B3122B"/><path d="M30 48 L58 46" stroke="#FFD27A" stroke-width="1.2"/>
  <circle cx="44" cy="51" r="3" fill="url(#gGold)"/>
  <g class="sx-dhead">
    <path d="M104 6 C98 -6 92 -12 84 -14 M98 -4 C94 -10 90 -12 86 -20 M92 -10 L80 -8" stroke="url(#gAntler)" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <path d="M112 4 C114 -8 120 -16 128 -18 M118 -8 C124 -10 128 -8 134 -12 M116 -2 L124 -26" stroke="url(#gAntler)" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <ellipse cx="101" cy="8" rx="6" ry="3" fill="#8A5A30" transform="rotate(-35 101 8)"/>
    <path d="M102 10 C104 2 116 0 122 6 C128 10 136 12 138 18 C140 24 132 26 124 24 C116 24 106 22 102 10 Z" fill="url(#gDeerHead)"/>
    <ellipse cx="135" cy="20" rx="${lead ? 5 : 3.4}" ry="${lead ? 4.4 : 3}" fill="${lead ? 'url(#gNose)' : '#2A1A0E'}"${lead ? ' class="sx-nose"' : ''}/>
    ${lead ? '<circle cx="135" cy="20" r="11" fill="#FF3B3B" opacity=".22" class="sx-nose"/>' : ''}
    <ellipse cx="116" cy="10" rx="2.6" ry="2.8" fill="#1A1010"/><circle cx="116.8" cy="9" r=".9" fill="#fff"/>
    <path d="M112 7 Q116 5 120 7" stroke="#3A2414" stroke-width="1" fill="none"/>
  </g>
  <path d="M62 30 C70 34 78 34 84 30" stroke="#fff" stroke-width="1.4" opacity=".25" fill="none"/>
</g>`;

const SLEIGH = `
<g>
  <path d="M30 122 C12 122 12 140 30 140 L200 140 C228 140 244 122 240 100 C238 86 222 86 222 100 C222 110 234 112 236 102" stroke="url(#gGold)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M30 124 C18 125 18 137 30 137 L200 137 C224 137 238 122 236 103" stroke="#FFF6C8" stroke-width="1.4" fill="none" opacity=".8"/>
  <path d="M62 118 L58 140 M112 120 L112 140 M164 118 L170 140" stroke="url(#gGold)" stroke-width="5" stroke-linecap="round"/>
  <g class="sx-sack">
    <path d="M40 66 C26 40 44 18 66 20 C88 22 96 44 88 70 Z" fill="url(#gSack)"/>
    <path d="M52 26 C58 22 70 22 76 28" stroke="#5A3A1A" stroke-width="3" fill="none"/>
    <rect x="46" y="4" width="20" height="20" rx="3" fill="#2E86DE" transform="rotate(-12 56 14)"/><rect x="54" y="3" width="4" height="21" fill="#FFD166" transform="rotate(-12 56 14)"/>
    <rect x="66" y="0" width="18" height="22" rx="3" fill="#1F9A5D" transform="rotate(10 75 11)"/><rect x="73" y="0" width="4" height="22" fill="#FFD166" transform="rotate(10 75 11)"/>
    <path d="M75 0 q-6-8-10-2 q4 4 10 2 q6-8 10-2 q-4 4-10 2" fill="#FFD166" transform="rotate(10 75 11)"/>
    <rect x="34" y="16" width="16" height="16" rx="3" fill="#9B5DE5" transform="rotate(-24 42 24)"/>
  </g>
  <path d="M26 62 C16 36 34 22 50 34 C58 40 56 52 50 56 L60 104 L180 104 C206 104 222 88 220 70 C219 58 232 52 240 62 C250 78 238 124 192 126 L58 126 C38 126 28 112 26 62 Z" fill="url(#gSled)"/>
  <path d="M26 62 C16 36 34 22 50 34 C58 40 56 52 50 56" stroke="url(#gGold)" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M220 70 C219 58 232 52 240 62" stroke="url(#gGold)" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M58 106 L190 106" stroke="url(#gGold)" stroke-width="3.4"/>
  <path d="M70 116 c10-12 24-12 30 0 c6 12 22 12 30 0 c8-12 22-12 30 0" stroke="url(#gGold)" stroke-width="2.6" fill="none"/>
  <path d="M40 60 C38 44 44 38 50 40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45" fill="none"/>
  <path d="M70 110 C110 102 160 104 200 110" stroke="#fff" stroke-width="3" opacity=".25" fill="none" stroke-linecap="round"/>
  <g transform="translate(118,22)">
    <path d="M6 82 C0 52 10 34 34 32 C58 30 70 50 66 82 Z" fill="url(#gCoat)"/>
    <path d="M8 74 L64 74" stroke="#2A1A10" stroke-width="7"/><rect x="30" y="69" width="10" height="10" rx="2" fill="none" stroke="url(#gGold)" stroke-width="2.6"/>
    <path d="M34 34 L34 82" stroke="#fff" stroke-width="5" opacity=".95"/>
    <g class="sx-wave"><path d="M56 48 C72 46 84 50 96 54" stroke="url(#gCoat)" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="98" cy="55" r="6" fill="#2A1A10"/><path d="M84 46 L86 60" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M16 30 C16 10 52 10 52 30 C52 34 16 34 16 30 Z" fill="url(#gSkin)"/>
    <path d="M12 26 C10 46 24 58 34 60 C46 58 58 46 56 26 C50 32 42 34 34 32 C26 34 18 32 12 26 Z" fill="url(#gBeard)"/>
    <path d="M22 30 C28 26 34 30 34 30 C34 30 40 26 46 30" stroke="#F4F4F4" stroke-width="5" stroke-linecap="round" fill="none"/>
    <ellipse cx="34" cy="24" rx="4" ry="3.2" fill="#F08A7A"/>
    <path d="M24 18 q3-3 6 0 M38 18 q3-3 6 0" stroke="#2A1A10" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="22" cy="24" rx="3.4" ry="2.2" fill="#F4A3A3" opacity=".6"/><ellipse cx="46" cy="24" rx="3.4" ry="2.2" fill="#F4A3A3" opacity=".6"/>
    <path d="M14 12 C14 -6 34 -14 50 -8 C58 -4 62 6 56 14 Z" fill="url(#gCoat)"/>
    <path d="M50 -8 C40 -14 22 -12 12 -24" stroke="url(#gCoat)" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="10" cy="-26" r="7" fill="url(#gFur)"/>
    <rect x="10" y="8" width="50" height="9" rx="4.5" fill="url(#gFur)"/>
  </g>
  <circle id="sxEmit" cx="34" cy="140" r="1" fill="none"/>
</g>`;

const FLY_DEFS = `<defs>
  <linearGradient id="gSled" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5A68"/><stop offset=".35" stop-color="#D6142F"/><stop offset=".8" stop-color="#8E0B20"/><stop offset="1" stop-color="#5E0614"/></linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".45" stop-color="#F0C04A"/><stop offset="1" stop-color="#9C6A12"/></linearGradient>
  <radialGradient id="gCoat" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF4D5E"/><stop offset=".6" stop-color="#C8102E"/><stop offset="1" stop-color="#7E0C1F"/></radialGradient>
  <radialGradient id="gFur" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D9E2EA"/></radialGradient>
  <radialGradient id="gBeard" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#EEF2F6"/><stop offset="1" stop-color="#C9D3DC"/></radialGradient>
  <radialGradient id="gSkin" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFE0C8"/><stop offset="1" stop-color="#E9A988"/></radialGradient>
  <radialGradient id="gSack" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#C99160"/><stop offset=".6" stop-color="#8E5E30"/><stop offset="1" stop-color="#5A3A1A"/></radialGradient>
  <radialGradient id="gDeerBody" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#C98E55"/><stop offset=".55" stop-color="#8E5A2C"/><stop offset="1" stop-color="#4E3016"/></radialGradient>
  <radialGradient id="gDeerHead" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#D59C62"/><stop offset=".7" stop-color="#94602F"/><stop offset="1" stop-color="#5A381A"/></radialGradient>
  <linearGradient id="gDeerLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B4421"/><stop offset="1" stop-color="#3B2412"/></linearGradient>
  <linearGradient id="gDeerLeg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A663A"/><stop offset="1" stop-color="#4E3016"/></linearGradient>
  <linearGradient id="gAntler" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8A6A48"/><stop offset="1" stop-color="#F0DEC0"/></linearGradient>
  <radialGradient id="gNose" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#FFB3B3"/><stop offset=".4" stop-color="#FF2A2A"/><stop offset="1" stop-color="#A00000"/></radialGradient>
  <filter id="fDim"><feColorMatrix type="matrix" values=".72 0 0 0 0  0 .72 0 0 0  0 0 .78 0 0  0 0 0 1 0"/></filter>
</defs>`;

export const FLYER = `<svg class="sx-flyer" id="sxFlyer" viewBox="0 -40 720 190" aria-hidden="true">${FLY_DEFS}
  <g class="sx-team">
    <path d="M214 74 C260 70 300 66 330 62 M214 78 C300 80 420 70 470 64 M214 82 C340 92 520 76 610 66" stroke="#3B2412" stroke-width="1.6" fill="none"/>
    ${DEER(330, 6, .82, false, true)}${DEER(480, 0, .82, true, true)}
    ${DEER(300, 22, .9, false, false)}${DEER(450, 16, .9, false, false)}
    <circle id="sxEmit2" cx="560" cy="110" r="1" fill="none"/>
  </g>
  <g class="sx-sl">${SLEIGH}</g>
</svg>`;

export const MOON = `<svg class="sx-moon" viewBox="0 0 400 400" aria-hidden="true"><defs>
  <radialGradient id="mBase" cx=".62" cy=".38" r=".7"><stop offset="0" stop-color="#FBFFFF"/><stop offset=".45" stop-color="#DDF4F7"/><stop offset=".8" stop-color="#9FD3DE"/><stop offset="1" stop-color="#6CAABD"/></radialGradient>
  <radialGradient id="mShade" cx=".1" cy=".85" r=".75"><stop offset="0" stop-color="#0D2A48" stop-opacity=".95"/><stop offset=".55" stop-color="#16406A" stop-opacity=".55"/><stop offset="1" stop-color="#16406A" stop-opacity="0"/></radialGradient>
  <filter id="mTex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .48  0 0 0 0 .56  0 0 0 -2.4 1.45"/></filter>
  <filter id="mCr" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency=".09" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .62  0 0 0 0 .68  0 0 0 -3 1.2"/></filter>
  <clipPath id="mClip"><circle cx="200" cy="200" r="170"/></clipPath>
</defs>
<circle cx="200" cy="200" r="170" fill="url(#mBase)"/>
<g clip-path="url(#mClip)"><rect width="400" height="400" filter="url(#mTex)" opacity=".55"/><rect width="400" height="400" filter="url(#mCr)" opacity=".22"/>
<circle cx="150" cy="250" r="26" fill="#8DBFCC" opacity=".35"/><circle cx="255" cy="150" r="18" fill="#8DBFCC" opacity=".3"/><circle cx="230" cy="290" r="12" fill="#7FB3C2" opacity=".35"/>
<circle cx="200" cy="200" r="170" fill="url(#mShade)"/></g></svg>`;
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

/* ── Элфүүд (шинэчилсэн, сүүдэртэй) ── */
const ELF_DEFS = (p) => `<defs>
  <radialGradient id="${p}Sk" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#FFE6D2"/><stop offset=".75" stop-color="#F4BE9C"/><stop offset="1" stop-color="#DE9A78"/></radialGradient>
  <linearGradient id="${p}Tu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3DBE7A"/><stop offset=".55" stop-color="#1F8A53"/><stop offset="1" stop-color="#0F5A34"/></linearGradient>
  <linearGradient id="${p}Ht" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5A68"/><stop offset=".6" stop-color="#D0122E"/><stop offset="1" stop-color="#860A1E"/></linearGradient>
  <radialGradient id="${p}Fu" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#D5DEE7"/></radialGradient>
  <linearGradient id="${p}Go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".5" stop-color="#F0C04A"/><stop offset="1" stop-color="#A8731A"/></linearGradient>
  <pattern id="${p}St" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><rect width="8" height="4" fill="#D0122E"/></pattern>
</defs>`;
const ELF_HEAD = (p, tilt) => `<g transform="rotate(${tilt} 60 62)">
  <path d="M30 58 L12 44 Q16 60 32 68 Z" fill="url(#${p}Sk)"/><path d="M90 58 L108 44 Q104 60 88 68 Z" fill="url(#${p}Sk)"/>
  <path d="M30 56 L18 48 Q22 58 31 63 Z M90 56 L102 48 Q98 58 89 63 Z" fill="#F0A487" opacity=".6"/>
  <ellipse cx="60" cy="64" rx="29" ry="27" fill="url(#${p}Sk)"/>
  <path d="M36 50 C42 40 52 44 56 40 C60 46 72 40 84 50" fill="#8A4B22"/>
  <ellipse cx="49" cy="64" rx="5" ry="6" fill="#2A1A14"/><ellipse cx="71" cy="64" rx="5" ry="6" fill="#2A1A14"/>
  <circle cx="51" cy="61.5" r="1.9" fill="#fff"/><circle cx="73" cy="61.5" r="1.9" fill="#fff"/>
  <path d="M43 54 q6-4 11 0 M66 54 q6-4 11 0" stroke="#8A4B22" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <ellipse cx="40" cy="74" rx="6" ry="4" fill="#FF8C8C" opacity=".55"/><ellipse cx="80" cy="74" rx="6" ry="4" fill="#FF8C8C" opacity=".55"/>
  <circle cx="38" cy="72" r=".9" fill="#C77A5A"/><circle cx="42" cy="75" r=".9" fill="#C77A5A"/><circle cx="82" cy="72" r=".9" fill="#C77A5A"/>
  <ellipse cx="60" cy="71" rx="4" ry="3.2" fill="#F0A487"/>
  <path d="M50 79 Q60 89 70 79 Q60 84 50 79 Z" fill="#A8323A"/><path d="M54 82 Q60 86 66 82" stroke="#fff" stroke-width="1.6" fill="none"/>
  <path d="M30 46 C30 14 64 -6 96 4 C110 9 116 22 108 30 C102 22 92 20 88 28 C80 34 86 44 90 48 Z" fill="url(#${p}Ht)"/>
  <path d="M60 10 C74 4 92 6 100 14" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>
  <rect x="26" y="40" width="68" height="13" rx="6.5" fill="url(#${p}Fu)"/>
  <circle class="sx-bell" cx="108" cy="32" r="7" fill="url(#${p}Go)"/><path d="M104 34 L112 34" stroke="#8A5A10" stroke-width="1.4"/>
</g>`;
const ELF_BODY = (p) => `
  <ellipse cx="60" cy="190" rx="34" ry="6" fill="#0F2A44" opacity=".18"/>
  <rect x="44" y="140" width="11" height="40" rx="5" fill="url(#${p}St)"/><rect x="65" y="140" width="11" height="40" rx="5" fill="url(#${p}St)"/>
  <path d="M42 176 L58 176 Q60 186 50 188 L30 188 Q22 188 20 180 Q30 184 42 180 Z" fill="url(#${p}Tu)"/>
  <path d="M78 176 L62 176 Q60 186 70 188 L90 188 Q98 188 100 180 Q90 184 78 180 Z" fill="url(#${p}Tu)"/>
  <circle cx="20" cy="179" r="3.2" fill="url(#${p}Go)"/><circle cx="100" cy="179" r="3.2" fill="url(#${p}Go)"/>
  <path d="M34 98 C36 90 84 90 86 98 L94 146 L26 146 Z" fill="url(#${p}Tu)"/>
  <path d="M26 146 L33 136 L40 146 L47 136 L54 146 L61 136 L68 146 L75 136 L82 146 L89 136 L94 146 Z" fill="url(#${p}Go)"/>
  <rect x="30" y="118" width="60" height="8" rx="2" fill="#3A2416"/><rect x="54" y="116" width="12" height="12" rx="2" fill="none" stroke="url(#${p}Go)" stroke-width="2.6"/>
  <path d="M60 100 L60 116" stroke="#0F5A34" stroke-width="1.6" opacity=".5"/><circle cx="60" cy="106" r="1.8" fill="url(#${p}Go)"/>
  <path d="M36 96 Q42 104 48 96 Q54 104 60 96 Q66 104 72 96 Q78 104 84 96 Q72 88 60 90 Q48 88 36 96 Z" fill="#D0122E"/>`;

export const ELF_WAVE = `<svg class="sx-elf" viewBox="0 -4 124 196" aria-hidden="true">${ELF_DEFS('ea')}${ELF_BODY('ea')}
  <path d="M36 102 C24 112 22 126 28 136" stroke="url(#eaTu)" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="29" cy="139" r="7" fill="#D0122E"/>
  <g class="sx-elf-arm"><path d="M84 102 C96 94 102 82 102 70" stroke="url(#eaTu)" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="102" cy="65" r="7.5" fill="#D0122E"/></g>
  ${ELF_HEAD('ea', -4)}
</svg>`;

export const ELF_GIFT = `<svg class="sx-elf sx-elf2" viewBox="0 -4 124 196" aria-hidden="true">${ELF_DEFS('eb')}${ELF_BODY('eb')}
  <g class="sx-gift-up">
    <path d="M34 104 C28 112 30 122 36 126 M86 104 C92 112 90 122 84 126" stroke="url(#ebTu)" stroke-width="11" stroke-linecap="round" fill="none"/>
    <rect x="30" y="100" width="60" height="44" rx="4" fill="#F4ECD8"/><rect x="30" y="100" width="60" height="44" rx="4" fill="none" stroke="#D9C9A8" stroke-width="1.5"/>
    <path d="M30 102 L60 124 L90 102" stroke="#D9C9A8" stroke-width="2" fill="none"/>
    <circle cx="60" cy="124" r="7" fill="url(#ebGo)"/><path d="M57 121 q3 4 6 0" stroke="#8A5A10" stroke-width="1.4" fill="none"/>
    <text x="60" y="140" text-anchor="middle" font-family="Lobster,Georgia,serif" font-size="9" fill="#C8102E">Сантагаас</text>
    <circle cx="34" cy="128" r="6.5" fill="#D0122E"/><circle cx="86" cy="128" r="6.5" fill="#D0122E"/>
  </g>
  ${ELF_HEAD('eb', 4)}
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

/* ── Дугтуйн чимэглэл ── */
const perf = (id, w, h) => { let c = ''; for (let x = 0; x <= w; x += 7) c += `<circle cx="${x}" cy="0" r="2.4"/><circle cx="${x}" cy="${h}" r="2.4"/>`; for (let y = 0; y <= h; y += 7) c += `<circle cx="0" cy="${y}" r="2.4"/><circle cx="${w}" cy="${y}" r="2.4"/>`;
  return `<mask id="${id}"><rect width="${w}" height="${h}" fill="#fff"/><g fill="#000">${c}</g></mask>`; };
export const ENV_STAMP_TREE = `<svg class="env-st" viewBox="0 0 70 84" aria-hidden="true"><defs>${perf('pfA', 70, 84)}<linearGradient id="stA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E6B47"/><stop offset="1" stop-color="#0F4A30"/></linearGradient></defs>
<g mask="url(#pfA)"><rect width="70" height="84" fill="#FFFDF6"/><rect x="6" y="6" width="58" height="72" fill="url(#stA)"/>
<g fill="#fff" opacity=".85"><circle cx="14" cy="16" r="1.2"/><circle cx="55" cy="22" r="1"/><circle cx="20" cy="40" r=".9"/><circle cx="52" cy="46" r="1.2"/></g>
<path d="M35 14 L49 38 H42 L53 56 H17 L28 38 H21 Z" fill="#3FA36B"/><path d="M35 14 L49 38 H42 L53 56 H35 Z" fill="#2E8A57"/><rect x="31" y="56" width="8" height="7" fill="#7A4A2A"/>
<path d="M35 9 l2 4.3 4.6.5-3.5 3 1 4.5-4.1-2.4-4.1 2.4 1-4.5-3.5-3 4.6-.5z" fill="#FFD166"/>
<g><circle cx="29" cy="33" r="2" fill="#E53935"/><circle cx="41" cy="44" r="2" fill="#FFD166"/><circle cx="27" cy="50" r="2" fill="#2E86DE"/><circle cx="45" cy="52" r="2" fill="#E53935"/></g>
<text x="35" y="73" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="7" fill="#FFD166" letter-spacing=".6">ХОЙД ТУЙЛ</text>
<text x="10" y="15" font-family="Nunito,sans-serif" font-weight="800" font-size="7.5" fill="#fff">₮99</text></g></svg>`;
export const ENV_STAMP_GIFT = `<svg class="env-st env-st2" viewBox="0 0 70 84" aria-hidden="true"><defs>${perf('pfB', 70, 84)}<linearGradient id="stB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3263F"/><stop offset="1" stop-color="#9E0F26"/></linearGradient></defs>
<g mask="url(#pfB)"><rect width="70" height="84" fill="#FFFDF6"/><rect x="6" y="6" width="58" height="72" fill="url(#stB)"/>
<g stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"><path d="M28 64 V30 a8 8 0 0 1 16 0"/></g>
<g stroke="#E53935" stroke-width="4" stroke-dasharray="3 4" fill="none"><path d="M28 64 V30 a8 8 0 0 1 16 0"/></g>
<rect x="38" y="44" width="18" height="18" rx="2" fill="#FFD166"/><rect x="45.5" y="44" width="3" height="18" fill="#1F7A4D"/><rect x="38" y="51.5" width="18" height="3" fill="#1F7A4D"/>
<path d="M47 44 q-7-8-8 0 z M47 44 q7-8 8 0 z" fill="#1F7A4D"/>
<g fill="#fff" opacity=".9"><path d="M16 18 l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z"/><circle cx="54" cy="20" r="1.3"/><circle cx="18" cy="44" r="1"/></g>
<text x="35" y="73" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="7" fill="#fff" letter-spacing=".6">ШИНЭ ОН</text>
<text x="60" y="15" text-anchor="end" font-family="Nunito,sans-serif" font-weight="800" font-size="7.5" fill="#FFD166">2027</text></g></svg>`;
export const postmarkSVG = date => `<svg viewBox="0 0 230 90" aria-hidden="true"><defs><path id="pmc" d="M45 45 m-33 0 a33 33 0 1 1 66 0 a33 33 0 1 1 -66 0"/></defs>
<g fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="45" cy="45" r="41"/><circle cx="45" cy="45" r="27"/>
<path d="M92 22 q10-6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/><path d="M92 37 q10-6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/><path d="M92 52 q10-6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/><path d="M92 67 q10-6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/></g>
<text font-family="Nunito,sans-serif" font-weight="800" font-size="9.5" letter-spacing="1.4" fill="currentColor"><textPath href="#pmc">ХОЙД ТУЙЛ ✦ САНТАГИЙН ШУУДАН ✦</textPath></text>
<text x="45" y="43" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="currentColor">${date}</text><text x="45" y="56" text-anchor="middle" font-size="11" fill="currentColor">★</text></svg>`;
export const ENV_BOW = `<svg viewBox="0 0 120 110" aria-hidden="true"><defs><linearGradient id="bwA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F04A5E"/><stop offset=".55" stop-color="#C8102E"/><stop offset="1" stop-color="#7E0C1F"/></linearGradient><linearGradient id="bwB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3263F"/><stop offset="1" stop-color="#8E0D22"/></linearGradient></defs>
<path d="M56 56 L34 104 L44 100 L50 108 L60 60 Z" fill="url(#bwB)"/><path d="M64 56 L86 104 L76 100 L70 108 L60 60 Z" fill="url(#bwB)"/>
<path d="M60 52 C40 20 6 22 10 46 C13 66 42 64 60 56 Z" fill="url(#bwA)"/><path d="M60 52 C80 20 114 22 110 46 C107 66 78 64 60 56 Z" fill="url(#bwA)"/>
<path d="M58 52 C42 34 20 32 20 46 C24 56 44 56 58 54" fill="none" stroke="#FF8A96" stroke-width="2" opacity=".7"/><path d="M62 52 C78 34 100 32 100 46 C96 56 76 56 62 54" fill="none" stroke="#7E0C1F" stroke-width="2" opacity=".5"/>
<rect x="50" y="44" width="20" height="18" rx="7" fill="#B3122B"/><rect x="53" y="47" width="8" height="5" rx="2.5" fill="#FF8A96" opacity=".6"/></svg>`;
const PINE = `<g fill="none" stroke-linecap="round"><path d="M40 72 C46 56 52 42 62 28" stroke-width="2.6"/><path d="M46 60 l-9 -4 M48 54 l-9 -5 M51 48 l-8 -6 M54 42 l-7 -6 M57 37 l-6 -6 M48 58 l8 -1 M50 52 l8 -2 M53 46 l8 -2 M56 40 l7 -3 M59 34 l6 -3" stroke-width="1.8"/>
<path d="M44 74 C54 64 62 52 70 42" stroke-width="2.4"/><path d="M52 66 l7 -1 M56 60 l7 -2 M60 55 l6 -3 M63 50 l6 -3 M52 66 l-3 -7 M56 60 l-3 -7 M60 55 l-2 -7 M64 49 l-2 -6" stroke-width="1.6"/></g>`;
export const ENV_SEAL = `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
<radialGradient id="slG" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFE29A"/><stop offset=".4" stop-color="#E89B2E"/><stop offset=".8" stop-color="#B8650E"/><stop offset="1" stop-color="#8A4706"/></radialGradient>
<radialGradient id="slG2" cx=".6" cy=".65" r=".7"><stop offset="0" stop-color="#C9741A"/><stop offset="1" stop-color="#F2B24A"/></radialGradient></defs>
<path d="M50 3 C60 2 66 7 74 8 C86 11 93 22 95 34 C99 44 97 56 94 66 C91 80 80 92 66 95 C56 99 44 98 34 95 C20 92 9 82 5 68 C1 58 2 44 5 34 C8 20 18 8 32 5 C38 3 44 4 50 3 Z" fill="url(#slG)"/>
<circle cx="50" cy="50" r="34" fill="url(#slG2)"/>
<circle cx="50" cy="50" r="34" fill="none" stroke="#8A4706" stroke-width="2.4" opacity=".55"/><circle cx="50" cy="50" r="33" fill="none" stroke="#FFE6A8" stroke-width="1.2" opacity=".7" transform="translate(-.8 -.8)"/>
<g transform="translate(-2 -6) scale(1.02)" stroke="#7A3A02" opacity=".95">${PINE}</g><g transform="translate(-2.8 -6.8) scale(1.02)" stroke="#FFE6A8" opacity=".6">${PINE}</g>
<path d="M22 24 q8 -8 18 -6" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".45"/></svg>`;

export const ENV_BACK = `<div class="env env-back"><div class="env-bp">
  <svg class="env-flaps" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 100 L84 52 L0 4 Z" fill="#3E5F9A"/><path d="M200 100 L116 52 L200 4 Z" fill="#46689F"/>
    <path d="M0 100 L100 40 L200 100 Z" fill="#4E73AD"/>
    <path d="M0 0 L200 0 L104 60 Q100 63 96 60 Z" fill="#3A5A92"/>
    <path d="M0 0 L96 60 Q100 63 104 60 L200 0" stroke="#2A4476" stroke-width=".6" fill="none" opacity=".7"/>
  </svg>
  <div class="env-sheen"></div>
  <div class="env-bseal">${ENV_SEAL}</div>
</div></div>`;
// ══ Хүслийн захиа — загвар (бүх класс sx- / lt- угтвартай) ══
const SX_CSS = `
#santaScreen.screen.active{display:block;padding:60px 0 0!important;min-height:100vh;background:#FFFBF5;color:#2B2B35;font-family:Nunito,system-ui,sans-serif}
.sx{--red:#C8102E;--red2:#9E0F26;--green:#1F7A4D;--gold:#E8B23A;--ink:#2B2B35;--muted:#6B6B78;--paper:#FFFBF5;--card:#FFFFFF;--line:#EFE3D6;--soft:#FFF4E8;--ok:#1F7A4D;--bad:#C8102E;font-size:16px;line-height:1.5}
.sx *{box-sizing:border-box}
.sx button{font-family:inherit}
.sx h1,.sx h2,.sx h3{font-family:Lobster,Georgia,serif;font-weight:400;letter-spacing:.3px;margin:0}
/* ── Тайз ── */
.sx-hero{position:relative;overflow:hidden;min-height:560px;background:linear-gradient(180deg,#DDEEFF 0%,#EEF6FF 45%,#FFF6EC 100%);display:flex;flex-direction:column;align-items:center;text-align:center;padding:54px 16px 0}
.sx-hero{background:linear-gradient(180deg,#06162C 0%,#0B2747 38%,#164272 66%,#5A86B5 84%,#DCEBF8 100%);min-height:660px}
.sx-hero .sx-hero-badge{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.28);color:#FFD27A;backdrop-filter:blur(4px)}
.sx-hero h1{color:#fff!important;text-shadow:0 0 28px rgba(255,205,120,.55),0 3px 0 #9E0F26!important}
.sx-hero p.sx-lead{color:#E4EEF9!important;text-shadow:0 1px 2px rgba(4,16,34,.9),0 0 14px rgba(4,16,34,.85)}
.sx-hero p.sx-lead b{color:#FFD27A}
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
.sx-elf{height:150px;animation:sxHop 1.1s ease-in-out infinite alternate}
.sx-elf2{animation-delay:.55s}
.sx-elf-arm{transform-box:fill-box;transform-origin:0% 100%;animation:sxWave .5s ease-in-out infinite alternate}
.sx-gift-up{animation:sxLift 1.1s ease-in-out infinite alternate}
.sx-bell{animation:sxBlink 1.2s ease-in-out infinite}
.sx-gifts{height:70px}
.sx-snowman{height:120px;animation:sxSway 3s ease-in-out infinite alternate}
.sx-sky{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}
.sx-stars i{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:#fff;box-shadow:0 0 6px 1px rgba(255,255,255,.8);animation:sxTw 3s ease-in-out infinite}
.sx-moon-w{position:absolute;right:4%;top:48px;width:clamp(200px,33vw,440px);animation:sxMoon 9s ease-in-out infinite alternate}
.sx-moon{width:100%;display:block;filter:drop-shadow(0 0 30px rgba(190,235,255,.55)) drop-shadow(0 0 110px rgba(110,180,255,.45))}
#sxDust{position:absolute;inset:0;width:100%;height:100%;z-index:3}
.sx-flyer{position:absolute;left:0;top:0;width:clamp(300px,46vw,640px);transform-origin:30% 60%;z-index:2;will-change:transform;transform:translate(-120%,60%);filter:drop-shadow(0 8px 14px rgba(0,10,30,.45))}
.sx-team{animation:sxBob 1s ease-in-out infinite alternate}
.sx-sl{animation:sxBob 1s ease-in-out -.35s infinite alternate}
.sx-lg{transform-box:fill-box;transform-origin:50% 8%;animation:sxGal .36s ease-in-out infinite alternate}
.sx-lg-f1,.sx-lg-b2{animation-direction:alternate-reverse}
.sx-dhead{transform-box:fill-box;transform-origin:0% 100%;animation:sxNod .36s ease-in-out infinite alternate}
@keyframes sxGal{from{transform:rotate(-26deg)}to{transform:rotate(22deg)}}
@keyframes sxNod{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes sxTw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}
@keyframes sxMoon{from{transform:translateY(0)}to{transform:translateY(8px)}}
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
@media (prefers-reduced-motion:reduce){.sx *,.sx *::before{animation:none!important}}
@media (max-width:640px){.sx-hero{min-height:600px;padding-top:50px}.sx-scene{height:210px}.sx-trees .sx-tree:nth-child(n+4):not(:last-child){display:none}.sx-elf{height:112px}.sx-snowman{height:90px}.sx-gifts{height:52px}.sx-moon-w{width:46vw;right:-8vw;top:40px;opacity:.9}.sx-snowman,.sx-gifts{display:none}.sx-sum{padding:10px 12px;flex-wrap:nowrap}.sx-sum .t{font-size:14px}.sx-sum .t b{font-size:18px}.sx-sum .t small{display:none}.sx-sum .sx-btn{padding:12px 16px;font-size:14px}}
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
.sx-modal-in{background:#fff;border-radius:20px;max-width:640px;width:100%;padding:16px;position:relative;max-height:92vh;overflow:auto}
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
.lt-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:3cqw;margin-top:auto;padding-top:1.5cqw}
.lt-foot .lt-sign{margin-top:0}
.lt-stamp{flex:none;width:17cqw;height:17cqw;color:#C8102E;opacity:.5;transform:rotate(-14deg);margin:0 0 -1cqw -1cqw}
.lt-sample{position:absolute;left:-12cqw;right:-12cqw;top:42%;transform:rotate(-18deg);text-align:center;background:rgba(200,16,46,.86);color:#fff;font:800 3.4cqw Nunito,sans-serif;letter-spacing:.5cqw;padding:1.6cqw 0;box-shadow:0 1cqw 3cqw rgba(0,0,0,.2)}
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
/* ── Дугтуй (env-) ── */
.env{container-type:inline-size;position:relative;width:100%;aspect-ratio:2/1;border-radius:6px;overflow:hidden;box-shadow:0 10px 30px rgba(60,30,20,.18),0 2px 6px rgba(60,30,20,.12)}
.env-p{position:absolute;inset:0;background:#FFFCF4 radial-gradient(circle at 70% 30%,#FFFFFF 0,#FBF4E6 80%);font-family:Nunito,sans-serif;color:#3A2A20}
.env-air{position:absolute;inset:0;padding:1.6cqw;background:repeating-linear-gradient(-45deg,#C8102E 0 2.4cqw,#FFFCF4 2.4cqw 3.6cqw,#1F7A4D 3.6cqw 6cqw,#FFFCF4 6cqw 7.2cqw);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.env-from{position:absolute;left:22cqw;top:6cqw;font-size:1.7cqw;line-height:1.35;color:#6A5A50}
.env-from small{display:block;font-size:1.4cqw;text-transform:uppercase;letter-spacing:.2cqw}
.env-from span{display:block}
.env-from b{display:block;font-family:Lobster,Georgia,serif;font-weight:400;font-size:3cqw;color:#C8102E;line-height:1.1}
.env-par{display:inline-block;margin-top:1.2cqw;font-style:normal;font-weight:800;font-size:1.5cqw;letter-spacing:.2cqw;color:#24508F;border:.25cqw solid #24508F;border-radius:.6cqw;padding:.4cqw 1cqw;transform:rotate(-2deg)}
.env-stamps{position:absolute;right:5cqw;top:5cqw;display:flex;gap:1.2cqw}
.env-st{width:9.6cqw;height:11.5cqw;filter:drop-shadow(0 .3cqw .4cqw rgba(0,0,0,.25));transform:rotate(3deg)}
.env-st2{transform:rotate(-4deg) translateY(.8cqw)}
.env-post{position:absolute;right:8cqw;top:10cqw;width:27cqw;color:#24345F;opacity:.62;transform:rotate(-9deg);mix-blend-mode:multiply;pointer-events:none}
.env-post svg{width:100%;display:block}
.env-to{position:absolute;left:44cqw;right:7cqw;top:27cqw;font-size:2.3cqw;line-height:1.35;color:#4A3A30}
.env-to small{display:block;font-size:1.5cqw;text-transform:uppercase;letter-spacing:.25cqw;color:#9A8A80;border-bottom:.2cqw solid #E7DCCB;padding-bottom:.6cqw;margin-bottom:.8cqw}
.env-to b{display:block;font-family:Lobster,Georgia,serif;font-weight:400;font-size:5cqw;color:#C8102E;line-height:1.15}
.env-to span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-family:Caveat,cursive;font-size:3.2cqw;line-height:1.15;color:#3A2A20}
.env-ribbon{position:absolute;top:0;bottom:0;left:12cqw;width:5.2cqw;background:linear-gradient(90deg,#8E0D22 0,#D3263F 18%,#F04A5E 40%,#C8102E 62%,#8E0D22 100%);box-shadow:.4cqw 0 .8cqw rgba(0,0,0,.18)}
.env-ribbon::after{content:'';position:absolute;inset:0 1cqw;border-left:.25cqw dashed rgba(255,210,120,.65);border-right:.25cqw dashed rgba(255,210,120,.65)}
.env-bow{position:absolute;left:5.2cqw;top:13cqw;width:19cqw;filter:drop-shadow(0 .5cqw .8cqw rgba(0,0,0,.25));transform:rotate(-6deg)}
.env-bow svg,.env-seal svg,.env-holly svg{width:100%;display:block}
.env-seal{position:absolute;left:8.5cqw;bottom:5cqw;width:12cqw;transform:rotate(-12deg);filter:drop-shadow(0 .5cqw .6cqw rgba(0,0,0,.3))}
.env-holly{position:absolute;right:3.6cqw;bottom:3.4cqw;width:11cqw;transform:rotate(-14deg)}
.env-tilt{transform:rotate(-3deg)}
/* ── Тайзны шинэ хэсгүүд ── */
.sx-show{display:grid;grid-template-columns:1.25fr 1fr;gap:28px;align-items:center;margin:34px auto 10px}
.sx-show-env{padding:10px}
.sx-show-txt h2{font-size:clamp(24px,3.4vw,32px);color:var(--red)}
.sx-show-txt p{margin:8px 0;color:var(--muted)}
.sx-show-txt ul{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.sx-show-txt li{background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:9px 12px;font-size:15px}
.sx-live{display:flex;gap:18px;align-items:center;margin:26px auto 8px;padding:20px 22px;border-radius:22px;background:linear-gradient(135deg,#FFF1F3,#FFF8EC);border:2px solid #F6C6CE}
.sx-live-ic{font-size:64px;line-height:1;animation:sxBob2 3s ease-in-out infinite}
.sx-live h2{color:var(--red);font-size:clamp(24px,3.4vw,32px)}
.sx-live p{margin:6px 0 12px;color:#4A4A58}
@keyframes sxBob2{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}
.sx-rv-pair{display:grid;grid-template-columns:1fr 1.25fr;gap:18px;align-items:center;max-width:820px;margin:0 auto}
.sx-live-src{background:#FFF8EC;border:1px solid #F3E2C6;border-radius:10px;padding:8px 10px;font-size:13px;margin-top:6px;white-space:pre-wrap}
.sx-live-ed{max-width:980px}
.sx-live-grid{display:grid;grid-template-columns:1fr 340px;gap:14px;align-items:start}
.sx-live-grid textarea{width:100%;min-height:420px;border:1.5px solid #E4DCD3;border-radius:12px;padding:10px;font:15px/1.5 Nunito,sans-serif;resize:vertical}
@media (max-width:760px){.sx-show,.sx-rv-pair,.sx-live-grid{grid-template-columns:1fr}.sx-live{flex-direction:column;text-align:center}}
/* ── Тоолуур (шөнийн хувилбар) ── */
.ny-cd.ny-dark{position:relative;z-index:4;margin-top:22px}
.ny-dark .ny-t{color:#FFD27A}
.ny-dark .ny-u b{background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05));color:#fff;border:1px solid rgba(255,255,255,.25);box-shadow:0 8px 24px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.3);text-shadow:0 0 18px rgba(255,210,120,.6);backdrop-filter:blur(6px)}
.ny-dark .ny-u span{color:#BFD5EC}
.ny-dark .ny-c{color:#FFD27A}
.ny-dark .ny-hny{color:#FFD27A}
/* ── Дугтуйн ар тал ── */
.env-back{aspect-ratio:2/1}
.env-bp{position:absolute;inset:0;background:linear-gradient(135deg,#5279B4,#3B5B94 55%,#4A6EA9)}
.env-flaps{position:absolute;inset:0;width:100%;height:100%;display:block}
.env-sheen{position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='1'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.6 -.85'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E"),linear-gradient(120deg,transparent 30%,rgba(255,255,255,.18) 48%,transparent 62%);mix-blend-mode:screen;opacity:.75}
.env-bseal{position:absolute;left:50%;top:60%;width:15cqw;transform:translate(-50%,-50%) rotate(-10deg);filter:drop-shadow(0 .6cqw .8cqw rgba(0,0,0,.35))}
.env-bseal svg{width:100%;display:block}
.sx-env-stack{position:relative}
.sx-env-b{width:68%;margin-left:30%;transform:rotate(6deg)}
.sx-env-f{position:relative;z-index:1;width:86%;margin-top:-7%;transform:rotate(-3deg)}
/* ── Багцууд ── */
.sx-pkgs{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:10px 0 18px;align-items:stretch}
.sx-pkg{position:relative;display:flex;flex-direction:column;background:#fff;border:2px solid #F3D3D8;border-radius:22px;padding:24px 22px 20px;box-shadow:0 8px 26px rgba(120,60,40,.07);transition:border-color .2s,box-shadow .2s,transform .2s}
.sx-pkg:hover{transform:translateY(-3px);box-shadow:0 14px 34px rgba(120,60,40,.12)}
.sx-pkg.on{border-color:#1F9A5D;box-shadow:0 0 0 4px rgba(31,154,93,.14),0 12px 30px rgba(31,122,77,.14)}
.sx-pkg-v{background:linear-gradient(180deg,#FFF7EE 0%,#fff 46%);border-color:#F0C27A}
.sx-pkg-badge{position:absolute;top:-13px;left:50%;transform:translateX(-50%);white-space:nowrap;background:linear-gradient(135deg,#E8A317,#C8102E);color:#fff;font-weight:900;font-size:12px;letter-spacing:.6px;padding:6px 14px;border-radius:999px;box-shadow:0 4px 12px rgba(200,16,46,.3)}
.sx-pkg-ic{font-size:46px;line-height:1;text-align:center}
.sx-pkg h3{margin:10px 0 4px;text-align:center;font-family:Lobster,Georgia,serif;font-weight:400;font-size:26px;color:var(--red)}
.sx-pkg-pr{text-align:center;font-size:34px;font-weight:900;color:#2A2A35;line-height:1.1}
.sx-pkg>small{display:block;text-align:center;color:var(--muted);font-size:13px;margin-bottom:12px}
.sx-pkg ul{list-style:none;padding:0;margin:0 0 16px;display:grid;gap:8px;flex:1}
.sx-pkg li{font-size:14.5px;font-weight:700;color:#2F5E46;padding:8px 10px;border-radius:10px;background:#F1FAF5}
.sx-pkg li.off{color:#A9A3A0;background:#F7F5F3;font-weight:600;text-decoration:line-through;text-decoration-color:rgba(0,0,0,.18)}
.sx-pkg .sx-btn{width:100%;justify-content:center}
.sx-rv-pkg{display:flex;align-items:center;gap:14px;padding:14px 18px}
.sx-rv-pkg>span{font-size:34px}.sx-rv-pkg>div{flex:1}.sx-rv-pkg small{display:block;color:var(--muted);font-weight:700}.sx-rv-pkg b{font-size:18px;color:var(--red)}
.sx-mem{display:flex;gap:12px;align-items:center;background:#FFF8E6;border:1.5px dashed #E8B23A;border-radius:14px;padding:12px 16px;margin:0 0 16px;font-size:14px;color:#6A4A10}
.sx-mem.on{background:#EAF8F0;border:1.5px solid #8FD3AE;color:#1F6B45}
.sx-sum s{color:#A9A3A0;font-weight:700;margin-right:4px}
.sx-pill.visit{background:#FFE9D6;color:#B0400A}
.sx-ord-v{border-left:4px solid #E8A317}
@media (max-width:700px){.sx-pkgs{grid-template-columns:1fr;gap:26px}}
/* ── Айлчлалын календар ── */
.sx-cal{background:#fff;border:1.5px solid #F0E2D0;border-radius:16px;padding:14px;margin-top:4px}
.sx-cal-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.sx-cal-h b{font-size:17px}
.sx-cal-g{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
.sx-cal-g em{font-style:normal;text-align:center;font-size:12px;font-weight:800;color:var(--muted);padding-bottom:2px}
.sx-cd{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:54px;border-radius:12px;border:1.5px solid transparent;background:#F6F3EF;cursor:pointer;font:inherit;padding:4px 2px;transition:transform .12s}
.sx-cd b{font-size:16px}.sx-cd i{font-style:normal;font-size:10.5px;font-weight:800;margin-top:2px}
.sx-cd.ok{background:#E6F6EC;color:#1F6B45}.sx-cd.few{background:#FFF3D6;color:#8A6312}.sx-cd.full{background:#FBE7EA;color:#B3122B;cursor:not-allowed;opacity:.8}
.sx-cd.off{background:transparent;color:#C9C2BC;cursor:default}.sx-cd.off b{font-weight:600}
.sx-cd:not(.off):not(.full):hover{transform:translateY(-2px)}
.sx-cd.sel{border-color:var(--red);box-shadow:0 0 0 3px rgba(200,16,46,.15)}
.sx-cal-l{display:flex;gap:14px;justify-content:center;margin:10px 0 2px;font-size:12px;font-weight:700;color:var(--muted)}
.sx-cal-l span::before{content:'';display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.sx-cal-l .ok::before{background:#BDE8CD}.sx-cal-l .few::before{background:#FBE0A0}.sx-cal-l .full::before{background:#F3B8C1}
.sx-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;padding-top:12px;border-top:1.5px dashed #F0E2D0}
.sx-slots-h{grid-column:1/-1;font-weight:800}.sx-slots-h small{color:var(--muted);font-weight:600}
.sx-slots-hint{text-align:center;color:var(--muted);margin:12px 0 0}
.sx-slot{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border-radius:12px;border:1.5px solid #BDE8CD;background:#F1FAF5;cursor:pointer;font:inherit;color:#1F6B45}
.sx-slot b{font-size:15px}.sx-slot small{font-size:11.5px;font-weight:700}
.sx-slot.sel{background:#1F9A5D;border-color:#1F9A5D;color:#fff}
.sx-slot.full{background:#F7F5F3;border-color:#EEE;color:#B5ADA8;cursor:not-allowed;text-decoration:line-through}
@media (max-width:560px){.sx-slots{grid-template-columns:repeat(2,1fr)}.sx-cd{min-height:48px}.sx-cd i{font-size:9.5px}}
/* ── Админ хуваарь ── */
.sx-sched{overflow:auto;border:1.5px solid #F0E2D0;border-radius:14px;background:#fff}
.sx-sched table{border-collapse:collapse;width:100%;min-width:760px;font-size:13px}
.sx-sched th,.sx-sched td{border-bottom:1px solid #F3EAE0;padding:6px;text-align:center;vertical-align:top}
.sx-sched thead th{position:sticky;top:0;background:#FFF8EC;font-size:12px}
.sx-sched tbody th{text-align:left;white-space:nowrap}.sx-sched tbody th small{display:block;color:var(--muted);font-weight:600}
.sx-sched td.part{background:#FFF8E6}.sx-sched td.full{background:#FDECEF}
.sx-sched tr.closed td,.sx-sched tr.closed th{opacity:.4}
.sx-sc-n{font-size:15px}.sx-sc-n i{font-style:normal;color:#B0400A;font-size:12px}
.sx-sc-b{display:flex;gap:4px;justify-content:center;margin-top:4px}
.sx-sc-b button{width:28px;height:26px;border-radius:8px;border:1px solid #E4DCD3;background:#fff;font-weight:900;cursor:pointer}
.sx-sc-b button:last-child{background:#E6F6EC;border-color:#BDE8CD;color:#1F6B45}
.sx-sc-w{margin-top:4px;text-align:left}.sx-sc-w span{display:block;font-size:10.5px;background:#FFE9D6;color:#7A3A0A;border-radius:6px;padding:2px 4px;margin-top:2px}
.sx-modal{--red:#C8102E;--green:#1F7A4D;--muted:#7A6A60;color:#2A2A35}
.sx-live-src{color:#4A3A20}
`;
// ══ Хүслийн захиа — үндсэн логик ══

const PRICE = 9900;                 // 1 захидлын үнэ (₮). Сервер талд ч мөн адил тооцно.
const VISIT_PRICE = 129900;          // «Санта өвөө айлчилна» багц (1 захидал багтсан). Нэмэлт хүүхэд бүрд +PRICE
const MEMBER_OFF = 0.5;             // Идэвхтэй гишүүнд: «Захидал» багцад 50% хөнгөлөлт (сервер давхар шалгана)
const PKGS = { letter: 'Захидал хүргэлт', visit: 'Санта өвөө айлчилна' };
const SLOTS = ['10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00', '20:00–22:00']; // Санта айлчлал = 2 цаг (сервертэй ИЖИЛ байх ёстой)
const DEFAULT_CAP = 1;              // Нэг цагт хэдэн Санта (админ өдөр, цаг тус бүрд нэмж/хасна)
const SEASON_END = '2027-01-10';    // Айлчлал авах сүүлийн өдөр
const VISIT_LEAD = 2;               // Хэдэн хоногийн өмнө захиалах
const listPrice = (pkg, n) => pkg === 'visit' ? VISIT_PRICE + (n - 1) * PRICE : n * PRICE;
const payPrice = (pkg, n, member) => pkg === 'letter' && member ? Math.round(listPrice(pkg, n) * (1 - MEMBER_OFF)) : listPrice(pkg, n);
const MAX_KIDS = 10, MAX_FILES = 3, MAX_MB = 10;
const PAY_URL = 'https://santapay-246162362500.us-central1.run.app'; // Cloud Run функц: santaPay
const CONTACT = 'bolorgames@gmail.com';
const DRAFT_KEY = 'sx_draft_v1';
const MODE_NAME = { template: 'Загвараар', live: 'Амьд Санта', upload: 'Өөрийн захидал' };
const TPLS = [
  { id: 'classic', name: 'Сонгодог' },
  { id: 'snow', name: 'Цасан ширхэг' },
  { id: 'gold', name: 'Алтан од' },
  { id: 'elf', name: 'Элфийн захидал' }
];
const STATUS = { pending: 'Төлөгдөөгүй', paid: 'Төлсөн', printed: 'Хэвлэсэн', delivered: 'Хүргэсэн', cancelled: 'Цуцалсан' };

let C = null, root = null, S = null, payTimer = null, admOrders = [], admFilter = 'paid', MEMBER = null; // MEMBER: null=тодорхойгүй, false, true
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = n => '₮' + Number(n).toLocaleString('en-US');
const newKid = () => ({ last: '', first: '', age: '', gender: '', mode: 'template', tpl: 'classic', acc: '', chal: '', likes: '', about: '', note: '', files: [], custom: '' });
const fresh = () => ({ step: 1, buyer: { name: '', phone: '', email: '' }, kids: [newKid()], deliv: { type: 'home', address: '', school: '', cls: '', date: '', time: '', slot: '', gift: '', giftNote: '', note: '' }, pkg: 'letter', agree: false, orderId: null, orderNo: null });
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
  if (k.custom && String(k.custom).trim()) {           // Амьд Сантагийн бичсэн/зассан эх
    const parts = String(k.custom).trim().split(/\n\s*\n|\n/).map(x => x.trim()).filter(Boolean);
    const g = /^хайрт|минь ээ,?$/i.test(parts[0] || '') ? parts.shift() : `Хайрт ${name} минь ээ,`;
    return { greet: g, P: parts };
  }
  const P = [];
  P.push('Хойд туйлаас халуун мэнд хүргэе! Би бол Санта Клаус буюу Өвлийн өвгөн байна.' + (age ? ` Чи энэ жил ${age} настай болж, бүр томорсон гэж элфүүд маань надад дуулгасан.` : ' Элфүүд маань энэ жил чамайг ямар сайн хүүхэд байсныг надад байнга дуулгадаг.'));
  if (acc) P.push(`Энэ жил чиний гаргасан амжилтыг би сонссон: ${lc1(acc)}. Би чамаар маш их бахархаж байна шүү!`);
  if (chal) P.push(`Чи бас нэг зүйл дээр шаргуу хичээж байгааг би мэднэ: ${lc1(chal)}. Битгий шантар, чи заавал чадна гэдэгт би итгэж байна.`);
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
    <div class="lt-foot">${STAMP}<div class="lt-sign">Чамайг үргэлж санаж явдаг,<b>Санта Клаус</b></div></div>
  </div>${o.sample ? '<div class="lt-sample">ЖИШЭЭ · Амьд Санта өөрөө бичнэ</div>' : ''}</div></div>`;
}

/* ══════════ Дугтуй ══════════ */
function envHTML(k, d, o) {
  o = o || {}; d = d || {};
  const nm = (clean(k.last) ? clean(k.last).charAt(0) + '. ' : '') + (clean(k.first) || 'Тэмүүлэн');
  const where = d.type === 'school' ? [clean(d.school), clean(d.cls)].filter(Boolean).join(', ') : '';
  const addr = clean(d.address) || 'Улаанбаатар хот';
  const dt = d.date ? d.date.split('-') : null;
  return `<div class="env${o.tilt ? ' env-tilt' : ''}"><div class="env-p">
    <div class="env-air"></div>
    <div class="env-from"><small>Илгээгч:</small><b>Санта Клаус</b><span>Хойд туйл, Өвлийн өвгөний өргөө<br>Цаа бугын гудамж, 1 тоот</span><i class="env-par">✈ ЦАА БУГААР ШУУДАН</i></div>
    <div class="env-stamps">${ENV_STAMP_TREE}${ENV_STAMP_GIFT}</div>
    <div class="env-post">${postmarkSVG(dt ? `${+dt[2]}.${+dt[1]}.${dt[0]}` : '24.12.2026')}</div>
    <div class="env-to"><small>Хүлээн авагч:</small><b>${esc(nm)}</b><span>${where ? esc(where) + '<br>' : ''}${esc(addr)}</span></div>
    <div class="env-ribbon"></div><div class="env-bow">${ENV_BOW}</div>
    <div class="env-holly">${HOLLY}</div>
    <div class="env-seal">${ENV_SEAL}</div>
  </div></div>`;
}

/* ══════════ Тайз ══════════ */
function heroHTML() {
  const bulbs = Array.from({ length: 22 }, (_, i) => { const x = 2 + i * 4.6, y = 14 + Math.sin(i * 0.9) * 4; const c = ['#E53935', '#FFC93C', '#2E86DE', '#1F7A4D'][i % 4]; return `<g><line x1="${x}" y1="${y - 4}" x2="${x}" y2="${y}" stroke="#555" stroke-width=".4"/><ellipse class="sx-bulb" style="animation-delay:${(i % 5) * 0.3}s" cx="${x}" cy="${y + 3}" rx="1.3" ry="2.2" fill="${c}"/></g>`; }).join('');
  return `<section class="sx-hero" aria-labelledby="sxTitle">
    <div class="sx-garland"><svg viewBox="0 0 104 30" preserveAspectRatio="none"><path d="M0 10 Q13 22 26 10 T52 10 T78 10 T104 10" stroke="#2E5E3E" stroke-width=".8" fill="none"/>${bulbs}</svg></div>
    <div class="sx-sky" aria-hidden="true"><div class="sx-stars" id="sxStars"></div><div class="sx-moon-w">${MOON}</div><canvas id="sxDust"></canvas>${FLYER}</div>
    <div class="sx-snow" id="sxSnow"></div>
        <span class="sx-hero-badge">🎄 ШИНЭ ОНЫ ГАЙХАМШИГ</span>
    <h1 id="sxTitle">Сантагаас ирэх хүслийн захиа</h1>
    <p class="sx-lead">Хүүхдэдээ Хойд туйлаас, Санта Клаусаас (Өвлийн өвгөн) нэрийн захидал хүргүүлээрэй. Бидний гоё загвараар бичүүлэх, <b>Амьд Сантад</b> хүүхдийнхээ тухай хэлж бодит Сантагаар бичүүлэх, эсвэл өөрийн захидлаа оруулах боломжтой.</p>
    <div class="sx-cta-row"><button class="sx-btn sx-btn-main" onclick="sxGoForm()">✉️ Захидал захиалах</button>
      ${C.isAdmin() ? '<button class="sx-btn sx-btn-ghost" onclick="sxAdmin()">📋 Захиалгууд (админ)</button>' : ''}</div>
    <div class="ny-cd ny-dark" id="sxCd" aria-live="off"></div>
    <div class="sx-scene">
      <div class="sx-trees">${TREE(150, 0)}${TREE(110, .6)}${SNOWMAN}${TREE(90, 1.1)}<span style="flex:1"></span>${GIFTS}${TREE(120, .3)}${TREE(160, .9)}</div>
      <div class="sx-elfs">${ELF_WAVE}${ELF_GIFT}</div>
      <div class="sx-hills"><svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 60 Q160 10 330 50 T660 40 T1000 50 L1000 120 L0 120 Z" fill="#fff"/><path d="M0 85 Q250 50 500 80 T1000 75 L1000 120 L0 120 Z" fill="#F3F8FD"/></svg></div>
    </div>
  </section>
  <div class="sx-wrap"><div class="sx-how">
    <div><b>📝</b><strong>1. Мэдээллээ бөглө</strong><span>Хүүхдийн нэр, нас, сонирхол эсвэл өөрийн захидлаа оруулна</span></div>
    <div><b>💳</b><strong>2. Төлбөрөө төл</strong><span>QPay эсвэл банкны аппаар хялбар төлнө</span></div>
    <div><b>🎁</b><strong>3. Захидал хүрнэ</strong><span>Сонгосон өдрөө гэр эсвэл сургууль, ангид нь хүргэнэ</span></div>
  </div>
  <h2 class="sx-h2" style="text-align:center;margin-top:34px">Үйлчилгээний багцууд</h2>
  ${pkgsHTML(false)}
  <div class="sx-show">
    <div class="sx-show-env"><div class="sx-env-stack"><div class="sx-env-b">${ENV_BACK}</div><div class="sx-env-f">${envHTML({ last: 'Батбаяр', first: 'Тэмүүлэн' }, { address: 'Сүхбаатар дүүрэг, 1-р хороо, 5-р байр', date: '2026-12-24' })}</div></div></div>
    <div class="sx-show-txt"><h2>Хойд туйлаас ирсэн мэт жинхэнэ дугтуй</h2>
      <p>Захидал бүр гоё чимэглэсэн дугтуйнд хийгдэж хүрнэ:</p>
      <ul><li>📮 Хойд туйлын шуудангийн <b>марк</b></li><li>🔴 «Хойд туйл» <b>тамга, дардас</b></li><li>🎀 Улаан торгон <b>тууз, бантан</b></li><li>🟡 Нарсан мөчиртэй <b>алтан лацан тамга</b></li><li>💙 Ар тал нь <b>сувдан гялбаатай</b> дугтуй</li></ul></div>
  </div>
  <div class="sx-live"><div class="sx-live-ic">🎅</div><div><h2>Амьд Сантад хэлээрэй</h2><p>Хүүхдийнхээ тухай Сантад хэлэхийг хүссэн бүхнээ бичээрэй. <b>Бодит Санта</b> таны хэлсэн үгээр хүүхдэд тань зориулж өөрийн биеэр захидал бичнэ. Загвар биш, давтагдашгүй, жинхэнэ захидал.</p>
    <button class="sx-btn sx-btn-main" onclick="sxGoLive()">🎅 Амьд Сантад хэлэх</button></div></div>
  </div>`;
}
/* ══ Гишүүнчлэл шалгах (идэвхтэй subscription → 50%) ══ */
let _memUid = undefined;
async function checkMember(force) {
  const u = C.user && C.user(); const uid = u ? u.uid : null;
  if (!force && uid === _memUid) return; _memUid = uid;
  if (!uid) { MEMBER = null; refreshPrice(); return; }
  try { const d = await getDoc(doc(C.fsdb, 'users', uid)); const x = d.exists() ? d.data() : {};
    MEMBER = !!(x.subscriptionActive && x.subscriptionExpiry && x.subscriptionExpiry > Date.now()); }
  catch (e) { MEMBER = false; }
  refreshPrice();
}
function refreshPrice() {
  const sm = root && root.querySelector('.sx-sum'); if (sm && S.step <= 2) sm.outerHTML = sumHTML(S.step === 2 ? 'Төлбөр төлөх →' : 'Дараах: Хянах →', S.step === 2 ? 'sxPay()' : 'sxNext()', S.step === 2 && !S.agree);
  const mb = $('sxMemBox'); if (mb) mb.outerHTML = memBoxHTML();
}
function memBoxHTML() {
  if (S.pkg !== 'letter') return `<div id="sxMemBox"></div>`;
  if (MEMBER === true) return `<div id="sxMemBox" class="sx-mem on">⭐ <div><b>BolorGames гишүүний 50% хөнгөлөлт идэвхтэй!</b><br><small>Захидал бүр ${money(PRICE * (1 - MEMBER_OFF))}-өөр</small></div></div>`;
  if (MEMBER === false) return `<div id="sxMemBox" class="sx-mem">⭐ <div><b>Гишүүдэд 50% хөнгөлөлт</b><br><small>BolorGames-ийн гишүүнчлэлээ идэвхжүүлбэл захидал бүр ${money(PRICE * (1 - MEMBER_OFF))} болно.</small></div></div>`;
  return `<div id="sxMemBox" class="sx-mem">⭐ <div><b>BolorGames гишүүдэд 50% хөнгөлөлт</b><br><small>Идэвхтэй гишүүнчлэлтэй бол сайтад <b>нэвтэрч</b> захиалаарай. Хөнгөлөлт автоматаар тооцогдоно.</small></div></div>`;
}

/* ══ Санта айлчлалын хуваарь (santa_slots/{YYYY-MM-DD}) ══ */
let SLOTDB = null, _slotLoading = false, CAL_M = null;
async function loadSlots(force) {
  if (_slotLoading || (SLOTDB && !force)) return; _slotLoading = true;
  try { const snap = await getDocs(collection(C.fsdb, 'santa_slots')); const m = {}; snap.forEach(d => { m[d.id] = d.data(); }); SLOTDB = m; }
  catch (e) { console.warn('[santa] slots', e); SLOTDB = SLOTDB || {}; }
  _slotLoading = false;
  const c = $('sxCal'); if (c) c.outerHTML = calHTML();
}
function slotInfo(date, i) {
  const x = (SLOTDB && SLOTDB[date]) || {}, now = Date.now();
  const cap = x.cap && x.cap[i] != null ? Number(x.cap[i]) : DEFAULT_CAP;
  const booked = Number((x.booked || {})[i] || 0);
  const held = Object.entries(x.holds || {}).filter(([k, h]) => h && h.s === i && h.exp > now && k !== S.orderId).length;
  return { cap, booked, held, free: x.closed ? 0 : Math.max(0, cap - booked - held), closed: !!x.closed };
}
const dayFree = date => SLOTS.reduce((a, _, i) => a + slotInfo(date, i).free, 0);
const visitMin = () => addDays(ubToday(), VISIT_LEAD);
function calHTML() {
  const d = S.deliv, min = visitMin();
  if (!SLOTDB) { loadSlots(); return `<div id="sxCal" class="sx-cal"><div class="sx-spin"></div><small>Сул цагуудыг ачаалж байна…</small></div>`; }
  if (!CAL_M) CAL_M = (d.date || min).slice(0, 7);
  const [y, m] = CAL_M.split('-').map(Number), first = new Date(Date.UTC(y, m - 1, 1)), dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const lead = (first.getUTCDay() + 6) % 7, MN = ['1-р сар', '2-р сар', '3-р сар', '4-р сар', '5-р сар', '6-р сар', '7-р сар', '8-р сар', '9-р сар', '10-р сар', '11-р сар', '12-р сар'];
  const canPrev = CAL_M > min.slice(0, 7), canNext = CAL_M < SEASON_END.slice(0, 7);
  let cells = ''; for (let i = 0; i < lead; i++) cells += '<span></span>';
  for (let day = 1; day <= dim; day++) {
    const iso = `${CAL_M}-${String(day).padStart(2, '0')}`, off = iso < min || iso > SEASON_END, f = off ? 0 : dayFree(iso);
    const cls = off ? 'off' : f ? (f <= 2 ? 'few' : 'ok') : 'full';
    cells += `<button type="button" class="sx-cd ${cls}${d.date === iso ? ' sel' : ''}" ${off ? 'disabled' : `onclick="sxCalDay('${iso}')"`} aria-label="${iso}${off ? '' : f ? ', ' + f + ' сул цаг' : ', дүүрсэн'}"><b>${day}</b>${off ? '' : f ? `<i>${f} сул</i>` : '<i>дүүрсэн</i>'}</button>`;
  }
  const slots = d.date && d.date >= min && d.date <= SEASON_END ? `<div class="sx-slots"><div class="sx-slots-h">📅 ${esc(mnDate(d.date))} — цагаа сонгоно уу <small>(айлчлал бүр 2 цаг)</small></div>
    ${SLOTS.map((t, i) => { const q = slotInfo(d.date, i); return `<button type="button" class="sx-slot${d.slot === t ? ' sel' : ''}${q.free ? '' : ' full'}" ${q.free ? `onclick="sxCalSlot(${i})"` : 'disabled'}><b>${t}</b><small>${q.closed ? 'хаалттай' : q.free ? 'сул' + (q.free > 1 ? ' · ' + q.free + ' Санта' : '') : 'дүүрсэн'}</small></button>`; }).join('')}</div>` : '<p class="sx-slots-hint">👆 Календараас ногоон өдөр сонгоно уу</p>';
  return `<div id="sxCal" class="sx-cal"><div class="sx-cal-h"><button type="button" class="sx-x" ${canPrev ? 'onclick="sxCalMonth(-1)"' : 'disabled'} aria-label="Өмнөх сар">◀</button><b>${y} оны ${MN[m - 1]}</b><button type="button" class="sx-x" ${canNext ? 'onclick="sxCalMonth(1)"' : 'disabled'} aria-label="Дараах сар">▶</button></div>
    <div class="sx-cal-g">${['Да', 'Мя', 'Лх', 'Пү', 'Ба', 'Бя', 'Ня'].map(w => `<em>${w}</em>`).join('')}${cells}</div>
    <div class="sx-cal-l"><span class="ok">Сул</span><span class="few">Цөөн үлдсэн</span><span class="full">Дүүрсэн</span></div>
    ${slots}<div class="sx-err" id="d.calE"></div></div>`;
}

/* ══ Багцууд (зэрэгцүүлсэн харьцуулалт) ══ */
function pkgsHTML(pick) {
  const row = (t, a, b) => `<li><span>${t}</span><i class="${a === true ? 'y' : a === false ? 'n' : 't'}">${a === true ? '✓' : a === false ? '—' : a}</i><i class="${b === true ? 'y' : b === false ? 'n' : 't'}">${b === true ? '✓' : b === false ? '—' : b}</i></li>`;
  const card = (id, ic, title, price, sub, feats, badge) => `<div class="sx-pkg${pick && S.pkg === id ? ' on' : ''}${id === 'visit' ? ' sx-pkg-v' : ''}">
      ${badge ? `<span class="sx-pkg-badge">${badge}</span>` : ''}<div class="sx-pkg-ic">${ic}</div><h3>${title}</h3>
      <div class="sx-pkg-pr">${price}</div><small>${sub}</small><ul>${feats.map(f => `<li class="${f[1] ? '' : 'off'}">${f[1] ? '✓' : '✕'} ${f[0]}</li>`).join('')}</ul>
      <button type="button" class="sx-btn ${pick && S.pkg === id ? 'sx-btn-green' : 'sx-btn-main'}" onclick="sxPkg('${id}')">${pick && S.pkg === id ? '✓ Сонгосон' : 'Энэ багцыг сонгох'}</button></div>`;
  return `<div class="sx-pkgs">
    ${card('letter', '✉️', 'Захидал хүргэлт', money(PRICE), 'нэг захидал', [['Сантагийн нэрийн захидал', 1], ['Марк, тамга, туузтай гоё дугтуй', 1], ['Хүргэлтийн ажилтан хүргэнэ', 1], ['Санта өвөө өөрийн биеэр ирнэ', 0], ['Хүүхдэд мэндчилгээ хэлнэ', 0], ['Сантатай хамт зураг', 0], ['Таны бэлгийг хамт гардуулна', 0]], MEMBER === true ? 'ГИШҮҮНД −50%' : '')}
    ${card('visit', '🎅', 'Санта өвөө айлчилна', money(VISIT_PRICE), 'захидал багтсан · нэмэлт хүүхэд бүр +' + money(PRICE), [['Сантагийн нэрийн захидал', 1], ['Марк, тамга, туузтай гоё дугтуй', 1], ['Санта өвөө өөрийн биеэр хүргэнэ', 1], ['Хүүхдэд мэндчилгээ хэлж, ярилцана', 1], ['Сантатай хамт зураг татуулна', 1], ['Таны бэлдсэн бэлгийг захидалтай хамт гардуулна', 1], ['Тохирсон цагтаа ирнэ', 1]], 'ХАМГИЙН ДУРСАМЖТАЙ')}
  </div>`;
}

/* ══ Шинэ он хүртэлх тоолуур ══ */
function nyCountdown(el) {
  if (!el) return; const UB = 8 * 3600e3; let last = {};
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    if (!el.isConnected) { clearInterval(el._t); return; }
    const now = Date.now(), y = new Date(now + UB).getUTCFullYear(), start = Date.UTC(y, 0, 1) - UB;
    if (now - start < 7 * 864e5) { if (!el.querySelector('.ny-hny')) el.innerHTML = `<div class="ny-hny">🎆 ${y} оны Шинэ оны мэнд хүргэе! 🎉</div>`; return; }
    const d = Math.max(0, Date.UTC(y + 1, 0, 1) - UB - now);
    const v = { d: Math.floor(d / 864e5), h: Math.floor(d % 864e5 / 36e5), m: Math.floor(d % 36e5 / 6e4), s: Math.floor(d % 6e4 / 1e3) };
    if (!el.querySelector('.ny-row')) { last = {}; el.innerHTML = `<div class="ny-t">✨ Шинэ <b>${y + 1}</b> он хүртэл ✨</div><div class="ny-row">${[['d', 'өдөр'], ['h', 'цаг'], ['m', 'минут'], ['s', 'секунд']].map(([k, l], i) => `${i ? '<i class="ny-c">:</i>' : ''}<div class="ny-u"><b data-u="${k}"></b><span>${l}</span></div>`).join('')}</div>`; }
    for (const k in v) if (last[k] !== v[k]) { const b = el.querySelector(`[data-u="${k}"]`); b.textContent = k === 'd' ? v[k] : pad(v[k]); b.classList.remove('ny-flip'); void b.offsetWidth; b.classList.add('ny-flip'); last[k] = v[k]; }
  };
  clearInterval(el._t); tick(); el._t = setInterval(tick, 1000);
}

/* ══ Сарны өмнүүр нисэх чарга + гялтганасан од ══ */
let flyRAF = 0, flyResize = null;
function startFlight() {
  const hero = root && root.querySelector('.sx-hero'), fl = $('sxFlyer'), cv = $('sxDust'); if (!hero || !fl || !cv) return;
  cancelAnimationFrame(flyRAF); if (flyResize) removeEventListener('resize', flyResize);
  const st = $('sxStars'); if (st && !st.childElementCount) { let h = ''; for (let i = 0; i < 90; i++) h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 72).toFixed(1)}%;--s:${(1 + Math.random() * 2.2).toFixed(1)}px;animation-delay:${(-Math.random() * 4).toFixed(2)}s;animation-duration:${(2 + Math.random() * 3).toFixed(1)}s"></i>`; st.innerHTML = h; }
  const ctx = cv.getContext('2d'); let W = 0, H = 0;
  flyResize = () => { const dpr = Math.min(2, devicePixelRatio || 1); W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  flyResize(); addEventListener('resize', flyResize);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const em1 = fl.querySelector('#sxEmit'), em2 = fl.querySelector('#sxEmit2');
  const DUR = 16000, GAP = 3000, P = []; let t0 = performance.now(), prev = t0;
  const place = u => {
    const fw = fl.getBoundingClientRect().width / (fl._s || 1) || 400;
    const p0 = [-fw * 1.05, H * .44], p1 = [W * .42, H * -.12], p2 = [W + 30, H * .1];
    const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
    const x = a * p0[0] + b * p1[0] + c * p2[0], y = a * p0[1] + b * p1[1] + c * p2[1];
    const dx = 2 * (1 - u) * (p1[0] - p0[0]) + 2 * u * (p2[0] - p1[0]), dy = 2 * (1 - u) * (p1[1] - p0[1]) + 2 * u * (p2[1] - p1[1]);
    const s = .72 + .38 * u, ang = Math.atan2(dy, dx) * 180 / Math.PI * .55; fl._s = s;
    fl.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${ang.toFixed(2)}deg) scale(${s.toFixed(3)})`;
  };
  if (reduce) { place(.55); return; }
  const emit = (el, n, spread) => {
    if (!el) return; const r = el.getBoundingClientRect(), hr = hero.getBoundingClientRect(); const x = r.left - hr.left, y = r.top - hr.top;
    for (let i = 0; i < n; i++) P.push({ x: x + (Math.random() - .5) * spread, y: y + (Math.random() - .5) * spread * .6, vx: -.25 + Math.random() * .3, vy: .08 + Math.random() * .45, age: 0, life: 1.4 + Math.random() * 2.2, sz: .6 + Math.random() * 2, star: Math.random() < .14, gold: Math.random() < .55, ph: Math.random() * 6 });
  };
  const frame = now => {
    if (!hero.isConnected) { removeEventListener('resize', flyResize); return; }
    const dt = Math.min(.05, (now - prev) / 1000); prev = now;
    let el = now - t0; if (el > DUR + GAP) { t0 = now; el = 0; }
    const u = el / DUR;
    if (u <= 1) { place(u); fl.style.opacity = 1; if (P.length < 900) { emit(em1, 6, 14); emit(em2, 2, 10); } } else fl.style.opacity = 0;
    ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.age += dt; if (p.age >= p.life) { P.splice(i, 1); continue; }
      p.x += p.vx * 60 * dt; p.y += p.vy * 60 * dt; p.vx *= .99;
      const k = 1 - p.age / p.life, tw = .55 + .45 * Math.sin(now / 120 + p.ph), al = k * tw;
      const col = p.gold ? '255,214,120' : '220,240,255';
      ctx.fillStyle = `rgba(${col},${(al * .18).toFixed(3)})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * 3.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${al.toFixed(3)})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * .7, 0, 6.283); ctx.fill();
      if (p.star) { const L = p.sz * 4 * k; ctx.strokeStyle = `rgba(${col},${(al * .9).toFixed(3)})`; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(p.x - L, p.y); ctx.lineTo(p.x + L, p.y); ctx.moveTo(p.x, p.y - L); ctx.lineTo(p.x, p.y + L); ctx.stroke(); }
    }
    ctx.globalCompositeOperation = 'source-over';
    flyRAF = requestAnimationFrame(frame);
  };
  flyRAF = requestAnimationFrame(frame);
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
    <div class="sx-grid g3">${fld(`k${i}.first`, 'Нэр', { req: 1, val: k.first, ph: 'Жишээ: Тэмүүлэн' })}${fld(`k${i}.age`, 'Нас', { req: 1, val: k.age, type: 'number', attrs: ' min="1" max="120" inputmode="numeric"' })}${fld(`k${i}.gender`, 'Хүйс', { req: 1, val: k.gender, select: [['', 'Сонгох…'], ['boy', 'Хүү'], ['girl', 'Охин']] })}</div>
    <div class="sx-grid" style="margin-top:12px">${fld(`k${i}.last`, 'Овог', { req: 1, val: k.last, ph: 'Жишээ: Батбаяр' })}</div>
    <div style="margin:16px 0 8px;font-weight:800;font-size:14px">Захидлаа хэрхэн бэлдэх вэ?</div>
    <div class="sx-seg" role="group" aria-label="Захидлын төрөл">
      <button type="button" aria-pressed="${k.mode === 'template'}" onclick="sxMode(${i},'template')"><span>📜</span><div>Загвараар бичүүлэх<small>Товч мэдээллээр шууд бэлэн</small></div></button>
      <button type="button" aria-pressed="${k.mode === 'live'}" onclick="sxMode(${i},'live')"><span>🎅</span><div>Амьд Сантад хэлэх<small>Бодит Санта өөрөө бичнэ</small></div></button>
      <button type="button" aria-pressed="${k.mode === 'upload'}" onclick="sxMode(${i},'upload')"><span>📎</span><div>Өөрийн захидлаа оруулах<small>Зураг эсвэл PDF файл</small></div></button>
    </div>
    <div style="margin-top:14px">${k.mode === 'upload' ? uploadHTML(k, i) : k.mode === 'live' ? liveFormHTML(k, i) : tplFormHTML(k, i)}</div>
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
function liveFormHTML(k, i) {
  return `<div class="sx-msg info" style="margin:0 0 12px">🎅 <b>Амьд Санта</b> таны энд бичсэн зүйлсийг уншаад хүүхдэд тань зориулж өөрийн үгээр захидал бичнэ. Хэдий дэлгэрэнгүй бичнэ, захидал төдий чинь хувийн, сэтгэлд хүрсэн болно.</div>
    <div class="sx-grid">
      ${fld(`k${i}.about`, 'Сантад юу хэлэх вэ?', { req: 1, area: 1, full: 1, attrs: ' maxlength="1200" rows="5"', val: k.about, ph: 'Жишээ: Манай Марал 8 настай, 2-р ангийн сурагч. Энэ жил математикийн олимпиадад медаль авсан. Заримдаа өглөө босохдоо залхуурдаг. Дүүдээ их хайртай, зураг зурах дуртай. Шинэ онд дугуй хүсэж байгаа.' })}
      ${fld(`k${i}.acc`, 'Энэ жилийн амжилт', { area: 1, attrs: ' maxlength="220"', val: k.acc, ph: 'Заавал биш' })}
      ${fld(`k${i}.likes`, 'Юунд дуртай вэ?', { area: 1, attrs: ' maxlength="220"', val: k.likes, ph: 'Заавал биш' })}
      ${fld(`k${i}.chal`, 'Сантагаар хэлүүлэх зөвлөгөө', { area: 1, full: 1, attrs: ' maxlength="220"', val: k.chal, ph: 'Жишээ: өглөө эрт босож, өрөөгөө цэвэрлэж байхыг сануулаарай' })}
    </div>
    <div style="font-weight:800;font-size:14px;margin:14px 0 8px">Захидлын цаас</div>
    <div class="sx-tpls">${TPLS.map(t => `<button type="button" class="sx-tpl" aria-pressed="${k.tpl === t.id}" onclick="sxTpl(${i},'${t.id}')">${letterHTML({ ...k, mode: 'template', first: k.first || 'Тэмүүлэн' }, { tpl: t.id, mini: 1 })}${t.name}</button>`).join('')}</div>`;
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
  const V = S.pkg === 'visit';
  return `<div class="sx-card"><h3><span>${V ? '🎅 Санта өвөө ирэх газар' : '🏠 Захидал хүлээн авах газар'}</span></h3>
    <div class="sx-seg" role="group" aria-label="Хүргэх газар">
      <button type="button" aria-pressed="${d.type === 'home'}" onclick="sxDeliv('home')"><span>🏡</span><div>Гэрийн хаяг</div></button>
      <button type="button" aria-pressed="${d.type === 'school'}" onclick="sxDeliv('school')"><span>🏫</span><div>Сургууль, цэцэрлэг</div></button>
    </div>
    <div class="sx-grid" style="margin-top:14px">
      ${d.type === 'school' ? fld('d.school', 'Сургууль / цэцэрлэгийн нэр', { req: 1, val: d.school, ph: 'Жишээ: 1-р сургууль' }) + fld('d.cls', 'Анги, бүлэг, танхим', { req: 1, val: d.cls, ph: 'Жишээ: 3Б анги, 204 тоот' }) : ''}
      ${fld('d.address', d.type === 'school' ? 'Сургуулийн хаяг' : 'Гэрийн хаяг', { req: 1, area: 1, full: 1, val: d.address, ph: 'Дүүрэг, хороо, гудамж, байр, орц, тоот' })}
      ${V ? `<div class="sx-f full"><label>Санта ирэх өдөр, цаг <b style="color:var(--red)">*</b></label>${calHTML()}</div>`
          : fld('d.date', 'Хүлээн авах өдөр', { req: 1, type: 'date', val: d.date, attrs: ` min="${min}"` }) + fld('d.time', 'Тохиромжтой цаг', { val: d.time, select: [['', 'Хамаагүй'], ['morning', 'Өглөө (09–12)'], ['day', 'Өдөр (12–17)'], ['evening', 'Орой (17–21)']] })}
      ${V ? fld('d.gift', 'Таны бэлдсэн бэлэг', { req: 1, full: 1, val: d.gift, select: [['', 'Сонгох…'], ['door', 'Санта ирэхэд хаалганы гадна / орцонд нууцаар өгнө'], ['none', 'Бэлэггүй — зөвхөн захидал, мэндчилгээ']] })
          + fld('d.giftNote', 'Бэлэг ба айлчлалын тайлбар', { area: 1, full: 1, val: d.giftNote, ph: 'Жишээ: бэлэг дунд хэмжээний хайрцаг. Хүү маань Сантад шүлэг уншиж өгнө. Орцны код 1234.' }) : ''}
      ${fld('d.note', 'Хүргэлтийн нэмэлт тайлбар', { area: 1, full: 1, val: d.note, ph: 'Жишээ: хүүхэдтээ мэдэгдэлгүйгээр багшид нь өгөх' })}
    </div></div>`;
}
function formHTML() {
  return `${stepsHTML()}
    <h2 class="sx-h2">Багцаа сонгоно уу</h2>
    ${pkgsHTML(true)}
    ${memBoxHTML()}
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
  const n = S.kids.length, L = listPrice(S.pkg, n), P = payPrice(S.pkg, n, MEMBER === true);
  const desc = S.pkg === 'visit' ? `🎅 Санта айлчлал ${money(VISIT_PRICE)}${n > 1 ? ` + ${n - 1} нэмэлт хүүхэд × ${money(PRICE)}` : ''}` : `${n} захидал × ${money(PRICE)}`;
  return `<div class="sx-sum"><div class="t">${desc} = ${P < L ? `<s>${money(L)}</s> ` : ''}<b>${money(P)}</b><small>${P < L ? '⭐ Гишүүний 50% хөнгөлөлттэй' : 'Нийт төлөх дүн'}</small></div>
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
    const a = parseInt(k.age, 10); if (!(a >= 1 && a <= 120)) mark(`k${i}.age`, 'Насаа зөв оруулна уу');
    if (!k.gender) mark(`k${i}.gender`, 'Сонгоно уу');
    if (k.mode === 'live' && clean(k.about).length < 15) mark(`k${i}.about`, 'Хүүхдийнхээ тухай дор хаяж нэг хоёр өгүүлбэр бичнэ үү');
    if (k.mode === 'upload' && !k.files.length) mark(`k${i}.files`, 'Захидлынхаа зураг эсвэл PDF-ийг оруулна уу');
  });
  const d = S.deliv;
  if (!clean(d.address) || clean(d.address).length < 8) mark('d.address', 'Хаягаа дэлгэрэнгүй бичнэ үү');
  if (d.type === 'school') { if (!clean(d.school)) mark('d.school', 'Сургуулийн нэрийг бичнэ үү'); if (!clean(d.cls)) mark('d.cls', 'Анги, бүлгийг бичнэ үү'); }
  if (S.pkg === 'visit') { const si = SLOTS.indexOf(d.slot); if (!d.date || d.date < visitMin() || d.date > SEASON_END || si < 0) mark('d.cal', 'Календараас өдөр, цагаа сонгоно уу'); else if (SLOTDB && !slotInfo(d.date, si).free) mark('d.cal', 'Энэ цаг дүүрчихлээ. Өөр цаг сонгоно уу'); if (!d.gift) mark('d.gift', 'Сонгоно уу'); }
  else if (!d.date || d.date < addDays(ubToday(), 1)) mark('d.date', 'Маргаашаас хойших өдөр сонгоно уу');
  if (errs.length) { const first = $(errs[0]) || $(errs[0] + 'E'); if (first) { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (first.focus) setTimeout(() => first.focus({ preventScroll: true }), 350); } C.notify('Улаанаар тэмдэглэсэн талбаруудыг бөглөнө үү', 3500); }
  return !errs.length;
}

/* ══════════ Хянах (2-р алхам) ══════════ */
function reviewHTML() {
  const b = S.buyer, d = S.deliv;
  const tm = { '': 'Хамаагүй', morning: 'Өглөө (09–12)', day: 'Өдөр (12–17)', evening: 'Орой (17–21)' }[d.time || ''];
  const V = S.pkg === 'visit', gm = { door: 'Хаалганы гадна / орцонд нууцаар өгнө', none: 'Бэлэггүй' };
  return `${stepsHTML()}<h2 class="sx-h2">Мэдээллээ шалгана уу</h2>
    <div class="sx-card sx-rv-pkg"><span>${V ? '🎅' : '✉️'}</span><div><small>Сонгосон багц</small><b>${PKGS[S.pkg]}</b></div><button class="sx-x" onclick="sxBack()">✎ Солих</button></div>
    <div class="sx-rev">
      <div class="sx-card"><h3><span>👤 Захиалагч</span><button class="sx-x" onclick="sxBack()">✎ Засах</button></h3>
        <dl class="sx-dl"><dt>Нэр</dt><dd>${esc(b.name)}</dd><dt>Утас</dt><dd>${esc(b.phone)}</dd><dt>Имэйл</dt><dd>${esc(b.email)}</dd></dl></div>
      <div class="sx-card"><h3><span>🏠 Хүргэлт</span><button class="sx-x" onclick="sxBack()">✎ Засах</button></h3>
        <dl class="sx-dl"><dt>Газар</dt><dd>${d.type === 'school' ? 'Сургууль, цэцэрлэг' : 'Гэрийн хаяг'}</dd>
        ${d.type === 'school' ? `<dt>Сургууль</dt><dd>${esc(d.school)}</dd><dt>Анги</dt><dd>${esc(d.cls)}</dd>` : ''}
        <dt>Хаяг</dt><dd>${esc(d.address)}</dd><dt>Өдөр</dt><dd>${esc(mnDate(d.date))}</dd><dt>Цаг</dt><dd>${esc(V ? d.slot : tm)}</dd>${V ? `<dt>Бэлэг</dt><dd>${esc(gm[d.gift] || '')}</dd>${d.giftNote ? `<dt>Айлчлал</dt><dd>${esc(d.giftNote)}</dd>` : ''}` : ''}${d.note ? `<dt>Тайлбар</dt><dd>${esc(d.note)}</dd>` : ''}</dl></div>
    </div>
    ${S.kids.map((k, i) => `<div class="sx-card"><h3><span>✉️ ${esc(k.last)} ${esc(k.first)} · ${esc(k.age)} настай ${k.gender === 'girl' ? 'охин' : 'хүү'}</span><button class="sx-x" onclick="sxBack()">✎ Засах</button></h3>
      <div class="sx-rv-pair"><div>${letterHTML(k, { date: d.date, sample: k.mode === 'live' })}</div><div>${envHTML(k, d)}</div></div>
      <p style="text-align:center;color:var(--muted);font-size:13px;margin:8px 0 0">${k.mode === 'upload' ? `Таны оруулсан ${k.files.length} файлыг хэвлээд дугтуйнд хийж хүргэнэ.` : k.mode === 'live' ? `🎅 Бодит Санта таны бичсэн мэдээллээр өөрийн үгээр захидал бичнэ. Дээрх нь зөвхөн жишээ · «${(TPLS.find(t => t.id === k.tpl) || TPLS[0]).name}» цаас.` : `«${(TPLS.find(t => t.id === k.tpl) || TPLS[0]).name}» загвар · Хэвлэмэл хувилбар болон дугтуй ийм харагдана.`}</p></div>`).join('')}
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
      tpl: k.mode !== 'upload' ? k.tpl : null, acc: k.mode !== 'upload' ? String(k.acc || '').trim().slice(0, 600) : '', chal: k.mode !== 'upload' ? String(k.chal || '').trim().slice(0, 600) : '',
      likes: k.mode !== 'upload' ? String(k.likes || '').trim().slice(0, 600) : '', about: k.mode === 'live' ? String(k.about || '').trim().slice(0, 1500) : '', note: String(k.note || '').trim().slice(0, 1000), files });
  }
  const u = C.user();
  const data = { orderNo: no, createdAt: Date.now(), status: 'pending',
    buyer: { name: clean(S.buyer.name).slice(0, 80), phone: String(S.buyer.phone).replace(/[\s-]/g, ''), email: String(S.buyer.email).trim().slice(0, 120) },
    letters, delivery: { type: S.deliv.type, address: String(S.deliv.address).trim().slice(0, 400), school: S.deliv.type === 'school' ? clean(S.deliv.school).slice(0, 120) : '', cls: S.deliv.type === 'school' ? clean(S.deliv.cls).slice(0, 80) : '', date: S.deliv.date, time: S.pkg === 'visit' ? '' : (S.deliv.time || ''), slot: S.pkg === 'visit' ? S.deliv.slot : '', gift: S.pkg === 'visit' ? S.deliv.gift : '', giftNote: S.pkg === 'visit' ? String(S.deliv.giftNote || '').trim().slice(0, 600) : '', note: String(S.deliv.note || '').trim().slice(0, 400) },
    pkg: S.pkg, count: letters.length, amount: listPrice(S.pkg, letters.length), uid: u ? u.uid : null };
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
    const r = await fetch(PAY_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'create', orderId: S.orderId }) });
    data = await r.json().catch(() => ({}));
    if (data.full) { S.step = 1; S.deliv.slot = ''; S.orderId = null; S.orderNo = null; SLOTDB = null; saveDraft(); render(); setTimeout(() => { const c = $('sxCal'); if (c) { c.scrollIntoView({ behavior: 'smooth', block: 'center' }); const e = $('d.calE'); if (e) e.textContent = '😔 Уучлаарай, таны сонгосон цаг дөнгөж сая дүүрчихлээ. Өөр цаг сонгоно уу.'; } }, 400); return; }
    if (!r.ok || !data.success) throw new Error(data.error || ('HTTP ' + r.status));
  } catch (e) {
    console.error('[santa] invoice', e);
    box.innerHTML = `<div class="sx-msg bad">QR код үүсгэж чадсангүй (${esc(e.message)}).</div><p>Таны захиалга <b>${esc(S.orderNo)}</b> дугаартайгаар бүртгэгдсэн. Хэдэн минутын дараа «Дахин оролдох» дарна уу. Давтагдвал <a href="mailto:${CONTACT}">${CONTACT}</a> хаягаар захиалгын дугаараа илгээгээрэй.</p><button class="sx-btn sx-btn-main" onclick="sxPay()">Дахин оролдох</button>`; return;
  }
  if (data.paid) { onPaid(); return; }
  const mob = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  const banks = (data.urls || []).map(u => `<a class="sx-bank" href="${esc(u.link)}" rel="noopener">${u.logo ? `<img src="${esc(u.logo)}" alt="" loading="lazy">` : '🏦'}<span>${esc(u.description || u.name)}</span></a>`).join('');
  box.innerHTML = `<div class="sx-pay">
      <div class="sx-qr">${data.qr_image ? `<img src="data:image/png;base64,${data.qr_image}" alt="QPay QR код">` : ''}<div style="margin-top:8px;font-weight:800">QPay QR</div><small style="color:var(--muted)">Банкны аппаараа уншуулна уу</small></div>
      <div><div style="color:var(--muted);font-weight:700">Захиалга ${esc(S.orderNo)} · ${S.pkg === 'visit' ? 'Санта айлчлал' : S.kids.length + ' захидал'}</div><div class="sx-big">${money(data.amount || payPrice(S.pkg, S.kids.length, MEMBER === true))}</div>${data.discount ? '<div class="sx-mem on" style="margin:6px 0">⭐ Гишүүний 50% хөнгөлөлт тооцогдлоо</div>' : ''}
        <p style="margin:6px 0 12px">${mob ? 'Доорх банкны апп дээр дарж төлнө үү. Төлсний дараа энэ хуудас руу буцаж орно уу.' : 'Утасныхаа банкны аппаар QR кодыг уншуулж төлнө үү.'}</p>
        <div class="sx-banks" ${mob ? '' : 'style="display:none" id="sxBankList"'}>${banks}</div>${mob || !banks ? '' : '<button class="sx-x" onclick="this.previousElementSibling.style.display=\'grid\';this.remove()">Банкны апп-ын холбоос харах</button>'}
        <div id="sxPayMsg" class="sx-msg info" style="margin-top:14px">⏳ Төлбөрийг автоматаар шалгаж байна…</div>
        <button class="sx-btn sx-btn-green" onclick="sxCheck(true)">✓ Төлбөр шалгах</button></div></div>`;
  clearInterval(payTimer); let n = 0; payTimer = setInterval(() => { if (++n > 240 || S.step !== 3) { clearInterval(payTimer); return; } sxCheck(false); }, 5000);
}
async function sxCheck(manual) {
  if (!S.orderId) return;
  try {
    const r = await fetch(PAY_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'check', orderId: S.orderId }) });
    const d = await r.json().catch(() => ({}));
    if (d.paid) { onPaid(); return; }
    if (manual) { const m = $('sxPayMsg'); if (m) { m.className = 'sx-msg info'; m.textContent = 'Төлбөр хараахан орж ирээгүй байна. Төлсөн бол хэдэн секунд хүлээгээд дахин шалгана уу.'; } }
  } catch (e) { if (manual) { const m = $('sxPayMsg'); if (m) { m.className = 'sx-msg bad'; m.textContent = 'Шалгаж чадсангүй. Интернэтээ шалгана уу.'; } } }
}
function onPaid() { clearInterval(payTimer); S.step = 4; clearDraft(); render(); window.scrollTo({ top: $('sxFlow').offsetTop - 70, behavior: 'smooth' }); }
function doneHTML() {
  return `${stepsHTML()}<div class="sx-card sx-done"><div class="e">🎉🎅</div><h2 class="sx-h2" style="color:var(--red)">Баярлалаа! Захиалга баталгаажлаа</h2>
    <p>Захиалгын дугаар: <b>${esc(S.orderNo)}</b></p>
    <p>${S.pkg === 'visit' ? `🎅 Санта өвөө <b>${esc(mnDate(S.deliv.date))}</b>-нд <b>${esc(S.deliv.slot)}</b> цагт ${S.deliv.type === 'school' ? esc(S.deliv.school + ', ' + S.deliv.cls) : 'таны гэрт'} очно. Айлчлалын өмнөх өдөр бид тантай утсаар холбогдож баталгаажуулна.` : `${S.kids.length} захидлыг <b>${esc(mnDate(S.deliv.date))}</b>-нд ${S.deliv.type === 'school' ? esc(S.deliv.school + ', ' + S.deliv.cls) : 'таны гэрийн хаяг'} руу хүргэнэ.`}</p>
    <p class="sx-msg info">📧 Баталгаажуулах имэйлийг <b>${esc(S.buyer.email)}</b> хаяг руу илгээлээ. Ирээгүй бол Spam хавтсаа шалгаарай.</p>
    <p> Асуух зүйл гарвал <a href="mailto:${CONTACT}">${CONTACT}</a> хаягаар захиалгын дугаараа бичээрэй.</p>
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
      <button onclick="sxSched()" style="background:#FFE9D6;color:#B0400A">📅 Санта хуваарь</button><button onclick="sxCsv()">⬇ CSV (хүргэлтийн жагсаалт)</button><button onclick="sxAdmin()">↻ Шинэчлэх</button><button onclick="sxCloseAdm()">✕ Хаах</button></div>
    ${list.length ? list.map(admOrderHTML).join('') : '<p style="color:var(--muted)">Энэ төлөвт захиалга алга.</p>'}`;
}
function admOrderHTML(o) {
  const d = o.delivery || {}, b = o.buyer || {};
  return `<div class="sx-ord${o.pkg === 'visit' ? ' sx-ord-v' : ''}"><div class="sx-ord-h"><div><b>${esc(o.orderNo)}</b> <span class="sx-pill ${esc(o.status)}">${esc(STATUS[o.status] || o.status)}</span> ${o.pkg === 'visit' ? `<span class="sx-pill visit">🎅 Айлчлал · ${esc((o.delivery || {}).slot || '')}</span>` : ''}${o.discount ? ' <span class="sx-pill paid">⭐ −50%</span>' : ''}<br><small style="color:var(--muted)">${new Date(o.createdAt).toLocaleString('mn-MN')} · ${o.count} захидал · ${money(o.amount || 0)}${o.emailSentAt ? ' · 📧 имэйл илгээсэн' : ''}</small></div>
    <select onchange="sxSetStatus('${o.id}',this.value)" aria-label="Төлөв">${Object.keys(STATUS).map(s => `<option value="${s}"${s === o.status ? ' selected' : ''}>${STATUS[s]}</option>`).join('')}</select></div>
    <div style="font-size:14px;margin-top:8px"><b>${esc(b.name)}</b> · <a href="tel:${esc(b.phone)}">${esc(b.phone)}</a> · <a href="mailto:${esc(b.email)}">${esc(b.email)}</a><br>
    🏠 ${d.type === 'school' ? esc(d.school) + ', ' + esc(d.cls) + ' — ' : ''}${esc(d.address)}<br>📅 <b>${esc(mnDate(d.date))}</b>${d.slot ? ' · <b>' + esc(d.slot) + '</b>' : d.time ? ' · ' + esc(d.time) : ''}${d.note ? ' · ' + esc(d.note) : ''}${o.pkg === 'visit' ? `<br>🎁 ${d.gift === 'door' ? 'Бэлгийг хаалганы гадна / орцонд нууцаар өгнө' : 'Бэлэггүй'}${d.giftNote ? ' · ' + esc(d.giftNote) : ''}` : ''}</div>
    <ul>${(o.letters || []).map((l, i) => `<li><b>${esc(l.last)} ${esc(l.first)}</b>, ${esc(l.age)} нас, ${l.gender === 'girl' ? 'охин' : 'хүү'} — ${l.mode === 'upload' ? `өөрийн захидал: ${(l.files || []).map((f, j) => `<a href="#" onclick="sxOpenFile('${esc(f.path)}');return false">${esc(f.name)}</a>`).join(', ')}` : `<b style="color:${l.mode === 'live' ? 'var(--red)' : 'var(--green)'}">${l.mode === 'live' ? '🎅 Амьд Санта' : '📜 Загвар'}</b> · «${esc((TPLS.find(t => t.id === l.tpl) || TPLS[0]).name)}» ${l.custom ? '<span class="sx-pill paid">засварласан ✓</span>' : l.mode === 'live' ? '<span class="sx-pill pending">бичих</span>' : ''} <button class="sx-x" onclick="sxLiveEdit('${o.id}',${i})">✎ Захидал ${l.mode === 'live' ? 'бичих' : 'засах'}</button>${srcHTML(l)}`}</li>`).join('')}</ul>
    <div class="sx-row" style="margin-top:8px"><button class="sx-btn sx-btn-ghost" style="padding:8px 14px;font-size:13px" onclick="sxPrint('${o.id}')">🖨 Захидал хэвлэх</button><button class="sx-btn sx-btn-ghost" style="padding:8px 14px;font-size:13px" onclick="sxPrintEnv('${o.id}')">✉ Дугтуй хэвлэх</button></div></div>`;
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
    else { if (l.mode === 'live' && !l.custom && !confirm(`${l.first}-ийн «Амьд Санта» захидлыг хараахан бичээгүй байна. Автомат загвараар хэвлэх үү?`)) continue;
      pages.push(`<div class="pg">${letterHTML({ ...l, mode: 'template' }, { tpl: l.tpl, date: o.delivery && o.delivery.date })}</div>`); }
  }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(o.orderNo)}</title><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Lobster&family=Nunito:wght@400;800&display=swap" rel="stylesheet"><style>${SX_CSS}
    @page{size:A4;margin:0}body{margin:0;background:#888}.pg{width:210mm;height:297mm;margin:0 auto 10px;background:#fff;page-break-after:always;overflow:hidden}.pg .lt{width:210mm;height:297mm;aspect-ratio:auto;border-radius:0}
    @media print{body{background:#fff}.pg{margin:0}}</style></head><body>${pages.join('')}<script>document.fonts.ready.then(()=>setTimeout(()=>print(),400))<\/script></body></html>`);
  w.document.close();
}
function sxPrintEnv(id) {
  const o = admOrders.find(x => x.id === id); if (!o) return;
  const w = window.open('', '_blank'); if (!w) { C.notify('Pop-up хаалттай байна. Зөвшөөрөөд дахин дарна уу.'); return; }
  const pages = (o.letters || []).map(l => `<div class="pg">${envHTML(l, o.delivery || {})}</div>`).join('');
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Дугтуй ${esc(o.orderNo)}</title><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Lobster&family=Nunito:wght@400;800&display=swap" rel="stylesheet"><style>${SX_CSS}
    @page{size:220mm 110mm;margin:0}body{margin:0;background:#888}.pg{width:220mm;height:110mm;margin:0 auto 10px;background:#fff;page-break-after:always;overflow:hidden}.pg .env{width:220mm;height:110mm;aspect-ratio:auto;border-radius:0;box-shadow:none}
    @media print{body{background:#fff}.pg{margin:0}}</style></head><body>${pages}<script>document.fonts.ready.then(()=>setTimeout(()=>print(),400))<\/script></body></html>`);
  w.document.close();
}
function srcHTML(l) {
  const r = (k, v) => v ? `<div><b>${k}:</b> ${esc(v)}</div>` : '';
  return `<div class="sx-live-src"><div style="font-weight:800;color:#8A6312;margin-bottom:2px">📝 Эцэг эхийн бөглөсөн анхны мэдээлэл</div>${r('Хүйс', l.gender === 'girl' ? 'охин' : l.gender === 'boy' ? 'хүү' : '')}${r('Сантад хэлэх', l.about)}${r('Энэ жилийн амжилт', l.acc)}${r(l.mode === 'live' ? 'Зөвлөгөө' : 'Хичээж буй зүйл', l.chal)}${r('Дуртай зүйл', l.likes)}${r('Нэмэлт үг', l.note)}${!(l.about || l.acc || l.chal || l.likes || l.note) ? '<div>— (зөвхөн нэр, нас)</div>' : ''}</div>`;
}
function sxLiveEdit(id, i) {
  const o = admOrders.find(x => x.id === id); if (!o) return; const l = o.letters[i];
  const draft = l.custom || (() => { const L = letterParts({ ...l, custom: '' }); return [L.greet, ...L.P].join('\n\n'); })();
  const m = document.createElement('div'); m.className = 'sx-modal';
  m.innerHTML = `<div class="sx-modal-in sx-live-ed" role="dialog" aria-modal="true" aria-label="Захидал засах"><button class="sx-modal-x" aria-label="Хаах">✕</button>
    <h3 style="font-family:Lobster,serif;color:var(--red);margin:0 0 6px">✎ ${esc(l.first)}-д бичих захидал</h3><small style="color:var(--muted)">Зүүн талд текстийг засна, баруун талд хэвлэгдэх хэлбэр шууд харагдана. «Хадгалах» дарсны дараа «Захидал хэвлэх» таны засварласан хувилбарыг хэвлэнэ.</small>
    <div style="margin-bottom:10px">${srcHTML(l)}</div>
    <div class="sx-live-grid"><textarea id="sxLiveTxt" rows="16">${esc(draft)}</textarea><div id="sxLivePv"></div></div>
    <small style="color:var(--muted)">Эхний мөр нь мэндчилгээ. Догол мөр бүрийг хоосон мөрөөр тусгаарлана.</small>
    <div class="sx-row" style="margin-top:10px"><button class="sx-btn sx-btn-main" id="sxLiveSave">💾 Хадгалах</button></div></div>`;
  const pv = () => { m.querySelector('#sxLivePv').innerHTML = letterHTML({ ...l, mode: 'template', custom: m.querySelector('#sxLiveTxt').value }, { tpl: l.tpl, date: o.delivery && o.delivery.date }); };
  const close = () => m.remove();
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('.sx-modal-x')) close(); });
  m.querySelector('#sxLiveTxt').addEventListener('input', pv);
  m.querySelector('#sxLiveSave').onclick = async () => {
    const letters = o.letters.map((x, j) => j === i ? { ...x, custom: m.querySelector('#sxLiveTxt').value.trim().slice(0, 3000) } : x);
    try { await setDoc(doc(C.fsdb, 'santa_orders', id), { letters, statusAt: Date.now() }, { merge: true }); o.letters = letters; C.notify('Хадгаллаа ✓'); close(); admRender(); }
    catch (e) { C.notify('Алдаа: ' + (e.code || e.message)); }
  };
  document.body.appendChild(m); pv();
}
/* ══ Админ: Санта айлчлалын хуваарь — цаг бүрд Санта нэмэх/хасах ══ */
async function sxSched() {
  if (!C.isAdmin()) return;
  const f = $('sxFlow'); f.innerHTML = `<h2 class="sx-h2">📅 Санта хуваарь</h2><div class="sx-spin"></div>`;
  await loadSlots(true); schedRender();
}
function schedRender() {
  const f = $('sxFlow'); const days = []; let dd = ubToday(); while (dd <= SEASON_END) { days.push(dd); dd = addDays(dd, 1); }
  const who = (date, t) => admOrders.filter(o => o.pkg === 'visit' && o.status !== 'cancelled' && o.status !== 'pending' && (o.delivery || {}).date === date && (o.delivery || {}).slot === t).map(o => `${esc(o.orderNo)} · ${esc((o.buyer || {}).name || '')} · ${esc((o.buyer || {}).phone || '')}`);
  f.innerHTML = `<h2 class="sx-h2">📅 Санта хуваарь</h2>
    <p style="color:var(--muted);margin:-4px 0 12px">Нүд бүр: <b>захиалсан / Сантагийн тоо</b>. Нэмэлт Санта гаргах бол <b>＋</b> дарна. Тухайн өдрийг бүхэлд нь хаах бол «Хаах».</p>
    <div class="sx-adm-tools" style="margin-bottom:12px"><button onclick="sxAdmin()">← Захиалгууд</button><button onclick="sxSched()">↻ Шинэчлэх</button></div>
    <div class="sx-sched"><table><thead><tr><th>Өдөр</th>${SLOTS.map(t => `<th>${t}</th>`).join('')}<th></th></tr></thead><tbody>
    ${days.map(date => { const x = SLOTDB[date] || {}; return `<tr class="${x.closed ? 'closed' : ''}"><th>${esc(date.slice(5).replace('-', '/'))}<small>${['Ня', 'Да', 'Мя', 'Лх', 'Пү', 'Ба', 'Бя'][new Date(date + 'T00:00:00Z').getUTCDay()]}</small></th>
      ${SLOTS.map((t, i) => { const q = slotInfo(date, i), w = who(date, t); return `<td class="${q.booked + q.held >= q.cap ? 'full' : q.booked ? 'part' : ''}" title="${w.join('\n')}">
        <div class="sx-sc-n"><b>${q.booked}${q.held ? `<i title="Төлбөр хүлээгдэж буй">+${q.held}</i>` : ''}</b>/${q.cap}</div>
        <div class="sx-sc-b"><button onclick="sxCap('${date}',${i},-1)" ${q.cap <= 0 ? 'disabled' : ''} aria-label="Санта хасах">−</button><button onclick="sxCap('${date}',${i},1)" aria-label="Санта нэмэх">＋</button></div>
        ${w.length ? `<div class="sx-sc-w">${w.map(x => `<span>${x}</span>`).join('')}</div>` : ''}</td>`; }).join('')}
      <td><button class="sx-x" onclick="sxDayClose('${date}',${!x.closed})">${x.closed ? 'Нээх' : 'Хаах'}</button></td></tr>`; }).join('')}
    </tbody></table></div>`;
}
async function sxCap(date, i, delta) {
  const q = slotInfo(date, i), cap = Math.max(0, Math.min(20, q.cap + delta));
  try { await setDoc(doc(C.fsdb, 'santa_slots', date), { cap: { [i]: cap } }, { merge: true });
    SLOTDB[date] = SLOTDB[date] || {}; SLOTDB[date].cap = { ...(SLOTDB[date].cap || {}), [i]: cap }; schedRender(); }
  catch (e) { C.notify('Алдаа: ' + (e.code || e.message) + ' — Firestore rules шинэчилсэн эсэхээ шалгана уу'); }
}
async function sxDayClose(date, closed) {
  if (closed) { const n = SLOTS.reduce((a, _, i) => a + slotInfo(date, i).booked, 0);
    if (n && !confirm(`${date}-нд аль хэдийн ${n} айлчлал төлөгдсөн байна. Өдрийг хаавал шинэ захиалга авахгүй, харин эдгээр ${n} айлчлал хэвээр үлдэнэ (тэдэнтэй утсаар тохирох хэрэгтэй). Хаах уу?`)) return; }
  try { await setDoc(doc(C.fsdb, 'santa_slots', date), { closed }, { merge: true }); SLOTDB[date] = { ...(SLOTDB[date] || {}), closed }; schedRender(); }
  catch (e) { C.notify('Алдаа: ' + (e.code || e.message)); }
}
function sxCsv() {
  const rows = [['Дугаар', 'Төлөв', 'Огноо', 'Захиалагч', 'Утас', 'Имэйл', 'Хүүхэд', 'Нас', 'Төрөл', 'Газар', 'Сургууль', 'Анги', 'Хаяг', 'Хүргэх өдөр', 'Цаг', 'Тайлбар', 'Багц', 'Бэлэг', 'Дүн']];
  admOrders.filter(o => admFilter === 'all' || o.status === admFilter).forEach(o => (o.letters || []).forEach(l => rows.push([o.orderNo, STATUS[o.status] || o.status, new Date(o.createdAt).toISOString().slice(0, 10), o.buyer?.name, o.buyer?.phone, o.buyer?.email, `${l.last} ${l.first}`, l.age, l.mode === 'upload' ? 'Өөрийн' : (l.mode === 'live' ? 'Амьд Санта:' : 'Загвар:') + l.tpl, o.delivery?.type === 'school' ? 'Сургууль' : 'Гэр', o.delivery?.school, o.delivery?.cls, o.delivery?.address, o.delivery?.date, o.delivery?.slot || o.delivery?.time, o.delivery?.note, PKGS[o.pkg || 'letter'], o.delivery?.giftNote || (o.delivery?.gift === 'door' ? 'бэлэгтэй' : ''), o.amount])));
  const csv = '﻿' + rows.map(r => r.map(v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = `santa-${admFilter}-${ubToday()}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ══════════ Глобал үйлдлүүд ══════════ */
Object.assign(window, {
  sxGoForm() { checkMember(); if (S.step > 3) S = fresh(); if (!$('sxFlow').querySelector('.sx-steps')) render(); $('sxFlow').scrollIntoView({ behavior: 'smooth' }); },
  sxKidAdd() { if (S.kids.length >= MAX_KIDS) return; S.kids.push(newKid()); saveDraft(); render(); setTimeout(() => $('kid' + (S.kids.length - 1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); },
  sxKidDel(i) { if (S.kids.length <= 1) return; if (!confirm('Энэ хүүхдийн захидлыг хасах уу?')) return; S.kids.splice(i, 1); saveDraft(); render(); },
  sxMode(i, m) { S.kids[i].mode = m; saveDraft(); render(); },
  sxTpl(i, t) { S.kids[i].tpl = t; saveDraft(); $('kid' + i).querySelectorAll('.sx-tpl').forEach((b, j) => b.setAttribute('aria-pressed', TPLS[j].id === t)); },
  sxPkg(p) { if (S.step > 3) S = fresh(); if (S.step !== 1) { S.step = 1; S.orderId = null; S.orderNo = null; } S.pkg = p === 'visit' ? 'visit' : 'letter'; if (S.pkg === 'visit') { SLOTDB = null; if (S.deliv.slot && !SLOTS.includes(S.deliv.slot)) S.deliv.slot = ''; } saveDraft(); render(); checkMember(true); const t = $('sxFlow').querySelector('.sx-pkgs'); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  sxCalDay(iso) { S.deliv.date = iso; if (S.deliv.slot && !slotInfo(iso, SLOTS.indexOf(S.deliv.slot)).free) S.deliv.slot = ''; saveDraft(); const c = $('sxCal'); if (c) c.outerHTML = calHTML(); },
  sxCalSlot(i) { S.deliv.slot = SLOTS[i]; saveDraft(); const c = $('sxCal'); if (c) c.outerHTML = calHTML(); },
  sxCalMonth(n) { const [y, m] = CAL_M.split('-').map(Number); const d = new Date(Date.UTC(y, m - 1 + n, 1)); CAL_M = d.toISOString().slice(0, 7); const c = $('sxCal'); if (c) c.outerHTML = calHTML(); },
  sxDeliv(t) { S.deliv.type = t; saveDraft(); render(); $('d.address')?.closest('.sx-card')?.scrollIntoView({ block: 'nearest' }); },
  sxFiles, sxFileDel(i, j) { S.kids[i].files.splice(j, 1); render(); },
  sxGoLive() { if (S.step > 3) S = fresh(); if (S.step !== 1) { S.step = 1; S.orderId = null; } S.kids[0].mode = 'live'; saveDraft(); render(); setTimeout(() => $('kid0')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); },
  sxPreview(i) {
    const m = document.createElement('div'); m.className = 'sx-modal'; m.innerHTML = `<div class="sx-modal-in" role="dialog" aria-modal="true" aria-label="Захидлын урьдчилсан харагдац"><button class="sx-modal-x" aria-label="Хаах">✕</button>${letterHTML(S.kids[i], { date: S.deliv.date })}<div style="margin-top:14px">${envHTML(S.kids[i], S.deliv)}</div></div>`;
    const close = () => { m.remove(); document.removeEventListener('keydown', onKey); }; const onKey = e => { if (e.key === 'Escape') close(); };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('.sx-modal-x')) close(); }); document.addEventListener('keydown', onKey); document.body.appendChild(m); m.querySelector('.sx-modal-x').focus();
  },
  sxNext() { if (!validate()) return; S.step = 2; S.agree = false; render(); window.scrollTo({ top: $('sxFlow').offsetTop - 70, behavior: 'smooth' }); },
  sxBack() { clearInterval(payTimer); S.step = 1; S.orderId = null; S.orderNo = null; render(); window.scrollTo({ top: $('sxFlow').offsetTop - 70, behavior: 'smooth' }); },
  sxAgree(v) { S.agree = v; const b = $('sxMainBtn'); if (b) b.disabled = !v; },
  sxPay, sxCheck, sxNewOrder() { S = fresh(); render(); $('sxFlow').scrollIntoView({ behavior: 'smooth' }); },
  sxAdmin, sxAdmF(s) { admFilter = s; admRender(); }, sxSetStatus, sxOpenFile, sxPrint, sxPrintEnv, sxLiveEdit, sxCsv, sxSched, sxCap, sxDayClose, sxCloseAdm() { render(); }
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
  startSnow(); render(); nyCountdown($('sxCd')); startFlight(); checkMember(true);
}
