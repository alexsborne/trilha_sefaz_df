/* Resposta direta, conceitos e exemplo de cada questão de Contabilidade de Custos. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("CC.class", `
~fixo | Custo fixo | o total não muda com a produção; por unidade, cai quando se produz mais | aluguel de 10 mil: 10 ou 5 por mesa
~vari | Custo variável | o total acompanha a produção; por unidade, não muda | tecido de R$ 3 por camisa
~semi | Custo semivariável | tem uma parte fixa e outra que varia | R$ 200 mais R$ 5 por m³
~prim | Custo primário | matéria-prima + mão de obra direta | 50 + 30 = 80
~trans | Custo de transformação | mão de obra direta + custos indiretos | 120 + 80 = 200
~desp | Despesa | gasto para vender ou administrar; não entra no produto | comissão do vendedor
~perda | Perda normal e anormal | a normal entra no custo; a anormal vai ao resultado | aparas e incêndio
~direto | Custo direto | dá para medir em cada produto | madeira da mesa
~indir | Custo indireto | serve a vários produtos e é repartido por um critério | aluguel do galpão, por área
~mater | Materialidade | se medir custa mais do que vale, o item pequeno vai para os indiretos | verniz de R$ 0,05
~cpv | Custo dos produtos vendidos | acabados no início + produção acabada − acabados no fim | 40 + 150 − 60 = 130
~cpa | Custo da produção acabada | em elaboração no início + gastos do mês − em elaboração no fim | 10 + 200 − 25 = 185
~fluxo | Caminho do custo | material, produto em processo, produto pronto e, na venda, resultado | bolsa vendida em julho
~depr | Depreciação da fábrica | é custo indireto do produto; só vira resultado na venda | R$ 10 por peça
aut1/1 fixo | Errado: o total é que fica igual; por unidade, ele cai. | =
aut1/2 trans,prim | Certo: 120 + 80 = 200, sem a matéria-prima. | =
aut1/3 perda | Errado: incêndio é perda anormal e vai ao resultado. | =
aut1/4 cpv | Certo: 40 + 150 − 60 = 130. | =
aut1/5 desp,vari | Errado: varia, mas acontece na venda, e não na fábrica; é despesa variável. | =
aut1b/1 cpa | Certo: 10 + 200 − 25 = 185. | =
aut1b/2 semi,fixo | Errado: tem uma parte fixa e outra variável, então é semivariável. | =
aut1b/3 depr,desp | Errado: a máquina trabalha na produção, então é custo do produto. | =
sefazce2021/100 direto,vari | Certo: mede-se em cada peça e cresce com a quantidade. | =
sefazce2021/101 desp | Certo: ela é gasto de venda, e não de produção. | =
sefazce2021/102 mater,direto,indir | Errado: “sempre” derruba; item de valor mínimo pode ir para os indiretos. | =
mais2/1 fixo | Certo: 20.000 ÷ 5.000 = 4, e 20.000 ÷ 10.000 = 2. | A fábrica paga R$ 20 mil de aluguel com qualquer produção. Dobrou as peças, e a parte de cada uma caiu de R$ 4 para R$ 2.
mais2/2 vari | Errado: o total aumenta; o unitário fica igual. | =
mais2/3 prim | Certo: 50 + 30 = 80. | A fábrica gastou 50 de couro, 30 de costureiras e 40 de luz e aluguel. O primário soma couro e costura: 80. A luz e o aluguel ficam fora.
mais2/4 perda | Errado: a perda normal faz parte de produzir e entra no custo. | =
mais2/5 indir | Certo: o aluguel serve aos três, e não dá para medir direto. | =
mais2/6 cpv | Certo: 10 + 90 − 25 = 75. | Havia 10 mil em produtos prontos e chegaram mais 90 mil da fábrica. Sobraram 25 mil no depósito. Então saíram vendidos 75 mil.
mais2/7 fluxo | Errado: antes passam pelos produtos em processo e pelos acabados. | =
mais2/8 semi | Certo: os R$ 200 são fixos, e os R$ 5 por m³ variam. | A fábrica usou 60 m³: 200 + 60 × 5 = R$ 500. No mês parado, sem usar nada, pagou só os R$ 200.
`);
  W("CC.abs", `
~abso | Custeio por absorção | o produto recebe todos os custos da fábrica, fixos e variáveis; despesas ficam fora | 20 + 10 = 30
~vari | Custeio variável | o produto recebe só o que varia; o fixo vai todo ao resultado | peça de 20
~unit | Custo unitário na absorção | variável + fixo total ÷ quantidade produzida | 6 + 40.000 ÷ 8.000 = 11
~guard | Fixo guardado no estoque | se sobra produto, parte do fixo fica nele, e o lucro da absorção é maior; sem estoque, os lucros são iguais | 200 × 10 = 2.000
~lei | Método oficial | balanço e imposto de renda exigem absorção; o variável serve à gestão | relatório para o gerente
~rate | Rateio | reparte um custo comum; muda a parte de cada produto, e não o total | 8 e 4 ou 6 e 6: sempre 12
~ocio | Ociosidade | o fixo é dividido pela capacidade normal; o que sobra vai ao resultado | 10.000 − 600 × 10 = 4.000
~armaz | Guardar produto pronto | é despesa; só é custo se for etapa da produção | vinho no barril
~dire | Custo direto | vai ao produto sem rateio | tecido da camisa
~depto | Departamentos | recebem custos antes dos produtos; os de serviço, como manutenção, repassam aos de produção | manutenção: 70% usinagem, 30% montagem
~taxa | Taxa predeterminada | custo indireto previsto ÷ base prevista, para custear antes do fim do mês | 100 mil ÷ 5.000 h = R$ 20
aut2/1 abso | Certo: custo da fábrica entra no produto, e despesa vai ao resultado. | A fábrica de mesas paga aluguel do galpão e aluguel da loja. O do galpão entra no custo de cada mesa. O da loja é despesa do mês.
aut2/2 unit | Certo: 20 + 10.000 ÷ 1.000 = 30. | Cada peça gasta R$ 20 de material. O aluguel de R$ 10 mil, dividido por 1.000 peças, dá mais R$ 10. Custo: R$ 30.
aut2/3 abso,vari | Errado: 200 × 30 = R$ 6.000; R$ 4.000 seria pelo custeio variável. | =
aut2/4 lei | Errado: o imposto de renda exige absorção. | =
aut2/5 guard | Certo: parte do fixo fica no estoque e não desconta o lucro. | =
aut2/6 rate | Errado: o total é o mesmo; muda só a divisão. | =
aut2/7 ocio | Certo: 600 × 10 = 6.000 nos produtos, e 4.000 no resultado. | =
aut2/8 armaz | Errado: o produto já está pronto; guardar é despesa. | =
seec2020/110 dire,rate | Certo: rateio é só para o indireto. | =
sefazce2021/103 depto,dire | Certo: o mesmo gasto pode ser direto para o setor e indireto para o produto. | =
sefazce2021/104 depto | Errado: são setores de serviço; o custo passa antes pelos de produção. | =
sefazce2021/105 taxa | Certo: a estimativa permite trabalhar antes do fechamento do mês. | =
mais1/1 unit | Certo: 40.000 ÷ 8.000 = 5, e 6 + 5 = 11. | A fábrica gasta R$ 6 por peça e R$ 40 mil fixos. Com 8.000 peças, cada uma leva R$ 5 do fixo. Custo: R$ 11.
mais1/2 guard | Errado: sem estoque, não há fixo guardado, e os lucros são iguais. | =
mais1/3 rate | Certo: o que um produto deixa de carregar, o outro carrega. | =
mais1/4 ocio | Errado: a ociosidade vai ao resultado, para não encarecer o estoque. | =
mais1/5 lei | Certo: as duas regras exigem incluir os custos fixos da produção. | =
mais1/6 armaz | Errado: produto pronto à espera de venda gera despesa. | =
`);
  W("CC.cvl", `
~mcu | Margem de contribuição | preço menos custos e despesas variáveis; é o que cada unidade deixa para pagar os fixos | 80 − 45 − 5 = 30
~pec | Equilíbrio contábil | fixos ÷ margem unitária; lucro zero | 10.000 ÷ 20 = 500
~pef | Equilíbrio financeiro | tira dos fixos a depreciação, que não sai do caixa, e soma dívidas a pagar | 8.000 ÷ 20 = 400
~pee | Equilíbrio econômico | soma aos fixos o retorno que o dono quer | 14.000 ÷ 20 = 700
~pers | Equilíbrio em reais | fixos ÷ percentual da margem | 30.000 ÷ 0,25 = 120.000
~muda | O que muda o equilíbrio | fixos, preço e custo variável; a quantidade vendida, não | preço sobe: equilíbrio cai
~seg | Margem de segurança | (vendas − equilíbrio) ÷ vendas; quanto se pode perder de venda | 300 ÷ 800 = 37,5%
~lucro | Lucro acima do equilíbrio | unidades a mais × margem unitária | 300 × 20 = 6.000
~mixp | Vários produtos | usa-se a margem média, pesada pela participação de cada um | 0,6 × 20 + 0,4 × 10 = 16
~ir | Lucro depois do imposto | divide-se o lucro líquido por 1 menos a alíquota | 2.100 ÷ 0,70 = 3.000
aut4/1 mcu,pec | Certo: 50 − 30 = 20, e 10.000 ÷ 20 = 500. | =
aut4/2 pef,pec | Errado: sem a depreciação, os fixos caem e o equilíbrio também. | =
aut4/3 pee | Certo: ele cobre os fixos e ainda o retorno do dono. | A confeitaria tem fixos de 10.000 e a dona quer ganhar 4.000. Cada bolo deixa 20. Ela precisa vender 700.
aut4/4 muda,seg | Errado: vender mais não muda a conta; aumenta o lucro e a folga. | =
aut4/5 seg | Certo: 300 ÷ 800 = 37,5%. | A loja vende 800 e empata em 500. Pode perder 300 vendas, que são 37,5% das 800, antes de ter prejuízo.
aut4/6 muda,mcu | Errado: margem menor exige vender mais para empatar. | O custo variável sobe de 30 para 34 e o preço fica em 50. A margem cai de 20 para 16. O empate vai de 500 para 625.
aut4/7 lucro | Certo: 300 unidades acima do equilíbrio × 20 = 6.000. | =
aut4/8 mixp | Errado: margem média de 16, e 8.000 ÷ 16 = 500. | A cada 10 vendas, 6 são de A e 4 de B. A margem média é 16. Com 500 vendas, sendo 300 de A e 200 de B, a loja empata.
aut4/9 ir | Certo: 2.100 ÷ 0,70 = 3.000, e 13.000 ÷ 20 = 650. | =
seec2020/114 seg,lucro | Errado: 3.000 ÷ 8.000 = 37,5%, que é menos de 40%. | A margem é 200.000 ÷ 5.000 = 40. Para lucrar 120.000, vendem-se 3.000 além das 5.000. A folga é 3.000 em 8.000.
sefazce2021/107 seg,pec | Errado: é de 40%; o empate está em 6.000 e a venda é de 10.000. | A margem é 35 − 20 = 15. O empate é 90.000 ÷ 15 = 6.000. Sobram 4.000 em 10.000 vendidas: 40% de folga.
mais3/1 mcu | Errado: faltou tirar a comissão; a margem é R$ 30. | A loja vende por 80. Gasta 45 com o produto e 5 com o vendedor. Sobram 30 para o aluguel e os outros fixos.
mais3/2 pers | Certo: 30.000 ÷ 0,25 = 120.000. | De cada R$ 100 vendidos, sobram R$ 25. Para juntar os R$ 30 mil dos fixos, a loja precisa vender R$ 120 mil.
mais3/3 pec | Certo: 24.000 ÷ 12 = 2.000. | Cada unidade deixa R$ 12. Com 2.000, juntam-se os R$ 24 mil dos fixos. Vendendo 2.500, as 500 a mais dão R$ 6 mil de lucro.
mais3/4 pef | Errado: 50 − 10 = 40 mil, e 40.000 ÷ 20 = 2.000. | A depreciação de 10 mil não é paga a ninguém. No caixa, os fixos são 40 mil. Vendendo 2.000, o dinheiro já empata.
mais3/5 seg | Errado: divide-se pelas vendas; 200 ÷ 1.000 = 20%. | A empresa vende 1.000 e empata em 800. Pode perder 200 vendas, que são 20% do que ela vende hoje.
mais3/6 muda | Certo: a margem cresce, e bastam menos vendas. | Os fixos são 10 mil. Com margem de 20, o empate é 500. O preço sobe 5, a margem vai a 25 e o empate cai para 400.
mais3/7 pee | Certo: 48.000 ÷ 16 = 3.000. | O dono quer tirar R$ 8 mil, além dos R$ 40 mil de fixos. São R$ 48 mil. Cada venda deixa R$ 16: faltam 3.000 vendas.
`);
  W("CC.mc", `
~marg | Margem de contribuição | preço menos gastos variáveis; o fixo rateado não entra | 100 − 40 − 10 = 50
~indi | Índice da margem | margem ÷ preço | 70 ÷ 200 = 35%
~garg | Recurso escasso | escolhe-se pela maior margem por hora ou por quilo do que falta | 30 por hora vence 25 por hora
~corta | Cortar produto | se a margem é positiva e os fixos continuam, o lucro cai | perde os 12 mil que ele cobria
~pedid | Pedido especial | com folga, basta cobrir o variável; com a fábrica cheia, some a margem que se perde | 50 + 30 = 80
~afund | Custo perdido | o que já foi gasto não conta na decisão | R$ 50 mil da máquina velha
~fazer | Fabricar ou comprar | compare a compra só com o que se deixa de gastar | 30 contra 40
~lucro | Lucro | margem total menos fixos | 28 − 20 = 8 mil
aut6/1 marg | Certo: 100 − 40 − 10 = 50; o aluguel é fixo e fica fora. | =
aut6/2 garg | Errado: vale a margem por hora, e não por unidade. | O produto A deixa 50 e usa 5 horas: 10 por hora. O B deixa 40 e usa 2: 20 por hora. Em 100 horas, B rende 2.000 e A, 1.000.
aut6/3 corta | Certo: os fixos ficam, e some quem ajudava a pagá-los. | =
aut6/4 pedid | Certo: cada unidade custa 50 a mais e traz 60. | A fábrica tem máquinas paradas. Um cliente pede 100 peças a R$ 60. O gasto novo é R$ 50 por peça. O lucro sobe R$ 1.000.
aut6/5 afund | Errado: esse valor já foi gasto e é igual em qualquer escolha. | =
aut6/6 fazer | Errado: os 15 continuam; fabricar gasta 30 e comprar gasta 40. | A empresa para de fabricar e compra por 40. Deixa de gastar 30, mas os 15 de aluguel continuam. Piorou em 10 por peça.
aut6/7 indi,lucro | Certo: 40% de 70 são 28, e 28 − 20 = 8. | =
sefazce2021/108 marg,lucro | Errado: ganha 15.000 de margem e gasta 20.000; perde 5.000. | A propaganda traz 1.000 vendas a mais, com R$ 15 de margem cada. São R$ 15 mil para pagar um anúncio de R$ 20 mil.
mais3/1 marg | Errado: o rateio do aluguel não mexe na margem. | =
mais3/2 indi | Errado: 70 ÷ 200 = 35%; os 65% são os gastos variáveis. | =
mais3/3 garg | Certo: 30 por hora contra 25 por hora. | A máquina só tem 100 horas. Fazendo A, saem 100 peças e 3.000 de margem. Fazendo o outro, saem 50 peças e 2.500.
mais3/4 fazer | Certo: compara-se 25 com 28, pois o fixo existe nos dois casos. | A empresa precisa de 1.000 peças. Fabricando, gasta 25 mil a mais. Comprando, 28 mil. Os 10 mil de fixos ela paga de qualquer jeito.
mais3/5 afund | Certo: só contam valores futuros que mudam com a escolha. | =
mais3/6 pedid | Errado: com a fábrica cheia, é preciso cobrir também a margem perdida. | A fábrica está cheia. Para atender o pedido, deixa de vender uma peça que renderia 30. O preço mínimo é 50 + 30 = 80.
mais3/7 corta | Errado: ele paga 12 mil dos fixos; sem ele, o lucro cai 12 mil. | A empresa lucra 20 mil. Corta o produto que deixava 12 mil de margem, mas o aluguel continua o mesmo. O lucro cai para 8 mil.
`);
  W("CC.var", `
~abvar | Diferença entre os métodos | na absorção, o fixo entra no produto; no variável, vai todo ao resultado do mês | peça de 30 e de 20
~difl | Diferença de lucro | fixo por unidade × variação do estoque; produção maior, absorção maior; venda maior, variável maior | 20 × 10 = 200
~indva | Indireto que varia | entra no custeio variável, porque o critério é variar, e não ser direto | energia das máquinas
~comi | Comissão | é despesa variável: reduz a margem, mas não entra no estoque | 5 por peça vendida
~sepa | Separar fixo e variável | variação do custo ÷ variação da quantidade dá o variável por unidade | 800 ÷ 100 = 8
~oficv | Uso oficial | o balanço exige absorção; o variável é interno | CPC 16
~prodx | Produzir sem vender | não muda o lucro do variável e aumenta o da absorção | fixo vai para o estoque
aut7/1 difl | Certo: fixo de 10 por unidade × 20 em estoque = 200. | A fábrica fez 100 e vendeu 80. As 20 que sobraram guardam R$ 10 de fixo cada. Esses R$ 200 ainda não descontaram o lucro da absorção.
aut7/2 indva | Errado: o indireto que varia entra. | A energia das máquinas é indireta e cresce com a produção: entra no produto. O aluguel do galpão é fixo: não entra.
aut7/3 oficv | Errado: nas publicadas, exige-se absorção. | Sobram 20 peças. No balanço, cada uma vale 30, com o fixo dentro: 600. No relatório interno, 20 cada: 400.
aut7/4 prodx | Certo: o fixo já foi todo ao resultado, e o gasto extra fica no estoque. | =
aut7/5 comi | Errado: ela só nasce na venda e não faz parte do estoque. | A peça custa 20 e a comissão é 5. No depósito, ela vale 20, porque ninguém a vendeu. Na venda por 50, a margem é 25.
aut7/6 sepa | Certo: variável de 8 por unidade; 1.500 − 800 = 700. | De 100 para 200 peças, o custo subiu 800: 8 por peça. As 100 peças gastam 800 dos 1.500. O resto, 700, é fixo.
seec2020/112 difl | Certo: lucro menor na absorção mostra que saiu fixo de estoque antigo. | =
sefazce2021/106 abvar | Errado: a diferença é o fixo por unidade, 90.000 ÷ 10.000 = 9. | =
mais4/1 difl | Certo: 100 em estoque × 20 = 2.000. | A fábrica fez 500 e vendeu 400. O fixo é 20 por peça. As 100 do estoque guardam 2.000, que só descontam o lucro quando forem vendidas.
mais4/2 abvar | Certo: o fixo é tratado como gasto do período. | A fábrica paga R$ 8 mil de aluguel e não vende nada no mês. No custeio variável, os R$ 8 mil viram resultado assim mesmo.
mais4/3 difl | Errado: sem mudança de estoque, os lucros são iguais. | A fábrica fez 100 e vendeu 100. Nenhuma peça ficou guardando custo fixo. Os dois métodos mostram o mesmo lucro.
mais4/4 sepa | Certo: 1.500 ÷ 100 = 15. | De 200 para 300 peças, o custo subiu 1.500: 15 por peça. As 200 peças gastam 3.000 dos 5.000. O fixo é 2.000.
mais4/5 abvar | Errado: a depreciação linear é fixa e fica fora do produto. | =
mais4/6 comi | Certo: só existe quando há venda. | =
`);
  W("CC.abc", `
~abc | Custeio ABC | leva os custos indiretos às atividades e, delas, aos produtos | inspecionar, comprar, preparar
~drec | Direcionador de recursos | primeiro passo: do recurso para a atividade | horas do inspetor
~dati | Direcionador de atividades | segundo passo: da atividade para o produto | número de inspeções
~conta | Conta do ABC | custo da atividade ÷ total de vezes; depois, vezes o uso de cada produto | 9.000 ÷ 30 = 300
~volu | Distorção do rateio por volume | joga custo demais no produto de grande quantidade e esconde o custo do complexo | produto raro com metade das inspeções
~agreg | Atividade que não agrega valor | o cliente não paga por ela; busca-se reduzir | transporte interno
~abm | Gestão por atividades | usa o ABC para cortar o que não agrega | reduzir retrabalho
~desv | Desvantagens | é caro, trabalhoso e exige muitos dados | 300 atividades para medir
~curva | Curva ABC | é outra coisa: separa o estoque por valor | 20% dos itens são 80% do valor
~diret | Custo direto | vai direto ao produto; o ABC cuida do indireto | madeira da mesa
aut8/1 conta | Certo: 300 por inspeção × 20 = 6.000, dividido por 100 = 60. | São 30 inspeções por R$ 9 mil: R$ 300 cada. B usou 20, ou R$ 6 mil, para 100 peças: R$ 60. A usou 10, ou R$ 3 mil, para 1.000: R$ 3.
aut8/2 diret,abc | Errado: o problema que ele resolve é o dos indiretos. | O tecido de cada camisa já se sabe quanto é. O difícil é dividir o salário de quem inspeciona dez modelos. É aí que entra o ABC.
aut8/3 drec,dati | Errado: esse é o direcionador de atividades. | O salário do inspetor vai para “inspecionar” pelas horas dele: recurso. Dali vai ao produto pelo número de inspeções: atividade.
aut8/4 agreg | Certo: o cliente não paga a mais porque a peça andou pela fábrica. | A peça anda 500 metros entre dois setores. Aproximar as máquinas poupa R$ 2 mil por mês, e o cliente nem percebe.
aut8/5 desv | Certo: é preciso mapear, medir e atualizar tudo. | Uma fábrica com 300 atividades gasta meses para medir cada uma. Só vale a pena se a informação render mais do que custa.
aut8/6 curva,abc | Errado: isso é a curva ABC de estoques. | Na curva, os parafusos caros são classe A. No custeio, mede-se quanto cada produto usa de compras e inspeções.
seec2020/113 drec,dati | Errado: a ordem está invertida. | =
mais4/1 drec,dati | Certo: recurso, atividade e produto, nessa ordem. | =
mais4/2 dati | Certo: cada pedido mostra quanto o produto usou da atividade. | =
mais4/3 volu | Errado: é o contrário; o rateio pesa no de grande quantidade. | =
mais4/4 abm | Certo: medir é ABC; agir para cortar é a gestão. | =
mais4/5 diret | Errado: a matéria-prima vai direto ao produto. | =
`);
  W("CC.padrao", `
~padr | Custo-padrão | é quanto deveria custar; serve para controlar, e pode ser usado com qualquer método de custeio | 2 kg a R$ 10
~favo | Favorável e desfavorável | gastou menos que o padrão: favorável; mais: desfavorável | padrão 60 e real 55
~vqua | Variação de quantidade | diferença de quantidade × preço padrão | 0,2 kg × 10 = 2
~vpre | Variação de preço | diferença de preço × quantidade padrão | 1 × 5 kg = 5
~vmis | Variação mista | diferença de quantidade × diferença de preço | 1 kg × 2 = 2
~efic | Eficiência da mão de obra | diferença de horas × taxa padrão | 0,5 h × 20 = 10
~taxa | Taxa da mão de obra | diferença no valor da hora | R$ 19 em vez de R$ 20
~ideal | Padrão ideal | supõe condições perfeitas; é meta de longo prazo | sem nenhuma perda
~corr | Padrão corrente | conta com as perdas normais; é meta alcançável, de curto prazo | 3% de sobra de tecido
~vvol | Variação de volume | produzir menos encarece o fixo de cada peça | 10 vira 12,50
~cpcp | Uso no estoque | aceito se ficar perto do custo real e for revisto | padrão 100, real 101
aut9/1 vqua | Certo: 0,2 kg a mais × 10 = 2, contra a empresa. | =
aut9/2 ideal,corr | Errado: essa é a definição do padrão ideal. | A costureira perfeita não perderia tecido: ideal. A fábrica sabe que perde 3% no corte e põe isso na meta: corrente.
aut9/3 favo | Certo: gastou-se menos do que o previsto. | O previsto era gastar R$ 60 por peça e gastaram-se R$ 55. São R$ 5 favoráveis. Ainda assim, vale ver se o material não piorou.
aut9/4 padr | Errado: ele é ferramenta de controle, e não método de custeio. | =
aut9/5 efic,taxa | Certo: horas medem eficiência, e a taxa padrão isola esse efeito. | O padrão eram 3 horas a R$ 20, e a equipe fez em 2,5. A meia hora poupada vale R$ 10, favorável.
aut9/6 vvol | Errado: o mesmo total dividido por menos peças dá mais por peça. | O aluguel é R$ 10 mil. Com 1.000 peças, são R$ 10 em cada. Com 800, R$ 12,50. O aluguel não mudou, mas a peça encareceu.
seec2020/115 taxa,efic | Certo: 3.240 ÷ 170 horas dão R$ 19,06. | As 300 peças pediam 150 horas, ou 3.000. A eficiência custou 400 a mais: 20 horas. Foram 170 horas por 3.240: 19,06 cada.
mais4/1 vpre | Certo: R$ 1 a mais × 5 kg = 5. | O material custaria 5 × 8 = 40 e custou 5 × 9 = 45. A quantidade foi a prevista. Os R$ 5 a mais são só do preço.
mais4/2 vmis | Certo: 1 kg a mais × R$ 2 a mais = 2. | O previsto era 3 kg a R$ 10. Usaram-se 4 kg a R$ 12. O quilo extra, pago com os R$ 2 extras, é a parte mista: R$ 2.
mais4/3 ideal,corr | Errado: quem considera perdas normais é o corrente. | A meta ideal é gastar 2 kg por peça. A corrente é 2,2 kg, porque se sabe que há sobra. Cobrar 2 kg neste mês só desanimaria a equipe.
mais4/4 efic,taxa | Errado: mudaram as horas, e isso é eficiência. | =
mais4/5 cpcp | Certo: é uma facilidade aceita quando fica perto do real. | =
mais4/6 vvol | Certo: o total é o mesmo, dividido por menos peças. | O aluguel de R$ 1.000 seria dividido por 100 peças: R$ 10. Saíram só 80: R$ 12,50. São R$ 2,50 a mais em cada uma.
`);
  W("CC.equiv", `
~equiv | Produção equivalente | transforma peças incompletas em peças inteiras de esforço | 200 a 50% = 100
~cunit | Custo por equivalente | custo total ÷ (prontas + equivalentes) | 90.000 ÷ 900 = 100
~separ | Conta separada | se o material entrou todo no início e a mão de obra aos poucos, calcula-se cada um | 1.000 para material e 900 para mão de obra
~pepsq | Equivalente no PEPS | conta só o que o mês fez; pelo custo médio, conta tudo | faltavam 60%: 60 unidades
~serv | Setor de serviço | manutenção e limpeza repassam o custo aos setores de produção, e estes, aos produtos | limpeza, corte, mesa
~seque | Rateio sequencial | setor que já distribuiu seu custo não recebe mais nada | administração antes da manutenção
~base | Base do rateio | deve ter ligação com a causa do custo | refeitório pelo número de pessoas
~ordem | Produção por ordem | encomendas diferentes; o custo se acumula por pedido | móvel sob medida
~proce | Produção contínua | produtos iguais; o custo se acumula por processo e período | cimento, refrigerante
~conta | Contas de estoque | matéria-prima, em elaboração e acabados existem nos dois sistemas | fábrica de móveis e de bebida
aut10/1 equiv,cunit | Certo: 800 + 100 = 900, e 90.000 ÷ 900 = 100. | As 200 peças pela metade equivalem a 100 inteiras. Com as 800 prontas, são 900. O custo de 90 mil dá R$ 100 por peça.
aut10/2 equiv | Errado: são 100 equivalentes × 100 = 10.000. | São 200 peças feitas pela metade, o mesmo esforço de 100 prontas. Cada uma custa R$ 100. Valem R$ 10 mil.
aut10/3 serv | Errado: antes passam pelos setores de produção. | O custo da limpeza vai para o corte e a montagem. Depois, o corte e a montagem levam seu custo total às mesas.
aut10/4 seque | Certo: a ordem é de mão única. | A administração distribui R$ 10 mil primeiro. Depois a manutenção distribui o seu, já com a parte que recebeu, e nada volta à administração.
aut10/5 separ | Certo: cada tipo de custo está em um ponto diferente. | As 200 mesas inacabadas já têm toda a madeira, mas só metade do trabalho. Contam 200 para a madeira e 100 para o trabalho.
aut10/6 proce,ordem | Errado: fluxo contínuo e igual é custeio por processo. | A fábrica de cimento faz sacos iguais o mês todo: por processo. A costureira que faz um vestido de noiva: por ordem.
seec2020/111 conta,ordem,proce | Errado: as contas existem nos dois; muda só o jeito de acumular. | =
mais4/1 equiv | Certo: 300 × 40% = 120. | As 300 cadeiras estão 40% prontas. O trabalho gasto nelas daria para fazer 120 cadeiras inteiras.
mais4/2 cunit,equiv | Certo: 700 + 100 = 800, e 48.000 ÷ 800 = 60. | São 700 prontas e 200 pela metade, que valem 100. O custo de 48 mil dividido por 800 dá R$ 60 por unidade.
mais4/3 ordem,proce | Errado: sob medida é custeio por ordem. | =
mais4/4 pepsq | Errado: neste mês só se fez o que faltava: 60. | As 100 peças chegaram 40% prontas do mês passado. Este mês fez os 60% restantes, o esforço de 60 peças inteiras.
mais4/5 base | Certo: quem come é gente, então a base é o número de pessoas. | O refeitório custa R$ 10 mil e atende 100 pessoas: R$ 100 por pessoa. O setor de 30 pessoas recebe R$ 3 mil.
`);
  W("CC.alav", `
~gao | Alavancagem operacional | margem de contribuição ÷ lucro operacional; mostra quanto o lucro reage às vendas | 20.000 ÷ 5.000 = 4
~efei | Efeito da alavancagem | variação das vendas × grau; vale para subir e para cair | 10% × 4 = 40%
~perto | Perto do equilíbrio | o grau é enorme; longe dele, cai para perto de 1 | vendas de 2.000: 1,6
~mseg | Margem de segurança | é o inverso do grau operacional | 1 ÷ 4 = 25%
~gaf | Alavancagem financeira | vem dos juros da dívida; sem dívida, o grau é 1 | empréstimo do banco
~tot | Alavancagem total | operacional × financeira | 4 × 1,25 = 5
~mark | Markup divisor | 1 menos a soma dos percentuais sobre a venda; preço = custo ÷ divisor | 90 ÷ 0,60 = 150
~alvo | Custo-alvo | preço que o mercado aceita menos o lucro desejado | 100 − 15 = 85
aut11/1 gao,efei | Certo: grau 4 × 10% = 40%. | A margem é 20.000 e o lucro, 5.000. As vendas sobem 10%: a margem vai a 22.000 e o lucro, a 7.000. Subiu 40%.
aut11/2 perto | Errado: longe do equilíbrio, o grau diminui. | Com vendas de 1.000, a margem é 20 e o lucro, 5: grau 4. Com vendas de 2.000, a margem é 40 e o lucro, 25: grau 1,6.
aut11/3 mark | Certo: 1 − 0,40 = 0,60, e 90 ÷ 0,60 = 150. | O preço é R$ 150. Impostos, comissão e lucro levam 40%, que são R$ 60. Sobram R$ 90 para o custo.
aut11/4 mseg,gao | Certo: 1 ÷ 4 = 25%. | A empresa tem grau 4. Se as vendas caírem 25%, o lucro cai 4 × 25% = 100%, ou seja, zera. Essa é a folga.
aut11/5 gaf,gao | Errado: vem dos juros; o custo fixo gera a operacional. | A empresa paga R$ 1 mil de juros por mês, venda ou não. Se o lucro da operação cai, o dos donos cai mais ainda. Isso é a financeira.
aut11/6 alvo | Certo: começa pelo preço de mercado e chega ao custo máximo. | O mercado paga R$ 100 pela mochila e a empresa quer R$ 15 de lucro. O projeto precisa caber em R$ 85.
mais8/1 efei | Certo: 4 × 10% = 40%. | O lucro era R$ 5.000. As vendas crescem 10%, e o lucro cresce 40%: R$ 7.000. Se caíssem 10%, iria a R$ 3.000.
mais8/2 tot | Certo: 4 × 1,25 = 5. | As vendas sobem 10%. O lucro da operação sobe 40%. Com o efeito dos juros, o lucro dos donos sobe 50%.
mais8/3 mark | Errado: 0,40 é a soma dos percentuais; o divisor é 0,60. | O custo é R$ 60. Dividido por 0,60, dá preço de R$ 100. Os 40 restantes pagam imposto, comissão e lucro.
mais8/4 alvo | Errado: o caminho é o inverso; tira-se o lucro do preço. | O mercado paga R$ 100, e a empresa quer R$ 15. O custo não pode passar de R$ 85. Somar lucro ao custo é outro método.
`);
  W("CC.compara", `
~absor | Absorção | leva ao produto todos os custos de produção; é a exigida no balanço e no imposto de renda | 20 + 10 = 30
~varia | Variável | leva só o que varia; o fixo vai ao resultado; uso interno | 20
~rkw | RKW, ou custeio pleno | leva custos e despesas; serve para formar preço | 60 + 15 = 75
~ativ | ABC | leva os indiretos por atividade, e não só pelo volume | número de preparações da máquina
~dif | Diferença de lucro | fixo por unidade × aumento do estoque | 200 × 10 = 2.000
~garga | Gargalo | escolhe-se a maior margem por hora do recurso que falta | 12 por hora vence 10
aut12/1 dif,absor | Certo: parte do fixo fica no estoque da absorção. | Sobraram 200 peças, cada uma com R$ 10 de fixo. Na absorção, R$ 2 mil ainda não desceram ao resultado. O lucro é maior nesse valor.
aut12/2 varia,absor | Errado: a lei do imposto exige absorção. | A diretoria pode usar o relatório variável para decidir preços. O estoque declarado ao fisco leva também o aluguel da fábrica.
aut12/3 dif | Certo: 200 × 10 = 2.000. | Não é preciso saber o preço. As 200 peças paradas guardam R$ 10 cada: a absorção lucra 11.000 e o variável, 9.000.
aut12/4 ativ | Errado: usa atividades, e não só volume. | O lote de 10 peças exige a mesma preparação da máquina que o de 1.000. O ABC cobra isso do lote pequeno; o volume esconde.
aut12/5 garga | Certo: o que limita é a hora, então se compara por hora. | A deixa 60 e usa 3 horas: 20 por hora. B deixa 40 em 1 hora. Em 30 horas, A rende 600 e B, 1.200.
aut12/6 varia,absor | Errado: vão direto ao resultado; só na absorção entram no estoque. | Restam 200 peças com custo variável de 20 e fixo de 10. No variável, o estoque vale 4.000. Na absorção, 6.000.
seec2020/109 rkw,absor | Errado: o RKW inclui também as despesas. | =
mais5/1 absor,varia | Certo: 20 de variável e mais 10 de fixo por unidade. | A peça leva 12 de material e 8 de trabalho: 20. O aluguel de 5 mil dividido por 500 dá mais 10. Absorção: 30.
mais5/2 rkw | Errado: no custeio pleno elas entram. | A peça custa 30 para produzir e carrega 6 do escritório. No RKW, vale 36. Na absorção, 30.
mais5/3 ativ | Certo: primeiro a atividade, depois o produto. | Preparar a máquina custa R$ 1.000 por mês, em 20 preparações: R$ 50 cada. O produto que usou 8 recebe R$ 400.
mais5/4 garga | Errado: vale a margem por hora, e não o preço. | A custa caro e deixa 40 em 4 horas: 10 por hora. B é barato e deixa 24 em 2 horas: 12. Com a máquina cheia, faz-se B.
`);
})();
