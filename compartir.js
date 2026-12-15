/* Compartir las dos caras de la tarjeta */
(function () {
  var boton = document.querySelector("[data-compartir]");
  if (!boton) return;
  var aviso = document.querySelector(".tj-aviso");
  var enlace = new URL("tarjeta.html", location.href.split("#")[0].split("?")[0]).href;
  var texto = "Te comparto la tarjeta de Investigación Profesional, asesoría académica e investigación: " + enlace;
  var archivos = null;
  function preparar() {
    if (archivos || !navigator.canShare) return;
    archivos = Promise.all(["frente", "reverso"].map(function (n) {
      return fetch("tarjeta-tesis-" + n + ".jpg").then(function (r) { if (!r.ok) throw 0; return r.blob(); })
        .then(function (b) { return new File([b], "tarjeta-tesis-" + n + ".jpg", { type: "image/jpeg" }); });
    })).then(function (f) { listos = f; }).catch(function () { archivos = null; });
  }
  var listos = null;
  function decir(t) { aviso.textContent = t; aviso.hidden = false; }
  function copiar() {
    if (!navigator.clipboard) return decir("Copia este enlace: " + enlace);
    navigator.clipboard.writeText(enlace).then(function () { decir("Enlace copiado. Pégalo en el chat de tu amigo."); },
      function () { decir("Copia este enlace: " + enlace); });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { preparar(); o.disconnect(); } }, { rootMargin: "400px" }).observe(boton);
  } else preparar();
  boton.addEventListener("click", function () {
    if (!navigator.share) return copiar();
    var datos = listos && navigator.canShare({ files: listos }) ? { files: listos, text: texto } : { title: "Investigación Profesional", text: texto };
    navigator.share(datos).catch(function (e) { if (e.name !== "AbortError") copiar(); });
  });
})();
