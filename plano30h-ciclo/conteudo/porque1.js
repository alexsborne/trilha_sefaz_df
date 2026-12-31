/* Resposta direta, conceitos e exemplo de cada questão de Legislação Tributária, parte 1. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("LT.ricms", `
~fg | Fato gerador | é o acontecimento que faz o imposto nascer | no ICMS, a saída da mercadoria vendida pela loja
~circ | Circulação jurídica | é a troca de dono da mercadoria, e não a mudança de lugar | vender a TV circula; mudar a TV de prateleira, não
~auton | Autonomia dos estabelecimentos | cada loja da empresa tem inscrição, livros e notas próprios | matriz e filial fazem escrituração separada
~imp | ICMS na importação | cobra-se de qualquer pessoa que traga bem do exterior, mesmo sem ser comerciante | o turista que importa uma moto para uso próprio paga
~desemb | Desembaraço aduaneiro | é a liberação da mercadoria pela alfândega | o contêiner só sai do porto depois dele
~base | Base de cálculo | é o valor sobre o qual se aplica a alíquota | venda de R$ 1.000 a 20%: a base é R$ 1.000
~ipib | IPI fora da base do ICMS | só fica fora se a venda for entre contribuintes, para revenda ou industrialização, e for fato gerador dos dois impostos | fábrica vende à loja que revende: fora. Vende ao consumidor: dentro
~dentro | Cálculo por dentro | o imposto faz parte do próprio preço que serve de base | R$ 400 sem imposto, a 20%: 400 ÷ 0,80 = 500
~st | Substituição tributária para frente | a fábrica paga o próprio ICMS e, adiantado, o das vendas seguintes | na venda da fábrica já vem pago o imposto do bar
~mva | Margem de valor agregado (MVA) | é o percentual somado ao preço para estimar o preço final | R$ 200 com margem de 50%: R$ 300
~difal | DIFAL | é a diferença entre a alíquota interna do destino e a interestadual, e fica com o estado de destino | interna de 20% menos interestadual de 7%: 13% para o DF
~contrib | Contribuinte e não contribuinte do ICMS | contribuinte vende com habitualidade e tem inscrição; não contribuinte só consome | o mercado é contribuinte; você, em casa, não é
~cred | Crédito de ICMS | é o imposto pago na compra, que se desconta do devido na venda | comprou com R$ 70 de ICMS e deve R$ 120: paga R$ 50
~estorno | Estorno de crédito | é cancelar o crédito da compra porque não haverá venda tributada | a mercadoria estragou: o crédito dela é devolvido
~exp | Exportação no ICMS | não paga na saída e mantém o crédito das compras | exportou móveis: imposto zero e crédito da madeira conservado
~confaz | CONFAZ | é o conselho que reúne as fazendas dos estados e do DF e aprova benefícios de ICMS por convênio | reduzir o ICMS do arroz depende de convênio
~quor | Quóruns do CONFAZ | conceder benefício exige todos os presentes; revogar exige quatro quintos | 25 presentes: 25 votos para dar e 20 para tirar
~destj | Destinatário jurídico | é quem de fato adquiriu o bem importado; o imposto vai ao estado dele | entrou por Santos, comprador de Brasília: ICMS do DF
~refe | Fornecimento de alimentação | bar e restaurante pagam ICMS sobre o total, com o serviço incluído | conta de R$ 100: base de R$ 100 e nada de ISS
~selet | Seletividade | alíquota menor para o essencial e maior para o supérfluo | feijão paga menos que perfume
~perm | Crédito do ativo permanente | o ICMS da máquina é creditado em 48 parcelas mensais, na proporção das saídas tributadas | ICMS de R$ 4.800: até R$ 100 por mês
~frete | Frete na base | entra na base quando o vendedor transporta, mesmo cobrado em separado | móvel de R$ 1.000 e frete de R$ 100: base de R$ 1.100
~dif | Diferimento | é adiar o pagamento para uma etapa seguinte; o imposto continua devido | o leite sai sem pagar e o laticínio paga depois
~isen | Isenção | a lei dispensa o pagamento | por convênio, certo remédio sai sem ICMS
~desc | Desconto incondicional | é dado na nota, sem depender de nada futuro, e sai da base | R$ 1.000 com R$ 100 de desconto na nota: base de R$ 900
~aliqi | Alíquota interestadual | é a usada entre estados: 12% em regra, 7% do Sul e Sudeste para as demais regiões e o Espírito Santo, 4% para importados | do DF para São Paulo: 12%. De São Paulo para o DF: 7%
~presum | Base presumida | é o preço final estimado na substituição tributária; se a venda sai por menos, devolve-se a diferença | presumiu R$ 300 e vendeu por R$ 250: recupera o imposto de R$ 50
~imunl | Imunidade dos livros | a Constituição proíbe impostos sobre livros, jornais, periódicos e o papel de impressão | o livro digital também não paga
~alheio | Bem alheio à atividade | é o que não serve ao negócio; não gera crédito | carro da família comprado em nome da loja
aut1/1 circ,fg,auton | Errado: mandar mercadoria de uma loja para outra do mesmo dono não é venda, então o ICMS não nasce. | =
aut1/2 imp,contrib,desemb | Certo: na importação o ICMS alcança qualquer pessoa e qualquer finalidade, inclusive uso próprio. | =
aut1/3 ipib,base | Errado: o comprador é consumidor final, por isso o IPI entra na base do ICMS. | =
aut1/4 dentro,base | Certo: o preço com imposto é 400 ÷ 0,80 = R$ 500, e 20% de R$ 500 são R$ 100. | =
aut1/5 st,mva | Certo: o imposto da cadeia é R$ 60, a fábrica já deve R$ 40 pela própria venda e retém os R$ 20 que faltam. | =
aut1/6 difal,contrib | Errado: se o comprador não é contribuinte, quem recolhe a diferença é a empresa vendedora. | =
aut1/7 exp,estorno,cred | Errado: a exportação é a exceção em que se vende sem imposto e se mantém o crédito. | =
aut1/8 confaz,quor | Errado: unanimidade é para conceder benefício; para revogar bastam quatro quintos dos presentes. | =
aut1b/1 fg | Errado: vale a alíquota do dia da saída, 30 de dezembro, porque foi ali que o imposto nasceu. | =
aut1b/2 imp,destj | Certo: o ICMS da importação é do estado de quem comprou, não do estado do porto. | =
aut1b/3 refe,base | Errado: no restaurante não se divide a conta; o ICMS incide sobre tudo e o ISS não aparece. | =
aut1b/4 selet | Errado: energia é essencial, e o STF proibiu cobrar dela mais que a alíquota geral. | =
seec2020/98 perm,cred | Certo: a máquina é ativo permanente, e o crédito dela sai em 48 parcelas. | =
seec2020/100 auton | Certo: cada estabelecimento tem a própria escrituração, salvo quando a norma permite centralizar. | A empresa tem loja em Taguatinga e no Gama. Cada uma registra as próprias entradas e saídas, em livros separados, mesmo com um só dono.
seec2020/142 frete,base | Errado: frete feito pelo próprio vendedor entra na base, ainda que cobrado em linha separada. | Sofá de R$ 1.000, entregue pela loja por mais R$ 100. A base do ICMS é R$ 1.100 e, a 20%, o imposto é R$ 220.
mais1/1 dif,isen | Errado: diferir só adia o pagamento; quem dispensa é a isenção. | =
mais1/2 desc,base | Certo: o desconto já dado na nota reduz o preço, e a base é o preço reduzido. | =
mais1/3 aliqi | Errado: saindo do DF a alíquota comum é 12%; os 7% valem no sentido contrário. | =
mais1/4 aliqi | Certo: resolução do Senado fixou 4% para o importado que circula entre estados. | Loja do DF compra de Santa Catarina um celular importado por R$ 1.000. O ICMS interestadual é R$ 40, e não R$ 70.
mais1/5 fg | Errado: o imposto nasceu na saída, e o furto posterior não apaga o que já ocorreu. | A mercadoria vendida sai às 8h e é furtada às 11h. O ICMS nasceu às 8h e continua devido.
mais1/6 estorno,cred | Certo: sem venda futura não haverá débito, então o crédito da compra precisa ser cancelado. | =
mais1/7 st,presum | Errado: o STF garantiu a devolução quando a venda real sai por menos que o valor presumido. | =
mais1/8 st,mva | Certo: 150 × 20% = 30; tirando os 20 da própria fábrica, sobram R$ 10 a reter. | A fábrica cobra R$ 100 e recolhe R$ 30: R$ 20 dela e R$ 10 da loja. Quando a loja vender ao consumidor, não recolhe de novo.
mais1/9 ipib | Errado: aqui estão as três condições, então o IPI fica fora da base. | =
mais1/10 imunl | Certo: a Constituição tira o livro e o papel dele do alcance dos impostos. | =
mais1/11 cred,alheio | Errado: carro de uso da família não serve à atividade da empresa e não dá crédito. | =
mais1/12 difal,contrib | Certo: o comprador contribuinte tem inscrição e apuração, por isso ele mesmo recolhe a diferença. | =
`);
  W("LT.riss", `
~iss | ISS | é o imposto do município e do DF sobre a prestação de serviços da lista nacional | conserto, consultoria e limpeza
~prep | Atividade preponderante | é a principal da empresa; para o ISS ela não importa | a loja de móveis que faz um conserto paga ISS do conserto
~expo | Exportação de serviço | só há quando o resultado do serviço ocorre fora do Brasil | programa feito aqui e usado só em Lisboa
~estab | Estabelecimento prestador | é o lugar com estrutura real de trabalho, fixo ou temporário, com qualquer nome | sala alugada por três meses com equipe
~local | Local do ISS | em regra é o do estabelecimento prestador; a lei lista exceções pagas onde o serviço é feito | advocacia: sede. Vigilância, limpeza e obra: local do serviço
~tomador | Tomador | é quem contrata e recebe o serviço | o condomínio que chama o eletricista
~ret | Retenção na fonte | quem paga desconta o imposto do prestador e o entrega ao fisco | serviço de R$ 1.000: paga R$ 950 e recolhe R$ 50
~resp | Responsável | paga ao fisco um imposto que é de outra pessoa | o hospital que recolhe o ISS da clínica contratada
~imune | Entidade imune | não paga impostos sobre o que é dela, mas continua obrigada a reter os de terceiros | a igreja que contrata uma reforma
~auto | Autônomo | trabalha por conta própria e, no ISS, paga valor fixo por período | dentista com R$ 5 mil ou R$ 20 mil no mês: mesma quantia
~uni | Sociedade uniprofissional | reúne profissionais da mesma área e paga valor fixo por profissional | três dentistas: três cotas fixas
~resid | Alíquota residual | é a que se aplica ao que não tem regra própria | no DF, 5% para o serviço fora das listas de 2% e 3%
~arb | Arbitramento | é calcular a base por comparação quando os registros faltam ou não merecem confiança | oficina sem notas medida por oficinas iguais
~estim | Estimativa | é fixar antes o valor devido, em atividade temporária ou difícil de controlar | parque que fica um mês na cidade
~lim | Limites do ISS | mínimo de 2% e máximo de 5%, com poucas exceções ao mínimo | consultoria a 1%: proibido
~empre | Trabalho com vínculo | o serviço do empregado não paga ISS, porque não é feito por conta própria | contador com carteira assinada
aut2/1 iss,prep | Errado: o ISS olha o serviço prestado, e não o ramo principal da empresa. | =
aut2/2 expo | Errado: a sala limpa fica em Brasília, logo o resultado é aqui e há ISS, não importa quem pague. | =
aut2/3 estab | Certo: basta haver estrutura real de trabalho, ainda que temporária e sem inscrição. | =
aut2/4 local | Certo: vigilância é exceção à regra; paga-se onde está o bem vigiado, no Gama. | =
aut2/5 imune,ret,resp | Errado: o ISS retido é do prestador; a entidade imune só o separa e entrega. | =
aut2/6 auto,ret | Certo: o autônomo inscrito já paga valor fixo, e reter de novo cobraria duas vezes. | =
aut2/7 ret,resp | Errado: o prestador já recebeu com desconto; quem deve agora é o tomador que reteve. | =
aut2/8 resid | Certo: 5% é a alíquota do que sobra, depois das listas com percentuais menores. | =
aut2/9 uni | Errado: conta-se o número de profissionais, não o faturamento. | =
aut2/10 arb | Errado: arbitramento é para quem não tem registro confiável, não para quem está em ordem. | =
seec2020/99 arb | Certo: comparar com prestadores iguais, no mesmo período, é uma forma aceita de achar a base. | =
seec2020/143 tomador,resp | Errado: basta ser pessoa jurídica que contrata a obra; não precisa ser contribuinte de ISS. | =
mais1/1 empre,iss | Errado: o empregado trabalha subordinado, e a lei tira esse trabalho do ISS. | João, contador com carteira assinada, não gera ISS. O escritório de Maria, contratado para a mesma tarefa por R$ 2.000, gera.
mais1/2 local,estab | Certo: a regra é o lugar do estabelecimento prestador e, na falta dele, o domicílio do prestador. | =
mais1/3 estim,arb | Certo: a estimativa vem antes, para atividade difícil de acompanhar. | O parque de diversões fica um mês em Brasília. O fisco fixa de antemão R$ 3.000 de ISS, sem esperar a contagem dos ingressos.
mais1/4 expo | Errado: o que decide é onde o resultado aparece, e não a origem do pagamento. | =
mais1/5 iss | Certo: vale o serviço realmente feito, qualquer que seja o nome escrito na nota. | =
mais1/6 auto | Errado: o autônomo paga quantia fixa por período, sem olhar o valor dos recibos. | =
mais1/7 ret,tomador | Certo: o tomador tira o imposto do preço e recolhe; o custo é do prestador. | =
mais1/8 lim | Errado: consultoria não está entre as exceções, então o mínimo é 2%. | Consultoria de R$ 10 mil: o ISS pode ir de R$ 200 a R$ 500. Cobrar R$ 100 (1%) desrespeita o piso nacional.
mais1/9 estab | Certo: espaço alugado, equipe e telefone formam uma unidade de trabalho, ainda que por três meses. | =
mais1/10 imune,ret | Errado: o dinheiro retido é do prestador, e a entidade tem de repassá-lo. | =
`);
  W("LT.lc116", `
~taxat | Lista taxativa | só paga ISS o serviço que está na lista da LC 116/2003 | serviço novo sem item parecido fica sem ISS
~extens | Interpretação extensiva | dentro de cada item entra o serviço igual com outro nome | “tarifa de renovação” que é, na prática, cadastro bancário
~fazer | Obrigação de fazer e de dar | serviço é fazer algo por alguém; alugar é apenas entregar o uso de um bem | consertar o carro é fazer; alugar o carro é dar
~soft | ISS no software | o STF manda cobrar ISS do licenciamento, seja de prateleira ou sob encomenda | assinatura de editor de textos: ISS
~misto | Serviço com mercadoria | em regra é só ISS sobre tudo; se a lista ressalva as peças, elas pagam ICMS | oficina: mão de obra com ISS e peças com ICMS
~indenc | Industrialização por encomenda | se o bem volta para produção ou venda, é etapa da cadeia e não paga ISS | cortar chapas que a fábrica usará em geladeiras
~local | Local do ISS | em regra é o do estabelecimento prestador | advocacia de Brasília para cliente de Palmas: DF
~exc | Exceções do local | obra, limpeza, vigilância e outras da lista pagam onde o serviço é feito | firma de Goiás limpa escola no DF: ISS do DF
~toma | Domicílio do tomador | regra criada para planos de saúde e cartões e derrubada pelo STF por falta de clareza | operadora de Barueri: ISS de Barueri
~piso | Piso de 2% | nenhum benefício pode levar a carga do ISS abaixo disso, salvo as exceções da lei | 4% com base reduzida a 25% dá 1%: nulo
~resp | Responsável pelo ISS | o tomador indicado em lei deve imposto, multa e acréscimos, tenha ou não retido | o condomínio que esqueceu de reter
~trans | Transição do ISS | entre 2029 e 2032 a alíquota cai aos poucos, e em 2033 o ISS acaba | 5% vira 4,5% em 2029
~juros | Juros e tarifas bancárias | juros e acréscimos ficam fora do ISS; a tarifa pelo serviço entra | empréstimo: juros sem ISS e tarifa de cadastro com ISS
aut2/1 taxat,extens | Certo: não se cria item novo, mas cada item alcança o serviço equivalente com outro nome. | =
aut2/2 fazer | Errado: só alugar a máquina é obrigação de dar, e o STF proíbe ISS nesse caso. | =
aut2/3 soft | Errado: essa divisão foi abandonada em 2021; hoje os dois tipos pagam ISS. | =
aut2/4 misto | Certo: o item da lista ressalva as peças, por isso a conta é dividida. | =
aut2/5 indenc | Certo: se o bem ainda vai seguir na produção ou ser vendido, não é serviço final. | =
aut2/6 toma,local | Errado: o STF derrubou a regra, e o imposto fica com o município do prestador. | =
aut2/7 piso | Certo: o piso de 2% vale para qualquer caminho, seja isenção, redução de base ou crédito. | =
aut2/8 resp | Errado: ele responde mesmo sem ter retido; senão bastaria não reter para escapar. | =
aut2/9 local | Errado: advocacia segue a regra geral, então o ISS é de Brasília. | =
aut2/10 trans | Certo: cai 10% de 5%, que é 0,5 ponto; sobram 4,5%. | =
sefazce2021/125 juros | Errado: a lei tira os juros e os acréscimos do ISS; só as tarifas pagam. | =
sefazce2021j/152 exc,local | Errado: obra é exceção; o ISS fica onde o prédio é erguido. | Construtora de Goiânia ergue um prédio em Brasília por R$ 1 milhão. O ISS vai para o DF, mesmo com a sede em Goiás.
mais1/1 exc | Errado: limpeza está entre as exceções e paga no local em que é feita. | =
mais1/2 piso | Certo: a própria LC 116/2003 declara nula a lei que baixa a carga além do permitido. | =
mais1/3 taxat,extens | Errado: só lei complementar nacional acrescenta item à lista. | Um município inclui na lei local um serviço que não existe na lista. A cobrança cai, ainda que a Câmara tenha aprovado.
mais1/4 resp | Certo: a lei local pode mandar o tomador pagar tudo, com multa e acréscimos. | =
mais1/5 misto | Errado: quando o item ressalva as peças, elas pagam ICMS e só a mão de obra paga ISS. | =
mais1/6 soft | Certo: há criação e suporte humanos, então o programa é tratado como serviço. | Uma empresa assina editor de fotos por R$ 50 ao mês. O programa é igual para todos e, mesmo assim, paga ISS, não ICMS.
mais1/7 fazer | Errado: carro sem motorista é aluguel puro, fora do ISS pela Súmula Vinculante 31. | =
mais1/8 toma,local | Certo: a lei não deixava claro quem era o tomador, e o STF devolveu o ISS ao local do prestador. | Operadora de Barueri tem cliente em Brasília. O ISS é de Barueri, porque a regra do domicílio do cliente caiu.
`);
  W("LT.sn", `
~rb | Receita bruta | é o total vendido, menos só vendas canceladas e descontos incondicionais; despesa não entra | vendeu R$ 100 mil e cancelou R$ 5 mil: R$ 95 mil
~me | Microempresa (ME) | receita bruta anual de até R$ 360 mil | padaria que vende R$ 300 mil por ano
~epp | Empresa de pequeno porte (EPP) | acima de R$ 360 mil e até R$ 4,8 milhões por ano | loja que vende R$ 400 mil
~sn | Simples Nacional | é o regime que reúne vários tributos em um só pagamento, para ME e EPP | uma guia por mês em vez de oito
~das | DAS | é a guia única do Simples | o boleto mensal com tributos federais, ICMS e ISS
~sub | Sublimite de R$ 3,6 milhões | acima dele, ICMS e ISS saem da guia única, mas a empresa continua no Simples | mercado com R$ 4 milhões
~ved | Vedações ao Simples | situações que impedem a opção, qualquer que seja o tamanho | ter outra empresa como sócia
~susp | Exigibilidade suspensa | a dívida existe, mas não pode ser cobrada por enquanto | parcelamento em dia
~efet | Alíquota efetiva | (receita de 12 meses × alíquota nominal − parcela a deduzir) ÷ receita de 12 meses | R$ 200 mil a 7,3%, menos R$ 5.940: 4,33%
~excl | Exclusão por excesso | passou do limite em até 20%: sai em janeiro; passou de 20%: sai no mês seguinte | corte de R$ 5,76 milhões
~orient | Fiscalização orientadora | primeira visita só orienta em temas como trabalho e saúde, mas não em tributos | falta de aviso sanitário: orienta. Venda sem nota: autua
~credsn | Crédito de compra do Simples | o comprador aproveita só o ICMS que o vendedor realmente pagou | ICMS de 1,8% sobre R$ 1.000: R$ 18
~empate | Empate ficto | a pequena empresa pode cobrir o melhor preço se estiver até 10% acima, ou 5% no pregão | pregão com R$ 100 mil: até R$ 105 mil
~fora | Tributos fora do DAS | alguns são pagos à parte, como o ICMS e a COFINS da importação e a substituição tributária | loja do Simples que importa uma vitrine
~acess | Obrigação acessória | é o dever de emitir nota, escriturar e declarar | entregar a declaração anual
~coop | Cooperativa de consumo | é a única cooperativa que a LC 123/2006 aceita | cooperativa que vende alimentos aos associados
~prop | Limite proporcional | no ano de abertura, conta-se R$ 400 mil por mês de atividade | aberta em outubro: 3 meses, R$ 1,2 milhão
~fr | Fator r | é a folha de salários dividida pela receita; com 28% ou mais, usa-se o Anexo III | folha de R$ 60 mil e receita de R$ 200 mil: 30%
aut3/1 rb,me,epp | Errado: o limite olha o total vendido, R$ 400 mil, e não o que sobrou depois das despesas. | =
aut3/2 ved,sn | Certo: ter outra pessoa jurídica como sócia impede o Simples, por menor que seja a receita. | =
aut3/3 susp,ved | Errado: dívida parcelada e em dia está suspensa, e só a dívida cobrável impede a opção. | =
aut3/4 sub,das | Certo: R$ 4 milhões passam do sublimite, mas não do teto de R$ 4,8 milhões. | =
aut3/5 efet | Certo: (21.900 − 5.940) ÷ 300.000 = 5,32%. | =
aut3/6 excl | Errado: R$ 6 milhões passam de R$ 5,76 milhões, então a saída é já em outubro. | A empresa chega a R$ 6 milhões em setembro e sai do Simples em outubro. Se tivesse parado em R$ 5,5 milhões, sairia só em janeiro.
aut3/7 orient | Errado: a visita só para orientar não vale para matéria tributária. | O auditor vê uma venda sem nota na primeira visita e autua. Já a falta de um cartaz de segurança renderia só orientação.
aut3/8 credsn,cred | Certo: o crédito do comprador é igual ao pouco ICMS que o vendedor recolheu. | =
aut3/9 empate | Errado: no pregão a margem é de 5%; os 10% valem nas demais licitações. | =
aut3/10 fora,das | Certo: a importação está entre as situações pagas separadamente. | =
seec2020/157 acess,sn | Certo: a lei simplifica também as declarações, e não só o pagamento. | =
seec2020/158 rb | Certo: essas são as duas únicas exclusões da receita bruta. | =
sefazce2021/111 coop | Errado: cooperativas ficam fora, menos justamente as de consumo. | Uma cooperativa vende alimentos aos associados e fatura R$ 2 milhões por ano. Por ser de consumo, pode usar os benefícios. A de crédito não pode.
sefazce2021/124 coop,sn | Certo: a de consumo é a exceção que a lei permite, se cumprir os limites. | A cooperativa de alimentos fatura R$ 2 milhões por ano, abaixo de R$ 4,8 milhões: pode optar. Uma cooperativa de trabalho, não.
sefazce2021c/152 das,fora | Certo: a guia reúne CSLL e COFINS das vendas, mas a COFINS da importação é paga à parte. | A loja vende no país e paga a COFINS dentro da guia única. Quando importa uma máquina, paga a COFINS dessa entrada separadamente.
mais3/1 prop,epp | Certo: são três meses de R$ 400 mil, ou R$ 1,2 milhão. | =
mais3/2 me,epp | Errado: exatos R$ 360 mil ainda são microempresa; EPP começa um centavo acima. | Padaria com R$ 360.000,00 no ano: ME. Com R$ 360.000,01: EPP. O limite está incluído na faixa menor.
mais3/3 efet | Certo: (14.600 − 5.940) ÷ 200.000 = 4,33%. | Se a empresa vendeu R$ 20 mil no mês, aplica 4,33% e paga R$ 866 na guia única.
mais3/4 fr | Errado: 60 ÷ 200 = 30%, acima de 28%, e isso leva ao Anexo III. | Com folha de R$ 60 mil, a razão é 30% e vale o Anexo III. Com folha de R$ 50 mil, seria 25%, e aí sim o Anexo V.
mais3/5 excl | Certo: R$ 5,2 milhões estão dentro da folga de 20%, então a saída fica para janeiro. | =
mais3/6 sub | Errado: R$ 3,6 milhões só tiram ICMS e ISS da guia; o teto do regime é R$ 4,8 milhões. | =
mais3/7 orient | Errado: em tributo não há primeira visita só para orientar. | O fiscal encontra uma venda de R$ 300 sem nota no mercadinho. Lavra o auto na hora, mesmo sendo a primeira visita.
mais3/8 empate | Certo: R$ 104 mil está dentro de 5% acima do melhor lance, então ela pode cobrir. | A grande empresa deu R$ 100 mil e a pequena, R$ 104 mil. A pequena é chamada, oferece R$ 99 mil e vence.
`);
  W("LT.pat", `
~uteis | Contagem em dias úteis | no processo fiscal do DF, exclui-se o dia do início, inclui-se o do fim e pulam-se sábados, domingos e feriados | ciência na sexta: o dia 1 é segunda
~espont | Denúncia espontânea | é confessar e pagar antes de o fisco começar a fiscalizar, sem a multa por infração | achou o erro e pagou antes do termo de início
~monit | Monitoramento | é o aviso do fisco para o contribuinte se corrigir sozinho; não é fiscalização | carta que aponta R$ 2 mil de diferença
~naoc | Crédito não contencioso | é o valor que o próprio contribuinte declarou; não cabe discussão | declarou R$ 5 mil de ICMS e não pagou
~impug | Impugnação | é a defesa contra o auto na primeira instância, em 30 dias, e suspende a cobrança do que foi contestado | contesta R$ 4 mil de R$ 10 mil
~reex | Reexame necessário | a decisão que cancela mais de R$ 40 mil sobe ao tribunal mesmo sem recurso | cancelou auto de R$ 100 mil: sobe
~tarf | TARF | é o tribunal administrativo fiscal do DF, com metade de conselheiros da Fazenda e metade dos contribuintes | sete de cada lado
~consul | Consulta | é a pergunta formal ao fisco sobre como aplicar a lei; em segunda instância quem decide é o Secretário | “este produto tem substituição tributária?”
~quali | Voto de qualidade | em empate, prevalece o voto do presidente | 3 a 3: o presidente decide
~praz | Prazos de recurso | voluntário em 30 dias, extraordinário ao Pleno em 20 e embargos em 5 | acórdão omisso: 5 dias
~jud | Ação judicial paralela | levar o mesmo assunto ao juiz significa desistir da discussão administrativa | mandado de segurança contra o auto
~apre | Apreensão de mercadoria | serve para provar a infração, não para forçar o pagamento | identificada a carga, ela é liberada
~volu | Jurisdição voluntária | é o processo sem briga, em que o contribuinte pede algo | restituição, isenção, regime especial
~conten | Jurisdição contenciosa | é o processo com auto de infração e defesa | contestar uma multa
~termo | Termo de início | abre a ação fiscal e vale 60 dias, prorrogáveis por igual período | vencido sem prorrogação, volta a espontaneidade
~embar | Embargos de declaração | corrigem omissão, obscuridade ou contradição, sem rejulgar | o acórdão esqueceu de tratar da multa
aut3/1 uteis | Certo: a lei do DF mudou em 2024 e hoje só contam dias úteis. | Ciência na sexta-feira. Sábado e domingo não contam, então o primeiro dia do prazo é segunda, se não for feriado.
aut3/2 monit,espont | Errado: o aviso existe justamente para a pessoa se corrigir sem multa por infração. | =
aut3/3 naoc,impug | Errado: quem declarou já reconheceu a dívida, e ela vai direto para a cobrança. | =
aut3/4 impug | Certo: o que não foi contestado está aceito e pode ser cobrado já. | =
aut3/5 reex | Errado: só sobe a decisão que cancela mais de R$ 40 mil. | =
aut3/6 consul,tarf | Errado: consulta é a exceção; em segunda instância decide o Secretário. | =
aut3/7 consul | Certo: quem pergunta antes do vencimento não paga juros nem multa de mora enquanto espera. | =
aut3/8 quali,tarf | Certo: a Câmara tem número par, e a lei dá o desempate ao presidente. | Auto de R$ 60 mil: três votam por manter e três por cancelar. Vale o lado em que votou o presidente.
aut3/9 praz | Errado: são 20 dias; os 30 são do recurso voluntário. | =
aut3/10 jud | Certo: a decisão do juiz prevalece, então a discussão administrativa perde o sentido. | =
seec2020/139 apre | Errado: a carga pode ser liberada com a dívida ainda aberta; reter para cobrar é proibido. | =
seec2020/140 naoc | Certo: declarar é confessar, e o valor segue para cobrança sem auto de infração. | =
seec2020/141 volu,tarf,consul | Certo: o Pleno julga os pedidos sem disputa, menos a consulta, que vai ao Secretário. | A clínica pede isenção de IPVA e recebe um não. O recurso vai ao Pleno do TARF. Se fosse resposta de consulta, iria ao Secretário.
mais3/1 uteis,impug | Errado: sem prazo na lei, vale a regra geral de 30 dias, contados em dias úteis. | O fisco pede um documento e não diz em quanto tempo. O contribuinte tem 30 dias úteis, a partir do dia seguinte à ciência.
mais3/2 volu,conten | Certo: não há acusação, só um pedido do contribuinte. | João pagou o IPVA de R$ 1.200 duas vezes e pede um de volta. Ninguém o acusa de nada: é processo voluntário.
mais3/3 termo,espont | Errado: ele vale 60 dias e pode ser prorrogado por mais 60. | =
mais3/4 impug | Certo: a defesa contra o auto inteiro suspende a cobrança inteira. | =
mais3/5 tarf | Errado: o tribunal é paritário, com sete conselheiros de cada lado. | O tribunal tem 14 cadeiras: 7 indicadas pela administração e 7 por entidades de contribuintes. Nenhum lado é maioria.
mais3/6 reex | Certo: R$ 100 mil passam de R$ 40 mil, e a revisão é obrigatória. | O julgador cancela um auto de R$ 100 mil. Mesmo que ninguém recorra, o TARF precisa confirmar. Se fosse R$ 25 mil, acabaria ali.
mais3/7 embar,praz | Errado: embargos têm prazo de 5 dias. | O acórdão manteve o imposto e nada disse sobre a multa. A empresa tem 5 dias, não 30, para pedir que a omissão seja corrigida.
mais3/8 consul,espont | Errado: quem já está sob fiscalização do tema perdeu o direito de consultar sobre ele. | Em maio, antes de qualquer fiscalização, a empresa pergunta: está protegida. Se o auditor chegou em abril para ver esse assunto, já é tarde.
`);
  W("LT.ctdf", `
~mmora | Multa de mora | é a multa por atraso: 10%, ou 5% se pagar em até 30 dias do vencimento | R$ 1.000 com 20 dias de atraso: R$ 50
~jmora | Juros de mora no DF | seguem a SELIC acumulada, mais 1% no mês do pagamento | venceu em março e pagou em junho: SELIC de abril e maio, mais 1%
~selic | SELIC | é a taxa básica de juros da economia, usada para corrigir dívidas tributárias | vale na cobrança e na devolução
~inpc | INPC | é um índice de inflação; no DF atualiza, uma vez por ano, os valores fixos da lei | multa fixa de R$ 1.000 vira R$ 1.040
~cert | Certidão negativa | mostra que nada consta naquele momento; não perdoa dívida descoberta depois | certidão em março, débito de janeiro achado em junho
~solid | Responsabilidade solidária | o fisco pode cobrar a dívida toda de qualquer um, sem ordem | cobra o comprador ou o vendedor do mercado
~adq | Compra de estabelecimento no DF | quem compra sem exigir certidão responde junto com o vendedor | comprou a padaria e herdou o ICMS atrasado
~indis | Indisponibilidade do crédito | o dinheiro é da coletividade, e só a lei pode dar desconto ou perdão | programa de parcelamento com desconto sempre tem lei
~fgipva | Fato gerador do IPVA | para carro usado, ocorre em 1º de janeiro, e deve quem é dono nesse dia | vendeu em 5 de janeiro: o vendedor é o contribuinte
~soneg | Sonegação | é esconder do fisco que o fato ocorreu | vender sem nota
~fraude | Fraude | é impedir ou alterar o próprio fato gerador para pagar menos | mudar a data ou o tipo da operação
~conlu | Conluio | é o acordo entre duas ou mais pessoas para sonegar ou fraudar | comprador e vendedor combinam nota pela metade
~redu | Redução da multa | quanto antes o autuado paga, maior o desconto na multa: 50%, 40%, 30% e 20% | multa de R$ 1.000 vira R$ 500 na primeira fase
aut4/1 mmora | Certo: 20 dias estão dentro dos 30, então a multa é 5% de R$ 1.000. | Pagou com 20 dias: multa de R$ 50. Se pagasse com 45 dias, a multa seria de 10%, ou R$ 100. Os juros são somados à parte.
aut4/2 jmora,selic | Errado: usa-se a SELIC; o 1% só aparece no mês do pagamento. | =
aut4/3 cert | Errado: a certidão retrata aquele dia e não impede cobrar o que for descoberto depois. | =
aut4/4 adq,solid | Certo: a lei do DF pune quem compra sem verificar as dívidas. | Beto compra a loja sem pedir certidão. Havia R$ 12 mil de ICMS antigo. O DF pode cobrar tudo de Beto, sem antes procurar o vendedor.
aut4/5 indis | Errado: desconto em tributo depende de lei, e não da vontade do chefe. | O chefe acha melhor receber R$ 700 do que nada de uma dívida de R$ 1.000. Sem lei que autorize, não pode, e responde se fizer.
aut4/6 fgipva | Errado: em 1º de janeiro o dono era Carlos, então o fato ocorreu para ele. | =
aut4/7 conlu,soneg | Certo: há duas pessoas combinadas para esconder parte da venda. | =
aut4/8 redu | Certo: a redução é maior nas primeiras fases, para incentivar o pagamento cedo. | =
seec2020/138 redu | Certo: há degraus de desconto, e o último é antes da ação de cobrança na Justiça. | Multa de R$ 1.000: quem paga no prazo de defesa pode pagar R$ 500. Quem espera a dívida ativa ainda tem um desconto, mas menor.
seec2020/155 inpc | Errado: a atualização é uma vez por ano, em 1º de janeiro, e não todo mês. | =
seec2020/156 jmora,inpc | Errado: juros de mora usam a SELIC; o INPC só corrige valores fixos da lei. | =
mais3/1 solid | Errado: na solidariedade não há fila; o fisco escolhe de quem cobrar. | =
mais3/2 mmora | Errado: com 45 dias a multa é de 10%, ou R$ 200. | Tributo de R$ 2.000. Com 25 dias de atraso, 5%: R$ 100. Com 45 dias, 10%: R$ 200. O item usou o percentual do atraso curto.
mais3/3 selic | Certo: o mesmo índice que corrige a dívida corrige a devolução. | =
mais3/4 soneg,fraude | Certo: esconder a venda do fisco é a própria definição de sonegação. | =
mais3/5 cert | Errado: o prazo para entregar a certidão é de 10 dias. | O pedido foi feito em 3 de maio. A certidão deve sair até 13 de maio, e não em 2 de junho.
mais3/6 indis | Errado: portaria não perdoa tributo; é preciso lei. | O DF quer dar 80% de desconto nos juros de dívidas antigas. A Câmara Legislativa precisa aprovar uma lei; a assinatura do secretário não basta.
mais3/7 adq,cert | Certo: sem a certidão, o comprador vira devedor solidário. | =
`);
  W("LT.etica", `
~vinc | Lançamento vinculado | é ato obrigatório: ocorrido o fato, o auditor tem de cobrar | não pode deixar de autuar por pena
~remis | Remissão | é o perdão da dívida, que só a lei dá | lei que perdoa débitos de até R$ 500
~sig | Sigilo fiscal | protege a situação econômica do contribuinte conhecida em razão do cargo | comentar o faturamento da padaria já viola
~exsig | O que pode ser divulgado | representação penal, inscrição em dívida ativa, parcelamento ou moratória e incentivo a empresa | lista pública de devedores inscritos
~impes | Impessoalidade | decidir sem favorecer nem prejudicar por razões pessoais | não fiscalizar a loja da irmã
~impd | Impedimento | é o dever de se afastar quando há parente ou interesse próprio | comunica à chefia e outro auditor assume
~conf | Conflito de interesses | é o choque entre o interesse particular e a função; basta o risco, sem prova de prejuízo | consultoria paga a empresas do DF
~esf | Independência das esferas | as punições penal, civil e administrativa podem ocorrer juntas | demitido e também condenado
~absol | Absolvição que vincula | só a que nega o fato ou a autoria impede a punição administrativa | absolvido por falta de prova ainda pode ser punido
~vant | Vantagem indevida | é o presente ou favor ligado à função; pode dar falta disciplinar, improbidade e crime | relógio caro da empresa fiscalizada
~dever | Deveres do servidor | atender sem atraso e usar bem o dinheiro público, com clareza | não deixar processo parado sem motivo
~carr | Carreira de auditoria do DF | reorganizada pela Lei 4.717/2011, com o cargo de Auditor-Fiscal da Receita do DF | é o cargo deste concurso
aut4/1 vinc,remis | Errado: o auditor é obrigado a lançar; compaixão não substitui a lei. | =
aut4/2 sig | Errado: o segredo protege a informação, com ou sem documento na mão. | =
aut4/3 exsig,sig | Certo: a inscrição em dívida ativa está na lista do que se pode divulgar. | O DF publica uma lista com nome e valor dos inscritos em dívida ativa. Isso é permitido. Publicar o faturamento dessas empresas, não.
aut4/4 impes,impd | Certo: parente próximo tira a isenção, ou ao menos a aparência dela. | A ordem de serviço é para a loja da irmã de Paulo. Paulo avisa a chefia, registra o motivo e outro auditor faz o trabalho.
aut4/5 conf | Errado: basta o risco de influência; não é preciso provar prejuízo. | =
aut4/6 esf,absol | Errado: a punição no trabalho não impede o processo criminal pelo mesmo fato. | O auditor recebeu R$ 5 mil de propina. É demitido no processo disciplinar e, à parte, condenado por corrupção passiva. As duas punições valem.
aut4/7 carr | Certo: essa lei reestruturou a carreira e fixou o nome do cargo. | A Lei 4.717/2011 cuida da carreira e do cargo de Auditor-Fiscal. As regras de conduta estão em outra, a Lei 845/1994.
seec2020/17 dever | Certo: atrasar o serviço sem motivo é falta ética, mesmo sem propina. | =
seec2020/18 dever | Certo: gastar bem e permitir que se veja o gasto são deveres expressos. | =
mais5/1 vant | Certo: presente ligado à fiscalização compromete a isenção; recusa-se e registra-se. | =
mais5/2 impd,impes | Errado: o problema é a situação, e não a intenção de ser justo. | A escala põe Carla para fiscalizar o mercado do irmão. Mesmo que fosse rigorosa, ela comunica à chefia, e o caso vai para outro auditor.
mais5/3 conf | Certo: orientaria hoje quem poderá autuar amanhã, e as férias não tiram o cargo. | Nas férias, o auditor cobra R$ 2 mil para orientar uma loja de Taguatinga. Em março, pode ser ele a fiscalizá-la: conflito.
mais5/4 absol,esf | Errado: falta de prova no crime não impede a punição disciplinar. | O juiz absolve porque a prova não bastou para prender. O processo interno mostra que o auditor sumiu com um documento: pode ser punido.
`);
  W("LT.tlp", `
~tlp | TLP | é a taxa do DF pela coleta, remoção e tratamento do lixo dos imóveis | o carnê anual da sua casa
~poten | Uso potencial | paga-se por ter o serviço à disposição, mesmo sem usar | casa fechada o ano todo paga a TLP
~espdiv | Serviço específico e divisível | é o que se pode separar e medir por usuário; só ele permite taxa | o lixo do seu prédio, sim; a luz da rua, não
~geral | Serviço geral ou indivisível | atende a todos ao mesmo tempo, sem medir por pessoa; não paga taxa | varrição de praças
~sv29 | Súmula Vinculante 29 | a taxa pode usar um elemento da base de imposto, desde que não copie a base inteira | R$ 2 por metro quadrado: pode
~imun | Imunidade | é a proibição de cobrar, posta na Constituição; para templos, vale só para impostos | igreja não paga IPTU
~isen | Isenção | é a dispensa dada por lei, que outra lei pode revogar | igreja não paga TLP no DF por lei
~cip | Contribuição de iluminação pública (CIP) | pertence a municípios e DF e custeia a luz das ruas e, desde 2023, o monitoramento de logradouros | linha própria na conta de luz
~contr | Contribuintes da TLP | proprietário, titular do domínio útil ou possuidor do imóvel | morador de lote sem escritura
~coef | Coeficiente por uso | o valor muda conforme o tipo de ocupação do imóvel | restaurante gera mais lixo que casa
aut4/1 poten,tlp | Errado: o caminhão passou e o serviço estava disponível, e isso basta para cobrar. | =
aut4/2 espdiv,geral | Certo: o lixo de cada imóvel é serviço divisível, como diz a Súmula Vinculante 19. | =
aut4/3 sv29 | Errado: a área é só um dos elementos do IPTU, e usar um elemento é permitido. | =
aut4/4 imun,isen | Errado: a imunidade é só de impostos; da TLP a igreja escapa por isenção em lei. | =
aut4/5 geral,cip | Errado: a luz da rua atende a todos e não se divide, então não cabe taxa. | =
aut4/6 cip | Errado: só municípios e DF podem criar essa contribuição. | Goiânia pode cobrar a contribuição para seus postes. O estado de Goiás e a União, não. O DF pode, porque faz o papel de município.
aut4/7 cip | Certo: a reforma de 2023 incluiu os sistemas de monitoramento dos logradouros. | =
aut4/8 cip | Certo: vem na conta de luz e varia por classe e faixa de consumo. | Uma casa que gasta 100 kWh paga menos que outra que gasta 600 kWh, e um comércio segue tabela própria.
seec2020/137 cip | Errado: a Constituição autoriza expressamente a cobrança na conta de energia. | A fatura da distribuidora traz R$ 200 de energia e, em outra linha, R$ 15 de contribuição de iluminação. É permitido.
mais4/1 isen,imun | Certo: a dispensa da taxa vem de lei comum e pode ser revogada. | A igreja não paga IPTU porque a Constituição proíbe. Não paga TLP porque uma lei do DF dispensou. Se a lei mudar, passa a pagar a TLP.
mais4/2 sv29 | Certo: um elemento da base de imposto pode ser usado; a base inteira, não. | Cobrar R$ 2 por metro quadrado: válido, porque área é só um elemento. Cobrar 1% do valor venal: inválido, porque é a base do IPTU inteira.
mais4/3 geral,espdiv | Errado: a varrição beneficia todos ao mesmo tempo e não pode ser medida por pessoa. | =
mais4/4 contr | Certo: quem tem a posse também é contribuinte, mesmo sem registro em cartório. | Marta mora há dez anos em um lote sem escritura. O caminhão recolhe o lixo dela, e o carnê da TLP sai no nome dela.
mais4/5 cip | Errado: o dinheiro tem destino certo, e salário de professor não está nele. | O DF arrecada R$ 10 milhões com a contribuição. Pode trocar lâmpadas e pôr câmeras na praça. Não pode pagar professores.
mais4/6 coef,tlp | Certo: a lei usa coeficientes por tipo de uso, e quem gera mais lixo paga mais. | Uma casa e um restaurante de 200 m² ficam na mesma rua. O restaurante produz mais lixo e recebe um coeficiente maior na conta.
`);
  W("LT.itbi", `
~itbi | ITBI | é o imposto sobre a transmissão onerosa de imóveis entre vivos | comprar um apartamento
~aliq | Alíquotas do ITBI no DF | 2% em geral e 1% na primeira transmissão de imóvel novo edificado | usado de R$ 400 mil: R$ 8 mil. Novo: R$ 4 mil
~decl | Valor declarado | presume-se correto; para discordar, o fisco abre processo individual, com defesa | declarou R$ 200 mil e o fisco acha R$ 300 mil
~reais | Direitos reais sobre imóveis | são direitos ligados ao bem, como o usufruto; também pagam ITBI, menos os de garantia | vender o usufruto paga; dar hipoteca, não
~gar | Direito real de garantia | o imóvel só assegura uma dívida; o dono continua dono | hipoteca do financiamento
~integ | Integralização de capital | é entregar o imóvel para formar o capital da empresa; é imune até o valor do capital | casa de R$ 500 mil para capital de R$ 300 mil: paga sobre R$ 200 mil
~prepon | Atividade preponderante imobiliária | mais de 50% da receita vem de vender ou alugar imóveis; na fusão, incorporação e cisão, isso tira a imunidade | imobiliária que se funde paga
~contr | Contribuinte do ITBI no DF | é quem adquire; o vendedor e o cartório podem responder junto | Ana vende a Beto: Beto é o contribuinte
~hasta | Hasta pública | é o leilão; a base é o preço da arrematação | arrematou por R$ 250 mil: paga sobre isso
~reg | Registro no cartório | é o ato que transfere a propriedade; para o STF, só com ele nasce o ITBI | contrato em maio e registro em agosto: agosto
~cons | Consolidação da propriedade | o usufruto acaba e o dono volta a ter tudo; não há compra | a mãe usufrutuária morre e o filho fica pleno dono
~usuf | Usufruto e nua-propriedade | usufruto é o direito de usar; nua-propriedade é o que resta ao dono. Na lei do DF, 70% e 30% do valor | imóvel de R$ 500 mil: R$ 350 mil e R$ 150 mil
~terr | TERRACAP | é a companhia imobiliária de Brasília, que vende terrenos públicos | lote vendido em licitação
~prog | Progressividade no ITBI | aumentar a alíquota conforme o valor do imóvel é proibido, segundo a Súmula 656 do STF | 1% até R$ 200 mil e 3% acima: inválido
~cess | Cessão de direitos | é passar adiante, por dinheiro, o direito de comprar o imóvel; também está no ITBI | vender o contrato de promessa por R$ 80 mil
aut5/1 aliq | Certo: imóvel usado paga 2%, e 2% de R$ 400 mil são R$ 8 mil. | O apartamento usado de R$ 400 mil paga R$ 8 mil. Se fosse novo, na primeira venda da construtora, pagaria 1%: R$ 4 mil.
aut5/2 decl | Errado: tabela geral feita só pelo fisco é proibida; o valor se discute caso a caso. | =
aut5/3 reais,gar | Errado: a hipoteca é direito de garantia, e a Constituição tira esse tipo do imposto. | Rita financia a casa e a dá em hipoteca ao banco. A casa continua dela, então não há ITBI pela hipoteca.
aut5/4 integ | Certo: a imunidade cobre só os R$ 600 mil do capital; o que passa disso paga. | O imóvel vale R$ 1 milhão e o capital é R$ 600 mil. Sobram R$ 400 mil. No DF, a 2%, o ITBI é de R$ 8 mil.
aut5/5 contr | Errado: no DF o contribuinte é o comprador; o vendedor só pode responder junto. | =
aut5/6 hasta | Certo: vale o preço pago no leilão, e não o valor de mercado. | =
aut5/7 reg | Errado: contrato não registrado não transfere o imóvel, e sem transferência não há fato gerador. | João assina o compromisso em março e registra em junho. Para o STF, o imposto nasce em junho.
aut5/8 prepon | Errado: 80% de receita com aluguéis é atividade imobiliária, e isso tira o benefício. | Uma empresa com 80% da receita em aluguéis incorpora outra e recebe imóveis: paga. Uma indústria com 10% em aluguéis não pagaria.
seec2020/150 cons,usuf | Errado: ninguém comprou nada; o direito da falecida só se extinguiu. | =
seec2020/151 terr,isen | Certo: a lei isenta o empreendedor habilitado pela Caixa que compra da TERRACAP. | =
seec2020/152 integ,prepon | Certo: a regra é não pagar, com o limite do capital e a exceção da empresa imobiliária. | =
sefazce2021j/153 reg | Certo: a propriedade só passa com o registro, e o STF liga o imposto a esse momento. | Promessa assinada em maio, escritura em julho e registro em agosto. O ITBI só pode ser exigido em agosto.
mais3/1 usuf | Errado: o usufruto vale 70%, ou R$ 350 mil; os 30% são da nua-propriedade. | O imóvel vale R$ 500 mil. Quem compra o usufruto paga ITBI sobre R$ 350 mil. Quem compra a nua-propriedade, sobre R$ 150 mil.
mais3/2 aliq | Certo: primeira venda de imóvel novo paga 1%, e 1% de R$ 300 mil são R$ 3 mil. | A construtora vende por R$ 300 mil: ITBI de R$ 3 mil. Dois anos depois, o dono revende pelo mesmo preço: R$ 6 mil.
mais3/3 decl | Certo: o valor declarado se presume verdadeiro até o fisco provar o contrário em processo próprio. | =
mais3/4 prog | Errado: o STF não aceita alíquota de ITBI que cresce com o valor do imóvel. | Uma lei fixa 1% até R$ 200 mil e 3% acima disso. É inválida para o ITBI, embora o STF aceite progressão no imposto de herança.
mais3/5 cess | Errado: a Constituição inclui a cessão de direitos à compra do imóvel. | Ana tem a promessa de compra de um lote e passa o contrato a Rui por R$ 80 mil. Há previsão de ITBI, mesmo sem escritura.
mais3/6 contr | Errado: o tabelião pode responder pelos atos que praticar, e por isso pede a guia paga. | O cartório lavra a escritura sem conferir a guia de R$ 8 mil. O DF pode cobrar também do tabelião.
mais3/7 prepon | Certo: se mais da metade da receita vem de imóveis, a fusão perde a imunidade. | Duas fábricas se fundem e juntam os galpões: sem ITBI. Se a empresa que recebe os imóveis vive de alugá-los, há ITBI.
`);
})();
