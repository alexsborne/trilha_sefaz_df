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
})();
