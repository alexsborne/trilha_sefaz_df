/* sefaz_tec_total: 1º ciclo completo da SEFAZ-DF, 4 semanas de 30 horas, só questões comentadas. Estimativas e critérios em dados.js.
   Nasceu de plano30h-qc/app.js; muda a origem dos números (página de matérias do TEC) e a escolha das questões (plano: tema e meta por hora).
   Estado (localStorage S.KEY, sincronizado por nuvem.js):
     b["semana.parte.bloco"] = {q:[ids],t}       lista de questões do bloco, congelada na primeira resposta
     r["semana.parte.bloco|n"] = {q,r,t,m}       resposta dada (r: C, E ou "" em branco; m: motivo do erro)
     c["semana.parte"] = ["LT AUD",...]          blocos da etapa, congelados quando ela começa (rota corrigida)
     x["hora"] = {d,a,q,c,t}                     questões feitas no TEC e anotadas aqui
     cfg = {tam,hc,hn,hf,volta,ini}
   "semana" vai de 1 a 4 no 1º ciclo, de 5 a 8 no 2º, e assim por diante. "etapa" são 10 blocos (12 por ciclo). */
(function () {
  "use strict";
  var S = window.SEFAZ, TITULO = "sefaz_tec_total", D = {}, A = {}, QS = {}, POR = {};
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; }
  function n0(x) { return Math.round(x).toLocaleString("pt-BR"); }
  function n1(x) { return (Math.round(x * 10) / 10).toLocaleString("pt-BR"); }
  function pct(x) { return Math.round(100 * x) + "%"; }
  function dia(ms) { var d = new Date(ms); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function hoje() { return dia(Date.now()); }
  function br(s) { return s.slice(8) + "/" + s.slice(5, 7); }
  function maisDias(s, n) { var d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return dia(d.getTime()); }

  S.load = function () { var d; try { d = JSON.parse(localStorage.getItem(S.KEY)) || {}; } catch (e) { d = {}; } ["b", "r", "c", "x", "cfg"].forEach(function (k) { d[k] = d[k] || {}; }); return d; };
  S.save = function (d) { localStorage.setItem(S.KEY, JSON.stringify(d)); if (S.onSave) S.onSave(); };
  function muda(f) { var d = S.load(); f(d); S.save(d); }

  /* ---------- disciplinas, assuntos e questões ---------- */
  S.DISC.forEach(function (x) {
    var o = D[x.id] = { id: x.id, nome: x.nome, itens: x.itens, p2: x.prova === "P2", as: [] };
    o.pts = x.itens * (o.p2 ? 3 : 1);
    x.fila.map(function (f) { return [f[0], f[1]]; }).concat(S.NOVOS[x.id] || []).forEach(function (f) {
      var id = x.id + "." + f[0], t = S.TEC[id], a = { id: id, nome: f[1], disc: o, n: t[0], w: t[1], meta: t[2], tec: t[3], fator: t[4] || 1, motivo: t[5] || "", qc: S.QCN[id] || 0 };
      A[id] = a; o.as.push(a); POR[id] = [];
    });
    o.meta = o.as.reduce(function (s, a) { return s + a.meta; }, 0); o.w = o.as.reduce(function (s, a) { return s + a.w; }, 0);
    /* ordem do ciclo: o que mais pesa primeiro, mas a base vem antes do que depende dela (S.PRE) */
    o.ord = []; var falta = o.as.slice().sort(function (a, b) { return b.w - a.w; });
    function entra(a) { if (o.ord.indexOf(a) >= 0) return; (S.PRE[a.id] || []).forEach(function (p) { if (A[p] && A[p].disc === o) entra(A[p]); }); if (o.ord.indexOf(a) < 0) o.ord.push(a); }
    falta.forEach(entra);
  });
  D.REV = { id: "REV", nome: "Seus erros", as: [], pts: 0 };
  var TOTPTS = Object.keys(D).reduce(function (s, k) { return s + D[k].pts; }, 0);
  /* nível de 1 a 3, por regra automática: tamanho, contas, ressalvas e texto de apoio; relativo ao assunto */
  S.QUESTOES.forEach(function (Q) {
    if (!POR[Q.a] || Q.gab === "X" || Q.ops || QS[Q.id]) return;
    var x = Q.enun.replace(/<[^>]+>/g, "");
    Q.nota = x.length / 100 + Q.com.length / (/^(qc|tt)/.test(Q.id) ? 1000 : 400) + Math.min(4, (x.match(/\d[\d.,]*/g) || []).length) * 0.25 + (Q.texto ? 0.5 : 0) + (/salvo|exceto|ainda que|desde que|independente|mesmo que|embora|caso |hipótese|considere|sempre|apenas|exclusivamente|somente/i.test(x) ? 0.5 : 0);
    Q.antiga = !!Q.reescrita; QS[Q.id] = Q; POR[Q.a].push(Q);
  });
  Object.keys(POR).forEach(function (k) { var l = POR[k].slice().sort(function (x, y) { return x.nota - y.nota; }); l.forEach(function (Q, i) { var p = i / l.length; Q.nivel = p < 0.4 ? 1 : p < 0.72 ? 2 : 3; }); });

  /* ---------- respostas e índices ---------- */
  var NS = S.SEMANAS.length;
  function volta(d) { return d.cfg.volta || 1; }
  function voltaDe(key) { return Math.ceil(+key.split(".")[0] / NS); }
  /* etapa de 1 a 12 dentro do ciclo */
  function geral(rd, c) { return ((rd - 1) % NS) * 3 + c; }
  function respostas(d) {
    return Object.keys(d.r).map(function (k) { var z = d.r[k], Q = QS[z.q], p = k.split("|"); return Q && { k: k, b: p[0], ciclo: p[0].split(".").slice(0, 2).join("."), Q: Q, r: z.r, t: z.t, m: z.m, ok: z.r === Q.gab }; })
      .filter(Boolean).sort(function (x, y) { return x.t - y.t; });
  }
  function indice(l) { var c = 0, e = 0, v = 0; l.forEach(function (x) { if (x.r === "") v++; else if (x.ok) c++; else e++; }); return { n: l.length, c: c, e: e, v: v, ac: c + e ? c / (c + e) : null }; }
  /* por disciplina e por assunto, somando o que foi anotado do site */
  function desempenho(d, R) {
    var o = {}; function s(k, c, e) { var z = o[k] = o[k] || { c: 0, e: 0 }; z.c += c; z.e += e; }
    R.forEach(function (x) { if (x.r === "") return; s(x.Q.a, x.ok ? 1 : 0, x.ok ? 0 : 1); s(x.Q.a.split(".")[0], x.ok ? 1 : 0, x.ok ? 0 : 1); });
    Object.keys(d.x).forEach(function (k) { var z = d.x[k]; if (z.a && A[z.a]) s(z.a, z.c, z.q - z.c); s(z.d, z.c, z.q - z.c); });
    Object.keys(o).forEach(function (k) { o[k].n = o[k].c + o[k].e; o[k].ac = o[k].n ? o[k].c / o[k].n : null; });
    return o;
  }
  /* questões cuja última resposta foi errada ou em branco */
  function pendentes(R) { var u = {}; R.forEach(function (x) { u[x.Q.id] = x; }); return Object.keys(u).map(function (k) { return u[k]; }).filter(function (x) { return !x.ok; }); }

  /* ---------- rota: no começo de cada etapa, da 2 em diante, a disciplina abaixo de 70% ganha 20 questões de outra acima de 85% ---------- */
  function rota(d, R, rd, c, P) {
    var base = S.SEMANAS[(rd - 1) % NS].b.slice((c - 1) * 10, c * 10).map(function (x) { return x.split(" "); }), muds = [];
    if (rd > 1 || c > 1) {
      P = P || desempenho(d, R); var ganhou = {};
      for (var v = 0; v < 2; v++) {
        var fr = Object.keys(P).filter(function (k) { return D[k] && P[k].n >= 10 && P[k].ac < 0.7 && !ganhou[k]; }).sort(function (a, b) { return D[b].pts * (1 - P[b].ac) - D[a].pts * (1 - P[a].ac); })[0];
        if (!fr) break;
        var conta = {}; base.forEach(function (b) { b.forEach(function (k) { conta[k] = (conta[k] || 0) + 1; }); });
        var ft = Object.keys(conta).filter(function (k) { return D[k] && k !== "REV" && k !== fr && podeCeder(d, rd, c, k, muds.filter(function (m) { return m[0] === k; }).length) && conta[k] >= 2 && P[k] && P[k].n >= 10 && P[k].ac >= 0.85; }).sort(function (a, b) { return P[b].ac - P[a].ac; })[0];
        if (!ft) break;
        for (var i = base.length - 1, feito = false; i >= 0 && !feito; i--) for (var j = 1; j >= 0 && !feito; j--) if (base[i][j] === ft) { base[i][j] = fr; feito = true; }
        ganhou[fr] = 1; muds.push([ft, P[ft].ac, fr, P[fr].ac]);
      }
    }
    return { b: base.map(function (x) { return x.join(" "); }), muds: muds };
  }
  /* só cede quem ainda consegue ver todos os seus temas nas horas que sobram */
  function podeCeder(d, rd, c, k, jaCedeu) {
    var sv = servidas(d, Math.ceil(rd / NS)), resta = D[k].as.reduce(function (s, a) { return s + Math.max(0, alvo(a) - (sv[a.id] || 0)); }, 0), n = 0;
    S.SEMANAS.forEach(function (sm, w) { sm.b.forEach(function (b, i) { var g = w * 3 + Math.floor(i / 10) + 1; if (g >= geral(rd, c)) b.split(" ").forEach(function (x) { if (x === k) n++; }); }); });
    return resta <= S.FATIA * (n - jaCedeu - 1);
  }
  /* a correção de rota vale para a próxima etapa que ainda não começou; as outras mostram a divisão original */
  function proxEtapa(d) { var z = (volta(d) - 1) * NS; for (var g = 1; g <= NS * 3; g++) { var k = (z + Math.ceil(g / 3)) + "." + ((g - 1) % 3 + 1); if (!d.c[k]) return k; } return null; }
  function blocosDo(d, R, rd, c, P) { var k = rd + "." + c, g = d.c[k]; return g ? g : k === proxEtapa(d) ? rota(d, R, rd, c, P).b : S.SEMANAS[(rd - 1) % NS].b.slice((c - 1) * 10, c * 10); }

  /* ---------- plano: que temas entram em cada hora ----------
     Cada disciplina percorre os seus temas na ordem (o.ord). A meta de cada tema vem da estimativa do TEC, limitada às questões que a página tem.
     O que falta ver é dividido pelas horas que restam da disciplina, então pular, adiantar ou trocar um bloco não deixa tema de fora. */
  function alvo(a) { return Math.min(a.meta, POR[a.id].length); }
  /* questões diferentes já postas em blocos iniciados neste ciclo, por tema */
  function servidas(d, v) {
    var sv = {}, u = {};
    Object.keys(d.b).forEach(function (k) { if (voltaDe(k) === v) d.b[k].q.forEach(function (i) { if (QS[i] && !u[i]) { u[i] = 1; sv[QS[i].a] = (sv[QS[i].a] || 0) + 1; } }); });
    return sv;
  }
  function plano(d, R) {
    var v = volta(d), z0 = (v - 1) * NS, sv = servidas(d, v), P = desempenho(d, R), l = [], m = {}, visto = {}, por = {};
    S.SEMANAS.forEach(function (sm, w) { for (var c = 1; c <= 3; c++) blocosDo(d, R, z0 + w + 1, c, P).forEach(function (b, i) { l.push([(z0 + w + 1) + "." + c + "." + (i + 1), b.split(" ")]); }); });
    l.forEach(function (x) { if (!d.b[x[0]]) x[1].forEach(function (k) { m[k] = (m[k] || 0) + 1; }); });
    l.forEach(function (x) {
      if (d.b[x[0]]) {
        var t = {}, od = []; d.b[x[0]].q.forEach(function (i) { var Q = QS[i]; if (!Q) return; if (!t[Q.a]) od.push(Q.a); t[Q.a] = (t[Q.a] || 0) + 1; var k = Q.a.split(".")[0]; visto[k] = (visto[k] || 0) + 1; });
        por[x[0]] = [{ k: null, t: od.map(function (a) { return [a, t[a]]; }), rev: 0 }]; return;
      }
      por[x[0]] = x[1].map(function (k) {
        if (k === "REV") return { k: k, t: [], rev: S.FATIA };
        var resta = D[k].ord.map(function (a) { return [a.id, Math.max(0, alvo(a) - (sv[a.id] || 0))]; }).filter(function (y) { return y[1]; }), tot = resta.reduce(function (s, y) { return s + y[1]; }, 0);
        var f = Math.min(tot, S.FATIA, Math.max(Math.ceil(tot / m[k]), S.FATIA - (visto[k] || 0))), t = [], q = f; m[k]--;
        resta.forEach(function (y) { if (q > 0) { var n = Math.min(q, y[1]); t.push([y[0], n]); q -= n; sv[y[0]] = (sv[y[0]] || 0) + n; } });
        visto[k] = (visto[k] || 0) + f;
        return { k: k, t: t, rev: S.FATIA - f };
      });
    });
    return por;
  }

  /* ---------- questões de um bloco ---------- */
  function monta(d, R, key) {
    if (d.b[key]) return d.b[key].q.filter(function (i) { return QS[i]; });
    var partes = plano(d, R)[key], v = voltaDe(key), sv = servidas(d, v), usadas = {}, ult = {}, fora = {}, nesta = {}, feita = {}, l = [], fat = partes.map(function (x) { return x.k; });
    R.forEach(function (x) { ult[x.Q.id] = x; });
    Object.keys(d.b).forEach(function (k) { d.b[k].q.forEach(function (i) { fora[i] = 1; if (voltaDe(k) === v) nesta[i] = 1; }); });
    /* o que já foi respondido no Ciclo 30h ou no QC 30h fica para depois das inéditas de verdade */
    try { Object.keys((JSON.parse(localStorage.getItem("p30ciclo1")) || {}).pr || {}).forEach(function (i) { feita[i] = 1; }); } catch (e) {}
    try { var o = (JSON.parse(localStorage.getItem("p30qc1")) || {}).r || {}; Object.keys(o).forEach(function (k) { feita[o[k].q] = 1; }); } catch (e) {}
    function poe(Q) { usadas[Q.id] = 1; l.push(Q); }
    function custo(Q) { return Q.nivel * 10 + (feita[Q.id] ? 4 : 0) + (Q.antiga ? 2 : 0); }
    function nova(Q) { return !usadas[Q.id] && !fora[Q.id] && !ult[Q.id]; }
    /* do tema: inéditas, da mais fácil à mais difícil; do 2º ciclo em diante, também as já vistas, com as erradas e as mais antigas na frente */
    function doTema(id) {
      var n = POR[id].filter(nova).sort(function (x, y) { return custo(x) - custo(y) || x.nota - y.nota; });
      return n.concat(POR[id].filter(function (Q) { return !usadas[Q.id] && !nesta[Q.id] && ult[Q.id]; }).sort(function (x, y) { return ult[x.id].ok - ult[y.id].ok || ult[x.id].t - ult[y.id].t; }));
    }
    /* sobra de inéditas: temas com mais questões do que a meta, sem tocar no que ainda está reservado */
    function sobra(ks) {
      var r = []; ks.forEach(function (k) { D[k].ord.forEach(function (a) { var n = doTema(a.id).filter(nova), guarda = Math.max(0, alvo(a) - (sv[a.id] || 0)); r = r.concat(n.slice(guarda)); }); });
      return r.sort(function (x, y) { return imp(A[y.a]) - imp(A[x.a]); });
    }
    var err = pendentes(R).filter(function (x) { return x.b !== key; });
    function ate(n, lista) { lista.forEach(function (Q) { if (n > 0 && !usadas[Q.id]) { poe(Q); n--; } }); return n; }
    function vistas(ks) { return Object.keys(ult).map(function (i) { return ult[i]; }).filter(function (x) { return x.b !== key && ks.indexOf(x.Q.a.split(".")[0]) >= 0; }).sort(function (x, y) { return x.t - y.t; }).map(function (x) { return x.Q; }); }
    if (fat[0] === "REV") {
      var p2 = Object.keys(D).filter(function (k) { return D[k].p2; }), todas = Object.keys(D).filter(function (k) { return D[k].as.length; });
      ate(ate(ate(S.Q_HORA, err.sort(function (x, y) { return imp(A[y.Q.a]) - imp(A[x.Q.a]); }).map(function (x) { return x.Q; })), sobra(p2).slice(0, 10)), vistas(todas));
      if (l.length < S.Q_HORA) ate(S.Q_HORA - l.length, sobra(todas));
    } else {
      partes.forEach(function (p) { p.t.forEach(function (t) { ate(t[1], doTema(t[0])); sv[t[0]] = (sv[t[0]] || 0) + t[1]; }); });
      partes.forEach(function (p) {
        var n = S.FATIA - l.filter(function (Q) { return Q.a.split(".")[0] === p.k; }).length + (fat[0] === fat[1] && p === partes[0] ? S.FATIA : 0);
        n = ate(n, err.filter(function (x) { return x.Q.a.split(".")[0] === p.k; }).map(function (x) { return x.Q; }));
        n = ate(n, sobra([p.k])); n = ate(n, vistas([p.k]));
        D[p.k].ord.forEach(function (a) { n = ate(n, POR[a.id].filter(nova)); });
      });
    }
    /* na tela: por disciplina, primeiro a volta dos erros, depois tema por tema, do mais fácil ao mais difícil */
    var ot = {}; partes.forEach(function (p) { p.t.forEach(function (t, i) { ot[t[0]] = i + 1; }); });
    return l.sort(function (x, y) { return fat.indexOf(x.a.split(".")[0]) - fat.indexOf(y.a.split(".")[0]) || !!ult[y.id] - !!ult[x.id] || (ot[x.a] || 99) - (ot[y.a] || 99) || (x.a < y.a ? -1 : x.a > y.a ? 1 : 0) || x.nivel - y.nivel || x.nota - y.nota; }).map(function (Q) { return Q.id; });
  }

  /* ---------- situação da semana ---------- */
  function nomeFat(b) { var f = b.split(" "); return f[0] === f[1] ? D[f[0]].nome : D[f[0]].nome + " + " + D[f[1]].nome; }
  function curto(k) { return { LT: "Leg. Tributária", AUD: "Auditoria", CG: "Contab. Geral", DT: "Dir. Tributário", CC: "Custos", DF: "Dir. Financeiro", PT: "Português", ECO: "Economia", MAT: "Matemática", CPU: "Contab. Pública", CEP: "Civil, Emp. e Penal", TI: "Tecnologia", DA: "Dir. Administrativo", DC: "Dir. Constitucional", AP: "Adm. Pública", REV: "Seus erros", CDF: "Conhec. do DF" }[k] || D[k].nome; }
  function curtoFat(b) { var f = b.split(" "); return f[0] === f[1] ? curto(f[0]) : curto(f[0]) + " + " + curto(f[1]); }
  /* os 120 blocos do ciclo: w = semana, c = etapa na semana, g = etapa de 1 a 12, num = hora de 1 a 120 */
  function semana(d, R) {
    var l = [], por = {}, P = desempenho(d, R), z0 = (volta(d) - 1) * NS;
    R.forEach(function (x) { (por[x.b] = por[x.b] || []).push(x); });
    S.SEMANAS.forEach(function (sm, w) {
      for (var c = 1; c <= 3; c++) blocosDo(d, R, z0 + w + 1, c, P).forEach(function (b, i) {
        var key = (z0 + w + 1) + "." + c + "." + (i + 1), rs = por[key] || [], tot = d.b[key] ? d.b[key].q.length : S.Q_HORA;
        l.push({ key: key, w: w + 1, c: c, g: w * 3 + c, n: i + 1, num: w * 30 + (c - 1) * 10 + i + 1, b: b, rs: rs, f: rs.length, tot: tot, ok: rs.length >= tot, ind: indice(rs) });
      });
    });
    return l;
  }
  function soma(l) { var f = 0, t = 0, b = 0; l.forEach(function (x) { f += x.f; t += x.tot; b += x.ok ? 1 : 0; }); return { f: f, t: t, b: b, h: f / S.Q_HORA, ht: t / S.Q_HORA }; }
  /* tempo real: soma dos intervalos entre respostas, sem contar pausas acima de 5 minutos */
  function tempo(R) { var s = 0; R.forEach(function (x, i) { var g = i ? x.t - R[i - 1].t : 6e4; s += g > 3e5 ? 6e4 : g; }); return s / 36e5; }

  /* ---------- tamanho do dia ---------- */
  var TIPOS = [["c", "Dia corrido", 1], ["n", "Dia normal", 3], ["f", "Dia forte", 5]];
  function horas(d, t) { return d.cfg["h" + t] || TIPOS.filter(function (x) { return x[0] === t; })[0][2]; }
  function tam(d) { var t = d.cfg.tam || "f"; return { id: t, h: horas(d, t) }; }
  function escolheDia(d) {
    var T = tam(d), c = el("div", "card");
    c.innerHTML = "<b>Como é o seu dia hoje?</b><div class='row' style='margin:8px 0'>" + TIPOS.map(function (x) { var h = horas(d, x[0]); return "<button class='btn' data-t='" + x[0] + "' aria-pressed='" + (T.id === x[0]) + "'>" + x[1] + "<br><small>" + h + "h · " + h * S.Q_HORA + " questões</small></button>"; }).join("") + "</div>" +
      "<details class='small' data-ab='horas'><summary>Mudar as horas de cada tipo</summary><div class='row' style='margin-top:8px'>" + TIPOS.map(function (x) { return "<label>" + x[1] + " <input class='num-in' type='number' min='1' max='12' data-h='" + x[0] + "' value='" + horas(d, x[0]) + "'></label>"; }).join("") + "</div></details>";
    c.querySelectorAll("[data-t]").forEach(function (b) { b.onclick = function () { muda(function (dd) { dd.cfg.tam = b.dataset.t; }); desenha(); }; });
    c.querySelectorAll("[data-h]").forEach(function (b) { b.onchange = function () { var n = Math.round(+b.value); if (n >= 1 && n <= 12) muda(function (dd) { dd.cfg["h" + b.dataset.h] = n; }); desenha(); }; });
    return c;
  }

  /* ---------- links do TEC: página pública de cada assunto ---------- */
  function linkA(x) { return "<a href='" + S.SITE + x[3] + "' target='_blank' rel='noopener'>" + x[0] + "</a>"; }
  function linkQC(a, t) { return "<a href='" + S.SITE + a.tec[0][3] + "' target='_blank' rel='noopener'>" + t + "</a>"; }
  /* faltam para a meta: o TEC estima mais questões do que a página tem */
  function faltaMeta(a) { return Math.max(0, a.meta - POR[a.id].length); }

  /* ---------- comentário da questão ---------- */
  /* "1) ... 2) ..." vira lista numerada */
  function passos(t) {
    if (!/^\s*1\) /.test(t)) return "<p>" + t + "</p>";
    var r = [], n = 1, s = t.trim();
    while (s) { s = s.slice((n + ") ").length); var i = s.search(new RegExp("(^|\\s)" + (n + 1) + "\\) ")); if (i < 0) { r.push(s); break; } r.push(s.slice(0, i)); s = s.slice(i).trim(); n++; }
    return "<ol>" + r.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>";
  }
  function maius(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function explica(Q) {
    var a = A[Q.a], i = Q.id.lastIndexOf("/"), f = Q.fixa ? [Q.dia, Q.fixa] : S.FIXAR && (S.FIXAR[Q.id.slice(0, i)] || [])[Q.id.slice(i + 1) - 1], Z = (S.PORQUE || {})[Q.id],
      p = ((S.C[Q.a] || {}).pontos || []).filter(function (x) { return x[0] === Q.ponto; })[0], ps = ((S.PASSO || {})[Q.a] || {})[Q.ponto], h = "";
    var cs = Z && Z.c && Z.c.length ? Z.c : (S.CONCEITOS_DE[Q.id] || S.conceitos(Q, 6)).concat(S.CONCEITOS_MAIS[Q.id] || []).map(function (x) { return x.t ? [x.t, x.d, x.e] : x; }).concat(p ? [["A regra cobrada: " + p[1], p[2], p[3]]] : []);
    if (Z && Z.r) h += "<p class='direta'><b>Resposta direta:</b> " + Z.r + "</p>";
    h += "<h4>Por quê, passo a passo</h4>" + passos(Q.com);
    h += "<div class='ex'><b>Exemplo:</b> " + maius(Z && Z.ex && Z.ex !== "=" ? Z.ex : Q.ex) + "</div>";
    if (cs.length) h += "<h4>Conceitos desta questão</h4><ul class='conc'>" + cs.map(function (x) { return "<li><b>" + x[0] + "</b>: " + x[1] + (x[2] ? "<small><b>Exemplo:</b> " + x[2] + "</small>" : "") + "</li>"; }).join("") + "</ul>";
    if (Q.erro) h += "<div class='dica'><b>Onde a banca engana:</b> " + maius(Q.erro) + "</div>";
    if (f) h += "<p><b>No dia a dia:</b> " + f[0] + "</p><p class='fixar'><b>Para fixar:</b> " + f[1] + "</p>";
    if (ps) h += "<details><summary>Explicação completa deste ponto</summary><div class='resumo'>" + ps.h + "</div></details>";
    return h + "<p class='small'>" + linkQC(a, "Ver este assunto no TEC") + "</p>";
  }

  /* ---------- cartão da questão: ao responder, só ele é trocado, e a tela fica onde está ---------- */
  var MOTIVOS = [["conteudo", "Não sabia o conteúdo"], ["confusao", "Confundi conceitos"], ["leitura", "Li mal o item"], ["lei", "Esqueci a lei seca"], ["conta", "Errei a conta"], ["chute", "Chutei"]];
  function questao(key, n, tot, ids, aoMudar) {
    var Q = QS[ids[n - 1]], a = A[Q.a], d = S.load(), k = key + "|" + n, x = d.r[k], ok = x && x.r === Q.gab, c = el("div", "q" + (x ? (x.r === "" ? " bl" : ok ? " ok" : " er") : ""));
    var antes = Object.keys(d.r).filter(function (z) { return z !== k && d.r[z].q === Q.id && (!x || d.r[z].t < x.t); }).map(function (z) { return d.r[z]; }).sort(function (y, z) { return z.t - y.t; })[0];
    c.dataset.q = k;
    c.innerHTML = "<div class='nq'>Questão " + n + " de " + tot + "</div><div class='num'>" + (antes ? "<span class='pill ac'>De volta: em " + br(dia(antes.t)) + " você " + (antes.r === "" ? "deixou em branco" : antes.r === Q.gab ? "acertou" : "errou") + "</span>" : "") + a.disc.nome + " · " + a.nome + " · <span title='Dificuldade dentro do assunto, estimada por regra automática'>nível " + Q.nivel + " de 3</span><br>" +
      (Q.reescrita ? "Reescrita e atualizada de: " + Q.fonte : "Item autoral de 2026, no estilo Cebraspe") + "</div>" + (Q.texto ? "<div class='txt'>" + Q.texto + "</div>" : "") + "<div class='enun'>" + Q.enun + "</div>" +
      (x ? "<div class='com'><span class='res'>" + (x.r === "" ? "Em branco." : ok ? "✔ Você acertou." : "✘ Você errou.") + "</span> Gabarito: <b>" + (Q.gab === "C" ? "Certo" : "Errado") + "</b>." +
        (ok ? "" : "<p class='sub' style='margin:8px 0 0'>Por que errou? Isso ajuda a corrigir a rota.</p><div class='chips'>" + MOTIVOS.map(function (m) { return "<button class='btn' data-m='" + m[0] + "' aria-pressed='" + (x.m === m[0]) + "'>" + m[1] + "</button>"; }).join("") + "</div>") + explica(Q) + "<button class='btn' data-z='1'>Desfazer esta resposta</button></div>"
        : "<div class='ops'><button class='btn' data-r='C'>Certo</button><button class='btn' data-r='E'>Errado</button><button class='btn' data-r=''>Em branco</button></div>");
    function troca() {
      var y = c.getBoundingClientRect().top, novo = questao(key, n, tot, ids, aoMudar), foco = document.activeElement && c.contains(document.activeElement);
      c.replaceWith(novo); aoMudar();
      if (S.hl) S.hl.aplica();
      var dif = novo.getBoundingClientRect().top - y; if (Math.abs(dif) > 0.5) window.scrollBy(0, dif);
      if (foco) { novo.tabIndex = -1; novo.focus({ preventScroll: true }); }
    }
    c.querySelectorAll("[data-r]").forEach(function (b) { b.onclick = function () { responde(key, n, ids, b.dataset.r); troca(); }; });
    c.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { muda(function (dd) { if (dd.r[k]) { if (dd.r[k].m === b.dataset.m) delete dd.r[k].m; else dd.r[k].m = b.dataset.m; } }); c.querySelectorAll("[data-m]").forEach(function (z) { z.setAttribute("aria-pressed", (S.load().r[k] || {}).m === z.dataset.m); }); }; });
    c.querySelectorAll("[data-z]").forEach(function (b) { b.onclick = function () { muda(function (dd) { delete dd.r[k]; }); troca(); }; });
    return c;
  }
  function responde(key, n, ids, v) {
    var p = key.split("."), R = respostas(S.load());
    muda(function (d) {
      var ck = p[0] + "." + p[1];
      if (!d.c[ck]) d.c[ck] = blocosDo(d, R, +p[0], +p[1]);
      if (!d.b[key]) d.b[key] = { q: ids.slice(), t: Date.now() };
      if (!d.cfg.ini) d.cfg.ini = hoje();
      if (!d.r[key + "|" + n]) d.r[key + "|" + n] = { q: ids[n - 1], r: v, t: Date.now() };
    });
  }

  /* ---------- pedaços de tela ---------- */
  function h2(root, t, sub) { root.appendChild(el("h2", null, t)); if (sub) root.appendChild(el("p", "sub", sub)); }
  function tile(v, r) { return "<div class='tile'><b>" + v + "</b><span>" + r + "</span></div>"; }
  function faixa(ac) { return ac === null ? "Sem respostas" : ac >= 0.85 ? "✔ Dominando" : ac >= 0.7 ? "◑ No caminho" : "▲ Reforçar"; }
  function andamento(s, nome) {
    return "<div class='falta'><span><b>" + nome + "</b></span><span><b>" + pct(s.t ? s.f / s.t : 0) + "</b> feito</span></div><div class='barra' role='progressbar' aria-label='" + nome + "' aria-valuenow='" + Math.round(100 * s.f / s.t) + "' aria-valuemin='0' aria-valuemax='100'><i style='width:" + 100 * s.f / s.t + "%'></i></div>" +
      "<div class='falta'><span>Já fez <b>" + n1(s.h) + "h</b> e " + n0(s.f) + " questões</span><span>Faltam <b>" + n1(s.ht - s.h) + "h</b> e " + n0(s.t - s.f) + " questões</span></div>";
  }
  function barras(l, un) { var mx = Math.max.apply(null, l.map(function (x) { return x.v; })) || 1; return "<div class='gr'>" + l.map(function (x) { return "<div class='l' title='" + (x.dica || "").replace(/'/g, "&#39;") + "'><div>" + x.t + "</div><div class='f'><i style='width:" + (x.v / mx * 62) + "%'></i><span><b>" + x.r + "</b> " + (un ? (+x.v === 1 ? { itens: "item", erros: "erro" }[un] || "questão" : un) : "") + (x.x || "") + "</span></div></div>"; }).join("") + "</div>"; }
  /* acerto de 0 a 100%, com a marca da meta de 85% */
  function trilhas(l) { return "<div class='gr'>" + l.map(function (x) { return "<div class='l' title='" + x.c + " certas em " + x.n + "'><div>" + x.t + "</div><div class='f'><div class='t'><i style='width:" + 100 * x.ac + "%'></i><u style='left:85%'></u></div><span><b>" + pct(x.ac) + "</b> · " + x.n + (x.n === 1 ? " questão" : " questões") + "<br>" + faixa(x.ac) + "</span></div></div>"; }).join("") + "</div>"; }

  /* ---------- aba Hoje ---------- */
  function abaHoje(root, d, R, W) {
    var PL = plano(d, R), T = tam(d), fh = R.filter(function (x) { return dia(x.t) === hoje(); }), ih = indice(fh), meta = T.h * S.Q_HORA, tot = soma(W), prox = W.filter(function (x) { return !x.ok; }), g = indice([].concat.apply([], W.map(function (x) { return x.rs; })));
    var atual = prox[0], sem = atual ? atual.w : NS, gg = atual ? atual.g : NS * 3;
    if (!atual) { fim(root, d, W, g); }
    root.appendChild(el("div", "card", andamento(soma(W.filter(function (x) { return x.g === gg; })), "Etapa " + gg + " de " + NS * 3) + "<div style='height:12px'></div>" + andamento(soma(W.filter(function (x) { return x.w === sem; })), S.SEMANAS[sem - 1].nome) + "<div style='height:12px'></div>" + andamento(tot, volta(d) + "º ciclo completo (" + W.length + "h)")));
    root.appendChild(escolheDia(d));
    root.appendChild(el("div", "tiles", tile(fh.length + " de " + meta, "questões hoje") + tile(ih.ac === null ? "–" : pct(ih.ac), "acerto de hoje") + tile(g.ac === null ? "–" : pct(g.ac), "acerto no ciclo") + tile(g.n ? n0(g.c - g.e) : "–", "nota líquida (certas menos erradas)")));
    if (atual) {
      var falta = Math.max(0, meta - fh.length), lista = [], q = falta;
      prox.forEach(function (x) { if (q > 0) { lista.push(x); q -= x.tot - x.f; } });
      if (!lista.length) root.appendChild(el("div", "card", "<b class='ok-t'>Meta de hoje cumprida.</b> Se ainda tiver fôlego, o próximo é o bloco " + atual.num + ": <a href='#bloco/" + atual.key + "'>" + nomeFat(atual.b) + "</a>."));
      else {
        h2(root, "Blocos de hoje", "Cada bloco tem 1 hora e 40 questões. Se não der para terminar, pare: ele continua de onde você parou.");
        var tb = el("table", "grid"); lista.forEach(function (x, i) { tb.appendChild(el("tr", i ? "" : "vez", "<td>" + x.num + "</td><td><a href='#bloco/" + x.key + "'><b>" + nomeFat(x.b) + "</b></a><br><small>" + temasDe(PL[x.key]) + "<br>Semana " + x.w + ", etapa " + x.g + " · " + (x.f ? x.f + " de " + x.tot + " feitas" : x.tot + " questões") + "</small></td><td style='text-align:right'><a class='btn" + (i ? "" : " pri") + "' style='text-decoration:none;display:inline-block' href='#bloco/" + x.key + "'>" + (x.f ? "Continuar" : "Começar") + "</a></td>")); });
        var c = el("div", "card"); c.appendChild(tb); root.appendChild(c);
      }
      root.appendChild(el("p", "sub", prazo(d, tot, T)));
    }
    var al = alertas(d, R, W); if (al.length) root.appendChild(el("div", "card rota", "<b>Correção de rota</b><ul>" + al.slice(0, 3).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul><a href='#rota'>Ver a rota completa</a>"));
  }
  function prazo(d, tot, T) {
    var fal = tot.ht - tot.h, dias = Math.max(1, Math.ceil(fal / T.h - 0.001)), hj = R0(d) ? 1 : 0;
    function fimEm(n) { var f = maisDias(hoje(), n - 1 + hj); return br(f) + "/" + f.slice(0, 4); }
    return "Faltam " + n1(fal) + "h. Com " + T.h + "h por dia, são " + dias + (dias === 1 ? " dia" : " dias") + " de estudo: você termina em " + fimEm(dias) + " sem folga, ou em " + fimEm(dias + Math.floor((dias - 1) / 6)) + " com um dia livre por semana.";
  }
  /* a meta de hoje já foi cumprida? então a conta começa amanhã */
  function R0(d) { return respostas(d).filter(function (x) { return dia(x.t) === hoje(); }).length >= tam(d).h * S.Q_HORA; }
  function fim(root, d, W, g) {
    var c = el("div", "card", "<h2 style='margin-top:0' class='ok-t'>" + volta(d) + "º ciclo concluído</h2><p>Foram " + n0(g.n) + " questões, com " + (g.ac === null ? "–" : pct(g.ac)) + " de acerto. Você pode começar o próximo ciclo: os erros e as questões vistas há mais tempo voltam primeiro, e o histórico fica guardado.</p><button class='btn pri'>Começar o próximo ciclo</button>");
    c.querySelector("button").onclick = function () { muda(function (dd) { dd.cfg.volta = volta(dd) + 1; }); desenha(true); }; root.appendChild(c);
  }
  /* temas da hora, com a parte de cada um e o endereço no TEC */
  function temasDe(p) { return p.map(function (x) { return x.k === "REV" ? "Só o que você errou" : x.t.map(function (t) { return A[t[0]].nome; }).join("; "); }).filter(Boolean).join("; ") || "Volta de erros e questões já vistas"; }
  function guiaTemas(p) {
    var ts = [].concat.apply([], p.map(function (x) { return x.t; })), rev = p.reduce(function (s, x) { return s + x.rev; }, 0); if (!ts.length) return null;
    return el("details", "card", "<summary>Temas desta hora e onde estão no TEC</summary><ul class='tec-l'>" + ts.map(function (t) { var a = A[t[0]], f = faltaMeta(a); return "<li><b>" + a.nome + "</b>: " + t[1] + (t[1] === 1 ? " questão" : " questões") + " aqui, " + n0(a.n) + " no TEC.<br><small>" + a.tec.map(linkA).join(" · ") + "</small>" + (f ? "<br><small>A estimativa pede " + a.meta + " e a página tem " + POR[a.id].length + ". Se quiser as outras " + f + " inéditas, faça no TEC e anote no fim do bloco.</small>" : "") + "</li>"; }).join("") + "</ul>" + (rev ? "<p class='small'>As outras " + rev + " são a volta dos erros e revisão da mesma disciplina.</p>" : ""));
  }
  /* ---------- bloco ---------- */
  function abaBloco(root, d, R, W, key) {
    var b = W.filter(function (x) { return x.key === key; })[0]; if (!b) { root.appendChild(el("p", "card", "Este bloco não existe neste ciclo. <a href='#hoje'>Voltar para hoje</a>")); return; }
    var ids = monta(d, R, key), tot = ids.length, pl = el("div", "placar"), fimB = el("div");
    root.appendChild(el("p", "small", "<a href='#hoje'>← Hoje</a> · <a href='#ciclo'>Semanas</a>"));
    root.appendChild(el("h2", null, "Bloco " + b.num + ": " + nomeFat(b.b))); root.appendChild(el("p", "sub", S.SEMANAS[b.w - 1].nome + ", etapa " + b.g + ". " + tot + " questões, 1 hora, um minuto e meio por questão. O comentário abre assim que você responde."));
    var guia = guiaTemas(plano(d, R)[key]); if (guia) root.appendChild(guia);
    root.appendChild(pl);
    function atualiza() {
      var dd = S.load(), rr = respostas(dd).filter(function (x) { return x.b === key; }), z = indice(rr), pr = null;
      for (var i = 1; i <= tot && !pr; i++) if (!dd.r[key + "|" + i]) pr = i;
      pl.innerHTML = "<span>Feitas <b>" + z.n + "/" + tot + "</b></span><span class='ok-t'>Certas <b>" + z.c + "</b></span><span class='er-t'>Erradas <b>" + z.e + "</b></span><span>Acerto <b>" + (z.ac === null ? "–" : pct(z.ac)) + "</b></span>";
      fimB.innerHTML = "";
      if (!pr) {
        botaoProxima();
        var W2 = semana(dd, respostas(dd)), px = W2.filter(function (x) { return !x.ok; })[0], por = {};
        rr.forEach(function (x) { if (!x.ok) por[x.Q.a] = (por[x.Q.a] || 0) + 1; });
        var err = Object.keys(por).sort(function (x, y) { return por[y] - por[x]; }).slice(0, 4);
        fimB.appendChild(el("div", "card", "<b>Bloco " + b.num + " concluído: " + (z.ac === null ? "sem respostas valendo" : pct(z.ac) + " de acerto") + ".</b>" + (err.length ? "<p>Onde você mais errou:</p><ul>" + err.map(function (k) { return "<li>" + A[k].nome + " (" + por[k] + "). " + linkQC(A[k], "Treinar no TEC") + "</li>"; }).join("") + "</ul><p class='small'>" + (px ? "As questões erradas voltam nos próximos blocos desta disciplina." : "As questões erradas voltam no próximo ciclo.") + "</p>" : "<p>Nenhum erro.</p>") + (px ? "<a class='btn pri' style='text-decoration:none' href='#bloco/" + px.key + "'>Próximo: " + curtoFat(px.b) + "</a>" : "<a href='#hoje'>Ver o resultado do ciclo</a>")));
        anota(fimB, b);
      }
    }
    var cor = null;
    ids.forEach(function (id, i) {
      var dis = QS[id].a.split(".")[0];
      if (b.b.slice(0, 3) !== "REV" && dis !== cor && b.b.split(" ")[0] !== b.b.split(" ")[1]) { cor = dis; root.appendChild(el("h3", null, D[dis].nome)); }
      root.appendChild(questao(key, i + 1, tot, ids, atualiza));
    });
    root.appendChild(fimB); atualiza();
  }
  /* questões feitas no site */
  function anota(root, b) {
    var ds = b ? b.b.split(" ").filter(function (x, i, l) { return D[x].as.length && l.indexOf(x) === i; }) : Object.keys(D).filter(function (k) { return D[k].as.length; }); if (!ds.length) ds = Object.keys(D).filter(function (k) { return D[k].as.length; });
    var c = el("details", "card", "<summary>Anotar questões que fiz no TEC</summary><p class='sub' style='margin-top:8px'>Entram no seu índice de acerto e na correção da rota.</p><div class='row'><select class='num-in' aria-label='Tema'>" + ds.map(function (k) { return "<optgroup label='" + D[k].nome + "'>" + D[k].as.map(function (a) { return "<option value='" + a.id + "'>" + a.nome + "</option>"; }).join("") + "</optgroup>"; }).join("") + "</select><label>Fiz <input class='num-in' type='number' min='1' data-q></label><label>Acertei <input class='num-in' type='number' min='0' data-c></label><button class='btn pri'>Anotar</button></div><p class='small' aria-live='polite'></p>");
    c.dataset.ab = "anota";
    c.querySelector("button").onclick = function () {
      var q = Math.round(+c.querySelector("[data-q]").value), ce = Math.round(+c.querySelector("[data-c]").value), a = c.querySelector("select").value, m = c.querySelector("[aria-live]");
      if (!(q >= 1 && q <= 500 && ce >= 0 && ce <= q)) { m.textContent = "Confira os números: os acertos não podem passar do total."; return; }
      muda(function (dd) { dd.x[Date.now()] = { d: a.split(".")[0], a: a, q: q, c: ce, t: Date.now() }; }); m.textContent = "Anotado: " + ce + " certas em " + q + " de " + A[a].nome + "."; c.querySelector("[data-q]").value = c.querySelector("[data-c]").value = "";
    };
    root.appendChild(c);
  }

  /* ---------- aba Semanas ---------- */
  function abaCiclo(root, d, R, W) {
    var PL = plano(d, R), pr = W.filter(function (x) { return !x.ok; })[0];
    root.appendChild(el("div", "card", andamento(soma(W), volta(d) + "º ciclo completo (" + W.length + "h)") + "<p class='small'>São 4 semanas de 30 horas, com 3 etapas de 10 horas em cada uma. Todas as " + S.DISC.length + " disciplinas e todos os " + Object.keys(A).length + " temas entram. <a href='#estimativa'>Como cheguei a 4 semanas</a></p>"));
    S.SEMANAS.forEach(function (sm, i) {
      var ls = W.filter(function (x) { return x.w === i + 1; }), sw = soma(ls), dt = el("details", "sem", "<summary><b>" + sm.nome + "</b> <small>" + pct(sw.f / sw.t) + " feito · " + n0(sw.f) + " de " + n0(sw.t) + " questões</small></summary><p class='sub'>" + sm.txt + ".</p>" + andamento(sw, "Semana " + (i + 1)));
      dt.dataset.ab = "sem" + (i + 1); if (pr ? pr.w === i + 1 : i === NS - 1) dt.open = true;
      [1, 2, 3].forEach(function (c) {
        var l = ls.filter(function (x) { return x.c === c; }), z = indice([].concat.apply([], l.map(function (x) { return x.rs; }))), sc = soma(l);
        dt.appendChild(el("h3", null, "Etapa " + (i * 3 + c) + " <small>" + sc.b + " de 10 blocos" + (z.ac === null ? "" : " · " + pct(z.ac) + " de acerto") + "</small>"));
        dt.appendChild(el("div", "bls", l.map(function (x) { return "<a class='bl-i" + (x.ok ? " ok" : x === pr ? " vez" : "") + "' href='#bloco/" + x.key + "'><b>" + (x.ok ? "✔ " : "") + x.num + "</b>" + curtoFat(x.b) + "<small>" + (x.ok ? pct(x.ind.ac || 0) + " de acerto" : x.f ? x.f + " de " + x.tot : x === pr ? "É a vez" : "1h") + "</small></a>"; }).join("")));
        var dh = el("details", "card", "<summary>Temas, hora a hora</summary><div class='rolar'><table class='grid'><tr><th>Hora</th><th>Temas e questões novas de cada um</th></tr>" + l.map(function (x) { return "<tr><td>" + x.num + "</td><td><a href='#bloco/" + x.key + "'><b>" + nomeFat(x.b) + "</b></a><br><small>" + (PL[x.key].map(function (p) { return p.t.map(function (t) { return linkQC(A[t[0]], A[t[0]].nome) + " (" + t[1] + ")"; }).join("; "); }).filter(Boolean).join("; ") || (x.b.slice(0, 3) === "REV" ? "Só o que você errou" : "Volta de erros e revisão")) + "</small></td></tr>"; }).join("") + "</table></div><p class='small'>O nome do tema abre o assunto no TEC.</p>"); dh.dataset.ab = "h" + i + c; dt.appendChild(dh);
      });
      root.appendChild(dt);
    });
    root.appendChild(el("details", "card", "<summary>Como funciona o ciclo de estudos</summary><p>O 1º ciclo é uma passagem completa por todas as disciplinas. Você segue a ordem dos blocos, sem dia marcado para cada matéria. Se um dia falhar, nada atrasa: você continua do bloco em que parou.</p><p>A matéria que vale mais pontos aparece mais vezes. As matérias se alternam para não cansar. As questões erradas voltam nos blocos seguintes da mesma disciplina, e o último bloco de cada semana é só com os seus erros.</p><p>No começo de cada etapa, a página refaz a divisão: a matéria com menos de 70% de acerto ganha 20 questões, tiradas de uma que passou de 85% e que ainda tem horas para ver todos os seus temas.</p><p class='small'>Fontes sobre o método: <a href='https://www.aprovaconcursos.com.br/blog/ciclo-de-estudos-para-concursos/' target='_blank' rel='noopener'>Aprova Concursos</a> e <a href='https://blog.grancursosonline.com.br/?p=79534077' target='_blank' rel='noopener'>Gran Cursos</a>.</p>"));
  }

  /* ---------- aba Acertos ---------- */
  function abaAcertos(root, d, R, W) {
    var P = desempenho(d, R), g = indice(R), ext = Object.keys(d.x).reduce(function (s, k) { return s + d.x[k].q; }, 0);
    root.appendChild(el("div", "tiles", tile(n0(g.n + ext), "questões respondidas") + tile(g.ac === null ? "–" : pct(g.ac), "acerto geral no plano") + tile(n0(g.v), "em branco") + tile(n1(tempo(R)) + "h", "tempo respondendo (sem as pausas)")));
    if (!g.n && !ext) { root.appendChild(el("p", "card", "Os índices aparecem depois das primeiras respostas. <a href='#hoje'>Ir para o bloco de hoje</a>")); anota(root); return; }
    var ds = Object.keys(D).filter(function (k) { return P[k] && P[k].n; }).sort(function (x, y) { return P[x].ac - P[y].ac; });
    h2(root, "Acerto por disciplina", "Da mais fraca para a mais forte. A marca vertical é a meta de 85%.");
    root.appendChild(el("div", "card", trilhas(ds.map(function (k) { return { t: D[k].nome, ac: P[k].ac, n: P[k].n, c: P[k].c }; }))));
    h2(root, "Acerto por etapa", "É normal cair um pouco: as questões ficam mais difíceis.");
    var pc = []; semana(d, R).forEach(function (x) { (pc[x.g - 1] = pc[x.g - 1] || []).push.apply(pc[x.g - 1], x.rs); }); pc = pc.map(function (l, i) { var z = indice(l); return { t: "Etapa " + (i + 1) + " <small>semana " + (Math.floor(i / 3) + 1) + "</small>", ac: z.ac, n: z.c + z.e, c: z.c }; }).filter(function (x) { return x.n; });
    root.appendChild(el("div", "card", pc.length ? trilhas(pc) : "Ainda sem respostas neste ciclo."));
    var dd = {}; R.forEach(function (x) { var k = dia(x.t); (dd[k] = dd[k] || []).push(x); });
    h2(root, "Acerto por dia"); root.appendChild(el("div", "card", trilhas(Object.keys(dd).sort().slice(-14).map(function (k) { var z = indice(dd[k]); return { t: br(k), ac: z.ac || 0, n: z.c + z.e, c: z.c }; }).filter(function (x) { return x.n; }))));
    var vv = pendentes(R).length, rec = {}, rc = 0, rt = 0; R.forEach(function (x) { if (rec[x.Q.id] === false) { rt++; if (x.ok) rc++; } rec[x.Q.id] = x.ok; });
    h2(root, "Erros recuperados"); root.appendChild(el("div", "card", rt ? "Das questões erradas que voltaram, você acertou <b>" + rc + " de " + rt + "</b> (" + pct(rc / rt) + "). Ainda esperando a volta: <b>" + vv + "</b>." : "<b>" + vv + "</b> questões erradas ou em branco voltam nos próximos blocos."));
    var mt = {}; R.forEach(function (x) { if (!x.ok && x.m) mt[x.m] = (mt[x.m] || 0) + 1; }); var ml = MOTIVOS.filter(function (m) { return mt[m[0]]; }).sort(function (x, y) { return mt[y[0]] - mt[x[0]]; });
    h2(root, "Por que você erra"); root.appendChild(el("div", "card", ml.length ? barras(ml.map(function (m) { return { t: m[1], v: mt[m[0]], r: mt[m[0]] }; }), "erros") : "Marque o motivo no comentário da questão errada para ver aqui o que mais atrapalha."));
    var as = Object.keys(A).filter(function (k) { return P[k] && P[k].n; }).sort(function (x, y) { return P[x].ac - P[y].ac || P[y].n - P[x].n; }), tt = el("details", "card", "<summary>Tabela por tema</summary><div class='rolar'><table class='grid'><tr><th>Tema</th><th>Certas</th><th>Acerto</th><th>Situação</th></tr>" + as.map(function (k) { return "<tr><td>" + A[k].nome + "<br><small>" + A[k].disc.nome + "</small></td><td>" + P[k].c + " de " + P[k].n + "</td><td>" + pct(P[k].ac) + "</td><td>" + faixa(P[k].ac) + "</td></tr>"; }).join("") + "</table></div>"); tt.dataset.ab = "tema";
    root.appendChild(tt); anota(root);
  }

  /* ---------- aba Rota ---------- */
  function fracos(P) { return Object.keys(A).filter(function (k) { return P[k] && P[k].n >= 3 && P[k].ac < 0.7; }).sort(function (x, y) { return imp(A[y]) * (1 - P[y].ac) - imp(A[x]) * (1 - P[x].ac); }); }
  function imp(a) { return a.disc.pts * a.w / a.disc.as.reduce(function (s, x) { return s + x.w; }, 0); }
  function alertas(d, R, W) {
    var P = desempenho(d, R), l = [], rec = R.slice(-60), z = indice(rec);
    Object.keys(D).filter(function (k) { return D[k].pts && P[k] && P[k].n >= 10 && P[k].ac < 0.7; }).sort(function (x, y) { return D[y].pts * (1 - P[y].ac) - D[x].pts * (1 - P[x].ac); }).slice(0, 3).forEach(function (k) { l.push("<b>" + D[k].nome + "</b> está em " + pct(P[k].ac) + " e vale " + pct(D[k].pts / TOTPTS) + " da prova. " + ((W.filter(function (x) { return !x.ok; })[0] || { g: 12 }).g < 12 ? "Ela ganha espaço na próxima etapa, se houver outra acima de 85% para ceder." : "Os erros voltam nos blocos que faltam e no último da semana.")); });
    if (rec.length >= 40 && z.v / rec.length > 0.15) l.push("Você deixou " + pct(z.v / rec.length) + " em branco nas últimas questões. No treino, arrisque: errar aqui não custa pontos e mostra o que revisar.");
    if (z.n >= 40 && z.ac !== null && z.ac < 0.6) l.push("Seu acerto recente é de " + pct(z.ac) + ". Leia o comentário inteiro, mesmo das que acertou, antes de seguir. Se precisar, passe do tempo do bloco.");
    var mt = {}; R.forEach(function (x) { if (!x.ok && x.m) mt[x.m] = (mt[x.m] || 0) + 1; }); var top = Object.keys(mt).sort(function (x, y) { return mt[y] - mt[x]; })[0];
    if (top && mt[top] >= 5) l.push({ conteudo: "Seu erro mais comum é falta de conteúdo. Leia os conceitos do comentário e tente explicar cada um com suas palavras.", confusao: "Seu erro mais comum é confundir conceitos. Ao errar, escreva os dois conceitos lado a lado e a diferença entre eles.", leitura: "Seu erro mais comum é de leitura. Procure “sempre”, “apenas”, “salvo” e “não” antes de responder.", lei: "Seu erro mais comum é a letra da lei. Anote prazo, percentual e quem decide.", conta: "Seu erro mais comum é de conta. Refaça no papel e confira a ordem dos passos.", chute: "Você tem chutado bastante. Nas próximas, diga o motivo antes de marcar." }[top]);
    return l;
  }
  function abaRota(root, d, R, W) {
    var P = desempenho(d, R), al = alertas(d, R, W), fr = fracos(P);
    h2(root, "O que corrigir agora"); root.appendChild(el("div", "card rota", al.length ? "<ul>" + al.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : R.length < 40 ? "Os avisos aparecem depois do primeiro bloco completo." : "<b class='ok-t'>Rota certa.</b> Nenhuma disciplina com 10 ou mais respostas está abaixo de 70%."));
    h2(root, "Temas para reforçar", "Abaixo de 70%, com 3 ou mais respostas. Em cima, os que mais pesam na prova. Os erros deles voltam nos próximos blocos.");
    root.appendChild(el("div", "card", fr.length ? "<div class='rolar'><table class='grid'><tr><th>Tema</th><th>Acerto</th><th>Treinar mais</th></tr>" + fr.slice(0, 12).map(function (k) { return "<tr><td><b>" + A[k].nome + "</b><br><small>" + A[k].disc.nome + "</small></td><td>" + pct(P[k].ac) + "<br><small>" + P[k].c + " de " + P[k].n + "</small></td><td>" + linkQC(A[k], "TEC") + "</td></tr>"; }).join("") + "</table></div>" : "Nenhum tema nessa situação por enquanto."));
    h2(root, "Divisão das próximas etapas");
    var pz = W.filter(function (x) { return !x.ok; })[0], g0 = pz ? pz.g : 99, pxs = [g0, g0 + 1].filter(function (g) { return g > 1 && g <= NS * 3; });
    pxs.forEach(function (g) {
      var rd = (volta(d) - 1) * NS + Math.ceil(g / 3), c = (g - 1) % 3 + 1, fixo = d.c[rd + "." + c], r = rd + "." + c === proxEtapa(d) ? rota(d, R, rd, c) : { muds: [] };
      root.appendChild(el("div", "card", "<b>Etapa " + g + " · semana " + Math.ceil(g / 3) + "</b><p style='margin:6px 0 0'>" + (fixo ? "Já começou, e a divisão está fechada." : r.muds.length ? "Pelo seu acerto de agora: " + r.muds.map(function (m) { return "<b>" + D[m[2]].nome + "</b> (" + pct(m[3]) + ") ganha 20 questões de <b>" + D[m[0]].nome + "</b> (" + pct(m[1]) + ")"; }).join("; ") + ". A divisão fecha quando a etapa começar." : "Sem mudança por enquanto. A divisão se ajusta ao seu acerto até a etapa começar.") + "</p>"));
    });
    if (!pxs.length) root.appendChild(el("p", "card", "Você está na última etapa. Não há outra divisão para ajustar."));
    anota(root);
  }

  /* ---------- aba O que mais cai ---------- */
  var sel = "LT";
  function horasPor() { var h = {}; S.SEMANAS.forEach(function (C) { C.b.forEach(function (b) { b.split(" ").forEach(function (k) { h[k] = (h[k] || 0) + 0.5; }); }); }); return h; }
  function porPontos() { return Object.keys(D).filter(function (k) { return D[k].pts; }).sort(function (x, y) { return D[y].pts - D[x].pts || D[y].meta - D[x].meta; }); }
  function abaCai(root) {
    var ds = porPontos(), h = horasPor();
    root.appendChild(el("p", "card", "<a href='#estimativa'>Como a estimativa foi feita</a> · <a href='#tecqc'>Comparar com o QConcursos</a>"));
    h2(root, "Quais disciplinas são mais importantes", "Parte de cada disciplina nos pontos da prova de 2020 da SEFAZ-DF. A Prova 2 tinha peso 3 e vale " + pct(ds.filter(function (k) { return D[k].p2; }).reduce(function (s, k) { return s + D[k].pts; }, 0) / TOTPTS) + " do total.");
    root.appendChild(el("div", "card", barras(ds.map(function (k) { return { t: D[k].nome + (D[k].p2 ? " <span class='pill'>P2</span>" : ""), v: D[k].pts, r: n1(100 * D[k].pts / TOTPTS) + "%", x: " · " + n1(h[k]) + "h", dica: D[k].nome + ": " + D[k].itens + " itens, peso " + (D[k].p2 ? 3 : 1) }; })) + "<p class='small'>Ao lado, as horas de cada uma no 1º ciclo. Disciplina com muitos temas e poucos pontos recebe mais horas do que o peso pediria, porque nenhum tema fica de fora. Quatro horas são só dos seus erros.</p>"));
    h2(root, "Quais temas são mais cobrados", "Peso de cada tema dentro da disciplina, calculado com as questões que o TEC tem de cada assunto em " + S.LIDO + ".");
    var c = el("div", "card"), s = el("select", "num-in"); s.setAttribute("aria-label", "Disciplina"); s.innerHTML = ds.map(function (k) { return "<option value='" + k + "'" + (k === sel ? " selected" : "") + ">" + D[k].nome + "</option>"; }).join("");
    var cx = el("div"); c.appendChild(s); c.appendChild(cx); root.appendChild(c);
    function mostraDisc() {
      var o = D[sel], l = o.as.slice().sort(function (x, y) { return y.w - x.w; }), aj = l.filter(function (a) { return a.motivo; });
      cx.innerHTML = barras(l.map(function (a) { return { t: a.nome, v: a.w, r: n1(100 * a.w / o.w) + "%", x: " · " + n0(a.n) + " no TEC", dica: a.nome + ": meta de " + a.meta + " questões" }; })) +
        (sel === "LT" ? "<p class='small'>Nas leis do DF, o TEC tem poucas questões, porque só provas do DF as cobram. Por isso o peso também soma os itens de cada imposto na prova de 2020, e as leis federais, cobradas no Brasil todo, entram com peso menor.</p>" : "") +
        (aj.length ? "<p class='small'><b>Temas com nota:</b> " + aj.map(function (a) { return a.nome + " (" + (a.fator > 1 ? "peso maior: " : a.fator < 1 ? "peso menor: " : "") + a.motivo + ")"; }).join("; ") + ".</p>" : "") +
        "<h3>Assuntos do TEC em cada tema</h3><div class='rolar'><table class='grid'><tr><th>Tema e assuntos</th><th>No TEC</th><th>Meta</th><th>Aqui</th></tr>" + l.map(function (a) { return "<tr><td><b>" + a.nome + "</b><br><small>" + a.tec.map(function (x) { return linkA(x) + " (" + n0(x[1]) + ")"; }).join("; ") + "</small></td><td>" + n0(a.n) + "</td><td>" + a.meta + "</td><td>" + POR[a.id].length + "</td></tr>"; }).join("") + "</table></div><p class='small'>Meta: questões novas do tema neste ciclo. Aqui: questões comentadas que a página tem. O nome do assunto abre o TEC.</p>";
    }
    s.onchange = function () { sel = s.value; mostraDisc(); }; mostraDisc();
    root.appendChild(el("details", "card", "<summary>De onde vêm as questões e os números</summary><p>Os números vêm da página pública de matérias do TEC. Nenhuma questão, aula ou comentário de lá foi copiado, e nenhum caderno foi usado.</p><p>As questões daqui são as mesmas do Ciclo 30h e do QC 30h: itens escritos em 2026 no estilo Cebraspe e itens de provas de 2020 (SEFAZ-DF) e 2021 (SEFAZ-CE) reescritos e atualizados. As que você já respondeu nesses planos, neste aparelho, entram depois das outras.</p><p>O nível de 1 a 3 é estimado por regra automática. Quando o edital novo sair, os pesos precisam ser refeitos.</p>"));
  }

  /* ---------- aba Estimativa ---------- */
  function abaEstimativa(root) {
    var ds = porPontos(), h = horasPor(), as = {}, meta = 0, partes = 0, tem = 0;
    ds.forEach(function (k) { meta += D[k].meta; partes += Math.ceil(D[k].meta / S.INED); D[k].as.forEach(function (a) { tem += alvo(a); a.tec.forEach(function (x) { as[x[3]] = 1; }); }); });
    var hs = partes / 2 + NS;
    h2(root, "Quantas semanas o 1º ciclo pede", "Uma passagem completa por todas as disciplinas do concurso, calculada pela página de matérias do TEC.");
    root.appendChild(el("div", "tiles", tile(NS + " semanas", "de 30 horas, 120 no total") + tile(n1(hs) + "h", "mínimo calculado") + tile(n0(meta), "questões novas na meta") + tile(Object.keys(as).length, "assuntos do TEC em " + Object.keys(A).length + " temas")));
    root.appendChild(el("div", "card", "<b>A conta</b><ol><li><b>Matérias.</b> Li na página do TEC " + S.MATS_LIDAS + " matérias ligadas ao edital e usei " + Object.keys(S.MAT_TEC).length + ". Cada tema do plano aponta para os assuntos dele no TEC.</li><li><b>Peso do tema.</b> Uso a raiz quadrada do número de questões. Assim, um assunto com 100 vezes mais questões pesa 10 vezes mais, e não esmaga os outros. Exemplo: no TEC, Interpretação de Textos tem 84 mil questões e Colocação Pronominal tem 4 mil.</li><li><b>Meta de questões.</b> São " + n1(S.POR_PONTO) + " questões novas para cada ponto da disciplina na prova de 2020, divididas pelos pesos. Nenhum tema fica com menos de " + S.MINIMO + ".</li><li><b>Horas.</b> São 40 questões por hora. De cada 20, " + S.INED + " são novas e 5 são a volta dos erros. Some 1 hora por semana só de erros: dá " + n1(hs) + "h.</li><li><b>Semanas.</b> Em 3 semanas (90h) não cabe. Em " + NS + " (120h) cabe, e as " + n1(120 - hs) + "h que sobram vão para a Prova 2, que tem peso 3.</li></ol><p class='small'>Os números " + n1(S.POR_PONTO) + ", " + S.MINIMO + " e " + S.INED + " são escolhas minhas, não do TEC. O ritmo de 40 por hora é o mesmo dos seus outros planos.</p>"));
    h2(root, "Horas por disciplina");
    root.appendChild(el("div", "card", barras(ds.map(function (k) { return { t: D[k].nome, v: h[k], r: n1(h[k]) + "h", x: " · meta de " + D[k].meta }; }).sort(function (x, y) { return y.v - x.v; }))));
    h2(root, "De que matérias do TEC saiu cada disciplina");
    root.appendChild(el("div", "card", "<div class='rolar'><table class='grid'><tr><th>Disciplina</th><th>Matérias no TEC</th><th>Temas</th><th>Horas</th></tr>" + ds.map(function (k) { var u = {}; D[k].as.forEach(function (a) { a.tec.forEach(function (x) { var m = x[3].split("/")[0]; u[m] = (u[m] || 0) + x[1]; }); }); return "<tr><td><b>" + D[k].nome + "</b></td><td>" + Object.keys(u).sort(function (x, y) { return u[y] - u[x]; }).map(function (m) { return "<a href='" + S.SITE + m + "' target='_blank' rel='noopener'>" + S.MAT_TEC[m][0] + "</a> <small>(" + n0(u[m]) + " de " + n0(S.MAT_TEC[m][1]) + ")</small>"; }).join("<br>") + "</td><td>" + D[k].as.length + "</td><td>" + n1(h[k]) + "</td></tr>"; }).join("") + "</table></div><p class='small'>Entre parênteses: questões dos assuntos que caem no edital, sobre o total da matéria.</p>"));
    var fm = ds.map(function (k) { return [D[k].nome, D[k].as.reduce(function (s, a) { return s + faltaMeta(a); }, 0)]; }).filter(function (x) { return x[1]; }).sort(function (x, y) { return y[1] - x[1]; });
    if (fm.length) { h2(root, "Onde a página tem menos questões do que a meta"); root.appendChild(el("div", "card", "<p>A página cobre " + n0(tem) + " das " + n0(meta) + " questões novas da meta (" + pct(tem / meta) + "). Nas horas em que faltam inéditas, entram os seus erros e a revisão do que você viu há mais tempo. Fazer as outras no TEC é opcional: cada bloco mostra o assunto e quantas faltam.</p>" + barras(fm.map(function (x) { return { t: x[0], v: x[1], r: n0(x[1]) }; }), "questões"))); }
    if (S.FORA.length) { h2(root, "Itens do edital sem questões próprias aqui", "São partes pequenas do edital de 2020. Para elas, use o TEC."); root.appendChild(el("div", "card", "<ul>" + S.FORA.map(function (f) { return "<li><b>" + f[1] + "</b>: " + f[2].map(function (x) { return linkA(x) + " (" + n0(x[1]) + ")"; }).join("; ") + "</li>"; }).join("") + "</ul>")); }
    root.appendChild(el("details", "card", "<summary>Limites desta estimativa</summary><ul><li>A página de matérias soma questões de todas as bancas e de todos os anos. Ela não separa Cebraspe nem os últimos 5 anos.</li><li>O peso entre as disciplinas não sai do TEC, e sim da prova de 2020. O TEC tem 349 mil questões de Português e só algumas centenas sobre as leis tributárias do DF, mas a prova do DF vale o contrário.</li><li>Alguns assuntos do TEC servem a duas disciplinas, como Receita Pública em Direito Financeiro e em Contabilidade Pública.</li><li>O edital novo ainda não saiu. A Reforma Tributária entrou por ser provável, com peso menor.</li></ul>"));
  }

  /* ---------- aba TEC x QC: compara, dentro de cada disciplina, as questões do TEC com as do QConcursos ---------- */
  function comparaDisc(x) {
    var lt = x.id === "LT", l = [], sem = [];
    D[x.id].as.forEach(function (a) { var q = lt ? S.LT20[a.id.slice(3)] || 0 : a.qc, z = { a: a, tec: a.n, qc: q }; if (!a.n || !q) sem.push(z); else l.push(z); });
    function lugar(k) { l.forEach(function (z) { z["l" + k] = l.filter(function (o) { return o[k] > z[k]; }).length + 1; }); }
    function soma1(k) { return l.reduce(function (s, z) { return s + z[k]; }, 0) || 1; }
    lugar("tec"); lugar("qc");
    var topo = Math.max(1, Math.round(l.length / 3)), st = soma1("tec"), sq = soma1("qc");
    l.forEach(function (z) { z.pt = z.tec / st; z.pq = z.qc / sq; var t = z.ltec <= topo, q = z.lqc <= topo; z.g = t && q ? "dois" : t ? "tec" : q ? "qc" : "menos"; });
    l.sort(function (y, z) { return z.pt + z.pq - y.pt - y.pq; });
    return { d: D[x.id], lt: lt, l: l, sem: sem };
  }
  function barra(k, v, mx, nome) { return "<div class='f' title='" + nome + ": " + pct(v) + "'><i class='" + k + "' style='width:" + v / mx * 72 + "%'></i><span><b>" + (v && v < 0.01 ? "menos de 1%" : pct(v)) + "</b></span></div>"; }
  var selCmp = "DT";
  function abaTecQc(root) {
    var C = S.DISC.map(comparaDisc).filter(function (c) { return c.l.length > 2; }).sort(function (y, z) { return z.d.pts - y.d.pts; }), n = { dois: 0, tec: 0, qc: 0, menos: 0 };
    C.forEach(function (c) { c.l.forEach(function (z) { n[z.g]++; }); });
    function nomes(l) { return l.map(function (z) { return z.a.nome; }).join("; "); }
    function grupo(c, g) { return c.l.filter(function (z) { return z.g === g; }); }
    h2(root, "O que mais cai: TEC e QConcursos", "Um tema “cai muito” quando está no terço de cima da sua disciplina. Exemplo: em 12 temas, os 4 com mais questões.");
    root.appendChild(el("div", "tiles", tile(n.dois, "temas caem muito nos dois") + tile(n.tec, "só no TEC") + tile(n.qc, "só no QConcursos") + tile(n.menos, "caem menos nos dois")));
    h2(root, "Comece por estes: caem muito nos dois", "Da disciplina que vale mais pontos para a que vale menos.");
    function linhas(l) { return "<ul class='cmp'>" + l.map(function (c) { return "<li><b>" + c.d.nome + "</b><br>" + (nomes(grupo(c, "dois")) || "Nenhum tema em comum no topo") + ".</li>"; }).join("") + "</ul>"; }
    root.appendChild(el("div", "card", "<h3 style='margin-top:0'>Prova 2, peso 3</h3>" + linhas(C.filter(function (c) { return c.d.p2; })) + "<details data-ab='cmp1'><summary>Prova 1, peso 1</summary>" + linhas(C.filter(function (c) { return !c.d.p2; })) + "</details>"));
    h2(root, "Tema por tema", "Escolha a disciplina.");
    var c = el("div", "card"), s = el("select", "num-in"), cx = el("div"); s.setAttribute("aria-label", "Disciplina da comparação");
    s.innerHTML = C.map(function (z) { return "<option value='" + z.d.id + "'" + (z.d.id === selCmp ? " selected" : "") + ">" + z.d.nome + "</option>"; }).join("");
    c.appendChild(s); c.appendChild(cx); root.appendChild(c);
    var ROT = { dois: "Cai muito nos dois", tec: "Só no TEC", qc: "Só no QC" };
    function desenhaCmp() {
      var c = C.filter(function (z) { return z.d.id === selCmp; })[0], mx = Math.max.apply(null, c.l.map(function (z) { return Math.max(z.pt, z.pq); })), nq = c.lt ? "Prova de 2020" : "QConcursos";
      cx.innerHTML = (c.lt ? "<p class='sub' style='margin-top:10px'>O QConcursos quase não tem questões de tributos do DF. Nesta disciplina, a comparação é com os itens da prova de 2020. No TEC, as leis federais aparecem maiores porque são cobradas no Brasil todo.</p>" : "") +
        "<p class='leg'><span><i class='tec'></i>TEC</span><span><i class='qcb'></i>" + nq + "</span></p><p class='small'>Parte de cada tema no total da disciplina, em cada fonte.</p>" +
        "<div class='gr par'>" + c.l.map(function (z) { return "<div class='l'><div>" + z.a.nome + (z.g === "menos" ? "" : "<br><span class='pill" + (z.g === "dois" ? " ac" : "") + "'>" + (z.g === "qc" && c.lt ? "Só na prova de 2020" : ROT[z.g]) + "</span>") + "</div><div>" + barra("tec", z.pt, mx, "TEC") + barra("qcb", z.pq, mx, nq) + "</div></div>"; }).join("") + "</div>" +
        (c.sem.length ? "<p class='small'>Fora da comparação, por falta de contagem em uma das fontes: " + nomes(c.sem) + ".</p>" : "") +
        "<details data-ab='cmp2'><summary>Ver os números em tabela</summary><div class='rolar'><table class='grid'><tr><th>Tema</th><th>TEC</th><th>" + (c.lt ? "2020" : "QC") + "</th></tr>" + c.l.map(function (z) { return "<tr><td>" + z.a.nome + "</td><td>" + n0(z.tec) + "<br><small>" + z.ltec + "º</small></td><td>" + n0(z.qc) + "<br><small>" + z.lqc + "º</small></td></tr>"; }).join("") + "</table></div></details>";
      if (S.hl) S.hl.aplica();
    }
    s.onchange = function () { selCmp = s.value; desenhaCmp(); }; desenhaCmp();
    root.appendChild(el("details", "card", "<summary>Como ler esta comparação</summary><ul><li><b>TEC:</b> questões por assunto na página de matérias, lidas em " + S.LIDO + ". No QC 30h, a comparação usa os cadernos do TEC, por isso os números são outros.</li><li><b>QConcursos:</b> questões cadastradas por tema, lidas em 30/12/2026.</li><li>As duas fontes somam todas as bancas do país. A comparação usa a parte de cada tema na disciplina, e não a quantidade.</li><li>Alguns temas dividem a mesma contagem, e a posição deles é aproximada.</li></ul>"));
  }

  /* ---------- aba Edital: cada item do conteúdo programático de 2020 e o tema do plano que o cobre ---------- */
  function abaEdital(root, d, R, W) {
    var ds = S.DISC.map(function (x) { return x.id; }).sort(function (x, y) { return D[y].pts - D[x].pts; }), ni = 0, sem = 0, tm = {}, fez = {};
    R.forEach(function (x) { (fez[x.Q.a] = fez[x.Q.a] || {})[x.Q.id] = 1; });
    ds.forEach(function (k) { (S.EDITAL[k] || []).forEach(function (i) { ni++; if (!i.a.some(function (a) { return POR[a] && POR[a].length; })) sem++; i.a.forEach(function (a) { tm[a] = 1; }); }); });
    h2(root, "O edital de 2020 no seu plano", "O último edital da SEFAZ-DF para Auditor é o de 2019, com prova em 2020. O novo ainda não saiu.");
    root.appendChild(el("div", "tiles", tile(ds.filter(function (k) { return D[k].as.length; }).length + " de " + ds.length, "disciplinas cobertas") + tile(ni - sem + " de " + ni, "itens do edital com questões") + tile(n0(Object.keys(QS).length), "questões comentadas") + tile("120h", "no 1º ciclo")));
    root.appendChild(el("p", "sub", "A lista resume o conteúdo programático. <a href='" + S.EDITAL_URL + "' target='_blank' rel='noopener'>Abrir o edital oficial (PDF)</a>"));
    ds.forEach(function (k) {
      var l = S.EDITAL[k] || [], q = D[k].as.reduce(function (s, a) { return s + POR[a.id].length; }, 0), hh = horasPor()[k] || 0;
      var c = el("details", "card", "<summary><b>" + D[k].nome + "</b> <small>" + l.length + " itens · " + n0(q) + " questões</small></summary><p class='small'><b>" + n1(hh) + "h</b> no 1º ciclo. Vale " + n1(100 * D[k].pts / TOTPTS) + "% dos pontos.</p><div class='rolar'><table class='grid'><tr><th>Item do edital</th><th>Onde está no plano</th></tr>" + l.map(function (i) {
        return "<tr><td>" + i.t + (i.n ? "<br><small>" + i.n + ".</small>" : "") + "</td><td>" + i.a.filter(function (a) { return A[a]; }).map(function (a) { var f = Object.keys(fez[a] || {}).length; return linkQC(A[a], A[a].nome) + (a.split(".")[0] !== k ? " <small>(em " + A[a].disc.nome + ")</small>" : "") + "<br><small>" + POR[a].length + " questões aqui, " + n0(A[a].n) + " no TEC" + (f ? ", " + f + (f === 1 ? " feita" : " feitas") : "") + "</small>"; }).join("<br>") + "</td></tr>"; }).join("") + "</table></div>");
      c.dataset.ab = "ed" + k; root.appendChild(c);
    });
    root.appendChild(el("p", "small", "O nome do tema abre o assunto no TEC. A contagem é do tema inteiro, e não só do item. Fora do edital, o plano tem mais " + Object.keys(A).filter(function (k) { return !tm[k]; }).map(function (k) { return A[k].nome; }).join("; ") + ". Leis revogadas depois do edital foram trocadas pelas que estão em vigor."));
  }

  /* ---------- desenho ---------- */
  var ABAS = [["hoje", "Hoje", abaHoje], ["ciclo", "Semanas", abaCiclo], ["acertos", "Acertos", abaAcertos], ["rota", "Rota", abaRota], ["cai", "O que mais cai", abaCai], ["estimativa", "Estimativa", abaEstimativa], ["tecqc", "TEC x QC", abaTecQc], ["edital", "Edital", abaEdital]];
  function desenha(topo) {
    var app = document.getElementById("app"), d = S.load(), R = respostas(d), W = semana(d, R), y = window.scrollY, h = decodeURIComponent(location.hash.slice(1)).split("/"), at = ABAS.filter(function (x) { return x[0] === h[0]; })[0] || ABAS[0], ab = {}, anc = null;
    if (!topo) {
      app.querySelectorAll("details[data-ab]").forEach(function (x) { ab[x.dataset.ab] = x.open; });
      anc = [].filter.call(app.querySelectorAll("[data-q]"), function (x) { var b = x.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; })[0]; anc = anc && [anc.dataset.q, anc.getBoundingClientRect().top];
    }
    document.title = TITULO; app.innerHTML = "";
    app.appendChild(el("header", "top", "<div class='nav'><a href='../planos.html'>← Todos os planos</a></div>")); app.appendChild(el("h1", null, TITULO));
    app.appendChild(el("p", "sub", "SEFAZ-DF, Auditor. 1º ciclo de todas as disciplinas: 4 semanas de 30 horas, só questões comentadas, com a estimativa feita pela página de matérias do TEC."));
    app.appendChild(el("nav", "abas", ABAS.map(function (x) { return "<a href='#" + x[0] + "'" + (x === at && h[0] !== "bloco" ? " aria-current='page'" : "") + ">" + x[1] + "</a>"; }).join("")));
    var nv = app.querySelector(".abas"), at1 = nv.querySelector("[aria-current]"); if (at1) nv.scrollLeft = at1.offsetLeft - nv.offsetLeft - 40; /* no celular, mostra a aba aberta */
    if (h[0] === "bloco") abaBloco(app, d, R, W, h[1]); else at[2](app, d, R, W);
    app.querySelectorAll("details[data-ab]").forEach(function (x) { if (ab[x.dataset.ab]) x.open = true; });
    if (S.hl) S.hl.aplica();
    botaoProxima();
    if (topo) window.scrollTo(0, 0); else { var e = anc && [].filter.call(app.querySelectorAll("[data-q]"), function (x) { return x.dataset.q === anc[0]; })[0]; window.scrollTo(0, e ? window.scrollY + e.getBoundingClientRect().top - anc[1] : y); }
    if (levar) { levar = false; var liv = livreNaTela(true); if (liv) mostra(liv); }
  }
  /* ---------- botão "Próxima não resolvida", em todas as páginas ---------- */
  var levar = false;
  function mostra(c) {
    var pl = document.querySelector(".placar"), y = c.getBoundingClientRect().top - (pl ? pl.offsetHeight : 0) - 10;
    window.scrollBy(0, y); c.tabIndex = -1; c.focus({ preventScroll: true });
  }
  /* no bloco aberto: a primeira sem resposta abaixo da que está no alto da tela; se não houver, volta à primeira do bloco */
  function livreNaTela(doAlto) {
    var d = S.load(), pl = document.querySelector(".placar"), alto = (pl ? pl.offsetHeight : 0) + 20,
      l = [].filter.call(document.querySelectorAll("#app .q[data-q]"), function (c) { return !d.r[c.dataset.q]; });
    return (doAlto ? null : l.filter(function (c) { return c.getBoundingClientRect().top > alto; })[0]) || l[0];
  }
  function proxima() {
    var h = location.hash.slice(1).split("/"), c = h[0] === "bloco" ? livreNaTela() : null;
    if (c) { mostra(c); return; }
    var d = S.load(), W = semana(d, respostas(d)), i = W.map(function (x) { return x.key; }).indexOf(h[1]), f = W.filter(function (x) { return !x.ok; }), x = f.filter(function (z) { return z.num > i + 1; })[0] || f[0];
    if (x) { levar = true; location.hash = "bloco/" + x.key; }
  }
  function botaoProxima() {
    var b = document.getElementById("prox-btn"), d = S.load();
    if (!b) { b = el("button", "btn pri", "Próxima não resolvida ↓"); b.id = "prox-btn"; b.type = "button"; b.onclick = proxima; document.body.appendChild(b); }
    b.hidden = semana(d, respostas(d)).every(function (x) { return x.ok; });
  }

  window.addEventListener("hashchange", function () { desenha(true); });
  S.renderSemana = function () { desenha(); };
  S.renderSemana.guardaLugar = true; /* a nuvem não esvazia a página antes de redesenhar */
  S._tec = { semana: semana, plano: plano, alvo: alvo, faltaMeta: faltaMeta, POR: POR, monta: monta, respostas: respostas, rota: rota, QS: QS, A: A, D: D };
})();
