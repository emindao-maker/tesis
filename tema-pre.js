/* Aplica el tema antes de pintar la página, para que no parpadee. */
(function () {
  var t = null;
  try { t = localStorage.getItem("tesis-tema"); } catch (e) {}
  if (!t) t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  document.documentElement.setAttribute("data-tema", t);
  document.documentElement.classList.add("js");
})();
