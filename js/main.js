(function () {
  "use strict";
  var VISTAS = ["docentes", "estudiantes", "familias"];

  function copiar(txt, msgEl) {
    try {
      navigator.clipboard.writeText(txt).then(function () { if (msgEl) msgEl.textContent = "Copiado."; },
        function () { if (msgEl) msgEl.textContent = "No se pudo copiar. Seleccioná el texto y copialo a mano."; });
    } catch (e) { if (msgEl) msgEl.textContent = "No se pudo copiar. Seleccioná el texto y copialo a mano."; }
  }

  function elegir(view, luz, scroll) {
    var sem = view.querySelector(".sem");
    sem.classList.toggle("has-sel", !!luz);
    sem.querySelectorAll(".lamp").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.light === luz)); });
    view.querySelectorAll(".lpanel").forEach(function (p) { p.hidden = p.dataset.light !== (luz || "todas"); });
    view.querySelector(".sem-reset").hidden = !luz;
    view.querySelector(".sem-hint").hidden = !!luz;
    if (scroll) {
      var target = window.matchMedia("(max-width: 900px)").matches ? view.querySelector(".panels") : view.querySelector(".stage");
      var top = target.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.6) target.scrollIntoView({ block: "start" });
    }
  }
  VISTAS.forEach(function (id) {
    var view = document.getElementById(id);
    view.addEventListener("click", function (e) {
      var lamp = e.target.closest(".lamp, .ov-item");
      if (lamp) {
        var luz = lamp.dataset.light || lamp.dataset.go;
        var actual = view.querySelector('.lamp[aria-pressed="true"]');
        if (lamp.classList.contains("lamp") && actual && actual.dataset.light === luz) luz = null;
        history.replaceState(null, "", "#" + id + (luz ? "-" + luz : ""));
        elegir(view, luz, true);
        return;
      }
      if (e.target.closest(".sem-reset")) { history.replaceState(null, "", "#" + id); elegir(view, null, false); return; }
      var cp = e.target.closest("[data-copy]");
      if (cp) copiar(document.getElementById(cp.dataset.copy).textContent, cp.parentNode.querySelector(".copied"));
    });
  });

  function route() {
    var h = location.hash.slice(1), v = "inicio", luz = null, el = null;
    var m = h.match(/^(docentes|estudiantes|familias)(?:-(rojo|amarillo|verde))?$/);
    if (m) { v = m[1]; luz = m[2] || null; }
    else if (h && h !== "inicio") { el = document.getElementById(h); var view = el && el.closest(".view"); if (view) v = view.id; else el = null; }
    ["inicio"].concat(VISTAS).forEach(function (id) { document.getElementById(id).hidden = id !== v; });
    document.querySelectorAll(".aud a").forEach(function (a) {
      if (a.dataset.view === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (m) elegir(document.getElementById(v), luz, false);
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("beforeprint", function () { document.querySelectorAll(".accordion details").forEach(function (d) { d.open = true; }); });
  window.addEventListener("load", function () { if (/^#(inicio|docentes|estudiantes|familias)(-|$)/.test(location.hash)) window.scrollTo(0, 0); });
  VISTAS.forEach(function (id) { elegir(document.getElementById(id), null, false); });
  route();

  /* Asistente docente */
  var NIV = {
    rojo: { nombre: "Rojo", corto: "Sin IA", etiqueta: "🔴 ROJO (sin IA)",
      base: ["No se permite usar IA en ninguna etapa de esta tarea.", "El trabajo tiene que reflejar tu propio proceso.", "Completá igual la declaración, confirmando que no usaste IA."] },
    amarillo: { nombre: "Amarillo", corto: "Con pautas", etiqueta: "🟡 AMARILLO (IA con pautas)",
      base: ["Podés usar IA como apoyo, no para producir la entrega.", "Reescribí con tus palabras todo lo que uses.", "Completá la declaración de uso de IA."] },
    verde: { nombre: "Verde", corto: "Uso libre", etiqueta: "🟢 VERDE (IA permitida)",
      base: ["Podés trabajar en compañía de la IA.", "Mencioná qué herramienta usaste y para qué.", "No compartas datos personales."] }
  };
  function v(n) { var e = document.querySelector('input[name="' + n + '"]:checked'); return e && e.value === "1"; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function rows(arr, ico) { return '<div class="reasons">' + arr.map(function (m) { return '<p class="reason"><svg class="ico"><use href="#' + ico + '"/></svg>' + esc(m) + "</p>"; }).join("") + "</div>"; }
  var texto = "";
  function calcular() {
    var q = {}; for (var i = 1; i <= 9; i++) q[i] = v("q" + i);
    var luz, motivos = [], pautas = [];
    if (q[1] || q[2] || q[3]) {
      luz = "rojo";
      if (q[1]) motivos.push("La habilidad que evaluás es la que haría la IA.");
      if (q[2]) motivos.push("Es una producción creativa o con voz propia.");
      if (q[3]) motivos.push("Es una evaluación individual o de acreditación.");
      if (!q[4]) pautas.push("Como no vas a ver el proceso, hacé parte del trabajo en clase o pedí una breve defensa oral.");
      if (q[8]) pautas.push("Si querés trabajar el uso crítico de la IA, hacelo en otra tarea, separada de esta.");
    } else {
      if (q[5] || q[6] || q[8] || !q[7]) {
        luz = "amarillo";
        if (q[5]) { motivos.push("Usa datos o fuentes que la IA podría inventar."); pautas.push("Verificá cada dato en al menos dos fuentes confiables."); }
        if (q[6]) { motivos.push("Puede involucrar datos personales o de terceros."); pautas.push("No escribas nombres, fotos, DNI ni datos de otras personas o del colegio. Trabajá con datos anonimizados."); }
        if (q[8]) { motivos.push("El uso crítico de la IA es parte del objetivo."); pautas.push("Guardá las preguntas que le hiciste y señalá al menos un error o límite en sus respuestas."); }
        if (!q[7]) motivos.push("La IA intervendría en una parte importante de la tarea, no solo como apoyo.");
      } else {
        luz = "verde";
        motivos.push("La IA es un apoyo y no hay riesgos de datos ni de información.");
      }
      if (!q[4]) pautas.push("Pedí evidencias del proceso: borradores, apuntes o esquemas previos.");
    }
    if (!q[9] && luz !== "rojo") pautas.push("El uso de IA es opcional: nadie puede quedar en desventaja por no usarla. Sugerí solo herramientas aptas para la edad del curso.");
    var n = NIV[luz];
    var titulo = document.getElementById("titulo").value.trim();
    var extra = document.getElementById("extra").value.trim();
    texto = n.etiqueta + (titulo ? "\n" + titulo : "") + "\n" +
      n.base.concat(pautas).map(function (p, i) { return (i + 1) + ". " + p; }).join("\n") +
      (extra ? "\nIndicaciones del docente: " + extra : "");
    var res = document.getElementById("res");
    res.className = "result glass lv-" + luz;
    res.innerHTML =
      '<span class="kicker">Luz sugerida</span>' +
      '<div class="verdict"><span class="big"></span><div><b>' + n.nombre + "</b><small>" + n.corto + "</small></div></div>" +
      "<div><h4>Por qué</h4>" + rows(motivos, "i-info") + "</div>" +
      (pautas.length ? "<div><h4>Pautas adicionales</h4>" + rows(pautas, "i-arrow-right") + "</div>" : "") +
      '<div><h4>Texto para la consigna</h4><div class="copybox">' + esc(texto) + "</div></div>" +
      '<div class="row"><button type="button" class="btn btn-primary btn-sm" id="copiar-res"><svg class="ico"><use href="#i-copy"/></svg>Copiar texto</button><span class="copied" aria-live="polite"></span></div>' +
      '<p class="small">En papel, marcá la luz en el encabezado de la fotocopia o escribí la etiqueta en el pizarrón junto a la consigna.</p>';
  }
  var f = document.getElementById("f");
  f.addEventListener("change", calcular);
  f.addEventListener("input", calcular);
  f.addEventListener("submit", function (e) { e.preventDefault(); });
  document.getElementById("res").addEventListener("click", function (e) {
    var b = e.target.closest("#copiar-res"); if (b) copiar(texto, b.parentNode.querySelector(".copied"));
  });
  calcular();

  var DECL = "DECLARACIÓN DE USO DE IA\nNombre y curso: \nLuz de la tarea: [ ] Rojo  [ ] Amarillo  [ ] Verde\n¿Usé IA? [ ] No  [ ] Sí. Herramienta: \nPara qué la usé y cómo: \nQué chequeé y en qué fuentes: \n[ ] No compartí datos personales míos, de otras personas ni del colegio.\nQué parte del trabajo es completamente mía: \n[ ] Declaro que esta información es verdadera.";
  document.getElementById("copiar-decl").addEventListener("click", function () { copiar(DECL, document.getElementById("msg-decl")); });
})();
