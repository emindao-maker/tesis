/* Tesis · modo oscuro, instalación como app, aparición suave y mascota */
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Modo oscuro ---------- */
  var meta = d.querySelector('meta[name="theme-color"]');
  var bt = d.getElementById("tema");
  if (bt) bt.addEventListener("click", function () {
    var t = root.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
    root.setAttribute("data-tema", t);
    try { localStorage.setItem("tesis-tema", t); } catch (e) {}
    if (meta) meta.setAttribute("content", t === "oscuro" ? "#0B1220" : "#0F1E3A");
  });

  /* ---------- Instalar como aplicación ---------- */
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
  var bi = d.getElementById("instalar"), aviso = null;
  var instalada = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone || /TesisApp/.test(navigator.userAgent);
  if (bi && instalada) bi.hidden = true;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); aviso = e; });
  window.addEventListener("appinstalled", function () { if (bi) bi.hidden = true; });
  if (bi) bi.addEventListener("click", function () {
    if (aviso) { aviso.prompt(); aviso = null; return; }
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    d.getElementById("ins-txt").textContent = ios
      ? "En Safari toca el botón Compartir y elige «Añadir a pantalla de inicio»."
      : "Abre el menú de tu navegador (⋮) y elige «Instalar aplicación» o «Añadir a pantalla de inicio».";
    var dlg = d.getElementById("ins-dlg");
    if (dlg.showModal) dlg.showModal();
  });

  /* ---------- Aparición suave al bajar ---------- */
  if (!quieto && "IntersectionObserver" in window) {
    var sel = "main .sec-head, .services>li, .level, .steps li, .pledge div, .area, .faq details, .channels, form.quote-form, .video-frame, .gallery button, .intl-head, .intl li, .guias li";
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el); el.classList.add("visto");
        setTimeout(function () { el.classList.remove("rv", "visto"); el.style.removeProperty("--rv"); }, 1400);
      });
    }, { threshold: 0.08 });
    d.querySelectorAll(sel).forEach(function (el) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--rv", (Math.min(i, 5) * 0.08) + "s");
      el.classList.add("rv"); io.observe(el);
    });
  } else root.classList.remove("js");

  /* ---------- Mascota: saluda y señala WhatsApp ---------- */
  var chat = d.getElementById("ch");
  var wa = d.querySelector(".float-wa");
  var m = d.createElement("div");
  m.className = "masc";
  m.innerHTML = '<button class="masc-img" type="button" aria-label="Abrir el chat de Tesis"><img src="mascota.webp" width="293" height="440" alt=""></button>' +
    '<div class="masc-glo"><button class="masc-x" type="button" aria-label="Cerrar saludo">×</button><span></span></div>';
  d.body.appendChild(m);
  var movil = window.matchMedia && matchMedia("(max-width:760px)").matches;
  m.querySelector("span").innerHTML = movil ? "¡Hola! 👋 Toca <b>WhatsApp</b> aquí abajo 👇" : "¡Hola! 👋 Escríbenos por WhatsApp <b>👉</b>";
  var reloj;
  function achicar() { m.classList.add("mini"); if (wa) wa.classList.remove("senalado"); }
  function saludar() { m.classList.add("on"); m.classList.remove("mini"); if (wa) wa.classList.add("senalado"); clearTimeout(reloj); reloj = setTimeout(achicar, movil ? 5000 : 9000); }
  setTimeout(saludar, 1400);
  m.querySelector(".masc-x").addEventListener("click", achicar);
  m.querySelector(".masc-img").addEventListener("click", function () {
    var b = d.querySelector(movil ? ".barra-movil [data-chat]" : ".float-wa");
    if (b) b.click();
  });
  if (chat && window.MutationObserver) new MutationObserver(function () {
    d.body.classList.toggle("chat-abierto", !chat.hidden);
    if (!chat.hidden) achicar();
  }).observe(chat, { attributes: true, attributeFilter: ["hidden"] });
})();

/* ---------- Actualizaciones: avisa cuando la página publicada es más nueva ---------- */
(function () {
  "use strict";
  var d = document;
  var cargada = Date.parse(d.lastModified) || Date.now();
  var barra = null, avisada = 0;
  var q = new URLSearchParams(location.search);
  var app = null;
  var ua = navigator.userAgent.match(/TesisApp\/(\d+)/);
  try {
    if (ua) app = { so: "android", v: +ua[1] };
    else if (q.get("app") === "windows") { app = { so: "windows", v: +q.get("av") || 1 }; sessionStorage.setItem("tesis-app", app.v); }
    else if (sessionStorage.getItem("tesis-app")) app = { so: "windows", v: +sessionStorage.getItem("tesis-app") };
  } catch (e) {}
  var ARCHIVOS = { android: "Tesis.apk", windows: "Tesis-instalar.exe" };

  function mostrar(titulo, texto, boton, accion) {
    if (barra) barra.remove();
    barra = d.createElement("div");
    barra.className = "act"; barra.setAttribute("role", "alert");
    barra.innerHTML = '<div><b></b><span></span></div><button type="button" class="act-si"></button><button type="button" class="act-no" aria-label="Cerrar aviso">×</button>';
    barra.querySelector("b").textContent = titulo;
    barra.querySelector("span").textContent = texto;
    var si = barra.querySelector(".act-si");
    if (boton) { si.textContent = boton; si.addEventListener("click", accion); } else si.hidden = true;
    barra.querySelector(".act-no").addEventListener("click", function () { barra.remove(); barra = null; });
    d.body.appendChild(barra);
  }
  function actualizar() {
    var propios = [].map.call(d.querySelectorAll('script[src],link[rel="stylesheet"][href]'), function (e) { return e.src || e.href; })
      .filter(function (u) { return u.indexOf(location.origin) === 0; });
    var limpiar = window.caches ? caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }) : Promise.resolve();
    limpiar.then(function () { return Promise.all(propios.map(function (u) { return fetch(u, { cache: "reload" }).catch(function () {}); })); })
      .then(function () {
        var p = new URLSearchParams(location.search); p.set("v", Date.now());
        location.replace(location.pathname + "?" + p.toString() + location.hash);
      });
  }
  function notificar() {
    if (!("Notification" in window) || Notification.permission !== "granted" || !navigator.serviceWorker) return;
    navigator.serviceWorker.ready.then(function (r) {
      r.showNotification("Tesis: actualización disponible", { body: "Toca para descargar la versión nueva.", icon: "icono-192.png", tag: "tesis-act" });
    }).catch(function () {});
  }
  function buscar(manual) {
    var marca = Date.now();
    var web = fetch("index.html?_=" + marca, { method: "HEAD", cache: "no-store" })
      .then(function (r) { return Date.parse(r.headers.get("last-modified")) || 0; });
    var nativa = app ? fetch("version.json?_=" + marca, { cache: "no-store" }).then(function (r) { return r.json(); }) : Promise.resolve(null);
    Promise.all([web, nativa]).then(function (res) {
      if (app && res[1] && res[1][app.so] > app.v) {
        mostrar("Nueva versión de la aplicación", "Descárgala e instálala sobre la actual.", "Descargar", function () { location.href = new URL(ARCHIVOS[app.so], location.href).href; });
      } else if (res[0] > cargada + 90000) {
        mostrar("Actualización disponible", "Hay cambios nuevos en Tesis.", "Descargar actualización", actualizar);
        if (avisada !== res[0]) { avisada = res[0]; if (d.hidden) notificar(); }
      } else if (manual) mostrar("Todo al día", "Ya tienes la última versión.");
    }).catch(function () { if (manual) mostrar("Sin conexión", "No se pudo comprobar. Intenta más tarde."); });
  }

  var caja = d.querySelector(".menu-actions");
  if (caja) {
    var b = d.createElement("button");
    b.type = "button"; b.className = "btn btn-line"; b.textContent = "Buscar actualizaciones";
    b.addEventListener("click", function () {
      var m = d.getElementById("menu"); if (m && m.open) m.close();
      if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
      buscar(true);
    });
    caja.appendChild(b);
  }
  setTimeout(buscar, 4000);
  setInterval(buscar, 5 * 60 * 1000);
  d.addEventListener("visibilitychange", function () { if (!d.hidden) buscar(); });
})();
