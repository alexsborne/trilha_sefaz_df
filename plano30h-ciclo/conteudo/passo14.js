/* Explicação passo a passo dos pontos de Auditoria (parte 2). Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("AUD.amostra", `
@conc|O que faz um teste ser amostragem
Três marcas juntas:
1. Testa **menos de 100%** dos itens.
2. **Todos** têm chance de ser escolhidos.
3. O objetivo é concluir sobre **o conjunto**.
| Teste | É amostragem? |
| Sorteia 100 de 5.000 notas | Sim |
| Olha todas as 5.000 | Não |
| Olha as 20 maiores | Não |
ex: O cozinheiro prova uma colher da sopa mexida e conclui sobre a panela toda.
População é a panela; unidade de amostragem é a colher. **Estratificar** é separar em grupos parecidos: notas acima e abaixo de R$ 10 mil.
! "Todos têm a **mesma** chance." Basta ter chance; na seleção por valor, a nota maior tem mais.
= Parte, chance, conjunto.
@espec|Escolher os maiores valores não é amostragem
É um meio **válido** de seleção, mas a conclusão fica só nos itens vistos.
1. Olhou as 20 maiores notas: R$ 2 milhões.
2. Achou erro de R$ 40 mil (2%).
3. **Não pode** dizer que as outras 4.980 têm 2% de erro.
| Meio | Projeta? |
| Todos os itens | Não precisa |
| Itens específicos | Não |
| Amostragem | Sim |
ex: Medir a altura dos jogadores de basquete não diz a altura média da cidade.
Se o que sobrou for relevante, é preciso testá-lo de outro jeito, inclusive com amostra.
! "O teste dos itens de maior valor é inválido." É válido, só não se projeta.
= Escolhi a dedo, falo só do que vi.
@estat|Amostragem estatística: duas condições
1. Seleção **aleatória**.
2. Avaliação pela **teoria das probabilidades**, inclusive medindo o risco de amostragem.
Faltou uma, é não estatística.
| Caso | Tipo |
| Sorteou e calculou o risco | Estatística |
| Sorteou e julgou no olho | Não estatística |
| Escolheu por julgamento | Não estatística |
ex: Pesquisa eleitoral com margem de erro é estatística. Perguntar a vizinhos escolhidos por você, não.
As duas são aceitas pela norma. A não estatística não é "errada".
! "O **tamanho** da amostra distingue as duas." Não é critério.
= Sorteio mais probabilidade.
@sistem|Seleção sistemática, com conta
1. População 5.000, amostra 100.
2. Intervalo: 5.000 ÷ 100 = **50**.
3. Sorteia o começo entre 1 e 50: saiu 7.
4. Pega 7, 57, 107, 157...
| Método | Como escolhe |
| Aleatório | Sorteio puro |
| Sistemático | Intervalo fixo |
| Por unidade monetária | Cada real é uma unidade |
| Em bloco | Itens seguidos |
ex: Entregar um panfleto a cada 50 pessoas que passam.
Cuidado: se a população tem um **padrão** que repete a cada 50, a amostra sai viciada.
! Dizer que o começo pode ser escolhido livremente. Deve ser sorteado.
= Divide, sorteia o início, pula igual.
@acaso|Ao acaso não é aleatório
O nome engana. **Aleatório** usa sorteio técnico; **ao acaso** é pegar sem critério, evitando preferência.
| Seleção | Técnica | Serve para estatística? |
| Aleatória | Gerador de números | Sim |
| Sistemática | Intervalo com sorteio | Sim |
| Ao acaso | Nenhuma | **Não** |
| Em bloco | Itens vizinhos | Não |
ex: Puxar pastas da gaveta sem olhar parece neutro, mas a mão vai mais às do meio.
A seleção em bloco (todas as notas de março) em geral **não é adequada**: março pode não parecer com o resto do ano.
! Tratar "ao acaso" como sinônimo de "aleatória".
= Sem sorteio, sem estatística.
## 2
@eficac|O erro que fere a eficácia: confiar demais
O auditor conclui que **está bom e não está**. A opinião sai errada: é o mais grave.
| Teste | Conclusão errada |
| De controle | Controle parece mais eficaz do que é |
| De detalhes | "Não há distorção", e há |
1. Amostra: 100 notas, todas certas, por sorte.
2. Nas outras 4.900, havia muitas erradas.
3. Opinião limpa indevida.
ex: O teste de alarme deu normal e a casa pegou fogo.
! Chamar isso de problema de eficiência. Eficácia é **acertar**; eficiência é acertar com pouco esforço.
= Confiou demais: resultado errado.
@eficie|O erro que fere a eficiência: confiar de menos
O auditor conclui que **está ruim e não está**. Faz mais testes, descobre que estava certo. A opinião fica correta, só custou mais.
| Teste | Conclusão errada | Consequência |
| De controle | Parece menos eficaz do que é | Mais testes |
| De detalhes | "Há distorção", e não há | Investiga à toa |
ex: O alarme tocou sem fogo: os bombeiros vieram à toa, mas ninguém se queimou.
| Erro | Afeta |
| Confiar demais | Eficácia |
| Confiar de menos | Eficiência |
! Inverter o par. Memorize pelo dano: resultado errado é efic**á**cia; trabalho a mais é efici**ê**ncia.
= Desconfiou à toa: só trabalho a mais.
@naoam|Risco que não vem da amostra
É concluir errado por outro motivo: teste inadequado ou não perceber o erro que estava na frente.
| Situação | Tipo de risco |
| A nota falsa não foi sorteada | De amostragem |
| Foi sorteada e o auditor não viu | **Não** resultante da amostragem |
| Usou o teste errado | Não resultante da amostragem |
ex: O goleiro que olha para o lado certo e mesmo assim deixa passar. O problema não foi onde olhou.
Existe mesmo examinando **100%** dos itens. Diminui com treino, supervisão e bom planejamento, não com amostra maior.
! "Examinar todos os itens elimina o risco de erro do auditor." Elimina só o de amostragem.
= Olhou e não viu.
@tam|O que faz a amostra crescer ou diminuir
| Se aumenta | A amostra |
| Risco avaliado de distorção | Cresce |
| Erro **esperado** | Cresce |
| Confiança desejada | Cresce |
| Erro **tolerável** | Diminui |
| Uso de outros testes | Diminui |
| Estratificação | Diminui |
| População já grande | Quase não muda |
ex: Se aceito errar o peso por 5 kg, uma balança simples serve (tolerável alto, pouco esforço). Se só aceito 5 g, preciso medir muito melhor.
Pergunta que resolve: isso me obriga a ter **mais certeza** ou me deixa mais folgado?
! Dizer que dobrar a população dobra a amostra. A colher de prova é quase igual em panela média ou grande.
= Esperado sobe, amostra sobe; tolerável sobe, amostra desce.
## 3
@perdido|Documento da amostra que não aparece
| Item sorteado | O que fazer |
| Cancelado corretamente | Substituir por outro |
| Perdido, sem como testar | Tentar alternativa; sem ela, tratar como **erro** |
1. Sorteou a nota 351 e ela não foi achada.
2. Procura prova alternativa: comprovante de entrega, pagamento.
3. Não achou: conta como desvio (controle) ou distorção (valor).
ex: Aluno que não entrega a prova recebe zero, não troca com o colega.
Por que não trocar: a nota sumida pode ser justamente a falsa.
! "Item não localizado deve ser substituído por outro."
= Não se aplica, troca; sumiu, conta como erro.
@projeta|Levar o erro da amostra para o todo
1. Amostra: R$ 100 mil. Erro: R$ 2 mil.
2. Taxa: 2 ÷ 100 = 2%.
3. População: R$ 3 milhões.
4. Erro projetado: 3.000.000 × 2% = **R$ 60 mil**.
5. Tolerável: R$ 50 mil. Passou: precisa agir.
| Teste | Projeta? |
| De detalhes | Sim, em reais |
| De controle | Não precisa: a taxa já é a da população |
ex: 2 laranjas ruins em 100 da caixa: espere umas 60 ruins em 3.000.
Se passou do limite: pedir à administração que investigue e corrija, ampliar a amostra ou fazer outro teste.
! Comparar os R$ 2 mil da amostra com o tolerável. Compara-se o **projetado**.
= Taxa vezes população.
? Amostra 50 mil com erro de 500; população 4 milhões. Projetado? => 1% de 4 milhões = 40 mil.
@anom|Anomalia: erro que não representa os outros
É a exceção comprovada, que **não se projeta**.
1. Achou erro de R$ 5 mil.
2. Ocorreu no único dia em que o sistema caiu.
3. Testa outros dias: nenhum erro igual.
4. Conclui, com **alto grau de certeza**, que é anomalia.
| Tratamento | |
| Projeta para a população | Não |
| Soma o próprio valor, se não corrigido | **Sim** |
ex: A febre no dia da vacina não significa que você tem febre todo dia.
! Chamar de anomalia todo erro que "parece isolado". Precisa de teste extra que comprove.
! Ignorar o valor. Os 5 mil continuam contando.
= Único, provado e somado.
`.replace("| Tratamento | |", "| Tratamento | Resposta |"));
  P("AUD.areas", `
@exist|Existência e integridade no mesmo exemplo
| Afirmação | Pergunta | Caminho |
| Existência | O que está no livro é real? | Livro para documento |
| Integridade | O que é real está no livro? | Documento para livro |
1. Venda falsa: está no livro, não tem nota. Só se acha **saindo do livro**.
2. Venda omitida: tem nota, não está no livro. Só se acha **saindo da nota**.
ex: Conferir se cada nome da lista está na sala, ou se cada pessoa da sala está na lista.
| Teste | Encontra |
| Do livro | Superavaliação |
| Do documento | Subavaliação |
! Decorar sem pensar. Pergunte: de onde eu teria de partir para **esbarrar** no problema?
= Falso se acha no papel que não existe; omitido, no livro que não tem.
@dir|Para que lado cada conta costuma errar
Quem quer parecer melhor aumenta o que é bom e esconde o que é ruim.
| Conta | Erro típico | Afirmação testada |
| Ativo, receita | Para mais | Existência |
| Passivo, despesa | Para menos | Integridade |
ex: No currículo, inflam-se cursos e omitem-se demissões.
Exceção: empresa que quer pagar **menos imposto** faz o contrário, escondendo receita e inventando despesa. É o que o auditor fiscal procura.
! Aplicar a regra sem olhar o interesse. Em fiscalização de ICMS, a busca é por venda **omitida**.
= Bom inflado, ruim escondido.
@caixa|Contagem de caixa
1. De **surpresa**, sem aviso.
2. **Todos os fundos ao mesmo tempo**.
3. Com o **responsável presente**.
4. Recibo assinado na devolução do dinheiro.
| Cuidado | Evita |
| Surpresa | Repor o que faltava |
| Tudo junto | Passar dinheiro de um cofre ao outro |
| Responsável presente | "O auditor levou" |
ex: Três cofres deviam ter 1.000 cada, e há só 2.000 no total. Contando um por dia, o dinheiro passeia e os três parecem cheios.
Fraude típica: **vale fictício** no lugar do dinheiro.
! Contar sozinho, para ter independência. É o erro mais comum.
= Surpresa, tudo junto, com o dono da chave.
@banco|O que se pede na carta ao banco
Não é só o saldo.
| Pergunta | Descobre |
| Saldos das contas | Dinheiro inexistente |
| Empréstimos | Dívida não registrada |
| Garantias e avais | Bens presos, riscos |
| Aplicações | Limite para usar |
Depois vem a **conciliação**, que explica a diferença entre extrato e livro:
1. Extrato: 120. Livro: 100.
2. Cheque de 20 emitido e ainda não descontado.
3. 120 − 20 = 100. Explicado.
ex: Você deu um cheque de R$ 20 e o vizinho não foi ao banco: o saldo do aplicativo mostra dinheiro que já não é seu.
Fraude típica: transferência no último dia contada nos **dois** bancos.
! Mandar carta só aos bancos com saldo. Conta com saldo zero também pode ter dívida.
= Saldo, dívida, garantia.
@cli|Cliente não respondeu à carta
1. Reenvia a carta.
2. Persistiu o silêncio: **procedimento alternativo**.
3. Vê se pagou depois: recebimento de 12/1.
4. Vê o comprovante de **entrega** e o pedido.
| Prova | O que mostra |
| Carta respondida | A dívida existe |
| Pagou em janeiro | Existe **e** tem valor |
| Só a nota emitida | Fraca: a empresa que fez |
ex: O amigo não respondeu se te deve, mas transferiu o dinheiro na semana seguinte: devia.
Fraude típica: o empregado embolsa o pagamento de A e cobre com o de B, e assim por diante. A **idade das dívidas** e a data do depósito revelam.
! Excluir o cliente da amostra porque ele não respondeu.
= Silêncio? Veja se pagou e se recebeu.
@est|Acompanhar a contagem do estoque
Obrigatório quando o estoque é relevante, salvo se **impraticável**.
| Situação | Providência |
| Contagem em outra data | Testar entradas e saídas do intervalo |
| Estoque com terceiros | Confirmar ou inspecionar |
| Não pôde ir no dia | Contar em outra data |
| Impraticável | Outro teste; se não der, modifica a opinião |
1. Contagem em 10/1: 500.
2. Entraram 80 e saíram 120 desde 31/12.
3. Em 31/12: 500 − 80 + 120 = **540**.
ex: Caixa vazia no fundo da pilha: por isso se manda abrir algumas, não só contar as de fora.
! Custo ou dificuldade não tornam a contagem impraticável.
= Vai, vê, abre, conta de teste.
## 2
@pass|Passivo não registrado
| Fonte | O que mostra |
| Pagamentos de janeiro | Conta de dezembro paga em 12/1 |
| Faturas recebidas depois | Consumo do ano anterior |
| Carta a fornecedor com saldo zero | Dívida que o livro esconde |
| Atas e contratos | Compromissos assumidos |
1. Luz de dezembro: R$ 9 mil, paga em 12/1.
2. No balanço de 31/12 não aparece.
3. Ajuste: despesa +9, passivo +9.
ex: Para saber quem tem conta pendente no bar, olhe quem veio pagar no mês seguinte.
! Escolher para a carta só os fornecedores de maior **saldo**. Escolha os de maior **movimento**, mesmo com saldo zero.
= O que foi pago depois conta o que faltou antes.
@adv|Carta aos advogados
O advogado sabe o que a contabilidade pode não ter registrado: processos, valores e chance de perda.
| Chance de perder | No balanço |
| Provável | Provisão |
| Possível | Nota |
| Remota | Nada |
1. Carta informa: processo de R$ 2 milhões, perda provável.
2. O livro não tem provisão.
3. Falta passivo de 2 milhões.
ex: Só o médico sabe se a cirurgia é provável; o paciente tende a minimizar.
Quem **escreve** a carta é a administração, e o auditor a envia. A resposta vai **direto** ao auditor.
! Se a administração proíbe a carta e não há outro meio, é limitação: pode modificar a opinião.
= Pergunta a quem conhece o processo.
@sub|Eventos subsequentes nas contas
| Fato em janeiro | Já existia? | Tratamento |
| Falência de cliente em crise desde outubro | Sim | Ajusta a perda |
| Venda do estoque por menos que o custo | Sim | Ajusta o valor |
| Enchente | Não | Nota |
E o dever do auditor muda com o tempo:
| Período | Dever |
| Do fim do ano ao relatório | Procurar |
| Do relatório à divulgação | Agir se souber |
| Depois da divulgação | Agir se souber de algo que mudaria o relatório |
ex: O cliente devia 100 e quebrou em 20/1, mas já não pagava desde outubro: os 100 já não valiam em 31/12.
! Dizer que o auditor precisa **continuar procurando** depois do relatório.
= Causa velha ajusta; causa nova informa.
@cont|Continuidade operacional e a opinião
O auditor avalia se a empresa consegue seguir por pelo menos **12 meses**.
| Dúvida relevante | Opinião |
| Bem divulgada em nota | **Sem modificação**, com seção própria |
| Mal divulgada | Ressalva ou adversa |
| Balanço supõe que continua, mas não vai | Adversa |
ex: Prejuízos seguidos e dívida grande vencendo sem renovação. Se a nota conta tudo, o balanço não está errado: o leitor foi avisado.
A versão revisada da norma vale para períodos a partir de 1º/1/2027.
! "A dúvida sobre continuidade sempre gera ressalva."
= Contou direito, opinião limpa com aviso.
@fant|Funcionário fantasma
Alguém recebe e não trabalha, ou não existe.
1. Compara folha com o **cadastro** (admissão, documentos).
2. Compara com o **pagamento**: contas bancárias repetidas?
3. **Vê a pessoa**: vai ao local e confere a presença.
4. Olha desligados: continuam recebendo?
| Sinal | Suspeita |
| Dois nomes, mesma conta | Fantasma |
| Sem férias nem imposto | Fantasma |
| Demitido em maio na folha de junho | Pagamento indevido |
ex: No time inscrito há 11 nomes, mas só 10 chuteiras entram em campo.
! Conferir só se a soma da folha está certa. A conta bate mesmo com fantasma.
= Papel, conta e presença.
`);
  P("AUD.interna", `
@conc|O que a auditoria interna examina
Trabalha **para a própria entidade**: vê se processos, sistemas e controles são adequados e funcionam, e sugere melhora.
1. Observa: a mesma pessoa compra, recebe e paga.
2. Avalia: risco de desvio.
3. Recomenda: separar as funções.
| Olha para | Exemplo |
| Processo | Como se compra |
| Controle | Quem aprova |
| Resultado | Gastou bem? |
ex: É o técnico do próprio time, que aponta o que corrigir antes do jogo. O árbitro é a auditoria externa.
! Limitar a auditoria interna à contabilidade. O alcance é mais amplo.
= Olhar de dentro, para melhorar por dentro.
§ NBC TI 01.
@execut|Ela recomenda, não implanta
Se o auditor interno criasse o controle, depois teria de auditar a si mesmo.
| Tarefa | De quem |
| Avaliar o controle | Auditoria interna |
| Recomendar senha | Auditoria interna |
| Implantar a senha | Área responsável |
| Decidir se aceita | Administração |
ex: O nutricionista orienta; quem cozinha é você. Se ele cozinhasse, não poderia avaliar o prato com isenção.
! "Cabe à auditoria interna implantar e manter os controles internos." Isso é da **administração**.
= Aponta, sugere, acompanha.
@fraude|Achou indício de fraude: escrito e reservado
1. Registra os fatos e as provas.
2. Informa a **administração**, por escrito e de forma **reservada**.
3. Não avisa o suspeito nem investiga como polícia.
| | Fraude | Erro |
| Intenção | Há | Não há |
| Exemplo | Nota adulterada | Digitou 1.000 por 100 |
ex: Notas repetidas do mesmo fornecedor: relatório ao diretor. Comentar no corredor faz as provas sumirem.
O papel é **assessorar** na prevenção; a responsabilidade por ela é da administração.
! "Deve comunicar verbalmente a todos os envolvidos."
= Papel, envelope e a pessoa certa.
## 2
@observ|Testes de observância
Na auditoria interna, é o nome do teste que vê se o **controle funciona**.
| Meio | Faz |
| Inspeção | Vê documento e bem |
| Observação | Acompanha a execução |
| Investigação e confirmação | Pergunta a quem conhece |
1. Regra: toda compra tem autorização.
2. Separa 40 compras.
3. Três sem autorização: o controle falha em 7,5%.
ex: A placa diz "use capacete". O teste é ficar no portão e ver quantos usam.
! Confundir com o substantivo. Observância não diz se o valor está certo.
= A regra é cumprida?
@subst|Testes substantivos na auditoria interna
Buscam prova de que os **dados** são suficientes, exatos e válidos.
| Teste | Pergunta | Exemplo |
| Observância | Autorizou? | Ver a assinatura |
| Substantivo | O valor pago está certo? | Recalcular a nota |
1. Nota: 30 cadeiras a R$ 200.
2. Recalcula: 6.000.
3. Pago: 6.600. Diferença de 600 a explicar.
ex: Além de ver se o motorista tem carteira (observância), conferir se a quilometragem anotada bate com o painel (substantivo).
! Dizer que a auditoria interna só faz teste de controle.
= Regra é observância, número é substantivo.
@quali|As quatro qualidades da informação
| Qualidade | Significa | Exemplo |
| Suficiente | Convence pessoa prudente | Dez casos, não um boato |
| Adequada | Confiável, com boa técnica | Extrato do banco |
| Relevante | Apoia a conclusão | Do mesmo período |
| Útil | Ajuda a atingir metas | Mostra onde economizar |
ex: Para mudar o fornecedor, dez entregas atrasadas (suficiente), com protocolo (adequada), deste ano (relevante), mostrando o custo do atraso (útil).
A **útil** é a que a auditoria externa não destaca: vem do papel de melhorar a gestão.
! Trocar adequada por suficiente: a primeira é qualidade, a segunda é convencimento.
= SARU: suficiente, adequada, relevante, útil.
@risco|Risco da auditoria interna
É a chance de **não atingir satisfatoriamente o objetivo** do trabalho.
| Causa | Exemplo |
| Alcance limitado | Sem acesso à folha |
| Procedimento fraco | Só fez perguntas |
| Especialista mal usado | Laudo não conferido |
ex: O mecânico contratado para revisar o carro sem poder abrir o capô: o risco é entregar um diagnóstico ruim.
O planejamento trata disso: considera volume, complexidade, trabalhos anteriores e o que a administração espera.
! Definir como "emitir opinião errada sobre as demonstrações". Isso é risco da auditoria **externa**.
= Risco de não cumprir a missão.
## 3
@relat|O relatório e seu destino
É dirigido a **quem solicitou** o trabalho ou a quem este autorizar, e é **confidencial**.
| Parte | Exemplo |
| Objetivo e extensão | Compras de março |
| Fato | 3 de 40 sem autorização |
| Risco | Pagamento indevido |
| Recomendação | Bloquear no sistema |
ex: Exame médico: vai ao paciente ou a quem ele autorizar, não ao mural.
| Relatório | Público |
| Interno | Administração |
| Independente | Sócios, bancos, mercado |
! Dizer que é publicado junto com o balanço, ou que tem opinião padronizada. Tem conclusões e **recomendações**.
= Objetivo, imparcial, reservado.
@parcial|Relatório parcial avisa, não encerra
1. No meio do exame, descobre um desvio em curso.
2. Esperar dois meses custaria caro.
3. Emite relatório **parcial** para ação imediata.
4. Termina o trabalho e emite o **final**.
| Documento | Quando |
| Parcial | Urgência |
| Final | Sempre |
ex: O pedreiro avisa na hora que a viga está rachada e mesmo assim entrega o laudo completo no fim.
! "O relatório parcial dispensa o final."
= Urgente hoje, completo depois.
@auton|Empregado, mas com autonomia profissional
Ter chefe não significa aceitar que ele mude a conclusão.
| Ponto | Auditor interno |
| Vínculo | Pode ser empregado |
| Autonomia | Profissional, na técnica e na conclusão |
| Registro | Contador, pela norma do CFC |
| Sigilo | Continua depois que sai da empresa |
ex: O chefe de compras pede para tirar o nome dele do relatório. O auditor mantém o fato e registra o pedido.
! "Por ser empregado, não tem autonomia", ou "tem a mesma independência do externo". Nem uma, nem outra.
= Subordinado no contrato, livre na conclusão.
§ NBC PI 01.
@coop|Cooperar com o auditor externo
Pode entregar papéis de trabalho, com duas condições:
1. O externo **solicitou**.
2. A administração **autorizou**.
| Situação | Entrega? |
| Pediu e houve autorização | Sim |
| Pediu sem autorização | Não |
| Jornalista pediu | Não |
ex: A externa quer os testes de estoque de 10 filiais. Com o "sim" da diretoria, economiza-se trabalho.
Quanto a especialistas: se o auditor o contratou, responde pelo trabalho dentro do que lhe cabe; se foi a entidade, não.
! Dizer que o dever de sigilo impede qualquer cooperação.
= Pediu, autorizou, entregou.
@linhas|O modelo das três linhas
| Linha | Quem | Faz |
| 1ª | Área que executa | Compra e controla |
| 2ª | Apoio: riscos, conformidade | Orienta e monitora |
| 3ª | Auditoria interna | Avalia com independência |
ex: No futebol: quem joga (1ª), a comissão técnica que acompanha (2ª) e a análise independente do clube (3ª).
As duas primeiras são da **gestão**. A terceira responde ao órgão de governança (conselho).
As Normas Globais do IIA (instituto internacional dos auditores internos) valem desde janeiro de 2025.
! Colocar a gestão de riscos na terceira linha, ou a auditoria interna na segunda.
= Faz, apoia, avalia.
`.replace("| | Fraude | Erro |", "| Ponto | Fraude | Erro |"));
  P("AUD.intind", `
@obj|Dois objetivos diferentes
| Auditoria | Objetivo | Produto |
| Interna | Melhorar controles, riscos e gestão | Recomendação |
| Independente | Dar confiança às demonstrações | Opinião |
1. A interna descobre que ninguém confere as compras e sugere mudar.
2. A externa pergunta: isso distorceu o balanço?
3. Se não distorceu, a opinião é limpa, mesmo com o controle ruim.
ex: O personal trainer quer que você melhore. O avaliador do concurso só diz se você passou.
! Dizer que a externa existe para melhorar a gestão. Ela pode comunicar falhas, mas o fim é a **opinião**.
= Interna melhora; externa opina.
@indep|Quem é mais independente
| Ponto | Interna | Externa |
| Vínculo | Parte da entidade | Sem vínculo |
| Grau | Autonomia técnica | Independência |
| Chefe | Alta administração ou conselho | Nenhum na empresa |
ex: Um filho pode avaliar com honestidade a comida da mãe, mas quem lê prefere a crítica de alguém de fora.
Terceirizar a auditoria interna não a transforma em externa: o que define é o **objetivo**, não quem assina o contracheque.
! "A auditoria interna não tem nenhuma independência." Tem autonomia, em grau menor.
= Dentro, autonomia; fora, independência.
@pub|Para quem é cada trabalho
| Auditoria | Leitor |
| Interna | Diretoria, conselho, gerentes |
| Independente | Sócios, bancos, investidores, fisco |
1. Relatório interno: detalhado, com falha, risco e sugestão. Reservado.
2. Relatório independente: padronizado, público, com opinião.
ex: O diário do técnico fica no vestiário; o placar vai para a televisão.
! Dizer que o investidor recebe o relatório interno.
= Gestor de um lado, mercado do outro.
@vol|Quem faz mais testes
| Ponto | Interna | Externa |
| Frequência | Contínua | Periódica, em geral anual |
| Volume de testes | Maior | Menor |
| Alcance | Amplo | Demonstrações |
Por quê: a interna está lá o ano todo e pode olhar valores pequenos. A externa trabalha com **materialidade** e amostra.
ex: Quem mora na casa limpa todo dia; a faxina contratada vem uma vez e foca no que aparece.
! Achar que a externa faz mais testes por ter mais responsabilidade pública.
= Todo dia testa mais.
@usar|O externo aproveitando o interno
Antes de usar, três perguntas:
1. **Objetividade**: a quem ela se reporta?
2. **Competência**: tem preparo e recursos?
3. **Método**: trabalha de forma sistemática, com controle de qualidade?
| Forma de uso | O que é |
| Trabalho já feito | Aproveita a contagem de 10 filiais |
| Assistência direta | O interno trabalha sob supervisão do externo, se a lei permitir |
ex: Você aceita a medida que o pedreiro tirou, mas antes confere se a trena dele presta e mede uma parede de novo.
Quanto mais **julgamento** ou risco, menos se usa: estimativa complexa fica com o externo.
! Usar sem reexecutar nada.
= Pergunta quem, como e com que método.
@resp|A opinião tem um só responsável
O externo é o **único** responsável, use ou não o trabalho do interno.
| Frase | Certa? |
| O uso reduz a responsabilidade do externo | Não |
| O relatório divide a responsabilidade | Não |
| O externo revisa o que usou | Sim |
ex: O chef usa o molho feito pelo ajudante, mas quem assina o prato é ele.
! "O auditor deve mencionar no relatório o auditor interno cujo trabalho utilizou."
= Usou, revisou, assinou sozinho.
@sub|A quem a interna se reporta
Quanto mais alto, mais livre.
| Responde ao | Consegue auditar o financeiro? |
| Diretor financeiro | Difícil |
| Presidente | Melhor |
| Conselho de administração | **Ideal** |
ex: Se quem corrige sua prova é subordinado seu, a nota não vale muito.
Na prática se separam dois vínculos: **funcional** com o conselho (plano, resultado) e administrativo com a presidência (férias, verba).
! Colocá-la abaixo da contabilidade, por tratar de números.
= Ligada ao topo.
@exec|Não executar o que se audita
| Tarefa | Interna pode? |
| Avaliar o sistema de compras | Sim |
| Sugerir mudança | Sim |
| Assinar pagamento | Não |
| Implantar e operar o sistema | Não |
Por quê: perderia a **objetividade**. É a mesma lógica da autorrevisão.
ex: Quem escreveu o texto não enxerga os próprios erros de digitação.
Se um empregado veio da área de compras, espera-se um tempo antes de ele auditar essa área.
! "Para agilizar, a auditoria interna pode aprovar as despesas que examinará."
= Quem faz não confere.
`);
  P("AUD.gov", `
@tipos|Os três tipos de auditoria no setor público
| Tipo | Pergunta | Exemplo |
| Financeira | As contas são confiáveis? | Balanço do DF |
| Conformidade | Seguiu lei e contrato? | Licitação da merenda |
| Operacional | Deu bom resultado? | A fila de cirurgia caiu? |
1. Hospital comprou respirador.
2. Financeira: está registrado pelo valor certo?
3. Conformidade: houve licitação regular?
4. Operacional: está sendo usado e salvando gente?
ex: O mesmo respirador pode passar nas duas primeiras e reprovar na terceira, encaixotado no depósito.
! Tratar operacional como verificação de legalidade. Ela olha **desempenho**.
= Conta, regra, resultado.
@es|Os quatro E
| E | Pergunta | Exemplo |
| Economicidade | Comprou barato, com qualidade? | Seringa a R$ 1, não a R$ 2 |
| Eficiência | Fez mais com o mesmo? | Mais exames com a mesma equipe |
| Eficácia | Bateu a **meta**? | Prometeu 100, fez 100 |
| Efetividade | Mudou a **vida**? | A doença diminuiu |
1. Meta: vacinar 10 mil. Vacinou 10 mil: **eficaz**.
2. A doença não caiu: **não efetiva**.
3. Usou o dobro de enfermeiros do normal: **não eficiente**.
ex: Dieta: comprar comida boa por menos (economicidade), cozinhar sem desperdício (eficiência), cumprir o cardápio (eficácia), emagrecer (efetividade).
! Trocar eficácia por efetividade. Meta é o que **prometi fazer**; efeito é o que **mudou**.
= Custo, produtividade, meta, impacto.
@norma|Normas da auditoria pública
| Sigla | O que é |
| INTOSAI | Organização mundial dos tribunais de contas |
| ISSAI | Normas internacionais dela |
| NBASP | Normas brasileiras, alinhadas às ISSAI |
| Referencial da CGU | Controle interno federal, baseado no IIA |
Toda auditoria pública tem **três partes**: auditor, responsável (gestor) e usuários (Legislativo, sociedade). E três elementos: objeto, critérios e informações.
ex: Auditor: Tribunal de Contas do DF. Responsável: secretário de Saúde. Usuário: a Câmara Legislativa e você.
! Aplicar só as NBC TA ao setor público. Elas ajudam na financeira, mas as normas próprias são as NBASP.
= INTOSAI faz ISSAI, o Brasil adapta em NBASP.
@ach|As partes de um achado
Achado é a **diferença** entre o que deveria ser e o que é.
| Parte | Pergunta | Exemplo |
| Critério | Como deveria ser? | Três cotações |
| Condição | Como está? | Uma cotação |
| Causa | Por quê? | Sem roteiro de compra |
| Efeito | E daí? | Pagou 20% a mais |
1. Critério menos condição: achado.
2. A **causa** orienta a recomendação: criar o roteiro.
3. O **efeito** mostra a importância: R$ 200 mil a mais em R$ 1 milhão.
ex: Limite 60 (critério), você a 80 (condição), porque estava atrasado (causa), multa e risco (efeito).
! Trocar condição por critério. Condição é a **situação encontrada**.
= Deveria, está, por quê, e daí.
@forma|As cinco formas de fiscalizar
| Forma | Para quê |
| Levantamento | Conhecer o órgão |
| Auditoria | Examinar legalidade e desempenho |
| Inspeção | Suprir lacuna, apurar denúncia |
| Acompanhamento | Vigiar ao longo do tempo |
| Monitoramento | Ver se cumpriu as **decisões** |
1. Denúncia de obra parada: **inspeção**.
2. O Tribunal manda concluir em 90 dias.
3. Volta depois para conferir: **monitoramento**.
ex: Médico: conhecer o histórico, exame completo, exame pontual por uma dor, consultas mensais, retorno para ver se tomou o remédio.
! Acompanhamento e monitoramento: o primeiro vigia a **gestão** enquanto ocorre; o segundo confere a **decisão** já tomada.
= Conhecer, examinar, apurar, vigiar, conferir.
@contas|Contas de governo e contas de gestão
| Ponto | Governo | Gestão |
| De quem | Chefe do Executivo | Quem lida com o dinheiro |
| Tribunal de Contas | Parecer prévio em 60 dias | **Julga** |
| Quem julga | Legislativo | Tribunal |
1. Governador do DF: o TCDF dá parecer, a Câmara Legislativa julga.
2. Diretor de hospital: o TCDF julga direto.
ex: O dono da empresa é avaliado pela assembleia, com base em um parecer técnico; o gerente do caixa é avaliado pelo próprio técnico.
! "O Tribunal de Contas julga as contas do governador."
= Chefe do Executivo: parecer. Os outros: julgamento.
@tce|Tomada de contas especial
Processo para quando alguém **não prestou contas** ou causou dano ao dinheiro público.
1. **Fato**: o que houve? Convênio de R$ 1 milhão sem comprovação.
2. **Responsável**: quem recebeu?
3. **Valor**: quanto falta?
4. Busca o ressarcimento.
| Gera | Não gera sozinha |
| Falta de prestação de contas | Simples erro formal sem dano |
| Desvio de dinheiro | Atraso já corrigido |
ex: O tesoureiro da festa não mostrou as notas: apura-se quem, quanto e cobra-se.
É medida de **exceção**: antes, a administração tenta resolver por conta própria.
! Dizer que serve para punir. O foco é **recompor** o prejuízo.
= Fato, quem, quanto.
@tit|Decisão do Tribunal vale como título
Decisão com **débito** (devolver) ou **multa** é título executivo: pode ir direto à cobrança, sem novo processo para provar a dívida.
1. O Tribunal condena o gestor a devolver R$ 300 mil.
2. Ele não paga.
3. A **procuradoria do ente** cobra na Justiça.
| Quem | Papel |
| Tribunal de Contas | Decide |
| Procuradoria | Executa |
ex: É como um cheque: quem o tem não precisa provar a dívida, só cobrar.
O ressarcimento baseado nessa decisão **prescreve** (STF, Tema 899).
! "O próprio Tribunal de Contas executa judicialmente suas decisões."
= Decide lá, cobra a procuradoria.
`);
})();
