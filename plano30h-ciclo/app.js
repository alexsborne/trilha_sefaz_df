/* Ciclo 30h · SEFAZ-DF: volta de 30 blocos de 1h, fila de assuntos por incidência, revisões espaçadas e reforço pelos erros.
   Estado em localStorage[S.KEY], sincronizado por ../plano30h/assets/nuvem.js:
   blk["v1-3"] = {t: data, a: "LT.ricms" ou null, q: questões, c: certas} · rev["LT.ricms|2026-12-23|7"] = data feita
   hist["LT.sn"] = [resolvidas, erradas] (histórico pessoal do TEC; nunca vai para o repositório). */
(function () {
  "use strict";
  var S = (window.SEFAZ = window.SEFAZ || {}), KEY = "p30ciclo1";
  S.KEY = KEY;
  function load() {
    var d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
    d.blk = d.blk || {}; d.rev = d.rev || {}; d.hist = d.hist || {};
    return d;
  }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); if (S.onSave) S.onSave(d); }
  S.load = load; S.save = save;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function hoje() { return iso(new Date()); }
  function addDias(s, n) { var p = s.split("-"); return iso(new Date(+p[0], p[1] - 1, +p[2] + n)); }
  function br(s) { var p = s.split("-"); return p[2] + "/" + p[1]; }
  function pct(x) { return Math.round(x * 100) + "%"; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- assuntos e montagem das voltas ---------- */
  var D = {}, A = {};
  S.DISC.forEach(function (d) {
    D[d.id] = d;
    d.total = d.fila.reduce(function (s, t) { return s + t[2]; }, 0);
    d.seq = [];
    d.fila.forEach(function (t, i) {
      var a = { id: d.id + "." + t[0], disc: d, nome: t[1], n: t[2], blocos: t[3], dica: t[4] || "", pag: t[5] || "", pos: i + 1 };
      A[a.id] = a;
      for (var k = 1; k <= t[3]; k++) d.seq.push({ a: a, k: k });
    });
  });
  function discDaVez(x, v) { var o = x.split("|"); return o[(v - 1) % o.length]; }
  /* bloco → disciplina e assunto. Determinístico, para todos os aparelhos mostrarem o mesmo. */
  function volta(v) {
    var cont = {}, out;
    for (var w = 1; w <= v; w++) {
      out = S.VOLTA.map(function (x, i) {
        var id = discDaVez(x, w), b = { key: "v" + w + "-" + (i + 1), n: i + 1, v: w, tipo: id };
        if (!D[id]) return b;
        var j = cont[id] = (cont[id] || 0) + 1;
        b.disc = D[id]; b.estreia = j === 1;
        var s = D[id].seq[j - 1];
        if (s) { b.a = s.a; b.k = s.k; } else b.reforco = true;
        return b;
      });
    }
    return out;
  }
  function voltaAtual(d) { for (var v = 1; ; v++) if (volta(v).some(function (b) { return !d.blk[b.key]; })) return v; }

  /* ---------- erros e prioridade ---------- */
  function erros(d) {
    var r = {};
    Object.keys(d.hist).forEach(function (id) { if (A[id]) r[id] = { n: d.hist[id][0], e: d.hist[id][1], novo: 0 }; });
    Object.keys(d.blk).forEach(function (k) {
      var b = d.blk[k]; if (!b.a || !A[b.a] || !b.q) return;
      var x = r[b.a] = r[b.a] || { n: 0, e: 0, novo: 0 };
      x.nq = (x.nq || 0) + b.q; x.ne = (x.ne || 0) + (b.q - b.c); x.novo = 1;
    });
    /* As questões feitas neste ciclo valem mais que o histórico antigo, que conta no máximo como 30 questões. */
    Object.keys(r).forEach(function (id) {
      var x = r[id], h = Math.min(x.n, 30), th = x.n ? x.e / x.n : 0, nq = x.nq || 0, ne = x.ne || 0;
      x.taxa = (h * th + ne + 3) / (h + nq + 10); /* suavizada: poucas questões puxam a taxa para 30% */
      x.base = x.n + nq; x.bruta = x.base ? (x.e + ne) / x.base : 0;
    });
    return r;
  }
  function ranking(d) {
    var r = erros(d);
    return Object.keys(r).filter(function (id) { return r[id].base >= 5 && r[id].e + (r[id].ne || 0) > 0; }).map(function (id) {
      var a = A[id], peso = a.disc.itens * (a.disc.prova === "P2" ? 3 : 1);
      return { a: a, x: r[id], p: peso * (a.n / a.disc.total) * r[id].taxa };
    }).sort(function (x, y) { return y.p - x.p; });
  }

  /* ---------- revisões espaçadas ---------- */
  function revisoes(d) {
    var ult = {}, out = [];
    Object.keys(d.blk).forEach(function (k) {
      var b = d.blk[k]; if (!b.a || !A[b.a]) return;
      var u = ult[b.a];
      if (!u || b.t > u.t) ult[b.a] = { t: b.t, q: b.q || 0, c: b.c || 0 };
      else if (b.t === u.t) { u.q += b.q || 0; u.c += b.c || 0; }
    });
    Object.keys(ult).forEach(function (id) {
      var u = ult[id], ac = u.q ? u.c / u.q : null;
      var dias = ac === null || (ac >= 0.7 && ac < 0.85) ? [7, 30] : ac < 0.7 ? [3, 7, 15, 30] : [30];
      dias.forEach(function (n) {
        var k = id + "|" + u.t + "|" + n;
        out.push({ k: k, a: A[id], n: n, em: addDias(u.t, n), ac: ac, feita: d.rev[k] });
      });
    });
    return out.sort(function (x, y) { return x.em < y.em ? -1 : x.em > y.em ? 1 : y.a.disc.itens - x.a.disc.itens; });
  }

  /* ---------- textos do bloco ---------- */
  function tec(disc) { return disc.tec.map(function (t) { return "<a href='" + t[1] + "' target='_blank' rel='noopener'>TEC: " + t[0] + "</a>"; }).join(" · "); }
  function roteiro(b) {
    if (b.tipo === "SIM") return b.v % 2
      ? ["<b>Discursiva (60 min).</b> Escolha um tema de Legislação Tributária, Direito Tributário ou Auditoria estudado nesta volta.", "10 min de esqueleto, 40 min escrevendo até 20 linhas à mão, 10 min corrigindo pela lei seca."]
      : ["<b>Simulado (60 min).</b> 40 itens Certo/Errado: 24 da P2 e 16 da P1, só de assuntos já estudados.", "Um erro anula um acerto. Anote a nota líquida e registre os números abaixo."];
    if (b.tipo === "REV") return ["<b>40 min:</b> revisões vencidas, da mais antiga para a mais nova. Tente lembrar sem olhar e depois refaça as questões que errou.", "<b>20 min:</b> 10 a 15 questões de cada assunto de reforço abaixo."];
    if (b.reforco) return ["<b>10 min:</b> lembre, sem consultar, o último bloco desta disciplina.", "<b>50 min:</b> 30 questões do assunto de reforço indicado abaixo."];
    var t = b.a.blocos === 1 ? [20, 30, 15] : b.k === 1 ? [30, 20, 10] : [10, 40, 20];
    return [b.estreia ? "<b>10 min:</b> leia 5 questões já com o gabarito, para ver como o assunto é cobrado." : "<b>10 min:</b> lembre, sem consultar, o último bloco desta disciplina e refaça o que errou nele.",
      "<b>" + t[0] + " min:</b> " + (b.a.blocos > 1 && b.k > 1 ? "continue a teoria ou lei seca de onde parou." : "teoria ou lei seca, só do que as questões cobram."),
      "<b>" + t[1] + " min:</b> cerca de " + t[2] + " questões do assunto, das mais recentes para as mais antigas, Cebraspe primeiro."];
  }
  function reforcoDe(b, rk) {
    if (b.reforco) return rk.filter(function (r) { return r.a.disc === b.disc; }).slice(0, 1);
    if (b.tipo !== "REV") return [];
    var top = rk.slice(0, 24); if (!top.length) return [];
    var i = ((b.v - 1) * 4 + S.VOLTA.slice(0, b.n - 1).filter(function (x) { return x === "REV"; }).length) * 2;
    return [top[i % top.length], top[(i + 1) % top.length]].filter(function (x, j, l) { return l.indexOf(x) === j; });
  }
  function nomeBloco(b) {
    if (b.tipo === "SIM") return b.v % 2 ? "Discursiva" : "Simulado de 40 itens";
    if (b.tipo === "REV") return "Revisão e reforço dos erros";
    return b.disc.nome;
  }
  function detalhe(b) {
    if (!b.disc) return b.tipo === "REV" ? "Revisões vencidas + assuntos em que você mais erra" : "Treino de prova";
    if (b.reforco) return "Fila concluída: reforço do assunto com mais erros";
    return b.a.nome + (b.a.blocos > 1 ? " (" + b.k + "/" + b.a.blocos + ")" : "");
  }

  var tela = { volta: null, bloco: null }, relogio = { fim: 0, iv: null };

  function cartao(b, d, rk) {
    var c = el("div", "card"), f = d.blk[b.key], h = "<span class='pill ac'>Volta " + b.v + " · bloco " + b.n + "/30</span>";
    if (b.disc) h += "<span class='pill'>" + b.disc.prova + "</span>";
    if (b.a && b.a.n) h += "<span class='pill'>" + b.a.pos + "º mais cobrado · " + b.a.n + " questões</span>";
    h += "<h3 style='font-size:19px'>" + nomeBloco(b) + "</h3><p style='margin:0 0 8px'>" + detalhe(b) + "</p><ol class='roteiro'>" + roteiro(b).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>";
    var ref = reforcoDe(b, rk);
    if (ref.length) h += "<p><b>Reforço:</b></p><ul>" + ref.map(function (r) { return "<li>" + r.a.disc.nome + ": " + r.a.nome + " <small>(" + pct(r.x.bruta) + " de erro)</small> " + tec(r.a.disc) + "</li>"; }).join("") + "</ul>";
    else if (b.reforco || b.tipo === "REV") h += "<p class='sub'>Os assuntos de reforço aparecem aqui quando houver questões registradas ou o histórico do TEC sincronizado (botão ☁).</p>";
    if (b.a && b.a.dica) h += "<p class='sub'>" + b.a.dica + "</p>";
    if (b.disc && !b.reforco) h += "<p class='small'>" + tec(b.disc) + (b.a.pag ? " · <a href='" + b.a.pag + "'>Página de estudo do site</a>" : "") + "</p>";
    c.innerHTML = h;
    var t = el("div", "row"); t.innerHTML = "<span class='timer'>" + restante() + "</span><button class='btn' data-t='1'>" + (relogio.iv ? "Zerar" : "Iniciar 60 min") + "</button>";
    c.appendChild(t);
    t.querySelector("button").onclick = function () {
      if (relogio.iv) { clearInterval(relogio.iv); relogio.iv = null; this.textContent = "Iniciar 60 min"; t.querySelector(".timer").textContent = "60:00"; return; }
      relogio.fim = Date.now() + 36e5; this.textContent = "Zerar";
      relogio.iv = setInterval(function () { var x = document.querySelector("#app .timer"); if (x) x.textContent = restante(); if (Date.now() >= relogio.fim) { clearInterval(relogio.iv); relogio.iv = null; document.title = "⏰ Bloco encerrado"; } }, 1000);
    };
    var g = el("div", "row"); g.style.marginTop = "12px";
    g.innerHTML = "<label>Questões <input type='number' min='0' max='300' inputmode='numeric' class='num-in' data-i='q' value='" + (f && f.q ? f.q : "") + "'></label><label>Certas <input type='number' min='0' max='300' inputmode='numeric' class='num-in' data-i='c' value='" + (f && f.q ? f.c : "") + "'></label>" +
      "<button class='btn pri'>" + (f ? "Salvar números" : "Concluir bloco") + "</button>" + (f ? "<button class='btn' data-d='1'>Desmarcar</button><span class='ok-t'>Feito em " + br(f.t) + "</span>" : "") + "<span class='er-t' role='alert'></span>";
    c.appendChild(g);
    g.querySelector(".pri").onclick = function () {
      var q = parseInt(g.querySelector("[data-i=q]").value, 10) || 0, ce = parseInt(g.querySelector("[data-i=c]").value, 10) || 0;
      if (q < 0 || ce < 0 || ce > q) { g.querySelector(".er-t").textContent = "Certas não pode passar do total de questões."; return; }
      var dd = load(), alvo = b.a ? b.a.id : b.reforco && ref.length ? ref[0].a.id : null;
      if (f && f.a) alvo = f.a;
      dd.blk[b.key] = { t: f ? f.t : hoje(), a: alvo, q: q, c: ce };
      save(dd); if (!f) { tela.bloco = null; tela.volta = null; } desenha(!f);
    };
    var des = g.querySelector("[data-d]"); if (des) des.onclick = function () { var dd = load(); delete dd.blk[b.key]; save(dd); desenha(); };
    return c;
  }
  function restante() { if (!relogio.iv) return "60:00"; var s = Math.max(0, Math.round((relogio.fim - Date.now()) / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }

  function linhaRev(r, d) {
    var li = el("tr"), atras = r.em < hoje();
    li.innerHTML = "<td>" + r.a.disc.nome + "<br><small>" + r.a.nome + "</small></td><td style='white-space:nowrap'>" + (atras ? "<span class='er-t'>" + br(r.em) + "</span>" : br(r.em)) + "<br><small>D+" + r.n + (r.ac === null ? "" : " · " + pct(r.ac) + " certas") + "</small></td><td><button class='btn'>Feita</button></td>";
    li.querySelector("button").onclick = function () { var dd = load(); dd.rev[r.k] = hoje(); save(dd); desenha(); };
    return li;
  }

  function desenha(topo) {
    var root = document.getElementById("app"), d = load(), rk = ranking(d), y = window.scrollY;
    var va = voltaAtual(d); if (!tela.volta) tela.volta = va;
    var atual = volta(va), prox = atual.filter(function (b) { return !d.blk[b.key]; })[0], lista = volta(tela.volta);
    var b = tela.bloco && lista.filter(function (x) { return x.key === tela.bloco; })[0] || prox;
    document.title = "Ciclo 30h · SEFAZ-DF";
    root.innerHTML = "<header class='top'><div class='nav'><a href='../planos.html'>← Todos os planos</a><a href='../plano30h/'>Plano 30h (resumos)</a></div></header>" +
      "<h1>Ciclo de estudos 30h · SEFAZ-DF</h1><p class='sub'>30 blocos de 1h por volta, uma volta por semana. Em cada disciplina, primeiro o que mais cai. Não há dia fixo: atrasou, continue do próximo bloco.</p>";

    var seg = new Date(); seg.setDate(seg.getDate() - (seg.getDay() + 6) % 7); var s0 = iso(seg);
    var sem = 0, q = 0, ce = 0;
    Object.keys(d.blk).forEach(function (k) { var x = d.blk[k]; if (x.t >= s0) { sem++; q += x.q || 0; ce += x.c || 0; } });
    var revs = revisoes(d).filter(function (r) { return !r.feita; }), venc = revs.filter(function (r) { return r.em <= hoje(); });
    root.appendChild(el("div", "placar", "<span>Nesta semana <b>" + sem + "/30 h</b></span><span>Volta " + va + " <b>" + atual.filter(function (x) { return d.blk[x.key]; }).length + "/30</b></span><span>Questões <b>" + q + "</b></span><span>Acerto <b>" + (q ? pct(ce / q) : "—") + "</b></span><span>Revisões vencidas <b>" + venc.length + "</b></span>"));

    root.appendChild(el("h2", null, b === prox ? "Próximo bloco" : "Bloco escolhido"));
    root.appendChild(cartao(b, d, rk));
    if (b !== prox) { var vt = el("button", "btn", "Voltar ao próximo bloco"); vt.onclick = function () { tela.bloco = null; tela.volta = null; desenha(true); }; root.appendChild(vt); }

    /* revisões */
    root.appendChild(el("h2", null, "Revisões"));
    var cr = el("div", "card");
    if (!revs.length) cr.innerHTML = "<p class='sub' style='margin:0'>Nenhuma por enquanto. Ao concluir um bloco, as revisões do assunto entram aqui sozinhas.</p>";
    else {
      var tr = el("table", "grid"), mostra = venc.length ? venc : revs.slice(0, 5);
      if (!venc.length) cr.appendChild(el("p", "sub", "Nada vencido. As próximas:"));
      mostra.slice(0, 15).forEach(function (r) { tr.appendChild(linhaRev(r, d)); }); cr.appendChild(tr);
      if (mostra.length > 15) cr.appendChild(el("p", "sub", "e mais " + (mostra.length - 15) + ". Comece pelas mais antigas."));
    }
    root.appendChild(cr);

    /* volta */
    root.appendChild(el("h2", null, "Volta " + tela.volta));
    var nav = el("div", "row"); nav.innerHTML = "<button class='btn'>← Anterior</button><button class='btn'>Seguinte →</button><small>Os dias são só uma sugestão de como dividir as 30 horas.</small>";
    var bn = nav.querySelectorAll("button"); bn[0].disabled = tela.volta < 2;
    bn[0].onclick = function () { tela.volta--; tela.bloco = null; desenha(); }; bn[1].onclick = function () { tela.volta++; tela.bloco = null; desenha(); };
    root.appendChild(nav);
    var i = 0;
    S.DIAS.forEach(function (dia) {
      var c = el("div", "card"), t = el("table", "grid"); c.innerHTML = "<b>" + dia[0] + "</b> <small>" + dia[1] + "h</small>";
      lista.slice(i, i + dia[1]).forEach(function (x) {
        var f = d.blk[x.key], l = el("tr", x === b || x.key === b.key ? "vez" : "");
        l.innerHTML = "<td style='width:34px'>" + (f ? "<span class='ok-t'>✔</span>" : x.n) + "</td><td><button class='lk'>" + nomeBloco(x) + "</button><br><small>" + detalhe(x) + "</small></td><td style='white-space:nowrap;text-align:right'><small>" + (f && f.q ? f.c + "/" + f.q : "") + "</small></td>";
        l.querySelector("button").onclick = function () { tela.bloco = x.key; desenha(true); };
        t.appendChild(l);
      });
      i += dia[1]; c.appendChild(t); root.appendChild(c);
    });

    /* erros */
    root.appendChild(el("h2", null, "Onde seus erros custam mais"));
    var ce2 = el("div", "card");
    if (!rk.length) ce2.innerHTML = "<p class='sub' style='margin:0'>Sem dados neste aparelho. Ative a sincronização (botão ☁) ou registre questões nos blocos.</p>";
    else ce2.innerHTML = "<p class='sub'>Ordem: peso da disciplina na prova × incidência do assunto × sua taxa de erro. As questões feitas aqui pesam mais que o histórico antigo do TEC. Só aparecem assuntos com pelo menos 5 questões resolvidas.</p><table class='grid'><tr><th>#</th><th>Assunto</th><th>Erro</th><th>Resolvidas</th></tr>" +
      rk.slice(0, 15).map(function (r, j) { return "<tr><td>" + (j + 1) + "</td><td>" + r.a.nome + "<br><small>" + r.a.disc.nome + "</small></td><td><b>" + pct(r.x.bruta) + "</b></td><td>" + r.x.base + "</td></tr>"; }).join("") + "</table>";
    root.appendChild(ce2);

    /* filas */
    root.appendChild(el("h2", null, "O que mais cai em cada disciplina"));
    root.appendChild(el("p", "sub", "Itens na prova de 2020 (160 no total) e questões por assunto nos cadernos do TEC. A P2 valeu três vezes a P1 na nota da primeira etapa."));
    var feitos = {}; Object.keys(d.blk).forEach(function (k) { var a = d.blk[k].a; if (a) feitos[a] = (feitos[a] || 0) + 1; });
    S.DISC.forEach(function (x) {
      var porV = S.VOLTA.reduce(function (s, y) { var o = y.split("|"); return s + o.filter(function (z) { return z === x.id; }).length / o.length; }, 0);
      var max = x.fila[0][2], dt = el("details", "card");
      var itens = x.id === "CG" || x.id === "CC" ? "15 itens somando Geral e Custos" : x.itens + " itens";
      dt.innerHTML = "<summary>" + x.nome + " <small>" + x.prova + " · " + itens + " · " + String(Math.round(porV * 100) / 100).replace(".", ",") + "h por volta</small></summary><p class='small'>" + tec(x) + "</p><table class='grid'>" +
        x.fila.map(function (t, j) { var id = x.id + "." + t[0]; return "<tr><td style='width:28px'>" + ((feitos[id] || 0) >= t[3] ? "<span class='ok-t'>✔</span>" : j + 1) + "</td><td>" + t[1] + "<div class='barra'><i style='width:" + Math.max(1, Math.round(100 * t[2] / max)) + "%'></i></div></td><td style='text-align:right;white-space:nowrap'>" + (t[2] || "—") + "<br><small>" + t[3] + "h</small></td></tr>"; }).join("") + "</table>";
      root.appendChild(dt);
    });

    /* método */
    root.appendChild(el("h2", null, "Como o ciclo funciona"));
    root.appendChild(el("div", "card", "<ul class='roteiro'><li><b>Tempo por peso.</b> 17 dos 25 blocos de matéria são da P2, que valeu três vezes a P1 em 2020. As da P1 continuam no ciclo porque cada prova exigiu no mínimo 60%. Direito Administrativo e Constitucional se alternam, assim como Administração Pública e Conhecimentos sobre o DF.</li>" +
      "<li><b>Matérias intercaladas.</b> Nunca duas horas seguidas da mesma disciplina.</li>" +
      "<li><b>Revisão de 24h.</b> São os 10 primeiros minutos de cada bloco.</li>" +
      "<li><b>Revisão pelo acerto.</b> Abaixo de 70%: 3, 7, 15 e 30 dias. De 70% a 84%: 7 e 30 dias. A partir de 85%: 30 dias.</li>" +
      "<li><b>Quatro blocos de revisão por volta.</b> Primeiro as vencidas, depois dois assuntos do ranking de erros.</li>" +
      "<li><b>Fila concluída.</b> A disciplina continua no ciclo e o bloco vira reforço do assunto com mais erros.</li></ul>" +
      "<p class='small'>O novo edital ainda não saiu. Quando sair, os pesos e os assuntos precisam ser refeitos.</p>"));

    var bk = el("div", "card row"); bk.innerHTML = "<button class='btn'>Baixar backup</button><label class='btn'>Restaurar backup<input type='file' accept='.json' class='hide'></label>";
    bk.querySelector("button").onclick = function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([localStorage.getItem(KEY) || "{}"], { type: "application/json" })); a.download = "ciclo30h-" + hoje() + ".json"; a.click(); };
    bk.querySelector("input").onchange = function () { var f = this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { save(JSON.parse(rd.result)); desenha(); } catch (e) { alert("Arquivo inválido."); } }; rd.readAsText(f); };
    root.appendChild(bk);
    if (S.hl && S.hl.aplica) S.hl.aplica();
    window.scrollTo(0, topo ? 0 : y);
  }
  S.renderSemana = function () { desenha(); };
  S._t = { volta: volta, ranking: ranking, revisoes: revisoes, A: A };
})();
