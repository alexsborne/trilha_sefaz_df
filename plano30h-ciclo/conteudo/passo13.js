/* Explicação passo a passo dos pontos de Auditoria (parte 1). Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("AUD.normas", `
@razoavel|Segurança razoável: alta, mas nunca 100%
O auditor promete um nível **alto** de confiança, não uma garantia. Três coisas impedem a certeza total:
1. **Amostra**: ele olha 80 de 5.000 notas.
2. **Julgamento**: estimativas (perda com clientes) não têm resposta exata.
3. **Ocultação**: quem frauda esconde e combina versões.
| Nível | O que significa |
| Absoluta | Certeza: não existe em auditoria |
| Razoável | Alta: auditoria |
| Limitada | Menor: revisão |
ex: O exame de sangue bem feito detecta quase tudo, mas nenhum médico assina "impossível estar doente".
! "O auditor garante que não há distorção." Troque por: obtém segurança razoável de que não há distorção **relevante**.
= Razoável é alta, não absoluta.
§ NBC TA 200.
@fraude|Prevenir fraude é tarefa da casa
Quem tem a chave, contrata e define os controles é a **administração**, vigiada pela governança. Por isso a responsabilidade primária é delas.
| Quem | Papel |
| Administração e governança | Prevenir e detectar |
| Auditor | Segurança razoável de que não há distorção relevante, por fraude ou erro |
ex: O caixa foi desviado porque ninguém conferia. A falha primeira é de quem deixou sem conferência, como a casa sem tranca não é culpa do vistoriador.
Isso não livra o auditor: se ele não seguiu as normas, responde pelo próprio trabalho.
! Dizer que o auditor não tem **nenhum** dever quanto a fraude, ou que tem o dever principal. Os dois extremos são falsos.
= A empresa previne; o auditor procura distorção relevante.
@cetic|Ceticismo profissional: nem ingênuo nem acusador
É a mente que pergunta "isso faz sentido?" o tempo todo.
| Postura | Certa? |
| Acreditar porque o cliente é antigo | Não |
| Supor que todos mentem | Não |
| Conferir o que parece estranho | **Sim** |
1. Recebe extrato em PDF com fontes diferentes.
2. Não acusa nem aceita.
3. Pede o saldo **direto** ao banco.
ex: Ao comprar carro usado, você leva a um mecânico mesmo que o vendedor seja simpático.
**Julgamento** profissional é outra coisa: usar formação e experiência para decidir, como escolher a materialidade.
! Dizer que ceticismo é presumir desonestidade.
= Desconfia do papel, não ofende a pessoa.
## 2
@aparente|Independência de pensamento e independência aparente
Não basta ser imparcial: é preciso **parecer** a quem olha de fora.
| Face | Pergunta |
| De pensamento | Estou livre de influência? |
| Aparente | Um terceiro informado acreditaria nisso? |
1. O auditor é honesto e vai opinar com rigor.
2. A esposa é diretora financeira do cliente.
3. Pensamento: pode estar intacto. Aparência: quebrada.
4. Ele não deve auditar.
ex: Juiz que apita o jogo do time do filho pode ser justo, mas ninguém na arquibancada vai confiar.
! Aceitar o trabalho porque "ele garante ser imparcial". As duas faces são exigidas.
= Ser e parecer.
@autorrev|Autorrevisão e as outras ameaças
Quem revisa o próprio trabalho tende a não ver o próprio erro.
| Ameaça | Sinal |
| Autorrevisão | Audita o que ele mesmo fez |
| Interesse próprio | Tem dinheiro no cliente |
| Defesa do interesse | Briga pelo cliente em juízo |
| Familiaridade | Amigo, muitos anos juntos |
| Intimidação | Cliente ameaça trocá-lo |
ex: O escritório montou o balanço e agora quer auditá-lo: autorrevisão. É o aluno corrigindo a própria prova.
Para acertar: procure a **causa**. Medo: intimidação. Dinheiro: interesse próprio. Amizade: familiaridade.
! Salvaguarda (rodízio do sócio, revisão por outro) reduz a ameaça. Se nem ela resolver, **recusa** ou sai do trabalho.
= Eu fiz, eu não audito.
## 3
@riscos|Três riscos: dois são da empresa, um é do auditor
| Risco | De quem é | Exemplo |
| Inerente | Da empresa: a conta é propensa a erro | Estoque de joias |
| De controle | Da empresa: o controle falha | Uma pessoa compra e paga |
| De detecção | Do auditor: o teste não achou | Amostra pequena |
O auditor **avalia** os dois primeiros e só **ajusta** o terceiro, mudando seus testes.
ex: Chuva (inerente) e telhado furado (controle) já existiam. Você só decide quantos baldes usar e com que frequência olhar (detecção).
! "O auditor reduz o risco de controle melhorando o controle da empresa." Quem melhora é a empresa; ele recomenda.
= Inerente e controle ele encontra; detecção ele administra.
@inversa|Relação inversa, com conta
Risco de auditoria = distorção relevante × detecção. Se o resultado é fixo e um sobe, o outro desce.
1. Aceita 5% de risco de auditoria.
2. Inerente 80% × controle 50% = distorção **40%**.
3. Detecção máxima: 5% ÷ 40% = **12,5%**.
4. Se a empresa fosse melhor, com distorção de 20%: 5% ÷ 20% = **25%**.
| Distorção | Detecção permitida | Testes |
| 40% | 12,5% | Mais |
| 20% | 25% | Menos |
ex: Bairro perigoso, tranca melhor. Bairro tranquilo, tranca simples. A segurança final é a mesma.
! Achar que detecção "baixa" é pouco trabalho. É o contrário: errar pouco exige **mais** testes.
= Empresa arriscada, auditor rigoroso.
? Auditoria 4%, inerente 100%, controle 40%. Detecção? => 4 ÷ 40 = 10%.
@mater|Materialidade é valor e também natureza
Pergunta: **isso mudaria a decisão de quem lê?**
| Erro de R$ 1 mil | Relevante? |
| Em lucro de R$ 50 milhões | Não |
| Que transforma prejuízo em lucro | Sim |
| Que esconde fraude do diretor | Sim |
1. Materialidade do conjunto: R$ 500 mil.
2. Materialidade para execução (usada nos testes): R$ 375 mil.
3. A folga de 125 mil cobre erros pequenos que, somados, passariam do limite.
ex: Faltar R$ 5 no troco é nada para o banco e muito para quem só tinha R$ 10.
! Dizer que a norma **fixa** o percentual (5% do lucro, 1% da receita). É julgamento do auditor.
= Quanto e o quê.
@docs|Papéis de trabalho: 60 dias e 5 anos
| Regra | Prazo |
| Montar o arquivo final | Até 60 dias da data do relatório |
| Guardar | No mínimo 5 anos |
| Dono | O auditor |
1. Relatório: 15/3.
2. Conte 60 dias: 16 em março, 30 em abril, 14 em maio.
3. Arquivo pronto até **14/5**.
ex: Depois da formatura, há prazo para fechar a pasta do aluno; fechada, nada mais se tira.
Montar o arquivo é tarefa administrativa: organizar, não fazer teste novo. Depois do fechamento nada é apagado; acréscimo só com motivo, data e autor.
! Dizer que os papéis são da empresa auditada.
! Contar os 5 anos do fim do exercício. Conta da data do **relatório**.
= 60 para fechar, 5 para guardar.
## 4
@adversa|Opinião adversa: sei que está errado, e por toda parte
Duas perguntas resolvem qualquer opinião modificada:
1. Eu **sei** que está errado, ou **não consegui** saber?
2. O problema é localizado ou **generalizado**?
| Causa | Localizado | Generalizado |
| Está errado | Ressalva | **Adversa** |
| Não consegui saber | Ressalva | Abstenção |
ex: A controladora não somou as controladas. O auditor provou o erro, e ele contamina quase todo o balanço: adversa.
Generalizado é o que atinge muitas contas, ou uma parte muito grande, ou uma divulgação fundamental.
! Escolher adversa só porque o valor é alto. Se é alto mas preso a uma conta, é **ressalva**.
= Provei, e é geral: adversa.
@abst|Abstenção: não consegui saber
Aqui falta **evidência**, e o que pode estar errado é grande e espalhado.
| Situação | Opinião |
| Incêndio destruiu os registros | Abstenção |
| Não viu um depósito pequeno | Ressalva |
| Administração não assina a carta de responsabilidades | Abstenção |
1. Tenta outro caminho (cópias do banco, clientes).
2. Se não dá e o efeito possível é generalizado, abstém-se.
ex: O professor que recebeu a prova molhada e ilegível não dá zero nem dez: diz que não pode avaliar.
! Confundir com adversa. Adversa **afirma** que está errado; a abstenção não afirma nada.
= Não vi, não opino.
@enfase|Ênfase e outros assuntos não mudam a opinião
São recados ao leitor, com a opinião continuando limpa.
| Parágrafo | O tema está nas demonstrações? | Exemplo |
| Ênfase | **Sim**, já divulgado | Nota sobre processo judicial |
| Outros assuntos | **Não** | Ano anterior auditado por outro |
ex: Ênfase é marca-texto em algo que já está escrito. Outros assuntos é um bilhete colado na capa.
**Principais assuntos de auditoria** é outra seção: conta o que deu mais trabalho; obrigatória em companhias listadas.
! Usar ênfase no lugar de ressalva. Se há erro relevante, marca-texto não resolve: a opinião muda.
! Incerteza sobre continuidade bem divulgada tem **seção própria**, sem modificar a opinião.
= Está na nota: ênfase. Não está: outros assuntos.
## 5
@errofraude|Erro ou fraude: procure a intenção
| Fato | Intenção | Nome |
| Digitou 100 no lugar de 1.000 | Não | Erro |
| Aplicou norma errada por desconhecer | Não | Erro |
| Criou cliente que não existe | Sim | Fraude |
| Escondeu a dívida do banco | Sim | Fraude |
ex: Dar troco errado por distração é erro. Ficar com parte do troco fingindo distração é fraude. O valor é o mesmo.
Para o balanço, os dois são **distorção**; o que muda é a forma de investigar.
! Dizer que fraude é a distorção de valor alto e erro a de valor baixo. O tamanho não importa.
= Sem querer, erro; de propósito, fraude.
@sufapr|Suficiente é quantidade, apropriada é qualidade
| Prova | Suficiente? | Apropriada? |
| 50 cópias feitas pelo cliente | Muitas | Fracas |
| Carta do banco ao auditor | Uma | Forte |
| 2 notas originais de 5.000 | Poucas | Boas |
Apropriada tem duas partes: **relevante** (responde à pergunta) e **confiável** (vem de boa fonte).
ex: Dez amigos dizendo "acho que ele pagou" valem menos que um comprovante.
As duas se ligam: melhor qualidade pode reduzir a quantidade. O inverso não funciona.
! "Aumentar a quantidade compensa a baixa qualidade." Não compensa.
= Quantas? Suficiente. Que tal? Apropriada.
@limita|Quando a administração proíbe um teste
1. O auditor **pede** que a limitação seja retirada.
2. Se recusam, comunica à governança e tenta **teste alternativo**.
3. Conseguiu evidência? Opinião normal.
4. Não conseguiu: efeito localizado, **ressalva**; generalizado, **renuncia** se a lei permitir ou se **abstém**.
| Resultado | Opinião |
| Teste alternativo resolveu | Sem modificação |
| Falta algo localizado | Ressalva |
| Falta algo generalizado | Renúncia ou abstenção |
ex: O diretor proíbe falar com os clientes. O auditor verifica se pagaram em janeiro. Se pagaram, a dívida existia, e a proibição não estragou o trabalho.
! Pular direto para a abstenção.
! Controle interno ruim, **sozinho**, não modifica a opinião: só distorção ou falta de evidência.
= Pede, contorna, mede o estrago.
`);
  P("AUD.planej", `
@docs|Estratégia global e plano de auditoria
| Documento | Responde | Exemplo |
| Estratégia global | Alcance, época, direção, recursos | 3 filiais, em março, com especialista |
| Plano | Natureza, época e extensão dos **testes** | 40 cartas em 10/1 |
1. Primeiro a visão geral.
2. Depois o detalhe que a executa.
ex: Viagem: "10 dias no Nordeste de carro" é a estratégia; o roteiro com hotéis e horários é o plano.
A palavra **procedimentos** costuma denunciar o plano; a palavra **alcance**, a estratégia.
! Inverter os dois, ou dizer que o plano vem antes.
= Estratégia é o mapa; plano é o passo a passo.
@cont|O planejamento não termina quando a execução começa
Planejar é contínuo e repetitivo: começa logo depois da auditoria anterior e só acaba com o trabalho.
1. Janeiro: plano pronto.
2. Fevereiro: descobre uma filial nova.
3. Ajusta o plano e **documenta** o motivo.
| Afirmação | Certo? |
| É uma fase isolada | Não |
| Pode mudar no meio | Sim |
| Mudança dispensa registro | Não |
ex: O aplicativo de trânsito recalcula a rota quando surge um acidente.
O auditor pode conversar com a administração sobre o plano, mas sem revelar o que torna o teste previsível: não se avisa a hora da contagem surpresa.
! "O plano aprovado não pode ser alterado."
= Planeja, executa, replaneja.
@inicial|Primeira auditoria: dois passos a mais
Quando o cliente é novo, não se conhece o passado dele.
1. **Contato com o auditor anterior** (com autorização do cliente).
2. **Exame dos saldos de abertura**: o que já veio de antes.
| Por que olhar | Exemplo |
| O erro velho afeta o ano novo | Estoque de 31/12 anterior entra no custo deste ano |
1. Estoque inicial certo: 100; registrado: 130.
2. O custo deste ano fica 30 maior.
3. O lucro sai 30 menor, sem erro nenhum do ano.
ex: Médico novo pede os exames antigos e liga para o médico anterior.
! Dizer que saldo de abertura é problema só do auditor anterior.
= Cliente novo: ouça quem saiu e confira o ponto de partida.
@mat|O que é materialidade
É a linha que separa o erro que **importa** do que não importa para quem decide.
1. Escolhe uma referência: lucro de R$ 2 milhões.
2. Aplica um percentual por julgamento: 5%.
3. Materialidade: **R$ 100 mil**.
| Medida | Exemplo |
| Conjunto | 100 mil |
| Execução | 75 mil |
| Claramente trivial | 5 mil |
ex: Numa conta de supermercado de R$ 800, você não discute R$ 0,50, mas discute R$ 80.
Relação com o trabalho: quanto **menor** a materialidade, **mais** testes.
! Dizer que ela é definida pela administração ou que não pode ser revista. O lucro real saiu pela metade? A materialidade cai.
= O tamanho do erro que muda uma decisão.
@exec|Materialidade para execução: a margem de segurança
Serve para que vários erros pequenos, somados, não ultrapassem o limite sem ninguém notar.
1. Conjunto: 100 mil.
2. Execução: 75% = **75 mil**.
3. Os testes procuram erros a partir desse limite menor.
| Se usasse direto 100 mil | Risco |
| Três erros de 40 mil não corrigidos | Somam 120 mil: passou |
ex: Elevador que aguenta 600 kg traz a placa de 500.
! Inverter: a de execução é sempre **menor** que a do conjunto.
! Dizer que 75% está na norma. É prática de mercado.
= Mira mais baixo para não estourar.
@natureza|Pequeno em reais, grande em significado
| Distorção de R$ 3 mil | Por que importa |
| Fraude do diretor | Coloca em dúvida tudo o que ele diz |
| Faz a empresa cumprir a meta do contrato | O banco cobraria a dívida |
| Muda prejuízo em lucro | Muda a leitura do investidor |
| Erro de digitação em conta comum | Não importa |
ex: O empregado que levou R$ 10 do caixa preocupa mais do que os R$ 10.
O auditor avalia o **valor** e as **circunstâncias**, uma a uma e somadas.
! "Distorção abaixo da materialidade é sempre irrelevante." O "sempre" derruba.
= Pouco dinheiro pode dizer muito.
## 2
@riscos|Os componentes do risco de auditoria
Risco de auditoria: dizer que está bom quando está errado.
| Componente | Parte |
| Inerente | Distorção relevante |
| De controle | Distorção relevante |
| De detecção | Do auditor |
ex: Joalheria: fácil furtar (inerente), ninguém confere o cofre (controle), o auditor contou 5 de 500 peças (detecção). Os três juntos produzem a opinião errada.
A distorção relevante existe **mesmo que não haja auditoria**.
É avaliada em dois níveis: nas demonstrações **como um todo** (presidente que manipula) e em cada **afirmação** (estoque obsoleto afeta a avaliação).
! Incluir o risco de o cliente processar o auditor ou de falir. Risco de negócio não é risco de auditoria.
= Empresa erra, controle não vê, auditor também não.
@inverso|Quanto pior a empresa, menor a detecção aceita
1. Meta: risco de auditoria 5%.
2. Distorção relevante: 50%.
3. Detecção máxima: 0,05 ÷ 0,50 = **10%**.
| Distorção | Detecção | Resposta |
| 50% | 10% | Mais testes, mais perto de 31/12 |
| 25% | 20% | Menos testes, podem ser antes |
ex: Remédio forte para doença grave; remédio leve para a leve. A meta de saúde é igual.
Detecção baixa se consegue mexendo em três botões: **natureza** (contar em vez de perguntar), **época** (no fim do ano) e **extensão** (mais itens).
! "Risco de distorção alto permite aceitar detecção alta." É o contrário.
= Um sobe, o outro desce.
@quem|Só um risco está na mão do auditor
| Risco | O auditor pode |
| Inerente | Avaliar |
| De controle | Avaliar |
| De detecção | **Reduzir** |
1. Amostra de 50 sobe para 200.
2. A chance de não ver o erro cai.
3. O estoque continua fácil de furtar: o inerente não mudou.
ex: O salva-vidas não acalma o mar; ele aumenta a vigilância.
E a detecção nunca chega a zero: sempre há amostra e julgamento.
! "Ao ampliar a amostra, o auditor reduz o risco de controle."
= Avalia dois, administra um.
@resposta|Controle ótimo não dispensa o teste de valor
Qualquer que seja o risco, toda classe de transação, saldo e divulgação **relevante** recebe teste substantivo.
Por quê: a avaliação do risco é julgamento e pode errar, e todo controle pode ser burlado pela administração.
| Controle | Teste substantivo |
| Fraco | Muito |
| Ótimo | Menos, mas **nunca zero** |
ex: O carro com alarme novo ainda é trancado.
Risco **significativo** pede teste substantivo dirigido a ele, sob medida.
! "Se os controles são eficazes, o auditor pode dispensar os testes substantivos."
= Reduz, não zera.
§ NBC TA 330.
`);
  P("AUD.evid", `
@suf|Suficiente e apropriada
| Palavra | Mede | Pergunta |
| Suficiente | Quantidade | Tenho bastante? |
| Apropriada | Qualidade | Serve e é confiável? |
1. Para saber se as vendas são reais, testou 60 notas: suficiente.
2. As notas são originais e tratam das vendas testadas: apropriada.
ex: Para provar que mora no endereço, três contas de luz no seu nome servem. Trinta fotos da fachada, não.
O **risco** aumenta a quantidade exigida; a **qualidade** pode diminuí-la.
! Dizer que apropriada é o mesmo que numerosa.
= Bastante e boa.
@qtd|Quantidade não conserta prova ruim
| Caminho | Funciona? |
| Melhor qualidade, menos itens | Sim |
| Pior qualidade, mais itens | Não |
1. Cem fotos borradas do mesmo contrato.
2. Nenhuma deixa ler a cláusula.
3. A centésima e primeira também não vai deixar.
ex: Perguntar dez vezes à mesma pessoa que está mentindo não aproxima da verdade.
! "Obter mais evidências compensa a sua baixa qualidade." Está escrito na norma o contrário.
= Mais do mesmo ruim continua ruim.
@conf|Qual prova é mais confiável
| Mais forte | Mais fraca |
| Externa | Interna |
| Interna com bom controle | Interna sem controle |
| Obtida pelo auditor | Obtida por outro |
| Escrita | Falada |
| Original | Cópia |
1. O gerente **diz** que há R$ 100 mil no banco: fraca.
2. Mostra o extrato impresso por ele: média.
3. O banco manda carta direto ao auditor: **forte**.
ex: Para saber se choveu, melhor olhar pela janela do que perguntar a quem acordou agora.
São regras **gerais**, com exceção: fonte externa que não entende do assunto pode valer menos.
! "Evidência externa é sempre confiável." O "sempre" está errado.
= De fora, direto, escrito e original.
@rel|Prova relevante é a que responde à pergunta certa
Uma prova pode ser verdadeira e não servir para o que se quer saber.
| Pergunta | Prova que serve | Prova que não serve |
| Faltam dívidas? | Pagamentos de janeiro | Conferir dívidas já registradas |
| O estoque existe? | Contar | Nota de compra antiga |
| O cliente vai pagar? | Pagou depois | Carta dizendo que deve |
1. Em 12/1 a empresa paga a luz de dezembro.
2. Procura essa conta no balanço de 31/12.
3. Não está: achou um **passivo omitido**.
ex: Para saber quem faltou à festa, não adianta contar quem veio: é preciso a lista de convidados.
! Testar passivo partindo do que está registrado. O que falta não está lá.
= Omissão se procura fora do livro.
## 2
@ind|Perguntar não basta
Indagação é o começo: aponta para onde olhar. Sozinha, não prova.
1. Gerente: "o estoque está certo".
2. Auditor conta 30 itens.
3. Compara com o controle.
| Técnica | Limite |
| Indagação | Sozinha não basta |
| Observação | Vale para aquele momento |
| Recálculo | Só prova a conta |
| Inspeção do bem | Existe, mas é da empresa? |
ex: Perguntar à criança se escovou os dentes e depois ver se a escova está molhada.
! "A indagação, por si só, é evidência suficiente de que o controle funciona."
= Perguntou? Agora confira.
@carta|Confirmação positiva e negativa
| Tipo | Quem responde | Silêncio |
| Positiva | Todos, concordando ou não | Precisa de outro teste |
| Negativa | Só quem discorda | Tratado como concordância |
1. Positiva: "seu saldo é R$ 10 mil; confirma?"
2. Não respondeu: insiste.
3. Persiste: **procedimento alternativo**, como ver se pagou em janeiro.
ex: Convite com "confirme presença" (positiva) ou "avise só se não vier" (negativa). No segundo, quem não leu conta como presente.
! Confirmação prova que a dívida **existe**, não que será **paga**.
! Aceitar que a empresa receba as respostas: devem ir direto ao auditor.
= Silêncio na positiva pede trabalho; na negativa engana.
@espec|Especialista ajuda, mas não assina no lugar
1. O auditor não sabe medir a reserva da mina.
2. Contrata um engenheiro.
3. Avalia **competência, capacidade e objetividade** dele.
4. Avalia se o laudo serve como evidência.
5. Assina a opinião sozinho.
| Especialista de quem | Exemplo |
| Do auditor | Contratado por ele |
| Da administração | Contratado pela empresa: exige mais cuidado |
ex: O dono da obra ouve o eletricista, mas quem responde pela casa é ele.
! Dividir a culpa no relatório: na opinião limpa, o auditor **não** menciona o especialista, salvo exigência legal.
= Usa o saber, mantém a responsabilidade.
@repr|Representação formal: necessária e insuficiente
É a carta em que a administração escreve que cumpriu suas responsabilidades e informou tudo.
| Afirmação | Certo? |
| É evidência necessária | Sim |
| Substitui outros testes | Não |
| Pode ter data depois do relatório | Não |
| Recusa leva à abstenção | Sim, se for sobre as responsabilidades |
ex: A carta diz "todas as dívidas foram informadas". O auditor ainda olha os pagamentos de janeiro.
Se a administração se nega a assumir por escrito o básico, não dá para confiar em mais nada que ela entregou: por isso a **abstenção**.
! Tratar a carta como formalidade dispensável.
= Precisa ter, não basta ter.
@papel|A medida de uma boa documentação
Teste: um **auditor experiente, que nunca viu o trabalho**, consegue entender o que foi feito, o que se achou e por que se concluiu?
1. O que testou: 60 notas de dezembro.
2. Como escolheu: sorteio.
3. O que achou: 2 sem aprovação.
4. O que decidiu: ampliar para 120.
| Entra | Não entra |
| Teste, resultado, conclusão | Rascunho superado |
| Discussões importantes | Cópia repetida |
ex: Receita escrita para quem nunca viu o prato, não para quem já sabe.
! Dizer que explicação **oral** do auditor basta. Ela só esclarece, não substitui.
= Outro auditor entende sem perguntar.
@prazo|Prazos: 60 dias e 5 anos
1. Relatório: 10/3/2027.
2. 60 dias: 21 em março, 30 em abril, 9 em maio.
3. Arquivo montado até **9/5/2027**.
4. Guarda mínima até **10/3/2032**.
| Depois de montado | Pode? |
| Apagar | Não, até o fim da guarda |
| Acrescentar | Sim, com motivo, data e autor |
| Mostrar a terceiros | Só com autorização ou dever legal |
ex: Prontuário médico: fecha, guarda e não se rasura.
Os papéis são do **auditor**, com sigilo.
! Contar do fim do exercício (31/12) em vez da data do relatório.
= 60 dias para arrumar, 5 anos para guardar.
`);
  P("AUD.testes", `
@ctrlsub|Teste de controle e teste substantivo
| Teste | Pergunta | Exemplo |
| De controle | A regra foi cumprida? | Os 40 pagamentos têm aprovação? |
| Substantivo | O **valor** está certo? | A soma das notas bate com o saldo? |
O substantivo se divide em **testes de detalhes** (item a item) e **analíticos** (relação entre números).
1. Folha esperada: 100 pessoas × 3.000 × 13 = 3.900.000.
2. Registrada: 5.200.000.
3. A diferença precisa de explicação: teste analítico.
ex: Conferir se o porteiro anota quem entra é teste de controle. Contar quem está no prédio é substantivo.
Na mesma nota dá para fazer os dois: ver a aprovação e recalcular o valor. É o **duplo propósito**.
! Chamar de substantivo a conferência de assinatura. Assinatura é controle.
= Funcionou? Controle. Está certo? Substantivo.
@sempre|Substantivo sempre existe
Mesmo com controle excelente, o que é relevante recebe algum teste de valor.
| Nível do controle | Teste de controle | Substantivo |
| Ótimo | Sim, para confiar | Reduzido |
| Fraco | Não | Ampliado |
| Qualquer um | Conforme o caso | **Nunca zero** |
ex: O estoque é a maior conta do balanço. O sistema é perfeito, e o auditor ainda conta uma parte.
E há o caso contrário: loja virtual com milhões de vendas sem papel. Aí o substantivo **sozinho** não basta e é obrigatório testar o controle.
! "Dispensa-se o teste substantivo quando o risco é baixo." Não para itens relevantes.
= Diminui, não desaparece.
@fraco|Controle fraco: mude de ferramenta
Testar controle serve para poder **confiar** nele. Se já se sabe que não funciona, testar mais é perder tempo.
1. Descobre que ninguém confere o estoque.
2. Não testa mais esse controle.
3. Amplia o substantivo: conta 200 itens em vez de 50, em 31/12 em vez de outubro.
| Botão | Mudança |
| Natureza | Contar em vez de perguntar |
| Época | Fim do ano |
| Extensão | Mais itens |
ex: Balança quebrada: não adianta pesar de novo, é preciso outra balança.
! "Controle fraco exige ampliar os testes de controle."
= Fraco: mais substantivo.
## 2
@recalc|Recálculo e reexecução
| Técnica | Refaz | Exemplo |
| Recálculo | A **conta** | Depreciação de 10 anos |
| Reexecução | O **procedimento** ou controle | Conciliação bancária inteira |
1. Máquina de 12.000 em 10 anos: 1.200 por ano. Conferir isso é recálculo.
2. Pegar extrato e livro e montar de novo a conciliação é reexecução.
ex: Somar de novo a conta do restaurante é recálculo. Refazer o pedido do começo, conferindo cada prato, é reexecução.
! O recálculo não prova que os dados de partida são **verdadeiros**: a conta certa sobre uma nota falsa continua falsa.
= Calculadora ou processo?
@inspobs|Inspeção e observação
| Técnica | Alvo | Exemplo |
| Inspeção | **Coisa**: documento ou bem | Ver o caminhão e o documento |
| Observação | **Ação**: alguém fazendo | Assistir à contagem |
ex: Ler a receita é inspeção. Olhar o cozinheiro preparar é observação.
Limites: a inspeção do bem prova que existe, não de quem é. A observação vale só para **aquele momento**, e as pessoas capricham quando são vistas.
! Dizer que acompanhar a contagem do estoque é inspeção. É observação; quando o auditor pega e conta itens, aí inspeciona.
= Vejo a coisa ou vejo alguém fazendo.
@posneg|Quando a negativa pode ser usada sozinha
Ela é mais fraca porque silêncio pode ser esquecimento. Só vale sozinha com as quatro condições **juntas**:
1. Risco baixo e controle eficaz.
2. Muitos saldos pequenos e parecidos.
3. Poucas divergências esperadas.
4. Nenhum motivo para crer que a carta será ignorada.
| Caso | Carta |
| 5 mil contas de luz pequenas | Negativa pode |
| 3 clientes que devem milhões | Positiva |
ex: "Quem não concordar levante a mão" em um auditório distraído prova pouco.
Positiva **em branco** ("informe quanto deve") é a mais forte, pois o cliente não copia o valor, mas menos gente responde.
! "Basta uma das condições."
= Poucos e grandes: positiva.
## 3
@direcao|A direção do teste diz o que se encontra
| Caminho | Acha | Afirmação |
| Livro para documento | Valor **inventado** | Existência |
| Documento para livro | Valor **esquecido** | Integridade |
1. Pega uma venda no livro e procura a nota. Sem nota: venda fictícia.
2. Pega uma nota de compra e procura no livro. Não achou: dívida omitida.
ex: Da lista de presença para a sala: descobre quem assinou e não veio. Da sala para a lista: descobre quem veio e não assinou.
Regra prática: ativo e receita costumam ser **inflados** (existência); passivo e despesa, **escondidos** (integridade).
! Trocar os sentidos. Pense: o que falta no livro nunca será achado partindo do livro.
= Parto do livro, acho mentira; parto do papel, acho esquecimento.
@oculto|Passivo oculto: olhe para depois do fim do ano
Dívida escondida aparece quando precisa ser **paga**.
1. Lista os pagamentos de janeiro.
2. Em 15/1 pagou R$ 80 mil de energia de dezembro.
3. Procura em 31/12: não está.
4. Falta passivo e falta despesa: o lucro estava 80 mil maior.
| Onde procurar | Por quê |
| Pagamentos posteriores | Mostram a dívida antiga |
| Notas não lançadas | Chegaram e ficaram na gaveta |
| Carta a fornecedor com saldo zero | Pode ter dívida omitida |
ex: O amigo jura que não deve nada, mas no dia 5 transfere para três pessoas.
! Confirmar só com os fornecedores de **maior saldo**. O perigo está no saldo pequeno ou zero com muito movimento.
= O boleto de janeiro entrega dezembro.
@corte|Teste de corte: ano certo
Examina notas dos **últimos dias** do ano e dos **primeiros** do seguinte.
| Fato | Lançado em | Certo? |
| Saiu em 30/12 | Dezembro | Sim |
| Saiu em 2/1 | Dezembro | Não: receita antecipada |
| Recebeu mercadoria em 29/12 | Janeiro | Não: passivo omitido |
1. Venda de 50 mil lançada em 30/12.
2. O comprovante de entrega é de 2/1.
3. Tirar 50 mil da receita de dezembro e devolver o custo ao estoque.
ex: Gol depois do apito não conta para aquele tempo de jogo.
! Usar a data do **pagamento**. O que vale é a transferência do bem.
= Antes ou depois da meia-noite de 31/12.
## 4
@analit|Procedimento analítico nas três fases
| Fase | Obrigatório? | Para quê |
| Planejamento | **Sim** | Achar onde está o risco |
| Execução | Não | Pode ser teste substantivo |
| Conclusão | **Sim** | Ver se o conjunto faz sentido |
1. Vendas +5%, frete +60%.
2. Não combina: ou há venda omitida ou frete falso.
3. Investiga com documentos.
ex: Conta de água que triplica sem visita em casa: não prova vazamento, mas manda procurar.
Formas: vertical (custo é 60% da venda), horizontal (cresceu 80%), prazo médio e dado não financeiro (receita por aluno).
! Dizer que ele **prova** a causa. Ele aponta onde olhar.
= Começo e fim, sempre; no meio, se ajudar.
@estoque|Na contagem, a empresa conta e o auditor acompanha
Se o estoque é relevante, a presença é obrigatória, salvo se **impraticável**.
1. Avalia as instruções de contagem.
2. Observa a equipe contando.
3. Inspeciona e testa: 30 da lista para a prateleira (existência) e 30 da prateleira para a lista (integridade).
Contou em outra data? Volte no tempo:
1. Contagem de 5/1: 900.
2. Entraram 50 depois de 31/12: tire. Saíram 150: devolva.
3. Em 31/12: 900 − 50 + 150 = **1.000**.
| Motivo | Impraticável? |
| É caro e demorado | Não |
| Lugar perigoso para o auditor | Sim |
ex: O professor não faz a prova; anda pela sala e confere algumas.
! "O auditor é responsável por contar o estoque."
= Ela conta, eu confiro.
@subseq|Evento subsequente: a causa já existia?
Vai da data do balanço até a data do relatório.
| Evento | Causa em 31/12? | O que faz |
| Cliente em crise quebra em janeiro | Sim | **Ajusta** |
| Sentença de processo antigo | Sim | Ajusta |
| Incêndio em 20/1 | Não | **Divulga** |
| Compra de outra empresa em fevereiro | Não | Divulga |
ex: Exame de janeiro revela doença que já estava lá em dezembro: corrige o diagnóstico de dezembro. Perna quebrada em janeiro: não muda dezembro.
! Olhar a data da **notícia**. O que importa é a data da **condição**.
= Já existia, ajusta; nasceu depois, avisa.
@repres|A carta da administração não substitui teste
| Papel da carta | Certo? |
| Confirma responsabilidades | Sim |
| Complementa outras provas | Sim |
| Basta para provar que não há dívida oculta | Não |
1. Diretoria escreve "registramos tudo".
2. O auditor lê e **continua** olhando os pagamentos de janeiro.
3. Se ela se nega a assinar, ele se abstém de opinar.
ex: O passageiro declara que não leva nada proibido, e a mala passa no raio X mesmo assim.
! Dar mais peso à carta do que a uma prova contrária. Se elas se contradizem, investiga-se.
= Declarou, mas eu confiro.
`);
  P("AUD.fraude", `
@dif|A intenção separa fraude de erro
| Fato | Nome |
| Trocou 9.100 por 1.900 ao digitar | Erro |
| Interpretou mal a norma | Erro |
| Lançou venda que não existiu | Fraude |
| "Esqueceu" a dívida para o banco emprestar | Fraude |
ex: Duas notas de R$ 500 faltam no caixa. Uma foi arquivada no lugar errado; a outra foi rasgada para ficar com o dinheiro. O efeito no livro é igual, a causa não.
Na prática, o auditor vê o efeito e precisa **investigar** para saber a causa.
! Usar o valor, a frequência ou o cargo da pessoa como critério.
= De propósito é fraude.
@tipos|Os dois tipos que interessam ao auditor
| Tipo | O que é | Quem costuma |
| Informação contábil fraudulenta | Mentir nos **números** | Administração |
| Apropriação indevida | Levar os **bens** | Empregados, às vezes a chefia |
1. Antecipar para dezembro a venda de janeiro: números.
2. Pagar fornecedor que não existe: bens.
ex: O aluno que adultera o boletim (informação) e o que pega o dinheiro da cantina (apropriação).
Em geral a primeira envolve valores maiores e **burla de controle**; a segunda vem com papel falso para encobrir.
! Dizer que apropriação só ocorre com dinheiro. Vale para estoque, cartão da empresa e até segredo.
= Mente no papel ou leva embora.
@tri|O triângulo da fraude
As três condições costumam aparecer juntas.
| Lado | Pergunta | Exemplo |
| Pressão (incentivo) | Por que faria? | Dívida, meta impossível |
| Oportunidade | Como conseguiria? | Ninguém confere o caixa |
| Racionalização | Como se convence? | "Eles me pagam mal" |
ex: Funcionário endividado (pressão) cuida sozinho do caixa (oportunidade) e diz que vai devolver (racionalização).
O controle interno age mais sobre a **oportunidade**: segregar funções, conferir, dar férias.
! Trocar racionalização por "planejamento". É a **desculpa**, não o plano.
= Preciso, consigo, mereço.
@resp|De quem é a responsabilidade
1. **Governança** (conselho) supervisiona.
2. **Administração** (diretoria) cria os controles e a cultura.
3. **Auditor** busca segurança razoável de que não há distorção relevante.
| Frase | Certa? |
| A responsabilidade primária é da administração e da governança | Sim |
| O auditor atesta que não há fraude | Não |
| Achar fraude depois prova que o auditor falhou | Não, por si só |
ex: O síndico cuida da portaria. A empresa de vistoria avalia o prédio, não vigia a entrada.
! A descoberta posterior só acusa o auditor se ele **não seguiu as normas**.
= A casa previne, o auditor procura o que é relevante.
@risco|Por que a fraude se esconde melhor que o erro
| Motivo | Exemplo |
| Disfarce | Nota falsa bem feita |
| Conluio | Três pessoas confirmam a mesma mentira |
| Mentira ao auditor | Carta falsa de cliente |
| Poder do chefe | Manda lançar sem passar pelo controle |
Ordem de dificuldade: erro, fraude de empregado, **fraude da administração**, a mais difícil.
ex: Quem perde a chave pergunta onde está. Quem a roubou ajuda a procurar no lugar errado.
Segregar funções evita que uma pessoa sozinha fraude, mas o **conluio** derruba essa defesa.
! "O risco de não detectar erro é maior do que o de não detectar fraude."
= Erro não se esconde; fraude sim.
## 2
@receita|Presunção de risco na receita
A receita é o número que mais se quer inflar. Por isso a norma manda **presumir** risco de fraude no reconhecimento dela.
| Presunção | Pode afastar? |
| Fraude na receita | Sim, justificando nos papéis |
| Burla de controles pela administração | **Nunca** |
1. Vendas do dia 31/12: teste de corte.
2. Devoluções de janeiro: venda empurrada só para bater meta.
3. Contratos com condição escondida: confirma os termos, não só o saldo.
ex: Empresa com uma única receita, o aluguel fixo de um imóvel: o auditor pode afastar a presunção e **documentar** por quê.
! Dizer que a presunção da receita é absoluta.
= Receita presume; burla não se afasta.
@burla|Burla pela administração: três testes obrigatórios
Quem manda nos controles pode passar por cima deles. Isso existe em **toda** entidade.
1. **Lançamentos** manuais e ajustes: quem fez, quando e por quê.
2. **Estimativas**: há tendência a favor do lucro?
3. **Transações** fora do normal: qual a razão de negócio?
| Sinal | Teste |
| R$ 5 milhões às 23h de 31/12, pelo diretor | Lançamentos |
| Perda com clientes sempre otimista | Estimativas |
| Venda de terreno à empresa do cunhado | Transações |
ex: O dono do prédio tem a chave mestra. Não importa quão boa é a fechadura dos inquilinos.
! Dispensar os testes porque a diretoria é honesta. São obrigatórios mesmo assim.
= Lançou, estimou, negociou estranho.
@cet|Ceticismo do começo ao fim
Não é uma fase: vale do aceite ao relatório, e a boa experiência passada com o cliente não o dispensa.
1. Nota sem data.
2. Não acusa nem ignora.
3. Pergunta, compara com o pedido e o comprovante de entrega.
| Situação | Reação cética |
| Documento parece alterado | Confirma com terceiro |
| Respostas que não combinam | Investiga |
| Cliente de 10 anos | Mesmo rigor |
ex: O piloto faz a lista de checagem mesmo depois de mil voos.
Também é obrigatório a equipe **discutir** onde pode haver fraude, mesmo que ninguém suspeite.
! "A honestidade já comprovada da administração permite reduzir o ceticismo."
= Confiança passada não assina o papel de hoje.
@com|A quem comunicar a suspeita
Regra: fale com alguém **acima** de quem é suspeito.
| Suspeito | Comunica a |
| Empregado comum | Nível apropriado da administração |
| Gerente | Diretoria |
| Diretor ou presidente | Conselho (governança) |
| Lei exige | Autoridade externa |
1. Comunica logo, **mesmo se o valor for pequeno**.
2. Avalia o dever de avisar autoridade e busca orientação jurídica sobre o sigilo.
3. Se não der para continuar, estuda a renúncia.
ex: Não se denuncia o gerente ao próprio gerente.
! "O sigilo impede sempre a comunicação a autoridades." Cede quando lei ou regulamento exige ou permite.
= Um andar acima.
@legal|Quem declara a fraude é a Justiça
O auditor trabalha com **distorção**, não com crime. Pode suspeitar, identificar e relatar.
| Quem | Diz |
| Auditor | Há distorção e indícios |
| Polícia e Ministério Público | Investigam e acusam |
| Judiciário | Houve fraude, com efeitos legais |
ex: O médico que nota marcas suspeitas registra e comunica; não condena ninguém.
! "Ao concluir pela existência de fraude, o auditor faz a determinação legal de sua ocorrência."
= Aponta; não sentencia.
@r2|NBC TA 240 (R2): a partir de quando
| Período auditado | Norma |
| Iniciado antes de 1º/1/2027 | Versão anterior |
| Iniciado a partir de 1º/1/2027 | **R2** |
1. Balanço de 31/12/2026: o período começou em 1º/1/2026.
2. Mesmo com o relatório saindo em março de 2027, usa a anterior.
3. Balanço de 31/12/2027: usa a R2.
O que reforça: postura investigativa, atenção aos riscos de fraude e comunicação. A base (triângulo, presunções, três testes) continua.
ex: Regra nova de campeonato vale para a temporada que começa, não para a que está terminando.
! Olhar a data do **relatório** em vez do início do período.
= Conta o começo do período.
`);
})();
