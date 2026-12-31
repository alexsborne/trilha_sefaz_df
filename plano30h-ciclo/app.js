/* SEFAZ - DF - Ciclo 30 h (TecConcursos): fila de estudo em três voltas. Uma página só, com abas pelo endereço (#hoje, #fila, #assunto/LT.ricms...).
   Estado em localStorage[S.KEY], sincronizado item a item por ../plano30h/assets/nuvem.js:
   b2[chave] = {t, a, o}                          bloco concluído. Chaves: "v1/LT.ricms/2", "v2/LT.ricms/1", "REV/3", "SIM/1", "v3/BAT/5"...
                                                  "2026-12-23-1" (data-número) é do calendário usado até 27/12/2026: conta como bloco do assunto
   tst["LT.ricms"] = {t, ids, b, n, c, pula}      teste antes da teoria: questões, bloco, total e certas (n e c só ao terminar)
   lst[chave] = {t, nov, rev, adi}                questões do bloco em andamento, fixadas na primeira resposta e apagadas ao concluir
   cfg = {tam, hc, hn, hf, dia}                   tipo de dia escolhido, horas de cada tipo e ajuste só de hoje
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
  var SECOES = ["b2", "q", "lote", "pr", "fc", "rev", "blk", "hist", "tst", "lst", "cfg"];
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
  function copia(x) { return JSON.parse(JSON.stringify(x)); }
  var DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
  function diaSem(s) { return (data(s).getDay() + 6) % 7; }

  /* ---------- assuntos ---------- */
  var A = {}, CARTAS = [];
  S.DISC.forEach(function (d) {
    d.total = 0;
    d.fila.forEach(function (t, i) {
      var a = { id: d.id + "." + t[0], disc: d, nome: t[1], n: t[2], w: t[2] || 15, blocos: t[3], dica: t[4] || "", pag: t[5] || "", pos: i + 1 };
      A[a.id] = a; d.total += a.w; a.c = S.C[a.id];
      a.curto = S.CURTOS.indexOf(a.id) >= 0; a.dur = a.curto ? 0.5 : 1;
      if (a.c) a.c.pontos.forEach(function (p) { CARTAS.push({ id: a.id + "/" + p[0], a: a, p: p }); });
    });
  });
  Object.keys(S.PASSO || {}).forEach(function (id) { ((S.C || {})[id] || { pontos: [] }).pontos.forEach(function (p) { if (S.PASSO[id][p[0]]) p.passo = S.PASSO[id][p[0]].h; }); });
  function ponto(a, id) { return a.c && a.c.pontos.filter(function (p) { return p[0] === id; })[0]; }

  /* ---------- respostas: pr[id] = {t, r, m, h}; h guarda as tentativas anteriores, [[data, resposta], ...] ---------- */
  function tentativas(x) { return (x.h || []).map(function (z) { return { t: z[0], r: z[1] }; }).concat([{ t: x.t, r: x.r }]); }
  /* chama fn(questão, data, 1 se certa) em cada resposta dada; branco e anulada não contam */
  function cadaResposta(d, fn) {
    S.QUESTOES.forEach(function (Q) { var x = d.pr[Q.id]; if (x && Q.gab !== "X") tentativas(x).forEach(function (z) { if (z.r) fn(Q, z.t, z.r === Q.gab ? 1 : 0); }); });
  }

  /* ---------- desempenho por assunto ---------- */
  function estat(d) {
    var r = {}; recalibra(d);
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
      x.cam = caminho(d, x); x.v1 = venceu(x.a, x.cam, x.h); x.est = x.v1 ? 1 : Math.min(1, x.h / x.a.blocos);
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

  /* ---------- nível da questão, de 1 a 3: estimado por regra, porque a banca não informa. Conta, ressalva, caso longo, texto de apoio e explicação com
     mais passos sobem a nota; em cada assunto, as 45% de nota menor são nível 1, as 35% seguintes nível 2 e o resto nível 3 ---------- */
  (function () {
    var por = {};
    S.QUESTOES.forEach(function (Q) {
      if (/^dif\d/.test(Q.id)) { Q.n0 = Q.nivel = 3; return; } /* escritas para o nível 3 (dificil*.js); não mexem na conta das outras */
      var x = Q.enun.replace(/<[^>]+>/g, "");
      Q.nota = x.length / 100 + Q.com.length / 400 + Math.min(4, (x.match(/\d[\d.,]*/g) || []).length) * 0.25 + (Q.texto ? 0.5 : 0) +
        (/salvo|exceto|ainda que|desde que|independente|mesmo que|embora|caso |hipótese|considere|sempre|apenas|exclusivamente|somente/i.test(x) ? 0.5 : 0);
      (por[Q.a] = por[Q.a] || []).push(Q);
    });
    Object.keys(por).forEach(function (k) { var l = por[k].slice().sort(function (x, y) { return x.nota - y.nota; }); l.forEach(function (Q, i) { var p = i / l.length; Q.n0 = Q.nivel = p < 0.45 ? 1 : p < 0.8 ? 2 : 3; }); });
  })();

  /* ---------- recalibragem semanal: toda segunda-feira, com as respostas dadas até o domingo. Nada é gravado: a conta sai sempre das respostas,
     então todos os aparelhos chegam ao mesmo resultado ----------
     Rendimento da disciplina: acerto nas 4 semanas anteriores, com 10 respostas ou mais. Ele decide duas coisas:
     fat = quantidade de questões (quem rende menos recebe mais) e o degrau de dificuldade, que também sobe a cada ciclo da disciplina. */
  var CAL = {}, DOSE = [null, [80, 20, 0], [50, 40, 10], [35, 45, 20], [20, 45, 35], [10, 35, 55]], GRAU = ["", "leve", "leve a média", "média", "média a difícil", "difícil"];
  function segunda(t) { return addDias(t, -diaSem(t)); }
  function rendimento(d, ate) {
    var de = addDias(ate, -28), o = {};
    S.DISC.forEach(function (x) { o[x.id] = { q: 0, c: 0, er: {} }; });
    function poe(a, t, q, c) { var z = A[a] && o[A[a].disc.id]; if (!z || !q || t < de || t >= ate) return; z.q += q; z.c += c; if (q > c) z.er[a] = (z.er[a] || 0) + q - c; }
    Object.keys(d.q).forEach(function (k) { poe(d.q[k].a, d.q[k].t, 1, d.q[k].ok ? 1 : 0); });
    Object.keys(d.lote).forEach(function (k) { poe(d.lote[k].a, d.lote[k].t, d.lote[k].q, d.lote[k].c); });
    cadaResposta(d, function (Q, t, ok) { poe(Q.a, t, 1, ok); });
    S.DISC.forEach(function (x) {
      var z = o[x.id], ac = z.ac = z.q >= 10 ? z.c / z.q : null;
      z.fx = ac === null ? -1 : ac >= 0.85 ? 2 : ac >= 0.7 ? 1 : 0;
      z.fat = ac === null ? 1 : ac < 0.5 ? 1.5 : ac < 0.7 ? 1.25 : ac < 0.85 ? 1 : 0.75;
    });
    return o;
  }
  /* 1º ciclo: 1 ou 2, sempre entre os mais leves. 2º ciclo: de 2 a 4. 3º ciclo em diante: de 3 a 5. */
  function degrau(ciclo, fx) { return ciclo === 1 ? (fx === 2 ? 2 : 1) : ciclo + Math.max(0, fx); }
  /* nível de cada questão: parte da estimativa por regra e muda com as respostas dadas até o domingo, na própria questão ou no mesmo ponto */
  function recalibra(d) {
    var ate = segunda(hoje()), pt = {}, meu = {}, P = 0, B = 0;
    CAL = rendimento(d, ate);
    cadaResposta(d, function (Q, t, ok) {
      if (t >= ate) return; var k = Q.a + "/" + Q.ponto, z = pt[k] = pt[k] || { q: 0, c: 0 }; if (Q.ponto) { z.q++; z.c += ok; }
      meu[Q.id] = ok ? (meu[Q.id] || 0) + 1 : 0;
    });
    S.QUESTOES.forEach(function (Q) {
      var z = pt[Q.a + "/" + Q.ponto] || { q: 0, c: 0 }, m = meu[Q.id], v = 0; Q.motivo = "";
      if (m === 0) { v = 1; Q.motivo = "você errou esta questão"; }
      else if (m >= 2) { v = -1; Q.motivo = "você acertou esta questão mais de uma vez seguida"; }
      else if (z.q >= 2 && z.c / z.q <= 0.5) { v = 1; Q.motivo = "você erra metade ou mais das questões deste ponto"; }
      else if (z.q >= 3 && z.c / z.q >= 0.85) { v = -1; Q.motivo = "você acerta quase tudo neste ponto"; }
      Q.nivel = Math.max(1, Math.min(3, Q.n0 + v)); if (Q.nivel === Q.n0) Q.motivo = "";
    });
    S.DISC.forEach(function (x) { P += x.s1 * CAL[x.id].fat; B += x.s2 * CAL[x.id].fat; });
    S.DISC.forEach(function (x) { x.q1 = x.s1 * CAL[x.id].fat / P; x.q2 = x.s2 * CAL[x.id].fat / B; });
  }
  /* põe as questões de um assunto na proporção do degrau: qualquer começo da lista já respeita a mistura. O nível fora da dose vai para o fim (px) */
  function dosa(l, g) {
    var n = {}; l.slice().sort(function (p, q) { return p.i - q.i; }).forEach(function (q) {
      var k = q.Q.nivel + (q.v ? "r" : "n"), w = DOSE[g][q.Q.nivel - 1]; n[k] = (n[k] || 0) + 1; q.px = !w; q.dz = w ? (n[k] - 0.5) / w : 1e6 + n[k];
    });
  }
  function leveAntes(l) { return l.sort(function (p, q) { return p.Q.nivel - q.Q.nivel || (p.dz || 0) - (q.dz || 0); }); }

  /* ---------- fila: a posição sai do que já foi concluído, então nada atrasa e todos os aparelhos chegam ao mesmo lugar ---------- */
  var TIPOS = [["c", "Dia corrido", 1], ["n", "Dia normal", 3], ["f", "Dia forte", 5]];
  function horas(d, t) { return d.cfg["h" + t] || TIPOS.filter(function (x) { return x[0] === t; })[0][2]; }
  function tamanho(d) { var x = d.cfg.dia, t = d.cfg.tam || "n"; return { id: t, h: x && x.t === hoje() ? x.h : horas(d, t) }; }
  function metaDia(d) { return tamanho(d).h * S.META_BLOCO; }
  /* 85% ou mais no teste: só revisão. De 70% a 84%: só questões. Abaixo: teoria. Sem teste, valem 10 respostas dadas no ciclo ou a teoria já começada. */
  function faixa(ac) { return ac >= 0.85 ? "rev" : ac >= 0.7 ? "qst" : "teo"; }
  function caminho(d, x) {
    var t = d.tst[x.a.id];
    if (t && t.pula) return "teo";
    if (t) return t.n ? faixa(t.c / t.n) : null;
    return x.q >= 10 ? faixa(1 - x.e / x.q) : x.h ? "teo" : null;
  }
  function nBlocos(a, cam) { return cam === "rev" ? 1 : cam === "qst" ? (a.blocos > 2 ? 2 : 1) : a.blocos; }
  function venceu(a, cam, h) { return cam === "rev" || (!!cam && h >= nBlocos(a, cam)); }
  /* no 2º ciclo, a disciplina com menos de 70% ganha um bloco a mais por assunto */
  function n2(a) { return (a.blocos > 2 ? 2 : 1) + (CAL[a.disc.id].fat > 1 ? 1 : 0); }
  /* Parte de cada disciplina na fila: na 1ª volta, 70% pelo peso na prova e 30% pelo tamanho, para todas aparecerem logo; na 2ª, só o peso. */
  (function () {
    var P = 0, B = 0;
    S.DISC.forEach(function (x) {
      var l = S.ORDEM[x.id].split(" ").map(function (id) { return A[x.id + "." + id]; }), ct;
      x.v1 = l.filter(function (a) { return !a.curto || S.BASE.indexOf(a.id) >= 0; }); ct = l.filter(function (a) { return x.v1.indexOf(a) < 0; });
      x.v2 = []; l.filter(function (a) { return !a.curto; }).sort(function (a, b) { return b.w - a.w; }).forEach(function (a, i) { x.v2.push(a); if (i % 2 && ct.length) x.v2.push(ct.shift()); }); x.v2 = x.v2.concat(ct);
      x.p = x.itens * (x.prova === "P2" ? 3 : 1); x.b = x.v1.reduce(function (s, a) { return s + a.blocos * a.dur; }, 0); P += x.p; B += x.b;
    });
    S.DISC.forEach(function (x) { x.s2 = x.p / P; x.s1 = 0.7 * x.p / P + 0.3 * x.b / B; });
  })();
  function estadoFila(d, r) {
    var e = { h: {}, cam: {}, sup: {}, dom: {}, f2: {}, dd: {}, est: 0, REV: 0, SIM: 0, DISC: 0, v3: 0, ult: "", dobro: false }, ord = 0;
    S.DISC.forEach(function (x) { e.dd[x.id] = 0; });
    Object.keys(r).forEach(function (id) { var x = r[id]; e.h[id] = x.h; e.cam[id] = x.cam; e.dom[id] = x.q >= 10 && x.e / x.q <= 0.15; e.sup[id] = x.base >= 10 ? faixa(x.ac) : "teo"; });
    Object.keys(d.b2).forEach(function (k) {
      var x = d.b2[k], m = k.split("/"), a = A[x.a];
      if (a) e.dd[a.disc.id] += a.dur;
      if (m.length < 2) return;
      if (m[0] === "v3") e.v3++; else if (a) { e.est++; if (m[0] === "v2") e.f2[a.id] = (e.f2[a.id] || 0) + 1; } else e[m[0]] = (e[m[0]] || 0) + 1;
      if ((x.o || 0) >= ord) { ord = x.o || 0; e.ult = a ? a.disc.id : ""; e.dobro = m[0] === "DISC" || m[1] === "DISC"; }
    });
    /* ciclo de cada disciplina: 1 até vencer os assuntos da 1ª volta, 2 até vencer os da 2ª, depois 3 */
    e.ciclo = {}; e.grau = {};
    S.DISC.forEach(function (x) {
      var c = !x.v1.every(function (a) { return feito(e, a); }) ? 1 : !x.v2.every(function (a) { return a.curto ? feito(e, a) : (e.f2[a.id] || 0) >= n2(a) || e.dom[a.id]; }) ? 2 : 3;
      e.ciclo[x.id] = c; e.grau[x.id] = degrau(c, CAL[x.id].fx);
    });
    return e;
  }
  function feito(e, a) { return venceu(a, e.cam[a.id], e.h[a.id]); }
  function blocoEstudo(e, a, v) {
    if (v === 2 && !a.curto) return { key: "v2/" + a.id + "/" + ((e.f2[a.id] || 0) + 1), tipo: "APR", a: a, disc: a.disc, volta: 2, k: (e.f2[a.id] || 0) + 1, n: n2(a) };
    return { key: "v1/" + a.id + "/" + (e.h[a.id] + 1), tipo: "EST", a: a, disc: a.disc, volta: v, k: e.h[a.id] + 1, n: nBlocos(a, e.cam[a.id] || "teo") };
  }
  /* próximo assunto: a disciplina mais atrasada em relação à sua parte, sem repetir a anterior quando há outra; o pré-requisito passa na frente */
  function estudo(e) {
    var N = 1; Object.keys(e.dd).forEach(function (k) { N += e.dd[k]; });
    for (var v = 1; v < 3; v++) {
      var melhor = null, nota = -1e9;
      S.DISC.forEach(function (x) {
        var a = x["v" + v].filter(function (y) { return v === 1 || y.curto ? !feito(e, y) : (e.f2[y.id] || 0) < n2(y) && !e.dom[y.id]; })[0]; if (!a) return;
        var c = x["q" + v] * N - e.dd[x.id] - (x.id === e.ult ? 1 : 0); if (c > nota) { nota = c; melhor = a; }
      });
      if (!melhor) continue;
      for (var p; (p = (S.PRE[melhor.id] || []).filter(function (id) { return !feito(e, A[id]); })[0]) && (v === 1 || melhor.curto);) melhor = A[p];
      return blocoEstudo(e, melhor, v);
    }
    return null;
  }
  var VOLTA3 = ["SIM", "REV", "BAT", "BAT", "SIM", "REV", "BAT", "DISC"];
  function prox(e, comDisc) {
    if (e.dobro) return { key: "REV/" + (e.REV + 1), tipo: "REV", dobro: true };
    function esp(t) { return { key: t + "/" + (e[t] + 1), tipo: t }; }
    if (Math.floor(e.est / 12) > e.SIM) return esp("SIM");
    if (comDisc && Math.floor(e.est / 24) > e.DISC) return esp("DISC");
    if (Math.floor(e.est / 3) > e.REV) return esp("REV");
    var s = estudo(e); if (s) return s;
    var t = VOLTA3[e.v3 % 8]; if (t === "DISC" && !comDisc) t = "BAT";
    return { key: "v3/" + t + "/" + (e.v3 + 1), tipo: t, volta: 3 };
  }
  function conclui(e, b) {
    var m = b.key.split("/"); e.ult = b.a ? b.a.disc.id : ""; e.dobro = b.tipo === "DISC";
    if (b.a) { e.dd[b.a.disc.id] += b.a.dur; e.est++; e.h[b.a.id]++; if (b.tipo === "APR") e.f2[b.a.id] = (e.f2[b.a.id] || 0) + 1; else if (!e.cam[b.a.id]) e.cam[b.a.id] = e.sup[b.a.id]; }
    else if (m[0] === "v3") e.v3++; else e[m[0]] = (e[m[0]] || 0) + 1;
  }
  function daChave(k, e) {
    var m = k.split("/"), a = A[m[1]];
    if (m[0] === "v1" && a) return { key: k, tipo: "EST", a: a, disc: a.disc, volta: a.disc.v1.indexOf(a) < 0 ? 2 : 1, k: +m[2], n: Math.max(+m[2], nBlocos(a, e.cam[a.id] || "teo")) };
    if (m[0] === "v2" && a) return { key: k, tipo: "APR", a: a, disc: a.disc, volta: 2, k: +m[2], n: n2(a) };
    return m[0] === "v3" ? { key: k, tipo: m[1], volta: 3 } : m.length > 1 ? { key: k, tipo: m[0] } : null;
  }
  function meta(b) { return b.tipo === "DISC" ? 0 : b.dobro ? 2 * S.META_BLOCO : dur(b) * S.META_BLOCO; }
  function dur(b) { return b.tipo === "MEIA" ? 0.5 : b.tipo === "EST" ? b.a.dur : 1; }
  /* blocos concluídos hoje, em andamento e os que completam as horas do dia; forca = assunto escolhido por ele */
  function listaDe(d, e, H, ehHoje, forca) {
    var l = [], s = 0, tem = {};
    function poe(b, feito) { if (tem[b.key]) return; tem[b.key] = 1; b.feito = feito; l.push(b); s += b.velho ? 1 : dur(b); if (!feito) conclui(e, b); }
    if (ehHoje) {
      Object.keys(d.b2).filter(function (k) { return d.b2[k].t === hoje(); }).sort(function (x, y) { return (d.b2[x].o || 0) - (d.b2[y].o || 0); }).forEach(function (k) {
        var a = A[d.b2[k].a]; poe(daChave(k, e) || { key: k, tipo: a ? "EST" : "REV", velho: true, a: a, disc: a && a.disc, k: 1, n: 1 }, true);
      });
      var and = Object.keys(d.lst).concat(Object.keys(d.tst).map(function (id) { return d.tst[id].b; })).filter(function (k) { return k && !d.b2[k] && !tem[k]; }).sort().map(function (k) { return daChave(k, e); }).filter(Boolean);
      and.forEach(function (b) { b.dobro = b.tipo === "REV" && e.dobro; poe(b); });
      if (forca && A[forca]) poe(blocoEstudo(e, A[forca], feito(e, A[forca]) && !A[forca].curto ? 2 : 1));
    }
    while (s < H) { var b = prox(e, H >= 3 && H - s >= 2); if (dur(b) > H - s) b = { key: "MEIA/" + (e.MEIA = (e.MEIA || 0) + 1), tipo: "MEIA" }; poe(b); }
    return l;
  }

  /* ---------- questões do dia ---------- */
  function feitasNoDia(d, t, a) {
    var q = 0, c = 0, p = function (x, n, ok) { if (x.t === t && (!a || x.a === a)) { q += n; c += ok; } };
    Object.keys(d.q).forEach(function (k) { p(d.q[k], 1, d.q[k].ok ? 1 : 0); });
    Object.keys(d.lote).forEach(function (k) { p(d.lote[k], d.lote[k].q, d.lote[k].c); });
    cadaResposta(d, function (Q, t2, ok) { p({ t: t2, a: Q.a }, 1, ok); });
    return { q: q, c: c };
  }
  /* Prazo para a questão voltar: errada ou em branco, 2 dias; certa 1, 2, 3 ou mais vezes seguidas, 7, 21 e 45 dias. */
  function volta(q) { return addDias(q.v, q.s ? [7, 21, 45][Math.min(q.s, 3) - 1] : 2); }
  /* Teste do assunto: até 10 questões, inéditas primeiro, passando por pontos diferentes, na mistura de níveis do ciclo, da mais leve para a mais difícil. */
  function escolheTeste(qs, t, usadas) {
    var l = qs.filter(function (q) { return q.v < t && !usadas[q.Q.id]; }), cont = {}, ord = [], leves = l.filter(function (q) { return !q.px; });
    if (leves.length >= 8) l = leves; /* o nível acima do ciclo fica guardado para o próximo */
    l.sort(function (x, y) { return !!x.v - !!y.v || x.dz - y.dz || x.i - y.i; }).forEach(function (q) { var p = q.Q.ponto || "-"; cont[p] = (cont[p] || 0) + 1; ord.push([cont[p], q]); });
    return leveAntes(ord.map(function (x, i) { return [x[1].v ? 1 : 0, x[0], i, x[1]]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }).slice(0, 10).map(function (x) { return x[3]; }));
  }
  /* Blocos e questões de hoje e dos próximos dias. Nos dias futuros supõe tudo feito e acertado, e o teste conforme o histórico de cada assunto.
     Ordem de escolha: 1) teste do assunto, se ainda não foi feito; 2) inéditas do assunto; 3) revisões vencidas, erradas primeiro; 4) inéditas dos
     assuntos já estudados, na mistura de níveis de cada disciplina; 5) testes adiantados dos próximos assuntos da fila;
     6) revisões antes do prazo; 7) o que sobrar, acima do nível do ciclo. Nenhuma questão aparece duas vezes no mesmo dia. */
  function planoDe(dias, d, forca) {
    var h = hoje(), r = estat(d), e = estadoFila(d, r), H = tamanho(d).h, Hn = horas(d, tamanho(d).id), out = [], por = {}, id = {}, usadas;
    var qs = S.QUESTOES.filter(function (Q) { return A[Q.a]; }).map(function (Q, i) {
      var x = d.pr[Q.id], q = { Q: Q, a: A[Q.a], v: "", s: 0, i: i, n: peso(A[Q.a]) * r[Q.a].taxa * CAL[A[Q.a].disc.id].fat };
      if (x) tentativas(x).forEach(function (z) { q.v = z.t; q.s = z.r === Q.gab || Q.gab === "X" ? q.s + 1 : 0; });
      (por[Q.a] = por[Q.a] || []).push(q); id[Q.id] = q; return q;
    });
    Object.keys(por).forEach(function (k) { dosa(por[k], e.grau[A[k].disc.id]); });
    var cv = {}; Object.keys(d.lst).forEach(function (k) { var x = d.lst[k]; cv[k] = { nov: x.nov, rev: x.rev, adi: x.adi || {}, t: x.t }; });
    var est = {}; Object.keys(A).forEach(function (k) { est[k] = r[k].h > 0 || r[k].v1; });
    function valida(l) { return l.map(function (x) { return id[x]; }).filter(Boolean); }
    function faz(b, t, fila, tst) {
      var m = meta(b), x = { nov: [], rev: [], adi: [], tst: null, meta: m }, c = cv[b.key]; if (b.feito || !m) return x;
      if (b.tipo === "EST" && !e0.cam[b.a.id]) { var dt = tst[b.a.id]; x.tst = (dt && t === h ? valida(dt.ids) : escolheTeste(por[b.a.id] || [], t, usadas)); x.tst.forEach(function (q) { usadas[q.Q.id] = 1; }); m -= x.tst.length; }
      else if (b.tipo === "EST" && tst[b.a.id] && tst[b.a.id].b === b.key) m -= tst[b.a.id].n || 0;
      if (c) { x.desde = c.t; x.nov = valida(c.nov); x.rev = valida(c.rev); Object.keys(c.adi).forEach(function (a) { x.adi.push({ a: A[a], qs: valida(c.adi[a]) }); }); return x; }
      function n() { return x.nov.length + x.rev.length + x.adi.reduce(function (s, y) { return s + y.qs.length; }, 0); }
      function pega(l, para, lim) { l.forEach(function (q) { if (n() < m && !usadas[q.Q.id] && (lim === undefined || lim-- > 0)) { usadas[q.Q.id] = 1; para.push(q); } }); }
      function livre(f) { return qs.filter(function (q) { return !usadas[q.Q.id] && (!q.v || q.v < t) && f(q); }); }
      function mesma(p, q) { return b.disc ? (q.a.disc === b.disc) - (p.a.disc === b.disc) : 0; }
      function valor(p, q) { return mesma(p, q) || !!p.px - !!q.px || q.n - p.n || p.dz - q.dz || p.i - q.i; }
      if (b.tipo === "SIM") {
        /* simulado: metade P1, metade P2, cada disciplina conforme os itens da prova de 2020, só com o que já foi estudado */
        var g = {}, tot = 0; livre(function (q) { return est[q.a.id]; }).sort(function (p, q) { return !!p.px - !!q.px || (p.v < q.v ? -1 : p.v > q.v ? 1 : 0) || valor(p, q); }).forEach(function (q) { var k = q.a.disc.id; if (!g[k]) { g[k] = { l: [], p: q.a.disc.itens, u: 0 }; tot += g[k].p; } g[k].l.push(q); });
        for (var i = 1; i <= m; i++) { var bk = Object.keys(g).filter(function (k) { return g[k].l.length; }).sort(function (p, q) { return (g[q].p / tot * i - g[q].u) - (g[p].p / tot * i - g[p].u); })[0]; if (!bk) break; g[bk].u++; var q0 = g[bk].l.shift(); usadas[q0.Q.id] = 1; (q0.v ? x.rev : x.nov).push(q0); }
        return x;
      }
      if (b.a) {
        var cam = e0.cam[b.a.id] || e0.sup[b.a.id], l = livre(function (q) { return q.a === b.a && !q.v; }).sort(function (p, q) { return p.dz - q.dz; });
        if (b.tipo === "APR") { pega(l, x.nov); leveAntes(x.nov); pega(livre(function (q) { return q.a === b.a && q.v; }).sort(function (p, q) { return !!p.s - !!q.s || p.dz - q.dz; }), x.rev, 20); }
        else { l = l.filter(function (q) { return !q.px; }); pega(l, x.nov, cam === "rev" ? undefined : Math.ceil(l.length / Math.max(1, b.n - b.k + 1))); leveAntes(x.nov); }
      }
      pega(livre(function (q) { return q.v && volta(q) <= t; }).sort(function (p, q) { return !!p.s - !!q.s || valor(p, q); }), x.rev);
      pega(livre(function (q) { return !q.v && q.a !== b.a && est[q.a.id] && !q.px; }).sort(valor), x.nov);
      fila.forEach(function (a) {
        if (tst[a.id] || e0.cam[a.id] || a === b.a || n() >= m) return;
        var z = escolheTeste(por[a.id] || [], t, usadas); if (z.length < 5 || z.length > m - n()) return;
        z.forEach(function (q) { usadas[q.Q.id] = 1; }); tst[a.id] = { t: t, ids: [] }; x.adi.push({ a: a, qs: z });
      });
      pega(livre(function (q) { return q.v; }).sort(function (p, q) { return !!p.s - !!q.s || (p.v < q.v ? -1 : p.v > q.v ? 1 : 0) || valor(p, q); }), x.rev);
      pega(livre(function (q) { return !q.v && est[q.a.id]; }).sort(valor), x.nov);
      return x;
    }
    var e0;
    for (var i = 0; i < dias; i++) {
      var t = addDias(h, i); e0 = copia(e); usadas = {};
      if (!i) Object.keys(cv).forEach(function (k) { cv[k].nov.concat(cv[k].rev).forEach(function (q) { usadas[q] = 1; }); Object.keys(cv[k].adi).forEach(function (a) { cv[k].adi[a].forEach(function (q) { usadas[q] = 1; }); }); });
      if (!i) Object.keys(d.tst).forEach(function (a) { if (!d.tst[a].n) d.tst[a].ids.forEach(function (q) { usadas[q] = 1; }); });
      var l = listaDe(d, e, i ? Hn : H, !i, forca), fila = [], tst = i ? {} : copia(d.tst), plano = {}, hj = {}; l.forEach(function (b) { if (b.a) hj[b.a.id] = 1; });
      for (var ee = copia(e), g = 0; g < 24 && fila.length < 12; g++) { var s = estudo(ee); if (!s) break; if (s.tipo === "EST" && !e.cam[s.a.id] && !hj[s.a.id] && fila.indexOf(s.a) < 0) fila.push(s.a); conclui(ee, s); }
      l.forEach(function (b) { plano[b.key] = faz(b, t, fila, tst); if (b.a && !b.feito) est[b.a.id] = true; });
      out.push({ dt: t, lista: l, plano: plano, H: i ? Hn : H });
      /* o que foi feito neste dia vale como visto nos seguintes */
      Object.keys(usadas).forEach(function (k) { var q = id[k]; if (q && !(q.v === t)) { q.v = t; q.s++; } });
      l.forEach(function (b) { plano[b.key].adi.forEach(function (z) { if (!e.cam[z.a.id]) { e.cam[z.a.id] = e.sup[z.a.id]; if (feito(e, z.a)) est[z.a.id] = true; } }); });
      cv = {};
    }
    return out;
  }
  function limpa(x) { return { nov: x.nov.map(function (q) { return q.Q.id; }), rev: x.rev.map(function (q) { return q.Q.id; }), adi: x.adi.reduce(function (o, z) { o[z.a.id] = z.qs.map(function (q) { return q.Q.id; }); return o; }, {}) }; }
  function soma(l) { var s = { nov: 0, rev: 0, tst: 0, meta: 0 }; l.forEach(function (x) { if (!x) return; s.nov += x.nov.length; s.rev += x.rev.length; s.tst += (x.tst ? x.tst.length : 0) + x.adi.reduce(function (n, z) { return n + z.qs.length; }, 0); s.meta += x.meta; }); s.tot = s.nov + s.rev + s.tst; return s; }
  function conta(x) { return [x.tst ? "<b>" + x.tst + "</b> de teste" : "", x.nov ? "<b>" + x.nov + "</b> " + (x.nov === 1 ? "inédita" : "inéditas") : "", x.rev ? "<b>" + x.rev + "</b> de revisão" : ""].filter(Boolean).join(" · ") || "sem questões"; }
  /* quantas questões de cada assunto, na ordem em que aparecem */
  function porAssunto(l) {
    var n = {}, o = []; l.forEach(function (q) { var k = q.a.id; if (!n[k]) { n[k] = 0; o.push(k); } n[k]++; });
    return o.map(function (id) { return "<b>" + n[id] + "</b> " + link(A[id]); });
  }
  function detalhaQuestoes(x) {
    var t = x.adi.map(function (z) { return "<b>" + z.qs.length + "</b> " + link(z.a); }); if (x.tst) t.unshift("<b>" + x.tst.length + "</b> do assunto do bloco");
    return [["Teste", t], ["Inéditas", porAssunto(x.nov)], ["Revisão", porAssunto(x.rev)]].filter(function (y) { return y[1].length; }).map(function (y) { return "<p class='small' style='margin:4px 0'>" + y[0] + ": " + y[1].join(", ") + "</p>"; }).join("");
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
  function liberada(c, r) { return r[c.a.id].h > 0 || r[c.a.id].q > 0 || !!r[c.a.id].cam; }
  function cartasDoDia(d, r) {
    var h = hoje(), novasHoje = Object.keys(d.fc).filter(function (k) { return d.fc[k].i === h; }).length;
    var venc = CARTAS.filter(function (c) { var f = d.fc[c.id]; return f && f.em <= h; });
    var novas = CARTAS.filter(function (c) { return !d.fc[c.id] && liberada(c, r); }).slice(0, Math.max(0, Math.min(NOVAS, 10 * tamanho(d).h) - novasHoje));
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
  var NOMES = { SIM: "Simulado de 40 itens", DISC: "Discursiva", REV: "Revisão e reforço dos erros", BAT: "Bateria mista", MEIA: "Meio bloco de revisão" };
  function nomeBloco(b) { return b.disc ? b.disc.nome : NOMES[b.tipo]; }
  function detalhe(b) {
    if (b.velho) return b.a ? b.a.nome : "Concluído na grade antiga";
    if (b.tipo === "EST") return b.a.nome + (b.n > 1 ? " (" + b.k + "/" + b.n + ")" : "") + (b.a.curto ? " · formato curto" : "");
    if (b.tipo === "APR") return "Aprofundamento: " + b.a.nome + (b.n > 1 ? " (" + b.k + "/" + b.n + ")" : "");
    return b.tipo === "SIM" ? "Metade P1, metade P2, com o que você já estudou" : b.tipo === "DISC" ? "Treino de prova" : "Erradas e vencidas primeiro, depois assuntos misturados";
  }
  var CAM = { teo: ["Teoria completa", "Menos de 70% de acerto: leia a teoria e faça as questões."], qst: ["Só questões", "De 70% a 84% de acerto: vá direto às questões. A teoria fica fechada, para consulta."], rev: ["Só revisão", "85% ou mais de acerto: assunto vencido. Ele volta sozinho nas revisões."] };
  function roteiro(b, cam, falta) {
    var n = meta(b);
    if (b.tipo === "DISC") return ["<b>10 min:</b> escolha um tema de Legislação Tributária, Direito Tributário ou Auditoria visto na semana e monte o esqueleto.", "<b>40 min:</b> escreva até 20 linhas à mão, sem consulta.", "<b>10 min:</b> corrija pela lei seca e anote o que faltou. As questões deste bloco passam para a revisão seguinte, que tem 80."];
    if (b.tipo === "SIM") return ["<b>45 min:</b> os itens abaixo, seguidos e sem consulta. A correção e o comentário aparecem assim que você responde.", "<b>15 min:</b> veja a nota líquida (certas menos erradas) e releia o comentário de cada erro."];
    if (b.tipo === "APR") return ["<b>45 min:</b> questões deste assunto, um degrau acima do ciclo anterior, da mais leve para a mais difícil, e as que você errou.", "<b>15 min:</b> abra a teoria só nos pontos que errou."];
    if (!b.a) return ["<b>10 min:</b> <a href='#cartoes'>flashcards</a> do dia.", "<b>" + (n > 40 ? 80 : n) + " min:</b> as questões abaixo, começando pelas erradas e vencidas.", "<b>10 min:</b> releia a explicação das que errou."];
    if (!cam) return ["<b>" + (b.a.curto ? 8 : 10) + " min:</b> responda ao teste abaixo sem consultar nada. A correção e o comentário aparecem assim que você responde, e vale a primeira resposta.", "O resultado decide o resto do bloco: teoria completa, só questões ou só revisão."];
    if (cam === "teo") return ["<b>" + (b.a.curto ? 10 : 20) + " min:</b> leia as partes abertas da teoria. Pare em cada exemplo e refaça a conta ou o caso.", "<b>" + (b.a.curto ? 15 : 35) + " min:</b> as questões, lendo a explicação das que errar ou chutar.", "<b>5 min:</b> refaça o <a href='#assunto/" + b.a.id + "'>mapa mental</a> de memória, no modo teste."];
    return ["Faça as questões abaixo e leia a explicação das que errar.", "Abra a teoria apenas no ponto que errou."];
  }

  /* ---------- motivo do erro e comentário ---------- */
  var MOTIVOS = [["conteudo", "Não sabia o conteúdo"], ["confusao", "Confundi conceitos"], ["leitura", "Li mal o item"], ["lei", "Esqueci a lei seca"], ["conta", "Errei a conta"], ["chute", "Chutei"]];
  var aberto = {}; /* última questão registrada em cada assunto, para manter o comentário na tela */
  /* explicação passo a passo do ponto (S.passo); sem ela, vale a resposta curta do cartão */
  function passo(p) { return p.passo ? "<div class='resumo passo'>" + p.passo + "</div>" : ""; }
  function comentario(p) { if (p.passo) return "<p><b>" + p[1] + "</b></p><p>" + p[2] + "</p>" + passo(p); return "<p><b>" + p[1] + "</b></p><p>" + p[2] + "</p><div class='ex'><b>Exemplo:</b> " + p[3] + "</div>"; }
  var tecAberto = {};
  function registro(a) {
    var c = el("details", "card"), d = load(), id = aberto[a.id], x = id && d.q[id];
    var hj = Object.keys(d.q).filter(function (k) { return d.q[k].a === a.id && d.q[k].t === hoje(); }), ok = hj.filter(function (k) { return d.q[k].ok; }).length;
    c.dataset.q = "tec:" + a.id; c.open = !!tecAberto[a.id]; c.ontoggle = function () { tecAberto[a.id] = c.open; };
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
  /* "1) ... 2) ... 3) ..." vira lista numerada; texto corrido continua parágrafo */
  function emLista(t) {
    if (t.indexOf("1) ") !== 0) return "<p>" + t + "</p>";
    var l = [], n = 2, resto = t.slice(3), i;
    while ((i = resto.indexOf(" " + n + ") ")) >= 0) { l.push(resto.slice(0, i)); resto = resto.slice(i + (" " + n + ") ").length); n++; }
    return "<ol>" + l.concat(resto).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>";
  }
  /* Ordem: resposta em uma frase, conceitos da questão (cada um com exemplo), passo a passo, exemplo do caso, pegadinha e frase para fixar.
     Resposta, conceitos e exemplo vêm de conteudo/porque*.js (S.porque, em ajuda.js). */
  function explicacao(Q, a) {
    var i = Q.id.lastIndexOf("/"), f = Q.fixa ? [Q.dia, Q.fixa] : S.FIXAR && (S.FIXAR[Q.id.slice(0, i)] || [])[Q.id.slice(i + 1) - 1], p = ponto(a, Q.ponto), w = S.PORQUE[Q.id];
    var dia = f ? "<p><b>No dia a dia:</b> " + f[0] + "</p>" : "";
    return "<div class='resumo'>" + (w ? "<p class='direta'>" + w.r + "</p><div class='conc'><b>Conceitos desta questão</b><ul>" + w.c.map(function (k) { return "<li><b>" + k[0] + ":</b> " + k[1] + ".<span class='ce'>Exemplo: " + k[2] + ".</span></li>"; }).join("") + "</ul></div>" : "") +
      "<p class='rot'><b>Passo a passo</b></p>" + emLista(Q.com) + "<div class='ex'><b>Exemplo" + (w ? " do caso" : "") + ":</b> " + (w && w.ex !== "=" ? w.ex : Q.ex) + "</div>" + (w ? "" : dia) + (Q.erro ? "<div class='dica'><b>Onde a banca engana:</b> " + Q.erro + "</div>" : "") + (f ? "<p class='fixar'><b>Para fixar:</b> " + f[1] + "</p>" : "") + "</div>" +
      (p || w && dia ? "<details class='regra'><summary>" + (p ? "Regra completa deste ponto" : "Comparação do dia a dia") + "</summary>" + (w ? dia : "") + (p ? comentario(p) + "<p>" + link(a, "Abrir a teoria do assunto") + "</p>" : "") + "</details>" : "");
  }
  var mexida = {}; /* respondidas ou reabertas agora: não somem da lista filtrada até trocar o filtro */
  var refazer = {}; /* questões já respondidas em outro dia e reabertas agora */
  /* A primeira resposta de um bloco fixa a lista dele (congela). */
  var congela = null;
  function responde(Q, v) {
    var fixa = congela;
    muda(function (dd) {
      if (fixa) fixa(dd);
      var x = dd.pr[Q.id], h = x ? x.h || [] : [];
      if (v === "-") { if (h.length) dd.pr[Q.id] = { t: h[h.length - 1][0], r: h[h.length - 1][1], h: h.slice(0, -1) }; else delete dd.pr[Q.id]; }
      else { if (x) h = h.concat([[x.t, x.r]]); dd.pr[Q.id] = { t: hoje(), r: v }; if (h.length) dd.pr[Q.id].h = h.slice(-8); }
      var T = dd.tst[Q.a]; if (T && !T.n && T.ids.length) { var rs = T.ids.map(function (i) { return resposta(dd, i, T.t); }); if (rs.every(function (z) { return z; })) { T.n = rs.length; T.c = rs.filter(function (z) { return z.ok; }).length; } }
    });
  }
  /* resposta dada a partir de uma data: {r, ok} ou null */
  function resposta(d, qid, desde) {
    var x = d.pr[qid], z = x && tentativas(x).filter(function (y) { return y.t >= desde; }).pop(), Q = z && S.QUESTOES.filter(function (y) { return y.id === qid; })[0];
    return Q ? { r: z.r, ok: z.r === Q.gab || Q.gab === "X" } : null;
  }
  /* desde: a questão está em um bloco que começou nesta data, então aparece fechada se a última resposta for anterior.
     num: posição na lista, só para mostrar; o identificador salvo continua sendo Q.id. trava: sem “Refazer”, porque no teste e no simulado vale a primeira resposta */
  function questao(Q, desde, num, trava) {
    var d = load(), x = d.pr[Q.id], a = A[Q.a], c = el("div", "q"), velha = x && x.t < (desde || hoje()), feita = !!x && !(velha && (desde || refazer[Q.id])), acertou = feita && (Q.gab === "X" || x.r === Q.gab);
    c.dataset.q = Q.id;
    if (feita) c.className = "q " + (x.r === "" ? "bl" : acertou ? "ok" : "er");
    var ops = Q.ops ? Q.ops.map(function (o, i) { return ["ABCDE"[i], "ABCDE"[i] + ") " + o]; }) : [["C", "Certo"], ["E", "Errado"]];
    var nome = { C: Q.ops ? "C" : "Certo", E: Q.ops ? "E" : "Errado", X: "anulada" }, gab = nome[Q.gab] || Q.gab;
    var antes = x && !feita ? "<span class='pill'>Revisão · em " + br(x.t) + " você " + (x.r === "" ? "deixou em branco" : x.r === Q.gab ? "acertou" : "errou") + "</span>" : "";
    c.innerHTML = (num ? "<div class='nq'>Questão " + num + "</div>" : "") + "<div class='num'>" + antes + (Q.reescrita ? "Reescrita de: " : "") + Q.fonte + " · " + link(a) + " · <span title='Dificuldade dentro do assunto, estimada por regra automática e recalibrada toda segunda-feira'>nível " + Q.nivel + " de 3" + (Q.motivo ? " (" + (Q.nivel > Q.n0 ? "subiu" : "desceu") + ": " + Q.motivo + ")" : "") + "</span></div>" + (Q.texto ? "<div class='txt'>" + Q.texto + "</div>" : "") + "<div class='enun'>" + Q.enun + "</div>" +
      (feita ? "<div class='com'><span class='res'>" + (x.r === "" ? "Em branco." : acertou ? "✔ Certa." : "✘ Errada.") + "</span> Gabarito" + (Q.autoral ? "" : Q.reescrita ? " da reescrita" : " oficial") + ": <b>" + gab + "</b>." + explicacao(Q, a) +
        (acertou ? "" : "<p class='sub' style='margin:8px 0 0'>Por que errou?</p><div class='chips'>" + MOTIVOS.map(function (m) { return "<button class='btn' data-m='" + m[0] + "' aria-pressed='" + (x.m === m[0]) + "'>" + m[1] + "</button>"; }).join("") + "</div>") + (trava ? "" : "<button class='btn' data-r='-'>Refazer</button>") + "</div>"
        : "<div class='ops'" + (Q.ops ? " style='flex-direction:column;align-items:stretch'" : "") + ">" + ops.map(function (o) { return "<button class='btn' style='text-align:left' data-r='" + o[0] + "'>" + o[1] + "</button>"; }).join("") + "<button class='btn' data-r=''>Em branco</button></div>");
    c.querySelectorAll("[data-r]").forEach(function (b) { b.onclick = function () { var v = b.dataset.r; mexida[Q.id] = 1; if (v === "-" && velha) refazer[Q.id] = 1; else { if (v !== "-") delete refazer[Q.id]; responde(Q, v); } desenha(); }; });
    c.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { muda(function (dd) { if (dd.pr[Q.id]) dd.pr[Q.id].m = b.dataset.m; }); desenha(); }; });
    return c;
  }
  function questoesDe(a) { return S.QUESTOES.filter(function (Q) { return Q.a === a.id; }); }

  /* ---------- mapa mental ---------- */
  var mapas = {}, CORES = ["#2f6fde", "#1f8a4c", "#b7791f", "#a23bb0", "#c2513b", "#0f8a8a", "#6b5bd2", "#8a6d3b"];
  function mapa(a) {
    var st = mapas[a.id] = mapas[a.id] || { ab: { "0": 1 }, teste: false, vis: {}, z: 1, txt: true }, X = (S.MAPAX || {})[a.id], cx = el("div");
    var barra = el("div", "row"), mm = el("div", "mm"), pal = el("div", "pal"); mm.appendChild(pal); mm.tabIndex = 0; mm.setAttribute("aria-label", "Mapa mental de " + a.nome);
    barra.style.margin = "8px 0";
    barra.innerHTML = "<button class='btn' data-f='t'>Abrir tudo</button><button class='btn' data-f='f'>Fechar</button><button class='btn' data-f='q' aria-pressed='" + st.teste + "'>Modo teste</button>" + (X ? "<button class='btn' data-f='x' aria-pressed='" + !st.txt + "'>Só as palavras</button>" : "") + "<button class='btn' data-f='-' aria-label='Diminuir'>−</button><button class='btn' data-f='+' aria-label='Aumentar'>+</button>";
    function todos(n, id, f) { f(n, id); (n[1] || []).forEach(function (x, i) { todos(x, id + "." + i, f); }); }
    function monta(foco) {
      /* no celular o mapa vira uma lista em degraus, para a explicação caber na largura */
      var lista = mm.clientWidth < 640, cheio = !!X && st.txt, vao = cheio ? 32 : 46, rol = window.scrollY, k = 0; mm.style.minHeight = mm.offsetHeight + "px"; mm.classList.toggle("lista", lista);
      pal.innerHTML = ""; pal.style.cssText = ""; var nos = [], larg = [], ordem = {}; todos(a.c.mapa, "0", function (n, id) { ordem[id] = k++; });
      (function cria(n, id, nv, cor, pai) {
        var fil = n[1] || [], ab = st.ab[id], oculto = st.teste && (nv > 1 || !!X) && !st.vis[id], x = X && st.txt && X[ordem[id]], e = el("div", "no" + (nv === 0 ? " raiz" : " n" + nv));
        e.innerHTML = "<div class='tit'>" + (oculto && nv > 1 ? "?" : n[0]) + (fil.length ? "<span class='mais'>" + (ab ? "−" : "+" + fil.length) + "</span>" : "") + "</div>" + (oculto ? (nv > 1 ? "" : "<div class='x'>? Explique e dê um exemplo</div>") : x ? "<div class='x'>" + x[0] + "</div><div class='x xe'><b>Exemplo:</b> " + x[1] + "</div>" : "");
        if (lista) e.style.marginLeft = nv * 12 + "px"; else if (cheio) e.style.width = Math.max(220, Math.min(290, Math.floor((mm.clientWidth - 30 - 2 * vao) / 3))) + "px";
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
      if (lista) { pal.style.zoom = st.z; mm.style.minHeight = ""; window.scrollTo(0, rol); nos.forEach(function (o) { if (o.id === foco) o.e.focus({ preventScroll: true }); }); return; }
      var y = 14, alt = 0;
      (function pos(o) {
        if (!o.f.length) { o.y = y; y += o.h + 10; } else { var y0 = y; o.f.forEach(pos); var u = o.f[o.f.length - 1]; o.y = (o.f[0].y + o.f[0].h / 2 + u.y + u.h / 2) / 2 - o.h / 2; if (cheio || o.y < y0) { o.y = y0; } y = Math.max(y, o.y + o.h + 10); }
        alt = Math.max(alt, o.y + o.h);
      })(nos[0]);
      var xs = [14]; larg.forEach(function (w, i) { xs[i + 1] = xs[i] + w + vao; });
      var L = xs[larg.length] - vao + 14, H = alt + 14, linhas = "";
      nos.forEach(function (o) {
        o.e.style.left = xs[o.nv] + "px"; o.e.style.top = o.y + "px";
        if (o.pai) { var x1 = xs[o.nv - 1] + o.pai.w, y1 = o.pai.y + (cheio ? 17 : o.pai.h / 2), x2 = xs[o.nv], y2 = o.y + (cheio ? 17 : o.h / 2), m = (x1 + x2) / 2; linhas += "<path d='M" + x1 + " " + y1 + "C" + m + " " + y1 + " " + m + " " + y2 + " " + x2 + " " + y2 + "' fill='none' stroke='" + o.cor + "' stroke-width='2' opacity='.65'/>"; }
        if (o.id === foco) o.e.focus({ preventScroll: true });
      });
      pal.insertAdjacentHTML("afterbegin", "<svg width='" + L + "' height='" + H + "' aria-hidden='true'>" + linhas + "</svg>");
      pal.style.width = L * st.z + "px"; pal.style.height = H * st.z + "px"; pal.style.transform = "scale(" + st.z + ")"; mm.style.minHeight = ""; window.scrollTo(0, rol);
    }
    barra.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return; var f = b.dataset.f;
      if (f === "t") todos(a.c.mapa, "0", function (n, id) { if (n[1]) st.ab[id] = 1; });
      if (f === "f") st.ab = { "0": 1 };
      if (f === "q") { st.teste = !st.teste; st.vis = {}; b.setAttribute("aria-pressed", st.teste); if (st.teste) todos(a.c.mapa, "0", function (n, id) { if (n[1]) st.ab[id] = 1; }); }
      if (f === "x") { st.txt = !st.txt; b.setAttribute("aria-pressed", !st.txt); }
      if (f === "+") st.z = Math.min(1.6, st.z + 0.15); if (f === "-") st.z = Math.max(0.5, st.z - 0.15);
      monta();
    };
    cx.appendChild(barra); cx.appendChild(mm); cx.monta = monta;
    return cx;
  }

  /* ---------- pedaços comuns ---------- */
  var tela = { bloco: null, forca: null, filtro: "novas", disc: "", visto: {} }, relogio = { fim: 0, iv: null };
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
  /* cada parte da teoria: primeiro os pontos explicados um a um, depois o resumo com todas as regras */
  function passos(a, n, resumo) {
    var P = (S.PASSO || {})[a.id], l = P ? Object.keys(P).filter(function (x) { return P[x].sec === n; }) : [];
    if (!l.length) return resumo;
    return "<h4 class='pt'>Explicação passo a passo</h4>" + l.map(function (x, i) { return "<section class='passo'><h5>" + (i + 1) + ". " + P[x].t + "</h5>" + P[x].h + "</section>"; }).join("") + "<h4 class='pt'>Resumo com todas as regras</h4>" + resumo;
  }
  function teoria(a, k) {
    var cx = el("div");
    /* reparte as partes da teoria pelos blocos do assunto; com menos partes que blocos, o bloco sem parte nova relê a última */
    var N = a.c.secoes.length, doBloco = function (i) { return Math.floor(i * a.blocos / N) + 1; }, abre = Math.max.apply(null, a.c.secoes.map(function (s, i) { return doBloco(i) <= (k || 1) ? doBloco(i) : 0; }));
    a.c.secoes.forEach(function (s, i) {
      var dt = el("details", "card resumo", "<summary>" + (a.c.secoes.length > 1 ? (i + 1) + ". " : "") + s[0] + "</summary>" + passos(a, i + 1, s[1]));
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
  function linhaBloco(b, i, x, atual) {
    var l = el("tr", atual ? "vez" : "", "<td style='width:30px'>" + (b.feito ? "<span class='ok-t'>✔</span>" : i + 1) + "</td><td>" + (x ? "<button class='lk'>" + nomeBloco(b) + "</button>" : "<b>" + nomeBloco(b) + "</b>") + "<br><small>" + detalhe(b) + (x && !b.feito ? "<br>" + conta(soma([x])) : "") + "</small></td>");
    if (x) l.querySelector("button").onclick = function () { tela.bloco = b.key; desenha(true); };
    return l;
  }

  /* ---------- abas ---------- */
  function escolheDia(d) {
    var T = tamanho(d), c = el("div", "card"), adj = d.cfg.dia && d.cfg.dia.t === hoje();
    c.innerHTML = "<b>Como é o seu dia hoje?</b><div class='row' style='margin:8px 0'>" + TIPOS.map(function (x) { var h = horas(d, x[0]); return "<button class='btn' data-t='" + x[0] + "' aria-pressed='" + (T.id === x[0]) + "'>" + x[1] + "<br><small>" + h + "h · " + h * S.META_BLOCO + " questões</small></button>"; }).join("") + "</div>" + (adj ? "<p class='sub' style='margin:0'>Hoje ajustado para " + T.h + "h.</p>" : "") +
      "<details class='small'><summary>Mudar as horas de cada tipo</summary><div class='row' style='margin-top:8px'>" + TIPOS.map(function (x) { return "<label>" + x[1] + " <input class='num-in' type='number' min='1' max='10' data-h='" + x[0] + "' value='" + horas(d, x[0]) + "'></label>"; }).join("") + "</div></details>";
    c.querySelectorAll("[data-t]").forEach(function (b) { b.onclick = function () { muda(function (dd) { dd.cfg.tam = b.dataset.t; delete dd.cfg.dia; }); tela.bloco = null; desenha(); }; });
    c.querySelectorAll("[data-h]").forEach(function (b) { b.onchange = function () { var n = Math.round(+b.value); if (n >= 1 && n <= 10) muda(function (dd) { dd.cfg["h" + b.dataset.h] = n; }); desenha(); }; });
    return c;
  }
  function de(i, n) { return (i + 1) + " de " + n; }
  /* n = {i, tot}: a numeração segue de um grupo para o outro dentro do bloco */
  function grupo(root, titulo, l, desde, n, trava) { if (!l.length) return; root.appendChild(el("h3", null, titulo + " (" + l.length + ")")); l.forEach(function (q) { root.appendChild(questao(q.Q, desde, de(n.i++, n.tot), trava)); }); }
  function pontos(g) { return "<span class='grau' role='img' aria-label='Dificuldade " + g + " de 5'>" + [1, 2, 3, 4, 5].map(function (i) { return "<i" + (i <= g ? " class='on'" : "") + "></i>"; }).join("") + "</span>"; }
  function qtd(f) { return f === 1 ? "igual" : f > 1 ? "cerca de +" + Math.round((f - 1) * 100) + "%" : "cerca de −" + Math.round((1 - f) * 100) + "%"; }
  /* o que mudou na última segunda-feira, comparado com a segunda anterior */
  function mudancas(d, e) {
    var ant = rendimento(d, addDias(segunda(hoje()), -7));
    return S.DISC.map(function (x) { var z = CAL[x.id], w = ant[x.id]; return { d: x, z: z, g: e.grau[x.id], dg: e.grau[x.id] - degrau(e.ciclo[x.id], w.fx), df: z.fat - w.fat }; });
  }
  function avisoSemana(root, d, e) {
    var m = mudancas(d, e), n = function (f) { return m.filter(f).map(function (x) { return x.d.nome; }).join(", "); }, s = segunda(hoje()), dados = m.some(function (x) { return x.z.q >= 10; });
    var p = [["Mais questões", n(function (x) { return x.df > 0; })], ["Menos questões", n(function (x) { return x.df < 0; })], ["Subiu a dificuldade", n(function (x) { return x.dg > 0; })], ["Baixou a dificuldade", n(function (x) { return x.dg < 0; })]].filter(function (x) { return x[1]; });
    root.appendChild(el("details", "card", "<summary>Recalibragem de segunda, " + br(s) + " <small>" + (!dados ? "tudo no nível leve" : p.length ? "houve mudanças" : "sem mudanças") + "</small></summary>" +
      (!dados ? "<p>Ainda não há 10 respostas em nenhuma disciplina. Todas começam no nível leve.</p>" : p.length ? "<ul>" + p.map(function (x) { return "<li><b>" + x[0] + ":</b> " + x[1] + "</li>"; }).join("") + "</ul>" : "<p>O seu acerto ficou na mesma faixa em todas as disciplinas.</p>") + "<p class='small'>Próxima: segunda, " + br(addDias(s, 7)) + ". <a href='#desempenho'>Ver a análise de cada disciplina</a></p>"));
  }
  function analise(root, d, r) {
    var e = estadoFila(d, r), s = segunda(hoje());
    h2(root, "Dificuldade de cada disciplina", "Recalibrada em " + br(s) + ", com as respostas das 4 semanas anteriores. A próxima é em " + br(addDias(s, 7)) + ". Quem rende menos recebe mais questões e sobe devagar; quem rende mais sobe mais rápido.");
    var l = mudancas(d, e).sort(function (x, y) { return (x.z.ac === null) - (y.z.ac === null) || (x.z.ac || 0) - (y.z.ac || 0); });
    root.appendChild(el("div", "card rolar", "<table class='grid med cal'><tr><th>Disciplina e análise</th><th>Dificuldade</th><th>Questões</th></tr>" + l.map(function (x) {
      var z = x.z, er = Object.keys(z.er).sort(function (p, q) { return z.er[q] - z.er[p]; })[0], w = DOSE[x.g];
      return "<tr><td><b>" + x.d.nome + "</b><br><small>" + (z.ac === null ? (z.q ? z.q + " de 10 respostas necessárias para a análise." : "Sem respostas até o domingo.") : pct(z.ac) + " de acerto em " + z.q + " questões." + (er ? " Onde mais errou: " + link(A[er]) + " (" + z.er[er] + (z.er[er] > 1 ? " erros)." : " erro).") : "")) + "</small></td><td>" + pontos(x.g) + "<br><small>" + GRAU[x.g] + " · " + e.ciclo[x.d.id] + "º ciclo" + (x.dg ? "<br>" + (x.dg > 0 ? "▲ subiu" : "▼ baixou") : "") + "<br>nível 1: " + w[0] + "% · 2: " + w[1] + "% · 3: " + w[2] + "%</small></td><td>" + qtd(z.fat) + "</td></tr>";
    }).join("") + "</table>"));
  }
  function abaHoje(root, d, r) {
    var P = planoDe(1, d, tela.forca)[0], lista = P.lista, fd = feitasNoDia(d, hoje()), M = metaDia(d), cart = cartasDoDia(d, r), revs = revisoes(d, r), venc = revs.filter(function (x) { return x.em <= hoje(); });
    var pend = lista.filter(function (b) { return !b.feito; }), acha = function (f) { return pend.filter(f)[0]; }, b = acha(function (x) { return x.key === tela.bloco; }) || acha(function (x) { return tela.forca && x.a && x.a.id === tela.forca; }) || pend[0];
    root.appendChild(el("div", "placar", "<span><b>" + DIAS[diaSem(hoje())] + ", " + br(hoje()) + "</b></span><span>Blocos <b>" + (lista.length - pend.length) + "/" + lista.length + "</b></span><span>Questões <b>" + fd.q + "/" + M + "</b>" + (fd.q ? " · " + pct(fd.c / fd.q) : "") + "</span><span><a href='#cartoes'>Flashcards</a> <b>" + cart.length + "</b></span>"));
    root.appendChild(el("div", "barra meta", "<i style='width:" + Math.min(100, 100 * fd.q / M) + "%'></i>"));
    root.appendChild(escolheDia(d)); avisoSemana(root, d, estadoFila(d, r));
    var c = el("div", "card", "<b>Os próximos da fila</b> <small>" + conta(soma(pend.map(function (x) { return P.plano[x.key]; }))) + "</small>"), tb = el("table", "grid"); lista.forEach(function (x, i) { tb.appendChild(linhaBloco(x, i, x.feito ? null : P.plano[x.key], b === x)); }); c.appendChild(tb); root.appendChild(c);
    if (!b) {
      var ok = el("div", "card", "<p><b class='ok-t'>Dia concluído.</b> Feche com os <a href='#cartoes'>flashcards</a>. Amanhã a fila continua daqui.</p><button class='btn'>Fazer mais um bloco</button>");
      ok.querySelector("button").onclick = function () { muda(function (dd) { dd.cfg.dia = { t: hoje(), h: Math.ceil(lista.reduce(function (s, x) { return s + (x.velho ? 1 : dur(x)); }, 0)) + 1 }; }); desenha(true); }; root.appendChild(ok);
    } else abaBloco(root, d, r, b, P.plano[b.key]);
    h2(root, "Revisões por assunto");
    var cr = el("div", "card"), mostra = venc.length ? venc.slice(0, 12) : revs.slice(0, 4);
    if (!mostra.length) cr.innerHTML = "<p class='sub' style='margin:0'>Nenhuma por enquanto. Ao concluir um bloco, as revisões do assunto entram aqui.</p>";
    else { if (!venc.length) cr.appendChild(el("p", "sub", "Nada vencido. As próximas:")); var tr = el("table", "grid"); mostra.forEach(function (x) { tr.appendChild(linhaRev(x)); }); cr.appendChild(tr); if (venc.length > 12) cr.appendChild(el("p", "sub", "e mais " + (venc.length - 12) + ".")); }
    root.appendChild(cr);
  }
  function abaBloco(root, d, r, b, x) {
    var a = b.a, T = a && b.tipo === "EST" ? d.tst[a.id] : null, cam = a && r[a.id].cam, desde = x.desde || hoje(), testando = !!x.tst && b.tipo === "EST" && !cam, L = limpa(x);
    h2(root, nomeBloco(b));
    var k = el("div", "card");
    k.innerHTML = (b.volta ? "<span class='pill ac'>" + b.volta + "ª volta</span>" : "") + (a ? (function () { var g = estadoFila(d, r).grau[a.disc.id]; return "<span class='pill'>Dificuldade " + g + " de 5: " + GRAU[g] + "</span>"; })() : "") + (b.disc ? "<span class='pill'>" + b.disc.prova + "</span>" : "") + (a && a.n ? "<span class='pill'>" + a.pos + "º mais cobrado na disciplina</span>" : "") + (cam && b.tipo === "EST" ? "<span class='pill'>" + CAM[cam][0] + "</span>" : "") +
      "<p style='font-size:17px;margin:8px 0'>" + (a ? link(a, detalhe(b)) : detalhe(b)) + "</p><ol class='roteiro'>" + roteiro(b, b.tipo === "EST" ? cam : "qst").map(function (y) { return "<li>" + y + "</li>"; }).join("") + "</ol>";
    k.appendChild(timer()); root.appendChild(k);
    if (testando) {
      congela = function (dd) { var t = dd.tst[a.id]; if (!t) dd.tst[a.id] = { t: hoje(), ids: x.tst.map(function (q) { return q.Q.id; }), b: b.key }; else t.b = b.key; };
      var ini = T ? T.t : hoje(), ja = x.tst.filter(function (q) { return resposta(d, q.Q.id, ini); }).length;
      root.appendChild(el("h3", null, "Teste antes da teoria: " + ja + " de " + x.tst.length));
      root.appendChild(el("p", "sub", "85% ou mais: o assunto vai para revisão. De 70% a 84%: só questões. Abaixo de 70%: teoria completa." + (x.tst.length < 10 ? " Este assunto tem " + x.tst.length + " questões no teste. As mais difíceis ficam para o próximo ciclo." : "")));
      x.tst.forEach(function (q, i) { root.appendChild(questao(q.Q, ini, de(i, x.tst.length), true)); });
      var pu = el("p", null, "<button class='lk'>Não conheço o assunto: pular o teste e ir para a teoria</button>"); pu.firstChild.onclick = function () { muda(function (dd) { dd.tst[a.id] = { t: hoje(), ids: [], pula: 1, b: b.key }; }); desenha(true); }; root.appendChild(pu);
      return;
    }
    congela = function (dd) {
      if (!dd.lst[b.key]) dd.lst[b.key] = { t: hoje(), nov: L.nov, rev: L.rev, adi: L.adi };
      Object.keys(L.adi).forEach(function (id) { if (!dd.tst[id]) dd.tst[id] = { t: hoje(), ids: L.adi[id] }; });
    };
    if (T && T.n && T.b === b.key) {
      var rc = el("div", "card aviso", "<b>Teste: " + T.c + " de " + T.n + " (" + pct(T.c / T.n) + "). " + CAM[cam][0] + ".</b><p style='margin:6px 0'>" + CAM[cam][1] + "</p>"), dq = el("details", null, "<summary>As " + T.n + " questões do teste, com a correção e o comentário</summary>"), seg = el("p", null, "<button class='btn pri'>Continuar o bloco</button>");
      T.ids.forEach(function (i, n) { var Q = S.QUESTOES.filter(function (y) { return y.id === i; })[0]; if (Q) dq.appendChild(questao(Q, null, de(n, T.n), true)); });
      dq.open = !tela.visto[a.id]; dq.ontoggle = function () { tela.visto[a.id] = !dq.open; };
      seg.firstChild.onclick = function () { dq.open = false; tela.visto[a.id] = true; rc.scrollIntoView(); };
      rc.appendChild(dq); dq.appendChild(seg); root.appendChild(rc);
    }
    if (a) {
      var teo = teoria(a, b.tipo === "EST" ? Math.min(b.k, a.blocos) : 0), mapaL = "<p><a href='#assunto/" + a.id + "'>Mapa mental e flashcards deste assunto</a></p>";
      if (b.tipo === "EST" && cam === "teo") { root.appendChild(el("h3", null, "1. Teoria")); root.appendChild(teo); root.appendChild(el("div", null, mapaL)); root.appendChild(el("h3", null, "2. Questões")); }
      else { var dt = el("details", "card", "<summary>Teoria, para consultar</summary>" + mapaL); dt.appendChild(teo); root.appendChild(dt); }
      var fa = feitasNoDia(d, hoje(), a.id);
      if (fa.q >= 20 && fa.c / fa.q < 0.7) root.appendChild(el("div", "card aviso", "<b>Pare e volte à teoria.</b> Você acertou " + pct(fa.c / fa.q) + " das " + fa.q + " questões de hoje neste assunto. Releia o ponto de cada erro antes de continuar."));
    }
    var todas = x.nov.concat(x.rev), rs = todas.map(function (q) { return resposta(d, q.Q.id, desde); }), feitas = rs.filter(Boolean).length, s = soma([x]), num = { i: 0, tot: todas.length + x.adi.reduce(function (n, z) { return n + z.qs.length; }, 0) };
    if (b.tipo !== "DISC") {
      var qb = el("div", "card"); qb.innerHTML = "<h3 style='margin-top:0'>As " + s.tot + " questões deste bloco</h3><p>" + conta(s) + "</p>" + detalhaQuestoes(x) + (s.tot < (T && T.b === b.key ? x.meta - (T.n || 0) : x.meta) ? "<p class='sub'>Ainda não há mais questões dos assuntos que você já viu. Use o tempo que sobrar nos <a href='#cartoes'>flashcards</a>.</p>" : ""); root.appendChild(qb);
    }
    if (b.tipo === "SIM") {
      var fim = todas.length && feitas === todas.length || tela.nota === b.key, ok = rs.filter(function (z) { return z && z.ok; }).length, er = rs.filter(function (z) { return z && !z.ok && z.r; }).length;
      if (fim) root.appendChild(el("div", "card aviso", "<b>Nota líquida: " + (ok - er) + " de " + todas.length + "</b><p style='margin:6px 0'>" + ok + " certas, " + er + " erradas e " + (todas.length - ok - er) + " em branco. Na prova do Cebraspe, cada erro anula um acerto.</p>"));
      grupo(root, "Itens do simulado", todas, desde, num, true);
      if (!fim) { var cg = el("button", "btn", "Ver a nota agora"); cg.onclick = function () { tela.nota = b.key; desenha(true); }; root.appendChild(cg); }
    } else {
      grupo(root, "Inéditas", x.nov, desde, num);
      grupo(root, "Revisão", x.rev, desde, num);
      x.adi.forEach(function (z) {
        var t = d.tst[z.a.id]; grupo(root, "Teste adiantado: " + z.a.nome, z.qs, desde, num, true);
        if (t && t.n) root.appendChild(el("div", "card aviso", "<b>" + z.a.nome + ": " + t.c + " de " + t.n + ". " + CAM[faixa(t.c / t.n)][0] + ".</b> <small>É o que vai valer quando o assunto chegar na fila.</small>"));
      });
    }
    if (a) root.appendChild(registro(a));
    var g = el("div", "row", "<button class='btn pri' data-fim='1'>Concluir bloco</button>");
    g.firstChild.onclick = function () { muda(function (dd) { dd.b2[b.key] = { t: hoje(), a: a ? a.id : null, o: Date.now() }; delete dd.lst[b.key]; }); tela.bloco = tela.forca = null; desenha(true); };
    root.appendChild(g);
  }

  function abaFila(root, d, r) {
    var e = estadoFila(d, r), T = tamanho(d), Hn = horas(d, T.id), v1 = [], ct = [], ap = [], ok = function (l) { return l.filter(function (a) { return feito(e, a); }).length; };
    S.DISC.forEach(function (x) { v1 = v1.concat(x.v1); x.v2.forEach(function (a) { if (a.curto) ct.push(a); else ap.push(a); }); });
    var f2 = ap.filter(function (a) { return feito(e, a) && ((e.f2[a.id] || 0) >= n2(a) || e.dom[a.id]); }).length;
    root.appendChild(el("p", "sub", "Não há data marcada: você faz o próximo bloco e a fila anda. Dia sem estudo não vira atraso."));
    root.appendChild(el("div", "tiles", tile(ok(v1) + "/" + v1.length, "1ª volta: base e o que mais cai") + tile(ok(ct) + f2 + "/" + (ct.length + ap.length), "2ª volta: aprofundar e formato curto") + tile(e.v3, "3ª volta: blocos misturados e simulados")));
    var falta = 0; v1.forEach(function (a) { if (!feito(e, a)) falta += Math.max(1, nBlocos(a, e.cam[a.id] || "teo") - e.h[a.id]) * a.dur; });
    if (falta) root.appendChild(el("p", null, "Faltam no máximo <b>" + Math.ceil(falta) + "h</b> de estudo novo na 1ª volta. Com as revisões e os simulados, são cerca de <b>" + Math.ceil(falta * 1.46 / Hn) + " dias</b> de " + Hn + "h. Cada teste com 70% ou mais encurta esse prazo."));
    h2(root, "Os próximos 7 dias de " + Hn + "h", "É uma previsão, que muda com os seus testes e erros. Para ver com outro tamanho de dia, mude em “Hoje”.");
    planoDe(7, d).forEach(function (P, i) {
      var c = el("div", "card", "<b>" + DIAS[diaSem(P.dt)] + ", " + br(P.dt) + "</b> <small>" + P.H + "h · " + conta(soma(P.lista.map(function (b) { return P.plano[b.key]; }))) + (i ? "" : " · hoje") + "</small>"), t = el("table", "grid");
      P.lista.forEach(function (b, n) { t.appendChild(linhaBloco(b, n)); }); c.appendChild(t); root.appendChild(c);
    });
    h2(root, "A ordem completa", "Vem primeiro o que é base para o resto e, entre equivalentes, o que mais cai. Nenhum assunto fica de fora. Toque em um assunto para adiantá-lo.");
    var ee = copia(e), vis = {}, l1 = [], l2 = [], s;
    while ((s = estudo(ee))) { if (!vis[s.volta + s.a.id]) { vis[s.volta + s.a.id] = 1; (s.volta === 1 ? l1 : l2).push(s); } conclui(ee, s); }
    [["1ª volta: base e o que mais cai", l1], ["2ª volta: aprofundamento e assuntos em formato curto", l2]].forEach(function (z) {
      root.appendChild(el("details", "card", "<summary>" + z[0] + " <small>" + z[1].length + " na fila</small></summary><ol class='roteiro'>" + z[1].map(function (b) { var pr = b.tipo === "EST" && S.PRE[b.a.id]; return "<li>" + link(b.a) + " <small>" + b.a.disc.nome + (b.a.curto ? " · formato curto" : "") + (e.cam[b.a.id] && b.tipo === "EST" ? " · " + CAM[e.cam[b.a.id]][0].toLowerCase() : "") + (pr ? " · depois de " + pr.map(function (id) { return A[id].nome; }).join(" e ") : "") + "</small></li>"; }).join("") + "</ol>"));
    });
    root.appendChild(el("div", "card", "<b>3ª volta: tudo misturado</b><p style='margin:6px 0 0'>A cada 8 blocos: 2 simulados, 2 revisões, 3 baterias mistas e 1 discursiva. Continua até a prova.</p>"));
  }

  function linhaAssunto(x) {
    var a = x.a;
    return "<tr><td>" + link(a) + "<br><small>" + FASE[x.fase] + "</small></td><td>" + x.vis + "/" + x.tot + "<div class='barra'><i style='width:" + (x.tot ? 100 * x.vis / x.tot : 0) + "%'></i></div></td><td>" + (x.v1 ? "✔ " + CAM[x.cam][0].toLowerCase() : x.cam ? Math.min(x.h, a.blocos) + "/" + nBlocos(a, x.cam) + " blocos" : "falta o teste") + "<div class='barra'><i style='width:" + 100 * x.est + "%'></i></div></td><td>" + (x.base ? pct(x.ac) + " <small>de " + x.base + "</small>" : "—") + "<div class='barra'><i style='width:" + (x.base ? 100 * x.ac : 0) + "%'></i></div></td></tr>";
  }
  function abaAssuntos(root, d, r) {
    root.appendChild(el("p", "sub", "Assuntos do mais cobrado para o menos cobrado em cada disciplina, pela contagem de 22/12/2026. A ordem de estudo está em <a href='#fila'>Fila</a>. Cada um tem teoria, mapa mental, flashcards e questões aqui na página. Os <a href='https://www.tecconcursos.com.br/questoes/pastas/7101829' target='_blank' rel='noopener'>seus cadernos do TEC</a> ficam como opção para resolver mais."));
    S.DISC.forEach(function (x) {
      var dt = el("details", "card", "<summary>" + x.nome + " <small>" + x.prova + " · " + x.fila.length + " assuntos</small></summary><p class='small'>" + tec(x) + "</p><div class='rolar'><table class='grid med'><tr><th>Assunto</th><th>Questões feitas</th><th>Estudado</th><th>Acerto</th></tr>" + x.fila.map(function (t) { return linhaAssunto(r[x.id + "." + t[0]]); }).join("") + "</table></div>");
      if (tela.disc === x.id) dt.open = true; dt.ontoggle = function () { if (dt.open) tela.disc = x.id; };
      root.appendChild(dt);
    });
  }
  function tamanhoFeito(d) { return Math.ceil(Object.keys(d.b2).filter(function (k) { return d.b2[k].t === hoje(); }).reduce(function (s, k) { var a = A[d.b2[k].a]; return s + (a ? a.dur : /^MEIA/.test(k) ? 0.5 : 1); }, 0)); }
  function abaAssunto(root, d, r, id) {
    var a = A[id]; if (!a) { location.hash = "assuntos"; return; } var x = r[id];
    root.appendChild(el("p", "small", "<a href='#assuntos'>← Assuntos</a>")); h2(root, a.nome);
    root.appendChild(el("p", null, "<span class='pill'>" + a.disc.nome + "</span><span class='pill'>" + a.pos + "º mais cobrado na disciplina</span><span class='pill'>" + FASE[x.fase] + (x.base ? " · " + pct(x.ac) + " de acerto" : "") + "</span>"));
    var ag = el("p", null, "<button class='btn'>Estudar agora</button> <small>" + (x.cam ? CAM[x.cam][0] + (d.tst[id] && d.tst[id].n ? ": " + d.tst[id].c + " de " + d.tst[id].n + " no teste" : "") : "Começa pelo teste de 10 questões") + "</small>"); ag.firstChild.onclick = function () { tela.forca = id; tela.bloco = null; if (tamanhoFeito(d) >= tamanho(d).h) muda(function (dd) { dd.cfg.dia = { t: hoje(), h: tamanhoFeito(d) + 1 }; }); location.hash = "hoje"; }; root.appendChild(ag);
    var mp;
    if (a.c) { root.appendChild(el("h3", null, "Mapa mental")); root.appendChild(el("p", "sub", "Toque em um ramo para abrir ou fechar. Cada conceito traz a explicação e um exemplo. No modo teste eles ficam escondidos: explique em voz alta, dê um exemplo e toque para conferir.")); mp = mapa(a); root.appendChild(mp); }
    root.appendChild(el("h3", null, "Teoria")); root.appendChild(teoria(a));
    if (a.c) {
      root.appendChild(el("h3", null, "Flashcards")); var f = el("button", "btn pri", "Treinar os " + a.c.pontos.length + " cartões deste assunto");
      f.onclick = function () { abreSessao(CARTAS.filter(function (c) { return c.a === a; }), a); location.hash = "cartoes"; }; root.appendChild(f);
    }
    root.appendChild(el("h3", null, "Questões")); questoesDe(a).forEach(function (Q, i, l) { root.appendChild(questao(Q, null, de(i, l.length))); }); root.appendChild(registro(a));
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
    var cd = el("div", "card flash", "<b>" + k.p[1] + "</b>" + (s.vira ? "<span>" + k.p[2] + "</span><div class='ex'><b>Exemplo:</b> " + k.p[3] + "</div>" + (k.p.passo ? "<details class='regra'><summary>Explicação passo a passo</summary>" + passo(k.p) + "</details>" : "") : "")); root.appendChild(cd);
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
    er.slice(0, 60).forEach(function (e, i) {
      var a = A[e.x.a], p = ponto(a, e.x.p), m = MOTIVOS.filter(function (z) { return z[0] === e.x.m; })[0];
      root.appendChild(el("details", "card", "<summary>" + de(i, er.length) + " · " + br(e.x.t) + " · " + (p ? p[1] : a.nome) + "</summary><p class='small'>" + a.disc.nome + ": " + link(a) + (m ? " · " + m[1] : "") + (e.x.n ? " · <a href='https://www.tecconcursos.com.br/questoes/" + e.x.n + "' target='_blank' rel='noopener'>refazer a questão " + e.x.n + " no TEC</a>" : "") + (e.Q ? " · " + e.Q.fonte : "") + "</p>" + (e.Q ? "<p>" + e.Q.enun + "</p><p>Gabarito: <b>" + ({ C: e.Q.ops ? "C" : "Certo", E: e.Q.ops ? "E" : "Errado" }[e.Q.gab] || e.Q.gab) + "</b>.</p>" + explicacao(e.Q, a) : "") + (p && !e.Q ? "<div class='coment'>" + comentario(p) + "</div>" : "")));
    });
  }

  function listaQuestoes(d) { return S.QUESTOES.filter(function (Q) { var x = d.pr[Q.id]; if (tela.qdisc && A[Q.a].disc.id !== tela.qdisc) return false; return tela.filtro === "todas" || mexida[Q.id] || (tela.filtro === "prova" ? !Q.autoral : tela.filtro === "novas" ? !x || x.t === hoje() : x && Q.gab !== "X" && (x.r !== Q.gab || x.t === hoje() && tentativas(x).some(function (z) { return z.r !== Q.gab; }))); }); }
  function abaQuestoes(root, d) {
    var f = el("div", "row", [["novas", "Não resolvidas"], ["erradas", "Erradas"], ["prova", "De prova oficial"], ["todas", "Todas"]].map(function (x) { return "<button class='btn' data-f='" + x[0] + "' aria-pressed='" + (tela.filtro === x[0]) + "'>" + x[1] + "</button>"; }).join("") +
      "<select class='num-in' style='width:auto;max-width:100%' aria-label='Disciplina'><option value=''>Todas as disciplinas</option>" + S.DISC.map(function (x) { return "<option value='" + x.id + "'" + (tela.qdisc === x.id ? " selected" : "") + ">" + x.nome + "</option>"; }).join("") + "</select>");
    f.onclick = function (e) { var b = e.target.closest("button"); if (b) { mexida = {}; tela.filtro = b.dataset.f; tela.qmax = 40; desenha(); } }; f.querySelector("select").onchange = function () { tela.qdisc = this.value; tela.qmax = 40; desenha(); }; root.appendChild(f);
    var l = listaQuestoes(d), max = tela.qmax || 40;
    root.appendChild(el("p", "sub", l.length + " questões. Cada uma mostra a origem: item autoral ou reescrita de prova, com banca, órgão, cargo, ano e item.")); l.slice(0, max).forEach(function (Q, i) { root.appendChild(questao(Q, null, de(i, l.length))); });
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
    root.appendChild(el("div", "tiles", tile(feitas, "blocos nesta semana") + tile(feitasNoDia(d, hoje()).q + "/" + metaDia(d), "questões hoje") + tile(q, "questões no ciclo") + tile(q ? pct(1 - e / q) : "—", "de acerto") + tile(pct(media(l, "est")), "do conteúdo estudado") + tile(pct(media(l, "dom")), "de domínio")));
    analise(root, d, r);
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
    T.push("RELATÓRIO DE ESTUDO · " + TITULO, "Data: " + hoje() + " | Início: " + S.INICIO + " | Dia de hoje: " + tamanho(d).h + "h e " + metaDia(d) + " questões", "",
      "PEDIDO: avalie meus acertos e erros. Diga o que preciso estudar mais, o que devo praticar e o que já pode ir só para revisão, e monte a prioridade dos próximos 7 dias.", "",
      "GERAL: estudado " + pct(media(l, "est")) + " | domínio " + pct(media(l, "dom")) + " | blocos " + Object.keys(d.b2).length + " | revisões vencidas " + revisoes(d, r).filter(function (x) { return x.em <= hoje(); }).length, "",
      "DISCIPLINAS (prova | estudado | domínio | certas/questões)");
    l.forEach(function (x) { T.push("- " + x.d.nome + " | " + x.d.prova + " | " + pct(x.est) + " | " + pct(x.dom) + " | " + (x.q - x.e) + "/" + x.q); });
    var ef = estadoFila(d, r); T.push("", "RECALIBRAGEM DE " + segunda(hoje()) + " (disciplina | acerto em 4 semanas | ciclo | dificuldade de 1 a 5 | quantidade de questões)");
    S.DISC.forEach(function (x) { var z = CAL[x.id]; T.push("- " + x.nome + " | " + (z.ac === null ? "menos de 10 respostas" : pct(z.ac) + " de " + z.q) + " | " + ef.ciclo[x.id] + " | " + ef.grau[x.id] + " | " + qtd(z.fat)); });
    T.push("", "TESTES ANTES DA TEORIA (assunto | certas/questões | caminho)"); Object.keys(d.tst).filter(function (k) { return A[k] && d.tst[k].n; }).forEach(function (k) { var t = d.tst[k]; T.push("- " + A[k].nome + " | " + t.c + "/" + t.n + " | " + CAM[faixa(t.c / t.n)][0]); });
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
      "<li><b>Fila, não calendário:</b> você abre a página e faz o próximo bloco. Se um dia não der, nada atrasa. Exemplo: parou no segundo bloco de RICMS na terça e só voltou no sábado; no sábado aparece esse mesmo bloco.</li>" +
      "<li><b>Três tamanhos de dia:</b> corrido, normal e forte, escolhidos na aba Hoje. Cada hora vale 40 questões. As horas de cada tipo podem ser mudadas ali mesmo.</li>" +
      "<li><b>Teste antes da teoria:</b> até 10 questões por assunto. Com 85% ou mais, ele vai para revisão. De 70% a 84%, só questões. Abaixo de 70%, teoria completa. Exemplo: 9 de 10 em princípios orçamentários dispensa a teoria e adianta a fila.</li>" +
      "<li><b>Primeira volta:</b> a base e o que mais cai, com as questões mais leves. O pré-requisito vem antes. Exemplo: Lei Kandir antes do RICMS-DF, e escrituração antes do Balanço.</li>" +
      "<li><b>Segunda volta:</b> aprofunda o que ficou abaixo de 85%, com questões mais difíceis, e traz os " + S.CURTOS.filter(function (x) { return S.BASE.indexOf(x) < 0; }).length + " assuntos menos cobrados em formato curto: meia hora e 20 questões cada.</li>" +
      "<li><b>Terceira volta:</b> tudo misturado, com simulados, até a prova.</li>" +
      "<li><b>Peso das matérias:</b> as da P2 aparecem mais, porque ela valeu três vezes a P1 em 2020. Dentro da matéria, conta a quantidade de questões no TEC e o que caiu em 2020.</li>" +
      "<li><b>Revisão embutida:</b> a questão errada volta em 2 dias; a certa volta em 7, 21 e 45 dias. A cada 3 blocos de estudo entra 1 de revisão; a cada 12, 1 simulado; a cada 24, 1 discursiva, nos dias de 3h ou mais.</li>" +
      "<li><b>Testes adiantados:</b> quando faltam questões dos assuntos já vistos, o bloco se completa com o teste dos próximos assuntos da fila.</li>" +
      "<li><b>Nível da questão:</b> de 1 a 3, estimado por regra automática em comparação com as outras do assunto: conta, ressalva, caso longo ou explicação com mais passos sobem o nível. A banca não informa a dificuldade. Toda segunda, o nível muda com as suas respostas: sobe na questão que você errou e nos pontos em que erra metade ou mais; desce no que você já acerta sempre.</li>" +
      "<li><b>Dificuldade que sobe por ciclo:</b> cada disciplina tem cinco graus, de leve a difícil. O 1º ciclo fica nos graus 1 e 2; o 2º, de 2 a 4; do 3º em diante, de 3 a 5. Dentro de cada faixa, quem tem menos de 70% de acerto fica no grau mais baixo e quem tem 85% ou mais vai para o mais alto. Exemplo: com 60% em Auditoria, o 2º ciclo começa no grau 2; com 90% em Português, no grau 4.</li>" +
      "<li><b>Recalibragem semanal:</b> toda segunda-feira, a página refaz a conta com as respostas das 4 semanas anteriores. Abaixo de 50% de acerto, a disciplina recebe 50% mais peso na fila; de 50% a 69%, 25% mais; de 70% a 84%, igual; a partir de 85%, 25% menos. São precisas 10 respostas. Entram as respostas dadas aqui e as que você registrar do TEC. O resultado está em <a href='#desempenho'>Desempenho</a>.</li>" +
      "<li><b>De onde vêm:</b> as " + S.QUESTOES.length + " questões estão nesta página, com explicação completa: itens de provas do Cebraspe reescritos, com a origem indicada, e itens autorais. O TEC é opcional: cada assunto mostra o caderno e o link para resolver mais.</li></ul>"));
    h2(root, "Técnicas usadas");
    root.appendChild(el("div", "card", "<ul class='roteiro'>" +
      "<li><b>Recordação ativa:</b> tentar lembrar antes de consultar. Exemplo: refazer o mapa mental no modo teste.</li>" +
      "<li><b>Repetição espaçada:</b> rever em intervalos crescentes. Exemplo: o cartão lembrado hoje volta em 1, 3, 7, 15, 30 e 60 dias.</li>" +
      "<li><b>Intercalação:</b> alternar matérias no mesmo dia. Exemplo: a fila evita dois blocos seguidos da mesma disciplina.</li>" +
      "<li><b>Revisão pelo acerto:</b> abaixo de 70%, em 3, 7, 15 e 30 dias. De 70% a 84%, em 7 e 30. A partir de 85%, em 30.</li>" +
      "<li><b>Diagnóstico do erro:</b> registrar o motivo. Exemplo: “li mal o item” pede ritmo mais lento, não mais teoria.</li>" +
      "<li><b>Explicar em voz alta:</b> ensinar o assunto com palavras simples. Exemplo: explicar substituição tributária a quem nunca ouviu falar.</li></ul>" +
      "<p class='small'>Base: <a href='https://blog.grancursosonline.com.br/ciclo-de-estudos-para-concursos-parte-i-conceitos/' target='_blank' rel='noopener'>método do ciclo de estudos</a>. O novo edital ainda não saiu: os pesos são da prova de 2020 e precisam ser refeitos quando ele for publicado.</p>"));
  }

  /* ---------- página ---------- */
  var ABAS = [["hoje", "Hoje", abaHoje], ["fila", "Fila", abaFila], ["assuntos", "Assuntos", abaAssuntos], ["questoes", "Questões", abaQuestoes], ["cartoes", "Flashcards", abaCartoes], ["erros", "Erros", abaErros], ["desempenho", "Desempenho", abaDesempenho], ["claude", "Claude e sincronização", abaClaude], ["metodo", "Método", abaMetodo]];
  /* A tela fica parada ao responder: a questão tocada continua na mesma altura e o que estava aberto continua aberto.
     tocado: undefined fora de um toque (ex.: chegou resposta da nuvem), null se o toque foi fora de questão, ou o bloco com data-q. */
  var tocado;
  ["click", "change"].forEach(function (n) { document.addEventListener(n, function (e) { tocado = e.target.closest ? e.target.closest("[data-q]") : null; setTimeout(function () { tocado = undefined; }, 0); }, true); });
  function abertos(app) {
    var n = {}, l = [];
    app.querySelectorAll("details").forEach(function (x) { var q = x.closest("[data-q]"), t = x.querySelector("summary"), k = (q ? q.dataset.q : "") + "|" + (t ? t.textContent.replace(/\d+/g, "") : ""); n[k] = (n[k] || 0) + 1; l.push([k + "|" + n[k], x]); });
    return l;
  }
  function acha(app, id) { return [].filter.call(app.querySelectorAll("[data-q]"), function (x) { return x.dataset.q === id; })[0]; }
  function guardaLugar(app) {
    var m = {}, q = tocado; abertos(app).forEach(function (z) { m[z[0]] = z[1].open; });
    if (q === undefined) q = [].filter.call(app.querySelectorAll("[data-q]"), function (x) { var b = x.getBoundingClientRect(); return b.height && b.bottom > 0 && b.top < window.innerHeight; })[0];
    return { m: m, id: q && q.dataset.q, y: q && q.getBoundingClientRect().top };
  }
  function voltaLugar(app, g, y) {
    abertos(app).forEach(function (z) { if (z[0] in g.m && z[1].open !== g.m[z[0]]) z[1].open = g.m[z[0]]; });
    var q = g.id && acha(app, g.id), alvo = y;
    if (q) {
      for (var x = q.parentElement; x && x !== app; x = x.parentElement) if (x.tagName === "DETAILS") x.open = true;
      var b = q.getBoundingClientRect(); alvo = window.scrollY + b.top - g.y;
      if (g.y + b.height < 80) alvo = window.scrollY + b.top - 80; /* encolheu ao refazer e sairia da tela */
    }
    var falta = alvo + window.innerHeight - document.documentElement.scrollHeight;
    if (falta > 0) app.style.minHeight = app.offsetHeight + falta + "px"; /* página mais curta: sem isto o navegador puxaria a tela */
    window.scrollTo(0, alvo);
  }
  /* ---------- botão fixo: próxima questão não resolvida ----------
     Procura para baixo na página, depois nas que ainda não apareceram (aba Questões), depois acima. Sem nenhuma na página, vai ao bloco de hoje e, por fim, à aba Questões. */
  var bProx, saltou;
  function semResposta(q) { return !!q.querySelector(".ops [data-r]"); }
  function abaAtual() { var a = document.querySelector(".abas [aria-current]"); return a ? a.getAttribute("href").slice(1) : "hoje"; }
  function vaiPara(e, foco) {
    for (var x = e.parentElement; x; x = x.parentElement) if (x.tagName === "DETAILS") x.open = true;
    var pl = document.querySelector(".placar");
    window.scrollBy(0, e.getBoundingClientRect().top - (pl ? pl.offsetHeight : 0) - 12);
    foco.tabIndex = foco.tagName === "BUTTON" ? 0 : -1; foco.focus({ preventScroll: true });
  }
  function proxima() {
    var app = document.getElementById("app"), qs = [].slice.call(app.querySelectorAll(".q[data-q]")), aba = abaAtual(), pl = app.querySelector(".placar"), topo = (pl ? pl.offsetHeight : 0) + 20, ref = -1;
    /* onde a pessoa está: a última questão que já chegou ao alto da tela, ou a do último salto se ainda aparece */
    qs.forEach(function (q, i) { var b = q.getBoundingClientRect(); if (b.height && (b.top <= topo || q.dataset.q === saltou && b.top < window.innerHeight)) ref = i; });
    var alvo = qs.filter(function (q, i) { return i > ref && semResposta(q); })[0];
    if (!alvo && aba === "questoes") {
      var d = load(), l = listaQuestoes(d), n = -1; l.forEach(function (Q, i) { if (n < 0 && i >= qs.length && !d.pr[Q.id]) n = i; });
      if (n >= 0) { tela.qmax = Math.ceil((n + 1) / 40) * 40; desenha(); alvo = acha(app, l[n].id); }
    }
    alvo = alvo || qs.filter(semResposta)[0];
    if (alvo) { saltou = alvo.dataset.q; vaiPara(alvo, alvo); return; }
    var fim = app.querySelector("[data-fim]");
    if (aba === "hoje" && fim && qs.length) { vaiPara(fim, fim); return; }
    if (aba !== "hoje" && aba !== "questoes") { tela.salta = 1; location.hash = "hoje"; return; }
    var dd = load(), falta = S.QUESTOES.filter(function (Q) { return !dd.pr[Q.id]; }); if (!falta.length) return;
    if (tela.qdisc && !falta.some(function (Q) { return A[Q.a].disc.id === tela.qdisc; })) tela.qdisc = "";
    tela.filtro = "novas"; tela.qmax = 40; mexida = {};
    if (aba === "questoes") { desenha(true); proxima(); } else { tela.salta = 1; location.hash = "questoes"; }
  }
  function rotulaProxima(app, aba, d) {
    if (!bProx) { bProx = el("button", "btn pri prox"); bProx.type = "button"; bProx.onclick = proxima; document.body.appendChild(bProx); }
    var qs = [].slice.call(app.querySelectorAll(".q[data-q]")), n = aba === "questoes" ? listaQuestoes(d).filter(function (Q) { return !d.pr[Q.id]; }).length : qs.filter(semResposta).length, tudo = !n && S.QUESTOES.every(function (Q) { return d.pr[Q.id]; });
    var conc = !n && aba === "hoje" && qs.length && app.querySelector("[data-fim]");
    bProx.innerHTML = conc ? "Bloco resolvido: ir para Concluir ↓" : tudo ? "Todas as questões resolvidas" : "Próxima não resolvida" + (n ? " <small>(" + n + ")</small> ↓" : " →");
    bProx.disabled = tudo && !conc;
    bProx.title = n ? n + (n === 1 ? " questão sem resposta" : " questões sem resposta") + " nesta página" : conc ? "" : "Nesta página não há questão sem resposta: o botão leva a outra que tenha";
  }
  function desenha(topo) {
    var app = document.getElementById("app"), d = load(), r = estat(d), y = window.scrollY, ab = document.querySelector(".abas"), ax = ab ? ab.scrollLeft : 0, lugar = topo ? null : guardaLugar(app);
    app.style.minHeight = "";
    var h = decodeURIComponent(location.hash.slice(1)), p = h.split("/"), aba = p[0] === "assunto" ? "assuntos" : p[0], alvo = ABAS.filter(function (x) { return x[0] === aba; })[0] || ABAS[0];
    document.title = TITULO;
    app.innerHTML = "<header class='top'><div class='nav'><a href='../planos.html'>← Todos os planos</a><a href='../plano30h/'>Plano 30h (resumos)</a></div></header><h1>" + TITULO + "</h1><nav class='abas' aria-label='Seções'>" +
      ABAS.map(function (x) { return "<a href='#" + x[0] + "'" + (x === alvo ? " aria-current='page'" : "") + ">" + x[1] + "</a>"; }).join("") + "</nav>";
    congela = null;
    if (p[0] === "assunto") abaAssunto(app, d, r, p[1]); else alvo[2](app, d, r);
    ab = app.querySelector(".abas"); ab.scrollLeft = ax; var at = ab.querySelector("[aria-current]"); if (at.offsetLeft + at.offsetWidth > ab.scrollLeft + ab.clientWidth || at.offsetLeft < ab.scrollLeft) ab.scrollLeft = at.offsetLeft - 20;
    if (S.hl && S.hl.aplica) S.hl.aplica();
    if (topo) window.scrollTo(0, 0); else voltaLugar(app, lugar, y);
    rotulaProxima(app, alvo[0], d);
    if (topo && tela.salta) { tela.salta = 0; proxima(); }
  }
  window.addEventListener("hashchange", function () { if (location.hash !== "#cartoes" && sessao) sessao = null; desenha(true); });
  S.renderSemana = function () { desenha(); };
  S.renderSemana.guardaLugar = true; /* a nuvem não esvazia a página antes de redesenhar */
  S._t = { rendimento: rendimento, degrau: degrau, cal: function () { return CAL; }, estat: estat, ranking: ranking, revisoes: revisoes, relatorio: relatorio, planoDe: planoDe, soma: soma, meta: meta, dur: dur, estadoFila: estadoFila, estudo: estudo, conclui: conclui, feito: feito, copia: copia, A: A, CARTAS: CARTAS, cartasDoDia: cartasDoDia };
})();
