/* Música de fondo (musica.mp3) y efectos generados en el navegador. */
(function () {
  "use strict";
  var C, mus, efe, ruido, pista, VOL = 1.25, on = true, R = Math.random, ult = {};
  try { on = localStorage.getItem("arbol:sonido") !== "no"; } catch (e) { }
  var SEM = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function hz(n, tr) { var m = /^([A-G])(#|b)?(\d)$/.exec(n); return 440 * Math.pow(2, (SEM[m[1]] + (m[2] === "#" ? 1 : m[2] ? -1 : 0) + (+m[3] - 4) * 12 - 9 + (tr || 0)) / 12); }

  function crea() {
    if (C) return; var K = window.AudioContext || window.webkitAudioContext; if (!K) return; C = new K();
    var comp = C.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; var lim = C.createDynamicsCompressor(); lim.threshold.value = -5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .12; var sal = C.createGain(); sal.gain.value = .85; comp.connect(sal); sal.connect(lim); lim.connect(C.destination);
    mus = C.createGain(); mus.gain.value = VOL; mus.connect(sal); efe = C.createGain(); efe.gain.value = .7; efe.connect(comp);
    ruido = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); var d = ruido.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
  }
  function tono(sal, t, f, d, v, tipo, f2) { var o = C.createOscillator(), g = C.createGain(); o.type = tipo || "sine"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(sal); o.start(t); o.stop(t + d + .02); return g; }
  function soplo(t, d, v, tipo, f, f2, q) { var s = C.createBufferSource(), b = C.createBiquadFilter(), g = C.createGain(); s.buffer = ruido; b.type = tipo; b.Q.value = q || .7; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b); b.connect(g); g.connect(efe); s.start(t, R() * 1.2); s.stop(t + d + .02); }
  function musica() {
    if (!pista) { pista = new Audio("musica.mp3"); pista.loop = true; pista.preload = "auto"; C.createMediaElementSource(pista).connect(mus); }
    var p = pista.play(); if (p && p.catch) p.catch(function () { });
  }
  function arranca() { if (!on) return; crea(); if (!C) return; if (C.state !== "running") C.resume(); musica(); }
  ["pointerup", "click", "keydown", "touchend"].forEach(function (n) { addEventListener(n, function () { if (on && (!C || C.state !== "running" || !pista || pista.paused)) arranca(); }, { passive: true }); });
  document.addEventListener("visibilitychange", function () { if (!C) return; if (document.hidden) { C.suspend(); if (pista) pista.pause(); } else if (on) { C.resume(); musica(); } });
  function baja(s) { var t = C.currentTime; mus.gain.cancelScheduledValues(t); mus.gain.setTargetAtTime(VOL * .3, t, .12); mus.gain.setTargetAtTime(VOL, t + s, .6); }

  var E = {
    cohete: function (t) { baja(1.3); tono(efe, t, 500 + R() * 250, .62, .055, "sine", 2100 + R() * 900); soplo(t, .5, .07, "bandpass", 900, 3600, 2); },
    estallido: function (t) { var k = .6 + R() * .5; soplo(t, .75 * k, .5 * k, "lowpass", 1900, 130); tono(efe, t, 120, .32, .42 * k, "sine", 38); for (var i = 0; i < 7; i++) soplo(t + .16 + R() * .6, .03, .06 + R() * .07, "highpass", 4200); },
    traca: function (t) { for (var i = 0; i < 20; i++) soplo(t + R() * .95, .035, .1 + R() * .16, "highpass", 2600 + R() * 2600); },
    explosion: function (t) { baja(2); soplo(t, 1.9, .85, "lowpass", 3000, 60); tono(efe, t, 150, .95, .7, "sine", 26); tono(efe, t, 72, 1.3, .5, "triangle", 24); soplo(t + .05, .3, .45, "highpass", 1600); E.traca(t + .25); },
    dejar: function (t) { soplo(t + .5, .13, .4, "lowpass", 600, 120); tono(efe, t + .5, 130, .18, .4, "sine", 55); ["G5", "C6", "E6", "G6"].forEach(function (n, i) { tono(efe, t + .62 + i * .085, hz(n), .9, .13); }); },
    papel: function (t) { for (var i = 0; i < 6; i++) soplo(t + i * .055 + R() * .03, .09, .12 + R() * .1, "bandpass", 1800 + R() * 3200, 0, .8); },
    abrir: function (t) { E.papel(t); ["C5", "E5", "G5", "B5", "C6", "E6", "G6", "C7"].forEach(function (n, i) { tono(efe, t + .2 + i * .06, hz(n), 1.1, .1); }); },
    sticker: function (t) { tono(efe, t, 420, .09, .22, "sine", 900); },
    clic: function (t) { tono(efe, t, 900, .04, .1, "triangle"); },
    moneda: function (t) { tono(efe, t, 988, .08, .13, "square"); tono(efe, t + .07, 1319, .22, .11, "square"); },
    tic: function (t) { tono(efe, t, 1250, .045, .12, "square"); },
    pierde: function (t) { tono(efe, t, 330, .2, .12, "triangle"); tono(efe, t + .17, 247, .34, .12, "triangle"); },
    gana: function (t) { baja(1.4); ["C5", "E5", "G5", "C6", "G5", "C6"].forEach(function (n, i) { tono(efe, t + i * .105, hz(n), .4, .17, "triangle"); }); for (var i = 0; i < 10; i++) tono(efe, t + .65 + i * .07, 1400 + R() * 900, .1, .06, "square"); },
    premio: function (t) { baja(4); ["C5", "C5", "C5", "E5", "G5", "E5", "G5", "C6"].forEach(function (n, i) { tono(efe, t + i * .16, hz(n), .55, .2, "triangle"); tono(efe, t + i * .16, hz(n, -12), .55, .12, "sawtooth"); }); }
  };
  window.suena = function (n) { if (!on || !C || C.state !== "running" || !E[n]) return; var t = C.currentTime; if (ult[n] && t - ult[n] < .045) return; ult[n] = t; E[n](t + .005); };
  window.Sonido = { prendido: function () { return on; }, estado: function () { return C ? C.state : "sin"; }, cambia: function () { on = !on; try { localStorage.setItem("arbol:sonido", on ? "si" : "no"); } catch (e) { } if (on) arranca(); else if (C) { C.suspend(); if (pista) pista.pause(); } return on; } };
})();
