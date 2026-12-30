/* Explicação passo a passo dos pontos de Contabilidade Geral (parte 2). Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("CG.bp", `
@estatico|Balanço é foto, DRE é filme
O balanço mostra **uma data**; a DRE (demonstração do resultado) mostra **um período**.
| Quadro | Pergunta | Tipo |
| Balanço | Quanto tem e deve em 31/12? | Estático |
| DRE | Quanto ganhou de 1º/1 a 31/12? | Dinâmico |
| DFC | Quanto dinheiro andou no ano? | Dinâmico |
ex: A foto da caixa-d'água mostra 500 litros às 18h. O filme do dia mostra que entraram 900 e saíram 700. A foto é o balanço; o filme é a DRE.
No balanço, o ativo vem por **liquidez** (o que vira dinheiro primeiro) e o passivo por **exigibilidade** (o que vence primeiro).
! Dizer que o balanço mostra o desempenho do período. Desempenho é DRE.
= Balanço: "em 31/12". DRE: "de janeiro a dezembro".
@curto|Curto ou longo prazo: a data de corte
Regra: vence ou se realiza **até o fim do exercício seguinte** ao do balanço é circulante.
1. Balanço de 31/12/2026.
2. O exercício seguinte termina em 31/12/2027: esse é o corte.
3. Compare o vencimento com o corte.
| Vencimento da duplicata | Grupo |
| 10/11/2027 | Circulante |
| 31/12/2027 | Circulante |
| 05/01/2028 | Não circulante |
ex: Parcelamento em 60 vezes de R$ 1.000: as 12 de 2027 (R$ 12.000) ficam no circulante e as 48 restantes (R$ 48.000), no não circulante. A mesma dívida se divide.
! Ciclo operacional **maior** que 12 meses passa a mandar. No estaleiro com ciclo de 24 meses, o navio em construção é circulante.
= Até o fim do próximo ano: circulante. Ciclo maior que o ano: vale o ciclo.
## 2
@diretor|Crédito com parte relacionada: prazo não importa
Empréstimo ou adiantamento a **diretor, sócio, controlada ou coligada**, fora do negócio usual, vai para o realizável a longo prazo, mesmo que vença em um mês.
Por quê: quem deve tem poder na empresa. A lei presume que a cobrança pode não acontecer na data, então não infla o curto prazo.
| Direito de R$ 5 mil, vence em março | Grupo |
| Venda normal a cliente | Circulante |
| Empréstimo ao diretor | Longo prazo |
| Venda normal a coligada | Circulante |
ex: Emprestar dinheiro ao próprio chefe: no papel vence mês que vem; na prática, ninguém conta com isso.
! Aplicar a regra a qualquer operação com coligada. Se for **negócio usual** (venda de mercadoria), segue o prazo.
! Aplicar ao **passivo**. Dívida da empresa com sócio segue o vencimento.
= Emprestou para gente de dentro: longo prazo.
@imovel|O mesmo imóvel em três grupos
O que classifica é a **finalidade**, não o tipo do bem.
1. É para vender? Estoque.
2. É para usar na atividade? Imobilizado.
3. É para render aluguel ou valorizar? Investimento.
| Dono do prédio | Uso | Grupo |
| Construtora | Vender | Estoque |
| Supermercado | Loja própria | Imobilizado |
| Fábrica | Alugar a terceiros | Investimento |
ex: O carro na concessionária é mercadoria; o mesmo modelo que faz entregas da farmácia é imobilizado.
Se o uso muda, a classificação muda junto: o prédio desocupado e posto para alugar sai do imobilizado.
! Decorar "imóvel = imobilizado". Pergunte sempre: para quê?
= Vender, usar ou render.
@retif|Contas retificadoras do ativo
Ficam no ativo, com saldo **credor**, mostrando quanto do valor original já não vale.
| Conta principal | Retificadora | Líquido |
| Máquina 100 | Depreciação acumulada 30 | 70 |
| Clientes 50 | Perda esperada 4 | 46 |
| Patente 40 | Amortização acumulada 10 | 30 |
ex: Em vez de escrever só "máquina 70", o balanço mostra 100 − 30. Assim o leitor vê que ela custou 100 e já tem 30% de uso.
| Desgaste | Bem |
| Depreciação | Corpóreo (máquina) |
| Amortização | Intangível (software com prazo) |
| Exaustão | Recurso natural (mina) |
! Terreno não é depreciado, em regra. Imóvel com prédio: separa-se o valor da construção.
= Aparece no ativo com sinal de menos.
## 3
@prov|Provisão: três requisitos juntos
Provisão é passivo de **prazo ou valor incerto**. Só se reconhece com as três respostas "sim".
1. Há **obrigação presente**, por fato que já ocorreu?
2. A saída de recursos é **provável** (mais chance de acontecer que de não)?
3. Dá para **estimar** com confiança?
| Caso | 1 | 2 e 3 | Registra? |
| Acidente ocorrido, perda provável 50 | Sim | Sim | Provisão 50 |
| Multa futura se não reformar | Não | Sim | Não |
| Processo com perda possível | Sim | Não | Só nota |
ex: Loja vende com garantia de um ano e sabe que 2% dos produtos voltam. A obrigação nasce **na venda**: provisão já no mês da venda.
! Provisão para prejuízos futuros ou para reforma planejada: não pode, falta obrigação presente.
= Devo hoje, provavelmente pago, sei estimar.
@conting|Provável, possível, remota
| Chance de perder | Passivo |
| Provável | Reconhece e divulga |
| Possível | Só nota explicativa |
| Remota | Nada |
Para **ganhos**, a régua é mais exigente:
| Chance de ganhar | Ativo |
| Praticamente certa | Reconhece |
| Provável | Só nota explicativa |
| Possível ou remota | Nada |
ex: A empresa A processa a B por R$ 50 mil, e a vitória é provável. A empresa B registra provisão de 50 mil; a empresa A só escreve uma nota. A mesma ação, dois tratamentos.
! Registrar o ganho provável. Ganho provável só se **divulga**.
= Perda entra cedo, ganho entra quase certo.
@desc|Duplicatas descontadas são dívida
Descontar é adiantar no banco o que o cliente pagará depois. Se o cliente falhar, a empresa paga. O risco ficou com ela, então a operação é **empréstimo**.
1. Duplicata de R$ 10.000 vence em 60 dias.
2. Banco adianta R$ 9.600 e cobra 400 de juros.
3. Caixa +9.600, passivo 10.000, encargos a apropriar −400.
4. Clientes continua com 10.000 no ativo.
5. O cliente paga o banco: baixam clientes e a dívida.
ex: É como pegar dinheiro emprestado e deixar o cheque do cliente como garantia. Se voltar, a conta é sua.
| Antes | Hoje |
| Redutora do ativo | **Passivo** |
! Dar baixa em Clientes no dia do desconto. Só quando o cliente paga.
! Lançar os 400 todos como despesa no primeiro dia. São apropriados ao longo dos 60 dias.
= Risco meu, dívida minha.
## 4
@legal|Reserva legal: 5% com dois tetos
Guarda-se uma parte do lucro para proteger o capital.
1. Calcule 5% do lucro líquido: 200 mil × 5% = 10 mil.
2. Veja o teto: 20% do capital de 100 mil = 20 mil.
3. Veja o que já existe na reserva: 15 mil.
4. Cabe só 20 − 15 = **5 mil**. Destina o menor: 5 mil.
| Limite | Tipo |
| 20% do capital social | Obrigatório |
| Legal + reservas de capital acima de 30% do capital | Pode deixar de constituir |
ex: É um cofre com tampa: você deposita 5% por ano, mas quando enche, para.
Só serve para compensar prejuízo ou aumentar capital. **Não** vira dividendo.
! Calcular 5% sobre o capital, ou 20% sobre o lucro. É 5% do **lucro**, até 20% do **capital**.
= Cinco do lucro, vinte do capital.
? Lucro 80, capital 500, reserva 97. Quanto destina? => 5% = 4; teto 100, cabem 3; destina 3.
@agio|Ágio na emissão de ações vai direto ao PL
Quando o acionista paga **mais** que o valor nominal, a diferença é contribuição dele, não ganho da empresa com o negócio.
1. Emite 1.000 ações de valor nominal R$ 1.
2. Vende por R$ 3: caixa +3.000.
3. Capital social +1.000; reserva de capital **+2.000**.
4. Resultado do ano: zero.
| Reserva | Origem |
| De capital | Sócios (ágio) |
| De lucros | Lucro da empresa |
ex: Um novo sócio paga mais caro para entrar porque a empresa já é valorizada. Isso não é venda de produto.
! Lançar o ágio como receita. O acionista não é cliente.
= Veio do sócio: reserva de capital. Veio do lucro: reserva de lucros.
@tesour|Ações em tesouraria reduzem o PL
A empresa compra as **próprias** ações. Ela não pode ser dona de um pedaço de si mesma, então isso equivale a devolver dinheiro ao sócio.
1. Recompra por R$ 20 mil: caixa −20.
2. Conta "ações em tesouraria" −20 dentro do PL.
3. Ativo e PL caem juntos.
| Compra ações de | Onde fica |
| Outra empresa | Ativo |
| Dela mesma | Redutora do PL |
ex: Cinco sócios e um quer sair. A empresa paga a parte dele: a firma encolhe, não ganha um bem.
Se revender por 25 mil, os 5 a mais vão ao **PL**, não ao resultado.
! Chamar de investimento. E ação em tesouraria não dá dividendo nem voto enquanto está lá.
= Comprei a mim mesmo: encolhi.
@estoque|Cada ativo com sua régua de valor
| Ativo | Medida | Exemplo |
| Estoque | Menor: custo ou VRL | 100 ou 90: **90** |
| Imobilizado | Custo − depreciação − perdas | 100 − 30 − 10 = **60** |
| Controlada ou coligada | Equivalência patrimonial | Parte do PL dela |
1. Estoque custou 100.
2. Vende por 95, com gasto de venda de 5: VRL (valor realizável líquido) = 90.
3. Registra 90 e perde 10 no resultado.
ex: Comprou panetone a R$ 10; em janeiro só vende a R$ 6. O estoque vale o que rende, não o que custou.
! Usar "maior entre" no estoque. **Maior** é na conta do valor recuperável do imobilizado, em que se escolhe entre vender e usar.
= Estoque: o menor. Recuperável: o maior.
## 5
@adiant|Adiantamentos: quem está devendo?
Pergunte: **alguém me deve algo ou eu devo?**
| Conta | Quem deve | Grupo |
| Adiantamento a fornecedor | Ele me deve mercadoria | Ativo |
| Adiantamento de cliente | Eu devo o produto | Passivo |
| Seguro pago antes | Seguradora me deve cobertura | Ativo |
| Aluguel recebido antes | Eu devo o uso do imóvel | Passivo |
ex: Cliente deu R$ 5 mil de sinal por uma mesa. Até a entrega, a empresa deve a mesa ou o dinheiro de volta: passivo de 5 mil.
Repare na preposição: adiantamento **a** (eu dei) é ativo; adiantamento **de** (eu recebi) é passivo.
! Ver "adiantamento" e marcar ativo sem ler a preposição.
= A alguém: tenho direito. De alguém: tenho dever.
@mep|Equivalência patrimonial: dividendo não é receita
O investimento acompanha o PL da investida, como um espelho. A empresa tem 30% de uma coligada:
1. Coligada lucra 100 mil: investimento **+30**, receita de equivalência +30.
2. Coligada paga 40 mil de dividendos: caixa **+12**, investimento **−12**.
3. Saldo: ganhou 30 no resultado; 12 já viraram dinheiro.
| Método | Dividendo recebido |
| Equivalência | Reduz o investimento |
| Custo ou valor justo | Receita |
Por que não é receita: o lucro já foi contado no passo 1. Contar de novo no passo 2 seria duas vezes.
ex: Você tem 30% de uma árvore. Quando os frutos crescem, sua parte vale mais. Quando colhe, os frutos vão para a cesta e a árvore fica mais leve.
Usa-se em controladas, coligadas (influência significativa, presumida com 20% ou mais do capital votante) e controladas em conjunto.
! Receita de equivalência não entra em caixa: na DFC indireta ela é subtraída.
= Lucro da outra soma; dividendo troca de bolso.
@recup|Teste de recuperabilidade (impairment)
Nenhum ativo pode ficar no balanço por mais do que se consegue recuperar com ele, **vendendo ou usando**.
1. Valor contábil: 100.
2. Venda líquida (valor justo menos despesa de venda): 80.
3. Valor em uso (benefícios futuros trazidos a hoje): 90.
4. Recuperável = o **maior**: 90.
5. Perda = 100 − 90 = **10**.
| Recuperável | Contábil | Perda |
| 90 | 100 | 10 |
| 120 | 100 | 0 |
Por que o maior: a empresa é racional e escolhe a opção que rende mais.
ex: Um táxi usado vende por R$ 40 mil, mas rodando ainda rende R$ 50 mil. O dono não vende: vale 50.
! Escolher o menor dos dois. Só depois se compara com o contábil.
! A perda do ágio por expectativa de rentabilidade futura (goodwill) **não** se reverte; a dos outros ativos pode.
= Primeiro o maior entre vender e usar; depois compara.
? Contábil 200, venda 150, uso 140. Perda? => Recuperável 150; perda 50.
`);
  P("CG.dre", `
@liquida|Da receita bruta à receita líquida
Receita líquida é o que fica da venda depois de tirar o que **nunca foi da empresa** ou foi devolvido.
1. Receita bruta: 1.000.
2. Devoluções: −50.
3. Desconto na nota (incondicional): −30.
4. ICMS 170 e PIS/Cofins 70: −240.
5. Receita líquida: **680**.
6. Custo da mercadoria: −400.
7. Lucro bruto: **280**.
| Deduz | Não deduz |
| Devolução, abatimento | Frete de venda |
| Desconto na nota | Desconto por pagar antes |
| ICMS, ISS, PIS, Cofins | Comissão |
ex: Vendeu 10 camisas de R$ 100 e uma voltou rasgada. A venda real foi de 9.
! O **IPI** nem entra na receita bruta: é somado ao preço e repassado. Faturamento bruto − IPI = receita bruta.
= Bruta menos devolvido, menos descontado na nota, menos imposto da venda.
@descfin|Desconto da nota ou desconto por pagar antes
Pergunte: **o desconto depende de alguma coisa acontecer depois?**
| Desconto | Depende de | Na DRE |
| Incondicional (comercial) | Nada: já vem na nota | Dedução da receita |
| Condicional (financeiro) | Pagar antes | Despesa financeira |
1. Venda de 1.000 com 10% na nota: receita líquida de 900.
2. Cliente paga antes e ganha 5% sobre 900 = 45.
3. Os 45 são **despesa financeira**; a receita líquida segue 900.
ex: "Leve 3 pague 2" já está no preço: incondicional. "Boleto com 5% até o dia 10" depende do cliente: condicional.
Para quem **ganha** o desconto por pagar antes, é receita financeira.
! Colocar o desconto financeiro nas deduções. É a troca preferida da banca.
= Na nota deduz; no boleto é financeiro.
@frete|Frete de compra e frete de venda
| Frete | Para quê | Vai para |
| Sobre compras | Trazer a mercadoria | Custo do estoque |
| Sobre vendas | Levar ao cliente | Despesa com vendas |
1. Sofá comprado por 800, frete da fábrica 50: estoque 850.
2. Vendido por 1.500, entrega 70.
3. Lucro bruto: 1.500 − 850 = 650.
4. Depois da despesa de entrega: 650 − 70 = 580.
ex: O frete da compra fica "guardado" dentro do sofá até ele ser vendido. O da venda vira despesa na hora.
! Dizer que o frete sobre vendas reduz o lucro bruto. Ele vem **depois** do lucro bruto.
= Trouxe, é custo. Levou, é despesa.
## 2
@extra|Não existe item extraordinário
Mesmo o que é raro faz parte do risco do negócio. A norma proíbe separar como "extraordinário", porque isso permitia esconder perda ruim em uma linha à parte.
| Fato | Onde vai |
| Incêndio, enchente | Outras despesas, com nota |
| Venda de máquina com ganho | Outras receitas |
| Fábrica posta à venda | Operação descontinuada |
1. Máquina: valor contábil 70, vendida por 80.
2. Ganho de 10 em outras receitas.
3. Não entra 80 na receita de vendas.
ex: O restaurante perdeu R$ 30 mil em um alagamento. Vai em outras despesas, e a nota explica o que houve.
! Usar "resultado não operacional". O termo saiu da lei; hoje são **outras receitas e despesas**.
= Raro se explica em nota, não se separa.
@partic|Participações: a cascata D-E-A-P-F
Saem depois dos tributos, nesta ordem: **D**ebêntures, **E**mpregados, **A**dministradores, **P**artes beneficiárias, **F**undos. Cada uma incide sobre o que sobrou.
1. Lucro após tributos 1.100, prejuízo antigo 100: base 1.000.
2. Debêntures 10%: 100. Sobra 900.
3. Empregados 10%: 90. Sobra 810.
4. Administradores 10%: 81. Sobra 729.
5. Total de participações: 100 + 90 + 81 = 271.
6. Lucro líquido: 1.100 − 271 = **829**.
ex: Fila do bolo: o primeiro tira 10% do bolo inteiro, o segundo tira 10% do que ficou. Os 10% vão ficando menores.
! Calcular todas sobre a mesma base (daria 300).
! Somar 1.100 − 100 − 271. O prejuízo antigo só reduz a **base**, não o lucro do ano.
= DEAPF, sempre sobre a sobra.
@prejuizo|Prejuízo acumulado não é despesa deste ano
Ele já passou pela DRE do ano em que ocorreu. Colocá-lo de novo contaria duas vezes.
| Onde ele age | Efeito |
| DRE do ano | Nenhum |
| Base das participações | Diminui |
| Destinação do lucro | É absorvido primeiro |
1. Lucro de 2026: 1.100. Prejuízo de 2025: 100.
2. A DRE de 2026 mostra 1.100.
3. No PL, sobra 1.000 para participar e distribuir (sem outras contas).
ex: Seu salário deste mês é R$ 3.000, mesmo que você ainda esteja cobrindo o cheque especial do mês passado. O salário não muda; muda o que sobra para gastar.
! Tirar o prejuízo antigo do lucro líquido do exercício.
= Prejuízo velho mexe na base, não no resultado.
## 3
@conting|Reserva para contingências e provisão
As duas tratam de perda, mas o **tempo do fato** é outro.
| Ponto | Provisão | Reserva |
| Fato gerador | Já ocorreu | Ainda vai ocorrer |
| Onde fica | Passivo | PL |
| Reduz o lucro? | Sim, é despesa | Não, é destinação |
| Reduz o dividendo? | Sim, via lucro | Sim, via lucro ajustado |
ex: Empregado já se acidentou e processou: **provisão**. Geada que costuma atingir a lavoura a cada três anos: **reserva**, guardando parte do lucro bom para o ano ruim.
Quando a razão da reserva deixa de existir (o risco passou ou a perda veio), ela é **revertida**.
! Dizer que a reserva de contingências é passivo ou é despesa.
= Já aconteceu: provisão. Pode acontecer: reserva.
@divid|Dividendo obrigatório: três respostas
| Situação do estatuto | Dividendo |
| Fixa o percentual | O que ele diz |
| É omisso | **50%** do lucro ajustado |
| Era omisso e a assembleia cria a regra | No mínimo **25%** do ajustado |
Lucro ajustado = lucro − reserva legal − contingências constituídas + contingências revertidas.
1. Lucro 200. Legal 5% = 10. Contingência 20.
2. Ajustado = 200 − 10 − 20 = 170.
3. Estatuto omisso: 170 × 50% = **85**.
4. Os 85 vão ao **passivo** já no balanço.
5. Se propôs 100, os 15 extras ficam no PL até a assembleia aprovar.
ex: O obrigatório é conta com vencimento; o adicional é promessa em discussão.
! Aplicar 25% quando o estatuto é omisso. É 50%.
! Aplicar sobre o lucro líquido sem ajustar.
= Omisso, metade. Mudou depois, no mínimo um quarto.
@limres|Teto das reservas de lucros
A soma das reservas de lucros não pode passar do **capital social**. Três ficam fora da conta: contingências, incentivos fiscais e lucros a realizar.
1. Capital: 500.
2. Legal 90 + estatutária 250 + retenção 200 = 540.
3. Contingências 60: não conta.
4. Excesso: 540 − 500 = **40**.
5. A assembleia aumenta o capital ou distribui dividendo.
| Entra no limite | Fica fora |
| Legal | Contingências |
| Estatutária | Incentivos fiscais |
| Retenção de lucros | Lucros a realizar |
ex: Impede que a empresa engorde o cofre para sempre sem dar nada ao sócio.
! Somar todas as reservas (600) e achar excesso de 100.
= Fora do teto: CIL, de contingências, incentivos, lucros a realizar.
@abrang|Resultado abrangente: o lucro e o que pulou a DRE
Alguns ganhos e perdas a norma manda lançar direto no PL, em **outros resultados abrangentes (ORA)**. O abrangente soma tudo.
1. Lucro líquido: 829.
2. Ganho em aplicação a valor justo registrado no PL: +40.
3. Abrangente: **869**.
| Exemplo | Onde |
| Venda, salário, juros | DRE |
| Ajuste de conversão de filial no exterior | ORA |
| Aporte de sócio | Nenhum dos dois |
ex: Seu salário é o lucro; a valorização de uma aplicação que você ainda não vendeu é o "outro resultado". Sua riqueza cresceu pelos dois.
! Incluir aumento de capital ou dividendo. Transação com sócio não é resultado.
! Dizer que o ORA entra no lucro por ação.
= Abrangente é lucro mais ORA, sem os sócios.
## 4
@cpc51|CPC 51: a DRE em categorias, desde 2027
Para exercícios iniciados a partir de 1º/1/2027, as receitas e despesas são separadas por **de onde vêm**.
| Categoria | Entra |
| Operacional | Atividade principal e o que sobra |
| Investimento | Equivalência, juros de aplicação |
| Financiamento | Juros de empréstimo |
| Tributos sobre o lucro | IR e contribuição social |
1. Vendas 1.000 − custos e despesas 800 = **operacional 200**.
2. Equivalência +20 = **antes do financiamento e dos tributos 220**.
3. Juros −30 = 190.
4. Tributos −40 = **lucro 150**.
ex: Separar o que a padaria ganhou vendendo pão (operacional), com a poupança (investimento) e o que pagou ao banco (financiamento).
Há ainda a categoria das **operações descontinuadas**.
! Colocar a equivalência no operacional. Ela fica abaixo dele.
! O ano de 2026 é reapresentado para comparação, mas a obrigação começa em 2027.
= Do negócio, do investimento, da dívida, do imposto.
`);
  P("CG.dfc", `
@equiv|O que é equivalente de caixa
É aplicação que a empresa trata como **dinheiro na mão**. Precisa passar em quatro testes.
1. Prazo curto: em geral, até 3 meses **da aquisição**.
2. Liquidez alta: vira dinheiro fácil.
3. Valor conhecido.
4. Risco insignificante de mudar de valor.
| Aplicação | Equivalente? |
| CDB com resgate em 60 dias | Sim |
| Ações na bolsa | Não: preço oscila |
| CDB de 1 ano comprado hoje | Não: prazo longo |
ex: Tirar R$ 1.000 da conta e pôr no CDB de 60 dias não aparece na DFC: passou do bolso esquerdo ao direito.
! Contar os 3 meses do **balanço**. Um CDB de 1 ano que vence em 2 meses não vira equivalente só porque está perto do fim.
= Curto, líquido, certo e sem susto.
@ativ|As três atividades da DFC
Pergunte o que gerou o movimento de dinheiro.
| Atividade | Pergunta | Exemplo da padaria |
| Operacional | É o dia a dia do negócio? | Vender pão, pagar farinha e salário |
| Investimento | Comprou ou vendeu ativo duradouro? | Comprar forno, vender o carro |
| Financiamento | Mexeu com sócio ou banco? | Tomar empréstimo, pagar o principal, pagar dividendo |
ex: Entrou 500 de clientes, saiu 380 de gastos: operacional +120. Comprou forno: investimento −200. Empréstimo: financiamento +100. Caixa variou 120 − 200 + 100 = **+20**.
! Empréstimo **concedido** a outra empresa é investimento. Empréstimo **tomado** é financiamento.
! Comprar as próprias ações é financiamento, não investimento.
= Dia a dia, coisas que duram, donos e bancos.
@obrig|Quem é obrigado a fazer a DFC
| Empresa | DFC |
| Companhia aberta | Sempre |
| Fechada com PL de R$ 2 milhões ou mais | Sim |
| Fechada com PL menor que R$ 2 milhões | Dispensada pela Lei 6.404 |
1. É aberta (ações na bolsa ou balcão)? Se sim, faz.
2. Se é fechada, olhe o **PL na data do balanço**.
3. Menor que R$ 2 milhões: dispensada.
ex: Fechada com ativo de R$ 10 milhões e PL de R$ 1,5 milhão está dispensada, porque a lei olha o PL e não o ativo.
! Trocar PL por capital social, receita ou ativo.
! Confundir com a DVA, que a lei exige só da **companhia aberta**.
= Aberta sempre; fechada, só com PL de 2 milhões.
## 2
@metodos|Direto e indireto: caminhos diferentes, mesmo total
Só a parte **operacional** muda. Investimento e financiamento são iguais nos dois.
| Direto | Valor |
| Recebido de clientes | 500 |
| Pago a fornecedores | −300 |
| Pago a empregados | −80 |
| Operacional | **120** |
No indireto, a mesma empresa parte do lucro:
| Indireto | Valor |
| Lucro | 90 |
| Depreciação | +20 |
| Fornecedores aumentaram | +10 |
| Operacional | **120** |
ex: Para saber quanto sobrou no mês, você pode somar entradas e saídas (direto) ou partir do salário e corrigir o que não foi dinheiro (indireto).
! Quem usa o direto precisa apresentar a **conciliação** com o lucro. Quem usa o indireto já fez isso.
= Direto lista; indireto corrige o lucro.
@deprec|Por que a depreciação é somada
Ela **não gera** dinheiro. Só se desfaz um desconto que não saiu do caixa.
1. Vendas recebidas 150, gastos pagos 30, depreciação 20.
2. Lucro: 150 − 30 − 20 = 100.
3. Dinheiro: 150 − 30 = 120.
4. Do lucro ao caixa: 100 + 20 = **120**.
| Também se soma | Também se subtrai |
| Amortização | Ganho de equivalência |
| Perda estimada com clientes | Lucro na venda de imobilizado |
ex: Você anotou R$ 20 de "desgaste do carro" no orçamento. O saldo da conta não caiu por isso, então soma de volta.
! "A depreciação é fonte de caixa." Falso: é só ajuste do cálculo.
= Tirou do lucro sem tirar do bolso: devolve.
@lucvenda|Lucro na venda de imobilizado
O dinheiro da venda é **todo** de investimento. Como o lucro já está dentro do resultado, é preciso retirá-lo do operacional para não contar duas vezes.
1. Máquina com valor contábil 70, vendida por 90.
2. Lucro na DRE: 20.
3. Operacional (indireto): **−20**.
4. Investimento: **+90**.
5. Efeito total: lucro 20 − 20 + 90 = 90, o que de fato entrou.
| Resultado da venda | Ajuste no operacional |
| Lucro 20 | −20 |
| Prejuízo 15 | +15 |
ex: Vendeu a bicicleta por R$ 90. O dinheiro é da venda da bicicleta, não do seu trabalho.
! Colocar 20 no investimento, ou 70. Entra o valor **recebido**: 90.
= Tira o lucro de cima, põe o valor cheio embaixo.
@capgiro|Ativo sobe, caixa cai; passivo sobe, caixa sobe
Clientes e estoque são dinheiro **parado fora** do caixa. Fornecedores são dinheiro que **ainda não saiu**.
| Variação | Ajuste | Por quê |
| Clientes +30 | −30 | Vendeu e não recebeu |
| Estoque −15 | +15 | Vendeu sem repor |
| Fornecedores +10 | +10 | Comprou e não pagou |
| Salários a pagar −5 | −5 | Pagou atrasado |
1. Lucro 100, depreciação +20, clientes −30, fornecedores +10.
2. Operacional = 100 + 20 − 30 + 10 = **100**.
ex: Emprestou R$ 30 ao amigo: seu "ativo" subiu e a carteira esvaziou.
! Usar o saldo final em vez da **variação** (final − inicial).
! Empréstimo bancário que sobe não entra aqui: é financiamento.
= Ativo é ao contrário; passivo é igual.
? Lucro 50, estoque de 40 para 60, contas a pagar de 10 para 25. Operacional? => 50 − 20 + 15 = 45.
@receb|Achar quanto entrou de clientes
Tudo o que havia para receber mais o que se vendeu, menos o que ainda falta receber.
1. Clientes no início: 200.
2. Vendas do ano: +1.000. Total a cobrar: 1.200.
3. Clientes no fim (não pagaram ainda): −250.
4. Recebido: **950**.
| Clientes | Recebido em relação às vendas |
| Aumentou | Menor que as vendas |
| Diminuiu | Maior que as vendas |
ex: Você tinha R$ 200 fiado, vendeu mais R$ 1.000 e o caderninho agora mostra R$ 250. Então entraram 950.
! Se houve perda (cliente que não pagará, 20), ela também baixa clientes sem entrar dinheiro: recebido seria 930.
= Inicial, mais vendas, menos final.
@pago|Achar quanto se pagou a fornecedores
São dois passos: primeiro as **compras**, depois o **pagamento**.
1. CMV 600, estoque de 100 para 150.
2. Compras = 600 + 150 − 100 = **650**.
3. Fornecedores de 80 para 110.
4. Pago = 650 + 80 − 110 = **620**.
| Passo | Fórmula |
| Compras | CMV + estoque final − inicial |
| Pagamento | Compras + fornecedores inicial − final |
ex: Se o estoque cresceu 50, comprou-se 50 a mais do que se vendeu. Se a dívida cresceu 30, deixou-se de pagar 30 dessas compras.
! Usar o CMV direto como se fosse compra. Só coincide se o estoque não mudou.
= Vendi, estoquei, comprei; devia, devo, paguei.
## 3
@juros|Juros e dividendos: a regra antes e depois de 2027
| Fluxo | CPC 03 até 2026 (encorajado) | CPC 51, empresa comum |
| Juros pagos | Operacional | **Financiamento** |
| Dividendos pagos | Financiamento | Financiamento |
| Juros recebidos | Operacional | **Investimento** |
| Dividendos recebidos | Operacional | **Investimento** |
Até 2026 havia **opção**: juros pagos podiam ir a financiamento, e os recebidos a investimento. A partir de 2027 a opção acaba para a maioria das empresas.
ex: Pagou R$ 10 de juros e R$ 100 do principal. Em 2026: 10 no operacional e 100 no financiamento. Em 2027: 110 no financiamento.
Dica: na regra nova, tudo o que se **paga** por dinheiro captado é financiamento e tudo o que se **recebe** por dinheiro aplicado é investimento.
! Se a questão citar só o CPC 03 clássico, use a coluna do meio. Para **bancos**, juros são o próprio negócio.
= 2027: pagou, financiamento; recebeu, investimento.
@semcaixa|Operação sem dinheiro fica fora
A DFC só mostra dinheiro que andou. Se nada passou pelo caixa, vai para **nota explicativa**.
| Fato | DFC |
| Terreno pago com ações | Fora |
| Dívida virou capital | Fora |
| Imóvel recebido em doação | Fora |
| Terreno pago à vista | Investimento |
1. Caminhão de R$ 200 mil por arrendamento: nada na compra, só nota.
2. Cada parcela paga depois: financiamento.
ex: Trocou o videogame pela bicicleta do vizinho. Seu extrato bancário não mostra nada.
! Se pagou metade em dinheiro e metade em ações, só a **metade em dinheiro** aparece.
= Sem dinheiro, sem DFC, com nota.
`);
  P("CG.dva", `
@def|Valor adicionado é a riqueza que a empresa criou
É a diferença entre o que ela vendeu e o que comprou pronto **de outras empresas**.
1. Compra farinha, fermento e luz por 30.
2. Vende pão por 100.
3. Criou **70**, com trabalho e forno.
4. Os 70 são repartidos: padeiro, governo, banco e dono.
| Demonstração | Olhar |
| DRE | Quanto sobrou para o dono |
| DVA | Quanto foi criado para todos |
ex: Duas empresas vendem 100. Uma só revende e adiciona 10; outra fabrica e adiciona 70. A venda é igual, a riqueza criada não.
! Dizer que a DVA mostra só o lucro. O lucro é **uma fatia** da distribuição.
= Vendi menos o que comprei dos outros.
@obr|Quem é obrigado à DVA
| Demonstração | Aberta | Fechada |
| Balanço, DRE | Sim | Sim |
| DFC | Sim | Se PL de R$ 2 milhões ou mais |
| DVA | **Sim** | Não |
Nas normas internacionais (IFRS) ela não existe como obrigação: quem segue só as IFRS a vê como informação **suplementar**. No Brasil, a Lei 6.404 exige da companhia aberta.
ex: Uma fechada enorme, com PL de R$ 50 milhões, precisa da DFC, mas não da DVA.
! Dizer que a DVA é obrigatória para as S/A em geral.
= DVA rima com aberta.
@ordem|A montagem, linha por linha
1. Receitas: 1.000.
2. Insumos de terceiros: −400.
3. **Valor adicionado bruto: 600.**
4. Depreciação: −50.
5. **Líquido produzido: 550.**
6. Recebido em transferência: +30.
7. **Total a distribuir: 580.**
| Linha | Ideia |
| Bruto | O que criei |
| Líquido | Tirando o desgaste das máquinas |
| Transferência | Riqueza criada por outros que veio a mim |
ex: O dividendo que recebo de outra empresa não foi criado por mim. Por isso entra só na linha 6, separado.
! Subtrair salários nos insumos. Salário é distribuição, não insumo.
! Depreciação sai **antes** da transferência.
= Receita, insumo, bruto, desgaste, líquido, transferência, total.
@dist|Para quem vai a riqueza
O total a distribuir (580) tem de ser igual à soma dos quatro grupos.
| Grupo | Exemplos | Valor |
| Pessoal | Salário, férias, FGTS | 250 |
| Governo | Tributos, INSS patronal | 180 |
| Terceiros | Juros, aluguéis | 60 |
| Donos | Dividendos, lucro retido | 90 |
| Soma | Igual à geração | **580** |
ex: Se a questão der tudo menos o lucro: 580 − 250 − 180 − 60 = 90. A distribuição serve para achar o que falta.
"Terceiros" aqui são os que emprestaram dinheiro ou bem: banco e dono do imóvel. **Fornecedor** não está aqui: já saiu como insumo.
! Somar 570 ou 590 e seguir. Se não bate, algo ficou de fora.
= Quem trabalhou, o governo, quem emprestou, quem é dono.
## 2
@fgts|FGTS é do empregado; INSS patronal é do governo
Pergunte: **quem fica com o dinheiro?**
| Item | Grupo | Motivo |
| FGTS | Pessoal | Conta em nome do empregado |
| INSS da empresa | Governo | Vai para a previdência pública |
| INSS descontado do empregado | Pessoal | É parte do salário bruto |
| Imposto de renda retido do empregado | Pessoal | Idem |
1. Salário bruto 100, com desconto de INSS de 10.
2. FGTS de 8 e INSS patronal de 20.
3. Pessoal: 100 + 8 = **108**. Governo: **20**.
ex: O FGTS é um cofrinho com o nome do trabalhador. O INSS patronal vai ao caixa de todos.
! Tirar do pessoal o INSS descontado. O salário entra **bruto**.
= FGTS tem nome no cofre; INSS patronal não.
@alug|Aluguel e juros: pago distribui, recebido transfere
Eles remuneram **capital**, não são compra de insumo.
| Item | Pago | Recebido |
| Aluguel | Distribuição a terceiros | Transferência |
| Juros | Distribuição a terceiros | Transferência |
| Royalties | Distribuição a terceiros | Transferência |
ex: A loja paga R$ 20 de aluguel: dividiu a riqueza com o dono do ponto. Outra loja recebe R$ 20 por uma sala vaga: riqueza que veio de fora.
Equivalência patrimonial e dividendos recebidos também são transferência.
! Colocar aluguel pago nos insumos, junto com energia. Energia é consumida; aluguel remunera quem cedeu o imóvel.
= Paguei pelo capital dos outros: distribuo. Pagaram pelo meu: transferência.
@serv|Serviço de empresa contratada é insumo
O que decide é o **vínculo**, não o tipo do trabalho.
| Quem limpa a loja | Grupo |
| Faxineira empregada | Pessoal |
| Empresa de limpeza | Insumo de terceiros |
ex: A loja paga R$ 100 à empresa de limpeza. Essa riqueza foi criada **pela outra empresa**, que vai distribuí-la na DVA dela. Se as duas contassem, haveria repetição.
Também são insumos: energia, água, telefone, publicidade, consultoria e frete contratado.
! Ver "mão de obra terceirizada" e marcar pessoal.
= Folha minha: pessoal. Nota de outra empresa: insumo.
@dep|Depreciação é retenção
A máquina gasta parte de si para produzir. Essa parte fica **retida**, não vai para ninguém.
1. Valor adicionado bruto: 600.
2. Depreciação, amortização e exaustão: −50.
3. Valor adicionado líquido: 550.
| Lugar errado | Lugar certo |
| Insumo de terceiros | Linha própria, "retenções" |
| Distribuição | Antes da distribuição |
ex: O taxista ganhou R$ 600, mas o carro perdeu R$ 50 de valor. Só pode repartir 550 sem empobrecer.
! Dizer que a depreciação é distribuída aos donos, por ficar na empresa.
= Entre o bruto e o líquido mora a depreciação.
@ret|Lucro retido também é distribuição
A palavra "distribuir" engana. Aqui significa **a quem pertence** a riqueza. O lucro guardado continua sendo dos donos.
| Remuneração do capital próprio | Exemplo |
| Dividendos | 35 |
| Juros sobre capital próprio | 15 |
| Lucros retidos | 40 |
| Total dos donos | **90** |
ex: Você recebeu 90, gastou 50 e guardou 40. Os 90 são seus.
Se houver prejuízo, ele aparece **negativo** nesse grupo: os outros receberam mais do que foi criado.
! Não encontrar o lucro retido na soma e achar que a DVA não fecha.
= Do dono, na mão ou no cofre.
@bruta|A receita entra bruta, com imposto dentro
A DVA quer mostrar quanto vai ao governo. Por isso não desconta os tributos no começo.
1. Venda 1.000, com ICMS de 180.
2. Compra 400, com ICMS de 72 dentro.
3. Receita: 1.000. Insumo: 400.
4. ICMS ao governo: 180 − 72 = **108**.
| Item | DRE | DVA |
| Receita inicial | Bruta, com deduções | Bruta, menos devoluções |
| ICMS da venda | Dedução | Distribuição ao governo |
| Insumo | Sem ICMS recuperável | Com ICMS |
ex: O preço do pão tem imposto dentro. A DVA mostra o preço cheio e depois conta quanto o governo levou.
! Usar a receita **líquida** da DRE na primeira linha.
= Entra cheio, o governo aparece no fim.
@pib|DVA e PIB: parentes, não gêmeos
Os dois medem riqueza criada, mas em momentos diferentes.
| Medida | Momento |
| PIB | Produção |
| DVA | Venda (realização) |
1. A fábrica produziu 100 e vendeu 80.
2. O PIB conta 100.
3. A DVA conta 80; os outros 20 entram quando vender.
ex: Fez 100 bolos e vendeu 80. Para a economia, 100 bolos existem. Para o seu caixa de vendas, 80.
Se não houver estoque no começo nem no fim, as duas medidas ficam próximas.
! Dizer que a soma das DVAs é exatamente o PIB.
= PIB quando faz, DVA quando vende.
`);
  P("CG.dmpl", `
@dif|DLPA mostra uma coluna; DMPL mostra todas
| Ponto | DLPA | DMPL |
| Mostra | Só lucros ou prejuízos acumulados | Todas as contas do PL |
| Base | Lei 6.404, art. 186 | CPC 26 e CVM |
| Relação | Pode estar dentro da DMPL | Contém a DLPA |
ex: O boletim só de Matemática é a DLPA. O boletim com todas as matérias é a DMPL. Quem entrega o completo não precisa entregar o parcial.
A DLPA parte do saldo inicial, soma o lucro, tira reservas e dividendos e chega ao saldo final: 0 + 100 − 65 − 35 = 0. Também indica o **dividendo por ação**.
! Dizer que quem publica a DLPA fica dispensado da DMPL. É o contrário.
= A grande contém a pequena.
@zero|Lucros acumulados fecham em zero na S/A
Todo lucro precisa de destino: reserva, capital ou dividendo. A lei quer evitar que a companhia guarde lucro sem dizer por quê.
1. Lucro do ano: +100.
2. Reserva legal: −5.
3. Outras reservas: −60.
4. Dividendos: −35.
5. Saldo: **0**.
| Saldo final | S/A pode? |
| Lucro acumulado | Não |
| Prejuízo acumulado | Sim |
ex: O envelope do salário é aberto e dividido entre contas, poupança e lazer. No fim, o envelope fica vazio.
! Dizer que a conta "lucros acumulados" acabou. Ela existe, mas é de **passagem**.
! A regra é da S/A; outras sociedades podem manter saldo.
= Lucro passa, prejuízo fica.
@aj|Ajustes de anos anteriores
Só dois motivos vão direto ao PL, sem passar pela DRE do ano:
1. **Mudança de critério contábil.**
2. **Erro de ano passado** que não veio de fato novo.
| Caso | Onde |
| Esqueceu depreciação de 2025 | PL |
| Mudou do PEPS para a média | PL |
| Aumentou a vida útil da máquina | DRE, daqui para a frente |
| Cliente quebrou em 2026 | DRE de 2026 |
ex: Descobriu em 2026 que faltaram R$ 10 de depreciação de 2025. Jogar em 2026 faria este ano parecer pior por culpa do outro.
! Tratar mudança de **estimativa** como ajuste. Estimativa nova (vida útil, perda esperada) vai ao resultado, sem voltar atrás.
= Critério e erro voltam ao passado; estimativa olha para a frente.
@mais|O que aumenta o total do PL
| Fato | Efeito |
| Lucro do ano | + |
| Capital em dinheiro ou bens | + |
| Ágio na emissão de ações | + |
| Venda de ações em tesouraria | + |
| ORA positivo | + |
1. Início: 600.
2. Sócio põe 50 em dinheiro: 650.
3. Lucro de 100: 750.
4. Aumento: **+150**.
ex: O PL só cresce se entrou riqueza nova: ou os donos trouxeram, ou o negócio ganhou.
! Incluir "aumento de capital com reservas". A palavra aumento engana: o dinheiro já estava no PL.
= Riqueza de fora ou lucro.
@men|O que diminui o total do PL
| Fato | Efeito |
| Prejuízo | − |
| Dividendos declarados | − |
| Juros sobre capital próprio | − |
| Compra de ações próprias | − |
| ORA negativo | − |
1. PL de 750.
2. Declara 35 de dividendos: 715.
3. Se recomprar ações por 20: 695.
ex: Se o sócio leva parte do bolo para casa, o bolo da empresa diminui, mesmo sem prejuízo.
! Dizer que o PL cai no **pagamento** do dividendo. Cai quando ele é declarado e vira dívida.
= Perdeu ou devolveu ao dono: cai.
@nada|O que só troca de coluna
Movimento **dentro** do PL não muda o total.
| Fato | Sai de | Vai para |
| Capital com reservas 40 | Reservas | Capital |
| Constituir reserva 65 | Lucros | Reservas |
| Reverter reserva | Reservas | Lucros |
| Absorver prejuízo | Reservas | Prejuízo |
1. Antes: capital 550, reservas 100. Total 650.
2. Capitaliza 40: capital 590, reservas 60. Total **650**.
ex: Passar dinheiro da poupança para a conta corrente não te deixa mais rico.
Na DMPL, a linha tem um + em uma coluna, um − em outra, e **zero** no total.
! Marcar como aumento do PL a bonificação em ações, que é capitalização de reservas.
= Troca de gaveta não muda o armário.
@abs|Ordem para cobrir um prejuízo
A lei manda gastar primeiro o que é mais livre.
1. Lucros acumulados.
2. Reservas de lucros.
3. Reserva **legal**, a última das obrigatórias.
4. Se quiser, reservas de capital.
| Prejuízo de 50 | Usa | Falta |
| Lucros acumulados 10 | 10 | 40 |
| Reservas de lucros 25 | 25 | 15 |
| Reserva legal 20 | 15 | 0 |
ex: Em um aperto, você usa primeiro o troco da carteira, depois a poupança e só no fim a reserva de emergência.
! Usar a legal antes das outras reservas de lucros.
= Livre primeiro, legal por último.
@leg|Reserva legal na prática
1. 5% do lucro líquido: 100 × 5% = **5**.
2. Para quando chega a 20% do capital.
3. É facultativa se legal + reservas de capital passarem de 30% do capital.
| Capital 500 | Valor |
| Teto obrigatório (20%) | 100 |
| Limite facultativo (30%) | 150 |
ex: Reserva legal 60 e reservas de capital 100 somam 160, acima de 150. A empresa **pode** não destinar neste ano.
Serve só para compensar prejuízo ou aumentar capital.
! Dizer que ela é calculada depois dos dividendos. Vem **antes** de qualquer outra destinação.
! Se há prejuízo acumulado, primeiro ele é absorvido; os 5% incidem sobre o que sobra.
= 5 do lucro, 20 do capital, 30 com as de capital.
`);
})();
