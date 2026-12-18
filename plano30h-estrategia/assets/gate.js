/* Plano 30h (versão Estratégia): carrega o conteúdo de dados.js (sem senha desde 18/12/2026) e monta a página. */
(function () {
  "use strict";
  var me = document.currentScript, base = me.getAttribute("data-base") || "", run = me.getAttribute("data-run");
  try { localStorage.removeItem("p30estr_k"); } catch (e) {}
  var s = document.createElement("script");
  s.src = base + "dados.js";
  s.onload = function () { (0, eval)(run); };
  document.head.appendChild(s);
})();
