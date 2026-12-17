// Cupi · personaje de Flechazo (@flechazo.latam): un corazón con alas y arco, tierno y pícaro.
// cupiSVG(expresion, opciones) -> string <svg> (viewBox 0 0 600 600, fondo transparente)
// expresiones: "feliz" | "enamorado" | "guino" | "pensando" | "sorprendido" | "ups" | "apunta" | "triste"
// alias del motor (compatibles con escenas antiguas): neutral→feliz, alerta→sorprendido, calma→feliz, lupa→apunta
// opciones: { brillo: 0..1 (resplandor), id: prefijo único para defs }
(function (root) {
  const ALIAS = { neutral: "feliz", alerta: "sorprendido", calma: "feliz", lupa: "apunta" };
  const heart = (s = 1, fill = "#ff2e6a") =>
    `<path transform="scale(${s})" d="M0 30 C-40 4 -48 -26 -36 -42 C-24 -55 -7 -48 0 -35 C7 -48 24 -55 36 -42 C48 -26 40 4 0 30Z" fill="${fill}"/>`;
  function cupiSVG(expr = "feliz", o = {}) {
    expr = ALIAS[expr] || expr;
    const id = o.id || ("cp" + Math.random().toString(36).slice(2, 7));
    const br = o.brillo == null ? 1 : o.brillo;
    const ink = "#3a0a1f";
    // ojos
    const eyeOpen = (x) => `<ellipse cx="${x}" cy="268" rx="30" ry="37" fill="#fff"/><circle cx="${x + 6}" cy="276" r="18" fill="${ink}"/><circle cx="${x + 13}" cy="266" r="7" fill="#fff"/><circle cx="${x - 2}" cy="286" r="3.5" fill="#fff"/>`;
    const eyes = {
      feliz: eyeOpen(245) + eyeOpen(355),
      enamorado: `<g transform="translate(245 270)">${heart(1.15, "#ff1f55")}</g><g transform="translate(355 270)">${heart(1.15, "#ff1f55")}</g><g fill="#fff" opacity=".85"><circle cx="232" cy="252" r="7"/><circle cx="342" cy="252" r="7"/></g>`,
      guino: eyeOpen(245) + `<path d="M325 272 Q355 250 385 272" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>`,
      pensando: `<ellipse cx="245" cy="268" rx="30" ry="37" fill="#fff"/><circle cx="258" cy="254" r="17" fill="${ink}"/><circle cx="264" cy="246" r="6" fill="#fff"/><ellipse cx="355" cy="268" rx="30" ry="37" fill="#fff"/><circle cx="368" cy="254" r="17" fill="${ink}"/><circle cx="374" cy="246" r="6" fill="#fff"/><path d="M215 222 L272 214 M330 210 L388 224" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      sorprendido: `<ellipse cx="245" cy="266" rx="33" ry="42" fill="#fff"/><circle cx="245" cy="268" r="12" fill="${ink}"/><ellipse cx="355" cy="266" rx="33" ry="42" fill="#fff"/><circle cx="355" cy="268" r="12" fill="${ink}"/><path d="M212 212 Q245 196 272 210 M328 210 Q355 196 388 212" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      ups: eyeOpen(245) + eyeOpen(355) + `<path d="M214 226 L270 236 M330 236 L386 226" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      apunta: `<ellipse cx="245" cy="268" rx="30" ry="37" fill="#fff"/><circle cx="252" cy="274" r="18" fill="${ink}"/><circle cx="259" cy="264" r="7" fill="#fff"/><path d="M325 268 Q355 258 385 268" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/><path d="M214 226 L270 238" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      triste: `<ellipse cx="245" cy="272" rx="28" ry="32" fill="#fff"/><circle cx="248" cy="282" r="16" fill="${ink}"/><circle cx="254" cy="274" r="6" fill="#fff"/><ellipse cx="355" cy="272" rx="28" ry="32" fill="#fff"/><circle cx="358" cy="282" r="16" fill="${ink}"/><circle cx="364" cy="274" r="6" fill="#fff"/><path d="M215 236 L270 224 M330 224 L385 236" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><path d="M228 306 Q222 326 230 334 Q240 326 234 306Z" fill="#7fd3ff"/>`,
    }[expr] || "";
    const mouth = {
      feliz: `<path d="M262 330 Q300 372 338 330" fill="${ink}"/><path d="M280 352 Q300 364 320 352 Q300 344 280 352Z" fill="#ff7a9c"/>`,
      enamorado: `<path d="M266 334 Q300 362 334 334" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`,
      guino: `<path d="M262 334 Q305 368 342 326" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><path d="M330 340 Q340 356 326 360" fill="#ff7a9c"/>`,
      pensando: `<path d="M276 344 Q296 334 326 346" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      sorprendido: `<ellipse cx="300" cy="346" rx="20" ry="26" fill="${ink}"/>`,
      ups: `<path d="M264 346 Q282 334 300 346 Q318 358 336 346" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      apunta: `<path d="M276 340 Q300 352 326 336" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      triste: `<path d="M272 356 Q300 334 328 356" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
    }[expr] || "";
    // extras por expresión
    const bow = `<g><path d="M462 150 Q540 270 462 390" fill="none" stroke="#ffcf5c" stroke-width="12" stroke-linecap="round"/><line x1="462" y1="150" x2="462" y2="390" stroke="#fff" stroke-width="3.5"/></g>`;
    const arrowShot = `<line x1="372" y1="270" x2="560" y2="270" stroke="#ffcf5c" stroke-width="9" stroke-linecap="round"/><g transform="translate(560 270) rotate(90)">${heart(0.55, "#ff2e6a")}</g><path d="M372 270 L352 254 M372 270 L352 286" stroke="#ff9ccb" stroke-width="7" stroke-linecap="round"/>`;
    const extra = {
      feliz: bow,
      enamorado: `<g opacity=".95"><g transform="translate(110 150) rotate(-15)">${heart(0.7, "#ff5c8a")}</g><g transform="translate(500 120) rotate(12)">${heart(0.55, "#ff9ccb")}</g><g transform="translate(520 430) rotate(-8)">${heart(0.45, "#ff5c8a")}</g></g>`,
      guino: bow + `<g fill="#ffcf5c"><path d="M120 120 l8 22 22 8 -22 8 -8 22 -8 -22 -22 -8 22 -8Z"/></g>`,
      pensando: `<g fill="#fff"><circle cx="455" cy="170" r="12"/><circle cx="485" cy="130" r="18"/><ellipse cx="520" cy="80" rx="44" ry="32"/></g><text x="520" y="94" text-anchor="middle" font-size="40" font-weight="900" fill="#ff2e6a" font-family="Inter,sans-serif">?</text>`,
      sorprendido: `<g transform="translate(470 170)"><path d="M0 -58 L50 30 H-50Z" fill="#ffcf5c" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><rect x="-6" y="-26" width="12" height="34" rx="5" fill="${ink}"/><circle cx="0" cy="20" r="7" fill="${ink}"/></g>`,
      ups: `<g transform="translate(470 120)"><line x1="0" y1="0" x2="0" y2="150" stroke="#e8e3ee" stroke-width="10" stroke-linecap="round"/><path d="M5 4 H95 L75 36 L95 68 H5Z" fill="#ff2a3d"/></g><path d="M392 214 Q384 236 394 246 Q406 236 398 214Z" fill="#7fd3ff"/>`,
      apunta: bow + arrowShot,
      triste: `<g transform="translate(470 150) rotate(20)" opacity=".9"><path d="M0 30 C-40 4 -48 -26 -36 -42 C-24 -55 -7 -48 0 -35 L-6 -10 L8 4 L-2 22Z" fill="#9a7a8a"/><path d="M6 28 C40 4 48 -26 36 -42 C24 -55 8 -48 2 -36 L-2 -10 L12 4 L4 22Z" fill="#9a7a8a" transform="translate(10 6)"/></g>`,
    }[expr] || "";
    return `<svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b95"/><stop offset="1" stop-color="#e0144f"/></linearGradient>
 <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffd6e6"/></linearGradient>
 <filter id="${id}g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${14 * br + 1}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<g fill="url(#${id}w)" stroke="#ffb3cf" stroke-width="4">
 <path d="M168 300 C90 236 40 286 52 340 C88 324 128 322 168 330Z"/><path d="M160 334 C82 296 46 360 70 402 C104 378 136 368 170 364Z"/>
 <path d="M432 300 C510 236 560 286 548 340 C512 324 472 322 432 330Z"/><path d="M440 334 C518 296 554 360 530 402 C496 378 464 368 430 364Z"/>
</g>
<path filter="url(#${id}g)" d="M300 515 C175 430 122 356 122 282 C122 208 180 170 234 176 C266 180 288 198 300 222 C312 198 334 180 366 176 C420 170 478 208 478 282 C478 356 425 430 300 515Z" fill="url(#${id}h)" stroke="#9a0f3d" stroke-width="7"/>
<path d="M176 230 C196 200 226 196 246 204" fill="none" stroke="#ffc2d6" stroke-width="12" stroke-linecap="round" opacity=".8"/>
<ellipse cx="212" cy="322" rx="22" ry="12" fill="#ffa3c0" opacity=".85"/><ellipse cx="388" cy="322" rx="22" ry="12" fill="#ffa3c0" opacity=".85"/>
${eyes}
${mouth}
${extra}
</svg>`;
  }
  root.cupiSVG = cupiSVG;
  if (typeof module !== "undefined") module.exports = { cupiSVG };
})(typeof window !== "undefined" ? window : globalThis);
