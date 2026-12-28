/* SEFAZ - DF - Ciclo 30 h (TecConcursos), hoje com 5 h e 200 questões por dia. Uma página só, com abas pelo endereço (#hoje, #semana, #assunto/LT.ricms...).
   Estado em localStorage[S.KEY], sincronizado item a item por ../plano30h/assets/nuvem.js:
   b2["2026-12-23-1"] = {t, a}                    bloco concluído (data da grade + número)
   q[id]    = {t, a, ok, p, n, m}                 questão registrada: ponto cobrado, número, motivo do erro (marcada no quadro do TEC)
   lote[id] = {t, a, q, c}                        várias questões de uma vez
   pr[id]   = {t, r, m, h}                        resposta a questão da página: data, resposta, motivo do erro, tentativas anteriores
   fc["LT.ricms/st"] = {c, em, t, n, e}           flashcard: caixa, próxima data, vistos, errados
   rev["LT.ricms|2026-12-23|7"] = data            revisão feita
   blk, hist                                      do ciclo anterior (22/12) e histórico do TEC; seguem contando
   Nada disso vai para o repositório, que é público. */
(function () {
  "use strict";
  var S = (window.SEFAZ = window.SEFAZ || {}), KEY = "p30ciclo1", TITULO = "SEFAZ - DF - Ciclo 30 h (TecConcursos)";
  S.KEY = KEY; S.C = S.C || {};
  var SECOES = ["b2", "q", "lote", "pr", "fc", "rev", "blk", "hist"];
  function load() {
    var d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
    SECOES.forEach(function (s) { d[s] = d[s] || {}; });
    return d;
  }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); if (S.onSave) S.onSave(d); }
  function muda(fn) { var d = load(); fn(d); save(d); }
  S.load = load; S.save = save;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function hoje() { return S._hoje || iso(new Date()); }
  function data(s) { var p = s.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); }
  function addDias(s, n) { var d = data(s); d.setDate(d.getDate() + n); return iso(d); }
  function entre(a, b) { return Math.round((data(b) - data(a)) / 864e5); }
  function br(s) { var p = s.split("-"); return p[2] + "/" + p[1]; }
  function pct(x) { return Math.round(x * 100) + "%"; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function novoId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  var DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
  function diaSem(s) { return (data(s).getDay() + 6) % 7; }

  /* ---------- assuntos ---------- */
  var D = {}, A = {}, CARTAS = [];
  S.DISC.forEach(function (d) {
    D[d.id] = d; d.seq = []; d.total = 0;
    d.fila.forEach(function (t, i) {
      var a = { id: d.id + "." + t[0], disc: d, nome: t[1], n: t[2], w: t[2] || 15, blocos: t[3], dica: t[4] || "", pag: t[5] || "", pos: i + 1 };
      A[a.id] = a; d.total += a.w; a.c = S.C[a.id];
      for (var k = 1; k <= t[3]; k++) d.seq.push({ a: a, k: k });
      if (a.c) a.c.pontos.forEach(function (p) { CARTAS.push({ id: a.id + "/" + p[0], a: a, p: p }); });
    });
  });
  function ponto(a, id) { return a.c && a.c.pontos.filter(function (p) { return p[0] === id; })[0]; }

  /* ---------- grade: mesma conta em todos os aparelhos ---------- */
  var grade = [], cont = {};
  function dia(s) {
    var i = entre(S.INICIO, s); if (i < 0) return [];
    while (grade.length <= i) {
      var j = grade.length, dt = addDias(S.INICIO, j), sem = Math.floor(j / 7);
      /* a partir de S.DESDE_5H os dias de quatro blocos ganham a bateria mista; os outros blocos não mudam de número nem de data */
      grade.push(S.SEMANA[diaSem(dt)].concat(dt >= S.DESDE_5H && diaSem(dt) < 5 ? ["BAT"] : []).map(function (x, n) {
        var o = x.split("|"), id = o[sem % o.length], b = { key: dt + "-" + (n + 1), n: n + 1, dt: dt, tipo: id, sem: sem + 1 };
        if (!D[id]) return b;
        var s2 = D[id].seq[(cont[id] = (cont[id] || 0) + 1) - 1];
        b.disc = D[id]; b.estreia = cont[id] === 1;
        if (s2) { b.a = s2.a; b.k = s2.k; if (s2.k === 1) s2.a.dia = dt; } else b.reforco = true;
        return b;
      }));
    }
    return grade[i];
  }
  dia(addDias(S.INICIO, 120)); /* preenche a data prevista de cada assunto */
  function bloco(key) { var p = key.lastIndexOf("-"), l = dia(key.slice(0, p)); return l[+key.slice(p + 1) - 1]; }

  /* ---------- respostas: pr[id] = {t, r, m, h}; h guarda as tentativas anteriores, [[data, resposta], ...] ---------- */
  function tentativas(x) { return (x.h || []).map(function (z) { return { t: z[0], r: z[1] }; }).concat([{ t: x.t, r: x.r }]); }
  /* chama fn(questão, data, 1 se certa) em cada resposta dada; branco e anulada não contam */
  function cadaResposta(d, fn) {
    S.QUESTOES.forEach(function (Q) { var x = d.pr[Q.id]; if (x && Q.gab !== "X") tentativas(x).forEach(function (z) { if (z.r) fn(Q, z.t, z.r === Q.gab ? 1 : 0); }); });
  }

  /* ---------- desempenho por assunto ---------- */
  function estat(d) {
    var r = {};
    Object.keys(A).forEach(function (id) { r[id] = { a: A[id], h: 0, q: 0, e: 0, hn: 0, he: 0, ult: "", tot: 0, vis: 0 }; });
    function soma(id, t, q, c) { var x = r[id]; if (!x) return; x.q += q; x.e += q - c; if (t > x.ult) x.ult = t; }
    ["b2", "blk"].forEach(function (s) { Object.keys(d[s]).forEach(function (k) { var b = d[s][k]; if (b.a && r[b.a]) { r[b.a].h++; soma(b.a, b.t, b.q || 0, b.c || 0); } }); });
    Object.keys(d.q).forEach(function (k) { var x = d.q[k]; soma(x.a, x.t, 1, x.ok ? 1 : 0); });
    Object.keys(d.lote).forEach(function (k) { var x = d.lote[k]; soma(x.a, x.t, x.q, x.c); });
    cadaResposta(d, function (Q, t, ok) { soma(Q.a, t, 1, ok); });
    S.QUESTOES.forEach(function (Q) { var x = r[Q.a]; if (x) { x.tot++; if (d.pr[Q.id]) x.vis++; } });
    Object.keys(d.hist).forEach(function (id) { if (r[id]) { r[id].hn = d.hist[id][0]; r[id].he = d.hist[id][1]; } });
    Object.keys(r).forEach(function (id) {
      var x = r[id], hn = Math.min(x.hn, 30), he = x.hn ? hn * x.he / x.hn : 0; /* o histórico antigo pesa no máximo 30 questões */
      x.base = x.q + x.hn; x.ac = x.q + hn ? 1 - (x.e + he) / (x.q + hn) : null;
      x.taxa = (x.e + he + 3) / (x.q + hn + 10); /* suavizada: poucas questões puxam para 30% */
      x.est = Math.min(1, x.h / x.a.blocos);
      x.dom = x.base >= 10 ? x.ac : 0;
      x.fase = x.base >= 20 ? (x.ac < 0.7 ? "mais" : x.ac < 0.85 ? "pratica" : "revisao") : x.h || x.base ? "estudo" : "nao";
    });
    return r;
  }
  var FASE = { nao: "○ Não iniciado", estudo: "◔ Em estudo", mais: "▲ Estudar mais", pratica: "◑ Praticar", revisao: "✔ Só revisão" };
  function peso(a) { return a.disc.itens * (a.disc.prova === "P2" ? 3 : 1) * a.w / a.disc.total; }
  function ranking(r) {
    return Object.keys(r).map(function (id) { return r[id]; }).filter(function (x) { return x.base >= 5 && x.e + x.he > 0; })
      .sort(function (x, y) { return peso(y.a) * y.taxa - peso(x.a) * x.taxa; });
  }
  function revisoes(d, r) {
    var out = [];
    Object.keys(r).forEach(function (id) {
      var x = r[id]; if (!x.ult) return;
      var q = 0, c = 0, f = function (t, n, ok) { if (t === x.ult) { q += n; c += ok; } };
      ["b2", "blk", "lote"].forEach(function (s) { Object.keys(d[s]).forEach(function (k) { var b = d[s][k]; if (b.a === id && b.q) f(b.t, b.q, b.c); }); });
      Object.keys(d.q).forEach(function (k) { var b = d.q[k]; if (b.a === id) f(b.t, 1, b.ok ? 1 : 0); });
      var ac = q ? c / q : null, dias = ac === null || (ac >= 0.7 && ac < 0.85) ? [7, 30] : ac < 0.7 ? [3, 7, 15, 30] : [30];
      dias.forEach(function (n) { var k = id + "|" + x.ult + "|" + n; if (!d.rev[k]) out.push({ k: k, a: x.a, n: n, em: addDias(x.ult, n), ac: ac }); });
    });
    return out.sort(function (x, y) { return x.em < y.em ? -1 : x.em > y.em ? 1 : peso(y.a) - peso(x.a); });
  }

  /* ---------- meta diária e divisão das questões ---------- */
  function feitasNoDia(d, t, a) {
    var q = 0, c = 0, p = function (x, n, ok) { if (x.t === t && (!a || x.a === a)) { q += n; c += ok; } };
    Object.keys(d.q).forEach(function (k) { p(d.q[k], 1, d.q[k].ok ? 1 : 0); });
    Object.keys(d.lote).forEach(function (k) { p(d.lote[k], d.lote[k].q, d.lote[k].c); });
    cadaResposta(d, function (Q, t2, ok) { p({ t: t2, a: Q.a }, 1, ok); });
    return { q: q, c: c };
  }
  function meta(b) { return b.tipo === "DISC" ? 0 : b.tipo === "REV" && diaSem(b.dt) === 6 ? 2 * S.META_BLOCO : S.META_BLOCO; }
  /* Prazo para a questão voltar: errada ou em branco, 2 dias; certa 1, 2, 3 ou mais vezes seguidas, 7, 21 e 45 dias. */
  function volta(q) { return addDias(q.v, q.s ? [7, 21, 45][Math.min(q.s, 3) - 1] : 2); }
  /* Escolhe as questões de cada bloco, de hoje até a data pedida. Parte das respostas dadas até ontem, para a lista não mudar
     enquanto se resolve; nos dias futuros supõe que as anteriores foram feitas e acertadas. Ordem de escolha em cada bloco:
     1) inéditas do assunto do dia, na parte que cabe ao bloco; 2) revisões vencidas, erradas primeiro; 3) inéditas de assuntos
     que já passaram pela grade; 4) revisões adiantadas, das mais antigas. Nenhuma questão aparece duas vezes no mesmo dia. */
  function planoDe(ate, d, atrasado) {
    var h = hoje(), ini = h < S.DESDE_5H && ate >= S.DESDE_5H ? S.DESDE_5H : h < S.INICIO ? S.INICIO : h, fim = ate < ini ? ini : ate, out = {}, r = estat(d), nota = {}, usadas;
    Object.keys(A).forEach(function (id) { nota[id] = peso(A[id]) * r[id].taxa; });
    var qs = S.QUESTOES.filter(function (Q) { return A[Q.a]; }).map(function (Q, i) {
      var x = d.pr[Q.id], q = { Q: Q, a: A[Q.a], v: "", s: 0, i: i, n: nota[Q.a] };
      if (x) tentativas(x).forEach(function (z) { if (z.t < h) { q.v = z.t; q.s = z.r === Q.gab || Q.gab === "X" ? q.s + 1 : 0; } });
      return q;
    }), por = {};
    qs.forEach(function (q) { (por[q.a.id] = por[q.a.id] || []).push(q); });
    function faz(b, t) {
      var m = meta(b), nov = [], rev = []; if (!m) return;
      function pega(l, para) { l.forEach(function (q) { if (nov.length + rev.length < m && !usadas[q.Q.id]) { usadas[q.Q.id] = 1; para.push(q); } }); }
      function mesma(x, y) { return b.disc ? (y.a.disc === b.disc) - (x.a.disc === b.disc) : 0; }
      if (b.a) { var l = por[b.a.id] || []; pega(l.slice(0, b.k * Math.ceil(l.length / b.a.blocos)).filter(function (q) { return !q.v; }), nov); }
      pega(qs.filter(function (q) { return q.v && volta(q) <= t; }).sort(function (x, y) { return !!x.s - !!y.s || mesma(x, y) || y.n - x.n || x.i - y.i; }), rev);
      pega(qs.filter(function (q) { return !q.v && q.a !== b.a && q.a.dia && q.a.dia < t; }).sort(function (x, y) { return mesma(x, y) || y.n - x.n || x.i - y.i; }), nov);
      pega(qs.filter(function (q) { return q.v && q.v < t; }).sort(function (x, y) { return !!x.s - !!y.s || (x.v < y.v ? -1 : x.v > y.v ? 1 : 0) || y.n - x.n || x.i - y.i; }), rev);
      out[b.key] = { nov: nov.map(function (q) { return q.Q; }), rev: rev.map(function (q) { return q.Q; }), meta: m };
    }
    function fecha(t) { qs.forEach(function (q) { if (usadas[q.Q.id]) { q.v = t; q.s++; } }); }
    for (var t = ini; t <= fim; t = addDias(t, 1)) {
      usadas = {}; dia(t).forEach(function (b) { faz(b, t); });
      if (atrasado && t === ini) faz(atrasado, t);
      if (t < fim) fecha(t);
    }
    return out;
  }
  function soma(l) { var n = 0, v = 0, m = 0; l.forEach(function (x) { if (x) { n += x.nov.length; v += x.rev.length; m += x.meta; } }); return { nov: n, rev: v, tot: n + v, meta: m }; }
  function conta(x) { return "<b>" + x.nov + "</b> " + (x.nov === 1 ? "inédita" : "inéditas") + " · <b>" + x.rev + "</b> de revisão"; }
  /* quantas questões de cada assunto, na ordem em que aparecem */
  function porAssunto(l) {
    var n = {}, o = []; l.forEach(function (Q) { if (!n[Q.a]) { n[Q.a] = 0; o.push(Q.a); } n[Q.a]++; });
    return o.map(function (id) { return "<b>" + n[id] + "</b> " + link(A[id]); });
  }
  function quadroBloco(x) {
    var s = soma([x]), falta = x.meta - s.tot, c = el("div", "card");
    c.innerHTML = "<h3 style='margin-top:0'>As " + s.tot + " questões deste bloco</h3><p>" + conta(s) + ". Todas estão logo abaixo, com a explicação completa ao responder.</p>" +
      (x.nov.length ? "<p class='small'>Inéditas: " + porAssunto(x.nov).join(", ") + "</p>" : "") + (x.rev.length ? "<p class='small'>Revisão: " + porAssunto(x.rev).join(", ") + "</p>" : "") +
      (falta > 0 ? "<p class='sub'>Faltam " + falta + " para as " + x.meta + " do bloco, porque ainda não há mais questões dos assuntos que você já viu. Use esse tempo nos <a href='#cartoes'>flashcards</a>.</p>" : "");
    return c;
  }
  /* lista do dia: um quadro por bloco com o que será resolvido */
  function listaDia(dt, plano) {
    var tb = el("table", "grid med", "<tr><th>Bloco</th><th>Questões</th></tr>");
    dia(dt).forEach(function (b) {
      var x = plano[b.key]; if (!x) return;
      tb.appendChild(el("tr", null, "<td><b>" + b.n + "</b></td><td>" + conta(soma([x])) + (x.nov.length ? "<br><small>Inéditas: " + porAssunto(x.nov).join(", ") + "</small>" : "") + (x.rev.length ? "<br><small>Revisão: " + porAssunto(x.rev).join(", ") + "</small>" : "") + "</td>"));
    });
    return tb;
  }

  /* ---------- TEC: opcional. O dia se completa com as questões da página; aqui fica onde achar mais no TEC ---------- */
  function feitasTec(a, d) {
    var n = 0; Object.keys(d.q).forEach(function (k) { if (d.q[k].a === a.id) n++; });
    ["b2", "blk", "lote"].forEach(function (s) { Object.keys(d[s]).forEach(function (k) { if (d[s][k].a === a.id) n += d[s][k].q || 0; }); });
    return n;
  }
  function indica(a, d) {
    var f = feitasTec(a, d);
    return "<div class='tec-i'><dl><dt>Disciplina</dt><dd>" + a.disc.nome + "</dd><dt>Caderno</dt><dd>" + cadernos(a).map(function (t) { return "<b>" + t[0] + "</b>" + (t[2] ? "" : " <small>(nome provável, ainda não conferido)</small>"); }).join("; se não estiver lá, ") + "</dd>" + (S.TEC_MAT[a.id] ? "<dt>Matéria</dt><dd>" + S.TEC_MAT[a.id] + "</dd>" : "") + "<dt>Assunto</dt><dd>" + a.nome + "</dd>" + ondeAchar(a) +
      (a.n ? "<dt>Resolver</dt><dd>" + (f < a.n ? "a partir da <b>questão " + (f + 1) + "</b>, de cerca de " + a.n + " deste assunto" : "refaça as que você errou, porque já passou pelas cerca de " + a.n + " deste assunto") + "</dd>" : "") + "</dl>" + tec(a) + "</div>";
  }
  /* a árvore do Índice abre recolhida: expandir tudo e buscar acha o assunto em qualquer matéria */
  function ondeAchar(a) {
    var b = (S.TEC_BUSCA[a.disc.id] || {})[a.id.split(".")[1]]; if (!b) return "";
    return "<dt>Como achar</dt><dd>Na aba <b>Índice</b>, clique em <b>Expandir</b>, aperte <b>Ctrl+F</b> e digite " + b.split(" | ").map(function (w) { return "<b class='tec-b'>" + w + "</b>"; }).join(" ou ") + "</dd>";
  }
  function comoAchar() {
    return el("details", "small", "<summary>Como achar estas questões no TEC</summary><ol><li>Entre na sua conta do TEC e toque em “Abrir no TEC”. Se não abrir, use “copiar endereço” e cole no navegador em que você já está conectado, ou abra a <a class='tec-a' href='https://www.tecconcursos.com.br/questoes/pastas/7101829' target='_blank' rel='noopener'>pasta com todos os cadernos</a>.</li><li>Entre na aba <b>Índice</b> e clique em <b>Expandir</b>: as matérias vêm fechadas, e os assuntos ficam dentro delas.</li><li>Aperte <b>Ctrl+F</b> e digite a palavra ou o número indicado em “Como achar”. O nome do assunto pode estar um pouco diferente ou dividido em subitens; nesse caso, siga os subitens na ordem.</li><li>Abra o assunto encontrado e siga a ordem das questões dele.</li><li>Conte pela ordem em que o caderno mostra: “questões 31 a 60” são da 31ª à 60ª daquele assunto. Não é o número de identificação da questão.</li><li>Não mude a ordem nem o filtro do caderno, para a contagem continuar no dia seguinte.</li></ol><p>Se já tiver feito alguma, passe à seguinte.</p>");
  }
  function ligaLote(cx, a) {
    cx.querySelector("button").onclick = function () {
      var q = parseInt(cx.querySelector("[data-i=q]").value, 10) || 0, ce = parseInt(cx.querySelector("[data-i=c]").value, 10) || 0;
      if (q < 1 || ce < 0 || ce > q) { cx.querySelector(".er-t").textContent = "Confira os números: certas não pode passar do total."; return; }
      muda(function (dd) { dd.lote[novoId()] = { t: hoje(), a: a.id, q: q, c: ce }; }); desenha();
    };
  }

  /* ---------- flashcards: caixas de Leitner ---------- */
  var CAIXAS = [1, 3, 7, 15, 30, 60], NOVAS = 20;
  function liberada(c, r) { return r[c.a.id].h > 0 || r[c.a.id].base > 0 || (c.a.dia && c.a.dia <= hoje()); }
  function cartasDoDia(d, r) {
    var h = hoje(), novasHoje = Object.keys(d.fc).filter(function (k) { return d.fc[k].i === h; }).length;
    var venc = CARTAS.filter(function (c) { var f = d.fc[c.id]; return f && f.em <= h; });
    var novas = CARTAS.filter(function (c) { return !d.fc[c.id] && liberada(c, r); }).slice(0, Math.max(0, NOVAS - novasHoje));
    return venc.concat(novas);
  }
  var sessao = null; /* {fila, i, vira, ac, er, a} */
  function abreSessao(lista, a) { sessao = { fila: lista.slice(), i: 0, vira: false, ac: 0, er: 0, a: a || null }; }

  /* ---------- textos ---------- */
  function tecLink(t) { return "<span class='tec-l'><a class='tec-a' href='" + t[1] + "' target='_blank' rel='noopener'>Abrir no TEC: " + t[0] + " ↗</a> <button class='lk tec-c' type='button' data-url='" + t[1] + "'>copiar endereço</button></span>"; }
  function cadernos(a) { return (S.TEC_DE[a.id] || [0]).map(function (i) { return a.disc.tec[i]; }); }
  /* Abre em aba nova; onde o programa bloqueia abas novas (navegador embutido em aplicativo), abre nesta mesma aba. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href*='tecconcursos.com.br']"), c = e.target.closest && e.target.closest(".tec-c");
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault(); var w = null;
      try { w = window.open(a.href, "_blank"); if (w) w.opener = null; } catch (x) { /* a aba já abriu ou foi bloqueada: w diz qual */ }
      if (!w) location.href = a.href;
    }
    if (c) {
      var u = c.dataset.url, mostra = function () { c.textContent = u; }, ok = function () { c.textContent = "endereço copiado"; };
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(ok, mostra); else mostra();
    }
  });
  /* da disciplina: todos os cadernos; do assunto: o caderno dele (S.TEC_DE), com o segundo só quando há dúvida */
  function tec(x) { return (x.disc ? cadernos(x) : x.tec).map(tecLink).join(" "); }
  function link(a, txt) { return "<a href='#assunto/" + a.id + "'>" + (txt || a.nome) + "</a>"; }
  function nomeBloco(b) { return b.tipo === "SIM" ? "Simulado de 40 itens" : b.tipo === "DISC" ? "Discursiva" : b.tipo === "REV" ? "Revisão e reforço dos erros" : b.tipo === "BAT" ? "Bateria mista" : b.disc.nome; }
  function detalhe(b) {
    if (!b.disc) return b.tipo === "REV" ? "Revisões vencidas e assuntos em que você mais erra" : b.tipo === "BAT" ? "Assuntos já vistos, misturados, e flashcards" : "Treino de prova";
    return b.reforco ? "Fila concluída: reforço do assunto com mais erros" : b.a.nome + (b.a.blocos > 1 ? " (" + b.k + "/" + b.a.blocos + ")" : "");
  }
  function roteiro(b) {
    var n = meta(b);
    if (b.tipo === "DISC") return ["<b>10 min:</b> escolha um tema de Legislação Tributária, Direito Tributário ou Auditoria visto na semana e monte o esqueleto.", "<b>40 min:</b> escreva até 20 linhas à mão, sem consulta.", "<b>10 min:</b> corrija pela lei seca e anote o que faltou."];
    if (b.tipo === "SIM") return ["<b>45 min:</b> 40 itens Certo/Errado seguidos, sem consulta e sem ver o gabarito.", "<b>15 min:</b> calcule a nota líquida (certas menos erradas), leia a explicação de cada erro e lance o resultado."];
    if (b.tipo === "BAT") return ["<b>10 min:</b> <a href='#cartoes'>flashcards</a> do dia.", "<b>40 min:</b> " + n + " questões misturadas, de assuntos que você já viu.", "<b>10 min:</b> releia a explicação das que errou hoje e diga em voz alta por que o gabarito é aquele."];
    if (b.tipo === "REV") return n > 40 ? ["<b>80 min:</b> " + n + " questões dos assuntos abaixo, começando pelas revisões vencidas. Este bloco é mais longo, e o simulado e as matérias de domingo são mais curtos.", "Leia a explicação de cada erro antes de passar para a próxima."] : ["<b>10 min:</b> <a href='#cartoes'>flashcards</a> do dia.", "<b>40 min:</b> " + n + " questões dos assuntos abaixo, começando pelas revisões vencidas.", "<b>10 min:</b> releia a explicação das que errou."];
    if (b.reforco) return ["<b>10 min:</b> releia a teoria do primeiro assunto abaixo.", "<b>45 min:</b> " + n + " questões dos assuntos abaixo.", "<b>5 min:</b> diga em voz alta a regra de cada erro."];
    return ["<b>15 min:</b> leia " + (b.a.c ? "as partes abertas da teoria, com os exemplos" : "a sua aula deste assunto, porque a teoria desta página ainda não foi escrita") + ". Pare em cada quadro de exemplo e refaça a conta ou o caso.",
      "<b>10 min:</b> 10 questões, lendo a explicação de cada uma logo depois de responder, inclusive das certas.",
      "<b>30 min:</b> as outras " + (n - 10) + ", lendo a explicação das que errar ou chutar. Se passar de 20 com menos de 70% de acerto, volte à teoria antes de seguir.",
      "<b>5 min:</b> feche tudo e refaça o <a href='#assunto/" + b.a.id + "'>mapa mental</a> de memória, no modo teste."];
  }

  /* ---------- motivo do erro e comentário ---------- */
  var MOTIVOS = [["conteudo", "Não sabia o conteúdo"], ["confusao", "Confundi conceitos"], ["leitura", "Li mal o item"], ["lei", "Esqueci a lei seca"], ["conta", "Errei a conta"], ["chute", "Chutei"]];
  var aberto = {}; /* última questão registrada em cada assunto, para manter o comentário na tela */
  function comentario(p) { return "<p><b>" + p[1] + "</b></p><p>" + p[2] + "</p><div class='ex'><b>Exemplo:</b> " + p[3] + "</div>"; }
  var tecAberto = {};
  function registro(a) {
    var c = el("details", "card"), d = load(), id = aberto[a.id], x = id && d.q[id];
    var hj = Object.keys(d.q).filter(function (k) { return d.q[k].a === a.id && d.q[k].t === hoje(); }), ok = hj.filter(function (k) { return d.q[k].ok; }).length;
    c.open = !!tecAberto[a.id]; c.ontoggle = function () { tecAberto[a.id] = c.open; };
    c.innerHTML = "<summary>Opcional: mais questões deste assunto no TEC</summary>" + indica(a, d) + "<p class='sub'>Se resolver alguma lá, marque aqui: ela entra no seu acerto, e o comentário com exemplo aparece em seguida.</p>" +
      "<div class='row'>" + (a.c ? "<label>Ponto cobrado <select class='num-in' data-i='p'><option value=''>escolher depois</option>" + a.c.pontos.map(function (p) { return "<option value='" + p[0] + "'>" + p[1] + "</option>"; }).join("") + "</select></label>" : "") +
      "<label>Nº no TEC <input class='num-in lg' data-i='n' inputmode='numeric' placeholder='opcional'></label></div>" +
      "<div class='row' style='margin-top:10px'><button class='btn sim' data-ok='1'>✔ Acertei</button><button class='btn nao' data-ok='0'>✘ Errei</button><small>Hoje neste assunto: " + ok + " certas de " + hj.length + "</small></div>";
    c.querySelectorAll("[data-ok]").forEach(function (bt) {
      bt.onclick = function () {
        var nid = novoId(), sel = c.querySelector("[data-i=p]"), num = c.querySelector("[data-i=n]").value.replace(/\D/g, "").slice(0, 10);
        muda(function (dd) { dd.q[nid] = { t: hoje(), a: a.id, ok: +bt.dataset.ok, p: sel ? sel.value : "", n: num, m: "" }; });
        aberto[a.id] = nid; desenha();
      };
    });
    if (x) {
      var k = el("div", "coment"), p = ponto(a, x.p);
      k.innerHTML = "<p><b class='" + (x.ok ? "ok-t'>✔ Certa" : "er-t'>✘ Errada") + " registrada.</b> <button class='lk' data-des='1'>Desfazer</button></p>";
      if (!x.ok) k.innerHTML += "<p class='sub' style='margin:0'>Por que errou?</p><div class='chips'>" + MOTIVOS.map(function (m) { return "<button class='btn' data-m='" + m[0] + "' aria-pressed='" + (x.m === m[0]) + "'>" + m[1] + "</button>"; }).join("") + "</div>";
      if (p) k.innerHTML += comentario(p);
      else if (a.c) k.innerHTML += "<p class='sub' style='margin:0'>Qual ponto a questão cobrou? Toque para ver a explicação e um exemplo.</p><div class='chips'>" + a.c.pontos.map(function (z) { return "<button class='btn' data-p='" + z[0] + "'>" + z[1] + "</button>"; }).join("") + "</div>";
      else k.innerHTML += "<p class='sub'>O comentário deste assunto ainda não foi escrito.</p>";
      k.onclick = function (e) {
        var b = e.target.closest("button"); if (!b) return;
        muda(function (dd) { if (b.dataset.des) delete dd.q[id]; else if (dd.q[id]) { if (b.dataset.m) dd.q[id].m = b.dataset.m; if (b.dataset.p) dd.q[id].p = b.dataset.p; } });
        desenha();
      };
      c.appendChild(k);
    }
    var l = el("details", null, "<summary class='small' style='margin-top:12px'>Lançar várias de uma vez</summary><div class='row' style='margin-top:8px'><label>Questões <input class='num-in' type='number' min='1' max='300' data-i='q'></label><label>Certas <input class='num-in' type='number' min='0' max='300' data-i='c'></label><button class='btn'>Lançar</button><span class='er-t' role='alert'></span></div>");
    ligaLote(l, a);
    c.appendChild(l); c.appendChild(comoAchar());
    return c;
  }

  /* ---------- questões da página: autorais e reescritas de provas oficiais ---------- */
  function explicacao(Q, a) {
    var i = Q.id.lastIndexOf("/"), f = Q.fixa ? [Q.dia, Q.fixa] : S.FIXAR && (S.FIXAR[Q.id.slice(0, i)] || [])[Q.id.slice(i + 1) - 1], p = ponto(a, Q.ponto);
    return "<div class='resumo'><p><b>Por quê, passo a passo:</b> " + Q.com + "</p><div class='ex'><b>Exemplo:</b> " + Q.ex + "</div>" + (f ? "<p><b>No dia a dia:</b> " + f[0] + "</p>" : "") + (Q.erro ? "<div class='dica'><b>Onde a banca engana:</b> " + Q.erro + "</div>" : "") + (f ? "<p class='fixar'><b>Para fixar:</b> " + f[1] + "</p>" : "") + "</div>" +
      (p ? "<details class='regra'><summary>Regra completa deste ponto</summary>" + comentario(p) + "<p>" + link(a, "Abrir a teoria do assunto") + "</p></details>" : "");
  }
  var refazer = {}; /* questões já respondidas em outro dia e reabertas agora */
  function responde(Q, v) {
    muda(function (dd) {
      var x = dd.pr[Q.id], h = x ? x.h || [] : [];
      if (v === "-") { if (h.length) dd.pr[Q.id] = { t: h[h.length - 1][0], r: h[h.length - 1][1], h: h.slice(0, -1) }; else delete dd.pr[Q.id]; }
      else { if (x) h = h.concat([[x.t, x.r]]); dd.pr[Q.id] = { t: hoje(), r: v }; if (h.length) dd.pr[Q.id].h = h.slice(-8); }
    });
  }
  /* rev: a questão está no bloco como revisão, então aparece fechada mesmo já respondida em outro dia */
  function questao(Q, rev) {
    var d = load(), x = d.pr[Q.id], a = A[Q.a], c = el("div", "q"), velha = x && x.t !== hoje(), feita = !!x && !(velha && (rev || refazer[Q.id])), acertou = feita && (Q.gab === "X" || x.r === Q.gab);
    if (feita) c.className = "q " + (x.r === "" ? "bl" : acertou ? "ok" : "er");
    var ops = Q.ops ? Q.ops.map(function (o, i) { return ["ABCDE"[i], "ABCDE"[i] + ") " + o]; }) : [["C", "Certo"], ["E", "Errado"]];
    var nome = { C: Q.ops ? "C" : "Certo", E: Q.ops ? "E" : "Errado", X: "anulada" }, gab = nome[Q.gab] || Q.gab;
    var antes = x && !feita ? "<span class='pill'>Revisão · em " + br(x.t) + " você " + (x.r === "" ? "deixou em branco" : x.r === Q.gab ? "acertou" : "errou") + "</span>" : "";
    c.innerHTML = "<div class='num'>" + antes + (Q.reescrita ? "Reescrita de: " : "") + Q.fonte + " · " + link(a) + "</div>" + (Q.texto ? "<div class='txt'>" + Q.texto + "</div>" : "") + "<div class='enun'>" + Q.enun + "</div>" +
      (feita ? "<div class='com'><span class='res'>" + (x.r === "" ? "Em branco." : acertou ? "✔ Certa." : "✘ Errada.") + "</span> Gabarito" + (Q.autoral ? "" : Q.reescrita ? " da reescrita" : " oficial") + ": <b>" + gab + "</b>." + explicacao(Q, a) +
        (acertou ? "" : "<p class='sub' style='margin:8px 0 0'>Por que errou?</p><div class='chips'>" + MOTIVOS.map(function (m) { return "<button class='btn' data-m='" + m[0] + "' aria-pressed='" + (x.m === m[0]) + "'>" + m[1] + "</button>"; }).join("") + "</div>") + "<button class='btn' data-r='-'>Refazer</button></div>"
        : "<div class='ops'" + (Q.ops ? " style='flex-direction:column;align-items:stretch'" : "") + ">" + ops.map(function (o) { return "<button class='btn' style='text-align:left' data-r='" + o[0] + "'>" + o[1] + "</button>"; }).join("") + "<button class='btn' data-r=''>Em branco</button></div>");
    c.querySelectorAll("[data-r]").forEach(function (b) { b.onclick = function () { var v = b.dataset.r; if (v === "-" && velha) refazer[Q.id] = 1; else { if (v !== "-") delete refazer[Q.id]; responde(Q, v); } desenha(); }; });
    c.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { muda(function (dd) { if (dd.pr[Q.id]) dd.pr[Q.id].m = b.dataset.m; }); desenha(); }; });
    return c;
  }
  function questoesDe(a) { return S.QUESTOES.filter(function (Q) { return Q.a === a.id; }); }

  /* ---------- mapa mental ---------- */
  var mapas = {}, CORES = ["#2f6fde", "#1f8a4c", "#b7791f", "#a23bb0", "#c2513b", "#0f8a8a", "#6b5bd2", "#8a6d3b"];
  function mapa(a) {
    var st = mapas[a.id] = mapas[a.id] || { ab: { "0": 1 }, teste: false, vis: {}, z: 1 }, cx = el("div");
    var barra = el("div", "row"), mm = el("div", "mm"), pal = el("div", "pal"); mm.appendChild(pal); mm.tabIndex = 0; mm.setAttribute("aria-label", "Mapa mental de " + a.nome);
    barra.style.margin = "8px 0";
    barra.innerHTML = "<button class='btn' data-f='t'>Abrir tudo</button><button class='btn' data-f='f'>Fechar</button><button class='btn' data-f='q' aria-pressed='" + st.teste + "'>Modo teste</button><button class='btn' data-f='-' aria-label='Diminuir'>−</button><button class='btn' data-f='+' aria-label='Aumentar'>+</button>";
    function todos(n, id, f) { f(n, id); (n[1] || []).forEach(function (x, i) { todos(x, id + "." + i, f); }); }
    function monta(foco) {
      pal.innerHTML = ""; var nos = [], larg = [];
      (function cria(n, id, nv, cor, pai) {
        var fil = n[1] || [], ab = st.ab[id], oculto = st.teste && nv > 1 && !st.vis[id], e = el("div", "no" + (nv === 0 ? " raiz" : " n" + nv));
        e.innerHTML = (oculto ? "?" : n[0]) + (fil.length ? "<span class='mais'>" + (ab ? "−" : "+" + fil.length) + "</span>" : "");
        if (cor) e.style.setProperty("--c", cor);
        if (fil.length || oculto) {
          e.setAttribute("role", "button"); e.tabIndex = 0; if (fil.length) e.setAttribute("aria-expanded", !!ab); if (oculto) e.setAttribute("aria-label", "Mostrar resposta");
          e.onclick = function () { if (oculto) st.vis[id] = 1; else if (ab) delete st.ab[id]; else st.ab[id] = 1; monta(id); };
          e.onkeydown = function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); e.onclick(); } };
        }
        pal.appendChild(e);
        var o = { e: e, id: id, nv: nv, cor: cor, pai: pai, f: [] }; nos.push(o); if (pai) pai.f.push(o);
        larg[nv] = Math.max(larg[nv] || 0, e.offsetWidth); o.h = e.offsetHeight; o.w = e.offsetWidth;
        if (ab) fil.forEach(function (x, i) { cria(x, id + "." + i, nv + 1, cor || CORES[i % CORES.length], o); });
      })(a.c.mapa, "0", 0, null, null);
      var y = 14, alt = 0;
      (function pos(o) {
        if (!o.f.length) { o.y = y; y += o.h + 10; } else { var y0 = y; o.f.forEach(pos); var u = o.f[o.f.length - 1]; o.y = (o.f[0].y + o.f[0].h / 2 + u.y + u.h / 2) / 2 - o.h / 2; if (o.y < y0) { o.y = y0; } y = Math.max(y, o.y + o.h + 10); }
        alt = Math.max(alt, o.y + o.h);
      })(nos[0]);
      var xs = [14]; larg.forEach(function (w, i) { xs[i + 1] = xs[i] + w + 46; });
      var L = xs[larg.length], H = alt + 14, linhas = "";
      nos.forEach(function (o) {
        o.e.style.left = xs[o.nv] + "px"; o.e.style.top = o.y + "px";
        if (o.pai) { var x1 = xs[o.nv - 1] + o.pai.w, y1 = o.pai.y + o.pai.h / 2, x2 = xs[o.nv], y2 = o.y + o.h / 2, m = (x1 + x2) / 2; linhas += "<path d='M" + x1 + " " + y1 + "C" + m + " " + y1 + " " + m + " " + y2 + " " + x2 + " " + y2 + "' fill='none' stroke='" + o.cor + "' stroke-width='2' opacity='.65'/>"; }
        if (o.id === foco) o.e.focus({ preventScroll: true });
      });
      pal.insertAdjacentHTML("afterbegin", "<svg width='" + L + "' height='" + H + "' aria-hidden='true'>" + linhas + "</svg>");
      pal.style.width = L * st.z + "px"; pal.style.height = H * st.z + "px"; pal.style.transform = "scale(" + st.z + ")";
    }
    barra.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return; var f = b.dataset.f;
      if (f === "t") todos(a.c.mapa, "0", function (n, id) { if (n[1]) st.ab[id] = 1; });
      if (f === "f") st.ab = { "0": 1 };
      if (f === "q") { st.teste = !st.teste; st.vis = {}; b.setAttribute("aria-pressed", st.teste); if (st.teste) todos(a.c.mapa, "0", function (n, id) { if (n[1]) st.ab[id] = 1; }); }
      if (f === "+") st.z = Math.min(1.6, st.z + 0.15); if (f === "-") st.z = Math.max(0.5, st.z - 0.15);
      monta();
    };
    cx.appendChild(barra); cx.appendChild(mm); cx.monta = monta;
    return cx;
  }

  /* ---------- pedaços comuns ---------- */
  var tela = { bloco: null, semana: null, filtro: "novas", disc: "" }, relogio = { fim: 0, iv: null };
  function restante() { if (!relogio.iv) return "60:00"; var s = Math.max(0, Math.round((relogio.fim - Date.now()) / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }
  function timer() {
    var t = el("div", "row", "<span class='timer'>" + restante() + "</span><button class='btn'>" + (relogio.iv ? "Zerar" : "Iniciar 60 min") + "</button>");
    t.querySelector("button").onclick = function () {
      if (relogio.iv) { clearInterval(relogio.iv); relogio.iv = null; } else {
        relogio.fim = Date.now() + 36e5;
        relogio.iv = setInterval(function () { var x = document.querySelector("#app .timer"); if (x) x.textContent = restante(); if (Date.now() >= relogio.fim) { clearInterval(relogio.iv); relogio.iv = null; document.title = "⏰ Bloco encerrado"; } }, 1000);
      }
      desenha();
    };
    return t;
  }
  function teoria(a, k) {
    var cx = el("div");
    if (!a.c) {
      cx.appendChild(el("div", "card", "<p><b>A teoria deste assunto ainda não foi escrita.</b> " + (a.dia ? "Ele entra na grade em " + br(a.dia) + "." : "") + "</p>" + (a.dica ? "<p>" + a.dica + "</p>" : "") + (a.pag ? "<p><a href='" + a.pag + "'>Página de estudo já existente no site</a></p>" : "<p class='sub'>Até lá, use a sua aula ou a lei seca.</p>")));
      return cx;
    }
    /* reparte as partes da teoria pelos blocos do assunto; com menos partes que blocos, o bloco sem parte nova relê a última */
    var N = a.c.secoes.length, doBloco = function (i) { return Math.floor(i * a.blocos / N) + 1; }, abre = Math.max.apply(null, a.c.secoes.map(function (s, i) { return doBloco(i) <= (k || 1) ? doBloco(i) : 0; }));
    a.c.secoes.forEach(function (s, i) {
      var dt = el("details", "card resumo", "<summary>" + (a.c.secoes.length > 1 ? (i + 1) + ". " : "") + s[0] + "</summary>" + s[1]);
      if (!k || doBloco(i) === abre) dt.open = true;
      cx.appendChild(dt);
    });
    if (a.pag) cx.appendChild(el("p", "small", "Aprofundar: <a href='" + a.pag + "'>página de estudo do site</a>"));
    return cx;
  }
  function linhaRev(r) {
    var li = el("tr"), atras = r.em < hoje();
    li.innerHTML = "<td>" + link(r.a) + "<br><small>" + r.a.disc.nome + "</small></td><td style='white-space:nowrap'>" + (atras ? "<span class='er-t'>" + br(r.em) + "</span>" : br(r.em)) + "<br><small>" + r.n + " dias" + (r.ac === null ? "" : " · " + pct(r.ac) + " certas") + "</small></td><td><button class='btn'>Feita</button></td>";
    li.querySelector("button").onclick = function () { muda(function (dd) { dd.rev[r.k] = hoje(); }); desenha(); };
    return li;
  }
  function h2(root, t, sub) { root.appendChild(el("h2", null, t)); if (sub) root.appendChild(el("p", "sub", sub)); }
  function tile(v, r) { return "<div class='tile'><b>" + v + "</b><span>" + r + "</span></div>"; }
  function linhaBloco(b, d, atual) {
    var l = el("tr", atual ? "vez" : ""), f = d.b2[b.key];
    l.innerHTML = "<td style='width:30px'>" + (f ? "<span class='ok-t'>✔</span>" : b.n) + "</td><td><button class='lk'>" + nomeBloco(b) + "</button><br><small>" + detalhe(b) + "</small></td>";
    l.querySelector("button").onclick = function () { tela.bloco = b.key; if (location.hash.slice(1) === "hoje" || !location.hash) desenha(true); else location.hash = "hoje"; };
    return l;
  }

  /* ---------- abas ---------- */
  function abaHoje(root, d, r) {
    var h = hoje() < S.INICIO ? S.INICIO : hoje(), lista = dia(h), revs = revisoes(d, r), venc = revs.filter(function (x) { return x.em <= hoje(); });
    var atras = []; for (var t = S.INICIO; t < h; t = addDias(t, 1)) dia(t).forEach(function (b) { if (!d.b2[b.key]) atras.push(b); });
    var prox = lista.filter(function (b) { return !d.b2[b.key]; })[0], b = tela.bloco && bloco(tela.bloco) || prox || atras[0], cart = cartasDoDia(d, r);
    if (hoje() < S.INICIO) root.appendChild(el("p", "sub", "O ciclo começa em " + br(S.INICIO) + ". Abaixo, o primeiro dia."));
    var fd = feitasNoDia(d, hoje());
    root.appendChild(el("div", "placar", "<span><b>" + DIAS[diaSem(h)] + ", " + br(h) + "</b></span><span>Blocos <b>" + lista.filter(function (x) { return d.b2[x.key]; }).length + "/" + lista.length + "</b></span><span>Questões <b>" + fd.q + "/" + S.META + "</b>" + (fd.q ? " · " + pct(fd.c / fd.q) : "") + "</span><span><a href='#cartoes'>Flashcards</a> <b>" + cart.length + "</b></span><span>Revisões vencidas <b>" + venc.length + "</b></span>"));
    root.appendChild(el("div", "barra meta", "<i style='width:" + Math.min(100, 100 * fd.q / S.META) + "%'></i>"));
    var c = el("div", "card"), tb = el("table", "grid"); lista.forEach(function (x) { tb.appendChild(linhaBloco(x, d, b && x.key === b.key)); }); c.appendChild(tb); root.appendChild(c);
    var plano = planoDe(h, d, b && b.dt < h ? b : null), sh = soma(lista.map(function (x) { return plano[x.key]; }));
    var lt = el("details", "card", "<summary>Questões de hoje: " + conta(sh) + "</summary>"); lt.appendChild(listaDia(h, plano)); root.appendChild(lt);
    if (!b) { root.appendChild(el("div", "card", "<b class='ok-t'>Dia concluído.</b> Feche com os <a href='#cartoes'>flashcards</a>.")); }
    else {
      var f = d.b2[b.key], rk = ranking(r), ref = b.tipo === "REV" || b.reforco ? rk.filter(function (x) { return !b.disc || x.a.disc === b.disc; }).slice(0, 3) : [], tv = plano[b.key], fa = b.a ? feitasNoDia(d, hoje(), b.a.id) : null;
      h2(root, nomeBloco(b));
      var k = el("div", "card");
      k.innerHTML = "<span class='pill ac'>" + DIAS[diaSem(b.dt)] + " " + br(b.dt) + " · bloco " + b.n + "</span>" + (b.disc ? "<span class='pill'>" + b.disc.prova + "</span>" : "") + (b.a && b.a.n ? "<span class='pill'>" + b.a.pos + "º mais cobrado na disciplina</span>" : "") +
        "<p style='font-size:17px;margin:8px 0'>" + (b.a ? link(b.a, detalhe(b)) : detalhe(b)) + "</p><ol class='roteiro'>" + roteiro(b).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>" +
        (ref.length ? "<p><b>Onde você mais erra:</b></p><ul>" + ref.map(function (x) { return "<li>" + link(x.a) + " <small>(" + x.a.disc.nome + ", " + pct(1 - x.ac) + " de erro)</small></li>"; }).join("") + "</ul>" : b.reforco || b.tipo === "REV" ? "<p class='sub'>Os assuntos de reforço aparecem quando houver pelo menos 5 questões registradas em algum assunto.</p>" : "");
      k.appendChild(timer()); root.appendChild(k);
      if (b.a) { root.appendChild(el("h3", null, "1. Teoria")); root.appendChild(teoria(b.a, b.k)); if (b.a.c) root.appendChild(el("p", null, "<a href='#assunto/" + b.a.id + "'>Mapa mental e flashcards deste assunto</a>")); root.appendChild(el("h3", null, "2. Questões")); }
      if (fa && fa.q >= 20 && fa.c / fa.q < 0.7) root.appendChild(el("div", "card aviso", "<b>Pare e volte à teoria.</b> Você acertou " + pct(fa.c / fa.q) + " das " + fa.q + " questões de hoje neste assunto. Releia as partes abertas acima e o ponto de cada erro antes de continuar."));
      if (tv) {
        root.appendChild(quadroBloco(tv));
        if (tv.nov.length) root.appendChild(el("h3", null, "Inéditas (" + tv.nov.length + ")"));
        tv.nov.forEach(function (Q) { root.appendChild(questao(Q)); });
        if (tv.rev.length) root.appendChild(el("h3", null, "Revisão (" + tv.rev.length + ")"));
        tv.rev.forEach(function (Q) { root.appendChild(questao(Q, true)); });
      }
      if (b.a) root.appendChild(registro(b.a));
      var g = el("div", "row"); g.innerHTML = f ? "<span class='ok-t'>Concluído em " + br(f.t) + "</span><button class='btn'>Desmarcar</button>" : "<button class='btn pri'>Concluir bloco</button>";
      g.querySelector("button").onclick = function () { muda(function (dd) { if (f) delete dd.b2[b.key]; else dd.b2[b.key] = { t: hoje(), a: b.a ? b.a.id : null }; }); if (!f) tela.bloco = null; desenha(!f); };
      if (tela.bloco && prox && tela.bloco !== prox.key) { var v = el("button", "btn", "Ir ao próximo bloco de hoje"); v.onclick = function () { tela.bloco = null; desenha(true); }; g.appendChild(v); }
      root.appendChild(g);
    }
    h2(root, "Revisões");
    var cr = el("div", "card"), mostra = venc.length ? venc.slice(0, 12) : revs.slice(0, 4);
    if (!mostra.length) cr.innerHTML = "<p class='sub' style='margin:0'>Nenhuma por enquanto. Ao concluir um bloco, as revisões do assunto entram aqui.</p>";
    else { if (!venc.length) cr.appendChild(el("p", "sub", "Nada vencido. As próximas:")); var tr = el("table", "grid"); mostra.forEach(function (x) { tr.appendChild(linhaRev(x)); }); cr.appendChild(tr); if (venc.length > 12) cr.appendChild(el("p", "sub", "e mais " + (venc.length - 12) + ".")); }
    root.appendChild(cr);
    if (atras.length) {
      var at = el("details", "card", "<summary>Blocos atrasados: " + atras.length + "</summary><p class='sub'>Não precisa correr atrás de todos. Encaixe um por dia no lugar da bateria mista, começando pelas disciplinas da P2.</p>"), ta = el("table", "grid");
      atras.slice(0, 20).forEach(function (x) { var l = linhaBloco(x, d); l.firstChild.textContent = br(x.dt); ta.appendChild(l); }); at.appendChild(ta); root.appendChild(at);
    }
  }

  function abaSemana(root, d) {
    var h = hoje() < S.INICIO ? S.INICIO : hoje(), atual = Math.floor(entre(S.INICIO, h) / 7); if (tela.semana === null) tela.semana = atual;
    var ini = addDias(S.INICIO, tela.semana * 7), nav = el("div", "row", "<button class='btn'>← Anterior</button><b>Semana " + (tela.semana + 1) + " · " + br(ini) + " a " + br(addDias(ini, 6)) + "</b><button class='btn'>Seguinte →</button>"), bn = nav.querySelectorAll("button");
    bn[0].disabled = tela.semana < 1; bn[0].onclick = function () { tela.semana--; desenha(); }; bn[1].onclick = function () { tela.semana++; desenha(); };
    root.appendChild(nav);
    var plano = planoDe(addDias(ini, 6), d);
    root.appendChild(el("p", "sub", "Todas as questões estão na própria página. Inédita é a que você ainda não respondeu; revisão é a que volta no prazo certo. Os dias futuros contam com os anteriores cumpridos e acertados: cada erro adianta a volta da questão e muda a conta sozinho."));
    for (var i = 0; i < 7; i++) {
      var s = addDias(ini, i), l = dia(s), sd = soma(l.map(function (b) { return plano[b.key]; })), c = el("div", "card", "<b>" + DIAS[diaSem(s)] + ", " + br(s) + "</b> <small>" + l.length + "h" + (sd.tot ? " · " + sd.tot + " questões: " + conta(sd) : "") + (s === hoje() ? " · hoje" : "") + "</small>"), t = el("table", "grid");
      l.forEach(function (b) { t.appendChild(linhaBloco(b, d)); }); c.appendChild(t);
      if (sd.tot) { var q = el("details", null, "<summary class='small' style='margin-top:10px'>Questões por bloco e por assunto</summary>"); q.appendChild(listaDia(s, plano)); c.appendChild(q); }
      root.appendChild(c);
    }
  }

  function linhaAssunto(x) {
    var a = x.a;
    return "<tr><td>" + link(a) + (a.c ? "" : " <small>(teoria a escrever)</small>") + "<br><small>" + FASE[x.fase] + "</small></td><td>" + x.vis + "/" + x.tot + "<div class='barra'><i style='width:" + (x.tot ? 100 * x.vis / x.tot : 0) + "%'></i></div></td><td>" + Math.min(x.h, a.blocos) + "/" + a.blocos + "h<div class='barra'><i style='width:" + 100 * x.est + "%'></i></div></td><td>" + (x.base ? pct(x.ac) + " <small>de " + x.base + "</small>" : "—") + "<div class='barra'><i style='width:" + (x.base ? 100 * x.ac : 0) + "%'></i></div></td></tr>";
  }
  function abaAssuntos(root, d, r) {
    root.appendChild(el("p", "sub", "Assuntos do mais cobrado para o menos cobrado em cada disciplina, pela contagem de 22/12/2026. Cada um tem teoria, mapa mental, flashcards e questões aqui na página. Os <a href='https://www.tecconcursos.com.br/questoes/pastas/7101829' target='_blank' rel='noopener'>seus cadernos do TEC</a> ficam como opção para resolver mais."));
    S.DISC.forEach(function (x) {
      var dt = el("details", "card", "<summary>" + x.nome + " <small>" + x.prova + " · " + x.fila.length + " assuntos</small></summary><p class='small'>" + tec(x) + "</p><div class='rolar'><table class='grid med'><tr><th>Assunto</th><th>Questões feitas</th><th>Estudado</th><th>Acerto</th></tr>" + x.fila.map(function (t) { return linhaAssunto(r[x.id + "." + t[0]]); }).join("") + "</table></div>");
      if (tela.disc === x.id) dt.open = true; dt.ontoggle = function () { if (dt.open) tela.disc = x.id; };
      root.appendChild(dt);
    });
  }
  function abaAssunto(root, d, r, id) {
    var a = A[id]; if (!a) { location.hash = "assuntos"; return; } var x = r[id];
    root.appendChild(el("p", "small", "<a href='#assuntos'>← Assuntos</a>")); h2(root, a.nome);
    root.appendChild(el("p", null, "<span class='pill'>" + a.disc.nome + "</span><span class='pill'>" + a.pos + "º mais cobrado na disciplina</span><span class='pill'>" + FASE[x.fase] + (x.base ? " · " + pct(x.ac) + " de acerto" : "") + "</span>"));
    var mp;
    if (a.c) { root.appendChild(el("h3", null, "Mapa mental")); root.appendChild(el("p", "sub", "Toque em um ramo para abrir ou fechar. No modo teste os itens viram “?”: diga a resposta em voz alta e toque para conferir.")); mp = mapa(a); root.appendChild(mp); }
    root.appendChild(el("h3", null, "Teoria")); root.appendChild(teoria(a));
    if (a.c) {
      root.appendChild(el("h3", null, "Flashcards")); var f = el("button", "btn pri", "Treinar os " + a.c.pontos.length + " cartões deste assunto");
      f.onclick = function () { abreSessao(CARTAS.filter(function (c) { return c.a === a; }), a); location.hash = "cartoes"; }; root.appendChild(f);
    }
    root.appendChild(el("h3", null, "Questões")); questoesDe(a).forEach(function (Q) { root.appendChild(questao(Q)); }); root.appendChild(registro(a));
    if (mp) mp.monta();
  }

  function abaCartoes(root, d, r) {
    var lista = cartasDoDia(d, r);
    if (!sessao) {
      root.appendChild(el("p", "sub", "Pense na resposta antes de virar. Quem você acerta volta em 1, 3, 7, 15, 30 e 60 dias. Quem você erra volta amanhã. São até " + NOVAS + " cartões novos por dia."));
      var c = el("div", "card", "<p><b>" + lista.length + "</b> para hoje, de " + CARTAS.length + " cartões no total.</p>"), b = el("button", "btn pri", "Começar"); b.disabled = !lista.length;
      b.onclick = function () { abreSessao(lista); desenha(true); }; c.appendChild(b); root.appendChild(c);
      var t = {}; CARTAS.forEach(function (k) { var f = d.fc[k.id], n = f ? f.c : -1; t[n] = (t[n] || 0) + 1; });
      root.appendChild(el("div", "card", "<b>Onde os cartões estão</b><table class='grid'><tr><td>Novos</td><td>" + (t[-1] || 0) + "</td></tr>" + CAIXAS.map(function (n, i) { return "<tr><td>Voltam em " + n + (n > 1 ? " dias" : " dia") + "</td><td>" + (t[i] || 0) + "</td></tr>"; }).join("") + "</table>"));
      return;
    }
    var s = sessao, k = s.fila[s.i];
    if (!k) {
      var fim = el("div", "card flash", "<b>Rodada concluída</b><span>" + s.ac + " lembrados, " + s.er + " errados</span>"), ok = el("button", "btn pri", s.a ? "Voltar ao assunto" : "Fechar"); ok.style.alignSelf = "center";
      ok.onclick = function () { var a = s.a; sessao = null; if (a) location.hash = "assunto/" + a.id; else desenha(true); }; fim.appendChild(ok); root.appendChild(fim); return;
    }
    root.appendChild(el("p", "sub", (s.i + 1) + " de " + s.fila.length + " · " + k.a.disc.nome + ": " + link(k.a)));
    var cd = el("div", "card flash", "<b>" + k.p[1] + "</b>" + (s.vira ? "<span>" + k.p[2] + "</span><div class='ex'><b>Exemplo:</b> " + k.p[3] + "</div>" : "")); root.appendChild(cd);
    var rw = el("div", "row"); rw.style.justifyContent = "center";
    if (!s.vira) { rw.innerHTML = "<button class='btn pri'>Mostrar resposta</button>"; rw.firstChild.onclick = function () { s.vira = true; desenha(); }; }
    else {
      rw.innerHTML = "<button class='btn nao' data-v='0'>Errei</button><button class='btn' data-v='1'>Com esforço</button><button class='btn sim' data-v='2'>Lembrei</button>";
      rw.onclick = function (e) {
        var b = e.target.closest("button"); if (!b) return; var v = +b.dataset.v;
        muda(function (dd) {
          var f = dd.fc[k.id] || { c: -1, i: hoje(), n: 0, e: 0 };
          f.c = v === 0 ? 0 : v === 1 ? Math.max(0, f.c) : Math.min(CAIXAS.length - 1, f.c + 1);
          f.n++; if (!v) f.e++; f.t = hoje(); f.em = addDias(hoje(), CAIXAS[f.c]); dd.fc[k.id] = f;
        });
        if (v) s.ac++; else { s.er++; if (s.fila.indexOf(k) === s.i && s.fila.lastIndexOf(k) === s.i) s.fila.push(k); }
        s.i++; s.vira = false; desenha();
      };
    }
    root.appendChild(rw);
    var sair = el("button", "lk", "Encerrar rodada"); sair.onclick = function () { sessao = null; desenha(true); }; root.appendChild(el("p")).appendChild(sair);
  }

  function errosLista(d) { return Object.keys(d.q).filter(function (k) { return !d.q[k].ok && A[d.q[k].a]; }).map(function (k) { return { id: k, x: d.q[k] }; }).concat(S.QUESTOES.filter(function (Q) { var x = d.pr[Q.id]; return x && x.r && Q.gab !== "X" && x.r !== Q.gab; }).map(function (Q) { return { id: Q.id, x: { t: d.pr[Q.id].t, a: Q.a, p: Q.ponto || "", m: d.pr[Q.id].m || "", n: "" }, Q: Q }; })).sort(function (a, b) { return a.x.t < b.x.t ? 1 : a.x.t > b.x.t ? -1 : a.id < b.id ? 1 : -1; }); }
  function abaErros(root, d, r) {
    var er = errosLista(d), rk = ranking(r);
    h2(root, "Proposta de revisão", "Ordem: peso da disciplina na prova × cobrança do assunto × sua taxa de erro. Entram assuntos com pelo menos 5 questões.");
    root.appendChild(rk.length ? el("div", "card rolar", "<table class='grid'><tr><th>#</th><th>Assunto</th><th>Erro</th><th>O que fazer</th></tr>" + rk.slice(0, 10).map(function (x, i) {
      var pts = {}; er.forEach(function (e) { if (e.x.a === x.a.id && e.x.p) pts[e.x.p] = (pts[e.x.p] || 0) + 1; });
      var top = Object.keys(pts).sort(function (p, q) { return pts[q] - pts[p]; })[0], p = top && ponto(x.a, top);
      return "<tr><td>" + (i + 1) + "</td><td>" + link(x.a) + "<br><small>" + x.a.disc.nome + "</small></td><td><b>" + pct(1 - x.ac) + "</b><br><small>de " + x.base + "</small></td><td>" + (x.fase === "mais" ? "Reler a teoria e fazer 20 questões" : x.fase === "pratica" ? "Fazer 15 questões" : x.fase === "revisao" ? "Só flashcards e mapa" : "Fazer mais questões para medir") + (p ? "<br><small>Ponto mais errado: " + p[1] + "</small>" : "") + "</td></tr>";
    }).join("") + "</table>") : el("div", "card", "<p class='sub' style='margin:0'>Responda às questões dos blocos e a proposta aparece aqui.</p>"));
    h2(root, "Caderno de erros");
    if (!er.length) { root.appendChild(el("div", "card", "<p class='sub' style='margin:0'>Nenhum erro registrado.</p>")); return; }
    er.slice(0, 60).forEach(function (e) {
      var a = A[e.x.a], p = ponto(a, e.x.p), m = MOTIVOS.filter(function (z) { return z[0] === e.x.m; })[0];
      root.appendChild(el("details", "card", "<summary>" + br(e.x.t) + " · " + (p ? p[1] : a.nome) + "</summary><p class='small'>" + a.disc.nome + ": " + link(a) + (m ? " · " + m[1] : "") + (e.x.n ? " · <a href='https://www.tecconcursos.com.br/questoes/" + e.x.n + "' target='_blank' rel='noopener'>refazer a questão " + e.x.n + " no TEC</a>" : "") + (e.Q ? " · " + e.Q.fonte : "") + "</p>" + (e.Q ? "<p>" + e.Q.enun + "</p><p>" + e.Q.com + "</p>" : "") + (p && !e.Q ? "<div class='coment'>" + comentario(p) + "</div>" : "")));
    });
  }

  function abaQuestoes(root, d) {
    var f = el("div", "row", [["novas", "Não resolvidas"], ["erradas", "Erradas"], ["prova", "De prova oficial"], ["todas", "Todas"]].map(function (x) { return "<button class='btn' data-f='" + x[0] + "' aria-pressed='" + (tela.filtro === x[0]) + "'>" + x[1] + "</button>"; }).join("") +
      "<select class='num-in' style='width:auto;max-width:100%' aria-label='Disciplina'><option value=''>Todas as disciplinas</option>" + S.DISC.map(function (x) { return "<option value='" + x.id + "'" + (tela.qdisc === x.id ? " selected" : "") + ">" + x.nome + "</option>"; }).join("") + "</select>");
    f.onclick = function (e) { var b = e.target.closest("button"); if (b) { tela.filtro = b.dataset.f; tela.qmax = 40; desenha(); } }; f.querySelector("select").onchange = function () { tela.qdisc = this.value; tela.qmax = 40; desenha(); }; root.appendChild(f);
    var l = S.QUESTOES.filter(function (Q) { var x = d.pr[Q.id]; if (tela.qdisc && A[Q.a].disc.id !== tela.qdisc) return false; return tela.filtro === "todas" || (tela.filtro === "prova" ? !Q.autoral : tela.filtro === "novas" ? !x || x.t === hoje() : x && x.r !== Q.gab && Q.gab !== "X"); }), max = tela.qmax || 40;
    root.appendChild(el("p", "sub", l.length + " questões. Cada uma mostra a origem: item autoral ou reescrita de prova, com banca, órgão, cargo, ano e item.")); l.slice(0, max).forEach(function (Q) { root.appendChild(questao(Q)); });
    if (l.length > max) { var v = el("button", "btn", "Mostrar mais 40"); v.onclick = function () { tela.qmax = max + 40; desenha(); }; root.appendChild(v); }
  }

  function resumoDisc(r) {
    return S.DISC.map(function (x) {
      var e = 0, dm = 0, q = 0, er = 0; x.fila.forEach(function (t) { var y = r[x.id + "." + t[0]]; e += y.a.w * y.est; dm += y.a.w * y.dom; q += y.q; er += y.e; });
      return { d: x, est: e / x.total, dom: dm / x.total, q: q, e: er, p: x.itens * (x.prova === "P2" ? 3 : 1) };
    });
  }
  function media(l, k) { var s = 0, p = 0; l.forEach(function (x) { s += x[k] * x.p; p += x.p; }); return s / p; }
  function porSemana(d) {
    var w = {}; function put(t, q, c) { if (!t) return; var i = Math.floor(entre(S.INICIO, t) / 7); if (i < 0) return; w[i] = w[i] || { q: 0, c: 0 }; w[i].q += q; w[i].c += c; }
    Object.keys(d.q).forEach(function (k) { put(d.q[k].t, 1, d.q[k].ok ? 1 : 0); }); Object.keys(d.lote).forEach(function (k) { put(d.lote[k].t, d.lote[k].q, d.lote[k].c); });
    cadaResposta(d, function (Q, t, ok) { put(t, 1, ok); }); return w;
  }
  function abaDesempenho(root, d, r) {
    var l = resumoDisc(r), q = 0, e = 0; l.forEach(function (x) { q += x.q; e += x.e; });
    var h = hoje() < S.INICIO ? S.INICIO : hoje(), ini = addDias(S.INICIO, Math.floor(entre(S.INICIO, h) / 7) * 7), feitas = Object.keys(d.b2).filter(function (k) { return d.b2[k].t >= ini; }).length;
    var totalSem = 0; for (var z = 0; z < 7; z++) totalSem += dia(addDias(ini, z)).length;
    root.appendChild(el("div", "tiles", tile(feitas + "/" + totalSem + "h", "nesta semana") + tile(feitasNoDia(d, hoje()).q + "/" + S.META, "questões hoje") + tile(q, "questões no ciclo") + tile(q ? pct(1 - e / q) : "—", "de acerto") + tile(pct(media(l, "est")), "do conteúdo estudado") + tile(pct(media(l, "dom")), "de domínio")));
    h2(root, "Por disciplina", "Assuntos mais cobrados pesam mais nas duas medidas. <b>Estudado</b> é a parte do conteúdo com blocos concluídos. Exemplo: concluir só o assunto que tem 40% das questões da disciplina marca 40%. <b>Domínio</b> é a taxa de acerto nesse mesmo peso, e vale zero até haver 10 questões no assunto.");
    root.appendChild(el("div", "card rolar", "<table class='grid med'><tr><th>Disciplina</th><th>Estudado</th><th>Domínio</th><th>Questões</th></tr>" + l.map(function (x) {
      return "<tr><td><button class='lk' data-d='" + x.d.id + "'>" + x.d.nome + "</button><br><small>" + x.d.prova + "</small></td><td>" + pct(x.est) + "<div class='barra'><i style='width:" + 100 * x.est + "%'></i></div></td><td>" + pct(x.dom) + "<div class='barra'><i style='width:" + 100 * x.dom + "%'></i></div></td><td>" + (x.q ? x.q - x.e + "/" + x.q : "—") + "</td></tr>";
    }).join("") + "</table>")).onclick = function (ev) { var b = ev.target.closest("[data-d]"); if (b) { tela.disc = b.dataset.d; location.hash = "assuntos"; } };
    var todos = Object.keys(r).map(function (id) { return r[id]; }), g = function (f) { return todos.filter(function (x) { return x.fase === f; }).sort(function (x, y) { return peso(y.a) - peso(x.a); }); };
    h2(root, "O que estudar mais e o que só revisar", "São 20 questões para classificar um assunto. Abaixo de 70% de acerto, estudar mais. De 70% a 84%, praticar. A partir de 85%, só revisão.");
    [["mais", "Estudar mais"], ["pratica", "Praticar"], ["revisao", "Só revisão"]].forEach(function (f) {
      var x = g(f[0]); root.appendChild(el("div", "card", "<b>" + FASE[f[0]] + "</b> <small>" + x.length + "</small>" + (x.length ? "<ul>" + x.slice(0, 12).map(function (y) { return "<li>" + link(y.a) + " <small>" + y.a.disc.nome + " · " + pct(y.ac) + " de " + y.base + "</small></li>"; }).join("") + "</ul>" : "<p class='sub' style='margin:4px 0 0'>Nenhum assunto por enquanto.</p>")));
    });
    var w = porSemana(d), ks = Object.keys(w).map(Number).sort(function (a, b) { return a - b; }).slice(-10);
    h2(root, "Acerto por semana");
    root.appendChild(el("div", "card", ks.length ? "<div class='colunas'>" + ks.map(function (k) { var p = w[k].c / w[k].q; return "<div title='Semana " + (k + 1) + ": " + w[k].c + " certas de " + w[k].q + "'>" + pct(p) + "<i style='height:" + 80 * p + "%'></i></div>"; }).join("") + "</div><div class='eixo'>" + ks.map(function (k) { return "<span>S" + (k + 1) + "<br>" + w[k].q + " q.</span>"; }).join("") + "</div>" : "<p class='sub' style='margin:0'>Aparece com as primeiras questões.</p>"));
    var er = errosLista(d), tot = er.filter(function (x) { return x.x.m; }).length;
    h2(root, "Por que você erra");
    root.appendChild(el("div", "card", tot ? "<table class='grid med'>" + MOTIVOS.map(function (m) { var n = er.filter(function (x) { return x.x.m === m[0]; }).length; return "<tr><td>" + m[1] + "</td><td>" + n + "<div class='barra'><i style='width:" + 100 * n / tot + "%'></i></div></td></tr>"; }).join("") + "</table>" : "<p class='sub' style='margin:0'>Marque o motivo ao registrar um erro.</p>"));
  }

  /* ---------- relatório para o Claude ---------- */
  function relatorio() {
    var d = load(), r = estat(d), l = resumoDisc(r), er = errosLista(d), T = [];
    T.push("RELATÓRIO DE ESTUDO · " + TITULO, "Data: " + hoje() + " | Início: " + S.INICIO + " | Meta: 5h e " + S.META + " questões por dia", "",
      "PEDIDO: avalie meus acertos e erros. Diga o que preciso estudar mais, o que devo praticar e o que já pode ir só para revisão, e monte a prioridade dos próximos 7 dias.", "",
      "GERAL: estudado " + pct(media(l, "est")) + " | domínio " + pct(media(l, "dom")) + " | blocos " + Object.keys(d.b2).length + " | revisões vencidas " + revisoes(d, r).filter(function (x) { return x.em <= hoje(); }).length, "",
      "DISCIPLINAS (prova | estudado | domínio | certas/questões)");
    l.forEach(function (x) { T.push("- " + x.d.nome + " | " + x.d.prova + " | " + pct(x.est) + " | " + pct(x.dom) + " | " + (x.q - x.e) + "/" + x.q); });
    T.push("", "ASSUNTOS COM DADOS (ordem de cobrança | horas | certas/questões no ciclo | histórico certas/questões | acerto | fase)");
    Object.keys(r).map(function (k) { return r[k]; }).filter(function (x) { return x.h || x.base; }).sort(function (x, y) { return peso(y.a) - peso(x.a); }).forEach(function (x) {
      T.push("- " + x.a.disc.nome + " > " + x.a.nome + " | " + x.a.pos + "º | " + x.h + "/" + x.a.blocos + "h | " + (x.q - x.e) + "/" + x.q + " | " + (x.hn - x.he) + "/" + x.hn + " | " + (x.ac === null ? "-" : pct(x.ac)) + " | " + FASE[x.fase].slice(2));
    });
    T.push("", "QUESTÕES REGISTRADAS UMA A UMA (data | assunto | resultado | ponto | motivo | nº)");
    Object.keys(d.q).filter(function (k) { return A[d.q[k].a]; }).sort().forEach(function (k) { var x = d.q[k], p = ponto(A[x.a], x.p), m = MOTIVOS.filter(function (z) { return z[0] === x.m; })[0]; T.push("- " + x.t + " | " + A[x.a].nome + " | " + (x.ok ? "certa" : "ERRADA") + " | " + (p ? p[1] : "-") + " | " + (m ? m[1] : "-") + " | " + (x.n || "-")); });
    var pr = S.QUESTOES.filter(function (Q) { return d.pr[Q.id]; });
    if (pr.length) { T.push("", "QUESTÕES DA PÁGINA (origem | assunto | resposta | gabarito)"); pr.forEach(function (Q) { T.push("- " + (Q.autoral ? "autoral" : Q.fonte) + " | " + A[Q.a].nome + (Q.ponto ? " > " + (ponto(A[Q.a], Q.ponto) || [0, Q.ponto])[1] : "") + " | " + (d.pr[Q.id].r || "branco") + " | " + Q.gab); }); }
    var fr = CARTAS.filter(function (c) { var f = d.fc[c.id]; return f && f.e; }).sort(function (a, b) { return d.fc[b.id].e - d.fc[a.id].e; });
    T.push("", "FLASHCARDS MAIS ERRADOS (erros/vistos)"); fr.slice(0, 30).forEach(function (c) { T.push("- " + c.a.nome + ": " + c.p[1] + " | " + d.fc[c.id].e + "/" + d.fc[c.id].n); }); if (!fr.length) T.push("- nenhum");
    return T.join("\n");
  }
  function abaClaude(root) {
    h2(root, "Relatório para o Claude", "Reúne todos os acertos e erros, por disciplina, assunto, ponto cobrado e motivo. Copie e cole na conversa do projeto para receber a avaliação.");
    var c = el("div", "card", "<div class='row' style='margin-bottom:10px'><button class='btn pri'>Copiar relatório</button><span role='status'></span></div><textarea class='rel' readonly aria-label='Relatório'></textarea>"), t = c.querySelector("textarea"); t.value = relatorio();
    c.querySelector("button").onclick = function () {
      var st = c.querySelector("[role=status]"), ok = function () { st.textContent = "Copiado. Agora cole na conversa."; }, plano = function () { t.focus(); t.select(); try { if (document.execCommand("copy")) return ok(); } catch (e) {} st.textContent = "Selecionado: copie com Ctrl+C."; };
      if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(ok, plano); else plano();
    };
    root.appendChild(c);
    h2(root, "Usar em vários aparelhos");
    root.appendChild(el("div", "card", "<ol class='roteiro'><li>Toque no botão ☁, no canto da tela, e siga os passos para criar a chave de acesso do GitHub.</li><li>Faça o mesmo em cada aparelho, com a mesma conta. Quem já ativou no Plano 30h não precisa repetir.</li><li>Cada resposta, bloco e cartão é enviado sozinho. Ao abrir a página em outro aparelho, tudo se junta e vale a mudança mais recente.</li></ol><p class='sub' style='margin:0'>Os dados ficam em um arquivo não listado da sua conta do GitHub, fora deste site público.</p>"));
    var bk = el("div", "card row", "<button class='btn'>Baixar backup</button><label class='btn'>Restaurar backup<input type='file' accept='.json' class='hide'></label>");
    bk.querySelector("button").onclick = function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([localStorage.getItem(KEY) || "{}"], { type: "application/json" })); a.download = "ciclo30h-" + hoje() + ".json"; a.click(); };
    bk.querySelector("input").onchange = function () { var f = this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { var j = JSON.parse(rd.result); if (!j || typeof j !== "object" || Array.isArray(j)) throw 0; save(j); desenha(); } catch (e) { alert("Arquivo inválido."); } }; rd.readAsText(f); };
    root.appendChild(bk);
  }

  function abaMetodo(root) {
    h2(root, "Como o ciclo funciona");
    root.appendChild(el("div", "card", "<ul class='roteiro'>" +
      "<li><b>Ciclo de estudos</b> é uma sequência fixa de matérias que se repete, com mais tempo para as de maior peso. Exemplo: em uma semana, Legislação Tributária aparece 5 vezes e Português, 1.</li>" +
      "<li><b>5h por dia, todos os dias:</b> são cinco blocos de cerca de 1h, a partir de 28/12. As matérias da P2 ficam com a maior parte, porque ela valeu três vezes a P1 em 2020.</li>" +
      "<li><b>200 questões por dia:</b> 40 por bloco. No domingo, a discursiva não tem questões e o bloco de revisão tem 80. O ritmo é de 1 minuto por item. Contabilidade e Matemática pedem mais tempo: se precisar, tire alguns itens da bateria mista, não a leitura da explicação.</li>" +
      "<li><b>De onde vêm:</b> todas estão nesta página, com explicação completa: itens de provas do Cebraspe reescritos, com a origem indicada, e itens autorais. São " + S.QUESTOES.length + " no total. O TEC é opcional: cada bloco e cada assunto mostram o caderno, o assunto e o link para resolver mais.</li>" +
      "<li><b>Inéditas e revisão:</b> cada bloco traz primeiro as inéditas do assunto do dia e completa com revisão. A questão errada volta em 2 dias; a certa volta em 7, 21 e 45 dias. Exemplo: errou hoje, ela reaparece depois de amanhã, fechada, para você responder de novo.</li>" +
      "<li><b>Teoria antes, questão depois:</b> cada bloco abre só as partes da teoria daquele dia. Exemplo: RICMS está repartido em cinco dias.</li>" +
      "<li><b>Ordem de cobrança:</b> dentro de cada matéria, vem primeiro o assunto mais cobrado, pela contagem de 22/12/2026. Exemplo: em Direito Administrativo, improbidade vem antes de licitações.</li>" +
      "<li><b>Perdeu um bloco?</b> Ele vai para a lista de atrasados e o dia seguinte continua normal.</li></ul>"));
    h2(root, "Técnicas usadas");
    root.appendChild(el("div", "card", "<ul class='roteiro'>" +
      "<li><b>Recordação ativa:</b> tentar lembrar antes de consultar. Exemplo: refazer o mapa mental no modo teste.</li>" +
      "<li><b>Repetição espaçada:</b> rever em intervalos crescentes. Exemplo: o cartão lembrado hoje volta em 1, 3, 7, 15, 30 e 60 dias.</li>" +
      "<li><b>Intercalação:</b> alternar matérias no mesmo dia. Exemplo: Legislação, Auditoria, Contabilidade e Direito Tributário na quarta.</li>" +
      "<li><b>Revisão pelo acerto:</b> abaixo de 70%, em 3, 7, 15 e 30 dias. De 70% a 84%, em 7 e 30. A partir de 85%, em 30.</li>" +
      "<li><b>Diagnóstico do erro:</b> registrar o motivo. Exemplo: “li mal o item” pede ritmo mais lento, não mais teoria.</li>" +
      "<li><b>Explicar em voz alta:</b> ensinar o assunto com palavras simples. Exemplo: explicar substituição tributária a quem nunca ouviu falar.</li></ul>" +
      "<p class='small'>Base: <a href='https://blog.grancursosonline.com.br/ciclo-de-estudos-para-concursos-parte-i-conceitos/' target='_blank' rel='noopener'>método do ciclo de estudos</a>. O novo edital ainda não saiu: os pesos são da prova de 2020 e precisam ser refeitos quando ele for publicado.</p>"));
  }

  /* ---------- página ---------- */
  var ABAS = [["hoje", "Hoje", abaHoje], ["semana", "Semana", abaSemana], ["assuntos", "Assuntos", abaAssuntos], ["questoes", "Questões", abaQuestoes], ["cartoes", "Flashcards", abaCartoes], ["erros", "Erros", abaErros], ["desempenho", "Desempenho", abaDesempenho], ["claude", "Claude e sincronização", abaClaude], ["metodo", "Método", abaMetodo]];
  function desenha(topo) {
    var app = document.getElementById("app"), d = load(), r = estat(d), y = window.scrollY, ab = document.querySelector(".abas"), ax = ab ? ab.scrollLeft : 0;
    var h = decodeURIComponent(location.hash.slice(1)), p = h.split("/"), aba = p[0] === "assunto" ? "assuntos" : p[0], alvo = ABAS.filter(function (x) { return x[0] === aba; })[0] || ABAS[0];
    document.title = TITULO;
    app.innerHTML = "<header class='top'><div class='nav'><a href='../planos.html'>← Todos os planos</a><a href='../plano30h/'>Plano 30h (resumos)</a></div></header><h1>" + TITULO + "</h1><nav class='abas' aria-label='Seções'>" +
      ABAS.map(function (x) { return "<a href='#" + x[0] + "'" + (x === alvo ? " aria-current='page'" : "") + ">" + x[1] + "</a>"; }).join("") + "</nav>";
    if (p[0] === "assunto") abaAssunto(app, d, r, p[1]); else alvo[2](app, d, r);
    ab = app.querySelector(".abas"); ab.scrollLeft = ax; var at = ab.querySelector("[aria-current]"); if (at.offsetLeft + at.offsetWidth > ab.scrollLeft + ab.clientWidth || at.offsetLeft < ab.scrollLeft) ab.scrollLeft = at.offsetLeft - 20;
    if (S.hl && S.hl.aplica) S.hl.aplica();
    window.scrollTo(0, topo ? 0 : y);
  }
  window.addEventListener("hashchange", function () { if (location.hash !== "#cartoes" && sessao) sessao = null; desenha(true); });
  S.renderSemana = function () { desenha(); };
  S._t = { dia: dia, estat: estat, ranking: ranking, revisoes: revisoes, relatorio: relatorio, planoDe: planoDe, soma: soma, meta: meta, A: A, CARTAS: CARTAS, cartasDoDia: cartasDoDia };
})();
