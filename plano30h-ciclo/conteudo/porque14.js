/* Resposta direta, conceitos e exemplo de cada questão de Direitos Civil, Empresarial e Penal (parte 1). Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("CEP.crime", `
~dolev | Dolo eventual | prevê o resultado e não se importa | tanto faz se acertar
~culco | Culpa consciente | prevê, mas acredita que vai evitar | atirador de facas do circo
~desis | Desistência voluntária | para porque quis; responde só pelo que já fez | entrou na casa e saiu sem levar nada
~tenta | Tentativa | não terminou por causa alheia; pena reduzida de 1/3 a 2/3 | ouviu a sirene e fugiu
~arrep | Arrependimento posterior | repara o dano até o recebimento da denúncia, em crime sem violência; reduz de 1/3 a 2/3 | devolveu o celular furtado
~proib | Erro de proibição | achar que a conduta é permitida; se inevitável, isenta de pena | quem não tinha como saber da regra
~tipo | Erro de tipo | enganar-se sobre um fato; tira a intenção | levou a mala igual à sua
~tempo | Tempo do crime | vale o dia da ação, e não o do resultado | tiro aos 17, morte aos 18
~causa | Causa nova independente | se ela sozinha matou, o autor responde só pela tentativa | acidente da ambulância
~conti | Crime continuado | vários crimes iguais em sequência: uma pena, aumentada de 1/6 a 2/3 | 30 desvios de R$ 100
~embri | Embriaguez | beber porque quis não livra; só a acidental e completa | foi dopado sem saber
~garan | Garantidor | só quem tem dever de agir responde pelo resultado da omissão | salva-vidas
aut1/1 dolev,culco | Errado: se é indiferente, há dolo eventual. | =
aut1/2 desis | Certo: quem para por vontade própria não responde pela tentativa. | =
aut1/3 arrep | Errado: o roubo tem ameaça, e o benefício exige crime sem violência. | =
aut1/4 proib | Certo: sem meio de saber que era proibido, não há culpa. | =
aut1/5 tipo | Errado: esse erro exclui o dolo. | =
aut1b/1 tempo | Errado: vale o momento da ação. | =
aut1b/2 causa | Certo: a morte veio só do acidente. | João atira em Rui, que é socorrido. A ambulância bate, e Rui morre da batida. João queria matar e não conseguiu: tentativa.
aut1b/3 conti | Errado: aplica-se uma pena só, com aumento. | =
mais1/1 dolev | Certo: ele prevê e aceita o risco. | =
mais1/2 tenta | Errado: a pena cai de 1/3 a 2/3. | O crime consumado daria 6 anos. O agente chegou perto e não conseguiu. A redução é a menor, 1/3: a pena fica em 4 anos.
mais1/3 arrep | Certo: a lei reduz a pena de 1/3 a 2/3. | Rita furtou R$ 2 mil da loja e devolveu tudo antes de o juiz receber a denúncia. A pena de 3 anos pode cair para 1.
mais1/4 desis,tenta | Errado: responde só pelos atos que já praticou. | =
mais1/5 tipo | Certo: ele não sabia que a mala era de outro. | =
mais1/6 embri | Errado: quem bebe porque quer responde pelo que faz. | =
mais1/7 tempo | Certo: é a regra do Código Penal. | =
mais1/8 garan | Errado: em regra, é omissão de socorro; homicídio só para quem tinha o dever de agir. | =
`);
  W("CEP.tit", `
~auton | Autonomia | cada obrigação do título vale por si; defeito da venda não atinge quem recebeu o cheque de boa-fé | Caio cobra Bia
~dupli | Duplicata | só nasce de venda ou serviço; o comprador só recusa por motivo da lei | vieram 8 mesas em vez de 10
~aval | Aval | garantia que vale mesmo se a dívida do garantido for nula | Ana paga por Beto, incapaz
~prote | Protesto | não é preciso para cobrar o emitente; é preciso para cobrar endossantes | executa no dia seguinte
~cheq | Prazos do cheque | 30 dias na mesma praça e 60 em outra; depois, 6 meses para executar | 1º de março: até 31 de março
~endos | Endosso | transfere o título inteiro; parte dele, não | nada de passar R$ 500 de R$ 1 mil
~manda | Endosso-mandato | o banco só cobra; o dono continua o mesmo | 50 duplicatas para cobrança
~promi | Promessa e ordem | nota promissória: “eu pagarei”. Letra e cheque: “pague a fulano” | Ana promete R$ 5 mil
~liter | Literalidade | só vale o que está escrito no título | quitação em papel à parte
aut3/1 auton | Errado: o defeito é assunto com a loja; Caio, de boa-fé, recebe. | =
aut3/2 dupli | Certo: sem venda ou serviço, não pode haver duplicata. | A loja vende R$ 5 mil em mesas e emite a duplicata. Se emitisse sem ter vendido nada, seria crime de duplicata simulada.
aut3/3 dupli | Errado: na duplicata, o comprador só recusa por motivo previsto em lei. | =
aut3/4 aval | Certo: o aval não depende da validade da outra obrigação. | =
aut3/5 prote | Errado: ele é o devedor principal e pode ser executado sem protesto. | =
aut3/6 cheq | Certo: primeiro corre o prazo de apresentação, e depois os seis meses. | =
aut3/7 endos | Errado: endosso de parte do valor é nulo. | O cheque é de R$ 1 mil. Ana quer passar R$ 500 a Beto e ficar com o resto. Um papel só não pode ter dois donos: não vale.
aut3/8 manda | Certo: ele só representa o dono na cobrança. | A loja entrega 50 duplicatas ao banco. O banco cobra, recebe R$ 20 mil e repassa. Os créditos sempre foram da loja.
mais7/1 promi | Certo: quem assina promete pagar. | =
mais7/2 cheq | Errado: na mesma praça, são 30 dias. | =
mais7/3 liter | Certo: o que não está no papel não vale contra quem o recebeu. | João pagou metade e guardou um recibo à parte. O título, sem essa anotação, passou a Lia, que não sabia. Ela pode cobrar o total.
`);
  W("CEP.emp", `
~ativi | Empresário | é definido pela atividade, e não pelo registro | vende bolos sem registro: irregular
~rural | Produtor rural | escolhe se quer se inscrever; inscrito, vira empresário | fazendeiro na Junta
~intel | Profissão intelectual | não é empresa, mesmo com auxiliar, salvo se fizer parte de uma organização maior | dentista e rede de clínicas
~estab | Estabelecimento | conjunto de bens do negócio, e não o imóvel | estoque, marca, máquinas
~tresp | Venda do estabelecimento | o comprador assume as dívidas contabilizadas; o vendedor responde junto por 1 ano | de 10/3/2027 a 10/3/2028
~conco | Não concorrência | no silêncio do contrato, o vendedor fica 5 anos sem concorrer | pizzaria: só em 2032
~livro | Livros e fisco | o sigilo não vale contra a fiscalização tributária | Diário de 2025
~nome | Nome empresarial | não pode ser vendido; o comprador pode usá-lo depois do seu, como sucessor | João Lima, sucessor de Pedro Alves
~tres | Empresa, empresário e estabelecimento | atividade, pessoa e bens | fazer pão, Padaria Sol, forno
aut4/1 ativi | Errado: é empresário, só que irregular. | =
aut4/2 rural | Certo: a inscrição é escolha dele e muda sua situação. | O fazendeiro que não se inscreve segue as regras civis. O que se inscreve na Junta vira empresário e pode pedir recuperação judicial.
aut4/3 intel | Errado: um auxiliar não transforma o profissional em empresário. | A dentista atende sozinha e tem uma secretária: não é empresária. A rede com 20 clínicas, marca e gerentes é empresa.
aut4/4 estab | Errado: é o conjunto de bens; o imóvel pode ser alugado. | =
aut4/5 tresp | Certo: ele fica um ano garantindo junto com o comprador. | =
aut4/6 conco | Errado: sem autorização, não pode concorrer por cinco anos. | =
aut4/7 livro | Errado: o auditor fiscal tem direito de examinar os livros. | =
aut4/8 nome | Certo: não se vende o nome, mas se pode indicar a sucessão. | João Lima compra a loja de Pedro Alves, e o contrato permite. Ele passa a usar “João Lima, sucessor de Pedro Alves”.
sefazce2021/110 tres | Errado: empresa é a atividade; o sujeito é o empresário ou a sociedade. | =
sefazce2021/113 nome | Errado: pode ter o nome do fundador ou de quem ajudou a empresa. | João Silva fundou a indústria há 40 anos. Ela pode se chamar “Indústrias João Silva S.A.”, como homenagem. Isso não o torna responsável por dívidas.
`);
  W("CEP.coisas", `
~deten | Detentor | cuida do bem em nome do dono; não tem posse | caseiro
~benf | Benfeitorias | boa-fé: recebe necessárias e úteis e pode reter. Má-fé: só as necessárias, sem reter | telhado e garagem
~regis | Registro | é ele que transfere o imóvel, e não o contrato | dono é quem registrou
~usuur | Usucapião especial urbana | 5 anos, até 250 m², moradia e sem outro imóvel; não pede título nem boa-fé | casa de 120 m²
~publi | Bem público | nenhum pode ser adquirido por usucapião | lote vazio do DF
~acoes | Ações da posse | atrapalhou: manutenção. Tirou: reintegração. Ameaçou: interdito | carro na entrada; troca da fechadura
~hipot | Hipoteca | o dono continua com o imóvel; no penhor, em regra, a coisa vai ao credor | família segue morando
~usufr | Usufruto | não se vende; só se cede o uso | pai aluga a casa
~objet | Posse no Código | basta agir como quem usa a coisa; o inquilino tem posse | inquilino se defende até do dono
~injus | Posse injusta | a que foi violenta, escondida ou por abuso de confiança; não depende do que a pessoa sabe | herdeiro de invasor
aut5/1 deten | Errado: ele cuida em nome do dono e não tem posse. | O caseiro mora 20 anos no sítio, recebe salário e segue ordens. Nunca agiu como dono. Sem posse, o tempo não conta.
aut5/2 benf | Errado: de má-fé, só recebe as necessárias e não pode reter. | =
aut5/3 regis | Certo: o contrato promete, e o registro transfere. | =
aut5/4 usuur | Errado: título e boa-fé não são exigidos nesse caso. | =
aut5/5 publi | Certo: a Constituição proíbe, para qualquer bem público. | =
aut5/6 acoes | Certo: turbação atrapalha, e esbulho tira. | O vizinho estaciona na sua garagem todo dia: manutenção. O vizinho troca a fechadura e entra: reintegração.
aut5/7 hipot | Errado: o devedor continua com o imóvel. | =
aut5/8 usufr | Errado: ele pode ceder o uso, mas não vender o direito. | =
mais7/1 objet | Certo: o inquilino usa a coisa, então tem posse. | O dono tenta entrar no apartamento alugado sem avisar. O inquilino pode ir à Justiça para defender a posse, mesmo contra o dono.
mais7/2 injus | Errado: não saber do vício só torna a posse de boa-fé. | O avô invadiu o lote com violência. O neto herdou sem saber. A posse continua injusta, embora ele esteja de boa-fé.
mais7/3 usuur | Certo: cumpre tamanho, tempo, moradia e não tem outro imóvel. | Dona Rosa mora há cinco anos numa casa de 200 m², sem que ninguém reclame, e não tem outro imóvel. Pode pedir a propriedade.
`);
  W("CEP.contr", `
~regis | Contrato e propriedade | o contrato obriga a transferir; o imóvel só passa com o registro | assinou em março, dono em maio
~mutuo | Mútuo e comodato | mútuo: coisa que se gasta e se devolve igual. Comodato: a própria coisa volta | R$ 100 e um carro
~propo | Aceitar com mudança | vale como proposta nova | 10, resposta 9
~vicio | Defeito oculto | o comprador devolve ou pede abatimento | carro com motor ruim
~distr | Distrato | acordo para terminar; descumprimento gera resolução | inquilino e dono combinam
~evicc | Evicção | perder a coisa para o verdadeiro dono; o vendedor responde, até em leilão | terreno arrematado
~ascen | Venda de pai a filho | sem consentimento dos outros filhos, é anulável em 2 anos | sítio vendido à filha
~ausen | Contrato a distância | em regra, fecha quando a aceitação é enviada | e-mail às 10h
~preli | Contrato preliminar | promessa que obriga a fazer o definitivo | exige a escritura
~adesa | Contrato de adesão | cláusula confusa vale a favor de quem aderiu | plano de internet
~onero | Onerosidade excessiva | exige fato extraordinário e imprevisível | insumo dez vezes mais caro
aut6/1 regis | Errado: quem transfere é o registro. | =
aut6/2 mutuo | Certo: quem recebe vira dono e devolve outra coisa igual. | Ana empresta R$ 100 a Beto. Ele gasta e devolve outra nota de R$ 100. Se fosse um carro, teria de devolver aquele mesmo.
aut6/3 propo | Errado: mudar o preço é fazer uma proposta nova. | =
aut6/4 vicio | Certo: o comprador escolhe entre devolver e pagar menos. | =
aut6/5 distr | Errado: distrato é acordo; descumprimento gera resolução. | O inquilino quer sair, e o dono concorda: distrato. O inquilino deixa de pagar três meses, e o dono encerra: resolução.
aut6/6 evicc | Certo: quem compra em leilão também tem essa garantia. | Paulo arremata um terreno por R$ 50 mil. Depois, a Justiça o devolve ao verdadeiro dono. Paulo recebe de volta o que pagou.
aut6/7 ascen | Errado: é anulável, e não nula. | =
aut6/8 ausen | Certo: vale o envio da aceitação, em regra. | Lia recebe a proposta por carta e responde “aceito” às 10h. O contrato está feito nesse momento, mesmo antes de o outro ler.
sefazce2021j/88 preli | Certo: a promessa válida obriga a outra parte. | Rui pagou todas as parcelas da promessa de compra. O vendedor não quer assinar a escritura. O juiz pode suprir a assinatura.
mais7/1 adesa | Certo: quem redigiu assume o risco da confusão. | =
mais7/2 onero | Errado: o fato precisa ser extraordinário e imprevisível. | Uma guerra faz o aço custar dez vezes mais. O fornecedor pode pedir para encerrar. Se fosse a alta comum de todo ano, não poderia.
`);
  W("CEP.pess", `
~incap | Incapacidade absoluta | só o menor de 16 anos | criança de 10
~relat | Incapacidade relativa | 16 a 18 anos e quem não consegue exprimir a vontade; o ato é anulável | pessoa em coma
~desco | Desconsideração | exige abuso: desvio de finalidade ou mistura de contas; falta de bens não basta | empresa paga a escola do filho
~comor | Morte simultânea | sem saber quem morreu antes, presume-se ao mesmo tempo; um não herda do outro | dois irmãos no acidente
~domi | Domicílio do servidor | onde trabalha de forma permanente | lotado em Brasília, mora em Goiás
~emanc | Emancipação | pelos pais, em cartório, aos 16; casamento também emancipa | casou aos 17
~nasce | Início da pessoa | gente: nascimento com vida. Empresa: registro | assinou em março, nasceu em abril
~nomep | Nome em propaganda | só com autorização, mesmo sem ofensa | dona Lúcia só compra aqui
~ausen | Ausência | curadoria, sucessão provisória e, dez anos depois, definitiva | 2027, 2028 e cerca de 2038
aut7/1 incap,relat | Errado: desde 2015, só o menor de 16 é absolutamente incapaz. | Carlos tem deficiência mental e consegue dizer o que quer: é capaz. Marta está em coma e não se expressa: é relativamente incapaz.
aut7/2 desco | Errado: é preciso haver abuso. | A loja faliu na crise, com contas separadas e tudo registrado. O sócio não paga com a própria casa. Falta de dinheiro não é abuso.
aut7/3 comor | Certo: sem prova da ordem, presume-se que morreram juntos. | João e Pedro morrem no mesmo acidente, e não se sabe quem foi antes. A herança de João vai para os filhos dele, e não passa por Pedro.
aut7/4 domi | Certo: a lei fixa o domicílio no local de trabalho. | =
aut7/5 emanc | Errado: basta escritura pública no cartório. | Os pais de Lia, de 16 anos, vão ao cartório e assinam. Ela já pode abrir empresa. Só iria ao juiz se tivesse tutor ou se os pais discordassem.
aut7/6 nasce | Certo: antes do registro, a sociedade é irregular. | Ana e Beto assinam o contrato em março e só o registram na Junta em abril. A empresa passa a existir em abril. Antes, eles respondiam com os próprios bens.
aut7/7 relat | Errado: aos 17 anos, o ato é anulável, e não nulo. | =
seec2020/45 nasce | Certo: nascimento com vida para a pessoa e registro para a empresa. | =
sefazce2021j/82 nomep | Errado: em propaganda, precisa de autorização, mesmo sem ofensa. | =
mais5/1 desco | Certo: misturar as contas é abuso. | O sócio paga escola, viagem e mercado com o cartão da empresa. O credor da empresa pede ao juiz que alcance os bens dele.
mais5/2 ausen | Certo: são dez anos depois da abertura da provisória. | =
mais5/3 emanc | Errado: o casamento emancipa. | =
mais5/4 relat,incap | Errado: é relativamente incapaz. | =
`);
  W("CEP.obr", `
~solid | Solidariedade | não se presume; vem da lei ou do contrato | 3 devem 300: 100 cada
~cess | Cessão de crédito | dispensa concordância do devedor, mas exige aviso | loja vende o carnê
~arras | Sinal (arras) | quem deu e desistiu perde; quem recebeu e desistiu devolve em dobro | recebeu 5, paga 10
~certa | Coisa certa perdida | sem culpa, acaba a obrigação; com culpa, paga valor e prejuízos | raio queima o carro
~incer | Coisa incerta | gênero não se perde; compra-se outro igual | dez sacas de café
~novac | Novação | dívida nova extingue a antiga | 10 vira 8 em 12 vezes
~subro | Quem paga por outro | interessado, como o fiador, fica no lugar do credor; o não interessado que paga em nome do devedor, não | pai paga pelo filho
~compe | Compensação | dívidas recíprocas e vencidas se cortam | 100 − 60 = 40
~multa | Multa do contrato | cobra-se sem provar prejuízo | R$ 500 por atraso
~mora | Mora e inadimplemento | mora: atrasou, mas ainda serve. Absoluto: não serve mais | vestido depois do casamento
aut8/1 solid | Errado: sem lei ou acordo, cada um deve só a sua parte. | Três amigos devem R$ 300. O credor cobra R$ 100 de cada um. Só cobraria os 300 de um deles se o contrato dissesse “solidários”.
aut8/2 cess | Certo: o aviso serve para ele saber a quem pagar. | A loja vende o carnê de Ana ao banco e não avisa. Ana paga à loja, e está quitada. Depois do aviso, teria de pagar ao banco.
aut8/3 arras | Errado: devolve em dobro. | Rui recebeu R$ 5 mil de sinal pelo carro e desistiu de vender. Devolve R$ 10 mil. Se o comprador desistisse, perderia os R$ 5 mil.
aut8/4 certa | Certo: ninguém teve culpa, e o preço é devolvido. | João vendeu o carro e ia entregar amanhã. Um raio o queima. João devolve o que recebeu, e o comprador não deve nada.
aut8/5 incer | Errado: café é gênero; ele consegue outro. | João deve dez sacas de café, sem dizer quais. O galpão pega fogo. Ele compra dez sacas de outro produtor e entrega.
aut8/6 novac | Certo: a dívida nova toma o lugar da antiga. | =
sefazce2021j/87 subro | Errado: quem paga em nome do devedor, sem interesse, não vira credor. | =
mais7/1 compe | Certo: as dívidas se cortam até 60. | Ana deve 100 a Beto, e Beto deve 60 a Ana. Em vez de dois pagamentos, Ana paga a diferença, 40, e os dois ficam quites.
mais7/2 multa | Errado: a multa vale sem prova de prejuízo. | =
mais7/3 mora | Errado: se não serve mais, é inadimplemento absoluto. | =
`);
  W("CEP.soc", `
~integ | Capital da limitada | todos respondem pelo que falta pagar; tudo pago, ninguém responde com bens próprios | faltam 20 de João
~servi | Sócio de serviço | proibido na limitada; permitido na sociedade simples | cozinheiro
~tipos | Simples e empresária | cooperativa é sempre simples; S.A. é sempre empresária; profissão intelectual, em regra, simples | cooperativa de leite
~reorg | Fusão e incorporação | fusão: A e B viram C. Incorporação: A absorve B e continua | dois bancos
~quor | Quórum | mudar o contrato exige mais da metade do capital | quem tem 51%
~bens | Bem no capital | sócios respondem 5 anos pela avaliação | carro de 80 que valia 50
~capit | Mudar o capital | aumenta só depois de pago; reduz por perda ou excesso | 500 para 300 mil
~retir | Sair da limitada | por prazo indeterminado, basta aviso de 60 dias | 1º/3 a 30/4
~remis | Sócio que não paga | os outros escolhem: indenização, exclusão ou redução da quota | prometeu 50 e pagou 20
~reuni | Reunião | dispensada se todos decidirem por escrito | quatro assinam
~unip | Limitada de um sócio | existe desde 2019 | médica sozinha
~quota | Vender quota a estranho | impedida por quem tem mais de 1/4 do capital | 30% dizem não
~saida | Responsabilidade de quem sai | dois anos, contados da averbação | março de 2026 a março de 2028
~comum | Sociedade sem registro | sócios respondem com bens próprios | dois amigos e R$ 20 mil
~tresp | Venda da loja | vendedor responde junto por 1 ano e não concorre por 5 | padaria
aut9/1 integ | Certo: enquanto falta capital, todos garantem. | João prometeu R$ 20 mil e não pôs. O credor pode cobrar os 20 mil de Maria, que já pagou a parte dela. Depois, ela cobra João.
aut9/2 servi | Errado: a lei proíbe entrar na limitada só com trabalho. | O programador quer 10% da empresa em troca de programar. Não pode. Ou ele entra com dinheiro ou bens, ou é contratado.
aut9/3 tipos | Errado: a lei diz que cooperativa é sempre simples. | A cooperativa de leite tem 5 mil associados e fábrica própria. Mesmo enorme, continua sendo sociedade simples.
aut9/4 tresp | Certo: ele garante junto com o comprador durante um ano. | Pedro vendeu a padaria em março de 2027, com R$ 30 mil de dívidas nos livros. Até março de 2028, o fornecedor pode cobrar dele ou do novo dono.
aut9/5 reorg | Errado: isso é fusão; na incorporação, uma delas continua. | A empresa A absorve a B. Só a A permanece e assume as dívidas da B. Se as duas virassem uma empresa C, seria fusão.
aut9/6 quor | Certo: desde 2022, basta mais da metade. | Ana tem 51% do capital e quer mudar o endereço da sede. Os outros dois sócios são contra. Ana, sozinha, aprova a mudança.
seec2020/47 bens | Errado: o prazo é de cinco anos. | =
seec2020/48 capit | Certo: primeiro se paga o que foi prometido. | =
seec2020/49 capit | Certo: são os dois casos do Código Civil. | =
sefazce2021/114 retir | Certo: ninguém é obrigado a ficar sócio para sempre. | =
sefazce2021j/132 remis | Certo: depois do aviso, a maioria escolhe o caminho. | =
sefazce2021j/133 servi | Errado: precisa ser dinheiro ou bem com valor. | =
sefazce2021j/134 reuni | Certo: se todos já concordaram no papel, a reunião é inútil. | =
mais3/1 unip | Errado: pode ter um sócio só. | =
mais3/2 quota | Certo: a oposição de mais de 25% impede a venda. | =
mais3/3 saida | Errado: responde ainda por dois anos depois da averbação. | =
mais3/4 comum | Certo: sem registro, não há proteção dos bens pessoais. | =
mais3/5 tipos | Certo: exercer medicina, sozinho, não é empresa. | =
mais3/6 reorg | Errado: isso é incorporação; na fusão, nasce uma nova. | =
mais3/7 tresp | Certo: a proibição vale mesmo sem estar no contrato. | =
mais3/8 quor | Certo: mais da metade do capital. | A limitada tem Ana com 55% e Beto, administrador, com 45%. Ana, sozinha, pode tirar Beto da administração.
`);
})();
