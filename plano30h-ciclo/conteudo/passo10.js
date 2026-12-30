/* Explicação passo a passo dos pontos de Contabilidade Geral (parte 1). Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("CG.conc", `
@obj|Qual é o objeto da Contabilidade
Objeto é **aquilo que a ciência estuda**. A Medicina estuda o corpo; a Contabilidade estuda o **patrimônio**: tudo o que a entidade tem (bens), tem a receber (direitos) e deve (obrigações).
| Pergunta da prova | Resposta |
| Objeto | Patrimônio |
| Finalidade | Informar para decidir |
| Campo de aplicação | Qualquer entidade com patrimônio |
ex: Um condomínio tem R$ 5.000 no banco (bem), R$ 800 de taxas atrasadas a receber (direito) e R$ 1.200 de conta de água (obrigação). Não busca lucro, mas tem patrimônio, então tem contabilidade.
! Trocar objeto por finalidade, ou dizer que o objeto é o **lucro**. O lucro é só uma das variações do patrimônio.
! Dizer que é ciência exata. Ela usa números, mas é **ciência social**, porque o patrimônio muda por ação de pessoas.
= Objeto é o que se estuda (patrimônio). Finalidade é para que serve (decidir).
@fin|Para que serve: informar quem decide
Registrar não é o fim, é o meio. O registro só tem valor se ajudar alguém a escolher entre fazer ou não fazer algo.
| Usuário | Tipo | O que decide |
| Gerente | Interno | Comprar mais estoque? |
| Banco | Externo | Emprestar? |
| Investidor | Externo | Comprar a ação? |
| Fisco | Externo | O imposto está certo? |
ex: A loja pede R$ 50.000 ao banco. O banco lê o balanço, vê dívidas de 90 para bens de 100 e nega. A contabilidade cumpriu a finalidade: permitiu a decisão.
As duas funções ajudam nisso: a **administrativa** controla o patrimônio (quanto há no estoque) e a **econômica** apura o resultado (lucro do ano).
! Chamar de função econômica o controle do estoque. Controle é administrativa.
= Administrativa controla; econômica apura o resultado; a finalidade das duas é informar.
@tec|As quatro técnicas, na ordem em que acontecem
Pense no caminho da informação, do papel até a decisão:
1. **Escrituração**: registra cada fato (vendeu, pagou).
2. **Demonstrações**: resumem os registros em quadros (balanço, resultado).
3. **Auditoria**: confere se os quadros são confiáveis.
4. **Análise**: interpreta os quadros (está endividada? dá lucro?).
ex: A padaria registra 300 vendas do mês (escrituração), monta a demonstração com lucro de R$ 4.000 (demonstração), um auditor confere as notas (auditoria) e o dono conclui que o lucro caiu 10% (análise).
! Incluir "orçamento" ou "planejamento" entre as técnicas contábeis básicas, ou dizer que a auditoria **elabora** as demonstrações. Ela só confere.
= Registra, resume, confere, interpreta.
@eq|A equação do patrimônio e por que ela sempre fecha
**Ativo = Passivo exigível + Patrimônio líquido (PL).** Ela fecha sempre porque todo bem da empresa veio de algum lugar: ou de terceiros (dívida) ou dos donos (PL).
1. Some o que a empresa tem e tem a receber: caixa 20 + estoque 50 + clientes 30 = 100.
2. Some o que deve: fornecedores 45 + salários 15 = 60.
3. O que sobra é dos donos: 100 − 60 = **40**.
ex: Se amanhã ela pegar R$ 10 emprestados, o ativo vai a 110 e a dívida a 70. O PL continua 40: dívida nova não deixa ninguém mais rico.
| Lado | Mostra | Nome |
| Esquerdo (ativo) | Onde o dinheiro está | Aplicações |
| Direito (passivo e PL) | De onde veio | Origens |
! Dizer que o PL só muda se o ativo mudar. O perdão de uma dívida aumenta o PL sem mexer no ativo.
= Tudo o que está à esquerda tem dono à direita.
? Ativo 250 e PL 90. Qual o passivo exigível? => 250 − 90 = 160.
@desc|Passivo a descoberto: quando se deve mais do que se tem
Se o passivo exigível é maior que o ativo, falta bem para cobrir a dívida. O PL fica **negativo**: é o "passivo a descoberto".
1. Ativo: 100. Dívidas: 130.
2. PL = 100 − 130 = **−30**.
3. Mesmo vendendo tudo pelo valor contábil, faltariam 30.
| Situação | Relação | PL |
| Superavitária | A maior que P | Positivo |
| Nula | A igual a P | Zero |
| Descoberto | A menor que P | Negativo |
ex: A pessoa tem um carro de R$ 30 mil e deve R$ 40 mil no banco. Está com R$ 10 mil "a descoberto".
! Dizer que o ativo ou o passivo exigível podem ser negativos no total. **Só o PL** pode.
! Confundir com prejuízo. Prejuízo é do ano; a empresa pode ter prejuízo e ainda ter PL positivo.
= Descoberto: a dívida não cabe embaixo do cobertor do ativo.
@prop|Capital próprio, de terceiros e total
A palavra "capital" sozinha engana. Veja a qual ela se refere:
| Nome | É o quê | No exemplo |
| Próprio | PL | 40 |
| De terceiros | Passivo exigível | 60 |
| Total à disposição | Soma dos dois | 100 |
| Social | Só o que os sócios prometeram | 30 |
ex: PL de 40 = capital social 30 + lucros guardados 10. O capital **social** é uma parte do capital **próprio**.
Terceiros aqui são todos os credores: banco, fornecedor, empregado com salário a receber e fisco.
! Usar capital social como sinônimo de capital próprio, ou esquecer que tributo a pagar também é capital de terceiros.
= Próprio é o PL inteiro; terceiros é tudo o que se deve; total é igual ao ativo.
@int|Capital subscrito, a integralizar e integralizado
Subscrever é **prometer**; integralizar é **entregar**. O balanço só conta o que foi entregue.
1. Os sócios prometem R$ 100: capital subscrito 100.
2. Entregam R$ 70 em dinheiro: caixa 70.
3. Faltam R$ 30: capital a integralizar, conta que **reduz** o PL.
4. PL = 100 − 30 = **70**, igual ao ativo de 70.
ex: É como a vaquinha de um churrasco: 10 amigos prometem R$ 50 cada (500), 7 pagaram (350). Só dá para contar com 350.
| Capital | Aparece no balanço? |
| Autorizado | Não: é só limite no estatuto |
| Subscrito | Sim |
| A integralizar | Sim, reduzindo |
! Classificar capital a integralizar como ativo (direito contra o sócio). Na apresentação do balanço ele é **redutor do PL**.
= Prometeu: subscrito. Falta entregar: diminui o PL.
? Subscrito 200, integralizado 120. PL inicial? => 120.
@teo|As três teorias das contas
As teorias respondem à mesma pergunta, "como agrupar as contas?", de jeitos diferentes.
| Teoria | Olha para | Grupos |
| Patrimonialista (usada hoje) | O patrimônio | Patrimoniais e de resultado |
| Materialista | O valor das coisas | Integrais e diferenciais |
| Personalista | As pessoas responsáveis | Consignatários, correspondentes, proprietário |
ex: A conta **Caixa** é patrimonial, integral e de agente consignatário. A conta **Fornecedores** é patrimonial, integral e de agente correspondente. **Receita de vendas** é de resultado, diferencial e do proprietário.
Para decorar a personalista: consignatário é quem **guarda** o bem (o caixa, o almoxarife); correspondente é quem **se corresponde** por dívida (cliente e fornecedor).
! Colocar o **PL** nas integrais. Ele é diferencial, porque é a diferença entre o que se tem e o que se deve.
= Integral: existe por si (bens, direitos, obrigações). Diferencial: é o que sobra (PL e resultado).
`);
  P("CG.princ", `
@ent|Entidade: o dinheiro da empresa não é o do dono
A empresa é uma "pessoa" separada, mesmo que tenha um dono só. Sem isso, seria impossível saber se o negócio dá lucro.
1. O dono paga a escola do filho (R$ 900) com o cartão da loja.
2. Isso **não** é despesa da loja: não ajudou a vender nada.
3. Registra-se como valor que o dono retirou (adiantamento ou distribuição de lucro).
| Pagamento | De quem é |
| Aluguel da loja | Empresa |
| Aluguel da casa do dono | Sócio |
ex: Se a loja lucrou R$ 5.000 e alguém lança a escola como despesa, o lucro cai para R$ 4.100 e engana banco e fisco.
! Dizer que a soma de patrimônios independentes cria uma nova entidade jurídica. No grupo consolidado há só uma **unidade contábil**, sem nova pessoa jurídica.
= Dois bolsos, duas contabilidades.
@cont|Continuidade: a conta supõe que a empresa vai seguir
Ao preparar os quadros, supõe-se que a empresa continuará funcionando no futuro previsível. Isso muda o **valor** dado às coisas.
| Situação | Como avaliar a máquina |
| Vai continuar | Custo menos depreciação: 60 |
| Vai fechar | O que se consegue vendendo: 25 |
ex: Uma máquina de assar pão vale muito para a padaria que funciona. Se a padaria fecha semana que vem, vale só o que alguém pagar por ela usada.
A suposição cai quando há **intenção ou necessidade** de encerrar as atividades. Nesse caso, a base usada precisa ser divulgada.
! Dizer que a continuidade garante que a empresa não vai falir. É suposição de trabalho, não garantia.
= Vai seguir, vale pelo uso. Vai fechar, vale pela venda.
@prud|Prudência: cautela sem puxar para nenhum lado
A ideia mudou, e a banca explora as duas versões.
| Versão | O que mandava |
| Antiga (Resolução 750) | Entre opções válidas: menor ativo e maior passivo |
| Atual (CPC 00 R2) | Cautela ao julgar com incerteza, **sem viés** |
Por que mudou: esconder ativo de propósito também engana. Quem subavalia hoje mostra um lucro "surpresa" amanhã.
ex: Um processo pode custar entre 40 e 60, com 50 como melhor estimativa. Prudência atual: registra 50. Registrar 80 "por segurança" é distorção, não prudência.
! Afirmar que, pelo CPC 00, a prudência manda subavaliar ativos. Hoje ela **apoia a neutralidade**.
= Prudente é cauteloso, não pessimista.
@fund|Características fundamentais: relevância e representação fidedigna
Sem as duas, a informação não é útil. São obrigatórias juntas.
| Característica | Pergunta | Partes |
| Relevância | Muda a decisão? | Valor preditivo ou confirmatório; materialidade |
| Representação fidedigna | Mostra o que é? | Completa, neutra, livre de erro |
1. **Preditivo**: ajuda a prever (vendas subindo).
2. **Confirmatório**: confirma ou corrige o que se previa (o lucro saiu como esperado).
3. **Material**: grande ou sensível o bastante para influenciar.
ex: Informar que a empresa gastou R$ 12 em clipes é verdadeiro, mas irrelevante. Informar "lucro alto" escondendo um processo enorme é relevante, mas não fidedigno.
! "Livre de erro" quer dizer sem erro no processo e na descrição, não **exato**. Uma estimativa bem explicada é fidedigna.
= Importa e é fiel: as duas, sempre.
@mel|Características de melhoria
Elas deixam melhor uma informação que **já é** relevante e fidedigna. Sozinhas, não salvam informação ruim.
| Característica | Em uma frase |
| Comparabilidade | Dá para comparar anos e empresas |
| Verificabilidade | Outro chegaria a algo parecido |
| Tempestividade | Chegou a tempo de decidir |
| Compreensibilidade | Está clara |
ex: O balanço é perfeito, mas sai dois anos depois: faltou tempestividade. Sai em dia, mas muda de critério todo ano: faltou comparabilidade.
Memorize a dupla pelo verbo: as **fundamentais** definem se serve; as de **melhoria** definem se serve bem.
! Listar materialidade ou neutralidade como melhoria. Materialidade está dentro da relevância; neutralidade, dentro da fidedigna.
! Confundir comparabilidade com uniformidade: comparar não exige que tudo seja igual.
= CVTC: comparar, verificar, tempo, compreender.
@ati|O que é ativo: três partes que a prova testa
**Recurso econômico presente, controlado pela entidade, resultado de eventos passados.** Recurso econômico é um direito com **potencial** de gerar benefício.
1. É presente? Não vale o que só se pretende comprar.
2. A empresa **controla**? Decide o uso e fica com o benefício.
3. Veio de algo que já aconteceu? Compra, contrato, doação.
| Caso | É ativo? | Motivo |
| Máquina alugada por 5 anos | Sim, o direito de uso | Controla o uso |
| Máquina que vai comprar | Não | Não há evento passado |
| Empregado competente | Não | Empresa não controla a pessoa |
ex: O carro financiado e alienado ao banco é ativo de quem dirige: usa e se beneficia dele, embora a propriedade seja do banco.
! Exigir **propriedade**. O que vale é controle.
! Exigir que o benefício seja provável. Pela R2, basta o potencial.
= Eu mando no recurso hoje, por algo que já aconteceu.
@pas|O que é passivo: obrigação sem saída
**Obrigação presente de transferir um recurso econômico, resultado de eventos passados.** Obrigação é o dever que a entidade não tem capacidade prática de evitar.
1. Existe dever com alguém?
2. Cumprir significa entregar dinheiro, bem ou serviço?
3. O fato que gerou o dever já ocorreu?
| Caso | Passivo? |
| Salário de dezembro a pagar | Sim |
| Curso vendido e não dado | Sim, deve o serviço |
| Reforma planejada para maio | Não: dá para desistir |
| Greve que pode acontecer | Não |
ex: A loja anuncia troca grátis de produto há anos, mesmo sem lei que obrigue. Criou nos clientes uma expectativa válida: a obrigação **não formalizada** também conta.
! Tratar intenção da diretoria como passivo. Decidir gastar não é dever.
= Passivo é o que não dá mais para evitar.
@rev|O que ainda vale da Resolução CFC 750
A resolução que listava os "princípios de contabilidade" foi **revogada** desde 2017. As ideias não morreram: foram parar na Estrutura Conceitual (CPC 00) e nos pronunciamentos.
| Antes | Hoje |
| Princípio da competência | Regime de competência no CPC 00 |
| Princípio da prudência | Apoio à neutralidade |
| Registro pelo valor original | Custo histórico, ao lado do valor atual |
ex: A questão diz "segundo o princípio da entidade...". Responda pela ideia (separar empresa e sócio). Se disser "a Resolução 750 está em vigor", é errado.
! Dizer que o CPC 00 é um pronunciamento que prevalece sobre os outros. Em conflito, vale o **pronunciamento específico**, não a Estrutura Conceitual.
= A norma saiu, a ideia ficou.
@mens|Como medir: custo histórico ou valor atual
Reconhecer é decidir **se** entra. Mensurar é decidir **por quanto**.
| Base | O que é | Terreno do exemplo |
| Custo histórico | O que se pagou | 100 |
| Valor justo | O que o mercado pagaria | 300 |
| Valor em uso | Benefício que renderá usando | 260 |
| Custo corrente | O que custaria comprar igual hoje | 310 |
ex: O terreno foi comprado em 2005 por R$ 100 mil. O balanço que usa custo mostra 100, mesmo que hoje valha 300. A base escolhida depende do que é mais útil e da norma de cada item.
Valor justo é preço de **saída** (o que eu receberia vendendo). Custo corrente é preço de **entrada** (o que eu pagaria comprando).
! Dizer que valor justo é o valor em uso. Um olha o mercado; o outro, a própria empresa.
= Histórico olha para trás; atual olha para hoje.
`);
  P("CG.fatos", `
@ato|Ato administrativo e fato contábil
A pergunta é: **o patrimônio mudou agora?** Se mudou, é fato e vai para o registro. Se não, é ato.
| Acontecimento | Ato ou fato |
| Assinar contrato de aluguel | Ato |
| Pagar o primeiro aluguel | Fato |
| Contratar empregado | Ato |
| Terminar o mês trabalhado | Fato: nasce o salário |
| Dar aval | Ato relevante |
ex: Admitir uma pessoa hoje com salário de R$ 3.000 não cria dívida hoje. No fim do mês, com o serviço prestado, a empresa deve R$ 3.000: aí é fato.
Ato **relevante** (aval, fiança) pode virar dívida depois. Por isso vai a nota explicativa ou conta de compensação.
! Dizer que fato contábil é só o que mexe no PL. Trocar dinheiro por carro não muda o PL e é fato.
= Mudou valor ou composição: fato. Só prometeu: ato.
@perm|Fato permutativo: troca sem ganhar nem perder
Permuta é troca. Sai uma coisa, entra outra do mesmo valor, e o PL fica **igual**.
| Fato | O que muda | PL |
| Compra carro à vista 50 | Caixa −50, veículo +50 | = |
| Compra a prazo 30 | Estoque +30, dívida +30 | = |
| Paga fornecedor 30 | Caixa −30, dívida −30 | = |
| Capital com reservas 40 | Capital +40, reserva −40 | = |
ex: Você troca uma nota de R$ 50 por cinco de R$ 10. Mudou a composição da carteira, não a riqueza.
Teste rápido: apareceu alguma **receita ou despesa**? Se não, e não foi com sócio, é permutativo.
! Dizer que pagar dívida diminui o PL porque "sai dinheiro". A dívida some junto.
= Permutativo: o total pode mudar, a riqueza não.
@mod|Fato modificativo: a riqueza muda
Aqui o PL sobe (aumentativo) ou desce (diminutivo), sem troca do outro lado.
| Fato | Conta patrimonial | PL |
| Serviço prestado e recebido, 200 | Caixa +200 | +200 |
| Salário do mês, 80 | Dívida +80 | −80 |
| Depreciação, 10 | Máquina −10 | −10 |
| Perdão de dívida, 50 | Dívida −50 | +50 |
ex: A conta de luz do mês chega: R$ 300. A dívida sobe 300 e nada entra em troca que dure. O PL cai 300 já no mês do consumo, mesmo que o pagamento seja depois.
Quando a luz for paga, será **permutativo**: caixa e dívida descem juntos.
! Achar que o fato diminutivo acontece no pagamento. Acontece quando se consome.
= Modificativo mexe em uma ponta só e a outra ponta é o PL.
@mis|Fato misto: troca e resultado no mesmo ato
Misto (ou composto) é a soma dos dois: há permuta e também ganho ou perda.
1. Mercadoria que custou 100 é vendida por 120 à vista.
2. Troca: estoque −100, caixa +100.
3. Ganho: caixa +20, PL +20.
4. Conclusão: misto **aumentativo**.
| Fato | Troca | Diferença | Tipo |
| Vende por 120 o que custou 100 | 100 | +20 | Aumentativo |
| Paga 105 por dívida de 100 | 100 | −5 | Diminutivo |
| Quita 100 pagando 90 | 90 | +10 | Aumentativo |
ex: Pagar o boleto atrasado de R$ 100 com R$ 5 de juros: R$ 100 é troca, R$ 5 é perda.
! Vender por 100 o que custou 100: não há ganho, então o efeito é permutativo.
= Teve troca e sobrou ou faltou: misto.
? Vende por 70 uma máquina que valia 90 nos livros. Tipo? => Misto diminutivo: PL cai 20.
@div|Dividendo: o PL cai quando se declara, não quando se paga
São dois momentos, e a banca pergunta do segundo.
1. **Declarar** 35: lucros acumulados −35, dividendos a pagar +35. O PL cai 35: modificativo diminutivo.
2. **Pagar** 35: caixa −35, dividendos a pagar −35. PL igual: permutativo.
| Momento | PL | Dívida | Caixa |
| Declara | −35 | +35 | 0 |
| Paga | 0 | −35 | −35 |
ex: Prometer formalmente dividir R$ 350 com os sócios já tira esse valor da empresa no papel, porque agora ela deve.
! Dizer que o pagamento de dividendo já declarado reduz o PL.
! Chamar dividendo de despesa. É destinação do lucro.
= Declarou, encolheu. Pagou, só quitou.
@cap|Dinheiro do sócio aumenta o PL, mas não é receita
Receita é aumento do PL que **não vem dos donos**. Sócio que põe dinheiro aumenta o capital, não o resultado.
1. Sócio deposita R$ 1.000: caixa +1.000, capital +1.000.
2. O PL sobe 1.000: fato modificativo aumentativo.
3. O lucro do ano: continua zero.
| Entrada de dinheiro | É receita? |
| Venda à vista | Sim |
| Sócio integraliza | Não: capital |
| Empréstimo | Não: dívida |
| Adiantamento de cliente | Não: dívida |
ex: Se aporte fosse receita, bastaria o dono depositar dinheiro para a empresa "dar lucro".
! A frase "todo aumento do PL é receita". Falsa por causa do aporte.
= Dono pôs: capital. Cliente pagou por algo entregue: receita.
@form|As quatro fórmulas do lançamento
A fórmula conta **quantas contas** há em cada lado: primeiro os débitos, depois os créditos.
| Fórmula | Débitos | Créditos |
| 1ª | 1 | 1 |
| 2ª | 1 | 2 ou mais |
| 3ª | 2 ou mais | 1 |
| 4ª | 2 ou mais | 2 ou mais |
ex: Compra de 100, metade à vista e metade a prazo. Débito: estoque 100. Créditos: caixa 50 e fornecedores 50. É 1 para 2: **segunda fórmula**.
ex: Paga dívida de 100 com juros de 5. Débitos: fornecedores 100 e juros 5. Crédito: caixa 105. É 2 para 1: **terceira fórmula**.
! Trocar a 2ª com a 3ª. Leia sempre começando pelo débito.
= Ordem 11, 1V, V1, VV: débito primeiro.
@adi|Adiantamento de cliente é dívida, não receita
Receber antes de entregar cria **dever** de entregar. Enquanto isso, o PL não muda.
1. Cliente paga R$ 500 em dezembro por um móvel que sai em janeiro: caixa +500, passivo +500.
2. Em janeiro, entrega: passivo −500, receita +500.
| Adiantamento | Lado | Por quê |
| De cliente (recebi) | Passivo | Devo entregar |
| A fornecedor (paguei) | Ativo | Vou receber |
ex: Vendeu um bolo para sábado e já recebeu. Se não fizer o bolo, tem que devolver: é dívida.
! "Entrou dinheiro, então é receita" ou "saiu dinheiro, então é despesa". Os dois são falsos.
= Quem recebeu antes deve; quem pagou antes tem direito.
`);
  P("CG.regime", `
@comp|Regime de competência: vale a data do fato
Receita entra quando é **ganha** (entrega do bem ou serviço) e despesa quando é **incorrida** (consumida). O dia do dinheiro não importa.
| Fato | Mês do dinheiro | Mês da competência |
| Vendeu em dezembro, recebeu em março | Março | Dezembro |
| Luz de janeiro paga em fevereiro | Fevereiro | Janeiro |
| Seguro anual pago em janeiro | Janeiro | 1/12 em cada mês |
ex: Um pedreiro termina a obra em dezembro e recebe em fevereiro. O trabalho, e portanto a receita, é de dezembro.
Por que assim: só juntando no mesmo período a receita e o esforço que a gerou dá para saber se aquele mês foi bom.
! A palavra "recebimento" no lugar de "entrega". Se a frase liga receita a receber, está descrevendo o regime de caixa.
= Competência pergunta quando aconteceu; caixa pergunta quando pagou.
@cx|Regime de caixa: vale o dia do dinheiro
Só olha o bolso: entrou, soma; saiu, diminui.
| Dezembro | Competência | Caixa |
| Vendeu 1.000, recebeu 600 | +1.000 | +600 |
| Salário 300, paga em janeiro | −300 | 0 |
| Recebeu 200 de venda de novembro | 0 | +200 |
| Total | +700 | +800 |
ex: É o extrato do seu banco: ele não sabe a que mês pertence a conta, só o dia em que o valor passou.
Usa-se na DFC (demonstração dos fluxos de caixa), em controles internos e em alguns tributos. **Não** serve para a DRE (demonstração do resultado).
! Dizer que a empresa pode escolher o regime de caixa na contabilidade. A Lei 6.404 obriga a competência; o caixa pode ser opção só para certos tributos.
= Caixa é extrato; competência é boletim de desempenho.
@conf|Confronto: a despesa acompanha a receita
Gasto ligado diretamente a uma venda entra no **mesmo período** dessa venda.
1. Dezembro: vende R$ 10.000, com comissão de 5%.
2. A comissão de R$ 500 será paga em janeiro.
3. Dezembro mostra receita 10.000 e despesa 500. Janeiro não mostra nada.
| Gasto | Entra junto de |
| Custo da mercadoria vendida | Da venda |
| Comissão | Da venda |
| Aluguel da loja | Do mês, sem venda específica |
ex: Se a mercadoria foi comprada em novembro e vendida em dezembro, o custo dela é despesa de dezembro. Em novembro era estoque.
! Dizer que todo gasto é despesa no mês da compra. Estoque só vira despesa quando sai.
= Receita e o que ela custou andam de mãos dadas.
@ant|Despesa antecipada: paguei e ainda não usei
Se o serviço ainda será recebido, a empresa tem um **direito**. Direito é ativo.
1. Em 1º/12 paga R$ 1.200 por seguro de 12 meses: ativo 1.200.
2. Em 31/12 usou 1 mês: despesa 100.
3. Sobram 11 meses: ativo **1.100**.
| Data | Ativo | Despesa do mês |
| 1º/12 | 1.200 | 0 |
| 31/12 | 1.100 | 100 |
| 31/01 | 1.000 | 100 |
ex: Pagou a academia do ano inteiro: em fevereiro você ainda tem dez meses a usar, e isso vale algo.
! Lançar os 1.200 inteiros como despesa em dezembro. Isso seria regime de caixa.
= Pago e não usado: ativo. Usado e não pago: passivo.
@dif|Receita recebida antes: recebi e ainda devo
Dinheiro que entrou por algo não entregue é **passivo** (adiantamento ou receita diferida). Vira receita aos poucos, com a entrega.
1. Escola recebe R$ 600 por curso de 6 meses: passivo 600.
2. Após 2 meses de aula: receita 200, passivo **400**.
| Situação | Dinheiro | Conta |
| Recebi antes de entregar | Já entrou | Passivo |
| Entreguei antes de receber | Vai entrar | Ativo (clientes) |
ex: Se a escola fechar no segundo mês, teria de devolver os 400. Isso prova que são dívida.
! Dizer que receita antecipada fica no PL. Fica no passivo até a entrega.
= Recebi e não entreguei: devo.
? Assinatura anual de R$ 240 recebida em 1º/10. Receita até 31/12? => 240 ÷ 12 × 3 = 60; passivo de 180.
@dep|Depreciação reduz o lucro sem tirar dinheiro
Depreciação reparte o custo do bem pelos anos de uso. O dinheiro saiu **na compra**; depois, só há registro.
1. Compra máquina de R$ 6.000, útil por 10 anos: caixa −6.000 hoje.
2. Por mês: 6.000 ÷ 120 = R$ 50 de despesa.
3. No caixa do mês: zero.
| Visão | Na compra | Cada mês |
| Caixa | −6.000 | 0 |
| Competência | 0 (é ativo) | −50 |
ex: Você comprou um carro à vista. Todo ano ele vale menos, mas nenhum boleto de "desvalorização" chega.
! Dizer que lucro de 550 significa 550 no banco. Vendas a prazo, depreciação e adiantamentos separam lucro e dinheiro.
= Depreciação dói no lucro, não no caixa.
@mes|Como ratear um valor pelos meses
Quase toda questão de competência se resolve com três contas.
1. Valor por mês: 2.400 ÷ 12 = **200**.
2. Conte os meses usados: pago em 1º/9, até 31/12 são setembro, outubro, novembro e dezembro = **4**.
3. Despesa: 4 × 200 = **800**. Saldo no ativo: 2.400 − 800 = **1.600**.
| Pago em | Meses usados até 31/12 |
| 1º/3 | 10 |
| 1º/7 | 6 |
| 1º/9 | 4 |
| 1º/12 | 1 |
ex: Conte nos dedos incluindo o mês do pagamento quando ele ocorre no dia 1º. De 9 a 12: 12 − 9 + 1 = 4.
! Esquecer de somar 1 e contar só 3 meses, ou contar um mês inteiro quando a apólice começa no dia 16.
= Divide pelo total, multiplica pelos usados, o resto fica no ativo.
? Aluguel de 6 meses, R$ 9.000, pago em 1º/11. Despesa do ano e saldo? => 1.500 por mês × 2 = 3.000; saldo 6.000.
@dfc|Que quadro usa cada regime
| Demonstração | Regime |
| Balanço | Competência |
| DRE (resultado) | Competência |
| DMPL (mutações do PL) | Competência |
| DVA (valor adicionado) | Competência |
| DFC (fluxos de caixa) | **Caixa** |
ex: A empresa vendeu tudo a prazo em dezembro. A DRE mostra lucro de 550; a DFC mostra que só entraram 100. As duas estão certas: respondem a perguntas diferentes.
No setor público há mistura: no orçamento, receita pela **arrecadação** e despesa pelo **empenho**; no patrimônio, competência.
! Dizer que todas as demonstrações seguem a competência. A DFC é a exceção expressa.
= Quatro de competência, uma de caixa.
`);
  P("CG.escr", `
@saldo|Que contas têm saldo devedor
Decore uma regra só: **ativo e despesa crescem no débito**. O resto cresce no crédito. As redutoras fazem o contrário do grupo que reduzem.
| Conta | Cresce no | Saldo |
| Ativo | Débito | Devedor |
| Despesa e custo | Débito | Devedor |
| Passivo e PL | Crédito | Credor |
| Receita | Crédito | Credor |
| Redutora do PL | Débito | Devedor |
ex: Compra de computador por R$ 3.000 à vista. O equipamento chegou: débito. O caixa saiu: crédito.
Débito é **para onde foi** o valor; crédito é **de onde veio**. Não tem relação com bom ou ruim.
! O extrato do banco usa a visão dele: seu depósito é dívida do banco com você, por isso aparece como crédito. Na sua contabilidade, a conta Bancos é debitada.
= Tenho e gastei: débito. Devo, é dos donos e ganhei: crédito.
@redut|Contas redutoras têm saldo trocado
A redutora fica **dentro** do grupo, mas diminuindo. Por isso o saldo é o contrário do normal dele.
1. Máquina: 10.000 (devedor).
2. Depreciação acumulada: 2.000 (**credor**).
3. Valor no balanço: 10.000 − 2.000 = 8.000.
| Redutora | Reduz | Saldo |
| Depreciação acumulada | Ativo | Credor |
| Perda esperada com clientes | Ativo | Credor |
| Ações em tesouraria | PL | Devedor |
| Capital a integralizar | PL | Devedor |
ex: É o "desconto" escrito embaixo do preço na etiqueta: continua sendo do produto, mas com sinal de menos.
! Confundir **depreciação acumulada** (redutora do ativo, credora) com **despesa de depreciação** (resultado, devedora).
= Redutora veste a camisa do grupo e joga contra.
@formula|Segunda fórmula: um débito e vários créditos
Conte as contas de cada lado, sempre começando pelo débito.
1. Compra de R$ 100 em mercadorias, metade à vista.
2. Débitos: Estoque 100. É **uma** conta.
3. Créditos: Caixa 50 e Fornecedores 50. São **duas**.
4. Um para vários: segunda fórmula.
| Fórmula | D / C | Exemplo |
| 1ª | 1 / 1 | Compra à vista |
| 2ª | 1 / vários | Parte à vista, parte a prazo |
| 3ª | vários / 1 | Paga dívida com juros |
| 4ª | vários / vários | Venda mista com impostos |
ex: Pagar o jantar com parte em dinheiro e parte no cartão: um gasto, duas fontes. Segunda fórmula.
! Dizer que a segunda tem dois débitos. Quem tem vários débitos e um crédito é a terceira.
= 1-1, 1-V, V-1, V-V.
## 2
@diario|Diário e Razão: a data e a conta
Os mesmos lançamentos estão nos dois livros, mas **organizados** de jeitos diferentes.
| Livro | Organiza por | Classificação |
| Diário | Data | Cronológico, principal, obrigatório no Código Civil |
| Razão | Conta | Sistemático, principal |
| Caixa, clientes | Detalhe de uma conta | Auxiliar |
ex: Diário: "10/1 compra; 10/1 venda; 11/1 aluguel". Razão, página Caixa: todas as entradas e saídas de caixa do ano, uma abaixo da outra.
O Diário é a agenda do dia a dia; o Razão é o extrato de cada conta.
! Dizer que o Razão é o livro obrigatório do Código Civil. Lá é o **Diário**. O Razão é exigido pela norma contábil e pelo fisco (lucro real).
= Diário por dia; Razão por conta.
@extrin|Formalidades por fora e por dentro
**Extrínseca** é a do livro como objeto. **Intrínseca** é a do que está escrito nele.
| Extrínseca (por fora) | Intrínseca (por dentro) |
| Encadernação | Ordem de data |
| Folhas numeradas | Idioma e moeda nacionais |
| Termos de abertura e encerramento | Sem rasura, entrelinha ou espaço em branco |
| Autenticação | Lançamento completo |
ex: Livro sem número nas folhas: defeito extrínseco. Venda lançada em dólar: defeito intrínseco.
Teste: dá para ver o defeito **sem ler** o lançamento? Então é extrínseco.
! Colocar os termos de abertura e encerramento como intrínsecos por estarem escritos dentro. Eles tratam do livro, não do fato.
= Extrínseca é a capa; intrínseca é o texto.
@resumo|Diário resumido por até 30 dias
Seria inviável lançar cada cupom de um supermercado. A lei aceita **totais**, com três condições.
1. O período do total não passa de **30 dias**.
2. Há livros auxiliares com os detalhes.
3. Os documentos ficam guardados para conferência.
| Lançamento | Pode? |
| Total de vendas do dia, com cupons no auxiliar | Sim |
| Total de 60 dias | Não |
| Total sem detalhe em lugar nenhum | Não |
ex: O mercado lança "vendas de 10/1: R$ 48.000" e mantém o arquivo de cada cupom daquele dia.
Códigos e abreviaturas também são aceitos, se houver livro próprio que os explique. E a escrituração pode ser digital (ECD).
! Dizer que o resumo dispensa o detalhe. Ele só muda o lugar do detalhe.
= Resumo de até 30 dias, com o miúdo guardado.
## 3
@erro|Como corrigir um lançamento errado
Nunca se apaga nem rasura: corrige-se com **outro lançamento**.
| Técnica | O que faz | Exemplo |
| Estorno | Inverte e anula tudo | Compra lançada duas vezes |
| Transferência | Leva para a conta certa | Era Luz, foi em Água |
| Complementação | Acerta o valor | Lançou 100, era 1.000: mais 900 |
| Ressalva | Corrige o histórico | "Digo, nota 132" |
1. Errado: D Água 200 / C Caixa 200, mas a conta era de luz.
2. Transferência: **D Luz 200 / C Água 200**.
3. Resultado: Água zera, Luz fica com 200, Caixa não é tocado.
ex: É como mover a despesa de uma coluna para a outra no caderno, deixando a anotação do movimento.
! Fazer só o estorno e esquecer o lançamento certo: o fato some da contabilidade.
= Repetiu: estorna. Conta trocada: transfere. Valor errado: complementa.
@balanc|O que o balancete não enxerga
O balancete só confere se **devedores = credores**. Qualquer erro que mantenha a igualdade passa invisível.
| Erro | Acusa? |
| Débito 100, crédito 1.000 | Sim |
| Só um lado lançado | Sim |
| Conta trocada | Não |
| Fato esquecido ou repetido | Não |
| Débito e crédito invertidos | Não |
| Mesmo valor errado dos dois lados | Não |
ex: Esqueceu de lançar uma compra de R$ 500. Faltaram 500 no débito **e** 500 no crédito: a soma continua igual.
Conta do exemplo: Caixa 500 + Estoque 300 + Despesa 200 = 1.000. Fornecedores 400 + Capital 500 + Receita 100 = 1.000.
! "Balancete fechado prova que a contabilidade está correta." Prova só a igualdade.
= O balancete é balança: vê peso, não vê troca de etiqueta.
@encerra|Encerramento: zerar o resultado do ano
Receitas e despesas medem **um período**. No fim do ano são zeradas para o próximo começar limpo.
1. Receita 1.000 (credora): D Receita / C Resultado 1.000.
2. Despesas 700 (devedoras): D Resultado / C Despesas 700.
3. Sobra 300 no resultado: lucro.
4. D Resultado / C Lucros acumulados 300: vai ao PL.
| Conta | Depois de encerrar |
| Vendas, salários, aluguel | Zero |
| Caixa, dívidas, capital | Continuam |
ex: O hodômetro parcial do carro é zerado a cada viagem; o total continua. Resultado é o parcial, patrimônio é o total.
! Dizer que as contas patrimoniais são encerradas. Elas passam o saldo adiante.
! Balancete **depois** do encerramento só tem contas patrimoniais.
= Resultado zera, patrimônio segue.
@teoria|Contas diferenciais na teoria materialista
Integral é o que existe por si: bens, direitos e obrigações. Diferencial é o que nasce da **diferença**: PL, receitas e despesas.
| Conta | Patrimonialista | Materialista |
| Caixa | Patrimonial | Integral |
| Fornecedores | Patrimonial | Integral |
| Capital social | Patrimonial | **Diferencial** |
| Receita | Resultado | Diferencial |
ex: Você consegue apontar o dinheiro e o boleto (integrais). O "quanto é meu" só aparece fazendo a conta (diferencial).
A única conta que muda de turma entre as duas teorias é o **PL**: patrimonial em uma, diferencial na outra. É nela que a banca pergunta.
! Dizer que capital é conta integral por estar no balanço.
= Aponto com o dedo: integral. Preciso calcular: diferencial.
`);
  P("CG.estoq", `
@menor|Menor entre custo e valor realizável líquido
O estoque não pode valer mais do que ele vai render. Por isso se compara o **custo** com o que se consegue vendendo, o **VRL** (valor realizável líquido), e fica o menor.
| Produto | Custo | VRL | No balanço | Perda |
| A | 100 | 90 | 90 | 10 |
| B | 100 | 130 | 100 | 0 |
ex: Celular comprado por R$ 1.000 saiu de linha e só vende por R$ 800 líquidos. O estoque cai para 800 e os 200 vão para o resultado agora, não quando vender.
Se o VRL é maior (130), **não** se registra ganho: o lucro só aparece na venda.
! Compensar a perda de A com a sobra de B. A comparação é, em regra, item a item.
= No estoque, o menor manda.
@vrl|Como calcular o VRL
VRL é o que sobra limpo da venda, no curso normal do negócio.
1. Preço de venda estimado: 120.
2. Menos o que falta para terminar: −15.
3. Menos o que se gasta para vender (comissão, frete): −10.
4. VRL = **95**.
| Custo do produto | Registra |
| 90 | 90 |
| 100 | 95, com perda de 5 |
ex: Móvel sem verniz: vende por R$ 120, precisa de R$ 15 de verniz e R$ 10 de entrega. Rende 95.
VRL é diferente de valor justo: o VRL olha a venda **desta empresa**; o valor justo olha o mercado em geral.
! Esquecer os gastos de venda e comparar o custo com os 120.
= Preço menos o que falta gastar para fazer e para vender.
? Preço 200, falta 30, venda 20, custo 160. Quanto registra? => VRL 150; registra 150, perda de 10.
@custo|O que entra no custo da compra
Pergunte: **foi preciso gastar isso para a mercadoria chegar pronta para vender, e não vou recuperar?** Se sim, entra.
1. Preço: 1.000.
2. ICMS recuperável de 180: sai, porque volta como crédito.
3. Frete da compra: +50.
4. Custo = 1.000 − 180 + 50 = **870**.
| Entra | Não entra |
| Frete e seguro da compra | ICMS que gera crédito |
| Imposto de importação | Desconto comercial (reduz) |
| IPI de quem não compensa | Frete da venda |
ex: Quem compra geladeira para revender compensa o ICMS. Já o consumidor final não compensa: para ele o custo é o preço cheio.
! IPI para comércio: não recupera, então **soma** ao custo. Para indústria contribuinte, recupera.
= Gastei para trazer e não volta: é custo.
@fora|O que nunca entra no estoque
São gastos que não melhoram nem trazem o produto ao ponto de venda.
| Gasto | Vai para |
| Desperdício **anormal** | Despesa |
| Armazenagem comum do produto pronto | Despesa |
| Comissão e frete de venda | Despesa com vendas |
| Administração geral | Despesa administrativa |
| Juros embutidos na compra a prazo | Despesa financeira |
ex: Na padaria, 2% de farinha perdida no processo é normal e entra no custo do pão. Um saco inteiro molhado pela chuva é anormal: despesa.
Armazenagem só entra se for **necessária entre etapas** da produção, como o vinho que precisa envelhecer.
! Dizer que todo desperdício é despesa. O normal é custo.
= Anormal, venda e administração: fora.
@rev|Reversão da perda, com teto no custo
Se o preço se recupera, a perda é desfeita, mas o estoque **nunca passa do custo**.
1. Custo 100, VRL caiu a 90: perda 10.
2. No ano seguinte o VRL vai a 130.
3. Reversão: só os 10 perdidos. Estoque volta a **100**.
| VRL novo | Estoque | Reversão |
| 95 | 95 | 5 |
| 100 | 100 | 10 |
| 130 | 100 | 10 |
ex: É elástico preso: encolheu, pode voltar ao tamanho original, nunca maior.
Exceção de lógica: matéria-prima não é reduzida se o produto pronto ainda será vendido pelo custo ou acima. Farinha mais barata não importa se o pão segue lucrativo.
! Registrar 130 e lucro de 40. Ganho só na venda.
= Volta até o custo e para.
## 2
@peps|PEPS: o primeiro que entra é o primeiro que sai
Compras: 10 unidades a R$ 10; depois 10 a R$ 12. Vendeu 15.
1. Saem as 10 mais antigas: 10 × 10 = 100.
2. Faltam 5, da segunda compra: 5 × 12 = 60.
3. CMV (custo da mercadoria vendida) = **160**.
4. Sobram 5 a 12 = **60**.
| Conferência | Valor |
| CMV | 160 |
| Estoque final | 60 |
| Soma = compras | 220 |
ex: A geladeira do mercado: o leite antigo fica na frente e sai antes.
Com PEPS, o estoque final fica com os preços **mais recentes**.
! Calcular o estoque final com as unidades antigas. No PEPS, o que sobra é o novo.
= Sai o velho, sobra o novo.
@media|Média móvel: refaz a cada compra
1. Compras: 100 + 120 = 220 por 20 unidades.
2. Média: 220 ÷ 20 = **11**.
3. Venda de 15: 15 × 11 = 165.
4. Sobram 5 × 11 = 55.
5. Entram 5 a 13 = 65: nova média (55 + 65) ÷ 10 = **12**.
| Tipo | Quando calcula |
| Média móvel | A cada entrada |
| Média fixa | Uma vez, no fim do período |
ex: Você mistura no tanque gasolina de R$ 5 com a de R$ 6: cada litro passa a custar o preço misturado.
! Tirar a média simples dos preços, (10 + 12) ÷ 2, quando as quantidades são diferentes. Use sempre valor total ÷ quantidade total.
! Achar que a **venda** muda a média. Só a compra muda.
= Total em reais dividido pelo total de unidades.
? 10 a R$ 8 e 30 a R$ 12. Média? => (80 + 360) ÷ 40 = 11.
@ueps|UEPS: cai no cálculo, mas é proibido
UEPS é "último que entra, primeiro que sai". Com as mesmas compras (10 a 10 e 10 a 12) e venda de 15:
1. Saem as 10 novas: 10 × 12 = 120.
2. Mais 5 antigas: 5 × 10 = 50.
3. CMV = **170**; sobram 5 a 10 = 50.
| Método | CPC 16 | Fisco federal |
| PEPS | Aceita | Aceita |
| Média | Aceita | Aceita |
| Custo específico | Aceita | Aceita |
| UEPS | **Proíbe** | **Proíbe** |
Por que se proíbe: o estoque fica com preços velhos, longe da realidade, e o lucro cai quando os preços sobem.
ex: Pilha de areia: retira-se do topo, o que chegou por último. Fisicamente ocorre; na contabilidade, não vale.
! A questão pode pedir a conta mesmo assim. Calcule, mas não diga que é permitido.
= UEPS se calcula, não se usa.
@infla|Preços subindo: quem dá mais lucro
Use as contas dos três métodos para a mesma venda, que rendeu 300:
| Método | CMV | Lucro | Estoque final |
| PEPS | 160 | 140 | 60 |
| Média | 165 | 135 | 55 |
| UEPS | 170 | 130 | 50 |
A lógica: no PEPS sai o **velho e barato**, então o custo é menor e o lucro maior. O que sobra é o novo e caro.
ex: Se você vende primeiro o que comprou barato, parece que lucrou mais. O gasto alto ficou no estoque para depois.
! Com preços **caindo**, tudo se inverte: o PEPS dá o menor lucro. Com preços estáveis, os três dão igual.
! CMV + estoque final é sempre 220. Se a soma não fechar, há erro de conta.
= Preço sobe, PEPS sorri: lucro, estoque e imposto maiores.
@cmv|CMV pela fórmula do inventário periódico
Quem não controla cada saída conta o estoque no fim e deduz o que saiu.
1. Tinha no começo: 100.
2. Comprou (líquido de devoluções e descontos): +500.
3. Contou no fim: −80.
4. CMV = 100 + 500 − 80 = **520**.
| Inventário | Como sabe o CMV |
| Permanente | A cada venda |
| Periódico | Só no fim, pela fórmula |
ex: Havia 10 ovos, comprou 30 e sobraram 8. Usou 32, mesmo sem anotar cada omelete.
Compras líquidas = compras + frete − devoluções − abatimentos − tributos recuperáveis.
! No periódico, furto e quebra se escondem no CMV, porque tudo o que não está na contagem é tratado como vendido.
= Tinha, mais comprei, menos sobrou.
? CMV 700, estoque inicial 150, final 200. Compras? => 700 + 200 − 150 = 750.
@erro|Erro no estoque final: efeito em dois anos
Siga a fórmula: o estoque final entra **subtraindo** do CMV.
1. Estoque final certo 80, registrado 90 (10 a mais).
2. CMV: 520 passa a 510: menor em 10.
3. Lucro do ano: maior em 10.
4. No ano seguinte, os 90 viram estoque inicial: CMV maior em 10, lucro menor em 10.
| Erro no final | Este ano | Ano seguinte |
| A mais | Lucro maior | Lucro menor |
| A menos | Lucro menor | Lucro maior |
ex: Contar duas vezes a mesma caixa "esconde" um gasto hoje, e ele aparece amanhã.
Somando os dois anos, o lucro total fica certo. O erro se compensa sozinho.
! Dizer que estoque **inicial** a mais aumenta o lucro. Ele aumenta o CMV e reduz o lucro.
= Final e lucro andam juntos; inicial e lucro, ao contrário.
`);
})();
