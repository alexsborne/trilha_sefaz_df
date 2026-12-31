/* Resposta direta, conceitos e exemplo de cada questão de Legislação Tributária, parte 2. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("LT.itcd", `
~itcd | ITCD | é o imposto dos estados e do DF sobre herança e doação | receber R$ 100 mil do pai
~morte | Fato gerador na herança | é a morte; vale a alíquota daquele dia, e não a do inventário | morte em 2024 e inventário em 2027: alíquota de 2024
~quem | Quem cobra o ITCD | imóvel: onde ele fica. Bem móvel: domicílio do doador ou do falecido | casa em Goiânia: Goiás. Conta no banco de morador do DF: DF
~renab | Renúncia pura | o herdeiro abre mão sem escolher ninguém; não há doação | três irmãos, um sai e os outros dois dividem
~rentr | Renúncia a favor de alguém | é aceitar a herança e doar; há dois impostos | “renuncio em favor de meu irmão”
~faixa | Cálculo por faixas | cada fatia do valor paga a própria alíquota | 4% até o limite e 5% só no que passar
~segv | Seguro de vida | vai direto da seguradora ao beneficiário e não é herança | filha recebe R$ 200 mil sem ITCD
~meac | Meação e excesso | cada cônjuge tem metade dos bens comuns; o que passa disso, sem pagamento, é doação | metade de R$ 300 mil e ficou com R$ 400 mil: excesso de R$ 100 mil
~quinh | Quinhão | é a parte de cada herdeiro na herança | R$ 600 mil para três filhos: R$ 200 mil cada
~donat | Doador e donatário | doador dá, donatário recebe; no DF, o donatário é o contribuinte e o doador responde junto | a mãe doa, a filha paga
~soma | Soma das doações | no DF, doações entre as mesmas pessoas em 12 meses são somadas | duas de R$ 800 mil viram R$ 1,6 milhão
~legado | Legado | é um bem certo deixado em testamento a alguém | “deixo meu apartamento à neta”
~encargo | Encargo | é um dever imposto a quem recebe; não afasta o imposto | cuidar do jazigo da família
~variosfg | Um fato gerador por pessoa | há tantos fatos geradores quantos forem os que recebem | um imóvel para três filhos: três doações
~solit | Responsável solidário | pode ser cobrado junto com o contribuinte | tabelião que faz o inventário sem conferir o imposto
aut5/1 morte | Errado: a herança passa no instante da morte, então vale a alíquota de 2024. | Pedro morreu em 2024, quando a alíquota era 4%. O inventário só abriu em 2027. Mesmo que a lei tenha subido para 8%, os filhos pagam 4%.
aut5/2 quem | Certo: imóvel paga onde está, e Goiânia fica em Goiás. | =
aut5/3 rentr,renab | Errado: escolher quem fica com a parte é aceitar e doar, e isso paga imposto. | =
aut5/4 faixa | Certo: R$ 48 mil da primeira fatia mais R$ 15 mil do excedente são R$ 63 mil. | Quem recebe R$ 1 milhão fica só na primeira faixa: R$ 40 mil. Com R$ 1,5 milhão, só os R$ 300 mil finais pagam 5%.
aut5/5 segv | Errado: o seguro não faz parte da herança, então não entra na base. | O pai tinha seguro de R$ 300 mil em nome da filha. A seguradora paga direto a ela. ITCD sobre esse valor: zero.
aut5/6 meac | Certo: cada um tinha R$ 300 mil; quem levou R$ 400 mil ganhou R$ 100 mil de graça. | A partilha deixou R$ 400 mil para Ana e R$ 200 mil para Beto, sem compensação. O excesso é R$ 100 mil, e a 4% o ITCD é R$ 4 mil.
aut5/7 donat | Errado: está invertido; no DF paga quem recebe, e o doador só responde junto. | =
aut5/8 soma | Errado: em até 12 meses, as doações entre as mesmas pessoas são somadas. | O pai doa R$ 800 mil em janeiro e R$ 800 mil em junho. O fisco soma R$ 1,6 milhão, e parte do total passa para a faixa de 5%.
sefazce2021/47 segv | Errado: o dinheiro do seguro nunca pertenceu ao falecido, logo não é herança. | =
sefazce2021/150 legado,encargo | Certo: quem recebe por testamento herda, e o dever imposto não muda isso. | =
sefazce2021j/148 itcd,quem | Errado: o imposto é do estado ou do DF, nunca do município. | =
mais4/1 quem | Certo: carro é bem móvel, e na doação vale o domicílio do doador, o DF. | João mora no Guará e doa um carro de R$ 50 mil ao sobrinho de Goiânia. O ITCD é do DF. Se doasse um terreno em Goiás, seria de Goiás.
mais4/2 renab,rentr | Certo: quem sai sem indicar ninguém não doou nada. | =
mais4/3 faixa | Errado: a alíquota maior só pega o que passa do limite. | =
mais4/4 quinh,meac | Errado: receber a mais, de graça, é doação e paga ITCD. | Cada irmão teria R$ 200 mil. Um recebeu R$ 300 mil sem pagar nada aos outros. Há ITCD sobre os R$ 100 mil a mais.
mais4/5 variosfg | Certo: cada filho recebe a sua parte, então são três doações. | =
mais4/6 donat,solit | Certo: paga quem recebe, e o cartório pode ser cobrado se fizer o ato sem conferir. | O tabelião lavra o inventário de R$ 500 mil sem a prova do imposto. O DF pode cobrar do herdeiro e também do tabelião.
`);
  W("LT.iptu", `
~iptu | IPTU | é o imposto anual sobre imóvel em zona urbana | o carnê de início de ano
~aliu | Alíquotas do IPTU no DF | 0,30% residencial, 1% comercial construído e 3% terreno sem construção | R$ 300 mil: R$ 900, R$ 3 mil ou R$ 9 mil
~zona | Zona urbana | exige ao menos dois dos cinco melhoramentos da lei, feitos pelo poder público | rua com água e iluminação
~melh | Melhoramentos | calçamento com escoamento de chuva, água, esgoto, iluminação e escola ou posto de saúde a até 3 km | basta ter dois
~partic | Contrato particular | não muda quem deve ao fisco | o aluguel manda o inquilino pagar, mas o DF cobra do dono
~contu | Contribuinte do IPTU | proprietário, titular do domínio útil ou possuidor com intenção de dono | morador de condomínio irregular
~venal | Valor venal | é o valor estimado de venda do imóvel, terreno mais construção | lote de R$ 200 mil e casa de R$ 100 mil: R$ 300 mil
~corr | Correção monetária | atualizar pela inflação não é aumentar tributo e pode ser por decreto | inflação de 4%: de 300 para 312 mil
~leig | Aumento real | acima da inflação exige lei, ou decreto que siga critérios já fixados em lei | correção de 9% com inflação de 5%
~anu | Anterioridade anual | a lei que aumenta tributo só vale no ano seguinte | publicada em 2027, vale em 2028
~nov | Espera de 90 dias | regra geral que não se aplica à base de cálculo do IPTU e do IPVA | nova planta de valores de 20/12 vale em 1º/1
~itr | ITR | é o imposto federal sobre imóvel rural; o imóvel urbano usado na lavoura também paga ITR | horta comercial no meio da cidade
~mistou | Uso misto | com loja (ICMS) divide-se a área; com atividade só de ISS, mantém-se tudo residencial | mercadinho na garagem: divide. Costureira: não
~fgiptu | Fato gerador do IPTU | ocorre uma vez por ano, em 1º de janeiro | vendeu em fevereiro: o dono de janeiro é o contribuinte
~sucim | Sucessão do comprador | quem compra o imóvel responde pelo imposto atrasado, salvo prova de quitação no título | comprou com IPTU de R$ 900 em aberto
~solu | Solidariedade | o fisco pode cobrar tudo de qualquer um dos devedores | o dono do cartório ou o possuidor
~cadas | Atualização do cadastro | mudança na construção deve ser avisada em 30 dias | terminou o segundo andar
aut5/1 aliu | Certo: terreno sem construção paga 3%, e 3% de R$ 300 mil são R$ 9 mil. | =
aut5/2 zona,melh | Errado: bastam dois dos cinco melhoramentos. | A rua é de terra e não tem esgoto, mas tem água encanada e postes de luz. Já pode ser zona urbana.
aut5/3 partic,contu | Errado: o contrato de aluguel não vale contra o fisco, que cobra do proprietário. | =
aut5/4 corr | Certo: corrigir pela inflação não é aumento, e por isso cabe em decreto. | =
aut5/5 nov,anu | Errado: a base de cálculo do IPTU não espera os 90 dias; só a virada do ano. | =
aut5/6 itr | Certo: para o STJ, o uso rural comprovado leva ao ITR, mesmo dentro da cidade. | Um terreno em Taguatinga produz hortaliças para venda, com notas. Mesmo na zona urbana, o dono paga ITR à União, e não IPTU.
aut5/7 mistou,aliu | Errado: atividade só de ISS dentro da casa mantém a alíquota residencial. | =
aut5/8 fgiptu,sucim | Certo: em 1º de janeiro o dono era o vendedor, e o comprador só entra como responsável. | O carnê é de R$ 900. Rui vendeu em 10 de fevereiro: é o contribuinte do ano. Se ninguém pagou, o DF pode cobrar de quem comprou.
seec2020/144 contu | Errado: a posse com intenção de dono já basta, mesmo sem cartório. | Lia comprou uma casa em condomínio irregular e só tem o contrato. Mora como dona. O carnê do IPTU vem no nome dela.
seec2020/145 solu,contu | Certo: o fisco pode escolher entre o possuidor e o proprietário. | =
seec2020/146 venal | Errado: o terreno inteiro entra no valor venal, com ou sem construção em cima. | =
mais4/1 aliu | Certo: imóvel comercial construído paga 1%, e 1% de R$ 400 mil são R$ 4 mil. | A sala comercial de R$ 400 mil paga R$ 4 mil. Se fosse um apartamento do mesmo valor, pagaria 0,30%: R$ 1.200.
mais4/2 mistou | Errado: o mercadinho paga ICMS, então a área é dividida, e só a loja paga 1%. | A casa vale R$ 300 mil e o mercadinho ocupa 20%. Sobre R$ 240 mil paga 0,30% (R$ 720) e sobre R$ 60 mil paga 1% (R$ 600).
mais4/3 zona,melh | Certo: água e iluminação são dois dos cinco, e isso é o mínimo. | O bairro tem rede de água e postes, mas não tem esgoto nem calçamento. Com a lei local definindo a zona, já paga IPTU.
mais4/4 corr,leig | Certo: inflação por decreto; aumento real só com lei. | A inflação foi de 5%. O decreto pode levar o valor de R$ 200 mil a R$ 210 mil. Para chegar a R$ 218 mil, precisa de lei.
mais4/5 cadas | Errado: o prazo é de 30 dias. | Marcos terminou o segundo andar em 2 de maio. Tem até o começo de junho para avisar. Se calar, paga multa e a diferença de imposto.
mais4/6 fgiptu,sucim | Errado: o fato gerador é um só por ano, em 1º de janeiro. | O imóvel mudou de dono em março. Não nasce outro IPTU. Se o vendedor não pagou os R$ 900 do ano, o comprador pode ser cobrado.
`);
  W("LT.ipva", `
~ipva | IPVA | é o imposto anual sobre a propriedade de veículo automotor | carro, moto e, desde 2023, lancha e avião
~aliv | Alíquotas do IPVA no DF | 3% carro, 2% moto e 1% carga pesada e ônibus | moto de R$ 20 mil: R$ 400
~fgv | Fato gerador do IPVA | usado: 1º de janeiro. Novo: data da compra. Importado: desembaraço na alfândega | comprou usado em março: o fato foi em janeiro, com o vendedor
~propv | IPVA proporcional | no ano da compra, paga-se por meses; o mês conta se restarem mais de 15 dias | comprou em 10 de julho: 6 de 12 meses
~aereo | Aeronaves e embarcações | a reforma de 2023 as incluiu, com exceções como pesca, transporte e uso agrícola | lancha de passeio pode pagar
~comun | Comunicação da venda | o vendedor deve avisar o Detran; se não avisa e a lei local prevê, responde junto | vendeu, não avisou e recebeu a cobrança
~isev | Isenções do IPVA no DF | veículo novo comprado em loja do DF por consumidor em dia, carro com mais de 15 anos e elétricos e híbridos até 2027 | carro de 2010 em 2027
~repv | Repartição do IPVA | metade vai ao município do licenciamento; o DF não tem municípios e fica com tudo | R$ 1.000 no DF: R$ 1.000 do DF
~presv | Prescrição do IPVA | são 5 anos para cobrar, contados do dia seguinte ao vencimento | venceu em 20/2: conta de 21/2
~decv | Decadência | é o prazo para lançar o imposto; é nela que aparece o “1º de janeiro do ano seguinte” | não confundir com o prazo de cobrança
~maqa | Máquinas agrícolas | ficam fora do IPVA; desde 2023, pela própria Constituição | a colheitadeira da fazenda
~multv | Acréscimos por atraso | atualização, juros e multa de mora, mesmo para quem paga por vontade própria | 20 dias de atraso: multa de 5%
~nincv | Não incidência e isenção | na não incidência o fato nem ocorre; na isenção ocorre e a lei dispensa | carro roubado: não incidência
aut5/1 propv,fgv | Certo: R$ 3.000 por ano, vezes 6 de 12 meses, dá R$ 1.500. | =
aut5/2 aereo | Errado: a emenda de 2023 passou a permitir a cobrança. | A lancha de passeio de R$ 500 mil pode pagar IPVA se a lei local prever. O barco do pescador continua fora.
aut5/3 comun | Errado: no DF, quem não avisa a venda responde junto com o novo dono. | =
aut5/4 isev | Certo: a lei quer estimular as lojas do DF, e por isso faz essas exigências. | Carla compra carro zero em loja de Taguatinga e não tem dívida ativa: isenta no ano. Se comprasse em Goiânia, pagaria proporcional.
aut5/5 fgv | Errado: carro usado tem fato gerador em 1º de janeiro, quando ainda era do vendedor. | Leo compra em março um carro de 2020. O IPVA do ano nasceu em 1º de janeiro, com o antigo dono. Leo pode ser cobrado, mas como responsável.
aut5/6 isev | Certo: a isenção existe e tem data para acabar, 31 de dezembro de 2027. | =
aut5/7 repv | Errado: região administrativa não é município e não recebe repartição. | =
aut5/8 presv,decv | Errado: esse marco é da decadência; a cobrança prescreve a partir do dia seguinte ao vencimento. | =
seec2020/147 maqa | Certo: a máquina que não roda em via pública não paga, e hoje a Constituição reforça isso. | =
seec2020/148 multv | Certo: pagar por vontade própria evita a multa punitiva, mas não os encargos do atraso. | =
seec2020/149 nincv | Errado: não é isenção; sem o carro, falta o próprio fato gerador. | O carro foi roubado em abril e não voltou. O dono não paga o período sem ele, porque não tem mais a posse nem o uso.
mais3/1 aliv | Errado: moto paga 2%, então são R$ 400; R$ 600 seria o valor do carro. | A moto vale R$ 20 mil: 2% são R$ 400. Um carro do mesmo valor pagaria 3%: R$ 600. O item usou a alíquota do carro.
mais3/2 isev | Certo: no DF, passou de 15 anos, não paga. | Um carro fabricado em 2010 completa 17 anos em 2027. No DF está isento, antes mesmo de chegar aos 20 anos da regra nacional.
mais3/3 presv | Certo: o prazo de cobrança corre desde o dia seguinte ao vencimento. | O IPVA de 2027 venceu em 20 de fevereiro. Os 5 anos contam de 21 de fevereiro e terminam em fevereiro de 2032.
mais3/4 repv | Errado: nada vai para a União; no DF fica tudo com o próprio DF. | IPVA de R$ 1.000 pago em Brasília: R$ 1.000 do DF. Pago em Goiânia: R$ 500 de Goiás e R$ 500 da cidade.
mais3/5 fgv | Errado: no importado, o fato gerador é o desembaraço, e não o emplacamento. | O carro importado foi liberado na alfândega em 5 de agosto e emplacado no dia 20. O IPVA nasceu em 5 de agosto.
mais3/6 comun | Certo: o STJ aceita essa cobrança quando existe lei local. | =
`);
  W("LT.lodf", `
~lodf | Lei Orgânica do DF (LODF) | é a “constituição” do Distrito Federal | define Câmara Legislativa, governador e finanças
~adif | Controle pelo STF | uma regra da LODF que contraria a Constituição Federal pode ser derrubada | proibição de isenções no fim da legislatura
~carr | Competência da auditoria tributária | lançar, fiscalizar e arrecadar tributos é da carreira; a exceção são as taxas de poder de polícia | ICMS: auditor. Taxa sanitária: pode ser a vigilância
~pp | Poder de polícia | é fiscalizar e limitar atividades pelo interesse público | vistoria de restaurante
~qabs | Maioria absoluta | mais da metade de todos os deputados: 13 de 24 | aprova lei complementar e derruba veto
~q23 | Dois terços | 16 de 24 deputados, em dois turnos, para emendar a LODF | 15 votos não bastam
~q35 | Três quintos | é o quórum para emendar a Constituição Federal | 308 dos 513 deputados federais
~lcomp | Lei complementar | trata dos temas que a LODF reserva a ela, como o código tributário | mudar o código exige 13 votos
~inic | Iniciativa exclusiva | só uma autoridade pode propor aquele projeto | o orçamento só o governador envia
~emo | Emenda ao orçamento | tem de indicar de onde sai o dinheiro, sem tocar em pessoal, dívida e transferências | tira de propaganda e põe em creche
~ppaldo | PPA e LDO | plano de quatro anos e lei com as prioridades do ano; o orçamento segue os dois | a creche precisa caber neles
~tcdf | Tribunal de Contas do DF | dá parecer sobre as contas do governador e julga as dos demais gestores | secretário é julgado por ele
~parec | Parecer prévio | é a opinião técnica do tribunal; quem julga o governador é a Câmara Legislativa | o tribunal opina e os deputados decidem
~lesp | Lei específica | benefício fiscal deve estar em lei que trate só dele ou do tributo | desconto de IPVA escondido em lei de trânsito não vale
~ouro | Regra de ouro | empréstimos não podem passar das despesas de capital, salvo crédito aprovado por maioria absoluta | empréstimo de 120 para capital de 100
~legal | Legalidade tributária | só lei cria tributo; decreto apenas detalha | nova taxa exige votação
~refa | Reforma agrária | a transferência do imóvel desapropriado para esse fim não paga impostos | fazenda entregue a assentados
aut5/1 adif,lodf | Errado: o STF derrubou essa proibição, porque ela travava demais o poder de tributar do DF. | Em 2026, último ano da legislatura, os deputados aprovam uma isenção. Ela não é nula só pela data. Continuam valendo os limites da responsabilidade fiscal.
aut5/2 carr | Certo: o ICMS é tarefa exclusiva da carreira de auditoria. | Um servidor administrativo pode organizar os processos, mas não pode assinar um auto de infração de ICMS. Quem assina é o auditor.
aut5/3 lcomp,qabs | Errado: o código tributário é assunto de lei complementar, que pede maioria absoluta. | Votação para mudar o código: 11 a favor e 5 contra. Seria maioria simples, mas não chega a 13 votos. O projeto não passa.
aut5/4 inic | Errado: só o governador pode propor o orçamento, mesmo que se atrase. | =
aut5/5 emo,ppaldo | Certo: gasto novo só entra se outro sair, e a folha de pessoal não pode ser cortada. | A deputada quer R$ 1 milhão para uma creche. Corta R$ 1 milhão de propaganda: pode. Se cortasse da folha dos professores, não poderia.
aut5/6 tcdf,parec | Certo: para o governador o tribunal só opina; os outros gestores ele julga. | O governador entrega as contas do ano: o tribunal dá um parecer e os deputados decidem. As contas do secretário de Saúde, o próprio tribunal julga.
aut5/7 q23,qabs | Errado: são dois terços, em dois turnos. | Com 13 votos aprova-se uma lei complementar. Para emendar a Lei Orgânica são 16 votos, duas vezes.
seec2020/41 carr,pp | Certo: a regra é a carreira de auditoria, com exceção das taxas de poder de polícia. | =
seec2020/42 q23,q35 | Errado: o DF exige dois terços; três quintos é da Constituição Federal. | =
seec2020/121 refa | Certo: cobrar imposto encareceria a reforma agrária, e por isso a transferência é livre. | =
mais4/1 qabs | Certo: são 13 votos dos 24 deputados. | O governador veta um projeto. Na sessão, 12 deputados votam contra o veto. Falta um voto, e o veto fica.
mais4/2 parec,tcdf | Errado: o tribunal dá parecer, e quem julga o governador é a Câmara Legislativa. | O tribunal opina pela rejeição das contas do governador. A decisão final é dos deputados. Já as contas do secretário, o tribunal julga.
mais4/3 lesp | Certo: isso evita favor escondido em lei de outro assunto. | Uma lei sobre semáforos traz, no último artigo, desconto de IPVA. O desconto é inválido, porque a lei não trata do tributo.
mais4/4 ouro,qabs | Certo: é a exceção à regra de ouro, com finalidade certa e maioria absoluta. | O DF quer R$ 120 milhões de empréstimo e investirá R$ 100 milhões. Os R$ 20 milhões a mais precisam de crédito específico, com 13 votos.
mais4/5 legal | Errado: criar tributo exige lei aprovada pela Câmara Legislativa. | O governador quer uma nova taxa. Envia o projeto, os deputados votam e ele sanciona. O decreto só vem depois, para explicar como pagar.
mais4/6 emo | Errado: a emenda não pode tirar dinheiro de pessoal. | A praça custa R$ 500 mil. Tirar da publicidade: pode. Tirar dos salários dos servidores: não pode.
`);
  W("LT.dl82", `
~cm | Contribuição de melhoria | é cobrada quando uma obra pública valoriza o imóvel | asfalto que aumenta o preço das casas
~limcm | Limites da contribuição | no total, o custo da obra; para cada um, o quanto o imóvel valorizou | subiu R$ 5 mil: paga até R$ 5 mil
~edital | Edital prévio | publica projeto, custo, parcela a financiar, zona e fatores de valorização | sai antes da cobrança
~impcm | Impugnação do edital | o dono tem ao menos 30 dias, e a prova é dele | apresenta laudo de que custou menos
~extra | Programa extraordinário | é a obra pedida por ao menos dois terços dos donos interessados | 30 donos: 20 assinaturas
~isecm | Cota do isento | fica por conta do DF, e não dos vizinhos | cota da igreja: o DF paga
~parc | Parcelamento | divide a dívida e suspende a cobrança; só o pagamento final extingue | R$ 12 mil em 60 meses
~conf | Confissão de dívida | pedir parcelamento é reconhecer que deve, e isso zera a contagem da prescrição | três anos já corridos voltam a zero
~entr | Entradas no DF | 5% no primeiro parcelamento, 10% no primeiro reparcelamento e 25% no seguinte | saldo de R$ 8 mil: R$ 800 e depois R$ 2 mil
~canc | Cancelamento | três parcelas em aberto, ou uma com mais de 90 dias | venceu em 10/1 e não pagou até 15/4
~retp | Tributo retido | foi descontado de outra pessoa e não pode ser parcelado | ISS tirado do pagamento do faxineiro
aut6/1 isecm,cm | Errado: quem banca a parte do isento é o DF, não os vizinhos. | A cota da igreja seria de R$ 5 mil. Como ela é isenta, o DF assume o valor. As outras casas continuam pagando só a parte delas.
aut6/2 extra | Certo: obra de interesse mais restrito precisa do pedido de dois terços dos donos. | A rua tem 30 donos e quer um calçadão. São necessárias 20 assinaturas. Com 19, o programa não começa.
aut6/3 retp | Errado: o dinheiro já era de outro e tinha de ser entregue; a lei não deixa parcelar. | A empresa descontou R$ 500 de ISS do prestador e ficou com o valor. Tem de pagar de uma vez e ainda pode responder por crime.
aut6/4 canc | Certo: uma só parcela com mais de 90 dias já basta. | A parcela venceu em 10 de janeiro. Em 15 de abril são 95 dias de atraso. O parcelamento pode ser cancelado, mesmo com as outras em dia.
aut6/5 parc | Errado: ele só suspende a cobrança; a dívida e as multas continuam. | Dívida de R$ 10 mil com multa de R$ 1 mil: parcela-se R$ 11 mil. Só quando a última parcela é paga o crédito acaba.
aut6/6 entr | Certo: a entrada sobe de 10% para 25%. | Saldo de R$ 8 mil. No primeiro reparcelamento, a entrada é R$ 800. Se descumprir e pedir de novo, sobe para R$ 2 mil.
aut6/7 impcm,edital | Errado: quem reclama é que precisa provar o erro. | O edital diz que a rua custou R$ 1 milhão. O morador acha que foram R$ 800 mil. Ele deve trazer o laudo que mostre isso.
seec2020/153 edital,limcm | Certo: primeiro se publicam os critérios; depois se divide conforme a valorização de cada um. | =
seec2020/154 impcm | Errado: a prova cabe a quem impugna, e não ao DF. | =
mais5/1 parc | Certo: 12.000 ÷ 60 meses = R$ 200. | A dívida de R$ 12 mil em 60 meses dá R$ 200 por mês. Uma empresa em recuperação judicial poderia usar 84 meses: cerca de R$ 143.
mais5/2 entr | Errado: no primeiro parcelamento a entrada é de 5%. | Débito de R$ 20 mil. Entrada de 5%: R$ 1.000. Os 25%, ou R$ 5 mil, só aparecem a partir do segundo reparcelamento.
mais5/3 conf | Certo: quem pede para pagar em partes admite que deve. | A dívida tinha 3 anos de prescrição corridos. O contribuinte pede parcelamento. A contagem recomeça do zero.
mais5/4 canc | Errado: 30 dias só geram encargos; o corte é acima de 90 dias ou três parcelas. | A parcela de março foi paga em abril: só juros e multa. Se ainda estivesse aberta em julho, o parcelamento cairia.
`);
  W("LT.confaz", `
~conv | Convênio de ICMS | é o acordo dos estados e do DF que autoriza benefício desse imposto | autorizar isenção de um remédio
~quor | Quóruns do convênio | conceder: todos os presentes. Revogar: quatro quintos dos presentes | 20 presentes: 20 votos e 16 votos
~ratif | Ratificação tácita | calar por 15 dias é concordar; para rejeitar, é preciso decreto | o DF não publica nada: aceitou
~lesp | Lei específica | além do convênio, o benefício precisa de lei local | convênio do remédio mais lei do DF
~formas | Formas de benefício | isenção, redução de base, crédito presumido e devolução do imposto; todas pedem convênio | crédito de 67 sobre 100: paga 33
~presu | Crédito presumido | é um abatimento dado pela lei, sem compra correspondente | deve R$ 100 e abate R$ 67
~conva | Convalidação da LC 160/2017 | regularizou benefícios antigos com dois terços dos entes e um terço de cada região | 18 dos 27
~proto | Protocolo | acordo entre alguns estados sobre fiscalização e procedimentos; não dá benefício | troca de dados entre DF e São Paulo
~nulo | Benefício sem convênio | é nulo: cobra-se o imposto dispensado, e o comprador perde o crédito | desconto irregular da fábrica
~cola | Adesão regional | o estado pode copiar benefício de outro da mesma região | o DF copiou Goiás, não São Paulo
~guerra | Guerra fiscal | disputa entre estados que dão desconto para atrair empresas | fábrica muda de estado pelo ICMS menor
aut6/1 quor,ratif | Errado: contam só os presentes; os ausentes se manifestam depois, até pelo silêncio. | Há 20 representantes na reunião e todos aprovam. O convênio passa. Os 7 ausentes têm 15 dias para se opor.
aut6/2 quor | Certo: tirar benefício é menos rigoroso que dar. | Com 25 presentes, bastam 20 votos para revogar. Para conceder, seriam os 25.
aut6/3 conv,lesp | Errado: o convênio só autoriza; falta a lei do DF. | O convênio permite isentar um remédio. Enquanto a Câmara Legislativa não aprovar a lei, a farmácia do DF segue pagando ICMS.
aut6/4 formas,presu | Certo: o que importa é o efeito de pagar menos, qualquer que seja o nome. | A empresa deve R$ 100 e recebe crédito presumido de R$ 67. Paga R$ 33. Como o efeito é o de um desconto, precisa de convênio.
aut6/5 conva,guerra | Certo: a lei criou um quórum menor para resolver benefícios antigos. | São 27 entes. Dois terços são 18. Além disso, cada região precisa ter ao menos um terço dos seus estados a favor.
aut6/6 proto,conv | Errado: benefício exige convênio com todos; protocolo só trata de procedimentos. | DF e São Paulo podem combinar como fiscalizar a substituição tributária. Não podem combinar entre si um desconto de ICMS.
aut6/7 ratif | Errado: o silêncio vale como sim. | O convênio saiu no dia 5 e o DF nada publicou até o dia 20. A lei considera que o DF aceitou.
mais8/1 nulo | Certo: o benefício irregular é nulo e contamina o crédito de quem comprou. | A fábrica de outro estado recebeu desconto irregular de R$ 7 mil. A loja do DF que comprou dela pode perder esse crédito.
mais8/2 cola | Errado: só se copia benefício da mesma região, e São Paulo é Sudeste. | O DF, no Centro-Oeste, copiou programas de Goiás e de Mato Grosso do Sul. Um desconto paulista não poderia copiar.
mais8/3 ratif | Certo: quem cala em 15 dias concorda. | =
`);
  W("LT.benef", `
~atac | Benefício do atacadista | crédito de 3% sobre saídas interestaduais para comércio ou indústria | venda de R$ 200 mil a mercado de Goiás: R$ 6 mil
~outorg | Crédito outorgado | é um desconto dado pela lei, calculado sobre a venda | 3% da saída
~empr | EMPREGA-DF | dá crédito presumido de até 67% do ICMS sobre produtos de fabricação própria | ICMS de R$ 100 mil: até R$ 67 mil
~acre | Benefício sobre o acréscimo | empresa já instalada só ganha sobre o que recolher a mais que a média anterior | média 50, agora 80: sobre 30
~cola | Adesão regional | copiar benefício de estado da mesma região, sem ampliar | de Goiás, o atacado; de Mato Grosso do Sul, a indústria
~regul | Prazo para regularizar | notificado do débito, o beneficiário tem 30 dias | pagou em 20 dias: continua
~cass | Perda do benefício | só pode pedir de novo depois de 6 meses, e cabe recurso | perdeu em março: setembro
~reserv | Reserva de incentivos | o valor economizado vai para o capital ou para reserva, e não para lucro dos sócios | economizou R$ 60 mil: reserva de R$ 60 mil
~saldo | Saldo credor | é a sobra de créditos do mês; no regime do atacadista, dura três meses seguidos | sobra de janeiro perde-se após março
~fundo | Fundo de compensação | a União compensa benefícios onerosos e por prazo certo que perdem valor com a reforma | fábrica com metas de emprego até 2032
~oner | Benefício oneroso | exige contrapartida da empresa | desconto em troca de cem empregos
aut6/1 atac,outorg | Errado: vale para venda a outro estado e para quem revende ou industrializa, não para consumidor do DF. | =
aut6/2 empr | Certo: o teto é 67%, e o percentual exato depende da avaliação do projeto. | A fábrica deve R$ 100 mil de ICMS. Se conseguir o máximo, abate R$ 67 mil e paga R$ 33 mil.
aut6/3 acre | Errado: para quem já existe, o desconto recai só sobre o aumento. | A média era R$ 50 mil por mês e subiu para R$ 80 mil. O benefício se aplica aos R$ 30 mil a mais, e o DF não perde os R$ 50 mil.
aut6/4 cola | Certo: a LC 160/2017 permite copiar benefício de vizinhos da mesma região. | O DF copiou de Goiás o crédito de 3% do atacado e de Mato Grosso do Sul o incentivo à indústria.
aut6/5 regul,cass | Errado: antes de perder, a empresa é avisada e tem 30 dias para pagar. | A notificação chegou em 1º de março. A empresa pagou em 20 de março e manteve o benefício.
aut6/6 reserv | Certo: o ganho tem de ficar no negócio, e não virar lucro distribuído. | A empresa economizou R$ 60 mil de ICMS. Registra R$ 60 mil em reserva de incentivos, em vez de repartir com os sócios.
mais8/1 saldo | Errado: há limite de três meses seguidos; depois a sobra é cancelada. | O atacadista ficou com R$ 10 mil de sobra em janeiro. Não usou até o fim de março. O valor é estornado.
mais8/2 fundo,oner | Certo: acabando o ICMS, acaba o benefício, e o fundo socorre os que exigiam contrapartida. | A fábrica prometeu 200 empregos até 2032 em troca de desconto. Pode pedir compensação. Quem tinha desconto sem contrapartida, não.
mais8/3 cass | Errado: é preciso esperar 6 meses. | O atacadista perdeu o benefício em março. Só em setembro pode pedir de novo, e não em abril.
mais8/4 atac | Certo: 3% de R$ 200 mil são R$ 6 mil. | O atacadista do DF vende R$ 200 mil a mercados de Goiás e R$ 50 mil a consumidores daqui. O crédito é 3% só dos R$ 200 mil: R$ 6 mil.
`);
  W("LT.kandir", `
~perm | Crédito do ativo permanente | ICMS da máquina em 48 parcelas, na proporção das saídas tributadas; vendeu antes, perde o resto | R$ 4.800: R$ 100 por mês
~consu | Uso e consumo | é o material gasto pela própria empresa; só dá crédito a partir de 2033 | papel e caneta do escritório
~ipib | IPI e base do ICMS | fica fora se a venda for entre contribuintes, para revender ou industrializar, e gerar os dois impostos | à loja: fora. À família: dentro
~dentro | Cálculo por dentro | o imposto está dentro do preço; divide-se por 1 menos a alíquota | R$ 800 a 20%: 800 ÷ 0,80 = 1.000
~transp | Transporte interestadual | o ICMS nasce no início da viagem e é do estado de partida | carga do DF para a Bahia: DF
~st | Substituição tributária | a fábrica retém o imposto das vendas seguintes | retido = imposto da cadeia menos o próprio
~mva | Margem de valor agregado | percentual que estima o preço final | R$ 100 com 40%: R$ 140
~estorno | Estorno | é cancelar o crédito quando não há saída tributada, como em furto, perda ou isenção | furto de mercadoria com crédito de R$ 200: devolve R$ 200
~filial | Transferência entre filiais | não paga ICMS, e o crédito segue junto até a alíquota interestadual | crédito de 20%: 12% vão e 8% ficam
~dcond | Desconto condicional | depende de evento futuro e fica na base | “R$ 50 a menos se pagar em 5 dias”
~exp | Exportação | não paga na saída e mantém o crédito | exporta R$ 100 mil: zero de ICMS
~habit | Habitualidade | contribuinte vende com frequência ou volume de comércio | vender o próprio sofá uma vez não conta
~semh | Contribuinte sem habitualidade | na importação e no leilão de mercadoria apreendida, qualquer pessoa paga | Lucas arremata um notebook
~estabk | Estabelecimento | é o local de atividade, construído ou não, próprio ou de terceiro, fixo ou temporário | barraca de fogos em terreno alugado
~trespa | Venda do negócio inteiro | transferir o estabelecimento não é vender mercadoria | loja passada com o estoque
~fgk | Momento do fato gerador | venda: saída. Importação: desembaraço. Refeição: fornecimento. Transporte: início | saiu dia 30, entregue dia 2: vale o dia 30
~energ | Crédito de energia | hoje só para quem a usa na indústria, a revende ou exporta | fábrica: sim. Supermercado: não
aut6/1 perm | Certo: 4.800 ÷ 48 = 100, e metade das saídas é tributada: R$ 50. | A máquina trouxe R$ 4.800 de ICMS. Por mês são R$ 100. Como metade das vendas é isenta, só R$ 50 podem ser usados.
aut6/2 consu | Errado: material usado pela própria loja só dará crédito em 2033. | A papelaria compra papel para vender: tem crédito. Compra papel para imprimir os próprios relatórios em 2027: não tem.
aut6/3 ipib | Errado: as três condições estão presentes, e o IPI fica fora. | =
aut6/4 dentro | Certo: R$ 800 são 80% do preço, então o preço é R$ 1.000. | Preço de R$ 1.000, ICMS de R$ 200, sobram R$ 800. Quem fizesse 800 × 1,2 = 960 pagaria R$ 192 e ficaria com só R$ 768.
aut6/5 transp | Errado: nasce no começo da viagem, e não no fim. | O caminhão sai de Brasília na segunda e chega a Salvador na quarta. O ICMS do frete nasceu na segunda e é do DF.
aut6/6 st,mva | Certo: 140 × 20% = 28; menos os 20 da fábrica, sobram R$ 8. | A fábrica vende por R$ 100 e recolhe R$ 28: R$ 20 pela própria venda e R$ 8 pela venda do bar. O bar não paga de novo.
aut6/7 estorno | Errado: sem venda tributada, o crédito tem de ser devolvido, com ou sem culpa. | A loja comprou R$ 1.000 em roupas, com R$ 200 de crédito, e foi furtada. Não haverá venda, então estorna os R$ 200.
aut6/8 filial | Certo: não há imposto na remessa, e o crédito acompanha a mercadoria até o limite interestadual. | A mercadoria tinha R$ 200 de crédito, a 20%. Vai de Brasília para outra filial, com limite de 12%: R$ 120 seguem e R$ 80 ficam.
aut6/9 dcond | Errado: o desconto depende de pagar cedo, e na saída o preço ainda era o cheio. | A nota é de R$ 1.000, com R$ 50 de desconto para quem pagar em 5 dias. A base do ICMS é R$ 1.000, mesmo que o cliente pague cedo.
seec2020/136 exp | Certo: a Constituição tira o ICMS da exportação e ainda preserva os créditos. | =
sefazce2021/18 semh | Certo: no leilão de mercadoria apreendida, a lei dispensa a habitualidade. | Lucas nunca vendeu nada. Arremata um notebook de R$ 2.000 no leilão da Receita. Só por isso já deve ICMS.
sefazce2021/43 semh | Certo: basta importar, qualquer que seja a pessoa ou a finalidade. | =
sefazce2021/147 estabk | Certo: a lei aceita terreno sem construção, de outra pessoa e por pouco tempo. | Em junho, João monta uma barraca de fogos em terreno alugado por 20 dias. Para o ICMS, aquilo é um estabelecimento.
mais2/1 trespa | Certo: passou-se o negócio inteiro, e não mercadoria por mercadoria. | =
mais2/2 habit | Errado: uma venda isolada de coisa usada não faz ninguém comerciante. | Ana vende o próprio sofá por R$ 500: não é contribuinte. Se comprasse e revendesse dez sofás por mês, seria.
mais2/3 fgk | Certo: na venda, o marco é a saída da loja. | A geladeira saiu da loja em 30 de dezembro e chegou em 2 de janeiro. O ICMS nasceu em 30 de dezembro.
mais2/4 consu | Certo: a data foi adiada várias vezes e hoje é 1º de janeiro de 2033. | A loja compra R$ 500 de papel e caneta para uso interno em 2027. O ICMS embutido vira custo, sem crédito.
mais2/5 energ | Certo: a lei liga o crédito ao uso industrial da energia. | A fábrica de móveis paga R$ 1.000 de ICMS na luz das máquinas e se credita. O supermercado, mesmo com padaria, não.
mais2/6 filial | Errado: nem entre estados diferentes há fato gerador, porque o dono é o mesmo. | A rede manda R$ 10 mil em roupas de Goiânia para Brasília. Não paga ICMS na remessa. O imposto só nasce quando vender ao cliente.
mais2/7 estorno,exp | Certo: saída isenta cancela o crédito; a exportação é a exceção. | =
mais2/8 dentro | Certo: 850 ÷ 0,85 = R$ 1.000. | O preço é R$ 1.000 e o ICMS, R$ 150. Sobram R$ 850. Somar 15% sobre 850 daria R$ 977,50, que é o erro comum.
mais2/9 perm | Errado: vendida a máquina, as parcelas que faltavam se perdem. | A máquina dava R$ 100 por mês. Foi vendida no mês 20. Restavam 28 parcelas, ou R$ 2.800, que a empresa não usa mais.
mais2/10 ipib | Errado: a família é consumidora final, então o IPI entra na base. | A geladeira custa R$ 2.000 e tem R$ 200 de IPI. Vendida à família, a base do ICMS é R$ 2.200. Vendida à loja, seria R$ 2.000.
`);
  W("LT.reforma", `
~cbs | CBS | é a contribuição federal que substitui PIS e Cofins | vai para a União
~ibs | IBS | é o imposto de estados, DF e municípios que substitui ICMS e ISS | vai para o DF quando o consumo é aqui
~isel | Imposto Seletivo | recai sobre bens prejudiciais à saúde ou ao ambiente e entra na base de IBS e CBS | cerveja, cigarro
~unif | Alíquota uniforme | cada ente fixa a sua, igual para todos os bens e serviços | o DF pode baixar de 20% para 19% em tudo, não só em eventos
~reduc | Redução de alíquota | só a Constituição e a lei complementar criam; reduzir 60% é pagar 40% | 28% com redução de 60%: 11,2%
~tran | Transição do ICMS e do ISS | ficam em 90%, 80%, 70% e 60% de 2029 a 2032, e somem em 2033 | ICMS de 20%: 14% em 2031
~comite | Comitê Gestor | arrecada, distribui e uniformiza o IBS; quem fiscaliza são os entes | auditor do DF continua fiscalizando
~acordo | Início da CBS | acordo homologado no STF passou a cobrança para 1º de março de 2027 | venda de 10/2/2027: ainda PIS e Cofins
~fora | Cálculo por fora | o imposto é somado ao preço, sem entrar na própria base | R$ 100 a 28%: R$ 128
~dest | Princípio do destino | o imposto fica onde está o consumidor | compra de São Paulo entregue em Ceilândia: DF
~cash | Cashback | é a devolução do imposto a famílias de baixa renda do Cadastro Único, com renda por pessoa de até meio salário mínimo | parte da conta de luz volta
~credr | Crédito amplo | tudo que serve à atividade dá crédito; uso pessoal, não | papel do escritório sim, joia do sócio não
~fundo | Fundo de compensação | a União compensa benefícios de ICMS onerosos e com prazo certo | fábrica com incentivo até 2032
aut7/1 cbs,ibs | Errado: está trocado; a CBS fica no lugar de PIS e Cofins e o IBS, no lugar de ICMS e ISS. | Em 2033, a loja de Taguatinga vende uma camisa. O IBS vai para o DF e a CBS vai para a União. ICMS e ISS não existem mais.
aut7/2 unif,reduc | Errado: o ente escolhe uma alíquota só, igual para tudo. | O DF pode baixar o IBS de 20% para 19% em todos os produtos e serviços. Não pode baixar só para shows e eventos.
aut7/3 isel | Certo: o Seletivo soma-se ao preço antes de calcular IBS e CBS. | Cerveja de R$ 100 com R$ 20 de Imposto Seletivo. O IBS e a CBS são calculados sobre R$ 120.
aut7/4 tran | Certo: a queda é de 10 pontos por ano, e 2031 é o ano dos 70%. | O ICMS de 20% vira 18% em 2029, 16% em 2030, 14% em 2031 e 12% em 2032. Em 2033 acaba.
aut7/5 comite | Errado: fiscalizar, lançar e cobrar continua com estados, DF e municípios. | O Comitê distribui o dinheiro e padroniza as regras. Quem visita a loja de Ceilândia e lavra o auto é o auditor do DF.
aut7/6 reduc | Certo: reduzir 60% é pagar 40% de 28%, ou 11,2%. | Mensalidade escolar de R$ 1.000. Sem redução, seriam R$ 280. Com a redução de 60%, são R$ 112.
aut7/7 acordo | Errado: o acordo adiou a cobrança para 1º de março de 2027. | Venda feita em 10 de fevereiro de 2027: paga PIS e Cofins. Venda de 10 de março: paga CBS.
aut7/8 fora | Certo: o ICMS é por dentro e o IBS é por fora. | Preço de R$ 100 com 28% por fora: total de R$ 128. Por dentro, o mesmo cálculo daria R$ 138,89.
aut7/9 dest,ibs | Certo: o imposto acompanha o consumidor, que está no DF. | Rosa, em Ceilândia, compra uma TV de loja paulista. O IBS fica todo com o DF, que soma a parte de estado e a de município.
aut7/10 cash | Errado: exige Cadastro Único e renda de até meio salário mínimo por pessoa. | Família de 4 pessoas com renda de dois salários: meio por pessoa, tem direito. Casal sem filhos com a mesma renda: um por pessoa, não tem.
aut7/11 credr | Errado: uso pessoal dos sócios está fora do crédito. | A empresa compra papel para o escritório: aproveita o crédito. Compra uma joia para a sócia usar em festa: não aproveita.
aut7/12 fundo,tran | Certo: como o ICMS diminui, o benefício perde valor, e a União compensa quem tinha contrapartida e prazo. | A fábrica do DF tem desconto de ICMS até 2032 em troca de empregos. Com o ICMS caindo a partir de 2029, o fundo cobre a perda.
`);
})();
