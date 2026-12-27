/* Semana de 3/2/2027, parte 1: Tributário, Reforma Tributária, Auditoria, Civil, AFO e Contabilidade. Texto próprio. Formato em ajuda.js (S.assunto).
   Reforma: situação de 27/12/2026, com o início da cobrança em 1º/3/2027 por acordo homologado no STF (ADIs 8.053 e 8.071), ainda sem referendo do Plenário. */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut7", id, o); };

  n("DT.taxas", {
    secoes: [["Taxas",
      p("<b>Taxa</b> paga uma <b>atividade do Estado voltada ao contribuinte</b> (tributo vinculado). Há só dois motivos (Constituição, art. 145, II; CTN, art. 77):") +
      t(["Motivo", "Exigência", "Exemplo"], [["<b>Poder de polícia</b>", "Exercício <b>regular</b> (efetivo). O STF aceita presumir quando há <b>órgão de fiscalização</b> funcionando", "Alvará de bar"], ["<b>Serviço público</b>", "<b>Específico e divisível</b>, usado de fato ou <b>posto à disposição</b> (se obrigatório)", "Coleta de lixo do imóvel"]]) +
      t(["Palavra", "Significa", "Exemplo"], [["Específico (<i>uti singuli</i>)", "Dá para destacar em unidades", "Emissão de passaporte"], ["<b>Divisível</b>", "Dá para dizer <b>quem</b> usou", "Lixo da minha casa"], ["Geral (<i>uti universi</i>)", "Para todos: <b>não</b> paga taxa", "Segurança, iluminação, varrição"]]) +
      p("<b>Base de cálculo</b>: não pode ser <b>própria de imposto</b>, nem calculada pelo <b>capital</b> da empresa. Mas pode usar <b>um ou mais elementos</b> da base de imposto, se não for igual (Súmula Vinculante 29).") + ex("taxa de lixo pela área do imóvel: válida. Pelo valor venal inteiro: inválida.") +
      t(["Decisão", "Resultado"], [["Súmula Vinculante <b>19</b>: lixo de imóveis", "Taxa <b>válida</b>"], ["Limpeza de ruas e praças", "Inválida"], ["Súmula Vinculante <b>41</b>: iluminação", "Taxa <b>inválida</b>; existe a contribuição própria (COSIP)"], ["Súmula Vinculante <b>12</b>: matrícula em universidade pública", "Inválida"], ["Bombeiros: prevenção, combate a incêndio, busca e resgate <b>estaduais</b> (Tema 1.282, 2025)", "Taxa <b>válida</b>; mudou o entendimento anterior"], ["Custas judiciais (Súmula 667)", "São taxas; inválidas <b>sem limite</b> sobre o valor da causa"], ["Expedir guia ou carnê (Tema 721)", "Inválida: interesse do fisco"]]) +
      t(["", "Taxa", "Tarifa ou preço público"], [["Natureza", "Tributo, <b>obrigatória</b>", "Contrato, <b>facultativa</b>"], ["Criação", "Lei, anterioridade", "Ato do poder ou contrato"], ["Uso potencial", "Pode cobrar", "Só o uso real"], ["Exemplo", "Alvará", "Pedágio, ônibus, <b>água e esgoto</b>"]]) +
      dica("o STF trata o <b>pedágio</b> como tarifa, e água e esgoto também (Súmula 545 separa taxa de preço).") +
      p("<b>Competência</b>: quem pode prestar o serviço ou fiscalizar. É <b>comum</b>, mas cada um só cobra pelo que é seu. A competência <b>residual</b> para taxas fica com os <b>estados</b>, e o DF acumula a de estado e município.") + ex("União cobra passaporte; DF cobra alvará.") +
      p("A arrecadação deve ter <b>proporção</b> com o custo. Não pode dar lucro. Capacidade contributiva <b>pode</b> ser aplicada a taxas.") + ex("custo de R$ 1 milhão e arrecadação de R$ 5 milhões: desproporcional.") +
      p("Isenção e aumento só por lei. Atualizar pela inflação pode ser por ato, até o índice oficial.")]],
    pontos: [
      ["mot", "Quais os dois motivos da taxa?", "Poder de polícia regular e serviço público específico e divisível.", "Alvará e lixo."],
      ["pot", "Pode cobrar taxa sem uso do serviço?", "Sim, se o serviço é obrigatório e está à disposição. O poder de polícia deve ser exercido.", "Casa fechada com coleta."],
      ["div", "O que é divisível?", "Permite identificar o usuário.", "Lixo sim; iluminação não."],
      ["base", "Que base a taxa não pode ter?", "Base própria de imposto ou o capital. Pode usar elemento dela.", "Área sim; valor venal não."],
      ["lixo", "Lixo domiciliar e varrição?", "Lixo: taxa válida (SV 19). Varrição: não.", "Casa x rua."],
      ["ilum", "Iluminação pública pode ser taxa?", "Não (SV 41). Há contribuição própria.", "COSIP."],
      ["fogo", "Taxa estadual de bombeiros é válida?", "Sim, conforme o Tema 1.282 do STF, de 2025.", "Mudou o entendimento."],
      ["tar", "Taxa e tarifa: diferença?", "Taxa é tributo obrigatório; tarifa vem de contrato e uso real.", "Alvará x pedágio."],
      ["comp", "Quem cria a taxa?", "Quem tem competência para o serviço ou a fiscalização.", "DF: alvará."]
    ],
    mapa: ["Taxas", [["Motivos", [["Polícia: efetiva"], ["Serviço: uso ou disponível"]]], ["Pode", [["Lixo da casa"], ["Bombeiro estadual"], ["Elemento de base"]]], ["Não pode", [["Iluminação"], ["Varrição"], ["Matrícula"], ["Base igual a imposto"]]], ["Tarifa", [["Pedágio"], ["Água"]]]]],
    itens: [
      ["E", "ilum", "É constitucional a taxa de iluminação pública, por se tratar de serviço essencial.", "1) Ser essencial não basta. 2) Falta ser <b>divisível</b>: a luz da rua serve a todos. 3) Súmula Vinculante 41. 4) O custeio é por contribuição (art. 149-A).", "Quem passa a pé também usa.", "Justifica com qualidade verdadeira, mas irrelevante.", "Não há como medir quem usou o poste.", "Poste não tem dono: sem taxa."],
      ["C", "base", "Taxa de coleta de lixo que usa a metragem do imóvel como critério de cálculo não ofende a Constituição.", "1) A área é <b>um elemento</b> da base do IPTU. 2) Não é a base inteira. 3) Súmula Vinculante 29 permite. 4) Área grande tende a produzir mais lixo.", "R$ 1 por m²: casa de 100 m² paga 100.", "Confundir com valor venal.", "Usar a mesma farinha não faz o mesmo bolo.", "Elemento pode, base inteira não."],
      ["E", "pot", "A taxa pelo exercício do poder de polícia pode ser cobrada pela sua mera disponibilidade.", "1) “Posta à disposição” é só para <b>serviço</b>. 2) Polícia exige exercício <b>regular</b>. 3) O STF presume se há órgão atuando, mas isso prova exercício, não disponibilidade.", "Cidade sem nenhum fiscal cobra taxa de fiscalização: inválida.", "Transfere a regra do serviço.", "Paga a vistoria feita, não a que poderia haver.", "Polícia tem de agir."],
      ["C", "lixo", "A taxa cobrada exclusivamente pela coleta de lixo proveniente de imóveis é constitucional.", "1) Sabe-se quem gerou. 2) Específico e divisível. 3) Súmula Vinculante 19. 4) “Exclusivamente” importa: junto com varrição, cai.", "Taxa só do lixo da casa.", "Achar que toda limpeza segue junto.", "Meu saco de lixo tem endereço.", "Lixo de casa: taxa."],
      ["E", "tar", "O pedágio cobrado por concessionária de rodovia tem natureza de taxa, segundo o STF.", "1) O STF (ADI 800): <b>tarifa</b>. 2) Só paga quem usa. 3) Não segue legalidade e anterioridade tributárias. 4) Está citado na Constituição como ressalva, mas isso não o torna tributo.", "Reajuste vale no ano do contrato.", "Aparece no art. 150, V.", "Ingresso, e não imposto.", "Pedágio é preço."],
      ["E", "comp", "O DF não pode instituir taxas de competência municipal, por não possuir municípios.", "1) O DF <b>acumula</b> estado e município (art. 32, §1º). 2) Pode cobrar as duas. 3) A ausência de municípios é a razão da soma.", "Alvará de loja: função municipal exercida pelo DF.", "Usa um fato certo com conclusão contrária.", "Mora sozinho, faz as duas tarefas.", "DF soma."]
    ]
  });

  n("LT.reforma", {
    secoes: [["Os três tributos novos: IBS, CBS e Imposto Seletivo",
      p("A <b>EC 132/2023</b> mudou os tributos sobre o consumo. A <b>LC 214/2025</b> criou IBS, CBS e Imposto Seletivo. A <b>LC 227/2026</b> organizou o Comitê Gestor e o processo administrativo do IBS.") +
      t(["Sai", "Entra", "De quem é"], [["PIS e Cofins", "<b>CBS</b>", "União"], ["ICMS e ISS", "<b>IBS</b>", "Estados, DF e municípios, <b>compartilhado</b>"], ["IPI (quase todo)", "<b>Imposto Seletivo (IS)</b>", "União"]]) + ex("hoje a oficina paga ICMS na peça e ISS no conserto. Com o IBS, uma regra para os dois.") +
      p("<b>IBS e CBS são gêmeos</b>: mesmos fatos geradores, bases, contribuintes, imunidades e regras de crédito. Muda quem recebe e quem administra.") +
      t(["Característica", "Como é", "Exemplo"], [["<b>Base ampla</b>", "Bens materiais ou <b>imateriais</b>, direitos e serviços", "Assinatura de filme"], ["<b>Destino</b>", "Vai para onde está o consumidor", "SP vende ao DF: DF e sua parte municipal recebem"], ["<b>Por fora</b>", "Não entra na própria base", "100 + 28 = 128"], ["<b>Não cumulativo</b>", "Crédito amplo, até de uso da empresa; fora: <b>uso e consumo pessoal</b>", "Papel e energia do escritório dão crédito"], ["<b>Legislação única</b>", "No país todo", "O DF não cria isenção sozinho"], ["<b>Alíquota</b>", "Cada ente fixa <b>a sua</b>, por lei própria, <b>igual para tudo</b>", "DF soma a de estado e a de município"], ["Exportação", "Imune, mantém crédito", ""], ["Importação", "Paga, mesmo pessoa física", ""]]) +
      p("<b>Crédito condicionado ao pagamento</b>: a LC 214 liga o crédito à extinção do débito da etapa anterior. Daí o <b>split payment</b>: no pagamento, a parte do tributo é separada e vai direto ao fisco.") + ex("compra de R$ 128 no cartão: 100 à loja, 28 ao governo.") +
      dica("a alíquota do DF não pode ser menor só para farmácias: ou muda para todos, ou não muda. Exceções vêm da <b>Constituição e da lei complementar</b>.") +
      p("<b>Imposto Seletivo</b>, o “imposto do pecado”: produção, extração, comercialização ou importação de bens e serviços <b>prejudiciais à saúde ou ao meio ambiente</b>.") +
      t(["Regra do IS", "Conteúdo"], [["Alcance", "Veículos, embarcações, aeronaves, cigarros, bebidas alcoólicas e açucaradas, bens minerais, apostas"], ["Incidência", "<b>Uma vez</b> só; <b>sem crédito</b>"], ["Alíquota", "<b>Lei ordinária</b>"], ["Não incide", "Exportação (salvo mineral extraído), <b>energia elétrica e telecomunicações</b>"], ["Extração mineral", "Alíquota máxima de 1%"], ["Base dos outros", "O IS <b>entra</b> na base do IBS e da CBS (e do ICMS e do ISS); não entra na sua própria"]]) + ex("cerveja 100 + IS 20 = base de 120 para IBS e CBS.")],
      ["Transição, alíquotas e situação em 2027",
        p("<b>Atenção à data.</b> Em 21/12/2026, o ministro Dias Toffoli homologou acordo (ADIs 8.053 e 8.071) que adiou a <b>cobrança</b> de CBS, IBS de 0,1% e IS de 1º/1 para <b>1º/3/2027</b>. Até 28/2/2027 continuam PIS, Cofins e IPI. O Plenário ainda vai julgar o acordo: confira antes da prova.") + p("A <b>EC 143/2026</b> (11/12/2026) também ajustou a troca: PIS e Cofins só acabam com a CBS instituída, e o <b>IPI continua</b> sobre os produtos nocivos até valerem as alíquotas do Imposto Seletivo; então um sai e o outro entra.") +
        t(["Ano", "O que acontece"], [["<b>2026</b>", "Teste: CBS 0,9% e IBS 0,1%, compensáveis ou dispensados para quem cumpre obrigações"], ["<b>2027</b> (cobrança desde 1º/3)", "CBS cheia; fim de PIS e Cofins; IPI zerado, salvo itens com produção na <b>Zona Franca de Manaus</b>; começa o IS; IBS 0,1% (<b>0,05</b> estadual + <b>0,05</b> municipal)"], ["2028", "Igual"], ["<b>2029</b>", "ICMS e ISS a <b>90%</b>; IBS sobe no lugar"], ["2030", "<b>80%</b>"], ["2031", "<b>70%</b>"], ["2032", "<b>60%</b>"], ["<b>2033</b>", "ICMS e ISS <b>extintos</b>; sistema completo"]]) +
        dica("em 2032 ainda restam 60%, e em 2033 cai para zero de uma vez. Os benefícios de ICMS diminuem na mesma proporção.") +
        p("<b>Alíquota de referência</b>: calculada para <b>manter a arrecadação</b>, com apoio do TCU, e fixada pelo <b>Senado</b>. A CBS foi fixada em <b>10,5%</b>; em 2027 e 2028 a padrão é <b>10,4%</b>, porque se desconta o 0,1% do IBS. O ente pode adotar outra, por lei.") + ex("se o DF nada fizer, vale a de referência.") +
        t(["Tratamento", "Alíquota", "Exemplo"], [["Padrão", "100%", "Roupa"], ["Redução de <b>60%</b>", "Paga 40%", "Saúde, educação, transporte coletivo, cultura, alimentos, insumos agrícolas"], ["Redução de <b>30%</b>", "Paga 70%", "Profissões regulamentadas: advogado, contador"], ["<b>Zero</b>", "0", "Cesta básica nacional, certos remédios"], ["<b>Regime específico</b>", "Regra própria", "Combustíveis (uma só cobrança), bancos, imóveis, hotéis, bares"]]) + ex("padrão de 28%, por hipótese: escola paga 11,2%; advogado, 19,6%.") +
        p("<b>Cashback</b>: devolução às famílias do <b>Cadastro Único</b> com renda por pessoa de até <b>meio salário mínimo</b>. Devolve <b>100%</b> da CBS e 20% do IBS em botijão até 13 kg, luz, água, esgoto, gás encanado e telecomunicações; <b>20%</b> dos dois no resto, fora itens do IS. O ente pode aumentar a sua parte.") + ex("conta de luz com CBS de R$ 10: devolve R$ 10.") +
        p("<b>Simples Nacional</b> continua. A empresa pode ficar todo dentro do Simples ou recolher IBS e CBS <b>por fora</b>, para dar crédito cheio ao cliente.") + ex("quem vende a outras empresas tende a preferir por fora.")],
      ["Comitê Gestor, fundos, partilha e o que muda para o DF",
        p("<b>Comitê Gestor do IBS</b>: entidade pública sob regime especial, com <b>independência</b> técnica, administrativa, orçamentária e financeira. Não é órgão da União.") +
        t(["Ponto", "Regra"], [["Faz", "Regulamento único, interpretação uniforme, arrecada, compensa, distribui e decide o contencioso administrativo"], ["Conselho Superior", "<b>27</b> representantes dos estados e DF + <b>27</b> dos municípios e DF"], ["Decisão", "Estados: maioria absoluta que represente mais de <b>50%</b> da população; municípios: maioria absoluta"], ["Quem fiscaliza, lança, cobra e representa", "<b>Os próprios entes</b>, por seus servidores, de modo integrado"]]) + ex("o auditor do DF continua fiscalizando, com regra igual à dos outros.") +
        dica("o Comitê <b>não</b> substitui as carreiras de fiscalização e <b>não</b> cria alíquota.") +
        t(["Fundo", "Para quê", "Dinheiro da União"], [["<b>Compensação de Benefícios Fiscais</b>", "Empresas com benefícios de ICMS onerosos e por prazo certo, de <b>2029 a 2032</b>", "R$ 160 bilhões, de 2025 a 2032"], ["<b>Nacional de Desenvolvimento Regional</b>", "Estados e DF: infraestrutura, produção, inovação", "R$ 8 bilhões em 2029, até <b>R$ 60 bilhões</b> por ano desde 2043"]]) +
        p("Critérios do segundo: <b>30%</b> população e <b>70%</b> pelo Fundo de Participação. Há também o Fundo da Amazônia Ocidental e Amapá.") +
        p("<b>Transição da partilha</b>: de <b>2029 a 2077</b>, parte do IBS é retida e dividida pela receita antiga de cada ente, para que ninguém perca de uma vez. É longa e o consumidor não percebe.") + ex("estado produtor perderia com o destino; a retenção suaviza.") +
        t(["Partilha do IBS estadual com municípios (25%)", "Peso"], [["População", "80%"], ["Educação", "10%"], ["Ambiente", "5%"], ["Igual para todos", "5%"]]) + p("O DF não tem municípios: fica com as <b>duas</b> parcelas.") +
        p("<b>Outras mudanças</b>: princípios da <b>simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente</b> (art. 145, §3º); IPVA sobre aeronaves e embarcações; ITCD progressivo; base do IPTU por decreto, conforme critérios da lei; contribuição de iluminação também para <b>câmeras</b> de segurança.") +
        p("<b>Contencioso</b>: disputa de CBS fica na União; a do IBS, no Comitê. Há integração para evitar decisões opostas. <b>Prazo de guarda e pagamento</b>: siga o regulamento vigente.") + ex("a mesma nota não pode gerar conclusões diferentes nos dois tributos.") +
        p("<b>Para o DF</b>: cobra a soma das alíquotas estadual e municipal do IBS, com participação nas duas bancadas do Comitê. ICMS e ISS seguem existindo até 2032, então as leis atuais <b>continuam na prova</b>.")]],
    pontos: [
      ["troca", "O que substitui o quê?", "CBS: PIS e Cofins. IBS: ICMS e ISS. Imposto Seletivo: papel do IPI.", "Oficina: um só imposto."],
      ["gem", "Por que IBS e CBS são gêmeos?", "Mesmos fatos, bases, contribuintes, imunidades e créditos.", "Muda quem recebe."],
      ["fora", "IBS é por dentro ou por fora?", "Por fora: não integra a própria base.", "100 + 28."],
      ["dest", "Para onde vai o IBS?", "Para o destino.", "SP vende ao DF: DF."],
      ["aliq", "Quem fixa a alíquota do IBS?", "Cada ente, por lei, igual para todas as operações. O Senado fixa a de referência.", "DF soma duas."],
      ["is", "Quais as marcas do Imposto Seletivo?", "Bens nocivos, uma incidência, sem crédito, alíquota por lei ordinária.", "Cigarro."],
      ["data", "Quando começa a cobrança?", "1º/3/2027, por acordo homologado no STF, ainda sujeito ao Plenário.", "Até 28/2: PIS e Cofins."],
      ["trans", "Como ICMS e ISS diminuem?", "90%, 80%, 70% e 60% de 2029 a 2032; extintos em 2033.", "2031: 70%."],
      ["red", "Quais as reduções?", "60%, 30% e alíquota zero, além dos regimes específicos.", "Escola, advogado, arroz."],
      ["cash", "Quem recebe cashback?", "Famílias do Cadastro Único até meio salário mínimo por pessoa.", "Luz: 100% da CBS."],
      ["cg", "O que faz o Comitê Gestor?", "Regulamenta, arrecada, distribui e julga; não fiscaliza no lugar dos entes nem cria alíquota.", "27 + 27."],
      ["fundo", "Quais os fundos?", "Compensação de benefícios (até 2032) e Desenvolvimento Regional (desde 2029).", "160 bilhões e até 60 por ano."],
      ["part", "Até quando vai a transição da partilha?", "2077, começando em 2029.", "Suaviza perdas."]
    ],
    mapa: ["Reforma Tributária", [["Tributos", [["CBS: União"], ["IBS: estados, DF e municípios"], ["IS: nocivos"]]], ["Regras", [["Destino"], ["Por fora"], ["Crédito amplo"], ["Split payment"]]], ["Calendário", [["1º/3/2027: CBS"], ["2029 a 2032: 90 a 60%"], ["2033: fim do ICMS"]]], ["Gestão", [["Comitê 27 + 27"], ["Entes fiscalizam"], ["Fundos"]]]]],
    itens: [
      ["E", "troca", "A CBS substituirá o ICMS e o ISS, ao passo que o IBS substituirá a contribuição para o PIS e a Cofins.", "1) Está trocado. 2) <b>CBS</b>: C de contribuição, da União, no lugar de PIS e Cofins. 3) <b>IBS</b>: I de imposto, no lugar dos dois impostos locais.", "Loja do DF em 2033: IBS ao DF, CBS à União.", "Siglas parecidas.", "Contribuição troca contribuição; imposto troca imposto.", "C por C, I por I."],
      ["E", "aliq", "Lei do DF poderá fixar alíquota menor de IBS apenas para o setor de eventos.", "1) A alíquota do ente é <b>uniforme</b> para tudo. 2) Exceções só na Constituição e na lei complementar. 3) Objetivo: acabar com a guerra fiscal. 4) O DF pode baixar para <b>todos</b>.", "De 20% para 19% em tudo: pode.", "Autonomia local parece permitir.", "O síndico muda a taxa de todos, não a do amigo.", "Um ente, uma alíquota."],
      ["C", "is", "O Imposto Seletivo integra a base de cálculo do IBS e da CBS.", "1) O texto constitucional diz isso. 2) O IS não integra a <b>própria</b> base. 3) IBS e CBS não integram a base um do outro.", "Cerveja 100 + IS 20: IBS sobre 120.", "Supor que o “por fora” vale também para o IS nos outros.", "O preço já chega com o seletivo dentro.", "Seletivo entra na conta dos gêmeos."],
      ["C", "trans", "Em 2031, as alíquotas do ICMS e do ISS corresponderão a 70% das fixadas na legislação.", "1) 2029: 90. 2) 2030: 80. 3) 2031: <b>70</b>. 4) 2032: 60; 2033: extintos.", "ICMS de 20%: 14% em 2031.", "Errar um degrau.", "Escada de 10 em 10.", "29 é 90."],
      ["E", "cg", "O Comitê Gestor do IBS assumirá, com exclusividade, a fiscalização do imposto.", "1) Fiscalização, lançamento, cobrança e representação são dos <b>entes</b>. 2) O Comitê <b>coordena</b> e uniformiza. 3) As carreiras continuam.", "Auditor do DF fiscaliza empresa daqui.", "O Comitê faz muita coisa; o exagero é “com exclusividade”.", "O maestro não toca os instrumentos.", "Comitê rege, ente fiscaliza."],
      ["C", "red", "Se a alíquota padrão somar 28%, um serviço com redução de 60% será tributado a 11,2%.", "1) Reduzir 60% é pagar <b>40%</b>. 2) 28 × 0,4 = <b>11,2</b>. 3) Com redução de 30%: 19,6.", "Mensalidade de R$ 1.000: 112.", "Calcular 28 × 0,6 = 16,8.", "Desconto de 60% na loja: paga 40%.", "Redução não é o que se paga."],
      ["E", "data", "Pelo acordo homologado no STF em dezembro de 2026, a cobrança da CBS começou em 1º de janeiro de 2027.", "1) O acordo passou para <b>1º/3/2027</b>. 2) Até 28/2 valem PIS, Cofins e IPI. 3) A decisão é do relator e ainda irá ao Plenário. 4) A lei original dizia 1º/1.", "Venda em 10/2/2027: PIS e Cofins.", "A data de janeiro está em todos os livros.", "O jogo foi remarcado, não cancelado.", "Em 2027, março."],
      ["C", "fora", "Diferentemente do ICMS, o IBS não integra a sua própria base de cálculo.", "1) ICMS é por dentro. 2) IBS, por fora. 3) Fica mais transparente. 4) Também não integra a base da CBS.", "Preço 100, 28%: total 128. Por dentro seria 138,89.", "Aplicar a regra antiga.", "Gorjeta somada à parte.", "IBS fica do lado de fora."],
      ["C", "dest", "Na venda de empresa paulista a consumidor do DF, o IBS caberá ao DF.", "1) Vale o <b>destino</b>. 2) O DF soma a parcela estadual e a municipal. 3) Desaparece o diferencial de alíquotas. 4) Reduz a guerra fiscal.", "Compra pela internet entregue em Ceilândia.", "Hoje a origem fica com parte.", "Imposto segue o pacote.", "Onde consome, recebe."],
      ["E", "cash", "O cashback será pago a todas as famílias com renda de até dois salários mínimos.", "1) Precisa estar no <b>Cadastro Único</b>. 2) Renda <b>por pessoa</b> de até <b>meio</b> salário mínimo. 3) Residir no país e ter CPF regular.", "Família de 4 com renda de 2 mínimos: meio por pessoa, pode.", "O valor familiar pode coincidir no exemplo e enganar.", "Divida a renda pela mesa.", "Meio por cabeça."],
      ["E", "gem", "O crédito do IBS alcança bens de uso e consumo pessoal dos sócios.", "1) O crédito é <b>amplo</b> para a atividade. 2) A Constituição exclui uso e consumo <b>pessoal</b>. 3) Material usado <b>pela empresa</b> dá crédito.", "Papel do escritório: sim. Joia do sócio: não.", "“Crédito amplo” vira “crédito de tudo”.", "A firma paga o material, não o passeio.", "Pessoal fica fora."],
      ["C", "fundo", "O fundo de compensação de benefícios fiscais atende empresas com incentivos onerosos de ICMS concedidos por prazo certo.", "1) O ICMS cai de 2029 a 2032. 2) O benefício perde valor. 3) A União compensa. 4) Só os <b>onerosos</b>, com contrapartida e prazo.", "Fábrica do DF com benefício até 2032.", "Confundir com o fundo regional, que vai a estados.", "Contrato quebrado gera indenização.", "Compensa empresa; desenvolve estado."]
    ]
  });

  n("AUD.gov", {
    secoes: [["Auditoria governamental",
      p("Examina o uso do <b>dinheiro público</b>. Serve ao controle <b>interno</b> (controladorias) e ao <b>externo</b> (Legislativo, com o Tribunal de Contas).") + ex("no DF: Controladoria-Geral é interno; TCDF auxilia a Câmara no externo.") +
      t(["Tipo", "Pergunta", "Exemplo"], [["<b>Financeira</b>", "As contas são confiáveis?", "Balanço do DF"], ["<b>Conformidade</b>", "Seguiu a lei e o contrato?", "Licitação da merenda"], ["<b>Operacional</b> (desempenho)", "Deu bom resultado?", "Fila de cirurgia caiu?"]]) +
      t(["Os “E” da operacional", "Significa", "Exemplo"], [["<b>Economicidade</b>", "Gastar <b>menos</b> nos insumos, com qualidade", "Seringa a R$ 1, e não a R$ 2"], ["<b>Eficiência</b>", "Relação produto e insumo", "Mais exames com a mesma equipe"], ["<b>Eficácia</b>", "Alcançou a <b>meta</b>", "Prometeu 100, fez 100"], ["<b>Efetividade</b>", "<b>Impacto</b> na vida", "A doença diminuiu"]]) +
      dica("eficácia olha a meta; efetividade, o efeito. Vacinou 100% (eficaz) e a doença não caiu (não efetivo).") +
      p("<b>Normas</b>: as <b>NBASP</b> (Normas Brasileiras de Auditoria do Setor Público) seguem as internacionais <b>ISSAI</b>, da INTOSAI. No governo federal, a CGU tem o seu referencial, baseado no IIA.") +
      p("Elementos: <b>três partes</b>: auditor, <b>responsável</b> e <b>usuários</b>; mais objeto, <b>critérios</b> e informações.") +
      t(["Parte do achado", "Pergunta", "Exemplo"], [["<b>Critério</b>", "Como deveria ser?", "Três cotações"], ["<b>Condição</b>", "Como está?", "Uma cotação"], ["<b>Causa</b>", "Por quê?", "Sem roteiro de compra"], ["<b>Efeito</b>", "E daí?", "Pagou 20% a mais"]]) +
      p("<b>Matrizes</b>: de <b>planejamento</b> (questões e como responder), de <b>achados</b>, e de <b>responsabilização</b> (quem, conduta, nexo, culpa).") +
      t(["Forma de fiscalizar no controle externo", "Para quê"], [["<b>Levantamento</b>", "Conhecer o órgão"], ["<b>Auditoria</b>", "Examinar legalidade e desempenho"], ["<b>Inspeção</b>", "Suprir <b>lacuna</b>, apurar denúncia"], ["<b>Acompanhamento</b>", "Ao longo do tempo"], ["<b>Monitoramento</b>", "Ver se <b>cumpriu</b> as decisões"]]) +
      t(["", "Contas de governo", "Contas de gestão"], [["Quem", "Chefe do Executivo", "Quem lida com o dinheiro"], ["Tribunal de Contas", "<b>Parecer prévio</b> em 60 dias", "<b>Julga</b>"], ["Julga", "Legislativo", "Tribunal"]]) + ex("governador: parecer do TCDF, julgamento da Câmara. Diretor de hospital: TCDF julga.") +
      p("<b>Tomada de contas especial</b>: apura <b>dano</b>, responsável e valor, quando não prestam contas ou há desvio.") + ex("convênio de R$ 1 milhão sem comprovação.") +
      p("Decisão do Tribunal com débito ou multa é <b>título executivo</b>. Quem cobra é a procuradoria do ente. O <b>ressarcimento</b> por decisão de Tribunal de Contas <b>prescreve</b> (STF, Tema 899).")]],
    pontos: [
      ["tipos", "Quais os três tipos?", "Financeira, conformidade e operacional.", "Contas, regra, resultado."],
      ["es", "Os quatro E?", "Economicidade, eficiência, eficácia e efetividade.", "Custo, produtividade, meta, impacto."],
      ["norma", "Quais normas valem?", "NBASP, alinhadas às ISSAI.", "Setor público."],
      ["ach", "O que compõe o achado?", "Critério, condição, causa e efeito.", "Três cotações x uma."],
      ["forma", "Inspeção e monitoramento?", "Inspeção supre lacuna; monitoramento vê o cumprimento.", "Denúncia x decisão."],
      ["contas", "Quem julga governador e gestor?", "Legislativo e Tribunal de Contas.", "Parecer x julgamento."],
      ["tce", "Para que serve a tomada de contas especial?", "Apurar dano, responsável e valor.", "Convênio sem prova."],
      ["tit", "A decisão com débito vale como título?", "Sim, título executivo.", "Cobra a procuradoria."]
    ],
    mapa: ["Auditoria governamental", [["Tipos", [["Financeira"], ["Conformidade"], ["Operacional"]]], ["Quatro E", [["Gasta pouco"], ["Rende"], ["Cumpre meta"], ["Muda a vida"]]], ["Achado", [["Critério x condição"], ["Causa e efeito"]]], ["Contas", [["Governo: parecer"], ["Gestão: julga"]]]]],
    itens: [
      ["E", "es", "Programa que vacinou toda a população-alvo, sem reduzir a doença, foi efetivo, mas não eficaz.", "1) Meta cumprida: <b>eficaz</b>. 2) Sem impacto: <b>não efetivo</b>. 3) Está invertido.", "Meta 100, fez 100; casos iguais.", "Palavras quase iguais.", "Fez todos os treinos e não emagreceu.", "Efetivo afeta a vida."],
      ["C", "contas", "O Tribunal de Contas aprecia as contas do governador mediante parecer prévio e julga as dos demais responsáveis por recursos públicos.", "1) Governador: julgamento <b>político</b>, no Legislativo. 2) Gestor: julgamento <b>técnico</b>. 3) Verbos: apreciar x julgar.", "Diretor de hospital é julgado pelo TCDF.", "Trocar os verbos.", "Técnico opina, júri decide.", "Governador: parecer."],
      ["E", "forma", "O monitoramento é usado para suprir omissões e apurar denúncias.", "1) Isso é <b>inspeção</b>. 2) Monitoramento verifica o <b>cumprimento</b> de decisões. 3) Acompanhamento é ao longo do tempo.", "Em 2026 mandou cotar três; em 2027, vai ver.", "Nomes do cotidiano parecidos.", "Retorno ao médico é monitorar.", "Monitora o que mandou."],
      ["C", "ach", "A diferença entre o critério e a condição encontrada caracteriza o achado de auditoria.", "1) Critério: deveria. 2) Condição: é. 3) A diferença é o achado, que pode ser também <b>positivo</b>. 4) Completa-se com causa e efeito.", "Prazo legal 30 dias, real 90.", "Achar que achado é só fraude.", "Receita x bolo que saiu.", "Deveria menos é."],
      ["E", "tipos", "Verificar se uma licitação respeitou a Lei 14.133/2021 é objeto típico de auditoria operacional.", "1) Comparar com a lei: <b>conformidade</b>. 2) Operacional olha resultado. 3) Podem ser combinadas.", "Conformidade: houve edital? Operacional: a compra resolveu?", "Licitação é “operação”.", "Seguir a receita não é ficar gostoso.", "Lei: conformidade."],
      ["C", "tit", "A decisão do Tribunal de Contas que imputa débito tem eficácia de título executivo.", "1) Constituição, art. 71, §3º. 2) Vai direto à execução. 3) O Tribunal não executa: cobra o ente, pela procuradoria.", "Débito de 100 mil ao gestor.", "Pensar que precisa de processo para provar a dívida.", "Cheque já serve de prova.", "Decidiu, dá para cobrar."]
    ]
  });

  n("CEP.pess", {
    secoes: [["Pessoas e domicílio no Código Civil",
      p("<b>Personalidade</b> começa no <b>nascimento com vida</b>; a lei protege o <b>nascituro</b> desde a concepção.") + ex("bebê que respirou e morreu herdou por um instante.") +
      t(["Capacidade", "Quem", "Ato sem ajuda"], [["<b>Absolutamente</b> incapaz", "Só o <b>menor de 16</b>", "<b>Nulo</b>; é <b>representado</b>"], ["<b>Relativamente</b> incapaz", "16 a 18; ébrio habitual e viciado; quem <b>não pode exprimir a vontade</b>; <b>pródigo</b>", "<b>Anulável</b>; é <b>assistido</b>"]]) +
      dica("pessoa com <b>deficiência</b> é, em regra, <b>capaz</b> (Lei 13.146/2015): casa, vota e tem filhos. Curatela é excepcional e só para bens.") +
      p("<b>Emancipação</b> antes dos 18:") + t(["Forma", "Exemplo"], [["Pelos <b>pais</b>, escritura pública, com 16", "Sem juiz"], ["Por <b>sentença</b>, se há tutor, com 16", ""], ["Pela lei: casamento, <b>cargo público efetivo</b>, formatura superior, negócio ou emprego com economia própria (16)", "Loja própria"]]) +
      p("A emancipação não volta atrás e não muda a idade penal.") + ex("casou e divorciou aos 17: segue capaz.") +
      p("<b>Morte presumida sem ausência</b>: extrema probabilidade em perigo de vida, ou desaparecido em guerra não achado até <b>2 anos</b> do fim. <b>Comoriência</b>: mortos juntos sem saber quem primeiro: presume-se <b>ao mesmo tempo</b>, e um não herda do outro.") + ex("casal em acidente aéreo.") +
      t(["Ausência", "Prazo"], [["1. Curadoria dos bens", "Desaparecimento sem notícia"], ["2. Sucessão <b>provisória</b>", "1 ano da arrecadação, ou <b>3</b> se deixou procurador"], ["3. Sucessão <b>definitiva</b>", "<b>10 anos</b> depois; ou 80 anos de idade e 5 sem notícia"]]) +
      p("<b>Direitos da personalidade</b>: intransmissíveis e irrenunciáveis; o nome, a imagem, o corpo. Biografia <b>não</b> precisa de autorização (STF).") +
      t(["Pessoa jurídica", "Observação"], [["De direito <b>público</b>", "União, estados, DF, municípios, autarquias"], ["De direito <b>privado</b>", "Associação, sociedade, <b>fundação</b>, organização religiosa, partido, empreendimento de economia solidária"]]) +
      p("Nasce com o <b>registro</b>. <b>Associação</b>: pessoas, sem fim econômico; exclusão só por justa causa e com defesa. <b>Fundação</b>: <b>patrimônio</b> destinado a um fim, por escritura ou testamento; o Ministério Público vela.") + ex("no DF, o MPDFT.") +
      p("<b>Desconsideração</b> (art. 50): <b>abuso</b>, por <b>desvio de finalidade</b> ou <b>confusão patrimonial</b>. Atinge quem se beneficiou. Falta de bens ou grupo econômico, sozinhos, não bastam. <b>Inversa</b>: atinge a empresa por dívida do sócio.") + ex("sócio põe carros no nome da firma para fugir do credor.") +
      t(["Domicílio", "Regra"], [["Pessoa natural", "<b>Residência com ânimo definitivo</b>; várias: qualquer uma; trabalho: para assuntos dele"], ["Sem residência habitual", "Onde for encontrada"], ["<b>Necessário</b>", "<b>Incapaz, servidor público, militar, marítimo e preso</b>"], ["Servidor", "Onde exerce <b>permanentemente</b>"], ["Preso", "Onde cumpre a <b>sentença</b>"], ["Pessoa jurídica", "Diretoria ou estatuto; cada estabelecimento para seus atos"], ["De eleição", "Escolhido em contrato escrito"]])]],
    pontos: [
      ["ini", "Quando começa a personalidade?", "Nascimento com vida; o nascituro é protegido.", "Respirou, herdou."],
      ["abs", "Quem é absolutamente incapaz?", "Só o menor de 16 anos.", "Ato nulo."],
      ["rel", "Quem é relativamente incapaz?", "16 a 18, ébrio, viciado, quem não exprime vontade e pródigo.", "Ato anulável."],
      ["def", "Pessoa com deficiência é incapaz?", "Em regra, não.", "Pode casar."],
      ["emanc", "Como se emancipa aos 16?", "Pais por escritura, juiz se há tutor, ou situações da lei.", "Loja própria."],
      ["com", "O que é comoriência?", "Presunção de morte simultânea.", "Não herdam entre si."],
      ["pj", "Quando nasce a pessoa jurídica privada?", "Com o registro.", "Associação: pessoas. Fundação: bens."],
      ["desc", "Quando desconsiderar a personalidade?", "Abuso: desvio de finalidade ou confusão patrimonial.", "Paga escola do filho com a conta da firma."],
      ["dom", "Quem tem domicílio necessário?", "Incapaz, servidor, militar, marítimo e preso.", "Servidor: onde trabalha."],
      ["aus", "Quais as fases da ausência?", "Curadoria, sucessão provisória e definitiva.", "1 ou 3 anos; depois 10."]
    ],
    mapa: ["Pessoas", [["Natural", [["Vida"], ["<16: nulo"], ["16 a 18: anulável"]]], ["Fim", [["Morte presumida"], ["Comoriência"], ["Ausência: 10 anos"]]], ["Jurídica", [["Registro"], ["Associação e fundação"], ["Desconsideração: abuso"]]], ["Domicílio", [["Ânimo definitivo"], ["Necessário: 5 casos"]]]]],
    itens: [
      ["E", "def", "As pessoas com deficiência mental grave são absolutamente incapazes.", "1) Desde a Lei 13.146/2015, só o <b>menor de 16</b>. 2) Quem não exprime vontade é <b>relativamente</b> incapaz. 3) A causa é a falta de expressão, não a deficiência.", "Pessoa em coma: relativa.", "Era a regra até 2015.", "Sala com uma idade só na porta.", "Absoluta: 15 para baixo."],
      ["E", "desc", "A inexistência de bens da sociedade é suficiente para a desconsideração da personalidade no Código Civil.", "1) Exige <b>abuso</b>. 2) Falência honesta não é abuso. 3) No consumidor e no ambiental a regra é mais leve (teoria menor). 4) O item fala do Código Civil.", "Loja que faliu na crise: sócio protegido.", "Teoria menor é popular.", "Perder o jogo não é trapacear.", "Sem abuso, sem sócio."],
      ["C", "com", "Falecendo dois irmãos no mesmo acidente, sem que se possa averiguar a ordem, presumem-se simultaneamente mortos.", "1) Art. 8º. 2) Não se transmite herança entre eles. 3) Presunção relativa: perícia pode mostrar a ordem.", "A herança de cada um vai aos seus herdeiros.", "Supor que o mais velho morre primeiro.", "Empate no relógio.", "Sem ordem, empate."],
      ["C", "dom", "O servidor público tem domicílio necessário no lugar em que exerce permanentemente suas funções.", "1) Art. 76. 2) “Permanentemente”: missão temporária não muda. 3) Pode manter outro domicílio voluntário.", "Auditor lotado em Brasília, morando em Goiás.", "Trocar por onde tomou posse.", "O crachá tem endereço.", "Servidor: onde serve."],
      ["E", "emanc", "A emancipação concedida pelos pais depende de homologação judicial.", "1) Basta <b>escritura pública</b>. 2) Independe de juiz. 3) O juiz atua se há <b>tutor</b> ou desacordo. 4) Exige 16 anos.", "Pais vão ao cartório.", "Ato importante parece pedir juiz.", "Os pais entregam a chave.", "Pais: cartório."],
      ["C", "pj", "A existência legal das pessoas jurídicas de direito privado começa com a inscrição do ato constitutivo no registro.", "1) Art. 45. 2) Antes, é irregular. 3) Às vezes precisa de autorização do governo. 4) Prazo de <b>3 anos</b> para anular a constituição.", "Sociedade registrada na Junta.", "Achar que nasce na assinatura.", "Certidão de nascimento da empresa.", "Registrou, nasceu."],
      ["E", "abs", "O contrato celebrado por jovem de 17 anos sem assistência é nulo.", "1) 16 a 18: <b>relativa</b>. 2) O ato é <b>anulável</b>. 3) Pode ser confirmado. 4) Se escondeu a idade de propósito, não pode se valer dela.", "Vendeu a bicicleta: os pais podem pedir anulação.", "Menor parece sempre nulo.", "Cartão amarelo.", "17: anulável."]
    ]
  });

  n("DF.cred", {
    secoes: [["Créditos adicionais",
      p("Autorizações de gasto <b>não previstas</b> ou <b>insuficientes</b> na lei orçamentária (Lei 4.320, art. 40).") +
      t(["", "Suplementar", "Especial", "Extraordinário"], [["Para quê", "<b>Reforçar</b> dotação que existe", "Despesa <b>sem dotação</b>", "<b>Urgente e imprevisível</b>: guerra, comoção, calamidade"], ["Autorização", "Lei; pode vir <b>na própria LOA</b>", "Lei específica", "Não precisa antes"], ["Abertura", "Decreto (União: já com a lei)", "Decreto (União: já com a lei)", "<b>Medida provisória</b>; onde não há, decreto com aviso ao Legislativo"], ["Indicar recurso", "<b>Sim</b>", "<b>Sim</b>", "<b>Não</b> é obrigatório"], ["Passa de ano", "<b>Nunca</b>", "Se <b>autorizado nos últimos 4 meses</b>", "Igual ao especial"]]) + ex("faltou gasolina: suplementar. Hospital que não estava no plano: especial. Enchente: extraordinário.") +
      dica("reabre-se no ano seguinte pelo <b>saldo</b>. Conta a data da <b>autorização</b> (ato promulgado de setembro a dezembro).") +
      p("Suplementar soma-se à dotação. Especial e extraordinário mantêm controle separado.") +
      p("<b>Fontes</b> para suplementar e especial:") +
      t(["Fonte", "Conta", "Exemplo"], [["<b>Superávit financeiro</b> do ano anterior", "Ativo financeiro − passivo financeiro, + saldos de créditos reabertos − operações de crédito a eles ligadas", "100 − 70 − 10 (reaberto) = 20"], ["<b>Excesso de arrecadação</b>", "Arrecadado − previsto, com a tendência do ano, <b>− extraordinários abertos</b>", "50 − 15 = 35"], ["<b>Anulação</b> de dotação", "Tira de uma, põe em outra", "Menos festa, mais remédio"], ["<b>Operação de crédito</b>", "Empréstimo possível", ""], ["Reserva de contingência", "Dotação guardada", ""], ["Recursos sem despesa por <b>veto</b>, emenda ou rejeição", "Com autorização legislativa", ""]]) +
      dica("no superávit, os saldos dos créditos reabertos são <b>subtraídos</b>, porque já têm dono; as operações de crédito ligadas a eles são <b>somadas</b> de volta.") +
      p("<b>Superávit financeiro</b> vem do <b>balanço patrimonial</b>, não é o superávit orçamentário.") + ex("receita menos despesa do ano é outra conta.") +
      p("<b>Vedações</b> (art. 167): suplementar ou especial sem lei e sem recurso; crédito ilimitado; <b>remanejar</b>, transpor ou transferir sem lei. Exceção: ciência, tecnologia e inovação, por ato do Executivo.") +
      t(["Remanejamento e parecidos", "Diferença"], [["Remanejar", "De um <b>órgão</b> a outro"], ["Transpor", "De um <b>programa</b> a outro no mesmo órgão"], ["Transferir", "De uma <b>categoria econômica</b> a outra"]]) +
      p("Crédito adicional <b>não é</b> remanejamento: crédito trata de falta de dotação; remanejamento, de mudança de prioridade.")]],
    pontos: [
      ["tres", "Quais os três créditos?", "Suplementar reforça; especial cria; extraordinário atende urgência imprevisível.", "Gasolina, hospital, enchente."],
      ["loa", "Qual pode ser autorizado na LOA?", "Só o suplementar.", "Até 20%, por exemplo."],
      ["rec", "Qual dispensa indicar recurso?", "O extraordinário.", "Enchente não espera."],
      ["ano", "Quais passam para o ano seguinte?", "Especial e extraordinário autorizados nos últimos 4 meses, pelo saldo.", "Outubro."],
      ["sup", "Como achar o superávit financeiro?", "Ativo − passivo financeiro − saldos reabertos + operações de crédito vinculadas.", "100 − 70 − 10 = 20."],
      ["exc", "O que se desconta do excesso de arrecadação?", "Os extraordinários abertos no ano.", "50 − 15 = 35."],
      ["mp", "Como se abre o extraordinário?", "Medida provisória; decreto onde ela não existe.", "Aviso ao Legislativo."],
      ["rem", "Remanejar é crédito adicional?", "Não: é mudar prioridade entre órgãos, com lei.", "Órgão, programa, categoria."]
    ],
    mapa: ["Créditos adicionais", [["Suplementar", [["Reforça"], ["Pode na LOA"], ["Morre em 31/12"]]], ["Especial", [["Novo"], ["Lei própria"], ["4 meses: reabre"]]], ["Extraordinário", [["Imprevisível"], ["Sem indicar recurso"], ["Medida provisória"]]], ["Fontes", [["Superávit"], ["Excesso"], ["Anulação"], ["Empréstimo"]]]]],
    itens: [
      ["E", "loa", "A lei orçamentária pode conter autorização para abertura de créditos suplementares e especiais.", "1) A exceção à exclusividade é só o <b>suplementar</b>. 2) Mais operações de crédito, inclusive ARO. 3) Especial pede lei própria. 4) Metade errada.", "“Fica autorizado suplementar até 10%.”", "Os dois costumam andar juntos nas outras regras.", "Já combinou reforçar o lanche, não comprar outro.", "LOA só suplementa."],
      ["C", "sup", "Ativo financeiro de R$ 100 mil, passivo financeiro de R$ 70 mil e crédito especial reaberto com saldo de R$ 10 mil permitem abrir créditos de R$ 20 mil pelo superávit financeiro.", "1) 100 − 70 = 30. 2) O saldo reaberto já tem destino: −10. 3) <b>20</b>. 4) Se o reaberto dependesse de empréstimo de 4, somaria 4.", "Sem reabertura: 30.", "Parar em 30 ou somar 10.", "Do que sobrou, tire o prometido.", "Prometido sai."],
      ["E", "ano", "Crédito suplementar autorizado em novembro pode ser reaberto no exercício seguinte.", "1) Suplementar é parte da dotação e <b>morre</b> com ela. 2) A regra dos 4 meses é do especial e do extraordinário.", "Reforço de gasolina de 2027 não vale em 2028.", "Usa o prazo certo no crédito errado.", "Reforço acaba com o prato.", "Suplementar não vira o ano."],
      ["C", "rec", "A abertura de crédito extraordinário independe da indicação dos recursos correspondentes.", "1) Há urgência. 2) A lei dispensa. 3) Por isso ele é <b>descontado</b> do excesso de arrecadação depois. 4) Pode indicar, se quiser.", "Enchente: 15 mil sem fonte; no excesso de 50, restam 35.", "Aplicar a regra dos outros.", "Primeiro apague o fogo.", "Urgência não espera a fonte."],
      ["E", "tres", "Para despesa sem dotação específica, o crédito adequado é o suplementar.", "1) Sem dotação: <b>especial</b>. 2) Suplementar supõe algo a reforçar. 3) Se imprevisível e urgente: extraordinário.", "Novo museu.", "“Adicional” lembra complemento.", "Não se reforça o que não existe.", "Não tinha: especial."],
      ["C", "exc", "No cálculo do excesso de arrecadação, deduz-se o valor dos créditos extraordinários abertos no exercício.", "1) Lei 4.320, art. 43, §4º. 2) O extraordinário já usou dinheiro sem dizer a fonte. 3) Evita gastar duas vezes.", "50 − 15 = 35.", "Esquecer a dedução.", "Pague o que já comeu.", "Extraordinário já mordeu."],
      ["E", "rem", "A abertura de crédito especial é forma de remanejamento de dotações entre órgãos.", "1) Crédito especial: <b>nova</b> despesa. 2) Remanejamento: muda prioridade. 3) Ambos pedem lei, daí a confusão. 4) Anular dotação é só a <b>fonte</b> do crédito.", "Extinguiu secretaria e passou o dinheiro: remanejar.", "Os dois mexem em valores.", "Comprar móvel novo x trocar de quarto.", "Crédito cria, remanejo muda."]
    ]
  });

  n("CG.fatos", {
    secoes: [["Atos e fatos contábeis",
      p("<b>Ato administrativo</b> não muda o patrimônio agora. <b>Fato</b> contábil muda, em valor ou em composição, e é <b>registrado</b>.") + ex("assinar contrato: ato. Receber o aluguel: fato.") + p("Ato relevante pode ir a <b>contas de compensação</b> ou nota explicativa.") + ex("aval dado a terceiro.") +
      t(["Fato", "Efeito no patrimônio líquido", "Exemplo"], [["<b>Permutativo</b> (qualitativo)", "Igual", "Compra de carro à vista"], ["<b>Modificativo aumentativo</b>", "Sobe", "Receita recebida"], ["<b>Modificativo diminutivo</b>", "Desce", "Salário do mês"], ["<b>Misto</b> (composto) aumentativo", "Troca + ganho", "Vende por 120 o que custou 100"], ["<b>Misto diminutivo</b>", "Troca + perda", "Paga dívida de 100 com juros: 105"]]) +
      p("<b>Como achar</b>: 1) liste contas; 2) há receita ou despesa? Não: permutativo. 3) Só uma conta patrimonial e resultado: modificativo. 4) Duas ou mais patrimoniais e resultado: misto.") +
      t(["Fato", "Tipo", "PL"], [["Compra a prazo", "Permutativo: ativo e passivo sobem", "="], ["Paga fornecedor", "Permutativo: os dois descem", "="], ["Recebe de cliente", "Permutativo: troca de ativos", "="], ["<b>Aumento de capital com reservas</b>", "Permutativo dentro do PL", "="], ["<b>Dividendo declarado</b>", "Modificativo diminutivo", "−"], ["Paga dividendo já declarado", "Permutativo", "="], ["<b>Sócio integraliza</b> dinheiro", "Modificativo aumentativo, <b>sem</b> ser receita", "+"], ["Depreciação", "Modificativo diminutivo", "−"], ["Desconto obtido: paga 100 com 90", "Misto aumentativo", "+10"], ["Recebe adiantamento de cliente", "Permutativo: caixa e <b>passivo</b>", "="], ["Seguro pago adiantado", "Permutativo", "="], ["Perdão de dívida", "Modificativo aumentativo", "+"]]) +
      dica("dinheiro que entra não é sempre receita, e que sai não é sempre despesa.") +
      p("<b>Lançamento</b>: data, conta <b>debitada</b>, conta <b>creditada</b>, histórico e valor.") +
      t(["Fórmula", "Débitos / créditos"], [["1ª", "1 / 1"], ["2ª", "<b>1 / vários</b>"], ["3ª", "<b>Vários / 1</b>"], ["4ª", "Vários / vários"]]) + ex("compra de 100, metade à vista: 1 débito, 2 créditos: 2ª fórmula.") +
      t(["Conta", "Aumenta", "Diminui"], [["Ativo e despesa", "Débito", "Crédito"], ["Passivo, PL e receita", "Crédito", "Débito"]])]],
    pontos: [
      ["ato", "Ato e fato: diferença?", "Ato não altera o patrimônio; fato altera e é registrado.", "Assinar x receber."],
      ["perm", "O que é fato permutativo?", "Troca sem mudar o PL.", "Compra de carro."],
      ["mod", "O que é modificativo?", "Muda o PL.", "Salário, receita."],
      ["mis", "O que é misto?", "Troca e muda o PL.", "Venda com lucro."],
      ["div", "Declarar e pagar dividendo?", "Declarar reduz o PL; pagar é permutativo.", "Nasce e morre a dívida."],
      ["cap", "Integralizar capital é receita?", "Não, mas aumenta o PL.", "Sócio deposita."],
      ["form", "Quais as fórmulas do lançamento?", "1/1, 1/vários, vários/1, vários/vários.", "2ª: um débito."],
      ["adi", "Adiantamento de cliente é receita?", "Não: é passivo.", "Falta entregar."]
    ],
    mapa: ["Fatos contábeis", [["Permutativo", [["Só troca"], ["PL igual"]]], ["Modificativo", [["+ receita"], ["− despesa"], ["Capital dos sócios"]]], ["Misto", [["Venda com lucro"], ["Dívida com juros"]]], ["Lançar", [["2ª: 1 débito"], ["3ª: 1 crédito"]]]]],
    itens: [
      ["C", "mis", "O pagamento de duplicata de R$ 100 com juros de R$ 5 é fato misto diminutivo.", "1) Passivo −100 e caixa −105. 2) Juros: despesa 5. 3) Troca + perda. 4) PL −5.", "Débito: fornecedores 100, juros 5. Crédito: caixa 105.", "Só ver a troca.", "Devolveu o livro e pagou multa.", "Troca com perda: misto."],
      ["E", "cap", "A integralização de capital em dinheiro é fato permutativo, por não gerar receita.", "1) Não é receita: certo. 2) Mas o <b>PL sobe</b>. 3) Logo, modificativo aumentativo.", "Caixa +50, capital +50.", "Usa justificativa certa para conclusão errada.", "Sócio pôs mais dinheiro no pote: o pote cresceu.", "PL mudou, modificou."],
      ["C", "div", "O pagamento de dividendos anteriormente declarados é fato permutativo.", "1) Na declaração, o PL caiu e nasceu passivo. 2) No pagamento, caixa e passivo descem. 3) PL igual.", "Declarou 30 em abril, pagou em maio.", "Associar dividendo à queda do PL sempre.", "Pagar a conta já assumida.", "Declarou, caiu; pagou, trocou."],
      ["E", "form", "Lançamento com dois débitos e um crédito é de segunda fórmula.", "1) 2ª: <b>um débito</b>, vários créditos. 2) O descrito é <b>3ª</b>.", "Fornecedores 100 e juros 5 a caixa 105: 3ª.", "Dois lembra segunda.", "Conte primeiro o débito.", "3ª: muitos devem a um."],
      ["C", "adi", "O recebimento de valor por mercadoria a entregar não altera o patrimônio líquido no ato.", "1) Caixa sobe. 2) Passivo “adiantamento” sobe. 3) PL igual. 4) Receita só na entrega.", "Recebeu 80 por festa de março.", "Dinheiro na mão parece receita.", "Recebeu antes, ainda deve o bolo.", "Falta entregar: dívida."],
      ["E", "ato", "A assinatura de contrato de aluguel para o próximo ano é fato modificativo diminutivo.", "1) Nada foi usado ainda. 2) É <b>ato</b>. 3) A despesa nasce a cada mês de uso.", "Contrato em dezembro; despesa em janeiro.", "O compromisso já parece gasto.", "Reservar mesa não é jantar.", "Assinar não gasta."]
    ]
  });

  n("CPU.pcasp", {
    secoes: [["Plano de Contas do setor público",
      p("O <b>PCASP</b> é o plano de contas <b>único</b> para União, estados, DF e municípios. Permite somar as contas do país.") +
      t(["Classe", "Nome", "Natureza da informação"], [["1", "Ativo", "<b>Patrimonial</b>"], ["2", "Passivo e patrimônio líquido", "Patrimonial"], ["3", "Variações patrimoniais <b>diminutivas</b> (VPD)", "Patrimonial"], ["4", "Variações patrimoniais <b>aumentativas</b> (VPA)", "Patrimonial"], ["5", "Controles da <b>aprovação</b> do planejamento e orçamento", "<b>Orçamentária</b>"], ["6", "Controles da <b>execução</b>", "Orçamentária"], ["7", "Controles <b>devedores</b>", "<b>Controle</b>"], ["8", "Controles <b>credores</b>", "Controle"]]) +
      dica("ímpar: natureza <b>devedora</b> (1, 3, 5, 7). Par: <b>credora</b> (2, 4, 6, 8).") +
      p("<b>Regra de ouro</b>: o lançamento <b>fecha na mesma natureza</b>: 1 a 4 entre si, 5 com 6, 7 com 8.") + ex("nunca debite classe 5 e credite classe 1.") +
      p("São <b>7 níveis</b>: classe, grupo, subgrupo, título, subtítulo, item e subitem. O <b>5º nível</b> mostra consolidação: 1 consolidação; <b>2 intra</b> (dentro do mesmo ente); 3 a 5 inter, com União, estado e município.") + ex("autarquia do DF deve à Secretaria: 5º nível 2, eliminado na soma.") +
      p("<b>Atributo F ou P</b>: financeiro ou permanente, para achar o superávit financeiro da Lei 4.320.") + ex("caixa F; prédio P.") +
      t(["Fato", "Orçamentária", "Patrimonial", "Controle"], [["Aprovar a LOA (receita 100)", "5.2.1 a 6.2.1.1 <b>a realizar</b>", "—", "—"], ["Aprovar a LOA (despesa)", "5.2.2 a 6.2.2 <b>crédito disponível</b>", "—", "—"], ["<b>Arrecadar</b> 30", "a realizar → <b>realizada</b>", "Caixa / crédito a receber ou VPA", "Disponibilidade por destinação"], ["<b>Empenhar</b> 20", "disponível → <b>empenhado a liquidar</b>", "<b>Nada</b>, em regra", "Compromete a disponibilidade"], ["<b>Liquidar</b>", "a liquidar → <b>liquidado a pagar</b>", "VPD ou ativo / passivo, no fato gerador", "Muda"], ["<b>Pagar</b>", "a pagar → <b>pago</b>", "Passivo / caixa", "Utilizada"]]) +
      p("O <b>fato gerador</b> patrimonial pode vir antes, junto ou depois da liquidação.") + ex("férias: VPD todo mês; orçamento só no pagamento.") +
      p("<b>Em liquidação</b>: fase usada quando o fato gerador já ocorreu e a conferência não acabou. Evita contar o mesmo passivo duas vezes no superávit financeiro.") + ex("computador entregue hoje e conferido na próxima semana.") +
      p("<b>Regime</b>: patrimonial por <b>competência</b>; orçamentário da Lei 4.320: receita <b>arrecadada</b>, despesa <b>empenhada</b> (misto).") + ex("IPTU lançado em janeiro: VPA e crédito a receber em janeiro; receita orçamentária quando pagarem.") +
      p("<b>Consolidação</b>: feita pela Secretaria do Tesouro Nacional, que também edita o PCASP e o manual (MCASP).")]],
    pontos: [
      ["cls", "Quais as oito classes?", "Ativo, passivo, VPD, VPA, aprovação, execução, devedores e credores.", "1 a 8."],
      ["nat", "Quais naturezas de informação?", "Patrimonial (1 a 4), orçamentária (5 e 6), controle (7 e 8).", "Não se misturam."],
      ["par", "Qual a natureza do saldo?", "Ímpar devedora, par credora.", "3 devedora."],
      ["niv", "O que mostra o 5º nível?", "Consolidação, intra ou inter.", "Elimina dupla contagem."],
      ["emp", "O empenho altera o patrimônio?", "Em regra, não: só orçamento e controle.", "6.2.2."],
      ["arr", "O que se registra na arrecadação?", "Realização na 6, caixa na 1 e disponibilidade na 7 e 8.", "Três naturezas."],
      ["fp", "Para que serve o atributo F ou P?", "Separar financeiro e permanente.", "Superávit financeiro."],
      ["liq", "O que é em liquidação?", "Fato gerador ocorreu e a conferência não terminou.", "Computador a conferir."],
      ["reg", "Que regimes convivem?", "Competência no patrimônio; misto no orçamento.", "IPTU lançado."]
    ],
    mapa: ["PCASP", [["Patrimonial", [["1 Ativo"], ["2 Passivo"], ["3 VPD"], ["4 VPA"]]], ["Orçamentária", [["5 Aprova"], ["6 Executa"]]], ["Controle", [["7 Devedor"], ["8 Credor"]]], ["Fatos", [["Empenho: 6"], ["Liquidação: passivo"], ["Pagamento: caixa"]]]]],
    itens: [
      ["E", "nat", "No PCASP, é possível debitar conta de natureza orçamentária e creditar conta patrimonial no mesmo lançamento.", "1) Cada natureza fecha <b>em si</b>. 2) Um fato pode ter lançamentos em três naturezas, mas separados. 3) 5 com 6; 7 com 8.", "Arrecadar: um em 6, um em 1 e 4, um em 7 e 8.", "O mesmo fato afeta as três.", "Três cadernos, cada conta no seu.", "Não misture cadernos."],
      ["C", "par", "As contas da classe 3 têm natureza devedora.", "1) Classe 3: variações <b>diminutivas</b>, como despesa. 2) Ímpar: devedora. 3) Classe 4: credora.", "Salário: débito em 3.", "Diminutiva sugere crédito.", "Ímpar deve.", "1, 3, 5, 7 devem."],
      ["E", "emp", "O empenho da despesa gera, em regra, o registro de passivo patrimonial.", "1) Empenho <b>reserva</b> dotação. 2) Passivo nasce com o <b>fato gerador</b>. 3) Em geral, próximo da liquidação.", "Empenhou carro: nada na classe 2 até a entrega.", "Criar obrigação de pagamento é termo da Lei 4.320, art. 58, pendente de condição.", "Reservar mesa não é dever a conta.", "Empenho reserva."],
      ["C", "reg", "Lançado o IPTU em janeiro, registra-se variação patrimonial aumentativa, ainda que não haja arrecadação.", "1) O direito nasceu. 2) Classe 1: crédito a receber. 3) Classe 4: VPA. 4) Orçamento só na arrecadação.", "R$ 500 lançados: +500 no patrimônio, 0 no orçamento.", "Misturar com a receita orçamentária.", "A venda existe antes do dinheiro.", "Lançou, ganhou direito."],
      ["C", "niv", "O quinto nível do PCASP permite identificar operações intraorçamentárias e intergovernamentais a eliminar na consolidação.", "1) É para isso. 2) 2: intra. 3) 3, 4 e 5: União, estado, município.", "Dívida entre órgãos do DF some na soma.", "Trocar pelo 1º nível.", "Transferir entre bolsos não aumenta o dinheiro.", "Quinto limpa a soma."],
      ["E", "cls", "A execução do orçamento é registrada na classe 5.", "1) 5: <b>aprovação</b>. 2) 6: <b>execução</b>. 3) Empenho, liquidação e pagamento: 6.2.2.", "LOA de 100: débito 5, crédito 6.", "Números vizinhos.", "5 planeja, 6 faz.", "Cinco aprova."]
    ]
  });

  n("DT.adm", {
    secoes: [["Fiscalização, sigilo, dívida ativa e certidões",
      p("<b>Fiscalização</b> alcança todos, até <b>imunes e isentos</b>. Leis que limitem o exame de livros <b>não</b> se aplicam ao fisco (CTN, art. 195), mas só dentro do objeto da fiscalização (Súmula 439 do STF).") + ex("igreja também mostra documentos.") +
      p("Guarda dos livros até <b>prescreverem</b> os créditos. A fiscalização começa por <b>termo escrito</b>, com prazo para terminar; entrega-se cópia se feito em separado.") +
      p("<b>Devem informar</b>: tabeliães, bancos, corretores, leiloeiros, inventariantes, administradores judiciais. <b>Não</b> se quebra o <b>sigilo profissional</b>.") + ex("advogado não conta o que ouviu do cliente.") +
      p("<b>Bancos</b>: a LC 105/2001 permite ao fisco obter dados com processo aberto e exame indispensável, <b>sem juiz</b> (STF, Tema 225). É <b>transferência</b> de sigilo.") + ex("estados e DF precisam de regra própria sobre o acesso.") +
      p("<b>Domicílio do contribuinte</b> é casa também: escritório fechado exige consentimento ou ordem. <b>Força policial</b>: em embaraço; a LC 236/2026 pede <b>justo receio registrado</b>.") +
      t(["Sigilo fiscal (art. 198)", "Pode"], [["Requisição de <b>juiz</b>", "Sim"], ["Pedido de autoridade administrativa com <b>processo aberto</b> contra a pessoa", "Sim, com recibo"], ["Outro fisco, por <b>lei ou convênio</b>", "Sim (art. 199)"], ["<b>Divulgar</b>: representação para fins penais, <b>dívida ativa</b>, parcelamento, benefício fiscal a empresa", "Sim, não é sigilo"], ["Renda do vizinho ao jornal", "<b>Não</b>"]]) +
      p("<b>Dívida ativa tributária</b>: crédito <b>vencido</b> e <b>inscrito</b>. A inscrição dá presunção de <b>certeza e liquidez</b>, <b>relativa</b>. O juro que corre não tira a liquidez.") +
      t(["Termo de inscrição traz", "Erro"], [["Nome, corresponsáveis, domicílio se possível", "Falta: <b>nulidade</b> da inscrição e da cobrança"], ["Valor e forma de juros", "Pode corrigir até a <b>decisão de 1ª instância</b>, com novo prazo de defesa"], ["Origem, natureza, <b>lei</b>, data e processo", "Súmula 392 do STJ: <b>não</b> troca o devedor"]]) + ex("CDA contra João não vira contra Maria.") +
      p("A certidão de dívida ativa pode ser <b>protestada</b> (STF, ADI 5.135). A inscrição é <b>controle de legalidade</b>, feito em geral pela procuradoria.") +
      t(["Certidão", "Quando"], [["<b>Negativa</b>", "Sem débito; expedida em até <b>10 dias</b>"], ["<b>Positiva com efeito de negativa</b>", "Crédito <b>não vencido</b>, com <b>penhora</b> suficiente, ou exigibilidade <b>suspensa</b>"], ["Dispensa", "Ato para evitar <b>perda de direito</b>: todos respondem depois"], ["Servidor que emite falsa com dolo", "Responde <b>pessoalmente</b> pelo crédito, juros e crime"]]) + ex("parcelou e está em dia: positiva com efeito de negativa.") +
      dica("declarou e não pagou: a certidão negativa pode ser recusada (Súmula 446 do STJ).") +
      p("<b>Processo</b>: a LC 236/2026 pôs no CTN normas gerais do processo administrativo fiscal, como direito a <b>duplo grau</b>, e trata do <b>devedor contumaz</b> com mais rigor.")]],
    pontos: [
      ["alc", "Quem pode ser fiscalizado?", "Todos, inclusive imunes e isentos.", "Igreja."],
      ["bco", "O fisco precisa de juiz para dados bancários?", "Não, com processo aberto e exame indispensável.", "LC 105, Tema 225."],
      ["sig", "O que não é sigilo?", "Representação penal, dívida ativa, parcelamento e benefício a empresa.", "Lista pública de devedores."],
      ["da", "Que presunção tem a dívida ativa?", "Certeza e liquidez, relativa.", "Devedor pode provar o contrário."],
      ["cda", "Até quando se corrige a CDA?", "Até a decisão de primeira instância, sem trocar o devedor.", "Súmula 392."],
      ["neg", "Prazo da certidão negativa?", "10 dias.", "CTN, art. 205."],
      ["pos", "Quando a positiva vale como negativa?", "Não vencido, penhora ou suspensão.", "Parcelamento em dia."],
      ["prof", "O advogado deve informar o fisco?", "Não sobre segredo profissional.", "Conversa com cliente."],
      ["falsa", "E a certidão falsa com dolo?", "O servidor responde pelo crédito.", "Mais crime e disciplina."]
    ],
    mapa: ["Administração tributária", [["Fiscalizar", [["Todos, até imunes"], ["Termo de início"], ["Bancos: LC 105"]]], ["Sigilo", [["Juiz e processo"], ["Dívida ativa é pública"]]], ["Dívida ativa", [["Certeza relativa"], ["Corrige até a sentença"], ["Não troca devedor"]]], ["Certidão", [["10 dias"], ["Suspenso: vale como negativa"]]]]],
    itens: [
      ["E", "alc", "Entidade imune não está sujeita à fiscalização tributária.", "1) CTN, art. 194, parágrafo único: alcança imunes. 2) É preciso verificar se cumpre os requisitos. 3) Também tem obrigações acessórias.", "Hospital filantrópico mostra que não distribui lucro.", "Se não paga, para que fiscalizar?", "Quem entra de graça mostra o convite.", "Imune mostra papel."],
      ["C", "sig", "Não é vedada a divulgação de informações relativas a inscrições em dívida ativa.", "1) Art. 198, §3º. 2) Também parcelamento e representação penal. 3) O restante da situação financeira segue protegido.", "Site com lista de devedores.", "Achar que tudo fiscal é secreto.", "Nome no cartório é público.", "Inscreveu, pode publicar."],
      ["E", "cda", "A Fazenda pode substituir a certidão de dívida ativa para corrigir o sujeito passivo da execução.", "1) Substitui por erro <b>material ou formal</b>. 2) Trocar o devedor exige novo lançamento. 3) Súmula 392 do STJ.", "Erro no cálculo: corrige. Vendeu o imóvel antes e executou o antigo: não troca.", "A regra geral é permitir.", "Corrigir o endereço, não o destinatário.", "Muda conta, não pessoa."],
      ["C", "pos", "Tem os efeitos de negativa a certidão que aponta crédito com exigibilidade suspensa.", "1) Art. 206. 2) A dívida existe, mas não pode ser cobrada agora. 3) Vale também para penhora e não vencido.", "Empresa com liminar participa de licitação.", "“Positiva” assusta.", "Conta parcelada em dia não suja o nome.", "Suspenso, passa."],
      ["E", "da", "A presunção de liquidez e certeza da dívida ativa é absoluta.", "1) Art. 204, parágrafo único: <b>relativa</b>. 2) Admite prova <b>inequívoca</b> do devedor. 3) Inverte o ônus.", "Mostra o recibo de pagamento: cai.", "Termos fortes sugerem absoluto.", "Fama de verdade, até prova.", "Presume, mas ouve."],
      ["C", "bco", "Segundo o STF, o acesso direto do fisco a dados bancários, nos termos da LC 105/2001, não ofende o direito ao sigilo.", "1) Tema 225. 2) O dado passa de um sigilo a outro. 3) Exige processo e indispensabilidade. 4) Estados e DF regulamentam.", "Fiscal abre processo e pede extratos.", "Lembrar da regra das interceptações, que pede juiz.", "Do cofre do banco para o cofre do fisco.", "Transfere, não quebra."],
      ["E", "neg", "A certidão negativa deve ser fornecida em até 30 dias do requerimento.", "1) CTN, art. 205: <b>10 dias</b>. 2) Na repartição. 3) Prazo maior por decreto é inválido.", "Pediu em 1º/3: até 11/3.", "30 é o número mais comum.", "Dez dedos, dez dias.", "Certidão: 10."]
    ]
  });
})();
