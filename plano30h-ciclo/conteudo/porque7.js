/* Resposta direta, conceitos e exemplo de cada questão de Contabilidade Geral. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("CG.bp", `
~circ | Circulante | o que se realiza em até 12 meses do balanço, ou no ciclo operacional, se ele for maior | aplicação que vence em 10 meses
~ciclo | Ciclo operacional | tempo entre comprar, produzir, vender e receber | navio: 24 meses
~relac | Empréstimo a diretor ou sócio | se não for negócio usual, vai para o longo prazo, com qualquer vencimento | R$ 30 mil em 90 dias
~uso | O uso define a conta | para vender: estoque. Para usar: imobilizado. Para render ou valorizar: investimento | o mesmo prédio em três empresas
~prov | Provisão | obrigação presente, saída provável e valor estimável, os três juntos | processo que deve ser perdido
~possi | Possível e remota | possível só vai para a nota explicativa; remota, em regra, nada | “pode ser que percamos”
~rleg | Reserva legal | 5% do lucro líquido, até o teto de 20% do capital social | lucro de R$ 200 mil: R$ 10 mil
~tesou | Ações em tesouraria | ações que a empresa recomprou; diminuem o patrimônio líquido | recompra de R$ 20 mil
~vrl | Valor realizável líquido | preço de venda menos gastos para concluir e vender; o estoque fica no menor entre ele e o custo | 85 − 10 = 75
~agio | Ágio de ações | valor pago acima do nominal; vai para reserva de capital, e não para o lucro | ação de R$ 1 vendida a R$ 3
~adia | Adiantamento de cliente | dinheiro recebido antes da entrega; é passivo | mesa sob encomenda
~equi | Equivalência patrimonial | a investidora reconhece sua parte no lucro da investida; o dividendo depois reduz o investimento | 30% de R$ 100 mil
~recu | Valor recuperável | o maior entre o valor em uso e o de venda líquido; se for menor que o contábil, há perda | 100 contra 90: perda de 10
~foto | Balanço é foto | mostra um dia; resultado e fluxo de caixa mostram um período | caixa de R$ 20 mil em 31/12
~retif | Conta retificadora | tem saldo contrário ao do grupo e reduz o valor | máquina de 100 menos depreciação de 30
~desct | Duplicata descontada | é empréstimo com a duplicata em garantia; ela continua no ativo | risco do calote segue com a empresa
aut1/1 relac,circ | Errado: empréstimo não usual a diretor vai para o longo prazo, mesmo vencendo em 90 dias. | =
aut1/2 uso | Certo: o que decide é o uso que a empresa dá ao imóvel. | =
aut1/3 prov,possi | Errado: possível só aparece em nota; para a provisão é preciso ser provável. | =
aut1/4 rleg | Certo: 5% do lucro dariam 10, mas só cabem 5 até o teto de 100. | =
aut1/5 tesou | Errado: ela diminui o patrimônio líquido, e não é ativo. | =
aut1/6 vrl | Certo: 85 − 10 = 75, menor que o custo de 80. | =
aut1/7 agio | Errado: é dinheiro de sócio e vai para reserva de capital. | =
aut1b/1 adia | Certo: a empresa recebeu, mas ainda deve a mercadoria. | =
aut1b/2 equi | Errado: a receita já foi reconhecida com o lucro da investida; o dividendo só baixa o investimento. | =
aut1b/3 recu | Errado: o recuperável é o maior, 90; a perda é de R$ 10 mil. | =
mais1/1 foto | Certo: ele mostra a posição de um único dia. | =
mais1/2 circ | Certo: 10 meses cabem no prazo de 12. | =
mais1/3 ciclo,circ | Errado: o ciclo é de 24 meses, e 18 cabem nele; fica no circulante. | O estaleiro leva 24 meses entre comprar o aço e receber. O navio que fica pronto em 18 meses é estoque dentro do ciclo: circulante.
mais1/4 retif | Certo: para reduzir uma conta devedora, o saldo precisa ser credor. | =
mais1/5 desct | Errado: o risco do calote continua com a empresa, então nada sai do ativo. | =
mais1/6 prov | Certo: são os três requisitos, e todos precisam existir. | =
mais1/7 rleg | Errado: a base é o lucro líquido, e o teto é 20% do capital social. | =
mais1/8 equi | Certo: 40% de R$ 50 mil são R$ 20 mil. | =
mais1/9 uso | Errado: sem uso e à espera de valorização, é propriedade para investimento. | =
mais1/10 recu | Certo: o maior entre 70 e 75 é 75; 90 − 75 = 15. | =
`);
  W("CG.dre", `
~rliq | Receita líquida | bruta menos devoluções, descontos incondicionais e tributos sobre vendas | 1.000 − 320 = 680
~dfin | Desconto financeiro | depende de pagar antes; é despesa financeira de quem dá | 5% por antecipar
~extra | Item extraordinário | a norma proíbe essa categoria; a perda vai em outras despesas | incêndio
~parti | Participações | na ordem: debêntures, empregados, administradores e partes beneficiárias; cada uma sobre o que sobrou | 1.000: 100, depois 90
~preju | Prejuízo acumulado | reduz a base das participações e é coberto no patrimônio líquido, sem voltar à DRE | 1.100 menos 100
~rcont | Reserva para contingências | parte do lucro guardada para perda futura provável; fica no patrimônio líquido | geada que pode vir
~provi | Provisão | obrigação que já existe; é passivo e despesa | processo já perdido
~divob | Dividendo obrigatório | estatuto omisso: 50% do lucro ajustado; 25% é o mínimo se a regra for incluída depois | 170: 85
~frete | Fretes | na compra, entra no custo; na entrega ao cliente, é despesa de venda | sofá: 100 no estoque, 80 em despesa
~limre | Limite das reservas | reservas de lucros não passam do capital, sem contar contingências, incentivos fiscais e lucros a realizar | capital de 500 e reservas de 440
~cpc51 | Categorias do CPC 51 | desde 2027 a DRE separa operacional, investimento e financiamento; a equivalência de coligada vai em investimento | depois do resultado operacional
~abran | Outros resultados abrangentes | mudanças do patrimônio que ainda não passam pelo lucro | título que subiu R$ 5 mil
~custo | Custo e despesa | gasto da fábrica é custo do produto; da venda e da administração, despesa | operário e vendedor
~imobi | Venda de imobilizado | o ganho vai em outras receitas, e não na receita bruta | caminhão de 40 por 55: 15
aut2/1 rliq | Certo: 1.000 − 50 − 30 − 240 = 680. | =
aut2/2 dfin,rliq | Errado: depende de pagar antes, então é despesa financeira. | =
aut2/3 extra | Errado: a categoria “extraordinário” é proibida. | =
aut2/4 parti | Certo: 10% de 1.000 são 100; depois, 10% de 900 são 90. | =
aut2/5 preju | Errado: ele já foi resultado em outro ano; agora só é coberto no patrimônio líquido. | =
aut2/6 rcont | Certo: guarda-se lucro para uma perda que ainda pode vir. | =
aut2/7 divob | Errado: com estatuto omisso, são 50%. | =
aut2/8 frete | Certo: um traz a mercadoria até a loja; o outro acontece por causa da venda. | =
aut2/9 limre | Errado: a de contingências fica fora desse limite. | =
aut2/10 cpc51 | Certo: ela rende por conta própria, fora da atividade principal. | =
mais1/1 rliq | Certo: 500 − 20 − 80 = 400. | A loja vendeu R$ 500 mil. Voltaram R$ 20 mil e R$ 80 mil foram tributos da venda. Ficam R$ 400 mil de receita líquida.
mais1/2 parti | Errado: empregados vêm antes dos administradores. | =
mais1/3 divob | Certo: a lei manda pagar metade quando o estatuto nada diz. | =
mais1/4 provi,rcont | Errado: o texto descreve a reserva; a provisão é passivo e despesa. | =
mais1/5 abran | Certo: o patrimônio muda, mas o lucro não. | =
mais1/6 custo | Certo: vale o local do trabalho, fábrica ou vendas. | =
mais1/7 imobi | Errado: vender veículo não é a atividade da empresa. | =
mais1/8 limre | Certo: é o limite da lei, com essas três fora da conta. | =
`);
  W("CG.escr", `
~deb | Quem aumenta por débito | ativo e despesa | caixa recebe R$ 100: débito
~cre | Quem aumenta por crédito | passivo, patrimônio líquido e receita | nova dívida: crédito
~form | Fórmulas do lançamento | 1ª: um e um. 2ª: um débito e vários créditos. 3ª: vários débitos e um crédito. 4ª: vários e vários | compra parte à vista e parte a prazo: 2ª
~balan | Balancete | só prova que débitos e créditos somam igual | luz lançada em água passa sem aviso
~diari | Diário | registra por data; é obrigatório | tudo o que houve em 10/1
~razao | Razão | reúne os lançamentos por conta | tudo o que houve em Caixa
~retif | Conta retificadora | tem saldo contrário ao do grupo | depreciação acumulada: credora
~estor | Estorno | lançamento inverso que anula o errado por inteiro | compra lançada duas vezes
~compl | Complementação | acerta só a diferença de valor | 900 no lugar de 500: tira 400
~encer | Encerramento | receitas e despesas são zeradas; sobram as contas patrimoniais | receita de 80: débito de 80
~resum | Diário resumido | totais de até 30 dias, com livros auxiliares detalhados | loja com 900 vendas por dia
~intri | Formalidade intrínseca | trata do conteúdo: idioma, moeda, ordem, sem rasuras | valor em euros
~extri | Formalidade extrínseca | trata do livro: numeração, termos, autenticação | página 7 rasgada
~cmps | Contas de compensação | controlam atos sem mudar o patrimônio | aval de R$ 50 mil
aut3/1 form | Certo: um débito em estoque e dois créditos, caixa e fornecedores. | =
aut3/2 balan | Errado: conta trocada ou fato esquecido não aparece nele. | =
aut3/3 diari,razao | Errado: essa é a descrição do Diário. | =
aut3/4 retif | Certo: ela reduz um bem, que tem saldo devedor. | =
aut3/5 estor,compl | Errado: o lançamento sobrou inteiro, então se anula com estorno. | =
aut3/6 encer | Certo: as contas de resultado foram zeradas. | =
aut3/7 deb,cre | Errado: está invertido; a dívida cai por débito e o caixa, por crédito. | A loja paga R$ 800 ao fornecedor. A dívida diminui: débito em Fornecedores, 800. O dinheiro sai: crédito em Caixa, 800.
aut3/8 resum | Certo: o detalhe precisa estar em livro auxiliar. | =
aut3/9 extri,intri | Errado: termo de abertura é parte externa do livro. | =
mais2/1 deb,cre | Certo: as duas aumentam por débito. | O caixa recebe R$ 100: débito em caixa. A empresa gasta R$ 30 de luz: débito em despesa. Por isso o saldo das duas é devedor.
mais2/2 deb,cre | Errado: Clientes é ativo e aumenta por débito; o crédito é na receita. | Venda a prazo de R$ 500. Débito em Clientes, R$ 500, porque nasceu um direito. Crédito em Receita de Vendas, R$ 500.
mais2/3 razao,diari | Certo: um organiza por conta e o outro, por data. | =
mais2/4 intri,extri | Certo: são regras sobre o conteúdo do livro. | =
mais2/5 estor,compl | Errado: o estorno anula tudo; ajustar a diferença é complementação. | =
mais2/6 balan | Certo: faltaram um débito e um crédito iguais, e a soma continua batendo. | =
mais2/7 encer | Certo: a receita é credora, e o débito a zera. | =
mais2/8 cmps | Errado: elas só controlam; ativo, passivo e patrimônio líquido não mudam. | A empresa dá aval de R$ 50 mil a um amigo do sócio. Anota em conta de compensação. O balanço continua igual até alguém cobrar.
mais2/9 resum | Certo: o resumo é aceito se o detalhe estiver guardado. | O mercado faz mil vendas por dia e lança só o total do mês no Diário. O livro auxiliar mostra cada uma das 30 mil vendas.
`);
  W("CG.dfc", `
~metod | Direto e indireto | o direto lista recebimentos e pagamentos; o indireto parte do lucro e ajusta. O total é igual | 500 − 380 = 90 + 30 = 120
~depr | Depreciação no indireto | soma-se porque reduziu o lucro sem sair dinheiro; não é entrada | lucro 50 + 10 = 60
~varia | Variação de ativos e passivos | ativo sobe: subtrai. Passivo sobe: soma | clientes +30: tira 30
~oper | Fluxo operacional | o dia a dia: clientes, fornecedores, salários | recebeu R$ 80 mil de vendas
~inve | Fluxo de investimento | compra e venda de bens de longo prazo, pelo dinheiro total | máquina vendida por 90: entrada de 90
~fina | Fluxo de financiamento | dinheiro de sócios e de empréstimos | devolveu R$ 30 mil ao banco
~equic | Equivalente de caixa | aplicação de curtíssimo prazo, conversível e com risco mínimo de variar | CDB de 60 dias; ação, não
~semcx | Operação sem dinheiro | não entra na DFC; explica-se em nota | terreno pago com ações
~recli | Recebido de clientes | saldo inicial + vendas − saldo final | 200 + 1.000 − 250 = 950
~pagfo | Pago a fornecedores | compras + dívida inicial − dívida final; compras = CMV + estoque final − inicial | 650 + 80 − 120 = 610
~juros | Juros pagos | até 2026, a empresa podia escolher, com preferência pelo operacional; desde 2027 vão, em regra, no financiamento | CPC 51
~obrig | Quem deve fazer a DFC | companhias abertas e fechadas com patrimônio de R$ 2 milhões ou mais | fechada de R$ 1,5 milhão: dispensada
aut4/1 metod,depr | Errado: os dois métodos chegam ao mesmo número. | =
aut4/2 varia,depr | Certo: 100 + 20 − 30 + 10 = 100. | =
aut4/3 inve | Errado: entra o dinheiro recebido, R$ 90 mil, e não o lucro. | =
aut4/4 equic | Errado: o preço da ação oscila, e o equivalente precisa de risco mínimo. | =
aut4/5 semcx | Certo: não houve dinheiro, mas o fato é importante e vai para a nota. | =
aut4/6 recli | Certo: 200 + 1.000 − 250 = 950. | =
aut4/7 fina,oper | Errado: tomar e devolver empréstimo é financiamento. | =
aut4/8 juros | Certo: era a preferência da norma, com a alternativa explicada em nota. | =
aut4/9 pagfo | Errado: 650 é a compra; o pagamento foi 80 + 650 − 120 = 610. | =
aut4/10 obrig | Errado: a fechada com patrimônio menor que R$ 2 milhões está dispensada. | =
seec2020/107 oper,inve,fina | Certo: é a finalidade da DFC, com seus três grupos. | =
sefazce2021/95 semcx,oper | Errado: o desconto evita uma saída, mas não traz dinheiro. | =
mais5/1 metod | Certo: começa no lucro e corrige o que não foi dinheiro. | A empresa lucrou 80. Soma 15 de depreciação e tira 10 que os clientes ainda não pagaram. O caixa das operações foi 85.
mais5/2 pagfo | Certo: compras de 420, mais 60, menos 40, dão 440. | A loja comprou 420 no ano. Além disso, a dívida com fornecedores caiu de 60 para 40. Ela pagou os 420 e mais 20: 440.
mais5/3 depr | Errado: soma-se só para desfazer uma redução do lucro, e não por entrar dinheiro. | A empresa lucrou 50, depois de descontar 10 de desgaste da máquina. Ninguém pagou esses 10. O caixa gerado foi 60.
mais5/4 varia | Errado: dever mais ao fornecedor é ter ficado com o dinheiro; soma. | A loja comprou 100 e pagou 75. A dívida subiu 25, e esses 25 continuam no caixa. No método indireto, somam-se 25.
`);
  W("CG.estoq", `
~custe | Custo do estoque | preço, mais frete da compra e tributos não recuperáveis, menos tributos recuperáveis | 1.000 − 180 + 50 = 870
~peps | PEPS | as primeiras a entrar são as primeiras a sair; com preço subindo, o custo da venda é menor | 10 a R$ 5 saem antes das de R$ 7
~media | Média ponderada | cada compra recalcula o custo médio: valor total ÷ quantidade total | (55 + 65) ÷ 10 = 12
~ueps | UEPS | as últimas a entrar saem primeiro; proibido pelo CPC 16 | reduziria o lucro na inflação
~cesp | Custo específico | cada item tem seu custo; para bens únicos | carro usado
~vrle | Valor realizável líquido | preço de venda menos gastos para terminar e vender | 120 − 15 − 10 = 95
~menor | Regra do menor | o estoque fica no menor entre custo e realizável; a diferença é perda | custo 50 e realizável 42
~rever | Reversão da perda | se o preço volta, desfaz-se a perda, no máximo até o custo | volta a 100, e não a 130
~cmvf | CMV | inicial + compras − final | 100 + 500 − 80 = 520
~errof | Erro no estoque final | final a mais: CMV menor e lucro maior; final a menos: o contrário | +10 de estoque: +10 de lucro
~fvend | Frete de entrega | é despesa de venda, fora do estoque | loja para o cliente
~anorm | Perda anormal | vai direto ao resultado, e não ao custo | 100 litros derramados
aut5/1 custe | Certo: 1.000 − 180 + 50 = 870. | =
aut5/2 peps,media | Errado: com preços subindo, o PEPS usa os custos antigos e menores. | Compras a R$ 10 e depois a R$ 12. Venda de uma unidade. PEPS: custo de 10. Média: custo de 11. O PEPS é menor.
aut5/3 ueps | Errado: o método não é aceito, com ou sem nota explicativa. | =
aut5/4 vrle,menor | Certo: 120 − 15 − 10 = 95, e 100 − 95 = 5 de perda. | =
aut5/5 rever | Errado: a reversão para no custo, R$ 100. | O estoque custou 100 e foi baixado para 90. O preço subiu para 130. O estoque volta a 100. Os outros 30 só viram lucro na venda.
aut5/6 cmvf | Certo: 100 + 500 − 80 = 520. | =
aut5/7 errof | Errado: estoque final maior diminui o CMV, e o lucro sobe. | =
aut5/8 media | Certo: 120 divididos por 10 unidades dão 12. | =
aut5/9 fvend,custe | Errado: entregar é despesa de venda; só o frete da compra é custo. | =
seec2020/105 custe | Errado: faltou o frete; o custo é de R$ 224.000. | =
sefazce2021/97 cesp | Certo: cada carro é único e pode ser identificado. | =
sefazce2021/98 media,peps | Errado: só com preços em alta; se caem, acontece o contrário. | =
mais3/1 peps | Errado: 10 × 5 + 2 × 7 = 64. | Saem as 10 antigas, a R$ 5, que somam 50. Faltam 2, e elas saem da compra nova, a R$ 7, que somam 14. Total: 64.
mais3/2 media | Errado: é preciso pesar pela quantidade; 650 ÷ 50 = 13. | Eram 20 unidades a R$ 10 (200) e vieram 30 a R$ 15 (450). São 650 em 50 unidades: R$ 13. Os 12,50 ignoram que há mais unidades caras.
mais3/3 menor | Certo: o estoque não pode valer mais do que se vai recuperar. | =
mais3/4 vrle | Certo: é o que sobra depois de terminar e vender. | A mesa sem verniz será vendida por R$ 200. Faltam R$ 30 de verniz e R$ 10 de comissão. O valor realizável é R$ 160.
mais3/5 errof | Errado: final menor aumenta o CMV, e o lucro cai. | =
mais3/6 anorm | Errado: perda anormal vai direto para o resultado. | =
mais3/7 rever | Certo: desfaz-se no máximo a perda que foi registrada. | =
`);
  W("CG.merc", `
~ccom | Custo no comércio | recupera ICMS, mas não IPI, que fica no custo | 1.100 − 180 = 920
~cind | Custo na indústria | recupera ICMS e IPI | 1.100 − 100 − 180 = 820
~dcom | Desconto comercial | dado na nota, sem condição; reduz receita e custo | nota de 1.000 com 10%: 900
~dfi | Desconto financeiro | por pagar antes; é receita ou despesa financeira | dívida de 1.000 paga por 980
~fcom | Frete na compra | entra no custo do estoque e só vira resultado na venda | 4% da compra
~fven | Frete na venda | é despesa, abaixo do lucro bruto | entrega de R$ 30
~rl | Receita líquida | bruta menos devoluções, descontos incondicionais e tributos | 730
~icms | ICMS a recolher | débito das vendas menos crédito das compras; se der negativo, sobra crédito | 180 − 126 = 54
~pord | ICMS por dentro | já está no preço; o IPI é somado por fora | preço de 1.000 inclui 180
~devo | Devolução de venda | reduz a receita e desfaz o custo e o imposto | receita −100 e estoque +60
~marg | Margem | lucro ÷ preço de venda | 20 ÷ 100 = 20%
~mark | Markup | lucro ÷ custo | 20 ÷ 80 = 25%
~cmvm | CMV | estoque inicial + compras líquidas − estoque final | 30 + 120 − 45 = 105
aut6/1 ccom | Certo: 1.100 pagos menos 180 de ICMS recuperável dão 920. | A loja pagou R$ 1.100. Vai compensar R$ 180 de ICMS. Os R$ 100 de IPI ela não recupera. Custo: R$ 920.
aut6/2 dfi,dcom | Errado: é ganho por pagar antes, ou seja, receita financeira. | =
aut6/3 fven | Errado: ele vem depois do lucro bruto, nas despesas de venda. | =
aut6/4 rl | Certo: 1.000 − 50 − 20 − 200 = 730. | =
aut6/5 icms | Certo: 180 − 126 = 54. | A loja vendeu R$ 1.000 e comprou R$ 700, tudo a 18%. Deve 180 pela venda e tem 126 da compra. Recolhe R$ 54.
aut6/6 devo | Errado: é redução da receita, e não despesa. | =
aut6/7 marg,mark | Certo: 20 ÷ 100 = 20%, e 20 ÷ 80 = 25%. | =
aut6/8 cmvm,ccom | Errado: faltou tirar o ICMS; 1.000 − 180 + 60 = 880. | A loja comprou por 1.000, com 180 de ICMS a recuperar, e pagou 60 de frete. Como o estoque não mudou, tudo foi vendido: CMV de 880.
aut6/9 cind | Certo: ela compensa o IPI, e tributo recuperável não é custo. | =
seec2020/106 fcom,fven | Errado: frete de compra entra no custo do estoque. | =
mais3/1 cmvm | Certo: 30 + 120 − 45 = 105. | =
mais3/2 pord | Errado: o ICMS já está nos R$ 1.000. | =
mais3/3 cind | Certo: 1.100 − 100 − 180 = 820. | =
mais3/4 dcom,dfi | Errado: desconto na nota reduz a receita; só o financeiro é despesa financeira. | =
mais3/5 marg,mark | Errado: 30 ÷ 90 = 33,3%; 50% é o markup. | A loja comprou por 60 e vendeu por 90. Ganhou 30. Sobre o preço, 33,3% (margem). Sobre o custo, 50% (markup).
mais3/6 devo | Certo: desfaz-se a venda e também o custo. | O cliente devolve uma mesa vendida por R$ 100, que custou R$ 60. A receita cai 100, a mesa volta ao estoque por 60 e o lucro cai 40.
mais3/7 icms | Certo: 90 − 120 = −30, que passa para o mês seguinte. | =
mais3/8 rl,fven | Errado: são despesas de venda, e não deduções da receita. | A loja vendeu 100, teve 5 de devolução e 20 de tributos: receita líquida de 75. A comissão de 4 só aparece depois do lucro bruto.
`);
  W("CG.dva", `
~criar | Primeira parte da DVA | mostra a riqueza criada: receitas menos insumos, menos depreciação, mais o que veio de fora | 1.000 − 400 − 50 + 30 = 580
~divid | Segunda parte da DVA | mostra a quem foi: pessoal, governo, capital de terceiros e capital próprio | as partes somam o total
~pesso | Pessoal | salários, benefícios e FGTS | 100 + 8 = 108
~gover | Governo | tributos, inclusive o INSS da empresa | INSS patronal de 20
~terc | Capital de terceiros | juros e aluguéis | aluguel de 20
~propr | Capital próprio | dividendos, juros sobre capital próprio e lucro retido | 30 pagos + 60 retidos
~insum | Insumos de terceiros | materiais, energia e serviços comprados | vigilância contratada
~depre | Depreciação | é retenção; sai do valor bruto para chegar ao líquido | 300 − 40 = 260
~brut | Receita com tributos | entra cheia, porque o imposto será dividido depois | venda de 1.000 com ICMS de 180
~obrd | Quem publica | só as companhias abertas são obrigadas | fechada grande: dispensada
~pib | DVA e PIB | a DVA mede o que foi vendido; o PIB, o que foi produzido | produziu 100 e vendeu 70
aut6/1 pesso,gover | Errado: o FGTS é do pessoal, mas o INSS patronal é do governo. | =
aut6/2 terc,insum | Errado: aluguel remunera o dono do bem, então é distribuição a terceiros. | A loja paga R$ 20 mil de aluguel e R$ 5 mil de energia. A energia é insumo. O aluguel é riqueza entregue ao dono do prédio.
aut6/3 criar | Certo: 1.000 − 400 − 50 + 30 = 580. | A empresa vendeu 1.000 e comprou 400 de fora: criou 600. Tira 50 de desgaste e soma 30 que ganhou na coligada: 580.
aut6/4 divid,propr | Certo: 580 − 250 − 180 − 60 = 90. | De 580, 250 foram para empregados, 180 para o governo e 60 para bancos e locadores. Sobraram 90 para os donos.
aut6/5 insum,pesso | Errado: os vigilantes são empregados de outra empresa; aqui é serviço comprado. | =
aut6/6 brut | Errado: a receita entra com os tributos, que depois aparecem na parte do governo. | =
aut6/7 propr | Certo: o lucro é dos donos, pago ou guardado. | O lucro foi 90. A empresa pagou 30 de dividendos e guardou 60. Os 90 aparecem como remuneração do capital próprio.
aut6/8 obrd | Errado: a obrigação é só das companhias abertas. | =
seec2020/108 criar,divid | Certo: mostra quanto se criou e com quem ficou. | =
mais5/1 criar | Certo: 500 − 200 − 40 + 10 = 270. | =
mais5/2 pesso,gover | Certo: o FGTS é dinheiro do trabalhador. | =
mais5/3 depre,terc | Errado: ela é retenção, tirada antes da distribuição. | =
mais5/4 pib | Errado: um olha a venda e o outro, a produção. | =
`);
  W("CG.fatos", `
~permu | Fato permutativo | troca que não muda o patrimônio líquido | comprar veículo a prazo
~modif | Fato modificativo | muda o patrimônio líquido, para mais ou para menos | conta de luz do mês
~misto | Fato misto | tem troca e também muda o patrimônio líquido | vender por 700 o que custou 500
~ato | Ato administrativo | não muda o patrimônio; se puder afetá-lo no futuro, fica em controle ou nota | assinar contrato, dar aval
~formu | Fórmulas do lançamento | 1ª: um e um. 2ª: um débito e vários créditos. 3ª: vários débitos e um crédito. 4ª: vários e vários | fornecedores e juros contra caixa: 3ª
~divi | Dividendos | declarar reduz o patrimônio líquido; pagar é só trocar dívida por caixa | declara em abril e paga em maio
~adian | Adiantamento | recebido é passivo; pago é ativo; receita ou despesa só com a entrega ou o trabalho | sinal da festa
~capi | Capital do sócio | aumenta o patrimônio líquido sem ser receita | imóvel de R$ 300 mil
~compe | Despesa no mês do uso | reconhece-se quando o trabalho ou o serviço ocorre, e não ao pagar | salário de dezembro pago em janeiro
aut7/1 misto | Certo: há troca de 100 e perda de 5 com os juros. | =
aut7/2 modif,capi | Errado: o patrimônio líquido sobe, então é modificativo aumentativo. | Três sócios depositam R$ 50 mil na empresa nova. O caixa sobe 50 e o capital sobe 50. Não é receita, mas o patrimônio líquido mudou.
aut7/3 divi,permu | Certo: a perda foi na declaração; pagar só baixa a dívida e o caixa. | A empresa declara 30 em abril: o patrimônio líquido cai. Em maio paga: somem 30 do caixa e 30 da dívida. O patrimônio líquido fica igual.
aut7/4 formu | Errado: vários débitos e um crédito é a terceira fórmula. | =
aut7/5 adian | Certo: sobem juntos o caixa e a dívida de entregar. | O buffet recebe R$ 80 em dezembro por uma festa de março. Caixa +80 e passivo +80. A receita só aparece em março.
aut7/6 ato,compe | Errado: assinar é ato; a despesa nasce a cada mês de uso. | =
seec2020/104 adian,permu | Errado: troca-se caixa por um direito contra o empregado, sem mudar o patrimônio líquido. | =
sefazce2021/91 ato | Errado: contratar não muda o patrimônio; o trabalho feito é que gera despesa. | =
sefazce2021/93 permu,compe | Errado: a despesa foi em dezembro; em janeiro só se troca dívida por caixa. | =
mais2/1 permu | Certo: entra um bem e entra uma dívida igual. | A empresa compra um carro de R$ 50 mil para pagar em um ano. Ganha o carro e deve R$ 50 mil. Ficou nem mais rica, nem mais pobre.
mais2/2 modif,compe | Certo: a despesa reduz o patrimônio líquido, mesmo antes de pagar. | =
mais2/3 misto | Certo: troca mercadoria por dinheiro e ainda ganha 200. | =
mais2/4 divi | Errado: declarar tira do patrimônio líquido e cria dívida. | A assembleia decide pagar R$ 10 mil aos sócios. Nesse dia, o patrimônio líquido cai 10 e surge uma dívida de 10. Nenhum dinheiro saiu ainda.
mais2/5 ato | Errado: ato não entra em conta patrimonial, só em controle ou nota. | A empresa dá aval de R$ 50 mil a um parceiro. Nada muda no balanço. Ela informa em nota, porque um dia pode ter de pagar.
mais2/6 formu | Certo: um débito e vários créditos é a segunda. | =
mais2/7 capi,modif | Certo: o patrimônio líquido sobe, sem passar pelo resultado. | O sócio entrega um imóvel de R$ 300 mil. O ativo e o capital sobem 300. A empresa não vendeu nada, então não há receita.
mais2/8 adian | Errado: enquanto não entrega, ela deve; é passivo. | =
`);
  W("CG.princ", `
~funda | Características fundamentais | relevância e representação fidedigna, as duas juntas | informação importante e correta
~melho | Características de melhoria | comparabilidade, verificabilidade, tempestividade e compreensibilidade | relatório claro e no prazo
~ativo | Ativo | recurso econômico presente, controlado, vindo de fato passado; não exige compra nem propriedade | terreno doado, loja alugada
~passi | Passivo | obrigação presente de transferir recurso, por fato passado | comprou a prazo ontem
~entid | Entidade | o patrimônio da empresa não se mistura com o do sócio | escola do filho não é despesa
~conti | Continuidade | supõe que a empresa seguirá; se vai fechar, muda a forma de avaliar | máquina de 100 vendida por 30
~prude | Prudência | cautela na incerteza, sem errar de propósito para menos | não inventar provisão
~compet | Competência | registra no período do fato; segue valendo pelas normas atuais, embora a Resolução 750 esteja revogada | salário de dezembro em dezembro
~ganho | Ganho | é aumento do patrimônio e se enquadra em receita, venha ou não da atividade | caminhonete vendida com lucro de 15
~essen | Essência sobre a forma | vale o efeito econômico, e não o nome | ação com resgate obrigatório é dívida
~bases | Formas de medir | custo histórico: o que se pagou. Valor justo: o que se receberia hoje. Custo corrente: comprar igual hoje | carro de 60 que vale 45
aut7/1 funda,melho | Errado: comparabilidade é de melhoria; o par é relevância e representação fidedigna. | A empresa mostra números comparáveis há dez anos, mas errados. Comparar não salvou: faltou ser fiel à realidade.
aut7/2 ativo | Errado: o que se exige é controle, e não propriedade. | A loja aluga um ponto por 5 anos. O prédio não é dela, mas ela controla o uso. Registra um ativo de direito de uso.
aut7/3 entid | Certo: misturou o bolso do sócio com o da empresa. | A empresa paga R$ 2 mil da faculdade do filho do dono e lança como despesa. O certo é tratar como retirada do sócio.
aut7/4 conti | Certo: se vai fechar, importa quanto se consegue vendendo. | =
aut7/5 prude | Errado: ser cauteloso não é errar de propósito. | A empresa baixa 50 do estoque sem motivo. Neste ano o lucro cai, e no próximo sobe 50 do nada. O leitor é enganado nos dois.
aut7/6 compet | Certo: mudou a norma que a traz, mas a regra continua. | A Resolução 750 saiu de cena. Mesmo assim, o salário de dezembro pago em janeiro continua sendo despesa de dezembro.
seec2020/101 funda | Certo: uma sem a outra não ajuda quem decide. | =
seec2020/102 ganho | Certo: têm a mesma natureza das demais receitas. | =
seec2020/103 essen | Certo: olha-se o que o contrato produz de verdade. | =
mais2/1 melho | Certo: são as quatro que melhoram uma informação já útil. | O relatório sai no prazo, em linguagem clara e igual ao do ano passado. Isso ajuda, desde que os números sejam importantes e verdadeiros.
mais2/2 passi | Certo: é a definição, com os três elementos. | =
mais2/3 bases | Errado: esse é o valor justo; custo histórico é o que se pagou. | =
mais2/4 ativo | Certo: o custo não faz parte da definição de ativo. | A prefeitura doa à empresa um terreno de R$ 100 mil. Ela não pagou nada, mas controla o bem e pode lucrar com ele: ativo.
mais2/5 entid | Certo: são patrimônios separados, mesmo com um só sócio. | =
mais2/6 conti | Errado: com intenção de fechar, usa-se outra base e informa-se qual. | =
mais2/7 compet | Errado: a resolução foi revogada; as ideias ficaram em outras normas. | Um trabalho que cita a Resolução 750 como vigente está errado. O que cita a competência pela Estrutura Conceitual está certo.
mais2/8 prude | Certo: cautela não autoriza distorcer. | Um cliente faliu devendo R$ 8 mil: registra-se a perda. Criar perda para todos os clientes, sem sinal nenhum, seria exagero.
`);
  W("CG.conc", `
~objet | Objeto | é o patrimônio de qualquer entidade, com ou sem lucro | igreja tem patrimônio
~final | Finalidade | dar informação útil para decidir | banco lê o balanço
~tecni | Técnicas contábeis | escrituração, demonstrações, auditoria e análise | lançar, resumir, conferir, interpretar
~desco | Passivo a descoberto | dívidas maiores que os bens; patrimônio líquido negativo | 100 − 130 = −30
~subsc | Capital a integralizar | parte prometida e não entregue; reduz o patrimônio líquido | 100 − 30 = 70
~teori | Teorias das contas | patrimonialista: patrimoniais e de resultado. Materialista: integrais e diferenciais. Personalista: agentes e proprietário | caixa é integral
~equac | Equação do patrimônio | ativo = passivo + patrimônio líquido | 100 = 60 + 40
~propr | Capital próprio e de terceiros | próprio é o patrimônio líquido; de terceiros são as dívidas | 40 dos donos e 60 dos credores
aut8/1 objet | Errado: o objeto é o patrimônio, e de qualquer entidade. | A igreja não busca lucro, mas tem prédio, caixa e contas a pagar. A contabilidade cuida disso tudo: o patrimônio.
aut8/2 desco | Certo: 100 − 130 = −30. | Se a empresa vendesse tudo por 100 e pagasse as dívidas de 130, ainda deveria 30. Esse buraco é o passivo a descoberto.
aut8/3 subsc | Errado: ele reduz, porque o dinheiro ainda não veio. | Os sócios prometeram 100 e entregaram 70. O patrimônio líquido mostra capital de 100 menos 30 a integralizar: 70.
aut8/4 tecni | Certo: são as quatro técnicas clássicas. | O contador lança as notas, monta o balanço, alguém confere (auditoria) e o gerente calcula índices (análise).
aut8/5 teori | Errado: essa divisão é da patrimonialista. | Caixa e fornecedores são contas integrais na materialista. Capital, receita e despesa são diferenciais. “Patrimoniais e de resultado” é da outra teoria.
aut8/6 equac | Certo: caem dinheiro e dívida no mesmo valor. | A empresa tem 100, deve 60 e o patrimônio líquido é 40. Paga 20: fica com 80, deve 40, e o patrimônio líquido continua 40.
mais8/1 final,objet | Certo: ela existe para informar quem decide. | O banco recebe pedido de empréstimo de R$ 200 mil. Lê o balanço, vê que a empresa deve pouco e aprova. A informação serviu para decidir.
mais8/2 propr | Errado: o patrimônio líquido é capital próprio; o de terceiros são as dívidas. | =
mais8/3 subsc | Certo: 100 − 30 = 70. | Os sócios assinaram que colocariam R$ 100 mil. Já depositaram R$ 70 mil, que é o capital realizado. Faltam R$ 30 mil.
mais8/4 desco | Errado: é preciso dever mais do que se tem; prejuízo sozinho não basta. | =
`);
  W("CG.dmpl", `
~total | O que muda o total | só entram na conta lucro, dinheiro de sócios, dividendos e recompra; mudança entre contas não altera | capital +40 e reserva −40
~tesr | Ações em tesouraria | recompra das próprias ações; reduz o patrimônio líquido | compra por 20: −20
~errop | Erro de ano anterior | acerta-se em lucros acumulados, com correção dos números comparados; mudança de estimativa vai ao resultado | depreciação esquecida em 2025
~dlpa | DLPA | mostra só lucros acumulados; cabe dentro da DMPL | é uma coluna dela
~dmplx | DMPL | mostra o movimento de todas as contas do patrimônio líquido | capital, reservas, lucros
~luac | Lucros acumulados | na companhia não pode sobrar saldo positivo no fim do ano; vai para reserva ou dividendo | sobrou 10: dividendo
~rlegd | Reserva legal | 5% do lucro, até 20% do capital | lucro de 100 mil: 5 mil
~ordpr | Quem cobre o prejuízo | lucros acumulados, reservas de lucros e, por último, a legal | reserva estatutária antes da legal
~agioa | Ágio de ações | é reserva de capital, e não receita | nominal 1 vendida a 3: 2 na reserva
aut8/1 total | Errado: uma conta sobe e a outra desce; o total é o mesmo. | O capital era 500 e a reserva, 100. Passam-se 40 para o capital: 540 e 60. O total continua 600.
aut8/2 tesr | Certo: o dinheiro saiu, e a ação própria não é ativo. | A empresa tem patrimônio líquido de 200 e recompra 20 em ações. O caixa cai 20 e o patrimônio líquido vai a 180.
aut8/3 errop | Errado: não é desempenho deste ano; vai para lucros acumulados. | A empresa esqueceu 10 de depreciação em 2025 e descobre em 2026. Tira 10 de lucros acumulados e corrige os números de 2025. O lucro de 2026 não muda.
aut8/4 dlpa,dmplx | Certo: a coluna de lucros da DMPL já traz a DLPA. | A companhia publica a DMPL com colunas de capital, reservas e lucros acumulados. A última coluna é a DLPA, e não é preciso repetir.
aut8/5 total | Certo: 600 + 50 + 100 − 35 = 715. | Começou com 600. Os sócios puseram 50 e a empresa lucrou 100. Pagou 35 de dividendos. Fica com 715.
aut8/6 luac | Errado: todo o lucro precisa ter destino no fim do ano. | O lucro foi 100: 5 na reserva legal, 60 em outras reservas e 25 em dividendos. Sobraram 10 sem destino: vão para dividendos.
mais8/1 rlegd | Certo: 5% de R$ 100 mil são R$ 5 mil. | =
mais8/2 ordpr | Errado: a legal é a última a ser usada. | =
mais8/3 dmplx,dlpa | Certo: ela cobre todas as contas do patrimônio líquido. | A DMPL mostra que o capital subiu 50, a reserva legal subiu 5 e os lucros acumulados foram zerados. A DLPA mostraria só esta última parte.
mais8/4 agioa | Errado: é dinheiro de sócio e vai direto para reserva de capital. | =
`);
  W("CG.regime", `
~comp | Competência | registra quando o fato ocorre, haja ou não dinheiro | venda de dezembro recebida em março
~caix | Regime de caixa | registra quando o dinheiro entra ou sai | a mesma venda: março
~antec | Despesa antecipada | pagou antes de usar: é ativo e vira despesa mês a mês | seguro de 1.200: 100 por mês
~radi | Receita antecipada | recebeu antes de entregar: é passivo | aula de janeiro paga em dezembro
~confr | Confronto | a despesa acompanha a receita que ajudou a gerar | comissão no mês da venda
~deprc | Depreciação | não sai dinheiro: só a competência a registra | carro de 50 mil
~dfcx | Exceção da DFC | é a única demonstração por caixa | balanço, DRE, DMPL e DVA: competência
aut8/1 antec,comp | Certo: 2.400 ÷ 12 = 200 por mês, vezes 4 meses. | O seguro de R$ 2.400 vale 12 meses. De setembro a dezembro passaram 4: despesa de 800. Os outros 1.600 ficam no ativo.
aut8/2 radi,comp | Errado: sem prestar o serviço, ainda é dívida. | A escola recebe R$ 500 em dezembro pela aula de janeiro. Em dezembro, passivo de 500. Em janeiro, dada a aula, receita.
aut8/3 deprc,caix | Errado: não sai dinheiro, então o caixa a ignora. | A empresa compra um carro por R$ 50 mil. No caixa, saem 50 mil no dia. Na competência, uma parte vira despesa a cada ano.
aut8/4 comp,caix | Certo: 1.000 − 300 = 700; no caixa, só entraram 600. | A loja vendeu 1.000 e deve 300 de salários: lucro de 700. No bolso, entraram 600 dos clientes e ainda não saiu nada: 600.
aut8/5 confr | Certo: a comissão nasceu com a venda. | A vendedora vende R$ 1.000 em dezembro e recebe R$ 50 de comissão em janeiro. A despesa de 50 fica em dezembro, com a venda.
aut8/6 dfcx | Errado: a de fluxos de caixa é exceção. | =
sefazce2021/92 comp | Certo: o trabalho foi feito em dezembro. | =
mais8/1 antec | Certo: pagou adiantado, tem um direito que se gasta com o tempo. | A empresa paga R$ 1.200 por um ano de seguro. Registra 1.200 no ativo. A cada mês, 100 viram despesa. Ao fim, o ativo zera.
mais8/2 caix,comp | Errado: pelo caixa, a receita é de março, quando o dinheiro entra. | =
mais8/3 dfcx | Certo: ela mostra só o dinheiro que entrou e saiu. | A loja lucrou 40, porque vendeu a prazo. O dinheiro ainda não entrou, e o caixa caiu 10. A DRE mostra o lucro e a DFC, a queda.
`);
})();
