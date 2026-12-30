/* Explicação passo a passo dos pontos de Economia e Finanças Públicas. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("ECO.dem", `
@op|Custo de oportunidade
O valor da **melhor** alternativa que você deixou.
1. Tarde livre: pode ganhar 100 como motorista, 80 dando aula, ou estudar.
2. Escolheu estudar.
3. Custo de oportunidade: **100**, só a melhor.
| Alternativa | Vale |
| Motorista | 100 |
| Aula | 80 |
ex: Dinheiro na gaveta tem custo: o rendimento que ele teria na aplicação.
! Somar todas as alternativas (180). Você só poderia fazer uma.
= A melhor porta que você fechou.
@mov|Andar na curva ou mudar de curva
| O que mudou | Efeito | Nome |
| Preço do **próprio** bem | Anda na curva | Muda a quantidade demandada |
| Renda, gosto, outro preço | Curva desloca | Muda a **demanda** |
1. Pizza baixou: compro mais. Mesma curva.
2. Recebi aumento: compro mais pizza ao mesmo preço. Curva nova.
ex: Descer a escada (preço) é diferente de mudar de prédio (renda).
! "O preço caiu, a demanda aumentou." O certo é a **quantidade** demandada.
= Só o próprio preço não mexe a curva.
@inf|Bem inferior
Inferior não é ruim: é aquele que você compra **menos** quando a renda sobe.
| Bem | Renda sobe |
| Normal | Compra mais: cinema |
| Inferior | Compra menos: ônibus |
ex: Ganhou aumento, comprou carro e largou o ônibus.
O mesmo bem pode ser normal para um e inferior para outro.
! Ligar inferior à qualidade do produto.
= Mais dinheiro, menos dele.
@sub|Substituto e complementar
Café sobe de preço:
| Bem | Relação | Demanda |
| Chá | Substituto | **Sobe** |
| Açúcar | Complementar | **Cai** |
1. Um **no lugar** do outro: substituto. Movem-se juntos com o preço do outro.
2. Um **com** o outro: complementar. Vão em sentidos opostos.
ex: Gasolina cara: menos carro, mais ônibus.
! Deslocar a curva do próprio café. Nela, só se anda.
= Troca ou acompanha.
@eq|Achar o equilíbrio
Qd = 100 − 2P e Qs = 10 + P.
1. Iguale: 100 − 2P = 10 + P.
2. Junte: 90 = 3P.
3. P = **30**.
4. Q = 10 + 30 = **40**.
5. Confira na outra: 100 − 60 = 40.
| Preço | Compram | Vendem | Resultado |
| 20 | 60 | 30 | Falta 30 |
| 30 | 40 | 40 | Equilíbrio |
| 40 | 20 | 50 | Sobra 30 |
ex: Na feira, se sobra tomate o preço cai; se falta, sobe.
! Achar o preço e esquecer de responder a quantidade.
= Iguale e confira.
? Qd = 80 − P; Qs = 3P. => 80 = 4P; P = 20; Q = 60.
@max|Preço máximo: falta
O teto só tem efeito **abaixo** do equilíbrio.
1. Equilíbrio 30. Teto de 20.
2. Querem comprar 60; querem vender 30.
3. **Faltam 30**.
| Teto | Efeito |
| 20 | Falta |
| 45 | Nenhum: o mercado já cobra 30 |
ex: Aluguel tabelado baixo: muita gente procurando, pouco imóvel oferecido.
! Pensar que preço máximo fica acima do mercado. Se ficar, não muda nada.
= Teto baixo, prateleira vazia.
@min|Preço mínimo: sobra
O piso só tem efeito **acima** do equilíbrio.
1. Equilíbrio 30. Piso de 40.
2. Compram 20; oferecem 50.
3. **Sobram 30**.
| Piso | Efeito |
| 40 | Sobra |
| 20 | Nenhum |
ex: Governo garante preço alto ao milho e depois precisa comprar o excedente. No trabalho, o modelo prevê sobra de trabalhadores: desemprego.
! Trocar: piso causando falta.
= Piso alto, estoque cheio.
@imp|Quem paga o imposto
Não importa quem **recolhe**; importa quem consegue fugir.
Imposto de 9 por unidade:
1. Antes: P = 30. Oferta nova: 10 + (P − 9) = 1 + P.
2. 100 − 2P = 1 + P: P = 33.
3. Comprador paga **3** a mais.
4. Vendedor recebe 33 − 9 = 24: **6** a menos.
| Quem é menos sensível ao preço | Paga mais |
| Comprador (remédio) | Comprador |
| Vendedor (terreno) | Vendedor |
ex: Quem não pode largar o produto fica com a conta.
! "A lei manda o vendedor pagar, então ele suporta."
= Quem não foge, paga.
@gif|Bem de Giffen
O preço **sobe** e a pessoa compra **mais**.
1. Família pobre vive de arroz e um pouco de carne.
2. O arroz sobe: ela fica mais pobre.
3. Não dá mais para a carne. Come mais arroz.
| Bem | Por que compra mais caro |
| Giffen | Empobreceu (é inferior) |
| Veblen | Quer mostrar luxo |
Todo Giffen é inferior; nem todo inferior é Giffen.
ex: No Giffen, o efeito renda vence o efeito substituição.
! Dar bolsa de grife como exemplo de Giffen.
= Pobre e inferior; luxo é Veblen.
@fpp|Fronteira de possibilidades
Tudo o que dá para produzir usando **todos** os recursos.
| Ponto | Significa |
| Na curva | Eficiente |
| Dentro | Sobra recurso: desemprego |
| Fora | Impossível hoje |
1. Para fazer mais canhão, faz-se menos pão.
2. O que se perde de pão é o custo de oportunidade.
3. A curva é arredondada porque esse custo **cresce**.
ex: Primeiro vão para a fábrica os piores padeiros; depois é preciso tirar os bons.
! Achar que acabar com o desemprego desloca a curva. Só leva de dentro para cima dela. Tecnologia é que desloca.
= Em cima, eficiente; para fora, só crescendo.
`);
  P("ECO.elast", `
@def|O que mede a elasticidade
Quanto a quantidade reage, em **porcentagem**.
1. Preço +10%.
2. Quantidade −20%.
3. 20 ÷ 10 = **2**: elástica.
| Valor | Nome | Reação |
| Maior que 1 | Elástica | Forte |
| 1 | Unitária | Igual |
| Menor que 1 | Inelástica | Fraca |
ex: Elástico de borracha: puxa um pouco e estica muito.
! Usar unidades em vez de porcentagens. Queda de 5 unidades pode ser muito ou pouco.
= % da quantidade sobre % do preço.
@rec|Preço sobe: e a receita?
| Demanda | Preço sobe 10% | Receita |
| Elástica (2) | Quantidade −20% | **Cai** |
| Unitária | −10% | Quase igual |
| Inelástica (0,3) | −3% | **Sobe** |
1. Vendia 100 a 10: 1.000.
2. Elástica: 80 × 11 = 880.
3. Inelástica: 97 × 11 = 1.067.
ex: Se o sal dobrar, você continua comprando. Se uma marca de biscoito dobrar, troca de marca.
! Achar que aumentar o preço sempre aumenta a receita.
= Cliente que não foge permite subir.
@det|O que deixa a demanda elástica
| Fator | Elástica | Inelástica |
| Substitutos | Muitos | Poucos |
| Necessidade | Luxo | Essencial |
| Peso no bolso | Grande | Pequeno |
| Tempo | Longo | Curto |
| Mercado | Estreito (uma marca) | Amplo (comida) |
ex: Gasolina subiu hoje: você paga. Em dois anos, troca de carro ou muda para perto do trabalho.
! Dizer que "alimentos" e "maçã da marca X" têm a mesma elasticidade.
= Quanto mais saídas, mais elástica.
@ret|Na reta, a elasticidade muda
Q = 100 − 2P. Elasticidade = 2 × P ÷ Q.
| P | Q | Elasticidade | Receita |
| 40 | 20 | 4 | 800 |
| 25 | 50 | **1** | **1.250** |
| 10 | 80 | 0,25 | 800 |
A receita é máxima no **meio**, onde vale 1.
ex: R$ 1 de aumento num preço de 40 é pouco em %; num de 10, é muito.
! "Reta tem elasticidade constante." O que é constante é a **inclinação**.
= Em cima elástica, meio 1, embaixo inelástica.
@ren|Elasticidade-renda
Quanto o consumo reage quando a **renda** muda.
| Valor | Bem | Exemplo |
| Maior que 1 | Luxo | Viagem |
| Entre 0 e 1 | Necessidade | Arroz |
| Negativo | Inferior | Ônibus |
1. Renda +10%, viagem +30%: 3. Luxo.
2. Renda +10%, ônibus −4%: −0,4. Inferior.
ex: Aqui o sinal importa: não jogue fora.
! Chamar todo valor positivo de luxo. Só acima de 1.
= Negativo, inferior.
@cru|Elasticidade cruzada
Como a compra de A reage ao preço de **B**.
| Sinal | Relação | Conta |
| Positivo | Substitutos | Café +10%, chá +5%: 0,5 |
| Negativo | Complementares | Gasolina +10%, carro −4%: −0,4 |
| Zero | Independentes | Sal e cinema |
ex: Para saber se duas empresas são rivais, a defesa da concorrência olha esse número.
! Inverter os sinais. Pense: café sobe, chá **sobe**: mesmo sentido, positivo.
= Mesmo sentido, um no lugar do outro.
@imp|Dividindo o imposto
**Parte do consumidor = oferta ÷ (oferta + demanda).**
1. Imposto de R$ 3. Elasticidade da oferta 2, da demanda 1.
2. 2 ÷ (2 + 1) = 2/3.
3. Consumidor: **R$ 2**. Produtor: R$ 1.
| Demanda | Quem paga mais |
| Inelástica | Consumidor |
| Elástica | Produtor |
| Vertical (zero) | Consumidor, tudo |
ex: Quem tem para onde correr empurra a conta ao outro.
! Pôr a elasticidade da **demanda** em cima para achar a parte do consumidor.
= Pagante é o mais duro.
? Oferta 1, demanda 4, imposto 10. Quanto paga o consumidor? => 1 ÷ 5 × 10 = 2.
@mor|Peso morto
Trocas que eram boas para os dois e **deixaram de acontecer**.
1. Vale 35 para mim, custa 30 a você. Troca boa.
2. Imposto de 10: não acontece.
3. Ninguém ganha, nem o governo.
| Curvas | Perda |
| Elásticas | Grande |
| Inelásticas | Pequena |
Cresce com o **quadrado** do imposto: dobrou o imposto, a perda fica 4 vezes maior.
ex: Por isso se tributa muito cigarro e energia: a venda quase não cai.
! Contar a arrecadação como peso morto. Ela só muda de mão.
= O que ninguém ficou.
@ext|Vertical e horizontal
| Curva | Elasticidade | Exemplo |
| **Vertical** | Zero | Insulina: compra a mesma dose |
| **Horizontal** | Infinita | Soja: um centavo acima, ninguém compra de mim |
ex: Vertical lembra o I de **i**nelástica; horizontal lembra o traço do E de **e**lástica.
Na vertical, quem suporta todo o imposto é o consumidor.
! Trocar os nomes por pensar em "parada" e "deitada".
= I em pé, inelástica.
`);
  P("ECO.prod", `
@prazo|Curto e longo prazo
Não se mede em meses, e sim em **fator fixo**.
| Prazo | Fatores |
| Curto | Ao menos um não dá para mudar |
| Longo | Todos mudam |
1. Padaria: contratar gente leva um dia.
2. O segundo forno leva 6 meses.
3. Até lá: curto prazo.
ex: Carrinho de pipoca chega ao longo prazo numa semana; hidrelétrica, em dez anos.
! "Curto prazo é até 12 meses." Isso é contabilidade.
= Tem algo preso? Curto.
@marg|Total, médio e marginal
| Padeiros | Total | Médio | Marginal |
| 1 | 140 | 140 | 140 |
| 2 | 300 | 150 | 160 |
| 3 | 390 | 130 | **90** |
1. Total com 3: 390. Com 2: 300.
2. Marginal do 3º: 390 − 300 = **90**.
3. Médio: 390 ÷ 3 = 130.
ex: Marginal é o que **aquele a mais** trouxe.
! Dividir 390 por 3 quando pedem o marginal.
= Marginal é a diferença.
@decr|Rendimentos decrescentes
Com um fator **fixo**, cada unidade a mais do outro acrescenta menos, a partir de certo ponto.
| Padeiro num só forno | Acrescenta |
| 2º | 160 |
| 3º | 90 |
| 4º | 40 |
| 10º | −5, atrapalha |
ex: Cozinha pequena: o segundo cozinheiro ajuda, o sexto esbarra nos outros.
Não é porque o novo é pior: é porque **divide** o mesmo forno.
! Dizer que a produção **cai** desde logo. O que cai é o acréscimo; o total ainda sobe.
! Aplicar ao longo prazo.
= Mais mãos, mesmo forno.
@medio|Marginal manda no médio
| Marginal | Médio |
| Acima dele | Sobe |
| Igual | No **máximo** |
| Abaixo | Cai |
1. Sua média é 7. Próxima nota 9: a média sobe.
2. Próxima nota 5: cai.
3. Próxima 7: fica parada.
ex: Entra na sala alguém mais alto que a média: a média de altura sobe.
! Achar que, quando o marginal começa a cair, o médio já cai. Se ainda estiver acima dele, o médio sobe.
= Novo acima da média puxa para cima.
@total|Produto total máximo
Ocorre quando o marginal é **zero**.
| Marginal | Total |
| Positivo | Sobe |
| Zero | Topo |
| Negativo | Desce |
ex: Subindo o morro: enquanto o próximo passo sobe, ainda não é o topo.
Para prova com função: PT = 20L − L². Marginal: 20 − 2L = 0; L = 10; PT = 100.
! Trocar com o médio máximo, que é onde marginal = médio.
= Zerou o acréscimo, chegou ao topo.
@estag|Os três estágios
| Estágio | Vai de | Produz aqui? |
| I | Zero ao médio máximo | Não: contratar mais ainda melhora a média |
| **II** | Médio máximo ao marginal zero | **Sim** |
| III | Marginal negativo | Não: gente demais |
ex: Pouca gente desperdiça o forno; gente demais atrapalha. O certo é no meio.
! Escolher o estágio I por ter produtividade crescente. Se cada um melhora os outros, por que parar ali?
= Racional é o do meio.
@isoq|Isoquanta
Combinações de fatores que dão a **mesma quantidade**.
| Fornos | Padeiros | Pães |
| 1 | 3 | 100 |
| 2 | 1 | 100 |
Regras: descem, não se cruzam, e quanto mais longe da origem, mais produção.
1. Inclinação: marginal do trabalho ÷ marginal do capital.
2. 10 ÷ 5 = 2: um trabalhador substitui **2** máquinas.
ex: É a curva de nível do mapa: todos os pontos com a mesma altura.
! Confundir com a isocusto, que reúne combinações de mesmo **gasto**.
= Iso: igual. Quanta: quantidade.
@leon|Formatos da isoquanta
| Formato | Substituição | Exemplo |
| Reta | Perfeita | Álcool ou gasolina |
| **L** | Nenhuma: proporção fixa | Táxi e motorista |
| Curva | Parcial | A maioria |
ex: Dois táxis e um motorista fazem as mesmas corridas que um táxi e um motorista.
Fórmula do L: Q = menor entre K/a e L/b. Com 10 táxis e 7 motoristas, 7 corridas.
! Chamar o L de substitutos perfeitos.
= L de Leontief, L de ligados.
@escala|Rendimentos de escala
Aumentam **todos** os fatores juntos.
| Dobrou tudo | Produção | Expoentes |
| Crescentes | Mais que dobra | Soma maior que 1 |
| Constantes | Dobra | Soma 1 |
| Decrescentes | Menos que dobra | Soma menor que 1 |
1. Q = K^0,5 × L^0,5.
2. 0,5 + 0,5 = 1: **constantes**.
ex: Abrir uma segunda padaria igual: o dobro de pão.
! Confundir com rendimento **marginal** decrescente, que mexe em um fator só. Os dois podem existir na mesma função.
= Escala mexe em tudo.
@otimo|Combinação de menor custo
O último real gasto em cada fator tem de render **igual**.
1. Trabalho: marginal 30, salário 10: 3 pães por real.
2. Capital: marginal 40, custo 20: 2 pães por real.
3. Trabalho rende mais: contrate mais gente e use menos máquina, até igualar.
| Condição | Decisão |
| Trabalho rende mais por real | Mais trabalho |
| Iguais | Ótimo |
ex: Compras com pouco dinheiro: ponha o próximo real onde ele traz mais.
! Comparar só os marginais (40 contra 30) e esquecer o preço.
= Rendimento por real igual.
`);
  P("ECO.custos", `
@eco|Custo econômico
**Pago + o que deixei de ganhar.**
| Conta | Valor |
| Receita | 100 |
| Gastos pagos | 70 |
| Salário que o dono teria fora | 40 |
1. Lucro contábil: 100 − 70 = 30.
2. Lucro econômico: 30 − 40 = **−10**.
ex: Abrir a loja na sala que você poderia alugar: o aluguel perdido é custo, mesmo sem boleto.
! Dizer que lucro contábil positivo garante lucro econômico.
= Contador vê o boleto; economista vê também a porta fechada.
@zero|Lucro econômico zero é bom
Significa que tudo foi pago, **inclusive** o que você ganharia em outro lugar.
| Lucro econômico | Leitura |
| Positivo | Melhor que a alternativa: atrai rivais |
| **Zero** | Igual: lucro normal, fica |
| Negativo | Pior: vá para a alternativa |
ex: Sua padaria rende exatamente o salário que você teria no banco. Não há motivo para fechar.
! "Com lucro econômico zero, a empresa fecha." É o equilíbrio de longo prazo da concorrência.
= Zero é empate com a melhor opção.
@fix|Custo fixo médio
O mesmo aluguel dividido por **mais** unidades.
| Unidades | Aluguel 100 dividido |
| 1 | 100 |
| 10 | 10 |
| 100 | 1 |
Sempre cai e nunca chega a zero.
ex: Ônibus fretado: quanto mais gente, menos cada um paga.
! Desenhar o fixo médio em U. Em U são o médio total e o variável médio.
= Divide e só diminui.
@mar|Marginal corta o médio no mínimo
CT = 100 + 2q².
| q | Médio (100/q + 2q) | Marginal (4q) |
| 5 | 30 | 20 |
| 7,07 | **28,3** | **28,3** |
| 10 | 30 | 40 |
1. Marginal abaixo do médio: médio cai.
2. Marginal acima: médio sobe.
3. Então se cruzam onde o médio para de cair.
ex: Nota nova menor que a média puxa para baixo.
! Dizer que o marginal corta o médio no **máximo**. Isso é na produção.
= Custo: mínimo. Produto: máximo.
@fma|O fixo não mexe no marginal
Marginal é o custo da **próxima** unidade.
1. CT = 100 + 2q². Marginal: 4q.
2. Aluguel sobe para 500: CT = 500 + 2q². Marginal: 4q. Igual.
| Muda o aluguel | Efeito |
| Fixo médio, médio total | Sobem |
| Variável médio, marginal | Nada |
ex: Fazer mais um pão custa farinha e gás, não mais aluguel.
Por isso imposto fixo (alvará) não muda a quantidade produzida no curto prazo; imposto por unidade muda.
! Aumentar o preço "porque o aluguel subiu": no curto prazo, a conta do lucro máximo é a mesma.
= Próximo pão não paga aluguel.
@fec|Fechar no curto prazo?
Compare o preço com o **variável médio**.
Variável médio 20, custo médio 30, 10 unidades (fixo de 100):
| Preço | Aberta | Fechada | Decisão |
| 25 | −50 | −100 | Abre |
| 18 | −120 | −100 | Fecha |
1. A 25: cada venda paga os 20 e sobra 5 para o aluguel.
2. A 18: cada venda aumenta o buraco em 2.
ex: Hotel na baixa temporada: aceita diária baixa se paga a limpeza e sobra algo.
! Comparar com o custo **médio** e fechar a 25.
= Pagou o variável, fica aberta.
@sai|Sair no longo prazo
No longo prazo não há fixo: tudo pode ser largado.
| Prazo | Fecha se o preço for menor que |
| Curto | Variável médio |
| **Longo** | Custo médio |
1. Preço 25, custo médio 30.
2. Curto prazo: aberta, perdendo menos.
3. Quando o contrato de aluguel acabar: **sai**.
ex: Não vale quebrar o contrato, mas também não vale renovar.
! Usar a mesma regra nos dois prazos.
= Enquanto preso, aguenta; livre, sai.
@esc|Escala e escopo
| Economia de | De onde vem | Exemplo |
| Escala | **Mais** do mesmo | Fábrica grande de papel |
| Escopo | Produtos **diferentes juntos** | Banco que vende seguro |
1. Escala: produzir 1.000 custa 10 cada; 10.000, 6 cada.
2. Escopo: banco sozinho 80, seguradora 50; juntos 110, e não 130.
ex: Fazer um bolo gigante (escala). Aproveitar o forno quente para assar o bolo e o pão (escopo).
! Achar que crescer sempre barateia. Grande demais, fica difícil coordenar: deseconomia.
= Escala é tamanho; escopo é variedade.
@afu|Custo afundado
Já foi gasto e **não volta**, qualquer que seja a decisão: ignore.
1. Projeto já consumiu 80.
2. Para terminar: mais 50. Vai render 60.
3. Olhe só para frente: 60 − 50 = +10: **termine**.
4. Se fosse render 40: pare, mesmo tendo gasto 80.
| Custo | Entra na decisão? |
| Já gasto sem volta | Não |
| Ainda a gastar | Sim |
ex: O filme é ruim. O ingresso já foi pago nos dois casos: saia.
! "Já gastamos tanto, agora temos de continuar."
= Decida para frente.
`);
  P("ECO.merc", `
@regra|Receita marginal = custo marginal
Vale para **toda** empresa.
1. Monopólio: P = 100 − Q, custo marginal 20.
2. Receita marginal: 100 − 2Q (o dobro da inclinação).
3. 100 − 2Q = 20: Q = **40**.
4. Preço, na demanda: 100 − 40 = **60**.
| Próxima unidade | Faça |
| Traz mais do que custa | Produza |
| Traz menos | Pare antes |
ex: Coma mais um salgado enquanto o gosto valer mais que o preço.
! Parar em Q = 40 e responder preço 20. O preço sai da **demanda**.
= Iguala, acha Q, sobe na demanda.
@perf|Concorrência perfeita: tomador de preço
Muitos vendedores, produto igual, entrada livre, informação completa.
| Ponto | Resultado |
| Demanda da empresa | Horizontal |
| Receita marginal | O próprio preço |
| Regra | Preço = custo marginal |
ex: O produtor de soja olha a cotação e decide só **quanto** plantar.
Se cobrar um centavo a mais, vende zero; a menos, perde à toa.
! Dizer que a demanda do **mercado** é horizontal. Só a de cada empresa.
= Aceita o preço, escolhe a quantidade.
@monopist|Concorrência monopolística
| Parece com | Porque |
| Monopólio | Produto **diferenciado**: algum poder de preço |
| Concorrência | Muitas empresas, entrada **livre** |
1. Restaurante japonês novo no bairro: lucro.
2. Abrem outros três.
3. Clientes se dividem: lucro econômico zero.
ex: Salões de beleza, padarias, marcas de roupa.
! Confundir com monopólio pelo nome.
= Muitos, mas cada um com seu jeito.
@lp|Lucro no longo prazo
| Estrutura | Entrada | Lucro econômico |
| Perfeita | Livre | Zero |
| Monopolística | Livre | Zero |
| Oligopólio | Difícil | Pode durar |
| Monopólio | Bloqueada | Pode durar |
ex: Moda do sorvete no palito: o primeiro ganha muito, em um ano há dez na rua.
O que decide é a **barreira à entrada**.
! Dizer que o contábil também zera. Ele cobre o que o dono ganharia fora, então continua positivo.
= Porta aberta, lucro some.
@morto|Peso morto do monopólio
| Mercado | Q | P |
| Concorrência | 80 | 20 |
| Monopólio | 40 | 60 |
1. Deixaram de ser produzidas 40 unidades.
2. Triângulo: base 40, altura 60 − 20 = 40.
3. 40 × 40 ÷ 2 = **800**.
ex: Gente que pagaria 50 por algo que custa 20 e fica sem.
O lucro do monopolista (1.600) não é peso morto: é transferência do consumidor para ele.
! Somar o lucro à perda.
= Perda é o que não foi produzido.
@natural|Monopólio natural
Uma empresa só atende todos **mais barato** que duas.
1. Rede de água: 1 milhão fixo.
2. Uma empresa, 10 mil casas: 100 por casa.
3. Duas empresas, 5 mil cada: 200 por casa.
| Tipo | Origem |
| Natural | Custo fixo enorme, custo médio sempre caindo |
| Legal | A lei reservou |
ex: Ninguém quer duas redes de esgoto abrindo a mesma rua.
! Achar que "natural" vem de recurso da natureza.
= Dobrar a rede dobra o custo.
@disc|Discriminação de preços
| Grau | Como | Exemplo |
| 1º | O máximo de **cada** cliente | Leilão, negociação |
| 2º | Por **quantidade** | Leve 3, pague 2 |
| 3º | Por **grupo** | Meia-entrada |
Para funcionar: poder de mercado, saber separar os clientes e impedir revenda.
ex: O estudante não pode revender a meia para o adulto: por isso pedem a carteirinha.
O 1º grau elimina o peso morto, mas o vendedor fica com todo o ganho.
! Chamar de discriminação preço maior por custo maior (entrega longe).
= Um, quantidade, grupo.
@bert|Bertrand: guerra de preço
Produto igual, disputa por **preço**.
1. Dois postos cobram 60. Custo 20.
2. Um baixa para 59: leva todos.
3. O outro vai a 58...
4. Param em **20**: preço = custo marginal.
| Modelo | Escolhem | Preço |
| Bertrand | Preço | 20 |
| Cournot | Quantidade | 46,7 |
| Cartel | Juntos | 60 |
ex: Bastam **duas** empresas para dar resultado de concorrência perfeita.
! Aplicar com produtos diferentes. Aí o preço fica acima do custo.
= Briga de preço vai até o osso.
@cour|Cournot e cartel
Demanda P = 100 − Q, custo 20:
| Situação | Total | Preço |
| Cartel (monopólio) | 40 | 60 |
| Cournot, 2 empresas | 53,3 | 46,7 |
| Stackelberg | 60 | 40 |
| Concorrência | 80 | 20 |
1. Cournot com n empresas: total = 80 × n ÷ (n + 1).
2. Com 2: 80 × 2/3 = 53,3; cada uma 26,7.
ex: Quanto mais empresas, mais perto da concorrência.
O **cartel** produz menos e cobra mais, mas cada membro quer trair e vender um pouco além.
! Dizer que o cartel aumenta a produção.
= Combinar é produzir pouco.
@fechar|Quando parar no curto prazo
Variável médio 8, fixo 100:
| Preço | Por unidade | Decisão |
| 9 | Paga 8 e sobra 1 para o fixo | Produz |
| 7 | Perde 1 em cada | Para |
ex: O fixo você paga de qualquer jeito. A pergunta é se vender ajuda a pagá-lo.
A oferta da empresa é o custo **marginal**, só na parte acima do variável médio mínimo.
! Parar sempre que houver prejuízo.
= Cobriu o variável, continua.
@lerner|Índice de Lerner
Quanto do preço é poder de mercado.
**(P − custo marginal) ÷ P.**
1. (60 − 20) ÷ 60 = **0,67**.
| Valor | Mercado |
| 0 | Concorrência perfeita |
| Perto de 1 | Muito poder |
Também é 1 ÷ elasticidade: 1 ÷ 1,5 = 0,67. Confere: em P = 60, Q = 40, a elasticidade é 60 ÷ 40 = 1,5.
ex: Remédio sem substituto: demanda pouco sensível, índice alto.
! Dividir pelo **custo** (40 ÷ 20). Isso é o markup sobre o custo.
= Margem sobre o preço.
@nash|Equilíbrio de Nash
Ninguém melhora mudando **sozinho**.
| Posto A / Posto B | B alto | B baixo |
| A alto | 10, 10 | 2, 12 |
| A baixo | 12, 2 | **5, 5** |
1. Se B está alto, A ganha mais baixando (12).
2. Se B está baixo, A também baixa (5 contra 2).
3. Vale para B. Os dois ficam no baixo: 5, 5.
ex: Dilema dos prisioneiros: juntos ganhariam 10, mas cada um desconfia.
! Achar que Nash é o **melhor** para o grupo. Aqui não é.
= Parado porque sozinho não compensa.
@regnat|Regular o monopólio natural
Custo marginal 2, custo médio 5 por m³:
| Preço | Resultado |
| 2 (marginal) | Eficiente, mas perde 3 por m³ |
| **5** (médio) | Empata: a saída usual |
| Livre | Alto, com lucro de monopólio |
ex: Cobrar só o custo de mais um metro cúbico não paga a rede enterrada.
Com preço 2, seria preciso **subsídio** de 3.
! Dizer que preço igual ao custo marginal é a solução sem problema, como na concorrência.
= Médio paga a conta; marginal pede subsídio.
`);
  P("ECO.falhas", `
@def|O que é falha de mercado
O mercado sozinho não chega ao melhor resultado possível.
| Falha | Exemplo |
| Bem público | Farol |
| Externalidade | Poluição |
| Informação desigual | Carro usado |
| Poder de mercado | Água encanada |
ex: A fábrica vende barato porque quem paga a sujeira é o pescador.
A falha **justifica**, mas não garante, que o governo melhore: ele também falha.
! Chamar a desigualdade de renda de falha de **eficiência**. O mercado pode ser eficiente e desigual.
= O preço não contou toda a história.
@pub|Bem público puro: dois testes
1. Se eu uso, sobra para você? Sobra: **não rival**.
2. Dá para barrar quem não paga? Não: **não excludente**.
| Bem | Rival? | Excludente? |
| Farol | Não | Não: público |
| Pão | Sim | Sim: privado |
| Vaga em hospital público | Sim | Sim: **não** é público puro |
ex: A luz do farol guia mil barcos sem gastar mais.
! Achar que público é o que o **governo** oferece. O termo é técnico.
= Todos usam, ninguém é barrado.
@comum|Recurso comum
**Rival**, mas ninguém é barrado.
1. O peixe que eu pesco você não pesca.
2. O mar é aberto.
3. Cada um pesca o máximo hoje.
4. O peixe acaba: tragédia dos comuns.
| Solução | Exemplo |
| Regra | Época proibida |
| Cota ou direito | Licença de pesca |
ex: Geladeira compartilhada: some tudo rápido.
! Confundir com bem público, em que o uso não esgota.
= Aberto e acaba.
@clube|Bem de clube
**Não** rival, mas dá para barrar.
| Bem | Por quê |
| TV por assinatura | Mais um assinante não tira o canal; sem pagar, bloqueia |
| Estrada vazia com pedágio | Cabe mais um; tem cancela |
ex: Cheio demais, passa a ser rival: o cinema lotado.
Quadro completo: privado (sim, sim), comum (sim, não), clube (não, sim), público (não, não), na ordem rival, excludente.
! Classificar a TV paga como bem público porque muitos assistem.
= Tem porta, mas tem espaço.
@carona|O carona
Usa sem pagar, porque ninguém o pode excluir.
1. Vigia da rua: 100 por mês, 10 casas.
2. Cinco pensam: "se os outros pagarem, fico seguro de graça".
3. Falta dinheiro, o vigia vai embora.
| Saída | Como |
| Tributo | Todos pagam |
| Doação | Costuma ser pouco |
ex: O colega que assina o trabalho em grupo sem fazer.
! Atribuir o problema à rivalidade. A causa é a **não exclusão**.
= Se dá para não pagar, muitos não pagam.
@ext|Externalidade
Efeito sobre quem está **fora** do negócio e fora do preço.
| Tipo | Custo ou benefício social | Mercado produz |
| Negativa (poluição) | Custo social **maior** | Demais |
| Positiva (vacina) | Benefício social **maior** | De menos |
1. Fábrica: custo próprio 10.
2. Dano ao rio: 4.
3. Custo social: 14. Ela decide olhando só os 10.
ex: Som alto do vizinho; jardim bonito do vizinho.
! Dizer que o ideal é poluição **zero**. O ideal é a quantidade em que o benefício paga os 14.
= Sobra para quem não foi convidado.
@pigou|Imposto de Pigou
Igual ao **dano** da unidade, para a empresa sentir a conta.
1. Custo próprio 10, dano 4.
2. Imposto de 4.
3. Custo dela vira 14: decide certo.
| Externalidade | Remédio |
| Negativa | Imposto |
| Positiva | Subsídio |
ex: Cobrar pela sacola plástica: quem usa sente o custo e usa menos.
! Achar que o objetivo é arrecadar. É corrigir a quantidade.
= Põe o dano dentro do preço.
@coase|Teorema de Coase
Com **direitos definidos** e negociação **barata**, as partes resolvem sozinhas.
A festa vale 50 para o vizinho; incomoda você em 80.
| Dono do direito | O que acontece |
| Você ao silêncio | Ele não faz: não vale 80 para ele |
| Ele à festa | Você paga entre 50 e 80, e ele não faz |
Nos dois casos, **sem festa**: resultado eficiente. Só muda quem paga.
ex: Fábrica e um pescador negociam. Fábrica e 10 mil moradores, não: custa caro reunir todos.
! Dizer que o direito define o resultado eficiente. Ele define a **distribuição**.
= Direito claro, conversa barata.
@sel|Seleção adversa e risco moral
| Problema | Quando | O que está escondido |
| Seleção adversa | **Antes** do contrato | O **tipo** da pessoa |
| Risco moral | **Depois** | O **comportamento** |
1. Só doentes procuram o plano: seleção adversa. Saída: carência, exame.
2. Com seguro, larga o carro aberto: risco moral. Saída: franquia.
ex: Mercado de carros usados: bom vale 40, ruim 20. Oferecem 30; o dono do bom desiste; sobram os ruins.
! Inverter a ordem no tempo.
= Seleção antes de entrar; moral depois.
@mnat|Por que existe monopólio natural
Custo fixo enorme e custo de atender mais um quase zero.
| Casas | Custo por casa (rede de 1 milhão) |
| 1.000 | 1.000 |
| 10.000 | 100 |
| 100.000 | 10 |
1. Quem cresce primeiro fica mais barato.
2. O rival menor não aguenta.
3. Sobra um.
ex: Metrô, água, linhas de transmissão.
Remédio: regular pelo custo **médio**, ou subsidiar.
! Remédio "quebrar em várias empresas": o custo subiria para todos.
= Grande demais para ter dois.
`);
  P("ECO.contas", `
@pib|O que entra no PIB
Bens e serviços **finais**, produzidos **dentro** do país, **no período**.
| Item | Entra? |
| Pão vendido ao cliente | Sim |
| Farinha usada no pão | Não: contaria duas vezes |
| Carro usado | Não; só a comissão do vendedor |
| Fábrica alemã em SP | Sim: está dentro |
1. Trigo 10, moinho soma 15, padeiro soma 25.
2. Valor adicionado: 10 + 15 + 25 = **50** = preço do pão.
ex: Contar trigo + farinha + pão daria 85 com um pão só.
! Trocar "dentro do país" por "de brasileiros".
= Final, dentro, agora.
@desp|PIB pela despesa
**C + I + G + X − M.**
1. Consumo 60, investimento 20, governo 18.
2. Exporta 12, importa 10.
3. 60 + 20 + 18 + 12 − 10 = **100**.
| Letra | Cuidado |
| I | Máquina, obra, estoque; **ações não** |
| G | Compra e salário; **aposentadoria não** |
| M | Sai porque já está dentro de C, I e G |
ex: Comprou vinho chileno de 50: C sobe 50, M sobe 50. PIB: zero.
! "Importação reduz o PIB." Ela só tira o que foi contado sem ser daqui.
= Quem comprou o que fizemos.
@est|Estoque é investimento
1. Fábrica fez 100, vendeu 90.
2. Venda: consumo de 90.
3. Sobra: 10 em estoque, entra em **I**.
4. PIB: 100, tudo o que foi produzido.
| Ano seguinte | Efeito |
| Vende os 10 | C +10, estoque −10: PIB zero |
ex: O PIB mede o que se **fez**, não o que se vendeu.
! Dizer que mercadoria encalhada fica fora.
= Fez, contou.
@trans|Transferência não é gasto G
Aposentadoria e Bolsa Família: o governo paga sem receber bem ou serviço **em troca**.
| Pagamento | Em G? |
| Salário do professor | Sim |
| Aposentadoria | Não |
| Juros da dívida | Não |
1. Aposentado recebe 1.000: G zero.
2. Gasta 900 no mercado: C +900. **Aí** entra.
ex: Dar mesada ao filho não produz nada; o lanche que ele compra, sim.
! Somar toda a despesa do orçamento em G.
= Sem troca, sem G.
@pnb|Interno e nacional
| Palavra | Conta o que foi feito |
| Interno | **Dentro** do país |
| Nacional | Por **residentes**, onde for |
1. PIB 1.000.
2. Enviou 50 de lucros, recebeu 20.
3. Enviada líquida: 30.
4. PNB: 1.000 − 30 = **970**.
ex: A montadora estrangeira produz aqui (interno) e manda o lucro para fora (não é nacional).
No Brasil, o PIB é **maior**, porque se envia mais renda do que se recebe.
! Somar a renda enviada.
= Interno olha o mapa; nacional, o dono.
@liq|Bruto e líquido
Tira a **depreciação**: o desgaste das máquinas.
1. PNB 970.
2. Depreciação 70.
3. Produto nacional líquido: **900**.
| Medida | Diz |
| Bruto | Tudo o que se fez |
| Líquido | O que sobra depois de repor o gasto |
ex: O taxista faturou 970, mas gastou 70 do carro.
Investimento líquido também: bruto menos depreciação. Se der zero, o país só repôs.
! Tirar imposto nesse passo. É outro.
= Líquido desconta o desgaste.
@cf|Preço de mercado e custo de fatores
O preço na loja inclui imposto e desconta subsídio. Para saber o que chegou aos **fatores** (trabalho, capital, terra), desfaça isso.
1. A preço de mercado: 900.
2. − impostos indiretos: 120.
3. + subsídios: 20.
4. A custo de fatores: **800**.
| De | Para | Sinal |
| Mercado | Fatores | − imposto + subsídio |
| Fatores | Mercado | + imposto − subsídio |
ex: Pão a 10 com 2 de ICMS: só 8 pagaram padeiro, forno e trigo.
O produto nacional líquido a custo de fatores é a **renda nacional**.
! Trocar os sinais.
= Na loja tem imposto; no fator, não.
@defl|Deflator
| PIB | Preços | 10 pães |
| Nominal | Do ano: 12 | 120 |
| Real | Do ano-base: 10 | 100 |
1. 120 ÷ 100 × 100 = **120**.
2. Preços 20% acima do ano-base.
Crescimento real com nominal de 10% e deflator de 4%:
1. 1,10 ÷ 1,04 = 1,0577.
2. **5,77%**, e não 6%.
ex: O faturamento subiu, mas foi mais pão ou pão mais caro?
O deflator cobre tudo o que é **produzido aqui**; o IPCA, o que as famílias consomem, inclusive importado.
! Dividir o real pelo nominal.
= Nominal engana; real conta pães.
@poup|Poupança externa
Investimento precisa de poupança. Se a de casa não basta, vem de fora.
**Investimento = privada + pública + externa.**
1. Investe 20.
2. Poupa 17 aqui.
3. Vêm **3** de fora: é o déficit em transações correntes.
| Conta corrente externa | Poupança externa |
| Déficit de 3 | +3 |
| Superávit de 2 | −2: o país empresta |
ex: Reforma de 20 mil com 17 guardados: 3 emprestados do cunhado.
! Achar que poupança externa positiva é o país poupando no exterior.
= Déficit lá fora financia obra aqui.
@lim|O que o PIB não vê
| Fica fora | Entra, mas engana |
| Trabalho em casa | Conserto da enchente |
| Distribuição da renda | Remédio da poluição |
| Dano ambiental | |
1. País A e B: PIB por pessoa 100.
2. Em A todos têm 100; em B um tem quase tudo.
3. O PIB diz que são iguais.
ex: Quem casa com a cozinheira reduz o PIB: o salário vira trabalho sem preço.
O aluguel da casa própria **entra**, por estimativa.
! Dizer que mede bem-estar.
= Mede produção, não felicidade.
`.replace("| Dano ambiental | |", "| Dano ambiental | Gasto com violência |"));
  P("ECO.moeda", `
@func|Três funções da moeda
| Função | Uso |
| Meio de troca | Pagar o pão |
| Unidade de conta | Etiqueta: R$ 10 |
| Reserva de valor | Guardar para depois |
ex: Sem moeda, o dentista que quer pão precisaria achar um padeiro com dor de dente.
Com inflação alta, a primeira a falhar é a **reserva de valor**; depois a unidade de conta (preços em dólar); por último, o meio de troca.
! Dizer que casa ou ouro não são reserva de valor. São, mas têm menos **liquidez**.
= Paga, mede, guarda.
@m1|Agregados monetários
| Medida | Acrescenta |
| M1 | Nota no bolso + conta-corrente |
| M2 | Poupança e títulos de bancos (CDB) |
| M3 | Fundos de renda fixa e compromissadas |
| M4 | Títulos públicos |
Base monetária: dinheiro emitido + **reservas dos bancos** no Banco Central. Não é o M1.
ex: Do bolso para o Tesouro Direto: cada passo demora mais para virar café.
! Pôr a poupança no M1.
! Contar no M1 a nota guardada no **caixa do banco**. Só vale a que está com o público.
= Número maior, menos líquido.
@mult|Multiplicador bancário
O banco guarda parte e empresta o resto, que volta como depósito.
1. Depósito 100. Reserva 20%: guarda 20, empresta 80.
2. Os 80 viram depósito: empresta 64.
3. Depois 51,20...
4. Total: 100 ÷ 0,20 = **500**.
| Reserva | Multiplicador |
| 10% | 10 |
| 20% | 5 |
| 50% | 2 |
ex: O mesmo dinheiro aparece em várias contas ao mesmo tempo.
Se o público prefere papel no bolso, o multiplicador **cai**.
! Dizer que foram criados 500 **novos**. Novos são 400.
= Um dividido pela reserva.
@inst|Instrumentos do Banco Central
| Instrumento | Para tirar moeda | Para pôr |
| Compulsório | Aumenta | Reduz |
| Redesconto | Juro maior | Juro menor |
| Mercado aberto | **Vende** títulos | **Compra** títulos |
1. Vende um título: entrega papel, recebe dinheiro.
2. Esse dinheiro sai de circulação.
3. Menos moeda, juro maior.
ex: Siga o **dinheiro**, não o papel.
! Achar que vender título põe algo na economia. Põe papel e tira dinheiro.
= Vende, enxuga.
@tqm|Teoria quantitativa
**M × V = P × Y.**
| Letra | É |
| M | Quantidade de moeda |
| V | Quantas vezes cada nota gira |
| P | Preços |
| Y | Produção |
1. M = 100, V = 5, Y = 50: P = 10.
2. M dobra, V e Y iguais: P = **20**.
ex: Dobrou o dinheiro da ilha, mas não os peixes: o peixe dobra de preço.
Se a produção crescer 3% e a moeda 8%, os preços sobem uns 5%.
! Esquecer a hipótese: vale com velocidade e produto **constantes**.
= Mais nota para o mesmo peixe.
@infl|O que é inflação
Aumento **contínuo** e **generalizado**.
| Fato | É inflação? |
| Tomate subiu com a chuva | Não |
| Tudo subiu 5% uma única vez | Não, a rigor: não é contínuo |
| Quase tudo sobe todo mês | Sim |
1. Perde: quem tem renda fixa, quem emprestou a juro fixo.
2. Ganha: quem deve a juro fixo.
ex: Com o mesmo salário, o carrinho do mercado fica mais vazio a cada mês.
! Chamar de inflação a alta de um só produto.
= Todos os preços, o tempo todo.
@tipos|Causas da inflação
| Causa | Exemplo | Remédio |
| Demanda | Crédito farto, lojas vazias | Juro alto, gasto menor |
| Custos | Petróleo sobe | Baratear a produção |
| Inércia | Aluguel corrigido pela inflação passada | Desindexar |
1. O Plano Real usou a URV para apagar a memória dos preços.
2. Só depois trocou a moeda.
ex: Fila maior que o pão; farinha mais cara; "subo porque subiu no ano passado".
! Tratar inflação de custos só com juros: derruba também a produção (estagflação).
= Gente demais, custo demais, memória demais.
@desinf|Desinflação e deflação
| Ano 1 | Ano 2 | Nome |
| 8% | 4% | **Des**inflação: preços ainda sobem |
| 2% | −1% | **De**flação: preços caem |
| 10% com economia parada | 12% | Estagflação |
1. Pão a 10,00 com 8%: 10,80.
2. Mais 4%: 11,23. Subiu menos, mas subiu.
ex: Tirar o pé do acelerador é diferente de dar ré.
Deflação prolongada é ruim: todos adiam a compra e a produção cai.
! "A inflação caiu, então os preços baixaram."
= Desacelera ou anda para trás.
@real|Juro real
O que você ganha **depois** da inflação.
1. Aplicou 100 a 12%: 112.
2. Inflação 5%: o que custava 100 custa 105.
3. 112 ÷ 105 = 1,0667: **6,67%**.
| Conta | Resultado |
| Aproximada: 12 − 5 | 7% |
| Exata | 6,67% |
ex: Ganhou 12 pães a mais em dinheiro, mas o pão encareceu.
Se a inflação passa do juro, o real é **negativo**.
! Dividir ao contrário: 1,05 ÷ 1,12.
= Divide os fatores.
? Nominal 21%, inflação 10%. => 1,21 ÷ 1,10 = 1,10: 10%.
@ot|Efeito Olivera-Tanzi
Entre o fato e o pagamento do imposto, a inflação **come** o valor.
1. ICMS de 100 sobre a venda de março.
2. Pago um mês depois, inflação de 10%.
3. 100 ÷ 1,10 = **90,91** em valor de março.
| Efeito | Inflação corrói |
| Olivera-Tanzi | A **receita** |
| Patinkin | A **despesa** |
ex: Receber fiado sem correção.
Remédio: prazo curto e correção do tributo.
! Confundir com imposto inflacionário, em que o governo **ganha** com a moeda que perde valor na mão das pessoas.
= Quem recebe atrasado perde.
@ipca|Índices de preço
| Índice | Quem calcula | Famílias |
| **IPCA** | IBGE | 1 a 40 salários: é o da meta |
| INPC | IBGE | 1 a 5 salários |
| IGP-M | FGV | Peso forte do atacado |
Meta contínua desde 2025:
1. Centro 3%, com 1,5 para cada lado: 1,5% a 4,5%.
2. Seis meses **seguidos** fora: descumprimento.
3. O Banco Central explica em carta aberta.
ex: Em 12 meses o IPCA fica em 4,8% por seis meses: descumpriu.
! Avaliar só em dezembro, como era antes.
= IPCA manda; seis meses fora, carta.
`);
  P("ECO.deficit", `
@pri|Resultado primário
Receita menos despesa, **sem juros**.
1. Receita 200, despesa 190.
2. +10: superávit primário.
| Mostra | Não mostra |
| O esforço do ano | O peso da dívida antiga |
ex: Salário menos contas do mês, antes da prestação do cartão atrasado.
Receita **financeira** (empréstimo tomado) também fica fora.
! Incluir os juros.
= O ano sem o passado.
@nom|Resultado nominal
Primário **menos juros nominais**.
1. Primário: +10. Juros: 40.
2. 10 − 40 = **−30**.
3. A dívida cresce 30.
| Resultado | Valor |
| Primário | +10 |
| Nominal | −30 |
ex: As contas do mês fecham com folga, mas os juros do cartão são maiores que ela.
É a situação comum no Brasil: superávit primário **com** déficit nominal.
! Achar que superávit primário faz a dívida cair sempre.
= Tudo, com juros.
@ope|Resultado operacional
Usa só os juros **reais**, tirando a correção pela inflação.
1. Juros nominais: 40. Correção pela inflação: 25.
2. Juros reais: 15.
3. 10 − 15 = **−5**.
| Medida | Juros |
| Primário | Nenhum |
| Operacional | Reais: 15 |
| Nominal | Todos: 40 |
ex: Parte dos 40 só repôs o valor do dinheiro emprestado; não é custo de verdade.
Era muito usado com a inflação alta dos anos 1980.
! Descontar a correção do primário.
= Só o juro que dói.
@nfsp|NFSP: o sinal é trocado
**Necessidade** de financiamento do setor público: quanto falta.
| NFSP | Significa |
| **+30** | Déficit de 30 |
| −10 | Superávit de 10 |
ex: "Necessidade de 30": preciso pedir 30 emprestado. Necessidade negativa: sobrou.
Existe nos três conceitos: primária, operacional e nominal.
! Ler NFSP primária de −10 como déficit.
= Precisa? Positivo.
@linha|Acima e abaixo da linha
| Critério | Olha | Quem usa |
| **A**cima | Receitas e despesas: a **causa** | Tesouro |
| **A**baixo | Variação da dívida: o **resultado** | Banco Central |
1. Acima: gastou 230, recebeu 200: déficit 30.
2. Abaixo: a dívida foi de 500 para 530: déficit 30.
ex: Saber que engordou pela lista do que comeu, ou pela balança.
O oficial para a meta é o do Banco Central, abaixo da linha.
! Trocar os órgãos.
= Em cima a causa, embaixo a dívida.
@bl|Dívida bruta e líquida
1. Deve 800. Tem 300 em reservas e créditos.
2. Bruta: **800**. Líquida: **500**.
| Operação | Bruta | Líquida |
| Emite título e compra dólar | Sobe | Igual |
| Déficit pago com título | Sobe | Sobe |
ex: Pegou 10 mil emprestados e pôs na poupança: deve mais, mas tem mais.
No Brasil, a bruta usada nas comparações é a do **governo geral** e inclui as operações compromissadas do Banco Central.
! Dizer que comprar reservas não afeta nenhuma das duas.
= Líquida desconta o cofre.
@din|Quando a dívida/PIB cai
**Variação ≈ (juro real − crescimento) × dívida − superávit primário.**
1. Dívida 80% do PIB, juro real 5%, crescimento 2%.
2. 5 − 2 = 3%. 3% × 80 = 2,4.
3. Para ficar parada, superávit de **2,4%** do PIB.
| Situação | Dívida/PIB |
| Cresce mais que os juros | Cai mesmo sem superávit |
| Superávit maior que 2,4 | Cai |
| Superávit zero | Sobe 2,4 pontos |
ex: Dívida igual com salário maior pesa menos.
! Achar que é preciso **pagar** a dívida para a relação cair.
= Correr mais que o juro, ou poupar.
@tan|Tanzi e Patinkin
| Efeito | Inflação faz | Resultado do governo |
| **T**anzi | Corrói o **t**ributo recebido com atraso | Piora |
| **P**atinkin | Corrói o **p**agamento feito com atraso | Melhora |
1. Imposto de 100 pago com inflação de 5% ao mês, 2 meses depois: vale 90,70.
2. Fornecedor de 100 pago 2 meses depois: custou 90,70 ao governo.
ex: No Brasil dos anos 1980, o orçamento "fechava" adiando pagamentos: Patinkin. Depois do Plano Real, isso acabou.
! Trocar os autores.
= Tanzi tira do tributo; Patinkin alivia o pagamento.
@cro|Crowding out
O governo toma emprestado e **expulsa** o investimento privado.
1. Déficit: vende títulos.
2. Disputa a poupança: juros sobem.
3. A empresa desiste da fábrica.
| Grau | Quando |
| Total | Economia em pleno emprego |
| Nenhum | Armadilha da liquidez: juro no mínimo |
ex: No leilão, chega um comprador rico e os outros saem.
Outras formas de financiar: emitir moeda (inflação), dívida externa (risco do câmbio).
! Confundir com efeito deslocamento de **Peacock e Wiseman**, sobre crise e aumento permanente do gasto.
= Governo entra, empresa sai.
@ric|Equivalência ricardiana
Família previdente vê o déficit de hoje como **imposto de amanhã**.
1. Governo corta 100 de imposto e se endivida.
2. A família pensa: "vão cobrar depois".
3. Poupa os 100.
4. Demanda: **igual**.
| Autor | Corte de imposto |
| Keynes | Aumenta o consumo |
| Ricardo e Barro | Não muda |
ex: Mesada adiantada que será descontada: você não gasta.
Na prática falha: há quem não tem crédito, quem não pensa no futuro e quem não estará vivo para pagar.
! Dizer que a tese recomenda o déficit. Ela diz que ele não faz efeito.
= Dívida é imposto com data marcada.
`);
  P("ECO.pol", `
@multg|Multiplicador do gasto
O gasto de um é a renda do outro, que gasta uma parte.
1. Governo gasta 100. As pessoas gastam 80% (c = 0,8).
2. 100, depois 80, depois 64...
3. 100 ÷ (1 − 0,8) = **500**. Multiplicador 5.
Com imposto de 25%:
1. De cada 100, ficam 75; gastam 80%: 60.
2. 1 ÷ (1 − 0,6) = **2,5**.
| Vazamento | Multiplicador |
| Poupança, imposto, importação | Diminui |
ex: Passar o balde de mão em mão: quanto mais vaza, menos chega.
! Usar c no lugar de 1 − c.
= Um dividido pelo que vaza.
? c = 0,9; gasto de 50. => 50 ÷ 0,1 = 500.
@orceq|Orçamento equilibrado
Gasto +100 e imposto +100, com c = 0,8:
| Medida | Multiplicador | Renda |
| Gasto | 5 | +500 |
| Imposto | −4 | −400 |
| Soma | **1** | **+100** |
Por quê: o gasto entra **todo** na primeira rodada; do imposto, parte sairia da poupança.
ex: Tiro 100 de você: você deixaria de gastar 80. O governo gasta 100. Sobra 20 na primeira rodada.
Vale para imposto de valor fixo; com imposto proporcional, o multiplicador é menor que 1.
! "Subiram iguais, então o efeito é zero."
= Multiplicador 1.
@titulos|Mercado aberto
| Banco Central | Dinheiro na economia | Juro |
| **Compra** títulos | Entra | Cai |
| **Vende** títulos | Sai | Sobe |
1. Compra 1 bilhão em títulos dos bancos.
2. Paga: os bancos ficam com mais dinheiro.
3. Emprestam mais.
ex: Quem compra, paga. Pense em quem ficou com o dinheiro.
É o instrumento do **dia a dia** para manter a Selic no alvo.
! Associar compra a "retirar".
= Comprou, injetou.
@compul|Compulsório
Parte do depósito que o banco **é obrigado** a deixar no Banco Central.
| Percentual | De 100, empresta | Multiplicador |
| 20% | 80 | 5 |
| 30% | 70 | 3,3 |
ex: Subir a tranca do cofre: menos dinheiro para empréstimo, crédito mais caro.
**Redesconto** é outra coisa: empréstimo do Banco Central ao banco com falta de caixa. Taxa menor é expansão.
! Dizer que compulsório maior deixa o banco mais seguro e, por isso, aumenta o crédito.
= Guarda mais, empresta menos.
@islm|IS-LM
| Política | Curva | Renda | Juros |
| Fiscal expansiva | IS → | Sobe | **Sobem** |
| Monetária expansiva | LM → | Sobe | **Caem** |
| Fiscal contracionista | IS ← | Cai | Caem |
| Monetária contracionista | LM ← | Cai | Sobem |
IS: bens. LM: moeda.
ex: Governo gasta e toma emprestado: disputa dinheiro, juro sobe. Banco Central solta moeda: sobra dinheiro, juro cai.
! Dizer que toda política expansiva reduz os juros.
= Fiscal e juros no mesmo sentido; monetária, no contrário.
@crowd|Efeito deslocamento
O gasto público sobe os juros e **reduz** o investimento privado.
1. Governo gasta 100: a renda poderia subir 500.
2. Juros sobem.
3. Empresas cortam 40 de investimento.
4. Renda sobe menos: 300.
| LM | Deslocamento |
| Horizontal | Nenhum |
| Inclinada | Parcial |
| Vertical | **Total** |
ex: Você põe água na piscina e alguém tira do outro lado.
! Dizer que o deslocamento sempre anula tudo. Só no caso clássico.
= Parte do estímulo escorre.
@liquid|Armadilha da liquidez
Juro já no chão: ninguém compra título, todos **guardam** dinheiro.
| Caso | LM | Funciona |
| Armadilha | Horizontal | **Fiscal** |
| Clássico | Vertical | Monetária |
1. Banco Central solta moeda.
2. O juro não tem para onde cair.
3. Investimento não muda.
4. Só o gasto do governo puxa a renda.
ex: Empurrar uma corda: dá para puxar, não para empurrar.
! Inverter: "na armadilha, a monetária é plenamente eficaz".
= Juro no chão, só o governo gasta.
@mundell|Câmbio e política: Fi-Fi
Com capital livre:
| Câmbio | Funciona | Não funciona |
| **Fi**xo | **Fi**scal | Monetária |
| Flutuante | Monetária | Fiscal |
Flutuante com mais gasto:
1. Juros sobem, entra dólar.
2. Real valoriza, exportação cai.
3. O ganho some.
ex: No fixo, o Banco Central usa a moeda para segurar o dólar: fica com as mãos presas.
! Decorar sem a condição: vale com capital que entra e sai livremente.
= Fixo com fiscal.
@desval|Real desvalorizado
Dólar de 5 para 6:
| Quem | Antes | Depois |
| Exporta soja de US$ 100 | 500 | **600** |
| Importa celular de US$ 200 | 1.000 | **1.200** |
| Deve US$ 1.000 | 5.000 | 6.000 |
Câmbio **real**: nominal × preço de fora ÷ preço daqui.
1. Dólar +10%, inflação daqui 10%, de fora zero.
2. Real igual: exportador não ganhou nada.
ex: Recebe mais, mas gasta mais para produzir.
! Ler "a taxa de câmbio subiu" como real mais forte. Subiu: precisa de mais reais.
= Dólar caro: bom vender, ruim comprar.
`);
  P("ECO.cambio", `
@sob|A taxa subiu: e o real?
Taxa de câmbio: quantos reais por **1 dólar**.
| De 5 para 6 | Efeito |
| Real | Vale **menos** |
| Exportador | Ganha |
| Importador, turista | Perde |
1. US$ 1 = R$ 5: R$ 30 compram US$ 6.
2. US$ 1 = R$ 6: R$ 30 compram US$ 5.
ex: O preço do dólar subiu, como o do tomate. Seu dinheiro compra menos tomate.
! "A taxa subiu, então o real se valorizou."
= Taxa para cima, real para baixo.
@fix|O preço do câmbio fixo
O Banco Central garante a taxa usando **reservas**.
1. Todos querem dólar: ele vende das reservas.
2. Isso recolhe reais: juro sobe, mesmo que não queira.
3. Se as reservas acabam, a taxa cai.
| Vantagem | Custo |
| Previsível, segura preços | Perde a política monetária |
| Bom contra inflação | Risco de ataque |
ex: Segurar a porta com o pé: enquanto segura, não faz mais nada.
! Dizer que o fixo dispensa reservas. Ele **depende** delas.
= Taxa parada, mão presa.
@suj|Flutuação suja
O mercado define, mas o Banco Central **intervém** quando oscila demais.
| Regime | Brasil |
| Bandas | 1995 a janeiro de 1999 |
| Flutuante com intervenções | **Desde 1999** |
ex: Barco solto no rio, com remo guardado para as corredeiras.
Desde 1999, o tripé: câmbio flutuante, metas de inflação e meta fiscal.
! Dizer que o Brasil tem flutuação **limpa**, sem intervenção.
= Solta, mas de olho.
@tri|Trindade impossível
Três desejos; só cabem **dois**:
1. Câmbio fixo.
2. Capital livre.
3. Juros próprios.
| País | Escolheu | Abriu mão |
| Brasil | Capital livre e juros | Câmbio fixo |
| China tradicional | Fixo e juros | Capital livre |
| Países do euro, entre si | Fixo e capital | Juros próprios |
ex: Com câmbio fixo e capital livre, baixar o juro faz o dinheiro ir embora e força a voltar atrás.
! Achar que reservas altas permitem os três para sempre.
= Escolha dois.
@mun|Mundell-Fleming
| Regime | Fiscal | Monetária |
| Fixo | **Sim** | Não |
| Flutuante | Não | **Sim** |
Corte de juros no flutuante:
1. Sai dólar.
2. Real desvaloriza.
3. Exportação sobe: ajuda.
No fixo:
1. Sai dólar.
2. O Banco Central vende reservas e recolhe reais.
3. A moeda volta ao que era: nada muda.
ex: Fi com Fi.
! Esquecer que vale com capital livre.
= Fixo, fiscal; flutuante, monetária.
@rea|Câmbio real
Mede quem é **mais barato** de verdade.
**Nominal × preço de fora ÷ preço daqui.**
1. Dólar 5, camiseta lá US$ 10, aqui R$ 40.
2. 5 × 10 = 50. 50 ÷ 40 = **1,25**.
3. Lá é 25% mais cara: exportamos bem.
| Mudança | Câmbio real |
| Inflação daqui sobe, dólar parado | Cai: perdemos competitividade |
| Dólar sobe mais que a inflação | Sobe: ganhamos |
ex: Não adianta o dólar subir 10% se seu custo também subiu 10%.
! Olhar só o nominal.
= Quem é mais barato na mesma moeda.
@ppc|Paridade do poder de compra
No longo prazo, o câmbio acompanha a **diferença de inflação**.
1. Aqui 8%, lá 3%.
2. O dólar deve subir cerca de **5%**.
3. Exato: 1,08 ÷ 1,03 = 1,0485: 4,85%.
| Teoria | Compara |
| Poder de compra | Inflações |
| Paridade de juros | Juros + risco |
ex: O mesmo lanche deveria custar igual nos dois países, na mesma moeda. É a ideia do índice Big Mac.
! Aplicar no curto prazo: no dia a dia, mandam os fluxos de capital.
= Quem inflaciona mais, desvaloriza.
@mar|Marshall-Lerner
Desvalorizar melhora a balança **se** as quantidades reagirem bastante: elasticidades de exportação e importação somando **mais de 1**.
| Soma | Balança |
| Maior que 1 | Melhora |
| 1 | Igual |
| Menor que 1 | Piora |
ex: Se o país só importa remédio insubstituível, com o dólar caro ele compra a mesma quantidade e gasta mais.
Considera o comércio equilibrado no início.
! Dizer que desvalorizar **sempre** melhora.
= Precisa haver reação.
@j|Curva J
1. Desvaloriza hoje.
2. Contratos já fechados: importa a mesma quantidade, mais cara. **Piora**.
3. Com os meses, compra menos de fora e vende mais. **Melhora**.
| Prazo | Balança |
| Curto | Cai |
| Médio | Sobe |
ex: Academia: primeiro a dor, depois o resultado. O desenho lembra a letra J.
! Achar que a melhora é imediata.
= Desce um pouco para depois subir.
@est|Esterilização
Comprar dólar **sem** aumentar a moeda.
1. Banco Central compra US$ 1 bi: solta R$ 5 bi.
2. Isso reduziria o juro e geraria inflação.
3. Vende R$ 5 bi em títulos: recolhe.
| Conta | Efeito |
| Reservas | Sobem |
| Moeda | Igual |
| Dívida bruta | Sobe |
ex: Encher a banheira e abrir o ralo na mesma medida.
Custo: o título rende mais que as reservas.
! Dizer que esterilizar é vender o dólar comprado.
= Compra dólar com uma mão, recolhe reais com a outra.
`);
  P("ECO.bpag", `
@def|O que é o balanço de pagamentos
Registro das transações entre **residentes** e **não residentes** num período.
| Documento | Tipo |
| Balanço de pagamentos | **Fluxo**: filme do ano |
| Posição de investimento | **Estoque**: foto no fim do ano |
ex: Extrato do mês da família com o resto do mundo.
Usa partida dobrada: a soma dá zero, com "erros e omissões" para fechar.
! Pensar que é o total da dívida externa.
= Extrato, não saldo.
@res|Quem é residente
Quem tem no país seu **centro de interesse econômico**, não quem nasceu nele.
| Pessoa | Residente no Brasil? |
| Fábrica alemã em SP | Sim |
| Brasileiro que vive em Lisboa | Não |
| Turista argentino | Não |
| Embaixada francesa em Brasília | Não |
ex: O que importa é onde a pessoa toca a vida, não o passaporte.
! Usar a nacionalidade.
= Onde vive e trabalha.
@cor|Transações correntes
| Conta | Exemplo |
| Bens | Soja |
| Serviços | Viagem, frete, software |
| Renda primária | Lucros, juros, salários |
| Renda secundária | Remessa à família, doação |
1. Bens +60, serviços −40, primária −75, secundária +5.
2. Soma: **−50**.
ex: O avião que leva a carga é serviço; a carga é bem.
! Colocar frete ou viagem em bens.
! Achar que saldo comercial positivo garante correntes positivas.
= Vende, serve, rende, doa.
@ren|Primária e secundária
| Renda | Há contrapartida? | Exemplo |
| Primária | Sim: trabalho ou capital | Dividendo à matriz, juros |
| Secundária | **Não** | Dinheiro à avó no interior de Portugal |
ex: Pagar o aluguel do dinheiro é diferente de dar um presente.
No manual antigo, chamavam-se "rendas" e "transferências unilaterais".
! Pôr remessa de emigrante na primária por ter vindo de salário. Para quem recebe, é presente.
= Primária paga por algo; secundária dá.
@fin|Direto ou em carteira
A linha: **10% do poder de voto**.
| Compra | Tipo |
| 15% das ações com voto | Direto |
| 2% das ações | Carteira |
| Título público | Carteira |
| Empréstimo entre matriz e filial | Direto |
ex: Quem quer mandar na empresa e quem só quer render.
A diferença importa na crise: o de carteira sai com um clique; a fábrica não.
! Considerar direto só quem tem o controle (mais de 50%).
= Dez por cento de voz.
@jur|Empréstimo e juros em contas diferentes
1. Recebe US$ 100 emprestados: **conta financeira**.
2. Paga 5 de juros: **renda primária**, em correntes.
3. Devolve os 100: conta financeira.
| Parte | Conta |
| Principal | Financeira |
| Juros | Renda primária |
ex: Pegar a bicicleta emprestada e pagar pelo uso são coisas diferentes.
Vale para ações: a compra é financeira; o dividendo é renda.
! Pôr os juros na conta financeira.
= Dinheiro é financeira; preço do dinheiro é renda.
@pou|Déficit em correntes = poupança externa
**Correntes = poupança interna − investimento.**
1. Poupa 17% do PIB, investe 20%.
2. 17 − 20 = **−3%**.
3. O mundo financiou 3%.
| Saldo | O país |
| Déficit | Usa mais do que produz |
| Superávit | Empresta ao mundo |
ex: Gastar mais do que ganha exige alguém emprestando.
Não é bom nem ruim em si: depende de virar fábrica ou festa.
! Dizer que déficit significa que o país poupou lá fora.
= Falta aqui, vem de lá.
@pii|Filme e foto
| Item | Balanço de pagamentos | Posição de investimento |
| Mede | Movimento | Saldo |
| Tempo | Durante o ano | Numa data |
1. Posição inicial: deve 500.
2. Durante o ano toma mais 50.
3. O dólar muda e as dívidas valem +10.
4. Posição final: **560**.
ex: O extrato não explica tudo: a valorização dos bens muda o patrimônio sem transação.
! Achar que a foto muda só pelas transações. Preço e câmbio também mudam.
= Extrato e patrimônio.
@pib|PIB e renda nacional
**Renda nacional = PIB + renda primária líquida recebida.**
1. PIB 1.000.
2. Recebe 20 e envia 50: líquida −30.
3. Renda nacional bruta: **970**.
| País | Maior é |
| Recebe muita filial estrangeira | PIB |
| Tem muita empresa fora | Renda nacional |
ex: A Irlanda tem PIB muito maior que a renda que fica com os irlandeses.
! Usar a renda **secundária** aqui. Ela só entra na renda disponível.
= Quanto se fez e quanto ficou.
`);
  P("ECO.efic", `
@par|Ótimo de Pareto
Não dá para melhorar um **sem piorar** outro.
1. Ana tem ingresso de samba e quer rock; Rui, o contrário.
2. Trocam: os dois melhoram. Melhoria de Pareto.
3. Agora qualquer troca piora alguém: **ótimo**.
| Situação | Eficiente? |
| Ainda há troca boa para os dois | Não |
| Toda mudança machuca alguém | Sim |
ex: Figurinhas repetidas: enquanto há troca que agrade os dois, falta eficiência.
! Achar que existe um único ótimo. Há muitos.
= Acabaram as trocas de graça.
@jus|Eficiente não é justo
| Divisão de 10 pães | Eficiente? | Justa? |
| Ana 10, Rui 0 | Sim | Difícil dizer que sim |
| Ana 5, Rui 5 | Sim | Muitos diriam que sim |
| Ana 4, Rui 4, 2 no lixo | **Não** | Igual, mas desperdiça |
ex: Dar um pão a Rui na primeira linha piora Ana: por isso a situação é "eficiente".
Pareto não compara o bem-estar das pessoas.
! Usar "eficiente" como sinônimo de "bom para a sociedade".
= Pareto vê desperdício, não injustiça.
@wal|Lei de Walras
Se todos os mercados **menos um** estão em equilíbrio, o último também está.
1. A soma dos excessos de demanda, em valor, é zero.
2. Três mercados: pão 0, leite 0.
3. Então o do café também é 0.
4. Se pão sobra 10, em algum outro faltam 10.
| Mercados | Basta verificar |
| 3 | 2 |
| n | n − 1 |
ex: Quem não gastou no pão tem dinheiro para gastar em outra coisa.
! Dizer que ela garante que haja equilíbrio. Ela só liga os mercados.
= O último vem de brinde.
@edg|Caixa de Edgeworth
Duas pessoas, dois bens, numa caixa.
| Desenho | Significa |
| Tamanho da caixa | Total dos bens |
| Um ponto | Uma divisão |
| Curvas que se **tocam** | Eficiente |
| Curvas que se **cruzam** | Ainda há troca boa |
| Curva de contrato | Todos os pontos em que se tocam |
ex: Se Ana troca 3 maçãs por 1 pão e Rui troca 1 por 1, uma troca de 2 por 1 agrada os dois.
**Núcleo**: a parte da curva em que ninguém fica pior do que começou.
! Dizer que todo ponto da curva é aceito pelos dois. Alguns pioram um deles em relação ao início.
= Tocou, eficiente.
@prim|Primeiro teorema do bem-estar
Equilíbrio de mercado **competitivo** é eficiente.
| Falha que derruba | Exemplo |
| Poder de mercado | Monopólio |
| Externalidade | Poluição |
| Bem público | Farol |
| Informação desigual | Carro usado |
1. Todos veem os mesmos preços.
2. Cada um troca até não valer mais a pena.
3. Não sobra troca boa.
ex: É a "mão invisível" de Adam Smith em forma de teorema.
! Ler como "o mercado é sempre eficiente". Só sem falhas.
! Ler como "o mercado é justo".
= Competição sem falha dá eficiência.
@seg|Segundo teorema
**Qualquer** divisão eficiente pode ser alcançada pelo mercado, se antes se redistribuir o ponto de partida.
| Passo | Quem |
| Decidir a divisão justa | Sociedade |
| Transferir no início | Governo |
| Trocar | Mercado |
ex: Em vez de tabelar o preço do pão, dê dinheiro a quem precisa e deixe o mercado funcionar.
Exige preferências **convexas** e transferência que não distorça escolhas, o que é difícil na prática.
! Trocar os teoremas. Primeiro: mercado leva à eficiência. Segundo: eficiência desejada pode vir do mercado.
= Acerta a largada e deixa correr.
@kal|Kaldor-Hicks
Aprova se quem ganha **poderia** compensar quem perde, mesmo sem pagar.
| Projeto | Ganham | Perdem | Pareto? | Kaldor-Hicks? |
| Estrada | 100 | 60 | Não | **Sim** |
| Estrada com indenização | 40 | 0 | Sim | Sim |
ex: O viaduto poupa tempo a milhares e tira o sossego de uma rua.
É a base da análise **custo-benefício**.
! Dizer que exige o pagamento. Se pagasse, já seria melhoria de Pareto.
= Daria para compensar.
@exc|Excedentes
P = 100 − Q e P = 20 + Q. Equilíbrio: Q = 40, P = 60.
1. Consumidor: (100 − 60) × 40 ÷ 2 = **800**.
2. Produtor: (60 − 20) × 40 ÷ 2 = **800**.
3. Total: 1.600.
| Excedente | É |
| Do consumidor | Pagaria − pagou |
| Do produtor | Recebeu − aceitaria |
ex: Você pagaria 50 pelo tênis e pagou 30: saiu com 20 de alegria.
! Esquecer de dividir por 2: é triângulo.
= Alegria de quem compra mais alegria de quem vende.
@pm|Peso morto do imposto
Imposto de 20 no mesmo mercado:
1. 100 − Q = 20 + Q + 20: Q = **30**.
2. Comprador paga 70; vendedor fica com 50.
3. Arrecada: 20 × 30 = **600**.
4. Peso morto: 20 × (40 − 30) ÷ 2 = **100**.
| Parte | Valor |
| Consumidor | 450 |
| Produtor | 450 |
| Governo | 600 |
| Perdido | 100 |
Soma: 1.600, o total de antes.
ex: Dez trocas que faziam bem aos dois não aconteceram.
! Contar os 600 como perda. Foram para o governo.
= Imposto × queda ÷ 2.
@2nd|Segundo melhor
Se uma falha **não pode** ser corrigida, corrigir só as outras pode **piorar**.
1. Uma empresa polui e é monopólio.
2. Monopólio produz pouco: polui menos.
3. Quebrar o monopólio sem tratar a poluição: mais produção, mais sujeira.
| Falhas | Conserto |
| Uma só | Corrija |
| Várias ligadas | Olhe o conjunto |
ex: Tirar uma muleta de quem tem as duas pernas quebradas.
**Arrow** é outro tema: nenhuma votação atende a todos os critérios razoáveis.
! Ler como "faça a segunda melhor política da lista".
= Consertar metade pode estragar.
`.replace("| Projeto | Ganham | Perdem | Pareto? | Kaldor-Hicks? |\n| Estrada | 100 | 60 | Não | **Sim** |\n| Estrada com indenização | 40 | 0 | Sim | Sim |", "Uma estrada dá 100 a uns e tira 60 de outros:\n| Critério | Aprova? |\n| Pareto | Não: alguém perdeu |\n| Kaldor-Hicks | **Sim**: 100 paga 60 |\n| Pareto, se indenizar os 60 | Sim |"));
  P("ECO.func", `
@tres|As três funções de Musgrave
| Função | Pergunta | Exemplo |
| Alocativa | O mercado oferece? | Praça, defesa |
| Distributiva | Está bem repartido? | Bolsa Família |
| Estabilizadora | Emprego e preços vão bem? | Juro menor na crise |
1. Olhe o **objetivo** dito na questão.
2. O mesmo gasto pode ter mais de uma.
ex: Escola pública: oferece ensino (aloca) e dá chance ao pobre (distribui).
! Pôr regulação de monopólio na estabilizadora. É alocativa.
= Fornecer, repartir, equilibrar.
@pub|Bem público puro
| Teste | Defesa nacional |
| Meu uso tira o seu? | Não: não rival |
| Dá para excluir quem não paga? | Não: não excludente |
ex: O míssil que protege o vizinho protege você, pagando ou não.
Atender mais um custa **zero**, então cobrar por uso seria ineficiente; e, como não dá para cobrar, financia-se com **imposto**.
! Dizer que a estrada com pedágio é público puro.
= Não acaba e não tem porta.
@mer|Bem meritório
É **privado** (rival e excludente), mas o governo estimula, porque as pessoas consumiriam **menos** do que deviam.
| Bem | Governo |
| Vacina, escola, livro | Estimula: meritório |
| Cigarro, álcool | Desestimula: demeritório |
ex: Sem campanha, muita gente deixaria a vacina para depois.
! Classificar escola como bem público puro. A vaga acaba e dá para barrar.
= O governo sabe que você vai deixar para amanhã.
@sam|Quanto oferecer de bem público
**Some** o que cada um pagaria e compare com o custo (Samuelson).
1. Praça: custo 100.
2. Dez vizinhos dariam 12 cada: 120.
3. 120 maior que 100: **faça**.
| Bem | Como somar |
| Privado | Quantidades: cada um leva o seu |
| Público | **Valores**: todos usam o mesmo |
ex: Um poste ilumina os dez ao mesmo tempo.
Problema: perguntados, os vizinhos dizem "não quero", para não pagar (carona).
! Comparar os 12 de um só com os 100.
= Soma das vontades igual ao custo.
@raw|Ideias de justiça
Duas políticas, para dois grupos:
| Política | Grupo 1 | Grupo 2 | Soma |
| A | 10 | 90 | 100 |
| B | 30 | 50 | 80 |
1. Utilitarista: maior soma: **A**.
2. Rawls: melhor para o **pior**: 30 contra 10: **B**.
3. Igualitarista: mais parecida: B.
4. Nozick: pergunta se as **regras** foram justas, não o resultado.
ex: Rawls: escolha a sociedade sem saber em qual grupo você vai nascer.
! Dizer que Rawls quer igualdade total. Ele aceita desigualdade que melhore o pior.
= Soma, pior, igual, regra.
@gin|Gini e Lorenz
| Gini | Significa |
| 0 | Todos iguais |
| 1 | Um tem tudo |
| Cai de 0,55 para 0,50 | Menos desigualdade |
A curva de Lorenz mostra quanto da renda fica com os mais pobres:
1. Na diagonal: 20% das pessoas têm 20% da renda.
2. Longe dela: 20% têm só 3%.
3. Gini = área entre a diagonal e a curva ÷ área total do triângulo.
ex: Quanto mais "barriga" na curva, mais desigual.
! Ler Gini maior como melhor.
! Achar que ele diz se o país é rico. Todos pobres e iguais dá Gini zero.
= Zero é igual, um é de um só.
@equ|Benefício e capacidade
| Princípio | Paga | Exemplo |
| Benefício | Quem **usa** | Pedágio, taxa |
| Capacidade | Quem **pode** | Imposto de renda |
Dentro da capacidade:
1. Horizontal: iguais pagam igual.
2. Vertical: diferentes pagam diferente.
ex: Rateio do churrasco: por quanto comeu ou por quanto ganha.
! Dizer que progressividade é equidade horizontal. É vertical.
= Usou ou pode.
@reg|Regressivo e progressivo
Compare o imposto com a **renda**.
ICMS de 200 na mesma cesta:
| Renda | Imposto | Peso |
| 2.000 | 200 | **10%** |
| 20.000 | 200 | 1% |
| Tipo | Peso quando a renda sobe |
| Progressivo | Sobe |
| Proporcional | Igual |
| Regressivo | **Cai** |
ex: O rico e o pobre pagam o mesmo imposto no arroz.
! Achar que alíquota única sobre o consumo é proporcional. À renda, ela é regressiva, porque o pobre gasta tudo.
= Pesa mais no bolso menor.
@wag|Por que o gasto cresce
| Autor | Causa |
| **Wagner** | País enriquece e pede mais serviços |
| Peacock e Wiseman | Crise eleva o gasto e ele **não volta** todo |
| Musgrave e Rostow | Primeiro estradas, depois saúde e educação |
1. Renda +10%.
2. Gasto público +13%.
3. A fatia do governo cresce: lei de Wagner.
ex: Cidade cresceu: precisa de metrô, água tratada, polícia.
! Atribuir a crise e guerra a Wagner.
= Rico pede mais Estado.
@laf|Curva de Laffer
| Alíquota | Arrecada |
| 0% | Zero |
| Média | Máximo |
| 100% | Zero: ninguém trabalha às claras |
1. Alíquota 20%, base 1.000: 200.
2. Alíquota 50%, base cai a 300: 150.
3. Subiu a alíquota e **caiu** a arrecadação.
ex: Pedágio caro demais: todos pegam o desvio.
! Concluir que reduzir imposto **sempre** aumenta a receita. Só se já estiver depois do ponto máximo.
= Exagerou, perdeu.
`.replace("| 20.000 | 200 | 1% |\n| Tipo", "| 20.000 | 200 | 1% |\nOs três tipos:\n| Tipo"));
})();
