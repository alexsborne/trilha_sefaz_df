/* QC 30h: três ciclos completos, de 40 horas cada um, só questões, sem teoria. Cada ciclo passa por todas as disciplinas; a dificuldade sobe do 1 ao 3. Conteúdo e critérios em dados.js.
   Estado (localStorage S.KEY, sincronizado por nuvem.js):
     b["rodada.ciclo.bloco"] = {q:[ids],t}       lista de questões do bloco, congelada na primeira resposta
     r["rodada.ciclo.bloco|n"] = {q,r,t,m}       resposta dada (r: C, E ou "" em branco; m: motivo do erro)
     c["rodada.ciclo"] = ["LT LT",...]           blocos do ciclo, congelados quando ele começa (rota corrigida)
     x["hora"] = {d,a,q,c,t}                     questões feitas no site do QConcursos e anotadas aqui
     cfg = {tam,hc,hn,hf,volta,ini}
   Cada ciclo tem 4 etapas de 10 blocos. As 12 etapas da volta têm número g de 1 a 12.
   Na chave, "rodada.ciclo" guarda a etapa: rodada = 1 + (g - 1) / 3 inteiro, ciclo = resto + 1 (formato antigo, mantido para não perder respostas);
   rodadas 1 a 4 são a primeira volta pelos três ciclos, 5 a 8 a segunda, e assim por diante  */
(function () {
  "use strict";
  var S = window.SEFAZ, TITULO = "QC 30h", D = {}, A = {}, QS = {}, POR = {};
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
      var id = x.id + "." + f[0], t = S.T[id] || [0], a = { id: id, nome: f[1], disc: o, qc: t[0] || 0, slug: t[1] || null, ceb: t[2] || 0, i: o.as.length };
      a.w = x.id === "LT" ? (S.LT20[f[0]] || 0) + 0.6 + (f[0] === "reforma" ? 1.4 : 0) : Math.sqrt(a.qc || S.SEM[id] || 50);
      A[id] = a; o.as.push(a); POR[id] = [];
    });
  });
  D.REV = { id: "REV", nome: "Seus erros", as: [], pts: 0 };
  var TOTPTS = Object.keys(D).reduce(function (s, k) { return s + D[k].pts; }, 0);
  /* nível de 1 a 3, por regra automática: tamanho, contas, ressalvas e texto de apoio; relativo ao assunto */
  S.QUESTOES.forEach(function (Q) {
    if (!POR[Q.a] || Q.gab === "X" || Q.ops || QS[Q.id]) return;
    var x = Q.enun.replace(/<[^>]+>/g, "");
    Q.nota = x.length / 100 + Q.com.length / (/^qc/.test(Q.id) ? 1000 : 400) + Math.min(4, (x.match(/\d[\d.,]*/g) || []).length) * 0.25 + (Q.texto ? 0.5 : 0) + (/salvo|exceto|ainda que|desde que|independente|mesmo que|embora|caso |hipótese|considere|sempre|apenas|exclusivamente|somente/i.test(x) ? 0.5 : 0);
    Q.antiga = !!Q.reescrita; QS[Q.id] = Q; POR[Q.a].push(Q);
  });
  Object.keys(POR).forEach(function (k) { var l = POR[k].slice().sort(function (x, y) { return x.nota - y.nota; }); l.forEach(function (Q, i) { var p = i / l.length; Q.nivel = p < 0.4 ? 1 : p < 0.72 ? 2 : 3; }); });

  /* ---------- respostas e índices ---------- */
  var NE = 4, NS = S.CICLOS.length * NE / 3;
  function volta(d) { return d.cfg.volta || 1; }
  function voltaDe(key) { return Math.ceil(+key.split(".")[0] / NS); }
  /* etapa de 1 a 12 dentro da volta; ciclo de 1 a 3 */
  function geral(rd, c) { return ((rd - 1) % NS) * 3 + c; }
  function cicloDe(g) { return Math.ceil(g / NE); }
  function etapaDe(g) { return (g - 1) % NE + 1; }
  /* identifica volta e ciclo de um bloco, para contar o que cada tema já recebeu no ciclo */
  function qualCiclo(key) { var p = key.split("."); return voltaDe(key) + "/" + cicloDe(geral(+p[0], +p[1])); }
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
    var g = geral(rd, c), base = S.CICLOS[cicloDe(g) - 1].b.slice((etapaDe(g) - 1) * 10, etapaDe(g) * 10).map(function (x) { return x.split(" "); }), muds = [];
    if (rd > 1 || c > 1) {
      P = P || desempenho(d, R); var ganhou = {};
      for (var v = 0; v < 2; v++) {
        var fr = Object.keys(P).filter(function (k) { return D[k] && P[k].n >= 10 && P[k].ac < 0.7 && !ganhou[k]; }).sort(function (a, b) { return D[b].pts * (1 - P[b].ac) - D[a].pts * (1 - P[a].ac); })[0];
        if (!fr) break;
        var conta = {}; base.forEach(function (b) { b.forEach(function (k) { conta[k] = (conta[k] || 0) + 1; }); });
        var ft = Object.keys(conta).filter(function (k) { return D[k] && k !== "REV" && k !== fr && conta[k] >= 2 && P[k] && P[k].n >= 10 && P[k].ac >= 0.85; }).sort(function (a, b) { return P[b].ac - P[a].ac; })[0];
        if (!ft) break;
        for (var i = base.length - 1, feito = false; i >= 0 && !feito; i--) for (var j = 1; j >= 0 && !feito; j--) if (base[i][j] === ft) { base[i][j] = fr; feito = true; }
        ganhou[fr] = 1; muds.push([ft, P[ft].ac, fr, P[fr].ac]);
      }
    }
    return { b: base.map(function (x) { return x.join(" "); }), muds: muds };
  }
  function blocosDo(d, R, rd, c, P) { var g = d.c[rd + "." + c]; return g ? g : rota(d, R, rd, c, P).b; }

  /* ---------- questões de um bloco ---------- */
  function monta(d, R, key) {
    if (d.b[key]) return d.b[key].q.filter(function (i) { return QS[i]; });
    var p = key.split(".").map(Number), rd = p[0], c = p[1], fat = blocosDo(d, R, rd, c)[p[2] - 1].split(" "), usadas = {}, vistas = {}, serv = {}, fora = {}, P = desempenho(d, R), tec = {}, l = [], CI = cicloDe(geral(rd, c)), QC = qualCiclo(key);
    R.forEach(function (x) { vistas[x.Q.id] = (vistas[x.Q.id] || 0) + 1; if (qualCiclo(x.b) === QC) serv[x.Q.a] = (serv[x.Q.a] || 0) + 1; });
    Object.keys(d.b).forEach(function (k) { if (k !== key) d.b[k].q.forEach(function (i) { fora[i] = 1; if (qualCiclo(k) === QC && QS[i]) serv[QS[i].a] = Math.max(serv[QS[i].a] || 0, 1); }); });
    try { tec = (JSON.parse(localStorage.getItem("p30ciclo1")) || {}).pr || {}; } catch (e) {}
    function poe(Q) { usadas[Q.id] = 1; l.push(Q); }
    var err = pendentes(R).filter(function (x) { return x.b !== key; });
    function peso(a) { var z = P[a.id]; return a.w * (z && z.n >= 3 ? (z.ac < 0.7 ? 1.7 : z.ac >= 0.9 ? 0.6 : 1) : 1); }
    /* em cada tema, da mais fácil para a mais difícil. O ciclo 1 serve o nível 1, o ciclo 2 o nível 2 e o ciclo 3 o nível 3; o que sobrou de um ciclo abre o seguinte,
       e um nível acima só entra se a disciplina não tiver mais questões do nível do ciclo. Na segunda metade de cada fatia, têm vez os temas ainda não vistos no ciclo. */
    function livres(id, nv) { return POR[id].filter(function (Q) { return Q.nivel <= nv && !usadas[Q.id] && !vistas[Q.id] && !fora[Q.id]; }); }
    function custo(Q) { return Q.nivel * 10 + (tec[Q.id] ? 4 : 0) + (Q.antiga ? 2 : 0); }
    function enche(as, n) {
      var meio = n / 2, nv = CI;
      while (n > 0) {
        var m = null, mv = -1;
        as.forEach(function (a) { if (!livres(a.id, nv).length) return; var v = peso(a) / ((serv[a.id] || 0) + 1) + ((n <= meio || CI > 1) && !serv[a.id] ? 1e6 : 0); if (v > mv) { mv = v; m = a; } });
        if (!m) { if (nv < 3) { nv++; continue; } break; }
        poe(livres(m.id, nv).sort(function (x, y) { return custo(x) - custo(y) || x.nota - y.nota; })[0]);
        serv[m.id] = (serv[m.id] || 0) + 1; n--;
      }
      return n;
    }
    if (fat[0] === "REV") {
      err.sort(function (x, y) { return imp(A[y.Q.a]) - imp(A[x.Q.a]); }).slice(0, 40).forEach(function (x) { poe(x.Q); });
      var fr = Object.keys(D).filter(function (k) { return D[k].p2; }), nn = 40 - l.length; fr.forEach(function (k, i) { nn = nn > 0 ? nn - Math.ceil(nn / (fr.length - i)) + enche(D[k].as, Math.ceil(nn / (fr.length - i))) : 0; });
      /* sem erros e sem inéditas: completa com o que foi visto há mais tempo */
      R.forEach(function (x) { if (l.length < 40 && !usadas[x.Q.id]) poe(x.Q); });
    } else {
      /* a volta dos erros: até 4 por fatia no ciclo 1, da etapa 2 em diante, e até 6 depois, da mesma disciplina; se acabarem as inéditas, volta o que foi visto há mais tempo */
      var g = geral(rd, c), cota = rd === 1 && c === 1 ? 0 : g <= NE ? 4 : 6, ult = {};
      R.forEach(function (x) { ult[x.Q.id] = x.t; });
      /* fatias que cada disciplina ainda tem na volta, com esta: a cota de erros cede lugar quando as inéditas não caberiam nelas */
      var resta = {}, passou = false, z0 = rd - (rd - 1) % NS;
      for (var e = 1; e <= NS * 3; e++) blocosDo(d, R, z0 + Math.ceil(e / 3) - 1, (e - 1) % 3 + 1, P).forEach(function (b, i) { if (e === g && i === p[2] - 1) passou = true; if (passou) b.split(" ").forEach(function (k) { resta[k] = (resta[k] || 0) + 1; }); });
      function cotaDe(k) { var n = D[k].as.reduce(function (s, a) { return s + livres(a.id, 3).length; }, 0); return Math.max(0, Math.min(cota, Math.floor((resta[k] * S.FATIA - n) / resta[k]))); }
      fat.forEach(function (k) {
        var antes = l.length; err.filter(function (x) { return !usadas[x.Q.id] && x.Q.a.split(".")[0] === k; }).slice(0, cotaDe(k)).forEach(function (x) { poe(x.Q); });
        var falta = enche(D[k].as, S.FATIA - (l.length - antes));
        if (falta) R.filter(function (x) { return x.Q.a.split(".")[0] === k && !usadas[x.Q.id] && ult[x.Q.id] === x.t; }).sort(function (x, y) { return !!serv[x.Q.a] - !!serv[y.Q.a] || x.t - y.t; }).forEach(function (x) { if (falta > 0 && !usadas[x.Q.id]) { poe(x.Q); falta--; } });
      });
    }
    return l.sort(function (x, y) { return fat.indexOf(x.a.split(".")[0]) - fat.indexOf(y.a.split(".")[0]) || !!vistas[y.id] - !!vistas[x.id] || x.nivel - y.nivel || A[y.a].w - A[x.a].w || x.nota - y.nota; }).map(function (Q) { return Q.id; });
  }

  /* ---------- situação dos blocos ---------- */
  function nomeFat(b) { var f = b.split(" "); return f[0] === f[1] ? D[f[0]].nome : D[f[0]].nome + " + " + D[f[1]].nome; }
  function curto(k) { return { LT: "Leg. Tributária", AUD: "Auditoria", CG: "Contab. Geral", DT: "Dir. Tributário", CC: "Custos", DF: "Dir. Financeiro", PT: "Português", ECO: "Economia", MAT: "Matemática", CPU: "Contab. Pública", CEP: "Civil, Emp. e Penal", TI: "Tecnologia", DA: "Dir. Administrativo", DC: "Dir. Constitucional", AP: "Adm. Pública", REV: "Seus erros", CDF: "Conhec. do DF" }[k] || D[k].nome; }
  function curtoFat(b) { var f = b.split(" "); return f[0] === f[1] ? curto(f[0]) : curto(f[0]) + " + " + curto(f[1]); }
  /* os 120 blocos da volta: w = ciclo de 1 a 3, c = etapa no ciclo, g = etapa de 1 a 12, num = hora de 1 a 120 */
  function semana(d, R) {
    var l = [], por = {}, P = desempenho(d, R), z0 = (volta(d) - 1) * NS;
    R.forEach(function (x) { (por[x.b] = por[x.b] || []).push(x); });
    for (var g = 1; g <= NS * 3; g++) (function (g) {
      var rd = z0 + Math.ceil(g / 3), c = (g - 1) % 3 + 1;
      blocosDo(d, R, rd, c, P).forEach(function (b, i) {
        var key = rd + "." + c + "." + (i + 1), rs = por[key] || [], tot = d.b[key] ? d.b[key].q.length : S.Q_HORA;
        l.push({ key: key, w: cicloDe(g), c: etapaDe(g), g: g, n: i + 1, num: (g - 1) * 10 + i + 1, b: b, rs: rs, f: rs.length, tot: tot, ok: rs.length >= tot, ind: indice(rs) });
      });
    })(g);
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

  /* ---------- links do QConcursos ---------- */
  function urlQC(a) { var q = S.QCD[a.disc.id][0]; return a.disc.id === "LT" ? S.SITE + q : S.SITE + q + (a.slug ? "/" + a.slug : "") + S.FILTRO; }
  function linkQC(a, t) { return "<a href='" + urlQC(a) + "' target='_blank' rel='noopener'>" + t + "</a>"; }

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
    return h + "<p class='small'>" + linkQC(a, "Ver questões reais deste tema no QConcursos") + "</p>";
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
    var T = tam(d), fh = R.filter(function (x) { return dia(x.t) === hoje(); }), ih = indice(fh), meta = T.h * S.Q_HORA, tot = soma(W), prox = W.filter(function (x) { return !x.ok; }), g = indice([].concat.apply([], W.map(function (x) { return x.rs; })));
    var atual = prox[0], sem = atual ? atual.w : S.CICLOS.length, gg = atual ? atual.g : NS * 3;
    if (!atual) { fim(root, d, W, g); }
    root.appendChild(el("div", "card", andamento(soma(W.filter(function (x) { return x.g === gg; })), "Ciclo " + sem + ", etapa " + etapaDe(gg) + " de " + NE) + "<div style='height:12px'></div>" + andamento(soma(W.filter(function (x) { return x.w === sem; })), S.CICLOS[sem - 1].nome) + "<div style='height:12px'></div>" + andamento(tot, "Os três ciclos (" + W.length + "h)")));
    root.appendChild(escolheDia(d));
    root.appendChild(el("div", "tiles", tile(fh.length + " de " + meta, "questões hoje") + tile(ih.ac === null ? "–" : pct(ih.ac), "acerto de hoje") + tile(g.ac === null ? "–" : pct(g.ac), "acerto nos três ciclos") + tile(g.n ? n0(g.c - g.e) : "–", "nota líquida (certas menos erradas)")));
    if (atual) {
      var falta = Math.max(0, meta - fh.length), lista = [], q = falta;
      prox.forEach(function (x) { if (q > 0) { lista.push(x); q -= x.tot - x.f; } });
      if (!lista.length) root.appendChild(el("div", "card", "<b class='ok-t'>Meta de hoje cumprida.</b> Se ainda tiver fôlego, o próximo é o bloco " + atual.num + ": <a href='#bloco/" + atual.key + "'>" + nomeFat(atual.b) + "</a>."));
      else {
        h2(root, "Blocos de hoje", "Cada bloco tem 1 hora e 40 questões. Se não der para terminar, pare: ele continua de onde você parou.");
        var tb = el("table", "grid"); lista.forEach(function (x, i) { tb.appendChild(el("tr", i ? "" : "vez", "<td>" + x.num + "</td><td><a href='#bloco/" + x.key + "'><b>" + nomeFat(x.b) + "</b></a><br><small>" + "Ciclo " + x.w + ", etapa " + x.c + " · " + (x.f ? x.f + " de " + x.tot + " feitas" : x.tot + " questões") + "</small></td><td style='text-align:right'><a class='btn" + (i ? "" : " pri") + "' style='text-decoration:none;display:inline-block' href='#bloco/" + x.key + "'>" + (x.f ? "Continuar" : "Começar") + "</a></td>")); });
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
    var c = el("div", "card", "<h2 style='margin-top:0' class='ok-t'>Três ciclos concluídos</h2><p>Foram " + n0(g.n) + " questões, com " + (g.ac === null ? "–" : pct(g.ac)) + " de acerto. Você pode fazer outra volta: os erros e as questões vistas há mais tempo voltam primeiro, e o histórico fica guardado.</p><button class='btn pri'>Começar outra volta</button>");
    c.querySelector("button").onclick = function () { muda(function (dd) { dd.cfg.volta = volta(dd) + 1; }); desenha(true); }; root.appendChild(c);
  }
  /* ---------- bloco ---------- */
  function abaBloco(root, d, R, W, key) {
    var b = W.filter(function (x) { return x.key === key; })[0]; if (!b) { root.appendChild(el("p", "card", "Este bloco não existe nesta volta do ciclo. <a href='#hoje'>Voltar para hoje</a>")); return; }
    var ids = monta(d, R, key), tot = ids.length, pl = el("div", "placar"), fimB = el("div");
    root.appendChild(el("p", "small", "<a href='#hoje'>← Hoje</a> · <a href='#ciclo'>Ciclos</a>"));
    root.appendChild(el("h2", null, "Bloco " + b.num + ": " + nomeFat(b.b))); root.appendChild(el("p", "sub", S.CICLOS[b.w - 1].nome + ", etapa " + b.c + ". " + tot + " questões, 1 hora, um minuto e meio por questão. O comentário abre assim que você responde."));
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
        fimB.appendChild(el("div", "card", "<b>Bloco " + b.num + " concluído: " + (z.ac === null ? "sem respostas valendo" : pct(z.ac) + " de acerto") + ".</b>" + (err.length ? "<p>Onde você mais errou:</p><ul>" + err.map(function (k) { return "<li>" + A[k].nome + " (" + por[k] + "). " + linkQC(A[k], "Treinar no QConcursos") + "</li>"; }).join("") + "</ul><p class='small'>" + (px ? "As questões erradas voltam nas próximas etapas." : "As questões erradas voltam na próxima volta.") + "</p>" : "<p>Nenhum erro.</p>") + (px ? "<a class='btn pri' style='text-decoration:none' href='#bloco/" + px.key + "'>Próximo: " + curtoFat(px.b) + "</a>" : "<a href='#hoje'>Ver o resultado dos três ciclos</a>")));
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
    var c = el("details", "card", "<summary>Anotar questões que fiz no QConcursos</summary><p class='sub' style='margin-top:8px'>Entram no seu índice de acerto e na correção da rota.</p><div class='row'><select class='num-in' aria-label='Tema'>" + ds.map(function (k) { return "<optgroup label='" + D[k].nome + "'>" + D[k].as.map(function (a) { return "<option value='" + a.id + "'>" + a.nome + "</option>"; }).join("") + "</optgroup>"; }).join("") + "</select><label>Fiz <input class='num-in' type='number' min='1' data-q></label><label>Acertei <input class='num-in' type='number' min='0' data-c></label><button class='btn pri'>Anotar</button></div><p class='small' aria-live='polite'></p>");
    c.dataset.ab = "anota";
    c.querySelector("button").onclick = function () {
      var q = Math.round(+c.querySelector("[data-q]").value), ce = Math.round(+c.querySelector("[data-c]").value), a = c.querySelector("select").value, m = c.querySelector("[aria-live]");
      if (!(q >= 1 && q <= 500 && ce >= 0 && ce <= q)) { m.textContent = "Confira os números: os acertos não podem passar do total."; return; }
      muda(function (dd) { dd.x[Date.now()] = { d: a.split(".")[0], a: a, q: q, c: ce, t: Date.now() }; }); m.textContent = "Anotado: " + ce + " certas em " + q + " de " + A[a].nome + "."; c.querySelector("[data-q]").value = c.querySelector("[data-c]").value = "";
    };
    root.appendChild(c);
  }

  /* ---------- aba Ciclos ---------- */
  function abaCiclo(root, d, R, W) {
    var pr = W.filter(function (x) { return !x.ok; })[0];
    root.appendChild(el("div", "card", andamento(soma(W), "Os três ciclos (" + W.length + "h)") + "<p class='small'>São três ciclos completos de 40 horas. Cada um passa por todas as " + S.DISC.length + " disciplinas do edital de 2020, e todos os " + Object.keys(A).length + " temas entram no plano. A dificuldade sobe do ciclo 1 ao 3. <a href='#edital'>Ver a cobertura do edital</a></p>"));
    S.CICLOS.forEach(function (sm, i) {
      var ls = W.filter(function (x) { return x.w === i + 1; }), sw = soma(ls), dt = el("details", "sem", "<summary><b>" + sm.nome + "</b> <small>" + pct(sw.f / sw.t) + " feito · " + n0(sw.f) + " de " + n0(sw.t) + " questões</small></summary><p class='sub'>" + sm.txt + ".</p>" + andamento(sw, "Ciclo " + (i + 1))), hh = {};
      ls.forEach(function (x) { x.b.split(" ").forEach(function (k) { hh[k] = (hh[k] || 0) + 0.5; }); });
      dt.appendChild(el("p", "small", "<b>Horas por disciplina neste ciclo:</b> " + S.DISC.map(function (x) { return x.id; }).sort(function (x, y) { return (hh[y] || 0) - (hh[x] || 0); }).map(function (k) { return curto(k) + " " + n1(hh[k] || 0) + "h"; }).join(" · ") + " · Seus erros " + n1(hh.REV || 0) + "h."));
      dt.dataset.ab = "sem" + (i + 1); if (pr ? pr.w === i + 1 : i === S.CICLOS.length - 1) dt.open = true;
      for (var e = 1; e <= NE; e++) {
        var l = ls.filter(function (x) { return x.c === e; }), z = indice([].concat.apply([], l.map(function (x) { return x.rs; }))), sc = soma(l);
        dt.appendChild(el("h3", null, "Etapa " + e + " <small>" + sc.b + " de 10 blocos" + (z.ac === null ? "" : " · " + pct(z.ac) + " de acerto") + "</small>"));
        dt.appendChild(el("div", "bls", l.map(function (x) { return "<a class='bl-i" + (x.ok ? " ok" : x === pr ? " vez" : "") + "' href='#bloco/" + x.key + "'><b>" + (x.ok ? "✔ " : "") + x.num + "</b>" + curtoFat(x.b) + "<small>" + (x.ok ? pct(x.ind.ac || 0) + " de acerto" : x.f ? x.f + " de " + x.tot : x === pr ? "É a vez" : "1h") + "</small></a>"; }).join("")));
      }
      root.appendChild(dt);
    });
    root.appendChild(el("details", "card", "<summary>Como funciona o ciclo de estudos</summary><p>Você segue a ordem dos blocos, sem dia marcado para cada matéria. Se um dia falhar, nada atrasa: você continua do bloco em que parou.</p><p>A matéria que vale mais pontos aparece mais vezes. As matérias se alternam para não cansar. Cada ciclo tem 4 etapas de 10 horas. As questões erradas voltam a partir da etapa 2, e cada ciclo termina com um bloco só dos seus erros.</p><p>O ciclo 1 usa as questões mais fáceis de cada tema, o 2 usa as médias e o 3 as mais difíceis.</p><p>No começo de cada etapa, a página refaz a divisão: a matéria com menos de 70% de acerto ganha 20 questões, tiradas de uma que passou de 85%.</p><p class='small'>Fontes sobre o método: <a href='https://www.aprovaconcursos.com.br/blog/ciclo-de-estudos-para-concursos/' target='_blank' rel='noopener'>Aprova Concursos</a> e <a href='https://blog.grancursosonline.com.br/?p=79534077' target='_blank' rel='noopener'>Gran Cursos</a>.</p>"));
  }

  /* ---------- aba Acertos ---------- */
  function abaAcertos(root, d, R, W) {
    var P = desempenho(d, R), g = indice(R), ext = Object.keys(d.x).reduce(function (s, k) { return s + d.x[k].q; }, 0);
    root.appendChild(el("div", "tiles", tile(n0(g.n + ext), "questões respondidas") + tile(g.ac === null ? "–" : pct(g.ac), "acerto geral no plano") + tile(n0(g.v), "em branco") + tile(n1(tempo(R)) + "h", "tempo respondendo (sem as pausas)")));
    if (!g.n && !ext) { root.appendChild(el("p", "card", "Os índices aparecem depois das primeiras respostas. <a href='#hoje'>Ir para o bloco de hoje</a>")); anota(root); return; }
    var ds = Object.keys(D).filter(function (k) { return P[k] && P[k].n; }).sort(function (x, y) { return P[x].ac - P[y].ac; });
    h2(root, "Acerto por disciplina", "Da mais fraca para a mais forte. A marca vertical é a meta de 85%.");
    root.appendChild(el("div", "card", trilhas(ds.map(function (k) { return { t: D[k].nome, ac: P[k].ac, n: P[k].n, c: P[k].c }; }))));
    h2(root, "Acerto por ciclo", "É normal cair um pouco do ciclo 1 para o 3: as questões ficam mais difíceis.");
    var pc = []; semana(d, R).forEach(function (x) { (pc[x.g - 1] = pc[x.g - 1] || []).push.apply(pc[x.g - 1], x.rs); }); pc = pc.map(function (l, i) { var z = indice(l); return { t: "Ciclo " + cicloDe(i + 1) + " <small>etapa " + etapaDe(i + 1) + "</small>", ac: z.ac, n: z.c + z.e, c: z.c }; }).filter(function (x) { return x.n; });
    root.appendChild(el("div", "card", pc.length ? trilhas(pc) : "Ainda sem respostas nesta volta."));
    var dd = {}; R.forEach(function (x) { var k = dia(x.t); (dd[k] = dd[k] || []).push(x); });
    h2(root, "Acerto por dia"); root.appendChild(el("div", "card", trilhas(Object.keys(dd).sort().slice(-14).map(function (k) { var z = indice(dd[k]); return { t: br(k), ac: z.ac || 0, n: z.c + z.e, c: z.c }; }).filter(function (x) { return x.n; }))));
    var vv = pendentes(R).length, rec = {}, rc = 0, rt = 0; R.forEach(function (x) { if (rec[x.Q.id] === false) { rt++; if (x.ok) rc++; } rec[x.Q.id] = x.ok; });
    h2(root, "Erros recuperados"); root.appendChild(el("div", "card", rt ? "Das questões erradas que voltaram, você acertou <b>" + rc + " de " + rt + "</b> (" + pct(rc / rt) + "). Ainda esperando a volta: <b>" + vv + "</b>." : "<b>" + vv + "</b> questões erradas ou em branco voltam nas próximas etapas."));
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
    Object.keys(D).filter(function (k) { return D[k].pts && P[k] && P[k].n >= 10 && P[k].ac < 0.7; }).sort(function (x, y) { return D[y].pts * (1 - P[y].ac) - D[x].pts * (1 - P[x].ac); }).slice(0, 3).forEach(function (k) { l.push("<b>" + D[k].nome + "</b> está em " + pct(P[k].ac) + " e vale " + pct(D[k].pts / TOTPTS) + " da prova. " + ((W.filter(function (x) { return !x.ok; })[0] || { g: 12 }).g < 12 ? "Ela ganha espaço na próxima etapa, se houver outra acima de 85% para ceder." : "Os temas em que você mais erra aparecem mais nos blocos que faltam, e os erros voltam no último bloco.")); });
    if (rec.length >= 40 && z.v / rec.length > 0.15) l.push("Você deixou " + pct(z.v / rec.length) + " em branco nas últimas questões. No treino, arrisque: errar aqui não custa pontos e mostra o que revisar.");
    if (z.n >= 40 && z.ac !== null && z.ac < 0.6) l.push("Seu acerto recente é de " + pct(z.ac) + ". Leia o comentário inteiro, mesmo das que acertou, antes de seguir. Se precisar, passe do tempo do bloco.");
    var mt = {}; R.forEach(function (x) { if (!x.ok && x.m) mt[x.m] = (mt[x.m] || 0) + 1; }); var top = Object.keys(mt).sort(function (x, y) { return mt[y] - mt[x]; })[0];
    if (top && mt[top] >= 5) l.push({ conteudo: "Seu erro mais comum é falta de conteúdo. Leia os conceitos do comentário e tente explicar cada um com suas palavras.", confusao: "Seu erro mais comum é confundir conceitos. Ao errar, escreva os dois conceitos lado a lado e a diferença entre eles.", leitura: "Seu erro mais comum é de leitura. Procure “sempre”, “apenas”, “salvo” e “não” antes de responder.", lei: "Seu erro mais comum é a letra da lei. Anote prazo, percentual e quem decide.", conta: "Seu erro mais comum é de conta. Refaça no papel e confira a ordem dos passos.", chute: "Você tem chutado bastante. Nas próximas, diga o motivo antes de marcar." }[top]);
    return l;
  }
  function abaRota(root, d, R, W) {
    var P = desempenho(d, R), al = alertas(d, R, W), fr = fracos(P);
    h2(root, "O que corrigir agora"); root.appendChild(el("div", "card rota", al.length ? "<ul>" + al.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : R.length < 40 ? "Os avisos aparecem depois do primeiro bloco completo." : "<b class='ok-t'>Rota certa.</b> Nenhuma disciplina com 10 ou mais respostas está abaixo de 70%."));
    h2(root, "Temas para reforçar", "Abaixo de 70%, com 3 ou mais respostas. Em cima, os que mais pesam na prova. Eles aparecem mais nos próximos blocos.");
    root.appendChild(el("div", "card", fr.length ? "<div class='rolar'><table class='grid'><tr><th>Tema</th><th>Acerto</th><th>Treinar mais</th></tr>" + fr.slice(0, 12).map(function (k) { return "<tr><td><b>" + A[k].nome + "</b><br><small>" + A[k].disc.nome + "</small></td><td>" + pct(P[k].ac) + "<br><small>" + P[k].c + " de " + P[k].n + "</small></td><td>" + linkQC(A[k], "QConcursos") + "</td></tr>"; }).join("") + "</table></div>" : "Nenhum tema nessa situação por enquanto."));
    h2(root, "Divisão das próximas etapas");
    var pz = W.filter(function (x) { return !x.ok; })[0], g0 = pz ? pz.g : 99, pxs = [g0, g0 + 1, g0 + 2].filter(function (g) { return g > 1 && g <= NS * 3; });
    pxs.forEach(function (g) {
      var rd = (volta(d) - 1) * NS + Math.ceil(g / 3), c = (g - 1) % 3 + 1, fixo = d.c[rd + "." + c], r = rota(d, R, rd, c);
      root.appendChild(el("div", "card", "<b>Ciclo " + cicloDe(g) + ", etapa " + etapaDe(g) + "</b><p style='margin:6px 0 0'>" + (fixo ? "Já começou, e a divisão está fechada." : r.muds.length ? "Pelo seu acerto de agora: " + r.muds.map(function (m) { return "<b>" + D[m[2]].nome + "</b> (" + pct(m[3]) + ") ganha 20 questões de <b>" + D[m[0]].nome + "</b> (" + pct(m[1]) + ")"; }).join("; ") + ". A divisão fecha quando a etapa começar." : "Sem mudança por enquanto. A divisão se ajusta ao seu acerto até a etapa começar.") + "</p>"));
    });
    if (!pxs.length) root.appendChild(el("p", "card", "Você está na última etapa. Não há outra divisão para ajustar."));
    anota(root);
  }

  /* ---------- aba O que mais cai ---------- */
  var sel = "LT";
  function abaCai(root) {
    var ds = Object.keys(D).filter(function (k) { return D[k].pts; }).sort(function (x, y) { return D[y].pts - D[x].pts; }), h = {};
    S.CICLOS.forEach(function (C) { C.b.forEach(function (b) { b.split(" ").forEach(function (k) { h[k] = (h[k] || 0) + 0.5; }); }); });
    root.appendChild(el("p", "card", "<a href='#tecqc'>Comparar com o que mais cai no TEC</a>"));
    h2(root, "Quais disciplinas são mais importantes", "Parte de cada disciplina nos pontos da prova de 2020 da SEFAZ-DF. A Prova 2 tinha peso 3 e vale " + pct(ds.filter(function (k) { return D[k].p2; }).reduce(function (s, k) { return s + D[k].pts; }, 0) / TOTPTS) + " do total.");
    root.appendChild(el("div", "card", barras(ds.map(function (k) { return { t: D[k].nome + (D[k].p2 ? " <span class='pill'>P2</span>" : ""), v: D[k].pts, r: n1(100 * D[k].pts / TOTPTS) + "%", x: h[k] ? " · " + n1(h[k]) + "h" : "", dica: D[k].nome + ": " + D[k].itens + " itens, peso " + (D[k].p2 ? 3 : 1) }; })) + "<p class='small'>Ao lado, as horas de cada uma nos três ciclos, que somam 120 horas. A divisão não é igual ao peso porque todas as questões de cada matéria precisam caber. Quatro horas são só dos seus erros.</p>"));
    h2(root, "Quais temas são mais cobrados", "Questões cadastradas no QConcursos em " + S.LIDO + ".");
    var c = el("div", "card"), s = el("select", "num-in"); s.setAttribute("aria-label", "Disciplina"); s.innerHTML = ds.map(function (k) { return "<option value='" + k + "'" + (k === sel ? " selected" : "") + ">" + D[k].nome + "</option>"; }).join("");
    var cx = el("div"); c.appendChild(s); c.appendChild(cx); root.appendChild(c);
    function mostra() {
      var o = D[sel], lt = sel === "LT", l = o.as.slice().sort(function (x, y) { return lt ? y.w - x.w : y.qc - x.qc; }), com = l.filter(function (a) { return lt ? S.LT20[a.id.slice(3)] : a.qc; }), sem = l.filter(function (a) { return com.indexOf(a) < 0; }), ceb = l.filter(function (a) { return a.ceb; });
      cx.innerHTML = (lt ? "<p class='sub' style='margin-top:10px'>O QConcursos tem poucas questões de tributos do DF: 18 do Código Tributário, 14 do processo fiscal e 5 do ITBI, por exemplo. Aqui a ordem vem dos itens da prova de 2020.</p>" : "<h3>Todas as bancas</h3>") +
        (com.length ? barras(com.map(function (a) { return { t: linkQC(a, a.nome), v: lt ? S.LT20[a.id.slice(3)] : a.qc, r: lt ? S.LT20[a.id.slice(3)] : n0(a.qc), dica: a.nome }; }), lt ? "itens" : "questões") : "<p class='sub' style='margin-top:10px'>O site não tem um tema próprio para esta disciplina.</p>") +
        (sem.length ? "<p class='small'>" + (lt ? "Sem item em 2020, mas no plano: " : "Sem contagem própria no site: ") + sem.map(function (a) { return a.nome; }).join("; ") + ".</p>" : "") +
        (ceb.length ? "<h3>Só Cebraspe, de 2022 a 2026</h3>" + barras(ceb.sort(function (x, y) { return y.ceb - x.ceb; }).map(function (a) { return { t: a.nome, v: a.ceb, r: n0(a.ceb), dica: a.nome }; }), "questões") + "<p class='small'>Mostra só os temas que consultei com esse filtro.</p>" : "") +
        "<p class='small'>Temas parecidos podem dividir a mesma contagem, e o mesmo item do site pode estar em mais de um tema. Use para comparar temas dentro da disciplina, e não disciplinas entre si.</p>";
    }
    s.onchange = function () { sel = s.value; mostra(); }; mostra();
    root.appendChild(el("details", "card", "<summary>De onde vêm as questões e os números</summary><p>As questões daqui não são cópias do QConcursos. São itens escritos em 2026 no estilo Cebraspe e itens das provas de 2020 (SEFAZ-DF) e 2021 (SEFAZ-CE) reescritos e atualizados, que entram por último. O QConcursos serviu para saber quais temas são mais cobrados.</p><p>Os links abrem as questões reais do site, já com filtro de Cebraspe e de 2022 a 2026. Em alguns temas, o link abre a disciplina inteira.</p><p>O nível de 1 a 3 é estimado por regra automática. Quando o edital novo sair, os pesos precisam ser refeitos.</p>"));
  }

  /* ---------- aba TEC x QC: compara, dentro de cada disciplina, a contagem dos cadernos do TEC com o critério deste plano ---------- */
  function comparaDisc(x) {
    var lt = x.id === "LT", l = [], sem = [];
    x.fila.forEach(function (f) {
      var a = A[x.id + "." + f[0]], q = lt ? S.LT20[f[0]] || 0 : a.qc, z = { a: a, tec: f[2], qc: q };
      if (!f[2] || (!lt && !q)) sem.push(z); else l.push(z);
    });
    function lugar(k) { l.forEach(function (z) { z["l" + k] = l.filter(function (o) { return o[k] > z[k]; }).length + 1; }); }
    function soma1(k) { return l.reduce(function (s, z) { return s + z[k]; }, 0) || 1; }
    lugar("tec"); lugar("qc");
    var topo = Math.max(1, Math.round(l.length / 3)), st = soma1("tec"), sq = soma1("qc");
    l.forEach(function (z) { z.pt = z.tec / st; z.pq = z.qc / sq; var t = z.ltec <= topo, q = z.lqc <= topo; z.g = t && q ? "dois" : t ? "tec" : q ? "qc" : "menos"; });
    l.sort(function (y, z) { return z.pt + z.pq - y.pt - y.pq; });
    return { x: x, d: D[x.id], lt: lt, l: l, sem: sem, topo: topo, novos: (S.NOVOS[x.id] || []).map(function (f) { return A[x.id + "." + f[0]]; }) };
  }
  function barra(k, v, mx, nome) { return "<div class='f' title='" + nome + ": " + pct(v) + "'><i class='" + k + "' style='width:" + v / mx * 72 + "%'></i><span><b>" + (v && v < 0.01 ? "menos de 1%" : pct(v)) + "</b></span></div>"; }
  var selCmp = "LT";
  function abaTecQc(root) {
    var C = S.DISC.map(comparaDisc).filter(function (c) { return c.l.length > 2; }).sort(function (y, z) { return z.d.pts - y.d.pts; }), n = { dois: 0, tec: 0, qc: 0, menos: 0 };
    C.forEach(function (c) { c.l.forEach(function (z) { n[z.g]++; }); });
    function nomes(l) { return l.map(function (z) { return z.a.nome; }).join("; "); }
    function grupo(c, g) { return c.l.filter(function (z) { return z.g === g; }); }
    h2(root, "O que mais cai: TEC e QConcursos", "Um tema \u201ccai muito\u201d quando está no terço de cima da sua disciplina. Exemplo: em 12 temas, os 4 com mais questões.");
    root.appendChild(el("div", "tiles", tile(n.dois, "temas caem muito nos dois") + tile(n.tec, "só no plano do TEC") + tile(n.qc, "só no plano do QC") + tile(n.menos, "caem menos nos dois")));
    root.appendChild(el("p", "sub", "O peso das disciplinas é o mesmo nos dois planos: os pontos da prova de 2020. O que muda é a ordem dos temas dentro de cada uma."));
    h2(root, "Comece por estes: caem muito nos dois", "Da disciplina que vale mais pontos para a que vale menos.");
    function linhas(l) { return "<ul class='cmp'>" + l.map(function (c) { return "<li><b>" + c.d.nome + "</b><br>" + (nomes(grupo(c, "dois")) || "Nenhum tema em comum no topo") + ".</li>"; }).join("") + "</ul>"; }
    root.appendChild(el("div", "card", "<h3 style='margin-top:0'>Prova 2, peso 3</h3>" + linhas(C.filter(function (c) { return c.d.p2; })) + "<details data-ab='cmp1'><summary>Prova 1, peso 1</summary>" + linhas(C.filter(function (c) { return !c.d.p2; })) + "</details>"));
    /* TEC: parte de cada disciplina na 1ª volta da fila (70% peso na prova, 30% tamanho do conteúdo), como em plano30h-ciclo/app.js */
    var hq = {}, tq = 0, hc = {}, ptt = 0, bt = 0, H = S.DISC.map(function (x) {
      var b = x.fila.reduce(function (s, f) { var id = x.id + "." + f[0], cur = S.CURTOS.indexOf(id) >= 0; return s + (!cur ? f[3] : S.BASE.indexOf(id) >= 0 ? f[3] / 2 : 0); }, 0); ptt += D[x.id].pts; bt += b; return { d: D[x.id], b: b };
    });
    S.CICLOS.forEach(function (sm, i) { sm.b.forEach(function (b) { b.split(" ").forEach(function (k) { if (k !== "REV") { (hc[k] = hc[k] || [0, 0, 0])[i] += 0.5; hq[k] = (hq[k] || 0) + 0.5; tq += 0.5; } }); }); });
    H.forEach(function (x) { x.pt = 0.7 * x.d.pts / ptt + 0.3 * x.b / bt; x.pq = (hq[x.d.id] || 0) / tq; }); H.sort(function (y, z) { return z.d.pts - y.d.pts; });
    var mh = Math.max.apply(null, H.map(function (x) { return Math.max(x.pt, x.pq); }));
    h2(root, "Tempo por disciplina", "Que parte do estudo cada plano dá a cada disciplina. Embaixo do nome, o peso dela na prova de 2020 e as horas nos ciclos 1, 2 e 3 do QC 30h.");
    root.appendChild(el("div", "card", "<p class='leg'><span><i class='tec'></i>Plano do TEC, 1ª volta</span><span><i class='qcb'></i>QC 30h, os três ciclos</span></p><div class='gr par'>" + H.map(function (x) { return "<div class='l'><div>" + x.d.nome + "<br><small>" + n1(100 * x.d.pts / ptt) + "% da prova<br>QC: " + n1(hq[x.d.id] || 0) + "h (" + hc[x.d.id].map(n1).join(" + ") + ")</small></div><div>" + barra("tec", x.pt, mh, "TEC") + barra("qcb", x.pq, mh, "QC 30h") + "</div></div>"; }).join("") + "</div><p class='small'>No TEC, a conta é 70% pelo peso na prova e 30% pelo tamanho do conteúdo. No QC 30h, cada disciplina recebe o tempo que as suas questões pedem, e a sobra vai para a Prova 2.</p>"));
    h2(root, "Tema por tema", "Escolha a disciplina.");
    var c = el("div", "card"), s = el("select", "num-in"), cx = el("div"); s.setAttribute("aria-label", "Disciplina da comparação");
    s.innerHTML = C.map(function (z) { return "<option value='" + z.d.id + "'" + (z.d.id === selCmp ? " selected" : "") + ">" + z.d.nome + "</option>"; }).join("");
    c.appendChild(s); c.appendChild(cx); root.appendChild(c);
    var ROT = { dois: "Cai muito nos dois", tec: "Só no TEC", qc: "Só no QC", menos: "Cai menos" };
    function desenhaCmp() {
      var c = C.filter(function (z) { return z.d.id === selCmp; })[0], mx = Math.max.apply(null, c.l.map(function (z) { return Math.max(z.pt, z.pq); })), nq = c.lt ? "Prova de 2020" : "QConcursos", un = c.lt ? "itens" : "questões", dt = grupo(c, "tec"), dq = grupo(c, "qc");
      var em = c.lt ? "na prova de 2020" : "no QConcursos";
      function difs(l, tec) { return "<ul>" + l.map(function (z) { var t = z.ltec + "º no TEC", q = z.lqc + "º " + em; return "<li><b>" + z.a.nome + "</b>: " + (tec ? t + ", " + q : q + ", " + t) + ".</li>"; }).join("") + "</ul>"; }
      cx.innerHTML = (c.lt ? "<p class='sub' style='margin-top:10px'>O QConcursos tem poucas questões de tributos do DF. Por isso, nesta disciplina, o QC 30h segue os itens da prova de 2020, e a comparação é com eles.</p>" : "") +
        "<p class='leg'><span><i class='tec'></i>TEC</span><span><i class='qcb'></i>" + nq + "</span></p><p class='small'>Parte de cada tema no total da disciplina, em cada fonte.</p>" +
        "<div class='gr par'>" + c.l.map(function (z) { return "<div class='l'><div>" + z.a.nome + (z.g === "menos" ? "" : "<br><span class='pill" + (z.g === "dois" ? " ac" : "") + "'>" + (z.g === "qc" && c.lt ? "Só na prova de 2020" : ROT[z.g]) + "</span>") + "</div><div>" + barra("tec", z.pt, mx, "TEC") + barra("qcb", z.pq, mx, nq) + "</div></div>"; }).join("") + "</div>" +
        (dt.length ? "<h3>Cai muito só no TEC</h3>" + difs(dt, true) : "") +
        (dq.length ? "<h3>Cai muito só " + em + "</h3>" + difs(dq) : "") +
        (!dt.length && !dq.length ? "<p><b>Os dois concordam:</b> os temas do topo são os mesmos.</p>" : "") +
        (c.novos.length ? "<h3>Temas que só o QC 30h separa</h3><p>O plano do TEC não tem assunto próprio para eles: " + c.novos.map(function (a) { return a.nome + (a.qc ? " (" + n0(a.qc) + " questões no QConcursos)" : " (tirado do edital, sem contagem própria no site)"); }).join("; ") + ".</p>" : "") +
        (c.sem.length ? "<p class='small'>Fora da comparação, por falta de contagem em uma das fontes: " + nomes(c.sem) + ".</p>" : "") +
        "<details data-ab='cmp2'><summary>Ver os números em tabela</summary><div class='rolar'><table class='grid'><tr><th>Tema</th><th>TEC</th><th>" + (c.lt ? "2020" : "QC") + "</th><th>No QC 30h</th></tr>" + c.l.map(function (z) { return "<tr><td>" + z.a.nome + "</td><td>" + n0(z.tec) + "<br><small>" + z.ltec + "º</small></td><td>" + n0(z.qc) + "<br><small>" + z.lqc + "º</small></td><td>" + POR[z.a.id].length + "</td></tr>"; }).join("") + c.novos.concat(c.sem.map(function (z) { return z.a; })).map(function (a) { var z = c.sem.filter(function (y) { return y.a === a; })[0]; return "<tr><td>" + a.nome + "</td><td>" + (z && z.tec ? n0(z.tec) : "–") + "</td><td>" + (c.lt ? "–" : a.qc ? n0(a.qc) : "–") + "</td><td>" + POR[a.id].length + "</td></tr>"; }).join("") + "</table></div><p class='small'>TEC: questões do tema nos cadernos. No QC 30h: questões comentadas do tema nos três ciclos. " + nq + ": " + un + ". Temas empatados ficam com a mesma posição.</p></details>";
      if (S.hl) S.hl.aplica();
    }
    s.onchange = function () { selCmp = s.value; desenhaCmp(); }; desenhaCmp();
    root.appendChild(el("details", "card", "<summary>Como ler esta comparação</summary><ul><li><b>TEC:</b> questões por assunto nos cadernos da SEFAZ-DF de 2020, lidas em 22/12/2026. Os cadernos têm um limite perto de 1.000 questões.</li><li><b>QConcursos:</b> questões cadastradas por tema, de todas as bancas do país, lidas em " + S.LIDO + ".</li><li>Os totais são muito diferentes. Por isso a comparação usa a parte de cada tema na disciplina, e não a quantidade.</li><li>Alguns temas dividem a mesma contagem no QConcursos, como estoques e operações com mercadorias. A posição deles é aproximada.</li><li>Nenhuma das duas fontes é o edital novo. Quando ele sair, vale o edital.</li><li><b>Conhecimentos sobre o DF</b> está no tempo por disciplina, mas não na comparação de temas: não tenho a contagem dela no QConcursos.</li></ul>"));
  }

  /* ---------- aba Edital: cada item do conteúdo programático de 2020 e o tema do plano que o cobre ---------- */
  function abaEdital(root, d, R, W) {
    var ds = S.DISC.map(function (x) { return x.id; }).sort(function (x, y) { return D[y].pts - D[x].pts; }), ni = 0, sem = 0, tm = {}, fez = {};
    R.forEach(function (x) { (fez[x.Q.a] = fez[x.Q.a] || {})[x.Q.id] = 1; });
    ds.forEach(function (k) { (S.EDITAL[k] || []).forEach(function (i) { ni++; if (!i.a.some(function (a) { return POR[a] && POR[a].length; })) sem++; i.a.forEach(function (a) { tm[a] = 1; }); }); });
    h2(root, "O edital de 2020 no seu plano", "O último edital da SEFAZ-DF para Auditor é o de 2019, com prova em 2020. O novo ainda não saiu.");
    root.appendChild(el("div", "tiles", tile(ds.filter(function (k) { return D[k].as.length; }).length + " de " + ds.length, "disciplinas cobertas") + tile(ni - sem + " de " + ni, "itens do edital com questões") + tile(n0(Object.keys(QS).length), "questões comentadas") + tile(S.CICLOS.length, "ciclos com todas as disciplinas")));
    root.appendChild(el("p", "sub", "A lista resume o conteúdo programático. <a href='" + S.EDITAL_URL + "' target='_blank' rel='noopener'>Abrir o edital oficial (PDF)</a>"));
    ds.forEach(function (k) {
      var l = S.EDITAL[k] || [], q = D[k].as.reduce(function (s, a) { return s + POR[a.id].length; }, 0), hh = S.CICLOS.map(function (c) { return c.b.join(" ").split(" ").filter(function (x) { return x === k; }).length / 2; });
      var c = el("details", "card", "<summary><b>" + D[k].nome + "</b> <small>" + l.length + " itens · " + n0(q) + " questões</small></summary><p class='small'>Horas no ciclo 1: <b>" + n1(hh[0]) + "</b>, no 2: <b>" + n1(hh[1]) + "</b>, no 3: <b>" + n1(hh[2]) + "</b>. Vale " + n1(100 * D[k].pts / TOTPTS) + "% dos pontos.</p><div class='rolar'><table class='grid'><tr><th>Item do edital</th><th>Onde está no plano</th></tr>" + l.map(function (i) {
        return "<tr><td>" + i.t + (i.n ? "<br><small>" + i.n + ".</small>" : "") + "</td><td>" + i.a.map(function (a) { var f = Object.keys(fez[a] || {}).length; return A[a].nome + (a.split(".")[0] !== k ? " <small>(em " + A[a].disc.nome + ")</small>" : "") + "<br><small>" + POR[a].length + " questões" + (f ? ", " + f + (f === 1 ? " feita" : " feitas") : "") + "</small>"; }).join("<br>") + "</td></tr>"; }).join("") + "</table></div>");
      c.dataset.ab = "ed" + k; root.appendChild(c);
    });
    root.appendChild(el("p", "small", "A contagem é do tema inteiro, e não só do item. Fora do edital, o plano tem mais " + Object.keys(A).filter(function (k) { return !tm[k]; }).map(function (k) { return A[k].nome; }).join("; ") + ". Leis revogadas depois do edital foram trocadas pelas que estão em vigor."));
  }

  /* ---------- desenho ---------- */
  /* ---------- análise da semana: página e relatório para o Claude ----------
     A semana vai de segunda a domingo. Nada é gravado: a conta sai das respostas. */
  function segunda(s) { return maisDias(s, -((new Date(s + "T12:00:00").getDay() + 6) % 7)); }
  function periodo(d, R, de, ate) {
    var o = { de: de, ate: ate, q: 0, c: 0, e: 0, v: 0, dias: {}, d: {}, a: {}, m: {} };
    function s(g, k, c, e) { var z = g[k] = g[k] || { c: 0, e: 0 }; z.c += c; z.e += e; }
    function poe(t, k, a, c, e) { o.q += c + e; o.c += c; o.e += e; o.dias[t] = 1; s(o.d, k, c, e); if (a) s(o.a, a, c, e); }
    R.forEach(function (x) { var t = dia(x.t); if (t < de || t > ate) return; if (x.r === "") { o.v++; o.q++; o.dias[t] = 1; return; } poe(t, x.Q.a.split(".")[0], x.Q.a, x.ok ? 1 : 0, x.ok ? 0 : 1); if (!x.ok) o.m[x.m || "sem"] = (o.m[x.m || "sem"] || 0) + 1; });
    Object.keys(d.x).forEach(function (k) { var z = d.x[k], t = dia(z.t || +k); if (t >= de && t <= ate && D[z.d]) poe(t, z.d, A[z.a] ? z.a : null, z.c, z.q - z.c); });
    o.nd = Object.keys(o.dias).length; o.ac = o.c + o.e ? o.c / (o.c + o.e) : null; return o;
  }
  function taxa(z) { return z && z.c + z.e ? z.c / (z.c + z.e) : null; }
  function txt(z) { return z ? z.c + "/" + (z.c + z.e) + " (" + pct(taxa(z)) + ")" : "-"; }
  function tresSemanas(d, R) { var m = segunda(hoje()); return { atual: periodo(d, R, m, hoje()), fech: periodo(d, R, maisDias(m, -7), maisDias(m, -1)), ant: periodo(d, R, maisDias(m, -14), maisDias(m, -8)) }; }
  function relatorio(d, R, W) {
    var s = tresSemanas(d, R), P = desempenho(d, R), T = [], tt = soma(W), px = W.filter(function (x) { return !x.ok; })[0], tm = tam(d);
    function linha(n, o) { T.push("- " + n + " (" + br(o.de) + " a " + br(o.ate) + "): " + o.q + " questões em " + o.nd + " dias, " + (o.ac === null ? "sem respostas" : o.c + " certas, " + o.e + " erradas, " + pct(o.ac) + " de acerto") + (o.v ? ", " + o.v + " em branco" : "")); }
    T.push("RELATÓRIO SEMANAL · " + TITULO, "Data: " + br(hoje()) + "/" + hoje().slice(0, 4) + " | Dia escolhido: " + tm.h + "h, " + tm.h * S.Q_HORA + " questões", "",
      "PEDIDO: avalie meus acertos e erros da semana. Diga o que subiu, o que precisa de mais questões e o que estudar primeiro nesta semana.", "",
      "ANDAMENTO: " + (px ? "ciclo " + px.w + ", etapa " + px.c + ", bloco " + px.num : "três ciclos concluídos") + " | " + tt.f + " de " + tt.t + " questões | " + tt.b + " de " + W.length + " blocos | erros a refazer: " + pendentes(R).length, "", "SEMANAS (segunda a domingo)");
    linha("Última semana fechada", s.fech); linha("Semana anterior a ela", s.ant); linha("Semana atual, até hoje", s.atual);
    T.push("", "DISCIPLINAS (parte da prova de 2020 | última semana fechada | semana anterior | semana atual | desde o início)");
    Object.keys(D).filter(function (k) { return P[k] && P[k].n; }).sort(function (x, y) { return D[y].pts - D[x].pts; }).forEach(function (k) { T.push("- " + D[k].nome + " | " + pct(D[k].pts / TOTPTS) + " | " + txt(s.fech.d[k]) + " | " + txt(s.ant.d[k]) + " | " + txt(s.atual.d[k]) + " | " + txt(P[k])); });
    var z = Object.keys(D).filter(function (k) { return D[k].as.length && !(P[k] && P[k].n); }); if (z.length) T.push("- Ainda sem respostas: " + z.map(function (k) { return D[k].nome; }).join(", "));
    T.push("", "DIFICULDADE (certas/respondidas desde o início)"); [1, 2, 3].forEach(function (n) { var i = indice(R.filter(function (x) { return x.Q.nivel === n; })); T.push("- Nível " + n + " | " + (i.ac === null ? "-" : txt(i))); });
    T.push("", "CICLOS"); S.CICLOS.forEach(function (c, i) { var l = W.filter(function (x) { return x.w === i + 1; }), sc = soma(l), x = indice([].concat.apply([], l.map(function (b) { return b.rs; }))); T.push("- " + c.nome + " | " + sc.f + " de " + sc.t + " questões | " + (x.ac === null ? "sem respostas" : pct(x.ac) + " de acerto")); });
    T.push("", "TEMAS COM ACERTO ABAIXO DE 70% (mínimo de 3 respostas; última semana fechada | desde o início)");
    var f = fracos(P); f.forEach(function (k) { T.push("- " + A[k].disc.nome + " > " + A[k].nome + " | " + txt(s.fech.a[k]) + " | " + txt(P[k])); }); if (!f.length) T.push("- nenhum");
    T.push("", "MOTIVOS DOS ERROS (última semana fechada | semana atual)"); MOTIVOS.concat([["sem", "Sem motivo marcado"]]).forEach(function (m) { if (s.fech.m[m[0]] || s.atual.m[m[0]]) T.push("- " + m[1] + " | " + (s.fech.m[m[0]] || 0) + " | " + (s.atual.m[m[0]] || 0)); });
    var al = alertas(d, R, W); T.push("", "AVISOS DA ABA ROTA"); al.forEach(function (x) { T.push("- " + x.replace(/<[^>]+>/g, "")); }); if (!al.length) T.push("- nenhum");
    T.push("", "ERROS DAS DUAS ÚLTIMAS SEMANAS, UM A UM (data | tema | nível | motivo | item)");
    var er = R.filter(function (x) { return x.r !== "" && !x.ok && dia(x.t) >= s.fech.de; }), MX = 150; er.slice(-MX).reverse().forEach(function (x) { var m = MOTIVOS.filter(function (y) { return y[0] === x.m; })[0]; T.push("- " + br(dia(x.t)) + " | " + A[x.Q.a].nome + " | " + x.Q.nivel + " | " + (m ? m[1] : "-") + " | " + String(x.Q.enun).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").slice(0, 140)); });
    if (er.length > MX) T.push("- e mais " + (er.length - MX) + " erros mais antigos"); if (!er.length) T.push("- nenhum");
    return T.join("\n");
  }
  function abaAnalise(root, d, R, W) {
    var s = tresSemanas(d, R), u = s.fech.q ? s.fech : s.atual, b = s.fech.q ? s.ant : s.fech, nome = s.fech.q ? "Última semana" : "Esta semana";
    h2(root, "Análise da semana", "A semana vai de segunda a domingo. Toda segunda, às 7h50, o Claude lê o relatório desta página e responde na conversa do projeto.");
    if (!u.q) root.appendChild(el("div", "card", "Os números aparecem com as primeiras respostas."));
    else {
      root.appendChild(el("p", "small", "<b>" + nome + ":</b> " + br(u.de) + " a " + br(u.ate) + "."));
      root.appendChild(el("div", "tiles", tile(n0(u.q), "questões") + tile(u.ac === null ? "-" : pct(u.ac), "de acerto" + (b.ac === null ? "" : "; antes, " + pct(b.ac))) + tile(u.nd, u.nd === 1 ? "dia de estudo" : "dias de estudo") + tile(u.e, "erros")));
      var ks = Object.keys(u.d).sort(function (x, y) { return taxa(u.d[x]) - taxa(u.d[y]); });
      if (ks.length) root.appendChild(el("div", "card rolar", "<table class='grid'><tr><th>Disciplina</th><th>Acerto</th><th>Semana anterior</th></tr>" + ks.map(function (k) {
        var z = u.d[k], v = taxa(b.d[k]), t = taxa(z), df = v === null ? null : Math.round(100 * t) - Math.round(100 * v);
        return "<tr><td>" + D[k].nome + "</td><td><b>" + pct(t) + "</b><br><small>" + z.c + " de " + (z.c + z.e) + "</small></td><td>" + (v === null ? "Sem respostas" : pct(v) + "<br><small>" + (df > 0 ? "▲ subiu " + df : df < 0 ? "▼ caiu " + -df : "igual") + (df ? (Math.abs(df) === 1 ? " ponto" : " pontos") : "") + "</small>") + "</td></tr>";
      }).join("") + "</table>"));
    }
    h2(root, "Relatório para o Claude", "Se o Claude não conseguir abrir o seu navegador na segunda, copie o relatório e cole na conversa. Ele fica só neste aparelho e na sua sincronização.");
    var c = el("div", "card", "<div class='row' style='margin-bottom:10px'><button class='btn pri'>Copiar relatório</button><span role='status'></span></div><textarea id='relatorio' readonly aria-label='Relatório semanal' style='width:100%;box-sizing:border-box;height:220px;font:13px/1.45 ui-monospace,monospace;border:1px solid var(--bd);border-radius:8px;background:var(--bg);color:var(--tx);padding:8px'></textarea>"), t = c.querySelector("textarea"), m = c.querySelector("[role=status]");
    t.value = relatorio(d, R, W);
    c.querySelector("button").onclick = function () { function ok() { m.textContent = "Copiado."; } function mao() { t.focus(); t.select(); m.textContent = document.execCommand("copy") ? "Copiado." : "Texto selecionado: copie com Ctrl+C."; } if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(ok, mao); else mao(); };
    root.appendChild(c);
  }

  var ABAS = [["hoje", "Hoje", abaHoje], ["ciclo", "Ciclos", abaCiclo], ["acertos", "Acertos", abaAcertos], ["rota", "Rota", abaRota], ["analise", "Análise", abaAnalise], ["cai", "O que mais cai", abaCai], ["tecqc", "TEC x QC", abaTecQc], ["edital", "Edital", abaEdital]];
  function desenha(topo) {
    var app = document.getElementById("app"), d = S.load(), R = respostas(d), W = semana(d, R), y = window.scrollY, h = decodeURIComponent(location.hash.slice(1)).split("/"), at = ABAS.filter(function (x) { return x[0] === h[0]; })[0] || ABAS[0], ab = {}, anc = null;
    if (!topo) {
      app.querySelectorAll("details[data-ab]").forEach(function (x) { ab[x.dataset.ab] = x.open; });
      anc = [].filter.call(app.querySelectorAll("[data-q]"), function (x) { var b = x.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; })[0]; anc = anc && [anc.dataset.q, anc.getBoundingClientRect().top];
    }
    document.title = TITULO; app.innerHTML = "";
    app.appendChild(el("header", "top", "<div class='nav'><a href='../planos.html'>← Todos os planos</a></div>")); app.appendChild(el("h1", null, TITULO));
    app.appendChild(el("p", "sub", "SEFAZ-DF, Auditor. Três ciclos completos de 40 horas, com todas as disciplinas do edital de 2020. Só questões comentadas, do que mais cai para o que menos cai."));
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
  S._qc = { semana: semana, POR: POR, monta: monta, respostas: respostas, rota: rota, geral: geral, QS: QS, A: A, D: D };
})();
