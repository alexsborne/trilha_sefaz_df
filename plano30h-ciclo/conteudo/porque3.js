/* Resposta direta, conceitos e exemplo de cada questão de Direito Tributário, parte 1. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("DT.princ", `
~anu | Anterioridade anual | tributo criado ou aumentado só é cobrado no ano seguinte ao da publicação | lei de março de 2027: cobrança em 2028
~nov | Noventena | além do ano seguinte, é preciso esperar 90 dias da publicação | lei de 1º/12: só em 1º/3
~prazo | Prazo de pagamento | mudar o dia de pagar não aumenta o tributo e não espera nada (Súmula Vinculante 50) | vencimento passa do dia 20 para o dia 10
~exc90 | Exceções aos 90 dias | imposto de renda e base de cálculo de IPVA e IPTU só esperam a virada do ano | tabela de carros de 10/12 vale em 1º/1
~excanu | Exceções à espera anual | o IPI não espera o ano, mas espera 90 dias; importação, exportação e IOF não esperam nada | IPI do cigarro: 90 dias
~extraf | Extrafiscal | é o tributo usado para estimular ou frear um comportamento | imposto maior sobre cigarro
~corr | Correção monetária | atualizar pela inflação não é aumento e pode ser por decreto | de R$ 100 mil para R$ 104 mil com inflação de 4%
~leg | Legalidade | só lei cria ou aumenta tributo, fixa fato gerador, base e alíquota | taxa nova por decreto: inválida
~heter | Isenção heterônoma | é um ente dispensar o tributo de outro; a Constituição proíbe | a União isentar ICMS por lei federal
~trat | Tratado internacional | é assinado pelo Brasil inteiro, e não pela União como ente; por isso pode alcançar tributo estadual | importado recebe a isenção do similar nacional
~confis | Vedação ao confisco | tributo e multa não podem tomar o patrimônio da pessoa | multa de 200% do imposto
~tetom | Tetos da multa | 75% do tributo em regra, 100% com fraude e 150% na reincidência | ICMS de R$ 10 mil: até R$ 7.500 em regra
~benig | Retroatividade benigna | a lei que reduz ou elimina a punição volta ao passado se o caso ainda está aberto; a alíquota, não | multa cai de 100% para 75%
~datafg | Lei do fato gerador | o tributo segue a lei do dia em que o fato ocorreu | fato de 2025: alíquota de 2025
~benef | Fim de benefício | tirar um desconto aumenta a conta, e por isso respeita a anterioridade | arroz volta de 7% para 20%
~mp | Medida provisória | pode criar e aumentar impostos; em regra, só cobra no ano seguinte se virar lei até 31 de dezembro | MP de outubro convertida em fevereiro: fica para depois
~progr | Progressividade | a alíquota sobe quando a base sobe | imposto de renda: 7,5% até 27,5%
~selet | Seletividade | a alíquota muda conforme o produto é mais ou menos essencial | arroz 7% e perfume 25%
~unif | Uniformidade geográfica | tributo federal é igual em todo o país, salvo incentivo para reduzir desigualdade entre regiões | Zona Franca de Manaus
~isono | Isonomia | não se distingue contribuinte por profissão ou função | isentar só juízes: inválido
~sanc | Sanção política | é forçar o pagamento por meio de castigo indireto, como fechar a loja; é proibida | lacrar a porta por dívida
~exec | Execução fiscal | é a ação judicial de cobrança da dívida ativa | caminho certo para cobrar R$ 80 mil
~ec132 | Princípios da EC 132/2023 | simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente | imposto visível na nota fiscal
aut1/1 prazo,anu | Errado: antecipar o vencimento não aumenta o tributo, então a mudança vale já. | =
aut1/2 anu,exc90 | Certo: a base do IPVA só espera a virada do ano, e não os 90 dias. | =
aut1/3 excanu,extraf,nov | Errado: o IPI escapa da espera anual, mas não dos 90 dias. | =
aut1/4 corr,leg | Certo: corrigir pela inflação não encarece de verdade, e por isso não exige lei. | =
aut1/5 trat,heter | Errado: quem assina o tratado é o Brasil inteiro, e não a União como ente. | =
aut1/6 confis,tetom | Errado: o STF aplica a vedação também às multas, e o CTN já traz tetos. | =
aut1/7 anu,nov | Certo: no ICMS valem as duas esperas, e aqui a dos 90 dias termina por último. | =
aut1b/1 tetom | Certo: são exatamente os degraus do novo art. 113-A do CTN. | =
aut1b/2 benig,datafg | Errado: só a punição mais branda volta ao passado; a alíquota segue o dia do fato. | =
aut1b/3 benef,anu | Certo: perder o desconto pesa no bolso como um aumento, e o STF exige as mesmas esperas. | =
seec2020/122 mp,excanu | Errado: a regra é só para impostos, e ainda tem exceções; o item disse “qualquer tributo”. | Uma medida provisória sobe o imposto de importação em 10 de março. A cobrança vale em 10 de março, sem esperar virar lei nem o ano seguinte.
sefazce2021/19 selet,progr | Errado: a alíquota muda pelo produto, e isso é seletividade. | =
sefazce2021c/147 mp,leg | Certo: a Constituição permite, menos nos temas que exigem lei complementar. | =
sefazce2021c/148 exc90,anu | Errado: o imposto de renda espera o ano seguinte, mas não os 90 dias. | =
sefazce2021j/146 unif | Certo: a exceção existe para ajudar regiões menos desenvolvidas. | O IPI é igual em todo o país. Mesmo assim, a fábrica de Manaus paga menos, porque a Constituição aceita incentivo a região menos desenvolvida.
mais1/1 excanu | Certo: o imposto de importação não respeita nenhuma das duas esperas. | =
mais1/2 isono | Errado: função ou profissão não é motivo justo para pagar menos. | =
mais1/3 sanc,exec | Certo: fechar a loja para cobrar é castigo indireto; o caminho é a ação de cobrança. | =
mais1/4 ec132 | Errado: a defesa do meio ambiente também entrou na lista. | A mesma emenda trouxe a simplicidade (menos declarações), a transparência (imposto visível na nota) e a defesa do meio ambiente. O item tirou a última.
mais1/5 benig | Certo: se o ato deixou de ser infração e o caso está aberto, a punição cai. | =
mais1/6 leg | Errado: valor pequeno não dispensa a lei. | O secretário cria por decreto uma taxa de R$ 5 por certidão. É inválida, e quem pagou pode pedir de volta.
`);
  W("DT.obrig", `
~princ | Obrigação principal | é a de pagar dinheiro, seja tributo ou multa | pagar R$ 500 de multa
~acess | Obrigação acessória | é a de fazer ou não fazer algo no interesse do fisco | emitir nota, entregar declaração
~conver | Conversão em principal | descumprir a acessória faz nascer a multa, que é principal | não declarou: multa de R$ 500
~isen | Isenção | dispensa do pagamento dada por lei; os deveres de nota e escrituração continuam | nota com imposto zero
~legtrib | Legislação tributária | é mais ampla que lei: inclui decretos e portarias | portaria cria declaração mensal
~susp | Condição suspensiva | o negócio só produz efeito quando o evento acontece, e aí nasce o tributo | “dou o carro se você passar”
~resol | Condição resolutiva | o negócio vale já e acaba se o evento acontecer; o tributo nasce na hora | “é seu, mas perde se vender”
~olet | Dinheiro não tem cheiro | tributa-se o fato mesmo que o ato seja nulo ou ilícito | renda do tráfico paga imposto de renda
~partic | Contrato particular | não muda o devedor perante o fisco, salvo se a lei permitir | inquilino assume o IPTU, mas o DF cobra do dono
~sujp | Sujeito passivo | é quem deve pagar: contribuinte ou responsável | o dono do imóvel no IPTU
~solid | Solidariedade | cada devedor responde pelo total, sem ordem de cobrança | IPTU de R$ 2 mil cobrado inteiro de Ana
~efsol | Efeitos da solidariedade | o pagamento de um serve a todos; isenção pessoal tira só a parte daquele | Beto isento: Ana ainda deve metade
~cap | Capacidade tributária | não depende de idade nem de registro; basta praticar o fato gerador | bebê dono de apartamento
~domic | Domicílio tributário | é o endereço para tratar com o fisco; escolhe-se livremente, mas ele pode recusar se atrapalhar a fiscalização | casa no Guará
~ordom | Falta de escolha | pessoa: residência. Empresa: sede ou local do fato. Só depois, o lugar dos bens | sem indicação, vale onde a pessoa mora
aut2/1 princ,acess | Errado: multa se paga em dinheiro, e pagar dinheiro é obrigação principal. | =
aut2/2 isen,acess | Certo: o fisco precisa conferir se a isenção é verdadeira. | A loja vende só produto isento, a R$ 80. Mesmo sem imposto, emite a nota e registra a venda.
aut2/3 acess,legtrib | Errado: a acessória pode vir de decreto ou portaria; a multa é que exige lei. | =
aut2/4 susp | Certo: enquanto o evento não ocorre, nada foi transmitido. | =
aut2/5 olet | Certo: o fato gerador é ter renda, e a origem ilícita não impede a cobrança. | =
aut2/6 partic,sujp | Errado: o acordo vale entre dono e inquilino, e não contra o fisco. | =
aut2/7 solid | Errado: cada um deve o total; a divisão se resolve depois entre eles. | =
aut2/8 efsol,solid | Certo: o benefício é daquela pessoa, e desconta-se só a parte dela. | =
aut2/9 cap | Certo: basta ser dona do imóvel; a idade não importa. | =
aut2/10 domic | Errado: o fisco pode recusar o endereço que dificulte a fiscalização. | =
seec2020/128 partic | Errado: a proibição não é absoluta, porque o CTN ressalva a lei que disponha de outro modo. | =
sefazce2021/121 princ | Certo: principal é toda obrigação de pagar, inclusive a multa. | =
sefazce2021c/150 conver | Errado: o CTN faz justamente essa conversão, quanto à multa. | A loja não entregou a declaração, que era só um dever de informar. Nasce uma multa de R$ 500, que é obrigação de pagar: principal.
sefazce2021c/151 solid | Errado: não há fila; o fisco cobra de quem quiser. | =
sefazce2021j/149 cap | Certo: a capacidade no tributo não depende da capacidade civil. | Um bebê herda um apartamento. O carnê do IPTU sai no nome dele, e os pais pagam como representantes.
mais1/1 acess,legtrib | Certo: o dever pode vir de decreto; só a multa precisa de lei. | =
mais1/2 resol,susp | Errado: essa é a suspensiva; na resolutiva o fato gerador ocorre logo. | =
mais1/3 domic,ordom | Errado: o CTN dá uma ordem, que começa pela residência ou pela sede. | João não indicou endereço. O fisco usa a casa em que ele mora, no Guará, e não um lugar qualquer à sua escolha.
mais1/4 cap | Certo: basta funcionar como unidade econômica, com ou sem registro. | Uma loja sem registro na Junta vende R$ 10 mil em camisetas por mês. Deve ICMS como qualquer outra.
mais1/5 efsol | Certo: dívida paga por um está paga para todos. | =
mais1/6 olet | Errado: o fato gerador é visto sem olhar se o ato era válido. | João recebeu R$ 20 mil por um contrato depois anulado e gastou o dinheiro. A renda existiu, e o imposto é devido.
`);
  W("DT.ext", `
~remis | Remissão | é o perdão da dívida, por lei; extingue o crédito | perdão do IPVA de 2020
~anist | Anistia | é o perdão da infração e da multa; exclui o crédito | perdão da multa por declaração errada
~remic | Remição | com “ç”, é pagar para resgatar um bem | o dono quita e libera a casa penhorada
~arbit | Arbitragem | disputa decidida por árbitros; enquanto corre, suspende; a decisão final a favor do contribuinte extingue | árbitros dizem que nada é devido
~dacao | Dação em pagamento | é quitar tributo entregando bem imóvel, se houver lei | terreno, sim; caminhão, não
~quit | Quitação de parcela | pagar uma cota não prova que as outras foram pagas | recibo da 6ª e a 4ª em aberto
~comp | Compensação | é abater o que se tem a receber do que se deve; exige lei e, se o crédito está em juízo, decisão final | R$ 500 a receber contra R$ 300 a pagar
~repet | Restituição | quem pagou a mais pede de volta em 5 anos do pagamento, sem precisar ter reclamado antes | devia R$ 800 e pagou R$ 1.000
~indir | Tributo indireto | é embutido no preço; só recebe de volta quem provar que arcou ou tiver autorização de quem arcou | ICMS no preço da camisa
~decad | Decadência | é perder o prazo de 5 anos para lançar | fato de 2020 nunca lançado
~presc | Prescrição | é perder o prazo de 5 anos para cobrar o que já foi constituído | auto de 2024 sem ação até 2029
~173 | Início no ano seguinte | sem pagamento, ou no lançamento de ofício, a decadência conta de 1º de janeiro do ano seguinte | fato de março de 2021: de 1º/1/2022
~150 | Início no fato gerador | no lançamento por homologação com pagamento e sem fraude, conta-se do próprio fato | fato em 10/5/2021: até 10/5/2026
~s436 | Declaração constitui o crédito | quem declara a dívida dispensa o lançamento (Súmula 436 do STJ) | declarou R$ 1 mil e não pagou: já pode cobrar
~interr | Interrupção da prescrição | zera a contagem; ocorre com o despacho de citação, o protesto e o reconhecimento da dívida | pediu parcelamento: recomeça
~parcs | Parcelamento | suspende a cobrança, e o prazo não corre enquanto vigora | paga em dia: nada prescreve
~julg | Decisão definitiva | sentença final ou decisão administrativa irreformável a favor do contribuinte extingue; liminar só suspende | o juiz diz, em definitivo, que não deve
aut2/1 remis,anist | Errado: só a remissão extingue; a anistia exclui. | =
aut2/2 arbit | Certo: a lei de 2026 incluiu essa hipótese entre as causas de extinção. | =
aut2/3 dacao | Errado: o CTN só fala em bens imóveis. | =
aut2/4 quit | Errado: no tributo, cada parcela se prova separadamente. | =
aut2/5 comp | Certo: antes da decisão final não se sabe se o crédito existe. | =
aut2/6 indir,repet | Certo: senão o vendedor receberia de volta um dinheiro que o cliente pagou. | =
aut2/7 decad,presc | Errado: sem lançamento, o que se perde é o direito de lançar, ou seja, decadência. | =
aut2/8 150 | Certo: houve pagamento e não houve fraude, então os 5 anos contam do fato gerador. | =
aut2/9 s436,presc | Errado: a declaração já constituiu o crédito; o prazo que corre é o de cobrança. | =
aut2/10 parcs,interr | Errado: quem não pode cobrar não perde prazo; ele fica parado enquanto o parcelamento vale. | =
aut2/11 repet | Certo: os 5 anos contam do pagamento, e não da homologação. | =
mais1/1 interr | Certo: o despacho zera o prazo, que recomeça. | =
mais1/2 interr,parcs | Errado: o pedido reconhece a dívida e zera a contagem. | =
mais1/3 decad,presc | Certo: antes do lançamento é decadência; depois, prescrição. | =
mais1/4 173,150 | Errado: no lançamento de ofício, conta-se do primeiro dia do ano seguinte. | =
mais1/5 repet | Certo: pagar não significa concordar, e não é preciso ter reclamado antes. | =
mais1/6 indir | Errado: ele só recebe se provar que não repassou no preço, ou com autorização do cliente. | =
mais1/7 julg | Certo: a decisão judicial final acaba com o crédito. | O juiz decide que o IPTU de R$ 900 não é devido, e não cabe mais recurso. O crédito acabou. Se fosse só liminar, estaria suspenso.
mais1/8 remis,remic | Errado: uma letra muda tudo; remissão é perdão e remição é resgate. | =
mais1/9 dacao | Certo: é a letra do CTN, só imóveis e com lei do ente. | =
mais1/10 comp | Errado: sem lei que autorize, não há compensação. | =
`);
  W("DT.comp", `
~compet | Competência tributária | é o poder de criar o tributo por lei; a Constituição distribui, e o ente cria | IPVA: estados e DF
~caduc | Não caduca nem se transfere | deixar de criar o tributo não faz perder o poder, nem o passa a outro | município 30 anos sem ISS pode criá-lo
~capat | Capacidade ativa | é a função de arrecadar e fiscalizar; pode ser passada a outra pessoa pública e retomada | município que fiscaliza o ITR
~banco | Arrecadação por banco | receber boleto não é delegação | o banco só repassa o IPVA
~bitri | Bitributação | dois entes cobram pelo mesmo fato | dois municípios cobram ISS do mesmo serviço
~bis | Bis in idem | o mesmo ente cobra mais de uma vez pelo mesmo fato | União: imposto de renda e contribuição sobre o lucro
~dfac | Competência do DF | soma impostos estaduais e municipais, porque não tem municípios | IPVA e IPTU na mesma secretaria
~resid | Imposto residual | só a União, por lei complementar, não cumulativo e com fato e base novos | tributo sobre algo ainda não tributado
~guerra | Imposto extraordinário | em guerra externa, a União pode usar até fato gerador de imposto alheio | 5% sobre mercadorias, junto com o ICMS
~plena | Competência plena | sem lei federal geral, o estado legisla tudo; vindo a federal, a local fica suspensa no que contrariar, e não revogada | IPVA do DF
~ibsu | IBS | é de estados, DF e municípios, com lei única; cada ente só escolhe a própria alíquota | o DF não pode zerar só para móveis
~itbix | ITBI e ITCD | venda de imóvel paga ITBI, municipal; herança e doação pagam ITCD, estadual | vender o apartamento: ITBI
~cide | Contribuição de intervenção (CIDE) | é só da União | CIDE dos combustíveis
aut3/1 caduc | Errado: o poder de criar não passa a outro ente por falta de uso. | O imposto sobre grandes fortunas é da União e nunca foi criado. Goiás não pode criá-lo, mesmo depois de décadas.
aut3/2 capat | Certo: quem emprestou a função continua dono do tributo e pode retomá-la sozinho. | =
aut3/3 bitri,bis | Errado: é o mesmo ente cobrando duas vezes, e isso se chama bis in idem. | =
aut3/4 dfac | Certo: sem municípios, o DF cobra os impostos estaduais e os municipais. | =
aut3/5 resid | Errado: os requisitos estão certos, mas só a União tem esse poder. | =
aut3/6 guerra,bitri | Certo: é uma das poucas bitributações que a Constituição autoriza. | =
aut3/7 banco,capat | Errado: o banco só recebe o dinheiro; não fiscaliza nem cobra. | =
aut3/8 plena | Certo: sem norma geral federal, o ente legisla por inteiro. | =
aut3/9 ibsu | Errado: a lei do IBS é uma só no país, e o ente não cria isenção própria. | =
sefazce2021/21 itbix,dfac | Errado: venda de imóvel é ITBI, dos municípios e do DF, e não dos estados. | =
sefazce2021j/127 cide | Errado: essa contribuição é reservada à União. | O estado quer cobrar 1% das grandes lojas para ajudar o comércio de bairro. Não pode: contribuição desse tipo só a União cria.
mais2/1 compet | Errado: a Constituição só dá o poder; quem cria é a lei do ente. | =
mais2/2 compet,capat | Certo: criar não se transfere; arrecadar e fiscalizar, sim. | =
mais2/3 caduc | Certo: o poder não se perde pelo não uso. | =
mais2/4 resid | Errado: exige lei complementar. | A União quer tributar algo que nenhum imposto alcança. Uma lei ordinária não basta: precisa de maioria absoluta, em lei complementar.
mais2/5 bitri,bis | Certo: entes diferentes, bitributação; o mesmo ente, bis in idem. | Goiânia e Brasília cobram ISS do mesmo serviço de R$ 1.000: bitributação. Se fosse só Brasília cobrando duas vezes, seria bis in idem.
mais2/6 plena | Errado: ela fica suspensa, e não revogada. | =
mais2/7 dfac | Certo: é a soma das duas competências. | =
mais2/8 guerra | Certo: em guerra, a União pode alcançar fatos de impostos alheios. | =
mais2/9 ibsu | Errado: o IBS já é de estados, DF e municípios; a da União é a CBS. | =
`);
  W("DT.especies", `
~trib | Tributo | é pagamento em dinheiro, obrigatório, criado por lei, que não é castigo e é cobrado por ato vinculado | IPVA de R$ 900
~multa | Multa | é o castigo por descumprir a lei; não é tributo | R$ 100 por atraso
~olet | Origem ilícita da renda | não impede a cobrança: o imposto alcança a renda, e a lei penal pune o crime | ganho com jogo ilegal
~nat | Natureza do tributo | quem define é o fato gerador; nome e destino do dinheiro não contam para o CTN | “taxa” por ter carro é imposto
~nvinc | Tributo não vinculado | não depende de o Estado fazer algo por você; é o imposto | IPTU só por ter o imóvel
~vinc | Tributo vinculado | depende de uma atividade do Estado; são a taxa e a contribuição de melhoria | taxa de alvará, com vistoria
~cobv | Cobrança vinculada | o fiscal é obrigado a cobrar; vale para todos os tributos | auditor não escolhe quem paga
~cmel | Contribuição de melhoria | exige obra pública que valorize o imóvel | asfalto que aumenta o preço da casa
~limc | Limites da contribuição | no total, o custo da obra; em cada imóvel, a valorização | obra de R$ 2 milhões: arrecada até isso
~ecomp | Empréstimo compulsório | só a União, por lei complementar; o dinheiro fica preso ao motivo e depois é devolvido | reconstrução após enchente
~ecant | Quando se cobra | calamidade e guerra: na hora. Investimento urgente: espera o ano seguinte e 90 dias | ferrovia: só depois
~fiscal | Função fiscal | arrecadar para o Estado | ICMS em geral
~extraf | Função extrafiscal | influir no comportamento das pessoas | imposto alto no cigarro
~paraf | Função parafiscal | outra entidade arrecada e usa o dinheiro em fim público | anuidade de conselho profissional
~nafet | Não afetação | a receita de imposto não pode ser presa a um gasto | IPVA só para asfalto: proibido
~cinco | Cinco espécies | para o STF: impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais | o CTN fala em três
~indir | Direto e indireto | no direto, quem deve é quem suporta; no indireto, o custo vai no preço | IPVA é direto; ICMS, indireto
aut4/1 multa,trib | Errado: a multa castiga um atraso, e tributo não pode ser castigo. | =
aut4/2 olet | Certo: o imposto olha se houve renda, e não de onde ela veio. | =
aut4/3 nat,nvinc | Errado: sem serviço nem fiscalização, é imposto, por mais que a lei diga “taxa”. | =
aut4/4 nvinc,cobv | Errado: a cobrança é vinculada, mas o imposto em si é tributo não vinculado. | =
aut4/5 cmel | Certo: sem valorização, falta metade do fato gerador. | =
aut4/6 limc | Errado: o total nunca passa do custo da obra, R$ 2 milhões. | =
aut4/7 ecomp | Errado: só a União pode, e só por lei complementar. | =
aut4/8 ecant,ecomp | Errado: no caso de investimento, é preciso esperar o ano seguinte. | =
aut4/9 extraf | Certo: a meta principal é mudar o comportamento de quem compra. | =
sefazce2021/117 extraf,fiscal | Certo: às vezes o efeito é planejado, às vezes só acontece. | =
sefazce2021/118 nafet,nvinc | Errado: isso é ser tributo não vinculado; não afetação trata do destino do dinheiro. | =
mais2/1 trib,multa | Certo: são dois elementos da definição do CTN. | =
mais2/2 nat | Certo: o CTN manda olhar só o fato gerador. | A prefeitura cobra “taxa de propriedade” de R$ 200 de quem tem casa, sem prestar serviço. O fato gerador é ter imóvel: é imposto.
mais2/3 cinco | Errado: o STF trabalha com cinco espécies; as três são as do CTN. | A contribuição para a seguridade social tem destino obrigatório. Não cabe em imposto, taxa nem melhoria: é uma quinta espécie, na conta do STF.
mais2/4 vinc | Certo: sem fiscalização ou serviço divisível, não há taxa. | =
mais2/5 limc | Certo: ninguém paga mais do que ganhou, e a soma dos ganhos é R$ 600 mil. | A obra custou R$ 1 milhão, mas os imóveis só subiram R$ 600 mil ao todo. Quem ganhou R$ 20 mil paga até R$ 20 mil.
mais2/6 ecomp | Certo: é da União, por lei complementar, e o dinheiro só paga o que o motivou. | =
mais2/7 indir | Errado: repassar no preço é marca do imposto indireto. | =
mais2/8 paraf | Certo: outra pessoa arrecada e usa em fim de interesse público. | O conselho de contabilidade cobra R$ 500 de anuidade e usa o valor para fiscalizar a profissão. O dinheiro não vai para o caixa do governo.
`);
  W("DT.resp", `
~contri | Contribuinte | tem relação pessoal e direta com o fato gerador | quem ganha o salário, no imposto de renda
~respo | Responsável | é um terceiro que a lei manda pagar | a empresa que desconta o imposto do salário
~imov | Compra de imóvel | as dívidas passam ao comprador, salvo prova de quitação no título | IPTU antigo de R$ 5 mil
~hasta | Leilão judicial | a dívida sai do preço pago, e o arrematante recebe o imóvel livre | R$ 15 mil tirados dos R$ 200 mil
~133 | Compra de empresa | quem compra e continua o negócio responde: por inteiro se o vendedor parar; em segundo lugar se ele continuar ou voltar em 6 meses | vendedor reabriu em 4 meses
~subs | Responsabilidade subsidiária | só se cobra depois de tentar o devedor principal | o vendedor só tinha R$ 10 mil; o resto vai ao comprador
~falen | Compra em falência | em leilão judicial, o comprador não herda as dívidas, salvo sócio ou parente do devedor | terceiro: livre. Irmão do dono: responde
~135 | Responsabilidade do administrador | exige excesso de poder ou violação da lei ou do contrato; dever sem ter caixa não basta | gerente que fraudou, sim
~diss | Dissolução irregular | é fechar sem dar baixa; presume-se violação da lei (Súmula 435 do STJ) | endereço virou salão vazio
~objet | Infração sem intenção | a multa independe de querer errar e de causar prejuízo | declaração atrasada por doença
~denun | Denúncia espontânea | confessar e pagar tudo antes do fisco afasta a multa; não vale para o que já foi declarado nem com parcelamento | esqueceu nota de R$ 1.000 e pagou por conta própria
~herd | Herdeiro | responde até o valor que recebeu, inclusive por fato lançado depois da morte | herdou R$ 50 mil: até R$ 50 mil
~134 | Terceiros do art. 134 | pais, tutores, administradores e outros respondem se falharam e se não der para cobrar do contribuinte; das multas, só a de mora | mãe que não pagou o IPTU do filho
~132 | Fusão e incorporação | a empresa que fica responde por tributos e multas da que sumiu | R$ 1 milhão mais R$ 300 mil de multa
~contin | Sócio que continua | se um sócio segue a mesma atividade, a nova empresa responde | padaria que fecha e reabre
~stfre | Substituição para frente | recolhe-se antes, pelas vendas que ainda virão | a fábrica paga pelo bar
~sttr | Substituição para trás | paga-se depois, pelas vendas já feitas; é o diferimento | o laticínio paga pelo produtor de leite
aut4/1 contri,respo | Errado: essa é a definição de contribuinte. | =
aut4/2 imov | Certo: a dívida acompanha o imóvel, a não ser que o título prove a quitação. | =
aut4/3 hasta | Errado: no leilão, o fisco recebe do preço, e não do arrematante. | =
aut4/4 133,subs | Errado: o vendedor voltou a trabalhar em menos de 6 meses, então Ana só responde depois dele. | =
aut4/5 135 | Errado: falta de dinheiro não é violação da lei. | =
aut4/6 diss,135 | Certo: sumir do endereço sem avisar faz presumir o fechamento irregular. | =
aut4/7 objet | Errado: em regra, a multa não depende de intenção. | O contador adoeceu e a declaração atrasou três dias. Ninguém quis enganar o fisco, mas a multa de atraso é devida.
aut4/8 denun | Errado: o imposto já estava declarado, então não havia nada a revelar ao fisco. | =
aut4/9 herd | Certo: o limite é o que ele recebeu. | =
seec2020/126 134 | Certo: ele pode responder pelos tributos, mas só pela multa de atraso, não pela punitiva. | =
seec2020/127 objet | Errado: a infração existe mesmo sem prejuízo ao fisco. | =
seec2020/129 contin | Errado: se um sócio continua o mesmo negócio, a empresa nova assume a dívida. | =
sefazce2021/122 herd | Errado: vale a data do fato, e não a do lançamento. | =
mais3/1 stfre,sttr | Errado: para frente é antes; pagar depois é a substituição para trás. | A cervejaria recolhe hoje o ICMS que o bar só deveria quando vendesse. Isso é para frente. O leite pago depois pelo laticínio é para trás.
mais3/2 contri,respo | Certo: a diferença é a ligação direta com o fato gerador. | =
mais3/3 133 | Certo: se o vendedor parou tudo, sobra só o comprador. | =
mais3/4 falen | Errado: na falência, o leilão entrega o bem sem as dívidas, salvo fraude. | =
mais3/5 134 | Errado: deles só se cobra a multa de atraso. | O filho de 5 anos tem um imóvel e a mãe não pagou o IPTU. Ela pode responder pelo imposto e pela multa de mora, mas não por multa punitiva.
mais3/6 135 | Certo: responde quem administra e viola a lei, e não quem só tem cotas. | Rita tem 10% da empresa e nunca administrou. A empresa deve R$ 50 mil. O fisco não pode cobrar dela só por ser sócia.
mais3/7 denun | Certo: confissão, pagamento completo e antes do fisco. | =
mais3/8 132 | Errado: as multas também passam à empresa que incorporou. | =
`);
})();
