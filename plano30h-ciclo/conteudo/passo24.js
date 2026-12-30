/* Explicação passo a passo dos pontos de Tecnologia da Informação, parte 1. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("TI.net", `
@intra|Internet, intranet e extranet
| Rede | Quem entra | Exemplo |
| **Internet** | Todos | Site de notícias |
| **Intranet** | Só os **internos** | Portal do servidor |
| **Extranet** | Parceiros convidados | Fornecedor vê o pedido |
As três usam a **mesma tecnologia**: navegador, páginas, protocolos.
ex: Rua, sala da sua casa, e a varanda aonde o entregador pode chegar.
1. O servidor em casa quer entrar na intranet.
2. Usa a **VPN**: túnel cifrado pela internet.
! "Intranet não pode ter acesso à internet." Pode.
! Web é um **serviço** da internet, não sinônimo.
= INTRA dentro, EXTRA convidado.
@smtp|Protocolos do e-mail
| Protocolo | Faz | Lembrete |
| **SMTP** | **Envia** | Sua Mensagem Tá Partindo |
| **POP3** | Recebe e, em geral, **baixa** | Puxa Os Papéis |
| **IMAP** | Recebe e **mantém** no servidor | Igual em todo aparelho |
1. Leu no celular com IMAP: aparece lido no computador.
2. Com POP3, em geral, a mensagem sai do servidor para um aparelho só.
ex: POP3 é levar a carta para casa; IMAP é ler na caixa postal.
Webmail: você usa o navegador (HTTPS), mas os servidores conversam por SMTP.
! Marcar IMAP para **enviar**.
= S de Sai.
@dns|DNS e DHCP
| Serviço | Pergunta | Exemplo |
| **DNS** | Qual o **número** deste nome? | exemplo.gov.br vira 200.1.2.3 |
| **DHCP** | Que número **eu** uso? | O notebook ganha 192.168.0.15 |
1. Ligo o notebook: o DHCP me dá um IP.
2. Digito o site: o DNS acha o IP dele.
3. A página abre.
ex: DNS é a agenda de contatos; DHCP é a recepção que entrega o crachá.
Sinal de DNS fora do ar: pelo número abre, pelo nome não.
! Trocar os dois.
= N de Nome; H de Hóspede.
@tcp|TCP e UDP
| Ponto | TCP | UDP |
| Confere a entrega? | **Sim** | Não |
| Ordem | Garante | Não |
| Velocidade | Menor | **Maior** |
| Uso | Arquivo, página, e-mail | Vídeo ao vivo, voz, jogo |
1. Num arquivo, um pedaço perdido estraga tudo: TCP.
2. Numa chamada, um chiado passa: UDP.
ex: Carta registrada x falar no megafone.
Os dois estão na camada de **transporte**.
! "UDP é inútil por não garantir." Serve quando a pressa vale mais.
= TCP: Tem Certeza, Parceiro.
@ip|Endereço IP
| Versão | Bits | Aparência |
| **IPv4** | **32** | 192.168.0.1 |
| **IPv6** | **128** | 2001:db8::1 |
Por que de 0 a 255? São 4 partes de 8 bits, e 8 bits formam 256 valores, começando do zero.
| Endereço | Vale? |
| 200.10.1.255 | A forma, sim |
| 300.10.1.1 | **Não**: passou de 255 |
| 10.1.1 | Não: faltou uma parte |
ex: Os números do IPv4 acabaram, por isso veio o IPv6.
! IPv6 com 64 bits.
= 4 partes de 8: 32. O novo é 4 vezes maior: 128.
@cookie|Cookies e cache
| Item | Guarda | Para quê |
| **Cookie** | Texto pequeno | Lembrar **você**: sessão, carrinho |
| **Cache** | Cópias de imagens e páginas | Abrir **mais rápido** |
1. Deixei o tênis no carrinho e fechei.
2. Volto amanhã: ele está lá. Foi o cookie.
ex: Cookie é o crachá; cache é a cópia guardada na gaveta.
Não é programa, então **não é vírus**. Mas pode seguir seus hábitos.
! "Apagar cookies apaga o histórico." São coisas separadas.
= Cookie lembra, cache acelera.
@anon|Janela anônima
| Quem | Continua vendo? |
| Outra pessoa no **mesmo computador**, depois | **Não** |
| Provedor de internet | Sim |
| O chefe, na rede do trabalho | Sim |
| O site visitado | Sim |
Ao fechar, somem histórico, cookies e formulários. Ficam **downloads** e **favoritos**.
ex: Limpar as pegadas da sua casa não apaga as câmeras da rua.
Atalhos: Ctrl+Shift+N (Chrome e Edge); Ctrl+Shift+**P** (Firefox).
! "Navegação anônima esconde o IP" ou "protege contra vírus".
= Anônima só para quem usa o mesmo aparelho.
@cco|Para, Cc e Cco
| Campo | Os outros veem? |
| Para | Sim |
| Cc | Sim |
| **Cco** | **Não** |
Ana manda: Para Beto, Cc Caio, Cco Duda.
1. Beto e Caio não sabem de Duda.
2. Duda vê Beto e Caio, e não veria outros ocultos.
3. Beto clica em "Responder a todos": vai a Ana e Caio. **Duda não recebe**.
ex: Aviso a 200 contribuintes em Cco: ninguém ganha a lista de e-mails.
! Dizer que o oculto recebe as respostas a todos.
= O de Oculto.
@busca|Operadores de busca
| Quero | Digito |
| Frase exata | "fato gerador" |
| Tirar uma palavra | jaguar -carro |
| Só um site | site:df.gov.br |
| Só um tipo | filetype:pdf |
Juntando:
1. Assunto: itcd
2. Só do governo do DF: site:df.gov.br
3. Só PDF: filetype:pdf
4. Resultado: itcd site:df.gov.br filetype:pdf
ex: Funis: cada operador estreita mais.
! Pôr **espaço** depois dos dois-pontos ou do sinal de menos: perde o efeito.
= Aspas exato, menos tira, site onde, filetype o quê.
@nuvem|IaaS, PaaS e SaaS
| Modelo | Recebo | Eu cuido de |
| **IaaS** | Máquina e rede | Sistema, programa, dados |
| **PaaS** | Plataforma para programar | Programa, dados |
| **SaaS** | Programa **pronto** | Só o uso |
ex: Pizza: IaaS alugo a cozinha; PaaS a massa vem pronta; SaaS peço a pizza.
1. E-mail no navegador: SaaS.
2. Servidor virtual: IaaS.
Nuvem **pública**, **privada**, **comunitária** e **híbrida** é outra classificação: quem pode usar.
! Chamar de PaaS o editor de texto on-line: é SaaS.
= I de Infra, P de Programador, S de Só usar.
`);
  P("TI.so", `
@ker|Kernel e shell
| Parte | Fala com | Exemplo |
| **Kernel** (núcleo) | O **hardware** | Linux, em sentido estrito |
| **Shell** (casca) | **Você** | Bash, PowerShell |
1. Digito: ls.
2. O shell entende o comando.
3. Pede ao kernel que leia o disco.
4. Mostra a lista.
ex: Shell é o garçom; kernel, o cozinheiro.
! "O shell gerencia a memória." Quem gerencia é o kernel.
= Núcleo dentro, casca fora.
@thr|Processo e thread
| Ponto | Processo | Thread |
| O que é | Programa **em execução** | Linha **dentro** dele |
| Memória | Própria | **Divide** com as irmãs |
| Criar | Mais pesado | Mais leve |
1. Abro o editor: um processo.
2. Uma thread recebe o que digito, outra corrige, outra salva.
ex: Casa e moradores: os moradores dividem a cozinha.
Estados: **pronto** (espera a vez), **executando**, **bloqueado** (espera o disco, por exemplo).
! "Programa e processo são a mesma coisa": programa parado no disco não é processo.
= Processo é a casa, thread é quem mora.
@mv|Memória virtual
Falta RAM: o sistema usa um pedaço do **disco** como se fosse RAM.
| Lugar | Velocidade |
| RAM | Alta |
| Disco | Muito menor |
1. Tenho 8 GB de RAM e programas que pedem 11.
2. O que não está em uso vai para o disco: 3 GB.
3. Quando preciso, volta: por isso a lentidão.
ex: Mesa cheia: guardo papéis na gaveta e busco quando preciso.
! "Memória virtual aumenta a velocidade." Só evita que falte espaço.
! Não confundir com **cache**, que acelera.
= Gaveta: cabe mais, anda menos.
@dead|Deadlock
Todos esperam, ninguém anda. Precisa das **quatro** juntas:
| Condição | No trânsito |
| **Exclusão mútua** | Um carro por vaga |
| **Posse e espera** | Seguro a minha e quero a sua |
| **Não preempção** | Ninguém pode me tirar |
| **Espera circular** | A espera B, que espera A |
ex: Dois carros de frente em rua estreita.
1. Quebrou **uma** condição: não há deadlock.
2. Exemplo: o guarda manda um dar ré (acaba a não preempção).
! Dizer que basta uma das quatro.
= As quatro travam; tire uma e solta.
@case|Maiúsculas importam no Linux
| Sistema | Nota.txt e nota.txt |
| **Linux** | **Dois** arquivos |
| Windows | O mesmo nome, em regra |
1. No Linux, digito: LS. Erro.
2. Digito: ls. Funciona.
ex: Senha: letra trocada, porta fechada.
Outras diferenças: a raiz é / no Linux e C:\\ no Windows; o administrador do Linux é o **root**.
! Item que cria "Relatorio" e "relatorio" na mesma pasta do Linux: pode.
= Linux lê letra por letra.
@arr|Arrastar arquivos
| Arrasto | Faz |
| Na **mesma** unidade | **Move** |
| Para **outra** unidade | **Copia** |
| Com **Ctrl** | Copia |
| Com **Shift** | Move |
| Com **Alt** | Cria atalho |
1. De Documentos para Imagens, no C: move.
2. Do C: para o pen drive: copia, e o original fica.
ex: Dentro de casa, mudo de lugar; para a casa do outro, levo uma cópia.
! Apagar do pen drive: em regra, **não** passa pela Lixeira.
= Mesma move, outra copia.
@mvc|O comando mv
| Comando | Efeito |
| mv a.txt b.txt | **Renomeia** a para b |
| mv a.txt /tmp | **Move** para a pasta |
| cp a.txt b.txt | Copia |
| rm a.txt | Apaga, sem lixeira |
O sistema decide: o destino é uma **pasta** que existe? Move. É um nome novo? Renomeia.
ex: Mudar de casa ou mudar de nome: nos dois casos a pessoa é uma só.
! Procurar outro comando para renomear: na prova, é o mv.
= MV: move e muda o nome.
@grep|grep e find
| Comando | Procura | Exemplo |
| **grep** | **Texto dentro** do arquivo | grep ICMS lei.txt |
| **find** | O **arquivo** | find /home -name lei.txt |
1. Quero as linhas que falam de ICMS: grep.
2. Não sei onde salvei a lei: find.
ex: Achar a palavra no livro x achar o livro na estante.
Com a barra vertical, a saída de um comando vai ao outro: listar processos e passar ao grep para filtrar.
! Usar grep para achar arquivo pelo nome.
= GREP Garimpa dentro; FIND, onde fica.
@chm|chmod 754
Valores: **r** ler = 4; **w** gravar = 2; **x** executar = 1.
| Quem | Número | Soma | Pode |
| Dono | 7 | 4 + 2 + 1 | rwx |
| Grupo | 5 | 4 + 1 | r-x |
| Outros | 4 | 4 | r-- |
ex: Dono faz tudo; colega lê e roda; visitante só lê.
1. Quer que só o dono leia e grave: 6, 0, 0: chmod 600.
! Trocar a ordem: é sempre **dono, grupo, outros**.
= 4 lê, 2 grava, 1 roda.
? Que número dá "dono lê e grava; grupo lê; outros nada"? => 4 + 2 = 6; depois 4; depois 0: chmod 640.
@etc|Pastas do Linux
| Pasta | Guarda | Lembrete |
| **/etc** | Configurações | O que Todos Configuram |
| **/home** | Pastas dos usuários | Casa |
| **/root** | Casa do administrador | Não é a raiz |
| **/var** | Logs, dados que variam | VARia |
| **/dev** | Dispositivos | DEVices |
| **/bin** | Comandos | BINários |
| **/tmp** | Temporários | TeMPorário |
ex: Mudar a configuração da rede: /etc. Ver quem tentou entrar: /var/log.
! Confundir **/** (raiz) com **/root**.
= etc configura, var registra.
`);
  P("TI.office", `
@mista|O cifrão
O **$** trava o que vem **logo depois** dele.
C1 tem =$A1+B$1. Copio para D3: andei **1 coluna** e **2 linhas**.
1. $A1: coluna A travada; linha 1 + 2 = 3. Fica **$A3**.
2. B$1: a coluna B vira C; linha 1 travada. Fica **C$1**.
3. Resultado: =$A3+C$1.
| Escrita | Trava |
| A1 | Nada |
| $A1 | Coluna |
| A$1 | Linha |
| $A$1 | Tudo |
ex: Cadeado na letra ou no número.
! Mudar a referência ao **recortar** e colar: aí ela não muda.
= Cifrão antes, travado depois.
? D2 tem =B$2*$C2. Copiando para E5, o que fica? => Andou 1 coluna e 3 linhas: =C$2*$C5.
@dois|Dois-pontos e ponto e vírgula
A1 = 10, A2 = 20, A3 = 30.
| Fórmula | Lê-se | Dá |
| =SOMA(A1:A3) | A1 **até** A3 | 60 |
| =SOMA(A1;A3) | A1 **e** A3 | 40 |
1. Dois-pontos: pega tudo no caminho.
2. Ponto e vírgula: só os citados.
ex: "De segunda **a** sexta" x "segunda **e** sexta".
! Misturado: =SOMA(A1:A2;A3) dá 60 também.
= Dois-pontos, "até"; ponto e vírgula, "e".
@contse|CONT.SE e SOMASE
Valores 10, 20 e 30; critério ">15".
| Função | Faz | Dá |
| **CONT.SE** | **Quantas** passam | 2 |
| **SOMASE** | **Soma** as que passam | 50 |
1. 10 passa? Não.
2. 20? Sim. 30? Sim.
3. Quantas: 2. Soma: 50.
ex: Quantas notas acima de mil? Quanto somam?
O critério vai **entre aspas** quando tem sinal.
! Trocar os resultados: a banca põe 50 no CONT.SE.
= CONTa cabeças, SOMA valores.
@procv|PROCV
A fórmula é PROCV(o que; onde; coluna; FALSO).
1. **O que**: 20.
2. **Onde**: A1:B3.
3. **Coluna** que devolve: 2, contada dentro da tabela.
4. **FALSO**: só se for **exato**.
| Último argumento | Aceita |
| **FALSO** ou 0 | Só igual |
| VERDADEIRO ou vazio | Aproximado; exige ordem crescente |
ex: Procurar o CPF (exato) x achar a faixa do imposto de renda (aproximado).
Limite: só olha para a **direita** da coluna procurada.
! Deixar vazio e achar que é exato.
= FALSO é para não aceitar parecido.
@atalho|Atalhos trocados
| Ação | Word em português | Writer |
| **Negrito** | Ctrl+**N** | Ctrl+B |
| **Salvar** | Ctrl+**B** | Ctrl+S |
| Sublinhado | Ctrl+S | Ctrl+U |
| Selecionar tudo | Ctrl+**T** | Ctrl+A |
Por quê: o Word brasileiro usou letras do português: N de negrito, T de tudo. O Writer manteve o inglês.
ex: Ctrl+B: num salva, no outro engrossa a letra.
! Ctrl+S no Word em português: **sublinha**, não salva.
= Word fala português; Writer, inglês.
@fmt|Formatos
| Tipo | LibreOffice | Microsoft |
| Texto | .od**t** | .docx |
| Planilha | .od**s** | .xlsx |
| Apresentação | .od**p** | .pptx |
A última letra vem do inglês: **t**ext, **s**preadsheet, **p**resentation.
1. Os dois programas abrem os formatos um do outro.
2. Parte do visual pode mudar.
ex: Relatório do Writer: relatorio.odt.
O ODF é padrão **aberto**. Com macro: .doc**m**, .xls**m**.
! Dizer que o Word não abre .odt.
= T texto, S planilha, P apresentação.
@secao|Só uma página deitada
1. Antes da tabela: **quebra de seção**, próxima página.
2. Depois da tabela: outra quebra de seção.
3. No meio, muda a orientação para paisagem.
| Quebra | Faz |
| De **página** | Só vai à próxima folha |
| De **seção** | Permite outra **configuração** |
ex: Cômodos separados por parede: cada um com sua cor.
Também serve para numeração e cabeçalho diferentes.
! Usar quebra de página: deita o documento inteiro.
= Seção separa as regras.
@estilo|Sumário automático
1. Marco cada capítulo com o estilo **Título 1**.
2. As partes, com **Título 2**.
3. Insiro o sumário: ele lê os estilos.
4. Mudou o texto: **atualizar** o sumário.
| Fiz | Entra no sumário? |
| Estilo Título 1 | Sim |
| Só negrito e letra grande | **Não** |
ex: O programa não vê "letra bonita"; vê a etiqueta.
Trocar a cor do estilo muda todos os títulos de uma vez.
! "O sumário se atualiza sozinho ao digitar."
= Etiqueta certa, sumário pronto.
## 2
@vazio|MÉDIA e célula vazia
| Células | Conta | Média |
| 10, vazio, 0 | (10 + 0) ÷ **2** | 5 |
| 10, 0, 0 | 10 ÷ 3 | 3,33 |
| 10, vazio, vazio | 10 ÷ 1 | 10 |
1. Vazio: não existe para a conta.
2. Zero: existe e vale zero.
ex: Quem faltou à prova sem nota x quem tirou zero.
Texto também é ignorado no intervalo.
! Dividir por 3 no primeiro caso.
= Vazio some, zero pesa.
@erros|Mensagens de erro
| Erro | Quer dizer | Conserto |
| **#DIV/0!** | Dividiu por zero ou vazio | Rever o divisor |
| **#N/D** | **N**ão **d**isponível: não achou | Rever o procurado |
| **#REF!** | A célula citada foi **apagada** | Refazer a fórmula |
| **#NOME?** | Função escrita errado | Corrigir |
| **#VALOR!** | Texto onde devia haver número | Corrigir o dado |
| **#####** | Coluna estreita | Alargar: não é erro |
ex: PROCV de um CPF que não está na lista: #N/D.
! Tratar ##### como falha de cálculo.
= Cada placa conta o defeito.
@dinam|Tabela dinâmica
Resume sem mexer no original.
1. 10 mil notas: data, loja, ICMS.
2. Arrasto **mês** para linhas e **ICMS** para valores.
3. Sai o total por mês.
| Mudou a origem | Tabela |
| Não faço nada | Fica **velha** |
| **Atualizo** | Fica certa |
ex: Foto da planilha: para ver a mudança, tire outra foto.
! "Atualiza sozinha na hora."
! "Altera os dados de origem."
= Resume, não mexe, precisa atualizar.
@mestre|Slide mestre
| Recurso | Alcance |
| **Slide mestre** | **Todos** os slides |
| Layout | Os slides daquele tipo |
| **Transição** | **Entre** slides |
| **Animação** | **Dentro** do slide |
1. Trocar o logotipo em 80 slides: um por um, ou no mestre, uma vez.
ex: Molde do bolo: mudou o molde, mudam todos.
F5: do começo. Shift+F5: do slide atual.
! Trocar transição e animação.
= Mestre manda em todos.
`);
  P("TI.seg", `
@cid|Confidencialidade, integridade, disponibilidade
| Letra | Pergunta | Quebra |
| **C** | Só quem pode **viu**? | Vazou a declaração |
| **I** | Ninguém **mudou**? | Alteraram o valor da nota |
| **D** | **Abre** quando preciso? | Site fora do ar |
1. O invasor leu e não mexeu: C.
2. Mudou a nota de 5 para 9: I.
3. Derrubou o site: D.
ex: Carta: ninguém leu, ninguém rasurou, chegou no dia.
! Chamar de integridade o vazamento.
! Autenticidade **não** está na tríade.
= Ver, mudar, usar.
@aut|Autenticidade
Garante **quem** é o autor.
| Princípio | Garante |
| Autenticidade | A **origem** |
| Integridade | O **conteúdo** |
| Não repúdio | Que o autor não negue |
1. E-mail "do banco" que não é do banco: fere a autenticidade.
2. E-mail do banco alterado no caminho: fere a integridade.
ex: Assinatura no quadro diz quem pintou, não se alguém retocou.
! Confundir com **autenticar** usuário por senha: a ideia é parecida, aplicada à pessoa.
= Autor autêntico.
@rep|Não repúdio
Também se chama **irretratabilidade**. O autor não pode dizer "não fui eu".
| Meio | Dá não repúdio? |
| **Assinatura digital** | Sim |
| Senha compartilhada | Não |
| Criptografia simétrica | Não: os dois têm a mesma chave |
1. Ana assina com a chave privada, que só ela tem.
2. A assinatura confere com a pública dela.
3. Logo, foi ela.
ex: Impressão digital no contrato.
! Dizer que cifrar já impede a negação.
= Assinou, assumiu.
@fat|Fatores diferentes
| Fator | Exemplo |
| **Sabe** | Senha, PIN, pergunta secreta |
| **Tem** | Celular, token, cartão |
| **É** | Digital, rosto |
1. Senha + PIN: dois segredos, **um** fator.
2. Senha + código do celular: **dois**.
3. Cartão + digital: dois.
ex: Duas chaves iguais não são mais seguras; chave e alarme são.
! Contar quantas etapas, em vez de quantos **tipos**.
= Sei, tenho, sou.
@ris|Ameaça, vulnerabilidade, risco
| Termo | É | Na casa |
| **Ativo** | O que vale | A TV |
| **Ameaça** | Pode causar dano | O ladrão |
| **Vulnerabilidade** | A **fraqueza** | A porta sem tranca |
| **Risco** | Chance × estrago | Porta aberta em rua perigosa |
| **Incidente** | Aconteceu | O furto |
ex: Não mando no ladrão, mas mando na tranca.
1. Atualizar o sistema: tira a **vulnerabilidade**.
2. Seguro: **transfere** o risco.
! Chamar o invasor de vulnerabilidade.
= Ameaça é quem ataca; fraqueza está em mim.
@mal|Vírus, worm e cavalo de Troia
| Praga | Como se espalha |
| **Vírus** | Precisa de **arquivo** e de alguém **abrir** |
| **Worm** | **Sozinho**, pela rede |
| **Cavalo de Troia** | Você instala achando que é útil |
| Bot | Obedece a comando de longe |
1. Abri o anexo e os arquivos foram infectados: vírus.
2. A rede inteira caiu sem ninguém clicar: worm.
ex: Vírus pega carona; worm tem pernas.
! "Worm precisa ser executado pelo usuário."
= Vírus viaja no arquivo; worm, na rede.
@ran|Ransomware
Sequestro: **cifra** seus arquivos e pede **resgate**.
| Princípio atingido | Por quê |
| **Disponibilidade** | Você não consegue abrir |
| Confidencialidade | Se também roubaram os dados |
1. Chega por e-mail falso ou falha sem correção.
2. Defesa que salva: **backup** desconectado.
3. Pagar não garante a volta.
ex: Trocaram a fechadura da sua casa e vendem a chave.
! Achar que antivírus recupera os arquivos.
! Backup ligado à mesma rede é cifrado junto.
= Ransom é resgate.
@ids|IDS e IPS
| Ferramenta | Faz |
| **Firewall** | Porteiro: regra de entrada e saída |
| **IDS** | **D**etecta e **avisa** |
| **IPS** | **P**revine: avisa e **bloqueia** |
| Antivírus | Procura programa malicioso |
1. Ataque à meia-noite.
2. IDS: manda alerta.
3. IPS: corta a conexão.
ex: Câmera x segurança na porta.
Risco do IPS: bloquear tráfego **bom** (falso positivo).
! "O firewall elimina vírus."
= D avisa, P para.
@iso|A família ISO 27000
| Norma | Serve para |
| **27001** | **Requisitos** do sistema de gestão: **certifica** |
| **27002** | **Como** aplicar os controles: 93, em 4 temas |
| 27005 | **Riscos** |
| 27701 | Privacidade |
Os 4 temas da 27002 de 2022: organizacionais, pessoas, físicos, tecnológicos.
ex: 27001 é o edital; 27002 é a apostila.
1. Empresa quer o selo: 27001.
! "Certificação pela ISO 27002."
! 114 controles em 14 seções: versão antiga.
= 1 exige, 2 ensina, 5 é risco.
@pri|Menor privilégio
Cada um com **só** o acesso de que precisa, pelo tempo que precisa.
| Pessoa | Acesso |
| Estagiário | Consultar |
| Atendente | Consultar e registrar |
| Chefe | Aprovar |
1. A senha do estagiário vaza.
2. O invasor só consegue **consultar**.
3. O estrago fica menor.
ex: A diarista tem a chave da casa, não a do cofre.
Outra ideia: **separar funções**: quem pede não aprova.
! Dar acesso total "por ser de confiança".
= Pouco acesso, pouco estrago.
`);
  P("TI.cripto", `
@sim|Criptografia simétrica
**Uma** chave: a mesma fecha e abre.
| Ponto | Simétrica |
| Velocidade | **Alta** |
| Problema | Como **entregar** a chave |
| Exemplos | **AES**, DES, 3DES, RC4, Blowfish |
1. Ana cifra com a chave K.
2. Beto precisa da mesma K.
3. Se mandar K por e-mail, quem espiona pega.
Conta: 10 pessoas falando em segredo, duas a duas, precisam de 45 chaves (10 vezes 9, dividido por 2).
ex: Cadeado com duas cópias da chave.
! Pôr RSA nesta lista.
= Simétrica: igual dos dois lados.
@assim|Criptografia assimétrica
**Par** de chaves: pública (todos têm) e privada (só o dono).
| Fechou com | Só abre com |
| Pública de Beto | Privada de Beto |
| Privada de Ana | Pública de Ana |
1. Não preciso mandar segredo antes: resolve a entrega.
2. Custo: é **lenta**.
Exemplos: **RSA**, curvas elípticas, ElGamal. Para 10 pessoas: 10 pares, 20 chaves.
ex: Caixa de correio: todos põem carta; só o dono tem a chave.
! "A pública abre o que a pública fechou."
= Uma fecha, a **outra** abre.
@sigilo|Mandar um segredo
Pergunta: **quem deve abrir**? Beto. Então uso a chave **de Beto**.
1. Ana pega a **pública de Beto**.
2. Cifra a mensagem.
3. Só a **privada de Beto** abre.
| Se Ana usasse | Quem abriria |
| A privada **dela** | Todo mundo |
| A pública **dela** | Só ela mesma |
ex: Ponho a carta na caixa **dele**, não na minha.
! Usar a chave do remetente para sigilo.
= Sigilo: chave de quem recebe.
@assina|Assinar
Pergunta: **quem quer provar que é o autor**? Ana. Então uso a chave **de Ana**.
1. Ana calcula o resumo do texto.
2. Cifra o resumo com a **privada dela**.
3. Todos conferem com a **pública dela**.
| Quero | Chave usada |
| Sigilo | Pública do **destinatário** |
| **Assinatura** | **Privada do remetente** |
ex: Só ela tem a caneta; todos conhecem a letra.
! Assinar com a chave pública: qualquer um poderia.
= Assina com o que é só meu.
@hash|Hash
Moedor de carne: entra qualquer coisa, sai um código de **tamanho fixo**, e não volta.
| Entrada | SHA-256 |
| Bilhete | 256 bits |
| Filme | 256 bits |
| Mesmo filme, um ponto mudado | Código **totalmente** diferente |
1. O site publica o hash do arquivo.
2. Baixo e calculo.
3. Iguais: não foi alterado.
ex: Impressão digital do arquivo.
MD5 e SHA-1: fracos, já houve **colisão** (dois arquivos, mesmo código).
! "O hash pode ser decifrado com a chave." Não há chave nem volta.
= Só ida, tamanho fixo, integridade.
@garante|O que a assinatura digital dá
| Garante | Como |
| **Autenticidade** | A pública dela confere |
| **Integridade** | O resumo bate |
| **Não repúdio** | Só ela tem a privada |
| **Sigilo**? | **Não** |
1. Contrato assinado: qualquer um lê.
2. Quer segredo também? Assina **e** cifra com a pública do destinatário.
ex: Carta assinada em papel transparente.
! "Assinado digitalmente, só o destinatário lê."
! Foto da rubrica é assinatura **digitalizada**.
= Autor, conteúdo, sem negar; e sem sigilo.
@cert|Certificado digital
É o **RG** da chave pública.
| Tem | Não tem |
| Nome do titular | **Chave privada** |
| **Chave pública** | Senha |
| Validade, número de série | Dados da conta |
| Assinatura da **autoridade certificadora** | Garantia de honestidade |
1. Como sei que a chave é mesmo do banco?
2. A autoridade, em quem confio, assinou.
ex: Acredito no RG porque acredito no órgão que o emitiu.
Padrão: **X.509**.
! "O certificado traz as duas chaves do titular."
= Mostra a pública, esconde a privada.
@icp|Quem é quem na ICP-Brasil
| Órgão | Faz | Na vida |
| **AC-Raiz** (ITI) | Certifica as outras autoridades | O órgão central |
| **AC** | **Emite**, renova e **revoga** | O instituto de identificação |
| **AR** | **Confere** quem você é e encaminha | O **balcão** |
1. Vou ao balcão com RG: AR.
2. O certificado sai: AC.
3. Perdi o cartão: a AC revoga e põe na lista de revogados.
ex: Balcão recebe, instituto emite, órgão central manda.
! "A AC-Raiz emite para o cidadão."
! "A AR emite certificado."
= R de Registro, Recepção.
@a1a3|A1 e A3
| Ponto | A1 | A3 |
| Onde fica | **Arquivo** no computador | **Cartão, token** ou nuvem |
| Validade | **1 ano** | Até 5 anos |
| Copiar | Dá | Não sai do cartão |
| Bom para | Emitir nota o dia todo | Assinar com mais segurança |
ex: Chave no chaveiro do carro x chave presa no cofre.
1. O servidor da empresa emite 5 mil notas: A1.
2. O contador assina a declaração: A3.
! Dizer que o A1 fica em token.
= A1: um arquivo, um ano. A3: um objeto na mão.
@https|HTTPS usa os dois tipos
1. O site mostra o **certificado**.
2. Com a **assimétrica**, os dois combinam uma chave.
3. Com a **simétrica**, cifram toda a conversa, por ser rápida.
| Fase | Tipo |
| Começo | Assimétrica |
| Dados | Simétrica |
ex: Usar o cofre pesado só para entregar a chave do cadeado leve.
O cadeado garante o **canal**. Não garante que o site é **honesto**: golpista também tem cadeado.
Porta 443; usa **TLS**, sucessor do SSL.
! "Cadeado significa site confiável."
= Assimétrica apresenta, simétrica conversa.
`);
  P("TI.bd", `
@mod|Três modelos
| Modelo | Responde | Exemplo |
| **Conceitual** | **O que** existe | "Empresa emite nota" |
| **Lógico** | **Em que forma** | Tabela EMPRESA, chave CNPJ |
| **Físico** | **Como** gravar | Índice, arquivo, tipo de disco |
1. Converso com o usuário: conceitual.
2. Desenho as tabelas: lógico.
3. Crio no Oracle: físico.
ex: Desejo da casa, planta, tijolo.
! "O conceitual depende do programa de banco escolhido."
= Ideia, tabela, arquivo.
@nn|Relação de muitos para muitos
Aluno faz vários cursos; curso tem vários alunos.
| Se pusesse | Problema |
| Curso na tabela ALUNO | Só cabe um |
| Aluno na tabela CURSO | Só cabe um |
Solução: tabela no **meio**.
1. MATRÍCULA guarda (aluno, curso).
2. As duas chaves **juntas** são a primária.
3. Cada uma é estrangeira.
ex: Lista de presença que liga pessoas a festas.
No 1:N não precisa: a chave do lado **1** vai para o lado **N**.
! Criar tabela nova no 1:N.
= Muitos com muitos, uma no meio.
@pk|Chave primária
Duas regras: **única** e **nunca nula**.
| Chave | É |
| Superchave | Qualquer conjunto que identifica: CNPJ + nome |
| **Candidata** | A **mínima**: CNPJ; ou a inscrição |
| **Primária** | A candidata **escolhida** |
| Alternativa | A que sobrou |
ex: CPF serve; nome não, porque há muitos João Silva.
Pode ser **composta**: (nota, item).
! "Só pode haver uma chave candidata." Pode haver várias; primária, uma.
= Uma, sem repetir, sem vazio.
@fk|Chave estrangeira
Aponta para a primária de **outra** tabela.
| Pergunta | Resposta |
| Pode repetir? | **Sim**: a empresa tem várias notas |
| Pode ser nula? | **Sim**, se o vínculo for opcional |
| Pode citar quem não existe? | **Não** |
1. Nota 001: CNPJ 11.
2. Nota 002: CNPJ 11 de novo. Normal.
3. Nota 003: CNPJ 22.
ex: O sobrenome que liga o filho à família.
Pode apontar até para a **própria** tabela: chefe do servidor.
! Dar a ela as regras da primária.
= Repete, falta, mas não inventa.
@ref|Integridade referencial
| Tentativa | Aceita? |
| Nota com CNPJ que não existe em EMPRESA | **Não** |
| Nota com CNPJ nulo, se opcional | Sim |
| Apagar empresa que tem notas | Não, salvo regra combinada |
Regras ao apagar:
1. **Restringir**: impede.
2. **Cascata**: apaga as notas junto.
3. **Anular**: deixa vazio.
ex: Não há carta para um endereço inexistente.
! Confundir com integridade de **entidade**: primária nunca nula.
= Quem é citado tem de existir.
@fn1|1ª forma normal
Cada célula, **um** valor.
| Antes | Depois |
| Ana: 9999-1, 9999-2 | Uma linha para cada telefone de Ana |
1. Campo com lista: errado.
2. Tira para a tabela TELEFONE (pessoa, número).
ex: Uma gaveta, um tipo de coisa.
Colunas repetidas, como fone1, fone2, fone3, também são sinal do mesmo problema.
! Achar que a 1ª forma trata de dependência entre campos.
= Um valor por quadradinho.
@fn2|2ª forma normal
Só importa quando a chave é **composta**: nada pode depender de **um pedaço** dela.
Chave: (nota, produto).
| Campo | Depende de | Fica? |
| Quantidade | nota **e** produto | Sim |
| Nome do produto | **só** produto | **Sai** |
1. Cria PRODUTO (código, nome).
2. O nome fica gravado uma vez.
ex: Mudou o nome: conserta em um lugar, não em mil notas.
Chave simples e 1ª forma: **já** está na 2ª.
! Procurar problema de 2ª forma com chave de um campo.
= Depende da chave **inteira**.
@fn3|3ª forma normal
Nada pode depender de campo que **não é chave**.
A nota indica a loja, e a loja indica a cidade.
| Campo | Depende de | Fica? |
| Loja | nota | Sim |
| Cidade da loja | **loja**, não nota | **Sai** |
1. Cria LOJA (código, cidade).
2. NOTA guarda só o código da loja.
ex: Telefone sem fio: a informação chegou por intermediário.
! Trocar: **parte** da chave é 2ª; campo **não chave** é 3ª.
= A chave, a chave inteira e nada além da chave.
@acid|ACID
Transferir R$ 100 de Ana a Beto:
| Letra | Garante |
| **A**tomicidade | Tira **e** põe, ou nada |
| **C**onsistência | As regras do banco continuam valendo |
| **I**solamento | Outra transação não vê o meio do caminho |
| **D**urabilidade | Confirmou, a queda de luz não apaga |
1. Tirou de Ana, caiu a energia.
2. Atomicidade: desfaz (ROLLBACK).
3. Depois do COMMIT: durabilidade.
ex: Átomo: não se divide.
! Trocar atomicidade e durabilidade.
= Tudo, certo, sozinho, para sempre.
@having|WHERE e HAVING
| Cláusula | Filtra | Quando |
| **WHERE** | **Linhas** | **Antes** de agrupar |
| **HAVING** | **Grupos** | **Depois** |
Vendas: loja A: 60 e 70; loja B: 40 e 30.
1. "Lojas com total acima de 100."
2. Agrupa: A soma 130; B soma 70.
3. HAVING com soma acima de 100: só A.
4. Se fosse WHERE com valor acima de 100: nenhuma linha passa.
ex: Escolher jogadores x escolher times.
Ordem: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
! Usar WHERE com SUM.
= Soma no filtro, HAVING.
`);
  P("TI.dw", `
@car|Quatro características do armazém
| Característica | Exemplo |
| **Por assunto** | Arrecadação, não "sistema X" |
| **Integrado** | M/F e 1/2 viram um código só |
| **Variável no tempo** | Guarda cada mês desde 2010 |
| **Não volátil** | Carrega e consulta, sem editar |
ex: Álbum de fotos: não se apaga a de 2015 porque a pessoa mudou.
1. "Variável no tempo" não é "muda toda hora": é ter **história**.
! Trocar não volátil por "memória que não apaga sem energia".
= Um assunto, um padrão, com história e sem editar.
@oltp|OLTP e OLAP
| Ponto | OL**T**P | OL**A**P |
| Letra | **T**ransação | **A**nálise |
| Faz | Registra | Decide |
| Dados | Atuais, detalhados | Históricos, resumidos |
| Tabelas | Normalizadas | Dimensionais |
1. Emitir uma nota: OLTP.
2. ICMS por setor em 5 anos: OLAP.
ex: Caixa do mercado x reunião da diretoria.
Por que separar? A consulta pesada travaria o caixa.
! Dizer que OLAP faz muitas gravações pequenas.
= T trabalha, A analisa.
@etl|ETL
1. **E**xtrair: puxa dos sistemas.
2. **T**ransformar: limpa e padroniza.
3. **L** de load, carregar: grava no armazém.
| Sistema | Data | Depois |
| A | 1/2/27 | 2027-02-01 |
| B | 2027-02-01 | 2027-02-01 |
ex: Feira: comprar, lavar e cortar, guardar na geladeira.
**ELT**: guarda bruto e transforma depois; comum em data lake.
**Staging**: a pia, área de passagem.
! Achar que a transformação é a etapa rápida: costuma ser a mais trabalhosa.
= Compra, lava, guarda.
@mart|Data Mart
Pedaço do armazém para **um** departamento.
| Ponto | Data Warehouse | Data Mart |
| Alcance | A organização | Um setor |
| Tamanho | Grande | Menor |
| Tempo para fazer | Maior | Menor |
ex: Supermercado e a padaria dentro dele.
1. **Dependente**: tira do armazém.
2. **Independente**: tira direto dos sistemas; risco de números que não batem.
! Definir pelo **tamanho** em gigabytes. O que define é o assunto.
= Mart: mercadinho.
@ink|Inmon e Kimball
| Autor | Começa por | Direção |
| **Inmon** | Armazém completo, normalizado | De **cima** |
| **Kimball** | Data Marts, dimensionais | De **baixo** |
1. Inmon: demora, mas nasce integrado.
2. Kimball: resultado rápido; une pelas **dimensões conformadas** (a mesma tabela de tempo para todos).
ex: Construir o prédio todo e dividir em salas, ou fazer salas que se encaixam.
! Trocar os nomes.
= INmon, INteiro; Kimball, aos poucos.
@fato|Fato e dimensão
"Vendas de **pão** em **maio** na **loja A**: **R$ 500**."
| Parte | Tabela |
| R$ 500, 100 unidades | **Fato**: números |
| Pão, maio, loja A | **Dimensões**: descrições |
1. A fato guarda medidas e as chaves das dimensões.
2. É a que tem mais **linhas**.
3. A dimensão tem mais **textos** e serve para filtrar.
ex: Fato é o "quanto"; dimensão é "quem, o quê, onde, quando".
! Pôr o nome do produto na fato.
= Quanto é fato; o resto é dimensão.
@estr|Estrela e floco de neve
| Ponto | Estrela | Floco |
| Dimensão | Uma tabela só | **Dividida** em várias |
| Normalizada? | Não | Sim |
| Consulta | **Mais rápida** | Mais junções |
| Repetição | Mais | Menos |
1. Produto com categoria na mesma tabela: estrela.
2. Categoria em tabela à parte: floco.
ex: Estrela tem pontas simples; o floco se ramifica.
Nos dois, a **fato** fica no centro.
! Dizer que o floco é mais rápido por economizar espaço.
= Estrela simples, floco ramificado.
@drill|Descer e subir no detalhe
| Operação | Caminho | Detalhe |
| **Drill down** | Ano, mês, dia | **Mais** |
| **Roll up** | Dia, mês, ano | **Menos** |
1. ICMS do ano: 1.200.
2. Drill down: janeiro 90, fevereiro 110...
3. Roll up: volta aos 1.200.
ex: Zoom no mapa: aproximar mostra ruas; afastar mostra o país.
Só desce até o **grão**: se guardou por mês, não há dia.
! Trocar com granularidade: **mais** detalhe, grão **menor**.
= Down desce ao detalhe.
@slice|Fatiar e recortar
Cubo: tempo, produto e loja.
| Operação | Fixa | Exemplo |
| **Slice** | **Uma** dimensão | Só 2026 |
| **Dice** | **Várias** | 2026 e 2027, lojas A e B |
| **Pivot** | Nada: gira | Troca linha por coluna |
ex: Slice é fatia de pão; dice é cubinho de queijo.
1. O nível de detalhe **não** muda em nenhuma delas.
! Chamar de drill down o filtro por ano.
= Fatia uma, dado várias.
@scd|Dimensão que muda devagar
Cliente mudou de Taguatinga para Guará em 2027.
| Tipo | Faz | História |
| **1** | **Sobrescreve** | Perde |
| **2** | **Nova linha**, com datas | **Guarda toda** |
| **3** | **Nova coluna** "anterior" | Só a última |
Tipo 2:
1. Linha 1: Taguatinga, até 2026.
2. Linha 2: Guará, desde 2027.
3. Vendas de 2026 continuam em Taguatinga.
Precisa de **chave substituta**, porque o cliente aparece duas vezes.
ex: 1 corretivo, 2 nova página, 3 anotação ao lado.
! Trocar 2 e 3.
= Um apaga, dois duplica, três encosta.
`);
})();
