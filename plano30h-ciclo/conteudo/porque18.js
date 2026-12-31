/* Resposta direta, conceitos e exemplo de cada questão de Tecnologia da Informação. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("TI.office", `
~cifra | O $ na fórmula | trava o que vem logo depois dele ao copiar | $A2: coluna presa; B$1: linha presa
~inter | Dois-pontos e ponto e vírgula | dois-pontos é “até”; ponto e vírgula é “e” | B1:B4 são quatro células; B1;B4, duas
~atalh | Negrito no Word e no Writer | Word em português: Ctrl+N. Writer: Ctrl+B | no Word, Ctrl+B salva
~estil | Estilo de título | diz ao Word o nível do texto e permite o sumário automático | Título 1, Título 2
~conta | CONT.SE e SOMASE | a primeira conta as células; a segunda soma os valores | três notas; 45 pontos
~media | MÉDIA | ignora célula vazia e conta o zero | 10, vazio e 0: média 5
~dinam | Tabela dinâmica | resume dados e precisa ser atualizada | botão Atualizar
~procv | PROCV | procura na primeira coluna e traz algo da direita; se não acha, mostra #N/D | CPF fora da lista
~secao | Quebra de seção | permite mudar a orientação de só uma parte | uma página deitada
~libre | Formatos do LibreOffice | Writer: .odt. Calc: .ods. Impress: .odp | planilha: .ods
aut1/1 cifra | Certo: o 2 vira 3 e o B vira C, porque só eles estavam soltos. | A coluna A tem preços e a linha 1 tem quantidades. Com uma só fórmula, copiada para os lados e para baixo, preenche-se a tabela toda.
aut1/2 inter | Errado: a primeira soma quatro células, e a segunda, só duas. | =
aut1/3 atalh | Errado: no Word em português, o negrito é Ctrl+N. | =
aut1/4 estil | Certo: o sumário procura os textos com esses estilos. | =
aut1/5 conta | Certo: 9, 12 e 15 passam de 8. | =
aut1b/1 media | Certo: 10 dividido por duas células dá 5. | Um aluno tirou 10, faltou a uma prova sem nota lançada e tirou 0 em outra. A média dá 5. Com zero no lugar do vazio, daria 3,33.
aut1b/2 dinam | Errado: é preciso mandar atualizar. | =
aut1b/3 procv | Certo: o erro avisa que o valor não foi achado. | =
seec2020/65 procv | Errado: só na primeira coluna, e só traz o que está à direita. | =
mais5/1 cifra | Certo: o B anda para C, e o 2 anda para 3. | Na tabuada, a linha 1 tem 1, 2, 3, e a coluna A também. A mesma fórmula, copiada, multiplica cada par.
mais5/2 secao | Certo: uma quebra antes e outra depois da página. | O relatório é todo em pé, mas a página 5 tem uma tabela larga. Com duas quebras de seção, só ela fica deitada.
mais5/3 conta | Errado: conta três células; 45 é a soma. | As notas são 5, 10, 15 e 20. Quantas têm 10 ou mais? Três. Quanto somam? 45. São duas perguntas diferentes.
mais5/4 libre | Errado: é .ods; .odt é de texto. | Você salva uma planilha no Calc: gastos.ods. Salva uma carta no Writer: carta.odt.
`);
  W("TI.pmbok", `
~proje | Projeto e operação | projeto tem fim e resultado único; operação se repete | implantar o sistema; usar todo dia
~portf | Portfólio e programa | portfólio: projetos escolhidos pela estratégia. Programa: projetos ligados entre si | sistema, reforma e curso
~grupo | Cinco grupos | iniciação, planejamento, execução, monitoramento e controle, encerramento | iniciação: termo de abertura e partes interessadas
~integ | Integração | única área presente nos cinco grupos na 6ª edição | do termo ao encerramento
~eap | Estrutura analítica | divide as entregas; não mostra datas | casa: fundação, paredes, telhado
~criti | Caminho crítico | sequência mais longa; define o menor prazo possível | 10 e 14 dias: 14
~valor | Valor agregado | compara o que foi feito com o gasto e com o previsto | 80 − 90: caro; 80 − 100: atrasado
~compr | Comprimir e fazer em paralelo | comprimir: mais recursos, custa mais. Paralelo: junto, arrisca mais | dobrar pintores; pintar e pôr piso juntos
~risco | Resposta ao risco | evitar, transferir, mitigar ou aceitar | seguro: transferir
aut2/1 proje | Errado: é operação, porque se repete sem data para acabar. | Construir o posto fiscal leva um ano e acaba: projeto. Abrir a porta às 8h, todos os dias, é operação.
aut2/2 portf | Certo: o que os une é a estratégia. | A secretaria escolhe para o ano um sistema novo, a reforma do prédio e um curso. Um não depende do outro, e estão no mesmo portfólio.
aut2/3 grupo | Errado: definir o escopo é planejamento. | Autorizar a obra é iniciação. Escrever que ela terá três salas e um banheiro é planejamento.
aut2/4 integ | Certo: ela costura o projeto do começo ao fim. | =
aut2/5 eap | Errado: quem mostra datas é o cronograma. | =
aut2/6 criti | Errado: é a de maior duração. | Um caminho leva 10 dias, e o outro, 9. O projeto só fica pronto em 10. O caminho crítico é o de 10.
aut2/7 valor | Certo: fez menos que o previsto e gastou mais do que fez. | Deviam estar prontos R$ 100 mil em obra. Só há R$ 80 mil prontos, e já se gastaram R$ 90 mil. Atrasado e caro.
aut2/8 compr | Certo: paga-se mais para ganhar tempo. | A obra vai atrasar três dias. O gerente paga R$ 5 mil de horas extras na tarefa crítica e entrega na data.
aut2/9 risco | Errado: seguro transfere o prejuízo. | Com seguro, o notebook ainda pode quebrar, mas a seguradora paga. Se a equipe nem usasse o notebook, seria prevenir.
seec2020/67 grupo | Certo: são esses cinco. | =
mais1/1 proje | Certo: um acaba, e a outra se repete. | A equipe leva oito meses para implantar o sistema e se desfaz. Depois, as lojas emitem notas nele todos os dias.
mais1/2 eap | Errado: ela mostra as entregas. | A estrutura da casa lista fundação, paredes e telhado. Que o telhado começa em 10 de maio está no cronograma.
mais1/3 criti | Certo: nele não há folga. | =
mais1/4 compr | Errado: fazer em paralelo é outra técnica. | =
mais1/5 valor | Certo: gastou 100 para entregar 80. | O projeto entregou R$ 80 mil em trabalho e custou R$ 100 mil. Cada real gasto rendeu 80 centavos.
mais1/6 risco | Errado: é transferência. | =
`);
  W("TI.itil", `
~incid | Incidente e problema | incidente: voltar logo. Problema: achar a causa | reinicia; depois investiga
~conto | Solução de contorno | jeito provisório de trabalhar com o defeito | usar outra impressora
~erro | Erro conhecido | problema analisado e ainda não resolvido | disco que será trocado
~acord | Acordos | SLA: com o cliente. OLA: entre equipes internas. Contrato: com fornecedor | portal em 2 h; redes em 30 min
~requi | Requisição de serviço | pedido comum, sem defeito | instalar um programa
~ciclo | Ciclo da ITIL v3 | estratégia, desenho, transição, operação e melhoria | mudança fica na transição
~quatr | ITIL 4 | 34 práticas: 14 gerais, 17 de serviço e 3 técnicas | gestão de riscos
~prior | Prioridade | impacto mais urgência | portal fora do ar passa na frente
~utili | Utilidade e garantia | utilidade: faz o que precisa. Garantia: está disponível e seguro | calcula certo, mas cai
~mudan | Tipos de mudança | padrão: já autorizada. Normal: avaliada. Emergencial: urgente | trocar senha
aut3/1 incid | Errado: isso é gerenciamento de problemas. | O sistema trava toda sexta. O atendente reinicia, e volta: incidente. Outro técnico estuda por que sempre na sexta: problema.
aut3/2 conto | Certo: o defeito continua, mas o trabalho anda. | A impressora do 2º andar quebrou. Até o conserto, todos imprimem no 3º. O impacto diminuiu.
aut3/3 acord | Errado: esse é interno; com o cliente é o de nível de serviço. | A TI promete à secretaria que o portal volta em 2 horas. Para cumprir, a equipe de redes promete à TI agir em 30 minutos.
aut3/4 requi | Certo: nada quebrou; é um pedido previsto. | Ana pede um leitor de PDF: requisição. Se o leitor que ela já tem parasse de abrir, seria incidente.
aut3/5 ciclo | Errado: fica na transição. | Colocar a nova versão do sistema no ar é transição. Atender quem esqueceu a senha é operação.
aut3/6 quatr | Certo: saíram as fases e entraram as práticas. | Na v3, a central de serviços era vista dentro da operação. Na ITIL 4, ela é uma das 17 práticas de serviço.
aut3/7 prior | Errado: vale o impacto e a urgência. | Às 8h, um computador fica lento. Às 9h, o portal cai para todos. O portal é atendido primeiro.
aut3/8 utili | Errado: tem utilidade, e falta garantia. | =
seec2020/68 ciclo | Certo: o que se aprende em um volta para os outros. | O sistema falha muito na operação. A equipe volta ao desenho e muda o projeto. Um estágio mexeu no outro.
mais5/1 erro | Certo: já se sabe a causa, mas falta consertar. | A equipe descobriu que o disco está ruim. A troca é no sábado. Até lá, é erro conhecido, com cópia extra todo dia.
mais5/2 mudan | Certo: não precisa pedir autorização de novo. | Trocar a senha de um usuário se faz todo dia, do mesmo jeito: padrão. Mudar o banco de dados precisa de avaliação: normal.
mais5/3 utili | Errado: isso é garantia. | O sistema emite a nota: utilidade. Ele não cai no dia 20, quando todos emitem: garantia.
mais5/4 acord | Errado: com o cliente é o acordo de nível de serviço. | =
`);
  W("TI.cripto", `
~sigil | Sigilo com par de chaves | fecha-se com a pública de quem recebe; só a privada dele abre | Ana usa a pública de Beto
~assin | Assinatura digital | feita com a privada de quem assina, conferida com a pública dele | autoria e integridade, sem sigilo
~hash | Resumo (hash) | tamanho fixo, muda com qualquer alteração e não tem volta | SHA-256: 256 bits
~certi | Certificado digital | liga a pessoa à sua chave pública; a privada fica com o dono | cadeado do banco
~icp | ICP-Brasil | Registro confere a identidade; Certificadora emite; Raiz certifica as certificadoras | balcão e emissão
~https | HTTPS | par de chaves para combinar; depois, uma chave só, mais rápida | site do banco
~algor | RSA e AES | RSA: par de chaves, lento. AES: uma chave, rápido | filme com AES
~tipos | A1 e A3 | A1: arquivo, 1 ano. A3: cartão, token ou nuvem, prazo maior | sistema de notas
aut4/1 sigil | Errado: usa a chave pública de quem vai receber. | Se Ana fechasse com a própria privada, todos abririam com a pública dela. Fechando com a pública de Beto, só ele abre.
aut4/2 assin | Certo: se a pública dele abre, só ele pode ter assinado. | Beto recebe o contrato e usa a chave pública de Ana. O resumo confere. Foi Ana quem assinou, e nada mudou.
aut4/3 assin | Errado: qualquer um pode ler o documento assinado. | O contrato em PDF foi assinado e enviado por e-mail. Quem abrir o arquivo lê tudo. A assinatura só prova quem assinou.
aut4/4 hash | Errado: não existe caminho de volta. | Um filme de duas horas vira 64 letras e números. É impossível refazer o filme a partir disso.
aut4/5 certi | Errado: contém a chave pública. | O navegador recebe o certificado do banco com a chave pública. Se viesse a privada, qualquer um poderia se passar pelo banco.
aut4/6 icp | Certo: uma confere, e a outra emite. | No balcão, conferem seu RG e sua digital: Registro. O certificado sai assinado pela Certificadora.
aut4/7 https | Certo: junta a segurança de um com a rapidez do outro. | O navegador e o banco combinam uma chave em segredo, usando o par de chaves. Depois, tudo segue com essa chave única.
aut4/8 algor | Errado: usa par de chaves e é mais lento. | Um arquivo de 2 GB é fechado com AES, em segundos. O RSA fecha só a chave do AES, que é pequena.
seec2020/69 assin | Errado: ela prova autoria e integridade, e não esconde nada. | =
mais5/1 sigil | Certo: só a chave privada de Beto abre. | Beto entrega a todos cadeados abertos, que são a chave pública. Ana fecha a caixa com um deles. Só Beto tem a chave.
mais5/2 tipos | Errado: esse é o A3; o A1 é arquivo e dura um ano. | A empresa põe o A1 dentro do sistema, que assina as notas sozinho. O contador usa o A3, no cartão, com senha.
mais5/3 hash | Certo: qualquer mudança gera outro resumo. | =
mais5/4 icp | Errado: a Raiz só certifica outras certificadoras. | Você vai ao balcão de Registro e recebe o certificado de uma Certificadora comum. A Raiz nunca atende pessoas.
`);
  W("TI.net", `
~email | Protocolos de e-mail | SMTP envia. IMAP recebe e guarda no servidor. POP3 baixa | celular e computador iguais: IMAP
~anoni | Navegação anônima | só não guarda histórico no aparelho; não esconde nem protege | o provedor vê
~copia | Cc e Cco | Cc aparece a todos; Cco, só a quem enviou | Beto não vê Caio
~dns | DNS e DHCP | DNS troca nome por número. DHCP dá endereço ao aparelho | site; wi-fi
~cooki | Cookie | texto que lembra dados do site; não é vírus | carrinho de compras
~ip | Endereço IP | IPv4: quatro números de 0 a 255, 32 bits. IPv6: 128 bits | 192.168.0.10
~busca | Busca avançada | site: limita o endereço; filetype: o tipo; aspas, a frase | itcd site:df.gov.br
~tcp | TCP e UDP | TCP confirma a entrega. UDP é rápido e não confirma | arquivo; vídeo ao vivo
~chrom | Shift+Esc no Chrome | abre o gerenciador de tarefas do navegador | aba travada
~nuvem | IaaS, PaaS e SaaS | alugar máquina; plataforma para criar; programa pronto | Google Docs: SaaS
~intra | Intranet e extranet | intranet: só de dentro. Extranet: também parceiros | portal do servidor
aut5/1 email | Errado: esse protocolo envia. | Você clica em Enviar: a mensagem sai por SMTP. O amigo abre a caixa de entrada: ela chega por IMAP.
aut5/2 anoni | Errado: ela só não guarda registro no seu aparelho. | No trabalho, Ana abre uma janela anônima. O computador não guarda o histórico, mas a rede do órgão registra os sites.
aut5/3 copia | Certo: só quem enviou sabe quem está oculto. | Para: Ana. Cc: Beto. Cco: Caio. Beto vê Ana e a si mesmo. Não sabe que Caio também recebeu.
aut5/4 dns | Certo: é a agenda de telefones da internet. | Você digita o nome do site, e o DNS devolve o número da máquina. É como procurar “João” na agenda e achar o telefone.
aut5/5 cooki | Errado: é um texto pequeno, e não um programa. | Você põe um livro no carrinho e fecha a loja. No dia seguinte, ele ainda está lá. Foi o cookie que lembrou.
aut5/6 ip | Errado: cada número vai só até 255. | O técnico digita 192.168.300.5, e o computador recusa. Troca 300 por 30, e funciona.
aut5/7 busca | Certo: um limita o site, e o outro, o tipo de arquivo. | Quer a cartilha do ITCD em PDF, só do governo do DF. A pesquisa traz esses arquivos e deixa de fora blogs e notícias.
aut5/8 tcp | Errado: o UDP não garante; é usado porque é rápido. | No jogo ao vivo, um pedaço da imagem falha por meio segundo. Melhor isso que parar tudo para pedir o pedaço de novo.
seec2020/66 chrom | Certo: ele mostra o gasto de cada aba. | =
sefazce2021/31 nuvem | Errado: programa pronto é SaaS. | =
mais2/1 intra | Certo: funciona igual, mas só para quem é da casa. | O servidor abre o navegador e vê o contracheque no portal interno. Um cidadão de fora não consegue entrar.
mais2/2 email | Certo: por isso, todos os aparelhos mostram o mesmo. | Você lê um e-mail no celular. No computador, ele já aparece como lido, porque a mensagem ficou no servidor.
mais2/3 dns | Errado: quem faz isso é o DNS. | =
mais2/4 tcp | Certo: um confere tudo, e o outro prefere a rapidez. | Baixar um contrato exige todos os pedaços: TCP. Em uma chamada de voz, um chiado não atrapalha: UDP.
mais2/5 ip | Certo: são muito mais endereços. | O IPv4 tem cerca de 4 bilhões de endereços, menos que o número de pessoas. O IPv6 tem tantos que não devem acabar.
mais2/6 anoni | Errado: ela não protege contra vírus. | Pedro baixou um arquivo infectado em uma janela anônima. O computador pegou o vírus do mesmo jeito.
mais2/7 nuvem | Certo: aluga-se só a máquina. | A empresa aluga um servidor virtual e instala o Linux, o banco e o programa. É como alugar a casa vazia: IaaS.
mais2/8 cooki | Certo: servem para lembrar escolhas. | Você escolhe português em um site. Na segunda visita, ele já abre em português. O cookie guardou a escolha.
`);
  W("TI.dw", `
~volat | Não volátil | o que entrou não muda; novas cargas se somam | todo mês, mais um mês
~estre | Estrela e floco de neve | estrela: dimensões inteiras. Floco: divididas, com mais junções | produto, categoria, departamento
~drill | Drill down e roll up | descer ao detalhe; subir ao resumo | ano para mês; mês para ano
~fato | Fato e dimensão | fato: números e chaves. Dimensão: descrições | R$ 50; nome da loja
~inmon | Inmon e Kimball | Inmon: começa pelo todo. Kimball: começa pelas partes | parte: Data Mart
~slice | Slice e dice | slice: fixa uma dimensão. Dice: filtra várias | só 2026
~oltp | OLTP e OLAP | OLTP: operação do dia. OLAP: análise do histórico | caixa; relatório
~lenta | Dimensão que muda devagar | tipo 1: apaga o antigo. Tipo 2: nova linha. Tipo 3: nova coluna | loja mudou de cidade
~etl | ETL | extrair, transformar e carregar | datas em um só formato
~mart | Data Mart | parte do armazém, de um assunto ou setor | arrecadação
aut6/1 volat | Errado: ele recebe novos dados; só não altera os antigos. | Em fevereiro, entram os dados de janeiro. Em março, os de fevereiro. Janeiro continua lá, sem mudar.
aut6/2 estre | Certo: dividir evita repetir, mas dá mais trabalho na consulta. | Para saber o departamento de um produto, a consulta passa por três tabelas. Na estrela, estaria tudo em uma só.
aut6/3 drill | Errado: é roll up, porque o detalhe diminui. | Doze números, um por mês, viram um número do ano. Subiu ao resumo. Se abrisse o ano em meses, desceria.
aut6/4 fato | Certo: é o centro do modelo. | A linha guarda: produto 7, loja 2, dia 1º, R$ 50. O nome do produto e o endereço da loja ficam nas dimensões.
aut6/5 inmon | Errado: isso é Inmon. | Kimball faz primeiro o armazém da arrecadação, depois o da fiscalização, e os liga. Inmon planejaria o da secretaria inteira antes.
aut6/6 slice | Certo: fixou uma só dimensão. | O cubo tem tempo, região e produto. Você corta a fatia de 2026 e vê uma tabela de região por produto.
aut6/7 oltp | Errado: isso é OLAP. | O caixa do mercado registra uma venda por segundo: OLTP. O gerente compara cinco anos de vendas: OLAP.
aut6/8 lenta | Certo: a linha antiga continua, com a data de fim. | A loja ficava em Taguatinga e foi para o Guará. Há duas linhas. As vendas antigas seguem contadas em Taguatinga.
mais7/1 etl | Certo: transformar é limpar e pôr no mesmo padrão. | Um sistema grava 01/02/26, e outro, 2026-02-01. Antes de guardar, tudo vira um formato só.
mais7/2 mart | Errado: está trocado. | O armazém geral tem dados de toda a secretaria. O de arrecadação, menor, só interessa a esse setor.
`);
  W("TI.bd", `
~chave | Chave primária e estrangeira | primária: única e nunca vazia. Estrangeira: aponta para outra tabela e pode repetir | CNPJ nas notas
~assoc | Muitos para muitos | cria uma tabela no meio, com as duas chaves | aluno, curso e matrícula
~norma | Formas normais | 1ª: um valor por célula. 2ª: nada depende de parte da chave. 3ª: nada depende de quem não é chave | cidade da loja
~acid | Atomicidade | tudo ou nada | transferência bancária
~havin | WHERE e HAVING | WHERE filtra linhas, antes. HAVING filtra grupos, depois | lojas com total acima de 100
~integ | Integridade referencial | não deixa registro apontando para o vazio | empresa com notas
~model | Modelos | conceitual: ideia. Lógico: tabelas. Físico: arquivos do sistema usado | contribuinte emite nota
aut7/1 chave | Errado: isso vale para a chave primária. | A empresa emitiu 500 notas. O CNPJ dela se repete nas 500 linhas da tabela de notas. É chave estrangeira.
aut7/2 assoc | Certo: uma coluna não guarda vários valores. | Ana faz dois cursos, e cada curso tem 30 alunos. A tabela de matrícula guarda um par por linha: Ana e Direito, Ana e Economia.
aut7/3 norma | Errado: chave de uma coluna só não tem partes. | A tabela de notas tem só o número como chave. Nada pode depender de “meio número”. A 2ª forma já está cumprida.
aut7/4 acid | Certo: não existe meio serviço. | Você transfere R$ 100. Saiu da sua conta, e a luz caiu. O sistema desfaz a saída. O dinheiro volta.
aut7/5 norma | Certo: a cidade depende da loja, que não é a chave. | A loja 5 aparece em mil notas, com a cidade ao lado. Se ela mudar, seriam mil correções. Com uma tabela de lojas, é uma só.
aut7/6 havin | Errado: para grupos, usa-se HAVING. | Quer as lojas que venderam mais de R$ 100 no total. Primeiro soma por loja, depois filtra. O filtro depois da soma é HAVING.
aut7/7 integ | Certo: as notas ficariam sem dona. | Alguém tenta apagar uma empresa com dez notas. O sistema recusa. Sem isso, haveria dez notas de ninguém.
mais7/1 chave | Errado: chave primária nunca fica vazia. | Na tabela de empresas, a chave é o CNPJ. Uma linha sem CNPJ não poderia ser achada nem distinguida das outras.
mais7/2 norma | Certo: cada célula deve ter um valor só. | A célula guarda “9999-1111; 8888-2222”. Procurar por um dos números fica difícil. Cria-se uma tabela só de telefones.
mais7/3 model | Certo: ele descreve a ideia, e não o programa. | O desenho “contribuinte emite nota” serve para qualquer sistema de banco. É como a planta da casa antes de escolher o tijolo.
`);
  W("TI.so", `
~chmod | Permissões | leitura 4, gravação 2, execução 1; ordem: dono, grupo, outros | 754
~arras | Arrastar no Windows | mesma unidade: move. Unidades diferentes: copia | do C: ao pen drive
~maius | Maiúsculas no Linux | nomes com letra diferente são arquivos diferentes | Relatorio e relatorio
~grep | grep e find | grep procura dentro do arquivo; find procura o arquivo | palavra “erro”
~virtu | Memória virtual | usa o disco quando falta memória; é mais lenta | muitas abas
~deadl | Deadlock | um espera o outro; só existe com quatro condições juntas | impressora e scanner
~pasta | Pastas do Linux | /home: usuários. /usr: programas. /etc: configuração. /var: registros | /home/ana
~tempo | Vários processos | o sistema divide o tempo do processador em fatias | música e navegador
~threa | Threads | partes de um processo que dividem a mesma memória | digitar e corrigir
~shell | Kernel e shell | kernel fala com a máquina; shell recebe seus comandos | você digita ls
aut8/1 chmod | Certo: 5 é 4 + 1, leitura e execução. | O dono, com 7, faz tudo. O grupo, com 5, lê e executa. Os outros, com 4, só leem.
aut8/2 arras | Errado: entre unidades diferentes, ele copia. | Você arrasta uma foto do C: para o pen drive. Ela fica nos dois. Se arrastasse para outra pasta do C:, sairia da primeira.
aut8/3 maius | Errado: para o Linux, são dois arquivos diferentes. | Na mesma pasta, Ana cria “Relatorio.txt” e “relatorio.txt”. O Linux guarda os dois. O Windows, em regra, avisaria que já existe.
aut8/4 grep | Certo: ele olha o conteúdo. | Há cem arquivos de registro, e você quer os que têm a palavra “erro”. Usa grep. Para achar pelo nome do arquivo, usaria find.
aut8/5 virtu | Errado: dá mais espaço, mas é mais lenta. | Com 4 GB de memória e 20 abas, o computador usa o disco. As abas continuam abertas, mas tudo fica arrastado.
aut8/6 deadl | Certo: sem uma das quatro condições, o travamento não acontece. | Ana segura a impressora e espera o scanner; Beto, o contrário. Se todos pegarem primeiro a impressora, isso não ocorre.
seec2020/64 pasta | Errado: está trocado. | =
sefazce2021/30 tempo | Certo: a troca é tão rápida que parecem juntos. | =
mais5/1 chmod | Certo: 6 é ler e gravar, 4 é ler e 0 é nada. | O relatório é seu: você lê e altera. A equipe só lê. O resto do órgão nem abre.
mais5/2 threa | Errado: elas dividem a memória do processo. | No editor de texto, uma thread recebe o que você digita, e outra corrige. As duas veem o mesmo texto.
mais5/3 pasta | Certo: é a pasta de configuração. | O administrador quer mudar uma configuração da rede: vai a /etc. A foto da Ana está em /home. O registro de erros, em /var.
mais5/4 shell | Errado: quem fala com a máquina é o kernel. | Você digita “ls”. O shell entende o pedido e o passa ao kernel, que lê o disco. O shell é o balcão; o kernel, o depósito.
`);
  W("TI.gp", `
~valor | Valor agregado | feito menos previsto: prazo. Feito menos gasto: custo. Negativo é ruim | 80 − 100 e 80 − 90
~criti | Caminho crítico | sequência mais longa, sem folga | 9, e não 7
~scrum | Papéis do Scrum | Product Owner: ordem do que fazer. Scrum Master: método. Desenvolvedores: fazem | nota fiscal primeiro
~pacot | Pacote de trabalho | menor parte da estrutura analítica | tela de login
~compr | Compressão | mais recursos para acabar antes; custa mais | hora extra
~proje | Projeto e operação | um acaba; a outra se repete | criar o sistema; usá-lo
~termo | Termo de abertura | autoriza o projeto e nomeia o gerente | “Nota digital”, gerente Ana
~beta | Estimativa de três pontos | beta: (O + 4 × M + P) ÷ 6. Triangular: média simples | 4, 5 e 12: 6 dias
~retro | Retrospectiva e revisão | retrospectiva: como trabalhamos. Revisão: o produto | testes demoram
~grupo | Grupos não são fases | os cinco se repetem em cada fase | fase de testes tem começo e fim
aut9/1 valor | Certo: as duas contas dão negativo. | O plano era ter 100 prontos. Há 80, e já se gastaram 90. Falta serviço e sobra gasto.
aut9/2 criti | Errado: é a de maior duração. | Pintar leva 7 dias, e a parte elétrica, 9, ao mesmo tempo. A casa só fica pronta em 9.
aut9/3 scrum | Errado: quem dá a ordem é o Product Owner. | O Product Owner diz: primeiro a emissão de nota, depois o relatório. O Scrum Master só cuida para o método funcionar.
aut9/4 pacot | Certo: é o ponto em que se consegue estimar e controlar. | O sistema se divide em módulos. O módulo de acesso se divide em telas. A tela de login é o pacote de trabalho.
aut9/5 compr | Certo: paga-se para ganhar tempo. | Para entregar dois dias antes, a equipe faz hora extra. O prazo cai, e a conta sobe R$ 3 mil.
aut9/6 proje | Errado: é operação, porque se repete todo mês. | Criar o programa que lê as declarações levou um ano e acabou: projeto. Rodá-lo todo mês é operação.
mais7/1 termo | Certo: é a certidão de nascimento do projeto. | O secretário assina: “Fica criado o projeto Nota digital, com Ana como gerente”. A partir daí, ela pode pedir gente e dinheiro.
mais7/2 beta | Errado: dá 6 dias. | A conta é 4 + 4 × 5 + 12 = 36. Dividido por 6, dá 6. O 7 é a média simples, (4 + 5 + 12) ÷ 3.
mais7/3 retro | Certo: olha o jeito de trabalhar, e não o produto. | O time percebe que os testes demoram e decide automatizá-los na próxima etapa. Isso é retrospectiva.
mais7/4 grupo | Errado: eles se repetem e se misturam. | A fase de testes também é autorizada, planejada, feita, acompanhada e encerrada. Os cinco grupos cabem dentro dela.
`);
  W("TI.bpm", `
~gatew | Desvios do BPMN | exclusivo (X): um caminho. Paralelo (+): todos | pagar e avisar juntos
~mensa | Setas | mensagem, tracejada: entre participantes. Sequência: dentro do mesmo | contribuinte envia documento
~bpm | BPM e BPMS | BPM é a gestão dos processos; BPMS é o programa | dá para fazer no papel
~tipos | Tipos de processo | primário: atende o cliente. Suporte: ajuda os outros | comprar computador
~asis | AS-IS e TO-BE | como está; como vai ficar | 12 passos viram 5
~reeng | Reengenharia e Kaizen | mudar tudo de uma vez; melhorar aos poucos | acabar com o balcão
~raia | Piscina e raia | piscina: participante. Raia: setor dele | Secretaria e Atendimento
~event | Círculos | início: borda fina. Meio: dupla. Fim: grossa | restituição paga: grossa
~efici | Eficiência, eficácia e efetividade | gastar bem; cumprir a meta; mudar a realidade | 8 em vez de 10 servidores
~proce | Processo e projeto | processo se repete; projeto acaba | analisar pedidos; implantar sistema
aut10/1 gatew | Errado: o paralelo segue todos os caminhos. | Aprovado o pedido, o setor paga e avisa o cidadão ao mesmo tempo: paralelo. Se fosse aprovar ou negar, seria exclusivo.
aut10/2 mensa | Certo: a seta comum não passa de um participante a outro. | O contribuinte e a Secretaria estão em piscinas separadas. O envio do documento é uma seta tracejada entre elas.
aut10/3 bpm | Errado: é um jeito de administrar; o programa é o BPMS. | A equipe desenha o processo no papel, corta três assinaturas e melhora o prazo. Fez BPM sem programa nenhum.
aut10/4 tipos | Certo: eles sustentam quem atende. | O setor de compras adquire computadores para o atendimento. O cidadão não vê as compras, mas depende delas.
aut10/5 asis | Certo: “como é” e “a ser”. | Hoje, o pedido passa por 12 mesas: AS-IS. O novo desenho tem 5: TO-BE.
aut10/6 reeng | Errado: isso é melhoria contínua; a reengenharia é radical. | Em vez de encurtar a fila aos poucos, o órgão acaba com o balcão e refaz o serviço pela internet. É reengenharia.
mais7/1 raia | Certo: a raia mostra quem faz cada tarefa. | =
mais7/2 event | Errado: a borda grossa é do fim. | O desenho começa em um círculo fino, “pedido recebido”, e acaba em um círculo grosso, “restituição paga”.
mais7/3 efici | Certo: o resultado é o mesmo, e o gasto, menor. | O setor julgava mil processos por mês com dez servidores. Agora julga os mesmos mil com oito. Ficou mais eficiente.
mais7/4 proce | Errado: isso é projeto. | Analisar pedidos de restituição todo dia é processo. Implantar o novo sistema, que acaba em junho, é projeto.
`);
  W("TI.cont", `
~rto | RTO e RPO | RTO: tempo para voltar. RPO: quanto dado se aceita perder | 4 horas; 1 hora
~incre | Backup incremental | guarda o que mudou desde o último de qualquer tipo; precisa de todos | domingo + seg + ter + qua
~difer | Backup diferencial | guarda tudo desde o completo; bastam dois | domingo + quarta
~mtpd | Tempo máximo tolerável | depois dele, o dano é inaceitável; o RTO tem de ser menor | volta em 4, aguenta 8
~sites | Locais reserva | hot: pronto. Warm: meio pronto. Cold: só espaço e energia | sala vazia
~dispo | Disponibilidade | tempo funcionando ÷ tempo total | 99 ÷ 100
~bia | Análise de impacto | diz o que é crítico e em quanto tempo dói; vem antes do plano | nota: 1 hora
~regra | Regra 3-2-1 | três cópias, dois tipos de mídia, uma fora | servidor, disco e nuvem
aut11/1 rto | Errado: esse é o RTO; o RPO mede dado perdido. | O sistema cai às 15h. Se deve voltar até as 19h, o RTO é 4 horas. Se a última cópia é das 14h, perde-se 1 hora: isso é RPO.
aut11/2 incre | Certo: cada um guarda só um pedaço. | O completo é de domingo, e a falha, na quinta. Precisa de domingo, segunda, terça e quarta. Se a de terça estragar, para ali.
aut11/3 mtpd | Certo: tem de voltar antes de o dano ficar grave. | O órgão aguenta 8 horas sem emitir nota. O plano prevê voltar em 4. Sobram 4 horas de folga para imprevistos.
aut11/4 sites | Errado: esse é o hot site. | O prédio principal pega fogo. No cold site, há uma sala com tomadas, e levará dias. No hot site, tudo já está ligado.
aut11/5 dispo | Certo: 99 ÷ (99 + 1). | A cada 100 horas, o sistema funciona 99 e fica 1 em conserto. Está no ar 99% do tempo.
aut11/6 bia | Certo: ela mostra o que não pode esperar. | A análise mostra que a emissão de nota só aguenta 1 hora parada, e o atendimento, 2 dias. A nota volta primeiro.
mais9/1 difer | Errado: bastam o completo e o último diferencial. | O completo é de domingo, e a falha, na quinta. O diferencial de quarta já tem tudo desde domingo. Usam-se só esses dois.
mais9/2 regra | Certo: se um lugar queimar, sobra outro. | Os dados estão no servidor, em um disco externo e na nuvem. Se o prédio pegar fogo, a cópia da nuvem salva.
mais9/3 rto | Certo: é o prazo para voltar a funcionar. | =
mais9/4 bia | Errado: a análise vem primeiro. | Sem saber o que é mais urgente, o plano poderia salvar primeiro o relatório anual e deixar parada a nota fiscal.
`);
  W("TI.seg", `
~cia | Confidencialidade, integridade e disponibilidade | só lê quem pode; ninguém altera; está lá quando precisa | nota de 100 vira 10
~dois | Dois fatores | tipos diferentes: algo que sabe, que tem ou que é | senha + token
~worm | Worm e vírus | worm anda sozinho pela rede; vírus precisa que abram o arquivo | mil máquinas em uma noite
~iso | ISO 27001 e 27002 | 27001: exigências, certifica. 27002: orientações | “deve” e “convém”
~ranso | Ransomware | tranca os arquivos e pede resgate | cópia desligada salva
~vulne | Vulnerabilidade e ameaça | vulnerabilidade: fraqueza. Ameaça: quem pode usá-la | porta sem tranca e ladrão
~firew | Firewall | filtra o que entra e sai; só funciona se tudo passar por ele | roteador escondido
~vpn | VPN | túnel protegido dentro da internet | trabalho de casa
~ids | IDS e IPS | IDS avisa. IPS bloqueia | alarme e porta
~repud | Não repúdio | o autor não pode negar o que fez | declaração assinada
aut12/1 cia | Errado: alterar fere a integridade. | Alguém entra no sistema e muda a nota de R$ 100 para R$ 10. Se só tivesse olhado, sem mudar, feriria a confidencialidade.
aut12/2 dois | Certo: as duas são coisas que a pessoa sabe. | Senha e nome da mãe: um fator só. Senha e código no celular: dois, porque um se sabe e o outro se tem.
aut12/3 worm | Certo: ele se espalha sozinho. | À noite, sem ninguém nos computadores, o worm passa de uma máquina a outra pela rede. Um vírus esperaria alguém abrir o arquivo.
aut12/4 iso | Errado: quem certifica é a 27001. | A empresa quer o selo de segurança. É avaliada pela 27001. Usa a 27002 como guia para saber como fazer.
aut12/5 ranso | Certo: o que está desligado não é trancado. | O ataque trancou o servidor e o disco ligado a ele. O disco guardado no cofre ficou intacto e restaurou tudo, sem resgate.
aut12/6 vulne | Certo: é uma fraqueza; ameaça é quem a explora. | O computador sem atualização é a porta sem tranca. O invasor é o ladrão. Juntos, formam o risco.
sefazce2021/32 firew | Certo: ele só filtra o que passa por ele. | =
sefazce2021/34 vpn | Certo: quem espiar no caminho vê só dados embaralhados. | =
mais9/1 ids | Certo: um só avisa, e o outro também barra. | Às 3h, há mil tentativas de senha. O IDS manda um aviso ao técnico. O IPS corta a conexão na hora.
mais9/2 repud | Errado: isso é confidencialidade. | O contador assina a declaração com certificado digital. Depois, diz que não foi ele. Não adianta: a assinatura prova.
`);
  W("TI.min", `
~grupo | Agrupar e classificar | agrupar: sem respostas prontas. Classificar: com respostas prontas | quatro perfis; sonega ou não
~regra | Suporte e confiança | suporte: os dois itens sobre o total. Confiança: sobre os que têm o primeiro | 15 ÷ 100; 15 ÷ 20
~acura | Acurácia | acertos no total; engana quando um grupo é raro | 99% sem achar ninguém
~overf | Overfitting | decorou o treino e erra no novo | 99% e 60%
~crisp | CRISP-DM | negócio, dados, preparação, modelo, avaliação e uso | reduzir sonegação
~knn | k-means e k-NN | k-means forma grupos. k-NN olha os vizinhos já rotulados | 2 de 3 vizinhos
~kdd | KDD | caminho completo; a mineração é uma etapa | limpar antes de procurar
~preci | Precisão e revocação | dos apontados, quantos eram; dos que eram, quantos achou | 15 de 25; 15 de 20
~regre | Regressão | prevê número; classificação prevê categoria | R$ 1,8 bilhão
~olap | OLAP | a pessoa pergunta; na mineração, o programa descobre | vendas por região
aut13/1 grupo | Errado: ele trabalha sem respostas prontas. | O programa recebe dados de mil empresas e as separa em quatro grupos parecidos. Ninguém disse antes quais grupos existiam.
aut13/2 regra | Certo: 15 ÷ 20 = 75%. | Vinte pessoas levaram pão. Quinze delas também levaram leite. Quem leva pão leva leite em 75% das vezes.
aut13/3 acura | Certo: basta chutar sempre o grupo maior. | De cem empresas, uma sonega. O modelo diz que nenhuma sonega. Acerta 99% e não serve para nada.
aut13/4 overf | Certo: decorou em vez de aprender. | O aluno decora as respostas da lista e tira 10 nela. Na prova, com perguntas novas, tira 4. O modelo faz igual.
aut13/5 crisp | Errado: começa por entender o negócio. | Antes de mexer em dados, a equipe pergunta: o que a secretaria quer? Reduzir a sonegação. Só depois procura os dados.
aut13/6 knn | Errado: esse é o k-NN. | Chega uma empresa nova. O k-NN olha as três mais parecidas: duas sonegam. Conclui que ela também deve sonegar.
mais9/1 kdd | Certo: há etapas antes e depois dela. | Primeiro se limpam um milhão de notas. Depois se procuram padrões, que é a mineração. Por fim, alguém interpreta.
mais9/2 preci | Errado: 60% é a precisão. | O modelo acusou 25, e 15 eram culpados: precisão de 60%. Se havia 20 culpados ao todo, ele achou 15: revocação de 75%.
mais9/3 regre | Certo: o resultado é um número. | “A arrecadação será de R$ 1,8 bilhão”: regressão. “Esta empresa tem risco alto”: classificação.
mais9/4 olap | Errado: quem pergunta é a pessoa. | O analista pede vendas por região e recebe a tabela: OLAP. A mineração é que diria, sem ninguém perguntar, que pão e leite andam juntos.
`);
  W("TI.hw", `
~cache | Cache | memória pequena e rápida, perto do processador | conta repetida
~virtu | Memória virtual | pedaço do disco usado como memória; muito mais lento | muitas abas
~bits | Bits e bytes | 1 byte = 8 bits | 80 megabits = 10 megabytes
~raid | RAID | 0: divide, sem proteção. 1: espelha, metade útil. 5: aguenta uma falha | dois discos de 1 TB
~ssd | SSD e HD | SSD: chips, sem peças móveis, mais rápido. HD: disco que gira | notebook que cai
~ram | RAM | perde tudo ao desligar | texto não salvo
~orden | Ordem de velocidade | registrador, cache, RAM, SSD, HD; em tamanho, o contrário | bytes e gigabytes
~cpu | Partes do processador | ULA: contas e comparações. Controle: coordena | 5 > 3
aut14/1 cache | Certo: evita buscar longe o que se usa sempre. | É como deixar o sal na bancada, e não na despensa. O processador acha ali o que acabou de usar.
aut14/2 virtu | Errado: usa o disco, que é muito mais lento. | O notebook tem 4 GB de memória, e as abas pedem 6. Os 2 que faltam ficam no disco. Funciona, mas arrastado.
aut14/3 bits | Certo: 80 ÷ 8 = 10. | O plano diz 80 megabits. O arquivo tem 600 megabytes. A 10 por segundo, baixa em 60 segundos.
aut14/4 raid | Errado: no RAID 0, um disco que falha perde tudo. | Metade do arquivo está em cada disco. Um queima, e a outra metade não serve para nada. No RAID 1, haveria cópia.
aut14/5 ssd | Certo: não há peça que balance. | Dois notebooks ligados caem da mesa. O com HD pode riscar o disco que gira. O com SSD tem mais chance de sair ileso.
aut14/6 ram | Errado: ela perde tudo. | Você digita três páginas sem salvar, e falta luz. O texto estava na memória e sumiu. O que foi salvo está no SSD.
seec2020/63 ssd | Certo: por isso um substitui o outro no mesmo lugar. | =
mais5/1 orden | Certo: quanto mais perto do processador, mais rápido e menor. | O registrador é a sua mão: pega na hora, mas cabe pouco. A memória é a mesa. O disco é o armário.
mais5/2 cpu | Errado: quem calcula é a unidade lógica e aritmética. | O programa pergunta se 5 é maior que 3. A ULA responde. A unidade de controle só mandou fazer a pergunta.
mais5/3 raid | Certo: o segundo é cópia do primeiro. | Compram-se dois discos de 1 terabyte. Cabe só 1 de fotos, porque o outro repete tudo. Um queima, e nada se perde.
mais5/4 bits | Errado: leva 8 segundos. | O arquivo tem 100 megabytes, ou 800 megabits. A conexão passa 100 megabits por segundo. São 8 segundos.
`);
  W("TI.aud", `
~simul | Técnicas de teste | simulação paralela: dados reais em programa do auditor. Teste integrado: empresa fictícia no sistema real | recalcular a folha
~contr | Tipos de controle | preventivo: impede. Detectivo: descobre. Corretivo: conserta | registro de acesso
~segre | Segregação de funções | quem faz não aprova | analista e implantação
~papel | Papel do auditor | recomenda e depois confere; quem corrige é o gestor | seis meses depois
~geral | Controle geral e de aplicativo | geral: todo o ambiente. Aplicativo: um sistema | acesso à sala; validar CPF
~cobit | COBIT 2019 | governança dá o rumo; gestão executa | conselho e diretoria
~audit | Auditoria de sistemas | exame independente para ver se os controles funcionam | contas de demitidos
~trilh | Trilha de auditoria | registro de quem fez, o quê e quando; ninguém deve poder alterar | 23h12
aut15/1 simul | Errado: ela usa dados reais, em programa do próprio auditor. | O auditor pega a folha real de maio, recalcula no programa dele e compara com o sistema. Achou R$ 3 mil de diferença.
aut15/2 contr | Certo: descobre depois que aconteceu. | O chefe olha os registros do mês e vê um acesso às 3h da manhã. O controle não impediu, mas revelou.
aut15/3 segre | Certo: uma pessoa só pode esconder o que fez. | O analista inclui um trecho que desvia centavos e ele mesmo põe no ar. Se outro precisasse aprovar, veria.
aut15/4 papel | Errado: quem corrige é o gestor. | O auditor aponta senhas fracas. O setor de TI muda a regra. Se o auditor mudasse, depois teria de fiscalizar a si mesmo.
aut15/5 geral | Certo: o geral é a base dos outros. | O sistema recusa CPF inválido. Mas todos sabem a senha do administrador e podem desligar essa regra. O controle perdeu o valor.
aut15/6 cobit | Certo: uma decide o rumo, e a outra faz acontecer. | O conselho decide investir em segurança e acompanha. A diretoria compra, instala e mantém. São papéis separados.
seec2020/70 audit | Certo: é exatamente para isso que ela serve. | =
mais5/1 geral | Certo: um protege tudo, e o outro, um só sistema. | A porta com crachá protege todos os servidores da sala. A checagem do CPF protege só o cadastro.
mais5/2 simul | Certo: ele compara o resultado com o esperado. | O auditor cria a “Loja Teste” no sistema real e lança uma venda. O imposto devia ser R$ 180. Confere e depois estorna.
mais5/3 trilh | Errado: nem o administrador deve poder mudar. | O registro mostra que o administrador apagou uma multa às 23h12. Se ele pudesse editar o registro, ninguém saberia.
mais5/4 papel | Errado: falta acompanhar se corrigiram. | O relatório saiu em janeiro. Em julho, o auditor volta e confere se as senhas antigas foram bloqueadas.
`);
})();
