/* Explicação passo a passo dos pontos de tributação. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("LT.kandir", `
@inc|O que paga ICMS e o que fica fora
A Lei Kandir (LC 87/1996) é a lei nacional do ICMS. Ela não cobra nada sozinha: diz aos estados e ao DF o que podem cobrar. No DF, quem cobra é a Lei 1.254/1996.
Faça duas perguntas, nesta ordem:
1. Houve venda de mercadoria, transporte entre cidades ou estados, ou comunicação paga? Se não houve, não há ICMS.
2. O caso está na lista do que não paga (art. 3º)? Se está, também não há ICMS.
| Situação | Paga? | Por quê
| Almoço em restaurante | Sim | Fornecimento de refeição é venda de mercadoria
| Ônibus de Brasília a Goiânia | Sim | Transporte entre estados
| Ônibus de Taguatinga ao Plano Piloto | Não, paga ISS | Começa e termina no DF
| Soja em grão vendida à China | Não | Exportação, com crédito mantido
| Fazenda vende à empresa que só exporta | Não | Equipara-se à exportação
| Livro e jornal | Não | Imunidade
| Loja leva estoque para a filial | Não | O dono é o mesmo
ex: uma fazenda do DF compra adubo com R$ 1.000 de ICMS e exporta toda a soja. Paga zero na saída e fica com os R$ 1.000 de crédito, que pode usar em outras vendas.
! A Lei Kandir livrou também o produto primário e o semielaborado. O item que diz “só o industrializado exportado escapa” está errado.
! Leasing não paga ICMS, mas a venda do bem ao cliente no fim do contrato paga.
= Vendeu, transportou para fora da cidade ou comunicou: ICMS. Exportou: zero de imposto e crédito na mão.
§ LC 87/1996, arts. 2º, 3º e 32; Constituição, art. 155, § 2º, X.
@contr|Quem é contribuinte
Contribuinte é quem vende com habitualidade (sempre) ou em volume que mostre comércio. Basta um dos dois. Não é preciso ter CNPJ.
1. A pessoa vende sempre? É contribuinte.
2. Vendeu uma vez só, mas em quantidade de comerciante? Também é.
3. Importou do exterior? É contribuinte mesmo que seja a primeira vez e para uso próprio.
| Caso | Contribuinte? | Motivo
| Ana vende o sofá da própria sala | Não | Uma vez, sem intenção de comércio
| Beto compra e revende dez sofás por mês, sem empresa aberta | Sim | Habitualidade
| Caio traz 300 celulares e vende em um dia | Sim | Volume de comércio
| Dra. Lia importa um aparelho para o consultório | Sim | Importação dispensa habitualidade
ex: o aparelho importado custa R$ 80.000 sem o ICMS. A 20% por dentro: 80.000 ÷ 0,80 = 100.000, e a médica paga R$ 20.000, embora não venda nada.
! “Pessoa física nunca é contribuinte do ICMS” está errado, por causa do volume e da importação.
= No Brasil, precisa de hábito ou volume. Na importação, basta importar.
§ LC 87/1996, art. 4º.
@dentro|ICMS por dentro: por que se divide por 0,80
O ICMS faz parte do próprio preço sobre o qual é calculado. Os 20% não são 20% do valor sem imposto: são 20% do preço final.
**Passo a passo**, com valor sem imposto de R$ 800 e alíquota de 20%:
1. Se 20% do preço final são imposto, sobram 80% para o vendedor: 100% − 20% = 80%.
2. Esses 80% são os R$ 800.
3. Então o preço final é 800 ÷ 0,80 = **R$ 1.000**.
4. ICMS: 1.000 × 20% = **R$ 200**.
5. Confira: 1.000 − 200 = 800. Fechou.
| Jeito | Conta | ICMS | Sobra para o vendedor
| Errado (por fora) | 800 × 20% | 160 | 960 − 20% de 960 = 768: faltam 32
| Certo (por dentro) | 800 ÷ 0,80 × 20% | 200 | 1.000 − 200 = 800
**Por que não basta somar 20%?** Porque, ao somar o imposto, o preço sobe, e o imposto incide também sobre esse aumento. Dividir por 0,80 resolve isso de uma vez.
- Alíquota de 20%: divida por 0,80.
- Alíquota de 12%: divida por 0,88.
- Alíquota de 7%: divida por 0,93.
! Se o enunciado já dá o preço de venda ou o “valor da operação”, o ICMS está dentro dele: só multiplique. R$ 1.000 a 20% são R$ 200.
! A alíquota de 20% por dentro pesa 25% sobre o valor sem imposto: 200 ÷ 800.
= Sem imposto, divide por (1 − alíquota). Com imposto, só multiplica.
? Valor sem ICMS de R$ 4.400, alíquota de 12%. Qual é a base e o imposto? => 4.400 ÷ 0,88 = 5.000. ICMS: 5.000 × 12% = 600. Confira: 5.000 − 600 = 4.400.
§ LC 87/1996, art. 13, § 1º, I.
@ipi|Quando o IPI entra na base do ICMS
A fábrica cobra IPI por fora: ele é somado ao preço. A dúvida é se o ICMS incide também sobre esse IPI. Ele fica **fora** só quando as três respostas são “sim”:
1. Quem vende e quem compra são contribuintes?
2. O produto vai ser revendido ou usado para fabricar outro?
3. A operação paga os dois impostos, IPI e ICMS?
Uma resposta “não” já põe o IPI dentro da base.
| Venda da fábrica: preço de R$ 1.000 e IPI de R$ 100 | Base do ICMS | ICMS a 20%
| Para loja que vai revender | 1.000 | 200
| Para uma família | 1.100 | 220
| Para uma loja, que usará o móvel no escritório | 1.100 | 220
**Por quê?** Quando o produto ainda vai circular, o IPI não deve inflar o ICMS. Quando chega a quem vai usar, tudo o que ele pagou é valor da operação.
! Na terceira linha o comprador é contribuinte, mas compra para uso próprio. Falha a segunda pergunta, e o IPI entra.
= Vai revender ou industrializar: IPI fora. Vai usar: IPI dentro.
§ Constituição, art. 155, § 2º, XI; LC 87/1996, art. 13, § 2º.
@st|Substituição tributária para frente: quem paga, quanto e por quê
Em vez de fiscalizar milhares de bares, o estado cobra tudo da fábrica. Ela paga o próprio ICMS e adianta o das vendas que ainda vão ocorrer.
**Exemplo completo**: a fábrica vende cerveja por R$ 100. A margem de valor agregado (MVA), que estima quanto o preço sobe até o consumidor, é de 40%. A alíquota é de 20%.
1. ICMS da própria fábrica: 100 × 20% = **R$ 20**.
2. Preço presumido ao consumidor: 100 × 1,40 = **R$ 140**. É a base da substituição.
3. ICMS da cadeia inteira: 140 × 20% = **R$ 28**.
4. O que falta, retido por substituição: 28 − 20 = **R$ 8**.
5. A nota sai por 100 + 8 = **R$ 108**. A fábrica recolhe os R$ 28.
| Quem | O que faz | Recolhe
| Fábrica (substituta) | Paga o seu e adianta o dos outros | 28
| Distribuidora e bar (substituídos) | Compram com o imposto já pago | 0
**Se há frete, seguro ou IPI**, some antes da margem: (preço + frete + IPI) × 1,40.
**E se a presunção falhar?**
| O que ocorreu | Efeito
| Garrafas quebraram e não houve venda | Devolve os R$ 8. Pediu e ninguém respondeu em 90 dias: credita-se
| O bar vendeu a R$ 120, e não a 140 | Devolve 20% de 20 = R$ 4 (Tema 201 do STF)
| O bar vendeu a R$ 160 | O estado pode cobrar a diferença, se tiver lei própria para isso
! Não aplique a alíquota sobre 140 e pare aí: 28 é o total. O retido é 28 menos o próprio.
! O bar que vende depois não destaca ICMS nem usa crédito dessa cerveja: a conta já foi encerrada.
= Base com margem × alíquota − ICMS próprio = ICMS-ST.
? Preço de R$ 200, frete de R$ 20, margem de 50%, alíquota de 20%. ICMS próprio sobre 220. Quanto se retém? => Base da ST: 220 × 1,5 = 330. Total: 66. Próprio: 220 × 20% = 44. Retém 66 − 44 = 22.
§ LC 87/1996, arts. 6º a 10; Constituição, art. 150, § 7º.
@desc|Desconto que sai da base e desconto que não sai
Pergunte: o cliente precisa cumprir alguma condição para ganhar o desconto?
| Tipo | Condição? | Entra na base?
| Incondicional, dado na nota | Não | Não: o ICMS é sobre o preço já reduzido
| Condicional, “se pagar até o dia 10” | Sim | Sim: o ICMS é sobre o preço cheio
**Conta**, com preço de R$ 1.000, desconto de R$ 100 e alíquota de 20%:
1. Incondicional: (1.000 − 100) × 20% = **R$ 180**.
2. Condicional: 1.000 × 20% = **R$ 200**, mesmo que o cliente pague cedo e desembolse só R$ 900.
**Por quê?** No primeiro, o preço combinado já nasceu menor. No segundo, na hora da saída ninguém sabe se o cliente vai cumprir a condição, então vale o preço cheio.
Também entram na base: seguro, juros cobrados do comprador e o frete feito ou contratado pelo próprio vendedor.
ex: mercadoria de R$ 1.000 com frete de R$ 50 cobrado pelo vendedor: base de R$ 1.050. Se o comprador contrata outra transportadora, os R$ 50 não entram.
! Cuidado com a troca de nomes: “incondicional” é o que reduz a base.
= Tem “se”? Fica na base.
§ LC 87/1996, art. 13, § 1º, II, “a”; Súmula 457 do STJ.
## 2
@fg|O instante em que o ICMS nasce
O fato gerador é uma fotografia: a lei, a alíquota e o estado que valem são os daquele instante.
| Operação | Nasce | E não
| Venda de mercadoria | Na saída do estabelecimento | No pagamento ou na entrega
| Importação | No desembaraço, a liberação pela alfândega | Na chegada do navio
| Transporte | No início da viagem | No fim
| Refeição | No fornecimento | No fechamento da conta
| Cartão de celular pré-pago | Quando o cartão é fornecido | A cada ligação
**Exemplo passo a passo**: a alíquota sobe de 18% para 20% em 1º/1. O caminhão sai da loja em 31/12 com R$ 10.000 em mercadoria, é entregue em 2/1 e pago em 30/1.
1. Qual é o fato gerador? A saída, em 31/12.
2. Que alíquota valia? 18%.
3. ICMS: 10.000 × 18% = **R$ 1.800**, e não R$ 2.000.
! Na importação, a cobrança no desembaraço é válida (Súmula Vinculante 48). A Súmula 577, que falava em entrada no estabelecimento, está superada.
= Venda: saiu, nasceu. Importação: liberou, nasceu.
§ LC 87/1996, art. 12.
@imob|Crédito do imobilizado: 1/48 por mês, na parte tributada
Imobilizado é o bem que a empresa usa por anos para trabalhar: máquina, forno, caminhão de entrega. O ICMS pago na compra vira crédito, mas não de uma vez. Ele é liberado em 48 parcelas mensais, e cada parcela vale só na proporção das vendas tributadas do mês.
**Passo a passo**
1. Veja o ICMS destacado na nota da máquina: R$ 4.800.
2. Divida por 48: 4.800 ÷ 48 = **R$ 100** por mês.
3. Ache a proporção do mês: vendas tributadas (mais exportações) ÷ total de vendas.
4. Multiplique: 100 × proporção = crédito do mês.
Veja três meses, sempre com R$ 50.000 de vendas no total:
| Mês | Vendas tributadas | Proporção | Crédito
| 1 | 50.000 | 100% | **100**
| 2 | 25.000 | 50% | **50**
| 3 | 0 | 0% | **0**
**Por que 48 meses?** A máquina ajuda a produzir por anos. A lei espalha o crédito por quatro anos em vez de liberar tudo no primeiro mês.
**Por que só a parte tributada?** O crédito existe para abater o imposto das vendas. Se metade das vendas é isenta, metade do trabalho da máquina foi para vendas sem ICMS, e essa metade não dá crédito.
**Quatro situações que caem**
| Situação | O que acontece | Conta
| Exportação | Conta como tributada | 50% internas + 30% exportadas + 20% isentas: 80% de 100 = R$ 80
| Parte não aproveitada | Perde-se | Os R$ 50 do mês 2 não passam para o mês 3
| Máquina vendida depois de 20 parcelas | O crédito para na venda | As 28 restantes, R$ 2.800, se perdem
| Fim dos 48 meses | O saldo que sobrar é cancelado | Não há parcela 49
! A primeira parcela é a do próprio mês em que a máquina entra, e não a do mês seguinte.
! Bem alheio à atividade, como o carro de passeio do sócio, não dá crédito nenhum.
! “O crédito é integral e imediato” vale para mercadoria de revenda, não para imobilizado.
= Divide por 48, multiplica pela parte tributada, e o que faltou no mês se perde.
? ICMS de R$ 9.600; vendas do mês: 60% tributadas, 15% exportadas, 25% isentas. Qual é o crédito? => Parcela: 9.600 ÷ 48 = 200. Proporção: 60% + 15% = 75%. Crédito: 200 × 75% = R$ 150. Os outros R$ 50 se perdem.
§ LC 87/1996, art. 20, § 5º.
@uso|Material de uso e consumo: o crédito sempre adiado
Uso e consumo é o que a empresa gasta e não revende nem põe no produto: papel do escritório, material de limpeza, café.
1. A Lei Kandir promete esse crédito desde 1996.
2. O Congresso adiou a data várias vezes. A atual é **1º/1/2033**.
3. Em 1º/1/2033 o ICMS deixa de existir. Na prática, esse crédito não deve chegar a ser usado.
| Compra da padaria | O que é | Crédito hoje?
| Farinha | Insumo | Sim, na hora
| Forno | Imobilizado | Sim, 1/48 por mês
| Detergente do balcão | Uso e consumo | Não
ex: a padaria paga R$ 200 de ICMS na farinha, R$ 4.800 no forno e R$ 30 no detergente. Crédito do mês: 200 + 100 + 0 = R$ 300.
! O item diz que o crédito é “vedado pela Constituição”. Errado: a lei complementar o prevê, só que com data futura.
= Vira produto: já. Fica anos: 1/48. Gasta no dia a dia: 2033.
§ LC 87/1996, art. 33, I; LC 171/2019.
@ener|Energia elétrica: quem pode usar o crédito hoje
A regra geral também foi empurrada para 2033. Hoje a energia dá crédito em três casos:
1. Foi consumida na industrialização.
2. Foi usada para gerar ou revender energia.
3. Foi usada para exportar, na proporção das exportações.
| Empresa | Conta com R$ 1.000 de ICMS | Crédito
| Fábrica: 80% da energia nas máquinas, 20% no escritório | Só a parte da produção | 800
| Loja de roupas | Comércio não industrializa | 0
| Loja que exporta 30% do que vende | Só a parte exportada | 300
ex: a fábrica prova os 80% com laudo técnico ou medidor separado. Sem prova, o fisco pode recusar o crédito.
! A luz da área de vendas de um supermercado não dá crédito. O que se discute é a padaria ou o frigorífico dele, e o STJ também não aceitou tratá-los como indústria.
= Energia que fabrica dá crédito. Energia que ilumina a vitrine, não.
§ LC 87/1996, art. 33, II.
@est|Estorno: quando devolver o crédito já usado
Estornar é cancelar um crédito que a empresa já tinha lançado. A ideia: o crédito só vale se houver venda tributada depois. Se a cadeia se quebra, ele volta.
| O que ocorreu com a mercadoria | Estorna? | Por quê
| Foi vendida com isenção | Sim | Não haverá imposto a abater
| Foi roubada, estragou ou se perdeu | Sim | Não haverá venda
| Foi usada pelo dono em casa | Sim | Fim alheio à empresa
| Foi exportada | Não | A lei manda manter
| Foi vendida com base reduzida em 40% | Sim, 40% | É uma isenção parcial, salvo lei que mantenha
**Conta**: compra de R$ 1.000 com R$ 200 de crédito.
1. Um quarto da mercadoria foi roubado: 200 × 25% = **R$ 50** a estornar.
2. Ficam R$ 150 para abater das vendas do resto.
! Vender por menos do que custou não obriga a estornar: houve venda tributada.
= Sem venda tributada depois, devolve o crédito. Exportação é a exceção.
§ LC 87/1996, art. 21.
@filial|Transferência entre lojas do mesmo dono: para onde vai o crédito
Levar mercadoria de uma loja a outra do mesmo dono não paga ICMS, porque ninguém comprou nada (ADC 49 e LC 204/2023). Mas o crédito da compra não some. Ele viaja com a mercadoria, até um limite.
**Exemplo**: a loja do DF comprou por R$ 1.000 com 20% de ICMS, ou seja, R$ 200 de crédito. Ela manda tudo à filial de Goiás. Alíquota do DF para Goiás: 12%.
1. Limite que pode viajar: 1.000 × 12% = **R$ 120**. A filial goiana recebe esse crédito.
2. O que passa do limite: 200 − 120 = **R$ 80**. Fica com a loja do DF.
3. ICMS da transferência: **zero**.
| | Loja do DF | Filial de Goiás
| Crédito | 80 | 120
| Imposto na transferência | 0 | 0
**Por que há limite?** Goiás só aceita descontar o que seria cobrado em uma venda de um estado a outro. O resto é assunto do DF.
Se preferir, a empresa pode optar por tratar a transferência como operação tributada.
! Se o crédito for menor que o limite, vai só o que existe. Crédito de R$ 70 e limite de R$ 120: viajam R$ 70.
= Filial não é cliente: imposto zero. O crédito vai até a alíquota interestadual, e a sobra fica na origem.
§ LC 87/1996, art. 12, §§ 4º e 5º, na redação da LC 204/2023.
`);
  P("LT.ricms", `
@transf|Mudar a mercadoria de loja não é vender
O ICMS exige **circulação jurídica**: a mercadoria tem de mudar de dono. Mudar de endereço não basta.
1. Quem era o dono antes? A rede de lojas.
2. Quem é o dono depois? A mesma rede.
3. Ninguém comprou, então não há ICMS.
| Movimento | Mudou o dono? | ICMS
| Geladeira de Taguatinga para a loja do Gama, mesma empresa | Não | Não
| Da loja do DF para a filial de Goiânia | Não | Não, e o crédito acompanha
| Da loja para o cliente | Sim | Sim
| De uma empresa a outra do mesmo grupo, com CNPJ raiz diferente | Sim | Sim: são duas pessoas jurídicas
ex: 10 geladeiras de R$ 2.000 vão para a filial. ICMS: zero. Vendida uma ao cliente por R$ 3.000 a 20%, nasce o ICMS de R$ 600.
! “Por serem estabelecimentos autônomos, há ICMS na transferência” está errado. A autonomia serve para inscrição e controle.
= Sem novo dono, sem ICMS.
§ ADC 49; Súmula 166 do STJ; LC 204/2023.
@import|Importar paga ICMS, mesmo para uso próprio
Na importação a Constituição não exige comércio nem hábito. O objetivo é tratar igual o produto de fora e o nacional, que já traz ICMS no preço.
1. Entrou bem do exterior? Sim.
2. Importa quem importou e para quê? Não.
3. Quando se paga? No desembaraço, quando a alfândega libera.
**Conta simplificada**: aparelho por R$ 60.000, tributos federais e despesas aduaneiras de R$ 20.000, alíquota de 20%.
1. Soma sem ICMS: 80.000.
2. Por dentro: 80.000 ÷ 0,80 = 100.000.
3. ICMS: **R$ 20.000**.
ex: se a médica comprasse o mesmo aparelho em uma loja de Brasília, o ICMS também estaria no preço.
! A cobrança sobre quem não é contribuinte vale depois da EC 33/2001 e da lei que a aplicou. Questão que cita a antiga Súmula 660 do STF está usando regra superada.
= Importou, pagou. Não importa quem nem para quê.
§ Constituição, art. 155, § 2º, IX, “a”; Súmula Vinculante 48.
@naoinc|As não incidências, uma a uma
| Caso | Por que não paga | Cuidado
| Exportação | O Brasil não exporta imposto | O crédito da compra é mantido
| Livro, jornal, periódico e papel | Imunidade | Vale para o livro digital
| Ouro como investimento | Paga só IOF | A aliança de ouro paga ICMS
| Leasing | É aluguel com opção, não venda | A compra no final paga
| Carro batido entregue à seguradora | Não é comércio | A revenda pela seguradora também não paga (SV 32)
| Transferência entre lojas do mesmo dono | Não muda o dono | O crédito acompanha
ex: indústria compra madeira com R$ 500 de ICMS e exporta os móveis. Débito zero, crédito de R$ 500. Se vendesse os móveis com isenção no DF, teria de devolver os R$ 500.
! Isenção e exportação zeram a saída, mas só a exportação mantém o crédito sem precisar de lei especial.
= Exportação: zero com crédito. Isenção: zero sem crédito.
§ Constituição, art. 155, § 2º, X; LC 87/1996, art. 3º.
## 2
@st|ICMS por substituição: as quatro contas
Uma empresa paga por toda a cadeia. Decore a ordem: próprio, base com margem, total, diferença.
**Fábrica de refrigerante**: preço de R$ 100, margem (MVA) de 40%, alíquota de 20%.
1. Próprio: 100 × 20% = 20.
2. Base com margem: 100 × 1,40 = 140.
3. Total: 140 × 20% = 28.
4. Retido por substituição: 28 − 20 = **8**.
**Compare com a cadeia sem substituição**, em que cada um paga a sua parte:
| Etapa | Vende por | Débito | Crédito | Paga
| Fábrica | 100 | 20 | 0 | 20
| Distribuidora | 120 | 24 | 20 | 4
| Mercado | 140 | 28 | 24 | 4
| Total | Tudo | 72 | 44 | **28**
O total é o mesmo: 28. A substituição só junta tudo na fábrica.
| Tipo | O que se paga | Exemplo
| Para trás (diferimento) | Etapas que já passaram | Laticínio paga pelo leite do produtor
| Concomitante | A etapa do momento | Indústria paga pelo caminhoneiro autônomo
| Para frente | Etapas que virão | Refrigerante, cerveja, cigarro
! Preço final menor que o presumido: devolve a diferença. O fato não ocorreu: devolve tudo, de forma imediata e preferencial.
= Próprio, margem, total, diferença.
§ Constituição, art. 150, § 7º; Tema 201 do STF.
## 5
@difer|Diferimento não é isenção
**Isenção** dispensa de pagar. **Diferimento** só passa a conta para a etapa seguinte.
ex: dez produtores vendem leite ao laticínio por R$ 1.000 no total, com ICMS de 12%.
| Regra | Produtor paga | Laticínio paga | Total ao DF
| Sem diferimento | 120 | O seu, menos 120 de crédito | Igual
| Com diferimento | 0 | O seu, sem esse crédito | Igual
**Por que existe?** Fiscalizar um laticínio é mais fácil que fiscalizar dez sítios.
1. O produtor vende e não recolhe.
2. O laticínio vira responsável pelo imposto que ficou para trás.
3. Na venda do queijo, paga tudo junto.
! Por não ser dispensa de imposto, o diferimento não é benefício fiscal em si, segundo o STF, desde que não reduza a carga final.
= Isentar é perdoar antes. Diferir é deixar para depois.
## 3
@dentro|O ICMS que está dentro do próprio preço
A alíquota se aplica sobre o preço final, que já contém o imposto.
**Mercadoria de R$ 80 sem imposto, a 20%:**
1. O imposto será 20% do preço. O vendedor fica com 80%.
2. Se R$ 80 são 80% do preço, o preço é 80 ÷ 0,80 = **R$ 100**.
3. ICMS: 100 × 20% = **R$ 20**.
4. Prova: 100 − 20 = 80.
Se você fizer 80 × 20% = 16 e vender por 96, o fisco cobra 20% de 96 = 19,20. Sobram 76,80, e não 80.
| Alíquota | Divida por | R$ 80 vira | ICMS
| 20% | 0,80 | 100,00 | 20,00
| 12% | 0,88 | 90,91 | 10,91
| 7% | 0,93 | 86,02 | 6,02
! O STF aceita o cálculo por dentro. O item que o chama de inconstitucional por “bitributação” está errado.
= Achar o preço: divide. Achar o imposto do preço pronto: multiplica.
? Produto de R$ 1.200 sem ICMS, alíquota de 20%. Preço e imposto? => 1.200 ÷ 0,80 = 1.500; ICMS de 300.
@desc|Desconto na nota e desconto por pagar cedo
Procure a palavra “se”.
| Oferta de R$ 1.000 | Tem condição? | Base | ICMS a 20%
| “10% de desconto hoje”, na nota | Não | 900 | 180
| “5% se pagar até o dia 10” | Sim | 1.000 | 200
**Por quê?** No primeiro caso o valor da operação já é 900. No segundo, no momento da saída, a operação é de 1.000: o desconto depende do futuro.
ex: o cliente paga no dia 8 e desembolsa R$ 950. O ICMS continua R$ 200, porque o fato gerador já tinha ocorrido.
! Bonificação (leve 12, pague 10) funciona como desconto incondicional: as duas unidades grátis ficam fora da base, salvo na substituição tributária.
= Tem “se”, fica na base.
§ LC 87/1996, art. 13; Súmula 457 do STJ.
@ipi|As três perguntas do IPI
O IPI só fica fora da base do ICMS se as três respostas forem “sim”:
1. Os dois lados são contribuintes do ICMS?
2. O comprador vai revender ou industrializar?
3. Incidem os dois impostos na operação?
**Televisor de R$ 2.000 com IPI de R$ 200, alíquota de 20%**
| Comprador | 1 | 2 | 3 | Base | ICMS
| Loja que revende | Sim | Sim | Sim | 2.000 | 400
| Consumidor | Não | Não | Sim | 2.200 | 440
| Loja, para pôr na recepção | Sim | Não | Sim | 2.200 | 440
! Basta uma resposta “não” para o IPI entrar.
= Segue circulando: fora. Parou em quem usa: dentro.
§ Constituição, art. 155, § 2º, XI.
@difal|DIFAL: dividir o ICMS com o estado do comprador
Sem o DIFAL, quem compra pela internet de São Paulo deixaria todo o ICMS lá. O diferencial de alíquotas entrega ao estado do consumidor a parte que falta até a alíquota interna dele.
**Celular de R$ 1.000, de São Paulo para Brasília**
1. Alíquota interestadual: 7%. São Paulo recebe R$ 70.
2. Alíquota interna do DF: 20%.
3. DIFAL: 20% − 7% = 13%. O DF recebe **R$ 130**.
4. Total: R$ 200, o mesmo de uma compra em loja de Brasília.
**Quem recolhe?** Depende só de quem compra:
| Comprador final | Quem recolhe ao DF
| Você, pessoa física (não contribuinte) | A loja de São Paulo
| Supermercado de Brasília que compra balcão para uso (contribuinte) | O supermercado
! Se a loja de Brasília compra para **revender**, não há DIFAL: ela paga o ICMS normal quando vender.
! Na cobrança real a base inclui o próprio imposto, então o valor pode ser um pouco maior. Na prova, sem outra indicação, faça a diferença simples.
= Comprador é contribuinte: ele paga. Não é: paga quem vendeu.
§ Constituição, art. 155, § 2º, VII e VIII; LC 190/2022.
@inter|4%, 7% ou 12%: como escolher
Pergunte nesta ordem:
1. O produto é importado, ou tem mais de 40% de conteúdo importado? **4%**.
2. Sai do Sul ou do Sudeste (menos o Espírito Santo) para o Norte, Nordeste, Centro-Oeste ou Espírito Santo? **7%**.
3. Qualquer outro caso: **12%**.
| De | Para | Alíquota | ICMS de R$ 1.000
| São Paulo | DF | 7% | 70
| DF | São Paulo | 12% | 120
| DF | Goiás | 12% | 120
| Espírito Santo | DF | 12% | 120
| Santa Catarina, eletrônico importado | DF | 4% | 40
**Por que 7%?** Para deixar mais imposto com as regiões menos industrializadas. O DF, que compra muito do Sudeste, ganha na diferença: 20% − 7%.
! Do DF nunca sai 7%. O DF está no Centro-Oeste: tudo o que sai é 12%, ou 4% se importado.
= Importado, 4. Do Sul e Sudeste rico para cá, 7. O resto, 12.
§ Resoluções do Senado 22/1989 e 13/2012.
## 4
@ativo|Forno, máquina, caminhão: crédito em 48 meses
O bem do ativo permanente dura anos, por isso o crédito também é espalhado.
**Forno com R$ 4.800 de ICMS**
1. 4.800 ÷ 48 = R$ 100 por mês.
2. Veja quanto das vendas do mês foi tributado (exportação conta).
3. Multiplique.
| Vendas do mês | Conta | Crédito
| 100% tributadas | 100 × 100% | 100
| 70% tributadas, 30% isentas | 100 × 70% | 70
| 40% tributadas, 40% exportadas, 20% isentas | 100 × 80% | 80
O que não foi usado em um mês, por causa das isentas, **se perde**. Vendeu o forno antes dos 48 meses, o crédito para ali.
ex: vendido depois de 30 meses, faltavam 18 parcelas: 18 × 100 = R$ 1.800 deixam de ser aproveitados.
! Não divida por 60. O prazo de 5 anos é o da perda do direito ao crédito, e não o do parcelamento.
= 48 fatias, cada uma do tamanho da venda tributada.
§ LC 87/1996, art. 20, § 5º.
@estorno|Venda isenta apaga o crédito da compra
O ICMS é uma conta corrente: a compra gera crédito e a venda gera débito. Se a venda não gera débito por isenção, o crédito perde a razão de existir.
**Compra com R$ 50 de ICMS**
| Venda | Débito | Crédito que fica | Resultado
| Tributada, ICMS de R$ 80 | 80 | 50 | Paga 30
| Isenta | 0 | 0 (estorna 50) | Paga 0
| Exportada | 0 | 50 | Sobra 50 de crédito
| Base reduzida em 40%: débito de 48 | 48 | 30 (estorna 20) | Paga 18
**E o contrário?** Se a compra foi isenta e a venda é tributada, também não há crédito: a venda paga o ICMS cheio. Por isso a isenção no meio da cadeia pode sair cara.
ex: atacadista compra isento e vende com ICMS de R$ 80: paga R$ 80 inteiros.
! A lei pode mandar manter o crédito. O item que diz “em nenhuma hipótese” está errado.
= Isentou a saída, devolveu o crédito.
§ Constituição, art. 155, § 2º, II.
## 5
@confaz|CONFAZ: quantos votos para dar e para tirar
Um desconto de ICMS em um estado tira empresas do outro. Por isso todos decidem juntos no CONFAZ, o conselho dos secretários de Fazenda.
| Para | Votos | Exemplo com 25 presentes
| Conceder benefício | Todos os presentes | 25. Um voto contra derruba
| Revogar benefício | 4/5 dos presentes | 20
**Passos até o benefício valer no DF**
1. Reunião com a maioria dos entes presente.
2. Aprovação unânime dos presentes.
3. Ratificação em 15 dias. Quem se cala, aceita, até quem faltou.
4. O DF aprova a própria norma. O convênio só autoriza.
ex: o DF cria por lei, sem convênio, isenção para móveis feitos aqui. O STF derruba, por ofensa à regra do convênio.
! A unanimidade é dos **presentes**, não dos 27.
= Dar: todos. Tirar: quatro quintos.
§ LC 24/1975, arts. 2º e 4º.
## 6
@saida|Saiu da loja, nasceu o ICMS
Quatro datas podem aparecer na questão. Só uma interessa.
| Data | Fato | Vale?
| 28/12 | Pedido e nota emitida | Não
| 31/12 | Caminhão sai | **Sim**
| 2/1 | Cliente recebe | Não
| 30/1 | Cliente paga | Não
ex: venda de R$ 5.000. Alíquota de 18% até 31/12 e de 20% a partir de 1º/1. ICMS: 5.000 × 18% = R$ 900.
**E se o cliente nunca pagar?** O ICMS é devido do mesmo jeito. O calote é problema entre comprador e vendedor.
! Se a mercadoria sai de um armazém de terceiro direto para o comprador, a venda também gera o imposto, ainda que ela nunca tenha passado pela loja.
= Data que manda: a da saída.
§ LC 87/1996, art. 12, I.
@resta|Restaurante: ICMS sobre a conta inteira
A refeição mistura mercadoria (comida) e serviço (garçom, mesa, cozinha). A lista do ISS não traz restaurante. Então vai tudo para o ICMS.
1. O serviço está na lista do ISS? Fornecimento de alimentação em bar e restaurante, não.
2. Fora da lista: ICMS sobre o valor total.
| Caso | Imposto | Base
| Almoço no restaurante, conta de R$ 100 | ICMS | 100
| Festa com bufê: organização | ISS | O serviço
| Mesma festa: comida e bebida | ICMS | Os alimentos, por ressalva da lista
ex: conta de R$ 100, sendo R$ 60 de comida e R$ 40 de atendimento: ICMS sobre R$ 100, e não sobre R$ 60.
! A gorjeta costuma ter regra própria de exclusão na lei local. Siga o que o enunciado disser.
= Restaurante não divide a conta: tudo ICMS.
§ LC 87/1996, art. 2º, I; Súmula 163 do STJ.
@localimp|Importação: o ICMS é do estado de quem comprou
O porto não define o dono do imposto. Pergunte: **quem é o destinatário jurídico**, isto é, quem de fato fez a compra?
| Caso | ICMS vai para
| Empresa de Brasília importa pelo porto de Santos para sua loja | DF
| Empresa de Brasília contrata trading paulista só para trazer a carga (por conta e ordem) | DF: a trading é prestadora
| Trading paulista compra em nome próprio e depois vende a Brasília | São Paulo na importação; depois, venda interestadual
ex: carga de R$ 100.000 desembarca em Santos e vai de caminhão ao DF. ICMS de R$ 20.000 ao DF. São Paulo não recebe nada, embora o navio tenha parado lá.
! A Lei Kandir fala em destino físico. O STF (Tema 520) usa o destinatário jurídico. Veja se o item pede a lei ou o Supremo.
= Porto é caminho. O imposto é de quem comprou.
§ Constituição, art. 155, § 2º, IX, “a”; Tema 520 do STF.
@energia|Luz e telefone não podem pagar mais que a regra geral
O ICMS **pode** ser seletivo: menor para o essencial, maior para o supérfluo. O estado não é obrigado a adotar isso. Mas, se adota, precisa ser coerente.
1. O DF cobra alíquotas diferentes conforme o produto? Sim: adotou a seletividade.
2. Energia e telecomunicação são essenciais? Sim.
3. Então não podem pagar mais que a alíquota geral.
| Conta de luz de R$ 500 | ICMS
| Alíquota de 25% (inconstitucional) | 125
| Alíquota geral de 20% | 100
ex: antes da decisão, vários estados cobravam 25% ou mais da luz. O STF mandou baixar ao nível geral.
! No ICMS a seletividade é facultativa. No IPI é obrigatória. A banca troca as duas.
= Essencial nunca acima do geral.
§ Tema 745 do STF; LC 194/2022.
`);
  P("LT.riss", `
@lista|Está na lista? Paga, mesmo que seja bico da empresa
O ISS olha o serviço, não a empresa. Se o serviço está na lista da LC 116 e foi prestado, há imposto.
1. O serviço está na lista? Se não está, não há ISS.
2. Foi prestado a outra pessoa? Se foi, nasceu o imposto.
3. É a atividade principal? **Não importa.**
4. Tem alvará, contrato válido, recebeu o dinheiro? **Também não importa.**
| Caso | ISS?
| Loja de móveis conserta uma cadeira por R$ 200 | Sim: 5% = R$ 10
| Encanador sem alvará | Sim
| Dentista atendeu e levou calote | Sim: o imposto é pelo serviço, não pelo recebimento
| Serviço que não está na lista | Não
! O nome no contrato não muda nada. Chamar de “apoio administrativo” uma vigilância não tira o ISS da vigilância.
= Está na lista e foi feito: paga.
§ LC 116/2003, art. 1º; Decreto 25.508/2005, art. 1º.
@export|Exportar serviço: olhe onde aparece o resultado
Só é exportação, sem ISS, quando o **resultado** aparece fora do Brasil. Não basta o dinheiro vir de fora.
1. Onde está a utilidade do serviço?
2. Fora do Brasil: exportação, sem ISS.
3. Aqui: há ISS, ainda que o cliente more em outro país.
| Serviço feito no DF | Quem paga | Onde está o resultado | ISS?
| Sistema usado só em Lisboa | Cliente português | Portugal | Não
| Limpeza do escritório em Brasília | Matriz americana | Brasília | Sim
| Conserto de turbina que volta a voar no exterior | Empresa estrangeira | Discutido: o STJ já viu o resultado aqui, no conserto | Leia o comando
ex: limpeza de R$ 2.000 paga em dólar pela matriz: ISS de 5% = R$ 100.
! O caminho inverso paga: serviço **vindo** do exterior tem ISS, recolhido por quem contratou aqui.
= Siga o resultado, não o dinheiro.
§ LC 116/2003, art. 2º, I e parágrafo único.
@emprego|Salário não paga ISS
O ISS é de quem presta serviço por conta própria. Quem trabalha com subordinação não vende serviço: recebe salário.
| Quem trabalha | ISS?
| Contador empregado da firma | Não
| O mesmo contador, atendendo clientes à noite | Sim, por esses clientes
| Trabalhador avulso do porto | Não
| Diretor e membro de conselho | Não
| Sócio-gerente e gerente-delegado | Não
ex: Ana ganha R$ 8.000 de salário e R$ 2.000 de clientes particulares. O salário fica fora. Pelos clientes, ela é autônoma: paga o ISS fixo anual ou conforme a lei.
Também ficam fora os **juros** de empréstimo e os rendimentos de aplicação. A **tarifa** do banco paga ISS.
! Banco cobra R$ 100 de juros e R$ 30 de tarifa: ISS só sobre os R$ 30.
= Chefe e salário: sem ISS. Cliente e preço: com ISS.
§ LC 116/2003, art. 2º, II e III.
## 2
@local|Para qual cidade vai o ISS
**Regra**: cidade do estabelecimento de quem presta. **Exceção**: lista do art. 3º, em que vale o lugar onde o serviço é feito.
1. O serviço está nas exceções (obra, limpeza, vigilância, jardinagem, evento, estacionamento, mão de obra)? Vai para o lugar da execução.
2. Não está? Vai para a sede de quem presta.
3. Não há estabelecimento? Domicílio do prestador.
| Serviço de R$ 10.000 | Prestador | Feito em | ISS de
| Contabilidade | Brasília | Cliente em Goiânia | DF
| Limpeza de prédio | Goiânia | Brasília | DF
| Prédio em Águas Claras | Construtora de Goiânia | DF | DF
| Consultoria | Goiânia | Cliente no DF | Goiânia
**Por que a exceção?** Esses serviços exigem presença física e usam a estrutura da cidade.
! Plano de saúde, cartão e leasing: a lei tentou levar ao domicílio do cliente, e o STF derrubou em 2023. Vale a regra geral.
= Trabalho de escritório segue a sede. Trabalho de mão na massa segue o local.
§ LC 116/2003, art. 3º; ADPF 499.
@estab|Uma sala com equipe já é estabelecimento
Muita empresa diz ter sede em uma cidade de imposto baixo, mas trabalha em outra. A lei olha a realidade.
Há estabelecimento quando existe um lugar em que se presta serviço, com estrutura mínima. Sinais:
- pessoas e equipamentos no local;
- telefone, conta de luz ou endereço em propaganda;
- atendimento a clientes ali, ainda que por alguns meses.
Não importam o nome (filial, posto, escritório de apoio), nem o registro.
ex: empresa mineira monta sala em Taguatinga com seis técnicos por seis meses e fatura R$ 100.000. Ela alega sede em Minas. O ISS de 5% (R$ 5.000) é do DF.
| Situação | Estabelecimento no DF?
| Sala com equipe por seis meses | Sim
| Consultor que vem fazer uma reunião | Não
| Caixa postal em cidade de ISS baixo | Não: endereço de fachada
! “Temporário” não afasta. A lei diz permanente **ou temporário**.
= Onde há gente e estrutura, há estabelecimento.
§ LC 116/2003, art. 4º.
## 3
@retencao|Retenção: o cliente desconta e entrega ao DF
O contribuinte é quem presta. Mas, em muitos casos, quem paga ao governo é o cliente (tomador), que já desconta do preço.
**Limpeza de R$ 1.000, alíquota de 5%**
1. ISS: 1.000 × 5% = R$ 50.
2. O hospital paga à empresa de limpeza: 1.000 − 50 = **R$ 950**.
3. O hospital recolhe os **R$ 50** ao DF.
4. O custo do hospital continua R$ 1.000.
| Quem | Papel | Fica com
| Empresa de limpeza | Contribuinte | 950
| Hospital | Substituto | Paga 1.000 no total
| DF | Credor | 50
No DF, os substitutos são grandes contratantes indicados no regulamento: bancos, hospitais, condomínios, construtoras, comércio de grande porte. Para os privados, a regra só começa após ato do Secretário. Órgão público retém sem esperar esse ato.
! A pequena padaria que contrata um pintor não retém, em regra.
= Tomador desconta, tomador recolhe.
§ Decreto 25.508/2005, art. 8º.
@dispensa|Quem não sofre a retenção
Há prestadores cujo imposto já é pago de outro jeito. Se o cliente retivesse, pagariam duas vezes ou no valor errado.
| Prestador | Como paga | Por que não reter
| Autônomo inscrito no Cadastro do DF | Valor fixo por ano | Já pagou o ano
| Sociedade uniprofissional inscrita | Valor fixo por profissional | Idem
| Banco com plano de contas do Banco Central | Por declaração própria | Controle específico
ex: condomínio paga R$ 500 a eletricista inscrito. Paga os R$ 500 inteiros. Se o eletricista não prova a inscrição, a proteção some e o condomínio retém.
1. O prestador mostrou a inscrição?
2. Está em uma das três linhas?
3. Dois “sim”: não retém.
! O detalhe cobrado é a palavra **inscrito**. Autônomo sem inscrição não entra na dispensa.
= Quem paga fixo não sofre desconto.
§ Decreto 25.508/2005, art. 8º, § 1º.
@imuneresp|Igreja imune pode ter de reter
Imunidade protege o que é **da** igreja. O ISS retido é imposto **de outra pessoa**, o prestador. A igreja só entrega ao DF um dinheiro que não é dela.
**Reforma do templo por R$ 20.000, alíquota de 2%**
1. Quem é o contribuinte? A construtora.
2. ISS: 20.000 × 2% = R$ 400.
3. A igreja paga R$ 19.600 à construtora e R$ 400 ao DF.
4. Custo total: R$ 20.000. A imunidade não foi ferida.
| Imposto | A igreja paga?
| IPTU do templo | Não: imune
| ISS da obra, como responsável | Recolhe, com dinheiro descontado do prestador
ex: se ela esquece de descontar, responde com o próprio dinheiro pelos R$ 400.
! “Por ser imune, está dispensada da retenção” é o erro clássico.
= Imune ao seu imposto, não ao imposto dos outros.
§ Decreto 25.508/2005, art. 9º; CTN, art. 9º, § 1º.
@suplet|O cliente reteve e não pagou: quem responde?
Separe dois casos:
| O tomador | O DF cobra de | Motivo
| Não reteve, ou reteve a menos | Tomador e, de forma supletiva, prestador pela diferença | O prestador recebeu dinheiro a mais
| Reteve e não repassou | Só o tomador | O prestador já pagou, pelo desconto
**Conta**, serviço de R$ 1.000 e ISS de R$ 50:
1. Clínica recebeu R$ 1.000 inteiros: ela pode ser cobrada pelos R$ 50.
2. Clínica recebeu R$ 950: já suportou o imposto. O DF cobra os R$ 50 do hospital.
ex: hospital reteve só R$ 20. O prestador ainda pode responder por R$ 30.
“Supletiva” quer dizer que vem completar, em segundo lugar.
! Quem retém e fica com o dinheiro pode responder também por crime tributário.
= Descontou de mim? Não me cobre de novo.
§ Decreto 25.508/2005; LC 116/2003, art. 6º.
## 4
@aliq|2%, 3% ou 5%: como achar no DF
1. O serviço está na lista dos 2%? Use 2%.
2. É hospedagem nos códigos indicados? Use 3%.
3. Não achou? **5%**. É a regra para todos os demais.
| Serviço de R$ 1.000 | Alíquota | ISS
| Obra, escola, clínica, academia, corretagem de imóvel | 2% | 20
| Hotel nos códigos indicados | 3% | 30
| Publicidade, vigilância, consultoria | 5% | 50
**Limites nacionais**: mínimo de 2% e máximo de 5%. O DF não pode cobrar 6%, nem baixar para 1% por meio de desconto.
**A base** é o preço cheio, sem tirar despesas.
ex: consultoria de R$ 10.000 com R$ 2.000 de passagens no preço: 10.000 × 5% = R$ 500, e não 5% de 8.000.
! Na obra, só saem da base os materiais produzidos pelo construtor **fora** do canteiro. Obra de 100 mil com 30 mil de vigas próprias: 70.000 × 2% = R$ 1.400. Cimento comprado na loja não sai.
= Na dúvida, 5%.
§ Decreto 25.508/2005, art. 38; LC 116/2003, arts. 8º e 8º-A.
@fixo|Autônomo e sociedade de profissionais: valor fixo
Quem trabalha pessoalmente não paga percentual. Paga um valor por ano, ganhe muito ou pouco.
| Quem | Como paga | Valor de 2025
| Autônomo de nível superior | Um valor por ano | R$ 3.308,27
| Sociedade uniprofissional | Um valor por profissional habilitado | R$ 4.962,40 cada
**Três dentistas sócios, faturamento de R$ 900.000**
1. Pelo fixo: 3 × 4.962,40 = **R$ 14.887,20**.
2. Se perdessem o regime, a 2%: 900.000 × 2% = **R$ 18.000**.
**Requisitos da sociedade**: mesma profissão, todos habilitados, trabalho pessoal, mais de um sócio.
ex: médico com sócio administrador: profissões diferentes, perde o regime. Sócio que só investe ou sócio empresa: também perde.
! O STF proíbe a cidade de criar obstáculos à sociedade de profissionais além dos da lei nacional.
! Os valores mudam todo ano. Decore a lógica, não o número.
= Trabalho pessoal, valor fixo por cabeça.
§ Decreto-Lei 406/1968, art. 9º, §§ 1º e 3º.
@arbit|Arbitramento é reação. Estimativa é prevenção
| | Arbitramento | Estimativa
| Quando | Depois que algo falhou | Antes, por prevenção
| Motivo | Livros ausentes, falsos ou sem fé | Atividade difícil de controlar
| Como | Auto de infração, com defesa | Valor fixado para um período
| É punição? | Não, mas vem com autuação | Não
**Arbitramento, passo a passo**: academia sem escrituração.
1. O fiscal pede os livros. Não existem.
2. Ele acha a base por comparação: academias iguais faturam R$ 50.000 por mês.
3. ISS a 2%: 50.000 × 2% = R$ 1.000 por mês, mais multa pela falta.
4. A academia pode provar que faturou menos.
ex: estimativa: parque de diversões fica 30 dias na cidade. O DF fixa R$ 800 antes de abrir.
! Arbitra-se a **base**, não o imposto direto.
! Atraso no pagamento, sozinho, não permite arbitrar: é preciso que os registros não mereçam fé.
= Sem livro confiável, arbitra. Difícil de vigiar, estima.
§ CTN, art. 148.
`);
})();
