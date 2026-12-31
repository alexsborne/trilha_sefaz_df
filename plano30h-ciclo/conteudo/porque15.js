/* Resposta direta, conceitos e exemplo de cada questão de Direitos Civil, Empresarial e Penal (parte 2). Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("CEP.fatos", `
~simul | Simulação | negócio de fachada; é nulo, sem prazo, e vale o escondido se for válido | venda que era doação
~lesao | Lesão | negócio muito ruim feito por necessidade ou inexperiência; não importa se o outro sabia | casa de 500 mil por 80 mil
~termo | Termo e condição | termo é data certa: o direito já existe e só espera. Condição é incerta: nem o direito existe ainda | uso em 1º de março
~prescr | Prazos de prescrição | contrato descumprido: 10 anos. Dívida líquida escrita: 5. Dano fora de contrato: 3 | construtora: 10
~decad | Decadência | prazo legal para exercer um direito; não se pode abrir mão dele | cláusula nula
~anula | Nulo e anulável | menor de 16: nulo. De 16 a 18 sem assistência: anulável e pode ser confirmado | celular vendido aos 17
~morte | Morte do credor | a prescrição continua contra os herdeiros | restam 2 de 3 anos
~erro | Erro e dolo | erro: engana-se sozinho. Dolo: foi enganado. Os dois tornam o ato anulável | anel que não era de ouro
~inter | Interrupção | ocorre uma vez, e o prazo recomeça do zero | reconheceu a dívida: mais 5 anos
~forma | Forma do imóvel | acima de 30 salários mínimos, escritura pública | casa de R$ 400 mil
aut10/1 simul | Errado: é nulo e não tem prazo. | O pai finge vender a casa ao filho, mas nada recebe. A venda é nula. Vale a doação escondida, se cumprir as regras da doação.
aut10/2 lesao | Certo: a lei não exige que o outro soubesse. | Com o filho doente, Marta vende por R$ 80 mil a casa de R$ 500 mil. O comprador não sabia do aperto. Mesmo assim, há lesão.
aut10/3 termo | Errado: suspende só o exercício; o direito já é da pessoa. | O contrato de aluguel é assinado hoje, para uso a partir de 1º de março. O direito já existe. Só falta chegar o dia.
aut10/4 prescr | Certo: o STJ aplica a regra geral de dez anos. | A construtora não entregou o apartamento em 2027. O comprador pode pedir indenização até 2037. Num acidente de trânsito, seriam três anos.
aut10/5 decad | Certo: prazo fixado em lei não se renuncia. | O contrato diz: “o comprador renuncia ao prazo de quatro anos para anular por erro”. A cláusula é nula, e o prazo continua valendo.
aut10/6 anula | Certo: ele pode confirmar o negócio ao fazer 18 anos. | Caio, de 17, vende o celular sem os pais. Aos 18, diz que está satisfeito. O negócio fica firme. Se tivesse 15, seria nulo.
seec2020/44 morte | Errado: continua de onde estava. | =
sefazce2021j/86 simul | Certo: usar “laranja” é simulação, e o ato é nulo. | =
mais5/1 erro | Certo: a diferença é quem causou o engano. | Lia compra um anel achando que é de ouro: erro. O vendedor jurou que era de ouro, sabendo que não era: dolo.
mais5/2 prescr | Errado: valor certo em contrato escrito prescreve em cinco anos. | =
mais5/3 inter | Certo: só uma interrupção é permitida. | Passaram quatro anos, e o devedor reconhece a dívida. O prazo volta ao zero: mais cinco. Um segundo reconhecimento não recomeça a conta.
mais5/4 forma | Errado: imóvel de valor alto exige escritura pública. | A casa de R$ 400 mil foi vendida em papel feito em casa. Falta a escritura do cartório. A venda é nula por defeito de forma.
`);
  W("CEP.sa", `
~resp | Responsabilidade | na S.A., cada um responde só pelo preço das próprias ações | pagou R$ 10 mil, nada mais deve
~essen | Direitos essenciais | lucro, acervo, fiscalizar, preferência e retirada; voto não está na lista | preferencial sem voto
~fisca | Conselho fiscal | existe em toda companhia, mas pode não funcionar sempre | instalado a pedido
~deben | Debênture | empréstimo à companhia; paga juros, e o dono é credor | empresta R$ 1.000
~divid | Dividendo obrigatório | estatuto calado: metade do lucro ajustado | 950: 475
~repre | Quem representa | os diretores; o conselho decide em grupo | diretor assina
~ago | Assembleia ordinária | nos 4 primeiros meses depois do fim do exercício | até 30 de abril
~pref | Ações sem voto | no máximo 50% das ações | 500 de 1.000
~conse | Conselho de administração | obrigatório na aberta, na de capital autorizado e na de economia mista | mínimo de 3
~contr | Controlador | precisa ter a maioria dos votos e usar esse poder | herdeiro ausente não é
aut11/1 resp | Certo: na S.A., um não garante o outro. | Ana pagou R$ 10 mil por suas ações. Beto não pagou as dele. O credor da companhia não pode cobrar Ana pela falta de Beto.
aut11/2 essen | Errado: a ação preferencial pode não ter voto. | Lia compra ações preferenciais. Recebe dividendos com prioridade, mas não vota. Já o direito ao lucro ninguém lhe tira.
aut11/3 fisca | Certo: o estatuto diz se ele funciona sempre ou só a pedido. | A companhia tem o conselho no estatuto, parado. Em ano de crise, acionistas pedem, e ele é instalado para examinar as contas.
aut11/4 deben | Errado: quem tem debênture é credor, e não sócio. | João empresta R$ 1.000 à companhia por cinco anos e recebe juros. Dividendo é para acionista. Só viraria sócio se a debênture fosse trocada por ação.
aut11/5 divid | Certo: sem regra no estatuto, a lei manda pagar metade. | O lucro foi de 1.000. Tira-se a reserva legal de 50 e sobram 950. Metade, 475, vai para os acionistas.
aut11/6 repre | Errado: só os diretores representam a companhia. | O contrato de fornecimento é assinado pelo diretor. O conselheiro vota nas reuniões, mas não assina sozinho em nome da empresa.
mais7/1 ago | Errado: são quatro meses. | O exercício termina em 31/12. Até 30/4, os acionistas se reúnem para votar as contas e o destino do lucro. Junho já é tarde.
mais7/2 pref | Certo: pelo menos metade das ações precisa votar. | =
mais7/3 conse | Certo: a lei obriga a companhia aberta. | A empresa que tem ações na bolsa precisa de conselho com três pessoas ou mais. A pequena, fechada, pode ter só diretoria.
mais7/4 contr | Errado: falta o segundo requisito, que é usar o poder. | O herdeiro tem 60% dos votos, mas nunca vai às assembleias nem influencia. Pela lei, não é controlador.
`);
  W("CEP.fal", `
~tribu | Tributo e recuperação | não entra no plano; tem parcelamento próprio, e a execução fiscal segue | ICMS atrasado
~trab | Crédito trabalhista | preferência até 150 salários mínimos por credor; o resto é comum | 200: 150 + 50
~ordem | Ordem na falência | garantia real, até o valor do bem, vem antes do tributo | banco com hipoteca
~plano | Prazo do plano | 60 dias, sem prorrogação; se perder, vira falência | 1º/3 a 30/4
~fora | Quem não vai à falência | empresa pública, economia mista e bancos | BRB
~minim | Pedido por dívida protestada | mais de 40 salários mínimos; credores podem somar | 30 + 15 = 45
~requi | Pedir recuperação | mais de 2 anos de atividade | aberta em 2023, pede em 2026
~stay | Suspensão das cobranças | 180 dias, prorrogáveis uma vez | banco espera
~inefi | Atos ineficazes | alguns caem por lei, sem prova de fraude | pagou antes do vencimento e faliu
~contu | Devedor contumaz | não pode pedir recuperação | vive de não pagar imposto
aut12/1 tribu | Errado: o fisco fica fora do plano. | A empresa deve ICMS ao DF e boletos a fornecedores. O plano trata dos boletos. O ICMS é negociado à parte, com o DF.
aut12/2 trab | Certo: o que passa de 150 perde a preferência. | A empregada tem a receber 200 salários mínimos. Os primeiros 150 entram na fila da frente. Os outros 50 esperam junto com os fornecedores comuns.
aut12/3 ordem | Errado: na falência, a garantia real vem antes. | O banco tem hipoteca de um galpão de R$ 1 milhão. Vendido o galpão, o banco recebe primeiro. Depois vem o ICMS.
aut12/4 plano | Certo: perdeu os 60 dias, o juiz decreta a falência. | O juiz aceitou o processamento em 1º de março. A empresa entrega o plano em 10 de maio, fora do prazo. Vira falência.
aut12/5 fora | Certo: a lei de falências não se aplica a elas. | O BRB é sociedade de economia mista. Mesmo concorrendo com bancos privados, não pode ter a falência decretada por essa lei.
aut12/6 minim | Certo: os credores podem somar os créditos. | Um fornecedor tem protesto de 30 salários mínimos, e outro, de 15. Juntos, somam 45, acima dos 40. Podem pedir a falência.
mais7/1 requi | Errado: precisa de mais de dois anos de atividade. | =
mais7/2 stay | Certo: é um tempo para negociar. | A empresa pede recuperação em janeiro. As cobranças comuns param por 180 dias. A cobrança do ICMS continua.
mais7/3 inefi | Errado: pagar dívida ainda não vencida cai por lei. | =
mais7/4 contu | Certo: a LC 225/2026 proibiu, e o STF manteve. | A empresa deixa de pagar imposto há anos, de propósito, para vender mais barato. Declarada contumaz, não pode pedir recuperação.
`);
  W("CEP.func", `
~concu | Concussão | exigir vantagem | ou paga, ou fecho a loja
~passi | Corrupção passiva | pedir, receber ou aceitar promessa; se só cede a pedido, é a forma mais leve | que tal um café?
~pecul | Peculato | desviar ou furtar usando o cargo | notebook levado com o crachá
~pculp | Peculato culposo | por descuido; pagar antes da sentença final apaga o crime, e depois corta a pena pela metade | vigia
~exaca | Excesso de exação | cobrar tributo indevido ou com humilhação | faixa de “caloteiro”
~preva | Prevaricação | atrasar ou deixar de agir por interesse ou sentimento próprio | raiva do requerente
~condes | Condescendência | chefe não pune por pena | coitado, tem filhos
~quem | Funcionário para o crime | conta a função, mesmo sem salário | jurado e mesário
~desp | Ordenar despesa sem lei | a ordem basta, mesmo sem prejuízo; só existe com intenção | compra sem autorização
~advoc | Advocacia administrativa | defender interesse de particular usando o cargo, mesmo que justo | pedido do amigo
aut13/1 concu,passi | Errado: exigir é concussão. | =
aut13/2 pculp | Certo: no culposo, pagar a tempo apaga o crime. | O vigia esqueceu a porta aberta e levaram um notebook de R$ 3 mil. Ele paga antes da sentença final: não há mais punição.
aut13/3 concu | Certo: basta exigir. | O fiscal exigiu R$ 5 mil na segunda. Foi preso na sexta, sem ter recebido nada. O crime já estava completo na segunda.
aut13/4 exaca | Certo: o tributo é devido, mas o meio humilha. | O ICMS está atrasado. O servidor pendura na loja uma faixa: “aqui tem caloteiro”. Podia cobrar, mas não assim.
aut13/5 condes,preva | Errado: agir por pena é condescendência criminosa. | O chefe descobre o desvio e pensa: “coitado, tem três filhos”. Não faz nada. Se fosse por interesse próprio, seria prevaricação.
aut13/6 quem | Certo: conta a função pública, e não o salário. | O jurado pede R$ 1 mil para votar pela absolvição. Não ganha salário do Estado, mas responde por corrupção passiva.
seec2020/52 desp | Errado: o crime ocorre com a simples ordem. | =
sefazce2021j/102 advoc | Errado: é crime mesmo que o interesse seja justo. | =
sefazce2021j/103 passi,preva | Errado: ceder a pedido de outro é corrupção passiva privilegiada. | =
sefazce2021j/108 desp | Certo: sem intenção, não há esse crime. | =
mais5/1 pecul | Certo: usou o acesso que o cargo lhe dava. | O servidor não cuida dos computadores. Entra à noite com o crachá e leva um. A facilidade do cargo transforma o furto em peculato.
mais5/2 pculp | Errado: depois da condenação final, só reduz a pena à metade. | =
mais5/3 preva | Certo: agiu por sentimento pessoal. | O servidor brigou com o requerente e guardou o pedido na gaveta por três meses. Ninguém pagou nem pediu nada: é prevaricação.
mais5/4 exaca,concu | Errado: cobrar tributo indevido é excesso de exação. | =
`);
  W("CEP.lindb", `
~vigor | Início da lei | 45 dias depois de publicada, no país; três meses no exterior, se a lei não disser outra coisa | 1º/3: 15/4
~repri | Lei revogada não volta sozinha | só volta se a nova lei disser | C revoga B; A não volta
~domic | Lei da pessoa | vale a do país onde ela mora | italiano em Brasília
~erro | Responsabilidade do agente | só por intenção ou erro grosseiro | parecer que ignora lei clara
~lacun | Lei omissa | juiz usa analogia, costumes e princípios | patinete
~conse | Consequências práticas | quem decide com ideias gerais precisa medir os efeitos | contrato de merenda
~espec | Lei especial | convive com a geral, sem revogá-la | aluguel em shopping
~corre | Correção do texto | antes de vigorar: prazo recomeça. Depois: é lei nova | publicada em 1º/3, corrigida em 20/3
~direi | Limites da lei nova | respeita ato perfeito, direito adquirido e coisa julgada | aposentadoria já conquistada
~contr | Contrato entre ausentes | vale o lugar onde mora quem propôs | proposta de Lisboa
~revog | Revogação tácita | lei incompatível ou que trata de tudo derruba a antiga | novo código de licitações
aut14/1 vigor | Certo: é a regra quando a lei não fala nada. | A lei é publicada em 1º de março e não diz quando começa. Passa a valer em 15 de abril. Em outro país, três meses depois.
aut14/2 repri | Errado: precisa estar escrito na nova lei. | A lei B acabou com a A. A lei C acabou com a B e não disse mais nada. A lei A continua sem valer.
aut14/3 domic | Errado: vale a lei do lugar onde ela mora. | Marco é italiano e mora em Brasília. Para saber se ele já pode casar ou assinar contratos, usa-se a lei brasileira.
aut14/4 erro | Certo: descuido leve não basta. | O parecerista ignora uma lei clara e conhecida, e o órgão perde R$ 1 milhão: responde. Se escolheu uma entre duas leituras razoáveis, não.
aut14/5 lacun | Certo: o juiz não pode deixar de decidir. | Não há regra para um acidente com patinete elétrico. O juiz aplica, por semelhança, a regra das bicicletas. Isso é analogia.
aut14/6 conse | Certo: a lei manda olhar o que vai acontecer depois. | =
seec2020/46 espec | Errado: a especial e a geral convivem. | =
sefazce2021j/81 corre | Errado: antes de vigorar, é só nova publicação, e o prazo recomeça. | =
mais2/1 vigor | Errado: no exterior, são três meses. | =
mais2/2 direi | Certo: vale já, mas não mexe no que está garantido. | =
mais2/3 repri | Certo: o silêncio não traz a lei antiga de volta. | A lei C revoga a B e escreve: “volta a valer a lei A”. Aí, sim, a A retorna. Sem essa frase, continua revogada.
mais2/4 contr | Errado: vale o lugar onde mora quem fez a proposta. | =
mais2/5 corre | Certo: conta-se tudo de novo. | =
mais2/6 conse | Certo: a decisão precisa mostrar os efeitos e as alternativas. | =
mais2/7 erro | Errado: só com intenção ou erro grosseiro. | =
mais2/8 revog | Certo: quem trata de tudo substitui a antiga. | =
`);
  W("CEP.lei", `
~perma | Crime que continua | aplica-se a lei nova mais dura, se ele ainda estava ocorrendo | sequestro de janeiro a março
~tempo | Tempo do crime | é o da ação | atirou aos 17
~excep | Lei temporária | vale para fatos da sua época, mesmo depois de acabar | racionamento
~aboli | Crime que deixa de existir | acaba a pena, mas continua o dever de indenizar | reincidência some
~consu | Crime-meio | o falso usado só para sonegar é absorvido pela sonegação | recibo médico
~extra | Crime no exterior | contra a vida do Presidente, vale sempre a lei brasileira | atentado em viagem
~legal | Legalidade | só lei cria crime; medida provisória, não | lei antes do fato
~benef | Lei mais favorável | alcança até quem já foi condenado | de 8 para 5 anos
~prazo | Prazo penal | conta o dia do começo | 10/3 a 9/4
~analo | Analogia | proibida contra o réu e permitida a favor | companheiro
aut15/1 perma | Certo: o crime ainda estava em curso quando a lei mudou. | O sequestro começa em janeiro. Em fevereiro, a pena aumenta. A vítima só é solta em março. Vale a pena nova.
aut15/2 tempo | Errado: conta o momento da ação. | Leo atirou aos 17 anos, e a vítima morreu quando ele tinha 18. Conta o dia do tiro: ele era menor, e vai para o ECA.
aut15/3 excep | Certo: senão, bastaria esperar a lei acabar. | Na seca, uma lei pune quem lava calçada até dezembro. João lavou em outubro. Em janeiro, a lei acabou, mas ele ainda responde.
aut15/4 aboli | Errado: só os efeitos penais acabam. | A conduta deixa de ser crime. O condenado é solto e volta a ser primário. Mas continua devendo os R$ 10 mil de indenização.
aut15/5 consu | Certo: o falso serviu só para sonegar. | Rui inventa um recibo médico para pagar menos imposto de renda. O recibo não serve para mais nada. Responde só pela sonegação.
aut15/6 extra | Certo: é um caso em que a lei brasileira vale sempre. | O Presidente sofre atentado em outro país. O autor é absolvido lá. O Brasil pode processá-lo mesmo assim.
mais9/1 legal | Certo: a Constituição exige lei e proíbe medida provisória em matéria penal. | O governo quer punir uma conduta nova com urgência. Não pode usar medida provisória. Precisa que o Congresso aprove uma lei.
mais9/2 benef | Errado: alcança, sim, mesmo com condenação final. | =
mais9/3 prazo | Certo: o dia 10 já conta como o primeiro. | =
mais9/4 analo | Errado: contra o réu, é proibido. | A lei pune quem faz A. José fez algo parecido, B, que não está na lei. O juiz não pode condenar por semelhança.
`);
  W("CEP.cmerc", `
~comis | Comissão | o comissário vende em nome próprio, por conta de outro | carro em consignação
~alien | Alienação fiduciária | o banco é o dono; o devedor usa o bem | carro financiado
~juros | Juros acima de 12% ao ano | por si só, não são abusivos; compara-se com o mercado | 26% com média de 25%
~leas | Arrendamento mercantil | no fim: comprar, renovar ou devolver | máquina
~franq | Franquia | a circular vem 10 dias antes de assinar ou pagar | lanchonete
~facto | Factoring e desconto | no factoring, o risco é de quem comprou; no desconto, o banco cobra do cliente | duplicata não paga
~repre | Representante comercial | dispensado sem motivo: no mínimo 1/12 do que recebeu | 240 mil: 20 mil
~capit | Juros sobre juros | bancos podem, se combinado; basta a taxa anual passar de 12 vezes a mensal | 2% e 26,82%
~cred | Del credere | o comissário garante o pagamento do cliente | ganha comissão maior
aut15/1 comis | Errado: contrata em nome próprio. | João deixa o carro na loja para vender. A loja assina a venda em nome dela e depois paga a João. O comprador trata só com a loja.
aut15/2 alien | Errado: é o contrário. | Você financia o carro. No papel, o dono é o banco. Quem dirige é você. Pagou tudo, o carro passa para o seu nome.
aut15/3 juros | Certo: é preciso comparar com a média do mercado. | O contrato cobra 26% ao ano, e a média é 25%: normal. Se cobrasse 90%, o juiz poderia reduzir.
aut15/4 leas | Certo: são as três opções da lei. | A fábrica usa a máquina por três anos, pagando por mês. No fim, compra por R$ 5 mil, continua pagando ou devolve.
aut15/5 franq | Certo: o candidato precisa de tempo para ler. | Bia quer abrir uma lanchonete de marca. Recebe a circular em 1º de março. Só pode assinar ou pagar a partir do dia 11.
aut15/6 facto | Errado: quem compra o crédito assume o risco. | A loja vende uma duplicata de R$ 10 mil, e o cliente quebra. A faturizadora fica no prejuízo. Se a duplicata fosse falsa, a loja responderia.
mais9/1 repre | Certo: é o mínimo da lei. | =
mais9/2 capit | Errado: é permitida, se estiver no contrato. | =
mais9/3 cred | Certo: ele assumiu esse risco. | O comissário vendeu R$ 8 mil a prazo, e o cliente sumiu. Pela cláusula, ele paga os R$ 8 mil ao dono da mercadoria.
mais9/4 facto | Errado: no desconto, o banco volta a cobrar do cliente. | =
`);
  W("CEP.suc", `
~saisi | Momento da herança | passa aos herdeiros na hora da morte; o inventário só divide | imposto pela lei da data da morte
~legit | Parte dos herdeiros necessários | metade é de filhos, pais e cônjuge; irmão não entra | 600 mil: 300 livres
~renun | Renúncia | precisa ser escrita; é como se ele nunca tivesse existido, e os filhos dele não o representam | dois irmãos
~separ | Cônjuge na herança | herda com os filhos os bens particulares; dos comuns, já tem a metade | 100 + 45
~compa | Companheiro | tem os mesmos direitos do cônjuge | união estável
~repar | Indenização | o direito de cobrar e o dever de pagar passam aos herdeiros | três filhos: 10 mil cada
~testa | Testamento | permitido a partir dos 16 anos, sozinho | Lia, 16
~ascen | Pais e cônjuge | dividem: um terço cada, se vivos os dois pais | 90: 30 cada
aut15/1 saisi | Certo: a herança passa na hora da morte. | O pai morre em 10 de maio. Nesse dia, a casa já é dos filhos. O inventário, dois anos depois, só registra e divide.
aut15/2 legit | Errado: irmão não é herdeiro necessário; pode dar tudo. | Caio não tem filhos, pais nem cônjuge, só um irmão. Pode deixar tudo a um amigo. Se tivesse um filho, só metade.
aut15/3 renun | Errado: os filhos de quem renuncia não o representam. | João e Rui herdam. João renuncia. Rui fica com tudo, e os filhos de João, com nada. É como se João nunca tivesse existido.
aut15/4 separ | Certo: a exceção é só para a separação obrigatória. | Ana e Beto casaram com separação combinada em cartório. Beto morre e deixa dois filhos. Ana herda um terço, igual a cada filho.
aut15/5 compa | Certo: o STF igualou os dois. | Lia viveu dez anos em união estável com Caio. Quando ele morre, ela herda pelas mesmas regras de uma esposa.
aut15/6 renun | Errado: renúncia só vale por escrito; silêncio é aceitação. | O juiz pergunta se Pedro quer a herança. Ele não responde. Entende-se que aceitou. Para renunciar, precisa de escritura ou termo no processo.
seec2020/43 repar | Certo: o direito à indenização entra na herança. | =
mais5/1 legit | Certo: a outra metade é dos filhos. | =
mais5/2 testa | Certo: testamento é pessoal, e aos 16 já se pode fazer. | =
mais5/3 separ | Errado: nos bens comuns, já tem a metade dele e não herda. | =
mais5/4 ascen | Errado: divide com os pais. | Marcos morre sem filhos e deixa R$ 90 mil, a esposa, o pai e a mãe. Cada um dos três recebe R$ 30 mil.
`);
  W("CEP.bens", `
~suces | Herança é imóvel | a lei trata assim, mesmo que só haja carros | cessão por escritura
~perte | Pertença | não segue o bem principal; parte integrante segue | trator fica, porta vai
~demol | Material de demolição | volta a ser móvel, salvo se guardado para o mesmo prédio | tijolo à venda
~domin | Bem dominical | sem uso público; pode ser vendido, mas não usucapido | terreno vazio do DF
~famil | Bem de família | não é penhorável, salvo por dívidas do próprio imóvel e outras exceções | IPTU, condomínio
~reten | Retenção | possuidor de boa-fé fica com a coisa até ser pago | trocou o telhado
~consu | Bem consumível | acaba com o uso ou está à venda | livro na livraria
~energ | Energia | é bem móvel | gato de luz é furto
~fruto | Fruto e produto | fruto renasce; produto se esgota | aluguel e ouro
aut15/1 suces | Certo: é imóvel porque a lei diz. | O pai deixou só três carros. O filho quer vender sua parte na herança antes da partilha. Precisa de escritura pública, como na venda de casa.
aut15/2 perte | Errado: em regra, não seguem. | João vende a fazenda e não fala do trator. O trator continua dele. Já as portas da casa vão junto, porque fazem parte dela.
aut15/3 demol | Errado: voltam a ser móveis. | Os tijolos da casa demolida estão à venda no depósito: móveis. Se foram separados para refazer a mesma casa, continuam imóveis.
aut15/4 domin | Certo: com lei, avaliação e licitação. | O DF tem um terreno sem uso. Pode vendê-lo, cumprindo a lei. Mas quem o ocupa há 20 anos não o ganha por usucapião.
aut15/5 famil | Certo: o IPTU é dívida da própria casa. | A família deve R$ 8 mil de IPTU da casa onde mora. Ela pode ser penhorada. Se a dívida fosse de IPVA, não.
aut15/6 reten | Certo: ele só entrega depois de receber. | Pedro achava que o terreno era seu e trocou o telhado da casa por R$ 5 mil. O dono aparece. Pedro fica lá até receber.
mais9/1 consu | Certo: para ele, o livro existe para ser vendido. | Na livraria, o livro é mercadoria: consumível. Na sua estante, pode ser lido cem vezes: não consumível.
mais9/2 energ | Errado: energia é bem móvel, por lei. | O vizinho puxa um fio e usa a luz do poste sem pagar. Como energia é coisa móvel, ele comete furto.
mais9/3 fruto | Certo: volta todo mês, e a casa continua inteira. | O apartamento rende R$ 1.500 por mês, e continua lá: fruto. O ouro retirado da mina não volta: produto.
mais9/4 domin | Errado: nenhum bem público pode ser usucapido. | =
`);
  W("CEP.fe", `
~ideol | Falsidade ideológica e material | ideológica: papel verdadeiro, conteúdo falso. Material: papel forjado | preço 500 declarado 200
~equip | Papéis equiparados | cheque vale como documento público; cartão, como particular | cheque alterado; cartão clonado
~gross | Nota mal feita | se é grosseira, é estelionato, na Justiça estadual | nota em papel comum
~ident | Falsa identidade | mentir o nome à polícia é crime, mesmo para se defender | dá o nome do irmão
~absor | Falso absorvido | se serviu só para um golpe, fica só o estelionato | cheque usado uma vez
~selo | Selo fiscal falso | falsificar, usar ou guardar é crime contra a fé pública | garrafa com selo falso
~alhei | Documento de outro | usar o RG verdadeiro de outra pessoa é crime próprio (art. 308) | RG do irmão
~moeda | Nota falsa repassada | recebeu sem saber e repassou sabendo: crime, com pena menor | R$ 100 no troco
~culpa | Sem forma culposa | falsidade só existe com intenção | data digitada errada
aut15/1 ideol | Errado: o papel é verdadeiro, e a informação é falsa: ideológica. | A escritura é do cartório, com selo e assinatura. Nela, o vendedor declara R$ 200 mil em vez de R$ 500 mil. O papel é bom, a informação não.
aut15/2 equip | Certo: a lei penal dá ao cheque esse tratamento. | Rui muda um cheque de R$ 100 para R$ 1.000. Responde por falsificação de documento público, com pena maior que a do particular.
aut15/3 gross | Certo: ninguém confunde essa nota com dinheiro de verdade. | A nota de R$ 100 foi feita em papel comum e engana só um distraído. É golpe contra ele: estelionato, na Justiça estadual.
aut15/4 ident | Errado: o STJ diz que é crime. | Parado pela polícia, Caio dá o nome do irmão para escapar de um mandado. Podia ficar calado, mas não mentir quem é.
aut15/5 absor | Certo: o falso foi só um meio para o golpe. | Leo falsifica um cheque e o usa uma vez para comprar uma TV. Responde só por estelionato. Se fizesse uma identidade falsa para vários golpes, pelos dois.
aut15/6 equip | Certo: cartão é equiparado a documento particular. | O garçom copia a tarja do cartão do cliente e faz outro igual. É falsificação de documento particular, mesmo que o banco seja público.
seec2020/50 selo | Certo: usar sabendo que é falso já basta. | O comerciante compra selos falsos e os cola em 200 garrafas de uísque. Ele não fez os selos, mas usou. É crime.
mais5/1 ideol | Certo: o papel é verdadeiro, e o valor, falso. | A casa foi vendida por R$ 500 mil, e a escritura diz R$ 200 mil, para pagar menos imposto. O papel é do cartório, mas o conteúdo mente.
mais5/2 alhei | Certo: o documento é verdadeiro, mas é de outra pessoa. | Caio mostra ao policial o RG verdadeiro do irmão: art. 308. Se só dissesse o nome dele, art. 307. Se o RG fosse forjado, art. 304.
mais5/3 moeda | Errado: ao descobrir e repassar, comete crime. | =
mais5/4 culpa | Errado: sem intenção, não há crime de falsidade. | A servidora digita 2026 em vez de 2027 na certidão, por distração. Corrige-se o erro. Não há crime.
`);
  W("CEP.8137", `
~sv24 | Súmula Vinculante 24 | nos incisos I a IV do art. 1º, só há crime depois do lançamento definitivo | auto de 2027, decisão em 2029
~icms | ICMS declarado e não pago | é crime só com repetição e intenção de ficar com o dinheiro | um mês não; dois anos, sim
~fisca | Fiscal que pede ou exige | para deixar de lançar tributo, vale a Lei 8.137, art. 3º | 5 mil para rasgar o auto
~forma | Mentira sem redução | declarar falso já é crime do art. 2º, mesmo sem reduzir o imposto | fisco descobriu a tempo
~paga | Pagar e parcelar | pagar tudo extingue a punição; parcelar só suspende | 10 de 60 parcelas
~nota | Negar nota fiscal | inciso V: pune-se sem esperar o lançamento | loja nega o cupom
~mater | Crime material | precisa reduzir o tributo de fato | omite R$ 50 mil
~aumen | Aumento de pena | de 1/3 a 1/2: grave dano, servidor em serviço, bens essenciais | remédio
~reter | Descontar e não repassar | crime do art. 2º, II, com detenção | substituição tributária
aut15/1 sv24 | Certo: antes disso, não se sabe se o tributo é devido. | O auto sai em 2027, e a empresa recorre. A decisão final vem em 2029. Só então pode haver ação penal.
aut15/2 icms | Errado: exige repetição e intenção de se apropriar. | A loja atrasa um mês por falta de caixa: dívida. Outra deixa de pagar por dois anos e compra carros de luxo: crime.
aut15/3 fisca | Errado: vale a lei especial dos crimes tributários. | O auditor diz: “por R$ 5 mil, não faço o auto”. O Código Penal trata do servidor comum. Para o fisco, há regra própria.
aut15/4 forma | Certo: basta a declaração falsa com esse fim. | Ana declara metade da renda para pagar menos. O fisco percebe antes de liberar. Não houve perda, mas o crime do art. 2º já existe.
aut15/5 paga | Certo: pagou tudo, acaba a punição, menos para o contumaz. | A empresa sonegou R$ 60 mil. Paga R$ 100 mil, com multa e juros. O processo penal termina. O devedor contumaz não tem essa saída.
aut15/6 nota,sv24 | Errado: a súmula só fala dos incisos I a IV. | O fiscal vê a loja negar o cupom ao cliente. O crime já está provado ali. Não é preciso esperar o lançamento.
seec2020/51 fisca | Errado: há lei especial para o auditor, a 8.137, art. 3º, II. | =
sefazce2021j/105 reter | Certo: o dinheiro era de terceiro e devia ser entregue. | =
mais5/1 mater | Certo: precisa que o imposto tenha diminuído. | A loja vendeu R$ 200 mil e declarou R$ 150 mil. Pagou menos ICMS sobre os R$ 50 mil escondidos. Houve o resultado.
mais5/2 aumen | Certo: é um dos três casos de aumento. | Um auditor em serviço ajuda a empresa a sonegar. A pena de 3 anos pode subir para 4 anos ou 4 e meio.
mais5/3 icms | Errado: uma vez, por dificuldade, não é crime. | =
mais5/4 paga | Errado: parcelar só suspende; pagar tudo extingue. | A empresa parcela em 60 vezes e já pagou dez. O processo fica parado. Se deixar de pagar, volta a andar.
`);
  W("CEP.part", `
~ativa | Corrupção ativa | oferecer ou prometer já é crime, mesmo que o servidor recuse | R$ 200 ao guarda
~desca | Descaminho e contrabando | descaminho: produto permitido sem imposto. Contrabando: produto proibido | celular e remédio proibido
~formal | Descaminho sem lançamento | não precisa esperar o fisco terminar | preso na aduana
~resis | Resistência | exige violência ou ameaça; sem isso, pode ser desobediência | fechou a porta
~vitim | Quem paga por medo | é vítima, e não corruptor | pague ou fecho
~insig | Valor pequeno | R$ 20 mil vale para descaminho, e não para contrabando | remédio proibido
~desac | Desacato | a ofensa é na presença do servidor | xingar no balcão
~trafi | Tráfico de influência e prestígio | dizer que influi em servidor comum: tráfico. Em juiz ou perito: exploração de prestígio | conheço o juiz
~previ | Sonegar contribuição | confessar e declarar antes da fiscalização apaga a punição | março e maio
aut15/1 ativa | Certo: basta oferecer. | O motorista oferece R$ 200 ao guarda, que recusa e o prende. O crime já aconteceu. O guarda não cometeu nada.
aut15/2 desca | Errado: mercadoria permitida é descaminho. | João traz 30 celulares na mala, sem pagar imposto: descaminho. Se trouxesse remédio proibido, seria contrabando.
aut15/3 formal | Certo: o crime se completa na entrada da mercadoria. | João é preso na alfândega com os celulares. O Ministério Público pode agir já, sem esperar o cálculo final do imposto.
aut15/4 resis | Errado: sem violência nem ameaça, não há resistência. | O dono fecha a porta e vai embora. Pode ser desobediência. Se empurrasse o fiscal, aí seria resistência.
aut15/5 vitim | Certo: ele foi obrigado, não ofereceu. | O fiscal diz: “pague R$ 3 mil ou fecho a loja”. O dono, com medo, paga. Só o fiscal responde.
aut15/6 insig,desca | Errado: esse limite é do descaminho. | Trazer R$ 5 mil em perfumes sem imposto pode ser perdoado. Trazer R$ 5 mil em remédio proibido, não, porque ameaça a saúde.
mais9/1 desac | Certo: à distância, pode ser outro crime, como injúria. | =
mais9/2 trafi | Errado: se é juiz, é exploração de prestígio. | Paulo cobra R$ 10 mil e diz: “conheço o juiz do seu caso”. É exploração de prestígio. Se dissesse “conheço o fiscal”, tráfico de influência.
mais9/3 previ | Certo: precisa ser antes de a fiscalização começar. | A empresa omitiu salários. Em março, corrige a declaração por conta própria. O fiscal chega em maio. Não há punição penal.
mais9/4 ativa | Errado: ceder a pedido, em regra, não está na lei; crime é oferecer ou prometer. | =
`);
})();
