/* Semana 2 (30/12/2026 a 5/1/2027), disciplinas da P2. Texto próprio. Formato em ajuda.js.
   Conferido em 27/12/2026: Decreto 25.508/2005 (RISS-DF) e LC 116/2003 compilados, ADPF 499, LC 236/2026 (CTN), CPC 51. */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, lei = H.lei;

  S.novo("LT.riss", {
    secoes: [
      ["Fato gerador, não incidência e isenção",
        p("O <b>ISS</b> é o imposto sobre serviços. No DF ele é cobrado pelo próprio Distrito Federal, que acumula impostos de estado e de município. O RISS-DF (Decreto 25.508/2005) segue a LC 116/2003.") +
        p("<b>Fato gerador</b> é prestar serviço que esteja na lista anexa, mesmo que essa não seja a atividade principal da empresa.") + ex("uma loja de móveis que, de vez em quando, conserta cadeiras paga ISS pelo conserto.") +
        p("O imposto <b>não depende</b> do nome dado ao serviço, da validade jurídica do ato, do cumprimento de exigências legais nem do resultado financeiro.") + ex("um encanador sem alvará presta serviço e leva calote. O ISS é devido do mesmo jeito.") +
        t(["Não incide (art. 2º)", "Exemplo"], [["Exportação de serviço", "Empresa do DF cria um sistema usado só por cliente em Portugal."], ["Trabalho com vínculo de emprego, avulso, diretor, conselheiro e sócio-gerente", "O contador empregado da firma não paga ISS sobre o salário."], ["Principal e juros de operações de crédito, depósitos bancários e valores do mercado de títulos", "Juros do empréstimo pagam IOF, não ISS. A tarifa do banco paga ISS."]]) +
        dica("se o serviço é feito aqui e o <b>resultado</b> se verifica aqui, não é exportação, mesmo que um residente no exterior pague.") + ex("empresa americana paga a limpeza de seu escritório em Brasília: o resultado é aqui e há ISS.") +
        p("<b>Serviço vindo do exterior</b> também paga ISS. Quem recolhe é o tomador, a pessoa que contratou.") + ex("clínica do DF contrata laudo de um médico na Espanha: a clínica retém e paga.") +
        p("<b>Isenções</b> do art. 3º: espetáculos de instituição cultural ou assistencial sem fins lucrativos, com requerimento prévio; competições de federações e clubes do DF; autônomos que não estejam no art. 62; transporte público coletivo municipal. Isenção não dispensa as obrigações acessórias.") + ex("a ONG que promove uma peça de teatro pede a isenção antes e continua obrigada a emitir documentos.")],
      ["Local da prestação e estabelecimento prestador",
        p("<b>Regra:</b> o ISS é devido no local do <b>estabelecimento prestador</b>. Se não houver estabelecimento, no domicílio do prestador.") + ex("escritório de contabilidade de Brasília atende cliente de Goiânia: ISS do DF.") +
        p("<b>Estabelecimento prestador</b> é qualquer lugar em que se presta serviço de modo permanente ou <b>temporário</b> e que forme unidade econômica ou profissional. O nome (filial, posto, escritório de contato) não importa, nem a regularidade formal.") + ex("empresa mineira monta sala com equipe, computadores e telefone em Taguatinga por seis meses: há estabelecimento no DF.") +
        t(["Exceção: imposto no local de…", "Serviços", "Exemplo"], [["execução da obra", "Construção, reforma, demolição, acompanhamento de obra", "Construtora goiana ergue prédio em Águas Claras: ISS do DF."], ["prestação física", "Limpeza, jardinagem, coleta de lixo, vigilância, estacionamento, diversão pública, feiras", "Empresa de limpeza de Goiás limpa prédio em Brasília: ISS do DF."], ["estabelecimento do tomador da mão de obra", "Fornecimento de mão de obra, mesmo temporária", "Agência paulista manda recepcionistas a uma empresa do DF: ISS do DF."], ["tomador", "Serviço vindo do exterior", "Laudo feito na Espanha para clínica do DF: ISS do DF."]]) +
        dica("o texto do RISS ainda manda cobrar no domicílio do tomador os planos de saúde, cartões e leasing. O STF derrubou essa regra da LC 116 em 2023 (ADPF 499 e ADIs 5.835 e 5.862): vale o estabelecimento do <b>prestador</b>. Se o item pedir “segundo o STF”, use a decisão.")],
      ["Quem paga: contribuinte, substituto e responsável",
        p("<b>Contribuinte</b> é o prestador do serviço. <b>Tomador</b> é quem contrata. Em muitos casos o tomador desconta o ISS do pagamento e o entrega ao DF: é a <b>retenção</b>.") + ex("serviço de R$ 1.000 com alíquota de 5%. O tomador paga R$ 950 ao prestador e recolhe R$ 50 ao DF.") +
        p("<b>Substitutos tributários</b> (art. 8º) são grandes contratantes escolhidos pelo regulamento, quando o serviço é prestado no DF: companhias aéreas, bancos, seguradoras, planos de saúde, órgãos públicos, hospitais e clínicas, condomínios, construtoras, indústrias, faculdades, telefonia, televisão, supermercados e comércio de grande porte (receita anual acima de R$ 3,6 milhões ou mais de 100 empregados).") + ex("um condomínio residencial contrata empresa de portaria: retém o ISS. A padaria de bairro que contrata um pintor, em regra, não é substituta.") +
        p("A retenção depende de ato do Secretário de Fazenda que implante o regime, <b>exceto</b> para órgãos e entidades públicas. Enquanto não implantado, quem responde é o prestador.") + ex("um hospital privado ainda não habilitado não retém. A clínica de limpeza recolhe por conta própria.") +
        t(["Não se retém de… (art. 8º, § 1º)", "Exemplo"], [["Autônomo inscrito no Cadastro Fiscal do DF", "Eletricista inscrito que atende o condomínio."], ["Sociedade uniprofissional inscrita", "Escritório de médicos do mesmo ramo."], ["Instituição financeira obrigada ao plano contábil do Banco Central", "Banco que cobra tarifa de um hospital."]]) +
        p("<b>Responsável do art. 9º:</b> pessoa jurídica, mesmo <b>imune ou isenta</b>, que toma certos serviços, como obra, limpeza e vigilância; tomador de serviço do exterior; e quem tem CNPJ e contrata prestador que não prova inscrição no DF.") + ex("uma igreja, imune, contrata empresa de fora do DF, sem inscrição, para reformar o templo: a igreja deve reter.") +
        p("<b>Responsabilidade do prestador:</b> se o tomador não retém, ou retém a menos, o prestador continua responsável de forma supletiva. O que <b>foi</b> retido não pode ser cobrado dele de novo.") + ex("o hospital descontou R$ 50 e não repassou. O DF cobra do hospital, não da clínica que já sofreu o desconto.") +
        t(["Quem compra o estabelecimento e continua a atividade", "Responsabilidade", "Exemplo"], [["O vendedor para de atuar e não volta em seis meses", "Solidária no RISS (art. 10); no CTN, “integral”", "Dono vende a academia e se aposenta."], ["O vendedor continua ou recomeça em seis meses", "Subsidiária (art. 11): cobra-se antes do vendedor", "Dono vende a academia e abre outra em três meses."]])],
      ["Base de cálculo, alíquotas, autônomos e cadastro",
        p("<b>Base de cálculo</b> é o preço do serviço, tudo o que se cobra, sem descontar despesas.") + ex("consultoria de R$ 10 mil com R$ 2 mil de passagens incluídas no preço: base de R$ 10 mil. A 5%, ISS de R$ 500.") +
        p("<b>Construção civil:</b> podem ser abatidos os materiais produzidos pelo prestador <b>fora</b> do local da obra, provados por nota com o endereço da obra e incorporados a ela. O STF aceita que a lei preveja a dedução (Tema 247); o STJ a restringe a esse caso.") + ex("obra de R$ 100 mil com R$ 30 mil de vigas feitas na fábrica da própria construtora: base de R$ 70 mil. Cimento comprado de loja não é abatido.") +
        t(["Alíquota (art. 38)", "Serviços", "Exemplo"], [["2%", "Construção, reforma e demolição; saúde; ensino; academias e atividades físicas; corretagem de imóveis; transporte público; alguns de informática", "Escola que cobra R$ 1.000: R$ 20 de ISS."], ["3%", "Hospedagem nos códigos de atividade indicados", "Hotel com diária de R$ 300: R$ 9."], ["5%", "Todos os que não estão nas listas anteriores", "Publicidade, vigilância, consultoria: R$ 1.000 geram R$ 50."]]) +
        dica("5% é a regra residual no DF e também o teto nacional. 2% é o piso nacional.") +
        p("<b>Autônomo</b> paga valor <b>fixo</b>, não percentual do faturamento. Em 2025, o de nível superior pagava R$ 3.308,27 por ano. <b>Sociedade uniprofissional</b> paga por profissional habilitado: R$ 4.962,40 por ano em 2025, em 12 parcelas. Os valores mudam todo ano: confira o ato vigente.") + ex("três dentistas sócios: 3 × 4.962,40 = R$ 14.887,20 no ano, ganhem muito ou pouco.") +
        p("<b>Requisitos da uniprofissional:</b> sócios da <b>mesma</b> profissão, todos habilitados, trabalho pessoal e mais de um sócio. Não vale se houver sócio pessoa jurídica ou que só investe.") + ex("médico e administrador na mesma clínica: categorias diferentes, regime perdido.") +
        p("<b>Arbitramento</b> é o fisco definir a base quando não confia nos registros ou o serviço não tem preço. Exige auto de infração, e o contribuinte pode discutir.") + ex("academia sem escrituração: o fiscal usa o faturamento de academias parecidas.") +
        p("<b>Estimativa</b> é diferente: o fisco fixa antes um valor para quem tem difícil controle, sem ser punição.") + ex("parque de diversões temporário paga um valor mensal estimado.") +
        p("<b>Inscrição no Cadastro Fiscal (CF/DF):</b> deve ser feita <b>antes</b> de começar, inclusive por imunes e isentos.") + ex("a ONG isenta se inscreve antes do primeiro evento.") +
        p("Para o prazo de recolhimento, confira o art. 71 do regulamento e o calendário do ano: não consegui abrir esse trecho na conferência de 27/12/2026.")]
    ],
    pontos: [
      ["lista", "O ISS exige que o serviço seja a atividade principal?", "Não. Basta estar na lista e ser prestado, ainda que de forma secundária.", "Loja de móveis que conserta uma cadeira paga ISS do conserto."],
      ["export", "Quando o serviço é exportação e não paga ISS?", "Quando o resultado se verifica no exterior. Resultado no Brasil paga, mesmo com pagador estrangeiro.", "Limpeza de escritório americano em Brasília: paga."],
      ["emprego", "O salário do empregado paga ISS?", "Não. O trabalho com vínculo de emprego está fora do ISS.", "Contador contratado pela CLT x contador com escritório próprio."],
      ["local", "Qual a regra do local do ISS?", "Estabelecimento do prestador. As exceções, como obra, limpeza e vigilância, vão para o local da execução.", "Construtora goiana com obra no DF: ISS do DF."],
      ["estab", "Sala temporária pode ser estabelecimento prestador?", "Sim, se formar unidade econômica ou profissional. O nome e o registro não importam.", "Equipe por seis meses em sala alugada em Taguatinga."],
      ["retencao", "Como funciona a retenção?", "O tomador desconta o ISS do pagamento e recolhe ao DF.", "R$ 1.000 a 5%: paga 950 ao prestador e 50 ao DF."],
      ["dispensa", "De quem não se retém ISS?", "De autônomo e de sociedade uniprofissional inscritos no CF/DF e de instituição financeira obrigada ao plano contábil do Banco Central.", "Eletricista inscrito que atende o condomínio."],
      ["imuneresp", "Entidade imune pode ser responsável por reter ISS?", "Sim. A imunidade protege o que ela deve, não o imposto dos outros.", "Igreja que contrata reforma de empresa sem inscrição no DF."],
      ["suplet", "Se o tomador reteve e não pagou, cobra-se o prestador?", "Não quanto à parcela retida. O prestador só responde pelo que não foi retido.", "Hospital descontou R$ 50 e não repassou: cobra-se o hospital."],
      ["aliq", "Quais as alíquotas do ISS no DF?", "2% para a lista favorecida, 3% para hospedagem indicada e 5% para o restante.", "Escola 2%, hotel 3%, publicidade 5%."],
      ["fixo", "Como o autônomo paga ISS?", "Valor fixo anual, sem relação com o faturamento. A uniprofissional paga valor fixo por profissional.", "Três dentistas: três vezes o valor anual."],
      ["arbit", "Arbitramento e estimativa são iguais?", "Não. Arbitramento corrige falta de registro confiável, por auto de infração. Estimativa fixa antes o valor de atividade de difícil controle.", "Academia sem livros: arbitramento. Circo por um mês: estimativa."]],
    mapa: ["ISS no DF", [
      ["Fato gerador", [["Serviço da lista"], ["Não precisa ser atividade principal"], ["Nome e lucro não importam"]]],
      ["Não incide", [["Exportação: resultado lá fora"], ["Emprego, avulso, diretor"], ["Juros e depósitos bancários"]]],
      ["Local", [["Regra: prestador"], ["Obra, limpeza, vigilância: execução"], ["Mão de obra: tomador"], ["Planos, cartões, leasing: prestador (STF)"]]],
      ["Quem paga", [["Contribuinte: prestador"], ["Substituto: grandes tomadores"], ["Sem retenção: autônomo e uniprofissional"], ["Retido não se cobra do prestador"]]],
      ["Quanto", [["2% lista"], ["3% hospedagem"], ["5% restante"], ["Autônomo: valor fixo"]]],
      ["Controle", [["Inscrição antes de começar"], ["Arbitramento: sem registro confiável"], ["Estimativa: difícil controle"]]]]]
  });

  S.novo("LT.lc116", {
    secoes: [
      ["Incidência, lista e fronteira com o ICMS",
        p("A <b>LC 116/2003</b> é a lei nacional do ISS. Municípios e DF criam o imposto por lei própria, dentro dos limites dela.") +
        p("<b>A lista é taxativa</b>: só paga ISS o que está nela. Mas cada item aceita <b>interpretação extensiva</b>, para alcançar serviços da mesma natureza com outro nome (Tema 296 do STF).") + ex("um banco cria a “tarifa de reserva de cadastro”. O nome não está na lista, mas o serviço é igual a cadastro, que está. Paga ISS.") +
        p("<b>Serviço com mercadoria:</b> se está na lista, paga <b>só ISS</b> sobre o total, salvo quando o próprio item manda cobrar ICMS sobre as peças. Se não está na lista, paga ICMS sobre o total.") +
        t(["Caso", "Imposto", "Exemplo"], [["Oficina mecânica", "ISS no serviço e ICMS nas peças", "Conserto de R$ 300 e peças de R$ 500: ISS sobre 300 e ICMS sobre 500."], ["Restaurante e bar", "ICMS no total", "Conta de R$ 100: ICMS sobre 100."], ["Software", "ISS", "Licença de aplicativo, comprado pronto ou sob encomenda (ADIs 1.945 e 5.659)."], ["Remédio manipulado sob encomenda", "ISS", "Fórmula feita para o paciente. O de prateleira paga ICMS (Tema 379)."], ["Impresso gráfico personalizado para uso do cliente", "ISS", "Convite de casamento (Súmula 156 do STJ). Embalagem que vai seguir com produto vendido paga ICMS."], ["Industrialização por encomenda em bem que volta à indústria ou ao comércio", "ICMS e IPI, não ISS", "Corte de aço que a fábrica usará em geladeiras (Tema 816)."], ["Locação de bem móvel", "Nenhum dos dois", "Aluguel de betoneira sem operador (Súmula Vinculante 31)."], ["Franquia", "ISS", "Taxa paga à marca (Tema 300)."], ["Leasing financeiro", "ISS", "Arrendamento de carro. O leasing operacional não paga."]]) +
        dica("Súmula Vinculante 31: locação pura não é serviço. Se vier com operador e for possível separar os contratos, o ISS incide só sobre o serviço.") + ex("aluguel do guindaste por R$ 5 mil e operador por R$ 2 mil, em cláusulas separadas: ISS só sobre R$ 2 mil.")],
      ["Local, alíquotas e base",
        p("<b>Regra do art. 3º:</b> estabelecimento do prestador ou, na falta, domicílio do prestador. As exceções são uma lista fechada.") +
        t(["Serviço", "Onde se paga", "Exemplo"], [["Construção, demolição, reforma", "Local da obra", "Obra em Ceilândia: DF."], ["Limpeza, dragagem, jardinagem, lixo", "Local da execução", "Limpeza de piscina em Goiânia: Goiânia."], ["Vigilância", "Onde estão os bens ou as pessoas", "Vigia de loja em Taguatinga: DF."], ["Guarda de carros", "Onde o bem está", "Estacionamento no aeroporto de Brasília: DF."], ["Transporte municipal", "Onde é executado", "Ônibus de Anápolis: Anápolis."], ["Shows e diversão", "Onde ocorre o evento", "Show em Brasília de produtora do Rio: DF."], ["Fornecimento de mão de obra", "Estabelecimento do tomador", "Temporários para loja do DF: DF."], ["Guincho, guindaste e içamento", "Local da execução (LC 218/2025)", "Guincho em rodovia de Goiás."], ["Rodovia com pedágio", "Cada município, na proporção da extensão", "Trecho de 30% no município A: 30% da base."], ["Contabilidade, advocacia, consultoria", "Regra geral: prestador", "Advogado de Brasília com cliente em Palmas: DF."]]) +
        dica("exceção mais cobrada pelo avesso: 12.13, <b>produção</b> de eventos, segue a regra geral do prestador. E planos de saúde, cartões, consórcios e leasing voltaram ao prestador por decisão do STF.") +
        p("<b>Alíquotas:</b> mínima de <b>2%</b> e máxima de <b>5%</b>. Nenhum benefício pode levar a carga abaixo de 2%, salvo três casos: construção civil (7.02), reforma (7.05) e transporte coletivo municipal (16.01).") + ex("município com alíquota de 4% que corta a base pela metade chega a 2%: pode. Se corta para 25% da base, a carga vira 1%: não pode.") +
        p("Lei que desrespeita o mínimo em favor de tomador ou intermediário de outro município é <b>nula</b>, e o prestador pode pedir de volta o que pagou.") + ex("cidade cobra 0,5% para atrair empresas que atendem Brasília: a lei é nula. O imposto passa a ser devido no local do tomador (art. 3º, § 4º).") +
        p("<b>Base:</b> preço do serviço. Na construção, excluem-se os materiais fornecidos pelo prestador nos termos da lei.") + ex("serviço de R$ 100 mil com R$ 30 mil de material produzido fora da obra pela própria construtora: base de R$ 70 mil.")],
      ["Responsáveis e transição da Reforma",
        p("O município pode, <b>por lei</b>, passar a obrigação a terceiro ligado ao fato gerador. O responsável paga imposto, multa e acréscimos <b>mesmo que não tenha retido</b>.") + ex("o condomínio devia reter R$ 200 e esqueceu. O fisco cobra os R$ 200 com multa do condomínio.") +
        p("A própria LC 116 já aponta como responsáveis o tomador de serviço do exterior e a pessoa jurídica, <b>ainda que imune ou isenta</b>, que contrata obra, limpeza, vigilância e outros itens indicados.") + ex("um partido político, imune, contrata vigilância: responde pela retenção.") +
        p("<b>Simples Nacional:</b> a empresa optante pode sofrer retenção de ISS, com a alíquota efetiva dela, e não a de 5%.") + ex("optante com ISS efetivo de 2,8% presta serviço de R$ 1.000 em obra: retêm-se R$ 28.") +
        p("<b>Súmulas úteis:</b> STJ 274, ISS incide sobre assistência médica, incluindo refeições, remédios e diárias; STJ 424, incide sobre serviços bancários semelhantes aos da lista; STJ 138, incide no leasing de bens móveis.") + ex("internação de R$ 3 mil com refeições e medicamentos: ISS sobre R$ 3 mil.") +
        p("<b>Transição (art. 8º-B, da LC 214/2025):</b> a alíquota cai 10% em 2029, 20% em 2030, 30% em 2031 e 40% em 2032. Em 2033 o ISS acaba e fica o IBS.") + ex("alíquota de 5%: 4,5% em 2029, 4% em 2030, 3,5% em 2031 e 3% em 2032.") +
        dica("a queda de 10% é <b>da alíquota</b>, não de 10 pontos. 5% vira 4,5%, e não −5%. A mínima de 2% cai na mesma proporção.")]
    ],
    pontos: [
      ["taxat", "A lista do ISS é exemplificativa?", "Não. É taxativa, mas cada item admite interpretação extensiva (Tema 296 do STF).", "Nova tarifa bancária igual a cadastro paga ISS."],
      ["locacao", "Alugar betoneira sem operador paga ISS?", "Não. Locação de bem móvel não é serviço (Súmula Vinculante 31).", "Com operador em cláusula separada, só o operador paga."],
      ["soft", "Software paga ICMS ou ISS?", "ISS, seja padronizado ou sob encomenda.", "Licença de aplicativo baixado da internet."],
      ["oficina", "Como a oficina paga impostos?", "ISS sobre o serviço e ICMS sobre as peças, porque a lista ressalva.", "300 de mão de obra e 500 de peças."],
      ["encom", "Industrialização por encomenda paga ISS?", "Não, se o bem segue para nova industrialização ou venda (Tema 816).", "Corte de aço que vai para a fábrica de geladeiras."],
      ["local", "Onde a consultoria paga ISS?", "No estabelecimento do prestador, pela regra geral.", "Advogado do DF com cliente em Palmas: DF."],
      ["planos", "Onde se paga ISS de planos de saúde e cartões?", "No estabelecimento do prestador. O STF derrubou a cobrança no domicílio do tomador.", "Operadora sediada em São Paulo com cliente no DF: São Paulo."],
      ["minmax", "Quais as alíquotas mínima e máxima?", "2% e 5%. Podem ficar abaixo de 2% só construção, reforma e transporte coletivo municipal.", "Benefício que leva consultoria a 1%: proibido."],
      ["respons", "O responsável paga mesmo sem reter?", "Sim, com multa e acréscimos.", "Condomínio que esqueceu de descontar R$ 200."],
      ["trans", "Como o ISS cai na Reforma?", "Alíquotas 10%, 20%, 30% e 40% menores de 2029 a 2032, e fim em 2033.", "5% vira 4,5% em 2029."]],
    mapa: ["LC 116/2003", [
      ["Lista", [["Taxativa"], ["Interpretação extensiva"]]],
      ["ISS ou ICMS", [["Software: ISS"], ["Restaurante: ICMS"], ["Oficina: os dois"], ["Locação de móvel: nenhum"], ["Encomenda industrial: ICMS"]]],
      ["Local", [["Regra: prestador"], ["Obra e limpeza: execução"], ["Mão de obra: tomador"]]],
      ["Alíquota", [["Mínimo 2%"], ["Máximo 5%"], ["Exceções: obra, reforma, ônibus"], ["Lei abaixo do mínimo: nula"]]],
      ["Responsável", [["Só por lei"], ["Paga mesmo sem reter"], ["Imune também retém"]]],
      ["Transição", [["2029 a 2032: −10% a −40%"], ["2033: IBS"]]]]]
  });

  S.novo("AUD.testes", {
    secoes: [
      ["Testes de controle e procedimentos substantivos",
        p("O auditor responde ao risco com dois grupos de testes.") +
        t(["Teste", "Pergunta que responde", "Exemplo"], [["De controle (antes chamado de observância)", "O controle da empresa <b>funcionou</b> o ano todo?", "Escolher 40 pagamentos e ver se todos têm a assinatura de aprovação."], ["Substantivo", "O <b>valor</b> está certo?", "Somar as notas a pagar e comparar com o saldo do balanço."]]) +
        p("O substantivo se divide em <b>testes de detalhes</b> (transações e saldos, um a um) e <b>procedimentos analíticos substantivos</b> (comparar relações entre números).") + ex("conferir a nota nº 350 com o lançamento é teste de detalhe. Estimar a folha como 100 empregados × R$ 3 mil × 13 e comparar com o registrado é analítico.") +
        p("<b>Quando fazer teste de controle:</b> se o auditor pretende <b>confiar</b> no controle, ou se só o teste substantivo não basta.") + ex("a loja virtual tem milhões de vendas sem papel. Só conferir amostras não basta: é preciso testar o sistema.") +
        p("<b>Substantivo é sempre exigido</b> para cada classe de transação, saldo e divulgação <b>relevante</b>, mesmo com controle ótimo.") + ex("o controle de estoque é excelente, mas o auditor ainda confere uma parte do estoque, que é a maior conta do balanço.") +
        p("<b>Teste de duplo propósito:</b> a mesma amostra serve aos dois objetivos.") + ex("na mesma nota, ver a aprovação (controle) e recalcular o valor (substantivo).") +
        p("<b>Natureza, época e extensão:</b> natureza é o tipo de teste; época é quando; extensão é quantos itens.") + ex("risco alto de estoque: contar em vez de perguntar (natureza), em 31/12 em vez de outubro (época) e 200 itens em vez de 50 (extensão).") +
        dica("controle fraco: o auditor <b>não</b> testa mais o controle; ele aumenta o teste substantivo. Não faz sentido testar o que já se sabe que não funciona.")],
      ["Técnicas: o que cada uma prova",
        t(["Técnica", "O que é", "Exemplo", "Limite"], [["Inspeção", "Examinar documento ou bem", "Ver o caminhão e o documento dele", "Ver o bem prova que existe, não que é da empresa"], ["Observação", "Olhar um processo sendo feito", "Assistir à contagem do estoque", "Vale só para aquele momento; pessoas mudam quando vigiadas"], ["Confirmação externa (circularização)", "Resposta por escrito de terceiro, direto ao auditor", "Carta do banco com o saldo", "Prova que a dívida existe, não que será paga"], ["Recálculo", "Refazer a conta", "Recalcular a depreciação de 10 anos", "Não prova que o dado de partida é verdadeiro"], ["Reexecução", "Refazer o <b>controle ou procedimento</b> da empresa", "Refazer a conciliação bancária", "Pode ser trabalhosa"], ["Procedimento analítico", "Comparar relações plausíveis", "Venda subiu 5% e frete subiu 60%", "Aponta onde olhar; a causa precisa ser verificada"], ["Indagação", "Perguntar a pessoas", "Perguntar ao gerente por que a perda aumentou", "Sozinha não basta para teste de controle"]]) +
        dica("<b>recálculo</b> refaz a matemática; <b>reexecução</b> refaz o procedimento. <b>Inspeção</b> é de coisa; <b>observação</b> é de ação.") +
        p("<b>Confirmação positiva:</b> o terceiro responde sempre, concordando ou não. Pode trazer o valor (branca não traz). <b>Negativa:</b> só responde se discordar.") + ex("“Seu saldo é R$ 10 mil. Confirme ou corrija” é positiva. “Responda só se discordar” é negativa. “Informe quanto deve” é positiva em branco.") +
        p("A <b>negativa</b> é prova mais fraca, porque silêncio pode ser esquecimento. Só serve sozinha se houver, ao mesmo tempo: risco baixo e controle eficaz, muitos saldos pequenos e parecidos, poucas divergências esperadas e nenhum motivo para crer que serão ignoradas.") + ex("serve para 5 mil contas de luz de valor pequeno. Não serve para três clientes que devem milhões.") +
        p("<b>Sem resposta à positiva:</b> o auditor insiste e depois faz procedimento alternativo.") + ex("o cliente não respondeu. O auditor confere se ele pagou em janeiro e se há comprovante de entrega.") +
        p("<b>Controle do envio:</b> o auditor escolhe quem consulta, envia e recebe direto. Se a empresa recebe a resposta, a prova perde força.") + ex("a empresa se oferece para “juntar as respostas”: o auditor recusa.")],
      ["Afirmações e direção do teste",
        p("<b>Afirmação</b> é o que a administração diz ao publicar um número. Cada teste prova uma.") +
        t(["Afirmação", "Pergunta", "Teste típico"], [["Existência / ocorrência", "É real?", "Partir do registro e buscar o documento"], ["Integridade", "Falta algo?", "Partir do documento e buscar o registro"], ["Direitos e obrigações", "É da empresa?", "Ver nota fiscal, escritura, contrato"], ["Exatidão, avaliação e alocação", "O valor está certo?", "Recalcular, testar perda com clientes"], ["Corte", "Está no ano certo?", "Examinar notas dos últimos e dos primeiros dias"], ["Classificação", "Está na conta certa?", "Ver se reforma foi lançada como despesa ou ativo"], ["Apresentação", "Está explicado de forma clara?", "Ler as notas explicativas"]]) +
        p("<b>Direção do teste</b> decide o que se descobre:") +
        t(["Caminho", "Descobre", "Exemplo"], [["Registro → documento", "<b>Superavaliação</b>: valor registrado que não existe", "Pega a venda lançada e procura a nota. Sem nota, a venda é fictícia."], ["Documento → registro", "<b>Subavaliação</b>: algo que existe e não foi registrado", "Pega a nota do fornecedor e procura no livro. Se não acha, há dívida oculta."]]) +
        dica("ativo e receita costumam ser inflados: teste de existência, do registro para o documento. Passivo e despesa costumam ser escondidos: teste de integridade, do documento para o registro.") +
        p("<b>Passivo oculto:</b> examina-se o que foi pago <b>depois</b> do fim do ano e as notas ainda não lançadas.") + ex("em 15/1 a empresa pagou R$ 80 mil por energia de dezembro que não aparece no balanço de 31/12: faltou um passivo.") +
        p("<b>Teste de corte (cut-off):</b> confere se a operação está no período certo.") + ex("mercadoria enviada em 2/1 e venda lançada em 30/12: receita antecipada, erro de corte.")],
      ["Procedimentos analíticos, estoques, estimativas e fechamento",
        p("<b>Procedimentos analíticos</b> aparecem em três fases: no <b>planejamento</b> (obrigatório, para achar riscos), na <b>execução</b> (opcional, como teste substantivo) e na <b>conclusão</b> (obrigatório, para ver se o conjunto faz sentido).") + ex("no início, o auditor vê que o estoque dobrou e as vendas não: risco de mercadoria encalhada. No fim, relê tudo para ver se a história fecha.") +
        t(["Forma", "Exemplo"], [["Vertical", "Custo é 60% da venda este ano; era 45%"], ["Horizontal", "Despesa de viagem cresceu 80% em um ano"], ["Quociente", "Prazo médio de recebimento passou de 30 para 75 dias"], ["Com dado não financeiro", "Receita da escola ÷ número de alunos"]]) +
        p("<b>Estoque relevante</b> (NBC TA 501): o auditor <b>acompanha</b> a contagem física, salvo se impraticável. Ele avalia as instruções, observa, inspeciona e faz contagens de teste. Quem conta é a empresa.") + ex("escolhe 30 itens da lista e vai à prateleira (existência); escolhe 30 da prateleira e procura na lista (integridade).") +
        dica("dificuldade, tempo ou custo <b>não</b> tornam a contagem impraticável. Perigo para o auditor, sim.") +
        p("<b>Contagem em outra data:</b> o auditor testa também as entradas e saídas entre a contagem e o balanço.") + ex("contou 900 em 5/1; entraram 50 e saíram 150 depois de 31/12: em 31/12 havia 900 − 50 + 150 = 1.000.") +
        p("<b>Litígios:</b> o auditor pergunta à administração, lê atas e, se houver risco, envia carta de indagação aos advogados.") + ex("o advogado externo informa por escrito que há processo de R$ 2 milhões com perda provável.") +
        p("<b>Estimativa contábil</b> não tem valor exato. O auditor testa como a administração chegou a ela, faz a própria estimativa ou vê o que aconteceu depois.") + ex("a perda com clientes foi estimada em 2%; em fevereiro, 9% já não pagaram: a estimativa era otimista.") +
        p("<b>Eventos subsequentes</b> ocorrem entre a data do balanço e a do relatório. Os que revelam condição <b>já existente</b> geram ajuste. Os que nascem <b>depois</b> geram só divulgação.") + ex("cliente que já estava mal em dezembro quebra em janeiro: ajusta. Incêndio em 20 de janeiro: divulga.") +
        p("<b>Representação formal</b> é a carta em que a administração confirma suas responsabilidades. É necessária, mas <b>não substitui</b> outras provas. Se a administração se nega a dá-la, o auditor se abstém de opinar.") + ex("a diretoria escreve “todas as dívidas foram registradas”. O auditor ainda busca passivo oculto.")]
    ],
    pontos: [
      ["ctrlsub", "Qual a diferença entre teste de controle e substantivo?", "O de controle vê se o controle funcionou; o substantivo vê se o valor está certo.", "Assinatura de aprovação x soma das notas."],
      ["sempre", "Com controle excelente, dispensa-se o teste substantivo?", "Não. Ele é exigido para toda classe, saldo e divulgação relevante.", "Estoque relevante sempre recebe algum teste de valor."],
      ["fraco", "O que fazer diante de controle fraco?", "Ampliar o teste substantivo, não o de controle.", "Contar 200 itens em vez de 50."],
      ["recalc", "Recálculo e reexecução são iguais?", "Não. Recálculo refaz a conta; reexecução refaz o procedimento ou controle.", "Refazer a depreciação x refazer a conciliação bancária."],
      ["inspobs", "Inspeção e observação são iguais?", "Não. Inspeção examina documento ou bem; observação acompanha uma ação.", "Ver o caminhão x assistir à contagem."],
      ["posneg", "Qual confirmação é mais forte: positiva ou negativa?", "A positiva, porque exige resposta. Na negativa, silêncio pode ser esquecimento.", "Três grandes devedores: positiva."],
      ["direcao", "Do registro para o documento, o que se descobre?", "Superavaliação, testando existência. O caminho inverso descobre omissão.", "Venda lançada sem nota é fictícia."],
      ["oculto", "Como achar passivo oculto?", "Examinar pagamentos e notas posteriores ao fim do ano.", "Energia de dezembro paga em 15/1 sem registro em 31/12."],
      ["corte", "O que é teste de corte?", "Verificar se a operação está no período certo.", "Mercadoria enviada em 2/1 lançada como venda de dezembro."],
      ["analit", "Em que fases o procedimento analítico é obrigatório?", "No planejamento e na conclusão. Na execução é opcional.", "No fim, reler os números para ver se a história fecha."],
      ["estoque", "Quem conta o estoque?", "A empresa. O auditor acompanha e faz contagens de teste.", "30 itens da lista e 30 da prateleira."],
      ["subseq", "Quando o evento subsequente gera ajuste?", "Quando revela condição que já existia na data do balanço.", "Cliente em crise em dezembro quebra em janeiro: ajusta. Incêndio em janeiro: divulga."],
      ["repres", "A carta da administração substitui testes?", "Não. É necessária, mas não basta como prova.", "“Registramos tudo” não dispensa a busca de passivo oculto."]],
    mapa: ["Testes de auditoria", [
      ["Tipos", [["Controle: funcionou?"], ["Substantivo: valor certo?", [["Detalhes"], ["Analítico"]]], ["Duplo propósito"]]],
      ["Técnicas", [["Inspeção: coisa"], ["Observação: ação"], ["Confirmação externa"], ["Recálculo: conta"], ["Reexecução: procedimento"], ["Indagação: não basta só"]]],
      ["Confirmação", [["Positiva: responde sempre"], ["Negativa: só se discordar"], ["Auditor controla o envio"]]],
      ["Direção", [["Registro → documento: superavaliação"], ["Documento → registro: omissão"]]],
      ["Analíticos", [["Planejamento: obrigatório"], ["Execução: opcional"], ["Conclusão: obrigatório"]]],
      ["Fechamento", [["Condição já existia: ajusta"], ["Fato novo: divulga"], ["Representação formal não basta"]]]]]
  });

  S.novo("CG.dre", {
    secoes: [
      ["Estrutura da DRE até o lucro bruto",
        p("<b>DRE</b> é a Demonstração do Resultado do Exercício. Mostra como se chegou ao lucro ou prejuízo de um <b>período</b>, pelo regime de competência.") + ex("venda feita em dezembro e recebida em fevereiro entra na DRE de dezembro.") +
        "<div class='lei'><b>Ordem (Lei 6.404/1976, art. 187):</b><br>Receita bruta<br>(−) devoluções, abatimentos, descontos incondicionais e impostos sobre vendas<br>= <b>Receita líquida</b><br>(−) custo das vendas<br>= <b>Lucro bruto</b><br>(−) despesas com vendas, gerais, administrativas e financeiras líquidas; (±) outras receitas e despesas operacionais; (±) equivalência patrimonial<br>= <b>Resultado antes dos tributos sobre o lucro</b><br>(−) imposto de renda e contribuição social<br>(−) participações<br>= <b>Lucro líquido</b> e lucro por ação</div>" +
        ex("receita bruta 1.000; devoluções 50; desconto na nota 30; ICMS 170; PIS e Cofins 70. Receita líquida = 1.000 − 320 = <b>680</b>. Custo 400. Lucro bruto = <b>280</b>.") +
        t(["Item", "Vai para", "Exemplo"], [["Desconto incondicional (comercial)", "Dedução da receita", "10% dados na nota."], ["Desconto condicional (financeiro) concedido", "Despesa financeira", "5% para quem pagar antes."], ["Abatimento", "Dedução da receita", "Redução porque a mercadoria veio riscada."], ["Devolução", "Dedução da receita", "Cliente devolve o produto."], ["Frete sobre vendas", "Despesa com vendas", "Entrega ao cliente."], ["Frete sobre compras", "Custo do estoque", "Trazer a mercadoria até a loja."], ["IPI", "Fora da receita bruta", "Soma-se ao preço: faturamento bruto − IPI = receita bruta."]]) +
        dica("a banca põe o desconto <b>financeiro</b> entre as deduções. Ele é despesa financeira e não muda a receita líquida.") +
        p("<b>Quando reconhecer receita (CPC 47):</b> cinco passos: identificar o contrato, as obrigações, o preço, repartir o preço e reconhecer quando o controle passa ao cliente.") + ex("celular com 12 meses de plano por R$ 2.400. Se o aparelho vale R$ 1.200 e o plano, R$ 1.200 separados, reconhece 1.200 na entrega e 100 por mês.")],
      ["Do lucro bruto ao lucro líquido",
        ex("lucro bruto 280; despesas com vendas 40; administrativas 60; despesa financeira 25; receita financeira 5; ganho na venda de máquina 10; equivalência +20. Resultado antes dos tributos = 280 − 40 − 60 − 25 + 5 + 10 + 20 = <b>190</b>.") +
        t(["Item", "Onde entra", "Exemplo"], [["Ganho ou perda na venda de imobilizado", "Outras receitas ou despesas", "Máquina contábil de 70 vendida por 80: ganho de 10."], ["Perda esperada com clientes", "Despesa com vendas", "Estimativa de R$ 5 mil que não serão pagos."], ["Depreciação do escritório", "Despesa administrativa", "Computadores da administração."], ["Juros pagos", "Despesa financeira", "Empréstimo bancário."], ["Equivalência patrimonial", "Resultado, sem tributação do IR na investidora", "30% do lucro da coligada."], ["Operação descontinuada", "Linha separada, líquida de tributos", "Fábrica que a empresa decidiu fechar e vender."]]) +
        dica("não existe mais “resultado não operacional” nem <b>item extraordinário</b> na DRE. Um incêndio vai em outras despesas, com explicação em nota.") +
        p("<b>Participações</b> (art. 187, VI, e art. 190): saem depois dos tributos, nesta ordem: <b>D</b>ebêntures, <b>E</b>mpregados, <b>A</b>dministradores, <b>P</b>artes beneficiárias e <b>F</b>undos de assistência ou previdência. Cada percentual incide sobre o que <b>sobrou</b> do anterior, depois de tirar o prejuízo acumulado.") + ex("lucro depois dos tributos 1.100; prejuízo acumulado 100. Base = 1.000. Debêntures 10% = 100, sobra 900. Empregados 10% = 90, sobra 810. Administradores 10% = 81, sobra 729. Lucro líquido = 1.100 − 271 = <b>829</b>.") +
        p("O prejuízo acumulado reduz só a <b>base</b> das participações; não é despesa do ano, por isso não sai do lucro líquido.") +
        p("<b>Lucro por ação</b> = lucro líquido dos acionistas ordinários ÷ média ponderada das ações ordinárias.") + ex("lucro 829 mil e 100 mil ações: R$ 8,29 por ação.") +
        p("<b>Resultado abrangente</b> = lucro líquido + outros resultados abrangentes, que são variações lançadas direto no PL. É demonstração separada da DRE.") + ex("lucro 829 e ganho em instrumento financeiro a valor justo registrado no PL de 40: abrangente 869.")],
      ["Destinação do lucro: reservas e dividendos",
        p("O lucro líquido sai da DRE e vai para o PL, onde precisa ser <b>destinado</b>. Ordem prática: absorver prejuízo acumulado, reserva legal, demais reservas e dividendos.") +
        t(["Reserva de lucros", "Para quê", "Exemplo"], [["Legal", "Proteger o capital. 5% do lucro, até 20% do capital", "Lucro de 200 mil: 10 mil."], ["Estatutária", "Finalidade fixada no estatuto", "10% ao ano para ampliar a fábrica."], ["Contingências", "Perda futura provável e estimável", "Geada que costuma atingir a lavoura a cada três anos."], ["Incentivos fiscais", "Subvenção governamental que não pode ser distribuída", "Terreno doado pelo governo para instalar a indústria."], ["Retenção de lucros", "Orçamento de capital aprovado em assembleia", "Projeto de loja nova em dois anos."], ["Lucros a realizar", "Dividendo obrigatório maior que o lucro já realizado em dinheiro", "Lucro quase todo de equivalência patrimonial."]]) +
        dica("reserva de contingência é destinação de <b>lucro</b>, por perda que ainda <b>vai</b> ocorrer. Provisão é <b>despesa</b>, por obrigação que <b>já</b> existe.") + ex("processo de um acidente ocorrido: provisão. Possível enchente no próximo verão: reserva.") +
        p("<b>Limite:</b> as reservas de lucros, exceto contingências, incentivos fiscais e lucros a realizar, não podem superar o <b>capital social</b>. O excesso vai para aumento de capital ou dividendo.") + ex("capital 500; legal 90, estatutária 250 e retenção 200 somam 540. Excesso de 40 deve ser capitalizado ou distribuído.") +
        p("<b>Dividendo obrigatório</b> (art. 202): vale o que está no estatuto. Se ele for <b>omisso</b>, é <b>50%</b> do lucro ajustado. Se a assembleia resolver criar a regra depois, o mínimo é <b>25%</b> do lucro ajustado.") +
        p("<b>Lucro ajustado</b> = lucro líquido − reserva legal − reserva de contingência constituída + reversão dela (e pode excluir incentivos fiscais).") + ex("lucro 200; legal 10; contingência 20. Ajustado = 170. Estatuto omisso: dividendo de 85.") +
        p("O dividendo obrigatório fica no <b>passivo</b> no fim do ano. O que passar do obrigatório continua no PL até a assembleia aprovar.") + ex("obrigatório 85 e proposta de 100: 85 no passivo e 15 em conta do PL.") +
        p("<b>Juros sobre o capital próprio</b> remuneram o sócio e podem ser contados como dividendo obrigatório. Para o fisco são despesa; na contabilidade, distribuição de lucro.") + ex("a empresa paga 30 de juros sobre o capital próprio e 55 de dividendos para cumprir os 85.")],
      ["O que muda na DRE em 2027 (CPC 51)",
        p("O <b>CPC 51</b>, versão brasileira da IFRS 18, vale para exercícios iniciados a partir de <b>1º/1/2027</b>, com o ano de 2026 reapresentado para comparação. Como o edital ainda não saiu, estude a ordem da Lei 6.404 e saiba as novidades.") +
        t(["Categoria", "O que entra", "Exemplo"], [["Operacional", "Atividade principal e tudo que não couber nas outras", "Vendas, custo, salários."], ["Investimento", "Retorno de ativos que rendem por conta própria", "Equivalência patrimonial e juros de aplicação."], ["Financiamento", "Custo de captar dinheiro", "Juros do empréstimo e do arrendamento."], ["Tributos sobre o lucro", "IR e contribuição social", "Provisão do imposto do ano."], ["Operações descontinuadas", "Resultado de parte encerrada", "Fábrica fechada."]]) +
        p("Passam a ser obrigatórios os subtotais <b>resultado operacional</b> e <b>resultado antes do financiamento e dos tributos sobre o lucro</b>, além do lucro líquido.") + ex("vendas 1.000, custos e despesas 800: operacional 200. Equivalência +20: antes do financiamento 220. Juros −30 e tributos −40: lucro 150.") +
        dica("pela regra nova, a equivalência fica <b>abaixo</b> do resultado operacional, na categoria investimento.")]
    ],
    pontos: [
      ["liquida", "Como se chega à receita líquida?", "Receita bruta menos devoluções, abatimentos, descontos incondicionais e tributos sobre vendas.", "1.000 − 50 − 30 − 240 = 680."],
      ["descfin", "Desconto por pagar antes é dedução da receita?", "Não. É desconto condicional, despesa financeira de quem concede.", "5% a quem paga até o dia 10."],
      ["frete", "Onde entram os fretes?", "Sobre vendas é despesa; sobre compras é custo do estoque.", "Entregar o sofá x trazer o sofá da fábrica."],
      ["extra", "Incêndio é item extraordinário na DRE?", "Não. A norma proíbe item extraordinário. Vai em outras despesas.", "Perda de R$ 30 mil com explicação em nota."],
      ["partic", "Qual a ordem das participações?", "Debêntures, empregados, administradores, partes beneficiárias e fundos, cada uma sobre o que sobrou.", "1.000: 100, depois 90, depois 81."],
      ["prejuizo", "O prejuízo acumulado é despesa do ano?", "Não. Só reduz a base das participações e do lucro a destinar.", "Lucro 1.100 e prejuízo antigo 100: base de 1.000."],
      ["conting", "Reserva de contingência e provisão são iguais?", "Não. Reserva separa lucro para perda futura; provisão é despesa por obrigação já existente.", "Enchente provável x processo em curso."],
      ["divid", "Qual o dividendo obrigatório se o estatuto é omisso?", "50% do lucro líquido ajustado.", "Lucro 200 − legal 10 − contingência 20 = 170; dividendo 85."],
      ["limres", "Qual o limite das reservas de lucros?", "O capital social, sem contar contingências, incentivos fiscais e lucros a realizar.", "Capital 500 e reservas de 540: 40 de excesso."],
      ["abrang", "O que é resultado abrangente?", "Lucro líquido mais variações lançadas direto no PL.", "829 + 40 = 869."],
      ["cpc51", "O que o CPC 51 muda na DRE?", "Desde 2027, cria categorias (operacional, investimento, financiamento) e subtotais obrigatórios.", "Equivalência vai para investimento, abaixo do operacional."]],
    mapa: ["DRE e destinação", [
      ["Receita líquida", [["Bruta − devoluções"], ["− desconto incondicional"], ["− tributos sobre vendas"]]],
      ["Resultado", [["Lucro bruto: − custo"], ["Despesas e outras receitas"], ["Tributos sobre o lucro"], ["Participações: D-E-A-P-F"]]],
      ["Cuidados", [["Desconto financeiro: despesa"], ["Sem item extraordinário"], ["Frete de compra: estoque"]]],
      ["Reservas", [["Legal 5% até 20%"], ["Estatutária"], ["Contingências"], ["Limite: capital social"]]],
      ["Dividendo", [["Omisso: 50% do ajustado"], ["Obrigatório: passivo"]]],
      ["CPC 51 (2027)", [["Operacional"], ["Investimento"], ["Financiamento"]]]]]
  });

  S.novo("DT.obrig", {
    secoes: [
      ["Obrigação principal, acessória e fato gerador",
        p("<b>Obrigação principal</b> é pagar tributo <b>ou multa</b>. <b>Acessória</b> é fazer, não fazer ou tolerar algo no interesse da fiscalização (CTN, art. 113).") + ex("pagar R$ 500 de ICMS é principal. Emitir a nota e guardar os livros é acessória. Pagar multa de R$ 100 por não emitir a nota é principal, pois é em dinheiro.") +
        t(["Aspecto", "Principal", "Acessória"], [["Conteúdo", "Dar dinheiro", "Fazer ou não fazer"], ["Nasce de", "Lei", "Legislação tributária, que inclui decreto e portaria"], ["Fato gerador", "Situação definida em lei, necessária e suficiente", "Situação que, na forma da legislação, impõe conduta que não seja pagar"], ["Exemplo", "ICMS da venda", "Entregar a escrituração fiscal digital"]]) +
        p("<b>Autonomia:</b> a acessória não depende da principal. Imune e isento também a cumprem.") + ex("a igreja não paga imposto, mas guarda documentos e deixa o fiscal examiná-los.") +
        p("<b>Descumprida, a acessória converte-se em principal</b> só quanto à <b>multa</b>.") + ex("a empresa isenta não entrega a declaração: continua sem dever imposto, mas deve a multa.") +
        p("<b>Multa tem limite no CTN</b> desde a LC 236/2026 (art. 113-A): 75% do tributo em regra, 100% com fraude e 150% na reincidência.") + ex("ICMS de R$ 4 mil: multa comum de até R$ 3 mil.") +
        p("<b>Quando ocorre o fato gerador</b> (art. 116): situação <b>de fato</b>, quando acontecem as circunstâncias materiais; situação <b>jurídica</b>, quando está constituída conforme o direito.") + ex("saída da mercadoria é situação de fato. Transmissão de imóvel é situação jurídica, com o registro.") +
        t(["Negócio com condição (art. 117)", "Fato gerador", "Exemplo"], [["Suspensiva (só vale se acontecer algo)", "Quando a condição se realiza", "“Doo o carro se você se formar”: na formatura."], ["Resolutória (vale já e acaba se acontecer algo)", "Desde a prática do ato", "“Doo o carro; se você reprovar, volta para mim”: na doação."]]) +
        p("<b>Norma antielisiva</b> (art. 116, parágrafo único): a autoridade pode desconsiderar negócio feito para <b>dissimular</b> o fato gerador, conforme procedimento fixado em lei ordinária.") + ex("dois sócios criam uma empresa e a desfazem no dia seguinte só para passar um imóvel sem ITBI.") +
        t(["Conduta", "O que é", "Exemplo"], [["Elisão", "Economia lícita, em regra antes do fato gerador", "Escolher o regime tributário mais barato."], ["Evasão", "Ilícita, esconder o que ocorreu", "Vender sem nota."], ["Elusão", "Forma artificial para encobrir o fato", "Sociedade criada só para transferir imóvel."]]) +
        p("<b>Dinheiro não tem cheiro</b> (art. 118): o fato gerador é visto sem olhar a validade do ato ou se é ilícito.") + ex("o lucro do tráfico paga imposto de renda. Isso não torna o tráfico lícito.")],
      ["Sujeitos, solidariedade, capacidade e domicílio",
        p("<b>Sujeito ativo</b> é quem pode exigir o tributo. <b>Sujeito passivo</b> é quem deve pagar. Pode ser <b>contribuinte</b>, com relação pessoal e direta com o fato gerador, ou <b>responsável</b>, que paga porque a <b>lei</b> mandou.") + ex("João recebe salário e é contribuinte do IR. O empregador que desconta e repassa é responsável.") +
        p("<b>Contrato particular não vale contra o fisco</b> (art. 123), salvo lei em contrário.") + ex("o contrato diz que o inquilino paga o IPTU. Se não pagar, o DF cobra do dono, que depois cobra do inquilino. O inquilino nem pode discutir o IPTU na justiça (Súmula 614 do STJ).") +
        p("<b>Solidariedade</b> (art. 124): duas ou mais pessoas devem a dívida <b>toda</b>. Surge por interesse comum no fato gerador ou por lei. Não há benefício de ordem: o fisco escolhe de quem cobrar.") + ex("Ana e Beto são donos de um apartamento, com IPTU de R$ 2 mil. O DF pode cobrar os R$ 2 mil só de Ana. Ela depois pede R$ 1 mil a Beto.") +
        dica("interesse comum é <b>jurídico</b>, estar do mesmo lado do fato gerador. Interesse só econômico não basta: empresas do mesmo grupo não são solidárias só por isso (STJ).") +
        t(["Efeito da solidariedade (art. 125)", "Exemplo com dívida de R$ 2 mil"], [["Pagamento de um aproveita aos outros", "Ana paga tudo: Beto nada deve ao DF."], ["Isenção ou remissão libera todos, salvo se dada pessoalmente a um", "Beto é isento por ser idoso, com metade: Ana continua devendo R$ 1 mil."], ["Interrupção da prescrição, a favor ou contra um, atinge todos", "O despacho que manda citar Ana interrompe também para Beto."]]) +
        p("<b>Capacidade tributária passiva</b> (art. 126) não depende da capacidade civil nem de empresa regular.") + ex("bebê com imóvel alugado deve IR. Camelô sem registro deve imposto pelo que vende.") +
        p("<b>Domicílio</b> (art. 127): o contribuinte <b>escolhe</b>. Se não escolher: pessoa física, residência habitual ou, se incerta, centro habitual da atividade; pessoa jurídica privada, sede ou cada estabelecimento; órgão público, qualquer repartição no território do ente.") + ex("empresa com sede em Brasília e filial em Goiânia: pelos fatos da filial, o domicílio pode ser Goiânia.") +
        p("A autoridade pode <b>recusar</b> o domicílio escolhido se ele impedir ou dificultar a fiscalização. Aí vale o lugar dos bens ou do fato gerador.") + ex("empresa do DF elege uma ilha sem acesso: recusa justificada.") +
        p("<b>Domicílio Tributário Eletrônico</b> (art. 127-A, LC 236/2026): intimações podem ser enviadas por ele, inclusive a procuradores.") + ex("a notificação chega na caixa postal eletrônica, e não por carta.")]
    ],
    pontos: [
      ["multa", "Pagar multa é obrigação principal ou acessória?", "Principal, porque consiste em pagar dinheiro.", "Multa de R$ 100 por não emitir nota."],
      ["autonomia", "Quem é imune cumpre obrigação acessória?", "Sim. A acessória não depende de haver imposto.", "Igreja guarda livros e recebe o fiscal."],
      ["fonte", "Obrigação acessória exige lei?", "Não. Basta a legislação tributária, como decreto.", "Portaria que muda a data da declaração."],
      ["conv", "A acessória descumprida vira o quê?", "Converte-se em principal quanto à multa.", "Isento que não declarou deve multa, não imposto."],
      ["condicao", "Quando ocorre o fato gerador em negócio com condição?", "Suspensiva: quando ela se realiza. Resolutória: desde o ato.", "Doação “se você se formar”: na formatura."],
      ["pecunia", "Atividade ilícita gera tributo?", "Sim. O fato gerador ignora a ilicitude do ato (art. 118).", "Lucro do tráfico paga IR."],
      ["contrato", "O contrato de aluguel muda quem deve o IPTU?", "Não perante o fisco (art. 123).", "Inquilino não paga: o DF cobra do dono."],
      ["solid", "Há benefício de ordem na solidariedade tributária?", "Não. O fisco cobra tudo de qualquer um.", "IPTU de R$ 2 mil cobrado só de Ana."],
      ["isenpes", "Isenção pessoal de um solidário libera os outros?", "Não. Os demais devem o saldo.", "Beto isento: Ana deve R$ 1 mil dos R$ 2 mil."],
      ["capac", "Menor de idade pode ser contribuinte?", "Sim. Capacidade tributária não depende da civil.", "Bebê com aluguel a receber deve IR."],
      ["domic", "Quem escolhe o domicílio tributário?", "O contribuinte. O fisco pode recusar se dificultar a cobrança.", "Escolha de local sem acesso: recusada."]],
    mapa: ["Obrigação tributária", [
      ["Tipos", [["Principal: tributo e multa, por lei"], ["Acessória: fazer, por legislação"], ["Descumprida: vira multa"]]],
      ["Fato gerador", [["De fato: acontecimento"], ["Jurídica: ato constituído"], ["Suspensiva: na condição"], ["Resolutória: no ato"], ["Ilícito também gera"]]],
      ["Sujeitos", [["Contribuinte: relação direta"], ["Responsável: por lei"], ["Contrato não obriga o fisco"]]],
      ["Solidariedade", [["Interesse comum ou lei"], ["Sem benefício de ordem"], ["Pagamento aproveita"], ["Isenção pessoal: resta saldo"]]],
      ["Capacidade", [["Independe da civil"]]],
      ["Domicílio", [["Eleição"], ["Recusa se dificultar"], ["Eletrônico: art. 127-A"]]]]]
  });

  S.novo("DT.ext", {
    secoes: [
      ["Pagamento, devolução, compensação e outras formas",
        p("<b>Extinguir</b> é acabar com o crédito tributário. O art. 156 do CTN lista: pagamento; compensação; transação; remissão; prescrição e decadência; conversão de depósito em renda; pagamento antecipado com homologação; consignação julgada procedente; decisão administrativa irreformável; decisão judicial transitada em julgado; dação em pagamento de bens <b>imóveis</b>; e, desde a LC 236/2026, <b>sentença arbitral</b> favorável ao contribuinte transitada em julgado e <b>cumprimento do acordo de mediação</b>.") +
        dica("<b>remissão</b> (com ss) perdoa a dívida: extingue. <b>Anistia</b> perdoa a multa e <b>isenção</b> dispensa o tributo: as duas <b>excluem</b> o crédito. Moratória, parcelamento e depósito integral só <b>suspendem</b>.") + ex("lei perdoa o IPVA de 2020 já lançado: remissão. Lei perdoa a multa de quem errou a declaração: anistia.") +
        t(["Regra do pagamento", "Exemplo"], [["Multa não substitui o tributo (art. 157)", "Paguei a multa de R$ 100: ainda devo os R$ 500."], ["Pagar uma parcela não prova que paguei as anteriores (art. 158)", "Recibo da parcela 5 não prova a 4. No direito civil, provaria."], ["Sem prazo na lei, vence 30 dias depois da notificação (art. 160)", "Notificado em 1º/3: vence em 31/3."], ["Local: repartição do domicílio do devedor (art. 159), salvo lei", "Contribuinte do DF paga no DF."], ["Juros de 1% ao mês se a lei não fixar outros (art. 161)", "Atraso de 3 meses em R$ 1.000: R$ 30, se não houver lei própria."], ["Consulta feita dentro do prazo evita juros e multa (art. 161, § 2º)", "Perguntei antes do vencimento e aguardo resposta."]]) +
        p("<b>Imputação</b> (art. 163) é decidir qual dívida é paga primeiro. Ordem: dívida própria antes da de responsável; contribuição de melhoria, taxa e imposto; prazo de prescrição menor primeiro; valor <b>maior</b> primeiro.") + ex("devo taxa e IPTU, os dois como contribuinte, e paguei só parte: quita a taxa primeiro.") +
        p("<b>Consignação em pagamento</b> (art. 164): ação para pagar quando o fisco recusa receber, exige algo ilegal, ou dois entes cobram o mesmo tributo.") + ex("Brasília e Goiânia cobram ISS do mesmo serviço: deposito em juízo e o juiz diz quem recebe.") +
        p("<b>Restituição</b> (arts. 165 a 169): quem pagou a mais recebe de volta, sem precisar provar que protestou. Prazo de <b>5 anos</b> da extinção do crédito, contados do pagamento, inclusive no lançamento por homologação. Negado o pedido, há <b>2 anos</b> para ação anulatória.") + ex("pagou IPVA em dobro em 10/3/2023: pode pedir até 10/3/2028. Negado em 2027, tem dois anos para ir à justiça.") +
        p("<b>Tributo indireto</b> (art. 166): só recebe de volta quem prova que suportou o peso ou tem autorização de quem suportou.") + ex("a loja pagou ICMS a mais, mas embutiu no preço. Precisa provar que não repassou ou ter autorização do cliente.") +
        p("A devolução é corrigida pelos <b>mesmos índices</b> que o fisco usa para cobrar (art. 165-A, LC 236/2026).") + ex("se o DF corrige a dívida pela Selic, devolve pela Selic.") +
        t(["Forma", "Precisa de", "Exemplo"], [["Compensação (arts. 170 e 170-A)", "Lei que autorize; crédito líquido e certo. Se discutido na justiça, só depois do trânsito em julgado", "Devo R$ 500 e tenho R$ 300 a receber: pago 200."], ["Transação (art. 171)", "Lei e concessões dos dois lados, para encerrar disputa", "O fisco reduz a multa e a empresa desiste da ação."], ["Remissão (art. 172)", "Lei; situação econômica, erro escusável, valor pequeno, equidade", "Perdão de dívidas de até R$ 50."], ["Dação em pagamento", "Bem <b>imóvel</b>, na forma da lei", "Empresa entrega um terreno. Carro não serve."]])],
      ["Decadência e prescrição",
        p("<b>Decadência</b> é perder o direito de <b>lançar</b>. <b>Prescrição</b> é perder o direito de <b>cobrar</b> o que já foi constituído. As duas têm prazo de <b>5 anos</b> e <b>extinguem</b> o crédito.") +
        "<div class='lei'>Fato gerador → <b>decadência (5 anos para lançar)</b> → constituição definitiva → <b>prescrição (5 anos para cobrar)</b></div>" +
        t(["Início da decadência", "Quando", "Exemplo com fato gerador em 10/5/2021"], [["1º dia do ano seguinte àquele em que podia lançar (art. 173, I)", "Regra: lançamento de ofício; por homologação sem pagamento ou com fraude", "Começa em 1º/1/2022 e termina em 31/12/2026: lança-se até esse dia."], ["Data do fato gerador (art. 150, § 4º)", "Homologação <b>com pagamento</b>, mesmo parcial, sem dolo", "Termina em 10/5/2026."], ["Decisão que anulou o lançamento por <b>vício formal</b> (art. 173, II)", "Erro na forma, como falta de assinatura", "Anulado em 2025: novos 5 anos."], ["Notificação de medida preparatória (art. 173, parágrafo único)", "Se vier antes do início normal, antecipa", "Fiscal notifica em 1º/8/2021: conta dali."]]) +
        dica("declarou e não pagou? A própria declaração <b>constitui</b> o crédito (Súmula 436 do STJ). Não há mais decadência do que foi declarado: corre <b>prescrição</b>, do vencimento ou da declaração, o que vier depois.") + ex("declarou R$ 1 mil em 20/2 com vencimento em 10/2 e não pagou: a prescrição conta de 20/2.") +
        p("<b>IPVA e IPTU:</b> no IPVA, a notificação constitui o crédito e a prescrição corre do dia seguinte ao vencimento. No IPTU, também do dia seguinte ao vencimento (Temas 903 e 980 do STJ).") + ex("IPVA vencido em 15/2/2022 e não pago: a cobrança pode ser ajuizada até 15/2/2027.") +
        p("<b>Prescrição, art. 174:</b> cinco anos da constituição <b>definitiva</b>. Enquanto o contribuinte discute no processo administrativo, a prescrição não começa (Súmula 622 do STJ).") + ex("auto em 2022, recurso julgado em 2025: os cinco anos contam de 2025, depois de vencido o prazo de pagamento.") +
        p("<b>Interrompem a prescrição</b>, isto é, zeram e recomeçam:") + t(["Causa", "Exemplo"], [["Despacho do juiz que ordena a citação", "Juiz manda citar em 5/3: zera. O efeito volta à data da ação."], ["Protesto judicial ou da certidão de dívida ativa em cartório (LC 208/2024 e LC 236/2026)", "O DF protesta a dívida no cartório."], ["Ato judicial que ponha o devedor em mora", "Notificação judicial."], ["Reconhecimento da dívida pelo devedor", "Pedido de parcelamento."], ["Mediação e arbitragem (LC 236/2026)", "Instaurada a mediação, o prazo zera."], ["Outras da LC 236/2026: crédito informado em falência, execução extinta sem localizar devedor ou bens, início da execução extrajudicial", "O fisco habilita o crédito na falência."]]) +
        p("<b>Suspendem</b>, isto é, param e depois continuam de onde estavam: moratória, parcelamento, depósito integral, recurso administrativo e liminar.") + ex("passaram 2 anos, veio liminar de 1 ano: ao cair a liminar, restam 3 anos.") +
        p("<b>Prescrição intercorrente</b> ocorre dentro da execução parada: depois de 1 ano de suspensão sem achar devedor ou bens, contam-se 5 anos (Súmula 314 do STJ).") + ex("sem bens em 2020: suspende até 2021 e, sem novidade, prescreve em 2026.") +
        p("<b>Pagou dívida prescrita?</b> Pode pedir de volta, porque o crédito já estava extinto.") + ex("no direito civil, quem paga dívida prescrita não recebe de volta. No tributário, recebe.") +
        p("Só <b>lei complementar</b> trata de prescrição e decadência tributárias (Súmula Vinculante 8).") + ex("lei ordinária que fixe 10 anos é inconstitucional.")]
    ],
    pontos: [
      ["remissao", "Remissão, anistia e isenção têm o mesmo efeito?", "Não. Remissão extingue o crédito; anistia e isenção o excluem.", "Perdão do IPVA já lançado é remissão; perdão da multa é anistia."],
      ["novas", "Quais formas de extinção a LC 236/2026 incluiu?", "Sentença arbitral favorável ao contribuinte, transitada em julgado, e cumprimento do acordo de mediação.", "Cumpriu o acordo: crédito extinto."],
      ["dacao", "Dação em pagamento aceita carro?", "Não. No CTN, só bem imóvel, na forma da lei.", "Terreno entregue para quitar ICMS."],
      ["parcela", "Pagar a última parcela prova as anteriores?", "Não no direito tributário (art. 158).", "Recibo da 5ª não prova a 4ª."],
      ["comp170a", "Posso compensar crédito ainda discutido na justiça?", "Não. Só depois do trânsito em julgado (art. 170-A).", "Sentença com recurso pendente ainda não serve."],
      ["restit", "Qual o prazo para pedir devolução?", "5 anos do pagamento. Negado o pedido, 2 anos para a ação.", "Pago em 10/3/2023: até 10/3/2028."],
      ["indireto", "Quem recebe de volta o ICMS pago a mais?", "Quem prova que arcou com ele ou tem autorização de quem arcou (art. 166).", "Loja que embutiu no preço precisa da autorização."],
      ["decpres", "Qual a diferença entre decadência e prescrição?", "Decadência é o prazo para lançar; prescrição, para cobrar o que já está constituído.", "Sem auto em 5 anos: decadência. Com auto e sem ação: prescrição."],
      ["inicio", "Quando a decadência conta do fato gerador?", "Na homologação com pagamento, ainda que parcial, sem dolo, fraude ou simulação.", "Fato em 10/5/2021 com pagamento parcial: até 10/5/2026."],
      ["declara", "Declarou e não pagou: corre que prazo?", "Prescrição, porque a declaração constitui o crédito (Súmula 436 do STJ).", "Conta do vencimento ou da declaração, o que for posterior."],
      ["interr", "O que interrompe a prescrição?", "Despacho que ordena a citação, protesto, ato que põe em mora, reconhecimento da dívida e, desde 2026, mediação e arbitragem, entre outros.", "Pedir parcelamento zera o prazo."],
      ["suspint", "Suspender e interromper são iguais?", "Não. Suspender para e continua; interromper zera.", "Liminar após 2 anos: restam 3. Protesto após 2 anos: voltam 5."]],
    mapa: ["Extinção do crédito", [
      ["Formas", [["Pagamento"], ["Compensação: com lei"], ["Transação: concessões mútuas"], ["Remissão: perdão da dívida"], ["Dação: só imóvel"], ["Arbitragem e mediação (2026)"]]],
      ["Não extinguem", [["Suspendem: parcelamento, depósito, liminar"], ["Excluem: isenção, anistia"]]],
      ["Restituição", [["5 anos do pagamento"], ["2 anos após a negativa"], ["Indireto: prova do encargo"]]],
      ["Decadência: lançar", [["Regra: 1º de janeiro seguinte"], ["Com pagamento: fato gerador"], ["Vício formal: recomeça"]]],
      ["Prescrição: cobrar", [["Da constituição definitiva"], ["Declarado: já constituído"], ["Interrompe: zera"], ["Suspende: para e continua"]]]]]
  });

  S.novo("CC.abs", {
    secoes: [
      ["O que é absorção e como apurar o resultado",
        p("<b>Custeio por absorção</b> coloca no produto <b>todos</b> os custos de produção: diretos e indiretos, fixos e variáveis. As despesas vão direto ao resultado.") + ex("a mesa carrega madeira, mão de obra e uma parte do aluguel da fábrica. A comissão do vendedor não entra na mesa.") +
        p("É o método aceito pela legislação do imposto de renda e pelas normas contábeis para avaliar estoque.") +
        lei("<b>Passos:</b> 1) separar custos de despesas; 2) apropriar os custos diretos; 3) ratear os indiretos; 4) custo unitário = custo total ÷ unidades produzidas; 5) custo dos vendidos = unitário × vendidas; 6) lucro = receita − custo dos vendidos − despesas.") +
        ex("produz 1.000 e vende 800 a R$ 50. Custo variável de R$ 20 por unidade, custo fixo de R$ 10.000 e despesas de R$ 5.000. <br>Unitário = 20 + 10.000 ÷ 1.000 = <b>R$ 30</b>. <br>Receita = 40.000. Custo dos vendidos = 800 × 30 = 24.000. Lucro bruto = 16.000. Lucro = 16.000 − 5.000 = <b>R$ 11.000</b>. <br>Estoque final = 200 × 30 = <b>R$ 6.000</b>.") +
        p("<b>Comparação com o custeio variável:</b> nele, só o custo variável vai para o produto, e o fixo inteiro vai ao resultado.") + ex("mesmos dados. Margem = 800 × (50 − 20) = 24.000. Menos fixos de 10.000 e despesas de 5.000: lucro de <b>R$ 9.000</b>. A diferença, R$ 2.000, é o custo fixo preso nas 200 unidades em estoque: 200 × 10.") +
        t(["Situação", "Qual lucro é maior", "Por quê"], [["Produção > vendas", "Absorção", "Parte do fixo fica no estoque."], ["Produção = vendas", "Iguais, sem estoque inicial", "Nada fica no estoque."], ["Produção < vendas", "Variável", "O fixo guardado no estoque antigo volta ao resultado."]]) +
        dica("na absorção, produzir mais e <b>encalhar</b> aumenta o lucro do período, sem vender nada a mais. Por isso ela é menos indicada para decisões internas.") + ex("se a fábrica fizesse 2.000 e vendesse as mesmas 800, o unitário cairia para R$ 25 e o lucro subiria para R$ 15.000.")],
      ["Rateio, departamentos e capacidade normal",
        p("<b>Rateio</b> é dividir o custo indireto por um critério: horas de máquina, área, mão de obra.") + ex("aluguel de R$ 12.000. Mesas usam 200 m² e cadeiras 100 m². Mesas: 200 ÷ 300 × 12.000 = R$ 8.000. Cadeiras: R$ 4.000.") +
        dica("mudar o critério muda o custo de cada produto, mas <b>não</b> o total. É por isso que o rateio é chamado de arbitrário.") +
        p("<b>Departamentos:</b> os <b>auxiliares</b> (manutenção, limpeza) passam seus custos aos <b>produtivos</b> (corte, montagem), e só estes passam ao produto.") + ex("manutenção gastou R$ 3.000: 1/3 das horas foi para o corte e 2/3 para a montagem. Corte recebe 1.000 e montagem, 2.000. Depois, cada um divide pelos produtos que passaram por ele.") +
        p("<b>Capacidade normal (CPC 16):</b> o custo fixo é distribuído pela produção <b>normal</b>, não pela real, quando a fábrica fica ociosa. O que sobra é despesa do período.") + ex("fixo de R$ 10.000 e capacidade normal de 1.000 peças. A fábrica fez só 600. Cada peça recebe R$ 10, total de R$ 6.000. Os R$ 4.000 da ociosidade vão ao resultado.") +
        p("Se a produção for <b>muito maior</b> que a normal, o fixo por unidade diminui, para o estoque não ficar acima do custo real.") + ex("2.000 peças no mesmo caso: R$ 5 cada, e não R$ 10.") +
        p("<b>Não entram no custo do estoque:</b> desperdício anormal, armazenagem que não seja parte do processo, despesas administrativas gerais e de venda.") + ex("guardar o produto pronto no galpão é despesa. Deixar o queijo maturar é parte da produção, então é custo.") +
        p("<b>Produção em ordem</b> (sob encomenda) acumula custo por pedido. <b>Em processo</b> (contínua) acumula por período e divide pelas unidades.") + ex("vestido de noiva é ordem. Cimento é processo.") +
        p("<b>Método puro x integrado:</b> na absorção sem ajuste, toda ociosidade cai no produto. Pela norma contábil, só a parte normal.") + ex("no exemplo de 600 peças, a conta simples daria 10.000 ÷ 600 = R$ 16,67 por peça. A norma manda usar R$ 10. Veja se o enunciado cita capacidade normal.")]
    ],
    pontos: [
      ["conceito", "O que entra no produto na absorção?", "Todos os custos de produção, fixos e variáveis. Despesas ficam fora.", "Madeira, mão de obra e parte do aluguel da fábrica."],
      ["unit", "Como se calcula o custo unitário?", "Variável por unidade mais fixo total dividido pela quantidade <b>produzida</b>.", "20 + 10.000 ÷ 1.000 = 30."],
      ["fiscal", "Qual método o fisco aceita para o estoque?", "Absorção.", "O custeio variável serve para decisões internas."],
      ["compvar", "Quando a absorção dá lucro maior que o variável?", "Quando a produção supera as vendas, pois parte do fixo fica no estoque.", "200 em estoque × R$ 10 = R$ 2.000 a mais."],
      ["rateio", "Mudar o critério de rateio muda o custo total?", "Não. Só muda a divisão entre os produtos.", "Por área: mesas 8.000 e cadeiras 4.000."],
      ["ocios", "O que fazer com a ociosidade?", "Distribuir o fixo pela capacidade normal e lançar a sobra no resultado.", "600 peças de 1.000: 4.000 de 10.000 vão ao resultado."],
      ["depto", "Departamento auxiliar passa custo ao produto?", "Não direto. Passa aos produtivos, que passam ao produto.", "Manutenção para corte e montagem."],
      ["armaz", "Armazenar produto pronto é custo?", "Não, é despesa. É custo só se for etapa da produção.", "Queijo maturando é custo; mesa no galpão, não."]],
    mapa: ["Custeio por absorção", [
      ["Produto recebe", [["Diretos"], ["Indiretos, por rateio"], ["Fixos e variáveis"]]],
      ["Fora", [["Despesas"], ["Perda anormal"], ["Armazenagem de pronto"]]],
      ["Conta", [["Unitário: variável + fixo ÷ produzida"], ["Vendidos: unitário × vendida"], ["Estoque: unitário × sobra"]]],
      ["Contra o variável", [["Produz mais que vende: absorção maior"], ["Diferença: fixo no estoque"]]],
      ["Capacidade normal", [["Fixo ÷ produção normal"], ["Ociosidade: resultado"]]]]]
  });
})();
