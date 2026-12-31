/* Plano 30h · SEFAZ-DF — sincronização entre aparelhos (Gist privado do GitHub) e marca-texto em 4 cores.
   Carregar depois de app.js. O mesmo arquivo serve plano30h/ e plano30h-estrategia/ (cada um com a sua chave S.KEY).
   Como funciona:
   - Tudo o que o app grava em localStorage[S.KEY] (respostas, blocos concluídos, revisões e as marcações em d.hl)
     é achatado em itens ("resp␁id", "hl␁página␁id"…). Cada item ganha a hora da última mudança, guardada em S.KEY + "_sync".
   - Com um token do GitHub (escopo gist) neste aparelho, o estado vai para um Gist secreto, um arquivo por plano.
     Ao abrir uma página, ao voltar para a aba e 1,5 s depois de cada resposta, o aparelho baixa o Gist, junta item a item
     (vale a mudança mais recente, inclusive apagamentos) e sobe o resultado. */
(function () {
  "use strict";
  var S = window.SEFAZ;
  if (!S || !S.KEY) return;
  var KEY = S.KEY, MKEY = KEY + "_sync", TK = "p30sync_token", GK = "p30sync_gist";
  var FILE = KEY + ".json", DESC = "Trilha SEFAZ-DF · sincronização do Plano 30h (não apagar)", API = "https://api.github.com";
  var SEP = "\u0001";
  var CORES = [null, "Amarelo", "Verde", "Azul", "Rosa"];

  /* ---------- estilo ---------- */
  var css = document.createElement("style");
  css.textContent =
    "mark.hl{color:inherit;border-radius:3px;padding:0 1px;cursor:pointer}" +
    "mark.hl1{background:#ffe066}mark.hl2{background:#b6eca7}mark.hl3{background:#b3d7ff}mark.hl4{background:#ffc2dc}" +
    "@media (prefers-color-scheme:dark){mark.hl1{background:rgba(255,214,0,.38)}mark.hl2{background:rgba(80,200,80,.38)}mark.hl3{background:rgba(70,150,255,.42)}mark.hl4{background:rgba(255,90,160,.40)}}" +
    "#hl-bar{position:absolute;z-index:50;display:none;gap:6px;align-items:center;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:6px 8px;box-shadow:0 4px 16px rgba(0,0,0,.18)}" +
    "#hl-bar button{width:32px;height:32px;border-radius:50%;border:2px solid var(--bd);cursor:pointer;padding:0;font:inherit;font-size:15px;color:var(--tx);background:var(--card)}" +
    "#hl-bar button.on{border-color:var(--tx)}" +
    "#hl-bar button[data-c='1']{background:#ffe066}#hl-bar button[data-c='2']{background:#b6eca7}#hl-bar button[data-c='3']{background:#b3d7ff}#hl-bar button[data-c='4']{background:#ffc2dc}" +
    "#nuvem-btn{position:fixed;right:12px;bottom:12px;z-index:40;font:inherit;font-size:13px;padding:6px 12px;border-radius:99px;border:1px solid var(--bd);background:var(--card);color:var(--tx2);cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.12)}" +
    "#nuvem-btn.er{color:var(--er);border-color:var(--er)}#nuvem-btn.ok{color:var(--ok)}" +
    "#nuvem-pnl{position:fixed;right:12px;bottom:56px;z-index:41;width:min(420px,calc(100vw - 24px));max-height:calc(100vh - 80px);overflow:auto;display:none;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.25);font-size:14px}" +
    "#nuvem-pnl input{width:100%;padding:8px;font:inherit;font-size:14px;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);margin:6px 0}" +
    "#nuvem-pnl ol{padding-left:20px;margin:6px 0}#nuvem-pnl .msg{min-height:1.2em;margin-top:6px}";
  document.head.appendChild(css);

  /* ---------- estado local achatado ---------- */
  function lerDados() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function achata(d) {
    var f = {};
    Object.keys(d).forEach(function (sec) {
      var v = d[sec];
      if (!v || typeof v !== "object" || Array.isArray(v)) { f[sec] = JSON.stringify(v); return; }
      Object.keys(v).forEach(function (k) {
        var w = v[k];
        if (sec === "hl" && w && typeof w === "object") Object.keys(w).forEach(function (i) { f[sec + SEP + k + SEP + i] = JSON.stringify(w[i]); });
        else f[sec + SEP + k] = JSON.stringify(w);
      });
    });
    return f;
  }
  function monta(f) {
    var d = {};
    Object.keys(f).forEach(function (key) {
      var p = key.split(SEP), v = JSON.parse(f[key]);
      if (p.length === 1) { d[p[0]] = v; return; }
      d[p[0]] = d[p[0]] || {};
      if (p.length === 2) { d[p[0]][p[1]] = v; return; }
      d[p[0]][p[1]] = d[p[0]][p[1]] || {};
      d[p[0]][p[1]][p[2]] = v;
    });
    return d;
  }
  function lerMeta() {
    var m; try { m = JSON.parse(localStorage.getItem(MKEY)) || null; } catch (e) { m = null; }
    return m;
  }
  /* registra a hora de cada item que mudou desde a última vez (também pega gravações diretas, como o restaurar backup) */
  function carimba() {
    var m = lerMeta(), primeira = !m; m = m || {};
    m.u = m.u || {}; m.b = m.b || {};
    var f = achata(lerDados()), t = primeira ? 1 : Date.now(); /* dados antigos, de antes da sincronização, valem como "velhos" */
    Object.keys(f).forEach(function (k) { if (m.b[k] !== f[k]) m.u[k] = t; });
    Object.keys(m.b).forEach(function (k) { if (!(k in f)) m.u[k] = t; });
    m.b = f;
    localStorage.setItem(MKEY, JSON.stringify(m));
    return { f: f, u: m.u };
  }
  function junta(L, R) {
    var f = {}, u = {}, ks = {};
    [L.f, L.u, R.f, R.u].forEach(function (o) { for (var k in o) ks[k] = 1; });
    Object.keys(ks).forEach(function (k) {
      var tl = L.u[k] || 0, tr = R.u[k] || 0, src;
      if (tr > tl) src = R; else if (tl > tr) src = L; else src = (k in L.f) ? L : R;
      if (k in src.f) f[k] = src.f[k];
      u[k] = Math.max(tl, tr);
    });
    return { f: f, u: u };
  }
  function igual(a, b) {
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) if (a[ka[i]] !== b[ka[i]]) return false;
    return true;
  }

  /* ---------- GitHub Gist ---------- */
  function token() { return localStorage.getItem(TK) || ""; }
  function gh(path, opt) {
    opt = opt || {};
    opt.cache = "no-store";
    opt.headers = { Authorization: "Bearer " + token(), Accept: "application/vnd.github+json" };
    if (opt.body) opt.headers["Content-Type"] = "application/json";
    return fetch(API + path, opt).then(function (r) {
      if (!r.ok) { var e = new Error("GitHub " + r.status); e.status = r.status; throw e; }
      return r.json();
    });
  }
  async function idGist() {
    var id = localStorage.getItem(GK);
    if (id) return id;
    for (var p = 1; p <= 10; p++) {
      var l = await gh("/gists?per_page=100&page=" + p);
      for (var i = 0; i < l.length; i++) if (l[i].description === DESC) { localStorage.setItem(GK, l[i].id); return l[i].id; }
      if (l.length < 100) break;
    }
    var g = await gh("/gists", { method: "POST", body: JSON.stringify({
      description: DESC, public: false,
      files: { "LEIA-ME.md": { content: "Progresso do Plano 30h (SEFAZ-DF): respostas, blocos concluídos, revisões e marcações de texto.\nGravado pelas páginas em alexsborne.github.io/trilha_sefaz_df. Não apague nem edite à mão.\n" } }
    }) });
    localStorage.setItem(GK, g.id);
    return g.id;
  }
  async function lerRemoto(id) {
    var g = await gh("/gists/" + id), arq = g.files && g.files[FILE];
    if (!arq) return { f: {}, u: {} };
    var txt = arq.content;
    if (arq.truncated) txt = await (await fetch(arq.raw_url, { cache: "no-store" })).text();
    try { var j = JSON.parse(txt); return { f: j.f || {}, u: j.u || {} }; } catch (e) { return { f: {}, u: {} }; }
  }

  /* ---------- ciclo de sincronização ---------- */
  var fila = Promise.resolve(), estado = { quando: null, erro: null, rodando: false };
  function sincroniza() {
    var p = fila.then(sincronizaJa, sincronizaJa);
    fila = p.catch(function () {});
    return p;
  }
  async function sincronizaJa() {
    var L = carimba();
    if (!token()) return false;
    estado.rodando = true; selo();
    try {
      var id;
      try { id = await idGist(); var R = await lerRemoto(id); }
      catch (e) { if (e.status === 404 && localStorage.getItem(GK)) { localStorage.removeItem(GK); id = await idGist(); R = await lerRemoto(id); } else throw e; }
      L = carimba(); /* pode ter mudado durante o download */
      var M = junta(L, R), mudouLocal = !igual(M.f, L.f);
      if (mudouLocal) {
        localStorage.setItem(KEY, JSON.stringify(monta(M.f)));
        localStorage.setItem(MKEY, JSON.stringify({ u: M.u, b: M.f }));
      }
      if (!igual(M.f, R.f) || !igual(M.u, R.u)) {
        var files = {}; files[FILE] = { content: JSON.stringify({ v: 1, f: M.f, u: M.u }) };
        await gh("/gists/" + id, { method: "PATCH", body: JSON.stringify({ files: files }) });
      }
      estado.quando = new Date(); estado.erro = null;
      return mudouLocal;
    } catch (e) {
      estado.erro = e.status === 401 ? "token inválido ou vencido" : e.status === 403 ? "sem permissão (o token precisa do escopo gist)" : "sem conexão";
      throw e;
    } finally { estado.rodando = false; selo(); }
  }
  var tempo = null;
  function agenda(ms) { clearTimeout(tempo); tempo = setTimeout(function () { tempo = null; sincroniza().then(redesenhaSeMudou, function () {}); }, ms); }
  S.onSave = function () { carimba(); if (token()) agenda(1500); };
  document.addEventListener("visibilitychange", function () {
    if (!token() || !ultimo) return;
    if (document.visibilityState === "hidden") { if (tempo) { clearTimeout(tempo); tempo = null; sincroniza().catch(function () {}); } }
    else sincroniza().then(redesenhaSeMudou, function () {});
  });

  /* ---------- páginas: esperar a nuvem antes de desenhar ---------- */
  var ultimo = null;
  function desenha() {
    var app = document.getElementById("app"), y = window.scrollY;
    esconde();
    if (ultimo.fn.guardaLugar) { ultimo.fn.apply(S, ultimo.args); HL.aplica(); selo(); return; } /* a própria página mantém a tela parada */
    app.innerHTML = "";
    ultimo.fn.apply(S, ultimo.args);
    HL.aplica();
    selo();
    if (y) window.scrollTo(0, y);
  }
  function redesenhaSeMudou(mudou) { if (mudou && ultimo) desenha(); }
  ["renderBloco", "renderBateria", "renderErros", "renderSemana"].forEach(function (n) {
    var fn = S[n]; if (!fn) return;
    S[n] = function () {
      ultimo = { fn: fn, args: arguments };
      if (!token()) { carimba(); desenha(); return; }
      var app = document.getElementById("app"), aviso = document.createElement("p");
      aviso.className = "sub"; aviso.textContent = "Sincronizando com a nuvem…"; app.appendChild(aviso);
      var pronto = false, sinc = sincroniza();
      var limite = new Promise(function (ok) { setTimeout(ok, 6000); });
      Promise.race([sinc.catch(function () {}), limite]).then(function () { pronto = true; desenha(); });
      sinc.then(function (mudou) { if (pronto && mudou) desenha(); }, function () {});
    };
  });

  /* ---------- selo e painel de configuração ---------- */
  var btn = document.createElement("button"), pnl = document.createElement("div");
  btn.id = "nuvem-btn"; pnl.id = "nuvem-pnl";
  function hm(d) { return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes(); }
  function selo() {
    if (!btn.isConnected) document.body.appendChild(btn), document.body.appendChild(pnl);
    btn.className = "";
    if (!token()) btn.textContent = "☁ Ativar sincronização";
    else if (estado.rodando) btn.textContent = "☁ Sincronizando…";
    else if (estado.erro) { btn.textContent = "☁ Erro: " + estado.erro; btn.className = "er"; }
    else if (estado.quando) { btn.textContent = "☁ Sincronizado às " + hm(estado.quando); btn.className = "ok"; }
    else btn.textContent = "☁ Sincronização ativa";
  }
  function painel() {
    var tem = !!token();
    pnl.innerHTML =
      "<b>Sincronizar entre aparelhos</b>" +
      "<p class='sub' style='margin:6px 0'>Respostas, blocos concluídos, revisões e marcações de texto ficam num Gist secreto da sua conta do GitHub. Configure uma vez em cada aparelho (computador, celular…).</p>" +
      (tem ? "<p class='ok-t' style='margin:6px 0'>Este aparelho está conectado.</p>" :
        "<ol><li><a href='https://github.com/settings/tokens/new?scopes=gist&description=Trilha%20SEFAZ%20sync' target='_blank' rel='noopener'>Crie um token no GitHub</a> (já vem só com o escopo <i>gist</i>; em <i>Expiration</i> escolha <i>No expiration</i>) e clique em <i>Generate token</i>.</li>" +
        "<li>Copie o token (começa com <code>ghp_</code>) e cole aqui. Use o mesmo token nos outros aparelhos.</li></ol>") +
      "<input type='password' placeholder='" + (tem ? "Trocar token (opcional)" : "Cole o token aqui") + "' autocomplete='off'>" +
      "<div class='row'><button class='btn pri' data-a='salvar'>" + (tem ? "Sincronizar agora" : "Conectar") + "</button>" +
      (tem ? "<button class='btn' data-a='sair'>Desconectar este aparelho</button>" : "") +
      "<button class='btn' data-a='fechar'>Fechar</button></div><div class='msg small'></div>";
    var msg = pnl.querySelector(".msg"), inp = pnl.querySelector("input");
    pnl.querySelectorAll("button[data-a]").forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute("data-a");
        if (a === "fechar") { pnl.style.display = "none"; return; }
        if (a === "sair") {
          if (!confirm("Desconectar este aparelho? O progresso continua salvo aqui e na nuvem.")) return;
          localStorage.removeItem(TK); localStorage.removeItem(GK); estado.erro = null; estado.quando = null; selo(); painel(); return;
        }
        var t = inp.value.trim();
        if (t) { localStorage.setItem(TK, t); localStorage.removeItem(GK); }
        if (!token()) { msg.textContent = "Cole o token primeiro."; return; }
        msg.textContent = "Sincronizando…";
        sincroniza().then(function (mudou) {
          msg.innerHTML = "<span class='ok-t'>Pronto. Tudo sincronizado.</span>"; redesenhaSeMudou(mudou); setTimeout(painel, 1500);
        }, function () {
          msg.innerHTML = "<span class='er-t'>Não deu certo: " + estado.erro + ".</span>";
          if (t && estado.erro !== "sem conexão") { localStorage.removeItem(TK); selo(); }
        });
      };
    });
  }
  btn.onclick = function () { if (pnl.style.display === "block") { pnl.style.display = "none"; return; } painel(); pnl.style.display = "block"; };

  /* ---------- marca-texto ---------- */
  var FORA = ".placar,.res,.timer,header.top,.row,.ops,button,input,label,textarea,select,script,style,#gate,#nuvem-btn,#nuvem-pnl,#hl-bar";
  function pagina() {
    var p = decodeURIComponent(location.pathname), i = p.search(/plano30h[^\/]*\//);
    if (i >= 0) p = p.slice(i);
    if (/\/$/.test(p)) p += "index.html";
    return p;
  }
  function indice() {
    var app = document.getElementById("app"), nos = [], txt = "", n;
    var w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, { acceptNode: function (t) {
      var pe = t.parentElement; return pe && !pe.closest(FORA) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } });
    while ((n = w.nextNode())) { nos.push({ n: n, s: txt.length }); txt += n.data; }
    return { nos: nos, txt: txt };
  }
  function doIntervalo(rg) {
    var ix = indice(), s = -1, e = -1;
    ix.nos.forEach(function (o) {
      if (!rg.intersectsNode(o.n)) return;
      var a = o.n === rg.startContainer ? rg.startOffset : 0, b = o.n === rg.endContainer ? rg.endOffset : o.n.data.length;
      if (b <= a) return;
      if (s < 0) s = o.s + a;
      e = o.s + b;
    });
    if (s < 0) return null;
    while (s < e && /\s/.test(ix.txt[s])) s++;
    while (e > s && /\s/.test(ix.txt[e - 1])) e--;
    if (e - s < 1) return null;
    return { x: ix.txt.slice(s, e), p: ix.txt.slice(Math.max(0, s - 40), s), s: ix.txt.slice(e, e + 40) };
  }
  function comumFim(a, b) { var n = 0; while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n++; return n; }
  function comumIni(a, b) { var n = 0; while (n < a.length && n < b.length && a[n] === b[n]) n++; return n; }
  function ancora(h, ix) {
    var melhor = -1, nota = -1, i = ix.txt.indexOf(h.x);
    while (i >= 0) {
      var sc = comumFim(ix.txt.slice(Math.max(0, i - 40), i), h.p || "") + comumIni(ix.txt.slice(i + h.x.length, i + h.x.length + 40), h.s || "");
      if (sc > nota) { nota = sc; melhor = i; }
      i = ix.txt.indexOf(h.x, i + 1);
    }
    return melhor < 0 ? null : [melhor, melhor + h.x.length];
  }
  function envolve(s, e, ix, id, c) {
    var alvo = ix.nos.filter(function (o) { return o.s < e && o.s + o.n.data.length > s; });
    for (var k = alvo.length - 1; k >= 0; k--) {
      var o = alvo[k], a = Math.max(s, o.s) - o.s, b = Math.min(e, o.s + o.n.data.length) - o.s;
      if (/^\s*$/.test(o.n.data.slice(a, b))) continue;
      var meio = a > 0 ? o.n.splitText(a) : o.n;
      if (b - a < meio.data.length) meio.splitText(b - a);
      var m = document.createElement("mark");
      m.className = "hl hl" + c; m.setAttribute("data-hl", id);
      meio.parentNode.insertBefore(m, meio); m.appendChild(meio);
    }
  }
  function tira() {
    document.querySelectorAll("#app mark.hl").forEach(function (m) {
      var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize();
    });
  }
  function marcas() { var d = S.load(); return (d.hl && d.hl[pagina()]) || {}; }
  var HL = {
    aplica: function () {
      tira();
      var hs = marcas();
      Object.keys(hs).sort(function (a, b) { return (hs[a].u || 0) - (hs[b].u || 0); }).forEach(function (id) {
        var h = hs[id], ix = indice(), r = ancora(h, ix);
        if (r) envolve(r[0], r[1], ix, id, h.c);
      });
    },
    grava: function (id, h) {
      var d = S.load(), pg = pagina();
      d.hl = d.hl || {};
      if (h) { d.hl[pg] = d.hl[pg] || {}; d.hl[pg][id] = h; }
      else if (d.hl[pg]) { delete d.hl[pg][id]; if (!Object.keys(d.hl[pg]).length) delete d.hl[pg]; }
      S.save(d);
      HL.aplica();
    }
  };
  S.hl = HL;

  var bar = document.createElement("div"), modo = null, salvo = null, editId = null;
  bar.id = "hl-bar";
  bar.innerHTML = [1, 2, 3, 4].map(function (c) { return "<button type='button' data-c='" + c + "' title='Marcar de " + CORES[c].toLowerCase() + "' aria-label='" + CORES[c] + "'></button>"; }).join("") +
    "<button type='button' data-del title='Apagar marcação' aria-label='Apagar marcação'>✕</button>";
  document.body.appendChild(bar);
  function mostra(rect, comApagar, cor) {
    bar.querySelector("[data-del]").style.display = comApagar ? "" : "none";
    bar.querySelectorAll("[data-c]").forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-c") === cor); });
    bar.style.display = "flex";
    var w = bar.offsetWidth, x = rect.left + rect.width / 2 - w / 2 + window.scrollX;
    x = Math.max(window.scrollX + 8, Math.min(x, window.scrollX + document.documentElement.clientWidth - w - 8));
    bar.style.left = x + "px";
    bar.style.top = (rect.bottom + window.scrollY + 10) + "px";
  }
  function esconde() { bar.style.display = "none"; modo = null; salvo = null; editId = null; }
  function selecaoValida() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    var rg = sel.getRangeAt(0), app = document.getElementById("app"), c = rg.commonAncestorContainer;
    if (!app || !app.contains(c)) return null;
    var el = c.nodeType === 1 ? c : c.parentElement;
    if (el.closest(FORA)) return null;
    return rg;
  }
  var tSel = null;
  document.addEventListener("selectionchange", function () {
    clearTimeout(tSel);
    tSel = setTimeout(function () {
      var rg = selecaoValida();
      if (rg && rg.toString().trim()) { modo = "novo"; salvo = rg.cloneRange(); editId = null; mostra(rg.getBoundingClientRect(), false, 0); }
      else if (modo === "novo") esconde();
    }, 220);
  });
  ["mousedown", "touchstart", "pointerdown"].forEach(function (ev) { bar.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false }); });
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (modo === "novo" && salvo) {
      var c = +b.getAttribute("data-c"); if (!c) { esconde(); return; }
      var h = doIntervalo(salvo);
      if (h) { h.c = c; h.u = Date.now(); HL.grava(Date.now().toString(36) + Math.random().toString(36).slice(2, 6), h); }
      try { window.getSelection().removeAllRanges(); } catch (er) {}
    } else if (modo === "edita" && editId) {
      var hs = marcas(), atual = hs[editId];
      if (b.hasAttribute("data-del")) HL.grava(editId, null);
      else if (atual) { atual.c = +b.getAttribute("data-c"); atual.u = Date.now(); HL.grava(editId, atual); }
    }
    esconde();
  });
  document.addEventListener("click", function (e) {
    if (bar.contains(e.target)) return;
    var m = e.target.closest && e.target.closest("#app mark.hl");
    var sel = window.getSelection();
    if (m && (!sel || sel.isCollapsed)) {
      var id = m.getAttribute("data-hl"), h = marcas()[id];
      var rs = document.querySelectorAll("#app mark.hl[data-hl='" + id + "']"), r1 = rs[0].getBoundingClientRect(), r2 = rs[rs.length - 1].getBoundingClientRect();
      modo = "edita"; editId = id;
      mostra({ left: r1.left, width: r1.width, bottom: r2.bottom }, true, h ? h.c : 0);
      return;
    }
    if (modo === "edita") esconde();
  });
  selo();
  if (token()) document.addEventListener("DOMContentLoaded", function () { if (!ultimo) sincroniza().catch(function () {}); });
})();
