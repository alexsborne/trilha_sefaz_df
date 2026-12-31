/* Resposta direta, conceitos e exemplo de cada questão de Direito Financeiro. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("DF.ppa", `
~ppa | PPA | plano de quatro anos; diretrizes, objetivos e metas por região, para gastos de capital e programas contínuos | 40 creches em 4 anos
~ldo | LDO | anual; define metas e prioridades e orienta a LOA | prioridade a 10 creches
~loa | LOA | anual; estima a receita e fixa a despesa | dinheiro das 10 creches
~exclu | Exclusividade | a LOA só trata de receita e despesa; exceções: crédito suplementar e operação de crédito | não pode criar cargo
~emend | Emenda à LOA | precisa cortar outra despesa, menos pessoal, serviço da dívida e transferências constitucionais | corta publicidade
~vincu | Não vinculação | proíbe prender receita de impostos; taxas podem | taxa de limpeza paga a coleta
~tres | Três orçamentos | fiscal, seguridade social e investimento das estatais em que o ente tem a maioria do capital com voto | 60% das ações: entra
~anex | Anexos da LDO | Metas Fiscais, com três anos, e Riscos Fiscais | ação de R$ 300 milhões
~anual | Investimento de mais de um ano | exige estar no PPA ou em lei que autorize a inclusão | hospital em três anos
~mens | Mudança pelo Executivo | pode enviar mensagem até a comissão começar a votar aquela parte | saúde ainda não votada
~ciclo | Ciclo orçamentário | elaboração, aprovação, execução e controle | 2026 a 2028 para a LOA de 2027
~inici | Iniciativa | PPA, LDO e LOA partem do chefe do Executivo | governador envia e a Câmara vota
~ouro | Regra de ouro | empréstimos não passam das despesas de capital, salvo crédito com fim preciso e maioria absoluta | capital de 100: empréstimo até 100
aut1/1 ppa,ldo | Errado: a frase é a definição do PPA. | =
aut1/2 exclu,loa | Certo: é uma das duas exceções da Constituição. | =
aut1/3 emend | Errado: o serviço da dívida não pode ser cortado por emenda. | =
aut1/4 vincu | Errado: a proibição só vale para impostos. | =
aut1/5 tres,loa | Certo: basta ter a maioria do capital com direito a voto. | =
aut1b/1 anex,ldo | Certo: os dois anexos fiscais ficam na LDO. | =
aut1b/2 anual | Errado: só o investimento que passa de um ano precisa disso. | =
aut1b/3 mens | Certo: vale a votação daquela parte, e não do projeto todo. | =
seec2020/59 emend | Certo: serviço da dívida é uma das três despesas protegidas. | =
sefazce2021/154 ppa,ldo,loa | Errado: o PPA dura quatro anos e é de médio prazo. | =
sefazce2021/155 ciclo | Errado: depois da lei ainda vêm a execução e o controle. | =
sefazce2021/156 loa,ldo | Errado: valor e destino estão na LOA; a LDO orienta. | =
mais1/1 inici | Certo: só o chefe do Executivo pode propor as três. | =
mais1/2 ouro | Errado: ela só limita os empréstimos ao total das despesas de capital. | =
mais1/3 anual,ppa | Certo: evita começar obra longa sem planejamento. | =
mais1/4 mens | Errado: pode, até a comissão começar a votar aquela parte. | =
mais1/5 exclu | Certo: é uma das exceções à exclusividade. | =
mais1/6 anex,ldo | Errado: ele integra a LDO. | =
`);
  W("DF.divida", `
~recon | Volta ao limite da dívida | três quadrimestres, com 25% do excesso no primeiro | excesso de 40: corta 10
~pesex | Volta ao limite de pessoal | dois quadrimestres, com um terço no primeiro | não confundir com a dívida
~ouro | Regra de ouro | empréstimo não passa da despesa de capital, salvo crédito com fim preciso e maioria absoluta | capital de 5 e empréstimo de 6 bilhões
~aro | Antecipação de receita (ARO) | empréstimo curto para falta de caixa; de 10/1 a 10/12, nunca no último ano do mandato | folha em março e IPTU em maio
~conf | Confissão de dívida | equipara-se a operação de crédito, para ninguém fugir do limite | R$ 40 milhões à companhia de energia
~banco | Banco do próprio ente | não pode emprestar a quem o controla; pode comprar títulos da União para aplicar | banco do DF e governo do DF
~senad | Limites da dívida | o Senado fixa os da consolidada, por proposta do Presidente, e os da mobiliária de estados, DF e municípios; a mobiliária da União é por lei do Congresso | DF: duas vezes a receita corrente líquida
~art42 | Fim de mandato | nos últimos 8 meses, só se contrai despesa que se paga no ano ou para a qual se deixa caixa | contrato de julho com 6 milhões a pagar
~conso | Dívida consolidada | mais de 12 meses; entram também operações menores previstas no orçamento e precatórios não pagos | empréstimo de 8 meses na LOA
~mobil | Dívida mobiliária | é a que está em títulos | títulos do Tesouro
~bacen | Banco Central | não emite títulos próprios desde 2002; usa os do Tesouro | vende com compromisso de recompra
aut3/1 recon,pesex | Errado: esses são os prazos de pessoal; na dívida são três quadrimestres e 25%. | =
aut3/2 ouro | Certo: é a exceção escrita na Constituição. | =
aut3/3 aro | Errado: serve para falta de caixa, e não para investimento, e tem prazo certo. | =
aut3/4 conf | Certo: ao confessar, o ente assume um compromisso, como num empréstimo. | =
aut3/5 banco | Errado: é proibido com qualquer taxa de juros. | =
aut3/6 senad | Errado: quem fixa é o Senado, para o país todo. | =
aut3/7 art42 | Certo: evita deixar conta sem dinheiro para o próximo governante. | =
aut3/8 conso | Certo: a receita entrou no orçamento, e por isso ela conta. | =
seec2020/61 conso | Certo: o que não foi pago no ano entra no cálculo do limite. | =
sefazce2021/28 bacen | Errado: ele não pode emitir; negocia títulos do Tesouro. | =
sefazce2021j/141 senad,mobil | Errado: a mobiliária da União é limitada por lei do Congresso. | =
mais3/1 recon | Errado: no primeiro quadrimestre basta reduzir 25%. | O excesso é de R$ 40 milhões. O ente corta 10 no primeiro quadrimestre e os outros 30 até o fim do terceiro.
mais3/2 senad | Certo: é competência do Senado, com proposta do Presidente. | =
mais3/3 aro | Errado: no último ano do mandato é proibida. | =
mais3/4 banco | Errado: comprar para aplicar é permitido; proibido é emprestar ao dono. | O banco do DF tem R$ 10 milhões parados e compra títulos do Tesouro: pode. Emprestar os 10 milhões ao governo do DF: não pode.
mais3/5 art42 | Certo: são os dois últimos quadrimestres, de maio a dezembro. | =
mais3/6 ouro | Errado: ela existe para impedir empréstimo que paga gasto do dia a dia. | =
mais3/7 conso | Certo: o prazo maior que 12 meses é a regra geral. | O DF financia trens do metrô em 20 anos: dívida consolidada. A conta de luz que vence em 30 dias não entra.
`);
  W("DF.princ", `
~unid | Unidade | um ente, um orçamento por ano; as três partes formam uma só lei | fiscal, seguridade e investimento
~univ | Universalidade | todas as receitas e todas as despesas entram | taxa de R$ 5 mil também
~anua | Anualidade | vale por um ano civil | 1º/1 a 31/12
~excl | Exclusividade | só receita e despesa; exceções: crédito suplementar e operação de crédito | não cabe carreira de servidor
~brut | Orçamento bruto | registra os valores cheios, sem desconto | receita 100 e repasse 25, e não 75
~naf | Não afetação | imposto não pode ser preso a gasto; exceções: saúde, ensino, administração tributária, repasses e garantias. Taxa pode | fundo de moradia: proibido
~espe | Especificação | a despesa precisa ser detalhada; exceções como a reserva de contingência | “despesas diversas”: não
~est | Proibição do estorno | mudar verba de órgão ou programa exige lei, salvo ciência e tecnologia | da Saúde para a Cultura
~art2 | Art. 2º da Lei 4.320 | cita unidade, universalidade e anualidade | U, U, A
aut4/1 excl,univ | Errado: isso é exclusividade; universalidade é incluir tudo. | =
aut4/2 excl | Certo: é uma das exceções da Constituição. | =
aut4/3 brut | Errado: registra-se a receita cheia de 100 e, à parte, o repasse de 25. | =
aut4/4 naf | Errado: a proibição alcança só impostos. | =
aut4/5 naf | Certo: saúde está entre as exceções. | =
aut4/6 unid | Errado: são três partes de uma mesma lei. | =
aut4/7 espe | Errado: a verba está genérica, sem dizer no que será gasta. | =
aut4/8 art2 | Certo: são exatamente os três da lei. | A Lei 4.320 cita, no art. 2º, unidade, universalidade e anualidade. A prova costuma trocar um deles por exclusividade, que vem da Constituição.
seec2020/58 brut | Errado: a receita entra pelo total arrecadado. | =
sefazce2021j/138 naf | Errado: moradia não está entre as exceções da Constituição. | =
sefazce2021j/140 excl,unid | Errado: esse é o princípio da exclusividade. | =
mais2/1 anua | Certo: o exercício vai de janeiro a dezembro. | =
mais2/2 est | Certo: o governo não troca o destino da verba sozinho. | =
mais2/3 art2,excl | Errado: o terceiro é a anualidade; a exclusividade vem da Constituição. | O artigo diz “unidade, universalidade e anualidade”. A regra de não misturar assunto estranho está no art. 165 da Constituição.
mais2/4 univ | Certo: nada pode ficar de fora. | O DF recebe R$ 5 mil por ano de uma taxa pequena. Mesmo assim, ela aparece na LOA, como o ICMS bilionário.
mais2/5 brut | Certo: os dois valores aparecem cheios. | =
mais2/6 naf | Errado: o ensino é uma das exceções. | =
mais2/7 espe | Certo: a reserva é exceção porque cobre imprevistos. | =
mais2/8 excl | Errado: ela é justamente uma das exceções. | =
mais2/9 unid | Certo: cada ente tem uma só lei orçamentária por ano. | =
`);
  W("DF.rec", `
~extra | Ingresso extraorçamentário | dinheiro que não é do ente ou só antecipa receita; entra e sai | caução, ARO
~aro | ARO | empréstimo que só adianta receita já prevista | IPTU de março tomado em janeiro
~corr | Receita corrente | tributos, contribuições, aluguéis, serviços, juros | aluguel de R$ 5 mil
~capi | Receita de capital | empréstimos tomados, venda de bens, devolução de empréstimo dado | prédio vendido por R$ 2 milhões
~jprin | Principal e juros recebidos | principal é capital; juros são correntes | 100 e 10
~scor | Superávit corrente | a lei o chama de capital, mas não é item de receita, para não contar duas vezes | 100 − 90 = 10
~orig | Originária e derivada | originária vem do patrimônio do ente; derivada, do poder de exigir | aluguel e imposto
~arrec | Exercício da receita | é o ano em que foi arrecadada; a despesa é a do ano do empenho | IPTU de 2024 pago em 2027: 2027
~efet | Receita efetiva | aumenta o patrimônio; a não efetiva só troca um valor por outro | empréstimo: não efetiva
~datv | Dívida ativa | crédito vencido, inscrito por quem é dono dele; receber é receita corrente | ITBI: município
~prima | Receita primária | exclui empréstimos e juros; mostra o esforço próprio | 100 − 90 = 10
aut5/1 extra | Errado: o dinheiro é da empresa e será devolvido. | =
aut5/2 aro,extra | Certo: ela só adianta o que já está previsto. | =
aut5/3 jprin | Errado: os R$ 10 mil de juros são receita corrente. | O DF emprestou R$ 100 mil e recebeu R$ 110 mil. Os 100 são o dinheiro que voltou: capital. Os 10 são o ganho: corrente.
aut5/4 scor | Errado: a própria lei diz que não é item de receita. | O ente recebeu 100 de tributos e gastou 90. Sobraram 10 para obras. Esses 10 já foram contados nos 100: contar de novo inflaria o orçamento.
aut5/5 orig,corr | Certo: vem do patrimônio do ente e é patrimonial. | =
aut5/6 arrec | Errado: no orçamento, vale o ano em que o dinheiro entrou, 2027. | =
aut5/7 datv,efet | Certo: troca-se um crédito já registrado por dinheiro. | O contribuinte devia R$ 100 de IPTU, já anotados no ativo. Ele paga. O crédito some e o caixa sobe 100: ninguém ficou mais rico.
aut5/8 prima | Errado: empréstimo é receita financeira. | =
seec2020/117 arrec | Errado: vale a arrecadada, e não a prevista. | =
seec2020/118 arrec | Errado: vale o ano do recebimento, e não o do fato gerador. | =
sefazce2021/75 datv | Errado: o ITBI é do município, e só ele o inscreve. | =
sefazce2021c/124 arrec | Certo: receita quando entra e despesa quando se empenha. | =
mais2/1 corr | Certo: todas estão na lista das correntes. | =
mais2/2 capi | Certo: vender bem e tomar empréstimo são receitas de capital. | =
mais2/3 jprin | Certo: separa-se o principal dos juros. | =
mais2/4 orig | Certo: derivada é a exigida pela autoridade do Estado. | =
mais2/5 efet | Errado: entra dinheiro e entra dívida igual. | =
mais2/6 extra | Certo: o ente só guarda o dinheiro. | O licitante deposita R$ 20 mil. O DF anota o dinheiro no caixa e a dívida de devolver. No fim do contrato, devolve.
mais2/7 capi,aro | Errado: a comum é receita de capital; só a antecipação é extraorçamentária. | =
mais2/8 prima | Certo: as financeiras ficam fora. | =
`);
  W("DF.desp", `
~catg | Categoria econômica | 3 é corrente, que mantém; 4 é de capital, que forma patrimônio ou abate dívida | luz e obra
~jamo | Juros e principal | juros são despesa corrente; amortizar o principal é capital | parcela de 1.000: 200 e 800
~invf | Inversão financeira | comprar bem que já estava em uso | prédio de 1990
~inve | Investimento | obra e equipamento novo | construir a sede
~ativ | Atividade e projeto | atividade é contínua; projeto tem começo e fim | limpeza e novo bloco
~matr | Matricialidade | a subfunção pode ser usada em outra função, menos na 28 | alimentação dentro de educação
~inst | Institucional e funcional | a primeira diz o órgão; a segunda, a área | Obras constrói escola: função educação
~subv | Subvenção social | dinheiro de custeio para entidade sem fim lucrativo; para obra, é auxílio | comida do asilo
~efed | Despesa não efetiva | não muda o patrimônio | papel para o almoxarifado
~codi | Código da natureza | categoria, grupo, modalidade e elemento | 4.4.90.52: equipamento
~m91 | Modalidade 91 | operação entre órgãos do mesmo orçamento; evita somar duas vezes | contribuição ao instituto do próprio ente
~cons | Material de consumo | basta um critério: durar até 2 anos, ser frágil, perecível, incorporável ou transformável | pneu de reposição
aut6/1 jamo | Errado: juros são despesa corrente; só o principal é de capital. | =
aut6/2 invf,inve | Certo: o prédio já existia e estava em uso. | O DF compra por R$ 5 milhões um prédio de 1990 já ocupado: inversão. Se construísse um novo, seria investimento.
aut6/3 ativ | Errado: manter é contínuo, então é atividade. | A limpeza da escola se repete todo mês: atividade. Construir seis salas novas tem data para acabar: projeto.
aut6/4 matr | Certo: a subfunção diz o que se faz, em qualquer função. | A merenda é da subfunção alimentação, ligada à saúde. O DF a registra na função educação, porque atende alunos.
aut6/5 inst | Errado: o órgão aparece na classificação institucional. | A Secretaria de Obras ergue uma escola. Institucional: Secretaria de Obras. Funcional: educação.
aut6/6 subv | Certo: é custeio, e a entidade não tem lucro. | O DF dá R$ 5 mil por mês a um asilo para comprar comida: subvenção social. Se fosse para erguer um quarto, seria auxílio.
aut6/7 efed | Errado: comprar material para estoque é corrente e não reduz o patrimônio. | =
aut6/8 codi | Certo: 52 é o elemento de equipamento. | O DF compra uma ambulância: 4 (capital), 4 (investimento), 90 (aplica direto), 52 (equipamento). Gasolina para ela seria 3.3.90.30.
sefazce2021/160 catg | Certo: só existem essas duas categorias. | =
mais6/1 m91 | Certo: a marca permite retirar a repetição na soma geral. | =
mais6/2 cons | Errado: basta um dos critérios. | =
mais6/3 jamo | Certo: R$ 800 abatem a dívida e R$ 200 são o preço do dinheiro. | O DF paga a parcela de R$ 1.000. Os R$ 800 diminuem a dívida: capital. Os R$ 200 são juros: despesa corrente.
`);
  W("DF.cred", `
~supl | Crédito suplementar | reforça verba que já existe; pode ser autorizado na LOA e é aberto por decreto | faltou merenda
~espc | Crédito especial | cria verba para gasto não previsto; exige lei própria | creche nova
~extr | Crédito extraordinário | urgente e imprevisível; dispensa lei prévia e fonte | enchente
~abre | Quem abre o extraordinário | União, por medida provisória; quem não a tem, por decreto, avisando o Legislativo | DF, na enchente do DF
~reab | Reabertura | especial e extraordinário autorizados nos últimos quatro meses passam ao ano seguinte, pelo saldo | outubro, saldo de 4 milhões
~font | Fontes | superávit financeiro, excesso de arrecadação, anulação de verba e empréstimo | anular obra adiada
~supe | Superávit financeiro | ativo financeiro − passivo financeiro do balanço anterior, menos créditos reabertos | 100 − 70 − 10 = 20
~exce | Excesso de arrecadação | arrecadado − previsto, com a tendência do ano, menos extraordinários abertos | 560 − 500 − 20 = 40
~rema | Remanejamento | muda verba entre órgãos por decisão de governo; pede lei e não é crédito adicional | secretaria extinta
~inic | Crédito inicial | é o que nasce na LOA; o que vem depois é adicional | R$ 2 milhões da merenda
aut7/1 supl,espc | Errado: a LOA só pode autorizar o suplementar. | A LOA diz: “fica autorizado suplementar até 10%”. Pode. “Fica autorizado crédito especial”: não pode, porque exige lei própria.
aut7/2 supe | Certo: 100 − 70 − 10 = 20. | O ente tinha 100 e devia 70: sobraram 30. Mas 10 já estão reservados para um crédito reaberto. Restam 20 para novos créditos.
aut7/3 reab,supl | Errado: o suplementar acaba com o ano. | O reforço da gasolina de 2027, autorizado em novembro, termina em 31/12. Uma creche aberta por crédito especial em novembro continua em 2028.
aut7/4 extr | Certo: a urgência dispensa dizer de onde vem o dinheiro. | =
aut7/5 espc,supl | Errado: sem verba específica, o crédito é especial. | O DF decide criar um museu que não estava na LOA. Não há verba para reforçar, então se abre crédito especial, com lei própria.
aut7/6 exce,extr | Certo: esse dinheiro já foi usado sem indicar a fonte. | A arrecadação passou 50 do previsto. Na enchente, gastaram-se 15 sem fonte. O excesso que ainda pode ser usado é 35.
aut7/7 rema,espc | Errado: remanejar é mudar prioridade; especial é criar verba nova. | =
seec2020/116 reab,espc | Certo: outubro está nos últimos quatro meses. | =
sefazce2021/72 inic | Certo: é o que já nasce na lei do ano. | =
sefazce2021j/145 extr | Certo: calamidade é o exemplo da própria Constituição. | =
mais3/1 extr,espc | Errado: gasto comum sem verba pede crédito especial. | =
mais3/2 supl | Certo: a autorização pode já vir na LOA. | A LOA autorizou suplementar até 25%. Em agosto falta merenda, e o governador assina um decreto com mais R$ 300 mil.
mais3/3 supe,font | Certo: ele é a primeira das fontes da lei. | Em 31/12, o ente tinha 200 e devia 120 no curto prazo. Sobraram 80, que podem pagar um crédito novo neste ano.
mais3/4 exce | Certo: compara-se mês a mês, com olho no resto do ano. | =
mais3/5 abre | Errado: cada ente abre o seu; medida provisória federal só vale para a União. | =
mais3/6 rema | Errado: isso é remanejamento, e não crédito adicional. | =
mais3/7 reab | Errado: março está fora dos últimos quatro meses. | =
mais3/8 font | Certo: só o extraordinário dispensa a fonte. | =
`);
  W("DF.lrfplan", `
~risco | Anexo de Riscos Fiscais | fica na LDO; descreve dívidas que podem nascer e o que fazer | ação de R$ 500 milhões
~metas | Anexo de Metas Fiscais | fica na LDO; metas do ano e dos dois seguintes | 2028, 2029 e 2030
~reser | Reserva de contingência | dinheiro na LOA; tamanho e uso definidos na LDO | 1% da receita corrente líquida
~limem | Limitação de empenho | se a receita não basta para a meta, cada Poder corta os próprios gastos | corta viagens
~prote | Gastos protegidos do corte | obrigações legais, serviço da dívida e o que a LDO ressalvar | juros não param
~stf | Decisão do STF | o Executivo não pode cortar gastos do Judiciário no lugar dele | separação dos Poderes
~crono | Programação financeira | em até 30 dias da publicação do orçamento, com desembolso mensal | publicou em 5/1: até 4/2
~vinc | Recurso vinculado | mantém o mesmo destino no ano seguinte | sobra da saúde
~audi | Audiência das metas | até o fim de maio, setembro e fevereiro | metas de janeiro a abril
aut8/1 risco,reser | Errado: ele integra a LDO; a LOA traz a reserva. | A LDO avisa que o DF pode perder uma ação de R$ 500 milhões. A LOA separa dinheiro para o caso de perder.
aut8/2 stf,limem | Errado: o STF derrubou essa permissão. | A arrecadação cai, e o tribunal não corta no prazo. Ele responde por isso, mas o governador não pode cortar no lugar dele.
aut8/3 prote | Certo: a lei protege o pagamento da dívida. | Faltam R$ 50 milhões. O DF corta viagens, eventos e obras não iniciadas. Os juros da dívida continuam sendo pagos.
aut8/4 crono | Certo: são 30 dias, com cronograma mensal. | A LOA saiu em 5 de janeiro. Até 4 de fevereiro, o Executivo publica quanto pretende gastar em cada mês.
aut8/5 metas | Certo: são três anos ao todo. | A LDO que orienta 2028 traz a meta de 2028 e também as de 2029 e 2030. Assim se vê se o plano cabe no futuro.
aut8/6 vinc | Errado: continuam presos ao mesmo fim. | Sobrou R$ 1 milhão da saúde em 31/12. No ano seguinte, ele só pode ser gasto em saúde, e não em asfalto.
sefazce2021/80 prote,limem | Certo: esses gastos ficam fora do corte. | =
sefazce2021/157 risco | Errado: ficam na LDO, no Anexo de Riscos Fiscais. | O DF responde a uma ação de R$ 200 milhões, ainda sem decisão. Isso aparece no anexo da LDO, com a medida prevista se ele perder.
sefazce2021/158 reser | Certo: o dinheiro está em uma lei e a regra, em outra. | =
mais6/1 audi | Errado: são três vezes por ano. | =
mais6/2 limem | Certo: é um dos temas que a LRF deu à LDO. | =
mais6/3 risco | Certo: é uma dívida que pode ou não nascer. | =
`);
  W("DF.lrfrec", `
~renun | Renúncia de receita | benefício que não vale para todos: anistia, remissão, crédito presumido, isenção não geral | 5% só para frigoríficos
~requi | O que a renúncia exige | impacto em três anos, respeito à LDO e mais uma: estar na previsão ou ser compensada | estudo de 2027 a 2029
~comp | Compensação na LRF | por aumento de receita; a Constituição, desde a EC 143/2026, aceita também corte permanente de despesa | isenção de 10 e base maior de 10
~fora | Fora da regra | alíquotas de II, IE, IPI e IOF e débito menor que o custo de cobrar | dívida de R$ 50 e custo de R$ 500
~insti | Criar todos os impostos | quem não cria e cobra os impostos seus perde transferências voluntárias | município sem ISS
~prot | Transferências protegidas | saúde, educação e assistência continuam sempre | convênio de vacina
~rcl | Receita corrente líquida | receitas correntes de 12 meses, menos deduções | maio/2026 a abril/2027
~dedu | Deduções nos estados | repasses aos municípios, contribuição do servidor e compensação entre regimes | 100 − 20 − 5 = 75
~reest | Reestimar a receita | o Legislativo só pode por erro técnico ou legal | imposto esquecido na conta
~depen | Estatal dependente | recebe do ente para pessoal, custeio ou capital, sem contar aumento de participação | recebe para a folha
aut9/1 comp,renun | Errado: na LRF, só vale aumento de receita. | O DF quer dar isenção que custa R$ 10 milhões. Pela LRF, precisa subir a receita em R$ 10 milhões. Cortar cafezinho não resolve por essa lei.
aut9/2 insti | Errado: a punição é por imposto não criado, e não por taxa. | O município não cobra ISS: perde o convênio de asfalto. Se só deixou de criar a taxa de poda, não sofre essa punição.
aut9/3 rcl | Certo: são sempre 12 meses corridos. | =
aut9/4 fora | Certo: gastar para cobrar daria prejuízo. | A dívida é de R$ 50, e a cobrança custaria R$ 500. O DF pode cancelar sem estudo de impacto nem compensação.
aut9/5 renun | Errado: a lei fala na isenção que não é geral. | Isentar todos os contribuintes de uma taxa é geral. Isentar só as empresas de um setor é renúncia e exige o estudo.
aut9/6 reest | Certo: evita inflar a receita para caber mais gasto. | O deputado quer R$ 20 milhões para uma obra e sugere “aumentar a previsão”. Só pode se provar um erro, como um imposto esquecido.
seec2020/60 prot | Certo: a punição não pode atingir a população nessas áreas. | =
seec2020/119 dedu,rcl | Certo: esse dinheiro só passa pelo estado. | =
sefazce2021j/144 dedu | Errado: há outras deduções, como a contribuição dos servidores. | =
mais4/1 renun | Certo: é tratamento diferente para um grupo. | O governo dá crédito de 5% só para frigoríficos. Quem vende sapato não ganha. É um benefício localizado: renúncia.
mais4/2 insti | Errado: perde as transferências voluntárias. | O estado nunca cobrou o ITCD. A União suspende o convênio da ponte. O dinheiro da saúde continua chegando.
mais4/3 fora | Certo: são impostos que regulam a economia e precisam mudar rápido. | O dólar dispara, e o governo baixa o IOF por decreto no mesmo dia. Não precisa do estudo de impacto do art. 14.
mais4/4 rcl | Certo: 12 meses, só receitas correntes, sem repetir valores. | =
mais4/5 requi | Errado: o estudo de impacto é sempre exigido. | =
mais4/6 depen | Certo: aumento de participação não a torna dependente. | O DF põe R$ 30 milhões em ações de uma empresa sua, que paga a própria folha: não é dependente. Outra recebe para pagar salários: é.
`);
  W("DF.lrftransp", `
~rreo | RREO | relatório da execução do orçamento; a cada bimestre, publicado pelo Executivo em até 30 dias | março e abril: até 30/5
~rgf | RGF | relatório dos limites; a cada quadrimestre, um para cada Poder e órgão | a Câmara publica o dela
~falta | Atraso na publicação | impede transferências voluntárias e crédito, salvo refinanciar a dívida mobiliária | perde convênio
~alert | Faixas do limite de pessoal | 90%: alerta. 95%: prudencial, com proibições. 100%: reduzir | 49%: 44,1% e 46,55%
~contas | Contas dos Poderes | só as do chefe do Executivo têm parecer e julgamento do Legislativo; as outras, o Tribunal julga | presidente do tribunal
~compe | Registro da despesa | é por competência | serviço de dezembro pago em janeiro
~socor | Socorro a banco | proibido com dinheiro público, salvo lei específica; há fundos do próprio sistema | Fundo Garantidor de Créditos
~auxi | Ajuda a pessoas | exige lei específica, atender à LDO e estar no orçamento | famílias da enchente
~real | Tempo real | dados no portal até o primeiro dia útil seguinte ao registro | terça: até quarta
~envio | Envio das contas à União | até 30 de abril; ela divulga até 30 de junho | contas de 2026: 30/4/2027
~partic | Participação popular | audiências na elaboração dos planos e orçamentos | reunião sobre 2028
aut10/1 rgf,rreo | Errado: é por quadrimestre, e cada Poder faz o seu. | A Câmara Legislativa publica o RGF dela em setembro. O governador publica o dele. O de cada bimestre é o RREO.
aut10/2 alert | Certo: a 90% o Tribunal avisa. | O limite é 49% da receita. O alerta vem em 44,1%. Nada é proibido ainda, mas o Poder sabe que está perto.
aut10/3 rgf | Certo: ele cuida dos limites. | O RGF mostra: pessoal em 47%, limite de 49%. O RREO mostra outra coisa: quanto se arrecadou e gastou no bimestre.
aut10/4 contas | Errado: o Tribunal de Contas as julga diretamente. | O presidente do tribunal de justiça presta contas de R$ 200 milhões. Quem julga é o Tribunal de Contas. Só as do governador vão ao Legislativo.
aut10/5 falta | Certo: enquanto não publica, fica sem elas. | O DF atrasa o relatório de abril. O convênio de R$ 8 milhões para uma ponte trava. O repasse obrigatório continua chegando.
aut10/6 compe | Certo: vale o mês do serviço, e não o do pagamento. | A limpeza de dezembro custou R$ 30 mil e foi paga em janeiro. A despesa é de dezembro.
seec2020/62 socor | Errado: sem lei específica, é proibido. | =
seec2020/120 auxi | Certo: é preciso lei, LDO e orçamento. | =
sefazce2021/6 real | Certo: é a Lei da Transparência. | =
mais4/1 rreo | Certo: bimestre e 30 dias. | O bimestre de março e abril acaba em 30 de abril. O relatório precisa sair até 30 de maio.
mais4/2 rgf | Certo: cada órgão com limite próprio publica o seu. | =
mais4/3 alert | Errado: o alerta vem antes, a 90% do limite. | O limite é 49%. O gasto chega a 45%, passa de 44,1%, e o Tribunal alerta. Se esperasse os 49%, já seria tarde.
mais4/4 falta | Certo: sobra só a exceção de refinanciar a dívida em títulos. | O estado atrasou o relatório. Quer empréstimo de R$ 50 milhões para obras: negado. Trocar títulos antigos por novos: pode.
mais4/5 envio | Errado: o prazo do DF é 30 de abril; junho é o da União. | =
mais4/6 partic | Certo: ouvir a população faz parte da transparência. | O governo marca audiência aberta antes de enviar a LDO. Moradores de Ceilândia pedem uma creche. Isso é participação na elaboração.
`);
  W("DF.orc", `
~opes | Operação especial | gasto que não gera produto | juros, precatório
~ativ | Atividade | ação contínua que mantém o serviço | limpeza da escola
~proj | Projeto | tem começo e fim e gera algo novo | construir a escola
~invf | Inversão financeira | compra de imóvel ou bem já em uso | prédio usado
~invt | Investimento | obra, equipamento novo e terreno necessário à obra | terreno da escola
~matr | Matricialidade | subfunção combina com outra função, menos na 28 | recursos humanos na saúde
~func | Função | área do gasto, com código igual em todo o país | educação é 12
~cod | Código da natureza | categoria, grupo, modalidade e elemento | 3.1.90.11: vencimentos
~efet | Despesa não efetiva | troca que não muda o patrimônio | carro à vista
~inst | Classificação institucional | órgão e unidade orçamentária; um órgão pode ter várias | secretaria, fundo e fundação
~tipo | Tipos de orçamento | tradicional olha o que se compra; desempenho, o que se faz; programa liga gasto a objetivo | cimento, calçada, menos acidentes
~font | Fonte de recursos | diz de onde vem o dinheiro | Fundeb
aut11/1 opes | Certo: pagar juros não entrega nenhum produto. | O DF paga R$ 10 milhões de juros. Nenhuma escola ou remédio sai disso. Por isso é operação especial.
aut11/2 invf | Errado: bem já em uso é inversão financeira. | O DF compra por R$ 8 milhões um prédio que já funcionava como escritório. O país não ganhou prédio novo: inversão.
aut11/3 matr | Certo: a subfunção pode servir a outra função. | A Secretaria de Saúde treina enfermeiros. Função saúde, subfunção formação de recursos humanos, que é ligada à administração.
aut11/4 func | Errado: as funções são iguais no país inteiro. | Educação é 12 em Goiás e no DF. Só assim dá para somar o que o Brasil gasta em educação. Os programas é que cada ente cria.
aut11/5 cod | Certo: o segundo número é o grupo. | Em 4.4.90.51, o primeiro 4 é capital, o segundo 4 é investimento, 90 é aplicação direta e 51 é obra.
aut11/6 efet | Certo: sai dinheiro e entra um carro do mesmo valor. | O DF paga R$ 80 mil por um carro. O caixa cai 80, e os veículos sobem 80. O patrimônio só cai depois, com o desgaste.
seec2020/57 inst | Errado: um órgão pode ter várias unidades. | =
sefazce2021/71 tipo | Errado: a descrição é do orçamento tradicional. | =
mais5/1 invt,invf | Errado: terreno para uma obra é investimento. | =
mais5/2 proj,ativ | Errado: essa é a definição de projeto. | A construção da creche termina em dezembro: projeto. O pagamento das professoras dela continua todo mês: atividade.
mais5/3 cod | Certo: 3 é corrente e 4 é de capital. | Em 3.1.90.11, o 3 é corrente, o 1 é pessoal, 90 é aplicação direta e 11 são os vencimentos. É a folha.
mais5/4 font,func | Errado: a fonte diz de onde vem; a área é a função. | O DF paga professores com dinheiro do Fundeb. Fonte: Fundeb. Função: educação.
`);
  W("DF.lrfdesp", `
~docc | Despesa continuada | despesa corrente criada por lei, medida provisória ou ato, por mais de dois anos | gratificação permanente
~comp | Compensação | aumento permanente de receita ou redução permanente de despesa | bolsa de R$ 10 milhões por ano
~impa | Estimativa de impacto | do ano e dos dois seguintes; dispensada para gasto irrelevante, definido na LDO | R$ 2 mil em pastas
~lim | Limites de pessoal | União: 50% da receita corrente líquida; estados e municípios: 60% | 60% de 30 bilhões: 18
~faixa | Faixas | 90% alerta, 95% prudencial e 100% máximo, sempre do limite | 49% × 0,95 = 46,55%
~volta | Prazo para voltar | dois quadrimestres, com um terço no primeiro | excesso de 9: 3 e depois 6
~jorn | Reduzir jornada e salário | o STF proibiu, porque o vencimento não pode cair | ADI 2.238
~ordem | Ordem dos cortes | 20% dos comissionados, depois não estáveis e, por último, estáveis | demissão de estável é o fim da fila
~fim | Fim de mandato | aumento de pessoal nos últimos 180 dias é nulo | reajuste em novembro
aut12/1 docc | Certo: é corrente, vem de lei e passa de dois anos. | A lei cria gratificação de R$ 300 por mês, sem data para acabar. É despesa continuada. Um bônus pago uma só vez não é.
aut12/2 volta | Errado: são dois quadrimestres. | O gasto passou 9 pontos do limite. Precisa cair ao menos 3 no primeiro quadrimestre e o resto no segundo.
aut12/3 faixa | Certo: 49% × 0,95 = 46,55%. | O estado pode gastar 49% com pessoal do Executivo. Aos 46,55%, já não pode dar reajuste nem criar cargo.
aut12/4 jorn | Errado: o STF considerou inconstitucional. | O estado queria cortar de 8 para 6 horas e pagar menos. Não pode. Pode cortar 20% dos cargos em comissão.
aut12/5 ordem | Certo: o estável só sai se os outros cortes não bastarem. | O DF precisa cortar R$ 50 milhões. Tira comissionados: 20. Dispensa não estáveis: 25. Só então, pelos 5 que faltam, olha os estáveis.
aut12/6 fim | Certo: a lei protege o próximo governo. | O mandato acaba em 31 de dezembro. O reajuste assinado em novembro é nulo, mesmo que o governador tenha sido reeleito.
sefazce2021c/123 impa | Certo: a LDO diz qual valor é pequeno demais para exigir o estudo. | =
mais8/1 lim | Errado: 50% é da União; nos estados são 60%. | =
mais8/2 comp,docc | Certo: gasto que não acaba pede fonte que também não acabe. | =
mais8/3 faixa | Errado: 90% é o alerta; o prudencial é 95%. | =
`);
  W("DF.intro", `
~conc | Competência concorrente | União faz normas gerais; estados e DF completam; o município suplementa no que couber | lei de finanças do DF
~susp | Lei federal posterior | suspende a estadual no que contrariar, sem revogar | o artigo 5º para e o 6º segue
~4320 | Lei 4.320/1964 | é ordinária na forma, com valor de complementar | só lei complementar a muda
~mp | Medida provisória | proibida em orçamento, salvo crédito extraordinário | dinheiro para a enchente
~loa | Natureza da LOA | lei ordinária, de iniciativa do Executivo | governador envia
~extr | Função fiscal e extrafiscal | fiscal é arrecadar; extrafiscal é influir no comportamento | imposto de importação
~afe | Atividade financeira | obter receita, criar crédito, gerir o orçamento e gastar | ICMS que paga escola
~mus | Funções do orçamento | alocativa: oferecer bens. Distributiva: repartir renda. Estabilizadora: emprego e preços | praça, bolsa, obra na crise
aut13/1 conc | Errado: é concorrente entre União, estados e DF. | A União fixa as normas gerais de orçamento. O DF faz a sua lei com os detalhes locais. Se fosse privativa, o DF não poderia.
aut13/2 susp | Certo: suspende só o que contraria. | A lei do DF diz 30 dias no artigo 5º, e a nova lei federal diz 60. O artigo 5º para de valer. Se a federal cair, ele volta.
aut13/3 4320 | Certo: a Constituição passou a exigir lei complementar nesse tema. | A Lei 4.320 foi votada como ordinária em 1964. Hoje, uma lei ordinária não consegue mudá-la: precisa de maioria absoluta.
aut13/4 mp | Errado: o crédito extraordinário é exceção. | Uma enchente destrói casas. O Presidente libera R$ 300 milhões por medida provisória no mesmo dia. Mudar a LDO por esse meio não pode.
aut13/5 loa | Certo: só o chefe do Executivo propõe, e aprova-se por maioria simples. | O governador envia a LOA. Com 20 deputados presentes, 11 votos a aprovam. Um deputado não pode propor uma LOA sua.
aut13/6 extr | Certo: serve mais para proteger a indústria do que para arrecadar. | O calçado importado chega barato demais. O governo sobe o imposto de 20% para 35%. A meta é frear a compra, e não encher o caixa.
mais8/1 afe | Certo: são as quatro partes da atividade financeira. | O DF cobra ICMS (receita), toma empréstimo (crédito), planeja na LOA (orçamento) e paga a escola (despesa).
mais8/2 conc | Errado: ele pode completar as normas no interesse local. | O município aprova lei que organiza seu fundo de cultura e o próprio orçamento. Não pode contrariar as normas gerais da União.
mais8/3 mus | Certo: a meta é o emprego, então é estabilizadora. | =
mais8/4 extr | Errado: o fim principal do extrafiscal é mudar comportamento. | =
`);
})();
