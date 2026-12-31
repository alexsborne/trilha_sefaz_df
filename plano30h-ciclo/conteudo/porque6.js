/* Resposta direta, conceitos e exemplo de cada questão de Auditoria, parte 2. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("AUD.evid", `
~quant | Suficiência | é a quantidade de evidência | 60 cópias
~quali | Apropriação | é a qualidade: relevante e confiável; quantidade não conserta prova ruim | carta do banco
~conf | O que é mais confiável | fonte externa, obtida direto, por escrito e original | carta do banco vale mais que extrato entregue pela empresa
~relv | Evidência relevante | é a ligada ao que se quer provar; para achar dívida omitida, olhe fora do registro | fatura de dezembro paga em janeiro
~repr | Representação formal | carta da administração; necessária, mas não basta. Recusá-la leva à abstenção | “não há processos”
~docum | Documentação | um auditor experiente, de fora, deve entender tudo só pela leitura | “ok” sozinho não serve
~arqui | Arquivo final | montado em até 60 dias; depois, nada sai por pelo menos 5 anos do relatório | relatório de 10/3: até 9/5
~espe | Especialista | ajuda, mas a responsabilidade pela opinião é só do auditor | geólogo mede a mina
~cposi | Confirmação positiva | se ninguém responde, é preciso outro teste | ver se o cliente pagou em janeiro
~perg | Só perguntar não basta | a resposta precisa de confirmação por outro procedimento | procurar o visto em 25 notas
~propr | Dono dos papéis | é o auditor, que deve guardar sigilo | a empresa pede cópia, e ele decide
aut5/1 quant,quali | Errado: quantidade é suficiência; apropriada quer dizer de qualidade. | O auditor tem 60 cópias sem assinatura: há quantidade e falta qualidade. Uma única carta do banco teria mais valor.
aut5/2 quali,quant | Errado: repetir prova fraca repete a fraqueza. | =
aut5/3 conf | Certo: o extrato passou pela mão da empresa e pode ter sido alterado. | =
aut5/4 relv | Errado: olhar o que está registrado não mostra o que falta. | O livro traz dez contas a pagar, todas certas. A conta de luz de dezembro, paga em 10 de janeiro, não está lá. Só se descobre olhando os pagamentos.
aut5/5 repr | Errado: a carta vem da interessada e não dispensa o teste. | =
aut5/6 docum | Certo: a leitura dos papéis deve bastar a outro auditor experiente. | =
aut5/7 arqui | Errado: montado o arquivo, nada pode ser retirado antes do prazo. | =
aut5/8 espe | Errado: a opinião é uma só, e é do auditor. | =
aut5/9 cposi | Certo: o silêncio não prova nada, então se busca outra evidência. | =
mais2/1 perg | Certo: a palavra da empresa precisa ser conferida. | =
mais2/2 conf | Certo: são as regras gerais de confiabilidade. | =
mais2/3 cposi | Certo: sem resposta, é preciso outro caminho. | =
mais2/4 repr | Errado: sem a carta, o auditor deve abster-se de opinar. | A diretora se recusa a assinar que entregou todos os registros. O auditor não tem como confiar no conjunto e se abstém.
mais2/5 espe | Certo: usar especialista não divide a responsabilidade. | O geólogo mede a reserva em R$ 10 milhões. O auditor avalia se ele é competente e independente. Se o número estiver errado, quem responde pela opinião é o auditor.
mais2/6 propr | Errado: os papéis são do auditor. | A empresa quer os papéis para defender-se numa ação. O auditor pode entregar cópia de partes, se quiser. Os originais são dele.
mais2/7 relv | Certo: parte-se da entrega para achar o que não foi lançado. | =
mais2/8 arqui | Certo: 60 dias para montar e pelo menos 5 anos para guardar. | =
`);
  W("AUD.fraude", `
~resp | Quem previne a fraude | principalmente a administração e a governança; o auditor busca segurança razoável | diretoria separa funções
~inte | Intenção | é o que separa fraude de erro, qualquer que seja o valor | esconder R$ 500 é fraude; esquecer R$ 1 milhão é erro
~trian | Triângulo da fraude | pressão, oportunidade e racionalização | dívida, falta de conferência, “só peguei emprestado”
~burla | Burla de controles pela chefia | risco presente em toda empresa e sempre significativo; pede três testes: lançamentos, estimativas e operações incomuns | lançamento às 23h de 31/12
~recei | Presunção na receita | presume-se que há risco de fraude, e não que houve fraude; pode ser afastada com justificativa | vendas em 31/12 sem entrega
~cetf | Ceticismo | não presume culpa nem honestidade; confere | contrato sem assinatura
~avisa | A quem avisar | a um nível acima do suspeito, e logo | presidente suspeito: conselho de administração
~crime | Quem declara crime | a Justiça; o auditor avalia o efeito no balanço e na opinião | ressalva ou opinião adversa
~infra | Informação contábil fraudulenta | mudar números para enganar quem lê | antecipar receita para bater meta
~desv | Apropriação indevida | desviar bens da empresa | levar 10 caixas do estoque
~sinal | Sinal de alerta | pede investigação, mas não prova | R$ 50.000,00 em conta parada
~impre | Imprevisibilidade | mudar teste, data ou local, para o fraudador não se preparar | contagem surpresa na filial
~difdt | Fraude é mais difícil de achar | há disfarce, combinação e documento falso, sobretudo vinda da chefia | comprador e fornecedor combinados
~r2 | Nova versão da norma | a NBC TA 240 (R2) vale para períodos iniciados desde 1º/1/2027 | exercício de 2026: versão anterior
aut5/1 resp | Errado: a responsabilidade principal é da administração e da governança. | O caixa recebe, registra e confere sozinho, e some com R$ 3 mil. Quem deixou a brecha foi a administração, e não o auditor.
aut5/2 inte | Errado: o que separa é a intenção, e não o tamanho. | A digitadora põe um zero a mais e o erro é de R$ 10 milhões. É erro. O chefe esconde R$ 500 de propósito. É fraude.
aut5/3 trian | Certo: a falta de separação é a brecha, ou seja, a oportunidade. | =
aut5/4 burla | Errado: esse risco existe em qualquer empresa e não se afasta. | =
aut5/5 burla,difdt | Certo: quem manda pode mudar registros e afastar controles. | =
aut5/6 cetf | Errado: ele questiona e confere, sem presumir desonestidade. | =
aut5/7 avisa | Certo: avisa-se quem fiscaliza a administração, e sem demora. | O suspeito é o diretor financeiro. O auditor não fala só com ele: leva o caso logo ao conselho de administração.
aut5/8 crime | Errado: dizer que houve crime cabe à Justiça. | O auditor acha R$ 2 milhões de vendas inventadas, e a empresa não corrige. Ele escreve que a receita está errada e modifica a opinião. Não escreve “crime”.
aut5/9 infra,desv | Certo: ninguém levou bens; mudou-se o número para enganar. | =
seec2020/87 inte | Errado: se foi intencional, é fraude, qualquer que seja o valor. | =
seec2020/89 resp | Errado: a responsabilidade principal é da governança e da administração. | =
seec2020/90 sinal | Errado: é só um sinal, que pede investigação. | =
seec2020/91 impre | Certo: quem frauda conhece a rotina, e a surpresa atrapalha. | =
mais3/1 recei | Errado: presume-se o risco de fraude, e não que ela aconteceu. | O auditor trata a receita como área arriscada e examina as vendas de 31/12. Não afirma que houve fraude: ele vai procurar.
mais3/2 trian | Errado: os três lados são pressão, oportunidade e racionalização. | =
mais3/3 burla | Certo: lançamento manual de última hora é o caminho clássico da chefia. | O auditor filtra lançamentos feitos à noite, por diretores e sem histórico. Acha um de R$ 300 mil às 23h de 31/12 e pede o documento.
mais3/4 desv,infra | Errado: levar bens é apropriação indevida. | =
mais3/5 avisa | Certo: comunica-se a quem está acima do suspeito. | A suspeita é sobre o presidente. O auditor procura o conselho de administração, que tem poder para fiscalizá-lo.
mais3/6 difdt | Certo: o fraudador esconde; quem erra não esconde. | =
mais3/7 r2 | Errado: ela só vale para períodos iniciados a partir de 2027. | A auditoria do balanço de 31/12/2026 usa a norma antiga, mesmo feita em março de 2027. A do balanço de 2027 usa a nova.
`);
  W("AUD.areas", `
~integr | Integridade | falta algo no livro? Parte-se do documento para o registro | nota 1.234 emitida e não lançada
~exis | Existência | o registrado é real? Parte-se do registro para o documento | venda de R$ 20 mil sem canhoto
~caixa | Contagem do caixa | de surpresa, com o responsável presente e todos os fundos ao mesmo tempo | evita cobrir a falta com outro cofre
~ajust | Evento que ajusta | prova situação que já existia na data do balanço | cliente insolvente em dezembro
~nova | Evento que não ajusta | é fato novo; só se divulga, se relevante | incêndio de janeiro
~posp | Pagamentos posteriores | revelam dívidas do ano anterior não registradas | advogado de novembro pago em janeiro
~direc | Direção do teste | ativo e despesa: testa-se exagero. Passivo e receita: testa-se falta | dever 100 e mostrar 60
~carban | Carta ao banco | revela saldos, empréstimos e garantias | empréstimo de R$ 1 milhão escondido
~contin | Continuidade | dúvida bem divulgada: opinião limpa com seção própria; mal divulgada: opinião modificada | dívida vence em junho
~retro | Voltar à data do balanço | saldo de 31/12 = contado + saídas − entradas | 500 + 80 − 30 = 550
~fanta | Funcionário fantasma | compara-se a folha com cadastro, banco e presença; refazer a conta não basta | 101 nomes e 100 pessoas
~cmv | Efeito do estoque final | maior estoque final diminui o custo e aumenta o lucro, sem mexer na receita | mais R$ 10 mil de estoque: mais R$ 10 mil de lucro
~estq | Testes de estoque | observar a contagem, confirmar o que está com terceiros e comparar com o livro | 500 no sistema e 470 contadas
~partd | Partida dobrada | omitir um lançamento reduz os dois lados | venda omitida: receita e caixa menores
~alter | Sem resposta do cliente | faz-se outro teste, porque silêncio não prova | recebimento em janeiro
~adv | Carta aos advogados | mostra processos e chances: provável, provisão; possível, nota | ação de R$ 200 mil provável
aut6/1 integr,exis | Errado: para achar o que falta no livro, parte-se das notas. | =
aut6/2 caixa | Certo: contar tudo junto impede levar dinheiro de um cofre para outro. | =
aut6/3 ajust,nova | Errado: em dezembro o cliente já não podia pagar, então se ajusta. | O cliente devia R$ 80 mil e já estava insolvente em dezembro. A falência em janeiro só confirmou. A perda entra no balanço de dezembro.
aut6/4 posp | Certo: quem paga em janeiro pode dever desde dezembro. | O advogado trabalhou em novembro e recebeu R$ 12 mil em 15 de janeiro. Se o balanço não mostra essa dívida, ela foi omitida.
aut6/5 direc | Errado: o risco no passivo é mostrar dívida a menos. | A empresa deve R$ 100 mil e mostra R$ 60 mil, para parecer melhor ao banco. O auditor procura os R$ 40 mil que faltam.
aut6/6 carban | Certo: a resposta vai direto ao auditor e traz tudo o que há no banco. | =
aut6/7 contin | Errado: se a empresa explicou bem, a opinião continua limpa. | A nota conta que a dívida de R$ 5 milhões vence em junho e não há acordo. A opinião é limpa, com uma seção chamando atenção para isso.
aut6/8 retro | Certo: é preciso desfazer as entradas e saídas dos dez dias. | =
aut6/9 fanta | Errado: o fantasma pode ter a conta da folha perfeita. | A folha tem 101 nomes, e só 100 pessoas trabalham ali. Os descontos do 101º estão corretos. Só o confronto com a presença revela a fraude.
seec2020/86 direc | Errado: está invertido; em ativo e despesa se procura exagero. | =
sefazce2021/86 cmv | Errado: o que muda é o custo, e não a receita. | =
sefazce2021/89 estq | Certo: os três são testes próprios de estoque. | =
sefazce2021/90 partd | Errado: sem o lançamento, receita e caixa ficam menores juntos. | =
mais4/1 exis | Certo: do livro para o documento testa se a venda é real. | O livro mostra venda de R$ 20 mil em 30/12. O auditor pede a nota e o canhoto. Se não existem, a venda pode ser inventada.
mais4/2 alter | Errado: silêncio não confirma saldo. | =
mais4/3 adv | Certo: o advogado informa processos que a empresa pode ter esquecido. | =
mais4/4 nova,ajust | Certo: o fato é novo; muda a nota, e não os números. | A fábrica existia em 31 de dezembro e queimou em 15 de janeiro. O balanço continua com ela. A nota explicativa conta a perda.
mais4/5 posp,integr | Errado: o que foi omitido não está no registro. | A lista de fornecedores está toda certa. A conta de luz de dezembro, de R$ 80 mil, paga em janeiro, não aparece nela. Só o pagamento a revela.
mais4/6 estq | Certo: ele observa, examina e faz contagens de teste. | A empresa conta, e o auditor acompanha. Ele vê 30 caixas vencidas, de R$ 100 cada. São R$ 3 mil de possível perda.
mais4/7 caixa | Errado: avisado, o responsável cobre a falta. | Faltam R$ 2 mil no caixa. Se souber o dia da contagem, o responsável pede dinheiro emprestado e devolve depois.
`);
  W("AUD.intind", `
~vinc | Vínculo do auditor interno | é empregado, tem menos independência que o externo, mas precisa de autonomia | conclui sem pressão do diretor
~extob | Objetivo da externa | aumentar a confiança de quem lê o balanço, por meio de uma opinião | banco empresta com base nela
~intob | Objetivo da interna | melhorar controles, riscos e gestão, para a administração | recomendações ao diretor
~volu | Volume de testes | é maior na interna, que trabalha o ano todo | 5.000 pagamentos contra 80
~resex | Responsabilidade do externo | é só dele, mesmo quando usa o trabalho da interna, que não é citada | errou a contagem: falha dele
~julg | Quanto usar da interna | mais em tarefas objetivas, menos onde há julgamento | contar caixas sim; estimar perda não
~topo | Ligação com o topo | responder ao conselho aumenta a objetividade | não ao diretor de compras
~exec | Não executar | quem aprova pagamentos não pode depois auditá-los | testa 50 pagamentos aprovados pelo gerente
aut6/1 vinc | Errado: ele precisa de autonomia técnica, mesmo sendo empregado. | O auditor aponta falha do diretor. Se pudesse ser punido por isso, esconderia o próximo erro. Por isso responde ao conselho.
aut6/2 extob | Certo: é a definição da norma. | O banco não viu a empresa funcionar. Lê o balanço de R$ 10 milhões, com opinião limpa, e empresta com mais confiança.
aut6/3 volu | Errado: a interna testa mais, porque trabalha o ano inteiro. | A interna examina 5.000 pagamentos ao longo do ano. A externa vem em janeiro e examina uma amostra de 80.
aut6/4 resex | Errado: não divide nem cita; responde sozinho. | O externo usa a contagem de estoque da interna. Havia erro de R$ 60 mil e ele não reviu. A falha na opinião é dele.
aut6/5 julg | Certo: onde há muito julgamento, a independência pesa mais. | Contar 300 caixas a interna pode fazer. Decidir se a empresa vai perder um processo de R$ 1 milhão, o próprio externo avalia.
aut6/6 topo | Certo: quem audita não deve depender de quem é auditado. | A auditoria interna examina compras. Se respondesse ao diretor de compras, ele poderia barrar o relatório. Respondendo ao conselho, não.
aut6/7 exec | Errado: aprovar é executar, e depois ele auditaria a si mesmo. | Se o auditor aprova os 50 pagamentos do mês, quem confere a aprovação? O certo é o gerente aprovar e o auditor testar.
mais8/1 intob,extob | Certo: uma recomenda para dentro, a outra opina para fora. | =
mais8/2 resex | Errado: a responsabilidade é toda do auditor independente. | =
mais8/3 vinc | Errado: o interno costuma ser empregado; só o externo não pode ter vínculo. | O interno recebe salário da empresa e tem crachá. O externo é contratado para opinar e não pode ser sócio nem parente do dono.
`);
  W("AUD.efd", `
~danfe | DANFE | é só a representação impressa; o documento é o arquivo da NF-e | papel bonito com chave inexistente
~autz | Autorização da NF-e | confere forma, cadastro e assinatura, e não o conteúdo | nota com 12% em vez de 20% é autorizada
~cance | Cancelamento | em até 24 horas e antes de a mercadoria circular | autorizada às 10h, cancelada às 15h
~cce | Carta de correção | não serve para valor, alíquota, quantidade, datas nem troca de destinatário | corrige o nome da transportadora
~efd | EFD no DF | arquivo digital de ICMS e ISS, no leiaute oficial, enviado ao ambiente nacional do SPED | Decreto 39.789/2019
~bloco | Blocos da EFD | B: ISS. C: mercadorias. D: transporte e comunicação. E: apuração. H: inventário | oficina: peça no C, mão de obra no B
~conta | Conta do estoque | inicial + compras − vendas com nota = o que deveria haver; o que falta indica venda sem nota | deveria ter 200, há 120: faltam 80
~nfce | NF-e para empresa | venda a quem tem CNPJ pede NF-e, e não NFC-e | mercado que vende ao escritório
~caixc | Saldo credor de caixa | caixa não fica negativo; presume-se receita omitida, mas cabe prova em contrário | tinha R$ 10 mil e pagou R$ 15 mil
~espo | Correção espontânea | no DF, corrigir a escrituração antes da ação do fisco afasta a multa | corrige em maio; o fisco chega em junho
~retif | Retificação da EFD | livre até o fim do terceiro mês seguinte ao da apuração | janeiro: até 30 de abril
~inid | Documento inidôneo | nota com dado falso não vale para o fisco, mesmo autorizada | vendeu por R$ 5 mil e emitiu por R$ 1 mil
aut6/1 danfe | Errado: o DANFE só representa a nota; o crédito depende do arquivo autorizado. | =
aut6/2 autz | Errado: a autorização não confere valor nem alíquota. | A loja emite nota de R$ 1.000 com 12%, quando era 20%. O sistema autoriza. Meses depois, o fisco cobra os R$ 80 que faltaram.
aut6/3 cance | Certo: exige prazo e mercadoria parada. | A nota saiu às 10h, e o cliente desistiu às 15h, com a caixa ainda na loja: cancela. Se o caminhão já tivesse partido, não.
aut6/4 cce | Errado: a carta não corrige nada que mude o imposto. | A nota destacou 12% sobre R$ 1.000, e o certo era 20%. Emite-se nota complementar de R$ 80. A carta de correção não serve.
aut6/5 efd,bloco | Certo: o DF cobra os dois impostos e usa um só arquivo. | A oficina trocou uma peça de R$ 200 e cobrou R$ 150 de serviço. A peça vai no bloco C e o serviço, no bloco B.
aut6/6 conta | Certo: deveriam restar 200 e só há 120; faltam 80. | Deveria haver 100 + 500 − 400 = 200. Contaram-se 120. As 80 que faltam, a R$ 50, indicam R$ 4 mil de venda sem nota.
aut6/7 bloco | Errado: a apuração fica no bloco E. | O bloco C lista cada nota de mercadoria. O bloco E pega os totais e calcula quanto pagar de ICMS no mês.
aut6/8 nfce | Certo: desde maio de 2026, comprador com CNPJ recebe NF-e. | O escritório compra R$ 300 de papel no mercado: NF-e. O morador compra pão com CPF na nota: NFC-e.
aut6/9 caixc | Certo: ninguém paga com dinheiro que não tem, então entrou valor não registrado. | =
seec2020/95 espo | Errado: não é desconto; a penalidade é afastada. | =
seec2020/96 efd | Certo: o arquivo vai ao ambiente nacional, administrado pela Receita Federal. | =
seec2020/97 efd | Errado: o formato é fixo, e o programa recusa o que estiver fora. | =
mais4/1 conta | Certo: deveriam restar 70 e há 50; faltam 20. | =
mais4/2 cance | Errado: se a mercadoria circulou, não se cancela mais. | O caminhão saiu às 10h. Às 11h, o cliente desiste. Não há cancelamento: a mercadoria volta com nota de devolução.
mais4/3 cce | Certo: esse dado não mexe no imposto. | =
mais4/4 retif | Errado: o prazo livre vai até o fim do terceiro mês seguinte. | =
mais4/5 bloco | Certo: B é o bloco do ISS. | A oficina emite nota de serviço de R$ 150: bloco B. A nota da peça de R$ 200 vai no bloco C.
mais4/6 inid,autz | Certo: a autorização não garante que o conteúdo seja verdadeiro. | =
mais4/7 caixc | Errado: a presunção aceita prova em contrário. | O caixa fechou negativo em R$ 5 mil. A empresa mostra o depósito de um empréstimo que esqueceu de lançar. A presunção cai.
`);
  W("AUD.gov", `
~efica | Eficácia | cumprir a meta | vacinar 100 de 100
~efeti | Efetividade | causar o impacto esperado | a doença diminuiu
~econo | Economicidade | gastar menos no recurso, com a mesma qualidade | caneta de R$ 1 em vez de R$ 2
~efici | Eficiência | produzir mais com o mesmo recurso | 50 consultas por médico em vez de 30
~tcont | Tribunal de Contas | aprecia as contas do governador, com parecer, e julga as dos demais gestores | diretor de hospital é julgado
~monit | Monitoramento | verifica se a decisão anterior foi cumprida | mandou cotar três; volta para ver
~inspe | Inspeção | supre omissões e apura denúncias | denúncia de compra cara
~achad | Achado | é a diferença entre critério e condição, com causa e efeito | prazo de 30 dias e demora de 90
~conform | Auditoria de conformidade | compara com a lei | houve edital?
~opera | Auditoria operacional | avalia o resultado | a compra resolveu o problema?
~titul | Débito e multa | a decisão do tribunal vale como título executivo, cobrado pela procuradoria do ente | R$ 100 mil do gestor
~nbasp | Normas do setor público | as NBASP seguem as internacionais da INTOSAI, que reúne os tribunais de contas | tribunal que audita obra
~tce | Tomada de contas especial | apura dano, responsável e valor; é exceção, depois de tentar resolver na própria repartição | convênio sem prestação de contas
aut7/1 efica,efeti | Errado: está invertido; cumpriu a meta (eficaz) e não teve impacto (não efetivo). | O programa queria vacinar 100 crianças e vacinou 100: eficaz. Os casos da doença continuaram iguais: não foi efetivo.
aut7/2 tcont | Certo: do governador, só parecer; dos outros, julgamento. | O tribunal envia à Câmara Legislativa um parecer sobre as contas do governador. As contas do diretor do hospital, ele mesmo julga.
aut7/3 monit,inspe | Errado: essa é a finalidade da inspeção. | Em 2026, o tribunal mandou cotar três preços. Em 2027, volta para ver se cumpriram: monitoramento. Uma denúncia de fraude pediria inspeção.
aut7/4 achad | Certo: é a distância entre o que deveria ser e o que é. | A lei manda responder em 30 dias (critério). O órgão leva 90 (condição). A diferença é o achado.
aut7/5 conform,opera | Errado: comparar com a lei é auditoria de conformidade. | A escola comprou 100 computadores. Houve edital e pesquisa de preço? Conformidade. Os alunos os usam? Operacional.
aut7/6 titul | Certo: a Constituição dá essa força à decisão. | O tribunal condena a gestora a devolver R$ 100 mil. A procuradoria já pode executar, sem discutir tudo de novo num processo.
mais8/1 nbasp | Certo: elas acompanham as normas internacionais dos tribunais de contas. | O Tribunal de Contas do DF audita uma obra pelas NBASP. A firma que audita uma loja usa as NBC TA.
mais8/2 tce | Errado: ela só é aberta quando há indício de dano e a via comum falhou. | A entidade recebeu R$ 50 mil e não prestou contas. Cobraram, e ela não respondeu. Aí se abre a tomada de contas especial.
mais8/3 econo,efici | Certo: mesmo material e qualidade por preço menor é economicidade. | A secretaria pagava R$ 2 por caneta e passou a pagar R$ 1, pela mesma marca. Em 10 mil canetas, poupou R$ 10 mil.
mais8/4 achad | Errado: a regra é o critério; causa é o motivo da falha. | =
`);
})();
