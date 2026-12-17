/* Máquina de frutas: la luz da vueltas y cae en una casilla. Monedas de juego, sin valor en dinero. */
(function () {
  "use strict";
  var $ = function (i) { return document.getElementById(i); };
  var F = {
    manzana: ["Manzana", 4, '<path d="M32 20C24 12 8 16 8 34C8 50 20 60 27 59C30 58 34 58 37 59C44 60 56 50 56 34C56 16 40 12 32 20Z" fill="#E32B3C"/><path d="M15 32C15 25 19 21 24 21" stroke="#FF9AA2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M32 20C32 13 34 8 38 5" stroke="#6B3A1E" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 13C42 5 52 6 55 9C51 17 42 18 36 13Z" fill="#4FB84A"/>'],
    naranja: ["Naranja", 5, '<circle cx="32" cy="36" r="24" fill="#FF8A1F"/><path d="M17 30C19 23 24 19 30 18" stroke="#FFC58A" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#E06E08"><circle cx="38" cy="30" r="1.6"/><circle cx="44" cy="40" r="1.6"/><circle cx="33" cy="44" r="1.6"/><circle cx="25" cy="40" r="1.6"/><circle cx="40" cy="50" r="1.6"/></g><path d="M32 13C36 4 48 4 52 8C47 16 38 17 32 13Z" fill="#3FA53A"/><circle cx="32" cy="14" r="3" fill="#2C7A2A"/>'],
    melon: ["Melón", 5, '<circle cx="32" cy="35" r="24" fill="#B9CF6A"/><path d="M32 11C20 20 20 50 32 59M32 11C44 20 44 50 32 59M12 24C22 31 42 31 52 24M9 40C22 47 42 47 55 40" fill="none" stroke="#F3F6D0" stroke-width="2.6"/><path d="M34 60C22 46 30 30 56 30C60 46 50 60 34 60Z" fill="#8FAE45"/><path d="M36 57C27 46 33 34 54 33C56 46 48 56 36 57Z" fill="#FFB25E"/><path d="M40 50C38 45 42 40 49 39C50 45 46 50 40 50Z" fill="#FFE0A8"/><path d="M32 11L34 4" stroke="#6C7F33" stroke-width="4" stroke-linecap="round"/>'],
    uva: ["Uva", 8, '<g fill="#7B3FC4"><circle cx="18" cy="25" r="8"/><circle cx="32" cy="24" r="8"/><circle cx="46" cy="25" r="8"/><circle cx="25" cy="36" r="8"/><circle cx="39" cy="36" r="8"/><circle cx="32" cy="48" r="8"/></g><g fill="#B98AF0"><circle cx="16" cy="22" r="2.4"/><circle cx="30" cy="21" r="2.4"/><circle cx="44" cy="22" r="2.4"/><circle cx="23" cy="33" r="2.4"/><circle cx="37" cy="33" r="2.4"/><circle cx="30" cy="45" r="2.4"/></g><path d="M32 18C32 12 33 8 37 4" stroke="#6B3A1E" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M34 13C40 4 52 6 55 12C48 19 40 19 34 13Z" fill="#4FB84A"/>'],
    sandia: ["Sandía", 8, '<path d="M4 24C6 46 18 58 32 58C46 58 58 46 60 24Z" fill="#2C8B3B"/><path d="M8 24C10 43 20 53 32 53C44 53 54 43 56 24Z" fill="#DFF3C2"/><path d="M11 24C13 40 22 49 32 49C42 49 51 40 53 24Z" fill="#F0384C"/><g fill="#2A1710"><ellipse cx="22" cy="31" rx="2" ry="3"/><ellipse cx="32" cy="30" rx="2" ry="3"/><ellipse cx="42" cy="31" rx="2" ry="3"/><ellipse cx="27" cy="40" rx="2" ry="3"/><ellipse cx="37" cy="40" rx="2" ry="3"/></g>'],
    campana: ["Campana", 15, '<circle cx="32" cy="53" r="6" fill="#B9770B"/><path d="M32 12C45 12 48 24 48 34C49 42 53 45 56 50L8 50C11 45 15 42 16 34C16 24 19 12 32 12Z" fill="#FFC22E"/><path d="M23 22C20 28 21 35 19 42" stroke="#FFE9AE" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="32" cy="10" r="5" fill="#D7263D"/>'],
    estrella: ["Estrella Tesis", 15, '<path d="M32 3L40.500 22L61 24L45.500 38L50 59L32 48L14 59L18.500 38L3 24L23.500 22Z" fill="#FFC22E" stroke="#B98412" stroke-width="2" stroke-linejoin="round"/><path d="M22 23H43L40 29H35V42L30 47V29H24Z" fill="#10264F"/>']
  };
  var ORDEN = ["campana", "manzana", "naranja", "uva", "manzana", "melon", "sandia", "naranja", "estrella", "melon", "manzana", "uva", "naranja", "sandia", "manzana", "melon"];
  var LLAVES = ["manzana", "naranja", "melon", "uva", "sandia", "campana", "estrella"];
  var MSJ = ["Que en tu mesa no falte comida ni con quién compartirla.", "Hoy te cayó la fruta. Ojalá en el 2027 te caiga todo lo demás.", "Gracias por pasar por mi árbol. Un abrazo para ti y tu familia.", "Llama hoy a esa persona con la que hace tiempo no hablas. Es buen regalo.", "Que cierres el año con salud y con las cuentas claras.", "Si este año fue duro, ya casi se acaba. Te deseo uno mejor.", "Que te toque el pedazo más grande del pavo.", "Descansa estos días. Lo pendiente puede esperar hasta enero.", "Te deseo una Nochebuena tranquila, con los tuyos cerca.", "Que el Niño lleve trabajo, salud y buenas noticias a tu casa.", "Guarda un poco de esta suerte para el año nuevo.", "Un pristiño con miel, un canelazo y buena compañía. Eso te deseo."];
  function svg(k) { return '<svg viewBox="0 0 64 64" aria-hidden="true">' + F[k][2] + "</svg>"; }
  function lee(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function guarda(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  var mon = parseInt(lee("arbol:monedas"), 10), ap = {}, ocupado = false, celdas = [], luz = 8, M, quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, mi = Math.random() * MSJ.length | 0;
  if (!(mon >= 0 && mon < 1e6)) mon = 20;
  LLAVES.forEach(function (k) { ap[k] = 0; });
  function total() { return LLAVES.reduce(function (a, k) { return a + ap[k]; }, 0); }

  /* Mueble pequeño que se para en el césped */
  window.maquinaSVG = function () {
    var b = "", i; for (i = 0; i < 9; i++) b += '<circle class="b' + i % 3 + '" cx="' + (16 + i * 11) + '" cy="9" r="3.4"/><circle class="b' + (i + 1) % 3 + '" cx="' + (16 + i * 11) + '" cy="37" r="3.4"/>';
    var f = ["manzana", "sandia", "melon", "uva", "", "naranja", "campana", "manzana", "estrella"], g = ""; f.forEach(function (k, i) { var x = 19 + (i % 3) * 28, y = 48 + (i / 3 | 0) * 25; g += '<rect class="v' + [0, 1, 2, 7, 9, 3, 6, 5, 4][i] + '" x="' + x + '" y="' + y + '" width="26" height="23" rx="3" fill="#0C1C40"/>' + (k ? '<svg x="' + (x + 3) + '" y="' + (y + 1.5) + '" width="20" height="20" viewBox="0 0 64 64">' + F[k][2] + "</svg>" : '<text x="' + (x + 13) + '" y="' + (y + 16) + '" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="13" fill="#FFC22E">20</text>'); });
    return '<svg viewBox="0 0 120 190" aria-hidden="true"><ellipse cx="60" cy="185" rx="58" ry="5" fill="#06162C" opacity=".45"/><path d="M8 46H112V180C112 184 109 186 106 186H14C11 186 8 184 8 180Z" fill="#2B57AE"/><path d="M96 46H112V180C112 184 109 186 106 186H96Z" fill="#1A3A7C"/><rect x="4" y="2" width="112" height="42" rx="9" fill="#10264F" stroke="#E0B44C" stroke-width="2.5"/><text x="60" y="28.500" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="14.500" fill="#fff">JUEGA GRATIS</text><g class="bombillos">' + b + '</g><rect x="14" y="44" width="92" height="82" rx="5" fill="#E0B44C"/><rect x="16" y="46" width="88" height="78" rx="4" fill="#1A3A7C"/>' + g + '<path d="M6 130H114L110 148H10Z" fill="#C9CED5"/><circle cx="26" cy="139" r="5" fill="#E32B3C"/><circle cx="42" cy="139" r="5" fill="#FF8A1F"/><circle cx="58" cy="139" r="5" fill="#4FB84A"/><circle cx="74" cy="139" r="5" fill="#7B3FC4"/><circle cx="93" cy="139" r="6.500" fill="#FFC22E"/><rect x="34" y="156" width="52" height="19" rx="4" fill="#0C1C40"/><path d="M40 171C44 166 50 168 52 171C56 165 66 166 68 171C72 167 78 168 80 171V173H40Z" fill="#E0B44C"/></svg>';
  };

  function pinta() {
    $("mMon").textContent = mon; LLAVES.forEach(function (k) { $("ap-" + k).textContent = ap[k]; $("ap-" + k).parentNode.classList.toggle("con", ap[k] > 0); });
    $("mGirar").disabled = ocupado || !total(); $("mBorrar").disabled = ocupado || !total();
  }
  function prende(n) { celdas.forEach(function (e, i) { var d = (n - i + 16) % 16; e.className = "celda" + (i === n ? " luz" : ocupado && d === 1 ? " c1" : ocupado && d === 2 ? " c2" : ""); }); }
  function reglas() {
    $("mReglas").textContent = M.premio ? "Premio mayor: un trabajo de investigación gratis de Tesis. Apuesta a la estrella: si la luz cae ahí, entras al sorteo en ese momento. Hay un solo premio, hasta el 6 de enero, y sale en promedio una de cada 1.000 jugadas. Cuentan tus primeras " + M.por_dia + " jugadas del día." : "El premio mayor ya no está disponible. Puedes seguir jugando por las monedas y los mensajes.";
  }
  function arma() {
    var t = $("mTablero"), pos = [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [5, 4], [5, 3], [5, 2], [5, 1], [4, 1], [3, 1], [2, 1]];
    ORDEN.forEach(function (k, i) { var e = document.createElement("div"), p = pos[(i + 10) % 16]; e.className = "celda"; e.style.gridArea = p[0] + "/" + p[1]; e.innerHTML = svg(k); t.appendChild(e); celdas.push(e); });
    LLAVES.forEach(function (k) {
      var b = document.createElement("button"); b.type = "button"; b.className = "apuesta"; b.setAttribute("aria-label", "Apostar una moneda a " + F[k][0] + ", paga por " + F[k][1]); b.innerHTML = svg(k) + '<small>x' + F[k][1] + '</small><b id="ap-' + k + '">0</b>';
      b.onclick = function () { if (ocupado) return; if (total() >= mon) { $("mDice").textContent = "Ya pusiste todas tus monedas. Toca Girar."; return; } if (ap[k] >= 9) return; ap[k]++; suena("moneda"); $("mDice").textContent = "Apuestas " + total() + (total() === 1 ? " moneda." : " monedas."); pinta(); }; $("mApuestas").appendChild(b);
    });
    $("mBorrar").onclick = function () { LLAVES.forEach(function (k) { ap[k] = 0; }); $("mDice").textContent = "Elige tus frutas."; pinta(); };
    $("mGirar").onclick = gira; $("mSeguir").onclick = function () { $("mGana").hidden = true; $("mGirar").focus(); };
  }
  function gira() {
    if (ocupado || !total()) return; if (total() > mon) { LLAVES.forEach(function (k) { ap[k] = 0; }); pinta(); $("mDice").textContent = "No te alcanza para repetir esa apuesta. Elige otra vez."; return; }
    var puesto = total(); ocupado = true; mon -= puesto; pinta(); $("mDice").textContent = "Girando…";
    M.rpc("arbol_jugar", { p_arbol: M.id, p_estrella: ap.estrella > 0 }).then(function (r) {
      var n = (r.celda | 0) % 16, pasos = 48 + (n - luz + 16) % 16, i = 0; if (quieto) { luz = n; return fin(r, n); }
      (function paso() { if (i >= pasos) return setTimeout(function () { fin(r, n); }, 260); luz = (luz + 1) % 16; i++; prende(luz); suena("tic"); var q = pasos - i; setTimeout(paso, i < 8 ? 130 - i * 11 : q > 16 ? 42 : 42 + Math.pow(1 - q / 16, 2) * 300); })();
    }).catch(function (e) { ocupado = false; mon += puesto; $("mDice").textContent = e.message; pinta(); });
  }
  function fin(r, n) {
    ocupado = false; prende(n); var k = ORDEN[n], g = ap[k] * F[k][1]; M.premio = !!r.premio; reglas(); celdas[n].classList.add("gano");
    if (g) {
      mon += g; mi = (mi + 1) % MSJ.length; $("mDice").textContent = F[k][0] + ": ganaste " + g + " monedas."; $("mGanaT").textContent = "¡" + F[k][0] + "! Ganaste " + g + " monedas"; $("mGanaM").textContent = MSJ[mi]; $("mPremio").hidden = true; $("mFirma").hidden = false;
      if (r.codigo) { guarda("arbol:premio", r.codigo); premio(r.codigo); suena("premio"); } else suena("gana");
      fuegosCaja(celdas[n], ["#FFC22E", "#3F86FF", "#FFFFFF", "#E32B3C"]); setTimeout(function () { $("mGana").hidden = false; $("mSeguir").focus(); }, quieto ? 0 : 850);
    } else { suena("pierde"); $("mDice").textContent = "Cayó en " + F[k][0].toLowerCase() + "." + (r.con_premio === false && M.premio ? " Hoy ya usaste tus jugadas con premio mayor." : " Prueba otra vez."); }
    if (mon < 1) { mon = 20; $("mDice").textContent += " Te regalo 20 monedas más."; }
    guarda("arbol:monedas", mon); pinta();
  }
  function premio(c) { $("mGanaT").textContent = "¡Ganaste un trabajo de investigación gratis!"; $("mGanaM").textContent = "Escríbeme por WhatsApp con este código para reclamarlo. Guárdalo: vale una sola vez."; $("mPremio").hidden = false; $("mCodigo").textContent = c; $("mWa").href = "https://wa.me/593985568519?text=" + encodeURIComponent("Hola Estalin, gané el trabajo de investigación gratis en la máquina de tu árbol. Mi código es " + c); }
  window.abreMaquina = function (o) {
    M = o; if (!celdas.length) arma(); reglas(); prende(luz); pinta(); $("mGana").hidden = true; var c = lee("arbol:premio"); $("mMio").hidden = !c; if (c) $("mMio").onclick = function () { premio(c); $("mFirma").hidden = false; $("mGana").hidden = false; };
    if (!total()) $("mDice").textContent = "Elige tus frutas."; $("dMaquina").showModal(); suena("moneda");
  };
})();
