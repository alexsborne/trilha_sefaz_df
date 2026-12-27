/* Semana de 10/3/2027, parte 2. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut12", id, o); };

  n("MAT.rendas", {
    secoes: [["Rendas uniformes e variáveis",
      p("<b>Renda</b> (série de pagamentos): parcelas em datas seguidas. <b>Uniforme</b>: iguais. <b>Variável</b>: diferentes.") +
      t(["Tipo", "1ª parcela", "Exemplo"], [["<b>Postecipada</b>", "Um período <b>depois</b>", "Compra, paga no mês seguinte"], ["<b>Antecipada</b>", "<b>No ato</b>", "Entrada igual às demais"], ["<b>Diferida</b>", "Depois de uma <b>carência</b>", "Começa a pagar no 4º mês"], ["<b>Perpétua</b>", "Não acaba", "Aluguel eterno"]]) +
      t(["Quero", "Postecipada", "10% ao mês, 3 parcelas de 1.331"], [["<b>Valor atual</b>", "A = P × [1 − (1+i)<sup>−n</sup>] ÷ i", "1.210 + 1.100 + 1.000 = <b>3.310</b>"], ["<b>Montante</b>", "F = P × [(1+i)<sup>n</sup> − 1] ÷ i", "1.331 × 3,31 = <b>4.405,61</b>"]]) +
      dica("sem decorar: traga <b>cada parcela</b> para hoje, dividindo por (1+i) uma vez por mês, e some. O montante é o valor atual × (1+i)<sup>n</sup>.") +
      t(["Mudou o tipo", "Ajuste"], [["Antecipada", "Valor da postecipada × <b>(1+i)</b>: 3.310 × 1,1 = 3.641"], ["Diferida em m períodos", "Divide por <b>(1+i)<sup>m</sup></b>"], ["Perpétua", "A = P ÷ i; antecipada: P + P ÷ i"]]) +
      p("<b>Parcela</b>: P = A × i ÷ [1 − (1+i)<sup>−n</sup>].") + ex("financia 3.310 a 10% em 3 vezes: 1.331.") +
      p("<b>Entrada + parcelas</b>: tire a entrada do preço antes.") + ex("à vista 5.000, entrada 1.690: financia 3.310; 3 de 1.331.") +
      p("<b>Taxa embutida</b>: preço 100 à vista ou 2 × 55, a 1ª no ato: deve 45 por um mês e paga 55: <b>22,2%</b>, e não 10%.") +
      t(["Renda variável", "Como resolver"], [["Quaisquer valores", "Uma por uma"], ["Em <b>progressão aritmética</b>", "Uniforme + série que cresce"], ["Em <b>progressão geométrica</b> com razão g", "A = P₁ × [1 − ((1+g)/(1+i))<sup>n</sup>] ÷ (i − g)"], ["Perpétua crescente", "A = P₁ ÷ (i − g), com i > g"]]) + ex("dividendo de 5, cresce 2%, taxa 12%: 5/0,10 = 50.") +
      p("<b>Parcelas intermediárias</b>: duas séries somadas. <b>Trocar uma dívida</b> por outra: iguale os valores na <b>mesma data</b>; no composto, qualquer data serve.") + ex("dever 1.100 em 1 mês e 1.210 em 2, a 10%: hoje vale 1.000 + 1.000 = 2.000.")]],
    pontos: [
      ["pos", "Postecipada e antecipada?", "Um período depois; no ato.", "Entrada."],
      ["atu", "Como acho o valor atual?", "Trazer cada parcela e somar.", "3.310."],
      ["mon", "E o montante?", "Atual × (1+i)^n.", "4.405,61."],
      ["ant", "De postecipada para antecipada?", "Multiplica por (1+i).", "3.641."],
      ["dif", "E a diferida?", "Divide por (1+i)^m.", "Carência."],
      ["per", "Perpétua?", "P ÷ i.", "Crescente: P/(i − g)."],
      ["ent", "O que fazer com a entrada?", "Tirar do preço.", "5.000 − 1.690."],
      ["emb", "Taxa embutida com 1ª no ato?", "Sobre o que ficou devendo.", "22,2%."],
      ["eqv", "Trocar dívidas?", "Igualar na mesma data.", "2.000 hoje."]
    ],
    mapa: ["Rendas", [["Tipos", [["Postecipada"], ["Antecipada: × (1+i)"], ["Diferida: ÷ (1+i)^m"], ["Perpétua: P/i"]]], ["Conta", [["Traga uma a uma"], ["Some"]]], ["Pegadinhas", [["Entrada"], ["Taxa embutida"]]], ["Variáveis", [["Aritmética"], ["Geométrica: i − g"]]]]],
    itens: [
      ["C", "atu", "Três parcelas mensais postecipadas de R$ 1.331, a juros compostos de 10% ao mês, equivalem hoje a R$ 3.310.", "1) 1.331/1,1 = 1.210. 2) /1,21 = 1.100. 3) /1,331 = 1.000. 4) Soma 3.310.", "Com 1ª no ato: 3.641.", "Somar sem descontar: 3.993.", "Dinheiro de amanhã encolhe hoje.", "Traga e some."],
      ["E", "ant", "O valor atual de uma renda antecipada é menor que o da postecipada de mesmos termos.", "1) Recebe <b>antes</b>: vale mais. 2) × (1+i). 3) Só empata com taxa zero.", "3.641 > 3.310.", "Achar que antecipar reduz.", "Salário no começo do mês vale mais.", "Antes, maior."],
      ["E", "emb", "Preço de R$ 100 à vista, ou duas parcelas de R$ 55 com a primeira no ato, embute juros de 10% ao mês.", "1) Paga 55 já: deve <b>45</b>. 2) Em um mês, 55. 3) 10/45 = <b>22,2%</b>.", "Com 1ª em 30 dias seriam cerca de 6,6%.", "Fazer 110/100.", "Juros é sobre o que você realmente deve.", "Tire a entrada."],
      ["C", "per", "Uma perpetuidade postecipada de R$ 500 mensais, a 0,5% ao mês, vale hoje R$ 100.000.", "1) 500/0,005. 2) O capital nunca acaba. 3) Rende exatamente a parcela.", "A 1%: 50.000.", "Procurar o número de parcelas.", "Vive dos ovos sem matar a galinha.", "Parcela sobre taxa."],
      ["C", "eqv", "A juros compostos de 10% ao mês, pagar R$ 1.100 em um mês e R$ 1.210 em dois equivale a pagar R$ 2.000 hoje.", "1) 1.100/1,1 = 1.000. 2) 1.210/1,21 = 1.000. 3) Soma.", "Em 2 meses, pagamento único: 2.420.", "Somar 2.310.", "Câmbio do tempo.", "Mesma data, depois compare."],
      ["C", "per", "O valor de uma perpetuidade cuja próxima parcela é R$ 5, com crescimento de 2% e taxa de 12% por período, é R$ 50.", "1) 5/(0,12 − 0,02). 2) 5/0,10. 3) Só vale se a taxa supera o crescimento.", "Sem crescer: 41,67.", "Somar as taxas.", "Mesada que aumenta vale mais.", "Taxa menos crescimento."]
    ]
  });

  n("CDF.geo", {
    secoes: [["Geografia do Distrito Federal",
      t(["Dado", "Valor"], [["Área", "Cerca de <b>5.760 km²</b>: a menor unidade da federação"], ["Onde", "Planalto Central, dentro de <b>Goiás</b>, com pequena divisa com <b>Minas Gerais</b> a sudeste"], ["Limites naturais", "Rio <b>Descoberto</b> a oeste; rio <b>Preto</b> a leste"], ["População", "2.817.381 no Censo de 2022; <b>3.009.996</b> na estimativa de 2026"], ["Regiões administrativas", "<b>37</b>, com 26 de Setembro e Ponte Alta (julho de 2026)"]]) +
      p("<b>Relevo</b>: <b>chapadas</b> altas e planas, em geral entre 1.000 e 1.300 metros. Solo: <b>latossolo</b>, profundo, ácido e pobre em nutrientes, corrigido com <b>calcário</b>.") +
      p("<b>Clima</b>: duas estações: <b>chuva</b> de outubro a abril; <b>seca</b> de maio a setembro, com umidade às vezes abaixo de 20%. A altitude deixa as noites mais frescas.") +
      p("<b>Bioma</b>: <b>Cerrado</b>.") + t(["Forma do Cerrado", "Como é"], [["Campo limpo e sujo", "Capim, poucas plantas"], ["Cerrado típico", "Árvores tortas, casca grossa, raiz funda"], ["Cerradão", "Floresta mais fechada"], ["<b>Mata de galeria</b>", "Acompanha os rios, sempre verde"], ["<b>Vereda</b>", "Brejo com <b>buritis</b>"]]) + dica("árvore torta e casca grossa: adaptação ao <b>fogo</b> e ao solo pobre em nutrientes, não falta de água no subsolo.") +
      t(["Região hidrográfica", "Rios do DF"], [["<b>Paraná</b>", "<b>Paranoá, São Bartolomeu, Descoberto, Corumbá</b>, São Marcos: a maior parte"], ["<b>Tocantins-Araguaia</b>", "<b>Maranhão</b>, ao norte"], ["<b>São Francisco</b>", "<b>Preto</b>, a leste"]]) +
      p("<b>Águas Emendadas</b> (Planaltina): estação ecológica em que uma vereda verte para <b>duas</b> bacias: Tocantins e Paraná.") + p("O DF é área de <b>nascentes</b>: rios pequenos e pouca água por habitante.") +
      t(["Abastecimento", ""], [["<b>Descoberto</b>", "Maior sistema"], ["<b>Santa Maria/Torto</b>", "Dentro do Parque Nacional"], ["Lago <b>Paranoá</b>", "Artificial, 1959; passou a abastecer depois da crise"], ["<b>Corumbá</b>", "Com Goiás, desde 2022"]]) + ex("<b>crise hídrica</b> de 2017 e 2018: rodízio de água por mais de um ano.") +
      t(["Área protegida", "Onde"], [["Parque Nacional de Brasília (<b>Água Mineral</b>)", "Noroeste do Plano Piloto"], ["Estação Ecológica de <b>Águas Emendadas</b>", "Planaltina"], ["Floresta Nacional de Brasília", "Oeste"], ["Jardim Botânico", "Sul"], ["APA do Planalto Central", "Grande parte do DF"]]) +
      p("<b>Problemas</b>: ocupação irregular e <b>grilagem</b>, solo impermeável, assoreamento, fogo na seca, lixo. O <b>Lixão da Estrutural</b> fechou em <b>janeiro de 2018</b>; hoje há o <b>Aterro Sanitário de Brasília</b>, em Samambaia.") +
      p("<b>Economia</b>: PIB de R$ 382,2 bilhões em 2024; <b>serviços</b> são cerca de <b>95%</b>, e a administração pública, 42%. Maior PIB <b>por pessoa</b> do país (R$ 128 mil), com forte <b>desigualdade</b>. Agricultura: pouca área, alta produtividade, soja, milho, hortaliças, em Planaltina e Paranoá (PAD-DF).")]],
    pontos: [
      ["area", "Área e divisas?", "5.760 km², Goiás e pequena divisa com Minas.", "Descoberto e Preto."],
      ["clima", "Como é o clima?", "Chuva de outubro a abril; seca de maio a setembro.", "Umidade baixa."],
      ["cer", "Por que as árvores são tortas?", "Fogo e solo pobre.", "Casca grossa."],
      ["ver", "O que é vereda?", "Brejo com buritis.", "Mata de galeria: rios."],
      ["bac", "Três regiões hidrográficas?", "Paraná, Tocantins, São Francisco.", "Descoberto, Maranhão, Preto."],
      ["ae", "Águas Emendadas?", "Vereda que verte para Tocantins e Paraná.", "Planaltina."],
      ["aba", "Maior sistema de água?", "Descoberto.", "Rodízio em 2017."],
      ["lix", "E o Lixão da Estrutural?", "Fechou em 2018.", "Aterro em Samambaia."],
      ["eco", "Setor mais forte?", "Serviços, cerca de 95%.", "Governo: 42%."],
      ["ra", "Quantas regiões administrativas?", "37.", "Eram 35 até meados de 2026."]
    ],
    mapa: ["DF físico", [["Terra", [["5.760 km²"], ["Chapada"], ["Latossolo"]]], ["Clima", [["Seca: maio a setembro"], ["Cerrado"]]], ["Água", [["Paraná"], ["Tocantins"], ["São Francisco"], ["Descoberto abastece"]]], ["Gente", [["3 milhões"], ["37 regiões"], ["Serviços"]]]]],
    itens: [
      ["C", "bac", "O DF abriga nascentes de rios de três grandes regiões hidrográficas: Paraná, Tocantins-Araguaia e São Francisco.", "1) Descoberto e outros: Paraná. 2) Maranhão: Tocantins. 3) Preto: São Francisco.", "Planalto é divisor de águas.", "Trocar uma por Amazonas.", "Telhado que escorre para três lados.", "PA-TO-SÃO."],
      ["E", "cer", "O aspecto retorcido das árvores do Cerrado decorre da ausência de água no subsolo.", "1) Há água profunda e raízes longas. 2) Causa: solo ácido e pobre, e <b>fogo</b>. 3) Casca grossa protege.", "Ipê floresce na seca.", "Comparar com a Caatinga.", "Cresce torto por comida, não por sede.", "Fogo e solo."],
      ["C", "aba", "O sistema do Descoberto responde pela maior parte do abastecimento de água do DF.", "1) Maior reservatório de consumo. 2) Santa Maria vem depois. 3) O Paranoá é complemento.", "Ceilândia, Taguatinga e outras.", "Escolher o lago mais famoso.", "O cartão-postal não é a caixa-d'água.", "Descoberto enche o copo."],
      ["E", "eco", "A indústria é o setor de maior participação na economia do DF.", "1) Serviços: cerca de 95%. 2) Indústria: poucos por cento, mais construção. 3) Governo pesa muito.", "Banco, comércio, servidor.", "Canteiro de obras chama atenção.", "Cidade de escritório.", "DF serve."],
      ["C", "ae", "Na Estação Ecológica de Águas Emendadas, uma mesma vereda verte águas para bacias distintas.", "1) Tocantins ao norte, Paraná ao sul. 2) Fica em Planaltina. 3) Fenômeno raro.", "Uma nascente, dois mares.", "Trocar por Água Mineral.", "Torneira com dois canos.", "Emendou duas bacias."],
      ["C", "clima", "O clima do DF tem inverno seco e verão chuvoso.", "1) Seca: maio a setembro. 2) Chuva: outubro a abril. 3) A altitude suaviza a temperatura.", "Agosto com umidade de 15%.", "Dizer chuvas o ano todo.", "Duas estações no armário.", "Frio seco, quente molhado."]
    ]
  });

  n("DC.rem", {
    secoes: [["Remédios constitucionais",
      t(["Remédio", "Protege", "Grátis?", "Advogado?"], [["<b>Habeas corpus</b>", "<b>Locomoção</b>", "Sim", "<b>Não</b>"], ["<b>Habeas data</b>", "Informação <b>da própria pessoa</b>", "Sim", "Sim"], ["<b>Mandado de segurança</b>", "Direito <b>líquido e certo</b>, o que sobra", "Não", "Sim"], ["<b>Mandado de injunção</b>", "Falta de <b>norma</b>", "Não", "Sim"], ["<b>Ação popular</b>", "Patrimônio público, moralidade, ambiente", "Sim, salvo má-fé", "Sim"]]) +
      p("<b>Habeas corpus</b>: qualquer pessoa, até estrangeiro ou empresa em favor de alguém. <b>Preventivo</b> (ameaça) ou <b>repressivo</b>. Cabe contra <b>particular</b>, como hospital que retém paciente. Não cabe: pena só de <b>multa</b>; mérito de punição disciplinar militar; pena já extinta.") +
      p("<b>Habeas data</b>: <b>conhecer, retificar ou anotar</b> dado próprio em banco público ou de caráter público (SPC). Exige <b>recusa</b> ou demora antes. Dados de contribuinte na Receita: cabe (Tema 582).") + ex("quer certidão ou processo administrativo: <b>mandado de segurança</b>, não habeas data.") +
      t(["Mandado de segurança", "Regra"], [["Prova", "<b>Pronta</b>, documental; sem perícia. Direito controvertido na lei não impede"], ["Contra", "Autoridade pública ou particular em <b>função pública</b>"], ["Prazo", "<b>120 dias</b> da ciência; decadência. Preventivo: não corre"], ["Não cabe", "Recurso com efeito suspensivo e sem caução; decisão com recurso suspensivo; transitada em julgado; <b>lei em tese</b> (Súmula 266)"], ["Dinheiro", "Não substitui cobrança (Súmula 269); declara <b>compensação</b> (STJ, 213)"], ["Honorários", "<b>Não</b> há"], ["Desistir", "A qualquer tempo, sem o réu concordar"]]) +
      t(["<b>Coletivo</b>", "Regra"], [["Quem", "Partido <b>com representação no Congresso</b>; sindicato, entidade de classe ou associação com <b>1 ano</b>"], ["Autorização dos associados", "<b>Não</b> precisa (Súmula 629)"], ["Parte da categoria", "Pode (Súmula 630)"], ["Protege", "Coletivos e individuais homogêneos"]]) + dica("o prazo de <b>1 ano</b> é só da <b>associação</b>. O STF derrubou regras que vedavam liminar e exigiam ouvir antes o ente (ADI 4.296).") +
      p("<b>Mandado de injunção</b> (Lei 13.300/2016): falta total ou <b>parcial</b> de norma. O juiz dá prazo e, se vencido, fixa as condições: efeito <b>entre as partes</b>, podendo ampliar. Norma posterior: vale dali em diante, salvo se mais favorável.") + ex("greve de servidor: aplica-se a lei da iniciativa privada.") +
      p("<b>Ação popular</b>: só <b>cidadão</b>, com título de eleitor; <b>pessoa jurídica não</b>, nem Ministério Público, que pode assumir se o autor desistir. Prazo: <b>5 anos</b>. Vai ao <b>1º grau</b>, mesmo contra o Presidente. Não exige prejuízo em dinheiro: basta a <b>moralidade</b> (Tema 836).") +
      p("Também são garantias: <b>petição</b> e <b>certidão</b>, sem taxa.")]],
    pontos: [
      ["hc", "Habeas corpus protege?", "Locomoção; sem advogado, grátis.", "Hospital retém paciente."],
      ["hd", "Habeas data?", "Informação própria, após recusa.", "SPC."],
      ["ms", "Prazo do mandado de segurança?", "120 dias.", "Prova pronta."],
      ["cert", "Negaram certidão: qual ação?", "Mandado de segurança.", "Não é habeas data."],
      ["col", "Quem pede o coletivo?", "Partido, sindicato, entidade, associação de 1 ano.", "Sem autorização."],
      ["mi", "Mandado de injunção?", "Falta de norma.", "Greve."],
      ["ap", "Quem propõe ação popular?", "Cidadão eleitor.", "Empresa não."],
      ["foro", "Ação popular contra o Presidente?", "1º grau.", "Sem foro."],
      ["hon", "Honorários no mandado de segurança?", "Não há.", "Súmula 512."],
      ["tese", "Cabe contra lei em tese?", "Não; contra ato de efeito concreto, sim.", "Súmula 266."]
    ],
    mapa: ["Remédios", [["Ir e vir", [["Habeas corpus"]]], ["Dado meu", [["Habeas data"], ["Pedir antes"]]], ["Direito provado", [["Mandado de segurança"], ["120 dias"]]], ["Falta lei", [["Injunção"]]], ["Bem de todos", [["Ação popular"], ["Só cidadão"]]]]],
    itens: [
      ["E", "cert", "Cabe habeas data contra a recusa de órgão em fornecer certidão sobre tempo de serviço.", "1) Certidão é outro direito. 2) Cabe <b>mandado de segurança</b>. 3) Habeas data: acesso ou correção de dado pessoal em banco.", "SPC não mostra seu cadastro: habeas data.", "É informação sobre a pessoa.", "Ver a ficha x pedir documento.", "Certidão: segurança."],
      ["E", "col", "O mandado de segurança coletivo impetrado por associação depende de autorização expressa dos associados.", "1) Substituição processual. 2) Súmula 629. 3) Em ação comum, a associação precisa.", "Associação de auditores.", "Regra do art. 5º, XXI.", "Síndico não pede assinatura a cada um.", "Coletivo dispensa."],
      ["C", "hc", "É cabível habeas corpus contra ato de particular que restrinja a liberdade de locomoção.", "1) A Constituição não exige autoridade. 2) Clínica que não libera. 3) Mandado de segurança exige função pública.", "Paciente retido por dívida.", "Exigir agente público.", "Porta trancada é porta trancada.", "Prendeu? Habeas corpus."],
      ["C", "ap", "Pessoa jurídica não tem legitimidade para propor ação popular.", "1) Súmula 365. 2) Só cidadão. 3) Associação usa ação civil pública.", "Eleitor de 16 anos pode.", "“Qualquer pessoa” é do habeas corpus.", "Empresa não vota.", "Sem título, sem ação."],
      ["C", "ms", "Controvérsia sobre matéria de direito não impede a concessão de mandado de segurança.", "1) Súmula 625. 2) Certos devem ser os <b>fatos</b>. 3) O juiz conhece o direito.", "Tese nova sobre base do ICMS.", "Achar que “líquido e certo” exige lei clara.", "Fotos nítidas, juiz decide.", "Fato certo, direito discutível."],
      ["E", "foro", "A ação popular contra ato do Presidente da República é julgada originariamente pelo STF.", "1) <b>Primeiro grau</b>. 2) Mandado de segurança contra ele: STF. 3) Foro especial é para crime e outros casos listados.", "Juiz federal.", "Trocar as ações.", "O povo bate na porta do fórum comum.", "Popular começa embaixo."]
    ]
  });

  n("PT.tipo", {
    secoes: [["Tipologia e gêneros textuais",
      p("<b>Tipo</b>: a <b>estrutura</b> do texto; são poucos. <b>Gênero</b>: a <b>forma social</b>; são infinitos.") + ex("carta, notícia, lei e receita são gêneros. Narrar e descrever são tipos.") +
      t(["Tipo", "Faz", "Marcas", "Gêneros"], [["<b>Narrativo</b>", "Conta fatos no <b>tempo</b>", "Personagem, passado, antes e depois", "Conto, romance, notícia"], ["<b>Descritivo</b>", "Mostra <b>como é</b>", "Adjetivos, verbo ser, imperfeito; sem avanço do tempo", "Laudo, classificado"], ["<b>Expositivo</b>", "<b>Explica</b>, sem defender", "Presente, definição, dado", "Verbete, aula"], ["<b>Argumentativo</b>", "<b>Defende</b> opinião", "Tese, argumento, conclusão; portanto, embora", "Editorial, artigo de opinião"], ["<b>Injuntivo</b>", "<b>Orienta</b> ação", "Imperativo, infinitivo", "Receita, manual"], ["Prescritivo", "Obriga", "Deve", "Lei, edital"], ["Dialogal", "Troca de falas", "", "Entrevista"]]) +
      dica("vale o tipo que <b>predomina</b>. Um artigo de opinião pode ter trecho narrativo.") + ex("“Em 2020, uma loja fechou por causa do imposto. Isso prova que a regra é injusta.” Conta um fato, mas para <b>argumentar</b>.") +
      p("<b>Dissertação</b>: expositiva (informa) ou argumentativa (convence).") +
      t(["Argumento", "Exemplo"], [["De <b>autoridade</b>", "Segundo o IBGE…"], ["<b>Exemplo</b>", "Um caso"], ["<b>Causa e efeito</b>", "Subiu a multa, caiu o atraso"], ["Dados", "70% pagaram"], ["Contra-argumento", "Alguns dizem… porém"]]) +
      t(["Gênero", "Quem assina e o quê"], [["<b>Notícia</b>", "Fato, impessoal"], ["<b>Reportagem</b>", "Aprofunda"], ["<b>Editorial</b>", "Opinião do <b>jornal</b>, sem assinatura"], ["<b>Artigo de opinião</b>", "Opinião de <b>quem assina</b>"], ["<b>Crônica</b>", "Cotidiano, leve"], ["Resenha", "Resume e <b>avalia</b>"]]) +
      t(["Discurso", "Exemplo"], [["<b>Direto</b>", "Ele disse: “Pago amanhã.”"], ["<b>Indireto</b>", "Ele disse que <b>pagaria no dia seguinte</b>"], ["<b>Indireto livre</b>", "Olhou o boleto. E agora? Não ia dar."]]) + p("Do direto ao indireto: presente → <b>imperfeito</b>; futuro → <b>condicional</b> (pagarei → pagaria); hoje → naquele dia; aqui → ali.") +
      t(["Função da linguagem", "Foco"], [["<b>Referencial</b>", "Informação"], ["<b>Emotiva</b>", "Quem fala"], ["<b>Conativa</b> (apelativa)", "Quem ouve: compre!"], ["<b>Metalinguística</b>", "A própria língua: dicionário"], ["<b>Poética</b>", "A forma da mensagem"], ["<b>Fática</b>", "O contato: alô?"]])]],
    pontos: [
      ["tg", "Tipo e gênero?", "Estrutura; forma social.", "Narrar x carta."],
      ["nar", "Marca da narração?", "Fatos que avançam no tempo.", "Primeiro, depois."],
      ["des", "Marca da descrição?", "Características, sem avanço.", "Era alta."],
      ["exp", "Expositivo x argumentativo?", "Informa; defende tese.", "Verbete x editorial."],
      ["inj", "Injuntivo?", "Orienta ação.", "Receita."],
      ["pre", "Texto com vários tipos?", "Vale o predominante.", "Fato para argumentar."],
      ["edi", "Editorial e artigo?", "Jornal; autor assinado.", "Os dois opinam."],
      ["ind", "Futuro no discurso indireto?", "Condicional.", "Pagarei → pagaria."],
      ["liv", "Indireto livre?", "Fala do personagem dentro da narração, sem aviso.", "E agora?"],
      ["fun", "Função metalinguística?", "Língua fala da língua.", "Dicionário."]
    ],
    mapa: ["Textos", [["Tipos", [["Narrar"], ["Descrever"], ["Expor"], ["Argumentar"], ["Orientar"]]], ["Gêneros", [["Notícia"], ["Editorial"], ["Crônica"]]], ["Discurso", [["Direto"], ["Indireto"], ["Livre"]]], ["Funções", [["Referencial"], ["Conativa"], ["Meta"]]]]],
    itens: [
      ["C", "pre", "Um texto que relata um caso para sustentar uma tese é predominantemente argumentativo.", "1) O relato é <b>meio</b>. 2) O fim é convencer. 3) Procure a tese.", "“Isso prova que…”", "Ver verbos no passado e marcar narrativo.", "Contar história para convencer o chefe.", "Qual é o objetivo?"],
      ["E", "edi", "O editorial expressa a opinião pessoal do jornalista que o assina.", "1) É a posição do <b>veículo</b>. 2) Não é assinado. 3) O descrito é artigo de opinião.", "“O jornal entende que…”", "Os dois opinam.", "Voz da casa x voz do convidado.", "Editorial, editora."],
      ["C", "ind", "Ao se passar “Ele disse: ‘Pagarei amanhã’” para o discurso indireto, obtém-se “Ele disse que pagaria no dia seguinte”.", "1) Futuro → condicional. 2) Amanhã → dia seguinte. 3) Entra o “que”.", "“Pago hoje” → “pagava naquele dia”.", "Manter “amanhã”.", "Recado dado depois muda as datas.", "Rei vira ria."],
      ["E", "tg", "Notícia, carta e receita são exemplos de tipos textuais.", "1) São <b>gêneros</b>. 2) Tipos: narrar, descrever, expor, argumentar, orientar. 3) Um gênero pode misturar tipos.", "Receita: gênero de tipo injuntivo.", "Usar as palavras como iguais.", "Prato x técnica de cozinhar.", "Tem nome no dia a dia? Gênero."],
      ["C", "fun", "O verbete de dicionário é exemplo de função metalinguística da linguagem.", "1) Usa a língua para explicar a língua. 2) Filme sobre cinema também. 3) Referencial informa do mundo.", "“Tributo: substantivo…”", "Marcar referencial.", "Espelho diante do espelho.", "Língua sobre língua."],
      ["C", "des", "Em trecho descritivo, predominam características simultâneas, sem progressão temporal.", "1) É retrato. 2) Verbos de estado e imperfeito. 3) Narração é filme.", "“A sala era fria e tinha três mesas.”", "Achar que passado é sempre narração.", "Foto x filme.", "Parou o tempo: descreve."]
    ]
  });

  n("ECO.func", {
    secoes: [["Bem-estar e funções do governo",
      p("<b>Musgrave</b> dividiu o papel do governo em três funções.") +
      t(["Função", "Para quê", "Exemplo"], [["<b>Alocativa</b>", "Fornecer o que o mercado não dá direito", "Praça, defesa, saneamento, regular poluição"], ["<b>Distributiva</b>", "Repartir melhor a <b>renda</b>", "Imposto progressivo, Bolsa Família"], ["<b>Estabilizadora</b>", "Emprego, preços e crescimento", "Cortar juros na recessão"]]) + dica("pergunte o <b>objetivo</b>: mesmo gasto pode ter duas funções. Escola pública: aloca e distribui.") +
      t(["Bem", "Rival?", "Excludente?", "Exemplo"], [["<b>Público puro</b>", "Não", "Não", "Defesa, farol"], ["<b>Privado</b>", "Sim", "Sim", "Pão"], ["<b>Comum</b>", "Sim", "Não", "Peixe no mar"], ["<b>Clube</b>", "Não", "Sim", "TV paga"], ["<b>Meritório</b>", "Sim", "Sim", "Vacina, escola: o governo estimula"]]) +
      p("<b>Bem público</b>: quantidade ideal quando a <b>soma</b> do que todos pagariam iguala o custo (Samuelson). O <b>carona</b> esconde a preferência.") + ex("custo de 100; dez vizinhos dariam 12 cada: soma 120. Vale fazer.") +
      t(["Ideia de justiça", "Quer"], [["<b>Utilitarismo</b>", "Maior <b>soma</b> de bem-estar"], ["<b>Rawls</b>", "Melhorar <b>quem está pior</b>"], ["Igualitarismo", "Partes iguais"], ["Libertarismo (Nozick)", "Regras justas, não resultado"]]) + ex("A: (10, 90); B: (30, 50). Utilitarista: A, soma 100. Rawls: B, o pior tem 30.") +
      t(["Medida", "Leitura"], [["<b>Gini</b>", "0 igualdade total; 1 desigualdade total"], ["<b>Curva de Lorenz</b>", "Mais longe da diagonal: mais desigual"]]) +
      p("<b>Tributação ideal</b>: <b>equidade, neutralidade, simplicidade, produtividade</b>.") + t(["Equidade", "Quer dizer"], [["Pelo <b>benefício</b>", "Paga quem usa: pedágio, taxa"], ["Pela <b>capacidade</b>", "Paga mais quem pode mais: IR"], ["<b>Horizontal</b>", "Iguais pagam igual"], ["<b>Vertical</b>", "Diferentes pagam diferente"]]) +
      t(["Imposto", "Peso na renda"], [["<b>Progressivo</b>", "Sobe com a renda"], ["Proporcional", "Constante"], ["<b>Regressivo</b>", "Cai com a renda: consumo"]]) + ex("ICMS de 200 na cesta: 10% de quem ganha 2.000; 1% de quem ganha 20.000.") +
      t(["Por que o gasto cresce", "Autor"], [["<b>Lei de Wagner</b>", "Renda sobe, demanda por serviço público sobe mais"], ["<b>Efeito deslocamento</b>", "Peacock e Wiseman: crise eleva e não volta todo"], ["Fases do desenvolvimento", "Musgrave e Rostow: infraestrutura, depois social"]]) + p("<b>Curva de Laffer</b>: alíquota acima de certo ponto <b>reduz</b> a arrecadação.")]],
    pontos: [
      ["tres", "As três funções?", "Alocativa, distributiva, estabilizadora.", "Praça, Bolsa Família, juros."],
      ["pub", "Bem público puro?", "Não rival e não excludente.", "Defesa."],
      ["mer", "Bem meritório?", "Privado que o governo estimula.", "Vacina."],
      ["sam", "Quantidade ideal de bem público?", "Soma das disposições = custo.", "120 > 100."],
      ["raw", "Utilitarismo e Rawls?", "Maior soma; melhorar o pior.", "A x B."],
      ["gin", "Gini?", "0 igual, 1 desigual.", "Lorenz."],
      ["equ", "Benefício e capacidade?", "Quem usa; quem pode.", "Pedágio x IR."],
      ["reg", "Imposto regressivo?", "Pesa mais em quem ganha menos.", "Consumo."],
      ["wag", "Lei de Wagner?", "Gasto público cresce mais que a renda.", "Urbanização."],
      ["laf", "Laffer?", "Alíquota demais arrecada menos.", "Ponto máximo."]
    ],
    mapa: ["Governo", [["Funções", [["Alocar"], ["Distribuir"], ["Estabilizar"]]], ["Bens", [["Público"], ["Comum"], ["Clube"], ["Meritório"]]], ["Justiça", [["Soma"], ["Rawls: o pior"], ["Gini"]]], ["Tributo", [["Equidade"], ["Neutro"], ["Laffer"]]]]],
    itens: [
      ["C", "tres", "A tributação progressiva da renda atende à função distributiva do governo.", "1) Tira proporção maior de quem tem mais. 2) Objetivo: renda. 3) Alocativa: oferecer bens.", "IR de 0% a 27,5%.", "Marcar alocativa por ser arrecadação.", "Repartir o bolo.", "Renda: distribui."],
      ["E", "pub", "A TV por assinatura é um bem público puro, pois seu consumo por um não reduz o do outro.", "1) Não rival: certo. 2) Mas <b>exclui</b> quem não paga. 3) É bem de <b>clube</b>.", "TV aberta: público.", "Conferir só um critério.", "Festa com lista na porta.", "Duas negativas, não uma."],
      ["C", "raw", "Pelo critério de Rawls, entre as distribuições (10, 90) e (30, 50), prefere-se a segunda.", "1) Olhe o <b>mínimo</b>: 10 x 30. 2) Escolhe 30. 3) Utilitarista: 100 > 80.", "Entre (30, 50) e (30, 90): a segunda.", "Escolher a maior soma.", "Corrente forte é a do elo mais fraco.", "Rawls: o menor manda."],
      ["E", "reg", "Imposto de alíquota única sobre o consumo é progressivo, pois quem consome mais paga mais.", "1) Compare com a <b>renda</b>. 2) Pobre gasta quase tudo; rico poupa. 3) É <b>regressivo</b>.", "10% x 1%.", "Olhar o valor em reais.", "Mesma mochila pesa mais na criança.", "Peso na renda."],
      ["C", "sam", "O nível eficiente de um bem público ocorre quando a soma dos benefícios marginais individuais se iguala ao custo marginal.", "1) Todos usam a mesma unidade. 2) Somam-se as curvas na <b>vertical</b>. 3) Bem privado: cada um iguala ao preço.", "10 × 12 = 120.", "Igualar o de cada um ao custo.", "Vaquinha do poste.", "Soma = custo."],
      ["C", "equ", "O pedágio é compatível com o princípio do benefício.", "1) Paga quem usa. 2) Capacidade: conforme a renda. 3) Pode ser regressivo e, ainda assim, seguir o benefício.", "Taxa de lixo.", "Marcar capacidade contributiva.", "Ingresso.", "Usou, pagou."]
    ]
  });
})();
