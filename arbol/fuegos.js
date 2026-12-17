/* Pirotecnia: cohetes que salen del regalo, estallidos variados y explosión final. */
(function () {
  "use strict";
  var caja, cv, c, cp, p2, W, H, dpr, cohetes = [], chispas = [], papeles = [], tareas = [], t0 = 0, antes = 0, reloj = 0, vivo = false, apaga;
  var TONOS = ["#FF4D94", "#FFC13B", "#4DE8D4", "#8CC6F5", "#B78BFF", "#7BE36B", "#FF7A4D", "#FFFFFF"], TOPE = innerWidth < 700 ? 1500 : 2400;
  var R = Math.random, PI2 = Math.PI * 2;
  function uno(a) { return a[R() * a.length | 0]; }
  function prepara(oscuro) {
    if (!cv) {
      caja = document.createElement("div"); caja.id = "fuegos"; caja.setAttribute("aria-hidden", "true"); if ("popover" in caja) caja.popover = "manual";
      cv = document.createElement("canvas"); cp = document.createElement("canvas"); caja.appendChild(cv); caja.appendChild(cp); document.body.appendChild(caja); c = cv.getContext("2d"); p2 = cp.getContext("2d");
    }
    dpr = Math.min(devicePixelRatio || 1, 1.75); W = innerWidth; H = innerHeight;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = cp.width = Math.round(W * dpr); cv.height = cp.height = Math.round(H * dpr); }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); p2.setTransform(dpr, 0, 0, dpr, 0, 0); clearTimeout(apaga);
    if (caja.showPopover) { try { caja.hidePopover(); } catch (e) { } try { caja.showPopover(); } catch (e) { } }
    if (oscuro) caja.classList.add("si");
  }
  function chispa(x, y, vx, vy, col, vida, g, roce, g2, tipo) { if (chispas.length < TOPE) chispas.push({ x: x, y: y, px: x, py: y, vx: vx, vy: vy, c: col, v: vida, t: 0, g: g, r: roce, w: g2, k: tipo || 0 }); }
  function estalla(x, y, tipo, col, f) {
    suena(tipo === "traca" ? "traca" : "estallido"); var i, n, a, v, E = Math.min(W, 620) * .62 * (f || 1), otro = uno(TONOS);
    if (tipo === "peonia") for (i = 0, n = 92; i < n; i++) { a = R() * PI2; v = E * Math.sqrt(R()); chispa(x, y, Math.cos(a) * v, Math.sin(a) * v, i % 3 ? col : otro, .9 + R() * .6, 95, 1.9, 2.2); }
    else if (tipo === "sauce") for (i = 0, n = 76; i < n; i++) { a = R() * PI2; v = E * (.3 + R() * .62); chispa(x, y, Math.cos(a) * v, Math.sin(a) * v - 30, i % 5 ? "#FFC860" : "#FFF3C8", 1.7 + R() * .8, 135, 1.7, 1.7); }
    else if (tipo === "anillo") { var incl = .35 + R() * .6, gi = R() * 3; for (i = 0, n = 58; i < n; i++) { a = i / n * PI2; var ax = Math.cos(a) * E, ay = Math.sin(a) * E * incl; chispa(x, y, ax * Math.cos(gi) - ay * Math.sin(gi), ax * Math.sin(gi) + ay * Math.cos(gi), col, 1.15, 60, 1.8, 2.6); } for (i = 0; i < 26; i++) { a = R() * PI2; v = E * .34 * R(); chispa(x, y, Math.cos(a) * v, Math.sin(a) * v, otro, 1, 60, 1.8, 2.4); } }
    else if (tipo === "corazon") for (i = 0, n = 70; i < n; i++) { a = i / n * PI2; var s = Math.sin(a); chispa(x, y, 16 * s * s * s * E / 17, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * E / 17, i % 4 ? "#FF4D94" : "#FFC2DA", 1.35, 45, 1.9, 2.7); }
    else if (tipo === "estrella") for (i = 0, n = 80; i < n; i++) { a = i / n * 10; var l = a | 0, q = a - l, p1 = l / 10 * PI2 - PI2 / 4, p2 = (l + 1) / 10 * PI2 - PI2 / 4, r1 = l % 2 ? .42 : 1, r2 = l % 2 ? 1 : .42; chispa(x, y, E * ((1 - q) * r1 * Math.cos(p1) + q * r2 * Math.cos(p2)), E * ((1 - q) * r1 * Math.sin(p1) + q * r2 * Math.sin(p2)), i % 4 ? "#FFC13B" : "#FFFFFF", 1.3, 45, 1.9, 2.6); }
    else if (tipo === "palma") for (i = 0, n = 12; i < n; i++) for (var j = 0; j < 8; j++) { a = i / n * PI2 + .15; v = E * (.55 + j * .065); chispa(x, y, Math.cos(a) * v, Math.sin(a) * v - 20, j > 5 ? "#FFFFFF" : col, 1.1 + j * .09, 125, 1.8, 2.8); }
    else for (i = 0, n = 46; i < n; i++) { a = R() * PI2; v = E * (.25 + R() * .7); chispa(x, y, Math.cos(a) * v, Math.sin(a) * v, col, .55 + R() * .35, 70, 1.9, 2, 1); }
  }
  var TIPOS = ["peonia", "sauce", "anillo", "corazon", "palma", "traca", "estrella", "peonia", "sauce"];
  function cohete(x, y, tipo, meta) {
    var my = meta ? meta[1] : H * (.1 + R() * .34), mx = meta ? meta[0] : W * (.12 + R() * .76), d = .62 + R() * .28; my = Math.min(my, y - 60);
    suena("cohete"); cohetes.push({ x0: x, y0: y, mx: mx, my: my, d: d, t: 0, x: x, y: y, c: uno(TONOS), k: tipo, o: (R() - .5) * 26 });
  }
  function papel(x, y, cols) { var a = -Math.PI / 2 + (R() - .5) * 2.7, v = 190 + R() * 470; papeles.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: uno(cols), g: R() * 6, vg: (R() - .5) * 15, f: R() * 6, w: 6 + R() * 8, h: 4 + R() * 6, t: 0, v: 1.9 + R() * .9 }); }
  function cuadro(ahora) {
    var dt = Math.min(.034, (ahora - antes) / 1000 || .016), i, p, k; antes = ahora; reloj += dt;
    for (i = tareas.length - 1; i >= 0; i--) if (reloj >= tareas[i].t) { var f = tareas[i].f; tareas.splice(i, 1); f(); }
    c.globalCompositeOperation = "destination-out"; c.globalAlpha = 1; c.fillStyle = "rgba(0,0,0," + Math.min(.5, dt * 8.5) + ")"; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = "source-over"; c.lineCap = "round";
    for (i = cohetes.length - 1; i >= 0; i--) {
      p = cohetes[i]; p.t += dt; k = Math.min(1, p.t / p.d); var e = 1 - (1 - k) * (1 - k), nx = p.x0 + (p.mx - p.x0) * e + Math.sin(k * 9) * p.o * (1 - k), ny = p.y0 + (p.my - p.y0) * e;
      c.strokeStyle = "#FFE9B0"; c.globalAlpha = 1; c.lineWidth = 3; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(nx, ny); c.stroke();
      if (R() < .75) chispa(nx, ny, (R() - .5) * 46, 30 + R() * 60, "#FFB74D", .35 + R() * .3, 80, 1, 1.5);
      p.x = nx; p.y = ny; if (k >= 1) { cohetes.splice(i, 1); estalla(p.x, p.y, p.k, p.c); }
    }
    for (i = chispas.length - 1; i >= 0; i--) {
      p = chispas[i]; p.t += dt; k = p.t / p.v;
      if (k >= 1) { if (p.k === 1) { for (var j = 0; j < 4; j++) chispa(p.x, p.y, (R() - .5) * 190, (R() - .5) * 190, "#FFF6D8", .18 + R() * .2, 40, 2, 1.6); } chispas[i] = chispas[chispas.length - 1]; chispas.pop(); continue; }
      var roce = Math.exp(-p.r * dt); p.vx *= roce; p.vy = p.vy * roce + p.g * dt; p.px = p.x; p.py = p.y; p.x += p.vx * dt; p.y += p.vy * dt;
      c.globalAlpha = k < .55 ? 1 : (1 - k) / .45 * (R() < .15 ? .4 : 1); c.strokeStyle = p.c; c.lineWidth = p.w * (1 - k * .45); c.beginPath(); c.moveTo(p.px, p.py); c.lineTo(p.x + .1, p.y); c.stroke();
    }
    p2.clearRect(0, 0, W, H);
    for (i = papeles.length - 1; i >= 0; i--) {
      p = papeles[i]; p.t += dt; if (p.t >= p.v) { papeles.splice(i, 1); continue; }
      p.vx *= Math.exp(-1.5 * dt); p.vy = p.vy * Math.exp(-1.5 * dt) + 420 * dt; p.x += p.vx * dt + Math.sin(p.t * 6 + p.f) * .8; p.y += p.vy * dt; p.g += p.vg * dt;
      p2.save(); p2.globalAlpha = Math.min(1, (p.v - p.t) * 2.5); p2.translate(p.x, p.y); p2.rotate(p.g); p2.scale(1, Math.cos(p.t * 9 + p.f)); p2.fillStyle = p.c; p2.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); p2.restore();
    }
    if (cohetes.length || chispas.length || papeles.length || tareas.length) requestAnimationFrame(cuadro);
    else { vivo = false; caja.classList.remove("si"); apaga = setTimeout(function () { c.clearRect(0, 0, W, H); if (caja.hidePopover) try { caja.hidePopover(); } catch (e) { } }, 500); }
  }
  function arranca() { if (!vivo) { vivo = true; antes = performance.now(); requestAnimationFrame(cuadro); } }
  function centro(el) { var b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height * .55]; }
  function tras(s, f) { tareas.push({ t: reloj + s, f: f }); }

  /* o: {colores, corto, suave, alExplotar} */
  window.fuegos = function (el, o) {
    prepara(true);
    if (o.suave) { [[.3, .24], [.7, .18], [.5, .36]].forEach(function (m, i) { tras(i * .5, function () { estalla(W * m[0], H * m[1], "peonia", TONOS[i], .5); }); }); tras(1.6, function () { caja.classList.remove("si"); o.alExplotar(); }); arranca(); return; }
    var dura = o.corto ? 2.1 : 4, n = o.corto ? 12 : 24, orden = TIPOS.slice().sort(function () { return R() - .5; });
    for (var i = 0; i < n; i++) (function (i) { tras(i === 0 ? .05 : dura * i / n + R() * .08, function () { var p = el.isConnected ? centro(el) : [W / 2, H * .8]; cohete(p[0], Math.min(p[1], H), orden[i % orden.length]); }); })(i);
    tras(dura + .45, function () {
      suena("explosion");
      var p = el.isConnected ? centro(el) : [W / 2, H * .8], i; for (i = 0; i < 120; i++) papel(p[0], p[1], o.colores);
      estalla(p[0], p[1], "peonia", o.colores[0], .95); estalla(p[0], p[1], "traca", "#FFC13B", 1.1);
      [[.2, .2, "sauce"], [.8, .17, "palma"], [.5, .12, "corazon"], [.32, .36, "anillo"], [.7, .36, "peonia"]].forEach(function (m, j) { tras(.12 + j * .13, function () { estalla(W * m[0], H * m[1], m[2], uno(TONOS), 1.05); }); });
      tras(1.3, function () { caja.classList.remove("si"); }); o.alExplotar();
    });
    arranca();
  };
  /* Estallido corto al abrir la caja */
  window.fuegosCaja = function (el, colores) { prepara(); var p = centro(el); for (var i = 0; i < 70; i++) papel(p[0], p[1], colores); estalla(p[0], p[1] - 40, "peonia", colores[0], .8); estalla(p[0], p[1] - 40, "traca", "#FFC13B", .8); arranca(); };
  addEventListener("resize", function () { if (vivo) prepara(); });
})();
