/* Plano 30h (versão Estratégia): o conteúdo fica cifrado (AES-GCM, chave PBKDF2-SHA256) e só abre com a senha. */
(function () {
  "use strict";
  var KK = "p30estr_k";
  var me = document.currentScript, base = me.getAttribute("data-base") || "", run = me.getAttribute("data-run");
  function b64d(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function b64e(u) { var s = ""; u = new Uint8Array(u); for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  var dadosP = fetch(base + "dados.enc.json", { cache: "no-cache" }).then(function (r) { return r.json(); });
  async function abrir(raw) {
    var D = await dadosP;
    var key = await crypto.subtle.importKey("raw", b64d(raw), "AES-GCM", false, ["decrypt"]);
    var pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(D.iv) }, key, b64d(D.dados));
    (0, eval)(new TextDecoder().decode(pt));
    var g = document.getElementById("gate"); if (g) g.remove();
    (0, eval)(run);
  }
  async function derivar(senha) {
    var D = await dadosP;
    var k = await crypto.subtle.importKey("raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveBits"]);
    var bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: b64d(D.sal), iterations: D.it }, k, 256);
    return b64e(bits);
  }
  function form(msg) {
    var app = document.getElementById("app");
    var g = document.createElement("div"); g.id = "gate"; g.className = "card";
    g.innerHTML = "<h1>Plano 30h · versão Estratégia</h1><p class='sub'>Conteúdo baseado nos cursos do Estratégia. Digite a senha para abrir.</p>" +
      "<form class='row'><input type='password' autocomplete='current-password' placeholder='Senha' style='padding:.5rem;font-size:1rem'> <button class='btn pri'>Abrir</button></form><p class='err' style='color:#c62828'>" + (msg || "") + "</p>";
    app.appendChild(g);
    var inp = g.querySelector("input"); inp.focus();
    g.querySelector("form").onsubmit = async function (ev) {
      ev.preventDefault();
      g.querySelector(".err").textContent = "Abrindo…";
      try { var raw = await derivar(inp.value); await abrir(raw); localStorage.setItem(KK, raw); }
      catch (e) { g.querySelector(".err").textContent = "Senha incorreta."; }
    };
  }
  var salvo = localStorage.getItem(KK);
  if (salvo) abrir(salvo).catch(function () { localStorage.removeItem(KK); form("A senha mudou. Digite de novo."); });
  else form();
})();
