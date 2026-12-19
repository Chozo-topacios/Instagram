// La pandilla de Flechazo: personajes secundarios que acompañan a Cupi.
// pandillaSVG(nombre) -> <svg viewBox="0 0 400 400">. Nombres: banderitas, bumeran, boo, chispa, octavio, narciso, lola, capi, toro.
// Fuente visual: marca/flechazo-pandilla.html. Para añadir un personaje: nueva entrada en P.
(function(root){

const INK="#3a0a24";
const eye=(x,y,r,dx=0,dy=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${x+dx}" cy="${y+dy}" r="${r*.55}" fill="${INK}"/><circle cx="${x+dx+r*.22}" cy="${y+dy-r*.25}" r="${r*.2}" fill="#fff"/>`;
const happy=(x,y,w=14)=>`<path d="M${x-w} ${y+4} Q${x} ${y-12} ${x+w} ${y+4}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
const blush=(x,y,rx=14)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*.55}" fill="#ff8fb0" opacity=".7"/>`;
const grad=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const HEART="M200 340 C120 285 62 232 62 162 C62 112 100 82 140 82 C170 82 190 100 200 120 C210 100 230 82 260 82 C300 82 338 112 338 162 C338 232 280 285 200 340Z";
const wing=(x,y,flip,c="#fff")=>`<g transform="translate(${x} ${y}) scale(${flip*.8} .8)"><path d="M0 0 C-30 -30 -80 -30 -95 0 C-70 0 -60 10 -75 30 C-45 30 -20 20 0 10Z" fill="${c}" stroke="#f3b6cb" stroke-width="4"/></g>`;
const svg=b=>`<svg viewBox="0 0 400 400">${b}</svg>`;


const TENT=["M140 250 Q80 280 60 230","M150 265 Q100 330 50 320","M170 275 Q150 350 110 370","M190 280 Q190 360 170 385","M210 280 Q215 360 240 385","M230 275 Q260 350 300 370","M250 265 Q300 330 350 320","M260 250 Q320 280 340 230"];
const phone=(x,y)=>`<g transform="translate(${x-15} ${y-24})"><rect width="30" height="48" rx="6" fill="${INK}"/><rect x="4" y="5" width="22" height="36" rx="3" fill="#8fd6ff"/><path d="M15 30 c-7 -5 -9 -9 -6 -12 c2 -2 5 -1 6 1 c1 -2 4 -3 6 -1 c3 3 1 7 -6 12z" fill="#ff4f7b"/></g>`;


const P={
  banderitas:()=>svg(`
  <defs>${grad("fr","#ff5a6e","#d4142f")}${grad("fg","#5be3a0","#14a866")}</defs>
  <ellipse cx="200" cy="350" rx="150" ry="14" fill="#000" opacity=".25"/>
  <rect x="58" y="60" width="12" height="290" rx="6" fill="#f4e9ef" stroke="${INK}" stroke-width="3"/>
  <path d="M70 72 H195 L165 132 L195 192 H70Z" fill="url(#fr)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M92 108 L118 116 M148 116 L172 106" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  ${eye(108,132,14,2,2)}${eye(156,132,14,-2,2)}
  <ellipse cx="132" cy="166" rx="12" ry="14" fill="${INK}"/><path d="M186 92 q6 12 0 18 q-6 -6 0 -18z" fill="#7fd3ff"/>
  <rect x="215" y="100" width="12" height="250" rx="6" fill="#f4e9ef" stroke="${INK}" stroke-width="3"/>
  <path d="M227 112 H345 L318 166 L345 220 H227Z" fill="url(#fg)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  ${happy(258,160)}${happy(298,160)}${blush(250,180,11)}${blush(306,180,11)}
  <path d="M265 186 Q278 198 291 186" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`),
  bumeran:()=>svg(`
  <defs>${grad("bm","#ffc069","#d0661c")}</defs>
  <path d="M40 150 q-14 -6 -24 0 M44 186 q-18 -2 -28 6 M58 220 q-16 2 -24 12" stroke="#ffcf5c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
  <polyline points="80,120 200,290 320,120" fill="none" stroke="${INK}" stroke-width="96" stroke-linejoin="round" stroke-linecap="round"/>
  <polyline points="80,120 200,290 320,120" fill="none" stroke="url(#bm)" stroke-width="82" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M95 130 L140 192 M305 130 L260 192" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"/>
  <rect x="150" y="226" width="44" height="28" rx="10" fill="${INK}"/><rect x="206" y="226" width="44" height="28" rx="10" fill="${INK}"/>
  <path d="M194 236 H206" stroke="${INK}" stroke-width="5"/><path d="M158 232 l12 0" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="M214 232 l12 0" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  <path d="M178 276 Q204 292 226 268" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M336 70 l8 16 16 8 -16 8 -8 16 -8 -16 -16 -8 16 -8z" fill="#ffcf5c"/>`),
  boo:()=>svg(`
  <defs>${grad("bo","#ffffff","#e2d6ff")}</defs>
  <ellipse cx="200" cy="358" rx="90" ry="12" fill="#000" opacity=".25"/>
  <path d="M110 330 V185 A90 90 0 0 1 290 185 V330 Q272 306 252 330 Q232 352 210 330 Q190 306 170 330 Q150 352 130 330 Q120 318 110 330Z" fill="url(#bo)" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  ${eye(172,182,18,3,8)}${eye(228,182,18,3,8)}${blush(155,215)}${blush(246,215)}
  <path d="M188 226 q6 -6 12 0 q6 6 12 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <rect x="236" y="236" width="50" height="78" rx="9" fill="${INK}"/><rect x="242" y="244" width="38" height="58" rx="5" fill="#8fd6ff"/>
  <ellipse cx="240" cy="290" rx="16" ry="13" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <g fill="#fff" opacity=".9"><circle cx="300" cy="90" r="6"/><circle cx="320" cy="90" r="6"/><circle cx="340" cy="90" r="6"/></g>`),
  chispa:()=>svg(`
  <defs>${grad("ch","#fff07a","#ff8a1a")}</defs>
  <polygon points="${Array.from({length:24},(_,i)=>{const a=i*Math.PI/12-Math.PI/2,r=i%2?92:150;return (200+r*Math.cos(a)).toFixed(1)+","+(205+r*Math.sin(a)).toFixed(1)}).join(" ")}" fill="url(#ch)" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <ellipse cx="170" cy="188" rx="22" ry="27" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="172" cy="192" r="15" fill="${INK}"/><circle cx="178" cy="184" r="6" fill="#fff"/><circle cx="166" cy="198" r="3" fill="#fff"/>
  <ellipse cx="230" cy="188" rx="22" ry="27" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="232" cy="192" r="15" fill="${INK}"/><circle cx="238" cy="184" r="6" fill="#fff"/><circle cx="226" cy="198" r="3" fill="#fff"/>
  <path d="M168 232 Q200 276 232 232Z" fill="${INK}"/><path d="M186 252 Q200 266 214 252 Q200 244 186 252Z" fill="#ff5a7a"/>
  ${blush(148,228,12)}${blush(252,228,12)}
  <path d="M58 70 l10 -22 4 18 12 -10 -8 26" fill="none" stroke="#ffcf5c" stroke-width="5" stroke-linejoin="round"/>
  <path d="M330 330 l8 -18 4 14 10 -8 -6 20" fill="none" stroke="#ffcf5c" stroke-width="5" stroke-linejoin="round"/>`),
  octavio:()=>svg(`
  <defs>${grad("oc","#f08af5","#9b37b3")}</defs>
  ${TENT.map(d=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>`).join("")}
  ${TENT.map(d=>`<path d="${d}" fill="none" stroke="#c35fd3" stroke-width="20" stroke-linecap="round"/>`).join("")}
  ${[[60,230],[50,320],[350,320],[340,230]].map(([x,y])=>phone(x,y)).join("")}
  <path d="M118 262 Q105 105 200 98 Q295 105 282 262 Q200 285 118 262Z" fill="url(#oc)" stroke="${INK}" stroke-width="6"/>
  <circle cx="160" cy="140" r="11" fill="#fff" opacity=".35"/><circle cx="245" cy="130" r="7" fill="#fff" opacity=".35"/><circle cx="262" cy="170" r="5" fill="#fff" opacity=".35"/>
  ${eye(170,200,20,-8,0)}${eye(230,200,20,8,0)}${blush(150,235)}${blush(250,235)}
  <path d="M185 245 q8 -7 15 0 q7 7 15 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M287 145 q7 14 0 21 q-7 -7 0 -21z" fill="#7fd3ff"/>`),
  narciso:()=>svg(`
  <defs>${grad("nb","#4f8dff","#1c3a9e")}${grad("nf","#38c9b0","#0f6d68")}</defs>
  ${[-4,-3,-2,-1,0,1,2,3,4].map(i=>`<g transform="rotate(${i*16} 200 270)"><ellipse cx="200" cy="165" rx="28" ry="88" fill="url(#nf)" stroke="${INK}" stroke-width="4"/><ellipse cx="200" cy="108" rx="16" ry="20" fill="#ffcf5c"/><ellipse cx="200" cy="110" rx="10" ry="13" fill="#2a5fd6"/><circle cx="200" cy="112" r="5" fill="${INK}"/></g>`).join("")}
  <ellipse cx="200" cy="305" rx="56" ry="68" fill="url(#nb)" stroke="${INK}" stroke-width="6"/>
  <path d="M200 160 L184 126 M200 160 L200 120 M200 160 L216 126" stroke="${INK}" stroke-width="4"/>
  <g fill="#4f8dff" stroke="${INK}" stroke-width="3"><circle cx="184" cy="122" r="7"/><circle cx="200" cy="116" r="7"/><circle cx="216" cy="122" r="7"/></g>
  <circle cx="200" cy="205" r="46" fill="url(#nb)" stroke="${INK}" stroke-width="6"/>
  ${happy(182,200,12)}${happy(220,200,12)}
  <path d="M168 192 l-8 -6 M232 192 l8 -6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M206 178 Q222 168 236 178" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M238 208 L264 216 L238 224Z" fill="#ffb43a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M188 230 Q204 238 222 227" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M308 290 L326 352" stroke="#ffcf5c" stroke-width="11" stroke-linecap="round"/>
  <circle cx="302" cy="258" r="34" fill="#d8f3ff" stroke="#ffcf5c" stroke-width="7"/><path d="M286 246 q8 -10 18 -12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M302 262 c-9 -6 -12 -12 -7 -16 c3 -3 6 -1 7 1 c1 -2 4 -4 7 -1 c5 4 2 10 -7 16z" fill="#ff6b95"/>
  <ellipse cx="262" cy="300" rx="20" ry="36" transform="rotate(-35 262 300)" fill="url(#nb)" stroke="${INK}" stroke-width="5"/>
  <path d="M60 300 l6 12 12 6 -12 6 -6 12 -6 -12 -12 -6 12 -6z" fill="#ffcf5c"/>`),
  lola:()=>svg(`
  <defs>${grad("ll","#fffaf0","#efd8bb")}</defs>
  <ellipse cx="200" cy="378" rx="125" ry="55" fill="url(#ll)" stroke="${INK}" stroke-width="6"/>
  <rect x="160" y="190" width="80" height="190" rx="40" fill="url(#ll)" stroke="${INK}" stroke-width="6"/>
  <rect x="158" y="298" width="84" height="36" rx="6" fill="#ff6b95" stroke="${INK}" stroke-width="4"/><rect x="160" y="306" width="80" height="7" fill="#ffcf5c"/><rect x="160" y="319" width="80" height="7" fill="#38c9b0"/>
  <path d="M150 142 Q122 72 148 50 Q172 80 172 138Z" fill="url(#ll)" stroke="${INK}" stroke-width="5"/><path d="M250 142 Q278 72 252 50 Q228 80 228 138Z" fill="url(#ll)" stroke="${INK}" stroke-width="5"/>
  <path d="M152 120 Q142 88 150 70 M248 120 Q258 88 250 70" stroke="#ffb3c8" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M138 96 v14 M262 96 v14" stroke="${INK}" stroke-width="3"/><circle cx="138" cy="116" r="9" fill="#ff6b95" stroke="${INK}" stroke-width="3"/><circle cx="262" cy="116" r="9" fill="#38c9b0" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="200" cy="172" rx="66" ry="58" fill="url(#ll)" stroke="${INK}" stroke-width="6"/>
  <g fill="#fffaf0" stroke="${INK}" stroke-width="5"><circle cx="172" cy="120" r="22"/><circle cx="228" cy="120" r="22"/><circle cx="200" cy="108" r="25"/></g>
  ${eye(172,170,17,3,3)}${eye(228,170,17,3,3)}
  <path d="M153 170 A19 19 0 0 1 191 170Z M209 170 A19 19 0 0 1 247 170Z" fill="#f8ead6" stroke="${INK}" stroke-width="4"/>
  <path d="M154 166 l-9 -5 M157 159 l-6 -9 M246 166 l9 -5 M243 159 l6 -9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M212 144 Q230 132 248 142" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="200" cy="208" rx="40" ry="27" fill="#f3d4b2" stroke="${INK}" stroke-width="4"/>
  <path d="M186 198 q4 4 8 0 M206 198 q4 4 8 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M186 216 Q202 226 218 212" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  ${blush(150,200,11)}${blush(250,200,11)}
  <path d="M248 214 q10 -8 18 0 q-8 8 -18 0z" fill="#7fd3ff"/><path d="M276 206 h18 M278 218 h14" stroke="#7fd3ff" stroke-width="4" stroke-linecap="round"/>`),
  capi:()=>svg(`
  <defs>${grad("cp","#c99064","#8a5a35")}</defs>
  <path d="M58 140 q-12 -16 0 -32 q12 -16 0 -32 M342 140 q-12 -16 0 -32 q12 -16 0 -32" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/>
  <ellipse cx="117" cy="178" rx="17" ry="13" fill="#6b4228" stroke="${INK}" stroke-width="4"/><ellipse cx="283" cy="178" rx="17" ry="13" fill="#6b4228" stroke="${INK}" stroke-width="4"/>
  <rect x="85" y="168" width="230" height="200" rx="90" fill="url(#cp)" stroke="${INK}" stroke-width="6"/>
  <path d="M148 240 Q163 252 178 240 M222 240 Q237 252 252 240" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${blush(140,262)}${blush(260,262)}
  <rect x="150" y="258" width="100" height="62" rx="31" fill="#a8714a" stroke="${INK}" stroke-width="4"/>
  <path d="M182 278 h10 M208 278 h10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M190 300 Q200 307 210 300" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="200" cy="146" r="32" fill="#ff9a1f" stroke="${INK}" stroke-width="5"/><circle cx="189" cy="136" r="8" fill="#ffd08a"/>
  <path d="M200 114 q14 -18 32 -10 q-14 14 -32 10z" fill="#3fbf6b" stroke="${INK}" stroke-width="3"/>
  <path d="M20 332 Q60 316 100 332 T180 332 T260 332 T340 332 T420 332 V400 H20Z" fill="#8fd6ff" opacity=".88"/>
  <path d="M70 352 q14 -6 28 0 M280 360 q14 -6 28 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`),
  toro:()=>svg(`
  <defs>${grad("tr","#e06a4e","#9c3524")}</defs>
  <path d="M110 150 Q50 135 52 70 Q85 118 128 122Z" fill="#fff1d6" stroke="${INK}" stroke-width="5"/><path d="M240 150 Q300 135 298 70 Q265 118 222 122Z" fill="#fff1d6" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="90" cy="172" rx="26" ry="13" transform="rotate(-20 90 172)" fill="#c24f38" stroke="${INK}" stroke-width="4"/><ellipse cx="260" cy="172" rx="26" ry="13" transform="rotate(20 260 172)" fill="#c24f38" stroke="${INK}" stroke-width="4"/>
  <ellipse cx="175" cy="200" rx="88" ry="82" fill="url(#tr)" stroke="${INK}" stroke-width="6"/>
  <path d="M155 124 q8 -16 20 -4 q10 -14 20 2" fill="none" stroke="#5a1a10" stroke-width="7" stroke-linecap="round"/>
  <path d="M118 160 L158 174 M192 174 L232 160" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  ${[145,205].map(x=>`<circle cx="${x}" cy="194" r="19" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${x} 205 c-12 -8 -15 -15 -10 -20 c3 -3 7 -2 10 2 c3 -4 7 -5 10 -2 c5 5 2 12 -10 20z" fill="#ff2a4d"/>`).join("")}
  <ellipse cx="175" cy="252" rx="62" ry="40" fill="#f5a59a" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="152" cy="250" rx="9" ry="12" fill="${INK}"/><ellipse cx="198" cy="250" rx="9" ry="12" fill="${INK}"/>
  <circle cx="175" cy="290" r="15" fill="none" stroke="#ffcf5c" stroke-width="6"/>
  <g fill="#fff" opacity=".85"><circle cx="98" cy="262" r="14"/><circle cx="78" cy="246" r="10"/><circle cx="252" cy="238" r="12"/><circle cx="270" cy="222" r="9"/></g>
  ${[[300,"4:59"],[344,"3:12"]].map(([y,tt])=>`<rect x="252" y="${y}" width="128" height="36" rx="18" fill="#5ccf86" stroke="${INK}" stroke-width="4"/><path d="M266 ${y+10} l14 8 -14 8z" fill="#fff"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M288 ${y+12}v12 M296 ${y+8}v20 M304 ${y+13}v10 M312 ${y+9}v18 M320 ${y+14}v8"/></g><text x="352" y="${y+24}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Inter,sans-serif">${tt}</text>`).join("")}
  <circle cx="378" cy="296" r="18" fill="#ff2a4d" stroke="${INK}" stroke-width="3"/><text x="378" y="302" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Inter,sans-serif">47</text>`),
};
function pandillaSVG(nombre){const f=P[String(nombre||"").toLowerCase()];return f?f():"";}
root.pandillaSVG=pandillaSVG;root.PANDILLA=Object.keys(P);
if(typeof module!=="undefined")module.exports={pandillaSVG};
})(typeof window!=="undefined"?window:globalThis);
