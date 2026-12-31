/* Itens autorais do QC 30h (7), prefixo qc2: Matemática e Lógica, Tecnologia, Contabilidade Geral e de Custos, Tributário e Português. Formato em qc4.js. */
window.SEFAZ.itensTxt("qc2", `
# MAT.conj
C | inclexc | Em uma turma de 40 servidores, 25 estudam inglês, 18 estudam espanhol e 8 estudam os dois idiomas. Nessa situação, 5 servidores não estudam nenhum dos dois. | 1) União = inglês + espanhol − <b>os dois</b>. 2) 25 + 18 − 8 = <b>35</b>. 3) Fora: 40 − 35 = <b>5</b>. 4) Tira-se o 8 porque ele foi contado duas vezes. | só inglês 17, só espanhol 10, os dois 8: soma 35. | somar 25 + 18 = 43 e estranhar passar de 40. | Quem está em duas listas de convidados come um jantar só. | Soma os grupos, tira o repetido.
~ União | Quem está em pelo menos um dos conjuntos. | 35 servidores.
~ Interseção | Quem está nos dois ao mesmo tempo. | 8 servidores.
E | difer | Se A = {1, 2, 3, 4} e B = {3, 4, 5}, então A − B = {1, 2, 5}. | 1) <b>A − B</b>: o que está em A e <b>não</b> está em B. 2) Tire 3 e 4 de A. 3) Sobra <b>{1, 2}</b>. 4) O 5 é de B, então não entra. | B − A = {5}. | trazer elemento que só existe em B. | Minha lista de compras menos o que você já comprou: só itens da minha lista. | A − B sai de dentro de A.
~ Diferença de conjuntos | Elementos do primeiro que não estão no segundo. | {1, 2}.
~ Conjunto | Grupo de elementos. | {3, 4, 5}.
E | subcon | O conjunto {a, b, c} tem 6 subconjuntos. | 1) Total de subconjuntos = <b>2 elevado ao número de elementos</b>. 2) 2³ = <b>8</b>. 3) São eles: vazio; a; b; c; ab; ac; bc; abc. 4) O <b>vazio</b> e o <b>próprio conjunto</b> contam. | sem o vazio e o próprio, ficam 6: daí o erro. | esquecer o vazio e o conjunto inteiro. | Cada ingrediente: põe ou não põe na pizza. Três ingredientes, oito pizzas. | 2 elevado a n.
~ Subconjunto | Conjunto formado só por elementos do outro. | {a, c}.
~ Conjunto vazio | Conjunto sem elementos. | ∅.
C | trescon | Em uma pesquisa com 100 pessoas, 50 usam o aplicativo A, 40 usam o B, 30 usam o C, 15 usam A e B, 10 usam A e C, 8 usam B e C e 5 usam os três. Portanto, 8 pessoas não usam nenhum. | 1) Some os três: 50 + 40 + 30 = 120. 2) Tire os pares: 15 + 10 + 8 = 33. Fica 87. 3) Devolva os que usam os três: 87 + 5 = <b>92</b>. 4) Fora: 100 − 92 = <b>8</b>. | sem devolver o 5, daria 13. | esquecer de somar de volta a interseção dos três. | Quem foi tirado três vezes precisa voltar uma. | Soma, tira pares, devolve o trio.
~ Princípio da inclusão e exclusão | Soma os grupos e corrige o que foi contado a mais. | 120 − 33 + 5.
~ Diagrama de Venn | Círculos que mostram os conjuntos. | Três círculos cruzados.
E | negtodo | A negação de “todo auditor é organizado” é “nenhum auditor é organizado”. | 1) Para negar <b>“todo”</b>, basta <b>um</b> que falhe. 2) Negação: “<b>algum</b> auditor <b>não</b> é organizado”. 3) “Nenhum é” vai longe demais. 4) Em símbolos: a negação de ∀x P(x) é ∃x não P(x). | um auditor desorganizado já derruba a frase. | passar de “todo” para “nenhum”. | Para provar que nem todo pão está fresco, basta um pão duro. | Todo nega com algum não.
~ Quantificador universal | Símbolo ∀: “para todo”. | Todo auditor.
~ Quantificador existencial | Símbolo ∃: “existe algum”. | Algum auditor.
C | quantord | Considerando números inteiros, a proposição “para todo x, existe y tal que x + y = 0” é verdadeira. | 1) A cada x, procure um y. 2) y = <b>−x</b> sempre serve. 3) O y pode <b>mudar</b> conforme o x. 4) Se a ordem fosse “existe y para todo x”, o mesmo y teria de servir a todos: <b>falso</b>. | x = 7: y = −7. x = −2: y = 2. | trocar a ordem dos quantificadores. | Toda pessoa tem uma mãe; não existe uma mãe de todas. | A ordem de ∀ e ∃ muda tudo.
~ Lógica de primeira ordem | Lógica com variáveis, predicados e quantificadores. | ∀x ∃y (x + y = 0).
~ Predicado | Frase com variável, que vira verdadeira ou falsa quando se dá o valor. | “x é par”.
C | diagram | Se todo fiscal é servidor e algum servidor é músico, não se pode concluir que algum fiscal é músico. | 1) Desenhe o círculo dos <b>fiscais dentro</b> do dos servidores. 2) Os músicos tocam o círculo dos servidores em <b>algum</b> ponto. 3) Esse ponto pode ficar <b>fora</b> dos fiscais. 4) Se há um desenho possível em que a conclusão falha, ela <b>não vale</b>. | a única servidora música é professora. | aceitar a conclusão por parecer provável. | Alguém do prédio toca piano; não quer dizer que seja no seu andar. | Achou um desenho que falha? Não conclui.
~ Diagrama lógico | Desenho de círculos para testar a conclusão. | Fiscais dentro de servidores.
~ Argumento válido | A conclusão é obrigatória se as premissas forem verdadeiras. | Todo A é B, todo B é C: todo A é C.
E | matriz | Ana, Bia e Caio têm cargos diferentes: auditor, analista e técnico. Ana não é auditora nem técnica, e Caio não é auditor. Logo, Bia é técnica. | 1) Monte a tabela <b>pessoa × cargo</b>. 2) Ana: não auditora e não técnica: é <b>analista</b>. 3) Caio: não auditor e não analista (já é Ana): é <b>técnico</b>. 4) Sobra para Bia: <b>auditora</b>. | marcando um “sim”, risque a linha e a coluna. | parar antes de completar a tabela. | Se só sobrou uma cadeira, é a sua. | Tabela, risca e sobra.
~ Raciocínio matricial | Resolver cruzando linhas e colunas. | Pessoa × cargo.
~ Eliminação | Descartar o que não pode ser. | Caio não é analista.
C | sistema | Em uma repartição, 3 processos simples e 2 complexos levam 16 horas, e 1 simples e 2 complexos levam 12 horas. Assim, cada processo complexo leva 5 horas. | 1) Escreva: 3s + 2c = 16 e s + 2c = 12. 2) Subtraia: 2s = 4, logo <b>s = 2</b>. 3) Volte: 2 + 2c = 12, logo <b>c = 5</b>. 4) Confira: 3 × 2 + 2 × 5 = 16. | simples: 2 h; complexo: 5 h. | trocar os valores de s e c no fim. | Duas contas de lanchonete revelam o preço do café e do pão. | Subtrai para sumir uma letra.
~ Sistema de equações | Duas ou mais igualdades que valem juntas. | 3s + 2c = 16 e s + 2c = 12.
~ Incógnita | Valor a descobrir. | s e c.
# MAT.desc
C | curtose | Uma distribuição leptocúrtica é mais pontuda e tem caudas mais pesadas que a normal. | 1) <b>Curtose</b> mede o formato do pico e das <b>caudas</b>. 2) <b>Leptocúrtica</b>: mais concentrada no centro, caudas pesadas. 3) <b>Mesocúrtica</b>: como a normal. 4) <b>Platicúrtica</b>: mais <b>achatada</b>. | retornos da bolsa: muitos dias calmos e alguns extremos. | trocar lepto por plati. | Platô é plano: platicúrtica é achatada. | Lepto alta, meso normal, plati chata.
~ Curtose | Medida do pico e das caudas. | Comparada com a normal.
~ Cauda | Parte dos valores extremos. | Dias de queda forte.
E | assneg | Em uma distribuição com assimetria negativa, a média costuma ser maior que a mediana. | 1) <b>Negativa</b>: a cauda longa fica à <b>esquerda</b>, com valores baixos. 2) Eles <b>puxam a média</b> para baixo. 3) Ordem usual: <b>média menor que mediana, menor que moda</b>. 4) Na positiva, é o contrário. | notas 9, 9, 8, 8, 1: média 7, mediana 8. | decorar uma ordem só. | O amigo que só tem R$ 1 derruba a média da mesa. | A média vai para onde está a cauda.
~ Assimetria | Falta de equilíbrio entre os dois lados. | Cauda à esquerda.
~ Mediana | Valor do meio, com os dados em ordem. | 8.
C | histog | Em um histograma com classes de mesma largura, a altura de cada barra é proporcional à frequência da classe. | 1) <b>Histograma</b>: barras <b>encostadas</b> para dados em <b>classes</b>. 2) O que representa a frequência é a <b>área</b>. 3) Com larguras iguais, a área depende só da <b>altura</b>. 4) Com larguras diferentes, usa-se a <b>densidade</b>. | 0 a 10: 20 pessoas; 10 a 20: 40 pessoas: a segunda barra é o dobro. | dizer que vale para qualquer largura. | Caixas do mesmo tamanho: a mais alta guarda mais. | Área é frequência.
~ Histograma | Gráfico de barras encostadas para dados em faixas. | Idade dos candidatos.
~ Frequência | Quantas vezes algo aparece. | 40 pessoas.
# MAT.rendas
C | rendavar | O valor presente de uma renda variável, com parcelas de R$ 110 em 1 mês e de R$ 242 em 2 meses, à taxa de 10% ao mês, é igual a R$ 300. | 1) Traga <b>cada parcela</b> para hoje. 2) 110 ÷ 1,1 = <b>100</b>. 3) 242 ÷ 1,21 = <b>200</b>. 4) Soma: <b>R$ 300</b>. Como as parcelas são diferentes, não serve a fórmula da renda uniforme. | se fossem iguais, a fórmula pronta ajudaria. | somar 110 + 242 = 352 sem descontar. | Cada conta futura tem seu próprio desconto. | Parcela diferente: traz uma a uma.
~ Renda variável | Série com pagamentos de valores diferentes. | R$ 110 e R$ 242.
~ Valor presente | Quanto vale hoje um pagamento futuro. | 242 em dois meses valem 200.
# MAT.inv
C | cet | Em um empréstimo de R$ 1.000 com tarifa de R$ 50 descontada na entrega e pagamento único de R$ 1.045 após um mês, o custo efetivo é de 10% ao mês. | 1) O cliente <b>recebe</b> 1.000 − 50 = <b>950</b>. 2) <b>Paga</b> 1.045. 3) 1.045 ÷ 950 = <b>1,10</b>. 4) A taxa anunciada era 4,5%, mas o custo real é <b>10%</b>. | sem a tarifa: 1.045 ÷ 1.000 = 4,5%. | calcular sobre R$ 1.000. | O preço da viagem inclui a taxa de embarque. | Custo efetivo: sobre o que entrou no bolso.
~ Custo efetivo | Taxa que considera juros e todas as despesas. | 10% ao mês.
~ Taxa anunciada | Só os juros do contrato. | 4,5% ao mês.
# MAT.prob
E | probcond | Uma urna tem 3 bolas azuis e 2 verdes. Retirando duas sem repor, a chance de a segunda ser azul, sabendo que a primeira foi azul, é de 3/5. | 1) “<b>Sabendo que</b>” muda o espaço. 2) Saiu uma azul: restam <b>2 azuis em 4</b> bolas. 3) Chance: 2/4 = <b>1/2</b>. 4) Seria 3/5 se a bola <b>voltasse</b> à urna. | com reposição, os sorteios são independentes. | não atualizar a urna. | Tirou um bombom da caixa: agora há um a menos. | Sem repor, conte de novo.
~ Probabilidade condicional | Chance de algo depois de saber que outro fato ocorreu. | 1/2.
~ Eventos independentes | Um não muda a chance do outro. | Sorteio com reposição.
# MAT.amos
E | conglom | Na amostragem por conglomerados, sorteiam-se elementos dentro de todos os grupos. | 1) Isso é a <b>estratificada</b>. 2) Em <b>conglomerados</b>, sorteiam-se <b>alguns grupos</b> e estudam-se os elementos deles. 3) <b>Estrato</b>: parecido por dentro. <b>Conglomerado</b>: cada um é uma miniatura da população. 4) Conglomerado reduz custo de viagem. | sorteia 5 quadras de Ceilândia e visita todas as casas delas. | trocar as duas técnicas. | Provar um pedaço de cada bolo, ou escolher dois bolos e comer inteiros. | Conglomerado: sorteia o grupo.
~ Conglomerado | Grupo que imita a população inteira. | Uma quadra.
~ Estrato | Grupo de elementos parecidos. | Empresas grandes.
# TI.dw
C | etl | No ETL, os dados são extraídos das fontes, transformados para um padrão e depois carregados no data warehouse. | 1) <b>E</b>, extrair dos sistemas. 2) <b>T</b>, transformar: limpar, padronizar, tirar repetidos. 3) <b>L</b>, carregar no destino. 4) No <b>ELT</b>, carrega primeiro e transforma <b>dentro</b> do destino. | “M/F” em um sistema e “1/2” em outro viram o mesmo código. | inverter transformar e carregar. | Colher, lavar e guardar a verdura. | Extrai, transforma, carrega.
~ ETL | Do inglês extrair, transformar e carregar. | Notas fiscais de vários sistemas.
~ Data warehouse | Depósito de dados históricos para análise. | Dez anos de arrecadação.
E | olapoltp | Sistemas OLAP são próprios para registrar grande número de transações pequenas do dia a dia, como a emissão de notas. | 1) Isso é <b>OLTP</b>: transação. 2) <b>OLAP</b>: <b>análise</b> de muitos dados, por várias dimensões. 3) OLTP grava e atualiza; OLAP <b>consulta</b> e resume. 4) O resultado aparece em tabelas e painéis. | emitir nota: OLTP. Ver ICMS por setor e ano: OLAP. | trocar as siglas. | O caixa do mercado e o gerente olhando o mês. | OLTP opera, OLAP analisa.
~ OLAP | Processamento analítico: consultas em várias dimensões. | Arrecadação por ano e região.
~ OLTP | Processamento de transações do dia a dia. | Registro de uma venda.
C | drill | A operação de drill down leva a consulta de um nível resumido para um mais detalhado. | 1) <b>Drill down</b>: <b>desce</b> ao detalhe, de ano para mês. 2) <b>Roll up</b> ou drill up: <b>sobe</b> ao resumo. 3) <b>Slice</b>: corta uma fatia, fixando um valor. 4) <b>Dice</b>: corta por várias dimensões. | ICMS de 2026, depois por mês, depois por dia. | trocar down por up. | Aproximar o mapa até ver a rua. | Down detalha, up resume.
~ Cubo de dados | Dados organizados em várias dimensões. | Tempo, setor e região.
~ Dimensão | Ângulo de análise. | Tempo.
E | bi | Business intelligence é um programa específico que substitui o banco de dados da organização. | 1) <b>BI</b> é um <b>conjunto</b> de processos, técnicas e ferramentas. 2) Transforma dados em <b>informação para decidir</b>. 3) <b>Usa</b> bancos e data warehouse, não os troca. 4) Entrega painéis, relatórios e alertas. | painel mostra quais setores caíram na arrecadação. | reduzir a um produto. | O painel do carro não substitui o motor. | BI: dados que viram decisão.
~ Business intelligence | Inteligência de negócio: apoio à decisão com dados. | Painel da receita.
~ Painel | Tela com os principais indicadores. | Arrecadação do dia.
# TI.bd
C | cardin | Se cada contribuinte pode ter vários veículos e cada veículo pertence a um só contribuinte, a cardinalidade é de um para muitos. | 1) <b>Cardinalidade</b> diz quantos de um lado se ligam ao outro. 2) Leia nos <b>dois sentidos</b>. 3) Um contribuinte, <b>N</b> veículos; um veículo, <b>1</b> dono: <b>1:N</b>. 4) No modelo relacional, a <b>chave estrangeira</b> fica do lado <b>N</b>. | a tabela Veículo guarda o CPF do dono. | ler um sentido só. | Uma mãe, vários filhos; cada filho, uma mãe. | 1:N: chave no lado N.
~ Cardinalidade | Quantidade de ligações entre entidades. | 1:N.
~ Chave estrangeira | Campo que aponta para a chave de outra tabela. | CPF na tabela Veículo.
E | atribent | Em um modelo entidade-relacionamento, a data de nascimento do servidor é uma entidade. | 1) <b>Entidade</b>: coisa sobre a qual se guardam dados, como Servidor. 2) <b>Atributo</b>: <b>característica</b> dela, como nome e data. 3) <b>Relacionamento</b>: ligação, como “trabalha em”. | Servidor (nome, CPF, nascimento) trabalha em Setor. | confundir coisa com característica. | A pessoa é a ficha; a idade é uma linha dela. | Data é atributo.
~ Entidade | Objeto do mundo real guardado no banco. | Servidor.
~ Atributo | Dado que descreve a entidade. | Nascimento.
# TI.aud
C | vulnconf | Análise de vulnerabilidades procura falhas que podem ser exploradas, e a análise de conformidade verifica se o ambiente segue normas e políticas. | 1) <b>Vulnerabilidade</b>: <b>fraqueza</b>, como programa desatualizado. 2) <b>Conformidade</b>: <b>comparar</b> com uma regra. 3) Um sistema pode seguir a norma e ainda ter falha. 4) A <b>auditoria</b> usa as duas. | senha de 8 letras atende à política, mas a senha é “12345678”. | tratar as duas como iguais. | A porta tem o modelo exigido, mas está destrancada. | Fraqueza x regra.
~ Vulnerabilidade | Ponto fraco que uma ameaça pode usar. | Sistema sem atualização.
~ Conformidade | Estar de acordo com norma ou política. | Política de senhas.
E | autaud | Para manter a independência, o administrador do sistema deve auditar os próprios registros de acesso. | 1) Quem <b>opera</b> não deve <b>auditar</b> o próprio trabalho. 2) É a <b>segregação de funções</b>. 3) Os <b>logs</b> precisam ser protegidos contra alteração. 4) Outra pessoa ou área os revisa. | administrador apaga o registro de um acesso indevido dele. | chamar isso de independência. | Ninguém corrige a própria prova. | Quem opera não audita.
~ Segregação de funções | Dividir tarefas para que um controle o outro. | Um opera, outro revisa.
~ Log | Registro do que ocorreu no sistema. | Entrada às 22h14.
# TI.net
E | intranet | A intranet só pode ser acessada de dentro do prédio da organização. | 1) <b>Intranet</b>: rede <b>restrita</b> que usa a tecnologia da internet. 2) O que limita é a <b>autorização</b>, e não o lugar. 3) De casa, entra-se por <b>VPN</b>. 4) Se parceiros externos têm acesso, chama-se <b>extranet</b>. | servidor em trabalho remoto abre a intranet pela VPN. | trocar restrita por presencial. | Clube privado com porta também para o sócio que chega de fora. | Restrita por permissão, não por parede.
~ Intranet | Rede interna com páginas e serviços da organização. | Portal do servidor.
~ VPN | Túnel protegido pela internet até a rede interna. | Acesso de casa.
# TI.hw
C | perif | Uma tela sensível ao toque é, ao mesmo tempo, dispositivo de entrada e de saída. | 1) <b>Entrada</b>: manda dados ao computador, como teclado e leitor. 2) <b>Saída</b>: mostra o resultado, como monitor comum. 3) A tela de toque <b>mostra</b> e <b>recebe</b>: é <b>mista</b>. 4) Multifuncional com scanner também. | caixa eletrônico. | pôr em um grupo só. | Porta por onde se entra e se sai. | Toque: entrada e saída.
~ Dispositivo de entrada | Envia dados ao computador. | Teclado.
~ Dispositivo de saída | Apresenta dados ao usuário. | Impressora.
# CG.estoq
C | inventper | No inventário periódico, o custo das mercadorias vendidas é apurado no fim do período, com a contagem do estoque final. | 1) <b>Periódico</b>: não registra o custo a cada venda. 2) Usa CMV = estoque inicial + compras − <b>estoque final</b>. 3) <b>Permanente</b>: baixa o estoque em <b>cada venda</b>. 4) O permanente mostra o estoque a qualquer hora. | EI 50 + compras 200 − EF 70 = 180. | trocar um pelo outro. | Contar o dinheiro só no fim do mês, ou anotar a cada gasto. | Periódico: conta no fim. Permanente: a cada venda.
~ Inventário periódico | Estoque conhecido só na contagem. | Mercearia no fim do mês.
~ Inventário permanente | Controle contínuo do estoque. | Sistema que baixa no caixa.
E | uepsper | No inventário permanente, a empresa fica dispensada de contar fisicamente o estoque. | 1) O registro diz quanto <b>deveria</b> haver. 2) <b>Furto, quebra e erro</b> não aparecem sozinhos. 3) A <b>contagem</b> confirma o saldo e gera <b>ajuste</b>. | sistema: 100 caixas. Contagem: 96. Ajuste de 4 como perda. | confiar só no sistema. | O aplicativo diz que há leite; a geladeira diz que não. | Permanente também conta.
~ Contagem física | Conferir os itens um a um. | 96 caixas.
~ Ajuste de estoque | Lançamento que iguala o livro à realidade. | Perda de 4 caixas.
# CG.bp
C | l11638avp | Com a Lei 11.638/2007, créditos e dívidas de longo prazo passaram a ser registrados pelo valor presente, e os de curto prazo, quando o efeito for relevante. | 1) Vender em 3 anos embute <b>juros</b> no preço. 2) O <b>ajuste a valor presente</b> separa a <b>venda</b> dos juros. 3) Longo prazo: <b>sempre</b>. Curto: se <b>relevante</b>. 4) Os juros viram receita <b>com o tempo</b>. | venda de R$ 1.210 em 2 anos, a 10%: receita de R$ 1.000 e juros de R$ 210 a apropriar. | reconhecer os R$ 1.210 como venda. | O preço à vista mostra quanto é produto e quanto é prazo. | Longo prazo: valor presente.
~ Ajuste a valor presente | Tirar do valor futuro os juros embutidos. | 1.210 vira 1.000.
~ Lei 11.638/2007 | Lei que aproximou a contabilidade brasileira do padrão internacional. | Valor presente e intangível.
E | l11941 | O ativo diferido e o resultado de exercícios futuros continuam como grupos do balanço patrimonial depois da Lei 11.941/2009. | 1) A Lei 11.941/2009 <b>extinguiu</b> os dois grupos. 2) O saldo antigo do diferido pôde ficar até ser <b>amortizado</b>. 3) Receita recebida antes vai para o <b>passivo</b>, como receita diferida. 4) O ativo ficou em <b>circulante e não circulante</b>. | mensalidade anual recebida em janeiro: passivo que vira receita mês a mês. | usar a estrutura antiga. | A gaveta foi retirada do armário. | Diferido e REF: extintos.
~ Ativo diferido | Grupo antigo para gastos que beneficiavam vários anos. | Gastos pré-operacionais.
~ Ativo não circulante | Realizável a longo prazo, investimentos, imobilizado e intangível. | Máquina.
C | notaexp | As notas explicativas devem trazer as políticas contábeis relevantes e informações que não aparecem nos quadros, mas ajudam a entendê-los. | 1) <b>Integram</b> as demonstrações. 2) Contam a <b>base</b> usada, os <b>critérios</b> e os <b>riscos</b>. 3) Exemplos: método de estoque, taxas de depreciação, processos judiciais, eventos após a data. 4) <b>Não corrigem</b> registro errado. | nota informa ação de R$ 2 milhões com chance possível de perda. | usar a nota para consertar um lançamento errado. | A legenda ajuda a entender o mapa, mas não conserta a rua. | Nota explica, não corrige.
~ Nota explicativa | Texto que acompanha as demonstrações. | Critério de estoque.
~ Evento subsequente | Fato entre a data do balanço e a autorização para publicar. | Incêndio em janeiro.
# CG.conc
C | usuarios | O fisco, os bancos e os investidores são exemplos de usuários externos da informação contábil. | 1) <b>Externos</b>: estão <b>fora</b> da empresa. 2) <b>Internos</b>: administradores e gerentes. 3) Para o CPC 00, os usuários <b>primários</b> são investidores, credores por empréstimos e outros credores, atuais e potenciais. 4) O fisco usa a informação, mas a norma não é feita <b>para ele</b>. | banco lê o balanço para decidir um empréstimo. | dizer que o fisco é o usuário primário. | O boletim é lido pelo aluno, pelos pais e pela escola nova. | Externo: olha de fora.
~ Usuário externo | Quem usa a informação sem participar da gestão. | Banco.
~ Usuário primário | A quem o relatório geral se dirige primeiro. | Investidor.
# CC.class
C | controlav | Custo controlável é aquele sobre o qual o gestor da área pode decidir ou influir de forma significativa. | 1) Depende da <b>pessoa</b> e do <b>nível</b> de decisão. 2) O chefe da produção controla o <b>desperdício</b> de matéria-prima. 3) Não controla o <b>aluguel</b> da fábrica, decidido pela diretoria. 4) Serve para avaliar o gestor de forma <b>justa</b>. | o supervisor responde por horas extras, e não pelo aluguel. | igualar controlável a variável. | Você controla o que põe no prato, não o preço do restaurante. | Controla? Então responde.
~ Custo controlável | Custo que o responsável pode alterar. | Horas extras do setor.
~ Responsabilidade | Avaliar cada gestor pelo que decide. | Meta do supervisor.
E | contrfixo | Todo custo fixo é incontrolável em qualquer nível da empresa. | 1) <b>Fixo</b>: não muda com a <b>quantidade produzida</b>. 2) <b>Controlável</b>: alguém pode <b>decidir</b> sobre ele. 3) São classificações <b>diferentes</b>. 4) Em prazo longo e no topo, quase tudo é controlável. | a diretoria muda de galpão e reduz o aluguel de R$ 30 mil para R$ 20 mil. | misturar as duas classificações. | A mensalidade é fixa, mas você pode cancelar o plano. | Fixo não é intocável.
~ Custo fixo | Não varia com a produção, dentro de um intervalo. | Aluguel.
~ Nível hierárquico | Posição de quem decide. | Diretoria.
# CC.padrao
C | estimado | O custo estimado parte da experiência passada, com ajustes, ao passo que o custo-padrão é meta calculada com base em estudos do processo. | 1) <b>Estimado</b>: quanto <b>deve custar</b>, olhando o que já custou. 2) <b>Padrão</b>: quanto <b>deveria custar</b> com eficiência normal. 3) Nos dois, compara-se com o <b>real</b>. 4) A diferença é investigada e <b>ajustada</b> na contabilidade. | média de R$ 50, ajustada para R$ 52: estimado. Estudo de tempo e material indica R$ 47: padrão. | inverter as bases. | Prever a conta de luz pela do mês passado ou calcular aparelho por aparelho. | Estimado: passado. Padrão: estudo.
~ Custo estimado | Previsão baseada em médias anteriores. | R$ 52.
~ Variação | Diferença entre o previsto e o real. | Real 54, previsto 52: 2 a mais.
# CC.equiv
C | conjunta | Na produção conjunta, os custos até o ponto de separação são comuns e precisam ser divididos entre os coprodutos por um critério, como o valor de venda. | 1) Da <b>mesma</b> matéria-prima saem <b>vários</b> produtos. 2) <b>Coprodutos</b>: importantes na receita. <b>Subprodutos</b>: pouco valor. <b>Sucata</b>: sem venda certa. 3) Até a <b>separação</b>, não dá para saber o custo de cada um. 4) Usa-se <b>valor de mercado</b>, volume ou outro critério. | custo de R$ 100 mil; carne vale 80% e couro 20%: R$ 80 mil e R$ 20 mil. | achar que o custo é medido direto em cada produto. | Um frango vira peito e coxa; quanto custou cada um? | Conjunto: rateia até separar.
~ Coproduto | Produto principal que sai junto com outro. | Carne e couro.
~ Ponto de separação | Momento em que os produtos passam a existir separados. | Depois do corte.
E | cifapl | A taxa de aplicação dos custos indiretos usa os valores reais apurados no fim do ano, para não haver diferença. | 1) A taxa é <b>predeterminada</b>: calculada <b>antes</b>, com <b>estimativas</b>. 2) Taxa = custos indiretos <b>previstos</b> ÷ base <b>prevista</b>. 3) Permite dar custo ao produto <b>durante</b> o ano. 4) No fim, ajusta-se a diferença entre o <b>aplicado</b> e o <b>real</b>. | R$ 600 mil previstos ÷ 20 mil horas = R$ 30 por hora. | dizer que não sobra diferença. | Rateio do churrasco cobrado antes, com acerto no fim. | Prevê, aplica, acerta.
~ Custos indiretos de fabricação | Custos da fábrica que não se ligam direto ao produto. | Energia, supervisão.
~ Base de rateio | Medida usada para dividir. | Horas de máquina.
C | ordemcont | A fabricação de navios sob encomenda usa custeio por ordem, e a de cimento em fluxo contínuo usa custeio por processo. | 1) <b>Ordem</b>: cada <b>pedido</b> junta seus custos. 2) <b>Processo</b>: custos do <b>período</b> divididos pela produção. 3) No contínuo, há <b>equivalente de produção</b> para o que ficou pela metade. | navio 12: R$ 90 milhões. Cimento: R$ 2 milhões ÷ 100 mil sacos = R$ 20. | trocar os sistemas. | Bolo de casamento ou pão francês. | Encomenda: ordem. Igual e contínuo: processo.
~ Custeio por ordem | Junta os custos de cada encomenda. | Navio 12.
~ Custeio por processo | Custo médio da produção do período. | Saco de cimento.
# CC.abs
C | depart | Na departamentalização, os custos dos departamentos de serviço são transferidos aos de produção antes de chegar aos produtos. | 1) <b>Produção</b>: corte, montagem. <b>Serviço</b>: manutenção, almoxarifado. 2) O serviço <b>atende</b> os outros e não toca no produto. 3) Seus custos são <b>rateados</b> para a produção. 4) O custo fica mais <b>justo</b> do que com uma taxa única. | manutenção de R$ 40 mil: 75% para corte, 25% para montagem. | mandar o custo do serviço direto ao produto sem critério. | O custo da cozinha da festa entra no preço de cada mesa. | Serviço, produção, produto.
~ Departamento de serviço | Setor que apoia os outros. | Manutenção.
~ Rateio | Divisão por um critério. | 75% e 25%.
# CC.cvl
E | margseg | Se a empresa vende 1.000 unidades e seu ponto de equilíbrio é de 700, a margem de segurança é de 70%. | 1) Margem = (vendas − equilíbrio) ÷ <b>vendas</b>. 2) (1.000 − 700) ÷ 1.000 = <b>30%</b>. 3) As vendas podem cair até 30% <b>sem prejuízo</b>. 4) 70% é o equilíbrio sobre as vendas. | vendas caem para 700: lucro zero. | responder com o complemento. | Quanto dá para baixar a água antes de o barco encostar no fundo. | O que passa do equilíbrio.
~ Margem de segurança | Quanto as vendas podem cair sem dar prejuízo. | 30%.
~ Ponto de equilíbrio | Venda em que o lucro é zero. | 700 unidades.
# DT.especies
C | origder | Os tributos são receitas derivadas, porque o Estado os exige com seu poder, e o aluguel de um imóvel público é receita originária. | 1) <b>Derivada</b>: vem do patrimônio do <b>particular</b>, por força de <b>lei</b>. 2) <b>Originária</b>: vem da exploração do patrimônio do <b>próprio Estado</b>. 3) <b>Multa</b> também é derivada, mas <b>não</b> é tributo. | IPTU: derivada. Aluguel de box em feira: originária. | trocar as duas, ou chamar multa de tributo. | Mesada exigida ou aluguel do seu quarto. | Poder: derivada. Contrato: originária.
~ Receita derivada | Exigida do particular por lei. | ICMS.
~ Receita originária | Gerada pelos bens e serviços do Estado. | Aluguel.
# DT.resp
C | sucimov | Quem compra um imóvel responde pelos impostos atrasados dele, salvo se a escritura trouxer a prova de quitação. | 1) CTN, <b>art. 130</b>. 2) A dívida <b>acompanha</b> o imóvel: IPTU, taxas ligadas a ele e contribuição de melhoria. 3) A <b>certidão</b> no título livra o comprador. 4) No <b>leilão judicial</b>, a dívida sai do <b>preço</b>; o STJ (Tema 1.134) não deixa o edital passar a conta ao comprador. | comprou com R$ 8 mil de IPTU atrasado e sem certidão: responde. | cobrar do arrematante. | Comprar carro usado sem ver as multas. | Imóvel leva a dívida, salvo certidão.
~ Sub-rogação | Tomar o lugar de outro na dívida. | Comprador no lugar do vendedor.
~ Arrematação | Compra em leilão. | Imóvel vendido pelo juiz.
E | terceiros | O sócio que não administra a empresa responde com seus bens pelos tributos não pagos por ela. | 1) CTN, <b>art. 135</b>: responde quem <b>administra</b> e age com <b>excesso de poder</b> ou <b>infração</b> à lei ou ao contrato. 2) Só <b>não pagar</b> não basta: Súmula 430 do STJ. 3) <b>Fechar irregularmente</b> a empresa permite cobrar do administrador: Súmula 435. | sócio investidor com 5% e sem gestão: não responde. | cobrar pelo simples fato de ser sócio. | Passageiro não leva multa por alta velocidade. | Responde quem dirige e infringe.
~ Dissolução irregular | Fechar as portas sem dar baixa. | Empresa some do endereço.
~ Sócio-administrador | Sócio que toma as decisões. | Quem assina pela empresa.
# DT.legis
E | convdec | Os convênios entre os entes federativos têm força de lei e podem criar tributos. | 1) O CTN, <b>art. 100</b>, chama os convênios de <b>normas complementares</b>. 2) Ficam <b>abaixo</b> da lei. 3) Tributo só nasce por <b>lei</b> (art. 97). 4) No ICMS, o convênio do CONFAZ <b>autoriza benefício</b>; em regra, o DF ainda precisa do ato próprio. | convênio para trocar informações fiscais: válido. Convênio que cria taxa: não. | dar ao convênio poder de lei. | O combinado entre vizinhos não vira lei da cidade. | Convênio completa, não cria tributo.
~ Normas complementares | Atos normativos, decisões com eficácia normativa, práticas repetidas e convênios. | Portaria da Fazenda.
~ Legalidade | Só a lei cria ou aumenta tributo. | Art. 97 do CTN.
C | tratado | O tratado internacional pode conceder isenção de tributo estadual, porque é celebrado pela República, e não pela União como ente isolado. | 1) A Constituição <b>proíbe</b> a União de dar isenção de tributo alheio (art. 151, III). 2) No <b>tratado</b>, quem fala é o <b>Brasil</b>, a República. 3) O STF aceita a isenção. 4) O CTN, art. 98, manda <b>observar</b> os tratados. | acordo comercial que dá ao produto importado o mesmo tratamento do nacional no ICMS. | aplicar a proibição ao tratado. | O síndico não perdoa sua dívida, mas a cidade pode mudar a regra para todos. | Tratado: fala o Brasil.
~ Isenção heterônoma | Isenção dada por um ente ao tributo de outro. Proibida, em regra. | União isentando ISS.
~ Tratado | Acordo entre países. | Acordo do comércio mundial.
# DT.adm
E | sigilo | A troca de informações sigilosas entre a Receita Federal e a Secretaria de Fazenda do DF é proibida pelo sigilo fiscal. | 1) CTN, <b>art. 199</b>: as Fazendas se <b>ajudam</b> e trocam informações, por <b>lei ou convênio</b>. 2) O sigilo <b>passa</b> a quem recebe. 3) Também não é quebra: <b>juiz</b> que pede e autoridade em <b>processo</b> instaurado. 4) Podem ser divulgados: dívida ativa, parcelamento e representação penal. | a Receita informa vendas de cartão ao DF. | ver o sigilo como barreira entre fiscos. | Médicos da mesma equipe leem o prontuário e guardam segredo. | Entre fiscos: troca, com sigilo mantido.
~ Sigilo fiscal | Proibição de divulgar a situação econômica do contribuinte. | Faturamento da empresa.
~ Permuta de informações | Troca de dados entre fiscos. | Convênio Receita e DF.
# DT.ext
C | indeb | Quem paga tributo indevido por engano pode pedir a devolução, mesmo sem ter protestado no momento do pagamento. | 1) CTN, <b>art. 165</b>: “<b>independentemente de prévio protesto</b>”. 2) Tributo vem da lei, e não da vontade. 3) Prazo: <b>cinco anos</b>. 4) Se o tributo é repassado no preço, como o ICMS, é preciso <b>provar</b> que assumiu o custo ou ter autorização de quem pagou (art. 166). | IPTU pago duas vezes: devolve R$ 1.200. | exigir ressalva no pagamento. | Troco errado se devolve, mesmo que você só perceba em casa. | Indevido? Devolve, em cinco anos.
~ Repetição do indébito | Devolução do que foi pago sem ser devido. | R$ 1.200 do IPTU.
~ Tributo indireto | Tributo cujo custo é passado ao consumidor. | ICMS.
# PT.morf
C | subj | Em “Caso o contribuinte apresente a defesa no prazo, o processo será analisado”, a forma “apresente” está no subjuntivo e indica hipótese. | 1) <b>Indicativo</b>: fato tido como certo. 2) <b>Subjuntivo</b>: <b>hipótese</b>, desejo ou dúvida. 3) “Caso” pede o <b>presente do subjuntivo</b>: apresente. 4) Com “se”, seria <b>futuro do subjuntivo</b>: “se apresentar”. | caso venha / se vier. | trocar “caso apresente” por “caso apresentar”. | “Ele vem” é certeza; “talvez venha” é dúvida. | Caso + subjuntivo presente.
~ Modo subjuntivo | Forma do verbo que mostra hipótese ou desejo. | Que ele venha.
~ Modo indicativo | Forma do verbo que mostra fato. | Ele vem.
E | imperf | Em “Quando o fiscal chegou, a loja vendia sem nota”, as duas formas verbais indicam ações pontuais e já concluídas. | 1) “<b>Chegou</b>”: pretérito <b>perfeito</b>, ação concluída. 2) “<b>Vendia</b>”: pretérito <b>imperfeito</b>, ação em <b>andamento</b> ou hábito. 3) A venda servia de <b>fundo</b> para a chegada. | “Eu dormia quando o telefone tocou.” | igualar os dois passados. | A foto e o filme. | Perfeito: ponto. Imperfeito: linha.
~ Pretérito perfeito | Passado concluído. | Chegou.
~ Pretérito imperfeito | Passado em andamento ou repetido. | Vendia.
C | condic | Em “O relatório seria publicado ontem”, o futuro do pretérito sugere que a publicação era prevista, sem garantir que ocorreu. | 1) <b>Futuro do pretérito</b>: futuro visto do passado, ou <b>condição</b>. 2) Pode indicar <b>incerteza</b> ou gentileza. 3) “<b>Foi</b> publicado” afirmaria o fato. 4) A troca <b>muda o sentido</b>. | “O suspeito teria fugido”: o jornal não garante. | aceitar “foi” no lugar de “seria”. | “Eu iria” não é “eu fui”. | Seria: previsto, não certo.
~ Futuro do pretérito | Forma em “-ria”. | Seria, faria.
~ Correlação verbal | Combinação lógica dos tempos. | Se pudesse, viajaria.
# PT.sint
C | subcausa | Em “Como o prazo venceu, a multa foi aplicada”, a primeira oração exprime causa. | 1) “<b>Como</b>”, no começo, vale por <b>“já que”</b>. 2) O prazo vencido é o <b>motivo</b>; a multa, o <b>efeito</b>. 3) É oração subordinada adverbial <b>causal</b>. 4) “Como” também pode comparar ou mostrar conformidade: veja o sentido. | “Já que o prazo venceu, a multa foi aplicada.” | decorar um só valor para “como”. | “Como choveu, fiquei em casa.” | Cabe “já que”? Causa.
~ Oração subordinada adverbial | Oração que dá uma circunstância à principal. | Causa, tempo, condição.
~ Oração principal | A que contém a ideia central. | A multa foi aplicada.
E | coordadv | Em “O auditor trabalhou muito, mas não terminou o relatório”, as orações são ligadas por subordinação concessiva. | 1) “<b>Mas</b>” é conjunção <b>coordenativa adversativa</b>. 2) As orações são <b>independentes</b> na estrutura: <b>coordenação</b>. 3) Seria subordinação concessiva com “<b>embora</b>”, e o verbo iria ao subjuntivo. 4) O sentido é parecido, a <b>estrutura</b> não. | “Embora tenha trabalhado muito, não terminou.” | confundir sentido com estrutura. | Dois amigos lado a lado, ou um nos ombros do outro. | Mas: coordena. Embora: subordina.
~ Coordenação | Liga orações independentes. | Mas, e, ou, logo.
~ Concessão | Ideia que não impede a outra. | Embora, ainda que.
C | integr | Em “O fiscal informou que a empresa fechou”, a oração iniciada por “que” é objeto direto de “informou”. | 1) Quem informa, informa <b>algo</b>. 2) Troque a oração por <b>“isso”</b>: “informou isso”. 3) O “que” é conjunção <b>integrante</b>, sem função própria. 4) Se fosse <b>pronome relativo</b>, daria para trocar por “o qual”. | “A empresa que fechou devia ICMS”: aqui “que” é relativo. | chamar todo “que” de pronome. | Cabe “isso”? É integrante. | Isso: integrante. O qual: relativo.
~ Oração subordinada substantiva | Oração que faz papel de substantivo. | Informou que fechou.
~ Conjunção integrante | “Que” ou “se” que introduz essa oração. | Não sei se vem.
# PT.reesc
E | formal | O trecho “A gente vai mandar os papéis pra vocês” é adequado a um ofício, desde que não tenha erro de ortografia. | 1) Correção não é o mesmo que <b>adequação</b>. 2) Ofício pede registro <b>formal</b>, impessoal e claro. 3) “A gente”, “pra” e “papéis” são <b>coloquiais</b>. 4) Melhor: “Encaminharemos os documentos a essa unidade.” | mensagem ao colega aceita “pra”; ofício não. | achar que basta estar bem escrito. | Chinelo limpo não serve para o casamento. | Formalidade depende da situação.
~ Registro formal | Linguagem cuidada, própria de documentos. | Encaminharemos.
~ Registro coloquial | Linguagem do dia a dia. | A gente vai mandar.
C | sentido | Em “O decreto veio ao encontro do pedido da categoria”, a expressão destacada pelo contexto indica que o decreto favorece a categoria. | 1) <b>Ao encontro de</b>: na <b>mesma</b> direção, a favor. 2) <b>De encontro a</b>: em choque, <b>contra</b>. 3) Trocar uma pela outra <b>inverte</b> o sentido. | “A lei foi de encontro ao interesse dos sonegadores”: contrariou. | tratar como sinônimas. | Correr para abraçar ou bater de frente. | Ao encontro: abraço. De encontro: batida.
~ Ao encontro de | A favor, em harmonia. | Atende ao pedido.
~ De encontro a | Contra, em choque. | Contraria o pedido.
`);
