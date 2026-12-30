/* Explicação passo a passo dos pontos de Tecnologia da Informação, parte 2. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("TI.gp", `
@def|O que é projeto
Duas palavras: **temporário** e **único**.
| Trabalho | É |
| Implantar a nota eletrônica | Projeto |
| Receber notas todo dia | Operação |
| Construir a 50ª casa igual | Projeto: outro lugar, outro resultado |
ex: Casamento (projeto) x café da manhã (operação).
1. Temporário é ter começo e **fim**, não ser curto.
2. O **resultado** pode durar décadas.
! "Projeto é de curta duração."
= Fim marcado, resultado novo.
@grp|Grupos de processos
| Grupo | Pergunta |
| **I**niciação | Vamos fazer? |
| **P**lanejamento | Como? |
| **E**xecução | Fazendo |
| **M**onitoramento e controle | Está no rumo? |
| **E**ncerramento | Acabou? |
Não são **fases**: se o projeto tem fases (desenho, obra), cada uma repete os cinco.
ex: Cada viagem do ano tem planejar, ir, conferir e voltar.
O monitoramento corre **o tempo todo**, junto com os outros.
! "Grupo de processos é sinônimo de fase."
= IPEME.
@tap|Termo de abertura
Papel que **faz o projeto existir**.
| Ponto | Regra |
| Quem emite | **Patrocinador** |
| Dá | Autoridade ao **gerente** |
| Traz | Objetivo, orçamento resumido, riscos altos |
| Grupo | Iniciação |
ex: Certidão de nascimento.
1. Sem ele, o gerente não pode pedir gente nem dinheiro.
2. O detalhe vem depois, no **plano**.
! Dizer que o gerente autoriza o próprio projeto.
! Procurar nele o cronograma detalhado.
= Nasceu, tem dono.
@eap|EAP
Divide a **entrega** em pedaços cada vez menores.
1. Sistema de IPVA.
2. Cadastro, Cálculo, Portal.
3. Portal: tela de consulta. É o **pacote de trabalho**, o menor nível.
| A EAP mostra | Não mostra |
| **O que** entregar | Quando, em que ordem |
| Todo o escopo | O que está fora |
ex: Lista de peças do móvel, não o passo a passo.
! "A EAP lista as atividades com datas": é o cronograma.
= O quê, em pedaços.
@cri|Caminho crítico
A sequência **mais longa** define o prazo.
| Caminho | Dias |
| A(3), B(4), D(2) | **9** |
| A(3), C(2), D(2) | 7 |
1. Crítico: 9.
2. Folga de C: 9 − 7 = 2.
3. C atrasa 2: nada muda. B atrasa 1: o projeto vai a 10.
ex: O jantar só sai quando o prato mais demorado fica pronto.
! Escolher o mais curto por parecer "crítico".
= Mais longo, folga zero.
? A(2), B(6), D(1) e A(2), C(3), D(1). Prazo e folga de C? => 2 + 6 + 1 = 9; o outro soma 6; folga 3.
@com|Encurtar o prazo
| Técnica | Como | Paga com |
| **Compressão** | Mais gente ou hora extra | **Dinheiro** |
| **Paralelismo** | Fazer junto o que era em sequência | **Risco** |
Em inglês: crashing e fast tracking.
1. Só adianta no **caminho crítico**.
2. Pintar enquanto ainda instala a porta: paralelismo; pode ter de repintar.
ex: Contratar mais pedreiros x começar o telhado antes de secar a parede.
! Trocar custo por risco.
= Crashing custa; fast arrisca.
@va|Valor agregado
VP 100 (devia ter feito), VA 80 (fez), CR 90 (gastou).
| Conta | Dá | Lê-se |
| VA − VP | −20 | **Atrasado** |
| VA − CR | −10 | **Caro** |
| VA ÷ VP | 0,80 | Fez 80% do previsto |
| VA ÷ CR | 0,89 | Cada R$ 1 gasto rendeu 0,89 |
1. O VA vem **primeiro** em todas.
2. Com CR: custo. Com VP: prazo.
ex: Prometi 10 páginas, fiz 8, gastei o tempo de 9.
! Ler índice **maior** que 1 como ruim. É bom.
= VA na frente; negativo dói.
@per|PERT
(otimista + **4** × provável + pessimista) ÷ **6**
Com 2, 5 e 14:
1. 4 × 5 = 20.
2. 2 + 20 + 14 = 36.
3. 36 ÷ 6 = **6** dias.
| Fórmula | Resultado |
| PERT (beta) | 6 |
| Média simples: (2 + 5 + 14) ÷ 3 | 7 |
ex: O provável tem voto de quatro, os extremos, de um.
Desvio-padrão: (14 − 2) ÷ 6 = 2.
! Dividir por 3 ou esquecer o 4.
= 1 + 4 + 1 = 6.
? Otimista 3, provável 6, pessimista 15? => (3 + 24 + 15) ÷ 6 = 7.
@scr|Papéis do Scrum
| Papel | Cuida de |
| **Product Owner** | **O quê**: valor e prioridade do backlog |
| **Scrum Master** | O **método**: remove barreiras |
| **Developers** | **Como**: constroem |
1. Quem decide o que vem primeiro? PO.
2. Quem decide quanto cabe na sprint? Developers.
3. Quem manda na equipe? Ninguém: ela se organiza.
ex: Dono do restaurante, maître, cozinheiros.
! Chamar o Scrum Master de gerente do projeto.
= PO prioriza, Master facilita, Dev faz.
@ret|Revisão e retrospectiva
| Evento | Olha para | Com quem |
| **Revisão** | O **produto** | Clientes juntos |
| **Retrospectiva** | O **jeito de trabalhar** | Só o time |
1. Fim da sprint: mostra a tela pronta. Revisão.
2. Depois: "o que melhorar em nós?" Retrospectiva.
ex: Provar o prato x conversar sobre a bagunça da cozinha.
**Diária**: 15 minutos, dos Developers.
! Inverter a ordem: a retrospectiva é a **última**.
= Revejo o que fiz; retrospecto como fiz.
`);
  P("TI.pmbok", `
@projeto|Projeto ou operação
| Pergunta | Projeto | Operação |
| Tem fim? | Sim | Não |
| Resultado | Único | Repetido |
| Exemplo | Criar o sistema de IPVA | Atender contribuintes |
1. O sistema fica pronto: o projeto **termina**.
2. Usar o sistema: vira operação.
ex: Construir a padaria x fazer pão.
Uma melhoria grande no sistema, com começo e fim, é outro projeto.
! "Temporário" não quer dizer rápido.
= Constrói e acaba; opera e continua.
@portf|Programa e portfólio
| Grupo | O que une | Exemplo |
| **Programa** | Projetos **relacionados** | Sistema + treinamento + portal |
| **Portfólio** | A **estratégia** | Tudo em que a secretaria investe |
1. Portal e reforma do prédio: não têm relação.
2. Mesmo assim estão no **portfólio**.
3. Não formam um programa.
ex: Programa é a série de TV; portfólio é todo o catálogo do canal.
Portfólio busca fazer os projetos **certos**; o projeto, fazer **certo**.
! Exigir relação entre os itens do portfólio.
= Programa liga, portfólio escolhe.
@numeros|5, 10 e 49
| Grupo | Processos |
| Iniciação | **2** |
| Planejamento | **24** |
| Execução | **10** |
| Monitoramento e controle | **12** |
| Encerramento | **1** |
Confere: 2 + 24 + 10 + 12 + 1 = 49.
ex: Quase metade é planejar: medir duas vezes, cortar uma.
Só a 6ª edição tem esses números; a 5ª tinha 47.
! Item: "a execução tem mais processos".
= 2-24-10-12-1.
@integ|Integração
A única área nos **cinco** grupos.
| Grupo | Processo de integração |
| Iniciação | Termo de abertura |
| Planejamento | Plano de gerenciamento |
| Execução | Orientar o trabalho; conhecimento |
| Controle | Monitorar; controle de **mudanças** |
| Encerramento | Encerrar |
ex: O maestro: está do primeiro ao último acorde.
1. É tarefa do **gerente**: não se delega.
! Escolher escopo ou comunicações.
= Integra do berço ao fim.
@inic|Só dois na iniciação
| Processo | Área |
| Desenvolver o **termo de abertura** | Integração |
| Identificar as **partes interessadas** | Partes interessadas |
1. Autorizar.
2. Saber quem ganha, perde ou manda.
ex: Marcar o casamento e fazer a lista de convidados.
Por que tão cedo? Descobrir no fim que faltou ouvir alguém importante custa caro.
! Colocar "coletar requisitos" ou "definir o escopo": são **planejamento**.
= Papel assinado e lista de gente.
## 2
@eap|EAP não tem data
| Documento | Mostra |
| **EAP** | **O que** entregar |
| Dicionário da EAP | O detalhe de cada pacote |
| Cronograma | **Quando** |
| Organograma | **Quem** |
1. Sistema.
2. Portal.
3. Tela de consulta: pacote de trabalho.
Linha de base do escopo: especificação, EAP e dicionário.
ex: Pediram uma tela que não está na EAP: é **mudança**, precisa de aprovação.
! Ler setas de ordem na EAP.
= Substantivos, não verbos.
@critico|Crítico é o mais longo
| Caminho | Conta | Dias |
| A-B-D | 3 + 5 + 2 | **10** |
| A-C-D | 3 + 4 + 2 | 9 |
1. O projeto não acaba antes de 10.
2. C tem folga de **1**.
3. C atrasa 2: passa a 11 e **vira** o crítico.
ex: Dois amigos se encontram: o que mora mais longe define a hora.
Pode haver **mais de um** caminho crítico.
! "Mais longo" fala de **tempo**, não de número de tarefas.
= Longo no tempo, folga zero.
@comprim|Compressão x paralelismo
| Situação | Técnica |
| Pagar hora extra | Compressão |
| Dobrar a equipe | Compressão |
| Programar antes de fechar o desenho | Paralelismo |
1. Compressão: calcule o custo por dia ganho e comece pela mais **barata**.
2. Dia ganho em B custa 500; em D, 300. Comece por D.
3. Paralelismo: só onde a dependência permite sobrepor.
ex: Nove cozinheiros não assam um bolo nove vezes mais rápido: há limite.
! Dizer que o paralelismo aumenta diretamente o custo; o efeito típico é **risco** de refazer.
= Compra tempo ou aposta tempo.
@va|As quatro contas
VP 100, VA 80, CR 90.
| Pergunta | Conta | Resultado |
| Custo? | 80 − 90 | −10: acima do orçado |
| Prazo? | 80 − 100 | −20: atrasado |
| Índice de custo | 80 ÷ 90 | 0,89 |
| Índice de prazo | 80 ÷ 100 | 0,80 |
ex: Obra: pagou 90 por algo que vale 80.
Previsão do total: orçamento ÷ índice de custo. Orçado 890: 890 ÷ 0,89 = 1.000.
! Subtrair ao contrário e achar +10.
= Feito menos gasto; feito menos previsto.
@risco|Respostas ao risco
| Ameaça | Exemplo |
| **Prevenir** | Trocar a tecnologia instável |
| **Transferir** | **Seguro**, contratar terceiro |
| **Mitigar** | Cópia de segurança |
| **Aceitar** | Guardar reserva |
Para o risco **bom**, a oportunidade:
| Resposta | Ideia |
| **Explorar** | Garantir que ocorra |
| **Compartilhar** | Parceria |
| **Melhorar** | Aumentar a chance |
ex: Chuva na festa: mudar para salão (prevenir), alugar tenda (mitigar), seguro (transferir), torcer (aceitar).
O risco transferido **não some**: muda quem paga.
**Escalar**: fora do alcance do gerente.
! Chamar seguro de mitigação.
= Seguro transfere.
@ed7|O que mudou na 7ª edição
| Ponto | 6ª (2017) | 7ª (2021) |
| Base | Processos | **Princípios** |
| Números | 5, 10, 49 | **12** princípios, **8** domínios |
| Foco | Entregas do processo | **Valor** |
1. Viu "49 processos": 6ª.
2. Viu "domínio de desempenho": 7ª em diante.
ex: De receita passo a passo para os segredos de um bom cozinheiro.
Os processos não viraram errados: saíram da base do guia. A 8ª edição voltou a trazê-los.
! Responder com a edição errada: leia qual o enunciado cita.
= 7ª: 12 ideias, 8 áreas de resultado.
`);
  P("TI.itil", `
@incid|Incidente e problema
| Ponto | Incidente | Problema |
| É | A **parada** | A **causa** |
| Objetivo | Voltar **logo** | **Não repetir** |
| Exemplo | Sistema fora do ar | Disco com defeito |
1. Cai toda segunda.
2. Reiniciar resolve o incidente.
3. Investigar por que toda segunda: problema.
ex: Goteira: pôr o balde x consertar o telhado.
! "Fechado o incidente, fecha-se o problema."
= Incidente é febre; problema, a infecção.
@conhec|Erro conhecido
Já sei a **causa**, ainda não consertei.
| Estágio | Sei a causa? | Consertei? |
| Problema | Ainda não | Não |
| **Erro conhecido** | **Sim** | **Não** |
| Resolvido | Sim | Sim |
1. É o disco.
2. A peça chega sábado.
3. Até lá, usa-se o servidor reserva.
ex: Diagnóstico feito, cirurgia marcada.
Fica na **base** de erros conhecidos: o atendente já sabe o que fazer.
! Pensar que "conhecido" é "resolvido".
= Sei o que é, falta trocar.
@contorno|Solução de contorno
Diminui o **efeito**; não tira a causa.
| Ação | Tipo |
| Usar outra impressora | Contorno |
| Trocar a peça | Solução |
| Reiniciar sempre que trava | Contorno |
ex: Estepe: chega em casa, mas o pneu continua furado.
1. Aplica o contorno: o usuário volta a trabalhar.
2. O **problema** segue aberto.
! "O contorno encerra o gerenciamento de problemas."
= Estepe, não conserto.
@requis|Requisição de serviço
Pedido **normal**, sem defeito.
| Chamado | É |
| "Esqueci a senha" | Requisição |
| "Quero um mouse novo" | Requisição |
| "O sistema não aceita **nenhuma** senha" | **Incidente** |
Pergunta: algo **quebrou**? Não: requisição.
ex: Pedir a conta x reclamar que o prato veio frio.
1. Requisição segue roteiro pronto e pode ser automática.
! Tratar tudo como incidente.
= Pediu, requisição; parou, incidente.
@fases|As cinco fases da v3
| Fase | Pergunta | Processo que cai |
| **E**stratégia | Que serviço ter? | Portfólio, demanda |
| **D**esenho | Como será? | Nível de serviço, capacidade |
| **T**ransição | Como pôr no ar? | **Mudança**, configuração |
| **O**peração | Funciona hoje? | **Incidente, problema** |
| **M**elhoria | Dá para melhorar? | 7 passos |
ex: Restaurante: decidir abrir, montar o cardápio, inaugurar, servir, melhorar.
! Pôr mudança na operação.
! Pôr catálogo de serviços na estratégia: é **desenho**.
= E-D-T-O-M.
@quatro|ITIL 4
| v3 | 4 |
| 5 fases | Sistema de **valor** de serviço |
| 26 processos | **34 práticas** |
Conta: 14 gerais + 17 de serviço + 3 técnicas = 34.
1. 6 atividades na cadeia de valor.
2. 7 princípios.
3. 4 dimensões.
ex: "Prática" inclui gente, ferramenta e parceiro, não só o passo a passo.
! Item: "a ITIL 4 tem 34 processos em 5 fases": mistura.
= 34 práticas: 14, 17, 3.
@sla|Três acordos
| Sigla | Entre | Exemplo |
| **SLA** (ANS) | Provedor e **cliente** | 99% do mês no ar |
| **OLA** (ANO) | Áreas **internas** | Redes atende em 30 min |
| Contrato de apoio | Provedor e **fornecedor** externo | Operadora repara em 4 h |
1. Prometi 99% ao cliente.
2. Para cumprir, preciso que redes e operadora sejam rápidas.
3. OLA e contrato **sustentam** o SLA.
ex: O pedreiro promete ao dono; combina com o ajudante e com a loja.
! Trocar SLA e OLA.
= O de fora é SLA; o de dentro de casa, OLA.
@prior|Prioridade
Impacto (quantos sofrem) × urgência (quanto dá para esperar).
| Caso | Impacto | Urgência | Prioridade |
| Todos parados no último dia | Alto | Alta | **1ª** |
| Um usuário, prazo hoje | Baixo | Alta | Média |
| Todos, relatório só do fim do ano | Alto | Baixa | Média |
ex: Hospital: não é quem chegou primeiro, é quem corre mais risco.
! Usar a **ordem de chegada** ou o cargo de quem ligou.
= Quantos e quando.
@mud|Tipos de mudança
| Tipo | Aprovação | Exemplo |
| **Padrão** | **Já dada**, risco baixo | Instalar programa comum |
| **Normal** | Avalia e autoriza | Nova versão do sistema |
| **Emergencial** | Rápida | Tapar falha de segurança |
1. Padrão tem roteiro: não vai a comitê toda vez.
2. Emergencial também se **registra**, mesmo depois.
ex: Trocar lâmpada, reformar a cozinha, estancar cano estourado.
! "Padrão" não é "a mais comum, que passa por análise": essa é a **normal**.
= Padrão já pode.
@garant|Utilidade e garantia
| Conceito | Pergunta | No aplicativo |
| **Utilidade** | **O que** faz? Serve? | Calcula o IPVA |
| **Garantia** | **Como** faz? Posso contar? | Não cai no vencimento |
Garantia junta disponibilidade, capacidade, segurança e continuidade.
1. Tem utilidade e cai toda hora: não gera valor.
2. Nunca cai e não calcula certo: também não.
ex: Carro que leva aonde quero (utilidade) e sempre pega (garantia).
! Ler "garantia" como a do fabricante, de 12 meses.
= Serve e aguenta: os dois.
`);
  P("TI.bpm", `
@def|Processo
Atividades que transformam **entrada** em **saída** de valor.
| Parte | Na restituição |
| Entrada | Requerimento |
| Meio | Protocolo, análise, pagamento |
| Saída | Dinheiro na conta |
| Cliente | Contribuinte |
1. Atravessa **vários setores**.
2. O problema costuma estar na **passagem** de um setor a outro.
ex: Bolo: ingredientes entram, bolo sai; passa por cozinha e entrega.
! Confundir processo com **departamento**: o setor é onde se trabalha; o processo é o caminho.
= Entra, transforma, sai valor.
@tip|Três tipos
| Tipo | Quem recebe | Exemplo |
| **Primário** | O **cliente** de fora | Fiscalizar, atender |
| **Suporte** | Outros **processos** | Compras, TI, RH |
| **Gerenciamento** | A **direção** | Planejar, medir |
1. O contribuinte vê? Primário.
2. Só ajuda quem atende? Suporte.
ex: Restaurante: servir, comprar comida, conferir o caixa.
! Marcar "compras" como primário por gastar muito.
= Entrega, ajuda, controla.
@bpm|Três siglas
| Sigla | É | Última letra |
| **BPM** | A **disciplina** de gerir processos | Management |
| BPM**S** | O **sistema** | **S**istema |
| BPM**N** | O **desenho** | **N**otação |
1. "Vamos comprar um BPM": o certo é BPMS.
2. BPM existe até sem computador.
ex: Culinária, fogão, receita escrita.
! Definir BPM como ferramenta.
= S de sistema, N de notação.
@asis|Como é e como será
| Etapa | Nome | Faz |
| **Análise** | **AS-IS** | Mostra o hoje, com os defeitos |
| **Desenho** | **TO-BE** | Propõe o amanhã |
1. Hoje: 5 assinaturas, 40 dias.
2. Descubro que 3 não servem.
3. Amanhã: 2 assinaturas, 15 dias.
ex: Foto da casa velha; planta da reforma.
! Desenhar o "como é" do jeito que **deveria** ser: mascara o problema.
! Automatizar antes de corrigir: só acelera o erro.
= IS é hoje; BE será.
@ree|Tamanho da mudança
| Mudança | Ideia |
| **Kaizen** | Pequena e **constante** |
| **Redesenho** | O processo de ponta a ponta |
| **Reengenharia** | **Do zero**, radical |
1. Tirar um carimbo: kaizen.
2. Rever todo o fluxo: redesenho.
3. "E se começássemos do zero?": reengenharia.
ex: Arrumar a sala, reformar, demolir e refazer.
Reengenharia: Hammer e Champy; maior ganho e maior **risco**.
! Chamar melhoria contínua de reengenharia.
= Passo, reforma, demolição.
@exc|Gateways
| Marca | Nome | Segue por | Exemplo |
| **X** ou vazio | Exclusivo | **Um** | Deferido ou não |
| **+** | Paralelo | **Todos** | Pagar e avisar |
| **O** | Inclusivo | **Um ou mais** | RG, CPF ou os dois |
1. Abriu com **+**: na união, espera **todos**.
2. Abriu com **X**: passa assim que um chega.
ex: X é "ou"; + é "e"; O é "e/ou".
! Pôr condição no paralelo: ele não pergunta nada.
= X escolhe, + soma, O opcional.
@pool|Pool e lane
| Símbolo | É | Exemplo |
| **Pool** (piscina) | **Participante** | Secretaria; Contribuinte |
| **Lane** (raia) | **Setor** dentro dele | Protocolo; Análise |
1. O contribuinte é outro pool.
2. Entre raias da mesma piscina: seta **cheia**.
3. Entre piscinas: seta **tracejada**.
ex: Clube de natação: várias piscinas, cada uma com raias.
Pool fechado (sem mostrar o interior) é permitido: não sei como o outro trabalha.
! Pôr cada setor em um pool.
= Piscina é a organização; raia, o setor.
@msg|Setas
| Seta | Nome | Onde |
| **Cheia** | Fluxo de sequência | **Dentro** do pool |
| **Tracejada** | Fluxo de mensagem | **Entre** pools |
| Pontilhada, sem ordem | Associação | Liga anotação |
1. Análise manda ao pagamento, no mesmo órgão: cheia.
2. Secretaria avisa o contribuinte: tracejada.
ex: Andar dentro de casa x mandar carta ao vizinho.
! Ligar dois pools com seta cheia: erro de notação.
= Dentro caminha, fora manda recado.
@evt|Eventos
Círculos; a **borda** diz o momento.
| Borda | Evento |
| **Fina** | Início |
| **Dupla** | Intermediário |
| **Grossa** | Fim |
Desenho dentro: envelope (mensagem), relógio (tempo).
1. Chega o pedido: círculo fino com envelope.
2. Espera 10 dias: duplo com relógio.
3. Pago: grosso.
ex: A linha engorda conforme o processo anda.
! Confundir com atividade (retângulo **arredondado**) e gateway (losango).
= Fina, dupla, grossa.
@efi|Eficiência, eficácia, efetividade
Campanha de vacinação:
| Medida | Pergunta | Exemplo |
| **Eficiência** | Gastei bem? | R$ 5 por dose |
| **Eficácia** | Fiz a meta? | 1.000 doses |
| **Efetividade** | Mudou a vida? | A doença caiu |
1. Pode ser eficaz e ineficiente: cumpriu a meta gastando o dobro.
2. Pode ser eficaz sem efetividade: vacinou e a doença não caiu.
ex: Remédio barato, tomado, que cura.
! Trocar eficácia e efetividade.
= Meio, meta, mudança.
`);
  P("TI.hw", `
@vol|Volátil
| Memória | Sem energia |
| Registrador, cache, **RAM** | **Perde** |
| **SSD**, HD, pen drive, ROM | Guarda |
1. Digito sem salvar: está na RAM.
2. Cai a luz: perdi.
3. Se salvei: está no SSD, fica.
ex: Quadro-negro que se apaga x caderno.
Por que usar RAM, então? É muito mais **rápida**.
! Chamar SSD de volátil por ser eletrônico, sem disco.
= RAM esquece; SSD lembra.
@hie|Da mais rápida à mais lenta
| Ordem | Memória | Tamanho típico |
| 1 | **Registrador** | Bytes |
| 2 | **Cache** L1, L2, L3 | MB |
| 3 | **RAM** | GB |
| 4 | **SSD** | Centenas de GB |
| 5 | **HD** | TB |
| 6 | Fita | Muitos TB |
ex: Mão, bolso, mesa, armário, porão, depósito em outra cidade.
Regra: mais rápida, mais **cara** e **menor**.
! Pôr a RAM antes da cache.
! L1 é a menor e mais rápida das três.
= Quanto mais perto do processador, mais rápida.
@cac|Cache
Pequena memória entre o processador e a RAM.
1. O processador pede um dado.
2. Está na cache? **Acerto**: rápido.
3. Não está? **Falha**: busca na RAM e guarda uma cópia.
| Nível | Velocidade | Tamanho |
| L1 | Maior | Menor |
| L3 | Menor | Maior |
ex: O tempero que mais uso fica na bancada; o resto, na despensa.
! Confundir com cache do **navegador**: mesma ideia, outro lugar.
! "A cache fica no HD."
= O mais usado, bem perto.
@ssd|SSD e HD
| Ponto | HD | SSD |
| Como grava | Disco girando | Chips |
| Velocidade | Menor | **Maior** |
| Queda | Sofre | Resiste |
| Preço por GB | **Menor** | Maior |
1. SSD ligado por SATA: já é bem mais rápido que o HD.
2. Por **NVMe**, no PCIe: várias vezes mais rápido que o SATA.
ex: Procurar a faixa no disco de vinil x tocar no celular.
Desfragmentar: ajuda o HD; no SSD, só **gasta**.
! Achar que todo SSD usa NVMe.
= Chip não gira, não faz barulho, custa mais.
@vir|Quando falta RAM
| Situação | O sistema faz |
| Sobra RAM | Trabalha nela |
| Falta RAM | Usa o **disco** no lugar |
1. 4 GB de RAM, programas pedem 6.
2. 2 GB vão ao disco.
3. O computador fica lento e o disco não para.
4. Remédio: **mais RAM**.
ex: Bancada pequena: vou e volto da despensa.
! "Aumentar a memória virtual deixa mais rápido."
! Memória virtual não é a nuvem.
= Quebra-galho lento.
@io|Entrada e saída
| Aparelho | Tipo |
| Teclado, mouse, microfone, webcam, scanner | Entrada |
| Impressora simples, monitor comum, caixa de som | Saída |
| **Tela de toque**, multifuncional, pen drive, placa de rede | **Os dois** |
Pergunte: o dado vai **para** o computador ou **sai** dele?
ex: Ouvido entra; boca sai; telefone faz os dois.
1. Tela de toque mostra (saída) e recebe o dedo (entrada).
! Classificar o scanner como saída por gerar imagem.
= Para dentro, para fora, ou ida e volta.
@bit|Bits e bytes
**1 byte (B) tem 8 bits (b).**
1. Internet: 80 mega**bits** por segundo.
2. 80 ÷ 8 = **10** mega**bytes** por segundo.
3. Arquivo de 600 megabytes: 60 segundos.
| Escrita | Quer dizer |
| Mb | megabit: velocidade da rede |
| MB | megabyte: tamanho do arquivo |
ex: Ovo e caixa: 80 ovos não são 80 caixas.
! Dividir 600 por 80 e achar 7,5 segundos.
= Letra grande, byte grande.
? Internet de 200 Mb por segundo baixa um arquivo de 1.000 MB em quanto tempo? => 200 ÷ 8 = 25 MB por segundo; 1.000 ÷ 25 = 40 segundos.
@rai|RAID
4 discos de 1 TB:
| Nível | Ideia | Espaço | Aguenta |
| **0** | Divide | 4 TB | **Nada** |
| **5** | Paridade | 3 TB | 1 falha |
| **6** | Paridade dupla | 2 TB | 2 falhas |
| **10** | Espelha e divide | 2 TB | 1 por par |
O RAID **1** só espelha: 2 discos de 1 TB dão 1 TB.
Conta: RAID 5 perde um disco para a paridade; RAID 6 perde dois.
ex: 0 é "zero proteção".
RAID **não é backup**: apagou, apagou em todos.
! Dar segurança ao RAID 0 por ter vários discos: falhou um, perde tudo.
= Zero segurança, um espelho, cinco perde um, seis perde dois.
? 6 discos de 2 TB em RAID 5: quanto de espaço? => (6 − 1) × 2 = 10 TB.
@bio|Firmware
Programa **gravado no aparelho**.
| Tipo | Exemplo |
| Hardware | A placa |
| **Firmware** | **UEFI**, antiga BIOS; o da impressora, da TV |
| Software | Editor de texto |
Ao ligar:
1. A UEFI testa as peças.
2. Acha o disco.
3. Chama o sistema operacional.
ex: O reflexo do bebê: já nasce sabendo.
Fica em memória **não volátil** e pode ser atualizado.
! "BIOS é parte do sistema operacional."
= Meio do caminho entre a peça e o programa.
@ula|Dentro do processador
| Parte | Faz |
| **ULA** | **Calcula** e compara |
| **Unidade de controle** | **Comanda**: busca e decodifica |
| **Registradores** | **Guardam** o que está em uso |
Somar 2 e 3:
1. Controle busca a instrução.
2. Registradores recebem 2 e 3.
3. A ULA soma: 5.
4. O resultado volta a um registrador.
ex: Maestro, músico, estante com a partitura.
! Dizer que a unidade de controle faz as contas.
= Lógica e Aritmética: conta é da ULA.
`);
  P("TI.aud", `
@fas|As quatro fases
| Fase | Produz |
| **Planejar** | Objetivo, escopo, riscos |
| **Executar** | **Evidências** |
| **Relatar** | Achado, causa, efeito, recomendação |
| **Acompanhar** | Conferência da correção |
1. Achado: ex-servidores ainda têm senha.
2. Causa: o RH não avisa a TI.
3. Efeito: acesso indevido.
4. Recomendação: aviso automático.
ex: Consulta, exame, laudo, retorno.
! Terminar no relatório: falta o **acompanhamento**.
= Pensa, testa, conta, volta.
@pap|O auditor não conserta
| Quem | Faz |
| **Auditor** | Avalia e **recomenda** |
| **Gestor** | Decide e **corrige** |
Por quê: se ele corrige, depois vai auditar o **próprio** trabalho e perde a independência.
1. Auditor vê a falha na senha.
2. Escreve a recomendação.
3. A TI implanta.
4. Auditor confere depois.
ex: O fiscal da obra não assenta o tijolo.
! "O auditor deve implantar os controles que faltam."
= Aponta, não opera.
@ctr|Quando o controle age
| Controle | Momento | Exemplo |
| **Preventivo** | Antes | Senha, separar funções |
| **Detectivo** | **Descobre** | **Log**, conciliação |
| **Corretivo** | **Conserta** | Restaurar cópia |
1. Cadeado: preventivo.
2. Alarme: detectivo.
3. Seguro que repõe: corretivo.
ex: Fazer backup prepara a correção; **restaurar** é corrigir.
! Chamar o log de preventivo: ele registra, não impede.
= Evita, enxerga, emenda.
@ger|Controles gerais e de aplicação
| Nível | Protege | Exemplo |
| **Gerais** | **Todo** o ambiente | Quem entra na sala, quem muda programas |
| **De aplicação** | **Um** sistema | Campo só aceita CPF válido |
De aplicação: entrada, processamento, saída.
1. O sistema valida o CPF muito bem.
2. Mas qualquer um altera o programa.
3. O controle geral falhou: a validação não vale nada.
ex: Muro do condomínio e fechadura do apartamento.
Por isso avaliam-se os **gerais primeiro**.
! Marcar "controle de acesso à rede" como de aplicação.
= Geral é o muro.
@tes|Dado falso ou programa do auditor
| Técnica | Dados | Programa |
| **Dados de teste** | **Falsos** | Do **auditado** |
| **Simulação paralela** | **Reais** | Do **auditor** |
1. Teste: ponho uma venda de 100 com alíquota de 18%. Espero 18. Saiu 18? Bom.
2. Simulação: pego as vendas de maio, calculo no meu programa e comparo com o total deles.
ex: Provar a balança com um peso conhecido, ou pesar a fruta em outra balança.
! Trocar os dois.
= Teste testa o programa deles; paralela corre ao lado.
@itf|Empresa fictícia
**ITF**: põe uma empresa inventada **dentro** do sistema real, junto com as de verdade.
| Técnica | Onde roda |
| Dados de teste | À parte, em geral |
| **ITF** | No sistema em **produção** |
1. Cria a "Loja Teste".
2. Lança vendas nela, durante o dia normal.
3. Confere o resultado.
4. **Retira** os valores dos totais.
ex: Cliente oculto na loja aberta.
! Esquecer o risco: a loja falsa pode sujar o balanço real.
= Fantasma no meio dos vivos.
@seg|Separar funções
Quem faz não confere; quem pede não aprova.
| Junta | Risco |
| Programar **e** pôr em produção | Código escondido |
| Autorizar **e** pagar | Paga a si mesmo |
| Cadastrar fornecedor **e** pagar | Fornecedor fantasma |
1. Para fraudar, agora são precisas **duas** pessoas.
ex: Um corta o bolo, o outro escolhe o pedaço.
Equipe pequena: usa-se controle **compensatório**, como revisão do chefe.
! Dizer que ela impede o **conluio**. Só dificulta.
= Duas mãos, quatro olhos.
@cob|COBIT 2019
| Parte | Verbo | Sigla |
| **Governança** | Avaliar, dirigir, monitorar | **EDM** |
| Gestão | Planejar | APO |
| Gestão | Construir | BAI |
| Gestão | Entregar | DSS |
| Gestão | Monitorar | MEA |
1. Conselho decide **para onde**: governança.
2. Diretoria faz **acontecer**: gestão.
40 objetivos: 5 de governança e 35 de gestão.
ex: Dono do navio e capitão.
! Colocar MEA na governança por ter "monitorar".
= EDM manda; os outros quatro fazem.
@tri|Trilha de auditoria
| Precisa ter | Exemplo |
| **Quem** | usuário maria.s |
| **O quê** | mudou alíquota de 18 para 12 |
| **Quando** | 3/5/2027 14h02 |
| **De onde** | máquina 10.0.0.8 |
1. Guardar em outro servidor.
2. Impedir mudança, até pelo **administrador**.
3. Acertar os **relógios** de todos.
ex: Caixa-preta do avião: o piloto não pode apagar.
Senha compartilhada estraga tudo: quem foi "admin"?
! Aceitar log que o próprio auditado pode editar.
= Quem, quê, quando, onde, sem borracha.
`);
  P("TI.cont", `
@bia|Análise de impacto
Pergunta: se parar, **quanto dói** e **em quanto tempo**?
| Processo | 1 hora | 1 dia | Ordem |
| Emitir nota | Grave | Gravíssimo | **1º** |
| Atender telefone | Leve | Grave | 2º |
| Jornal interno | Nada | Nada | Último |
1. Lista os processos.
2. Mede o impacto no tempo.
3. Define prioridade, RTO e RPO.
ex: Casa pegando fogo: o que salvo primeiro?
! Confundir com análise de **risco**, que pergunta a causa e a chance.
= BIA mede a dor, não a causa.
@rto|RTO
**T**empo máximo para **voltar**.
1. RTO: 4 horas.
2. Caiu às 15h.
3. Tem de voltar até **19h**.
| Voltou às | Cumpriu? |
| 18h | Sim: 3 h |
| 20h | Não: 5 h |
ex: Quanto tempo a loja pode ficar fechada depois da queda.
RTO curto custa mais: exige equipamento já pronto.
! Contar desde o último **backup**: isso é RPO.
= T de Tempo parado.
@rpo|RPO
Quanto **dado** aceito perder, medido em tempo, para **trás**.
1. Último backup: 12h.
2. Queda: 15h.
3. Perdi 3 h de dados.
4. RPO era 1 h: **falhou**.
| RPO | Backup no mínimo a cada |
| 24 h | Dia |
| 1 h | Hora |
| Zero | Espelhamento na hora |
ex: Quantas páginas aceito reescrever se o computador apagar?
! Trocar com RTO.
= P de Ponto no Passado.
? Backup às 8h e às 14h, queda às 13h. Quanto se perdeu? => Desde as 8h: 5 horas.
@mtp|O limite máximo
**MTPD**: tempo a partir do qual o estrago é **insuportável**.
| Medida | Exemplo |
| RTO (meta) | 4 h |
| **MTPD** (limite) | 8 h |
1. RTO tem de ser **menor**: sobra margem.
2. RTO de 10 h com MTPD de 8 h: o plano já nasce falho.
ex: Fôlego debaixo d'água: aguento 60 segundos; planejo subir em 30.
**MBCO**: o mínimo de serviço nesse período, como 50%.
! Inverter: RTO maior que MTPD.
= Meta antes do precipício.
@sit|Hot, warm e cold
| Site | Tem | Volta em | Custo |
| **Hot** | Tudo, com dados | Minutos | Alto |
| **Warm** | Parte | Horas ou dias | Médio |
| **Cold** | Espaço, luz, rede | Semanas | Baixo |
1. RTO de 10 minutos: hot.
2. RTO de 1 mês: cold serve.
ex: Casa de praia mobiliada; com parte dos móveis; terreno com luz.
! Dizer que o cold já tem servidores.
! Escolher sempre o hot: escolha pelo **RTO**.
= Quente pronto, frio vazio.
@inc|Incremental
Copia o que mudou desde o **último backup**, de **qualquer** tipo.
| Dia | Copia |
| Dom | Tudo (completo) |
| Seg | Só o de segunda |
| Ter | Só o de terça |
| Qua | Só o de quarta |
Pane na quinta:
1. Restaura domingo.
2. Depois segunda, terça **e** quarta: 4 peças.
ex: Diário: cada dia uma folha; para reconstruir, preciso de todas.
Grava **rápido**, restaura **devagar**. Se a de terça estragou, perco dali em diante.
! Restaurar só com o último.
= Pouco por dia, muitos para voltar.
@dif|Diferencial
Copia o que mudou desde o último **completo**.
| Dia | Copia |
| Dom | Tudo |
| Seg | Seg |
| Ter | Seg + ter |
| Qua | Seg + ter + qua |
Pane na quinta: domingo + **quarta**: 2 peças.
| Ponto | Incremental | Diferencial |
| Gravar | Rápido | Cresce a cada dia |
| Restaurar | Lento | **Rápido** |
ex: Resumo acumulado: o último já tem todos.
! Trocar os dois nomes.
= Diferencial: diferença em relação ao completo.
@321|Regra 3-2-1
| Número | Quer dizer |
| **3** | Cópias dos dados |
| **2** | Tipos de mídia |
| **1** | **Fora** do local |
1. Original no servidor.
2. Cópia no disco externo.
3. Cópia na nuvem, outra cidade.
Contra ransomware: uma cópia **desconectada** ou que ninguém altera.
ex: Foto no celular, no computador e na casa da sua mãe.
**Testar** a volta: backup nunca testado é só esperança.
! Três cópias no mesmo prédio: um incêndio leva tudo.
= Três cópias, dois jeitos, uma longe.
@dis|Disponibilidade
MTBF: tempo médio **funcionando**. MTTR: tempo médio de **reparo**.
1. Funciona 99 h; conserta em 1 h.
2. 99 ÷ (99 + 1) = **99%**.
| Disponível | Parada por ano |
| 99% | 3,65 dias |
| 99,9% | 8,76 h |
| 99,99% | 53 min |
Conta: 1% de 365 dias dá 3,65.
ex: Dois modos de melhorar: quebrar menos ou consertar mais rápido.
Peças em **série** multiplicam: duas de 99% dão cerca de 98%.
! Dividir só pelo MTBF.
= Funcionando sobre tudo.
? MTBF 490 h, MTTR 10 h? => 490 ÷ 500 = 98%.
`);
  P("TI.min", `
@kdd|KDD e mineração
A mineração é **uma etapa** do caminho.
1. Seleção: escolho as notas de 2026.
2. Pré-processamento: tiro erros.
3. Transformação: ponho em formato.
4. **Mineração**: acho o padrão.
5. Interpretação: vale alguma coisa?
| Termo | É |
| KDD | O caminho todo |
| Mineração | O passo 4 |
ex: Garimpo: achar o rio, peneirar, encontrar, avaliar a pedra.
! Tratar os dois como iguais. Alguns autores fazem isso; a prova costuma cobrar a diferença.
= Mineração é o miolo.
@cri|CRISP-DM
| Fase | Pergunta |
| 1. Negócio | O que quero resolver? |
| 2. Dados | O que tenho? |
| 3. **Preparar** | Está limpo? |
| 4. Modelar | Que técnica? |
| 5. Avaliar | Resolve o problema do **negócio**? |
| 6. Implantar | Quem vai usar? |
1. A 3 costuma levar mais tempo.
2. Dá para **voltar**: avaliei, não serviu, volto ao negócio.
ex: Ninguém cozinha antes de saber quem vem jantar.
! Começar pelos dados.
= Negócio, dados, prepara, modela, avalia, implanta.
@cla|Classificar ou agrupar
| Ponto | Classificação | Agrupamento |
| Categorias | **Já existem** | Eu **descubro** |
| Exemplos com resposta? | Sim: **supervisionada** | Não |
| Exemplo | Sonega ou não | Perfis de empresa |
1. Mostro 1.000 empresas já rotuladas: aprende e rotula a próxima. Classificação.
2. Jogo 1.000 sem rótulo: ele forma 4 montes. Agrupamento.
ex: Pôr a roupa em gavetas com etiqueta x separar um monte de roupa sem etiqueta.
! Chamar agrupamento de supervisionado.
= Gaveta com nome, classifica; sem nome, agrupa.
@reg|Regressão
Prevê um **número**.
| Pergunta | Tarefa |
| **Quanto** vou arrecadar? | Regressão |
| **Vai** sonegar? | Classificação |
| Quais **se parecem**? | Agrupamento |
| O que vem **junto**? | Associação |
1. Vendas de 100 deram imposto de 18; vendas de 200, 36.
2. Vendas de 150? O modelo prevê 27.
ex: Prever a altura do filho pela dos pais.
! **Regressão logística**, apesar do nome, serve para **classificar**.
= Quanto? Regressão.
@knn|k-NN e k-means
| Técnica | Tarefa | O k é |
| **k-NN** | **Classifica** | Quantos **vizinhos** consulto |
| **k-means** | **Agrupa** | Quantos **grupos** quero |
Com k-NN e k igual a 3:
1. Empresa nova; as 3 mais parecidas: sonega, sonega, não.
2. Vota a maioria: sonega.
Com k-means e k igual a 4: reparte tudo em 4 grupos, em torno de médias.
ex: "Diga-me com quem andas" x dividir a turma em 4 times.
! Trocar pela letra k igual.
= N de vizinho (neighbor); means, média.
@sup|Suporte, confiança e lift
100 compras: 20 com pão, 50 com leite, 15 com os dois.
| Medida | Conta | Dá |
| **Suporte** | Os dois ÷ **total** | 15 em 100: 15% |
| **Confiança** (pão leva a leite) | Os dois ÷ **pão** | 15 em 20: 75% |
| **Lift** | Confiança ÷ frequência do leite | 0,75 ÷ 0,5 = 1,5 |
1. Lift 1,5: entre quem leva pão, o leite aparece 1,5 vez a frequência normal.
2. Lift 1: não há relação.
ex: Suporte: é comum? Confiança: é certo? Lift: ajuda?
! Dividir a confiança por 50: essa é a regra **inversa** (leite leva a pão): 30%.
= Total, quem começou, ganho.
? 200 compras; 40 com fralda; 100 com cerveja; 30 com as duas. Suporte, confiança e lift de fralda para cerveja? => 15%; 75%; 0,75 ÷ 0,5 = 1,5.
@pre|Precisão e recall
100 empresas; 20 sonegam. O modelo **acusa 25** e acerta 15.
| Medida | Pergunta | Conta |
| **Precisão** | Dos que **acusei**, quantos eram? | 15 em 25: 60% |
| **Recall** | Dos que **eram**, quantos achei? | 15 em 20: 75% |
1. Falsos positivos: 25 − 15 = 10 inocentes acusados.
2. Falsos negativos: 20 − 15 = 5 escaparam.
ex: Rede de pesca: precisão é não pegar bota; recall é não deixar peixe.
Doença grave: prefira recall alto.
! Trocar os denominadores.
= Precisão olha o que **eu disse**; recall, a **realidade**.
@acu|Quando a acurácia engana
Acurácia: total de acertos ÷ total.
1. 1.000 empresas, 10 sonegam (1%).
2. Modelo preguiçoso: "ninguém sonega".
3. Acerta 990: **99%**.
4. Achou sonegadores: **zero**. Recall 0.
| Classes | Use |
| Equilibradas | Acurácia serve |
| **Uma é rara** | Recall, precisão, F1 |
ex: Detector de incêndio que nunca toca acerta quase todos os dias.
! "99% de acurácia prova um ótimo modelo."
= Raro? Desconfie da acurácia.
@ove|Sobreajuste
O modelo **decorou** o treino.
| Situação | Treino | Dados novos |
| **Sobreajuste** | 99% | 60% |
| Bom | 88% | 86% |
| Subajuste | 60% | 58% |
Defesas:
1. Separar treino e teste.
2. **Validação cruzada**.
3. **Podar** a árvore, simplificar.
4. Mais dados.
ex: Aluno que decora o gabarito do simulado e trava na prova.
! Comemorar 100% no treino.
= Decorou, não aprendeu.
@ola|OLAP ou mineração
| Ponto | OLAP | Mineração |
| Quem pergunta | **Você** | O **algoritmo** descobre |
| Exemplo | "Quanto a loja A vendeu?" | "Lojas assim costumam sonegar" |
| Resultado | Resumo | Padrão, previsão |
1. OLAP: já tenho a suspeita e confiro.
2. Mineração: nem sabia o que procurar.
ex: Olhar um endereço no mapa x descobrir um caminho novo.
Podem trabalhar juntas, sobre o mesmo armazém.
! Dizer que drill down é técnica de mineração.
= Um responde, o outro revela.
`);
})();
