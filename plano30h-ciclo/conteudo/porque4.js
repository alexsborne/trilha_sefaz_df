/* Resposta direta, conceitos e exemplo de cada questão de Direito Tributário, parte 2. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("DT.legis", `
~benig | Retroatividade benigna | lei que abranda punição alcança casos ainda não julgados em definitivo | multa cai de 100% para 50%
~datafg | Lei do dia do fato | a alíquota é a da data do fato gerador, mesmo que mude depois | fato de 2024: alíquota de 2024
~lacuna | Lacuna e sua ordem | sem regra expressa: analogia, princípios tributários, princípios públicos e, por último, equidade | prazo não previsto
~analog | Analogia | é usar a regra de um caso parecido; não pode criar tributo | prazo de recurso semelhante
~equid | Equidade | é buscar a solução justa; não pode dispensar tributo | não serve para perdoar o comerciante doente
~ncomp | Normas complementares | portarias, decisões com eficácia normativa, práticas reiteradas e convênios | instrução do secretário
~boafe | Quem seguiu a norma do fisco | paga só a diferença do tributo, sem multa, juros nem correção | devia 100, pagou 80: deve 20
~prazo | Prazo de pagamento | muda por decreto e vale logo | vencimento de abril passa a março
~liter | Interpretação literal | isenção se lê ao pé da letra, sem estender a casos parecidos | isenção de táxi não alcança aplicativo
~vigor | Quando entram em vigor | atos normativos: na publicação. Decisões normativas: 30 dias depois. Convênios: na data neles prevista | decisão de 1º/3: 31/3
~priv | Conceitos do direito privado | a lei tributária não pode mudá-los para ampliar a competência | não vale chamar empréstimo de doação
~legtrib | Legislação tributária | leis, tratados, decretos e normas complementares | o regulamento do ICMS é decreto
~duvida | Dúvida sobre infração | interpreta-se a favor do acusado; não vale para o valor do tributo | não se sabe qual sócio assinou
aut5/1 benig,datafg | Errado: alíquota não é punição, então vale a do dia do fato. | =
aut5/2 benig | Certo: é multa, o caso está aberto e a lei nova é mais branda. | =
aut5/3 lacuna,equid,analog | Errado: a ordem está invertida; analogia é a primeira e equidade, a última. | A lei não diz o prazo de um pedido. Primeiro se busca a regra de um pedido parecido, de 30 dias. Só no fim se pensaria no que é justo.
aut5/4 equid | Errado: equidade não perdoa tributo; só a lei perdoa. | =
aut5/5 boafe,ncomp | Certo: ele confiou no fisco e não é punido, mas o tributo vem da lei. | O contribuinte devia R$ 100 e, seguindo a portaria, pagou R$ 80. Paga só R$ 20, sem multa, juros nem correção.
aut5/6 prazo | Errado: prazo se muda por decreto e sem esperar o ano seguinte. | =
aut5/7 liter | Certo: isenção é exceção e não se amplia por semelhança. | =
aut5/8 vigor | Errado: as decisões valem 30 dias depois; na publicação valem os atos normativos. | A decisão sai em 1º de março e vigora em 31 de março. Uma portaria publicada no mesmo dia vigora já em 1º de março.
seec2020/124 vigor | Certo: é a regra do CTN para as decisões com eficácia normativa. | =
seec2020/130 priv | Errado: a lei local não pode alargar “doação” para cobrar mais imposto. | =
sefazce2021/120 legtrib | Certo: “legislação” é mais ampla que “lei” e inclui decretos. | O Regulamento do ICMS do DF é um decreto. Faz parte da legislação tributária, mesmo sem ter passado pela Câmara Legislativa.
mais4/1 prazo | Certo: não é aumento de tributo, então não há espera. | O ICMS vencia no dia 20. O decreto de maio traz para o dia 10, e já em junho se paga no dia 10.
mais4/2 benig | Errado: se o caso já terminou em definitivo, a lei nova não o reabre. | Duas empresas foram multadas em 100%. A lei baixa para 50%. A que ainda recorre paga 50%. A que perdeu em definitivo paga 100%.
mais4/3 boafe,ncomp | Certo: a prática reiterada do fisco protege quem a seguiu. | O fisco sempre aceitou o cálculo que deixava R$ 300 de fora. Muda de ideia. O contribuinte paga os R$ 300, sem multa nem juros.
mais4/4 lacuna,analog | Certo: a analogia abre a lista e a equidade fecha. | =
mais4/5 ncomp,legtrib | Errado: convênio é norma complementar; lei em sentido estrito vem do Legislativo. | Secretários de vários estados assinam um convênio. Nenhum deputado votou, então não é lei, embora faça parte da legislação tributária.
mais4/6 duvida | Certo: na dúvida sobre a infração ou a pena, decide-se a favor do acusado. | =
`);
  W("DT.imun", `
~imu | Imunidade | é a proibição de tributar escrita na Constituição, qualquer que seja o nome usado | templo e IPTU
~ise | Isenção | é a dispensa por lei, que pode ser revogada | IPVA de carro antigo
~recip | Imunidade recíproca | um ente não cobra impostos de outro; vale para autarquias e fundações públicas em suas finalidades | prédio de autarquia federal: sem IPTU
~soimp | Só impostos | a imunidade do art. 150 não alcança taxas nem contribuições | a autarquia pode pagar taxa de lixo
~sv52 | Imóvel alugado | continua imune se o aluguel for usado nas atividades essenciais | aluguel de R$ 5 mil paga a sopa dos pobres
~sind | Sindicatos imunes | só os de trabalhadores | sindicato dos bancários: sim. Dos bancos: não
~req | Requisitos do art. 14 | não distribuir lucro, aplicar no país e ter escrituração regular | sobrou R$ 1 milhão e virou laboratório
~cfato | Contribuinte de fato | só suporta o preço; quem deve ao fisco é o contribuinte de direito | o município na conta de luz
~cedido | Imóvel público cedido | se empresa o usa para lucrar, há IPTU | loja de carros em terreno da União
~livro | Imunidade do livro | protege a cultura; alcança o livro digital e o leitor próprio para livros | e-book sem imposto
~final | Interpretação pela finalidade | a imunidade se lê pelo que protege; a isenção, ao pé da letra | por isso o e-book entrou
~acess | Deveres continuam | o imune também emite, escritura e retém imposto de terceiros | escola guarda livros e desconta o imposto do professor
aut5/1 imu,ise | Errado: se está na Constituição, é imunidade, mesmo que o texto diga “isentas”. | A Constituição diz que entidades beneficentes “são isentas” da contribuição social. Como a regra está nela, uma lei comum não pode revogar: é imunidade.
aut5/2 recip,soimp | Errado: a imunidade é só de impostos, e a cobrança do lixo é taxa. | =
aut5/3 sv52 | Certo: o que importa é para onde vai o aluguel, e não quem ocupa o imóvel. | O asilo aluga uma loja por R$ 5 mil a uma farmácia e usa o dinheiro na comida dos idosos. A loja segue sem IPTU.
aut5/4 sind | Errado: a Constituição só protege os sindicatos de trabalhadores. | =
aut5/5 req | Certo: sobrar dinheiro pode; repartir entre os donos, não. | =
aut5/6 cfato,recip | Errado: quem deve o ICMS é a distribuidora; o município só paga o preço. | A conta do município é de R$ 1.000, com ICMS dentro. Ele paga os R$ 1.000, porque o devedor do imposto é a empresa de energia.
aut5/7 cedido,recip | Certo: a proteção é do ente público, e não da empresa que lucra ali. | Uma concessionária vende carros em terreno da União. Paga IPTU, como paga o concorrente do outro lado da rua.
aut5/8 livro,final | Errado: o STF incluiu o livro digital, porque o que se protege é a cultura. | =
aut5/9 acess,req | Errado: sem escrituração, o fisco não consegue conferir se a entidade merece a imunidade. | =
seec2020/125 recip | Errado: a Constituição estende a proteção às autarquias e fundações públicas. | =
sefazce2021/46 recip | Certo: o veículo é usado no serviço da autarquia, então não há IPVA. | O caminhão da autarquia de água conserta canos na rua: sem IPVA. Se fosse alugado para festas, a proteção não valeria.
`);
  W("DT.est", `
~ncum | Não cumulatividade | paga-se o débito da venda menos o crédito da compra; é obrigatória no ICMS | 180 − 126 = 54
~selet | Seletividade | alíquota conforme a essencialidade; é opcional no ICMS e obrigatória no IPI | o DF pode cobrar 20% de tudo
~filial | Mesmo dono | mandar mercadoria entre filiais não gera ICMS, mesmo entre estados | depósito de Goiás à loja do DF
~senado | Papel do Senado | fixa a alíquota mínima do IPVA e a máxima do ITCD, hoje 8% | piso evita que um estado atraia a frota
~impor | Importação | paga ICMS qualquer pessoa, para qualquer uso, ao estado do destinatário | músico do DF importa um piano
~inter | Alíquotas interestaduais | 7% do Sul e Sudeste (menos ES) para N, NE, CO e ES; 12% nos demais; 4% para importado | São Paulo para o DF: 7%
~anula | Saída isenta | anula o crédito da compra, salvo lei em contrário; a exportação mantém | crédito de 100: estorna 100
~trans | Transporte | ICMS só entre municípios ou estados; dentro do município, ISS. No DF tudo é interno | Ceilândia ao Plano: ISS
~difal | DIFAL ao não contribuinte | quem recolhe é o vendedor, ao estado de destino | loja do Paraná vende a morador do DF
~salv | Salvado de seguro | carro batido que a seguradora revende não paga ICMS (Súmula Vinculante 32) | sucata de R$ 15 mil
aut6/1 ncum,selet | Errado: só a não cumulatividade é obrigatória no ICMS. | =
aut6/2 filial | Certo: sem mudança de dono, não há circulação. | =
aut6/3 senado | Errado: está invertido; o piso é do IPVA e o teto é do ITCD. | Se um estado cobrasse 0,1% de IPVA, todos emplacariam lá. O Senado fixa o mínimo. No ITCD, fixa o máximo de 8%.
aut6/4 impor | Certo: desde 2001, basta importar, com ou sem comércio. | Um músico de Brasília importa um piano de R$ 40 mil para tocar em casa. Paga ICMS ao DF.
aut6/5 inter | Certo: do Sudeste para o Centro-Oeste valem 7%. | A empresa paulista vende R$ 1.000 a uma loja do DF e recolhe R$ 70 a São Paulo. No caminho contrário, seriam R$ 120.
aut6/6 anula | Errado: a regra é perder o crédito; manter é a exceção. | A loja comprou com R$ 100 de crédito e vendeu com isenção. Devolve os R$ 100, salvo se uma lei disser que pode manter.
aut6/7 trans | Errado: o DF não tem municípios, então a viagem é interna e paga ISS. | =
mais6/1 difal | Certo: o comprador não é contribuinte, então a loja recolhe a diferença. | =
mais6/2 salv | Errado: vender a sucata faz parte do seguro, e não do comércio. | =
mais6/3 inter | Certo: importado que circula entre estados paga 4%. | =
mais6/4 ncum | Errado: o imposto da compra se abate; paga-se R$ 54. | Comprou com R$ 126 de ICMS e vendeu com R$ 180. Recolhe R$ 54. Somar os dois, como fez o item, cobraria o mesmo imposto duas vezes.
`);
  W("DT.lanc", `
~lanca | Lançamento | é o ato do fisco que verifica o fato, calcula, identifica o devedor e constitui o crédito | carnê do IPTU
~nasce | Obrigação e crédito | a obrigação nasce com o fato gerador; o crédito, com o lançamento | 1º/1 nasce o IPVA; a notificação cria o crédito
~datafg | Lei do fato gerador | o lançamento usa a lei da época do fato, mesmo revogada | fato de 2025 a 5%: cobra 5%
~proced | Regras de investigação | novos poderes e critérios de fiscalização valem para fatos antigos | acesso a dados bancários
~oficio | Lançamento de ofício | o fisco faz tudo | IPTU e IPVA
~decl | Lançamento por declaração | o contribuinte informa, e o fisco calcula | ITCD, em regra
~homol | Lançamento por homologação | o contribuinte calcula e paga antes; o fisco confere depois | ICMS, IPI, ISS
~tacita | Homologação tácita | 5 anos do fato gerador sem objeção confirmam o pagamento, salvo fraude | pago em abril de 2022: abril de 2027
~173 | Decadência sem pagamento | conta de 1º de janeiro do ano seguinte | março de 2027: até 31/12/2032
~crit | Mudança de interpretação | só vale para fatos futuros | brinquedo reclassificado como eletrônico
~errof | Erro de fato | dado errado pode ser corrigido no prazo de decadência | área era 180 m², e não 100
~s436 | Declaração do débito | já constitui o crédito, sem outro ato do fisco | declarou R$ 10 mil de ISS
~arbi | Arbitramento | é estimar a base quando faltam dados confiáveis; não é castigo e aceita prova contrária | vendas calculadas pelas compras
~limin | Liminar | suspende a cobrança, mas o prazo de lançar continua | o fisco lança em 2027 e espera
~altera | Mudança do lançamento notificado | só por impugnação, recurso ou revisão de ofício nos casos da lei | IPTU de piscina que não existe
~moeda | Moeda estrangeira | converte-se pelo câmbio do dia do fato gerador | US$ 1.000 a R$ 5: R$ 5.000
~vicio | Vício de forma | anulado por defeito formal, o fisco ganha 5 anos novos | auto sem assinatura
aut6/1 datafg | Errado: o fato ocorreu quando a alíquota era 5%, e é ela que vale. | =
aut6/2 proced | Certo: mudar o modo de investigar não muda o tributo devido. | =
aut6/3 homol,decl | Errado: no ICMS o próprio contribuinte calcula e paga, e isso é homologação. | =
aut6/4 173 | Certo: sem pagamento, conta-se de 1º/1/2028, e cinco anos terminam em 31/12/2032. | O fato foi em março de 2027. Se nada foi pago, o fisco tem até 31/12/2032. Se parte foi paga, só até março de 2032.
aut6/5 crit | Errado: nova interpretação só vale daí para a frente, para proteger a confiança. | =
aut6/6 s436 | Certo: quem declara já reconhece quanto deve. | =
aut6/7 arbi | Errado: é só um modo de achar a base; a punição é a multa. | =
aut6/8 nasce,lanca | Errado: o lançamento constitui o crédito; a obrigação já nasceu com o fato gerador. | =
aut6/9 limin | Certo: a ordem do juiz impede cobrar, mas não impede lançar. | A liminar saiu em 2027 e a decisão final, em 2033. Se o fisco não lançar nesse meio tempo, perde o direito, mesmo ganhando a ação.
seec2020/56 homol,tacita | Certo: pagar antes de o fisco olhar é a marca da homologação. | =
sefazce2021j/150 moeda | Errado: basta converter para reais pelo câmbio do dia do fato. | =
mais3/1 lanca | Certo: é a definição do CTN, com todos os elementos. | O carnê do IPTU mostra o imóvel (fato), a dona (devedora), R$ 900 (valor) e a data de pagar. Isso é o lançamento pronto.
mais3/2 tacita | Certo: o silêncio de cinco anos confirma o pagamento. | =
mais3/3 altera | Errado: pode mudar, mas só pelos três caminhos do CTN. | O IPTU veio com uma piscina que não existe. O dono impugna, e o valor cai. O lançamento foi alterado depois da notificação.
mais3/4 errof,crit | Certo: era um dado errado, e não uma nova interpretação. | O cadastro dizia 100 m², e a casa tem 180 m². O fisco cobra a diferença dos últimos anos, dentro do prazo de decadência.
mais3/5 oficio,decl | Errado: o IPVA costuma ser de ofício e o ITCD, por declaração. | O carnê do IPVA chega pronto: de ofício. Na herança, os filhos informam os bens e o fisco calcula: por declaração.
mais3/6 arbi | Errado: é uma estimativa, e o contribuinte pode provar outro valor. | O fisco estima vendas de R$ 50 mil. A loja apresenta os extratos e prova R$ 40 mil. A base é corrigida.
mais3/7 vicio | Errado: defeito de forma dá novo prazo de cinco anos. | =
mais3/8 nasce,datafg | Certo: declara a obrigação e constitui o crédito. | Fato em 2025 e lançamento em 2027. A obrigação já existia desde 2025, por isso se usa a alíquota de 2025.
`);
  W("DT.taxas", `
~taxa | Taxa | é tributo pago por fiscalização ou por serviço específico e divisível | alvará, coleta de lixo, passaporte
~espd | Específico e divisível | dá para saber quem usa e quanto usa | lixo do seu prédio
~indiv | Serviço indivisível | serve a todos ao mesmo tempo e se paga com impostos ou contribuição | luz da rua, ronda da polícia
~cip | Iluminação pública | taxa é proibida (Súmula Vinculante 41); usa-se contribuição | linha própria na conta de luz
~sv29 | Base da taxa | pode usar um elemento da base de imposto, sem copiar a base toda | área do imóvel
~pol | Taxa de polícia | exige fiscalização real, e não só a possibilidade dela | cidade sem fiscais não pode cobrar
~pot | Uso potencial | no serviço obrigatório, basta estar à disposição | casa fechada paga a taxa de lixo
~tarifa | Tarifa | é preço de contrato, pago só por quem usa; não é tributo | pedágio e passagem de ônibus
~dfac | DF acumula | cobra taxas estaduais e municipais | alvará de loja
~incen | Taxa de incêndio | desde 2025 o STF admite a estadual pelo serviço de bombeiros | prédio comercial paga por ano
aut7/1 cip,indiv | Errado: ser essencial não basta; a luz da rua não se divide por usuário. | Todos que passam na avenida usam a mesma luz. Não dá para dizer que Ana usou R$ 3 e Beto, R$ 5. Por isso não cabe taxa.
aut7/2 sv29 | Certo: a área é só um dos elementos do IPTU. | Taxa de R$ 1 por metro quadrado: a casa de 100 m² paga R$ 100 e a de 200 m², R$ 200. É permitido.
aut7/3 pol,pot | Errado: estar à disposição só serve para serviço; na polícia é preciso fiscalizar de verdade. | =
aut7/4 espd | Certo: sabe-se de quem é o lixo, então o serviço se divide. | A cidade cobra R$ 200 por ano só pela coleta nas casas: válido. Se embutisse a varrição das praças, a taxa cairia.
aut7/5 tarifa | Errado: para o STF, pedágio de concessionária é tarifa. | O pedágio sobe de R$ 5 para R$ 6 em julho, como prevê o contrato. Se fosse taxa, teria de esperar o ano seguinte.
aut7/6 dfac | Errado: por não ter municípios é que o DF cobra as duas. | =
sefazce2021j/154 sv29 | Errado: proibido é usar a base inteira, e não um elemento dela. | =
mais6/1 incen | Certo: foi uma mudança de posição do STF em 2025. | =
mais6/2 pot | Certo: o caminhão passou e o serviço é obrigatório; não importa se havia lixo. | A família viajou o ano inteiro. A taxa de R$ 300 é devida do mesmo jeito, porque a coleta estava à disposição.
mais6/3 espd,indiv | Errado: serviço que atende a todos sem distinção não paga taxa. | =
mais6/4 taxa,tarifa | Errado: taxa vem da lei; quem vem de contrato é a tarifa. | =
`);
  W("DT.adm", `
~fisc | Alcance da fiscalização | vale para todos, inclusive imunes e isentos | hospital mostra que não reparte lucro
~sigi | Sigilo fiscal | protege a situação econômica do contribuinte | faturamento da empresa
~podeD | O que pode ser divulgado | dívida ativa, parcelamento, representação penal e benefício de empresa | lista de devedores
~da | Dívida ativa | é o cadastro das dívidas vencidas; presume-se certa, mas o devedor pode provar o contrário | mostra o recibo: a cobrança cai
~termo | Termo de inscrição | traz devedor, valor, forma de calcular os juros, origem e número do processo | sem o cálculo dos juros, é nulo
~cda | Troca da certidão | até a sentença, por erro material ou formal; nunca para mudar o devedor (Súmula 392 do STJ) | corrige a conta, não a pessoa
~cpen | Certidão com efeito de negativa | há dívida, mas ela não pode ser cobrada agora | parcelamento em dia
~prazoc | Prazo da certidão | 10 dias do pedido | pediu em 1º/3: até 11/3
~banco | Dados bancários | o fisco pode acessar em processo aberto, sem juiz, porque o sigilo se transfere | extratos pedidos pelo fiscal
~mp | Envio ao Ministério Público | pode, em procedimento formal, e quem recebe também guarda sigilo | promotor usa em processo restrito
~dolo | Certidão falsa | quem a emite com dolo paga a dívida do próprio bolso, além da punição | escondeu R$ 50 mil
~inform | Dever de informar | tabeliães, bancos, corretores e outros informam ao fisco, menos o que é segredo profissional | advogado não conta a conversa com o cliente
aut7/1 fisc | Errado: é preciso conferir se ela cumpre os requisitos da imunidade. | O hospital filantrópico recebe o auditor e mostra os livros. Se estivesse distribuindo lucro, perderia a imunidade.
aut7/2 podeD,sigi | Certo: a inscrição em dívida ativa está fora do sigilo. | O site do fisco mostra que a empresa X deve R$ 40 mil inscritos. Pode. Mostrar quanto ela fatura, não.
aut7/3 cda | Errado: trocar o devedor exige novo lançamento. | =
aut7/4 cpen | Certo: a dívida existe, mas está suspensa, e a certidão vale como negativa. | A empresa deve R$ 80 mil e tem liminar. Recebe a certidão e participa da licitação.
aut7/5 da | Errado: a presunção é relativa e aceita prova contrária. | O fisco cobra R$ 5 mil. O contribuinte apresenta o comprovante de pagamento. A presunção cai.
aut7/6 banco | Certo: o dado sai de um sigilo e entra em outro, e continua protegido. | =
aut7/7 prazoc | Errado: o prazo é de 10 dias. | O pedido foi feito em 1º de março. A certidão deve sair até 11 de março, e não em 31.
seec2020/131 termo | Errado: sem saber como os juros foram calculados, o devedor não consegue conferir a dívida. | =
seec2020/132 termo | Certo: o número permite achar a origem da dívida. | =
seec2020/133 cda,termo | Certo: corrige-se até a decisão de primeira instância e devolve-se o prazo de defesa. | =
sefazce2021/131 mp | Certo: o segredo acompanha a informação. | =
mais4/1 podeD,sigi | Certo: o parcelamento está na lista do que se pode divulgar. | =
mais4/2 da | Certo: ela nasce com presunção, que o devedor pode derrubar. | Inscrita a dívida de R$ 8 mil, o fisco não precisa provar de novo. O devedor é que mostra o recibo, se já pagou.
mais4/3 cda | Errado: há limite de tempo, e nunca se troca o devedor. | O número do endereço está errado: corrige-se. A cobrança saiu contra a pessoa errada: é preciso começar outra.
mais4/4 cpen | Errado: com o parcelamento em dia, ela consegue a certidão com efeito de negativa. | =
mais4/5 dolo | Certo: quem frauda a certidão assume a dívida que escondeu. | =
mais4/6 inform | Certo: a lei preserva o segredo de quem é obrigado a guardá-lo. | O fisco pede dados de um cliente. O corretor informa a venda do imóvel. O advogado não conta o que ouviu na consulta.
`);
  W("DT.fed", `
~ipi90 | IPI e as esperas | não espera o ano seguinte, mas espera 90 dias | decreto de 1º/3: 30/5
~ir | Imposto de renda e as esperas | espera o ano seguinte, mas não os 90 dias | lei de 28/12: 1º/1
~irrf | Imposto retido pelo DF | o imposto de renda descontado de quem o DF paga fica com o DF | R$ 800 do salário do servidor
~fpe | Fundos de participação | 21,5% do imposto de renda e do IPI vão aos estados e ao DF; 25,5% aos municípios e ao DF | de R$ 100, R$ 21,50 ao primeiro
~dffun | DF recebe dos dois | por acumular as funções, tem cota nos dois fundos | estados e municípios
~itr | ITR | é federal e progressivo, para desestimular terra parada; o município que o fiscaliza fica com tudo | sem opção, recebe metade
~reten | Proibição de reter repasse | a União não segura o dinheiro dos entes, salvo por dívida com ela ou gasto mínimo em saúde | desconta o que o DF deve
~arrem | Arrematante | quem compra em leilão mercadoria apreendida é contribuinte do imposto de importação, pelo CTN | celulares abandonados
~region | Fundos regionais | 3% do imposto de renda, do IPI e do Seletivo financiam Norte, Nordeste e Centro-Oeste | crédito ao produtor de Goiás
~nafet | Não afetação | imposto não pode ser preso a gasto, salvo exceções da Constituição | os fundos regionais são uma
~exec | Alíquota por decreto | importação, exportação, IPI e IOF, nos limites da lei | de 10% para 14%, com teto de 35%
~igf | Grandes fortunas | só por lei complementar; medida provisória não serve | precisa de 257 votos na Câmara
aut7/1 ipi90,ir | Errado: é o contrário; esse é o regime do imposto de renda. | O decreto de 1º de março sobe o IPI. Não espera janeiro, mas só cobra a partir de 30 de maio.
aut7/2 irrf | Certo: a Constituição deixa esse dinheiro com quem paga. | =
aut7/3 dffun | Errado: ele recebe dos dois, porque faz os dois papéis. | O DF tem uma cota no fundo dos estados e outra no dos municípios, já que cuida das tarefas de ambos.
aut7/4 fpe | Certo: é o percentual da Constituição para os estados e o DF. | De cada R$ 100 de imposto de renda, R$ 21,50 vão para o fundo dos estados e do DF e R$ 25,50, para o dos municípios.
aut7/5 itr | Errado: quem assume a fiscalização fica com tudo; metade é para quem não assume. | Os sítios do município geram R$ 10 mil de ITR. Com o convênio, ele fica com os R$ 10 mil. Sem o convênio, com R$ 5 mil.
aut7/6 reten | Certo: a regra protege a autonomia, com exceções para dívidas e saúde. | O DF deve R$ 5 milhões à União. Ela pode descontar do repasse. Não pode segurar o dinheiro por briga política.
seec2020/123 arrem | Certo: o CTN lista o importador e o arrematante. | =
sefazce2021c/149 region,nafet | Certo: 3% dessa receita vão para as três regiões. | =
sefazce2021j/147 itr | Errado: a Constituição manda que seja progressivo. | =
mais5/1 exec | Certo: a lei dá os limites, e o decreto escolhe dentro deles. | A lei fixa o teto em 35%. Para proteger a indústria, um decreto sobe o imposto do calçado importado de 10% para 14%.
mais5/2 ir | Errado: o imposto de renda só espera a virada do ano. | =
mais5/3 itr | Certo: terra parada paga mais, para incentivar a produção. | =
mais5/4 igf | Errado: exige lei complementar, e esse tema é proibido à medida provisória. | O Presidente edita medida provisória criando o imposto. É inválida. O caminho é uma lei complementar, com ao menos 257 votos na Câmara.
`);
  W("DT.garant", `
~fraud | Fraude à execução fiscal | presume-se quando o devedor vende bens depois de inscrito em dívida ativa, mesmo a comprador de boa-fé | inscrito em maio, vendeu em julho
~reserva | Reserva de bens | não há fraude se sobrou patrimônio para pagar | deve R$ 200 mil e ainda tem R$ 900 mil
~ordemf | Ordem na falência | trabalhador, garantia real, tributo, credores comuns, multas | banco com hipoteca recebe antes do ICMS
~fora | Fora da falência | o tributo só perde para o crédito trabalhista e de acidente | ganha da hipoteca
~extra | Crédito extraconcursal | nasce durante a falência e é pago antes dos antigos | ICMS da venda do estoque
~adpf | Sem fila entre entes | União, estados e municípios concorrem em igualdade, por decisão do STF | União não recebe primeiro
~clau | Cláusula de impenhorabilidade | feita por vontade da pessoa, não vale contra o fisco; só a proteção da lei vale | fazenda herdada com cláusula
~todos | Bens que respondem | todos os do devedor, mesmo os dados em garantia | casa hipotecada
~indisp | Indisponibilidade de bens | bloqueio geral só depois de citar, não haver pagamento e não achar bens; limitado à dívida | deve 100: bloqueia 100
~recup | Recuperação judicial | exige prova de quitação, e aceita o parcelamento | certidão com efeito de negativa
~outras | Outras garantias | a lista do CTN não é fechada | lei cria o arrolamento de bens
aut8/1 fraud | Errado: desde 2005 basta a inscrição em dívida ativa; não se espera a citação. | =
aut8/2 ordemf | Certo: na falência, a garantia real passa à frente do tributo, até o valor do bem. | =
aut8/3 adpf | Errado: o STF acabou com essa preferência. | A empresa deve R$ 50 mil à União e R$ 50 mil ao DF, e só restam R$ 60 mil. A União não leva tudo primeiro só por ser a União.
aut8/4 clau,todos | Errado: vontade particular não protege contra tributo. | O avô deixou a fazenda “impenhorável”. O neto deve R$ 80 mil de imposto. A fazenda pode ser penhorada pelo fisco.
aut8/5 extra | Certo: são dívidas da própria massa e vêm antes das antigas. | A massa falida vende o estoque em agosto e gera R$ 10 mil de ICMS. Paga-se esse valor antes dos tributos de antes da falência.
aut8/6 fora | Certo: sem falência, só o trabalho e o acidente passam na frente. | A empresa tem hipoteca de 2020 e ICMS de 2026. Ela não faliu. O ICMS recebe antes do banco, embora seja mais novo.
seec2020/134 fraud | Errado: antes da inscrição em dívida ativa não há presunção. | =
seec2020/135 reserva | Certo: se há com o que pagar, o fisco não foi prejudicado. | =
mais4/1 fraud | Certo: a boa-fé do comprador não importa nesse caso. | =
mais4/2 ordemf | Certo: as multas ficam quase no fim da fila. | A massa deve R$ 80 mil de tributo e R$ 40 mil de multa. O tributo é pago em terceiro lugar. A multa espera até os credores comuns.
mais4/3 indisp | Errado: antes é preciso citar e procurar bens. | =
mais4/4 todos | Certo: a hipoteca não tira o imóvel do alcance do fisco. | A casa está hipotecada ao banco. O dono deve R$ 30 mil de tributo. O fisco pode penhorar a mesma casa.
mais4/5 recup | Certo: o parcelamento permite obter a certidão que o juiz pede. | A empresa deve R$ 1 milhão de tributos. Parcela, recebe a certidão com efeito de negativa e consegue a recuperação judicial.
mais4/6 outras | Errado: outras leis podem criar garantias. | Uma lei federal manda listar os bens de quem deve muito, para o fisco acompanhar. Não está no CTN e é válida.
`);
  W("DT.juris", `
~t1348 | ITBI no capital (Tema 1.348) | em 2026, o STF decidiu que o imóvel dado para formar o capital é imune até para imobiliária | holding da família com aluguéis
~s430 | Inadimplência não basta | dever imposto não faz o sócio responder (Súmula 430 do STJ) | loja aberta que atrasou o ICMS
~vgbl | VGBL e PGBL | são planos pagos por contrato, e não herança | filha recebe R$ 200 mil sem ITCD
~mora20 | Multa de mora | teto de 20% do tributo, segundo o STF | deve R$ 1.000: até R$ 200
~soft | Software | todo licenciamento paga ISS desde 2021 | assinatura de antivírus
~sanc | Sanção política | é proibido fechar loja, apreender mercadoria ou negar nota para cobrar | o caminho é a execução ou o protesto
~t69 | ICMS fora do PIS e da Cofins | o ICMS só passa pela empresa e não é receita dela | venda de 1.000 com ICMS de 200: base de 800
~sv31 | Locação de bem móvel | não paga ISS, por ser obrigação de dar | carro sem motorista
~selic | Teto da correção | o estado pode ter índice próprio, mas não acima do federal, a SELIC | 1,5% cai para 1%
~sv24 | Crime tributário material | só existe com o lançamento definitivo | auto ainda em recurso: sem denúncia
aut8/1 t1348 | Certo: a ressalva da atividade imobiliária ficou só para fusão, incorporação, cisão e extinção. | A família põe uma casa de R$ 500 mil no capital de empresa que vive de aluguéis. Pela decisão de 2026, não há ITBI até esse valor.
aut8/2 s430 | Errado: só dever não basta; é preciso fraude, excesso de poder ou fechamento irregular. | A loja está aberta e deve R$ 20 mil. Cobra-se da loja. Se ela sumisse sem avisar, o gerente poderia ser incluído.
aut8/3 vgbl | Certo: o dinheiro vem do contrato, e não da herança. | O pai tinha R$ 200 mil em VGBL no nome da filha. Quando ele morre, ela recebe sem pagar ITCD, salvo se foi montado para enganar.
aut8/4 mora20 | Errado: o teto é 20%; percentuais maiores são para fraude. | =
aut8/5 soft | Errado: hoje qualquer programa paga ISS. | A empresa assina um antivírus vendido a milhares de clientes, por R$ 100 ao ano. Paga ISS, e não ICMS.
aut8/6 sanc | Certo: o fisco tem a ação de cobrança e não pode sufocar o negócio. | A loja deve R$ 80 mil de ICMS. O fisco pode protestar e executar. Não pode lacrar a porta até ela pagar.
aut8/7 t69 | Certo: o imposto estadual não é faturamento da empresa. | Venda de R$ 1.000 com R$ 200 de ICMS na nota. PIS e Cofins incidem sobre R$ 800.
mais8/1 sv31 | Certo: alugar é entregar o uso, e não prestar serviço. | =
mais8/2 selic | Errado: o índice local não pode passar do federal. | =
mais8/3 sv24 | Errado: enquanto o imposto é discutido, ainda não há crime consumado. | O auto de R$ 100 mil está em recurso no tribunal administrativo. O promotor precisa esperar a decisão final para denunciar.
`);
  W("DT.mun", `
~localiss | Local do ISS | sede do prestador, salvo exceções como limpeza, obra e vigilância, pagas onde são feitas | limpeza no DF por firma de Goiânia: DF
~piso | Piso do ISS | 2%, com poucas exceções, como construção e transporte coletivo | clínica a 1%: proibido
~expo | Exportação de serviço | só quando o resultado ocorre fora do país | usado pela filial de Brasília: tem ISS
~base90 | Base do IPTU | espera o ano seguinte, mas não os 90 dias; a alíquota espera os dois | planta de valores de 20/12: 1º/1
~ptempo | IPTU progressivo no tempo | pune terreno sem uso; sobe por até 5 anos, no máximo o dobro a cada ano e até 15% | 1%, 2%, 4%, 8%, 15%
~pvalor | IPTU progressivo pelo valor | cobra mais de imóvel mais caro | é outra regra, ligada à riqueza
~foral | Serviço fora da lista | com mercadoria junto, paga ICMS sobre tudo | almoço no restaurante
~itbil | Local do ITBI | é do município onde fica o imóvel | imóvel em Goiânia: Goiânia
~tres | Impostos municipais | IPTU, ITBI e ISS; o DF também os cobra | morador do DF paga IPTU e IPVA ao mesmo ente
aut8/1 localiss | Certo: limpeza paga onde é feita. | A firma de Goiânia limpa um prédio em Taguatinga por R$ 5 mil. O ISS é do DF. Se fosse consultoria, seria de Goiânia.
aut8/2 piso | Errado: o mínimo nacional é 2%. | A clínica cobra R$ 1.000 pela consulta. O ISS não pode ser menor que R$ 20. Lei que baixe para R$ 10 é nula.
aut8/3 expo | Errado: o resultado apareceu aqui, então não houve exportação. | =
aut8/4 base90 | Certo: a base do IPTU é exceção aos 90 dias. | A lei de 20 de dezembro traz nova tabela de valores. Em 1º de janeiro, o IPTU já usa os números novos.
aut8/5 ptempo,pvalor | Errado: esse é o progressivo pelo valor; o do tempo pune quem deixa o terreno parado. | Um lote vazio de R$ 50 mil pode ter IPTU cada vez maior. Uma mansão ocupada, não. O critério é o uso, e não o preço.
aut8/6 foral | Certo: se o serviço não está na lista, o ICMS pega o total. | O almoço custa R$ 50, com o trabalho do garçom dentro. O ICMS incide sobre os R$ 50 e não há ISS.
mais8/1 itbil | Certo: vale o lugar do imóvel, e não o da assinatura. | =
mais8/2 ptempo | Errado: há teto de 15% e limite de cinco anos de aumento. | O lote começa em 1% e vai a 2%, 4%, 8% e 15%. Depois disso, fica em 15% até o dono construir ou o município desapropriar.
mais8/3 tres | Certo: são os três da Constituição. | =
mais8/4 base90 | Certo: mudou só a base, e ela não espera os 90 dias. | =
`);
  W("DT.susp", `
~susx | Suspensão da exigibilidade | a dívida existe, mas não pode ser cobrada por enquanto | moratória, depósito, recurso, liminar, parcelamento
~depos | Depósito integral | só suspende se for do valor todo e em dinheiro (Súmula 112 do STJ) | deve R$ 10 mil, depositou R$ 6 mil: cobram
~destd | Destino do depósito | contribuinte ganhou: levanta corrigido. Fisco ganhou: vira receita e extingue | vai para quem vencer
~acesc | Deveres acessórios | continuam mesmo com o imposto suspenso | escrituração entregue normalmente
~extx | Extinção | acaba com o crédito: pagamento, remissão, prescrição e outras | dívida perdoada
~excx | Exclusão | impede a cobrança antes de nascer: isenção e anistia | tributo dispensado, multa perdoada
~morat | Moratória | é mais prazo para pagar; a individual pode ser revogada se o devedor não cumpre os requisitos | prazo extra após enchente
~dolom | Moratória com dolo | cobra-se com multa, e o tempo não conta para a prescrição | laudo falso
~parcx | Parcelamento | não tira juros nem multa, salvo lei | R$ 10 mil mais R$ 2 mil de multa: parcela R$ 12 mil
~cpenx | Certidão com efeito de negativa | é a de quem tem dívida suspensa | parcelou e participa da licitação
~limx | Lançar durante a liminar | é permitido, para não perder o prazo de decadência | lança em 2027 e aguarda
aut9/1 depos | Certo: precisa ser tudo, e em dinheiro. | A dívida é de R$ 10 mil. Depositar R$ 6 mil não impede a cobrança. Depositar os R$ 10 mil em dinheiro, sim.
aut9/2 acesc | Errado: suspende-se só o pagamento; os registros continuam. | A empresa tem liminar e não paga os R$ 8 mil do mês. Mesmo assim, entrega a escrituração com as notas.
aut9/3 extx,excx | Errado: remissão é perdão e acaba com a dívida, então extingue. | A lei perdoa dívidas de até R$ 100. Quem devia R$ 80 não deve mais nada. A dívida não ficou parada: acabou.
aut9/4 dolom,morat | Certo: quem enganou paga multa e não ganha o tempo que passou. | O contribuinte usou laudo falso de enchente. Dois anos depois, o fisco descobre. Cobra tudo com multa, e os dois anos não contam para a prescrição.
aut9/5 parcx | Errado: juros e multas continuam, a não ser que a lei dê desconto. | A dívida é R$ 10 mil e a multa, R$ 2 mil. O parcelamento é de R$ 12 mil, mais juros.
aut9/6 destd | Certo: o dinheiro segue o resultado da ação. | O contribuinte depositou R$ 10 mil. Se ganhar, saca com correção. Se perder, o valor vira receita do DF e a dívida acaba.
mais8/1 cpenx | Certo: há dívida, mas ela está suspensa. | =
mais8/2 morat | Errado: ela pode ser retirada de quem não cumpre as condições. | O produtor ganhou mais prazo por causa da enchente. Descobre-se que a terra dele não foi atingida. Perde o prazo extra.
mais8/3 limx | Certo: a ordem impede cobrar, e não registrar a dívida. | =
mais8/4 excx,susx | Errado: isenção e anistia excluem o crédito. | =
`);
  W("DT.excl", `
~excl | Exclusão do crédito | só há duas formas: isenção e anistia; os deveres acessórios continuam | entidade isenta emite nota
~isenc | Isenção | a lei dispensa o tributo antes do lançamento | IPVA de táxi
~anis | Anistia | perdoa infrações passadas, antes da lei; não cobre crime, dolo nem, em regra, conluio | lei de março: multa de fevereiro
~remi | Remissão | perdoa crédito já lançado; é extinção, e não exclusão | IPTU lançado de R$ 50
~178 | Isenção que não se revoga | exige prazo certo e condição, juntos | 10 anos em troca de 200 empregos
~177 | Alcance da isenção | em regra não vale para taxas e contribuições de melhoria | isento de IPTU paga taxa de lixo
~heter | Isenção heterônoma | um ente não isenta tributo de outro | União não isenta ISS de hospital
~imu | Imunidade | a Constituição tira o poder de tributar | igreja e impostos
~liter | Interpretação literal | isenção não se estende a casos parecidos | táxi sim, aplicativo não
aut9/1 178 | Errado: só o prazo não protege; precisa também de condição. | A lei isenta por 5 anos, sem pedir nada em troca. No segundo ano, outra lei pode acabar com a isenção.
aut9/2 anis | Certo: ela perdoa o passado; perdoar o futuro seria licença para errar. | A lei saiu em março. A multa de fevereiro é perdoada, a de abril, não. E o imposto continua devido.
aut9/3 177 | Errado: a regra é o contrário; taxa paga serviço, e o serviço foi usado. | Dona Rosa é isenta de IPTU. O caminhão recolhe o lixo dela toda semana. Ela paga a taxa, salvo se a lei disser que não.
aut9/4 heter | Errado: só o município e o DF podem isentar o ISS deles. | O Congresso quer isentar todos os hospitais de ISS. Não pode. O DF pode reduzir o seu, sem ficar abaixo de 2%.
aut9/5 remi,isenc | Certo: a dívida já estava lançada, e perdoá-la é remissão. | O IPTU de R$ 50 já tinha carnê quando a lei o perdoou: remissão. Se a lei viesse antes do carnê, seria isenção.
aut9/6 anis | Certo: quem se combinou para fraudar fica fora do perdão, salvo lei em contrário. | Duas empresas trocam notas falsas. Sai uma lei de anistia. Elas não são perdoadas, a não ser que a lei diga isso.
sefazce2021/119 imu,isenc | Errado: os conceitos estão trocados. | =
mais8/1 excl | Certo: o CTN lista só essas duas. | A lei dispensa o ITBI da primeira casa: isenção. Outra lei perdoa a multa por atraso na declaração: anistia. Não há terceira forma no CTN.
mais8/2 liter | Errado: benefício se lê ao pé da letra. | =
mais8/3 178 | Certo: há prazo e condição, e a fábrica já fez a parte dela. | A fábrica investiu R$ 5 milhões e contratou 200 pessoas contando com dez anos. No quarto ano, o governo não pode simplesmente retirar a isenção.
`);
})();
