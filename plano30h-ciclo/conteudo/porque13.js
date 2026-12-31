/* Resposta direta, conceitos e exemplo de cada questão de Matemática, Raciocínio Lógico e Estatística. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("MAT.tab", `
~cond | Condicional (se… então) | só é falsa quando a primeira parte é verdadeira e a segunda, falsa | choveu e não levei guarda-chuva
~linh | Número de linhas | 2 multiplicado por si mesmo uma vez para cada proposição diferente | 3 letras: 8 linhas
~prop | Proposição | frase que afirma algo e pode ser verdadeira ou falsa | Brasília é a capital
~nprop | O que não é proposição | ordem, pergunta, exclamação e frase com sujeito desconhecido | Estude!
~taut | Tautologia e contradição | tautologia é sempre verdadeira; contradição, sempre falsa | chove ou não chove; chove e não chove
~sufne | Suficiente e necessária | em “se P, então Q”, P é suficiente e Q é necessária | goiano e brasileiro
~some | Somente se | “P somente se Q” é “se P, então Q” | passo somente se estudo
~conj | E (também “mas”) | verdadeiro só com as duas partes verdadeiras | RG e ingresso
~excl | Ou… ou | verdadeiro só quando uma parte é verdadeira e a outra, falsa | ou viaja ou trabalha
~bic | Se e somente se | verdadeiro quando as duas partes têm o mesmo valor | ninguém foi: cumpri
aut1/1 cond | Certo: com a primeira parte falsa, a condicional nunca é falsa. | =
aut1/2 linh | Errado: são três letras diferentes, então 2 × 2 × 2 = 8 linhas. | =
aut1/3 prop,nprop | Errado: é uma ordem, e ordem não é verdadeira nem falsa. | =
aut1/4 taut,cond | Certo: se as duas são verdadeiras, a primeira também é. | =
aut1/5 sufne | Errado: ser servidora é condição necessária, e não suficiente. | =
aut1b/1 some | Certo: se foi aprovada, é porque estudou. | =
aut1b/2 conj | Errado: “mas” afirma as duas coisas, como o “e”. | João é experiente e chegou atrasado: a frase é verdadeira. Se chegou na hora, é falsa. A lógica só olha se as duas ocorreram.
aut1b/3 cond | Certo: das quatro linhas, só uma é falsa. | As linhas são VV, VF, FV e FF. A frase “se chove, molha” só é desmentida em VF: choveu e não molhou. Sobram três.
seec2020/80 linh | Errado: são duas proposições, então 2 × 2 = 4 linhas. | =
mais2/1 cond | Errado: com a primeira parte falsa, ela é sempre verdadeira. | =
mais2/2 excl | Certo: esse “ou” não aceita as duas ao mesmo tempo. | Ana diz: “ou viajo ou trabalho”. Se viajou e trabalhou de lá, descumpriu o que disse. Se fez só uma das duas, cumpriu.
mais2/3 bic | Certo: as duas têm o mesmo valor. | =
mais2/4 linh | Certo: 2 × 2 × 2 × 2 × 2 = 32. | Cada proposição pode ser V ou F. Com uma, são 2 linhas. Cada nova letra dobra: 4, 8, 16, 32.
mais2/5 taut | Errado: é sempre falsa, ou seja, uma contradição. | =
mais2/6 sufne | Certo: a segunda parte do “se… então” é a necessária. | =
mais2/7 nprop | Errado: é uma exclamação, e não uma afirmação que se possa julgar. | =
mais2/8 conj | Certo: só quando as duas são verdadeiras. | =
mais2/9 some | Errado: equivale a “se passo, então estudo”. | =
`);
  W("MAT.arg", `
~vali | Argumento válido | se as premissas fossem verdadeiras, a conclusão teria de ser; o que conta é a forma | peixe azul
~tollens | Negar o fim | se P, então Q; não Q; logo, não P: válido | não molhou, não choveu
~afir | Afirmar o fim | se P, então Q; Q; logo, P: inválido | rua molhada pelo caminhão-pipa
~nega | Negar o começo | se P, então Q; não P; logo, não Q: inválido | não é gato, mas é animal
~elim | Eliminação no “ou” | se uma opção é falsa, a outra é verdadeira | bolsa ou gaveta
~simp | Comece pela mais simples | parta da frase curta e volte pelas condicionais | C é verdadeira
~conju | Todo, algum e nenhum | desenhe círculos: um dentro do outro, cruzados ou separados | auditores dentro de servidores
~incl | “Ou” comum | aceita as duas partes verdadeiras | café ou suco
aut2/1 vali | Errado: o que conta é a forma, e não se as premissas são reais. | =
aut2/2 tollens | Certo: se tivesse viajado, haveria relatório. | =
aut2/3 afir | Errado: a autuação pode ter outro motivo. | =
aut2/4 nega | Errado: a frase nada diz sobre quem não estudou. | =
aut2/5 elim | Certo: eliminada Ana, sobra Beto. | =
aut2/6 simp,tollens | Certo: C verdadeira torna B falsa, e B falsa torna A falsa. | =
aut2/7 conju | Errado: o músico pode ser um servidor que não é auditor. | =
aut2/8 conju | Errado: pode haver servidores que não são auditores. | Todo auditor é servidor. Mas a professora da rede pública é servidora e não é auditora. O círculo de fora é maior.
mais1/1 tollens | Certo: nega-se o fim e conclui-se a negação do começo. | =
mais1/2 conju | Errado: os dois “alguns” podem ser pessoas diferentes. | =
mais1/3 conju | Certo: os auditores estão dentro de um grupo separado dos estagiários. | Ana, auditora, é concursada. Nenhum concursado é estagiário. Então Ana não é estagiária. Vale para qualquer auditor.
mais1/4 incl | Errado: o “ou” comum permite ir aos dois lugares. | =
mais1/5 simp,elim | Certo: C falsa derruba B, e então resta A. | =
mais1/6 vali | Errado: a conclusão pode ser verdadeira por acaso. | =
mais1/7 afir | Certo: pode haver outro motivo para passar. | =
mais1/8 nega | Errado: o prazo pode ser prorrogado por outro motivo. | O sistema funcionou o dia todo, mas foi feriado, e o prazo foi prorrogado. A frase inicial continua verdadeira.
`);
  W("MAT.equiv", `
~contra | Contrapositiva | inverte e nega as duas partes; tem o mesmo sentido | se é gato, é mamífero; se não é mamífero, não é gato
~ncond | Negar “se… então” | mantém a primeira, põe “e”, nega a segunda | choveu e não levei
~morgan | Negar “e” e “ou” | nega as duas partes e troca “e” por “ou”, ou o contrário | não fiscalizou ou não autuou
~todo | Negar “todo” e “algum” | todo: algum não. Algum: nenhum | um processo sem julgar
~ouequ | “Se… então” com “ou” | nega a primeira, põe “ou”, mantém a segunda | não viajo ou levo mala
~recip | Recíproca | só inverter a ordem não dá frase igual | multa por atraso, sem fraude
~maior | Negar “maior que” | é “menor ou igual” | exatos R$ 1.000
aut3/1 contra | Certo: inverteu a ordem e negou as duas partes. | A empresa pagou: a dívida acabou. Se a dívida continua, é porque ela não pagou. As duas frases dizem a mesma coisa.
aut3/2 ncond | Errado: a negação é “chove e o trânsito não para”. | =
aut3/3 morgan | Certo: basta uma das ações não ter ocorrido. | O chefe diz: “ele fiscalizou e autuou”. Descobre-se que fiscalizou, mas não autuou. A frase já é falsa.
aut3/4 todo | Errado: basta que algum processo não tenha sido julgado. | =
aut3/5 ouequ | Certo: negou a primeira, pôs “ou” e manteve a segunda. | =
aut3/6 recip | Errado: só inverteu; a multa pode ter outro motivo. | A empresa atrasou e levou multa, sem fraude. A primeira frase continua verdadeira, e a segunda fica falsa. Não são iguais.
aut3/7 morgan | Certo: para o “ou” ser falso, as duas partes precisam falhar. | O cliente disse: “pago à vista ou parcelo”. Só mentiu se não fez nenhuma das duas coisas.
aut3/8 maior | Errado: falta o caso em que é igual a R$ 1.000. | =
seec2020/78 ncond | Errado: a negação mantém a primeira parte e nega a segunda, com “e”. | =
seec2020/79 contra | Certo: inverteu e negou as duas partes. | =
sefazce2021/41 morgan | Certo: com o “ou” falso, as duas partes são falsas; logo, ela compra. | =
mais4/1 todo | Certo: a negação de “algum” é “nenhum”. | Dizem que algum réu confessou. Para desmentir, é preciso mostrar que, dos cinco réus, nenhum confessou.
mais4/2 ncond,contra | Errado: isso é a contrapositiva, que diz o mesmo que a original. | A negação é “estudo e não passo”. Quem estudou seis meses e reprovou desmente a frase “se estudo, passo”.
mais4/3 contra | Certo: inverteu e negou as duas partes. | A igreja é imune e não paga. Se vejo uma empresa pagando, sei que ela não é imune. É a mesma informação.
mais4/4 ouequ | Certo: é a troca de “se… então” por “ou”. | Só há um jeito de descumprir as duas frases: viajar sem mala. Quem ficou em casa ou levou a mala cumpriu.
mais4/5 morgan | Errado: faltou trocar o “e” por “ou”. | Ana é baixa, e Beto é magro. A frase “Ana é alta e Beto é magro” já é falsa. Não é preciso que as duas partes falhem.
mais4/6 todo | Certo: um único caso contrário derruba o “todo”. | Dizem que os 100 contribuintes declararam. Achou-se um, o José, que não declarou. A frase caiu, mesmo com 99 em dia.
`);
  W("MAT.comb", `
~ordem | A ordem importa? | se não importa, é combinação; se importa, é arranjo | comissão e cargos
~comb | Combinação | conta com ordem e divide pelas repetições do mesmo grupo | 10 × 9 ÷ 2 = 45
~fat | Fatorial | produto do número até 1; conta filas | 5! = 120
~anag | Letras repetidas | divide-se pelo fatorial de cada repetição | ARARA: 120 ÷ 12
~pelo | Pelo menos um | total menos os casos sem nenhum | 84 − 10 = 74
~bloco | Sempre juntos | trate os dois como um bloco e multiplique pela ordem interna | 24 × 2 = 48
~circ | Mesa redonda | fixe uma pessoa e permute as outras | 4! = 24
~mult | Etapas e opções | etapas seguidas: multiplica. Uma opção ou outra: soma | 3 × 2 e 3 + 2
~rest | Comece pela restrição | preencha primeiro a casa que tem condição | último algarismo par
aut4/1 ordem,comb | Errado: são 45, porque a ordem não importa. | =
aut4/2 ordem | Certo: 10 × 9 = 90, porque os cargos são diferentes. | =
aut4/3 anag,fat | Certo: 120 ÷ (6 × 2) = 10. | =
aut4/4 pelo,comb | Certo: 84 no total menos 10 só com homens. | =
aut4/5 bloco,fat | Errado: faltou contar as duas ordens dentro do bloco: 48. | Ana e Beto grudados viram uma pessoa só. Com os outros três, são quatro na fila: 24 jeitos. Ana pode vir antes ou depois de Beto: 48.
aut4/6 circ | Certo: fixa-se uma pessoa e arrumam-se as outras quatro: 24. | =
aut4/7 mult | Errado: sem repetir, são 10 × 9 × 8 × 7 = 5.040. | Na primeira casa cabem dez algarismos. Na segunda, nove, porque um já foi usado. Depois, oito e sete. A senha 1123 não vale; 1234 vale.
aut4/8 rest,mult | Certo: 2 × 4 × 3 = 24. | O último algarismo só pode ser 2 ou 4: duas opções. Sobram quatro para o primeiro e três para o do meio. São 24, como 132 e 354.
mais6/1 fat | Certo: sobra 10 × 9. | 10! é 10 × 9 × 8!. O 8! aparece em cima e embaixo e some. Sobra 90. Do mesmo jeito, 12!/10! é 12 × 11 = 132.
mais6/2 fat | Errado: são 5 × 4 × 3 × 2 × 1 = 120. | O primeiro lugar da fila pode ter qualquer um dos cinco processos. O segundo, quatro. Depois três, dois e um: 120 filas.
mais6/3 mult | Errado: é uma opção ou outra, então 3 + 2 = 5. | Para ir ao trabalho, escolhe-se um ônibus ou um metrô: 3 + 2 = 5. Se fosse ônibus e depois metrô, seriam 3 × 2 = 6 caminhos.
`);
  W("MAT.jcomp", `
~jc | Juros compostos | o juro do mês incide sobre o total já acumulado | 1.000; 1.100; 1.210
~nome | Taxa nominal | divide-se pelo número de períodos para achar a do período | 24% ao ano: 2% ao mês
~efet | Taxa efetiva | multiplica os períodos; é maior que a nominal | 1,2 × 1,2 = 1,44
~equi | Taxas equivalentes | nos compostos, usa-se potência ou raiz, e não multiplicação ou divisão | 10% ao mês: 21% ao bimestre
~drac | Desconto racional | por dentro: divide o valor do título | 1.210 ÷ 1,21 = 1.000
~dcom | Desconto comercial | por fora: incide sobre o valor do título; é maior | recebe 980,10
~menos | Menos de um período | nos juros simples rende mais que nos compostos | 1.105 e 1.100
~cust | Custo de descontar | juro pago dividido pelo que se recebeu | 20 ÷ 80 = 25%
aut5/1 jc | Certo: 1.000 × 1,1 × 1,1 = 1.210. | João aplica R$ 1.000. No primeiro mês, ganha 100. No segundo, ganha 10% de 1.100, que são 110. Termina com 1.210.
aut5/2 nome,efet | Errado: são 20% por semestre, o que dá 44% no ano. | =
aut5/3 equi | Errado: é a raiz de 1,21, ou seja, 10% ao mês. | R$ 100 a 10% viram 110 e depois 121. Com 10,5%, virariam 122,10, que passa de 121.
aut5/4 drac | Certo: 1.210 ÷ 1,21 = 1.000. | O título paga R$ 1.210 daqui a dois meses. Quem tem R$ 1.000 hoje e aplica a 10% chega aos mesmos 1.210. É o valor de hoje.
aut5/5 dcom,drac | Errado: o comercial é maior, porque incide sobre o valor do título. | =
aut5/6 menos | Certo: antes de fechar um período, os simples rendem mais. | Uma aplicação de R$ 1.000 a 21% fica meio mês. Nos simples: 105 de juros. Nos compostos: 100. Só depois de um mês o composto passa.
aut5/7 cust | Certo: 20 de custo sobre os 80 recebidos. | =
aut5/8 nome | Errado: taxa nominal se divide: 24 ÷ 12 = 2% ao mês. | O contrato diz “24% ao ano, capitalizados mensalmente”. O banco cobra 2% por mês. No fim do ano, isso dá cerca de 26,8%.
mais6/1 drac,jc | Certo: 1.210 ÷ 1,21 = 1.000. | =
mais6/2 equi | Certo: 1,1 × 1,1 = 1,21. | R$ 100 a 10% ao mês viram 110 e depois 121. É o mesmo que render 21% de uma vez em dois meses.
mais6/3 nome,efet | Errado: são 2% por mês, o que dá cerca de 26,82% no ano. | =
`);
  W("MAT.prob", `
~sem | Sem reposição | o total e os favoráveis diminuem a cada retirada | 3/5 e depois 2/4
~excl | Exclusivos e independentes | exclusivos: um impede o outro. Independentes: um não muda o outro | cara e coroa; duas moedas
~bayes | Probabilidade depois da informação | imagine 1.000 casos e conte só os que cabem na informação | 40 em 80
~uniao | Um ou outro | soma e tira o que foi contado duas vezes | 13 + 4 − 1 = 16
~pelo | Pelo menos um | 1 menos a chance de nenhum | 1 − 1/8
~bino | Binomial | média = n × p; variância = n × p × (1 − p) | 50 e 25
~norm | Normal | distância até a média dividida pelo desvio padrão | (119,6 − 100) ÷ 10
~espe | Valor esperado | soma de cada resultado vezes a sua chance | 10 × 0,30 = 3
~mult | Um e outro | eventos independentes: multiplica | 1/2 × 1/2
aut6/1 sem | Certo: 3/5 × 2/4 = 30%. | A urna tem cinco bolas, três azuis. Tirada uma azul, sobram quatro, e duas são azuis. Em 20 tentativas, seis dão duas azuis.
aut6/2 excl | Errado: se um ocorre, o outro fica impossível; então dependem. | =
aut6/3 bayes | Certo: das 80 com erro, 40 são grandes. | São 800 pequenas, 40 com erro, e 200 grandes, 40 com erro. O auditor pega uma das 80 com erro: metade delas é grande.
aut6/4 uniao | Errado: o rei de copas foi contado duas vezes; são 16. | O baralho tem 13 cartas de copas, e uma delas já é um rei. Só faltam os outros três reis. 13 + 3 = 16.
aut6/5 pelo | Certo: só não há cara em 1 dos 8 resultados. | São oito resultados possíveis com três moedas. Só um, coroa-coroa-coroa, não tem cara. Os outros sete têm.
aut6/6 bino | Errado: 100 × 0,5 × 0,5 = 25; 50 é a média. | Lançam-se 100 moedas. O esperado são 50 caras. A variância é 25, e o desvio, 5: o normal é dar entre 45 e 55.
aut6/7 bayes | Certo: só restam 2, 4 e 6, e um deles serve. | Alguém joga o dado e diz: “saiu par”. Você elimina 1, 3 e 5. Sobram três números, e só um é o 2.
aut6/8 norm | Certo: 119,6 está 1,96 desvio acima da média. | A média é 100, e o desvio, 10. O valor 119,6 está 1,96 desvio acima. Só 2,5% das observações passam desse ponto.
mais9/1 espe | Errado: o prêmio médio é R$ 3, e a aposta custa R$ 4. | =
mais9/2 mult | Certo: 1/2 × 1/2 = 1/4. | Os resultados possíveis são quatro: cara-cara, cara-coroa, coroa-cara e coroa-coroa. Só um tem duas caras: 25%.
mais9/3 bayes | Errado: são 80 em 170 acusadas, cerca de 47%. | =
`);
  W("MAT.desc", `
~soma | Somar a todos | a média sobe, e o desvio padrão não muda | 2 e 4 viram 102 e 104
~mult | Multiplicar todos | o desvio é multiplicado pelo número; a variância, pelo quadrado | 1,1 e 1,21
~assi | Assimetria | cauda à direita: média maior que a mediana. À esquerda: menor | poucos salários muito altos
~vari | Variância amostral | soma dos quadrados dos desvios ÷ (n − 1) | 28 ÷ 4 = 7
~cv | Coeficiente de variação | desvio ÷ média; quanto menor, mais parecidos os dados | 10% e 20%
~harm | Média harmônica | usada para velocidade no mesmo caminho | 48 km/h
~boxp | Valor atípico | acima de Q3 + 1,5 × (Q3 − Q1) | 20 + 15 = 35
~media | Média | soma dividida pela quantidade | 12 ÷ 4 = 3
~medi | Mediana | valor do meio, com os dados em ordem | 5º e 6º de dez
~expo | Exponencial | o desvio é igual à média, e a taxa é 1 ÷ média | média 3: taxa 1/3
aut7/1 soma | Errado: todos andaram juntos; o desvio fica igual. | Dois servidores ganham 2.000 e 4.000. Com R$ 100 a mais, 2.100 e 4.100. A diferença entre eles continua 2.000.
aut7/2 mult | Certo: 1,1 × 1,1 = 1,21. | Salários de 1.000 e 2.000 viram 1.100 e 2.200. A distância foi de 1.000 para 1.100: 10% a mais. O quadrado dela cresceu 21%.
aut7/3 assi | Certo: poucos valores muito altos puxam a média. | Quatro pessoas ganham R$ 2 mil, e uma, R$ 42 mil. A mediana é 2 mil. A média é 10 mil, puxada por uma só pessoa.
aut7/4 vari | Errado: em amostra, divide-se por 4, e o resultado é 7. | Os quadrados dos desvios somam 28. Se fossem todos os dados, 28 ÷ 5 = 5,6. Como é uma amostra de cinco, 28 ÷ 4 = 7.
aut7/5 cv | Certo: o desvio é 10% da média em um e 20% no outro. | Um erro de R$ 5 em um produto de R$ 50 pesa menos do que R$ 2 em um de R$ 10. O primeiro grupo varia menos, em proporção.
aut7/6 harm | Errado: é 48, porque se passa mais tempo na velocidade menor. | =
aut7/7 boxp | Certo: 40 passa do limite de 35. | Metade das notas fica entre 10 e 20. O limite para cima é 20 mais 15. Uma nota 34 é alta, mas normal. Uma de 40 é fora do comum.
seec2020/74 media | Certo: com 80% de 3 e 20% de −2, a média dá 2. | =
seec2020/75 vari | Certo: com divisor n, seria 2; com n − 1, é um pouco mais. | =
seec2020/76 medi | Errado: a maioria dos valores é 3, então o do meio é 3. | =
seec2020/77 assi | Errado: há 80% de um lado e 20% do outro. | =
sefazce2021/144 media | Certo: 12 ÷ 4 = 3. | O sistema falhou depois de 1, 2, 4 e 5 horas. A melhor aposta para o tempo médio entre falhas é três horas.
sefazce2021/145 expo | Certo: na exponencial, o desvio padrão é igual à média. | O tempo médio entre falhas é três horas. Nesse tipo de distribuição, o desvio também é três horas. Uma conta serve para as duas.
sefazce2021/146 expo | Errado: a taxa é 1 ÷ 3; 3 é a média. | =
`);
  W("MAT.amort", `
~sac | SAC | amortização igual todo mês; juros e prestação caem | 270, 265, 260, 255
~price | Price | prestação igual; amortização cresce e juros caem | 262,62 todo mês
~prest | Prestação | amortização mais juros; só a amortização reduz a dívida | 250 + 20
~juro | Juros do mês | taxa vezes o que ainda se deve | 2% de 750 = 15
~amer | Sistema americano | paga só juros e devolve tudo no fim | 20, 20, 20 e 1.020
~total | Total de juros | Price cobra mais, porque a dívida cai mais devagar | 50 e 50,50
~misto | Sistema misto | média entre a prestação do SAC e a do Price | 266,31
aut8/1 sac,juro | Certo: 250 de amortização mais 2% de 500. | A dívida é R$ 1.000 em quatro meses. Depois de duas prestações, deve 500. Os juros são 10. A terceira é 250 + 10 = 260.
aut8/2 price,sac | Errado: isso é o SAC; no Price, a prestação é que é igual. | No Price de R$ 1.000 em quatro meses, a prestação é sempre R$ 262,62. A amortização cresce: 242,62, depois 247,48, depois 252,43.
aut8/3 price | Errado: resta mais da metade, porque no começo se paga mais juro. | Maria paga duas de quatro prestações do carro de R$ 1.000. Ainda deve R$ 509,90, e não R$ 500. Em prazos longos, a diferença é bem maior.
aut8/4 total | Certo: no SAC a dívida cai mais cedo. | Para R$ 1.000 em quatro meses a 2%, o SAC cobra R$ 50 de juros, e o Price, R$ 50,50. Em 30 anos, a diferença é enorme.
aut8/5 amer | Certo: durante o prazo só se paga o juro. | A empresa deve R$ 1.000 a 2%. Paga R$ 20 por mês durante três meses. No quarto, paga os R$ 20 e devolve os R$ 1.000.
aut8/6 price | Errado: ela cresce 2% por mês; a segunda é 247,48. | Na segunda prestação, a dívida é menor e o juro cai R$ 4,86. Como a prestação não muda, esses R$ 4,86 vão para a amortização.
mais6/1 sac,juro | Certo: 2% dos 750 que ainda se devem. | A dívida de R$ 1.000 caiu para R$ 750 após a primeira parcela. O juro de 2% dá R$ 15. A segunda prestação é 250 + 15 = 265.
mais6/2 sac | Errado: caem R$ 5, que são 2% de 250. | A cada mês a dívida cai R$ 250. O juro sobre esses 250 deixa de ser cobrado: R$ 5 a menos. As prestações são 270, 265, 260 e 255.
mais6/3 misto | Certo: soma as duas e divide por dois. | =
mais6/4 prest | Certo: 270 − 20 = 250. | =
mais6/5 amer | Errado: o saldo só cai no fim, quando se devolve tudo. | =
`);
  W("MAT.prop", `
~perc | Aumento e desconto seguidos | multiplicam-se os fatores; não se somam as porcentagens | 1,2 × 0,8 = 0,96
~inve | Proporção inversa | mais gente, menos tempo; o total de trabalho é o mesmo | 6 × 10 = 4 × 15
~ponto | Ponto percentual | diferença entre taxas; a variação em % é outra conta | de 12% para 18%: 6 pontos, 50%
~dentro | Imposto por dentro | faz parte do preço; divide-se por (1 − alíquota) | 820 ÷ 0,82 = 1.000
~divi | Divisão inversa | usa os inversos dos números | 1/2, 1/3 e 1/6: 3, 2 e 1
~lucro | Lucro sobre custo e venda | mesmo lucro, bases diferentes | 20/80 e 20/100
~volta | Preço antes do desconto | divide pelo que sobrou | 80 ÷ 0,8 = 100
~torn | Trabalho junto | soma o que cada um faz por hora | 1/3 + 1/6 = 1/2
~mist | Mistura | o que não muda é a quantidade do ingrediente | 10 litros de álcool
aut9/1 perc | Errado: fica 4% menor. | O tênis de R$ 100 sobe para R$ 120. O desconto de 20% incide sobre 120 e tira R$ 24. O preço fica em R$ 96.
aut9/2 inve | Certo: 60 dias de trabalho divididos por 4. | A tarefa exige 60 dias de uma pessoa. Com seis pessoas, 10 dias. Com quatro, 15. Com doze, 5.
aut9/3 ponto | Errado: são 6 pontos percentuais, um aumento de 50%. | Sobre R$ 1.000, o imposto era R$ 120 e passou a R$ 180. Cresceu R$ 60, que é metade de 120: 50%.
aut9/4 dentro | Certo: 820 são 82% do preço. | O preço é R$ 1.000. O imposto de 18%, R$ 180, está dentro dele. Tirando o imposto, sobram os R$ 820.
aut9/5 divi | Certo: as partes são 300, 200 e 100. | R$ 600 são divididos entre três pessoas com 2, 3 e 6 faltas. Quem faltou menos recebe mais: 300, 200 e 100.
aut9/6 lucro | Errado: 20 ÷ 80 = 25%; 20% é sobre a venda. | A loja paga R$ 80 e vende por R$ 100. Sobre o que gastou, ganhou 25%. Sobre o que vendeu, 20%.
mais6/1 volta | Certo: 80 é 80% do preço antigo. | =
mais6/2 inve | Errado: são 240 horas divididas por 40 por dia: 6 dias. | O serviço pede 5 × 6 × 8 = 240 horas. Oito servidores com 5 horas fazem 40 por dia. Terminam em 6 dias.
mais6/3 torn | Certo: juntas, enchem meio tanque por hora. | =
mais6/4 mist | Errado: faltam 10 litros, porque 10 é 20% de 50. | Os 40 litros têm 10 litros de álcool. Com 10 de água, são 10 em 50: 20%. Com só 5 de água, seriam 10 em 45: 22,2%.
`);
  W("MAT.inv", `
~tir | TIR | taxa que faz o valor presente líquido dar zero | 1.000 que vira 1.440 em dois anos: 20%
~vpl | VPL | entradas trazidas para hoje menos o investimento | 500 + 500 − 1.000 = 0
~tma | TMA | rendimento mínimo aceito; aprova-se se a TIR for maior | 9% contra 12%: rejeita
~payb | Payback | tempo para recuperar o investido; descontado, demora mais | 2,5 anos e quase 3
~tama | TIR não vê tamanho | para escolher entre projetos, use o VPL | 40% de 100 ou 25% de 1.000
~sinal | Mais de uma TIR | pode ocorrer se o fluxo troca de sinal mais de uma vez | −100, +230, −132
~perp | Renda perpétua | parcela dividida pela taxa | 500 ÷ 0,005 = 100 mil
aut10/1 tir | Certo: 1,2 × 1,2 = 1,44. | R$ 1.000 a 20% viram 1.200 no primeiro ano e 1.440 no segundo. Dividir 44% por dois daria 22%, que está errado.
aut10/2 tma,vpl | Certo: o projeto rende menos do que o mínimo exigido. | O projeto rende 20%. O investidor só aceita 25%. Para ele, as entradas valem hoje menos do que o investimento: VPL negativo.
aut10/3 payb | Errado: com juros, as entradas valem menos e demora mais. | Investe R$ 1.000 e recebe R$ 400 por ano. Sem juros, recupera em 2,5 anos. Contando 10% de juros, só depois de três.
aut10/4 tama | Errado: a TIR não mostra o tamanho do ganho; use o VPL. | Um projeto rende 40% sobre R$ 100: ganha 40. Outro rende 25% sobre R$ 1.000: ganha 250. O segundo deixa mais dinheiro.
aut10/5 vpl | Certo: 500 + 500 − 1.000 = 0. | Os R$ 550 do ano que vem valem hoje R$ 500. Os R$ 605 de daqui a dois anos também valem R$ 500. Empata com o investido.
aut10/6 sinal | Certo: cada troca de sinal pode criar uma taxa nova. | A mina custa 100, rende 230 e, no fim, exige 132 para recuperar a área. Nesse fluxo, 10% e 20% zeram a conta.
sefazce2021c/81 vpl | Errado: 4 × 15 − 60 = 0. | =
sefazce2021c/82 tir | Certo: sem juros, as entradas só devolvem o investido. | Investe 60 e recebe 15, 15, 15 e 15. No fim, tem os mesmos 60. Não ganhou nada: a taxa de retorno é 0%.
mais6/1 perp | Certo: 500 ÷ 0,005 = 100 mil. | Quem tem R$ 100 mil a 0,5% recebe R$ 500 por mês e não mexe no principal. Por isso, a renda eterna vale R$ 100 mil.
mais6/2 tma,tir | Errado: rende 9%, menos que os 12% exigidos. | Bruno pode aplicar em um título que paga 12%. O projeto rende 9%. Entrar nele seria perder 3 pontos por ano. Rejeita.
mais6/3 payb | Certo: 800 em dois anos e 200 em mais meio ano. | O forno custa R$ 1.000 e dá R$ 400 por ano. Em dois anos, voltou 800. Os 200 que faltam vêm em seis meses.
`);
  W("MAT.jsimp", `
~js | Juros simples | capital × taxa × tempo; igual todo mês | 60 por mês
~dcom | Desconto por fora | taxa × tempo sobre o valor do título | 10% de 1.100 = 110
~drac | Desconto por dentro | divide o título por (1 + taxa × tempo); é menor que o por fora | 2.200 ÷ 1,10 = 2.000
~efet | Taxa efetiva do desconto | desconto dividido pelo que se recebeu | 110 ÷ 990
~menos | Antes de um período | os simples rendem mais que os compostos | 1,05 e 1,0488
~come | Ano comercial e exato | comercial: 360 dias, meses de 30. Exato: 365 | 100 e 98,63
~pmed | Prazo médio | soma de capital × prazo ÷ soma dos capitais | 14.000 ÷ 4.000 = 3,5
~finan | Valor financiado | preço à vista menos a entrada; o juro incide sobre ele | 2.100 − 1.100 = 1.000
aut11/1 js | Certo: 60 por mês, vezes cinco. | Paulo empresta R$ 2.000 a 3%. Todo mês o juro é R$ 60. Em cinco meses, R$ 300. Em dez, R$ 600.
aut11/2 dcom | Certo: 1.100 − 110 = 990. | O título vale R$ 1.100 daqui a cinco meses. O banco tira 2% por mês, 10% ao todo, e paga R$ 990 hoje.
aut11/3 efet | Errado: a efetiva é maior, porque se recebe menos que o título. | O banco cobra R$ 110 e entrega R$ 990. São 11,1% em cinco meses, ou 2,22% por mês, acima dos 2% anunciados.
aut11/4 menos | Errado: antes de um período, quem rende mais é o simples. | R$ 1.000 a 10% por meio mês: R$ 1.050 nos simples e R$ 1.048,80 nos compostos. Em dois meses, inverte: 1.200 e 1.210.
aut11/5 drac,dcom | Certo: ele incide sobre um valor menor. | Título de R$ 1.100, cinco meses, 2%. Por dentro, o desconto é R$ 100. Por fora, R$ 110. O cliente prefere o primeiro.
aut11/6 come | Certo: 2% ao mês por um mês e meio. | R$ 1.000 a 24% ao ano. São 2% por mês. Em 45 dias, um mês e meio, rendem 3%: R$ 30.
seec2020/71 js | Certo: 2.000 × 1,05 = 2.100, e 2.000 é menos que 2.010. | O cliente quer ter R$ 2.100 em um mês. Aplica R$ 2.000 a 5% e ganha R$ 100. Não precisou chegar a R$ 2.010.
seec2020/72 finan | Errado: 150 ÷ 1.000 = 15%. | =
seec2020/73 dcom | Certo: 1.100 + 1.104 = 2.204. | O banco tira 4% da parcela de R$ 1.150: R$ 46. Entrega R$ 1.104. Somando a entrada de R$ 1.100, a loja tem R$ 2.204.
mais4/1 js | Certo: 1.500 + 180 = 1.680. | Lia empresta R$ 1.500 a 2% ao mês. Recebe R$ 30 de juro por mês. Em seis meses, R$ 180, mais os R$ 1.500.
mais4/2 pmed | Certo: 14.000 ÷ 4.000 = 3,5. | O capital maior, R$ 3.000, ficou quatro meses e puxa a média para perto de quatro. Por isso dá 3,5, e não 3.
mais4/3 dcom | Errado: são dois meses, então R$ 300. | O título é de R$ 5.000. Cada mês antecipado custa 3%, ou R$ 150. São dois meses: R$ 300. O dono recebe R$ 4.700.
mais4/4 drac | Certo: 2.200 ÷ 1,10 = 2.000. | =
mais4/5 efet | Certo: 100 sobre 900 dá 11,11% em dois meses. | Rosa entrega um título de R$ 1.000 e recebe R$ 900. Pagou R$ 100 por usar R$ 900 durante dois meses: 5,56% por mês.
mais4/6 come | Errado: o exato usa 365 ou 366 dias. | =
mais4/7 js | Certo: 100% ÷ 4% = 25 meses. | R$ 500 a 4% rendem R$ 20 por mês. Para ganhar outros R$ 500, são 25 meses.
`);
  W("MAT.rendas", `
~trazer | Trazer para hoje | divide cada parcela por (1 + taxa), uma vez por mês | 1.210 ÷ 1,21 = 1.000
~tipos | Tipos de renda | postecipada: paga no fim. Antecipada: no ato. Diferida: depois de carência | 5/4, 5/3 e carência
~entr | Parcela no ato | desconta do preço antes de calcular o juro | 100 − 55 = 45
~perp | Perpetuidade | parcela ÷ taxa; com crescimento, ÷ (taxa − crescimento) | 5 ÷ 0,10 = 50
~acum | Valor no fim | leva cada depósito até a data final | 121 + 110 + 100
aut12/1 trazer | Certo: 1.210 + 1.100 + 1.000 = 3.310. | A loja vende em três parcelas de R$ 1.331. A primeira vale hoje 1.210, a segunda, 1.100, e a terceira, 1.000. Preço à vista: 3.310.
aut12/2 tipos | Errado: vale mais, porque cada parcela é recebida antes. | Três parcelas de R$ 1.331 a 10%. Com a primeira em 30 dias, valem 3.310. Com a primeira hoje, 3.641.
aut12/3 entr | Errado: são 10 de juro sobre 45, ou 22,2%. | =
aut12/4 perp | Certo: 500 ÷ 0,005 = 100 mil. | Dona Célia tem R$ 100 mil a 0,5% ao mês. Recebe R$ 500 todo mês, e o capital nunca diminui. É uma renda para sempre.
aut12/5 trazer | Certo: 1.000 + 1.000 = 2.000. | Os R$ 1.100 de daqui a um mês valem hoje R$ 1.000. Os R$ 1.210 de daqui a dois também. Tanto faz pagar R$ 2.000 já.
aut12/6 perp | Certo: 5 ÷ (0,12 − 0,02) = 50. | A ação paga R$ 5 no próximo ano, e o valor cresce 2% ao ano. Quem exige 12% aceita pagar R$ 50. Sem crescimento, só 41,67.
mais9/1 acum | Certo: 121 + 110 + 100 = 331. | O primeiro depósito de R$ 100 rende dois meses e vira 121. O segundo rende um e vira 110. O terceiro acabou de entrar: 100.
mais9/2 entr | Errado: o juro incide só sobre os R$ 3.310 financiados. | A geladeira custa R$ 5.000. Ana dá R$ 1.690 de entrada. Fica devendo R$ 3.310, e só sobre isso paga juros.
mais9/3 tipos | Certo: ela vence no fim do primeiro período. | =
mais9/4 trazer | Errado: divide-se por 1,21, o que dá R$ 1.000. | A renda vale R$ 1.210 daqui a dois meses. R$ 1.000 aplicados hoje a 10% chegam a esse valor. Com R$ 968, não chegariam.
`);
  W("MAT.amos", `
~estr | Estratificada | sorteia alguns de cada grupo | 30 pequenas, 15 médias e 5 grandes
~cong | Conglomerados | sorteia grupos inteiros e examina quem está neles | 5 quadras de 100
~sist | Sistemática | um a cada tantos, com início sorteado | 7, 57, 107
~erro | Erro padrão | desvio ÷ raiz de n; para cair à metade, a amostra quadruplica | 100 para 400
~tama | Tamanho da amostra | z² × p × (1 − p) ÷ erro²; sem saber p, usa-se 50% | 1 ÷ 0,0025 = 400
~namo | Erro não amostral | falha de coleta; não some com amostra maior | pergunta mal feita
~conv | Por conveniência | ouve quem está à mão; não permite margem de erro | quem passa na porta
~para | Parâmetro e estatística | parâmetro é da população; estatística, da amostra | 10 mil e 400 notas
~fini | População finita | fator menor que 1, que reduz a variância | 80 ÷ 100
aut13/1 cong,estr | Errado: isso é a estratificada; nesta, sorteiam-se os grupos. | A cidade tem 100 quadras. Por conglomerados, sorteiam-se cinco quadras e se visitam todas as casas delas. As outras 95 ficam de fora.
aut13/2 erro | Certo: a raiz de 4 é 2. | Com 100 notas, o erro é 2. Com 200, cai só para 1,41. Para chegar a 1, são necessárias 400.
aut13/3 tama | Certo: 4 × 0,25 ÷ 0,0025 = 400. | O fisco quer saber a proporção de notas com erro, com margem de 5 pontos. Sem ideia do resultado, usa 50% e sorteia 400 notas.
aut13/4 sist | Certo: 10.000 ÷ 200 = 50. | O auditor sorteia um número de 1 a 50, e sai 7. Examina as notas 7, 57, 107, e assim por diante, até completar 200.
aut13/5 namo | Errado: a falha se repete em amostras maiores. | Perguntam a 100 pessoas “você sonega?”, e todas dizem que não. Perguntar a 10 mil só junta mais respostas falsas.
aut13/6 estr | Certo: 5% de 100 empresas. | A amostra é 50 em 1.000, ou 5%. Tiram-se 5% de cada grupo: 30 pequenas, 15 médias e 5 grandes.
mais9/1 conv | Certo: nem todos têm chance de ser ouvidos. | Às 10h, a equipe ouve quem entra no prédio. Quem usa o site ou trabalha nesse horário nunca aparece. O resultado não vale para todos.
mais9/2 para | Errado: veio de uma amostra, então é estatística. | =
mais9/3 tama | Certo: 50% dá o maior produto possível. | =
mais9/4 fini | Errado: ele é menor que 1 e reduz a variância. | São 101 notas, e sorteiam-se 21. O fator é 0,8. A variância de 10 cai para 8, porque já se viu boa parte da população.
`);
  W("MAT.geo", `
~area | Lado e área | se o lado é multiplicado por um número, a área é multiplicada pelo quadrado dele | dobrou: 4 vezes
~pita | Pitágoras | soma dos quadrados dos lados menores = quadrado do maior | 60, 80 e 100
~angi | Ângulo interno | (lados − 2) × 180 ÷ lados | 720 ÷ 6 = 120
~tria | Triângulo possível | a soma de dois lados precisa passar do terceiro | 3 + 4 é menor que 8
~seto | Setor do círculo | fração do ângulo vezes a área toda | 90 de 360: um quarto
~trap | Trapézio | soma das bases vezes altura, dividido por 2 | 16 × 4 ÷ 2 = 32
~insc | Ângulo inscrito | metade do central | 80 e 40
~diag | Diagonais | lados × (lados − 3) ÷ 2 | 6 × 3 ÷ 2 = 9
~hect | Hectare | quadrado de 100 m por 100 m | 10.000 m²
aut14/1 area | Errado: a área fica quatro vezes maior. | O terreno de 10 por 20 tem 200 m². Com 20 por 40, tem 800 m². Cabem quatro terrenos do antigo dentro do novo.
aut14/2 pita | Certo: 3.600 + 6.400 = 10.000, e a raiz é 100. | Quem anda pelas bordas do terreno faz 60 + 80 = 140 m. Quem corta pelo meio faz 100 m.
aut14/3 angi | Certo: 720 ÷ 6 = 120. | O hexágono se divide em quatro triângulos, de 180° cada: 720°. São seis cantos iguais, como na colmeia: 120° cada.
aut14/4 tria | Errado: 3 + 4 = 7, que não alcança 8. | Deite um palito de 8 cm. Nas pontas, prenda um de 3 e um de 4. Eles não se encontram: falta 1 cm.
aut14/5 area | Certo: 1,1 × 1,1 = 1,21. | O quadrado de lado 10 tem 100 m². Com lado 11, tem 121 m². Cresceu 21, e não 20.
aut14/6 seto | Certo: é um quarto de 16π. | Uma pizza de raio 4 tem área 16π. Cortada em quatro fatias iguais, cada uma tem 90° e área 4π.
mais9/1 trap | Certo: (10 + 6) × 4 ÷ 2 = 32. | =
mais9/2 insc | Errado: é a metade, 40°. | Do centro do estádio, vê-se o gol sob 80°. Da arquibancada do outro lado, no círculo, o mesmo gol aparece sob 40°.
mais9/3 diag | Certo: 6 × 3 ÷ 2 = 9. | De cada canto do hexágono saem três diagonais. São seis cantos: 18. Cada diagonal foi contada pelas duas pontas: 9.
mais9/4 hect | Errado: são 10.000 m². | Um hectare é um quadrado de 100 m por 100 m: 10.000 m². Uma chácara de dois hectares tem 20.000 m².
`);
})();
