/* Stickers, papeles y cajas del árbol. Todo está dibujado en SVG. */
(function () {
  var ID = new URLSearchParams(location.search).get("a"); window.MIO = !ID || ID === "estalin"; if (MIO) document.documentElement.classList.add("corp");
  var T = function (txt, color, w) { return '<rect x="' + (50 - w / 2) + '" y="30" width="' + w + '" height="40" rx="20" fill="' + color + '"/><text x="50" y="57" text-anchor="middle" font-family="Titulo" font-weight="700" font-size="19" fill="#fff">' + txt + '</text>'; };
  var gorro = function (t) { return '<g transform="' + t + '"><path d="M0 24C4 6 18 -4 36 2C44 5 48 14 50 24Z" fill="#D7263D"/><path d="M36 2C46 0 54 6 57 14" fill="none" stroke="#D7263D" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="18" r="6" fill="#fff" stroke="#C9D3EA" stroke-width="1.5"/><rect x="-4" y="20" width="58" height="11" rx="5.5" fill="#fff" stroke="#C9D3EA" stroke-width="1.5"/></g>'; };
  window.STICKERS = [
    { n: "Estrella", s: '<path d="M50 8L60 36L90 38L66 56L75 86L50 68L25 86L34 56L10 38L40 36Z" fill="#FFB71B" stroke="#FFB71B" stroke-width="5" stroke-linejoin="round"/><path d="M50 8L50 68L25 86L34 56L10 38L40 36Z" fill="#FFD05E"/><circle cx="42" cy="46" r="3.2" fill="#3A2A12"/><circle cx="59" cy="46" r="3.2" fill="#3A2A12"/><path d="M44 53Q50 60 57 53" fill="none" stroke="#3A2A12" stroke-width="3" stroke-linecap="round"/>' },
    { n: "Corazón", s: '<path d="M50 86C18 62 10 46 12 32C15 14 38 10 50 28C62 10 85 14 88 32C90 46 82 62 50 86Z" fill="#E0246F"/><path d="M24 40C22 30 28 24 35 25" fill="none" stroke="#FF8DB8" stroke-width="5" stroke-linecap="round"/><path d="M50 74C30 58 24 50 22 46" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round" opacity=".8"/>' },
    { n: "Colibrí", s: '<path d="M60 40C72 14 88 8 94 10C92 28 84 44 66 52Z" fill="#12A7A0"/><path d="M54 40C56 16 66 4 74 4C78 20 74 36 62 50Z" fill="#37CFC2"/><path d="M36 34C50 30 66 42 66 58C66 70 58 78 48 84C44 70 34 60 30 48Z" fill="#1B9C5A"/><path d="M34 46C42 56 46 68 48 84C56 80 60 74 62 68C52 64 44 54 34 46Z" fill="#A5E05F"/><path d="M50 78L40 97L50 91L58 96L58 76Z" fill="#0E6F63"/><circle cx="32" cy="38" r="12" fill="#1B9C5A"/><path d="M25 45C28 51 36 52 42 47C38 43 32 42 25 45Z" fill="#E0246F"/><path d="M22 36L2 30" stroke="#33294F" stroke-width="3.4" stroke-linecap="round"/><circle cx="29" cy="35" r="2.8" fill="#16122B"/><circle cx="30" cy="34" r="1" fill="#fff"/>' },
    { n: "Cuy navideño", s: '<ellipse cx="52" cy="66" rx="38" ry="24" fill="#C97B3B"/><path d="M50 43C70 42 90 52 90 68C88 84 70 90 54 90C62 76 60 56 50 43Z" fill="#FFF3DF"/><circle cx="30" cy="58" r="21" fill="#C97B3B"/><path d="M30 37C25 48 25 62 22 76C30 80 38 78 42 73C38 60 37 48 36 38Z" fill="#FFF3DF"/><ellipse cx="46" cy="44" rx="8" ry="7" fill="#9C5524"/><circle cx="22" cy="57" r="3.4" fill="#2A1710"/><circle cx="23" cy="56" r="1.1" fill="#fff"/><circle cx="40" cy="58" r="3.4" fill="#2A1710"/><circle cx="41" cy="57" r="1.1" fill="#fff"/><ellipse cx="30" cy="66" rx="4" ry="2.8" fill="#E77E8F"/><path d="M26 71Q30 74 34 71" fill="none" stroke="#2A1710" stroke-width="2" stroke-linecap="round"/><ellipse cx="34" cy="89" rx="7" ry="3.6" fill="#E9A08F"/><ellipse cx="72" cy="89" rx="7" ry="3.6" fill="#E9A08F"/>' + gorro("translate(10 12) rotate(-8) scale(.8)") },
    { n: "Alpaca", s: '<path d="M34 94L34 70L46 70L46 94ZM66 94L66 70L78 70L78 94Z" fill="#E6D9C6"/><path d="M28 62C26 50 40 46 48 48C60 44 84 46 86 62C88 78 76 82 66 80C54 84 34 82 28 62Z" fill="#FFF8EC"/><path d="M26 66C22 50 22 36 26 26C36 20 46 24 46 34C46 46 48 54 50 60Z" fill="#FFF8EC"/><path d="M26 12L30 24L36 22ZM46 10L38 22L45 25Z" fill="#E6D9C6"/><circle cx="35" cy="22" r="10" fill="#FFF8EC"/><ellipse cx="31" cy="35" rx="12" ry="10" fill="#F2E2CB"/><circle cx="29" cy="30" r="2.6" fill="#2A1710"/><circle cx="40" cy="30" r="2.6" fill="#2A1710"/><path d="M27 38Q31 42 35 38" fill="none" stroke="#2A1710" stroke-width="2" stroke-linecap="round"/><path d="M22 47Q36 55 49 46L50 55Q36 64 22 56Z" fill="#E0246F"/><path d="M42 55L52 78L60 74L50 53Z" fill="#E0246F"/><path d="M26 52L46 52M47 62L54 60M50 69L57 66" stroke="#FFB71B" stroke-width="3"/><path d="M58 50Q70 46 80 52L80 66Q70 70 58 66Z" fill="#2D47B8"/><path d="M60 58L64 53L69 58L74 53L78 58" fill="none" stroke="#FFB71B" stroke-width="3"/>' },
    { n: "Rosa", s: '<path d="M50 94C50 78 51 70 50 56" stroke="#157F4B" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 82C36 84 28 76 26 66C40 64 48 72 50 82ZM51 74C62 74 72 68 74 58C62 56 53 64 51 74Z" fill="#23A866"/><path d="M24 34C22 14 40 6 50 10C62 4 80 14 76 34C74 52 62 62 50 62C38 62 26 52 24 34Z" fill="#E0246F"/><path d="M24 34C34 30 46 38 50 62C38 62 26 52 24 34Z" fill="#B8124F"/><path d="M76 34C66 30 54 38 50 62C62 62 74 52 76 34Z" fill="#F2558F"/><path d="M38 26C40 16 60 16 62 26C62 34 52 38 50 46C48 38 38 34 38 26Z" fill="#FF8DB8"/><path d="M45 25C47 21 55 21 56 26C56 30 50 31 50 36" fill="none" stroke="#B8124F" stroke-width="2.6" stroke-linecap="round"/>' },
    { n: "Galleta de jengibre", s: '<path d="M50 8C62 8 69 17 68 27C67 33 64 37 61 39C72 38 84 36 88 42C92 50 82 54 66 56C66 64 74 76 78 84C80 94 66 96 60 88L50 72L40 88C34 96 20 94 22 84C26 76 34 64 34 56C18 54 8 50 12 42C16 36 28 38 39 39C36 37 33 33 32 27C31 17 38 8 50 8Z" fill="#B8692E"/><circle cx="43" cy="23" r="3" fill="#fff"/><circle cx="57" cy="23" r="3" fill="#fff"/><path d="M42 30Q50 37 58 30" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><circle cx="50" cy="48" r="3.6" fill="#E0246F"/><circle cx="50" cy="60" r="3.6" fill="#23A866"/><path d="M18 40L21 49M82 40L79 49M25 80L35 85M75 80L65 85" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' },
    { n: "Muñeco de nieve", s: '<circle cx="50" cy="70" r="24" fill="#EAF2FF"/><circle cx="50" cy="38" r="18" fill="#F7FAFF"/><path d="M30 50Q50 60 70 50L70 58Q50 67 30 58Z" fill="#12A7A0"/><path d="M62 56L70 78L61 80L55 60Z" fill="#12A7A0"/><rect x="34" y="18" width="32" height="6" rx="3" fill="#33294F"/><rect x="39" y="3" width="22" height="17" rx="3" fill="#33294F"/><rect x="39" y="13" width="22" height="5" fill="#E0246F"/><circle cx="44" cy="35" r="2.6" fill="#16122B"/><circle cx="57" cy="35" r="2.6" fill="#16122B"/><path d="M50 39L66 43L50 45Z" fill="#FF7A2F"/><circle cx="48" cy="72" r="2.6" fill="#33294F"/><circle cx="48" cy="82" r="2.6" fill="#33294F"/>' },
    { n: "Taza de chocolate", s: '<path d="M74 46C94 42 96 72 72 72" fill="none" stroke="#2D47B8" stroke-width="8"/><path d="M18 38L78 38L74 82C73 90 66 92 60 92L36 92C30 92 23 90 22 82Z" fill="#2D47B8"/><ellipse cx="48" cy="38" rx="30" ry="9" fill="#6B3A1E"/><rect x="32" y="28" width="14" height="11" rx="4" fill="#fff" transform="rotate(-10 39 33)"/><rect x="49" y="29" width="14" height="11" rx="4" fill="#FFD9E6" transform="rotate(12 56 34)"/><path d="M26 64L34 56L42 64L50 56L58 64L66 56L72 62" fill="none" stroke="#FFB71B" stroke-width="4" stroke-linejoin="round"/><path d="M38 22C34 16 42 12 38 5M56 22C52 16 60 12 56 5" fill="none" stroke="#B9C6E8" stroke-width="4" stroke-linecap="round"/>' },
    { n: "Campana", s: '<circle cx="50" cy="80" r="9" fill="#C9820A"/><path d="M50 22C70 22 74 40 75 54C76 66 82 70 86 76L14 76C18 70 24 66 25 54C26 40 30 22 50 22Z" fill="#FFB71B"/><path d="M36 36C32 44 33 56 30 66" fill="none" stroke="#FFE19A" stroke-width="5" stroke-linecap="round"/><path d="M50 22C40 6 20 8 22 18C24 28 40 26 50 22ZM50 22C60 6 80 8 78 18C76 28 60 26 50 22Z" fill="#D7263D"/><circle cx="50" cy="21" r="6" fill="#A8142A"/>' },
    { n: "Bastón", s: '<path d="M40 92L40 36C40 12 72 12 72 36L72 42" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M40 92L40 36C40 12 72 12 72 36L72 42" fill="none" stroke="#D7263D" stroke-width="15" stroke-dasharray="11 11"/><path d="M40 62C28 48 12 54 16 62C20 70 32 68 40 62ZM40 62C52 48 68 54 64 62C60 70 48 68 40 62Z" fill="#23A866"/><circle cx="40" cy="62" r="5.5" fill="#157F4B"/>' },
    { n: "Copo de nieve", s: '<g stroke="#3C8FE0" stroke-width="6" stroke-linecap="round" fill="none"><path d="M50 10V90M15 30L85 70M85 30L15 70"/><path d="M40 16L50 26L60 16M40 84L50 74L60 84M16 43L29 39L27 25M84 57L71 61L73 75M84 43L71 39L73 25M16 57L29 61L27 75" stroke-width="5"/></g><circle cx="50" cy="50" r="7" fill="#9AD0FF"/>' },
    { n: "Feliz Navidad", s: T("Feliz Navidad", "#D7263D", 132), w: 1.5 },
    { n: "Te quiero", s: T("Te quiero", "#E0246F", 98), w: 1.15 },
    { n: "Un abrazo", s: T("Un abrazo", "#12867F", 104), w: 1.2 },
    { n: "Gracias", s: T("¡Gracias!", "#2D47B8", 94), w: 1.12 }
  ];
  window.stickerSVG = function (k) {
    var t = STICKERS[k]; if (!t) return "";
    var w = t.w || 1, vb = w > 1 ? [50 - 56 * w, 22, 112 * w, 56] : [-6, -6, 112, 112];
    return '<svg viewBox="' + vb.join(" ") + '" aria-hidden="true"><g class="borde">' + t.s + "</g>" + t.s + "</svg>";
  };

  /* Papeles: color de base y motivo bordado */
  window.PAPELES = [
    ["Fucsia", "#E0246F", '<path d="M5 5h5M15 15h5" stroke="#FFC2DA" stroke-width="2.6" stroke-linecap="round"/>'],
    ["Maíz", "#FFB71B", '<path d="M10 3L16 10L10 17L4 10Z" fill="none" stroke="#D7263D" stroke-width="2"/><circle cx="10" cy="10" r="1.8" fill="#D7263D"/>'],
    ["Algodón", "#F8F9FF", '<path d="M10 17V7M10 13C6 13 4 10 4 7C8 7 10 9 10 13ZM10 11C14 11 16 8 16 5C12 5 10 7 10 11Z" fill="#23A866" stroke="#157F4B" stroke-width="1"/><circle cx="10" cy="4.5" r="2.4" fill="#E0246F"/>'],
    ["Laguna", "#12A7A0", '<path d="M0 7L5 2L10 7L15 2L20 7M0 17L5 12L10 17L15 12L20 17" fill="none" stroke="#D5FFF3" stroke-width="2"/>'],
    ["Páramo", "#1E8C56", '<path d="M10 4V16M4 10H16M6 6L14 14M14 6L6 14" stroke="#FFD766" stroke-width="1.8" stroke-linecap="round"/>'],
    ["Rayas", "#D7263D", '<path d="M5 0V20" stroke="#fff" stroke-width="4"/><path d="M13 0V20" stroke="#FFB71B" stroke-width="1.8" stroke-dasharray="3 2"/>'],
    ["Violeta", "#7440C2", '<g fill="#FFC2DA"><circle cx="10" cy="5.6" r="2.7"/><circle cx="14.4" cy="9" r="2.7"/><circle cx="12.7" cy="14" r="2.7"/><circle cx="7.3" cy="14" r="2.7"/><circle cx="5.6" cy="9" r="2.7"/></g><circle cx="10" cy="10.2" r="2.2" fill="#FFB71B"/>'],
    ["Cielo", "#8CC6F5", '<path d="M10 4V16M4.8 7L15.2 13M15.2 7L4.8 13" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'],
    ["Añil", "#1B3A7D", '<path d="M0 20L20 0M-5 5L5 -5M15 25L25 15" stroke="#E0B44C" stroke-width="1.8"/>'],
    ["Corporativo", "#2B57AE", '<path d="M5 5H15L14 8H11.500V15L10 17L8.500 15V8H6Z" fill="#FFC22E"/>']
  ];
  window.LAZOS = [["Maíz", "#FFB71B", "#D98F00"], ["Blanco", "#FFFFFF", "#C9D3EA"], ["Rojo", "#D7263D", "#9D1327"], ["Verde", "#23A866", "#126B3F"], ["Fucsia", "#FF5C9E", "#C21A5E"], ["Añil", "#2D47B8", "#1B2C7C"], ["Celeste", "#8CC6F5", "#4A8CC4"], ["Oro", "#FFC22E", "#B98412"]];
  window.FORMAS = ["Cuadrada", "Alta", "Larga", "Bolsa"];
  var G = [[12, 46, 76, 58], [24, 30, 52, 74], [2, 62, 96, 42], [18, 40, 64, 64]];
  window.defsPapeles = function () {
    return "<defs>" + PAPELES.map(function (p, i) { return '<pattern id="pp' + i + '" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="' + p[1] + '"/>' + p[2] + "</pattern>"; }).join("") + "</defs>";
  };
  window.regaloSVG = function (f, p, l) {
    f = G[f] ? f : 0; p = PAPELES[p] ? p : 0; l = LAZOS[l] ? l : 0;
    var g = G[f], x = g[0], y = g[1], w = g[2], h = g[3], c = LAZOS[l][1], o = LAZOS[l][2], cx = x + w / 2, th = 13;
    var lazo = function (yy) { return '<path d="M' + cx + " " + yy + "C" + (cx - 8) + " " + (yy - 24) + " " + (cx - 30) + " " + (yy - 22) + " " + (cx - 27) + " " + (yy - 9) + "C" + (cx - 25) + " " + (yy - 1) + " " + (cx - 10) + " " + yy + " " + cx + " " + yy + 'Z" fill="' + c + '"/><path d="M' + cx + " " + yy + "C" + (cx + 8) + " " + (yy - 24) + " " + (cx + 30) + " " + (yy - 22) + " " + (cx + 27) + " " + (yy - 9) + "C" + (cx + 25) + " " + (yy - 1) + " " + (cx + 10) + " " + yy + " " + cx + " " + yy + 'Z" fill="' + c + '"/><path d="M' + (cx - 4) + " " + (yy - 3) + "C" + (cx - 10) + " " + (yy - 13) + " " + (cx - 20) + " " + (yy - 14) + " " + (cx - 20) + " " + (yy - 8) + "M" + (cx + 4) + " " + (yy - 3) + "C" + (cx + 10) + " " + (yy - 13) + " " + (cx + 20) + " " + (yy - 14) + " " + (cx + 20) + " " + (yy - 8) + '" fill="none" stroke="' + o + '" stroke-width="3" stroke-linecap="round"/><path d="M' + (cx - 2) + " " + yy + "L" + (cx - 15) + " " + (yy + 17) + "L" + (cx - 7) + " " + (yy + 15) + "L" + (cx - 4) + " " + (yy + 20) + "L" + (cx + 1) + " " + (yy + 2) + "M" + (cx + 2) + " " + yy + "L" + (cx + 15) + " " + (yy + 17) + "L" + (cx + 7) + " " + (yy + 15) + "L" + (cx + 4) + " " + (yy + 20) + "L" + (cx - 1) + " " + (yy + 2) + '" fill="' + c + '" stroke="' + o + '" stroke-width=".8"/><circle cx="' + cx + '" cy="' + yy + '" r="6" fill="' + o + '"/>'; };
    if (f === 3) {
      return '<svg viewBox="-4 0 108 108" aria-hidden="true"><ellipse cx="50" cy="104" rx="40" ry="4" fill="#0B1240" opacity=".35"/><g class="tapa"><path d="M34 42C34 14 66 14 66 42" fill="none" stroke="' + o + '" stroke-width="4"/></g><path d="M18 40L23 35L28 40L33 35L38 40L43 35L48 40L53 35L58 40L63 35L68 40L73 35L78 40L82 37L86 104L14 104Z" fill="url(#pp' + p + ')"/><path d="M50 38L82 37L86 104L70 104Z" fill="#0B1240" opacity=".1"/><path d="M20 98L80 98" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3.4" opacity=".75"/>' + lazo(64) + "</svg>";
    }
    return '<svg viewBox="-4 0 108 108" aria-hidden="true"><ellipse cx="' + cx + '" cy="104" rx="' + (w / 2 + 4) + '" ry="4" fill="#0B1240" opacity=".35"/><rect x="' + x + '" y="' + (y + 4) + '" width="' + w + '" height="' + (h - 4) + '" rx="3" fill="url(#pp' + p + ')"/><rect x="' + (x + w * .72) + '" y="' + (y + 4) + '" width="' + (w * .28) + '" height="' + (h - 4) + '" fill="#0B1240" opacity=".12"/><rect x="' + (cx - 6) + '" y="' + (y + th) + '" width="12" height="' + (h - th) + '" fill="' + c + '"/><path d="M' + (cx - 3.6) + " " + (y + th) + "V" + (y + h) + "M" + (cx + 3.6) + " " + (y + th) + "V" + (y + h) + '" stroke="' + o + '" stroke-width="1" stroke-dasharray="3 2.4"/><rect x="' + x + '" y="' + (y + th) + '" width="' + w + '" height="4" fill="#0B1240" opacity=".2"/><g class="tapa"><rect x="' + (x - 3) + '" y="' + y + '" width="' + (w + 6) + '" height="' + th + '" rx="3" fill="url(#pp' + p + ')"/><rect x="' + (x - 3) + '" y="' + y + '" width="' + (w + 6) + '" height="' + th + '" rx="3" fill="#fff" opacity=".16"/><rect x="' + (cx - 6) + '" y="' + y + '" width="12" height="' + th + '" fill="' + c + '"/><path d="M' + x + " " + (y + th - 2.6) + "H" + (x + w) + '" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 3.4" opacity=".7"/>' + lazo(y) + "</g></svg>";
  };

  /* Árbol bordado en punto satín, sobre lienzo */
  function azar(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hsl(h, s, l) { return "hsl(" + h + " " + s + "% " + l + "%)"; }
  function hoja(c, r, x, y, L, W, a, H, S, l) {
    c.save(); c.translate(x, y); c.rotate(a); c.lineWidth = 1.9; c.lineCap = "round";
    for (var t = 0; t < L; t += 1.45) {
      var k = t / L, w = W * Math.pow(Math.sin(Math.PI * Math.pow(k, .72)), .85), adel = Math.min(L, t + W * .62);
      c.strokeStyle = hsl(H, S, l + 9 + r() * 7); c.beginPath(); c.moveTo(adel, 0); c.lineTo(t, -w); c.stroke();
      c.strokeStyle = hsl(H, S, l - 7 + r() * 6); c.beginPath(); c.moveTo(adel, 0); c.lineTo(t, w); c.stroke();
    }
    c.restore();
  }
  function nudo(c, r, x, y, R, H, S, l) { for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283; c.strokeStyle = hsl(H, S, l + (Math.sin(a + 2.4) * 9) + r() * 4); c.lineWidth = 2; c.beginPath(); c.moveTo(x + Math.cos(a) * R, y + Math.sin(a) * R); c.lineTo(x + Math.cos(a + 1.9) * R * .35, y + Math.sin(a + 1.9) * R * .35); c.stroke(); } }
  function flor(c, r, x, y, R, n, H, S, l, giro) {
    for (var i = 0; i < n; i++) { var a = giro + i / n * 6.283; hoja(c, r, x + Math.cos(a) * R * .16, y + Math.sin(a) * R * .16, R, R * (n > 6 ? .24 : .36), a, H, S, l); }
    nudo(c, r, x, y, R * .26, H === 44 ? 338 : H === 43 ? 216 : 44, 98, 56);
  }
  function estrella(c, r, x, y, R) { for (var k = 0; k < 2; k++) for (var i = 0; i < 8; i++) { if ((i % 2) === k) continue; var a = i / 8 * 6.283 - Math.PI / 2; hoja(c, r, x, y, (i % 2 ? .62 : 1) * R, R * .17, a, i % 2 ? 36 : 46, 100, i % 2 ? 54 : 60); } nudo(c, r, x, y, R * .16, 0, 0, 94); }
  window.planArbol = function () {
    var r = azar(27), ps = [], i, j;
    for (i = 0; i < 26; i++) (function (i) { ps.push(function (c) { c.lineWidth = 3; c.lineCap = "round"; for (var q = 0; q < 7; q++) { c.strokeStyle = hsl(24, 52, 30 + r() * 14); c.beginPath(); c.moveTo(368 + q * 9.6 + r() * 3, 770 + i * 4.4); c.lineTo(376 + q * 9.6, 780 + i * 4.4); c.stroke(); } }); })(i);
    var N = 10;
    for (i = 0; i < N; i++) {
      var y = 742 - i * 62, hw = 322 * Math.pow(1 - i / (N + .9), .92) + 12, n = Math.max(5, Math.round(17 - i * 1.25));
      for (var fila = 0; fila < 2; fila++) for (j = 0; j < n; j++) {
        var m = j % 2 ? n - 1 - (j - 1) / 2 : j / 2, u = n > 1 ? m / (n - 1) * 2 - 1 : 0; if (fila) u *= .8;
        (function (u, y, hw, fila, i) {
          ps.push(function (c) {
            var L = (98 - i * 4.6) * (fila ? .92 : 1) * (.93 + r() * .14), x = 400 + u * hw * .74, yy = y - 30 - fila * 30 - Math.abs(u) * 14, tono = r();
            hoja(c, r, x, yy, L, L * .165, Math.PI / 2 - u * .98 + (r() - .5) * .12, tono < .2 ? 96 : 146 + r() * 16, tono < .2 ? 50 : 62, tono < .2 ? 37 : 19 + fila * 6 + r() * 6);
          });
        })(u, y, hw, fila, i);
      }
    }
    ps.push(function (c) { c.lineCap = "round"; for (var q = 0; q < 46; q++) { var x = 352 + q * 2.15 + r() * 2, y = 884 + r() * 5; c.strokeStyle = ["#2E8B2F", "#3FA53A", "#57BC45", "#7AD35A"][r() * 4 | 0]; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 12, y - 17 - r() * 15); c.stroke(); } });
    CABLES.forEach(function (pts) { ps.push(function (c) { c.lineJoin = "round"; c.beginPath(); pts.forEach(function (p, i) { c[i ? "lineTo" : "moveTo"](p[0], p[1]); }); c.strokeStyle = "#0B2E22"; c.lineWidth = 5; c.stroke(); c.strokeStyle = "#2F6B4C"; c.lineWidth = 1.8; c.setLineDash([7, 6]); c.stroke(); c.setLineDash([]); }); });
    FOCOS.forEach(function (f) { ps.push(function (c) { foco(c, f, false); }); });
    var F = [[400, 752, 30, 8, 338, 88, 54], [262, 738, 27, 5, 44, 100, 56], [540, 738, 27, 5, 12, 92, 58], [138, 738, 23, 8, 270, 62, 62], [664, 738, 23, 8, 338, 88, 58], [318, 636, 27, 8, 12, 92, 58], [490, 630, 28, 8, 44, 100, 56], [402, 545, 27, 5, 270, 62, 64], [280, 520, 20, 5, 338, 88, 56], [524, 524, 21, 5, 190, 78, 62], [345, 440, 23, 8, 44, 100, 56], [462, 438, 22, 8, 12, 92, 58], [400, 356, 21, 5, 338, 88, 56], [402, 268, 17, 5, 270, 62, 64]];
    if (MIO) F.forEach(function (f, i) { var q = [[216, 82, 56], [43, 88, 56], [214, 45, 90]][i % 3]; f[4] = q[0]; f[5] = q[1]; f[6] = q[2]; });
    F.forEach(function (f, i) { ps.push(function (c) { flor(c, r, f[0], f[1], f[2], f[3], f[4], f[5], f[6], i * .7); }); });
    ps.push(function (c) { estrella(c, r, 400, 112, 84); });
    return ps;
  };
  /* Guirnaldas de focos: cinco circuitos de color que se turnan */
  var FOCO = [["#FF3347", "255,60,74"], ["#FFC22E", "255,190,60"], ["#3FA4FF", "80,170,255"], ["#FF4FB8", "255,90,190"], ["#FFF3CF", "255,232,180"]];
  if (MIO) FOCO = [["#FFC22E", "255,186,50"], ["#3F86FF", "60,130,255"], ["#FFF3CF", "255,232,180"], ["#FFB030", "255,160,40"], ["#7CC4FF", "100,185,255"]];
  var CABLES = [], FOCOS = [];
  [[222, 1], [304, -1], [388, 1], [474, -1], [562, 1], [652, -1]].forEach(function (g) {
    var i = (742 - g[0]) / 62, hw = (322 * Math.pow(Math.max(0, 1 - i / 10.9), .92) + 12) * .9 + 10, y = g[0], s = g[1] * (6 + hw * .05), pts = [], k;
    for (k = 0; k <= 60; k++) { var u = k / 60, q = 1 - u; pts.push([400 + (u * 2 - 1) * hw, y + s * (u * 2 - 1) + 4 * u * q * (26 + hw * .13)]); }
    CABLES.push(pts);
    var paso = 54, acc = paso * .45; for (k = 1; k < pts.length; k++) { var d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); acc += d; if (acc >= paso) { acc -= paso; FOCOS.push([pts[k][0], pts[k][1], FOCOS.length % 5, (FOCOS.length % 3 - 1) * .28]); } }
  });
  function foco(c, f, prendido) {
    c.save(); c.translate(f[0], f[1]); c.rotate(f[3]);
    c.fillStyle = "#123B2A"; c.fillRect(-5, -3, 10, 9);
    c.beginPath(); c.moveTo(-6, 6); c.bezierCurveTo(-12, 15, -8, 24, 0, 31); c.bezierCurveTo(8, 24, 12, 15, 6, 6); c.closePath(); c.fillStyle = FOCO[f[2]][0];
    if (prendido) { c.fill(); var g = c.createRadialGradient(0, 16, 0, 0, 16, 11); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.45, "rgba(255,255,255,.75)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fill(); }
    else { c.fill(); c.fillStyle = "rgba(10,16,60,.34)"; c.fill(); c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, 11); c.quadraticCurveTo(-6, 16, -3, 21); c.stroke(); }
    c.restore();
  }
  /* Una capa por circuito: el foco encendido, su halo sobre las ramas y su reflejo en el césped */
  window.CIRCUITOS = FOCO.length;
  window.pintarLuz = function (c, n) {
    FOCOS.forEach(function (f) {
      if (f[2] !== n) return; var x = f[0] - Math.sin(f[3]) * 16, y = f[1] + 16, col = FOCO[n][1], g = c.createRadialGradient(x, y, 0, x, y, 66);
      g.addColorStop(0, "rgba(" + col + ",.9)"); g.addColorStop(.2, "rgba(" + col + ",.5)"); g.addColorStop(.5, "rgba(" + col + ",.13)"); g.addColorStop(1, "rgba(" + col + ",0)"); c.fillStyle = g; c.fillRect(x - 88, y - 88, 176, 176);
    });
    FOCOS.forEach(function (f) { if (f[2] === n) foco(c, f, true); });
    c.save(); c.translate(130 + n * 135, 868); c.scale(1, .24); var p = c.createRadialGradient(0, 0, 0, 0, 0, 190); p.addColorStop(0, "rgba(" + FOCO[n][1] + ",.2)"); p.addColorStop(1, "rgba(" + FOCO[n][1] + ",0)"); c.fillStyle = p; c.fillRect(-190, -190, 380, 380); c.restore();
  };
  window.pintarEstrellaLuz = function (c) {
    var g = c.createRadialGradient(400, 112, 0, 400, 112, 190); g.addColorStop(0, "rgba(255,226,140,.85)"); g.addColorStop(.25, "rgba(255,205,90,.4)"); g.addColorStop(1, "rgba(255,200,80,0)"); c.fillStyle = g; c.fillRect(210, -78, 380, 380);
  };
  /* Césped sintético: fibras cortas y parejas, franjas de corte y rizo café entre las hebras */
  window.pintarCesped = function (c, W, H, cx, cy, rx) {
    var r = azar(41), y, x, k, T = [["#2E8B2F", "#3FA53A", "#57BC45", "#7AD35A"], ["#237A2B", "#318F33", "#45A63C", "#62BF4C"]];
    var f = c.createLinearGradient(0, 0, 0, H); f.addColorStop(0, "#2C8330"); f.addColorStop(1, "#1F6B28"); c.fillStyle = f; c.fillRect(0, 13, W, H);
    c.lineCap = "round";
    for (y = 12; y < H + 16; y += 3.2 + 2.6 * Math.min(1, y / 190)) {
      var p = Math.min(1, y / 190), alto = 8 + p * 9, sep = 2.3 + p * 1.3, G = {};
      for (x = -4 + r() * sep; x < W + 4; x += sep * (.7 + r() * .6)) {
        var fr = Math.floor((x - cx) / (46 + p * 62) + 100.5) % 2, q = r(), t = q < .035 ? "#B59A5B" : T[fr][q * 4 | 0], inc = (r() - .5) * 6; if (!G[t]) G[t] = [];
        G[t].push(x, y + r() * 2, x + inc, y - alto * (.75 + r() * .35), inc * .2);
      }
      c.lineWidth = 1.25 + p * .7; for (t in G) { c.strokeStyle = t; c.beginPath(); for (k = 0; k < G[t].length; k += 5) { c.moveTo(G[t][k], G[t][k + 1]); c.quadraticCurveTo(G[t][k] + G[t][k + 4], (G[t][k + 1] + G[t][k + 3]) / 2, G[t][k + 2], G[t][k + 3]); } c.stroke(); }
    }
    c.save(); c.globalCompositeOperation = "source-atop"; c.translate(cx, cy); c.scale(1, .2); var s = c.createRadialGradient(0, 0, 0, 0, 0, rx); s.addColorStop(0, "rgba(6,32,30,.5)"); s.addColorStop(.55, "rgba(6,32,30,.24)"); s.addColorStop(1, "rgba(6,22,40,0)"); c.fillStyle = s; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore();
  };
  window.pintarFondo = function (c, W, H) {
    if (MIO) return;
    var r = azar(9), i;
    c.lineCap = "round";
    [[.62, "rgba(160,182,255,.34)"], [.645, "rgba(160,182,255,.24)"], [.67, "rgba(160,182,255,.16)"]].forEach(function (m) {
      c.strokeStyle = m[1]; c.lineWidth = 2.2; c.setLineDash([9, 7]); c.beginPath();
      var b = m[0] * H; c.moveTo(-10, b + 40);
      c.bezierCurveTo(W * .1, b, W * .16, b - H * .2, W * .22, b - H * .24); c.lineTo(W * .255, b - H * .225); c.lineTo(W * .285, b - H * .243);
      c.bezierCurveTo(W * .36, b - H * .14, W * .5, b + 30, W * .62, b + 10); c.bezierCurveTo(W * .72, b - 10, W * .78, b - H * .12, W * .84, b - H * .13); c.bezierCurveTo(W * .9, b - H * .12, W * .96, b, W + 10, b + 20); c.stroke();
    });
    c.setLineDash([]);
    for (i = 0; i < 46; i++) { var x = r() * W, y = r() * H * .5, s = 2 + r() * 3.4; c.strokeStyle = "rgba(255,255,255," + (.28 + r() * .5) + ")"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x + s, y + s); c.moveTo(x + s, y - s); c.lineTo(x - s, y + s); c.stroke(); }
  };
})();
