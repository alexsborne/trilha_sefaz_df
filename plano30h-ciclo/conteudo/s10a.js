/* Semana de 24/2/2027, parte 1. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut10", id, o); };

  n("CEP.fatos", {
    secoes: [["Fatos e negócios jurídicos",
      p("<b>Fato jurídico</b>: acontecimento que gera efeitos no direito.") +
      t(["Espécie", "Ideia", "Exemplo"], [["Fato natural", "Sem vontade", "Morte, enchente"], ["<b>Ato jurídico em sentido estrito</b>", "Vontade de agir; a <b>lei</b> fixa os efeitos", "Reconhecer filho, mudar de domicílio"], ["<b>Negócio jurídico</b>", "Vontade <b>escolhe</b> os efeitos", "Contrato, testamento"], ["<b>Ato ilícito</b>", "Viola direito e causa dano", "Batida por imprudência"], ["<b>Abuso de direito</b>", "Excede os limites do próprio direito; não exige culpa", "Muro só para incomodar"]]) +
      t(["Plano", "Pergunta", "Falta"], [["<b>Existência</b>", "Há agente, vontade, objeto, forma?", "Não existe"], ["<b>Validade</b> (art. 104)", "Agente <b>capaz</b>; objeto lícito, possível, determinado ou determinável; forma prescrita ou não proibida", "Nulo ou anulável"], ["<b>Eficácia</b>", "Condição, termo, encargo", "Ainda não produz efeito"]]) +
      t(["Elemento", "Evento", "Efeito", "Exemplo"], [["<b>Condição</b> suspensiva", "Futuro e <b>incerto</b>", "Suspende <b>aquisição e exercício</b>", "Dou o carro se passar"], ["Condição resolutiva", "Futuro e incerto", "Acaba o efeito", "Usa até casar"], ["<b>Termo</b> inicial", "Futuro e <b>certo</b>", "Suspende só o <b>exercício</b>", "Em 1º/3"], ["<b>Encargo</b>", "Dever para quem recebe de graça", "Não suspende nada", "Dou o terreno para fazer creche"]]) +
      t(["Defeito", "O que é", "Exemplo"], [["<b>Erro</b>", "Engana-se <b>sozinho</b>, em ponto essencial", "Compra latão pensando ser ouro"], ["<b>Dolo</b>", "<b>Outro</b> o engana", "Vendedor jura ser ouro"], ["<b>Coação</b>", "Ameaça séria", "Assine ou queimo a loja"], ["<b>Estado de perigo</b>", "Salvar-se ou à família; o <b>outro sabe</b>", "Cheque enorme no hospital"], ["<b>Lesão</b>", "Necessidade ou <b>inexperiência</b> + prestação desproporcional; não exige que o outro saiba", "Vende casa por 10%"], ["<b>Fraude contra credores</b>", "Devedor quebrado se desfaz dos bens", "Doa tudo ao irmão"]]) + dica("todos <b>anuláveis</b>, em <b>4 anos</b>. <b>Simulação</b> é diferente: <b>nula</b>.") +
      t(["", "<b>Nulo</b>", "<b>Anulável</b>"], [["Exemplo", "Absolutamente incapaz; objeto ilícito; forma; simulação; fraude à lei", "Relativamente incapaz; defeitos"], ["Quem alega", "Interessado, MP; juiz <b>de ofício</b>", "Só o prejudicado"], ["Prazo", "<b>Não convalesce</b>", "4 anos; sem prazo na lei, <b>2 anos</b>"], ["Confirmar", "Não; pode <b>converter</b>", "Sim"]]) + ex("menor de 15 vende moto: nulo. De 17, sem assistência: anulável.")],
      ["Prescrição e decadência",
      t(["", "<b>Prescrição</b>", "<b>Decadência</b>"], [["Perde", "A <b>pretensão</b> de cobrar", "O próprio <b>direito</b>"], ["Tipo de ação", "Condenar (cobrança)", "Criar ou desfazer (anular)"], ["Prazo", "Só da <b>lei</b>; partes não mudam", "Lei ou <b>contrato</b>"], ["Suspende ou interrompe", "<b>Sim</b>", "<b>Não</b>, salvo lei; não corre contra absolutamente incapaz"], ["Renúncia", "Pode, <b>depois</b> de consumada", "A da lei: <b>nula</b>"], ["Juiz de ofício", "Sim", "A legal, sim; a do contrato, não"]]) +
      t(["Prazo (art. 205 e 206)", "Pretensão"], [["1 ano", "Hotel, segurado (a Lei 15.040/2024 cuida do seguro)"], ["2 anos", "Alimentos"], ["<b>3 anos</b>", "Aluguel; reparação civil; enriquecimento sem causa; título de crédito"], ["4 anos", "Tutela"], ["<b>5 anos</b>", "Dívida líquida em documento; honorários"], ["<b>10 anos</b>", "Regra geral; descumprimento de contrato (STJ)"], ["20 anos", "Reparação à vítima de crime sexual contra criança ou adolescente (Lei 15.579/2026)"]]) +
      p("<b>Impede ou suspende</b>: entre cônjuges; pais e filhos; contra absolutamente incapaz; condição suspensiva. <b>Interrompe uma vez</b>: despacho que manda citar, protesto, reconhecer a dívida. Volta do <b>zero</b>.") + ex("dívida de 5 anos: no 4º, o devedor pede prazo por escrito. Recomeça por 5.")]],
    pontos: [
      ["neg", "Negócio x ato em sentido estrito?", "Partes escolhem os efeitos; a lei fixa.", "Contrato x domicílio."],
      ["val", "Requisitos de validade?", "Agente capaz, objeto lícito e possível, forma.", "Art. 104."],
      ["cond", "Condição e termo?", "Incerta: suspende aquisição; certo: só exercício.", "Se passar x em 1º/3."],
      ["erro", "Erro e dolo?", "Engana-se sozinho; é enganado.", "Latão."],
      ["per", "Estado de perigo e lesão?", "Salvar pessoa, outro sabe; desproporção, não precisa saber.", "Hospital x casa."],
      ["sim", "Simulação é nula ou anulável?", "Nula.", "Venda de fachada."],
      ["nul", "Nulo convalesce?", "Não; pode converter.", "Anulável confirma."],
      ["pre", "Prescrição e decadência?", "Pretensão; direito.", "Cobrar x anular."],
      ["praz", "Prazos de 3, 5 e 10?", "Reparação e aluguel; dívida escrita; geral.", "Contrato: 10."],
      ["int", "O que interrompe?", "Citação ordenada, protesto, reconhecimento; uma vez.", "Volta do zero."]
    ],
    mapa: ["Fatos jurídicos", [["Validade", [["Agente"], ["Objeto"], ["Forma"]]], ["Eficácia", [["Condição"], ["Termo"], ["Encargo"]]], ["Defeitos", [["Anuláveis: 4 anos"], ["Simulação: nula"]]], ["Tempo", [["Prescrição: cobrar"], ["Decadência: direito"]]]]],
    itens: [
      ["E", "sim", "O negócio jurídico simulado é anulável no prazo decadencial de quatro anos.", "1) Art. 167: <b>nulo</b>. 2) Não tem prazo. 3) Vale o que se escondeu, se válido na forma e na substância.", "“Venda” que era doação: vale a doação, se válida.", "Está ao lado dos defeitos nos livros.", "Teatro não vira verdade com o tempo.", "Simulou, nulo."],
      ["C", "per", "Na lesão, não é necessário que a parte beneficiada conheça a necessidade ou a inexperiência da outra.", "1) Art. 157 não fala em conhecer. 2) No estado de perigo, sim. 3) Pode salvar o negócio com suplemento de preço.", "Casa de 500 mil por 80 mil.", "Exigir má-fé.", "Preço absurdo fala sozinho.", "Perigo sabe; lesão pesa."],
      ["E", "cond", "O termo inicial suspende a aquisição e o exercício do direito.", "1) Só o <b>exercício</b>. 2) O evento é certo, o direito já é seu. 3) A condição suspende os dois.", "Contrato vale desde hoje, uso em 1º/3.", "Trocar com condição.", "Ingresso comprado, show amanhã.", "Certo: já é seu."],
      ["C", "praz", "A pretensão decorrente de inadimplemento contratual sujeita-se, em regra, ao prazo de dez anos.", "1) STJ, Corte Especial: art. 205. 2) Os 3 anos são da responsabilidade <b>fora</b> do contrato. 3) Dívida líquida escrita: 5.", "Construtora não entregou: 10.", "Aplicar 3 a toda indenização.", "Quem assinou tem mais tempo.", "Contrato 10, acidente 3."],
      ["C", "pre", "A renúncia à decadência fixada em lei é nula.", "1) Art. 209. 2) Prazo legal é de ordem pública. 3) A prescrição se renuncia depois de completa.", "Cláusula que renuncia aos 4 anos: nula.", "Aplicar a regra da prescrição.", "Prazo de validade não se negocia.", "Decadência legal não se abre mão."],
      ["C", "nul", "O negócio celebrado por relativamente incapaz sem assistência é anulável e pode ser confirmado.", "1) Entre 16 e 18 anos. 2) Art. 171. 3) Ao completar 18, pode confirmar. 4) Menor de 16: nulo.", "17 anos vende celular.", "Chamar todo ato de menor de nulo.", "Assinatura que faltou pode vir depois.", "Relativo, anulável."]
    ]
  });

  n("DF.lrftransp", {
    secoes: [["LRF: transparência, relatórios e fiscalização",
      p("<b>Instrumentos de transparência</b> (art. 48): planos, orçamentos e LDO; prestações de contas e parecer prévio; <b>RREO</b> e <b>RGF</b>; e versões <b>simplificadas</b>. Também: audiências públicas, dados em <b>tempo real</b> (até o primeiro dia útil seguinte ao registro), sistema integrado e, desde 2026, dados dos <b>benefícios fiscais</b> (LC 224/2025).") +
      t(["Art. 48-A", "O que publicar"], [["Despesa", "Processo, bem ou serviço, <b>quem recebeu</b>, licitação"], ["Receita", "Lançamento e recebimento, inclusive extraordinários"]]) +
      t(["", "<b>RREO</b>", "<b>RGF</b>"], [["Nome", "Resumido da Execução Orçamentária", "Gestão Fiscal"], ["Prazo", "30 dias após o <b>bimestre</b>", "30 dias após o <b>quadrimestre</b>"], ["Quem", "O <b>ente</b>, todos os Poderes juntos", "<b>Cada Poder</b> e órgão"], ["Base", "Constituição, art. 165, §3º, e LRF", "LRF"], ["Conteúdo", "Balanço orçamentário, receitas, despesas por função, RCL, resultados, restos a pagar", "Pessoal, dívida, garantias, operações de crédito e medidas; no último, caixa e restos a pagar"], ["Assina", "", "Chefe do Poder, responsáveis financeiro e pelo <b>controle interno</b>"]]) + dica("<b>R</b>esumido = bimest<b>r</b>e, 6 por ano. <b>Gestão</b> = quadrimestre, 3 por ano.") +
      p("Município com <b>menos de 50 mil</b> habitantes pode publicar RGF por <b>semestre</b>.") +
      p("<b>Atraso</b> no RREO ou RGF: sem transferências <b>voluntárias</b> e sem operações de crédito, salvo refinanciar o principal da dívida mobiliária.") +
      p("<b>Contas</b> do chefe do Executivo ficam disponíveis <b>o ano todo</b> no Legislativo e no órgão técnico.") +
      t(["Escrituração (art. 50)", "Regra"], [["Caixa", "Registro próprio; vinculado separado"], ["Despesa e compromisso", "<b>Competência</b>"], ["Fluxo financeiro", "Regime de <b>caixa</b>, em complemento"], ["Demonstrações", "Por órgão, fundo e entidade, inclusive <b>estatal dependente</b>"], ["Sistema de custos", "Obrigatório"]]) +
      p("<b>Consolidação nacional</b>: a União publica até <b>30/6</b>. Estados, DF e municípios enviam até <b>30/4</b> (LC 178/2021). O não envio traz as mesmas restrições.") +
      p("<b>Parecer prévio</b>: a LRF fala em 60 dias (art. 57). O STF, na ADI 2.238, derrubou os arts. <b>56, caput, e 57</b>: só as contas do <b>chefe do Executivo</b> recebem parecer prévio; as dos demais Poderes são <b>julgadas</b> pelo Tribunal de Contas.") +
      t(["Fiscalização (art. 59)", ""], [["Quem", "Legislativo, com o Tribunal de Contas, e controle interno de cada Poder"], ["<b>Alerta</b>", "Passou de <b>90%</b> do limite de pessoal, dívida, crédito ou garantia; metas em risco; indício de irregularidade"], ["Também", "Tribunal de Contas confere os cálculos de pessoal"]]) + ex("limite do Executivo 49% da RCL: alerta aos 44,1%; limite prudencial (95%) aos 46,55%.") +
      p("Alerta <b>não</b> é punição nem proíbe gastos.")]],
    pontos: [
      ["ins", "Instrumentos de transparência?", "Planos, orçamentos, contas, RREO, RGF e versões simples.", "Tempo real."],
      ["rreo", "Prazo do RREO?", "30 dias após cada bimestre.", "Todos os Poderes."],
      ["rgf", "Prazo do RGF?", "30 dias após cada quadrimestre.", "Cada Poder."],
      ["pes", "Pessoal aparece onde?", "RGF.", "Limites."],
      ["atr", "Atrasou?", "Sem voluntárias e sem crédito.", "Salvo dívida mobiliária."],
      ["ale", "Quando o Tribunal alerta?", "Acima de 90%.", "44,1%."],
      ["cont", "Quem recebe parecer prévio?", "Só o chefe do Executivo.", "ADI 2.238."],
      ["cons", "Prazo da consolidação?", "União 30/6; demais enviam até 30/4.", "Art. 51."],
      ["esc", "Despesa segue qual regime?", "Competência.", "Fluxo: caixa."]
    ],
    mapa: ["Transparência fiscal", [["RREO", [["Bimestre"], ["Ente todo"], ["Receita e despesa"]]], ["RGF", [["Quadrimestre"], ["Cada Poder"], ["Limites"]]], ["Punição", [["Sem voluntária"], ["Sem crédito"]]], ["Fiscal", [["Alerta 90%"], ["Prudencial 95%"]]]]],
    itens: [
      ["E", "rgf", "O Relatório de Gestão Fiscal é emitido ao final de cada bimestre pelo chefe do Executivo, em nome de todos os Poderes.", "1) <b>Quadrimestre</b>. 2) <b>Cada</b> Poder e órgão emite o seu. 3) O descrito é o RREO.", "Câmara Legislativa publica o dela.", "Trocar os dois relatórios.", "Boletim de cada aluno x da turma.", "Gestão: 4 meses, cada um."],
      ["C", "ale", "Os Tribunais de Contas alertam o Poder cuja despesa com pessoal ultrapassar 90% do limite.", "1) Art. 59, §1º, II. 2) 95%: vedações. 3) 100%: reduzir.", "49% × 0,9 = 44,1%.", "Trocar 90 e 95.", "Luz amarela, laranja e vermelha.", "90 avisa, 95 trava."],
      ["C", "pes", "O comparativo da despesa total com pessoal com os limites consta do Relatório de Gestão Fiscal.", "1) Art. 55, I. 2) RGF cuida de <b>limites</b>. 3) RREO cuida da <b>execução</b>.", "RCL aparece no RREO; o limite sobre ela, no RGF.", "RCL no RREO confunde.", "Extrato x regra do cartão.", "Limite: gestão."],
      ["E", "cont", "As contas do Poder Judiciário recebem parecer prévio do Tribunal de Contas para julgamento pelo Legislativo.", "1) Só o <b>chefe do Executivo</b>. 2) As outras são <b>julgadas</b> pelo próprio Tribunal. 3) ADI 2.238 derrubou o art. 56, caput.", "Presidente do TJ: julgado pelo Tribunal de Contas.", "O texto da LRF ainda diz isso.", "Só um aluno tem banca especial.", "Parecer: Executivo."],
      ["C", "atr", "A não publicação do RREO no prazo impede o ente de receber transferências voluntárias.", "1) Art. 51, §2º, aplicado pelo 52, §2º. 2) Também veda crédito. 3) Repasse obrigatório continua.", "Perde convênio, não o fundo constitucional.", "Achar que bloqueia todo repasse.", "Sem boletim, sem passeio.", "Atrasou, voluntária parou."],
      ["C", "esc", "A despesa e a assunção de compromisso são registradas pelo regime de competência.", "1) Art. 50, II. 2) O fluxo financeiro é apurado, em complemento, por caixa. 3) A receita orçamentária fica pela arrecadação.", "Serviço de dezembro pago em janeiro: dezembro.", "Lembrar da receita por caixa.", "Compra no cartão conta no dia.", "Gastou, registrou."]
    ]
  });

  n("CPU.prog", {
    secoes: [["Programação financeira e descentralização de créditos",
      p("<b>Programação financeira</b>: ajustar o ritmo do gasto ao dinheiro que entra. Em até <b>30 dias</b> da publicação do orçamento, o Executivo fixa a programação e o <b>cronograma mensal de desembolso</b> (LRF, art. 8º). A Lei 4.320 fala em cotas <b>trimestrais</b> (art. 47).") + ex("arrecada 60% no 2º semestre: não dá para pagar tudo em março.") +
      p("<b>Limitação de empenho</b> (contingenciamento): se ao fim do <b>bimestre</b> a receita não sustenta a meta, cada Poder limita em <b>30 dias</b>, por ato próprio. Voltou a receita: recompõe na proporção. Não se limita: obrigação constitucional e legal, <b>serviço da dívida</b> e o que a LDO ressalvar.") +
      p("<b>Crédito</b> é a <b>autorização</b> para gastar; <b>recurso</b> é o <b>dinheiro</b>.") +
      t(["Movimento", "De quem para quem", "Do quê"], [["<b>Dotação</b>", "Orçamento central ao órgão", "Crédito"], ["<b>Provisão</b>", "Dentro do <b>mesmo</b> órgão", "Crédito (interna)"], ["<b>Destaque</b>", "Para <b>outro</b> órgão", "Crédito (externa)"], ["<b>Cota</b>", "Tesouro ao órgão setorial", "Dinheiro"], ["<b>Sub-repasse</b>", "Dentro do <b>mesmo</b> órgão", "Dinheiro"], ["<b>Repasse</b>", "Para <b>outro</b> órgão ou entidade", "Dinheiro"]]) + dica("pares: <b>provisão + sub-repasse</b> (dentro); <b>destaque + repasse</b> (fora).") +
      ex("Secretaria de Saúde passa crédito ao hospital dela: provisão; o dinheiro: sub-repasse. Passa a outra secretaria para fazer a obra: destaque e repasse.") +
      p("Descentralizar <b>não muda</b> a finalidade: mantém a classificação do gasto e não é <b>crédito adicional</b>. É troca de <b>quem executa</b>.") +
      t(["Descentralização x transferência", ""], [["Descentralização", "Mesmo ente; não gera despesa na origem"], ["Transferência voluntária", "A <b>outro ente</b>, por convênio; é despesa"]]) +
      t(["Unidade", "Papel"], [["<b>Orçamentária</b>", "Recebe dotação própria na LOA"], ["<b>Gestora executora</b>", "Empenha, liquida e paga"], ["Administrativa", "Recebe por descentralização"], ["<b>Ordenador de despesa</b>", "Autoriza e responde"]]) +
      p("<b>Conta única</b>: dinheiro do Tesouro num só lugar, <b>unidade de tesouraria</b>. Disponibilidade da União: Banco Central. Dos estados, DF e municípios: instituições <b>oficiais</b> (Constituição, art. 164, §3º).") + p("No DF, o sistema é o <b>SIGGO</b>; na União, o SIAFI.")]],
    pontos: [
      ["pro", "Quando sai a programação financeira?", "30 dias da publicação do orçamento.", "Desembolso mensal."],
      ["cr", "Crédito e recurso?", "Autorização; dinheiro.", "Pode x tem."],
      ["prov", "O que é provisão?", "Crédito dentro do órgão.", "Secretaria ao hospital."],
      ["des", "O que é destaque?", "Crédito para outro órgão.", "Saúde à de Obras."],
      ["rep", "Repasse e sub-repasse?", "Dinheiro para fora; para dentro.", "Pares."],
      ["cont", "Quando limita empenho?", "Ao fim do bimestre, em 30 dias.", "Dívida fica fora."],
      ["cla", "Descentralizar muda a classificação?", "Não.", "Muda quem executa."],
      ["uo", "Unidade orçamentária e gestora?", "Dotação própria; empenha e paga.", "Papéis."]
    ],
    mapa: ["Execução financeira", [["Crédito", [["Dotação"], ["Provisão: dentro"], ["Destaque: fora"]]], ["Dinheiro", [["Cota"], ["Sub-repasse: dentro"], ["Repasse: fora"]]], ["Controle", [["Bimestre"], ["Limita empenho"]]], ["Caixa", [["Conta única"]]]]],
    itens: [
      ["E", "prov", "Provisão é a descentralização de créditos entre órgãos de estruturas administrativas distintas.", "1) Isso é <b>destaque</b>. 2) Provisão é <b>interna</b>. 3) Junto dela vem o sub-repasse.", "Secretaria e sua regional: provisão.", "Nomes sem pista.", "Mesada em casa x empréstimo ao vizinho.", "Destaque se destaca do órgão."],
      ["C", "rep", "Ao destaque de crédito corresponde o repasse de recursos financeiros.", "1) Os dois são externos. 2) Provisão pede sub-repasse. 3) Cota vem do Tesouro.", "Obras executa para Saúde.", "Cruzar os pares.", "Convite e passagem da mesma viagem.", "Fora: destaque e repasse."],
      ["E", "cr", "A liberação de cota corresponde à autorização legislativa para gastar.", "1) Autorização é <b>crédito</b>. 2) Cota é <b>dinheiro</b>. 3) Um sem o outro não paga.", "Dotação 100, cota 30.", "Usar crédito e recurso como iguais.", "Lista de compras x carteira.", "Crédito pode; recurso paga."],
      ["C", "cont", "A despesa com o pagamento do serviço da dívida não se sujeita à limitação de empenho.", "1) LRF, art. 9º, §2º. 2) Também ficam fora as obrigações legais. 3) A LDO pode ressalvar outras.", "Corta viagem, não juros.", "Achar que corta tudo por igual.", "Aperto: a prestação da casa continua.", "Dívida não espera."],
      ["C", "cla", "A descentralização de créditos preserva a classificação institucional, funcional e programática original.", "1) Troca só o executor. 2) Segue o objeto. 3) Não é remanejamento, que exige lei.", "Obra da Saúde feita por Obras: função Saúde.", "Confundir com transposição.", "Amigo cozinha com a sua receita.", "Muda a mão, não o destino."],
      ["C", "pro", "Até trinta dias após a publicação do orçamento, o Executivo estabelece o cronograma de execução mensal de desembolso.", "1) LRF, art. 8º. 2) Verba vinculada só atende seu objeto, mesmo no ano seguinte. 3) A receita vira metas <b>bimestrais</b>.", "LOA em 28/12: até 27/1.", "Trocar mensal e bimestral.", "Salário anual dividido em meses.", "Gasto mês, receita bimestre."]
    ]
  });

  n("TI.bpm", {
    secoes: [["Gestão de processos de negócio",
      p("<b>Processo</b>: atividades que transformam <b>entrada em saída</b> com valor para alguém. Atravessa setores.") + ex("pedido de restituição: entra requerimento, passa por protocolo, análise e pagamento, sai dinheiro na conta.") +
      t(["Tipo", "Papel", "Exemplo"], [["<b>Primário</b> (finalístico)", "Entrega ao <b>cliente</b>", "Fiscalizar, atender"], ["<b>Suporte</b>", "Ajuda os outros", "Compras, tecnologia"], ["<b>Gerenciamento</b>", "Mede e coordena", "Planejamento"]]) +
      t(["Nível", "Do maior ao menor"], [["1", "Macroprocesso: arrecadar"], ["2", "Processo: cobrar dívida"], ["3", "Subprocesso: parcelar"], ["4", "Atividade: analisar pedido"], ["5", "Tarefa: conferir documento"]]) +
      p("<b>BPM</b>: disciplina para <b>gerir</b> processos de forma contínua. Não é software; o sistema que apoia é o <b>BPMS</b>. A notação de desenho é o <b>BPMN</b>.") +
      p("<b>Ciclo</b>: planejar, <b>analisar</b> (como é, <b>AS-IS</b>), <b>desenhar</b> (como será, <b>TO-BE</b>), implementar, monitorar, <b>refinar</b>.") +
      t(["Mudança", "Tamanho"], [["<b>Melhoria contínua</b> (Kaizen)", "Pequena e constante"], ["<b>Redesenho</b>", "O processo inteiro"], ["<b>Reengenharia</b>", "<b>Radical</b>, do zero"], ["<b>PDCA</b>", "Planejar, fazer, checar, agir"]]) +
      t(["BPMN", "Símbolo", "Significa"], [["<b>Evento</b>", "Círculo", "Início (borda fina), intermediário (dupla), fim (<b>grossa</b>)"], ["<b>Atividade</b>", "Retângulo de cantos redondos", "Trabalho; com <b>+</b>: subprocesso"], ["<b>Gateway</b>", "Losango", "Divide ou une"], ["Fluxo de sequência", "Seta <b>cheia</b>", "Ordem, no <b>mesmo</b> pool"], ["Fluxo de mensagem", "Seta <b>tracejada</b>", "Entre <b>pools diferentes</b>"], ["<b>Pool</b>", "Piscina", "Participante"], ["<b>Lane</b>", "Raia", "Setor dentro dele"]]) +
      t(["Gateway", "Marca", "Regra", "Exemplo"], [["<b>Exclusivo</b>", "X ou vazio", "<b>Um</b> caminho", "Deferido ou não"], ["<b>Paralelo</b>", "+", "<b>Todos</b>", "Pagar e avisar"], ["<b>Inclusivo</b>", "O", "Um <b>ou mais</b>", "Pedir RG, CPF ou os dois"], ["Baseado em eventos", "Pentágono", "O que acontecer <b>primeiro</b>", "Resposta ou prazo"]]) + ex("depois de abrir em paralelo, o + de união <b>espera todos</b>.") +
      p("<b>Medir</b>: <b>eficiência</b> (recursos), <b>eficácia</b> (resultado), <b>efetividade</b> (impacto). <b>Tempo de ciclo</b>: do início ao fim. <b>Gargalo</b>: ponto mais lento, que limita tudo.") + p("<b>Dono do processo</b> responde por ele de ponta a ponta.") +
      t(["Maturidade (CBOK/CMM)", ""], [["1 Inicial", "Improviso"], ["2 Repetível ou gerenciado", ""], ["3 Padronizado", ""], ["4 Medido", ""], ["5 Otimizado", "Melhora sempre"]])]],
    pontos: [
      ["def", "O que é processo?", "Atividades que transformam entrada em saída de valor.", "Restituição."],
      ["tip", "Tipos?", "Primário, suporte, gerenciamento.", "Fiscalizar, compras, planejar."],
      ["bpm", "BPM, BPMS e BPMN?", "Disciplina, sistema, notação.", "Não confundir."],
      ["asis", "AS-IS e TO-BE?", "Como é; como será.", "Analisar x desenhar."],
      ["ree", "O que é reengenharia?", "Mudança radical.", "Kaizen: pequena."],
      ["exc", "Gateway X, + e O?", "Um; todos; um ou mais.", "Exclusivo, paralelo, inclusivo."],
      ["pool", "Pool e lane?", "Participante; setor.", "Piscina e raia."],
      ["msg", "Seta tracejada?", "Mensagem entre pools.", "Cheia: ordem interna."],
      ["evt", "Como reconheço o evento de fim?", "Círculo de borda grossa.", "Início: fina."],
      ["efi", "Eficiência, eficácia, efetividade?", "Meio, resultado, impacto.", "Barato, feito, mudou."]
    ],
    mapa: ["Processos", [["Tipos", [["Primário"], ["Suporte"], ["Gerenciamento"]]], ["Ciclo", [["AS-IS"], ["TO-BE"], ["Medir"]]], ["BPMN", [["Círculo: evento"], ["Retângulo: atividade"], ["Losango: decisão"]]], ["Gateways", [["X: um"], ["+: todos"], ["O: um ou mais"]]]]],
    itens: [
      ["E", "exc", "No BPMN, o gateway paralelo direciona o fluxo a apenas um dos caminhos, conforme a condição.", "1) Um só: <b>exclusivo</b> (X). 2) Paralelo (+): <b>todos</b>, sem condição. 3) Na união, espera todos.", "Pagar e notificar ao mesmo tempo.", "Losangos parecidos.", "Bifurcação x duas mãos trabalhando.", "+ soma todos."],
      ["C", "msg", "No BPMN, a comunicação entre pools distintos é representada por fluxo de mensagem.", "1) Seta tracejada. 2) Sequência não cruza pool. 3) Entre <b>raias</b> do mesmo pool, cruza.", "Contribuinte envia documento à Secretaria.", "Usar seta cheia.", "Carta entre casas, passos dentro de casa.", "Piscinas trocam mensagem."],
      ["E", "bpm", "BPM é um software destinado a automatizar processos.", "1) É <b>disciplina de gestão</b>. 2) Software: BPMS. 3) Pode haver BPM sem automatizar.", "Mapear no papel e melhorar.", "Siglas quase iguais.", "Dieta não é a balança.", "S de sistema."],
      ["C", "tip", "Processos de suporte geram valor para outros processos, e não diretamente para o cliente externo.", "1) Compras, pessoal, tecnologia. 2) Primário toca o cliente. 3) Não significa menos importante.", "Comprar computador para o atendimento.", "Achar que suporte é atendimento.", "Bastidor do teatro.", "Suporte sustenta."],
      ["C", "asis", "A modelagem do estado atual do processo é denominada AS-IS, e a do estado futuro, TO-BE.", "1) As is: como está. 2) To be: a ser. 3) Primeiro entende, depois muda.", "Hoje 12 passos; amanhã 5.", "Inverter.", "Antes e depois da reforma.", "IS é hoje."],
      ["E", "ree", "A reengenharia busca melhorias incrementais e contínuas nos processos existentes.", "1) É <b>radical</b>. 2) Incremental: Kaizen, PDCA. 3) Começa em folha em branco.", "Extinguir o balcão e refazer digital.", "As duas melhoram processos.", "Demolir x pintar.", "Reengenharia recomeça."]
    ]
  });

  n("CC.equiv", {
    secoes: [["Equivalente de produção e departamentalização",
      t(["Produção", "Como é", "Exemplo"], [["Por <b>ordem</b>", "Encomenda; custo por ordem", "Navio, gráfica"], ["<b>Contínua</b> (por processo)", "Igual e sem parar; custo por <b>período</b>", "Cimento, leite"]]) +
      p("<b>Equivalente de produção</b>: transforma unidades <b>inacabadas</b> em quantas <b>completas</b> seriam.") + ex("100 peças pela metade = 50 equivalentes.") +
      p("<b>Conta</b>: iniciou 1.000; terminou 800; 200 em andamento, 50% prontas. Custo do mês R$ 90.000.") +
      t(["Passo", "Cálculo", "Resultado"], [["Equivalente", "800 + 200 × 50%", "<b>900</b>"], ["Custo unitário", "90.000 ÷ 900", "<b>R$ 100</b>"], ["Acabados", "800 × 100", "80.000"], ["Em elaboração", "100 × 100", "10.000"]]) + dica("confira: 80.000 + 10.000 = 90.000. Se não fechar, há erro.") +
      p("<b>Graus diferentes</b>: material pode estar 100% e a mão de obra 50%: calcule um equivalente para <b>cada</b> elemento.") + ex("material 100.000 ÷ 1.000 = 100; conversão 45.000 ÷ 900 = 50. Acabada: 150. Em elaboração: 200 × 100 + 100 × 50 = 25.000. Total: 120.000 + 25.000 = 145.000.") +
      t(["Com estoque inicial", "Como faz"], [["<b>PEPS</b>", "Primeiro completa o que veio do mês passado: conta só o que <b>faltava</b>"], ["<b>Média</b>", "Junta custos e unidades dos dois meses"]]) + ex("PEPS: 100 iniciais 40% prontas: no mês entram 60 equivalentes para terminá-las.")],
      ["Departamentalização dos custos indiretos",
      t(["Departamento", "Papel", "Exemplo"], [["<b>Produção</b>", "Mexe no produto", "Corte, montagem"], ["<b>Serviço</b>", "Ajuda os outros; não toca no produto", "Manutenção, limpeza"]]) +
      p("<b>Caminho</b>: 1) separa custo e despesa; 2) <b>diretos</b> vão ao produto; 3) <b>indiretos</b> vão aos departamentos; 4) os de <b>serviço</b> são rateados aos demais, em ordem; 5) os de <b>produção</b> passam ao produto.") +
      ex("Limpeza R$ 6.000 rateada por área: Corte 100 m², Montagem 200 m²: 2.000 e 4.000.") +
      p("Serve para <b>melhor rateio</b> e <b>controle</b>, pois cada chefe responde pelo seu.") +
      t(["Rateio dos de serviço", "Como"], [["<b>Direto</b>", "Só para a produção"], ["<b>Sequencial</b>", "Em ordem; quem já distribuiu <b>não recebe</b> de volta"], ["<b>Recíproco</b>", "Entre todos, com equações"]]) +
      t(["Base de rateio", "Custo"], [["Área", "Aluguel, limpeza"], ["Empregados", "Refeitório"], ["Potência instalada", "Energia"], ["Requisições", "Almoxarifado"]]) +
      p("<b>Centro de custo</b>: menor unidade que acumula custos; um departamento pode ter vários.")]],
    pontos: [
      ["def", "O que é equivalente de produção?", "Inacabadas convertidas em completas.", "100 a 50% = 50."],
      ["uni", "Como acha o custo unitário?", "Custo ÷ equivalente.", "90.000 ÷ 900."],
      ["ela", "Quanto vale a elaboração?", "Equivalente dela × unitário.", "10.000."],
      ["gra", "E graus diferentes?", "Um equivalente por elemento.", "Material e conversão."],
      ["ord", "Ordem e processo?", "Encomenda; contínua.", "Navio x cimento."],
      ["dep", "Departamento de serviço?", "Apoia; custo é rateado.", "Limpeza."],
      ["seq", "Rateio sequencial?", "Quem distribuiu não recebe.", "Em ordem."],
      ["bas", "Base do refeitório e do aluguel?", "Empregados; área.", "Causa do custo."],
      ["pep", "PEPS com estoque inicial?", "Só o que faltava no mês.", "40% prontas: 60%."]
    ],
    mapa: ["Produção contínua", [["Equivalente", [["Prontas + inacabadas × grau"], ["Custo ÷ equivalente"], ["Conferir soma"]]], ["Inicial", [["PEPS: o que faltava"], ["Média: junta"]]], ["Departamentos", [["Produção"], ["Serviço"]]], ["Rateio", [["Direto"], ["Sequencial"], ["Recíproco"]]]]],
    itens: [
      ["C", "uni", "Com 800 unidades acabadas e 200 com 50% de acabamento, sem estoque inicial, um custo de R$ 90.000 gera custo unitário de R$ 100.", "1) 200 × 50% = 100. 2) 800 + 100 = 900. 3) 90.000 ÷ 900 = 100.", "Elaboração: 100 × 100 = 10.000.", "Dividir por 1.000: 90.", "Dois meio copos: um copo.", "Primeiro o equivalente."],
      ["E", "ela", "Com 200 unidades 50% prontas e custo por unidade equivalente de R$ 100, a produção em elaboração vale R$ 20.000.", "1) 200 × 50% = 100 equivalentes. 2) 100 × 100 = <b>10.000</b>. 3) 20.000 seriam peças prontas.", "80.000 + 10.000 = 90.000.", "Esquecer o grau de acabamento.", "Meio bolo, meio preço.", "Inacabada paga pela metade."],
      ["E", "dep", "Os custos dos departamentos de serviço são lançados diretamente aos produtos, sem passar pelos de produção.", "1) Serviço não toca no produto. 2) Vai antes à <b>produção</b>. 3) De lá, ao produto.", "Limpeza → Corte → mesa.", "Cortar o caminho.", "O faxineiro ajuda a cozinha, que faz o prato.", "Serviço, produção, produto."],
      ["C", "seq", "No rateio sequencial, o departamento de serviço que já teve seus custos distribuídos não recebe custos dos demais.", "1) A ordem evita voltar. 2) O recíproco aceita troca. 3) Começa pelo que serve a mais setores.", "Administração distribui antes da Manutenção.", "Confundir com recíproco.", "Fila que só anda para a frente.", "Saiu, não volta."],
      ["C", "gra", "Se o material foi todo aplicado no início e a mão de obra, só parcialmente, deve-se calcular o equivalente separado para cada um.", "1) Material: 100%. 2) Conversão: 50%. 3) Um só número distorce.", "1.000 para material, 900 para conversão.", "Usar 50% para tudo.", "Bolo com todos os ingredientes, meio assado.", "Cada custo, seu grau."],
      ["E", "ord", "A produção de cimento em fluxo constante é típica de custeio por ordem.", "1) Contínua: por <b>processo</b>. 2) Ordem: encomenda distinta. 3) Contínua acumula por mês.", "Vestido sob medida: ordem.", "Fábrica recebe “ordens” de produção.", "Rio x copo servido.", "Igual sempre: processo."]
    ]
  });
})();
