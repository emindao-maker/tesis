(function () {
  "use strict";
  var API = "https://aenbhxfelijfruuzgtkb.supabase.co/rest/v1/rpc/", KEY = "sb_publishable_ibEGAmQgq6fgGVCP2qpkOw_zr3F-iYq";
  var $ = function (i) { return document.getElementById(i); };
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ID = (new URLSearchParams(location.search).get("a") || "estalin").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 20);
  var ver = { }, clave = "", ids = {}, primera = true, abierto = false;

  function lee(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function guarda(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  var h = location.hash.match(/^#dueno=([A-Za-z0-9_-]{10,60})(&nuevo)?$/), recien = !!(h && h[2]);
  if (h) { guarda("arbol:" + ID, h[1]); guarda("arbol:mio", ID); clave = h[1]; history.replaceState(null, "", location.pathname + location.search); }
  else clave = lee("arbol:" + ID);

  var ERR = { vacio: "Escribe un mensaje o pega un sticker antes de enviarlo.", muy_largo: "La tarjeta quedó muy cargada. Quita parte del dibujo y vuelve a intentar.", espera: "Se hicieron muchos envíos desde esta conexión. Vuelve a intentar en una hora.", lleno: "Ya no caben más regalos en este árbol.", clave: "Tu enlace privado no es válido para este árbol.", todavia_no: "Todavía no es 25 de diciembre.", sin_arbol: "Este árbol no existe. Revisa el enlace.", formato: "La imagen no es válida. Prueba con una captura del QR." };
  function rpc(f, d) {
    return fetch(API + f, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify(d) }).then(function (r) {
      return r.text().then(function (t) { var j = t ? JSON.parse(t) : null; if (!r.ok) throw new Error(ERR[j && j.message] || "No se pudo completar. Vuelve a intentar en un momento."); return j; });
    }, function () { throw new Error("No hay conexión. Revisa tu internet y vuelve a intentar."); });
  }
  var gT; function globo(t) { $("globo").textContent = t; $("globo").classList.add("si"); clearTimeout(gT); gT = setTimeout(function () { $("globo").classList.remove("si"); }, 3200); }
  function abre(d) { if (!d.open) d.showModal(); d.scrollTop = 0; }
  function copia(t, m) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { globo(m); }, function () { globo("Mantén presionado el enlace para copiarlo."); }); }
  document.querySelectorAll("dialog").forEach(function (d) {
    d.querySelector(".cerrar").onclick = function () { d.close(); };
    d.addEventListener("click", function (e) { if (e.target === d && d.id !== "dRegalo" && d.id !== "dAjustes") d.close(); });
  });

  /* Escena */
  $("defs").innerHTML = defsPapeles();
  var plan, pintadas = 0, marcha;
  function escena(animar, pausa) {
    var cv = $("tela"), caja = cv.parentNode, H = caja.clientHeight, W = Math.min(document.querySelector(".escena").clientWidth + (innerWidth < 900 ? 32 : 0), 900), dpr = Math.min(devicePixelRatio || 1, 2.5);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px";
    var c = cv.getContext("2d"); c.scale(dpr, dpr); pintarFondo(c, W, H);
    var k = H / 890; c.translate(W / 2 - 400 * k, 0); c.scale(k, k);
    plan = planArbol(); pintadas = 0; $("luces").classList.remove("si"); cancelAnimationFrame(marcha);
    if (!animar) { plan.forEach(function (p) { p(c); }); luces(); return; }
    var t0 = performance.now() + (pausa || 0), dur = 1900;
    (function paso(t) { var q = Math.max(0, Math.min(plan.length, Math.ceil(plan.length * (t - t0) / dur))); while (pintadas < q) plan[pintadas++](c); if (pintadas < plan.length) marcha = requestAnimationFrame(paso); else luces(); })(t0);
  }
  function luces() {
    var z = $("luces"), w = z.clientWidth, h = z.clientHeight, d = Math.min(devicePixelRatio || 1, 2), k = w / 920; z.textContent = "";
    for (var n = 0; n <= CIRCUITOS; n++) { var l = document.createElement("canvas"), x = l.getContext("2d"); l.width = w * d; l.height = h * d; x.scale(d * k, d * k); x.translate(60, 60); if (n < CIRCUITOS) { l.style.animationDelay = -(n * .8) + "s"; pintarLuz(x, n); } else { l.className = "astro"; pintarEstrellaLuz(x); } z.appendChild(l); }
    z.classList.add("si");
  }
  var cesW = 0, cesH = 0;
  function cesped() {
    var m = document.querySelector("main"), M = m.getBoundingClientRect(), t = $("tela").parentNode.getBoundingClientRect(), g = $("cesped"), an = document.documentElement.clientWidth, top = Math.round(t.top - M.top + t.height * .885), al = Math.round(M.height - top);
    if (Math.abs(an - cesW) < 1 && Math.abs(al - cesH) < 1) { g.style.top = top + "px"; return; }
    cesW = an; cesH = al; var d = Math.min(devicePixelRatio || 1, 2); g.width = an * d; g.height = al * d; g.style.cssText = "top:" + top + "px;left:" + -M.left + "px;width:" + an + "px;height:" + al + "px";
    var c = g.getContext("2d"); c.scale(d, d); pintarCesped(c, an, al, t.left + t.width / 2, t.height * .115, t.width * .46);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { cesped(); }).observe(document.querySelector("main")); else cesped();
  var intro = $("intro"), espera = 0;
  if (recien) intro.remove(); else { espera = 2000; var quitaIntro = function () { intro.remove(); }; intro.addEventListener("animationend", function (e) { if (e.target === intro) quitaIntro(); }); setTimeout(quitaIntro, 4000); }
  escena(!quieto, espera);
  var anchoPrev = innerWidth, rT; addEventListener("resize", function () { if (innerWidth === anchoPrev) return; anchoPrev = innerWidth; clearTimeout(rT); rT = setTimeout(function () { escena(false); }, 200); });

  /* Datos del árbol */
  function plural(n, a, b) { return n + " " + (n === 1 ? a : b); }
  function fecha() { return new Date(ver.abre).toLocaleDateString("es-EC", { day: "numeric", month: "long", timeZone: "America/Guayaquil" }); }
  function falta() { return Math.ceil((new Date(ver.abre) - new Date(ver.ahora)) / 864e5); }
  function pinta() {
    var n = ver.nombre, d = falta(), r = ver.regalos, dueno = !!clave; abierto = d <= 0;
    $("titulo").textContent = n ? "El árbol de " + n : "Mi árbol de regalos"; document.title = $("titulo").textContent;
    $("bajada").textContent = dueno ? (abierto ? "Ya es hora. Toca cada regalo para abrirlo." : "Comparte el enlace para que te dejen regalos. Los abres el " + fecha() + ".") : "Déjale un regalo con un mensaje. " + (abierto ? "Lo podrá abrir enseguida." : "Se abre el " + fecha() + ".");
    $("cuenta").textContent = (r.length ? plural(r.length, "regalo", "regalos") + " bajo el árbol." : "Todavía no hay regalos." + (dueno ? "" : " Deja el primero.")) + (d > 0 ? (d === 1 ? " Falta 1 día." : " Faltan " + d + " días.") : "");
    $("btnDinero").hidden = !ver.hay_qr; $("dueno").hidden = !dueno; $("btnDejar").hidden = false;
    var ancho = innerWidth >= 900, n2 = r.length; $("pila").style.setProperty("--g", (ancho ? (n2 <= 6 ? 92 : n2 <= 16 ? 74 : 60) : (n2 <= 4 ? 86 : n2 <= 10 ? 70 : 57)) + "px");
    var vivos = {}; r.forEach(function (g) { vivos[g.id] = 1; });
    Array.from($("pila").children).forEach(function (b) { if (b.dataset.id && !vivos[b.dataset.id]) { delete ids[b.dataset.id]; b.remove(); } });
    r.forEach(function (g) {
      if (ids[g.id]) return; ids[g.id] = 1;
      var b = document.createElement("button"); b.type = "button"; b.dataset.id = g.id; b.setAttribute("aria-label", "Un regalo"); b.innerHTML = regaloSVG(g.forma, g.papel, g.lazo);
      if (!primera) { b.className = "nuevo"; }
      b.addEventListener("animationend", function (e) { if (e.animationName === "caer") b.classList.remove("nuevo"); });
      b.onclick = function () { toca(g, b); }; $("pila").appendChild(b);
    });
    primera = false;
  }
  var extras = {};
  function cargaExtras() {
    return rpc("arbol_extras", { p_arbol: ID }).then(function (x) {
      if (!x) return; extras = x; var p = $("pila"), r = $("regaloTodos"), m = $("maquina");
      if (x.para_todos && !r) {
        r = document.createElement("button"); r.type = "button"; r.id = "regaloTodos"; r.setAttribute("aria-label", "Regalo para ti, ábrelo"); r.innerHTML = regaloSVG(0, MIO ? 9 : 6, MIO ? 7 : 0) + "<span>Para ti, ábreme</span>"; r.onclick = abreTodos; p.insertBefore(r, p.firstChild);
      } else if (!x.para_todos && r) r.remove();
      if (x.maquina && !m) { m = document.createElement("button"); m.type = "button"; m.id = "maquina"; m.setAttribute("aria-label", "Jugar gratis en la máquina de frutas"); m.innerHTML = maquinaSVG(); m.onclick = function () { abreMaquina({ rpc: rpc, id: ID, premio: extras.premio, por_dia: extras.por_dia }); }; p.appendChild(m); document.documentElement.classList.add("conMaquina"); }
    });
  }
  function abreTodos() {
    var b = $("regaloTodos"), cols = ["#2B57AE", "#FFC22E", "#FFFFFF", "#7CC4FF"]; if (b.dataset.show) return; b.dataset.show = "1"; if (!quieto) b.classList.add("carga");
    fuegos(b, { colores: cols, corto: true, suave: quieto, alExplotar: function () {
      b.classList.remove("carga"); if (!quieto) b.classList.add("roto");
      setTimeout(function () {
        delete b.dataset.show; b.classList.remove("roto"); if (document.querySelector("dialog[open]")) return;
        var t = tarjetaLeida({ mensaje: extras.para_todos, dibujo: [], stickers: [{ k: 12, x: 62, y: 86, r: -6, s: 1.1 }, { k: 4, x: 22, y: 80, r: 6, s: 1.15 }] }), c = $("abrirCuerpo"); c.textContent = ""; $("avAbrir").textContent = ""; $("btnQuitar").hidden = true; c.appendChild(t[0]); $("hAbrir").textContent = "De " + quien() + " para ti"; abre($("dAbrir")); ajusta(t[1]); suena("abrir");
      }, quieto ? 0 : 1000);
    } });
  }
  function carga() {
    return rpc("arbol_ver", { p_arbol: ID }).then(function (j) { if (!j) throw new Error(ERR.sin_arbol); ver = j; pinta(); });
  }
  function fallo(e) { if (!ver.abre) { $("bajada").textContent = e.message; if (e.message === ERR.sin_arbol) { $("btnDejar").hidden = true; } } }
  carga().then(function () { if (recien) { $("hAjustes").textContent = "Tu árbol está listo"; ajustes(); } }, fallo);
  cargaExtras().catch(function () { });
  setInterval(function () { if (!document.hidden) carga().catch(fallo); }, 40000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) carga().catch(fallo); });
  var mio = lee("arbol:mio"); if (mio && mio !== ID) { $("irMio").href = "?a=" + encodeURIComponent(mio); $("irMio").hidden = false; }

  /* Tarjeta: texto, stickers y dibujo */
  var pegs = [], trazos = [], sel = -1, modo = "stickers", color = 0, COL = ["#D81B64", "#2D47B8", "#1E8C56", "#F08A00", "#1A2257"];
  var reg = { forma: 0, papel: 0, lazo: 0 }, TOPE = 1400;
  function ajusta(el) { var t = 8; el.style.setProperty("--t", t + "cqw"); while (t > 4.4 && el.scrollHeight > el.clientHeight + 1) { t -= .3; el.style.setProperty("--t", t + "cqw"); } }
  $("mensaje").addEventListener("input", function () { ajusta(this); $("av1").textContent = ""; });
  function dPath(p) { var s = "M" + p[0] + " " + p[1]; if (p.length < 5) return s + "L" + (p[0] + 1) + " " + p[1]; for (var i = 2; i < p.length - 2; i += 2) s += "Q" + p[i] + " " + p[i + 1] + " " + (p[i] + p[i + 2]) / 2 + " " + (p[i + 1] + p[i + 3]) / 2; return s + "L" + p[p.length - 2] + " " + p[p.length - 1]; }
  function num(v, a, b, d) { v = Number(v); return isFinite(v) ? Math.max(a, Math.min(b, v)) : d; }
  function ponTrazos(svg, ts) {
    svg.textContent = ""; (Array.isArray(ts) ? ts : []).slice(0, 400).forEach(function (t) {
      if (!t || !Array.isArray(t.p) || t.p.length < 2) return; var p = t.p.slice(0, 3000).map(function (v) { return num(v, 0, 1200, 0); });
      var e = document.createElementNS("http://www.w3.org/2000/svg", "path"); e.setAttribute("d", dPath(p)); e.setAttribute("stroke", COL[t.c] || COL[0]); svg.appendChild(e);
    });
  }
  function ponPeg(caja, p, etiqueta) {
    var k = num(p.k, 0, STICKERS.length - 1, 0) | 0, b = document.createElement(etiqueta); b.className = "pegado";
    b.style.left = num(p.x, 0, 100, 50) + "%"; b.style.top = num(p.y, 0, 100, 50) + "%"; b.style.setProperty("--r", num(p.r, -360, 360, 0) + "deg"); b.style.setProperty("--s", num(p.s, .4, 2.6, 1)); b.style.setProperty("--w", STICKERS[k].w || 1);
    b.innerHTML = stickerSVG(k); caja.appendChild(b); return b;
  }
  function pintaPegs() {
    var c = $("pegados"); c.textContent = "";
    pegs.forEach(function (p, i) {
      var b = ponPeg(c, p, "button"); b.type = "button"; b.setAttribute("aria-label", STICKERS[p.k].n); if (i === sel) b.classList.add("sel");
      b.addEventListener("pointerdown", function (e) {
        e.preventDefault(); marca(i); var caja = $("tarjeta").getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, px = p.x, py = p.y; b.setPointerCapture(e.pointerId);
        b.onpointermove = function (m) { p.x = +num(px + (m.clientX - x0) / caja.width * 100, 4, 96).toFixed(1); p.y = +num(py + (m.clientY - y0) / caja.height * 100, 4, 96).toFixed(1); b.style.left = p.x + "%"; b.style.top = p.y + "%"; };
        b.onpointerup = b.onpointercancel = function () { b.onpointermove = null; };
      });
      b.addEventListener("focus", function () { marca(i); });
      b.addEventListener("keydown", function (e) { var m = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (m) { e.preventDefault(); p.x = num(p.x + m[0], 4, 96); p.y = num(p.y + m[1], 4, 96); b.style.left = p.x + "%"; b.style.top = p.y + "%"; } else if (e.key === "Delete" || e.key === "Backspace") { pegs.splice(i, 1); sel = -1; pintaPegs(); } });
    });
    $("ajuste").hidden = sel < 0;
  }
  function marca(i) { sel = i; Array.from($("pegados").children).forEach(function (b, j) { b.classList.toggle("sel", j === i); }); $("ajuste").hidden = i < 0; }
  $("mensaje").addEventListener("focus", function () { marca(-1); });
  STICKERS.forEach(function (s, k) {
    var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Pegar " + s.n); if (s.w) b.className = "largo"; b.innerHTML = stickerSVG(k);
    b.onclick = function () {
      if (pegs.length >= 12) { $("av1").textContent = "Caben hasta 12 stickers en la tarjeta."; return; }
      var sitios = [[76, 80], [26, 82], [50, 66], [78, 52], [22, 56], [50, 86], [80, 22], [50, 44], [20, 30], [64, 34], [36, 72], [66, 70]];
      var q = sitios[pegs.length]; pegs.push({ k: k, x: s.w ? num(q[0], 30, 70) : q[0], y: q[1], r: pegs.length % 2 ? -8 : 7, s: 1 }); sel = pegs.length - 1; $("av1").textContent = ""; pintaPegs(); suena("sticker");
    }; $("bandeja").appendChild(b);
  });
  $("ajuste").onclick = function (e) {
    var a = e.target.dataset.s, p = pegs[sel]; if (!a || !p) return;
    if (a === "mas") p.s = +Math.min(2.4, p.s * 1.2).toFixed(2); if (a === "menos") p.s = +Math.max(.5, p.s / 1.2).toFixed(2); if (a === "girar") p.r = (p.r + 15) % 360; if (a === "quitar") { pegs.splice(sel, 1); sel = -1; } pintaPegs();
  };
  document.querySelectorAll("[data-modo]").forEach(function (b) { b.onclick = function () { ponModo(b.dataset.modo); }; });
  function ponModo(m) { modo = m; document.querySelectorAll("[data-modo]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.modo === m); }); $("tStickers").hidden = m !== "stickers"; $("tDibujar").hidden = m !== "dibujar"; $("tarjeta").classList.toggle("dibujando", m === "dibujar"); marca(-1); }
  ["Fucsia", "Azul", "Verde", "Naranja", "Tinta"].forEach(function (n, i) { var b = document.createElement("button"); b.type = "button"; b.className = "c"; b.style.background = COL[i]; b.setAttribute("aria-label", "Lápiz " + n.toLowerCase()); b.setAttribute("aria-pressed", i === 0); b.onclick = function () { color = i; document.querySelectorAll(".c").forEach(function (o, j) { o.setAttribute("aria-pressed", j === i); }); }; $("lapices").appendChild(b); });
  var des = document.createElement("button"); des.type = "button"; des.className = "suave"; des.textContent = "Deshacer"; des.onclick = function () { trazos.pop(); ponTrazos($("trazos"), trazos); }; $("lapices").appendChild(des);
  $("trazos").addEventListener("pointerdown", function (e) {
    if (modo !== "dibujar") return; e.preventDefault(); var svg = this, caja = svg.getBoundingClientRect(), usados = trazos.reduce(function (a, t) { return a + t.p.length / 2; }, 0);
    if (usados >= TOPE) { $("av1").textContent = "Se acabó la tinta. Usa Deshacer para seguir dibujando."; return; }
    var P = function (m) { return [Math.round(num((m.clientX - caja.left) / caja.width * 1000, 0, 1000)), Math.round(num((m.clientY - caja.top) / caja.height * 1150, 0, 1150))]; };
    var t = { c: color, p: P(e) }, el = document.createElementNS("http://www.w3.org/2000/svg", "path"); trazos.push(t); el.setAttribute("stroke", COL[color]); el.setAttribute("d", dPath(t.p)); svg.appendChild(el); svg.setPointerCapture(e.pointerId); $("av1").textContent = "";
    svg.onpointermove = function (m) { var q = P(m), l = t.p.length; if (Math.hypot(q[0] - t.p[l - 2], q[1] - t.p[l - 1]) < 11 || usados + l / 2 > TOPE) return; t.p.push(q[0], q[1]); el.setAttribute("d", dPath(t.p)); };
    svg.onpointerup = svg.onpointercancel = function () { svg.onpointermove = null; };
  });

  /* Envoltura */
  function opciones(id, n, campo, dibuja, nombre) { for (var i = 0; i < n; i++) (function (i) { var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", nombre(i)); b.innerHTML = dibuja(i); b.onclick = function () { reg[campo] = i; envoltura(); suena("papel"); }; $(id).appendChild(b); })(i); }
  opciones("oForma", 4, "forma", function (i) { return regaloSVG(i, 0, 0); }, function (i) { return FORMAS[i]; });
  opciones("oPapel", PAPELES.length, "papel", function (i) { return '<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="url(#pp' + i + ')"/></svg>'; }, function (i) { return PAPELES[i][0]; });
  opciones("oLazo", LAZOS.length, "lazo", function (i) { return '<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="' + LAZOS[i][1] + '"/><path d="M0 8H40M0 32H40" stroke="' + LAZOS[i][2] + '" stroke-width="2" stroke-dasharray="4 3"/></svg>'; }, function (i) { return LAZOS[i][0]; });
  function envoltura() {
    $("muestra").innerHTML = regaloSVG(reg.forma, reg.papel, reg.lazo);
    [["oForma", "forma"], ["oPapel", "papel"], ["oLazo", "lazo"]].forEach(function (o) { Array.from($(o[0]).children).forEach(function (b, i) { b.setAttribute("aria-pressed", i === reg[o[1]]); if (o[0] === "oForma") b.innerHTML = regaloSVG(i, reg.papel, reg.lazo); }); });
  }
  function paso(n) { [1, 2, 3].forEach(function (i) { $("p" + i).hidden = i !== n; }); $("hRegalo").textContent = ["", "Escribe tu tarjeta", "Envuelve tu regalo", "Regalo entregado"][n]; $("dRegalo").scrollTop = 0; }
  function quien() { return ver.nombre || "el dueño del árbol"; }
  $("btnDejar").onclick = function () {
    if (!$("p3").hidden) { $("mensaje").value = ""; pegs = []; trazos = []; $("dinero").checked = false; ajusta($("mensaje")); }
    if (!pegs.length && !trazos.length && !$("mensaje").value) { reg.forma = Math.random() * 4 | 0; reg.papel = Math.random() * PAPELES.length | 0; reg.lazo = Math.random() * LAZOS.length | 0; if (PAPELES[reg.papel][1] === LAZOS[reg.lazo][1]) reg.lazo = 1; }
    sel = -1; pintaPegs(); ponTrazos($("trazos"), trazos); ponModo("stickers"); $("av1").textContent = $("av2").textContent = "";
    $("marcaDinero").hidden = !ver.hay_qr; $("notaPriv").textContent = "Solo " + quien() + " podrá leer tu tarjeta" + (abierto ? "." : ", desde el " + fecha() + ".");
    paso(1); abre($("dRegalo"));
  };
  $("btnEnvolver").onclick = function () { if (!$("mensaje").value.trim() && !pegs.length && !trazos.length) { $("av1").textContent = "Escribe un mensaje, pega un sticker o dibuja algo."; return; } marca(-1); envoltura(); paso(2); suena("papel"); };
  $("btnVolver").onclick = function () { paso(1); };
  $("btnEnviar").onclick = function () {
    var b = this; b.disabled = true; b.textContent = "Dejando…"; $("av2").textContent = "";
    rpc("arbol_dejar", { p_arbol: ID, p_de: $("de").value, p_mensaje: $("mensaje").value, p_forma: reg.forma, p_papel: reg.papel, p_lazo: reg.lazo, p_stickers: pegs, p_dibujo: trazos, p_dinero: !$("marcaDinero").hidden && $("dinero").checked }).then(function () {
      suena("dejar"); $("muestra3").innerHTML = regaloSVG(reg.forma, reg.papel, reg.lazo); $("listoTxt").textContent = "Tu regalo ya está bajo el árbol de " + quien() + "." + (abierto ? "" : " Se abre el " + fecha() + "."); $("btnDinero3").hidden = !ver.hay_qr; paso(3);
    }).catch(function (e) { $("av2").textContent = e.message; }).then(function () { b.disabled = false; b.textContent = "Dejar el regalo"; });
  };
  $("btnListo").onclick = function () { $("dRegalo").close(); };
  $("dRegalo").addEventListener("close", function () { if (!$("p3").hidden) { document.querySelector(".escena").scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "end" }); carga().catch(fallo); } });

  /* Regalo en $: el enlace de Deuna se lee del mismo QR */
  var QR_OK = /^(data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+|qr-[a-z0-9]+\.png)$/;
  var lector; function jsqr() { return lector || (lector = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "jsqr.js"; s.onload = function () { ok(window.jsQR); }; s.onerror = function () { lector = null; no(); }; document.head.appendChild(s); })); }
  function imagen(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  function lienzo(img, lado, margen) { var k = Math.min(1, lado / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * k) + 2 * margen; c.height = Math.round(img.naturalHeight * k) + 2 * margen; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, margen, margen, c.width - 2 * margen, c.height - 2 * margen); return c; }
  function leeQr(img) { return jsqr().then(function (f) { for (var i = 0, l = [900, 600, 1400, 400]; i < l.length; i++) { var c = lienzo(img, l[i], 20), d = c.getContext("2d").getImageData(0, 0, c.width, c.height), r = f(d.data, c.width, c.height); if (r && r.data) return r.data; } return ""; }); }
  function dinero() {
    rpc("arbol_qr", { p_arbol: ID }).then(function (q) {
      if (!q || !QR_OK.test(q.qr)) throw new Error("Este árbol no tiene un QR por ahora.");
      $("hDinero").textContent = "Regalo en $ para " + quien(); $("qrImg").src = q.qr; $("qrGuardar").href = q.qr; $("qrNota").textContent = q.nota ? "A nombre de " + q.nota : ""; $("qrAbrir").hidden = true; $("dRegalo").close(); abre($("dDinero"));
      imagen(q.qr).then(leeQr).then(function (t) { if (/^https:\/\/([a-z0-9-]+\.)*deuna\.app\/[\w\/?=&.%-]{1,200}$/.test(t)) { $("qrAbrir").href = t; $("qrAbrir").hidden = false; } }, function () { });
    }).catch(function (e) { globo(e.message); });
  }
  $("btnDinero").onclick = $("btnDinero3").onclick = dinero;

  /* Abrir regalos */
  function tarjetaLeida(g) {
    var t = document.createElement("div"); t.className = "tarjeta leer sale"; var m = document.createElement("div"); m.className = "leido"; m.textContent = g.mensaje; t.appendChild(m);
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "trazos"); s.setAttribute("viewBox", "0 0 1000 1150"); s.setAttribute("preserveAspectRatio", "none"); ponTrazos(s, g.dibujo); t.appendChild(s);
    var p = document.createElement("div"); p.className = "pegados"; (Array.isArray(g.stickers) ? g.stickers : []).slice(0, 12).forEach(function (q) { if (q) ponPeg(p, q, "span"); }); t.appendChild(p); return [t, m];
  }
  function toca(g, b) {
    var cols = [PAPELES[g.papel] ? PAPELES[g.papel][1] : "#E0246F", LAZOS[g.lazo] ? LAZOS[g.lazo][1] : "#FFB71B", "#FFFFFF", "#FFC13B"];
    if (b.dataset.show) { if (clave) abreRegalo(g, cols); return; }
    b.dataset.show = "1"; b.classList.remove("nuevo", "tiembla"); if (!quieto) b.classList.add("carga");
    fuegos(b, { colores: cols, corto: !!clave, suave: quieto, alExplotar: function () {
      b.classList.remove("carga"); if (!quieto) b.classList.add("roto");
      if (clave) setTimeout(function () { if (b.dataset.show && !$("dAbrir").open && !document.querySelector("dialog[open]")) abreRegalo(g, cols); }, 900);
      else setTimeout(function () { globo("Solo " + quien() + " puede ver qué hay dentro" + (abierto ? "." : ", el " + fecha() + ".")); }, quieto ? 0 : 1500);
      setTimeout(function () { b.classList.remove("roto"); delete b.dataset.show; if (!quieto) b.classList.add("nuevo"); }, 1500);
    } });
  }
  function abreRegalo(g, cols) {
    $("btnQuitar").hidden = false; var c = $("abrirCuerpo"), caja = document.createElement("button"); c.textContent = ""; $("avAbrir").textContent = ""; caja.type = "button"; caja.className = "caja"; caja.innerHTML = regaloSVG(g.forma, g.papel, g.lazo); caja.setAttribute("aria-label", "Abrir el regalo"); c.appendChild(caja);
    $("hAbrir").textContent = abierto ? "Tócalo para abrirlo" : "Se abre el " + fecha(); var q = $("btnQuitar"); q.textContent = "Quitar este regalo"; q.dataset.si = "";
    if (!abierto) caja.disabled = true, caja.style.opacity = 1;
    caja.onclick = function () {
      caja.disabled = true; rpc("arbol_abrir", { p_arbol: ID, p_clave: clave, p_id: g.id }).then(function (r) {
        if (!r) throw new Error("Ese regalo ya no está."); caja.classList.add("ya"); suena("abrir"); if (!quieto) fuegosCaja(caja, cols);
        setTimeout(function () { var t = tarjetaLeida(r); c.textContent = ""; c.appendChild(t[0]); ajusta(t[1]); $("hAbrir").textContent = r.de ? "De " + r.de : "Regalo sin firma"; if (r.dinero) { var p = document.createElement("p"); p.className = "nota"; p.textContent = "También dice que te envió un regalo en $. Revísalo en tu banco."; c.appendChild(p); } }, quieto ? 0 : 520);
      }).catch(function (e) { caja.disabled = false; $("avAbrir").textContent = e.message; });
    };
    q.onclick = function () { if (!q.dataset.si) { q.dataset.si = "1"; q.textContent = "Toca otra vez para quitarlo para siempre"; return; } q.disabled = true; rpc("arbol_quitar", { p_arbol: ID, p_clave: clave, p_id: g.id }).then(function () { $("dAbrir").close(); globo("Regalo quitado."); return carga(); }).catch(function (e) { $("avAbrir").textContent = e.message; }).then(function () { q.disabled = false; }); };
    abre($("dAbrir"));
  }

  /* Crear y administrar */
  function crear() {
    var b = this; b.disabled = true; rpc("arbol_crear", { p_nombre: "" }).then(function (j) {
      guarda("arbol:" + j.id, j.clave); guarda("arbol:mio", j.id); location.href = location.pathname + "?a=" + j.id + "#dueno=" + j.clave + "&nuevo";
    }).catch(function (e) { b.disabled = false; globo(e.message); });
  }
  $("btnCrear").onclick = $("btnCrear3").onclick = crear;
  var qrNuevo = null;
  function vistaQr(src) { $("aVista").hidden = $("aBorrar").hidden = $("aNotaCampo").hidden = !src; if (src) $("aVista").src = src; else $("aVista").removeAttribute("src"); }
  function ajustes() {
    qrNuevo = null; $("avAj").textContent = ""; $("aNombre").value = ver.nombre || ""; $("aNota").value = ""; vistaQr(""); abre($("dAjustes"));
    $("aTodos").value = extras.para_todos || ""; $("aGanadores").hidden = true;
    rpc("arbol_dueno", { p_arbol: ID, p_clave: clave }).then(function (d) { if (d.ganadores.length) { $("aGanadores").hidden = false; $("aGanadores").textContent = "Código ganador de la máquina: " + d.ganadores.map(function (g) { return g.codigo + " (" + new Date(g.creado).toLocaleDateString("es-EC", { day: "numeric", month: "long", timeZone: "America/Guayaquil" }) + ")"; }).join(", "); } }).catch(function () { });
    if (ver.hay_qr) rpc("arbol_qr", { p_arbol: ID }).then(function (q) { if (q && qrNuevo === null && QR_OK.test(q.qr)) { vistaQr(q.qr); $("aNota").value = q.nota; } }).catch(function () { });
  }
  $("aQr").onchange = function () {
    var f = this.files[0]; this.value = ""; if (!f) return; var u = URL.createObjectURL(f); $("aQrAviso").textContent = "Revisando la imagen…";
    imagen(u).then(function (img) {
      return leeQr(img).then(function (t) {
        var c = lienzo(img, 900, 0); qrNuevo = c.toDataURL("image/png"); if (qrNuevo.length > 380000) qrNuevo = c.toDataURL("image/jpeg", .85); vistaQr(qrNuevo);
        $("aQrAviso").textContent = t ? "El QR se lee bien." : "No pude leer un QR en esa imagen. Prueba con una captura más nítida y de frente."; if (!t) { qrNuevo = null; vistaQr(""); }
      });
    }).catch(function () { $("aQrAviso").textContent = "No se pudo abrir esa imagen. Prueba con una captura de pantalla."; }).then(function () { URL.revokeObjectURL(u); });
  };
  $("aBorrar").onclick = function () { qrNuevo = ""; vistaQr(""); $("aQrAviso").textContent = "El QR se quitará al guardar."; };
  $("btnGuardar").onclick = function () {
    if (!$("aNombre").value.trim()) { $("avAj").textContent = "Escribe tu nombre para que sepan de quién es el árbol."; $("aNombre").focus(); return; }
    var b = this, d = { p_arbol: ID, p_clave: clave, p_nombre: $("aNombre").value, p_nota: $("aNotaCampo").hidden ? "" : $("aNota").value }; if (qrNuevo !== null) d.p_qr = qrNuevo;
    if (ver.hay_qr && qrNuevo === null && $("aNotaCampo").hidden) delete d.p_nota;
    b.disabled = true; $("avAj").textContent = ""; rpc("arbol_ajustes", d).then(function () { if ($("aTodos").value.trim() !== (extras.para_todos || "")) return rpc("arbol_dueno", { p_arbol: ID, p_clave: clave, p_para_todos: $("aTodos").value }).then(cargaExtras); }).then(carga).then(function () { $("dAjustes").close(); if (recien) { recien = false; compartir(); } else globo("Cambios guardados."); }).catch(function (e) { $("avAj").textContent = e.message; }).then(function () { b.disabled = false; });
  };
  function compartir() {
    var pub = location.origin + location.pathname + (ID === "estalin" ? "" : "?a=" + ID); $("cPublico").value = pub; $("cPrivado").value = location.origin + location.pathname + "?a=" + ID + "#dueno=" + clave;
    $("cWa").href = "https://wa.me/?text=" + encodeURIComponent("Déjame un regalo en mi árbol de Navidad 🎄 " + pub); abre($("dCompartir"));
  }
  function pintaSonido() { $("sonido").setAttribute("aria-pressed", Sonido.prendido()); }
  $("sonido").onclick = function () { globo(Sonido.cambia() ? "Música y sonidos activados." : "Música y sonidos apagados."); pintaSonido(); }; pintaSonido();
  document.querySelectorAll("[data-ir]").forEach(function (b) { b.onclick = function () { if (b.dataset.ir === "ajustes") { $("hAjustes").textContent = "Ajustes de tu árbol"; ajustes(); } else compartir(); }; });
  document.querySelectorAll("[data-copia]").forEach(function (b) { b.onclick = function () { var i = $(b.dataset.copia); i.select(); copia(i.value, "Enlace copiado."); }; });
})();
