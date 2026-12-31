/* Funções comuns aos arquivos de conteúdo a partir da versão de 27/12/2026. Carregar antes deles.
   S.H monta o HTML da teoria. S.novo cria um assunto, S.amplia acrescenta partes a um assunto já publicado
   e S.itens cadastra questões autorais: [gabarito, ponto, enunciado, explicação passo a passo, exemplo resolvido, onde a banca engana,
   comparação do dia a dia, frase para fixar]. Nas semanas 1 e 2 os dois últimos ficam em fixar.js.
   O id de cada questão é prefixo/assunto/posição: acrescente só no fim da lista, para não trocar o progresso já salvo. */
(function () {
  "use strict";
  var S = window.SEFAZ, C = (S.C = S.C || {});
  S.H = {
    p: function (s) { return "<p>" + s + "</p>"; },
    ex: function (s) { return "<div class='ex'><b>Exemplo:</b> " + s + "</div>"; },
    dica: function (s) { return "<div class='dica'><b>Pegadinha:</b> " + s + "</div>"; },
    lei: function (s) { return "<div class='lei'>" + s + "</div>"; },
    /* t(["Coluna 1", "Coluna 2"], [["a", "b"], ...]) */
    t: function (cab, linhas) {
      var tr = function (l, tag) { return "<tr>" + l.map(function (c) { return "<" + tag + ">" + c + "</" + tag + ">"; }).join("") + "</tr>"; };
      return "<table>" + tr(cab, "th") + linhas.map(function (l) { return tr(l, "td"); }).join("") + "</table>";
    }
  };
  S.novo = function (id, o) { C[id] = o; };
  /* S.mapaX: explicação e exemplo de cada conceito do mapa mental, um por linha ("explicação | exemplo"),
     na ordem em que os conceitos aparecem: o nó, depois os filhos dele. Mudou o mapa do assunto, mude aqui também. */
  S.MAPAX = {};
  S.mapaX = function (id, txt) { S.MAPAX[id] = txt.trim().split("\n").map(function (l) { return l.trim().split(" | "); }); };
  /* S.passo: explicação passo a passo de cada ponto (flashcard) de um assunto. Aparece na teoria, no comentário da questão e no cartão.
     "@ponto|Título" abre um ponto; "## 2" manda os pontos seguintes para a parte 2 da teoria. Dentro do ponto, cada linha é um parágrafo, ou:
     "1. " passo numerado, "- " item de lista, **negrito**, "| a | b" linha de tabela (a primeira é o cabeçalho), "ex: " exemplo, "! " onde a banca engana,
     "= " para fixar, "§ " base legal, "? pergunta => resposta" conta para treinar. Todo ponto do assunto precisa de uma explicação. */
  S.PASSO = {};
  S.passo = function (id, txt) {
    var P = (S.PASSO[id] = {}), sec = 1, at;
    var junta = function (l) {
      var h = "", i = 0, pega = function (re) { var r = []; while (i < l.length && re.test(l[i])) r.push(l[i++].replace(re, "")); return r; }, li = function (r) { return r.map(function (x) { return "<li>" + x + "</li>"; }).join(""); };
      while (i < l.length) {
        var x = l[i];
        if (/^\d+\. /.test(x)) h += "<ol>" + li(pega(/^\d+\. /)) + "</ol>";
        else if (/^- /.test(x)) h += "<ul>" + li(pega(/^- /)) + "</ul>";
        else if (/^\| /.test(x)) { var t = pega(/^\| /).map(function (z) { return z.split(" | "); }); h += S.H.t(t[0], t.slice(1)); }
        else if (/^ex: /.test(x)) h += pega(/^ex: /).map(S.H.ex).join("");
        else if (/^! /.test(x)) { var b = pega(/^! /); h += "<div class='dica'><b>Onde a banca engana:</b> " + (b.length > 1 ? "<ul>" + li(b) + "</ul>" : b[0]) + "</div>"; }
        else if (/^= /.test(x)) h += "<p class='fixar'><b>Para fixar:</b> " + pega(/^= /).join(" ") + "</p>";
        else if (/^§ /.test(x)) h += "<p class='small'><b>Base legal:</b> " + pega(/^§ /).join(" ") + "</p>";
        else if (/^\? /.test(x)) h += pega(/^\? /).map(function (z) { var q = z.split(" => "); return "<details class='treino'><summary><b>Para testar:</b> " + q[0] + "</summary><p>" + q[1] + "</p></details>"; }).join("");
        else { h += "<p>" + x + "</p>"; i++; }
      }
      return h;
    };
    txt.trim().replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").split("\n").forEach(function (l) {
      l = l.trim(); if (!l) return;
      if (/^## \d/.test(l)) { sec = +l.slice(3); return; }
      if (l[0] === "@") { var c = l.slice(1).split("|"); at = P[c[0]] = { t: c[1], sec: sec, l: [] }; return; }
      at.l.push(l);
    });
    Object.keys(P).forEach(function (k) { P[k].h = junta(P[k].l); });
  };
  /* S.porque: a explicação objetiva de cada questão de um assunto. Uma linha por conceito e uma por questão, com " | " entre os campos ("=" no lugar do exemplo mantém o que a questão já tem):
     "~chave | Conceito | explicação | exemplo" e "prefixo/posição chave,chave | resposta em uma frase | exemplo do caso".
     Em questão de prova o id é "seec2020/52". A chave vale no assunto e, se não houver nele, nos assuntos carregados antes. */
  S.PORQUE = {}; S.CONCEITOS = {};
  S.porque = function (id, txt) {
    var meus = {};
    txt.trim().replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").split("\n").forEach(function (l) {
      l = l.trim(); if (!l) return; var c = l.split(" | ");
      if (l[0] === "~") { var k = c[0].slice(1).trim(); meus[k] = c.slice(1); if (!S.CONCEITOS[k]) S.CONCEITOS[k] = meus[k]; return; }
      var e = c[0].indexOf(" "), q = c[0].slice(0, e).split("/"), qid = /^(seec|sefazce)/.test(q[0]) ? q.join("/") : q[0] + "/" + id + "/" + q[1];
      S.PORQUE[qid] = { r: c[1], ex: c[2], c: c[0].slice(e + 1).split(",").map(function (k) { return meus[k.trim()] || S.CONCEITOS[k.trim()] || [k]; }), n: c.length };
    });
  };
  /* S.assunto cria o assunto e as questões dele de uma vez (semana 3 em diante) */
  S.assunto = function (prefixo, id, o) {
    var l = {}; l[id] = o.itens; S.itens(prefixo, l);
    S.novo(id, { secoes: o.secoes, pontos: o.pontos, mapa: o.mapa });
  };
  S.amplia = function (id, o) {
    ["secoes", "pontos"].forEach(function (k) { C[id][k] = C[id][k].concat(o[k] || []); });
    C[id].mapa[1] = C[id].mapa[1].concat(o.mapa || []);
  };
  S.itens = function (prefixo, lista) {
    Object.keys(lista).forEach(function (a) {
      lista[a].forEach(function (q, i) {
        S.QUESTOES.push({ id: prefixo + "/" + a + "/" + (i + 1), a: a, ponto: q[1], autoral: true, fonte: "Item autoral, no estilo Cebraspe (não é de prova)", enun: q[2], gab: q[0], com: q[3], ex: q[4], erro: q[5], dia: q[6], fixa: q[7] });
      });
    });
  };
  /* S.prova cadastra itens de prova oficial reescritos com palavras próprias:
     [item, assunto, ponto, gabarito da reescrita, enunciado, passo a passo, exemplo, onde a banca engana, no dia a dia, para fixar, texto de apoio] */
  S.prova = function (prefixo, fonte, lista) {
    lista.forEach(function (q) {
      S.QUESTOES.push({ id: prefixo + "/" + q[0], a: q[1], ponto: q[2], reescrita: true, fonte: fonte + " · item " + q[0], gab: q[3], enun: q[4], com: q[5], ex: q[6], erro: q[7], dia: q[8], fixa: q[9], texto: q[10] || "" });
    });
  };
})();
