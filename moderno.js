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
