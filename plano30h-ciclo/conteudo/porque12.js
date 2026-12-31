/* Resposta direta, conceitos e exemplo de cada questão de Economia. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("ECO.merc", `
~cperf | Concorrência perfeita | muitas empresas com produto igual; ninguém escolhe o preço | produtor de soja
~cmono | Concorrência monopolística | muitas empresas com produtos parecidos, mas não iguais | hamburguerias da rua
~monop | Monopólio | uma só empresa; produz até a receita marginal igualar o custo marginal, e cobra mais que o custo | custo 20 e preço 60
~lecon | Lucro econômico | o que sobra depois de pagar também o que o dono ganharia em outro lugar | zero não é prejuízo
~pmort | Peso morto | ganho que ninguém recebe, porque trocas deixaram de ocorrer | quem pagaria 30 não compra a 40
~bert | Bertrand | empresas brigam por preço até ele chegar ao custo | dois postos vizinhos
~disc | Discriminação de preços | 1º grau: por pessoa. 2º: por quantidade. 3º: por grupo | meia-entrada
~cvme | Fechar ou não | no curto prazo, fica aberta se o preço cobre o custo variável médio | preço 9 e variável 8
~lern | Índice de Lerner | (preço − custo marginal) ÷ preço; quanto maior, mais poder | 60 e 20: 0,67
~nash | Equilíbrio de Nash | ninguém melhora mudando sozinho | duas empresas anunciando
~mnat | Monopólio natural | custo fixo enorme e custo médio que cai com a escala | rede de água
~cart | Cartel e Cournot | cartel age como monopólio; em Cournot, cada empresa escolhe a quantidade | 45 e 60 unidades
aut1/1 cmono,lecon | Certo: o lucro extra atrai rivais até desaparecer. | =
aut1/2 monop | Errado: ele iguala a receita marginal ao custo marginal, e não o preço. | =
aut1/3 pmort,monop | Certo: 20 × 20 ÷ 2 = 200. | Com concorrência, vendem-se 40 unidades a 20. Com monopólio, 20 unidades a 40. As 20 vendas perdidas valiam, juntas, 200.
aut1/4 bert | Errado: a briga leva o preço ao custo, e o lucro econômico vai a zero. | =
aut1/5 disc | Certo: o preço muda conforme o grupo. | =
aut1b/1 cvme | Certo: produzir paga parte do custo fixo, que existe de qualquer jeito. | =
aut1b/2 lern | Errado: índice maior indica mais poder de mercado. | =
aut1b/3 nash | Certo: essa é a definição. | =
mais1/1 cperf | Certo: ela é pequena demais para mexer no preço. | =
mais1/2 mnat | Errado: surge quando o custo médio cai com a escala. | Uma rede de água custa R$ 1 milhão. Com 10 mil casas, são R$ 100 por casa. Com 100 mil, R$ 10. Uma segunda rede encareceria tudo.
mais1/3 cart | Certo: o cartel segura a produção para manter o preço alto. | =
mais1/4 cmono,monop | Errado: isso descreve o monopólio. | =
mais1/5 cperf,lecon | Errado: a entrada de rivais leva o lucro econômico a zero. | =
mais1/6 disc | Certo: o preço muda com a quantidade comprada. | O mercado vende um sabonete por R$ 3 e três por R$ 6. Quem leva mais paga menos por unidade: segundo grau.
mais1/7 mnat | Certo: o custo marginal é menor que o médio e não paga a rede. | =
mais1/8 cvme | Errado: só fecha se o preço não cobrir o custo variável médio. | =
mais1/9 nash | Certo: cada um pensa em si, e os dois acabam pior. | =
mais1/10 pmort | Errado: o lucro a mais só muda de bolso; peso morto é o que se perde. | =
`);
  W("ECO.pol", `
~mult | Multiplicador | 1 ÷ (1 − parte da renda que se consome); mostra quanto a renda cresce | consumo de 0,8: 5
~orce | Gasto e imposto iguais | a renda sobe o mesmo valor, porque parte do imposto sairia da poupança | +500 − 400 = +100
~aber | Mercado aberto | Banco Central vende título e tira dinheiro; compra título e põe dinheiro | venda de R$ 1 bilhão
~comp | Depósito compulsório | parte dos depósitos que o banco não pode emprestar | com 20%, empresta 80 de 100
~islm | IS-LM | gasto público maior eleva a renda e os juros | obras de R$ 50 bilhões
~armad | Armadilha da liquidez | juros já no mínimo: moeda a mais fica parada, e só o gasto público funciona | juros perto de zero
~flut | Câmbio flutuante com capital livre | política monetária funciona; a fiscal, não | dólar sobe e a exportação cresce
~fixo | Câmbio fixo com capital livre | política fiscal funciona; a monetária, não | Banco Central compra dólar e solta reais
~desv | Desvalorização | precisa-se de mais reais por dólar; importado encarece | celular de 1.000 para 1.200
~desl | Efeito deslocamento | gasto público eleva os juros e afasta investimento privado | a fábrica que renderia 12%
aut2/1 mult | Certo: 1 ÷ 0,2 = 5, e 5 × 100 = 500. | O governo paga R$ 100 milhões por uma obra. Quem recebeu gasta 80; quem recebeu esses 80 gasta 64; e assim por diante, até somar 500.
aut2/2 orce | Errado: a renda sobe o mesmo valor do gasto. | O governo cobra R$ 100 e gasta R$ 100. O gasto cria 500 de renda. O imposto tira só 400. Sobram 100 a mais.
aut2/3 aber | Errado: quem compra paga, e o dinheiro sai de circulação. | =
aut2/4 comp | Certo: sobra menos dinheiro para emprestar. | =
aut2/5 islm | Certo: mais renda pede mais moeda, e os juros sobem. | =
aut2/6 armad | Errado: é a fiscal que funciona nesse caso. | =
aut2/7 flut | Certo: a monetária mexe no câmbio a favor da renda, e a fiscal, contra. | Os juros caem, os dólares saem e o real desvaloriza. A fábrica exporta mais e contrata. Com gasto público, o real valoriza e a exportação cai.
aut2/8 desv | Errado: o importado fica mais caro e empurra os preços para cima. | =
aut2/9 desl | Certo: o governo disputa o crédito e encarece o dinheiro. | =
sefazce2021/58 fixo | Errado: no câmbio fixo, a política fiscal é forte e a renda sobe. | O governo faz obras de R$ 1 bilhão. Entram dólares, e o Banco Central os compra com reais novos. São dois empurrões na renda.
sefazce2021/59 flut | Certo: juros menores levam a dólar mais alto e a mais exportação. | =
mais1/1 comp | Certo: mais dinheiro fica parado no Banco Central. | =
mais1/2 aber | Errado: ele entrega o título e recolhe o dinheiro. | O Banco Central vende R$ 1 bilhão em títulos. Os bancos pagam e ficam com menos para emprestar. O crédito fica mais caro.
mais1/3 mult | Certo: 1 ÷ 0,25 = 4, e 4 × 100 = 400. | De cada real que recebem, as pessoas gastam 75 centavos. Os R$ 100 do governo viram 100 + 75 + 56 + …, até somar 400.
mais1/4 orce | Errado: no modelo simples, a renda sobe o mesmo valor. | =
mais1/5 desl | Certo: é a definição do efeito. | =
mais1/6 armad | Errado: ela perde a força, porque os juros não caem mais. | =
`);
  W("ECO.prod", `
~marg | Produto marginal | quanto o último trabalhador acrescenta | de 300 para 390: 90
~medio | Produto médio | total dividido pelo número de trabalhadores; cai quando o marginal é menor que ele | 390 ÷ 3 = 130
~decr | Rendimento decrescente | um fator fica fixo e o outro cresce; cada novo ajuda menos | um forno e mais padeiros
~esca | Rendimento de escala | todos os fatores crescem juntos; na função, somam-se os expoentes | 0,6 + 0,7 = 1,3: crescente
~isoq | Isoquanta | combinações de fatores que dão a mesma produção | 100 pães de dois jeitos
~leon | Fatores em proporção fixa | aumentar só um não adianta; a curva tem forma de L | um táxi e um motorista
~estag | Estágio II | do ponto em que o produto médio é máximo até o marginal zerar | do 3º ao 9º padeiro
~longo | Longo prazo | tempo em que todos os fatores podem mudar, sem relação com o calendário | barraca e usina
~otimo | Menor custo | o último real rende o mesmo em trabalho e em capital | 5 e 3: ainda não chegou
aut3/1 decr,esca | Errado: ao menos um fator precisa ficar fixo. | =
aut3/2 marg | Certo: a partir daí, mais gente não acrescenta nada. | =
aut3/3 esca | Certo: a soma dos expoentes, 1,3, passa de 1. | A empresa dobra as máquinas e os trabalhadores. A produção fica cerca de 2,46 vezes maior. Cresceu mais que o dobro.
aut3/4 medio | Errado: quem fica abaixo da média puxa a média para baixo. | A média da turma é 7. Entra um aluno com nota 5. A média cai. Com o trabalhador que produz menos, é igual.
aut3/5 leon | Errado: a forma de L mostra fatores que só funcionam juntos. | =
aut3/6 estag | Certo: antes disso vale contratar mais; depois, a produção cai. | Até o 3º padeiro, a média ainda sobe: compensa contratar. Depois do 9º, o total cai: não compensa. A escolha fica entre os dois.
aut3/7 longo | Errado: é quando tudo pode mudar, seja em uma semana ou em dez anos. | =
sefazce2021c/113 leon | Certo: um não faz o papel do outro. | =
mais6/1 marg | Certo: 390 − 300 = 90. | Dois trabalhadores faziam 300 peças. Entra o terceiro, e saem 390. O que ele acrescentou, 90, é o produto marginal.
mais6/2 otimo | Errado: trabalho rende 5 por real e capital, 3; vale trocar. | =
mais6/3 isoq | Certo: muda a mistura, e a produção é a mesma. | =
`);
  W("ECO.moeda", `
~aber | Compra de títulos | o Banco Central paga e põe dinheiro na economia | R$ 1 bilhão a mais
~mult | Multiplicador bancário | 1 ÷ taxa de reservas | 1 ÷ 0,20 = 5
~infl | Inflação | alta geral e contínua dos preços; um produto só não basta | só o tomate subiu
~desin | Desinflação e deflação | desinflação: preços sobem mais devagar. Deflação: preços caem | de 8% para 4%; −1%
~real | Ganho real | (1 + rendimento) ÷ (1 + inflação) − 1 | 1,12 ÷ 1,05: 6,67%
~oliv | Efeito Olivera-Tanzi | com inflação alta, imposto pago com atraso vale menos | 100 que valem 90,91
~cust | Inflação de custos e de demanda | custos: produzir ficou caro. Demanda: gente demais comprando | petróleo mais caro
~quant | Teoria quantitativa | moeda × velocidade = preços × produção | moeda dobra, preço dobra
~agre | M1 e M2 | M1: dinheiro na mão e em conta-corrente. M2: soma poupança e outros | 500 e 1.000
~meta | Meta de inflação | usa o IPCA, é contínua desde 2025: 3%, com margem de 1,5 ponto | seis meses fora: descumprida
~func | Funções da moeda | medir valor, pagar e guardar | etiqueta, caixa e gaveta
~comp | Compulsório | maior: menos moeda. Menor: mais moeda | 20% para 25%
aut4/1 aber | Errado: quem compra paga, então a moeda aumenta. | =
aut4/2 mult | Certo: 1 ÷ 0,20 = 5, e 5 × 100 = 500. | Ana deposita R$ 100. O banco guarda 20 e empresta 80. Os 80 voltam como depósito, e 64 são emprestados. A soma chega perto de 500.
aut4/3 infl | Errado: só um produto subiu; inflação é alta geral. | =
aut4/4 desin | Errado: os preços ainda sobem, só que mais devagar. | =
aut4/5 real | Certo: o ganho real é de 6,67%. | =
aut4/6 oliv | Certo: o governo recebe o mesmo número, que compra menos. | =
aut4/7 cust | Errado: a produção encareceu; é inflação de custos. | =
aut4/8 quant | Certo: se produção e velocidade não mudam, só o preço pode mudar. | Há 200 pães e 100 moedas que giram quatro vezes: cada pão custa 2. Com 200 moedas e os mesmos pães, cada um custa 4.
aut4/9 agre | Errado: poupança rende juros e fica no M2. | João tem R$ 500 na conta-corrente e R$ 1.000 na poupança. Só os 500 entram no M1. Os 1.000 aparecem no M2.
mais6/1 meta | Errado: usa o IPCA e é acompanhada todos os meses. | =
mais6/2 func | Certo: os preços servem para comparar valores. | =
mais6/3 comp | Errado: para reduzir a moeda, ele aumenta o compulsório. | =
`);
  W("ECO.falhas", `
~bpub | Bem público | não rival (um usa e não tira do outro) e não excludente (não dá para impedir) | farol, iluminação da rua
~rcom | Recurso comum | rival, mas sem como impedir o uso | peixes do mar
~clube | Bem de clube | não rival, mas quem não paga fica de fora | TV por assinatura
~extn | Externalidade negativa | dano a terceiros que não entra no custo; o mercado produz demais | fumaça da fábrica
~extp | Externalidade positiva | ganho para terceiros; o mercado produz de menos | vacina
~sele | Seleção adversa | informação escondida antes do contrato atrai o pior risco | plano de saúde
~coas | Coase | com direitos definidos e negociação barata, as partes resolvem sozinhas | vizinho e som alto
~mnat | Monopólio natural | uma empresa só atende mais barato que duas | rede de água
~caro | Carona | quem usa sem pagar; aparece mais em grupos grandes | queima de fogos
aut5/1 bpub | Errado: o que conta é a natureza do bem, e não quem o fornece. | O posto público dá um remédio a Ana. Aquela caixa não serve mais para Beto: é rival. Não é bem público em economia.
aut5/2 rcom | Errado: o peixe que um pesca falta ao outro; é recurso comum. | Dez barcos pescam sem limite. Cada peixe levado por um é um peixe a menos para os outros, até acabar. Falta a não rivalidade.
aut5/3 extn | Certo: o dano não aparece no custo da empresa. | =
aut5/4 sele | Certo: quem tem mais risco sabe disso e corre para contratar. | =
aut5/5 coas | Errado: tributo é a saída de Pigou; Coase mostra que um acordo pode bastar. | O bar faz barulho. O vizinho aceita R$ 60 por mês para tolerar até as 22h. Os dois ficam satisfeitos, sem governo nem imposto.
aut5/6 clube | Certo: um assiste sem atrapalhar o outro, mas só quem paga. | Sua TV ligada não piora o sinal do vizinho. Se ele não pagar, porém, a operadora corta. É bem de clube.
aut5/7 mnat | Errado: dividir o mercado aumenta o custo médio. | Uma rede de água atende a cidade a R$ 2 por mil litros. Com duas redes, há canos dobrados, e o custo sobe para R$ 3,50.
aut5/8 caro,bpub | Certo: se não dá para cobrar, a empresa não tem por que oferecer. | =
sefazce2021/26 extp | Certo: quem decide só conta o próprio ganho e faz pouco. | =
sefazce2021c/111 caro | Errado: aparece mais em grupos grandes, onde ninguém nota a falta. | =
`);
  W("ECO.contas", `
~pib | PIB pela despesa | consumo + investimento + governo + exportação − importação | 60 + 20 + 18 + 12 − 10 = 100
~pnb | Interno e nacional | nacional = interno − renda líquida enviada ao exterior | 1.000 − 30 = 970
~liq | Bruto e líquido | líquido = bruto − depreciação | 970 − 70 = 900
~cf | Preço de mercado e custo de fatores | tira impostos indiretos e soma subsídios | 900 − 120 + 20 = 800
~trans | Transferência | pagamento sem produção em troca; não entra no PIB | aposentadoria
~usado | Bem usado | já foi contado quando novo; entra só a comissão | apartamento de 300 mil
~esto | Estoques | o que foi feito e não vendido conta como investimento | 90 vendidos e 10 no depósito
~defl | Deflator | PIB nominal ÷ PIB real × 100 | 120 ÷ 100: 120
~poup | Poupança externa | investimento menos poupança interna; igual ao déficit externo | 20 − 17 = 3
~l45 | Linha de 45 graus | nela, consumo é igual à renda; abaixo dela, sobra poupança | 1.000 e 800
~media | PIB por habitante | é média e esconde a desigualdade | 0 e 100: média 50
aut6/1 pnb,liq,cf | Certo: 1.000 − 30 − 70 − 120 + 20 = 800. | O país produz 1.000. Manda 30 para fora, gasta 70 repondo máquinas, tira 120 de impostos embutidos e soma 20 de ajuda. Restam 800.
aut6/2 trans | Errado: o aposentado não produz nada em troca; é transferência. | =
aut6/3 usado | Errado: o prédio já foi contado no ano em que foi feito. | O apartamento de 2010 muda de dono por R$ 300 mil. Entra no PIB de hoje só a comissão de R$ 15 mil do corretor.
aut6/4 esto | Certo: foi produzido no ano e precisa ser contado. | =
aut6/5 pnb | Errado: o que sai diminui o produto nacional, que fica menor. | A economia produz 1.000 dentro do país. As empresas estrangeiras mandam 30 de lucro para fora. O PNB é 970, menor que o PIB.
aut6/6 defl | Certo: 120 ÷ 100 × 100 = 120. | Com os preços de hoje, a produção vale 120. Com os preços do ano-base, valeria 100. A diferença, 20%, é só preço.
aut6/7 pib | Errado: tira-se porque já estavam somadas no consumo e no investimento. | Lia compra um celular importado por R$ 2 mil. O consumo sobe 2 mil, e a importação tira 2 mil. A produção do país não mudou.
aut6/8 poup | Certo: 20 − 17 = 3, que vieram de fora. | O país investe 20 e só poupou 17. Os 3 que faltam vêm de estrangeiros. Isso aparece como déficit externo de 3.
sefazce2021c/114 l45 | Certo: o consumo é menor que a renda, e a diferença é poupança. | =
mais6/1 liq | Certo: 970 − 70 = 900. | A produção nacional foi 970. As máquinas se gastaram em 70. Tirando esse desgaste, o produto líquido é 900.
mais6/2 media | Errado: a média não mostra como a renda se divide. | =
mais6/3 pib | Certo: 60 + 20 + 18 + 12 − 10 = 100. | Famílias gastam 60, empresas investem 20, governo compra 18. O país vende 12 para fora e compra 10 de fora. Soma: 100.
`);
  W("ECO.deficit", `
~prim | Resultado primário | receitas − despesas, sem contar juros | 110 − 100 = +10
~nomi | Resultado nominal | primário menos todos os juros | 10 − 40 = −30
~oper | Resultado operacional | conta só os juros reais, sem a parte da inflação | juros 40, inflação 25: conta 15
~esta | Estabilizar a dívida | superávit necessário = (juro real − crescimento) × dívida | (5 − 2)% × 80 = 2,4
~tanzi | Tanzi e Patinkin | Tanzi: a inflação reduz o valor da receita. Patinkin: reduz o valor da despesa | imposto atrasado; salário atrasado
~liqb | Dívida bruta e líquida | líquida desconta o que o governo tem a receber e as reservas | deve 100 e tem 100 em dólar
~acima | Acima e abaixo da linha | acima: receitas e despesas, mostra a causa. Abaixo: variação da dívida | ICMS caiu ou gasto subiu
~cromp | Operação compromissada | o Banco Central vende título e promete recomprar; entra na dívida bruta | R$ 100 bilhões
~desl | Efeito deslocamento | dívida pública sobe os juros e afasta o investimento privado | padaria adia o forno
~ricar | Equivalência ricardiana | as famílias guardam o imposto cortado, porque ele voltará | guarda os R$ 100
~nfsp | Necessidade de financiamento | quanto o governo precisa tomar emprestado; positiva é déficit | resultado −30: necessidade +30
aut7/1 prim,nomi | Certo: basta que os juros sejam maiores que a sobra. | A família ganha 5.000 e gasta 4.900: sobram 100. Mas deve 300 de juros. No total, faltam 200. Com o governo é igual.
aut7/2 oper,prim | Errado: ele mantém os juros reais; quem tira todos é o primário. | O governo pagou 40 de juros, e 25 só repõem a inflação. O resultado operacional conta os outros 15. O primário não conta nada.
aut7/3 esta | Certo: 3% de 80 dá 2,4. | A dívida é 80. Os juros a fazem crescer 5%, e a economia cresce 2%. A diferença, 3% de 80, precisa ser poupada: 2,4.
aut7/4 tanzi | Errado: Tanzi trata da receita; o da despesa é Patinkin. | O imposto de janeiro, pago em março, compra menos: Tanzi. O salário que o governo atrasa também vale menos: Patinkin.
aut7/5 liqb | Errado: a dívida e as reservas sobem juntas, e a líquida fica igual. | O governo toma 100 em reais e compra 100 em dólares. Deve 100 e tem 100. A líquida não muda; a bruta sobe 100.
aut7/6 acima | Certo: ele mostra de onde veio a mudança. | O déficit cresceu 20. Pelo critério acima da linha, vê-se que o ICMS caiu 20. Abaixo da linha, só se veria a dívida maior.
sefazce2021c/122 cromp,liqb | Certo: elas entram na bruta, que não desconta nada. | =
mais6/1 desl | Certo: o crédito encarece e a empresa desiste. | =
mais6/2 ricar | Errado: as famílias guardam o dinheiro, e a demanda não muda. | A família recebe R$ 100 de corte de imposto. Sabe que o governo cobrará depois. Guarda os R$ 100 e continua comprando o mesmo.
mais6/3 prim,nomi | Errado: o primário é +10; −30 é o nominal. | O governo arrecada 110 e gasta 100: sobra 10 no primário. Paga 40 de juros: faltam 30 no nominal.
mais6/4 nfsp | Certo: precisar de empréstimo é ter déficit. | O governo gastou 130 e arrecadou 100. Precisa tomar 30. A necessidade de financiamento é +30, e o resultado é −30.
`);
  W("ECO.dem", `
~move | Mover-se na curva | só o preço do próprio bem faz isso | café mais barato
~desl | Deslocar a curva | renda, gosto e preço de outros bens | salário maior
~equi | Equilíbrio | preço em que a procura é igual à oferta | 100 − 2P = 10 + P: P = 30
~teto | Preço máximo e mínimo | máximo abaixo do equilíbrio gera falta; mínimo acima gera sobra | teto 20 e equilíbrio 30
~infe | Bem inferior | a procura cai quando a renda sobe | macarrão instantâneo
~giff | Bem de Giffen | inferior tão importante que a procura sobe com o preço | pão de família muito pobre
~incid | Quem paga o imposto | o lado que reage menos ao preço | comprador de remédio
~subst | Substitutos e complementares | substituto: um encarece, o outro vende mais. Complementar: vende menos | manteiga e margarina; carro e gasolina
~copo | Custo de oportunidade | valor da melhor alternativa deixada de lado | salário de R$ 3 mil
~fpp | Fronteira de produção | sobre ela, tudo é bem usado; dentro, há sobra de recursos | 100 cadeiras e 50 mesas
aut8/1 move,desl | Errado: o preço do próprio bem só faz andar na mesma curva. | O café cai de R$ 20 para R$ 15, e Ana compra 5 pacotes em vez de 3. A curva é a mesma. Se o salário subisse, aí ela se deslocaria.
aut8/2 equi | Certo: 90 = 3P, então P = 30 e a quantidade é 40. | A R$ 30, os clientes querem 40, e os vendedores oferecem 40. A R$ 20, quereriam 60 e haveria só 30: faltariam 30.
aut8/3 teto | Errado: acima do equilíbrio, o teto não muda nada. | O pão custa R$ 30, e a lei proíbe cobrar mais de R$ 40. Ninguém precisa mudar o preço. Falta só com teto abaixo de 30.
aut8/4 giff,infe | Certo: para ser de Giffen, precisa ser inferior e pesar muito no orçamento. | =
aut8/5 incid | Certo: paga mais quem tem menos como fugir. | O remédio sobe R$ 10 de imposto. O doente precisa dele e paga R$ 9. O vendedor absorve só R$ 1.
aut8/6 subst | Errado: são usados juntos, então a procura por carro cai. | A gasolina vai de R$ 6 para R$ 9. Usar o carro fica caro, e menos gente compra. Já o carro elétrico, que substitui, vende mais.
sefazce2021c/112 infe,giff | Errado: bem inferior se define pela renda, e não pelo preço. | =
mais2/1 copo | Certo: o salário perdido é o preço de estudar. | =
mais2/2 desl | Errado: a renda desloca a curva inteira. | =
mais2/3 infe | Certo: mais renda e menos compra é a marca do bem inferior. | Carlos ganha mais e deixa o ônibus para usar carro. A renda subiu, e a procura por ônibus caiu. O ônibus é bem inferior.
mais2/4 subst | Certo: quem achou a manteiga cara leva margarina. | =
mais2/5 teto | Certo: o preço alto anima quem vende e afasta quem compra. | =
mais2/6 equi | Certo: P = 20, e 120 − 60 = 60. | A R$ 20, os compradores querem 60, e os vendedores oferecem 20 + 40 = 60. As duas contas batem.
mais2/7 incid | Errado: os dois dividem, conforme quem reage menos ao preço. | =
mais2/8 fpp | Certo: dava para produzir mais com o que se tem. | =
`);
  W("ECO.bpag", `
~rprim | Renda primária | juros, lucros e salários pagos entre países | juros de 5 sobre empréstimo de 100
~rsec | Renda secundária | dinheiro sem nada em troca | remessa para a mãe
~serv | Serviços | viagens, fretes, seguros | hotel no exterior
~cfin | Conta financeira | empréstimos e investimentos: o principal | 100 emprestados
~pext | Déficit corrente | gastou com o exterior mais do que recebeu; usa poupança externa | −20 e +20
~resi | Residente | só entra transação entre residente e não residente | filial no Brasil é residente
~idir | Investimento direto | a partir de 10% dos votos; menos que isso é carteira | 15% e 2%
~estq | Fluxo e estoque | o balanço mostra o que ocorreu no ano; a posição internacional, o saldo na data | dívida em 31/12
~base | Dólar e base monetária | o Banco Central compra dólar e paga com reais novos | US$ 1 bilhão: R$ 5 bilhões
~pnb | PIB e PNB | quem envia mais renda do que recebe tem PNB menor | 100 e 97
aut9/1 rprim,cfin | Errado: juros são renda primária; só o principal é da conta financeira. | A empresa devolve US$ 100 e paga US$ 5 de juros. Os 100 vão para a conta financeira. Os 5, para a renda primária.
aut9/2 pext | Certo: o país gastou mais do que tinha, e alguém de fora cobriu. | O país investe 20% do PIB e poupa 17%. Os 3% que faltam vêm do exterior. Esse é o déficit em transações correntes.
aut9/3 resi | Errado: a filial é residente, e a venda ocorre toda dentro do país. | A montadora estrangeira fabrica em São Paulo e vende a um goiano: não entra. Quando manda o lucro para a matriz: entra.
aut9/4 idir | Certo: com 10% ou mais dos votos, é investimento direto. | Um grupo estrangeiro compra 15% dos votos e passa a influir na empresa: direto. Um fundo compra 2% na bolsa: carteira.
aut9/5 estq | Errado: ele mostra o movimento do ano, e não o saldo da dívida. | Em 2026, entraram 30 de empréstimos: isso é fluxo. Em 31/12, o país devia 300: isso é estoque.
aut9/6 rsec | Certo: é dinheiro enviado sem nada em troca. | Pedro mora em Portugal e manda US$ 1.000 para a mãe em Goiânia. Ela não vendeu nada. É renda secundária.
seec2020/53 base | Certo: ele compra os dólares e paga em reais. | =
sefazce2021c/117 pext | Certo: alguém de fora financiou os US$ 20 milhões. | =
sefazce2021c/118 pnb | Errado: o PIB fica maior que o PNB. | =
mais5/1 serv | Certo: é serviço comprado de outro país. | Ana gasta US$ 500 em hotel em Lisboa. É como importar um serviço. A conta de serviços do Brasil cai US$ 500.
mais5/2 cfin,rprim | Certo: o principal é financeiro e os juros são renda. | =
mais5/3 rprim,rsec | Errado: lucro remunera capital, então é renda primária. | =
mais5/4 estq | Errado: ela mostra o saldo em uma data. | A posição é a foto de 31/12: deve US$ 300 bilhões. O balanço de pagamentos é o filme do ano: entraram 40 e saíram 35.
`);
  W("ECO.elast", `
~epd | Elasticidade-preço | variação % da quantidade ÷ variação % do preço | 10 ÷ 5 = 2
~elin | Elástica e inelástica | maior que 1: reage muito. Menor que 1: reage pouco | marca de biscoito e remédio
~rece | Preço e receita | inelástica: subir o preço aumenta a receita. Elástica: diminui | 1.000 para 945
~linea | Demanda em linha reta | a inclinação é igual, mas a elasticidade muda em cada ponto | 4 em cima e 1 no meio
~incid | Divisão do imposto | consumidor paga oferta ÷ (oferta + demanda) | 2 ÷ 3
~cruz | Elasticidade cruzada | positiva: substitutos. Negativa: usados juntos | manteiga e margarina
~erend | Elasticidade-renda | negativa: inferior. Maior que 1: luxo | −0,3: ônibus
~extr | Casos extremos | vertical: não reage. Horizontal: reage totalmente | remédio vital e soja
~pmort | Perda do imposto | maior quando as pessoas reagem mais | imposto dobra, perda quadruplica
aut10/1 rece,elin | Certo: a quantidade cai menos do que o preço sobe. | O remédio sobe 10%, e as vendas caem 5%. De 100 unidades a R$ 10, passa a 95 a R$ 11: de 1.000 para 1.045.
aut10/2 linea | Errado: o que não muda é a inclinação. | Na demanda Q = 100 − 2P, a elasticidade é 1 quando o preço é 25 e 4 quando é 40. A reta é a mesma.
aut10/3 incid | Errado: quem recolhe não é, necessariamente, quem suporta. | A loja recolhe o imposto do cigarro. O fumante não deixa de comprar e paga quase tudo no preço. A lei só escolheu quem entrega a guia.
aut10/4 cruz | Certo: um encarece e o outro vende mais. | A manteiga sobe 10%, e a margarina vende 6% mais. Elasticidade cruzada: +0,6. São substitutas.
aut10/5 incid | Certo: 2 ÷ (2 + 1) = 2/3. | O imposto é de R$ 3 por unidade. O consumidor reage menos que o vendedor e paga R$ 2. O vendedor fica com R$ 1.
aut10/6 erend | Errado: negativa indica bem inferior. | A renda sobe 10%, e as viagens de ônibus caem 3%: −0,3. Bem de luxo faria o contrário: subiria mais de 10%.
seec2020/55 incid,elin | Errado: depende de quem tem menos como fugir. | =
mais5/1 epd | Certo: 10 ÷ 5 = 2, maior que 1. | =
mais5/2 elin | Certo: com muitas opções, é fácil trocar. | =
mais5/3 pmort | Errado: quando reagem pouco, quase nada deixa de ser vendido. | O remédio paga imposto e vende quase o mesmo: perda pequena. O biscoito paga imposto e metade dos clientes desiste: perda grande.
mais5/4 extr | Errado: a reta é horizontal; a vertical é a que não reage. | =
`);
  W("ECO.efic", `
~pare | Ótimo de Pareto | não dá para melhorar alguém sem piorar outro; não fala de justiça | 99 e 1 pode ser ótimo
~teo1 | Primeiro teorema | sem falhas, a concorrência leva a um resultado eficiente | feira com muitos vendedores
~teo2 | Segundo teorema | redistribui-se no início e o mercado chega ao ponto justo desejado | transferir renda, preço livre
~walr | Lei de Walras | se todos os mercados menos um estão equilibrados, o último também está | pão, leite e trabalho
~pmort | Peso morto do imposto | imposto × queda na quantidade ÷ 2 | 20 × 10 ÷ 2 = 100
~kald | Kaldor-Hicks | aprova se quem ganha poderia indenizar quem perde, mesmo sem pagar | ganho 100 e perda 60
~edge | Curva de contrato | pontos em que nenhuma troca melhora os dois | mesma taxa de troca para ambos
~exce | Excedente | o que o comprador economiza mais o que o vendedor ganha além do mínimo | 800 + 800
~seg | Segundo melhor | com várias falhas, corrigir só uma pode piorar | monopólio que polui
aut11/1 pare | Errado: eficiência não diz se a divisão é justa. | Um tem 99 pães, e o outro, 1. Para dar mais ao segundo, tira-se do primeiro. É ótimo de Pareto e continua injusto.
aut11/2 teo1 | Certo: é o que diz o primeiro teorema do bem-estar. | Na feira, há dezenas de barracas, e todos veem os preços. As trocas boas acontecem. Se houvesse uma só barraca, o preço alto impediria algumas.
aut11/3 walr | Certo: basta olhar dois para saber do terceiro. | Pão e leite têm oferta igual à procura. Quem não gastou a mais ali não tem como estar gastando a mais no trabalho. O terceiro também fecha.
aut11/4 pmort | Certo: a quantidade cai de 40 para 30; 20 × 10 ÷ 2 = 100. | Sem imposto, vendem-se 40. Com 20 de imposto, 30. As dez vendas perdidas geravam ganho, e metade de 200 é a perda: 100.
aut11/5 kald | Errado: basta que pudessem ser indenizados. | A obra dá ganho de 100 a uns e prejuízo de 60 a outros. Quem ganhou poderia pagar os 60 e ainda sobrariam 40. Aprova-se, mesmo sem pagar.
aut11/6 edge,pare | Certo: com taxas iguais, nenhuma troca melhora os dois. | Ana troca duas maçãs por uma pera, e Beto também aceita só isso. Não há negócio novo que agrade aos dois: estão na curva.
mais8/1 teo2 | Certo: muda-se o ponto de partida e deixa-se o mercado agir. | O governo dá renda às famílias pobres e não congela preços. Elas compram o que preferem. Chega-se a uma divisão melhor e eficiente.
mais8/2 exce | Certo: soma o ganho de quem compra com o de quem vende. | Lia pagaria R$ 80 e pagou R$ 60: ganhou 20. O vendedor aceitaria R$ 45: ganhou 15. O excedente total é 35.
mais8/3 seg | Errado: com várias falhas, corrigir uma só pode piorar. | =
mais8/4 pare | Errado: se ainda dá para melhorar alguém, não chegou ao ótimo. | =
`);
  W("ECO.func", `
~dist | Funções do governo | alocar bens, distribuir renda e estabilizar a economia | praça, IR progressivo, combate à inflação
~clube | Bem de clube | não rival, mas exclui quem não paga | TV por assinatura
~rawls | Critério de Rawls | escolhe a opção em que o mais pobre fica melhor | 30 é melhor que 10
~regr | Imposto regressivo | pesa mais, em proporção, em quem ganha menos | imposto do arroz
~soma | Quantidade ideal do bem público | soma dos benefícios de todos igual ao custo | 10 pessoas × 12 = 120
~bene | Princípio do benefício | paga quem usa | pedágio
~gini | Índice de Gini | 0 é igualdade total; 1 é desigualdade total | 0,52 é pior que 0,30
~meri | Bem meritório | pode ser vendido, mas o governo estimula pelo valor social | vacina, escola
~laff | Curva de Laffer | alíquota alta demais reduz a arrecadação | 20% para 60%
~wagn | Lei de Wagner | o gasto público cresce mais que a renda do país | +5% e +3%
aut12/1 dist | Certo: tira mais de quem tem mais e reduz a diferença. | Quem ganha R$ 2 mil não paga imposto de renda. Quem ganha R$ 30 mil paga até 27,5% sobre a parte mais alta. A distância entre os dois diminui.
aut12/2 clube | Errado: quem não paga fica sem o sinal; é bem de clube. | A operadora corta o sinal de quem atrasa. Então dá para excluir. A TV aberta, que ninguém corta, é que é bem público.
aut12/3 rawls | Certo: ele olha só para o mais pobre, que passa de 10 para 30. | Na primeira divisão, o mais pobre tem 10. Na segunda, 30. A soma cai de 100 para 80, mas, para Rawls, a segunda vence.
aut12/4 regr | Errado: o pobre gasta quase toda a renda, e paga proporção maior. | Quem ganha R$ 1.000 gasta tudo e paga R$ 100: 10%. Quem ganha R$ 10 mil gasta R$ 1 mil no mesmo e paga R$ 100: 1%.
aut12/5 soma | Certo: todos usam a mesma unidade, então somam-se os benefícios. | Um poste custa R$ 120. Dez vizinhos dão a ele valor de R$ 12 cada. A soma, 120, cobre o custo: vale instalar.
aut12/6 bene | Certo: só paga quem passa pela estrada. | Quem usa a rodovia paga R$ 10 no pedágio. Quem não viaja não paga. A cobrança segue o uso, e não a renda.
mais8/1 gini | Errado: perto de 1, a renda está muito concentrada. | =
mais8/2 meri | Certo: podem ser vendidas, mas a sociedade ganha quando todos usam. | =
mais8/3 laff | Certo: imposto exagerado desestimula e aumenta a sonegação. | =
mais8/4 wagn | Errado: ela diz que o gasto ganha peso. | O país fica 3% mais rico, e o gasto público cresce 5%. Cidades maiores pedem mais saúde, escola e fiscalização.
`);
  W("ECO.cambio", `
~trin | Trindade impossível | câmbio fixo, capital livre e juros próprios não cabem juntos | escolha dois
~flut | Câmbio flutuante | gasto público perde força, porque o real valoriza | exportação cai
~valo | Valorizar e desvalorizar | mais reais por dólar: real desvalorizado | de 5 para 6
~cj | Curva J | a balança piora antes de melhorar | contratos antigos mais caros
~ppc | Paridade do poder de compra | a moeda de quem tem mais inflação perde valor | 8% e 3%: cerca de 5%
~suja | Flutuação suja | o mercado define, com intervenções de vez em quando | leilão de dólares
~creal | Câmbio real | nominal × preço externo ÷ preço interno | 5 × 100 ÷ 125 = 4
~fixo | Defender o câmbio fixo | falta dólar: o Banco Central vende reservas | meta de R$ 5
~este | Esterilizar | vender títulos para recolher os reais da compra de dólares | entra 5 e sai 5
~mars | Marshall-Lerner | desvalorizar só ajuda se as elasticidades somarem mais de 1 | 0,7: não ajuda
aut13/1 trin | Certo: os juros próprios seriam desfeitos pela saída de capital. | O país corta os juros. Os investidores tiram dólares. Para segurar o câmbio, o Banco Central recolhe reais, e os juros voltam a subir.
aut13/2 flut | Errado: o real valoriza, a exportação cai e anula o gasto. | O governo gasta mais 100. Os juros sobem, entram dólares e o real fica caro. A fábrica exporta 100 a menos. A renda não muda.
aut13/3 valo | Errado: é preciso pagar mais reais pelo dólar, então o real perdeu valor. | O dólar vai de R$ 5 para R$ 6. O exportador que vende por US$ 100 recebia R$ 500 e passa a receber R$ 600. O real vale menos.
aut13/4 cj | Certo: os contratos antigos continuam, agora mais caros em reais. | O dólar sobe em janeiro. As máquinas já encomendadas custam mais em fevereiro. Só em junho a exportação cresce e a balança melhora.
aut13/5 ppc | Certo: os preços sobem mais aqui, então a moeda perde valor. | Aqui a inflação é de 8%, e lá, de 3%. Para as coisas custarem parecido, o dólar vai de R$ 5 para perto de R$ 5,25.
aut13/6 suja | Certo: o mercado decide, e o Banco Central entra às vezes. | Em dia de pânico, o dólar dispara. O Banco Central faz um leilão de dólares para acalmar. Nos outros dias, não interfere.
seec2020/54 trin | Certo: das três coisas, só cabem duas. | =
mais5/1 creal | Certo: o preço interno sobe, e o câmbio real cai, isto é, valoriza. | =
mais5/2 fixo | Errado: se falta, ele vende os dólares das reservas. | =
mais5/3 este | Certo: a venda de títulos recolhe os reais que ele soltou. | O Banco Central compra US$ 1 bilhão e solta R$ 5 bilhões. Depois vende R$ 5 bilhões em títulos. O dinheiro na rua volta ao que era.
mais5/4 mars | Errado: só melhora se as quantidades reagirem bastante. | O dólar sobe 10%. As exportações crescem 3%, e as importações caem 4%. A reação somada é 0,7, menor que 1. A balança não melhora.
`);
  W("ECO.custos", `
~cmar | Custo marginal e médio | o marginal corta o médio no ponto mais baixo | nota nova e média
~cvme | Fechar no curto prazo | só se o preço não cobre o custo variável médio | 25 entre 20 e 30: fica
~lprz | Longo prazo | sai se o preço fica abaixo do custo total médio | 25 e 30: sai
~lnor | Lucro econômico zero | o dono já recebe o que ganharia em outro lugar | contábil 40, alternativa 40
~cfix | Custo fixo | não muda com a produção; por unidade, cai | 100 ÷ 10 e 100 ÷ 50
~copo | Custo de oportunidade | o que se deixou de ganhar; entra no custo econômico | sala própria de R$ 3 mil
~esco | Escala e escopo | escala: mais do mesmo produto. Escopo: vários produtos juntos | pão e bolo no mesmo forno
~afun | Custo afundado | já gasto e sem volta; não deve pesar na decisão | obra de R$ 100 mil
aut14/1 cmar | Certo: enquanto o marginal é menor, puxa a média para baixo; depois, para cima. | Sua média é 7. Uma nota 6 a faz cair, e uma nota 8 a faz subir. A média só para de cair quando a nota nova é igual a ela.
aut14/2 cvme | Errado: no curto prazo, compara-se com o custo variável médio. | O preço é 25, o variável é 20 e o total, 30. Cada venda deixa 5 para o aluguel. Fechada, a loja pagaria o aluguel sem ajuda nenhuma.
aut14/3 lnor,copo | Errado: o ganho do dono já está contado no custo. | Rui lucra R$ 40 mil na loja. Empregado, ganharia R$ 40 mil. O lucro econômico é zero, mas ele está recebendo pelo seu capital e trabalho.
aut14/4 cfix,cmar | Certo: o aluguel não muda se a firma faz uma unidade a mais. | O aluguel sobe de R$ 100 para R$ 150. Fazer mais um pão continua custando a mesma farinha. Só o custo médio sobe.
aut14/5 copo | Certo: ele deixa de receber o aluguel que poderia cobrar. | Marta usa a própria sala, que renderia R$ 3 mil por mês. Ela não paga nada, mas abre mão dos R$ 3 mil. Isso é custo.
aut14/6 esco | Errado: isso é economia de escala. | A padaria faz mil pães em vez de cem, e cada um sai mais barato: escala. Usa o mesmo forno para pão e bolo: escopo.
mais8/1 cfix | Certo: o mesmo valor se divide por mais unidades. | O aluguel é R$ 100. Com dez pães, são R$ 10 por pão. Com 50 pães, R$ 2 por pão. Quanto mais produz, menos pesa.
mais8/2 afun | Errado: o que já foi gasto não volta, qualquer que seja a escolha. | =
mais8/3 lprz | Certo: ninguém aceita prejuízo para sempre. | O preço é 25, e cada unidade custa 30 no total. Acabou o contrato de aluguel, e nada mais a prende. A firma sai do mercado.
mais8/4 copo | Errado: o econômico inclui também o que se deixou de ganhar. | =
`);
})();
