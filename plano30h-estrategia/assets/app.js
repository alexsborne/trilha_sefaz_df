/* Plano 30h · SEFAZ-DF — motor das páginas (resumo, questões C/E, placar, caderno de erros, revisões) */
(function () {
  "use strict";
  var KEY = "p30estr1";
  var S = (window.SEFAZ = window.SEFAZ || {});
  S.blocos = S.blocos || {};
  S.semanas = S.semanas || {};
  S.KEY = KEY;

  /* ---------- armazenamento ---------- */
  function load() {
    try { var d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
    d.resp = d.resp || {}; d.feitos = d.feitos || {}; d.rev = d.rev || {};
    return d;
  }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); if (S.onSave) S.onSave(d); }
  S.load = load; S.save = save;

  /* ---------- utilidades ---------- */
  function $(sel, el) { return (el || document).querySelector(sel); }
  function h(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html != null) e.innerHTML = html;
    return e;
  }
  function hoje() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function addDias(iso, n) { var p = iso.split("-"); var d = new Date(+p[0], p[1] - 1, +p[2] + n); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function br(iso) { var p = iso.split("-"); return p[2] + "/" + p[1]; }
  function pct(x) { return (Math.round(x * 1000) / 10).toString().replace(".", ",") + "%"; }
  S.util = { hoje: hoje, addDias: addDias, br: br, pct: pct };

  S.add = function (b) {
    b.questoes = (b.questoes || []).map(function (q, i) {
      return { id: b.id + "-" + (i + 1), n: i + 1, g: q[0], e: q[1], c: q[2], t: q[3] || null, bloco: b.id, disc: q[4] || b.disciplina };
    });
    S.blocos[b.id] = b;
  };
  S.addSemana = function (s) { S.semanas[s.id] = s; };

  /* ---------- placar ---------- */
  function placar(qs) {
    var d = load(), c = 0, e = 0, b = 0;
    qs.forEach(function (q) { var r = d.resp[q.id]; if (!r) return; if (r.r === "B") b++; else if (r.ok) c++; else e++; });
    var resp = c + e + b, tot = qs.length;
    return { c: c, e: e, b: b, resp: resp, tot: tot, liq: tot ? (c - e) / tot : 0, liqResp: resp ? (c - e) / resp : 0 };
  }
  S.placar = placar;

  function desenhaPlacar(box, qs) {
    var p = placar(qs);
    box.innerHTML =
      "<span>Respondidas <b>" + p.resp + "/" + p.tot + "</b></span>" +
      "<span class='ok-t'>Certas <b>" + p.c + "</b></span>" +
      "<span class='er-t'>Erradas <b>" + p.e + "</b></span>" +
      "<span>Em branco <b>" + p.b + "</b></span>" +
      "<span title='(certas − erradas) ÷ itens respondidos'>Nota líquida <b>" + pct(p.liqResp) + "</b></span>" +
      "<span class='small'>meta: ≥ 40% (meses 1–2)</span>";
  }

  /* ---------- questões ---------- */
  function cardQuestao(q, textos, onAnswer, numero, total) {
    var d = load(), r = d.resp[q.id];
    var el = h("div", { class: "q", id: "q-" + q.id });
    var html = "<div class='num'>Questão " + (numero || q.n) + (total ? " de " + total : "") + (q.disc ? " · " + q.disc : "") + "</div>";
    if (q.t && textos && textos[q.t]) html += "<details class='txt'><summary>Texto de apoio</summary>" + textos[q.t] + "</details>";
    html += "<div class='enun'>" + q.e + "</div>";
    html += "<div class='ops'><button class='btn' data-r='C'>Certo</button><button class='btn' data-r='E'>Errado</button><button class='btn' data-r='B'>Em branco</button>" +
      "<label><input type='checkbox' class='chute'> chutei</label></div>";
    html += "<div class='com'><span class='res'></span>Gabarito: <b>" + (q.g === "C" ? "CERTO" : "ERRADO") + "</b>. " + q.c + "</div>";
    el.innerHTML = html;
    function pinta(rr) {
      el.classList.remove("ok", "er", "bl");
      if (!rr) return;
      el.classList.add(rr.r === "B" ? "bl" : rr.ok ? "ok" : "er");
      $(".res", el).textContent = rr.r === "B" ? "Deixou em branco. " : rr.ok ? "Você acertou. " : "Você errou. ";
      $(".chute", el).checked = !!rr.chute;
    }
    pinta(r);
    el.querySelectorAll("button[data-r]").forEach(function (bt) {
      bt.onclick = function () {
        var dd = load(), ans = bt.getAttribute("data-r");
        dd.resp[q.id] = { r: ans, ok: ans === q.g, chute: $(".chute", el).checked, t: hoje() };
        save(dd); pinta(dd.resp[q.id]); onAnswer && onAnswer();
      };
    });
    $(".chute", el).onchange = function () {
      var dd = load(); if (dd.resp[q.id]) { dd.resp[q.id].chute = this.checked; save(dd); onAnswer && onAnswer(); }
    };
    return el;
  }

  function listaQuestoes(root, qs, textosDe) {
    var box = h("div", { class: "placar" });
    root.appendChild(box);
    var atual = function () { desenhaPlacar(box, qs); };
    qs.forEach(function (q, i) { root.appendChild(cardQuestao(q, textosDe(q), atual, i + 1, qs.length)); });
    atual();
    var bar = h("div", { class: "row" });
    var bt = h("button", { class: "btn" }, "Apagar respostas desta lista e refazer");
    bt.onclick = function () {
      if (!confirm("Apagar as respostas destes " + qs.length + " itens?")) return;
      var d = load(); qs.forEach(function (q) { delete d.resp[q.id]; }); save(d); location.reload();
    };
    bar.appendChild(bt); root.appendChild(bar);
  }

  /* ---------- timer pomodoro ---------- */
  function timer(root) {
    var box = h("div", { class: "card row" });
    box.innerHTML = "<span class='timer'>50:00</span><button class='btn pri'>Iniciar 50 min</button><button class='btn'>Pausa 10 min</button><button class='btn'>Zerar</button><small>Pausas não contam nas horas líquidas.</small>";
    root.appendChild(box);
    var disp = $(".timer", box), bts = box.querySelectorAll("button"), fim = 0, iv = null;
    function tick() {
      var s = Math.max(0, Math.round((fim - Date.now()) / 1000));
      disp.textContent = pad(Math.floor(s / 60)) + ":" + pad(s % 60);
      if (s === 0 && iv) { clearInterval(iv); iv = null; try { new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=").play(); } catch (e) {} document.title = "⏰ " + document.title; }
    }
    function start(min) { fim = Date.now() + min * 60000; if (iv) clearInterval(iv); iv = setInterval(tick, 1000); tick(); }
    bts[0].onclick = function () { start(50); };
    bts[1].onclick = function () { start(10); };
    bts[2].onclick = function () { if (iv) clearInterval(iv); iv = null; disp.textContent = "50:00"; };
  }

  function topo(root, voltar) {
    var t = h("header", { class: "top" });
    t.innerHTML = "<div class='nav'><a href='" + voltar + "index.html'>← Semana</a><a href='" + voltar + "erros.html'>Caderno de erros</a><a href='" + voltar + "../planos.html'>Todos os planos</a></div>";
    root.appendChild(t);
  }

  /* ---------- página de bloco ---------- */
  S.renderBloco = function (id, voltar) {
    voltar = voltar || "../";
    var b = S.blocos[id], root = $("#app");
    document.title = b.titulo + " · Plano 30h SEFAZ-DF (Estratégia)";
    topo(root, voltar);
    root.appendChild(h("div", null, "<span class='pill ac'>" + b.dia + "</span><span class='pill'>" + b.duracao + "</span><span class='pill'>" + b.disciplina + "</span>"));
    root.appendChild(h("h1", null, b.titulo));
    var rev = new URLSearchParams(location.search).get("rev");
    if (rev) root.appendChild(h("div", { class: "card", style: "border-color:var(--ac)" }, "<b>Revisão D+" + rev + ".</b> Releia o resumo (10 min), refaça os itens que errou ou chutou e marque a revisão como feita no fim da página."));
    root.appendChild(h("div", { class: "card" }, "<b>No Estratégia:</b> " + b.estrategia));
    root.appendChild(h("h2", null, "Roteiro do bloco"));
    root.appendChild(h("ol", { class: "roteiro" }, b.roteiro.map(function (x) { return "<li>" + x + "</li>"; }).join("")));
    timer(root);
    root.appendChild(h("h2", null, "Resumo"));
    root.appendChild(h("div", { class: "card resumo" }, b.resumo));
    root.appendChild(h("h2", null, "Questões no estilo Cebraspe (" + b.questoes.length + " itens)"));
    root.appendChild(h("p", { class: "sub" }, "Um erro anula um acerto. Na dúvida real, deixe em branco. Marque <i>chutei</i> quando acertar sem certeza: o item vai para o caderno de erros."));
    var qroot = h("div"); root.appendChild(qroot);
    listaQuestoes(qroot, b.questoes, function () { return b.textos; });
    if (b.extra) { root.appendChild(h("h2", null, "Para completar a meta")); root.appendChild(h("div", { class: "card" }, b.extra)); }
    // concluir / revisão
    var fim = h("div", { class: "card row" }); root.appendChild(fim);
    function desenhaFim() {
      var d = load(), f = d.feitos[id];
      if (rev) {
        var feita = d.rev[id] && d.rev[id][rev];
        fim.innerHTML = feita ? "<span class='ok-t'>Revisão D+" + rev + " feita em " + br(feita) + ".</span>" : "<button class='btn pri'>Marcar revisão D+" + rev + " como feita</button>";
        var bt = $("button", fim); if (bt) bt.onclick = function () { var dd = load(); dd.rev[id] = dd.rev[id] || {}; dd.rev[id][rev] = hoje(); save(dd); desenhaFim(); };
      } else if (f) {
        fim.innerHTML = "<span class='ok-t'>Bloco concluído em " + br(f) + ".</span> <small>Revisões: " + br(addDias(f, 1)) + " (D+1), " + br(addDias(f, 7)) + " (D+7), " + br(addDias(f, 30)) + " (D+30).</small> <button class='btn'>Desmarcar</button>";
        $("button", fim).onclick = function () { var dd = load(); delete dd.feitos[id]; save(dd); desenhaFim(); };
      } else {
        fim.innerHTML = "<button class='btn pri'>Concluí este bloco</button><small>Agenda as revisões de 1, 7 e 30 dias.</small>";
        $("button", fim).onclick = function () { var dd = load(); dd.feitos[id] = hoje(); save(dd); desenhaFim(); };
      }
    }
    desenhaFim();
  };

  /* ---------- bateria de fim de semana ---------- */
  S.renderBateria = function (cfg, voltar) {
    voltar = voltar || "../";
    var root = $("#app");
    document.title = cfg.titulo + " · Plano 30h SEFAZ-DF (Estratégia)";
    topo(root, voltar);
    root.appendChild(h("div", null, "<span class='pill ac'>" + cfg.dia + "</span><span class='pill'>4h</span>"));
    root.appendChild(h("h1", null, cfg.titulo));
    root.appendChild(h("h2", null, "Roteiro"));
    root.appendChild(h("ol", { class: "roteiro" }, cfg.roteiro.map(function (x) { return "<li>" + x + "</li>"; }).join("")));
    timer(root);
    // parte 1: caderno de erros das disciplinas
    var d = load(), pool = [], textos = {};
    cfg.blocos.forEach(function (bid) { var b = S.blocos[bid]; if (!b) return; pool = pool.concat(b.questoes); if (b.textos) for (var k in b.textos) textos[bid + ":" + k] = b.textos[k]; });
    var erradas = pool.filter(function (q) { var r = d.resp[q.id]; return r && (!r.ok || r.chute); });
    root.appendChild(h("h2", null, "Parte 1 · Revisão: seus erros e chutes da semana (" + erradas.length + ")"));
    var r1 = h("div"); root.appendChild(r1);
    if (erradas.length) listaQuestoes(r1, erradas, function (q) { return S.blocos[q.bloco].textos; });
    else r1.appendChild(h("p", { class: "sub" }, "Nenhum erro ou chute registrado nestas disciplinas. Faça os blocos da semana primeiro."));
    // parte 2: bateria inédita
    // parte 2: rebateria misturada com os itens do Estratégia da semana (cópias com id próprio)
    var seed = 7, mix = pool.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; });
    for (var i = mix.length - 1; i > 0; i--) { seed = (seed * 9301 + 49297) % 233280; var j = Math.floor(seed / 233280 * (i + 1)); var tmp = mix[i]; mix[i] = mix[j]; mix[j] = tmp; }
    mix = mix.slice(0, cfg.max || 40).map(function (q) { var c = {}; for (var k in q) c[k] = q[k]; c.id = cfg.id + ":" + q.id; return c; });
    root.appendChild(h("h2", null, "Parte 2 · Rebateria misturada da semana (" + mix.length + " itens)"));
    root.appendChild(h("p", { class: "sub" }, "Os mesmos itens Cebraspe dos cursos do Estratégia que você fez na semana, embaralhados e sem consulta, como na prova. As respostas daqui contam só para esta bateria. Cronometre: cerca de 1 min 30 s por item."));
    var r2 = h("div"); root.appendChild(r2);
    listaQuestoes(r2, mix, function (q) { return S.blocos[q.bloco].textos; });
    if (cfg.extra) { root.appendChild(h("h2", null, "Parte 3 · Para completar")); root.appendChild(h("div", { class: "card" }, cfg.extra)); }
    var fim = h("div", { class: "card row" }); root.appendChild(fim);
    function desenhaFim() {
      var dd = load(), f = dd.feitos[cfg.id];
      fim.innerHTML = f ? "<span class='ok-t'>Concluído em " + br(f) + ".</span>" : "<button class='btn pri'>Concluí a bateria</button>";
      var bt = $("button", fim); if (bt) bt.onclick = function () { var x = load(); x.feitos[cfg.id] = hoje(); save(x); desenhaFim(); };
    }
    desenhaFim();
  };

  /* ---------- caderno de erros ---------- */
  S.renderErros = function () {
    var root = $("#app"), d = load();
    topo(root, "");
    root.appendChild(h("h1", null, "Caderno de erros"));
    root.appendChild(h("p", { class: "sub" }, "Itens que você errou ou marcou como chute. Quando acertar sem chute, o item sai daqui na próxima visita."));
    var porDisc = {};
    Object.keys(S.blocos).forEach(function (bid) {
      S.blocos[bid].questoes.forEach(function (q) {
        var r = d.resp[q.id]; if (!r || (r.ok && !r.chute)) return;
        (porDisc[q.disc] = porDisc[q.disc] || []).push(q);
      });
    });
    var ks = Object.keys(porDisc);
    if (!ks.length) { root.appendChild(h("div", { class: "card" }, "Nenhum erro registrado ainda.")); return; }
    ks.forEach(function (k) {
      root.appendChild(h("h2", null, k + " (" + porDisc[k].length + ")"));
      var r = h("div"); root.appendChild(r);
      listaQuestoes(r, porDisc[k], function (q) { return S.blocos[q.bloco].textos; });
    });
  };

  /* ---------- painel da semana ---------- */
  S.renderSemana = function (sid) {
    var s = S.semanas[sid], root = $("#app"), d = load(), hj = hoje();
    var t = h("header", { class: "top" });
    t.innerHTML = "<div class='nav'><a href='erros.html'>Caderno de erros</a><a href='../planos.html'>Todos os planos</a></div>";
    root.appendChild(t);
    root.appendChild(h("h1", null, s.titulo));
    root.appendChild(h("p", { class: "sub" }, s.sub));

    // revisões pendentes
    var pend = [];
    Object.keys(d.feitos).forEach(function (bid) {
      if (!S.blocos[bid]) return;
      [1, 7, 30].forEach(function (n) {
        var due = addDias(d.feitos[bid], n);
        if (due <= hj && !(d.rev[bid] && d.rev[bid][n])) pend.push({ bid: bid, n: n, due: due });
      });
    });
    var rv = h("div", { class: "card" });
    rv.innerHTML = "<b>Revisões para hoje (" + pend.length + ")</b>" + (pend.length ? "<ul>" + pend.map(function (p) {
      var b = S.blocos[p.bid]; return "<li><a href='" + b.arquivo + "?rev=" + p.n + "'>D+" + p.n + " · " + b.disciplina + ": " + b.titulo + "</a> <small>(desde " + br(p.due) + ")</small></li>";
    }).join("") + "</ul><small>Faça nas sessões de revisão de sábado e domingo, ou nos primeiros 15 min do dia.</small>" : "<p class='sub'>Nada vencendo. Ao concluir um bloco, as revisões de 1, 7 e 30 dias aparecem aqui.</p>");
    root.appendChild(rv);

    // grade da semana
    root.appendChild(h("h2", null, "Semana"));
    s.dias.forEach(function (dia) {
      var c = h("div", { class: "card" });
      var html = "<div class='row' style='justify-content:space-between'><b>" + dia.nome + " · " + br(dia.data) + "</b><small>" + dia.total + "</small></div><table class='grid'>";
      dia.itens.forEach(function (it) {
        var b = S.blocos[it.id], feito = d.feitos[it.id], p = b ? placar(b.questoes) : null;
        var arq = b ? b.arquivo : it.arquivo, nome = b ? b.titulo : it.titulo, disc = b ? b.disciplina : it.disciplina, dur = b ? b.duracao : it.duracao;
        var link = b || it.pronto ? "<a href='" + arq + "'>" + disc + "</a>" : disc + " <small>(em preparação)</small>";
        html += "<tr><td style='width:28px'>" + (feito ? "<span class='ok-t'>✔</span>" : "○") + "</td><td>" + link + "<br><small>" + nome + "</small></td><td style='white-space:nowrap'>" + dur +
          "</td><td style='white-space:nowrap'>" + (p && p.resp ? "<small>" + p.resp + "/" + p.tot + " · líq. " + pct(p.liqResp) + "</small>" : "") + "</td></tr>";
      });
      c.innerHTML = html + "</table>";
      root.appendChild(c);
    });

    // desempenho por disciplina
    root.appendChild(h("h2", null, "Desempenho por disciplina"));
    var porDisc = {};
    Object.keys(S.blocos).forEach(function (bid) { S.blocos[bid].questoes.forEach(function (q) { (porDisc[q.disc] = porDisc[q.disc] || []).push(q); }); });
    var tb = "<table class='grid'><tr><th>Disciplina</th><th>Respondidas</th><th>Certas</th><th>Erradas</th><th>Nota líquida</th></tr>";
    Object.keys(porDisc).forEach(function (k) {
      var p = placar(porDisc[k]);
      tb += "<tr><td>" + k + "</td><td>" + p.resp + "/" + p.tot + "</td><td>" + p.c + "</td><td>" + p.e + "</td><td><b>" + (p.resp ? pct(p.liqResp) : "—") + "</b></td></tr>";
    });
    root.appendChild(h("div", { class: "card" }, tb + "</table><small>Nota líquida = (certas − erradas) ÷ respondidas. Meta da fase: ≥ 40% nos meses 1–2, ≥ 55% nos meses 3–4, ≥ 70% depois.</small>"));

    // backup
    root.appendChild(h("h2", null, "Backup do progresso"));
    var bk = h("div", { class: "card row" });
    bk.innerHTML = "<button class='btn'>Baixar backup (.json)</button><label class='btn'>Restaurar backup<input type='file' accept='.json' class='hide'></label><small>Com a sincronização ativada (botão ☁ no canto da tela), o progresso e as marcações aparecem em todos os seus aparelhos. O backup é uma cópia extra.</small>";
    root.appendChild(bk);
    $("button", bk).onclick = function () {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([localStorage.getItem(KEY) || "{}"], { type: "application/json" }));
      a.download = "plano30h-estrategia-progresso-" + hoje() + ".json"; a.click();
    };
    $("input", bk).onchange = function () {
      var f = this.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { try { JSON.parse(rd.result); localStorage.setItem(KEY, rd.result); location.reload(); } catch (e) { alert("Arquivo inválido."); } };
      rd.readAsText(f);
    };
  };
})();

/* Siglas: ao passar o mouse, mostra o que cada sigla significa (title em <abbr>). */
(function () {
  var G = {
    "CF": "Constituição Federal de 1988", "CTN": "Código Tributário Nacional (Lei 5.172/1966)", "ADCT": "Ato das Disposições Constitucionais Transitórias, a parte final da Constituição",
    "EC": "Emenda Constitucional", "LC": "Lei Complementar", "MP": "Medida Provisória", "STF": "Supremo Tribunal Federal", "STJ": "Superior Tribunal de Justiça",
    "SV": "Súmula Vinculante do STF", "TCU": "Tribunal de Contas da União", "TCDF": "Tribunal de Contas do Distrito Federal", "CGU": "Controladoria-Geral da União",
    "SEFAZ": "Secretaria de Estado de Fazenda", "DF": "Distrito Federal", "ES": "Espírito Santo", "SP": "São Paulo", "MG": "Minas Gerais", "CN": "Congresso Nacional",
    "ICMS": "Imposto sobre Circulação de Mercadorias e Serviços (estadual)", "ISS": "Imposto Sobre Serviços (municipal)", "IPI": "Imposto sobre Produtos Industrializados (federal)",
    "IPVA": "Imposto sobre a Propriedade de Veículos Automotores (estadual)", "IPTU": "Imposto Predial e Territorial Urbano (municipal)",
    "ITCMD": "Imposto sobre Transmissão Causa Mortis e Doação (estadual)", "ITBI": "Imposto sobre Transmissão de Bens Imóveis entre vivos (municipal)",
    "IR": "Imposto de Renda (federal)", "IRPF": "Imposto de Renda da Pessoa Física", "IRPJ": "Imposto de Renda da Pessoa Jurídica", "IOF": "Imposto sobre Operações Financeiras (federal)",
    "IE": "Imposto de Exportação (federal)", "IS": "Imposto Seletivo (federal, criado pela EC 132/2023)", "IGF": "Imposto sobre Grandes Fortunas (federal, ainda não instituído)",
    "IBS": "Imposto sobre Bens e Serviços (estados, DF e municípios; Reforma Tributária)", "CBS": "Contribuição sobre Bens e Serviços (federal; Reforma Tributária)",
    "IVA": "Imposto sobre Valor Agregado", "PIS": "Programa de Integração Social (contribuição federal)", "Cofins": "Contribuição para o Financiamento da Seguridade Social",
    "COFINS": "Contribuição para o Financiamento da Seguridade Social", "CSLL": "Contribuição Social sobre o Lucro Líquido",
    "CIDE": "Contribuição de Intervenção no Domínio Econômico", "Cide": "Contribuição de Intervenção no Domínio Econômico",
    "COSIP": "Contribuição para o custeio do Serviço de Iluminação Pública (municipal)", "DIFAL": "Diferencial de alíquota do ICMS entre estados",
    "ZFM": "Zona Franca de Manaus", "FPE": "Fundo de Participação dos Estados", "FPM": "Fundo de Participação dos Municípios",
    "ARO": "Operação de crédito por Antecipação de Receita Orçamentária", "Fundeb": "Fundo de Manutenção e Desenvolvimento da Educação Básica",
    "LRF": "Lei de Responsabilidade Fiscal (LC 101/2000)", "LOA": "Lei Orçamentária Anual", "LDO": "Lei de Diretrizes Orçamentárias", "PPA": "Plano Plurianual",
    "RCL": "Receita Corrente Líquida", "NBC": "Norma Brasileira de Contabilidade", "NBC TA": "Norma Brasileira de Contabilidade, Técnica de Auditoria independente",
    "NBC PA": "Norma Brasileira de Contabilidade, Profissional do Auditor independente", "NBC TI": "Norma Brasileira de Contabilidade, Técnica de auditoria Interna",
    "NBC PI": "Norma Brasileira de Contabilidade, Profissional do auditor Interno", "NBC TR": "Norma Brasileira de Contabilidade, Técnica de Revisão",
    "NBC TO": "Norma Brasileira de Contabilidade, Técnica de Outros trabalhos de asseguração", "NBC TSC": "Norma Brasileira de Contabilidade, Técnica de Serviços Correlatos",
    "CFC": "Conselho Federal de Contabilidade", "CPC": "Comitê de Pronunciamentos Contábeis (ou um pronunciamento dele)", "CPCs": "Pronunciamentos do Comitê de Pronunciamentos Contábeis",
    "PL": "Patrimônio Líquido (em contabilidade)", "DRE": "Demonstração do Resultado do Exercício", "DFC": "Demonstração dos Fluxos de Caixa",
    "DMPL": "Demonstração das Mutações do Patrimônio Líquido", "DVA": "Demonstração do Valor Adicionado", "BP": "Balanço Patrimonial",
    "PECLD": "Perdas Estimadas em Créditos de Liquidação Duvidosa", "RA": "Risco de Auditoria", "TI": "Tecnologia da Informação",
    "LGPD": "Lei Geral de Proteção de Dados (Lei 13.709/2018)", "LAI": "Lei de Acesso à Informação (Lei 12.527/2011)", "SUS": "Sistema Único de Saúde",
    "CEBRASPE": "Centro Brasileiro de Pesquisa em Avaliação e Seleção e de Promoção de Eventos, a banca", "Cebraspe": "Centro Brasileiro de Pesquisa em Avaliação e Seleção e de Promoção de Eventos, a banca"
  };
  var ks = Object.keys(G).sort(function (a, b) { return b.length - a.length; }).map(function (k) { return k.replace(/ /g, "\\s"); });
  var L = "A-Za-zÀ-ÖØ-öø-ÿ0-9";
  var RE = new RegExp("(^|[^" + L + "])(" + ks.join("|") + ")(?=$|[^" + L + "])", "g");
  var FORA = "script,style,abbr,a,code,pre,button,input,textarea,select,option,label,header.top,#gate,#nuvem-btn,#nuvem-pnl,#hl-bar";
  function marca(raiz) {
    if (!raiz) return;
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, { acceptNode: function (t) {
      var pe = t.parentElement; RE.lastIndex = 0;
      return pe && !pe.closest(FORA) && RE.test(t.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } }), nos = [], n;
    while ((n = w.nextNode())) nos.push(n);
    nos.forEach(function (t) {
      var s = t.data, f = document.createDocumentFragment(), i = 0, m;
      RE.lastIndex = 0;
      while ((m = RE.exec(s))) {
        var ini = m.index + m[1].length, sig = m[2];
        if (ini > i) f.appendChild(document.createTextNode(s.slice(i, ini)));
        var ab = document.createElement("abbr");
        ab.title = G[sig] || G[sig.replace(/\s+/g, " ")] || ""; ab.textContent = sig; f.appendChild(ab);
        i = ini + sig.length;
      }
      if (i < s.length) f.appendChild(document.createTextNode(s.slice(i)));
      t.parentNode.replaceChild(f, t);
    });
  }
  var app = null, fila = false;
  function roda() { fila = false; marca(app); }
  function inicia() {
    app = document.getElementById("app"); if (!app) return;
    roda();
    new MutationObserver(function () { if (!fila) { fila = true; setTimeout(roda, 0); } }).observe(app, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia); else inicia();
  if (window.SEFAZ) window.SEFAZ.siglas = G;
})();
