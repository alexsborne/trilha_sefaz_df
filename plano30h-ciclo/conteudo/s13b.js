/* Semana de 17/3/2027, parte 2. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut13", id, o); };

  n("MAT.amos", {
    secoes: [["Amostragem",
      p("<b>População</b>: todos. <b>Censo</b>: examina todos. <b>Amostra</b>: uma parte. <b>Parâmetro</b>: número da população. <b>Estatística</b> ou estimador: número da amostra.") + ex("das 10.000 notas (população), confiro 200 (amostra); 6% com erro (estatística) estima o erro real (parâmetro).") +
      t(["<b>Probabilística</b>: todos têm chance conhecida", "Como", "Exemplo"], [["<b>Aleatória simples</b>", "Sorteio puro, chances iguais", "Sortear 200 notas"], ["<b>Sistemática</b>", "Um a cada k = N/n, com início sorteado", "10.000/200: de 50 em 50"], ["<b>Estratificada</b>", "Divide em grupos <b>parecidos por dentro</b> e sorteia em <b>todos</b>", "Grandes, médias, pequenas"], ["<b>Por conglomerados</b>", "Sorteia <b>grupos inteiros</b>, variados por dentro", "Sorteia 5 quadras e visita todas as casas"]]) +
      dica("<b>estrato</b>: pega um pouco de <b>cada</b> grupo. <b>Conglomerado</b>: pega <b>alguns</b> grupos. Estratos: iguais por dentro, diferentes entre si; conglomerado, o contrário.") +
      t(["<b>Não probabilística</b>", "Como"], [["<b>Por conveniência</b>", "Quem está à mão"], ["<b>Por julgamento</b>", "O perito escolhe"], ["<b>Por cotas</b>", "Completa números por perfil, sem sorteio"], ["Bola de neve", "Um indica o outro"]]) + p("Sem sorteio não se calcula a margem de erro.") +
      p("<b>Alocação proporcional</b> na estratificada: cada estrato leva a mesma fração.") + ex("600 pequenas, 300 médias, 100 grandes; amostra de 50 (5%): 30, 15 e 5. <b>Alocação ótima</b> (Neyman): mais em estrato grande e <b>variado</b>.") +
      p("<b>Erro padrão da média</b>: σ ÷ √n.") + ex("σ = 20, n = 100: 2. Para cair a 1, n = 400: <b>metade do erro pede 4 vezes a amostra</b>.") +
      t(["Tamanho da amostra", "Fórmula", "Exemplo a 95% (z = 1,96, use 2)"], [["<b>Média</b>", "n = (z·σ/E)²", "σ = 20, E = 2: (2 × 20/2)² = 400"], ["<b>Proporção</b>", "n = z²·p·(1 − p)/E²", "p = 0,5, E = 0,05: 4 × 0,25/0,0025 = 400"]]) + dica("sem saber p, use <b>0,5</b>: dá a maior amostra.") +
      p("<b>População finita</b>, sem reposição: a variância da média é multiplicada por <b>(N − n)/(N − 1)</b>. A amostra necessária diminui.") + p("Para população grande, o tamanho da <b>população</b> quase não importa: 400 pessoas servem para uma cidade ou um país.") +
      t(["Erro", "Vem de"], [["<b>Amostral</b>", "O acaso; cai com n"], ["<b>Não amostral</b>", "Pergunta ruim, lista velha, falta de resposta; <b>não</b> cai com n"]]) +
      p("<b>Bom estimador</b>: <b>não viciado</b> (acerta na média), <b>eficiente</b> (varia pouco), <b>consistente</b> (melhora com n).")]],
    pontos: [
      ["par", "Parâmetro ou estatística?", "População; amostra.", "Erro real x 6%."],
      ["sis", "Como faço a sistemática?", "k = N/n, início sorteado.", "50 em 50."],
      ["est", "Estratificada?", "Sorteia em todos os grupos.", "Por porte."],
      ["cong", "Conglomerados?", "Sorteia grupos inteiros.", "Quadras."],
      ["nao", "O que é por cotas?", "Não probabilística.", "Sem margem de erro."],
      ["epm", "Erro padrão da média?", "σ/√n.", "Metade do erro: 4 vezes n."],
      ["tam", "Tamanho para proporção?", "z²p(1−p)/E².", "400."],
      ["cin", "Por que p = 0,5?", "Dá a maior amostra.", "Caso mais seguro."],
      ["fin", "População finita?", "Fator (N−n)/(N−1) reduz a variância.", "Sem reposição."],
      ["ena", "Que erro não cai com n?", "O não amostral.", "Pergunta ruim."]
    ],
    mapa: ["Amostra", [["Com sorteio", [["Simples"], ["Sistemática"], ["Estratos: todos"], ["Conglomerados: alguns"]]], ["Sem sorteio", [["Conveniência"], ["Julgamento"], ["Cotas"]]], ["Tamanho", [["σ/√n"], ["p = 0,5"], ["4 vezes n"]]], ["Erros", [["Amostral"], ["Não amostral"]]]]],
    itens: [
      ["E", "cong", "Na amostragem por conglomerados, sorteiam-se elementos em todos os grupos em que a população foi dividida.", "1) Isso é <b>estratificada</b>. 2) Conglomerado: sorteia <b>grupos</b>. 3) Examina os elementos dos sorteados.", "5 quadras de 100.", "Nos dois há grupos.", "Provar um pouco de cada panela x comer duas panelas inteiras.", "Estrato: todos; conglomerado: alguns."],
      ["C", "epm", "Para reduzir à metade o erro padrão da média, é preciso quadruplicar a amostra.", "1) σ/√n. 2) √4 = 2. 3) Dobrar n reduz só cerca de 29%.", "100 → 400: erro 2 → 1.", "Dobrar n.", "Rende cada vez menos.", "Metade pede quatro."],
      ["C", "tam", "Com z = 2, erro de 5 pontos percentuais e proporção desconhecida, a amostra necessária é de 400 elementos.", "1) p = 0,5. 2) 4 × 0,25 = 1. 3) 1/0,0025 = 400.", "Erro de 2,5: 1.600.", "Usar 5 no lugar de 0,05.", "Pesquisa eleitoral.", "1/E² com z = 2."],
      ["C", "sis", "Na amostragem sistemática de 200 notas entre 10.000, seleciona-se uma nota a cada 50, a partir de início aleatório.", "1) k = 10.000/200. 2) Sorteia entre 1 e 50. 3) Sorteou 7: 7, 57, 107…", "Lista com ciclo pode viciar.", "Começar sempre na 1ª.", "Chamar de 50 em 50 na fila.", "N sobre n."],
      ["E", "ena", "Erros não amostrais são eliminados com o aumento do tamanho da amostra.", "1) Vêm de falhas de <b>coleta</b>. 2) Amostra maior repete a falha. 3) Só o amostral cai.", "Perguntar “você sonega?” a mil pessoas.", "Achar que mais é sempre melhor.", "Balança torta: pesar mil vezes não conserta.", "Falha não some com n."],
      ["C", "est", "Com 600 empresas pequenas, 300 médias e 100 grandes, uma amostra estratificada proporcional de 50 terá 5 grandes.", "1) 50/1.000 = 5%. 2) 5% de 100 = 5. 3) Pequenas 30, médias 15.", "Ótima: mais nas grandes, se variam muito.", "Dividir 50 por 3.", "Mesma colher para cada panela.", "Mesma fração."]
    ]
  });

  n("DA.org", {
    secoes: [["Organização administrativa",
      t(["Ideia", "O que ocorre", "Exemplo"], [["<b>Centralização</b>", "O próprio ente faz", "DF por seus órgãos"], ["<b>Desconcentração</b>", "Divide <b>dentro</b> da mesma pessoa: cria <b>órgãos</b>; há hierarquia", "Secretaria abre uma agência"], ["<b>Descentralização</b>", "Passa a <b>outra pessoa</b>; sem hierarquia, só <b>controle</b>", "Autarquia; concessionária"]]) + dica("desC<b>O</b>ncentração: <b>Ó</b>rgão. desC<b>E</b>ntralização: <b>E</b>ntidade.") +
      t(["Descentralizar", "Como", "Passa"], [["<b>Outorga</b> (serviço)", "<b>Lei</b>", "Titularidade e execução"], ["<b>Delegação</b> (colaboração)", "Contrato ou ato", "Só execução"]]) +
      p("<b>Órgão</b>: não tem personalidade; age em nome da pessoa (teoria da <b>imputação</b>). Alguns, de cúpula, podem ir a juízo defender suas competências.") + ex("processa-se o Distrito Federal, não a Secretaria. A Câmara Legislativa pode defender suas prerrogativas.") +
      t(["Entidade", "Cria", "Personalidade", "Pessoal e bens"], [["<b>Autarquia</b>", "A <b>lei cria</b>", "Público", "Estatutário; bens não penhoráveis"], ["<b>Fundação pública</b>", "Direito público: a lei cria. Privado: a lei <b>autoriza</b>", "Público ou privado", "Área definida em lei complementar"], ["<b>Empresa pública</b>", "A lei <b>autoriza</b>; nasce com o registro", "Privado", "CLT com concurso; capital <b>100% público</b>; qualquer forma"], ["<b>Sociedade de economia mista</b>", "A lei <b>autoriza</b>", "Privado", "CLT com concurso; maioria das ações <b>com voto</b> pública; sempre <b>S/A</b>"]]) +
      ex("BRB: sociedade de economia mista. Caixa: empresa pública. Detran-DF: autarquia.") +
      t(["Estatal", "Regra"], [["Foro, se federal", "Empresa pública: Justiça <b>Federal</b>; economia mista: <b>estadual</b>"], ["Falência", "<b>Não</b> sofre (Lei 11.101)"], ["Presta serviço público essencial, sem concorrência", "Precatório e imunidade podem alcançar"], ["Explora atividade econômica", "Regras da empresa privada"], ["Vender a <b>empresa-mãe</b>", "Lei e licitação"], ["Vender <b>subsidiária</b>", "Sem lei específica, com competição (ADI 5.624)"], ["Demitir empregado concursado", "Precisa de <b>motivo por escrito</b> (Tema 1.022)"], ["Criar subsidiária", "Autorização em lei, que pode ser genérica"]]) +
      p("<b>Agência reguladora</b>: autarquia <b>especial</b>; dirigente com <b>mandato</b>. <b>Agência executiva</b>: <b>título</b> dado a autarquia ou fundação com plano e <b>contrato de gestão</b>. <b>Consórcio público</b>: associação pública (autarquia de vários entes) ou pessoa privada.") +
      p("<b>Tutela</b> (supervisão): a Administração direta controla a indireta <b>nos limites da lei</b>, sem hierarquia.") +
      t(["Terceiro setor, <b>fora</b> da Administração", "Vínculo"], [["<b>Sistema S</b>", "Criado com autorização em lei; vive de contribuição; <b>sem concurso</b>, com seleção objetiva"], ["<b>Organização social</b>", "<b>Contrato de gestão</b>; qualificação <b>discricionária</b>"], ["<b>OSCIP</b>", "<b>Termo de parceria</b>; qualificação <b>vinculada</b>"], ["Organização da sociedade civil", "Colaboração, fomento (com dinheiro) ou acordo de cooperação (sem)"]])]],
    pontos: [
      ["des", "Desconcentração ou descentralização?", "Órgão interno; outra pessoa.", "Agência x autarquia."],
      ["out", "Outorga ou delegação?", "Lei passa titularidade; contrato só execução.", "Autarquia x concessão."],
      ["org", "Órgão tem personalidade?", "Não.", "Processa-se o DF."],
      ["aut", "Quem a lei cria?", "Autarquia; as empresas ela autoriza.", "Nascem no registro."],
      ["ep", "Empresa pública x economia mista?", "100% público e qualquer forma; maioria com voto e S/A.", "Caixa x BRB."],
      ["foro", "Foro de estatal federal?", "Empresa pública: Federal; mista: estadual.", "Caixa x Banco do Brasil."],
      ["sub", "Vender subsidiária?", "Sem lei específica.", "A mãe precisa de lei."],
      ["tut", "Relação com a indireta?", "Tutela, sem hierarquia.", "Limites da lei."],
      ["ter", "OS e OSCIP?", "Contrato de gestão; termo de parceria.", "Discricionária x vinculada."],
      ["ss", "Sistema S faz concurso?", "Não, mas seleção objetiva.", "SENAI."]
    ],
    mapa: ["Organização", [["Direta", [["Órgãos"], ["Desconcentração"]]], ["Indireta", [["Autarquia: lei cria"], ["Fundação"], ["Empresa pública"], ["Economia mista"]]], ["Controle", [["Tutela"], ["Sem hierarquia"]]], ["Fora", [["Sistema S"], ["OS"], ["OSCIP"]]]]],
    itens: [
      ["E", "aut", "As empresas públicas são criadas diretamente por lei específica.", "1) A lei <b>autoriza</b>. 2) Nascem com o <b>registro</b>. 3) Só a autarquia (e fundação de direito público) a lei cria.", "Lei autoriza, junta registra.", "Trocar “autoriza” por “cria”.", "Pai deixa casar; o cartório casa.", "Autarquia nasce da lei."],
      ["C", "des", "A criação de novas agências de atendimento em uma secretaria exemplifica desconcentração.", "1) Mesma pessoa. 2) Órgãos novos, com hierarquia. 3) Outra pessoa seria descentralização.", "Agência em Ceilândia.", "Olhar o endereço e pensar em descentralização.", "Empresa abre setor x contrata outra.", "Órgão: desconcentra."],
      ["C", "tut", "Não há hierarquia entre a autarquia e o ente que a criou, mas controle finalístico.", "1) Pessoas diferentes. 2) Tutela depende de <b>previsão em lei</b>. 3) Recurso ao ministro contra autarquia é impróprio.", "Secretaria não reforma ato do Detran sem lei.", "Vinculação não é subordinação.", "Filho adulto: conselho, não ordem.", "Vincula, não manda."],
      ["E", "ep", "A sociedade de economia mista pode adotar qualquer forma societária admitida em direito.", "1) Só <b>S/A</b>. 2) Qualquer forma: <b>empresa pública</b>. 3) Mista exige maioria do capital com voto.", "BRB S.A.", "Trocar as duas.", "Mista precisa de ações para misturar.", "Mista, S/A."],
      ["C", "sub", "A alienação do controle de subsidiária de empresa estatal dispensa autorização legislativa específica.", "1) STF, ADI 5.624. 2) Precisa de competição. 3) Vender a <b>matriz</b> exige lei e licitação.", "Venda de distribuidora do grupo.", "Aplicar a regra da mãe.", "Vender o carro da casa x vender a casa.", "Filha sem lei."],
      ["C", "ter", "As organizações da sociedade civil de interesse público firmam termo de parceria com o poder público.", "1) OSCIP: termo de <b>parceria</b>. 2) OS: contrato de <b>gestão</b>. 3) Nenhuma integra a Administração.", "ONG de meio ambiente.", "Trocar os instrumentos.", "SCIP-Parceria têm P.", "OSCIP: parceria."]
    ]
  });

  n("PT.coloc", {
    secoes: [["Colocação pronominal",
      p("Onde fica o pronome <b>átono</b>: me, te, se, o, a, lhe, nos, vos.") + t(["Posição", "Nome", "Exemplo"], [["<b>Antes</b> do verbo", "<b>Próclise</b>", "Não <b>me</b> disse"], ["<b>Meio</b>", "<b>Mesóclise</b>", "Dir-<b>me</b>-á"], ["<b>Depois</b>", "<b>Ênclise</b>", "Disse-<b>me</b>"]]) +
      t(["Palavra que <b>puxa</b> (próclise obrigatória)", "Exemplo"], [["<b>Negação</b>: não, nunca, ninguém, nada", "Ninguém <b>o</b> viu"], ["<b>Advérbio</b> sem vírgula: já, sempre, aqui, talvez", "Já <b>se</b> pagou"], ["<b>Relativo</b>: que, quem, cujo, onde", "O tributo que <b>se</b> paga"], ["<b>Conjunção subordinativa</b>: que, quando, se, embora", "Quando <b>o</b> vi"], ["<b>Indefinido e demonstrativo neutro</b>: tudo, alguém, isso", "Tudo <b>se</b> resolve"], ["<b>Pergunta e exclamação</b>: quem, como, quanto", "Quem <b>lhe</b> contou?"], ["<b>Em</b> + gerúndio", "Em <b>se</b> tratando de ICMS"], ["Desejo", "Deus <b>te</b> ajude"]]) +
      dica("a palavra que puxa vale mesmo com algo no meio: “<b>que</b>, por lei, <b>se</b> exige”. Mas advérbio com <b>vírgula</b> solta: “Hoje, paga-<b>se</b>”.") +
      t(["Proibido", "Por quê", "Certo"], [["<b>Me</b> disse a verdade", "Não se <b>começa</b> frase com átono", "Disse-me"], ["Direi-<b>te</b>; diria-<b>se</b>", "Sem ênclise no <b>futuro</b>", "Dir-te-ei; dir-se-ia"], ["Tinha pago-<b>o</b>", "Sem ênclise no <b>particípio</b>", "Tinha-o pago"]]) +
      p("<b>Mesóclise</b>: só no futuro do presente e no condicional, sem palavra que puxe.") + ex("Realizar-<b>se</b>-á a prova. Mas: <b>não se</b> realizará.") +
      t(["Locução verbal", "Pode"], [["Auxiliar + <b>infinitivo ou gerúndio</b>, sem palavra que puxa", "devo-lhe dizer; devo dizer-lhe"], ["Com palavra que puxa", "não <b>lhe</b> devo dizer; não devo dizer-<b>lhe</b>"], ["Auxiliar + <b>particípio</b>", "tinha-lhe dito; não <b>lhe</b> tinha dito"]]) + p("O pronome solto no meio (“devo lhe dizer”) é comum no Brasil e aceito por muitos gramáticos.") +
      p("<b>Infinitivo solto</b> aceita os dois, mesmo com negação: “para não <b>o</b> ferir” ou “para não feri-<b>lo</b>”.") + p("<b>Sujeito no início</b>, sem palavra que puxa: tanto faz: “O fiscal <b>se</b> retirou” ou “retirou-<b>se</b>”.") +
      t(["Ajuste da forma", "Exemplo"], [["Verbo em <b>r, s, z</b>: lo, la", "pagar + o = pagá-lo; fez + o = fê-lo"], ["Final <b>nasal</b>: no, na", "pagam + o = pagam-no"], ["“nos”: cai o s", "queixamo-nos"]])]],
    pontos: [
      ["tres", "As três posições?", "Próclise, mesóclise, ênclise.", "Antes, meio, depois."],
      ["neg", "Negação faz o quê?", "Puxa para antes.", "Não me disse."],
      ["rel", "“Que” puxa?", "Sim, relativo ou conjunção.", "Que se paga."],
      ["vir", "Advérbio com vírgula?", "Não puxa.", "Hoje, paga-se."],
      ["ini", "Início de frase?", "Nunca átono.", "Disse-me."],
      ["mes", "Quando usar mesóclise?", "Futuro sem palavra que puxe.", "Dir-se-á."],
      ["part", "Pronome após particípio?", "Proibido.", "Tinha-o pago."],
      ["suj", "Sujeito antes, sem atrativo?", "Os dois servem.", "Ele se foi; foi-se."],
      ["lo", "Pagar + o?", "Pagá-lo; pagam + o = pagam-no.", "R, S, Z viram lo."]
    ],
    mapa: ["Pronome átono", [["Antes", [["Negação"], ["Que, quando"], ["Já, sempre"], ["Tudo, quem"]]], ["Meio", [["Futuro"], ["Sem atrativo"]]], ["Depois", [["Início de frase"], ["Imperativo"]]], ["Nunca", [["Abrir frase"], ["Após futuro"], ["Após particípio"]]]]],
    itens: [
      ["E", "neg", "Em “Não se admite recurso”, a ênclise “Não admite-se recurso” também seria correta.", "1) “Não” <b>puxa</b>. 2) Próclise obrigatória. 3) Sem a negação: “Admite-se recurso”.", "Nunca se viu.", "Tratar como opcional.", "Ímã à esquerda.", "Não: antes."],
      ["C", "mes", "Em “Realizar-se-á a prova em março”, a mesóclise justifica-se pelo futuro sem palavra atrativa.", "1) Não pode abrir com “se”. 2) Não pode “realizará-se”. 3) Sobra o meio.", "Com “não”: não se realizará.", "Achar erro por soar antigo.", "Recheio do futuro.", "Futuro no início: meio."],
      ["C", "suj", "Em “O contribuinte se retirou”, seria igualmente correta a forma “O contribuinte retirou-se”.", "1) Sujeito não puxa. 2) Verbo no passado aceita depois. 3) As duas valem.", "Se fosse “Ninguém”, só antes.", "Procurar um atrativo que não existe.", "Pista livre: escolha a faixa.", "Sem ímã, tanto faz."],
      ["E", "part", "A forma “O auditor havia notificado-o” atende à norma-padrão.", "1) Não se põe pronome após <b>particípio</b>. 2) Certo: “havia-o notificado” ou “o havia notificado”. 3) Com gerúndio pode: “estava notificando-o”.", "Tinha-lhe dito.", "Comparar com o infinitivo.", "Particípio não carrega bagagem.", "ADO não leva pronome."],
      ["C", "vir", "Em “Aqui, paga-se imposto”, a vírgula após o advérbio justifica a ênclise.", "1) A vírgula corta a força. 2) Sem ela: “Aqui se paga”. 3) As duas frases são corretas.", "Hoje, vende-se.", "Aplicar a regra do advérbio sempre.", "Vírgula tira o ímã da tomada.", "Vírgula solta."],
      ["C", "rel", "Em “os tributos que se pagam”, a próclise é obrigatória em razão do pronome relativo.", "1) “Que” puxa. 2) “Que pagam-se” é erro. 3) Vale também para conjunção.", "Quando se paga.", "Olhar só a negação.", "Que é ímã.", "Que + pronome + verbo."]
    ]
  });

  n("ECO.cambio", {
    secoes: [["Regimes cambiais",
      p("<b>Taxa de câmbio</b>: quantos reais por 1 dólar.") + dica("a taxa <b>sobe</b> (5 → 6): o <b>real se desvaloriza</b>. Exportar fica melhor; importar, mais caro.") +
      t(["Regime", "Quem define o preço", "Preço a pagar"], [["<b>Fixo</b>", "O Banco Central garante a taxa, comprando e vendendo <b>reservas</b>", "Perde a <b>política monetária</b>"], ["<b>Flutuante</b>", "O mercado", "Mais oscilação, reserva livre"], ["<b>Flutuação suja</b>", "O mercado, com intervenções", "Caso do <b>Brasil</b> desde 1999"], ["<b>Bandas</b>", "Oscila entre piso e teto", "Brasil, de 1995 a janeiro de 1999"], ["<b>Conselho da moeda</b>", "Lei prende a emissão às reservas", "Argentina, de 1991 a 2002"], ["Dolarização", "Usa a moeda de outro", "Equador"]]) +
      t(["Palavra", "Regime"], [["<b>Valorização e desvalorização</b>", "Decisão do governo, no fixo"], ["<b>Apreciação e depreciação</b>", "Movimento do mercado, no flutuante"]]) +
      p("<b>Trindade impossível</b>: não dá para ter ao mesmo tempo <b>câmbio fixo, capital livre e política monetária própria</b>. Escolha <b>duas</b>.") + ex("Brasil: capital livre e juros próprios, então câmbio flutuante. China tradicional: controla o capital.") +
      p("<b>Mundell-Fleming</b>, com <b>capital livre</b>:") + t(["Regime", "Política fiscal", "Política monetária"], [["<b>Fixo</b>", "<b>Funciona</b>", "Não funciona"], ["<b>Flutuante</b>", "Não funciona", "<b>Funciona</b>"]]) + ex("flutuante: governo gasta mais, juros sobem, entra dólar, real se valoriza, exportação cai e anula o gasto. Com juros cortados: sai dólar, real se desvaloriza, exportação sobe.") + dica("<b>Fi</b>xo com <b>Fi</b>scal.") +
      p("<b>Câmbio real</b> = câmbio nominal × preço de fora ÷ preço daqui. Mede a <b>competitividade</b>.") + ex("dólar 5, produto lá 10, aqui 40: 50/40 = 1,25; lá é mais caro, exportamos bem. Se a inflação daqui sobe e o dólar não, o real fica valorizado de verdade.") +
      t(["Teoria", "Diz"], [["<b>Paridade do poder de compra</b>", "O câmbio acompanha a <b>diferença de inflação</b>: 8% aqui, 3% lá, sobe cerca de 5%"], ["<b>Paridade de juros</b>", "Juro daqui = juro de fora + desvalorização esperada + risco"]]) +
      p("<b>Condição de Marshall-Lerner</b>: desvalorizar melhora a balança se exportação e importação reagem bastante: elasticidades somam <b>mais de 1</b>. <b>Curva J</b>: primeiro <b>piora</b>, porque os contratos já estão fechados; depois melhora.") +
      t(["Entra dólar e valoriza o real", "Sai dólar e desvaloriza"], [["Exportação, juros altos, investimento externo", "Importação, viagem, juros altos lá fora, medo"]]) +
      p("<b>Esterilização</b>: o Banco Central compra dólar, solta reais e vende títulos para recolher os reais.") + p("Desvalorização pressiona a <b>inflação</b> (repasse aos preços).")]],
    pontos: [
      ["sob", "A taxa sobe de 5 para 6: e o real?", "Desvalorizou; exportador ganha.", "Importado encarece."],
      ["fix", "Custo do câmbio fixo?", "Perder a política monetária.", "Usa reservas."],
      ["suj", "Regime do Brasil?", "Flutuante com intervenções.", "Desde 1999."],
      ["tri", "Trindade impossível?", "Fixo, capital livre, juros próprios: só dois.", "Brasil flutua."],
      ["mun", "Mundell-Fleming?", "Fixo: fiscal. Flutuante: monetária.", "Capital livre."],
      ["rea", "Câmbio real?", "Nominal × preço de fora ÷ daqui.", "Competitividade."],
      ["ppc", "Paridade do poder de compra?", "Câmbio segue a diferença de inflação.", "8% − 3%."],
      ["mar", "Marshall-Lerner?", "Elasticidades somam mais de 1.", "Balança melhora."],
      ["j", "Curva J?", "Piora e depois melhora.", "Contratos fechados."],
      ["est", "Esterilizar?", "Recolher com títulos os reais emitidos.", "Compra dólar, vende título."]
    ],
    mapa: ["Câmbio", [["Regimes", [["Fixo"], ["Flutuante"], ["Sujo: Brasil"], ["Bandas"]]], ["Política", [["Fixo: fiscal"], ["Flutuante: monetária"], ["Trindade"]]], ["Teorias", [["Poder de compra"], ["Juros"]]], ["Balança", [["Marshall-Lerner"], ["Curva J"]]]]],
    itens: [
      ["C", "tri", "Um país com câmbio fixo e livre mobilidade de capitais não consegue conduzir política monetária autônoma.", "1) Corta juros: capital sai. 2) O Banco Central vende dólar e recolhe moeda. 3) Os juros voltam.", "Brasil deixou o câmbio flutuar.", "Achar que reservas resolvem para sempre.", "Barato, bom e rápido: escolha dois.", "Duas de três."],
      ["E", "mun", "Com câmbio flutuante e livre mobilidade de capitais, a política fiscal expansionista é plenamente eficaz sobre a renda.", "1) Gasto sobe juros. 2) Entra capital, real valoriza. 3) Exportação cai e <b>anula</b>. Eficaz: a <b>monetária</b>.", "No fixo, a fiscal funciona.", "Trocar os regimes.", "Enche de um lado, vaza do outro.", "FIxo com FIscal."],
      ["E", "sob", "O aumento da taxa de câmbio de R$ 5 para R$ 6 por dólar representa valorização do real.", "1) Precisa de mais reais. 2) Real <b>vale menos</b>. 3) Exportador recebe mais reais.", "Vende por 100 dólares: 500 → 600.", "Subiu o número, parece bom.", "Pão mais caro: seu dinheiro vale menos.", "Taxa sobe, real desce."],
      ["C", "j", "Pela curva J, a desvalorização pode piorar a balança comercial no curto prazo.", "1) Quantidades já contratadas. 2) Importado custa mais reais. 3) Depois, quantidades reagem.", "Três meses de queda, depois alta.", "Esperar melhora imediata.", "Mudar de rota de navio demora.", "Desce e sobe: J."],
      ["C", "ppc", "Segundo a paridade relativa do poder de compra, inflação interna maior que a externa leva à depreciação da moeda nacional.", "1) 8% x 3%. 2) Câmbio sobe cerca de 5%. 3) Mantém o câmbio real.", "5,00 → 5,25.", "Inverter o sentido.", "Moeda que perde compra perde troca.", "Mais inflação, mais fraca."],
      ["C", "suj", "Na flutuação suja, o câmbio é formado pelo mercado, com intervenções eventuais da autoridade monetária.", "1) Sem meta de taxa. 2) Vende dólar em dia de pânico. 3) Bandas têm limites anunciados.", "Leilão do Banco Central.", "Confundir com bandas.", "Rio livre com comporta de emergência.", "Livre, com mão às vezes."]
    ]
  });
})();
