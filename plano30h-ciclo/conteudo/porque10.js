/* Resposta direta, conceitos e exemplo de cada questão de Contabilidade Pública. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("CPU.rec", `
~jpri | Principal e juros recebidos | principal é receita de capital; juros são receita corrente | 100 mil e 8 mil
~opcr | Operação de crédito | receita orçamentária, de capital e não efetiva, porque nasce dívida igual | metrô: +10 e +10
~etap | Etapas da receita | previsão, lançamento, arrecadação (paga ao banco) e recolhimento (banco entrega ao Tesouro) | 10/2 e 11/2
~extra | Ingresso extraorçamentário | dinheiro de terceiro ou antecipação; entra e gera obrigação de devolver | caução
~scor | Superávit corrente | não é item de receita, para não contar duas vezes | 20 que já estavam nos 100
~efet | Efetiva e não efetiva | efetiva aumenta o patrimônio; não efetiva só troca | receber dívida ativa: troca
~arre | Ano da receita | é o da arrecadação | pago em janeiro de 2027: 2027
~orig | Originária e derivada | originária vem do patrimônio do ente; derivada, da lei que obriga | aluguel e ICMS
~dedu | Dedução da receita | devolver imposto pago a mais diminui a receita, sem criar despesa | 1.000 − 200 = 800
~tipo | Último dígito do código | 1: principal. 2: multas e juros. 3: dívida ativa. 4: multas e juros da dívida ativa | IPTU em dia termina em 1
aut1/1 jpri | Errado: os juros são receita corrente. | =
aut1/2 opcr | Certo: está no orçamento, vem de dívida e não aumenta o patrimônio. | =
aut1/3 etap | Errado: primeiro se paga ao banco, depois o banco entrega ao Tesouro. | =
aut1/4 extra | Certo: o ente só guarda o valor até devolver. | =
aut1/5 scor | Errado: a lei avisa que ele não é item de receita. | =
aut1b/1 efet | Errado: o patrimônio já tinha crescido quando o crédito foi registrado. | =
aut1b/2 arre | Errado: vale o ano em que o dinheiro foi pago, 2027. | =
aut1b/3 orig | Certo: o ente age como dono do imóvel, por contrato. | =
mais6/1 extra | Certo: ele só adianta uma receita já prevista. | =
mais6/2 dedu | Certo: esse dinheiro nunca foi do ente. | =
mais6/3 tipo | Errado: o de dívida ativa termina em 3 e o pago em dia, em 1. | =
`);
  W("CPU.desp", `
~func | Classificação funcional | diz a área do gasto | hospital: saúde
~codi | Código da natureza | 1º: categoria. 2º: grupo. 3º e 4º: modalidade. 5º e 6º: elemento | 3.3.90.30: material de consumo
~jamo | Juros e amortização | juros: corrente, grupo 2. Principal: capital, grupo 6 | 300 e 700
~invf | Inversão financeira | compra de bem que já estava em uso | prédio usado
~invt | Investimento | obra ou bem novo | construir escola
~ativ | Atividade e projeto | atividade é contínua; projeto tem fim e gera algo novo | manter e construir
~f28 | Função 28 | Encargos Especiais: gasto sem produto | juros, precatórios
~cons | Material de consumo | basta um critério: durar até 2 anos, frágil, perecível, incorporável ou transformável | compressor trocado
~efet | Despesa efetiva | reduz o patrimônio; a não efetiva troca dinheiro por bem | salário e carro
~extra | Saída extraorçamentária | devolve dinheiro que não era do ente | caução
aut2/1 func | Certo: responde em que área se gasta. | A Secretaria de Obras reforma um hospital por R$ 2 milhões. O órgão é Obras, mas a função é saúde.
aut2/2 codi | Certo: 30 é consumo, e 90 é aplicação direta. | =
aut2/3 jamo | Errado: juros são despesa corrente. | =
aut2/4 invf,invt | Errado: o prédio já existia e estava em uso. | =
aut2/5 ativ | Errado: rotina é atividade. | =
aut2/6 f28 | Certo: o gasto não entrega serviço a ninguém. | O DF paga R$ 10 milhões de juros. Isso não cura nem ensina ninguém. Vai para a função 28, Encargos Especiais.
aut2/7 cons | Certo: ela se incorpora ao aparelho, e um critério basta. | =
aut2/8 efet | Errado: sai dinheiro e entra um carro de igual valor. | =
aut2/9 extra | Errado: o valor é da empresa, e devolvê-lo não passa pelo orçamento. | =
mais1/1 invf,invt | Certo: ninguém construiu nada novo; só mudou o dono. | =
mais1/2 codi | Errado: o primeiro número é a categoria; o grupo é o segundo. | =
mais1/3 jamo | Certo: devolver o principal é grupo 6, de capital. | =
mais1/4 ativ | Errado: essa é a definição de projeto. | =
mais1/5 cons | Certo: é o critério da incorporação. | O pneu novo vai para o carro oficial e deixa de ser um item separado. É material de consumo, mesmo que dure três anos.
mais1/6 efet | Errado: sai dinheiro e não entra bem nenhum, então é efetiva. | =
`);
  W("CPU.demo", `
~supf | Superávit financeiro | ativo financeiro − passivo financeiro, no balanço patrimonial do ano anterior | 700 − 450 = 250
~reso | Resultado orçamentário | receita arrecadada − despesa empenhada | 950 − 900 = 50
~resf | Resultado financeiro | saldo final − saldo inicial do dinheiro | 180 − 100 = 80
~rpin | Restos a pagar no balanço financeiro | os inscritos no ano entram como ingresso, para compensar o que não foi pago | 900 empenhados e 850 pagos: 50
~econ | Economia e excesso | economia: verba autorizada menos empenhada. Excesso: receita arrecadada menos prevista | 500 − 460 = 40
~fluxo | Fluxos de caixa | tomar empréstimo é financiamento; comprar bens duráveis é investimento | hospital com dinheiro do banco
~pfin | Passivo financeiro e permanente | financeiro se paga sem nova autorização; permanente depende dela | restos a pagar e financiamento longo
~frus | Frustração de receita | arrecadar menos que o previsto; o saldo fica negativo | 460 − 500 = −40
~rpro | Restos a pagar processados | empenhados e liquidados, sem pagamento até 31/12 | vacina entregue em 29/12
~dest | Ordinárias e vinculadas | dinheiro livre e dinheiro com destino certo | 60 e 40 milhões
~liqd | Receita no balanço orçamentário | o quadro principal mostra o valor já sem as deduções | 100 − 20 = 80
~comp | Contas de compensação | controlam atos que podem virar dívida | aval de R$ 1 milhão
aut3/1 supf | Errado: ele sai do balanço patrimonial, apesar do nome. | O balanço patrimonial de 2026 mostra 500 em caixa e 300 de dívidas de curto prazo. Sobram 200 para abrir créditos em 2027.
aut3/2 reso | Certo: 950 − 900 = 50; o valor pago não entra. | O estado arrecadou 950 e empenhou 900. Superávit de 50. Os 50 que ainda não pagou não mudam essa conta.
aut3/3 rpin | Certo: compensam a parte da despesa que não saiu do caixa. | =
aut3/4 econ | Errado: isso é excesso de arrecadação. | A lei autorizou gastar 980 e o órgão empenhou 900: economia de 80. Arrecadar 1.030 quando se previa 1.000 é excesso de 30.
aut3/5 fluxo | Errado: tomar dinheiro emprestado é financiamento. | =
aut3/6 pfin | Certo: depende de nova autorização, então é permanente. | =
aut3/7 resf | Certo: 180 − 100 = 80. | O ano começou com 100 em caixa. Entraram 1.200 e saíram 1.120. Terminou com 180. O dinheiro cresceu 80.
seec2020/25 frus | Errado: é negativo quando entra menos que o previsto. | =
sefazce2021/77 rpro | Certo: a entrega foi conferida e só faltou pagar. | =
sefazce2021c/108 dest | Certo: mostra o que é livre e o que já tem destino. | O ente arrecadou R$ 100 milhões. Só R$ 60 milhões podem ir para qualquer gasto; R$ 40 milhões são da educação.
sefazce2021c/109 liqd | Errado: aparecem já sem as deduções. | =
mais5/1 supf | Certo: 700 − 450 = 250. | O balanço mostra 700 mil em dinheiro e 450 mil de contas curtas. Os 250 mil que sobram podem pagar um crédito adicional.
mais5/2 comp | Certo: ainda não é dívida, mas pode virar. | O DF garante o empréstimo de R$ 1 milhão de uma empresa. Não deve nada hoje. Anota no controle, porque pode ter de pagar.
mais5/3 econ | Errado: gastar menos que o autorizado é economia orçamentária. | =
mais5/4 rpin | Errado: entram como ingresso; quem é dispêndio é o pagamento dos antigos. | =
`);
  W("CPU.dvp", `
~quali | Variação qualitativa | troca que não muda o patrimônio líquido | computador à vista
~quant | Variação quantitativa | aumenta (VPA) ou diminui (VPD) o patrimônio líquido | imposto lançado, depreciação
~compt | Competência | registra-se quando o fato ocorre, e não quando o dinheiro entra | IPTU lançado em 2027
~depr | Depreciação | é VPD sem empenho; o gasto do orçamento foi na compra | R$ 10 mil por ano
~ganho | Venda de bem | a VPA é só o ganho; a receita orçamentária é o valor todo | 90 − 70 = 20
~clas | Classes do plano de contas | 3 é VPD e 4 é VPA | 3.1: pessoal
~resp | Resultado patrimonial | VPA − VPD; é diferente do orçamentário e do caixa | pode subir sem entrar dinheiro
~ncomp | Não compensar | cada variação aparece cheia, salvo norma | ganho de 50 e perda de 45
~model | Modelos da DVP | sintético e analítico | impostos em uma linha ou detalhados
aut4/1 quali | Errado: entraram dinheiro e dívida iguais. | O ente tem patrimônio líquido de 50. Toma 10 emprestados: ativo +10 e dívida +10. Continua com 50.
aut4/2 compt,quant | Certo: o direito nasceu no lançamento. | =
aut4/3 depr | Certo: o bem perde valor sem ninguém gastar dinheiro. | =
aut4/4 quali | Errado: troca-se dinheiro por móvel de mesmo valor. | O órgão compra mesas por R$ 20 mil. O caixa cai 20 e os móveis sobem 20. O patrimônio só cai depois, com o desgaste.
aut4/5 ganho | Errado: a VPA é de R$ 20 mil, só o ganho. | O terreno valia 70 no registro e foi vendido por 90. O ente ficou 20 mais rico. No orçamento, a receita é de 90.
aut4/6 clas,resp | Certo: do confronto das duas sai o resultado. | O ente teve 100 na classe 4 (impostos) e 80 na classe 3 (salários e desgaste). Resultado patrimonial: +20.
aut4/7 resp | Errado: essa diferença é o resultado orçamentário. | =
sefazce2021c/110 ncomp | Certo: a regra é mostrar cada uma por inteiro. | =
mais6/1 resp,compt | Errado: o resultado vai ao patrimônio, e não ao caixa. | =
mais6/2 quali | Certo: sai dinheiro e entra bem de igual valor. | O órgão troca R$ 30 mil por computadores de R$ 30 mil. O patrimônio fica igual. Com o uso, a depreciação o diminui.
mais6/3 model | Errado: há também o modelo sintético. | O sintético mostra “impostos: 500”. O analítico separa: ICMS 300, IPVA 120 e IPTU 80. O manual aceita os dois.
`);
  W("CPU.supr", `
~supr | Suprimento de fundos | adiantamento a servidor para gasto eventual, sigiloso ou pequeno | fechadura de R$ 180
~empe | Empenho antes | também o adiantamento precisa dele | empenha R$ 1.000 e entrega
~dois | Limite de dois | quem tem dois em aberto, ou está em débito nas contas, não recebe outro | com um, pode mais um
~devo | Devolução do saldo | no mesmo ano, anula a despesa; no ano seguinte, é receita | R$ 200 em janeiro
~dea | Despesa de exercícios anteriores | dívida de ano encerrado paga com o orçamento atual, em novo empenho, elemento 92 | conta de 2025 em 2027
~casos | Quando cabe essa despesa | havia verba e não foi processada, resto a pagar cancelado, ou dívida reconhecida depois | promoção com efeito retroativo
~vpd | Efeito no patrimônio | na entrega nasce um direito contra o servidor; a VPD vem na prestação de contas | gastou 800: VPD de 800
aut5/1 empe | Errado: não há despesa sem empenho prévio. | O servidor vai receber R$ 1.000 para gastos urgentes. O órgão empenha primeiro, entrega o dinheiro e depois confere as notas.
aut5/2 dois | Certo: o terceiro é proibido até prestar contas. | Bruno tem dois adiantamentos sem prestar contas. Pede o terceiro: negado. Se tivesse só um, poderia receber outro.
aut5/3 devo | Errado: o ano fechou; a devolução é receita do ano novo. | =
aut5/4 dea | Errado: usa o orçamento atual, com empenho novo. | =
aut5/5 casos,dea | Certo: a dívida é antiga e só foi reconhecida agora. | =
aut5/6 vpd | Certo: antes das contas, o servidor ainda deve o dinheiro. | =
aut5/7 supr | Errado: compra de rotina se planeja e se licita. | =
sefazce2021/74 supr | Certo: gasto pequeno e urgente é o caso típico. | =
mais6/1 casos | Certo: havia verba, mas a despesa não foi processada. | A conta de luz de dezembro, de R$ 9 mil, ficou na gaveta sem empenho. Em 2027, o órgão a empenha no elemento 92 e paga.
mais6/2 vpd,devo | Certo: só o que foi gasto reduz o patrimônio. | O servidor recebeu R$ 1.000, trouxe notas de R$ 800 e devolveu R$ 200. O patrimônio caiu só os R$ 800 consumidos.
mais6/3 supr | Errado: o sigilo é um dos casos em que ele cabe. | A polícia aluga um carro comum para uma operação disfarçada. Uma licitação pública revelaria tudo. Usa-se o suprimento, com regras próprias.
`);
  W("CPU.divida", `
~perm | Empréstimo e patrimônio | entra dinheiro e nasce dívida igual; o patrimônio só cai com os juros | +100 e +100
~flut | Dívida flutuante | curto prazo: restos a pagar, cauções, antecipação de receita | R$ 10 mil da construtora
~fund | Dívida fundada ou consolidada | em regra mais de 12 meses, com autorização legislativa | 20 anos para o hospital
~curta | Curta que entra na consolidada | operação de menos de 12 meses com receita no orçamento | empréstimo de 10 meses
~juro | Juros | reduzem o patrimônio no mês em que correm, mesmo sem pagar | dezembro pago em janeiro
~pfin | Passivo financeiro e permanente | financeiro não pede nova autorização; permanente pede | restos a pagar e financiamento
~liqu | Dívida líquida | consolidada menos haveres financeiros | 500 − 80 = 420
~rest | Restos a pagar | processados: já conferidos. Não processados: sem entrega conferida | 50 cadeiras para janeiro
aut6/1 perm | Errado: o ativo e o passivo sobem juntos. | O ente toma R$ 100 milhões. Tem mais 100 em caixa e deve mais 100. O patrimônio de 50 continua 50.
aut6/2 flut | Certo: é dinheiro de terceiro, a devolver em pouco tempo. | A construtora deposita R$ 10 mil de garantia. O DF guarda e devolve no fim do contrato. É dívida flutuante.
aut6/3 curta | Certo: a lei quis impedir que se fuja do limite com contrato curto. | O DF toma R$ 80 milhões por 10 meses, com a receita prevista na LOA. Mesmo sendo curto, conta no limite da dívida.
aut6/4 juro | Errado: afetam o patrimônio no mês em que correm. | =
aut6/5 pfin | Errado: esse é o permanente; o financeiro não depende. | =
aut6/6 liqu | Certo: 500 − 80 = 420. | O ente deve 500 milhões e tem 80 milhões livres em caixa. Se usasse esse dinheiro, deveria 420. É essa a dívida líquida.
aut6/7 rest | Errado: já foi liquidada, então são processados. | Os computadores chegaram e foram conferidos em 20/12. Falta só o pagamento em 31/12. São restos a pagar processados.
sefazce2021/78 flut,fund | Errado: restos a pagar são dívida flutuante. | =
mais6/1 flut | Errado: ela é paga no mesmo ano; é flutuante. | Em abril falta dinheiro para a folha. O DF adianta R$ 50 milhões do ICMS e devolve até 10 de dezembro. Dívida flutuante.
mais6/2 fund | Certo: o prazo é longo e financia uma obra. | =
mais6/3 perm | Certo: troca-se dinheiro por dívida no mesmo valor. | =
mais6/4 rest | Errado: sem entrega, são não processados. | =
`);
  W("CPU.pcasp", `
~nat | Três naturezas | patrimonial (1 a 4), orçamentária (5 e 6) e controle (7 e 8); cada lançamento fecha na sua | empenho: 5 e 6
~impar | Par e ímpar | classes ímpares são devedoras; pares, credoras | classe 3: devedora
~passi | Quando nasce o passivo | com o fato gerador, como a entrega; o empenho só reserva verba | carro entregue
~vpa | VPA no lançamento | o imposto lançado já aumenta o patrimônio | IPTU de R$ 500
~niv5 | Quinto nível | mostra operações entre órgãos e entre entes, a tirar na soma geral | dívida entre órgãos do DF
~c56 | Classes 5 e 6 | 5: aprovação do orçamento. 6: execução | LOA de 100: débito em 5
~deta | Detalhar contas | o ente pode abrir contas abaixo das padronizadas, sem mudar as nacionais | uma conta para cada banco
~supf | Superávit financeiro | ativo financeiro − passivo financeiro, sem prédios nem dívidas longas | 100 − 60 = 40
aut7/1 nat | Errado: débito e crédito ficam na mesma natureza. | Pagam R$ 100 de IPVA. São três registros separados: caixa contra crédito, receita prevista contra realizada e controle do dinheiro.
aut7/2 impar | Certo: três é ímpar, então é devedora. | O DF paga R$ 100 mil de salários. A despesa vai a débito na classe 3. Os impostos vão a crédito na classe 4.
aut7/3 passi | Errado: ele só reserva a verba; a dívida nasce com a entrega. | O órgão empenha R$ 80 mil para um carro em março. O carro chega em maio. A dívida só aparece em maio.
aut7/4 vpa | Certo: o direito de receber já existe. | =
aut7/5 niv5 | Certo: serve para tirar o que o ente deve a si mesmo. | A Secretaria de Saúde deve R$ 5 milhões ao instituto de previdência do DF. Na soma geral, esse valor some dos dois lados.
aut7/6 c56 | Errado: na 5 está a aprovação; a execução fica na 6. | A LOA fixa 100: débito na classe 5 e crédito na 6. Quando se empenham 30, o registro caminha dentro da classe 6.
sefazce2021c/106 nat | Certo: são três tipos de informação em oito classes. | =
sefazce2021c/107 deta | Errado: podem detalhar abaixo do nível padronizado. | =
mais7/1 nat | Certo: o mesmo fato gera registro nas três. | =
mais7/2 supf | Errado: usa só o ativo e o passivo financeiros. | =
mais7/3 passi | Certo: a dívida nasceu com a entrega, e não com a conferência. | =
`);
  W("CPU.estd", `
~empe | Empenho | reserva a verba; é sempre obrigatório, e só a nota pode ser dispensada; pode ser anulado | folha sem nota
~liqu | Liquidação | confere a entrega e o direito do credor | contou os 10 computadores
~paga | Pagamento | entrega o dinheiro; antecipar é exceção justificada | inscrição em curso
~ordem | Ordem dos estágios | empenho, liquidação e pagamento; a licitação não substitui nenhum | junho, julho e agosto
~tipos | Tipos de empenho | ordinário: valor certo, uma vez. Global: valor certo, em parcelas. Estimativo: valor incerto | mesa, aluguel, luz
~rest | Restos a pagar | processados: já liquidados. Não processados: não liquidados | entregue em 20/12
~supr | Suprimento de fundos | não se dá a quem tem dois em aberto | terceiro: negado
~dea | Despesa de exercício anterior | sai do orçamento atual, elemento 92 | dívida de 2025 paga em 2027
aut8/1 empe | Errado: o que se dispensa é a nota, e não o empenho. | A folha de R$ 1 milhão é empenhada todo mês. Só não se imprime uma nota para cada servidor. O empenho existe.
aut8/2 tipos | Certo: valor conhecido e pago em parcelas. | O aluguel é R$ 5 mil por mês. O órgão empenha R$ 60 mil de uma vez, para o ano, e paga em 12 partes: global.
aut8/3 liqu,paga | Errado: entregar dinheiro é pagamento. | Chegam 10 computadores. A servidora conta, testa e assina: liquidação. Só depois o dinheiro sai: pagamento.
aut8/4 rest | Certo: o credor já cumpriu a parte dele. | O fornecedor entregou as cadeiras em 20/12, e foram conferidas. Em 31/12 falta pagar os R$ 8 mil: restos processados.
aut8/5 supr | Certo: a lei limita a dois sem prestação de contas. | Carla recebeu dois adiantamentos e não apresentou as notas de nenhum. Pede o terceiro, de R$ 300. O órgão nega até ela prestar contas.
aut8/6 dea | Errado: aquele orçamento acabou; usa-se o atual. | =
sefazce2021/27 empe | Errado: pode ser anulado, no todo ou em parte. | =
sefazce2021/76 ordem | Errado: faltou o empenho, que vem antes. | =
mais7/1 ordem | Certo: reserva, confere e paga. | =
mais7/2 tipos | Errado: valor que muda pede empenho estimativo. | =
mais7/3 paga | Certo: a regra é pagar depois; antecipar exige justificativa. | O curso só aceita inscrição paga antes. O órgão justifica, paga R$ 900 e guarda o comprovante. Se o curso não ocorrer, cobra de volta.
`);
  W("CPU.conc", `
~campo | Quem aplica | órgãos, autarquias, fundações e estatais dependentes; as independentes seguem normas de empresas | banco público lucrativo: não
~compt | Enfoque patrimonial | registra quando o fato ocorre | IPTU no lançamento, férias mês a mês
~orcam | Enfoque orçamentário | receita arrecadada e despesa empenhada | empenho em dezembro, pagamento em janeiro
~seis | Seis características | relevância, representação fidedigna, compreensibilidade, tempestividade, comparabilidade e verificabilidade, sem hierarquia | informação no prazo
~ativo | Ativo público | recurso controlado hoje, com serviço ou benefício a dar; não precisa gerar dinheiro nem ter escritura | parque de 5 milhões
~usua | Usuários primários | quem usa os serviços, quem paga e seus representantes, como o Legislativo | contribuinte
~outro | Itens fora da definição | uma norma pode mandar reconhecer outros recursos e obrigações | transferência com restrição de tempo
~objet | Objeto e objetivo | objeto é o patrimônio público; objetivo é informar | prédios e relatório
~quem | Quem edita | NBC TSP: Conselho Federal de Contabilidade. Manual (MCASP): Tesouro Nacional | conceito e lançamento
aut9/1 campo | Errado: as independentes seguem as normas de empresas. | O banco público vive do próprio lucro: usa as normas dos bancos. A empresa que recebe do DF para a folha usa as públicas.
aut9/2 compt | Certo: o direito nasce no lançamento. | O IPTU de R$ 100 é lançado em janeiro e pago em março. No patrimônio, conta em janeiro. No orçamento, em março.
aut9/3 seis | Errado: no setor público as seis têm o mesmo peso. | Um relatório é relevante, mas sai com três anos de atraso. No setor público, a tempestividade pesa tanto quanto a relevância.
aut9/4 ativo | Certo: ele presta serviço à população. | O parque de R$ 5 milhões não cobra entrada. Mesmo assim, o DF o controla, e a população o usa. É ativo pelo serviço que presta.
aut9/5 orcam | Errado: são receitas arrecadadas e despesas empenhadas. | =
aut9/6 usua | Certo: ele representa os cidadãos e fiscaliza. | Os deputados distritais leem o balanço do DF para julgar as contas. Fazem isso no lugar dos moradores, por quem foram eleitos.
seec2020/19 outro | Certo: a norma pode admitir, para informar melhor. | =
seec2020/20 ativo | Errado: a escritura ajuda, mas basta ter o controle. | =
mais2/1 objet | Certo: estuda-se o patrimônio; informar é o objetivo. | =
mais2/2 orcam | Errado: é o ano do empenho, e não o do pagamento. | =
mais2/3 compt | Certo: o direito cresce a cada mês de trabalho. | =
mais2/4 campo | Certo: quem depende do Tesouro segue as normas públicas. | =
mais2/5 usua | Errado: são os cidadãos, contribuintes e seus representantes. | =
mais2/6 quem | Certo: um faz as normas e o outro, o manual. | =
mais2/7 ativo | Errado: sem serviço nem benefício, deixa de ser ativo. | =
mais2/8 seis | Certo: é uma das seis. | =
`);
  W("CPU.prog", `
~provi | Provisão e sub-repasse | dentro do mesmo órgão: provisão é o crédito; sub-repasse, o dinheiro | saúde para seu hospital
~desta | Destaque e repasse | entre órgãos diferentes: destaque é o crédito; repasse, o dinheiro | saúde para obras
~cota | Cota | dinheiro liberado pelo Tesouro; não é autorização para gastar | dotação de 100 e cota de 30
~cred | Crédito e recurso | crédito é autorização; recurso é dinheiro | pode ter um sem o outro
~limi | Limitação de empenho | avaliada a cada bimestre e feita em 30 dias, sem atingir a dívida nem obrigação legal | corta viagem
~class | Descentralização | troca só quem executa; função e programa ficam, e não precisa de nova lei | obra da saúde feita por Obras
~crono | Cronograma | até 30 dias da publicação do orçamento, por mês | LOA de 28/12: até 27/1
~unid | Unidades | orçamentária recebe verba na lei; gestora administra o dinheiro | secretaria e hospital
aut10/1 provi,desta | Errado: entre órgãos diferentes é destaque. | A Secretaria de Saúde passa verba à sua regional: provisão. Passa à Secretaria de Obras, para erguer um posto: destaque.
aut10/2 desta | Certo: o crédito vai por destaque e o dinheiro, por repasse. | A Saúde dá a Obras autorização de R$ 3 milhões (destaque). Depois manda o dinheiro para pagar a construtora (repasse).
aut10/3 cota,cred | Errado: cota é dinheiro; a autorização é o crédito. | A LOA autorizou 100 para a escola: isso é o crédito. O Tesouro liberou 30 neste mês: isso é a cota. Uma é permissão, a outra é dinheiro.
aut10/4 limi | Certo: a dívida fica fora do corte. | A receita cai. O governo suspende viagens e eventos, mas paga os R$ 20 milhões da parcela da dívida no dia certo.
aut10/5 class | Certo: só muda o executor. | =
aut10/6 crono | Certo: são 30 dias, com valores mensais. | A LOA saiu em 28 de dezembro. Até 27 de janeiro, o governador publica quanto cada órgão poderá gastar em cada mês.
seec2020/26 class,desta | Certo: o orçamento não muda, então não precisa de autorização própria. | =
mais5/1 cred | Certo: ter autorização não é ter dinheiro. | O órgão pode gastar 100, mas o Tesouro só liberou 60. Ele tem crédito para mais 40 e precisa esperar o caixa.
mais5/2 provi | Certo: é dentro da mesma secretaria. | A Secretaria de Saúde passa R$ 1 milhão de crédito a um hospital seu: provisão. Se passasse à Secretaria de Obras, seria destaque.
mais5/3 limi | Errado: verifica-se a cada bimestre. | =
mais5/4 unid | Errado: podem ser diferentes. | A verba está no nome da Secretaria de Saúde. Quem compra os remédios e paga é o hospital. A primeira é orçamentária; o segundo, gestora.
`);
  W("CPU.estr", `
~arre | Arrecadação e recolhimento | arrecadar é pagar ao banco; recolher é o banco entregar ao Tesouro; vale a data da arrecadação | 30/12 e 4/1
~datv | Dívida ativa | crédito do ente, vencido e inscrito; fica no ativo | IPTU atrasado
~ntrib | Não tributária | crédito que não vem de tributo | multa de trânsito
~rece | Receber dívida ativa | receita no orçamento e troca no patrimônio | 30 de caixa por 30 de crédito
~pres | Presunção da certidão | é relativa: o devedor pode provar o contrário | mostra o recibo
~lanc | Receita sem lançamento | nem toda receita passa por ele | doação
~insc | Inscrição | só muda o crédito de lugar, sem aumentar o patrimônio do ente | IPTU de 2025
~cess | Venda do direito | a lei permite ceder a investidores o direito de receber; não é empréstimo | R$ 60 milhões hoje
aut11/1 arre | Errado: o contribuinte pagou em 2026, então é receita de 2026. | Ana paga R$ 600 no banco em 30/12. O banco só entrega em 4/1. Para o orçamento, a receita é de dezembro.
aut11/2 datv | Errado: é o que devem ao ente, e fica no ativo. | João não pagou R$ 900 de IPTU. Para o DF, é dinheiro a receber: ativo. O que o DF deve ao banco é passivo.
aut11/3 ntrib | Certo: multa de trânsito é punição, e não tributo. | A motorista não paga a multa de R$ 293. O valor vai para a dívida ativa não tributária e pode ser cobrado na Justiça.
aut11/4 rece | Certo: o patrimônio já tinha crescido no lançamento. | O DF recebe R$ 30 de uma dívida ativa. No orçamento, receita de 30. No patrimônio, some o crédito e entra o dinheiro.
aut11/5 pres | Certo: vale até que o devedor prove o contrário. | A certidão diz que Paulo deve R$ 2 mil. Ele mostra o comprovante de pagamento. A certidão perde o valor.
aut11/6 lanc | Certo: doações, por exemplo, não são lançadas. | Uma empresa doa R$ 50 mil a uma escola pública. Ninguém calculou nem notificou nada antes. A receita só foi arrecadada e recolhida.
mais9/1 arre | Certo: primeiro o contribuinte, depois o banco. | =
mais9/2 insc | Errado: o crédito já existia; só mudou de conta. | =
mais9/3 cess | Certo: a LC 208/2024 autorizou, com lei do ente. | =
mais9/4 pres | Errado: é relativa. | O DF cobra R$ 5 mil. A empresa apresenta a guia paga em 2025. O juiz encerra a cobrança: a presunção foi derrubada.
`);
  W("CPU.patr", `
~depr | Depreciação | (custo − residual) ÷ vida útil; continua com o bem parado e não exige empenho | (60 − 10) ÷ 5 = 10
~terr | Terreno | em regra não se deprecia; separa-se do prédio | 200 e 300: só o prédio
~prov | Provisão | dívida que já existe, com prazo ou valor incerto e perda provável; vai ao balanço | ação de R$ 500 mil
~cont | Passivo contingente | depende de evento futuro ou é só possível; vai para nota | perda possível de 2 milhões
~reav | Reavaliação | vale para toda a classe de bens | todas as escolas
~pres | Obrigação presente | basta não poder evitar o dever; não é preciso saber quem são os credores | vazamento no bairro
~cpnt | Depreciação por partes | parte de custo alto se deprecia sozinha | pavimento e ponte
~doac | Bem doado | entra pelo valor justo | computador de R$ 4 mil
~exau | Três nomes | depreciação: bem físico. Amortização: intangível. Exaustão: recurso natural | carro, software e mina
aut12/1 depr | Errado: o bem parado também envelhece. | O carro oficial fica seis meses na garagem. Mesmo sem rodar, vale menos do que antes. A depreciação continua.
aut12/2 depr | Certo: não sai dinheiro; o gasto foi na compra. | O DF comprou um carro de R$ 60 mil e empenhou na época. Hoje registra R$ 10 mil de desgaste por ano, sem empenho.
aut12/3 prov | Certo: existe dever, a perda é provável e dá para estimar. | O DF vai perder uma ação de cerca de R$ 500 mil, segundo a procuradoria. Registra os R$ 500 mil no passivo já.
aut12/4 reav | Errado: reavalia-se a classe inteira. | Uma das dez escolas valorizou muito. O DF não pode atualizar só essa: atualiza as dez, até as que perderam valor.
aut12/5 depr | Certo: 60 − 2 × 10 = 40. | O bem custou 60 e valerá 10 no fim. Perde 50 em cinco anos: 10 por ano. Depois de dois anos, vale 40.
aut12/6 cont,prov | Errado: possível só aparece em nota explicativa. | O advogado diz que o DF “pode” perder R$ 2 milhões. O valor aparece só em nota. Se disser que “provavelmente” perde, vai ao balanço.
seec2020/21 pres | Errado: basta que o dever exista e não se possa evitar. | =
sefazce2021c/104 cpnt | Certo: as partes duram tempos diferentes. | =
sefazce2021c/105 prov,cont | Errado: isso descreve o passivo contingente; na provisão, a obrigação já existe. | =
mais5/1 depr | Certo: (90 − 18) ÷ 6 = 12. | O carro custou R$ 90 mil e será vendido por R$ 18 mil daqui a seis anos. Os 72 mil de perda, em seis anos, dão 12 mil por ano.
mais5/2 terr | Errado: o terreno não se desgasta; separa-se do prédio. | =
mais5/3 doac | Certo: ninguém pagou, então se usa o valor de mercado. | =
mais5/4 exau | Errado: recurso natural sofre exaustão. | =
`);
  W("CPU.custos", `
~obri | Sistema de custos | a LRF manda todo ente ter um | comparar escolas
~cons | Custo é consumo | conta o que foi usado, e não o que foi empenhado ou comprado | empenhou 1.000 e consumiu 800
~depr | Depreciação no custo | o bem durável entra aos poucos, pelo desgaste | veículo de 60 mil em 5 anos: mil por mês
~dirin | Direto e indireto | direto se identifica no objeto; indireto precisa de rateio | professor da turma e limpeza
~meto | Método de custeio | a norma não impõe um; depende do objetivo | absorção, variável, atividades
~acum | Ordem e processo | ordem: trabalho único. Processo: serviço repetido | ponte e vacinação
~item | Item de custo | tipo de insumo: pessoal, material, serviços, depreciação | 70 + 20 + 10
~obje | Objeto de custo | aquilo cujo custo se quer saber | aluno, escola, programa
~deci | Uso da informação | comparar, achar desvios e decidir | merenda de R$ 5 e de R$ 11
aut13/1 obri | Certo: está no art. 50 da LRF. | O DF gasta R$ 4 mil por aluno em uma escola e R$ 7 mil em outra. Sem sistema de custos, ninguém perceberia a diferença.
aut13/2 cons | Errado: empenho é reserva; custo é o que se consumiu. | A escola empenhou R$ 1.000 de papel e usou R$ 800 no mês. O custo do mês é R$ 800; o resto está no armário.
aut13/3 depr | Certo: o bem se gasta ao prestar o serviço. | A ambulância atende o mês todo e perde R$ 400 de valor. Ninguém empenhou isso, mas faz parte do custo dos atendimentos.
aut13/4 dirin | Certo: não dá para medir quanto cabe a cada consulta. | A limpeza do hospital custa R$ 30 mil. Reparte-se por metro quadrado entre os setores. A seringa usada em Ana é direta.
aut13/5 meto | Errado: a norma deixa escolher conforme a finalidade. | Para fixar o preço de um serviço, o ente usa o custeio pleno. Para comparar atividades, usa o ABC. Nenhum é imposto.
aut13/6 acum | Certo: é um trabalho único, com começo e fim. | A ponte tem sua própria ficha de custos, até ficar pronta. A vacinação, igual todo mês, soma os custos do mês.
seec2020/22 item | Certo: ele mostra do que é feito o custo. | =
seec2020/23 item,depr | Errado: comprar computador é investimento; o custo é o desgaste anual. | =
seec2020/24 deci | Certo: comparar custos mostra riscos e ajuda a escolher. | =
mais5/1 obje | Certo: em um, o alvo é o aluno; no outro, a escola. | =
mais5/2 depr | Errado: entra pelo desgaste, mês a mês. | =
mais5/3 acum | Certo: é serviço repetido e padronizado. | A equipe vacina 5 mil pessoas por mês, do mesmo jeito. Soma o gasto do mês, R$ 50 mil, e divide: R$ 10 por pessoa.
mais5/4 dirin | Errado: ele só atende aquela turma, então é direto. | =
`);
})();
