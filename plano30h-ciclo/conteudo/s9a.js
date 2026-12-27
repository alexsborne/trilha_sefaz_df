/* Semana de 17/2/2027. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut9", id, o); };

  n("DT.susp", {
    secoes: [["Suspensão da exigibilidade",
      p("O crédito <b>existe</b>, mas <b>não pode ser cobrado</b> por enquanto (CTN, art. 151).") +
      t(["Causa", "Observação", "Exemplo"], [["<b>Moratória</b>", "Mais prazo; geral ou individual, por lei", "Enchente: paga 6 meses depois"], ["<b>Depósito integral</b>", "Em <b>dinheiro</b>; fiança e seguro têm regra própria na execução (LC 236/2026)", "Deposita 10 mil e discute"], ["<b>Reclamações e recursos</b> administrativos", "Na forma da lei do processo", "Impugnou no prazo"], ["<b>Liminar</b> em mandado de segurança", "", ""], ["<b>Liminar ou tutela</b> em outra ação", "", ""], ["<b>Parcelamento</b>", "Lei específica", "60 vezes"]]) +
      dica("frase de memória: <b>MO-DE-RE-CO-PA</b>: moratória, depósito, reclamações e recursos, concessão de liminar ou tutela, parcelamento.") +
      p("<b>Não</b> dispensa as obrigações <b>acessórias</b>.") + ex("com liminar, a empresa segue emitindo nota e entregando a EFD.") +
      p("<b>Efeitos</b>: não inscreve nem executa; dá certidão <b>positiva com efeito de negativa</b>; a <b>prescrição</b> não corre enquanto não se pode cobrar. O fisco <b>pode lançar</b> para evitar a decadência.") +
      t(["Moratória", "Regra"], [["Geral", "Direito para todos do grupo; a União pode dar geral de outros entes se der também dos seus e das obrigações privadas"], ["<b>Individual</b>", "Por despacho, a quem prova os requisitos; <b>não gera direito adquirido</b>"], ["Alcance", "Em regra, créditos já <b>constituídos</b> ou com lançamento iniciado"], ["Não aproveita", "<b>Dolo, fraude ou simulação</b>"], ["Região", "Pode limitar a parte do território"]]) +
      t(["Moratória individual revogada", "Cobra", "Tempo conta na prescrição?"], [["Houve <b>dolo</b>", "Tributo, juros e <b>multa</b>", "<b>Não</b> conta contra o fisco"], ["Sem dolo", "Tributo e juros", "Conta; só revoga antes de prescrever"]]) +
      t(["Depósito", "Detalhe"], [["É direito do contribuinte", "Não precisa autorização"], ["Só suspende se <b>integral e em dinheiro</b>", "Súmula 112 do STJ"], ["Fim do processo: fisco ganha", "Converte em <b>renda</b>: extingue"], ["Contribuinte ganha", "Levanta com correção"], ["Não é condição para ir à Justiça", "SV 28"]]) +
      p("<b>Parcelamento</b>: não exclui juros e multa, salvo lei; usa as regras da moratória. Pedido confessa e <b>interrompe</b> a prescrição.") + ex("quebrou o acordo: prazo de 5 anos recomeça.") +
      p("Suspensão <b>depois</b> da execução para o processo; <b>antes</b> impede que ele comece. <b>Consulta</b> no prazo: sem juros nem penalidade enquanto pendente (art. 161, §2º), mas não está na lista do 151.")]],
    pontos: [
      ["lista", "Quais as causas de suspensão?", "Moratória, depósito, reclamações e recursos, liminar ou tutela, parcelamento.", "MODERECOPA."],
      ["ace", "Suspende a obrigação acessória?", "Não.", "Nota continua."],
      ["dep", "Como deve ser o depósito?", "Integral e em dinheiro.", "Súmula 112."],
      ["cert", "Que certidão cabe?", "Positiva com efeito de negativa.", "Licitação."],
      ["mor", "Moratória individual gera direito adquirido?", "Não.", "Revoga se faltar requisito."],
      ["dolo", "Revogada com dolo?", "Cobra multa, e o tempo não conta na prescrição.", "Documento falso."],
      ["parc", "Parcelamento exclui multa?", "Não, salvo lei.", "Interrompe a prescrição."],
      ["lan", "Pode lançar com a cobrança suspensa?", "Sim, evita a decadência.", "Liminar."],
      ["fim", "Depósito com vitória do fisco?", "Converte em renda e extingue.", "Art. 156, VI."]
    ],
    mapa: ["Suspensão", [["Causas", [["Moratória"], ["Depósito"], ["Recurso"], ["Liminar"], ["Parcelamento"]]], ["Efeito", [["Não cobra"], ["Certidão serve"], ["Pode lançar"]]], ["Não muda", [["Obrigação acessória"]]], ["Depósito", [["Integral"], ["Dinheiro"]]]]],
    itens: [
      ["C", "dep", "Somente o depósito integral e em dinheiro suspende a exigibilidade do crédito tributário.", "1) Súmula 112 do STJ. 2) Metade: suspende nada. 3) A fiança garante a execução, mas é outra regra. 4) É faculdade.", "Deve 10 mil, depositou 6: cobram.", "Achar que bem vale como dinheiro.", "Caução só com o valor cheio.", "Tudo e em dinheiro."],
      ["E", "ace", "Concedida liminar que suspende o ICMS, a empresa fica dispensada de escriturar as operações.", "1) Art. 151, parágrafo único. 2) Acessória continua. 3) Ela permite controlar o que se discute.", "EFD entregue com o débito suspenso.", "Sem pagar, para que declarar?", "Conta contestada, medidor ligado.", "Suspende dinheiro, não papel."],
      ["E", "lista", "A remissão é causa de suspensão da exigibilidade.", "1) Remissão: <b>perdão</b>. 2) <b>Extingue</b> (art. 156). 3) Isenção e anistia excluem.", "Perdoou a dívida de até R$ 100: acabou.", "Três listas parecidas.", "Pausar não é apagar.", "Fora do MODERECOPA."],
      ["C", "dolo", "Revogada moratória individual obtida com simulação, cobra-se também a penalidade, e o tempo decorrido não se computa para a prescrição.", "1) Art. 155, I. 2) Quem enganou não ganha tempo. 3) Sem dolo: sem multa, e o tempo conta.", "Laudo falso de calamidade.", "Trocar os dois casos.", "Trapaceou, o relógio volta.", "Dolo perde tudo."],
      ["E", "parc", "O parcelamento, salvo disposição em contrário, exclui a incidência de juros e multas.", "1) Art. 155-A, §1º: <b>não exclui</b>. 2) Programas especiais podem dar desconto. 3) Precisa estar na lei.", "10 mil + 2 mil de multa: parcela 12.", "Refis famosos dão desconto.", "Parcelar no cartão não dá abatimento.", "Regra: tudo entra."],
      ["C", "fim", "Vencida a Fazenda, o depósito é levantado pelo contribuinte; vencedora, é convertido em renda.", "1) Destino conforme o resultado. 2) Conversão <b>extingue</b>. 3) O contribuinte recebe corrigido.", "Ganhou: 10 mil + correção.", "Pensar que já extingue ao depositar.", "Aposta guardada com o juiz.", "Quem ganha leva."]
    ]
  });

  n("CEP.soc", {
    secoes: [["Sociedades personificadas e a limitada",
      p("<b>Sociedade</b>: pessoas que contribuem para <b>atividade econômica</b> e dividem resultados. Nasce como pessoa jurídica com o <b>registro</b>.") +
      t(["Tipo", "Critério", "Registro"], [["<b>Empresária</b>", "Atividade organizada de empresário", "<b>Junta Comercial</b>"], ["<b>Simples</b>", "Intelectual, artística, sem elemento de empresa", "<b>Cartório</b> de pessoas jurídicas"], ["<b>S/A</b>", "Sempre <b>empresária</b>", "Junta"], ["<b>Cooperativa</b>", "Sempre <b>simples</b>", "Junta (na prática)"]]) + ex("dois médicos atendendo: simples. Hospital com equipe e leitos: empresária.") +
      t(["Tipo societário", "Responsabilidade pelos débitos"], [["Em nome <b>coletivo</b>", "Todos <b>ilimitada</b>; só pessoas físicas"], ["Comandita <b>simples</b>", "Comanditado: ilimitada; comanditário: sua cota"], ["<b>Limitada</b>", "Suas cotas; <b>todos</b> solidários pelo que falta integralizar"], ["S/A", "Preço das ações"], ["Comandita por ações", "Diretor acionista: ilimitada"]]) + dica("sem registro: sociedade em <b>comum</b> (ilimitada e solidária) e <b>conta de participação</b> (só o ostensivo aparece). Estas são <b>não personificadas</b>.") +
      p("<b>Limitada</b>: contrato; cotas; pode ter <b>um só sócio</b> desde 2019. A antiga <b>EIRELI</b> acabou e virou limitada unipessoal.") + ex("capital de 100, falta 20 de um sócio: credor cobra os 20 de qualquer um.") +
      t(["Regra da limitada", "Conteúdo"], [["Contribuir com <b>serviço</b>", "<b>Proibido</b> (na sociedade simples, pode)"], ["Bem supervalorizado", "Todos respondem por <b>5 anos</b>"], ["Sócio <b>remisso</b> (não pagou)", "Notifica; 30 dias; cobra, reduz ou exclui"], ["Ceder cotas", "A sócio: livre. A estranho: se não houver oposição de mais de <b>1/4</b>"], ["Mudar o <b>contrato</b>", "Mais da <b>metade</b> do capital (Lei 14.451/2022)"], ["Administrador <b>não sócio</b>", "<b>2/3</b> se o capital não está integralizado; mais da metade se está"], ["Excluir <b>minoritário</b> por falta grave", "Mais da metade do capital, previsto no contrato, com defesa"], ["Assembleia", "Obrigatória com mais de 10 sócios"], ["Aumentar capital", "Só depois de integralizado; preferência em <b>30 dias</b>"], ["Conselho fiscal", "Facultativo"]]) +
      p("<b>Sócio que sai</b>: prazo indeterminado, aviso de <b>60 dias</b>. Responde por obrigações anteriores por <b>2 anos</b> após averbar.") + ex("saiu e averbou em 3/2027: até 3/2029.") +
      p("<b>Dissolução</b>: vencimento, consenso, maioria (prazo indeterminado), perda de autorização. Morte de sócio: em regra, <b>liquida a cota</b>, a sociedade segue.") +
      t(["Reorganização", "Resultado"], [["<b>Transformação</b>", "Muda o tipo, sem dissolver"], ["<b>Incorporação</b>", "Uma absorve outra"], ["<b>Fusão</b>", "As duas somem, nasce nova"], ["<b>Cisão</b>", "Divide, total ou parcial"]]) +
      p("<b>Nome</b>: firma (nome dos sócios) ou denominação (atividade). Limitada usa os dois, com “Ltda.”: faltou, administrador responde ilimitadamente. O <b>CNPJ</b> pode servir de nome. Nome não se vende.") + p("<b>Estabelecimento</b>: bens organizados. Vender (<b>trespasse</b>): o comprador responde pelas dívidas <b>contabilizadas</b>; o vendedor segue solidário <b>1 ano</b>; não concorre por <b>5 anos</b>.")]],
    pontos: [
      ["tip", "Simples ou empresária?", "Depende da atividade; S/A sempre empresária, cooperativa sempre simples.", "Médicos x hospital."],
      ["ltda", "Como responde o sócio da limitada?", "Por suas cotas, e solidário pelo capital a integralizar.", "Faltam 20."],
      ["serv", "Pode contribuir com serviço?", "Na limitada, não. Na simples, sim.", "Art. 1.055."],
      ["alt", "Quórum para mudar o contrato?", "Mais da metade do capital.", "Desde 2022."],
      ["uni", "Limitada com um sócio?", "Pode.", "EIRELI acabou."],
      ["ced", "Ceder cota a estranho?", "Sem oposição de mais de 1/4 do capital.", "Na falta de regra."],
      ["ret", "Por quanto tempo responde quem saiu?", "2 anos da averbação.", "Dívidas anteriores."],
      ["reo", "Fusão e incorporação?", "Nasce nova; uma absorve.", "A + B = C; A + B = A."],
      ["tre", "O que é trespasse?", "Venda do estabelecimento.", "Vendedor solidário 1 ano."],
      ["comum", "Sociedade sem registro?", "Em comum: ilimitada e solidária.", "Não personificada."]
    ],
    mapa: ["Sociedades", [["Tipos", [["Empresária: Junta"], ["Simples: cartório"], ["Sem registro: ilimitada"]]], ["Limitada", [["Cotas"], ["Solidária no que falta"], ["Pode um sócio"]]], ["Quóruns", [["Contrato: metade"], ["Estranho: 1/4 barra"]]], ["Mudar", [["Fusão"], ["Incorporação"], ["Cisão"], ["Trespasse"]]]]],
    itens: [
      ["C", "ltda", "Na limitada, todos os sócios respondem solidariamente pela integralização do capital.", "1) Art. 1.052. 2) Quem pagou a sua parte responde pelo que <b>falta</b> do outro. 3) Tudo integralizado: ninguém responde com bens próprios, em regra.", "Faltam 20 de João: cobram Maria.", "Achar que cada um só responde pela sua cota sempre.", "Vaquinha incompleta: todos completam.", "Falta capital, falta de todos."],
      ["E", "serv", "O contrato da limitada pode prever sócio que contribua apenas com serviços.", "1) Art. 1.055, §2º: <b>vedado</b>. 2) Na simples pura: permitido. 3) O capital garante os credores.", "Programador entra com dinheiro ou é empregado.", "Startup na prática promete isso.", "Trabalho não paga credor.", "Ltda.: dinheiro ou bens."],
      ["E", "tip", "A cooperativa que exerce atividade organizada para circulação de bens é sociedade empresária.", "1) Art. 982, parágrafo único. 2) Cooperativa: <b>sempre simples</b>. 3) S/A: sempre empresária. 4) Não importa o objeto.", "Cooperativa de leite enorme: simples.", "Aplica o critério da atividade.", "Uniforme não muda com o jogo.", "Coop simples, S/A empresária."],
      ["C", "tre", "O alienante do estabelecimento responde solidariamente pelas dívidas regularmente contabilizadas por um ano.", "1) Art. 1.146. 2) Vencidas: 1 ano da <b>publicação</b>. 3) A vencer: do vencimento. 4) No tributário, vale o CTN, art. 133.", "Vendeu a padaria em março.", "Achar que a venda livra logo.", "Passou o volante, ainda no carona.", "Um ano junto."],
      ["E", "reo", "Na incorporação, extinguem-se as sociedades envolvidas para formar uma nova.", "1) Isso é <b>fusão</b>. 2) Incorporação: a incorporadora <b>permanece</b>. 3) Sucede em direitos e obrigações.", "A absorve B: só A.", "Troca clássica.", "Rio que recebe afluente mantém o nome.", "Incorporou, engoliu."],
      ["C", "alt", "A modificação do contrato social da limitada depende de votos correspondentes a mais da metade do capital social.", "1) Lei 14.451/2022. 2) Antes: 3/4. 3) Conta <b>capital</b>, não cabeças. 4) O contrato pode exigir mais.", "Quem tem 51% altera.", "Livro antigo diz 75%.", "Voto pesa pelo dinheiro.", "Mais da metade."]
    ]
  });

  n("DF.lrfrec", {
    secoes: [["LRF: disposições preliminares, receita e renúncia",
      p("<b>Responsabilidade fiscal</b>: ação <b>planejada e transparente</b>, que previne riscos e corrige desvios, com metas e limites. Vale para União, estados, DF e municípios: todos os Poderes, Tribunais de Contas, Ministério Público, autarquias, fundações, fundos e <b>estatais dependentes</b>.") +
      p("<b>Estatal dependente</b>: recebe do controlador dinheiro para <b>pessoal, custeio ou capital</b>, menos aumento de participação.") + ex("empresa que não paga a própria folha.") +
      t(["Receita corrente líquida (RCL)", ""], [["Soma", "Todas as receitas <b>correntes</b>"], ["Tira", "Transferências obrigatórias a outros entes; contribuição do <b>servidor</b> à previdência; compensação entre regimes"], ["Período", "Mês de referência + <b>11 anteriores</b>"], ["DF", "Não conta o que recebe da União para polícia, bombeiros, saúde e educação (fundo constitucional) no cálculo de pessoal"]]) + ex("correntes 100 − contribuição do servidor 8 − compensação 2 = 90.") +
      p("<b>Art. 11</b>: requisito da gestão é <b>instituir, prever e arrecadar</b> todos os tributos da competência. Deixou <b>imposto</b> sem isso: não recebe <b>transferência voluntária</b>.") + dica("a punição é só para <b>impostos</b>, não taxas. E não atinge verba de <b>saúde, educação e assistência</b>.") +
      p("<b>Art. 12</b>: previsão considera mudança na lei, inflação e crescimento; mostra <b>3 anos</b> passados e <b>2</b> futuros, com método. O Legislativo só reestima por <b>erro ou omissão</b>. O Executivo envia estudos aos outros Poderes até <b>30 dias</b> antes do prazo final das propostas.") +
      p("<b>Art. 13</b>: em 30 dias da publicação do orçamento, metas <b>bimestrais</b> de arrecadação.") +
      t(["<b>Renúncia</b> (art. 14)", ""], [["É", "Anistia, remissão, subsídio, crédito presumido, <b>isenção não geral</b>, redução discriminada"], ["Não é", "Mudar alíquota de II, IE, IPI e IOF; cancelar débito menor que o <b>custo de cobrar</b>"], ["Sempre exige", "<b>Impacto</b> no ano e nos <b>2 seguintes</b> + atender à LDO"]]) +
      t(["E uma destas duas", "Efeito"], [["Provar que já está na <b>estimativa</b> da LOA e não afeta metas", "Vale logo"], ["<b>Compensar</b> com aumento de receita: alíquota, base, criação de tributo", "Só vale <b>depois</b> que a compensação valer"]]) + ex("isenta 10 milhões e aumenta outro imposto em 10: a isenção espera o aumento vigorar.") +
      p("No art. 14 da <b>LRF</b>, cortar despesa <b>não</b> está na lista da compensação. Isenção <b>geral</b> não é renúncia para a LRF.") + p("<b>Novo, EC 143/2026 (art. 164-B da Constituição)</b>: vale para União, estados, DF e municípios. Despesa obrigatória continuada, benefício fiscal ou renúncia exige estimativa do ano e dos <b>2 seguintes</b> e compensação <b>antes ou junto</b> da aprovação, por aumento de receita <b>ou redução permanente de despesa</b>. Descumpriu: norma <b>nula</b>. Há dispensas da compensação, como renúncia já prevista na LOA ou valor irrelevante pela LDO.") + dica("questão “segundo a LRF”: só aumento de receita. “Segundo a Constituição” (desde 12/2026): receita ou corte permanente de despesa.") + p("A LC 224/2025 passou a citar também a <b>prorrogação</b> do benefício no art. 14 e criou o art. 14-A: para empresas, prazo de até <b>5 anos</b>, metas e avaliação.") +
      p("O art. 113 do ADCT exige <b>estimativa de impacto</b> em toda proposta que crie despesa obrigatória ou renúncia. O STF aplica a todos os entes: lei sem estimativa é formalmente inconstitucional.")]],
    pontos: [
      ["conc", "O que é responsabilidade fiscal?", "Ação planejada e transparente, com metas e limites.", "Previne riscos."],
      ["dep", "O que é estatal dependente?", "Recebe para pessoal, custeio ou capital.", "Não se sustenta."],
      ["rcl", "Como se calcula a RCL?", "Correntes menos deduções, em 12 meses.", "90."],
      ["a11", "O que o ente deve fazer com seus tributos?", "Instituir, prever e arrecadar.", "Imposto não criado: sem voluntária."],
      ["ree", "Quando o Legislativo reestima?", "Erro ou omissão.", "Técnica ou legal."],
      ["ren", "O que é renúncia?", "Benefício não geral que reduz receita.", "Crédito presumido."],
      ["req", "O que a renúncia exige?", "Impacto em 3 anos, LDO e uma de duas condições.", "Estimada ou compensada."],
      ["comp", "Como compensar?", "Aumentando receita.", "Vale só depois."],
      ["exc", "O que não é renúncia?", "II, IE, IPI, IOF e débito menor que o custo.", "Execução de R$ 50."]
    ],
    mapa: ["LRF receita", [["Alcance", [["Todos os entes"], ["Estatal dependente"]]], ["RCL", [["Correntes"], ["12 meses"], ["− servidor"]]], ["Arrecadar", [["Instituir"], ["Prever"], ["Cobrar"]]], ["Renúncia", [["Impacto: 3 anos"], ["Estimada ou compensada"]]]]],
    itens: [
      ["E", "comp", "Segundo o art. 14 da LRF, a renúncia de receita pode ser compensada com redução de despesas de custeio.", "1) Art. 14, II: <b>aumento de receita</b>. 2) Corte de despesa vale, na LRF, para despesa continuada (art. 17). 3) O outro caminho é provar que já estava na estimativa. 4) Atenção: desde a EC 143/2026, a <b>Constituição</b> (art. 164-B) aceita redução <b>permanente</b> de despesa. A questão pede a LRF.", "Isenção 10 = aumento de base 10.", "Matematicamente daria no mesmo.", "Buraco de receita tapa com receita.", "Receita compensa receita."],
      ["E", "a11", "O ente que não institui todas as suas taxas fica impedido de receber transferências voluntárias.", "1) O parágrafo único fala em <b>impostos</b>. 2) Saúde, educação e assistência continuam. 3) IGF não criado: a União não recebe voluntária.", "Município sem ISS: perde convênios de obra.", "O caput fala em todos os tributos.", "Castigo só para imposto.", "Imposto, não taxa."],
      ["C", "rcl", "A receita corrente líquida é apurada somando-se a do mês de referência e as dos onze anteriores.", "1) 12 meses. 2) Não é o ano civil. 3) Exclui duplicidades.", "Abril de 2027: de maio de 2026 a abril de 2027.", "Usar janeiro a dezembro.", "Média do último ano, não do calendário.", "1 + 11."],
      ["C", "exc", "O cancelamento de débito cujo montante seja inferior ao custo de cobrança não se submete às exigências da renúncia de receita.", "1) Art. 14, §3º, II. 2) Cobrar daria prejuízo. 3) Também as alíquotas de II, IE, IPI e IOF.", "R$ 50 de dívida, R$ 500 de custo.", "Cancelar parece renunciar.", "Não gaste 10 para achar 1.", "Custa mais? Não é renúncia."],
      ["E", "ren", "A isenção concedida em caráter geral configura renúncia de receita para os fins da LRF.", "1) A lei fala em isenção <b>não geral</b>. 2) Geral vale para todos e já entra na previsão. 3) Mesmo assim, há impacto a estimar pelo ADCT, art. 113.", "Isentar um setor: renúncia.", "Reduz arrecadação do mesmo jeito.", "Desconto para todos é preço novo.", "Não geral é a chave."],
      ["C", "ree", "A reestimativa de receita pelo Legislativo só é admitida se comprovado erro ou omissão de ordem técnica ou legal.", "1) Art. 12, §1º. 2) Evita inflar receita para caber emenda. 3) Precisa provar.", "Esqueceram imposto novo: pode.", "Emenda por vontade política.", "Só mexe na conta quem achou o erro.", "Erro ou omissão."]
    ]
  });

  n("CPU.conc", {
    secoes: [["Conceito, campo e regimes da contabilidade pública",
      p("<b>Contabilidade aplicada ao setor público</b>: ramo que registra e informa atos e fatos do patrimônio público. <b>Objeto</b>: o patrimônio público. <b>Objetivo</b>: informar para <b>prestação de contas</b>, <b>responsabilização</b> e decisão.") + ex("cidadão vê quanto custa a escola.") +
      t(["Alcança <b>obrigatoriamente</b>", "Não obrigatoriamente"], [["União, estados, DF, municípios, Poderes, Tribunais de Contas, Ministério Público, Defensoria, autarquias e fundações públicas, fundos, consórcios públicos", "<b>Empresas estatais independentes</b>: normas comerciais"], ["Estatais <b>dependentes</b>: aplicam as duas, para consolidar", "Demais podem adotar"]]) +
      t(["Usuários", ""], [["Primários", "<b>Usuários dos serviços e provedores dos recursos</b>, e seus representantes, como o Legislativo"], ["Não primários", "Imprensa, agências, bancos"]]) +
      p("<b>Características qualitativas</b> (NBC TSP Estrutura Conceitual): <b>relevância, representação fidedigna, compreensibilidade, tempestividade, comparabilidade e verificabilidade</b>. São <b>seis no mesmo nível</b>. Restrições: materialidade, custo-benefício e equilíbrio.") + dica("na contabilidade das empresas há 2 fundamentais e 4 de melhoria. No setor público, não há essa divisão.") +
      t(["Natureza", "Pergunta", "Base"], [["<b>Orçamentária</b>", "Cumpriu o orçamento?", "Lei 4.320, art. 35: receita <b>arrecadada</b>, despesa <b>empenhada</b>"], ["<b>Patrimonial</b>", "O que tem e deve?", "<b>Competência</b>"], ["<b>Controle</b>", "O que pode afetar?", "Contratos, garantias"]]) + ex("IPTU de 100 lançado em janeiro e pago em março: patrimônio em janeiro, orçamento em março.") +
      t(["Elemento", "Definição pública"], [["Ativo", "Recurso <b>controlado no presente</b>, por evento passado, com <b>potencial de serviços</b> ou benefício econômico"], ["Passivo", "Obrigação presente com saída de recursos"], ["Situação patrimonial líquida", "A diferença"]]) + ex("ponte e parque: ativo, mesmo sem dar dinheiro.") +
      p("<b>Exercício</b> = ano civil. <b>Normas</b>: Lei 4.320, LRF, <b>MCASP</b> e PCASP (Tesouro), NBC TSP (Conselho Federal, alinhadas às internacionais <b>IPSAS</b>).") +
      t(["Demonstração", "Lei 4.320?"], [["Balanço orçamentário, financeiro, patrimonial e variações patrimoniais", "Sim"], ["Fluxos de caixa e mutações do patrimônio líquido", "Vieram depois, com o MCASP"]]) + p("<b>Bens de uso comum</b>: registra-se os que absorveram recursos públicos ou recebidos em doação.") + ex("estrada construída: sim. Praia: não.")]],
    pontos: [
      ["obj", "Objeto e objetivo?", "Patrimônio público; informar para contas e decisão.", "Custo da escola."],
      ["camp", "Estatal independente segue essas normas?", "Não obrigatoriamente.", "Dependente, sim."],
      ["usu", "Quem são os usuários primários?", "Usuários de serviços, provedores e representantes.", "Cidadão e Legislativo."],
      ["car", "Há características fundamentais e de melhoria?", "Não no setor público: seis no mesmo nível.", "Empresa: 2 + 4."],
      ["orc", "Regime orçamentário?", "Receita arrecadada, despesa empenhada.", "Misto."],
      ["pat", "Regime patrimonial?", "Competência.", "IPTU lançado."],
      ["ati", "O que é ativo no setor público?", "Recurso controlado com potencial de serviços ou benefício.", "Parque."],
      ["nor", "Quem edita MCASP e NBC TSP?", "Tesouro; Conselho Federal de Contabilidade.", "IPSAS por trás."]
    ],
    mapa: ["Contabilidade pública", [["Alcance", [["Administração"], ["Estatal dependente"]]], ["Regimes", [["Orçamento: misto"], ["Patrimônio: competência"]]], ["Qualidade", [["Seis iguais"]]], ["Fontes", [["Lei 4.320"], ["LRF"], ["MCASP"], ["NBC TSP"]]]]],
    itens: [
      ["E", "camp", "Todas as empresas estatais devem aplicar integralmente as normas de contabilidade do setor público.", "1) <b>Independentes</b>: normas de empresas. 2) Dependentes: aplicam para consolidar. 3) “Todas” derruba.", "Banco público: normas comerciais e do Banco Central.", "Ser do governo parece bastar.", "Filho que trabalha faz as próprias contas.", "Depende? Aplica."],
      ["C", "pat", "Do ponto de vista patrimonial, a receita de IPTU é reconhecida no lançamento, e não no recebimento.", "1) Competência. 2) Nasce crédito a receber. 3) Orçamento: na arrecadação.", "100 em janeiro; caixa em março.", "Lembrar só da Lei 4.320.", "Boleto emitido já é direito.", "Lançou: patrimônio."],
      ["E", "car", "Na estrutura conceitual do setor público, relevância e representação fidedigna são características fundamentais, e as demais, de melhoria.", "1) Essa é a do <b>CPC 00</b>. 2) NBC TSP: seis sem hierarquia. 3) As restrições são outra lista.", "Comparabilidade tem o mesmo peso.", "Troca de norma.", "Time sem capitão.", "Público: seis iguais."],
      ["C", "ati", "Um parque público que não gera receita pode ser reconhecido como ativo.", "1) Tem <b>potencial de serviços</b>. 2) É controlado. 3) Custo ou valor medido.", "Parque de 5 milhões.", "Usar a definição que exige benefício econômico.", "A praça serve sem dar lucro.", "Serve? É ativo."],
      ["E", "orc", "Pela Lei 4.320/1964, pertencem ao exercício as receitas lançadas e as despesas pagas.", "1) Receitas <b>arrecadadas</b>. 2) Despesas <b>empenhadas</b>. 3) Dois verbos trocados.", "Empenhou em dezembro e pagou em janeiro: dezembro.", "Verbos próximos.", "Entrou o dinheiro; prometeu o gasto.", "Arrecadou, empenhou."],
      ["C", "usu", "O Poder Legislativo é considerado usuário primário das informações do setor público, como representante dos cidadãos.", "1) Representa provedores e usuários. 2) Autoriza e fiscaliza. 3) Imprensa não é primária.", "Câmara Legislativa.", "Pensar só no contribuinte.", "Síndico lê por todos.", "Representa, então é primário."]
    ]
  });

  n("DT.excl", {
    secoes: [["Isenção e anistia",
      p("<b>Exclusão</b>: o crédito <b>não chega a ser constituído</b> (CTN, art. 175). Só duas causas. Não dispensa obrigação <b>acessória</b>.") +
      t(["", "<b>Isenção</b>", "<b>Anistia</b>"], [["Dispensa", "O <b>tributo</b>", "A <b>penalidade</b>"], ["Olha para", "Fatos <b>futuros</b>, em regra", "Infrações <b>passadas</b>, antes da lei"], ["Exemplo", "Carro de pessoa com deficiência sem IPVA", "Perdão da multa por atraso, antes de lançada"]]) +
      t(["Não confunda", "O que é"], [["<b>Imunidade</b>", "Na <b>Constituição</b>: não há competência"], ["<b>Não incidência</b>", "O fato está fora da lei: bicicleta e IPVA"], ["<b>Alíquota zero</b>", "Incide, mas dá zero; pode voltar por ato do Executivo em alguns impostos"], ["<b>Remissão</b>", "Perdão de crédito <b>já lançado</b>: extingue"]]) + dica("multa <b>já lançada</b> perdoada: para a doutrina majoritária, é <b>remissão</b>. Antes do lançamento: anistia.") +
      p("<b>Isenção</b> exige <b>lei específica</b>, com condições, tributos e prazo. No ICMS, convênio. A União <b>não</b> pode isentar tributo dos estados, do DF ou dos municípios (art. 151, III); tratado internacional pode, pois é do Brasil.") + ex("lei federal não isenta IPTU.") +
      p("Pode valer só para <b>região</b>. Em regra <b>não alcança taxas, contribuição de melhoria</b> nem tributo criado <b>depois</b>.") + ex("isenção “de todos os tributos” em 2020 não cobre imposto de 2025.") +
      t(["Pode ser revogada?", ""], [["Regra", "Sim, a qualquer tempo por lei"], ["<b>Prazo certo E sob condição</b> (onerosa)", "<b>Não</b> prejudica quem cumpriu: Súmula 544 do STF"]]) + ex("isenção por 10 anos a quem abrir fábrica com 100 empregos: garantida.") + p("Revogar isenção é aumentar imposto: o STF aplica a <b>anterioridade</b>.") +
      p("<b>Individual</b>: despacho a quem prova; <b>não</b> gera direito adquirido. Tributo por período: renova-se, e o efeito cessa no 1º dia do período se não pedir.") +
      t(["Anistia não alcança", ""], [["<b>Crime, contravenção</b> e atos com <b>dolo, fraude ou simulação</b>", ""], ["<b>Conluio</b>, salvo se a lei disser", ""]]) + p("Pode ser limitada: a um tributo, a multas até certo valor, a uma região, ou a quem <b>pagar</b> no prazo da lei.") + ex("perdoa multa de até R$ 1.000 a quem quitar o ICMS em 60 dias.") +
      p("Interpretação <b>literal</b> (art. 111). Ambas são renúncia de receita na LRF quando não gerais.")]],
    pontos: [
      ["duas", "Quais as causas de exclusão?", "Isenção e anistia.", "Só essas."],
      ["dif", "Isenção e anistia?", "Tributo; penalidade.", "Futuro x passado."],
      ["rem", "Anistia e remissão?", "Antes do lançamento; depois.", "Exclui x extingue."],
      ["imu", "Isenção e imunidade?", "Lei; Constituição.", "Templo: imune."],
      ["het", "A União isenta tributo do DF?", "Não, por lei federal.", "Tratado pode."],
      ["rev", "Quando a isenção não pode ser revogada?", "Prazo certo e condição, juntos.", "Fábrica com empregos."],
      ["tax", "Isenção cobre taxas?", "Em regra, não.", "Nem tributos posteriores."],
      ["ant", "Anistia cobre crime?", "Não.", "Nem dolo e fraude."],
      ["lit", "Como interpretar?", "Literalmente.", "Art. 111."]
    ],
    mapa: ["Exclusão", [["Isenção", [["Tributo"], ["Lei específica"], ["Onerosa não cai"]]], ["Anistia", [["Multa"], ["Passado"], ["Sem dolo"]]], ["Não é", [["Imunidade"], ["Alíquota zero"], ["Remissão"]]], ["Sempre", [["Acessória continua"], ["Literal"]]]]],
    itens: [
      ["E", "rev", "A isenção concedida por prazo certo não pode ser revogada, ainda que incondicionada.", "1) Precisa de <b>duas</b>: prazo <b>e</b> condição. 2) Só prazo: pode revogar. 3) A condição gerou esforço do contribuinte.", "5 anos sem exigir nada: revogável.", "O art. 178 já teve “ou” no lugar de “e”.", "Promessa com troca vale mais.", "Prazo E condição."],
      ["C", "dif", "A anistia abrange infrações cometidas antes da vigência da lei que a concede.", "1) Art. 180. 2) Não cobre as futuras, seria licença para infringir. 3) Exclui a multa, não o tributo.", "Lei de março: multa de fevereiro.", "Pensar em efeito futuro.", "Perdão olha para trás.", "Anistia: ontem."],
      ["E", "tax", "Salvo disposição em contrário, a isenção é extensiva às taxas e às contribuições de melhoria.", "1) Art. 177: <b>não</b> é. 2) Taxa paga serviço usado. 3) A lei pode dizer o contrário.", "Isento de IPTU paga taxa de lixo.", "O início da frase é igual ao da lei.", "Entrada grátis não inclui o lanche.", "Imposto isento, taxa não."],
      ["E", "het", "Lei complementar federal pode conceder isenção de ISS a hospitais em todo o país.", "1) Art. 151, III: vedada a <b>heterônoma</b>. 2) A exceção é ISS na <b>exportação</b> (art. 156, §3º). 3) Cada ente isenta o seu.", "O DF pode, respeitado o mínimo de 2%.", "Lei complementar parece poder tudo.", "Não dê desconto na loja do vizinho.", "Cada um isenta o seu."],
      ["C", "rem", "A dispensa de crédito tributário já constituído configura remissão, causa de extinção.", "1) Já <b>lançado</b>. 2) Remissão, art. 156, IV. 3) Isenção impediria o lançamento.", "Perdão de IPTU lançado de até R$ 50.", "Trocar pelos nomes de exclusão.", "Apagar o que foi escrito x não escrever.", "Lançou: remissão."],
      ["C", "ant", "A anistia não se aplica, em regra, às infrações resultantes de conluio.", "1) Art. 180, II. 2) “Salvo disposição em contrário”. 3) Já crime e dolo: nunca pelo CTN.", "Duas empresas combinam notas falsas.", "Equiparar as duas proibições.", "Combinou a trapaça, fora do perdão.", "Conluio: só se a lei quiser."]
    ]
  });

  n("TI.gp", {
    secoes: [["Gestão de projetos",
      p("<b>Projeto</b>: esforço <b>temporário</b> que cria algo <b>único</b>. <b>Operação</b>: contínua e repetida.") + ex("implantar a EFD: projeto. Receber arquivos todo mês: operação.") +
      p("<b>Programa</b>: projetos relacionados. <b>Portfólio</b>: tudo o que a organização escolhe, para sua estratégia. <b>PMO</b>: escritório de projetos.") +
      t(["Grupo de processos (PMBOK 6)", "Resultado"], [["<b>Iniciação</b>", "<b>Termo de abertura</b>, partes interessadas"], ["<b>Planejamento</b>", "Plano, escopo, prazo, custo, riscos"], ["<b>Execução</b>", "Entregas"], ["<b>Monitoramento e controle</b>", "Compara e corrige, o tempo todo"], ["<b>Encerramento</b>", "Aceite, lições"]]) + dica("grupos de processos <b>não são fases</b>: repetem-se em cada fase.") +
      p("<b>10 áreas</b>: integração, escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições, partes interessadas. O <b>PMBOK 7</b> trocou por <b>12 princípios e 8 domínios</b>; a <b>8ª edição</b> (fim de 2025) reduziu os princípios e voltou a trazer processos. Veja a edição citada na questão.") +
      t(["Ferramenta", "Para quê"], [["<b>EAP</b> (WBS)", "Divide a <b>entrega</b> em partes; a menor é o <b>pacote de trabalho</b>"], ["Dicionário da EAP", "Detalha cada pacote"], ["<b>Gantt</b>", "Barras no tempo"], ["<b>Caminho crítico</b>", "Sequência mais <b>longa</b>; folga zero: define o prazo"], ["Matriz <b>RACI</b>", "Quem faz, responde, é consultado, é informado"], ["Riscos", "Ameaça: evitar, transferir, mitigar, aceitar. Oportunidade: explorar, compartilhar, melhorar"]]) + ex("A(3)→B(4)→D(2) = 9; A(3)→C(2)→D(2) = 7. Crítico: 9; C tem folga 2.") +
      t(["Encurtar prazo", "Como"], [["<b>Compressão</b> (crashing)", "Mais recursos: custa mais"], ["<b>Paralelismo</b> (fast tracking)", "Fazer junto: mais risco"]]) +
      t(["Valor agregado", "Conta", "VP 100, VA 80, CR 90"], [["Variação de prazo", "VA − VP", "−20: atrasado"], ["Variação de custo", "VA − CR", "−10: caro"], ["Índice de prazo (IDP)", "VA ÷ VP", "0,80"], ["Índice de custo (IDC)", "VA ÷ CR", "0,89"]]) + p("Acima de 1: bom.") +
      p("<b>PERT</b>: (otimista + 4 × provável + pessimista) ÷ 6.") + ex("2, 5, 14: (2 + 20 + 14)/6 = 6 dias.") +
      t(["", "Tradicional", "Ágil"], [["Escopo", "Fechado no início", "Evolui"], ["Entrega", "No fim", "Partes frequentes"]]) +
      t(["<b>Scrum</b>", ""], [["Papéis", "<b>Product Owner</b> (valor e prioridade), <b>Scrum Master</b> (método, remove barreiras), <b>Developers</b>"], ["Eventos", "Sprint (até <b>1 mês</b>), planejamento, <b>diária de 15 min</b>, revisão (produto), retrospectiva (processo)"], ["Artefatos", "Backlog do produto, da sprint, incremento"]]) + p("<b>Kanban</b>: quadro com <b>limite</b> de trabalho em andamento.")]],
    pontos: [
      ["def", "O que é projeto?", "Esforço temporário com resultado único.", "Implantar sistema."],
      ["grp", "Quais os grupos de processos?", "Iniciação, planejamento, execução, monitoramento e encerramento.", "Não são fases."],
      ["tap", "O que inicia o projeto?", "Termo de abertura.", "Autoriza o gerente."],
      ["eap", "O que é EAP?", "Divisão hierárquica das entregas.", "Pacote de trabalho."],
      ["cri", "O que é caminho crítico?", "O mais longo, folga zero.", "9 dias."],
      ["com", "Compressão e paralelismo?", "Mais recurso e custo; juntar tarefas e risco.", "Crashing x fast tracking."],
      ["va", "Como ler o valor agregado?", "VA − VP: prazo; VA − CR: custo; negativo é ruim.", "−20 e −10."],
      ["per", "Fórmula PERT?", "(O + 4M + P)/6.", "6."],
      ["scr", "Papéis do Scrum?", "Product Owner, Scrum Master, Developers.", "PO prioriza."],
      ["ret", "Revisão e retrospectiva?", "Produto; processo.", "Fim da sprint."]
    ],
    mapa: ["Projetos", [["Base", [["Temporário"], ["Único"], ["Termo de abertura"]]], ["Planejar", [["EAP"], ["Caminho crítico"], ["PERT"]]], ["Controlar", [["VA − VP"], ["VA − CR"]]], ["Ágil", [["Scrum: 3 papéis"], ["Sprint: até 1 mês"], ["Kanban"]]]]],
    itens: [
      ["C", "va", "Com valor planejado de 100, valor agregado de 80 e custo real de 90, o projeto está atrasado e acima do custo.", "1) 80 − 100 = −20: atraso. 2) 80 − 90 = −10: caro. 3) Índices: 0,80 e 0,89.", "VA 110: adiantado.", "Comparar custo real com planejado.", "Pintou 8 paredes de 10 e gastou por 9.", "Sempre VA primeiro."],
      ["E", "cri", "O caminho crítico é a sequência de menor duração do projeto.", "1) É a <b>maior</b>. 2) Define o prazo <b>mínimo</b> do projeto. 3) Atrasou nele, atrasou tudo.", "9, e não 7.", "Prazo mínimo e caminho mais longo confundem.", "O jantar sai quando o assado fica pronto.", "Mais longo manda."],
      ["E", "scr", "No Scrum, cabe ao Scrum Master priorizar os itens do backlog do produto.", "1) É o <b>Product Owner</b>. 2) Scrum Master cuida do método. 3) Developers fazem.", "PO: primeiro a nota fiscal.", "“Master” soa como chefe.", "Técnico, capitão, jogadores.", "PO põe a ordem."],
      ["C", "eap", "O nível mais baixo da estrutura analítica do projeto é o pacote de trabalho.", "1) EAP divide <b>entregas</b>. 2) O pacote é estimado e controlado. 3) Atividades vêm depois, no cronograma.", "Sistema → módulo → tela de login.", "Dizer que é a atividade.", "Corte do bolo até a fatia.", "Pacote fecha a árvore."],
      ["C", "com", "A compressão do cronograma por adição de recursos tende a aumentar o custo do projeto.", "1) Crashing. 2) Mais gente. 3) Fast tracking aumenta <b>risco</b>, não direto o custo.", "Hora extra para ganhar 2 dias.", "Trocar os dois.", "Pagar entrega expressa.", "Apertou, pagou."],
      ["E", "def", "O processamento mensal das declarações recebidas é exemplo de projeto.", "1) Repete todo mês. 2) É <b>operação</b>. 3) Projeto acaba.", "Criar o sistema que processa: projeto.", "É trabalho com meta e prazo.", "Lavar louça não é reforma.", "Repetiu? Operação."]
    ]
  });
})();
