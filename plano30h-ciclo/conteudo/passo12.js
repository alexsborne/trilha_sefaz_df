/* Explicação passo a passo dos pontos de Contabilidade de Custos. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("CC.class", `
@custodesp|Custo ou despesa: a porta da fábrica
Imagine uma linha na porta da fábrica. O gasto feito **para produzir** é custo; depois que o produto fica pronto, é despesa.
| Gasto | Onde ocorre | Nome |
| Farinha assada | Produção | Custo |
| Salário do padeiro | Produção | Custo |
| Comissão do vendedor | Venda | Despesa |
| Juros do banco | Financiamento | Despesa |
ex: A mesma pessoa: de manhã assa pão, à tarde atende no balcão. Metade do salário é custo, metade é despesa.
**Gasto** é o nome geral. **Investimento** é gasto guardado para depois: farinha na prateleira é estoque; quando vai ao forno, vira custo.
! "Desembolso" não é sinônimo de gasto. Gasto é assumir o sacrifício; desembolso é pagar. Comprar a prazo é gasto hoje e desembolso depois.
= Fez o produto: custo. Vendeu, administrou, financiou: despesa.
@perda|Perda normal e perda anormal
Normal é a que acontece sempre, por mais cuidado que haja. Ela faz parte do preço de produzir.
| Perda | Tratamento |
| Normal (apara, evaporação) | Entra no custo |
| Anormal (incêndio, greve) | Direto no resultado |
1. Compra 100 kg de tecido a R$ 10 = 1.000.
2. Sempre se perdem 5 kg no corte.
3. As 95 peças boas carregam os 1.000 inteiros.
ex: Descascar batata sempre joga casca fora: custo do purê. Deixar o saco cair no rio: perda.
! Dizer que toda perda vai ao resultado. Só a **anormal**.
= Esperada é custo; acidente é perda.
@direto|O que torna um custo indireto
A pergunta é: **dá para medir quanto cada produto usou?** Se sim, direto. Se é preciso dividir por critério (rateio), indireto.
| Custo | Tipo |
| Madeira da mesa | Direto |
| Marceneiro que só faz mesas | Direto |
| Aluguel da fábrica | Indireto |
| Supervisor de várias linhas | Indireto |
ex: Em um rodízio de amigos, cada um sabe o que bebeu (direto), mas o couvert é dividido por todos (indireto).
Se a fábrica faz **um só produto**, até o aluguel é direto: não há com quem dividir.
! Dizer que cola e prego são sempre diretos. Se o valor é pequeno e não compensa medir, tratam-se como indiretos.
= Mediu, é direto. Rateou, é indireto.
@fixo|Custo fixo: total parado, unitário caindo
O nome "fixo" se refere ao **total**, dentro de certa capacidade.
| Mesas | Aluguel total | Por mesa |
| 1.000 | 10.000 | 10 |
| 2.000 | 10.000 | 5 |
| 4.000 | 10.000 | 2,50 |
ex: Alugar uma quadra por R$ 100: com 10 jogadores sai R$ 10 cada; com 20, R$ 5.
É daí que vem o ganho de escala: produzir mais dilui o fixo.
! Dizer que fixo não muda **nunca**. O aluguel pode ser reajustado; ele só não muda por causa do volume.
! "Custo fixo unitário é constante." Falso: ele cai.
= Fixo no total, variável por unidade.
@variav|Custo variável: unitário parado, total subindo
É o espelho do fixo.
| Mesas | Madeira por mesa | Total |
| 10 | 50 | 500 |
| 100 | 50 | 5.000 |
| 1.000 | 50 | 50.000 |
ex: Cada convidado da festa come R$ 30. Vêm 10, gasta 300; vêm 100, gasta 3.000. O valor por cabeça é igual.
| Pergunta | Fixo | Variável |
| Total muda com o volume? | Não | Sim |
| Unitário muda? | Sim | Não |
! Misturar as duas classificações: direto e indireto falam de **medir**; fixo e variável falam de **volume**. Energia medida por máquina pode ser indireta e variável.
= Variável no total, constante por unidade.
@primario|Custo primário
Matéria-prima + mão de obra **direta**. São os dois elementos principais do produto.
1. Matéria-prima: 100.
2. Mão de obra direta: 60.
3. Custos indiretos: 40.
4. Primário = 100 + 60 = **160**.
| Grupo | Soma |
| Primário | 160 |
| Transformação | 100 |
| Total | 200 |
ex: No bolo, primário é ingrediente mais o tempo do confeiteiro. Gás e aluguel ficam fora.
! Somar primário e transformação para achar o total: 160 + 100 = 260. Errado, porque a mão de obra direta entra duas vezes.
= Primário: material e mão.
@transf|Custo de transformação (ou de conversão)
É o que se gasta para **transformar** a matéria-prima em produto: mão de obra direta + custos indiretos.
1. Mão de obra direta: 60.
2. Indiretos: 40.
3. Transformação = 60 + 40 = **100**.
| Elemento | Primário | Transformação |
| Matéria-prima | Sim | Não |
| Mão de obra direta | Sim | Sim |
| Indiretos | Não | Sim |
ex: Costureira que recebe o tecido do cliente só cobra a transformação: tempo, linha e luz.
! Incluir a matéria-prima. Ela é o que **sofre** a transformação.
! A mão de obra direta está nos dois grupos.
= Transformação é tudo menos o material.
? Total 500, material 200, indiretos 180. Primário? => Mão de obra = 120; primário = 320.
@cpv|Custo dos produtos vendidos
Lógica de qualquer estoque: tinha + entrou − sobrou = saiu.
1. Acabados no início: 50.
2. Ficaram prontos: +200.
3. Acabados no fim: −30.
4. Vendidos: **220**.
| Se o estoque de acabados | Vendidos em relação à produção |
| Aumentou | Menor |
| Diminuiu | Maior |
ex: Havia 5 bolos na vitrine, assou 20 e sobraram 3: vendeu 22.
! Usar o custo de produção do mês em vez da produção **acabada**. O que ficou pela metade ainda não pode ser vendido.
= Tinha, mais ficou pronto, menos sobrou.
## 2
@semiv|Semivariável e semifixo
| Tipo | Comportamento | Exemplo |
| Semivariável | Parte fixa + parte por unidade | Energia com mínimo |
| Semifixo | Sobe em degraus | Supervisor a cada 1.000 peças |
1. Energia: mínimo R$ 500 + R$ 2 por peça.
2. Com 100 peças: 500 + 200 = **700**.
3. Com 200 peças: 500 + 400 = 900. Dobrou a produção e o custo não dobrou.
ex: Corrida de táxi: bandeirada fixa mais o valor por quilômetro.
No semifixo: 1.000 peças pedem 1 supervisor; 1.001 já pedem 2. O custo salta de uma vez.
! Dividir 700 por 100 e dizer que o variável é R$ 7. Só R$ 2 variam.
= Semivariável é rampa que começa alto; semifixo é escada.
@fluxo|A sequência completa da indústria
Quatro contas iguais, uma alimentando a outra: **inicial + entrada − final**.
1. Material consumido = 20 + 100 − 30 = **90**.
2. Custo de produção = 90 + mão de obra 60 + indiretos 50 = **200**.
3. Produção acabada = em elaboração 10 + 200 − 25 = **185**.
4. Vendidos = acabados 40 + 185 − 35 = **190**.
| Número | O que responde |
| 200 | Quanto gastei produzindo no mês |
| 185 | Quanto ficou pronto |
| 190 | Quanto saiu para o cliente |
ex: É uma linha de caixas-d'água: o que sai de uma enche a seguinte.
! Tratar os três como iguais. Só coincidem se nenhum estoque mudar.
= Material, produção, acabada, vendida: sempre tinha + entrou − sobrou.
@deprec|A mesma depreciação pode ser custo ou despesa
O que decide é **onde o bem trabalha**.
| Bem | Classificação |
| Máquina da linha | Custo |
| Galpão da fábrica | Custo indireto |
| Computador das vendas | Despesa |
| Carro do diretor | Despesa |
Na fábrica, costuma ser **custo indireto e fixo**: precisa de rateio e, na linear, não muda com o volume.
ex: Forno de R$ 12.000 com vida de 10 anos: R$ 100 por mês. Se assa 1.000 pães, cada um carrega R$ 0,10.
! Dizer que depreciação é sempre fixa. Se calculada por **unidades produzidas** ou horas, é variável.
= Trabalha na produção: custo. Trabalha no escritório: despesa.
`);
  P("CC.abs", `
@conceito|Absorção: o produto carrega tudo o que a fábrica gastou
Absorver é "sugar" para dentro do produto **todos os custos de produção**, até o aluguel. Despesa nunca entra.
| Gasto | No produto? |
| Madeira | Sim |
| Mão de obra da fábrica | Sim |
| Aluguel da fábrica | Sim, por rateio |
| Comissão | Não |
| Salário do escritório | Não |
ex: Uma mesa custa R$ 20 de variáveis e leva R$ 10 do aluguel. Parada no estoque, vale R$ 30. O aluguel só vira despesa quando ela for vendida.
! Dizer que na absorção entram custos **e despesas**. Isso é o custeio pleno (RKW).
= Absorção: tudo da fábrica, nada de fora dela.
@unit|Custo unitário e o resultado, do começo ao fim
Dados: produz 1.000, vende 800 a R$ 50; variável 20; fixo 10.000; despesas 5.000.
1. Fixo por unidade: 10.000 ÷ 1.000 = 10.
2. Unitário: 20 + 10 = **30**.
3. Receita: 800 × 50 = 40.000.
4. Custo dos vendidos: 800 × 30 = 24.000.
5. Lucro bruto: 16.000.
6. Lucro: 16.000 − 5.000 = **11.000**.
7. Estoque: 200 × 30 = 6.000.
| Fixo dividido por | Certo? |
| Produzidas (1.000) | Sim |
| Vendidas (800) | Não |
ex: O bolo que custou R$ 30 para fazer custa 30 vendido ou não. O que faltou vender está na geladeira valendo 30.
! Dividir o fixo pelas unidades vendidas.
= Fixo se divide pelo que se fez.
@fiscal|Por que o fisco exige a absorção
No balanço, o estoque precisa mostrar o que custou produzir. E, para o fisco, lançar todo o fixo como despesa na hora reduziria o imposto **antes** da venda.
| Uso | Absorção | Variável |
| Balanço e DRE oficiais | Sim | Não |
| Imposto de renda | Sim | Não |
| Decisão interna | Pode | Mais indicado |
ex: Com fixo de 10.000 e 20% da produção no estoque, a absorção adia 2.000 de custo para quando vender. No variável, o lucro de hoje cairia 2.000.
! Dizer que o variável é proibido na empresa. Só não vale nos relatórios oficiais; por dentro pode usar.
= Para fora, absorção; para decidir, variável.
@compvar|Quando a absorção mostra lucro maior
Tudo depende de quanto **fixo ficou no estoque**.
1. Fixo por peça: 10. Sobraram 200 peças.
2. Fixo guardado: 200 × 10 = 2.000.
3. Absorção: 11.000. Variável: 9.000.
4. Diferença: 2.000. Fechou.
| Relação | Lucro maior |
| Produziu mais do que vendeu | Absorção |
| Igual | Iguais |
| Vendeu mais do que produziu | Variável |
ex: Na absorção, o aluguel "se esconde" nas mesas encalhadas e só aparece quando elas saem.
! Produzir demais sem vender **aumenta** o lucro na absorção. Com 2.000 peças feitas e 800 vendidas, o unitário cai a 25 e o lucro sobe para 15.000, com o depósito cheio.
= Estoque cresceu, absorção maior.
## 2
@rateio|Rateio muda a fatia, não o bolo
Ratear é repartir um custo comum por um critério.
1. Aluguel: 12.000.
2. Mesas usam 200 m² e cadeiras 100 m²: total 300.
3. Mesas: 200 ÷ 300 × 12.000 = **8.000**.
4. Cadeiras: 100 ÷ 300 × 12.000 = **4.000**.
| Critério | Mesas | Cadeiras |
| Área | 8.000 | 4.000 |
| Horas (metade cada) | 6.000 | 6.000 |
| Soma | 12.000 | igual |
ex: Dividir a conta do apartamento por pessoa ou por tamanho do quarto muda quanto cada um paga, mas o aluguel é o mesmo.
! Dizer que trocar o critério muda o custo total da empresa. O lucro total só pode mudar se houver estoque.
= Critério é a faca; o bolo não cresce.
@ocios|Capacidade normal e ociosidade
A norma não deixa a fábrica parada encarecer o produto.
1. Fixo 10.000, capacidade normal 1.000: R$ 10 por peça.
2. Fez só 600: leva 600 × 10 = 6.000 ao produto.
3. Os outros 4.000 são **despesa** do período.
| Produção | Fixo por peça | Ao resultado |
| 600 | 10 | 4.000 |
| 1.000 | 10 | 0 |
| 2.000 | 5 | 0 |
ex: O ônibus de 40 lugares saiu com 10. O passageiro não paga quatro passagens: a empresa assume as cadeiras vazias.
Acima do normal, o unitário **cai** (2.000 peças: R$ 5), para o estoque não valer mais do que se gastou.
! Dividir 10.000 por 600 = 16,67. É a absorção pura; pela norma, use 10. Veja se o enunciado fala em capacidade normal.
= Produto paga o que usou; a ociosidade é da empresa.
@depto|Departamento auxiliar não toca no produto
Manutenção não faz mesa: cuida de quem faz. Por isso o custo passa por uma etapa.
1. Manutenção gastou 3.000.
2. Corte usou 1/3 das horas: recebe 1.000.
3. Montagem usou 2/3: recebe 2.000.
4. Corte e montagem repassam ao produto, junto com os próprios custos.
| Departamento | Repassa para |
| Auxiliar | Outros departamentos |
| Produtivo | Produto |
ex: O técnico que conserta o forno cobra da cozinha; a cozinha põe no preço do prato.
! Mandar o custo da limpeza direto para a unidade do produto.
= Auxiliar passa ao produtivo, produtivo passa ao produto.
@armaz|Armazenagem: custo só se for etapa
Pergunte: **enquanto está guardado, o produto está ficando pronto?**
| Situação | Classificação |
| Queijo maturando | Custo |
| Vinho envelhecendo | Custo |
| Madeira secando | Custo |
| Mesa pronta no galpão | Despesa |
ex: O bolo esfriando antes da cobertura ainda está em produção. O bolo pronto na vitrine só espera cliente.
Também ficam fora: desperdício anormal, administração geral e gastos de venda.
! Dizer que todo gasto do galpão da fábrica é custo. Se guarda produto pronto, é despesa.
= Guardar para ficar pronto: custo. Guardar porque está pronto: despesa.
`);
  P("CC.var", `
@ent|O que entra no produto no variável
Só os custos que **crescem com a produção**, sejam diretos ou indiretos.
| Custo | Entra? |
| Matéria-prima | Sim |
| Energia por peça (indireta e variável) | Sim |
| Aluguel da fábrica | Não |
| Supervisor mensalista | Não |
1. Variável por peça: 20.
2. Fixo: 1.000 para 100 peças.
3. Custo unitário no variável: **20** (na absorção seria 30).
ex: Pergunte: se eu fizer mais uma peça, quanto gasto a mais? Só isso é o custo dela.
! O apelido "custeio direto" engana: ele não separa diretos de indiretos, e sim **variáveis de fixos**.
= Mais uma peça, mais um gasto: entra.
@fix|Fixos vão inteiros para o mês
A fábrica pagaria o aluguel mesmo sem produzir. Então ele é tratado como custo **do período**, não do produto.
1. Fez 100, vendeu 80, preço 50.
2. Receita 4.000 − variáveis 80 × 20 = 1.600: margem 2.400.
3. Menos fixos **inteiros**: 1.000.
4. Lucro: 1.400.
| Método | Fixo que vai ao resultado |
| Absorção | 80 × 10 = 800 |
| Variável | 1.000 |
ex: A academia cobra a mensalidade cheia, tenha você ido 5 ou 25 dias.
! Lançar só o fixo das unidades vendidas. Isso é absorção.
= Fixo é do mês, não da peça.
@dif|A diferença de lucro em uma conta só
**Diferença = variação do estoque × fixo por unidade.**
1. Produziu 100, vendeu 80: sobraram 20.
2. Fixo por unidade: 1.000 ÷ 100 = 10.
3. Diferença: 20 × 10 = **200**.
4. Absorção 1.600 − variável 1.400 = 200. Confere.
| Estoque de 20 | Valor |
| Absorção | 600 |
| Variável | 400 |
| Diferença | 200 |
ex: O estoque da absorção vale 200 a mais, e o lucro também. É o mesmo aluguel, guardado dentro das peças.
! Refazer as duas demonstrações inteiras na prova. A conta curta responde.
= Peças que sobraram vezes o fixo de cada uma.
? Produziu 500, vendeu 450, fixo 20.000. Diferença? => 50 × 40 = 2.000 a mais na absorção.
@mai|Quem dá mais lucro em cada situação
| Situação | Estoque | Lucro maior |
| Produção maior que venda | Cresce | Absorção |
| Produção igual à venda | Igual | Iguais |
| Venda maior que produção | Diminui | Variável |
No terceiro caso, a absorção devolve ao resultado o fixo que estava guardado de meses passados, e por isso fica menor.
ex: Mês 1: fez 100, vendeu 80. Absorção 200 a mais. Mês 2: fez 100, vendeu 120. Absorção 200 a menos. No total dos dois meses, **o lucro é igual**.
! Achar que um método dá sempre mais lucro. Só muda **quando** o lucro aparece.
= Encheu o depósito, absorção; esvaziou, variável.
@lei|Para que o variável serve e para que não serve
| Uso | Serve? |
| Balanço publicado | Não |
| Imposto de renda | Não |
| Decidir preço, corte, mix | Sim |
| Achar ponto de equilíbrio | Sim |
Por que não é aceito: a norma manda pôr no estoque **todos** os custos de produção, com o fixo.
ex: A dona da confecção usa o variável para decidir se aceita um pedido e entrega ao contador os dados para fechar por absorção.
! Dizer que a lei proíbe a empresa de calcular pelo variável.
= Decide com o variável, publica com a absorção.
@com|Comissão entra na margem, não no estoque
Comissão é **despesa variável**: só existe se houver venda. A peça no depósito ainda não gerou comissão.
1. Preço 50, custo variável 20, comissão 5.
2. Estoque: **20** por peça.
3. Margem de contribuição: 50 − 20 − 5 = **25**.
| Item | Estoque | Margem |
| Custo variável | Sim | Sim |
| Despesa variável | Não | Sim |
| Fixos | Não | Não |
ex: O corretor só recebe quando vende a casa. Enquanto ela está à venda, não há comissão no valor dela.
! Avaliar o estoque a 25 (20 + 5).
= Sem venda, sem comissão no estoque.
@ab|Separar o misto por alto e baixo
Compare o mês de **maior** e o de **menor** volume. O que mudou só pode ser variável.
1. 100 unidades: 1.500. 200 unidades: 2.300.
2. Diferença de custo: 800. De volume: 100.
3. Variável: 800 ÷ 100 = **8** por unidade.
4. Fixo: 1.500 − 100 × 8 = **700**.
5. Prova: 700 + 200 × 8 = 2.300.
| Volume | Fixo | Variável |
| 100 | 700 | 800 |
| 200 | 700 | 1.600 |
ex: Duas corridas de táxi: 10 km por R$ 35 e 20 km por R$ 65. Cada km custa 3, e a bandeirada é 5.
! Dividir 1.500 por 100 = 15. Isso mistura o fixo.
! Escolher pelo maior custo em vez do maior **volume**.
= Diferença de custo sobre diferença de volume.
@ven|O lucro segue as vendas
No variável, encher o depósito não melhora o resultado.
| Produz | Vende | Absorção | Variável |
| 100 | 80 | 1.600 | 1.400 |
| 200 | 80 | 2.000 | 1.400 |
Na absorção com 200 peças: fixo por peça 5, custo 25, lucro 4.000 − 2.000 = 2.000. Nada a mais foi vendido.
ex: O gerente que ganha bônus por lucro pode produzir sem parar na absorção. No variável, só ganha se vender.
Por isso o variável é preferido para avaliar a gestão.
! Dizer que produzir mais aumenta o lucro no variável.
= Vendeu, lucrou; estocou, nada mudou.
`);
  P("CC.mc", `
@def|Margem de contribuição: quanto cada venda ajuda
É o que sobra de cada unidade depois de pagar **só o que ela mesma causou**.
1. Preço: 100.
2. Matéria-prima: −40.
3. Comissão: −10.
4. Margem: **50**.
| Abate | Não abate |
| Material | Aluguel |
| Comissão | Salário fixo |
| Imposto sobre a venda | Depreciação linear |
| Frete por unidade | Seguro da fábrica |
ex: Cada ingresso vendido por R$ 100 custa R$ 50 em brinde e taxa. Os outros 50 ajudam a pagar o palco.
Lucro = margem total − fixos: 200 × 50 − 7.000 = 3.000.
! Esquecer as **despesas** variáveis (comissão e imposto) e abater só custos.
= Preço menos tudo o que nasce com a venda.
@fixo|Fixo rateado não entra na margem
Se o fixo existe com ou sem a venda, ela não o causou. Colocá-lo na conta engana a decisão.
| Produto X | Valor |
| Preço | 100 |
| Variáveis | 50 |
| Margem | **50** |
| Aluguel rateado | 60 |
| "Lucro" após rateio | −10 |
ex: X parece dar prejuízo de 10. Mas sem X o aluguel continua, e a empresa perde os 50.
Exceção útil: fixo **identificado** com o produto (máquina exclusiva alugada) sai em uma segunda margem: 5.000 − 1.500 = 3.500.
! Chamar 100 − 50 − 60 de margem de contribuição.
= Se não some com o produto, não é culpa dele.
@idx|Índice de margem
Mostra quantos centavos de cada real vendido sobram para os fixos.
1. Índice = margem ÷ preço = 50 ÷ 100 = **50%**.
2. Vendeu R$ 20.000: margem de 10.000.
3. Fixos 7.000: lucro 3.000.
| Produto | Preço | Margem | Índice |
| A | 100 | 50 | 50% |
| B | 50 | 40 | 80% |
ex: A deixa mais dinheiro por peça; B deixa mais por real vendido.
Serve quando só há o faturamento, sem quantidade: equilíbrio em reais = 7.000 ÷ 0,50 = 14.000.
! Escolher sempre pelo índice. Sem limite de vendas em reais, vale a margem **em reais por unidade**.
= Quantos centavos de cada real ficam.
@lim|Recurso limitado: margem por hora
Quando falta algo (hora de máquina, matéria-prima), a pergunta muda para: **quanto cada hora rende?**
| Produto | Margem | Horas | Por hora |
| A | 50 | 5 | 10 |
| B | 40 | 2 | **20** |
1. Há 100 horas. Procura: 15 de A e 30 de B.
2. B primeiro: 30 × 2 = 60 h, margem 1.200.
3. Sobram 40 h: 8 de A, margem 400.
4. Total: **1.600**.
5. Se começasse por A: 750 + 480 = 1.230.
ex: Motorista com o tempo contado prefere duas corridas curtas de R$ 40 a uma longa de R$ 50.
! Escolher A porque tem a maior margem unitária.
! Esquecer o limite da **procura** e fazer 50 de B.
= Divida pelo que falta.
@corte|Produto com "prejuízo" que não deve ser cortado
1. Produto dá prejuízo contábil de 2.000.
2. Margem de contribuição total: +5.000.
3. Fixos rateados a ele: 7.000, que **continuam** se ele sair.
4. Cortar: perde 5.000 e mantém os 7.000. O lucro da empresa **piora 5.000**.
| Fixos somem? | Margem | Decisão |
| Não | Positiva | Manter |
| Não | Negativa | Cortar |
| Sim, e superam a margem | Positiva | Cortar |
ex: Dividir o aluguel com um colega que paga R$ 500 dos R$ 700 da parte dele. Mandá-lo embora faz você pagar 500 a mais.
! Decidir pelo lucro depois do rateio.
= Margem positiva ajuda, mesmo sem cobrir a fatia do aluguel.
@esp|Pedido especial abaixo do custo total
Custo total 80, sendo 50 variável e 30 fixo. Oferta: 60.
1. Há capacidade sobrando? Sim.
2. O fixo já está pago pelas vendas normais.
3. Ganho por peça: 60 − 50 = **10**.
4. 100 peças: lucro 1.000 maior.
| Condição | Aceita? |
| Capacidade ociosa, preço acima do variável | Sim |
| Sem capacidade: deixa de vender com margem 50 | Não |
| Clientes atuais vão exigir o preço | Cuidado |
ex: Avião quase saindo com assentos vazios: vender barato ainda ganha, porque o voo sai de qualquer jeito.
! Recusar porque 60 é menor que 80.
= Sobra lugar e cobre o variável: aceite.
@fazer|Fazer ou comprar: só o que some conta
Compare o preço de fora com o **custo evitável**.
1. Fazer: variável 30 + fixo que some 5 + fixo que fica 8 = 43.
2. Evitável: 30 + 5 = **35**.
3. Comprar a 33: economiza 2 por peça.
4. Se comprasse a 38: pior, mesmo sendo menor que 43.
| Preço de compra | Decisão |
| 33 | Comprar |
| 38 | Fazer |
ex: Comer fora custa R$ 30; cozinhar gasta 20 de comida. O aluguel da cozinha não entra: você paga de todo jeito.
Se o espaço liberado puder ser alugado, esse ganho soma a favor de comprar.
! Comparar com o custo total de 43.
= Compra se o preço for menor que o que deixo de gastar.
@perd|Custo perdido não pesa; oportunidade pesa
| Tipo | O que é | Conta na decisão? |
| Perdido | Já gasto, não volta | Não |
| De oportunidade | O que deixo de ganhar | Sim |
1. Máquina comprada por 50.000: já foi.
2. Usá-la impede alugá-la por 1.000 ao mês.
3. Na decisão entram os **1.000**, não os 50.000.
ex: Comprou ingresso de R$ 80 e está doente. Os 80 se foram indo ou não. A escolha é só: ir me faz bem hoje?
! "Já investimos muito, então precisamos continuar." É o erro clássico do custo perdido.
= Passado não decide; o que deixo de ganhar decide.
`);
  P("CC.cvl", `
@mc|Margem unitária: a base de todas as contas
1. Preço do bolo: 50.
2. Variáveis (ingredientes, caixa, comissão): 30.
3. Margem: **20**.
| Bolos | Margem total | Fixos | Resultado |
| 0 | 0 | 10.000 | −10.000 |
| 100 | 2.000 | 10.000 | −8.000 |
| 500 | 10.000 | 10.000 | 0 |
ex: Cada bolo coloca R$ 20 em um balde que precisa de 10.000 para pagar o aluguel. Depois de cheio, o que cai é lucro.
! Comissão e imposto sobre a venda também são variáveis: 10% de comissão sobre 50 leva a margem de 20 para 15.
= Preço menos variáveis: o que cada um põe no balde.
@pec|Ponto de equilíbrio contábil
Quantas unidades enchem o balde dos fixos.
1. Fixos: 10.000.
2. Margem: 20.
3. PE = 10.000 ÷ 20 = **500** bolos.
4. Prova: 500 × 50 = 25.000 de receita; custos 500 × 30 + 10.000 = 25.000.
| Vende | Resultado |
| 499 | −20 |
| 500 | 0 |
| 501 | +20 |
ex: A van custa R$ 200 por viagem e cada passageiro paga R$ 20. Com 10, empata.
! Usar só os custos fixos da fábrica. Entram **custos e despesas** fixos.
= Fixos divididos pela margem.
@pee|Equilíbrio econômico: já com o lucro desejado
Aqui "empatar" inclui remunerar o dono.
1. Fixos 10.000 + lucro desejado 4.000 = 14.000.
2. 14.000 ÷ 20 = **700**.
| Tipo | Numerador | PE |
| Financeiro | 8.000 | 400 |
| Contábil | 10.000 | 500 |
| Econômico | 14.000 | 700 |
ex: Se o dinheiro da padaria renderia R$ 4.000 no banco, empatar de verdade é ganhar pelo menos isso. É o **custo de oportunidade**.
O lucro desejado pode vir como porcentagem: capital de 100.000 × 4% = 4.000.
! Somar o lucro ao preço ou à margem. Ele entra **junto dos fixos**.
= Contábil: zero a zero. Econômico: zero a zero com o dono satisfeito.
@pef|Equilíbrio financeiro: só o que sai do caixa
1. Fixos: 10.000.
2. Tire a depreciação, que não é paga: −2.000.
3. Some parcelas de dívida, se houver.
4. 8.000 ÷ 20 = **400**.
| Com parcela de dívida de | PE financeiro |
| 0 | 400 |
| 2.000 | 500 |
| 6.000 | 700 |
ex: No aperto, a pergunta é "quanto preciso vender para pagar os boletos do mês?". Desgaste do carro não chega em boleto.
! Dizer que o financeiro é **sempre** o menor. Com muita dívida, ultrapassa os outros.
= Tira o que não se paga, põe o que se deve pagar.
@reais|Ponto de equilíbrio em reais
Útil quando a questão dá faturamento, não quantidade.
1. Índice de margem: 20 ÷ 50 = 40%.
2. PE = 10.000 ÷ 0,40 = **25.000**.
3. Confere: 500 bolos × 50 = 25.000.
| Dado do enunciado | Conta |
| Margem em R$ | Resultado em unidades |
| Margem em % | Resultado em reais |
ex: Loja com vendas de 80.000 e variáveis de 60.000: índice 25%. Fixos de 15.000: precisa vender 60.000.
! Dividir por 60% (o índice dos variáveis). Use o que **sobra**.
= Reais por porcentagem dá reais.
? Variáveis são 70% da receita e os fixos 21.000. PE? => 21.000 ÷ 0,30 = 70.000.
@imp|Lucro desejado depois do imposto
O imposto leva parte do lucro. Para sobrar 2.100, é preciso ganhar mais antes.
1. Alíquota: 30%. Sobra 70%.
2. Lucro antes: 2.100 ÷ 0,70 = **3.000**.
3. PE = (10.000 + 3.000) ÷ 20 = **650**.
4. Prova: 3.000 × 30% = 900 de imposto; sobram 2.100.
| Conta | Resultado | Certa? |
| 2.100 ÷ 0,70 | 3.000 | Sim |
| 2.100 × 1,30 | 2.730 | Não |
ex: Para receber R$ 700 líquidos com 30% de desconto, o bruto precisa ser 1.000, não 910.
! Multiplicar por 1,30. O imposto incide sobre o valor **antes** dele.
! No equilíbrio contábil não há lucro, então não há imposto sobre o lucro.
= Líquido dividido pelo que sobra.
## 2
@ms|Margem de segurança
Quanto as vendas podem cair antes de entrar no prejuízo.
1. Vende 800, PE 500.
2. Em unidades: **300**.
3. Em reais: 300 × 50 = 15.000.
4. Em %: 300 ÷ 800 = **37,5%**.
| Vendas | Margem | Risco |
| 800 | 37,5% | Confortável |
| 550 | 9% | Alto |
ex: É a distância entre o carro e o barranco.
! Dividir por 500, o PE. A base é a venda **atual**.
= Vendas menos equilíbrio, sobre as vendas.
@efeito|O que empurra o ponto de equilíbrio
Pense na divisão **fixos ÷ margem**.
| Mudança | Margem | PE |
| Preço 50 para 55 | 25 | 400: cai |
| Variável 30 para 34 | 16 | 625: sobe |
| Fixos 10.000 para 12.000 | 20 | 600: sobe |
ex: Aumentou o aluguel: o balde ficou maior. Aumentou a farinha: cada bolo põe menos no balde. Nos dois casos, precisa vender mais.
Repare: 10% a mais no **preço** derrubou o PE em 20%. O preço é a alavanca mais forte.
! Preço e variável subindo o mesmo valor em reais: a margem não muda, o PE também não.
= Fixo maior ou margem menor: equilíbrio mais longe.
@volume|Vender mais não muda o ponto de equilíbrio
O PE depende de preço, variável e fixo. A quantidade vendida não está na fórmula.
| Vende | PE | Lucro | Segurança |
| 800 | 500 | 6.000 | 37,5% |
| 900 | 500 | 8.000 | 44,4% |
ex: A linha de chegada não muda de lugar porque você correu mais rápido.
! "O aumento das vendas reduz o ponto de equilíbrio." Falso: aumenta a **distância** até ele.
= Vendas mudam o lucro, não a linha.
@lucro|Lucro direto pelo ponto de equilíbrio
Depois do PE, os fixos já estão pagos. Cada unidade vira lucro.
1. Vendeu 800: 300 acima do PE.
2. 300 × 20 = **6.000**.
3. Prova: 800 × 20 − 10.000 = 6.000.
| Vende | Distância do PE | Resultado |
| 450 | −50 | −1.000 |
| 800 | +300 | +6.000 |
ex: Rifa: vendido o número que paga o prêmio, o resto é ganho.
! Multiplicar a sobra pelo **preço** (300 × 50). Cada bolo a mais ainda gasta 30.
= Passou do ponto: margem é lucro.
@mix|Vários produtos: margem média
Pondere pela participação de cada um nas unidades vendidas.
1. A: margem 20, 60% das unidades. B: margem 10, 40%.
2. Média: 20 × 0,60 + 10 × 0,40 = 12 + 4 = **16**.
3. Fixos 8.000: PE = 8.000 ÷ 16 = 500.
4. Divida: 300 de A e 200 de B.
5. Prova: 300 × 20 + 200 × 10 = 8.000.
| Se a mistura mudar para | Média | PE |
| 60/40 | 16 | 500 |
| 20/80 | 12 | 667 |
ex: Lanchonete que vende mais suco (margem alta) que água empata mais cedo.
! Usar média simples (15), que só vale com metade de cada.
= Peso vezes margem, somado.
`);
  P("CC.abc", `
@log|A lógica: produto consome atividade, atividade consome recurso
O método tradicional pula direto do gasto para o produto por horas ou volume. O ABC coloca a **atividade** no meio.
1. Recurso: salário do inspetor, 9.000.
2. Atividade: inspecionar lotes.
3. Produto: usa tantas inspeções.
| Método | Caminho |
| Tradicional | Gasto para departamento, depois produto |
| ABC | Gasto para **atividade**, depois produto |
ex: Inspecionar um lote de 10 peças dá quase o mesmo trabalho que um de 1.000. Ratear por peça esconde isso.
! Dizer que os produtos consomem recursos diretamente. No ABC, quem consome recursos é a atividade.
= Produto pede trabalho; trabalho gasta dinheiro.
@dir|Os dois direcionadores
Direcionador é **o que causa** o custo.
| Estágio | Nome | Liga | Exemplo |
| 1º | De recursos | Gasto à atividade | Tempo do funcionário |
| 2º | De atividades | Atividade ao produto | Nº de inspeções |
1. Funcionário ganha 10.000 e passa 90% do tempo inspecionando: atividade recebe 9.000.
2. Houve 30 inspeções: 9.000 ÷ 30 = 300 cada.
3. Produto B usou 20: recebe **6.000**.
ex: Conta do restaurante: primeiro se vê quanto a cozinha gastou, depois quantos pratos cada mesa pediu.
! Inverter: "número de inspeções" é do **segundo** estágio.
= Primeiro para a atividade, depois para o produto.
@ind|O ABC existe por causa dos indiretos
Os custos diretos já têm endereço certo. O problema são os indiretos, que cresceram com a automação.
| Custo | Tradicional | ABC |
| Matéria-prima | Direto | Direto, igual |
| Setup, inspeção, compras | Rateio por volume | Por causa real |
Ordem de preferência para atribuir: **direta**, depois **rastreamento** por direcionador, e só por último o rateio.
ex: Em uma fábrica com 5% de indiretos, o ABC muda pouco. Com 50%, muda muito.
! Dizer que o ABC **elimina** todo rateio. Ele reduz; algo como a vigilância pode continuar rateado.
= Quanto mais indireto, mais o ABC ajuda.
@vol|O produto raro costuma sair barato demais
Inspeção de 9.000; A faz 1.000 peças e 10 inspeções; B faz 100 peças e 20 inspeções.
| Método | A por peça | B por peça |
| Por volume | 8,18 | 8,18 |
| ABC | 3,00 | **60,00** |
1. Volume: 9.000 ÷ 1.100 = 8,18 para todos.
2. ABC: 300 por inspeção. A: 3.000 ÷ 1.000 = 3. B: 6.000 ÷ 100 = 60.
ex: O bolo personalizado exige três reuniões com o cliente. Se cobrar pelo peso, como o bolo comum, dá prejuízo.
! Inverter: o de **baixo** volume e complexo era subavaliado (parecia barato); o de alto volume, superavaliado.
= Pouco e complicado custa mais do que parece.
@val|Atividade que agrega e que não agrega valor
Pergunta única: **o cliente pagaria por isso se soubesse?**
| Atividade | Agrega? | O que fazer |
| Pintar | Sim | Melhorar |
| Montar | Sim | Melhorar |
| Refazer peça | Não | Eliminar |
| Transportar entre galpões | Não | Reduzir |
| Esperar na fila | Não | Reduzir |
ex: No conserto do celular, você paga pela troca da tela, não pelos três dias em que ele ficou na gaveta.
Algumas não agregam e são **necessárias**, como a exigência legal de um registro: não dá para cortar, só simplificar.
! Dizer que inspeção agrega valor por melhorar a qualidade. Em geral é classificada como não agregadora: o cliente quer que saia certo de primeira.
= Paga ou não paga? Isso decide.
@des|Desvantagens do ABC
| Vantagem | Desvantagem |
| Menos arbitrário | Caro de implantar |
| Mostra processos | Exige muitos dados |
| Serve a serviços e governo | Precisa de atualização constante |
ex: Uma padaria com três produtos não precisa medir 40 atividades: o custo da medição supera o ganho.
Na forma completa, inclui **despesas** (administração, vendas) no custo do produto. Por isso, desse jeito, não serve para avaliar estoque no balanço.
! Dizer que o ABC é simples e barato, ou que é o método exigido pelo fisco (é a absorção).
= Mais preciso e mais caro.
@cur|ABC de custos não é curva ABC
Mesmo nome, assuntos diferentes.
| Ponto | Custeio ABC | Curva ABC |
| Sigla | Activity-Based Costing | Classes A, B e C |
| Assunto | Custo por atividade | Controle de estoque |
| Ideia | Causa do custo | Poucos itens valem muito |
ex: Na farmácia, 20% dos remédios somam 80% do valor: são a classe **A**, com controle diário. O algodão é classe C.
A curva vem do princípio de **Pareto** (80/20).
! Questão que define o custeio ABC como "classificar itens por valor".
= Atividade custa; curva classifica.
@abm|ABM: usar os dados para mudar
O ABC **mede**; o ABM (gestão baseada em atividades) **age**.
| Sigla | Pergunta |
| ABC | Quanto custa cada atividade? |
| ABM | Como fazer melhor ou eliminar? |
1. O ABC mostra: retrabalho custa 12.000 por mês.
2. O ABM pergunta por quê: peça mal cortada.
3. Troca a lâmina, o retrabalho cai para 2.000.
ex: O aplicativo do banco mostra quanto você gastou em delivery (ABC). Decidir cozinhar aos domingos é ABM.
! Dizer que ABM é outro método de custeio para calcular o estoque.
= Um conta, o outro conserta.
`);
  P("CC.padrao", `
@def|Custo-padrão é a meta
É quanto o produto **deveria** custar em boas condições. Serve para comparar com o real e perguntar "por que saiu diferente?".
1. Define o padrão: 2 kg a R$ 10 = 20.
2. Mede o real: 2,2 kg a R$ 11 = 24,20.
3. Calcula o desvio: 4,20 a mais.
4. Descobre a causa e corrige.
| É | Não é |
| Ferramenta de controle | Método de custeio novo |
| Meta | Média do passado |
ex: A receita diz 500 g de farinha por bolo. O gasto foi 560 g. A receita é o padrão.
O padrão **físico** (kg, hora) vem da engenharia; o **monetário** (R$) vem da contabilidade.
! Dizer que o padrão substitui o custo real. Um só faz sentido ao lado do outro.
= Padrão é o que deveria; real é o que foi.
@tip|Ideal, corrente e estimado
| Tipo | Como se chega | Exemplo |
| Ideal | Tudo perfeito, sem parada | 1,8 kg |
| Corrente | Difícil, mas possível | 2 kg |
| Estimado | Média do passado | 2,3 kg |
ex: Correr 10 km. Ideal: tempo de campeão. Corrente: o seu melhor com treino. Estimado: o tempo que você costuma fazer.
O **corrente** é o mais usado: cobra esforço e aceita perdas normais. O ideal desanima; o estimado aceita os erros velhos.
! Dizer que o padrão corrente ignora ineficiências. Ele inclui as que não dá para evitar no momento.
= Perfeito, possível, provável.
@qtd|Variação de quantidade
Isola o efeito de **usar mais ou menos** material, com o preço parado no padrão.
1. Padrão: 2 kg. Real: 2,2 kg.
2. Diferença: 2 − 2,2 = −0,2 kg.
3. Vezes o preço **padrão**: −0,2 × 10 = **−2,00**.
4. Sinal negativo: gastou mais, desfavorável.
| Variação | Usa preço |
| Quantidade | Padrão |
| Preço | (usa quantidade) |
ex: Você usou mais gasolina que o previsto. Para saber quanto isso custou, use o preço previsto, senão mistura com o aumento do posto.
Quem explica: a **produção** (desperdício, máquina ruim).
! Usar o preço real (11) aqui.
= Quantidade varia, preço fica no padrão.
@pre|Variação de preço
Isola o efeito de **pagar mais ou menos** por kg.
1. Padrão: R$ 10. Real: R$ 11.
2. Diferença: 10 − 11 = −1.
3. Vezes a quantidade **padrão**: −1 × 2 = **−2,00**.
| Se a questão usa | Quantidade | Resultado |
| Três variações | Padrão (2) | −2,00 e mista à parte |
| Duas variações | Real (2,2) | −2,20, com a mista dentro |
ex: O posto subiu R$ 1 por litro. O efeito sobre o que você **planejava** abastecer é a variação de preço.
Quem explica: o setor de **compras**.
! Não ler se há "variação mista". Sem ela no enunciado, a conta do preço usa a quantidade real.
= Preço varia, quantidade fica no padrão.
@mis|Variação mista: o pedaço que é dos dois
Os 0,2 kg a mais também foram comprados mais caro. Esse cantinho não é só do preço nem só da quantidade.
1. 0,2 kg a mais × R$ 1 a mais = **0,20** desfavorável.
2. Some tudo: 2,00 + 2,00 + 0,20 = 4,20.
3. Confere: 24,20 − 20 = 4,20.
| Parte | Valor |
| Quantidade | −2,00 |
| Preço | −2,00 |
| Mista | −0,20 |
| Total | **−4,20** |
ex: Desenhe um quadrado de 2 por 10 e aumente os dois lados. As duas faixas são quantidade e preço; o cantinho novo é a mista.
! Deixar o total sem fechar. Use sempre o total para conferir o sinal da mista.
= O canto do quadrado.
@fav|Favorável ou desfavorável
Olhe quem é maior, não o sinal: cada autor subtrai em uma ordem.
| Comparação | Nome |
| Real menor que o padrão | Favorável |
| Real maior que o padrão | Desfavorável |
1. Padrão: 3 h × 20 = 60.
2. Real: 2,5 h × 22 = 55.
3. Gastou 5 a menos: **favorável**.
ex: Orçou a viagem em R$ 1.000 e gastou 900. Favorável.
Favorável nem sempre é bom: material mais barato pode ter gerado mais desperdício ou peça ruim.
! Decorar "negativo é ruim". Se a questão fizer real − padrão, negativo é **bom**.
= Gastou menos que a meta: favorável.
@mod|Mão de obra: eficiência e taxa
São as mesmas contas do material, com outros nomes.
| Material | Mão de obra |
| Quantidade | **Eficiência** (horas) |
| Preço | **Taxa** (valor da hora) |
1. Padrão 3 h a R$ 20; real 2,5 h a R$ 22.
2. Eficiência: 0,5 × 20 = +10.
3. Taxa: −2 × 3 = −6.
4. Mista: +1.
5. Total: 60 − 55 = **+5**, favorável.
ex: Contratou um pintor mais caro por hora, que terminou antes. A taxa piorou, a eficiência compensou.
Quem explica: taxa é do setor de pessoal; eficiência, da chefia da produção.
! Trocar os nomes: horas a mais são **ineficiência**, não taxa.
= Tempo é eficiência; valor da hora é taxa.
@cif|Variação de volume dos custos indiretos
O fixo foi planejado para uma quantidade. Se a produção muda, cada peça carrega fatia diferente.
1. Previsto: 10.000 para 1.000 peças = R$ 10.
2. Fez só 800: 10.000 ÷ 800 = 12,50.
3. Variação de volume: **−2,50** por peça.
| Variação | Causa |
| Volume | Produziu mais ou menos |
| Custo | Gastou diferente do previsto para aquele volume |
| Eficiência | Usou horas demais ou de menos |
ex: Van fretada por R$ 100 para 10 pessoas. Foram 8: cada uma paga 12,50, e ninguém gastou errado.
! Culpar o setor de compras pela variação de volume. O gasto fixo foi o mesmo; mudou o divisor.
= Mesmo fixo, menos peças, fatia maior.
@est|Padrão no balanço: só se estiver perto do real
| Situação | Pode? |
| Usar o padrão durante o mês | Sim |
| Balanço com padrão próximo do real | Sim |
| Balanço com padrão muito diferente | Não: ajustar |
1. Estoque ao padrão: 20.000. Real: 24.200.
2. A diferença de 4.200 não pode ser ignorada.
3. Reparte-se entre estoque e custo dos vendidos.
ex: O velocímetro que erra 1 km/h serve; o que erra 30, não.
A norma manda usar níveis **normais** de material, mão de obra e capacidade, e rever com regularidade.
! Dizer que o CPC 16 proíbe o custo-padrão. Ele aceita, se os resultados se aproximarem do custo.
= Perto do real, vale; longe, ajusta.
`);
  P("CC.equiv", `
@def|Equivalente de produção: somar os pedaços
No fim do mês há peças pela metade. Para dividir o custo, converte-se o inacabado em **quantas inteiras daria**.
1. 200 peças com 50% prontas.
2. 200 × 50% = **100** equivalentes.
| Peças | Grau | Equivalente |
| 100 | 50% | 50 |
| 200 | 25% | 50 |
| 50 | 100% | 50 |
ex: Quatro meias pizzas alimentam como duas inteiras.
! Contar as 200 como 200. O custo por peça sairia baixo demais.
! Contar como zero. Já se gastou nelas.
= Inacabadas vezes o quanto estão prontas.
@uni|Custo unitário pelo equivalente
1. Iniciou 1.000; terminou 800; 200 a 50%.
2. Equivalente: 800 + 100 = **900**.
3. Custo do mês: 90.000.
4. Unitário: 90.000 ÷ 900 = **100**.
| Divisor | Resultado | Certo? |
| 900 | 100 | Sim |
| 1.000 | 90 | Não |
| 800 | 112,50 | Não |
ex: Pintou 8 paredes e metade de outra, gastando 8,5 latas: uma lata por parede.
! Dividir pelas iniciadas ou só pelas acabadas.
= Custo do mês sobre o trabalho feito no mês.
@ela|Quanto vale o que ficou no meio
1. Em elaboração: 100 equivalentes × 100 = **10.000**.
2. Acabadas: 800 × 100 = 80.000.
3. Soma: 90.000, igual ao gasto. Fechou.
| Destino | Valor |
| Produtos acabados | 80.000 |
| Em elaboração (estoque) | 10.000 |
ex: Obra com 30% feita já vale 30% do que se gastaria: é ativo, não prejuízo.
! Multiplicar 200 peças por 100 = 20.000. O total daria 100.000, mais do que se gastou. A **prova da soma** pega o erro.
= Equivalente vezes unitário, e a soma tem de fechar.
@gra|Graus diferentes para cada elemento
Em geral o material entra todo no início, e o trabalho vai aos poucos. Então se calcula **um equivalente para cada**.
| Elemento | Equivalente | Custo | Unitário |
| Material (100%) | 800 + 200 = 1.000 | 100.000 | 100 |
| Conversão (50%) | 800 + 100 = 900 | 45.000 | 50 |
1. Acabada: 100 + 50 = 150. 800 × 150 = 120.000.
2. Em elaboração: 200 × 100 + 100 × 50 = **25.000**.
3. Soma: 145.000 = 100.000 + 45.000.
ex: O bolo no forno já tem todos os ingredientes, mas só metade do tempo de forno.
! Aplicar 50% também ao material.
= Material no começo, mão de obra no caminho.
@pep|Estoque inicial pelo PEPS
Havia 100 peças com 40% prontas do mês passado. Neste mês, só se fez **o que faltava**.
1. Faltava: 100 − 40 = 60%.
2. Equivalente do mês para elas: 100 × 60% = **60**.
3. Some as iniciadas e terminadas no mês e as que ficaram no meio.
| Critério | Estoque inicial |
| PEPS | Só o trabalho deste mês |
| Média | Mistura custos e unidades dos dois meses |
ex: Livro com 40% lido em maio: em junho, para terminar, leu 60%.
! Usar os 40% já feitos. Eles são custo do mês passado.
= PEPS conta o que faltava, não o que já havia.
@ord|Produção por ordem e por processo
| Ponto | Ordem | Processo (contínua) |
| Produto | Sob encomenda | Igual, sem parar |
| Acumula por | Pedido | Período |
| Usa equivalente? | Não | **Sim** |
| Exemplo | Navio, vestido de noiva | Cimento, leite |
ex: A costureira abre uma ficha para cada vestido e anota tudo nela. O laticínio soma o gasto do mês e divide pelos litros.
Na ordem, a peça inacabada no fim do mês vale o que está **anotado na ficha**: não é preciso equivalente.
! Dizer que gráfica de convites é processo. Cada pedido é diferente: ordem.
= Ficha do pedido ou divisão do mês.
## 2
@dep|Departamento de serviço
| Tipo | Faz | Exemplo |
| Produção | Mexe no produto | Corte, montagem |
| Serviço | Ajuda os outros | Limpeza, manutenção |
1. Limpeza: 6.000, por área.
2. Corte 100 m² e montagem 200 m²: total 300.
3. Corte: 2.000. Montagem: 4.000.
4. Limpeza fica com zero.
ex: O síndico não mora em nenhum apartamento: o custo dele é dividido entre quem mora.
Serve para duas coisas: ratear melhor e **controlar**, pois cada chefe responde pelos gastos do seu setor.
! Passar o serviço direto ao produto.
= Ajuda quem faz; quem faz paga.
@seq|Direto, sequencial e recíproco
Quando há mais de um setor de serviço, eles também se ajudam entre si.
| Método | Serviço ajuda serviço? |
| Direto | Ignora |
| Sequencial | Só em uma direção |
| Recíproco | Nos dois sentidos, com equações |
1. Sequencial: primeiro distribui a limpeza, inclusive para a manutenção.
2. A limpeza sai do jogo.
3. Depois a manutenção distribui só para a produção.
ex: Fila de repasse: quem já passou o prato não recebe de volta.
Costuma-se começar pelo setor que atende **mais** departamentos.
! Fazer a manutenção devolver custo à limpeza no sequencial.
= Direto pula, sequencial desce, recíproco vai e volta.
@bas|A base deve lembrar a causa do custo
| Custo | Base |
| Aluguel, limpeza | Área |
| Refeitório | Nº de empregados |
| Energia | Potência instalada |
| Almoxarifado | Nº de requisições |
Pergunte: **o que faz esse custo crescer?** Mais gente faz crescer o refeitório; mais área faz crescer a limpeza.
ex: Refeitório de 9.000: corte com 10 pessoas e montagem com 20. Corte 3.000 e montagem 6.000.
! Usar uma base única para tudo só porque é mais fácil.
= O que causa, divide.
`);
  P("CC.compara", `
@abs|Absorção: todos os custos de produção
1. Produz 1.000. Variável 20, fixo 10.000.
2. Fixo por peça: 10.
3. Custo por peça: **30**.
4. Vende 800 a 50: 40.000 − 24.000 = 16.000.
5. Menos despesa de 5.000: **11.000**.
| Entra | Não entra |
| Fixo de produção | Despesa de venda |
| Variável de produção | Despesa administrativa |
ex: A peça no estoque carrega uma parte do aluguel da fábrica: 200 × 30 = 6.000.
! Dizer que a despesa de 5.000 também é dividida entre as peças.
= Tudo da fábrica: 30.
@var|Variável: só o que cresce com a peça
Mesmos dados:
1. Custo por peça: **20**.
2. Margem: 800 × (50 − 20) = 24.000.
3. Menos fixo inteiro 10.000 e despesa 5.000: **9.000**.
| Dado | Absorção | Variável |
| Peça | 30 | 20 |
| Estoque de 200 | 6.000 | 4.000 |
| Lucro | 11.000 | 9.000 |
ex: No variável, o aluguel do mês é pago pelo mês, tenha a peça sido vendida ou não.
! Dizer que a despesa variável de venda entra no custo do estoque. Entra só na margem.
= Só o variável: 20.
@ace|Qual método é aceito
| Método | Balanço e fisco |
| Absorção | **Aceito** |
| Variável | Não |
| ABC completo, com despesas | Não |
| Pleno (RKW) | Não |
| Padrão | Só se próximo do real |
ex: A empresa pode usar cinco métodos por dentro, mas o balanço que o banco lê sai por absorção.
Motivo: o CPC 16 manda que o estoque tenha os custos de transformação **fixos e variáveis**, sem despesas.
! Achar que por ser mais preciso o ABC é o exigido.
= Para fora de casa, absorção.
@dif|De onde vêm os 2.000 de diferença
1. Sobraram 1.000 − 800 = 200 peças.
2. Cada uma guarda 10 de fixo na absorção.
3. 200 × 10 = **2.000**.
4. 11.000 − 9.000 = 2.000.
| Onde está o fixo de 10.000 | Absorção | Variável |
| Resultado | 8.000 | 10.000 |
| Estoque | 2.000 | 0 |
ex: O mesmo aluguel: em um método, 2.000 ainda estão no depósito.
! Procurar a diferença nas despesas. Elas são iguais nos dois.
= Peças que sobraram vezes fixo por peça.
? Produz 2.000, vende 1.700, fixo 30.000. Diferença? => 300 × 15 = 4.500 a mais na absorção.
@mai|Produziu mais do que vendeu
| Estoque | Lucro maior |
| Cresceu | Absorção |
| Não mudou | Igual |
| Caiu | Variável |
ex: Fábrica produz o dobro para "melhorar o lucro". Na absorção melhora, sem um cliente a mais. O dinheiro, porém, foi embora em material.
Na prova, compare só dois números: produção e venda. Não precisa de mais conta para dizer qual é maior.
! Memorizar "absorção dá mais lucro" sem a condição.
= Sobe o estoque, sobe a absorção.
@abc|ABC em um exemplo curto
1. Setor de compras: 9.000 no mês.
2. Fez 90 pedidos: R$ 100 por pedido.
3. Produto X usou 60 pedidos: **6.000**.
4. Por volume, X (10% das peças) levaria só 900.
| Critério | X recebe |
| Volume | 900 |
| ABC | 6.000 |
ex: X é feito sob medida e exige muitos pedidos pequenos. O ABC mostra o trabalho que ele dá.
! Dizer que o ABC trata só de custos variáveis. Ele cuida dos **indiretos**, fixos ou não.
= Quem dá trabalho paga por ele.
@dir|Direcionador de recursos e de atividades
| Direcionador | Liga | Etapa |
| De recursos | Gasto à atividade | Primeira |
| De atividades | Atividade ao produto | Segunda |
1. Energia de 5.000: 40% no corte. O corte recebe 2.000 (recursos, por consumo).
2. Corte fez 200 operações: 10 cada.
3. Produto usou 30: recebe 300 (atividades).
ex: Salário do porteiro, repartido por horas entre portaria e entregas (primeiro). Entregas, repartidas por pacote entre moradores (segundo).
! Trocar a ordem das etapas.
= Recurso entra na atividade; atividade entra no produto.
@rkw|Custeio pleno (RKW)
Vai além da absorção: põe no produto custos **e despesas**, às vezes até o custo do capital.
1. Custo por absorção: 30.
2. Despesas de 5.000 ÷ 1.000 peças: 5.
3. Pleno: **35**.
4. Preço com 10 de lucro: 45.
| Método | Por peça |
| Variável | 20 |
| Absorção | 30 |
| Pleno | 35 |
ex: O autônomo que calcula o preço somando material, aluguel, contador e telefone usa o pleno.
! Usar no balanço. E cuidado: preço formado só pelo custo ignora o que o **mercado** paga.
= Absorção mais despesas.
@gar|Com gargalo, margem por hora
Gargalo é o ponto mais lento, que limita a fábrica toda.
| Produto | Margem | Horas no gargalo | Por hora |
| A | 60 | 3 | 20 |
| B | 40 | 1 | **40** |
1. Há 12 horas.
2. Só A: 4 peças, 240.
3. Só B: 12 peças, 480.
ex: Uma única cadeira de dentista: três consultas curtas podem render mais que uma longa.
É a ideia da **teoria das restrições**: melhorar fora do gargalo não aumenta o que sai da fábrica.
! Priorizar A por ter a maior margem por peça.
= Rende por hora do que falta.
`);
  P("CC.alav", `
@def|Alavancagem operacional vem do custo fixo
O fixo não cresce quando a venda cresce. Então o lucro cresce **mais** que ela.
| Dado | Hoje | +10% |
| Vendas (1.000 a 50) | 50.000 | 55.000 |
| Variáveis (30) | 30.000 | 33.000 |
| Margem | 20.000 | 22.000 |
| Fixo | 15.000 | 15.000 |
| Lucro | 5.000 | 7.000 |
Venda +10%, lucro +40%.
ex: Com uma alavanca, um empurrão pequeno levanta uma pedra grande. O fixo é a alavanca.
! Ela funciona nos dois sentidos: venda −10%, lucro −40%.
= Sem custo fixo, sem alavanca.
@gao|Grau de alavancagem operacional (GAO)
Duas fórmulas, mesmo resultado.
1. Por variação: 40% ÷ 10% = **4**.
2. Direta: margem 20.000 ÷ lucro 5.000 = **4**.
3. Leitura: cada 1% de venda muda 4% do lucro.
| Vendas mudam | Lucro muda |
| +5% | +20% |
| −25% | −100%: zera |
ex: GAO 4 e previsão de queda de 8%: o lucro cai 32%, de 5.000 para 3.400.
! Usar a **receita** no numerador. É a margem de contribuição.
= Margem sobre lucro.
? Margem 60, fixos 40. GAO? => Lucro 20; 60 ÷ 20 = 3.
@per|Perto do equilíbrio o GAO dispara
O lucro é o divisor. Quando ele é quase zero, a divisão explode.
| Unidades | Margem | Lucro | GAO |
| 760 | 15.200 | 200 | 76 |
| 1.000 | 20.000 | 5.000 | 4 |
| 3.000 | 60.000 | 45.000 | 1,33 |
ex: Quem tem R$ 1 e ganha mais 1 dobrou. Quem tem 1.000 e ganha 1, quase nada mudou.
Longe do equilíbrio, o GAO cai e tende a **1**, sem chegar a menos que isso enquanto houver lucro.
! Dizer que GAO alto é sinal de saúde. É sinal de **risco**.
= Lucro pequeno, alavanca enorme.
@seg|Margem de segurança é o inverso do GAO
1. Equilíbrio: 15.000 ÷ 20 = 750.
2. Vende 1.000: margem de segurança 250 ÷ 1.000 = **25%**.
3. GAO = 4. E 1 ÷ 4 = 25%.
| GAO | Segurança |
| 2 | 50% |
| 4 | 25% |
| 10 | 10% |
ex: Se uma queda de 25% zera o lucro, cada 1% de queda tira 4% dele. É a mesma informação vista de dois lados.
! Dizer que as duas crescem juntas. Mais alavancagem, **menos** segurança.
= Uma é 1 dividido pela outra.
@fin|Alavancagem financeira vem da dívida
Juro também é fixo: não cresce com o lucro. Por isso amplia o ganho (ou a perda) do dono.
1. Lucro antes de juros: 5.000. Juros: 1.000.
2. Lucro depois: 4.000.
3. Grau: 5.000 ÷ 4.000 = **1,25**.
| Retorno do negócio | Custo da dívida | Efeito |
| 20% | 12% | Ajuda o dono |
| 8% | 12% | Prejudica |
ex: Pegou a 12% e investiu a 20%: os 8% são seus. Se render 8%, você paga 4% do bolso.
! Confundir a causa: operacional é custo fixo; financeira é **juro**.
= Dívida só ajuda se rende mais do que custa.
@tot|Alavancagem total: multiplica
1. Operacional: 4.
2. Financeira: 1,25.
3. Total: 4 × 1,25 = **5**.
4. Venda +10%: lucro final +50%.
| Passo | Antes | Depois |
| Lucro antes de juros | 5.000 | 7.000 |
| Juros | 1.000 | 1.000 |
| Lucro final | 4.000 | 6.000 |
De 4.000 para 6.000 são 50%. Confere.
ex: Dois amplificadores de som ligados em série: um multiplica o outro.
! **Somar** os graus (5,25). Multiplica.
= Fixo vezes juro.
## 2
@mkp|Markup divisor
O preço precisa cobrir percentuais que incidem **sobre ele mesmo**. Por isso se divide.
1. Some: ICMS 18% + comissão 5% + despesas 7% + lucro 10% = 40%.
2. Sobra para o custo: 1 − 0,40 = **0,60**.
3. Custo 90: preço = 90 ÷ 0,60 = **150**.
4. Prova: 40% de 150 = 60; 150 − 60 = 90.
| Conta | Preço | Sobra para o custo |
| Dividir por 0,60 | 150 | 90 |
| Somar 40% | 126 | 75,60: falta |
ex: Se o governo fica com 18% do preço, some-se isso ao preço, não ao custo.
! Aplicar 40% sobre o custo. O lucro desaparece.
= Custo é 60% do preço: divida.
@mul|Markup multiplicador
É o divisor virado, para multiplicar em vez de dividir.
1. Divisor: 0,60.
2. Multiplicador: 1 ÷ 0,60 = **1,6667**.
3. 90 × 1,6667 = 150.
| Percentuais | Divisor | Multiplicador |
| 20% | 0,80 | 1,25 |
| 40% | 0,60 | 1,6667 |
| 50% | 0,50 | 2 |
ex: Loja com 50% de percentuais "dobra o custo": é o multiplicador 2.
! Dizer que o multiplicador é 1,40 (1 + 40%).
= Divide por um ou multiplica pelo inverso: dá igual.
? Percentuais de 35% e custo de 130. Preço? => 130 ÷ 0,65 = 200.
@alv|Custo-alvo: do preço para o custo
Caminho inverso do markup: o **mercado** dá o preço, e a empresa corre atrás do custo.
1. O mercado paga 100.
2. Lucro desejado: 15.
3. Custo máximo: **85**.
4. Custo atual 92: precisa cortar 7.
| Método | Começa em | Termina em |
| Markup | Custo | Preço |
| Custo-alvo | Preço | Custo |
ex: Você só tem R$ 100 para o presente e quer guardar 15: procura algo de 85.
Funciona melhor na fase de **projeto**, quando ainda dá para mudar material e desenho.
! Somar o lucro ao custo. Isso é formação pelo custo, não custo-alvo.
= Preço menos lucro é o limite do custo.
`);
})();
