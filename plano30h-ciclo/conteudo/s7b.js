/* Semana de 3/2/2027, parte 2: TI, Custos, Estatística, Administração, LC 840, Contabilidade, Português, Tributário e Economia. Texto próprio. Formato em ajuda.js (S.assunto).
   LC 840/2011: lida em cópias públicas até o art. 202; prazos do processo disciplinar marcados como a conferir. */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut7", id, o); };

  n("TI.bd", {
    secoes: [["Modelo relacional e entidade-relacionamento",
      p("<b>Banco de dados</b>: dados organizados. <b>SGBD</b>: programa que os gerencia (Oracle, PostgreSQL). Modelos: <b>conceitual</b> (ideia, sem tecnologia), <b>lógico</b> (tabelas) e <b>físico</b> (arquivos, índices).") + ex("“empresa emite nota” é conceitual; tabela EMPRESA é lógico.") +
      t(["Entidade-relacionamento", "É", "Exemplo"], [["<b>Entidade</b>", "Coisa com dados (retângulo)", "Empresa"], ["Entidade <b>fraca</b>", "Depende de outra", "Dependente do servidor"], ["<b>Atributo</b>", "Característica (elipse)", "Nome"], ["Composto / multivalorado / derivado", "Divide-se / vários valores / calculado", "Endereço / telefones / idade"], ["<b>Relacionamento</b>", "Ligação (losango)", "Emite"], ["<b>Cardinalidade</b>", "Quantos de cada lado", "1:1, 1:N, N:N"]]) +
      p("<b>Da ideia à tabela</b>: 1:N põe a chave do lado 1 como estrangeira no <b>lado N</b>. <b>N:N</b> vira <b>nova tabela</b> com as duas chaves.") + ex("empresa 1:N notas: NOTA guarda o CNPJ. Aluno N:N curso: tabela MATRÍCULA.") +
      t(["Relacional", "Nome comum"], [["Relação", "Tabela"], ["<b>Tupla</b>", "Linha"], ["Atributo", "Coluna"], ["Domínio", "Valores permitidos"], ["Grau / cardinalidade", "Nº de colunas / nº de linhas"]]) +
      t(["Chave", "Papel"], [["Superchave", "Qualquer conjunto que identifica a linha"], ["<b>Candidata</b>", "Superchave <b>mínima</b>"], ["<b>Primária</b>", "Candidata escolhida: <b>única e não nula</b>"], ["<b>Estrangeira</b>", "Aponta para a chave de outra; <b>pode repetir e pode ser nula</b>"]]) +
      p("<b>Integridade</b>: de <b>entidade</b> (primária nunca nula), <b>referencial</b> (estrangeira existe na outra ou é nula) e de <b>domínio</b>.") + ex("nota de CNPJ inexistente: viola a referencial.") +
      t(["Forma normal", "Exige", "Conserta"], [["<b>1ª</b>", "Valor <b>atômico</b>", "Dois telefones na mesma célula"], ["<b>2ª</b>", "1ª + nada depende de <b>parte</b> da chave composta", "(nota, produto) → nome do produto"], ["<b>3ª</b>", "2ª + nada depende de campo <b>não chave</b> (transitiva)", "nota → loja → cidade da loja"], ["BCNF", "Todo determinante é chave candidata", ""]]) +
      dica("chave primária <b>simples</b> e em 1ª forma: já está na 2ª.") +
      t(["SQL", "Comandos"], [["DDL: estrutura", "CREATE, ALTER, DROP"], ["DML: dados", "SELECT, INSERT, UPDATE, DELETE"], ["DCL: permissão", "GRANT, REVOKE"], ["Transação", "COMMIT, ROLLBACK"]]) +
      t(["ACID", "Garante"], [["<b>Atomicidade</b>", "Tudo ou nada"], ["<b>Consistência</b>", "Regras respeitadas"], ["<b>Isolamento</b>", "Uma não atrapalha a outra"], ["<b>Durabilidade</b>", "Confirmou, ficou"]]) + ex("transferência de R$ 100: não pode tirar sem pôr.") +
      p("Junções: <b>INNER</b> só pares; <b>LEFT</b> todos da esquerda. WHERE filtra linhas; <b>HAVING</b> filtra grupos.") + ex("empresas sem nota aparecem com LEFT JOIN.") +
      p("<b>Visão</b> (view): consulta guardada. <b>Índice</b>: acelera busca e pesa na gravação. <b>Independência</b> lógica e física: mudar um nível sem mexer no de cima.")]],
    pontos: [
      ["mod", "Quais os modelos?", "Conceitual, lógico e físico.", "Ideia, tabela, arquivo."],
      ["nn", "Como vira tabela o N:N?", "Nova tabela com as duas chaves.", "Matrícula."],
      ["pk", "Regras da chave primária?", "Única e não nula.", "CNPJ."],
      ["fk", "A estrangeira pode repetir ou ser nula?", "Sim, as duas coisas.", "CNPJ em várias notas."],
      ["ref", "O que é integridade referencial?", "A estrangeira aponta para linha que existe.", "Nota sem empresa: não."],
      ["fn1", "1ª forma normal?", "Valores atômicos.", "Um telefone por célula."],
      ["fn2", "2ª forma normal?", "Sem dependência de parte da chave composta.", "Nome do produto."],
      ["fn3", "3ª forma normal?", "Sem dependência transitiva.", "Cidade da loja."],
      ["acid", "O que é ACID?", "Atomicidade, consistência, isolamento e durabilidade.", "Tudo ou nada."],
      ["having", "WHERE e HAVING?", "Linhas; grupos.", "Total por loja > 100."]
    ],
    mapa: ["Banco de dados", [["Modelar", [["Entidade"], ["1:N: chave no N"], ["N:N: nova tabela"]]], ["Chaves", [["Primária: não nula"], ["Estrangeira: pode nula"]]], ["Normalizar", [["1ª: atômico"], ["2ª: chave inteira"], ["3ª: só a chave"]]], ["Transação", [["Tudo ou nada"], ["Durável"]]]]],
    itens: [
      ["E", "fk", "A chave estrangeira não admite valores repetidos nem nulos.", "1) Isso é <b>primária</b>. 2) Estrangeira repete: várias notas da mesma empresa. 3) Pode ser nula se a relação for opcional.", "NOTA 1 e 2 com o mesmo CNPJ.", "As duas se chamam chave.", "Sobrenome repete; CPF não.", "Estrangeira repete."],
      ["C", "nn", "Um relacionamento N:N é implementado no modelo relacional por meio de tabela associativa.", "1) Coluna guarda um valor só. 2) Nova tabela com as duas chaves. 3) Pode ter dados próprios, como nota.", "MATRÍCULA(aluno, curso, data).", "Colocar chave em um dos lados serve para 1:N.", "Lista de presença liga alunos e aulas.", "Muitos com muitos: tabela no meio."],
      ["E", "fn2", "Tabela em 1ª forma normal com chave primária simples pode violar a 2ª forma normal.", "1) 2ª proíbe depender de <b>parte</b> da chave. 2) Chave simples não tem partes. 3) Já cumpre. 4) Pode violar a <b>3ª</b>.", "NOTA(id, loja, cidade): 2ª sim, 3ª não.", "Parece que cada forma traz sempre um erro novo.", "Não se come meia uva sem parti-la.", "Chave de um pedaço: 2ª garantida."],
      ["C", "acid", "A atomicidade assegura que a transação seja executada por completo ou não produza efeito.", "1) Átomo: indivisível. 2) Falhou no meio: ROLLBACK. 3) Durabilidade é outra: persistir após COMMIT.", "Débito feito e crédito falhou: desfaz.", "Trocar por consistência.", "Pulo: ou atravessa ou fica.", "Átomo não divide."],
      ["C", "fn3", "Se a cidade depende da loja e a loja depende da nota, manter a cidade na tabela de notas viola a 3ª forma normal.", "1) Nota → loja → cidade. 2) Dependência <b>transitiva</b>. 3) Solução: tabela LOJA com cidade.", "Loja muda de cidade: atualiza uma linha, não mil.", "Confundir com a 2ª.", "Anote o endereço uma vez na agenda.", "Terceira: sem intermediário."],
      ["E", "having", "A cláusula WHERE é usada para filtrar grupos formados por GROUP BY com base em funções de agregação.", "1) WHERE age <b>antes</b> do grupo. 2) <b>HAVING</b> age depois. 3) SUM não vai no WHERE.", "GROUP BY loja HAVING SUM(valor) > 100.", "As duas filtram.", "Escolher alunos x escolher turmas.", "Grupo: HAVING."],
      ["C", "ref", "Impedir a exclusão de empresa que tenha notas vinculadas é efeito possível da integridade referencial.", "1) Excluir deixaria notas órfãs. 2) O SGBD pode barrar, excluir junto (cascata) ou anular. 3) É configuração.", "Tentar apagar CNPJ com 10 notas: erro.", "Pensar que só vale na inclusão.", "Não derrube a estante com livros.", "Ninguém fica órfão."]
    ]
  });

  n("CC.var", {
    secoes: [["Custeio variável",
      p("Só os custos <b>variáveis</b> entram no produto. Os <b>fixos</b> vão direto ao resultado como despesa do período. A lei fiscal e as normas contábeis exigem <b>absorção</b>; o variável é <b>gerencial</b>.") + ex("aluguel da fábrica: no variável é despesa do mês; na absorção vai para o estoque.") +
      t(["Fez 100, vendeu 80, preço 50", "Absorção", "Variável"], [["Variável unitário", "20", "20"], ["Fixo de 1.000", "10 por unidade", "Fora do produto"], ["Custo unitário", "<b>30</b>", "<b>20</b>"], ["Receita", "4.000", "4.000"], ["Custo do vendido", "2.400", "1.600"], ["Fixos no período", "—", "1.000"], ["<b>Lucro</b>", "<b>1.600</b>", "<b>1.400</b>"], ["Estoque de 20", "600", "400"]]) +
      p("<b>Diferença</b> = fixo que ficou no estoque: 20 × 10 = <b>200</b>.") +
      t(["Situação", "Lucro"], [["Produção <b>maior</b> que venda", "Absorção <b>maior</b>"], ["Produção = venda", "Iguais, sem mudar o custo dos estoques"], ["Venda maior que produção", "Variável maior"]]) +
      dica("no longo prazo, a soma dos lucros é a mesma: só muda <b>quando</b> aparece.") +
      p("<b>Despesa variável</b>, como comissão, entra na <b>margem de contribuição</b>, mas <b>não</b> no estoque.") + ex("comissão de 5: custo do estoque segue 20; margem = 50 − 20 − 5 = 25.") +
      t(["Vantagens", "Desvantagens"], [["Sem rateio arbitrário", "Não aceito para balanço e imposto"], ["Ajuda preço, corte, mix", "Custos <b>semivariáveis</b> são difíceis de separar"], ["Lucro acompanha as <b>vendas</b>", "Pode ignorar o fixo no longo prazo"]]) +
      p("<b>Separar custo misto</b> por alto e baixo: (custo maior − menor) ÷ (volume maior − menor).") + ex("100 un: 1.500; 200 un: 2.300. Variável = 800 ÷ 100 = 8; fixo = 1.500 − 800 = 700.") +
      p("Também se chama custeio <b>direto</b>, mas custo direto não é igual a variável.") + ex("energia medida por produção: variável e às vezes indireta; ela entra no custeio variável.")]],
    pontos: [
      ["ent", "O que entra no produto no custeio variável?", "Só custos variáveis.", "Inclusive indiretos variáveis."],
      ["fix", "Para onde vão os fixos?", "Resultado do período.", "1.000 no mês."],
      ["dif", "Qual a diferença de lucro?", "Fixo contido na variação de estoque.", "20 × 10 = 200."],
      ["mai", "Quando a absorção dá mais lucro?", "Produção maior que venda.", "Fixo no estoque."],
      ["lei", "O variável serve para o balanço?", "Não: só gestão.", "Balanço: absorção."],
      ["com", "Comissão entra no estoque?", "Não, mas reduz a margem.", "Despesa variável."],
      ["ab", "Como separar custo misto?", "Diferença de custos ÷ diferença de volumes.", "800 ÷ 100 = 8."],
      ["ven", "O lucro variável segue o quê?", "As vendas, não a produção.", "Encher estoque não aumenta lucro."]
    ],
    mapa: ["Custeio variável", [["Produto", [["Só variáveis"], ["Indireto variável entra"]]], ["Período", [["Todo o fixo"]]], ["Comparar", [["Produz mais: absorção ganha"], ["Diferença: fixo no estoque"]]], ["Uso", [["Gestão sim"], ["Balanço não"]]]]],
    itens: [
      ["C", "dif", "Produzidas 100 unidades e vendidas 80, com custos fixos de R$ 1.000 e sem estoque inicial, o lucro pela absorção supera o do custeio variável em R$ 200.", "1) Fixo unitário: 10. 2) Estoque: 20. 3) Fixo guardado: 20 × 10 = <b>200</b>. 4) Produção maior: absorção maior.", "1.600 − 1.400.", "Usar as 80 vendidas.", "Conta guardada na gaveta.", "Estoque × fixo unitário."],
      ["E", "ent", "No custeio variável, os custos indiretos não compõem o custo do produto.", "1) O critério é <b>variar</b>, não ser direto. 2) Indireto variável entra. 3) Direto fixo não entra.", "Energia das máquinas: entra.", "O apelido “custeio direto”.", "Importa se cresce, não de onde vem.", "Varia? Entra."],
      ["E", "lei", "O custeio variável é o método exigido para avaliar estoques nas demonstrações publicadas.", "1) CPC 16 exige incluir fixos de produção. 2) É <b>absorção</b>. 3) O variável é interno.", "Estoque publicado 600, não 400.", "É mais útil, mas não o legal.", "Roupa de casa x terno.", "Público: absorção."],
      ["C", "ven", "Aumentar a produção sem aumentar as vendas não altera o lucro apurado pelo custeio variável.", "1) O fixo é todo do mês. 2) O variável extra vai ao estoque. 3) Lucro igual. 4) Na absorção, sobe.", "De 80 para 200: variável segue 1.400; absorção sobe para 2.000.", "Parece bom demais.", "Assar mais pão sem vender não dá lucro.", "Variável só vê venda."],
      ["E", "com", "A comissão de vendas, por ser variável, integra o custo dos estoques no custeio variável.", "1) É <b>despesa</b>. 2) Só nasce na venda. 3) Entra na margem de contribuição. 4) Produto não vendido não tem comissão.", "Estoque 20; margem 25.", "“Variável” no nome.", "Só paga o garçom se servir.", "Comissão: margem, não estoque."],
      ["C", "ab", "Se o custo total é de R$ 1.500 para 100 unidades e R$ 2.300 para 200, o custo fixo é de R$ 700.", "1) (2.300 − 1.500) ÷ 100 = 8. 2) 100 × 8 = 800. 3) 1.500 − 800 = <b>700</b>. 4) Confere: 700 + 1.600 = 2.300.", "300 unidades: 3.100.", "Dividir custo total por unidade.", "Corrida de táxi: bandeirada + km.", "Diferença revela o variável."]
    ]
  });

  n("MAT.desc", {
    secoes: [["Média, mediana, moda, dispersão e gráficos",
      p("Dados: <b>2, 4, 4, 6, 9</b>.") +
      t(["Medida", "Como", "Resultado"], [["<b>Média</b>", "Soma ÷ n", "25 ÷ 5 = 5"], ["<b>Mediana</b>", "Ordene, pegue o meio; par: média dos dois", "4"], ["<b>Moda</b>", "O que mais aparece", "4"], ["Amplitude", "Maior − menor", "7"], ["<b>Variância</b> populacional", "Média dos quadrados dos desvios", "(9+1+1+1+16)/5 = 5,6"], ["Variância <b>amostral</b>", "Divide por <b>n − 1</b>", "28/4 = 7"], ["<b>Desvio padrão</b>", "Raiz da variância", "2,37 (pop.)"], ["<b>Coeficiente de variação</b>", "Desvio ÷ média", "47%"]]) +
      p("<b>Atalho</b>: variância = média dos quadrados − quadrado da média.") + ex("(4+16+16+36+81)/5 = 30,6; 30,6 − 25 = 5,6.") +
      t(["Mexer em todos os dados", "Média, mediana, moda", "Desvio", "Variância"], [["<b>Somar</b> k", "+k", "<b>Igual</b>", "Igual"], ["<b>Multiplicar</b> por k", "×k", "×|k|", "×<b>k²</b>"]]) + ex("aumento de R$ 100 para todos: desvio igual. Aumento de 10%: desvio ×1,1; variância ×1,21.") +
      p("<b>Valor extremo</b> puxa a média, quase não mexe na mediana.") + ex("salários 2, 2, 3, 3, 40: média 10, mediana 3.") +
      t(["Assimetria", "Ordem", "Cauda"], [["<b>Positiva</b> (à direita)", "Moda < mediana < média", "Direita, como renda"], ["Simétrica", "Iguais", ""], ["<b>Negativa</b>", "Média < mediana < moda", "Esquerda"]]) + dica("a <b>média</b> vai para o lado da cauda.") +
      p("<b>Quartis</b> dividem em 4: Q1 25%, Q2 mediana, Q3 75%. <b>Intervalo interquartil</b> = Q3 − Q1. <b>Boxplot</b>: atípico fora de Q1 − 1,5×IQ e Q3 + 1,5×IQ.") + ex("Q1 10, Q3 20: limites −5 e 35. 40 é atípico.") +
      p("<b>Média ponderada</b>: valor × peso.") + ex("7 com peso 1 e 9 com peso 3: 34/4 = 8,5.") + p("Para positivos: média <b>aritmética ≥ geométrica ≥ harmônica</b>. Velocidade média de ida e volta: harmônica.") + ex("60 e 40 km/h: 2×60×40/100 = 48.") +
      p("Dados em <b>classes</b>: use o ponto médio. Mediana por interpolação: limite + (n/2 − acumulada anterior) ÷ frequência × amplitude.") + ex("classe 10 a 20, n = 40, antes 15, freq. 10: 10 + 5/10 × 10 = 15.") +
      t(["Gráfico", "Uso"], [["Barras", "Categorias, separadas"], ["<b>Histograma</b>", "Numérico contínuo, <b>juntas</b>; área = frequência"], ["Setores", "Partes do todo"], ["Dispersão", "Duas variáveis"]]) +
      p("<b>Curtose</b>: achatamento. Leptocúrtica: pontuda; mesocúrtica: normal; platicúrtica: achatada.")]],
    pontos: [
      ["pos", "Média, mediana e moda?", "Soma ÷ n; valor do meio; mais frequente.", "5, 4, 4."],
      ["var", "O que é variância?", "Média dos quadrados dos desvios; amostra divide por n − 1.", "5,6 e 7."],
      ["cv", "Para que serve o coeficiente de variação?", "Comparar dispersão relativa.", "Desvio ÷ média."],
      ["som", "Somar constante muda o desvio?", "Não, só a posição.", "+R$ 100."],
      ["mul", "Multiplicar por k?", "Desvio ×|k|; variância ×k².", "1,1 e 1,21."],
      ["ext", "Que medida resiste a extremo?", "Mediana.", "40 no meio de 2 e 3."],
      ["ass", "Assimetria positiva?", "Moda < mediana < média.", "Renda."],
      ["box", "Quando é atípico no boxplot?", "Fora de 1,5 intervalo interquartil dos quartis.", "Acima de 35."],
      ["har", "Média de velocidades na mesma distância?", "Harmônica.", "48 km/h."],
      ["his", "Histograma e barras?", "Contínuo com barras juntas; categorias separadas.", "Idade x cor."]
    ],
    mapa: ["Descritiva", [["Posição", [["Média sofre"], ["Mediana resiste"], ["Quartis"]]], ["Dispersão", [["Variância"], ["Desvio"], ["CV"]]], ["Transformar", [["Soma: desvio igual"], ["×k: variância k²"]]], ["Forma", [["Média segue a cauda"], ["Boxplot 1,5"]]]]],
    itens: [
      ["E", "som", "Se todos os servidores receberem aumento fixo de R$ 100, o desvio padrão dos salários aumentará em R$ 100.", "1) Todos andaram juntos. 2) As <b>distâncias</b> são iguais. 3) Desvio igual; média +100. 4) O CV <b>cai</b>.", "2 e 4 viram 102 e 104: diferença 2.", "A média sobe, parece que tudo sobe.", "Elevador sobe, a diferença de altura não.", "Somou, só mudou de lugar."],
      ["C", "mul", "Com reajuste linear de 10%, a variância dos salários aumenta 21%.", "1) k = 1,1. 2) Variância × k² = <b>1,21</b>. 3) Desvio: +10%. 4) CV igual.", "Variância 100 vira 121.", "Responder 10%.", "Lado cresce 10%, área cresce 21%.", "Variância é ao quadrado."],
      ["C", "ass", "Em distribuição com assimetria positiva, a média tende a ser maior que a mediana.", "1) Cauda à direita: poucos muito altos. 2) Puxam a média. 3) Moda < mediana < média.", "Renda no DF.", "Pensar no pico, que fica à esquerda.", "Um milionário entra na sala.", "Média segue a cauda."],
      ["E", "var", "Para a amostra 2, 4, 4, 6, 9, a variância amostral é de 5,6.", "1) Média 5. 2) Quadrados: 9+1+1+1+16 = 28. 3) Amostra: 28 ÷ <b>4</b> = <b>7</b>. 4) 5,6 é a populacional.", "Desvio amostral: 2,65.", "Dividir por 5.", "Amostra paga um pedágio.", "Amostra: n menos 1."],
      ["C", "cv", "Um grupo com média 50 e desvio 5 é relativamente mais homogêneo que outro com média 10 e desvio 2.", "1) CV: 5/50 = <b>10%</b>. 2) 2/10 = 20%. 3) Menor CV, mais homogêneo.", "Desvio 5 é maior, mas a base também.", "Comparar só desvios.", "Errar 5 em 50 é menos que 2 em 10.", "Divida pela média."],
      ["E", "har", "Quem vai a 60 km/h e volta pelo mesmo caminho a 40 km/h tem velocidade média de 50 km/h.", "1) Gasta <b>mais tempo</b> devagar. 2) Harmônica: 2×60×40/100 = <b>48</b>. 3) Ida 120 km em 2 h, volta em 3 h: 240/5 = 48.", "50 só se os <b>tempos</b> fossem iguais.", "Média simples é tentadora.", "O engarrafamento pesa mais.", "Mesma distância: harmônica."],
      ["C", "box", "Com Q1 = 10 e Q3 = 20, um valor de 40 é considerado atípico pelo critério usual do boxplot.", "1) IQ = 10. 2) 1,5 × 10 = 15. 3) Limite: 20 + 15 = <b>35</b>. 4) 40 > 35.", "34 não seria.", "Somar 15 à mediana.", "Cerca a um passo e meio da casa.", "1,5 além do quartil."]
    ]
  });

  n("AP.org", {
    secoes: [["Organização administrativa do Estado",
      t(["", "Desconcentração", "Descentralização"], [["O que é", "Divide <b>dentro</b> da mesma pessoa", "Passa a <b>outra</b> pessoa"], ["Vínculo", "<b>Hierarquia</b>", "<b>Vinculação</b> (tutela), sem hierarquia"], ["Resultado", "<b>Órgão</b>", "Entidade ou particular"], ["Exemplo", "Secretarias, RAs", "Autarquia, concessão"]]) + dica("<b>O</b> de órgão: desc<b>O</b>ncentração. <b>E</b> de entidade: desc<b>E</b>ntralização.") +
      p("Descentralizar por <b>outorga</b> (lei passa titularidade e execução) ou <b>delegação</b> (contrato ou ato passa só a execução).") + ex("INSS x empresa de ônibus.") +
      p("<b>Órgão</b> não tem personalidade jurídica. Alguns, independentes ou autônomos, podem ir a juízo para defender suas prerrogativas (Súmula 525 do STJ, sobre câmaras).") +
      t(["Entidade", "Criação", "Regime", "Exemplo"], [["<b>Autarquia</b>", "<b>Lei cria</b>", "Público: bens impenhoráveis, precatório, imunidade", "Detran-DF"], ["<b>Fundação pública</b>", "Lei cria (público) ou autoriza (privado); área por lei complementar", "Conforme", "Hemocentro"], ["<b>Empresa pública</b>", "Lei <b>autoriza</b> + registro; <b>100%</b> capital público; qualquer forma", "Privado, com regras públicas", "Caixa"], ["<b>Sociedade de economia mista</b>", "Lei autoriza; maioria das ações <b>com voto</b>; <b>sempre S/A</b>", "Privado", "BRB, Banco do Brasil"]]) +
      p("Estatais: concurso, licitação (Lei 13.303/2016), teto só se recebem dinheiro para custeio ou pessoal. Subsidiária: autorização legislativa, que pode ser <b>genérica</b>. Vender a <b>matriz</b> exige lei; subsidiária, não (STF).") +
      p("<b>Agência reguladora</b>: autarquia especial, dirigente com <b>mandato</b>. <b>Agência executiva</b>: título dado a autarquia ou fundação com <b>plano</b> e <b>contrato de gestão</b>.") + ex("ANEEL x Inmetro.") +
      p("<b>Consórcio público</b> (Lei 11.107): entes se unem; associação pública (integra a indireta de todos) ou pessoa privada.") +
      t(["Terceiro setor (fora da administração)", "Instrumento", "Ato"], [["<b>OS</b> (organização social)", "Contrato de gestão", "Qualificação <b>discricionária</b>"], ["<b>OSCIP</b>", "Termo de parceria", "<b>Vinculada</b>"], ["<b>OSC</b>", "Termo de colaboração (proposta do governo), de fomento (da entidade), acordo de cooperação (sem dinheiro)", "Chamamento"], ["Serviço social autônomo", "Lei autoriza", "SENAI, SESC"]]) +
      p("<b>Contrato de desempenho</b> (art. 37, §8º; Lei 13.934/2019): mais autonomia em troca de metas.") +
      p("<b>Estrutura</b>: funcional (especialidade), divisional (produto ou região), <b>matricial</b> (dois chefes: função e projeto). Mais níveis: mais <b>alta</b>; menos níveis e chefes com mais gente: <b>achatada</b>.") + ex("projeto com gente de TI e do fisco: matricial.")]],
    pontos: [
      ["dd", "Desconcentração e descentralização?", "Órgãos com hierarquia; outra pessoa com vinculação.", "Secretaria x autarquia."],
      ["out", "Outorga e delegação?", "Outorga por lei passa titularidade; delegação passa a execução.", "Autarquia x ônibus."],
      ["cri", "Quem a lei cria e quem autoriza?", "Cria autarquia; autoriza empresas.", "Registro faz nascer."],
      ["ep", "Empresa pública e economia mista?", "100% público, qualquer forma; maioria com voto, sempre S/A.", "Caixa x BRB."],
      ["ag", "Agência reguladora e executiva?", "Autarquia com mandato; título por contrato de gestão.", "ANEEL x Inmetro."],
      ["terc", "OS e OSCIP?", "Contrato de gestão, discricionária; termo de parceria, vinculada.", "Fora da indireta."],
      ["osc", "Colaboração, fomento e cooperação?", "Proposta do governo; da entidade; sem dinheiro.", "Lei 13.019."],
      ["tut", "Há hierarquia sobre autarquia?", "Não: tutela nos limites da lei.", "Vinculação."],
      ["mat", "O que é estrutura matricial?", "Une função e projeto; dois chefes.", "Conflito de ordens."]
    ],
    mapa: ["Organização", [["Direta", [["Órgãos"], ["Hierarquia"], ["Sem personalidade"]]], ["Indireta", [["Autarquia: lei cria"], ["Empresas: lei autoriza"], ["Tutela"]]], ["Terceiro setor", [["OS: gestão"], ["OSCIP: parceria"], ["OSC: colaboração"]]], ["Estrutura", [["Funcional"], ["Divisional"], ["Matricial"]]]]],
    itens: [
      ["E", "dd", "A criação de secretarias pelo DF é exemplo de descentralização administrativa.", "1) Secretaria é <b>órgão</b>. 2) Mesma pessoa jurídica. 3) É <b>desconcentração</b>. 4) Autarquia seria descentralização.", "Secretaria de Economia x Detran.", "Dividir parece descentralizar.", "Quartos novos na mesma casa.", "Órgão: O."],
      ["E", "ep", "A sociedade de economia mista pode adotar qualquer forma societária admitida em direito.", "1) Só <b>S/A</b>. 2) A empresa pública é que é livre. 3) Maioria do voto é pública.", "BRB: ações na bolsa.", "Troca as duas.", "Mistura sócios: precisa de ações.", "Mista: S/A."],
      ["C", "tut", "Entre a administração direta e as entidades da indireta há vinculação, e não subordinação.", "1) Pessoas diferentes. 2) Controle <b>finalístico</b>. 3) Recurso ao ministério (hierárquico impróprio) só se a lei prevê.", "Secretário não manda no dia a dia da autarquia.", "Palavras usadas como iguais.", "Filho adulto: orienta, não manda.", "Indireta: tutela."],
      ["C", "terc", "A qualificação como organização social é ato discricionário, e a de OSCIP, vinculado.", "1) OS: conveniência, com critérios objetivos (STF, ADI 1.923). 2) OSCIP: cumpriu os requisitos, tem direito. 3) Instrumentos: contrato de gestão x termo de parceria.", "Hospital de base: gestão por entidade própria.", "Trocar os pares.", "Convite x matrícula.", "OSCIP: cumpriu, ganhou."],
      ["E", "cri", "A lei específica cria a empresa pública, que adquire personalidade com a sua publicação.", "1) A lei <b>autoriza</b>. 2) Nasce com o <b>registro</b>. 3) A autarquia, sim, nasce com a lei.", "Lei em março, registro em junho: nasceu em junho.", "Junta todas as entidades.", "Alvará não ergue o prédio.", "Empresa: autoriza e registra."],
      ["C", "osc", "O acordo de cooperação previsto na Lei 13.019/2014 não envolve transferência de recursos financeiros.", "1) Colaboração e fomento: com dinheiro. 2) Cooperação: sem. 3) Colaboração parte da administração; fomento, da entidade.", "Universidade cede sala a ONG.", "Trocar por fomento.", "Ajuda sem pix.", "Cooperação: zero reais."]
    ]
  });

  n("DA.lc840", {
    secoes: [["LC 840/2011: regime dos servidores do DF",
      p("Vale para servidores <b>civis</b> efetivos e comissionados da administração direta, autarquias e fundações do DF. Não vale para empregados de estatais.") +
      p("<b>Provimento</b>: nomeação, reversão, aproveitamento, reintegração e recondução.") +
      t(["Forma", "Quem volta", "Exemplo"], [["<b>Reversão</b>", "Aposentado", "Invalidez curada"], ["<b>Reintegração</b>", "Demitido <b>ilegalmente</b>, com vantagens", "Juiz anula"], ["<b>Recondução</b>", "Estável que não passou no novo estágio ou perdeu o lugar ao reintegrado", "Volta ao cargo antigo"], ["<b>Aproveitamento</b>", "Quem estava em disponibilidade", "Cargo extinto"]]) +
      t(["Etapa", "Prazo no DF", "Se perder"], [["<b>Posse</b>", "<b>30 dias</b> da nomeação", "Nomeação <b>sem efeito</b>"], ["<b>Exercício</b>", "<b>5 dias úteis</b> da posse", "<b>Exoneração</b>"], ["<b>Estágio probatório</b>", "<b>3 anos</b>, avaliação semestral", "Exoneração ou recondução"]]) + ex("nomeado em 1º/3: posse até 31/3; posse em uma segunda: começa a trabalhar até a segunda seguinte.") +
      dica("na Lei 8.112 federal o exercício é em <b>15 dias</b>. No DF, 5 úteis.") +
      p("<b>Comissão</b>: pelo menos <b>50%</b> dos cargos para servidores de carreira (Lei Orgânica). Função de confiança: só <b>efetivo</b>.") +
      p("<b>Remoção</b>: muda de lotação na mesma carreira; <b>redistribuição</b>: o <b>cargo</b> muda. <b>Substituição</b>: em ausência do chefe.") +
      t(["Vantagem", "Valor na cópia lida"], [["Hora extra", "+50%"], ["Noturno (22h às 5h)", "+25%"], ["Tempo de serviço", "1% por ano"], ["Férias", "30 dias + 1/3; até 3 períodos de no mínimo 10 dias"], ["Insalubridade / periculosidade", "5, 10 ou 20% / 10%"]]) + p("Verbas <b>indenizatórias</b> (diária, transporte, alimentação) não contam para aposentadoria.") + ex("diária de viagem.") +
      t(["Licença", "Prazo", "Paga?"], [["Acompanhar cônjuge", "Até 5 anos", "Não"], ["Doença na família", "30 por vez, até <b>180</b> por ano", "Sim; depois não"], ["Atividade política", "Do registro a 10 dias após a eleição", "Sim nesse período"], ["<b>Licença-servidor</b>", "<b>3 meses a cada 5 anos</b>", "Sim"], ["<b>Interesses particulares</b>", "Até <b>3 anos</b>, prorrogável uma vez", "<b>Não</b>"], ["Maternidade", "180 dias", "Sim"], ["Paternidade", "7 dias, com ampliação por norma própria", "Sim"], ["Menstrual (sintomas graves)", "Até 3 dias por mês, com homologação", "Sim"], ["Mandato classista", "Duração do mandato", "Conforme a lei"]]) + p("<b>Abono de ponto</b>: 5 dias por ano a quem não faltou sem justificativa.") +
      p("<b>Acumulação</b>: segue a Constituição, com horários compatíveis. A EC 138/2025 ampliou: <b>um cargo de professor com outro de qualquer natureza</b>; dois de professor; dois de saúde regulamentados.") + ex("auditor que dá aula em escola pública.")],
      ["Responsabilidade e regime disciplinar",
        p("Responde nas esferas <b>civil, penal e administrativa</b>, que são independentes. A absolvição penal só vincula se negar o <b>fato</b> ou a <b>autoria</b>.") + ex("absolvido por falta de provas: pode ser demitido.") +
        t(["Infração", "Exemplo", "Sanção"], [["<b>Leve</b> (art. 190)", "Retirar documento sem licença", "<b>Advertência</b> escrita"], ["<b>Média grupo I</b> (191)", "Ausentar-se com frequência", "Suspensão até <b>30 dias</b>"], ["<b>Média grupo II</b> (192)", "<b>Assédio</b> moral ou sexual", "Suspensão até <b>90 dias</b>"], ["<b>Grave grupo I</b> (193)", "Abandono, inassiduidade, acumulação ilegal, comércio", "<b>Demissão</b>"], ["<b>Grave grupo II</b> (194)", "Improbidade, propina, documento falso", "Demissão, com impedimento mais severo"]]) +
        p("Suspensão pode virar <b>multa de 50%</b> da remuneração por dia, se conveniente ao serviço, e a pessoa trabalha.") + ex("10 dias de R$ 300: multa de R$ 1.500.") +
        p("Também há <b>cassação</b> de aposentadoria ou disponibilidade e <b>destituição</b> de comissão. Registro apagado: advertência em <b>3 anos</b>, suspensão em <b>5</b>, sem nova falta.") +
        dica("exoneração <b>não é punição</b>; demissão é.") +
        p("<b>Prescrição</b>, contada do <b>conhecimento</b> do fato, segundo a regra usual do estatuto: <b>5 anos</b> (demissão e semelhantes), <b>2 anos</b> (suspensão), <b>1 ano</b> (advertência). <b>Sindicância</b> em 30 dias e <b>processo disciplinar</b> em 60 dias, prorrogáveis. <i>Esses prazos ficam nos arts. 203 em diante, que não puderam ser lidos na cópia consultada: confira no texto oficial.</i>") +
        p("<b>Processo</b>: comissão de três estáveis, defesa ampla; advogado não é obrigatório (Súmula Vinculante 5). <b>Direito de petição</b>: recurso em <b>30 dias</b>; decisão em 30.") + ex("nulidade só com prejuízo demonstrado.") +
        p("<b>Servidor que recusa ordem manifestamente ilegal</b> age certo: é seu dever.")]],
    pontos: [
      ["ex", "Prazo de posse e exercício no DF?", "30 dias; 5 dias úteis.", "Sem posse: nomeação sem efeito."],
      ["prov", "Reintegração e recondução?", "Demitido ilegal volta; estável retorna ao cargo antigo.", "Juiz anula."],
      ["est", "Quanto dura o estágio?", "3 anos.", "Avaliação semestral."],
      ["lic", "O que é a licença-servidor?", "3 meses a cada 5 anos, pagos.", "Trocou a prêmio."],
      ["part", "Licença para interesses particulares?", "Até 3 anos, sem pagamento, prorrogável uma vez.", "Não no estágio."],
      ["fam", "Doença na família?", "Até 180 dias por ano com remuneração.", "30 por vez."],
      ["san", "Qual sanção para cada infração?", "Leve: advertência. Média: suspensão de 30 ou 90. Grave: demissão.", "Assédio: até 90."],
      ["mul", "Suspensão pode virar multa?", "Sim, 50% por dia, trabalhando.", "R$ 300: 150."],
      ["pen", "Absolvição penal vincula?", "Só se negar o fato ou a autoria.", "Falta de prova não."],
      ["exo", "Exoneração é pena?", "Não. Demissão é.", "Pediu para sair."],
      ["acum", "Que cargos podem acumular?", "Professor + qualquer cargo, dois de professor, dois de saúde, com horário compatível.", "EC 138/2025."]
    ],
    mapa: ["LC 840", [["Entrar", [["Posse: 30"], ["Exercício: 5 úteis"], ["Estágio: 3 anos"]]], ["Licenças", [["Servidor: 3 meses"], ["Particular: 3 anos"], ["Família: 180"]]], ["Punir", [["Advertência"], ["Suspensão 30 ou 90"], ["Demissão"]]], ["Regras", [["Esferas independentes"], ["Exoneração não pune"]]]]],
    itens: [
      ["E", "ex", "O servidor do DF tem 15 dias, contados da posse, para entrar em exercício.", "1) 15 é da <b>Lei 8.112</b>. 2) LC 840, art. 19: <b>5 dias úteis</b>. 3) Não entrou: exoneração.", "Posse na segunda: até a segunda seguinte.", "Quem estudou a lei federal cai.", "Cada casa com seu horário.", "DF: 5 úteis."],
      ["C", "san", "O assédio moral é infração média do grupo II, punível com suspensão de até 90 dias.", "1) Art. 192. 2) Grupo I: até 30. 3) Grupo II: até 90. 4) Reincidência agrava.", "Chefe humilha servidor.", "Achar que gera demissão direta.", "Médio, mas no topo.", "Assédio: 90."],
      ["E", "part", "A licença para tratar de interesses particulares pode ser concedida por até três anos, com remuneração.", "1) Até 3 anos: certo. 2) <b>Sem</b> remuneração. 3) Interesse da pessoa, não do serviço. 4) Prorrogável uma vez.", "Morar fora por 2 anos.", "Junta com a licença-servidor, que é paga.", "Folga por conta própria.", "Interesse seu, bolso seu."],
      ["C", "mul", "Havendo conveniência para o serviço, a suspensão pode ser convertida em multa de 50% da remuneração diária, permanecendo o servidor em exercício.", "1) Decide a administração. 2) Trabalha e recebe metade. 3) A pena continua sendo suspensão no registro.", "10 dias × R$ 150 = 1.500.", "Achar que a escolha é do servidor.", "Trabalha pela metade.", "Fica e paga 50."],
      ["E", "pen", "A absolvição penal por insuficiência de provas impede a sanção administrativa pelo mesmo fato.", "1) Esferas independentes. 2) Só vincula se negar <b>fato ou autoria</b>. 3) Prova insuficiente deixa dúvida, não inocência provada.", "Caixa não provada no crime; no processo, o relatório basta.", "Absolvido soa como inocente.", "Dois juízes, duas partidas.", "Fato ou autoria."],
      ["C", "prov", "O servidor estável reprovado no estágio probatório de outro cargo pode ser reconduzido ao cargo anterior.", "1) Já era estável no antigo. 2) Volta por <b>recondução</b>. 3) Se o cargo está ocupado, é aproveitado em outro.", "Professor estável virou auditor e não foi aprovado.", "Trocar por reintegração.", "Voltar ao antigo time.", "Conduz de novo."],
      ["E", "exo", "O servidor que não entra em exercício no prazo legal é demitido.", "1) Não cometeu infração. 2) É <b>exonerado</b>. 3) Sem posse: a nomeação perde efeito. 4) Demissão é punição.", "Tomou posse e sumiu na primeira semana.", "Na fala comum, tudo é demissão.", "Não estreou, saiu do elenco.", "Sem culpa: exonera."]
    ]
  });

  n("CG.princ", {
    secoes: [["Princípios contábeis e a Estrutura Conceitual",
      p("A Resolução CFC 750/1993, dos <b>princípios de contabilidade</b>, foi <b>revogada</b> desde 2017. Hoje vale a <b>Estrutura Conceitual</b> (CPC 00 R2). As bancas ainda cobram as ideias.") +
      t(["Princípio", "Ideia", "Exemplo"], [["<b>Entidade</b>", "Patrimônio da empresa ≠ dos sócios", "Escola do filho não é despesa da firma"], ["<b>Continuidade</b>", "Supõe que vai seguir operando", "Se vai fechar, avalia por venda"], ["<b>Oportunidade</b>", "Registrar íntegro e a tempo", "Lança com estimativa razoável"], ["<b>Registro pelo valor original</b>", "Valor da transação, depois ajustado", "Compra por 100"], ["<b>Competência</b>", "No período do fato, não do dinheiro", "Salário de dezembro"], ["<b>Prudência</b>", "Entre opções válidas: <b>menor ativo, maior passivo</b>", "Hoje: cautela <b>sem viés</b>"]]) +
      p("<b>CPC 00 (R2)</b>. Objetivo: informação útil a <b>investidores, credores e financiadores</b> para decidir.") +
      t(["Características fundamentais", ""], [["<b>Relevância</b>", "Faz diferença: valor preditivo ou confirmatório; inclui <b>materialidade</b>"], ["<b>Representação fidedigna</b>", "<b>Completa, neutra e livre de erro</b>"]]) +
      t(["Características de melhoria", ""], [["Comparabilidade", "Entre empresas e anos"], ["Verificabilidade", "Outros chegariam a algo parecido"], ["Tempestividade", "A tempo"], ["Compreensibilidade", "Clara"]]) + dica("“livre de erro” não é exata: estimativa bem descrita também é fidedigna.") +
      p("<b>Custo</b> é a restrição: a informação deve valer o que custa. <b>Essência sobre a forma</b> está na representação fidedigna.") + ex("aluguel que na prática é compra financiada.") +
      t(["Elemento", "Definição"], [["<b>Ativo</b>", "Recurso econômico <b>presente controlado</b>, por eventos passados; tem <b>potencial</b> de gerar benefício"], ["<b>Passivo</b>", "Obrigação presente de <b>transferir</b> recurso, por eventos passados"], ["<b>Patrimônio líquido</b>", "O que sobra"], ["Receita / despesa", "Mudam o PL, sem contar as trocas com os donos"]]) + ex("máquina alugada: controle do direito de uso. Greve futura: não é passivo.") +
      p("<b>Mensuração</b>: <b>custo histórico</b> ou <b>valor atual</b> (valor justo, valor em uso, custo corrente).") + ex("terreno comprado por 100: custo 100; valor justo 300.") +
      p("<b>Reconhecer</b>: se atende à definição e a informação é relevante e fidedigna. <b>Desreconhecer</b>: perdeu o controle ou a obrigação.") +
      p("<b>Entidade que reporta</b> pode ser uma, parte dela ou várias, mesmo sem personalidade jurídica.") + ex("grupo consolidado.")]],
    pontos: [
      ["ent", "O que diz o princípio da entidade?", "Separar empresa e sócios.", "Escola do filho."],
      ["cont", "O que é continuidade?", "Supor que a empresa segue operando.", "Fechando: valor de venda."],
      ["prud", "O que é prudência hoje?", "Cautela sem viés: não subavaliar nem superavaliar de propósito.", "Neutra."],
      ["fund", "Quais as características fundamentais?", "Relevância e representação fidedigna.", "Completa, neutra, livre de erro."],
      ["mel", "Quais as de melhoria?", "Comparabilidade, verificabilidade, tempestividade e compreensibilidade.", "Não substituem as fundamentais."],
      ["ati", "O que é ativo?", "Recurso presente controlado, com potencial de benefício.", "Propriedade não é exigida."],
      ["pas", "O que é passivo?", "Obrigação presente de transferir recurso.", "Não inclui intenção."],
      ["rev", "A Resolução 750 vale?", "Não: revogada; vale a Estrutura Conceitual.", "CPC 00 R2."],
      ["mens", "Como mensurar?", "Custo histórico ou valor atual.", "100 x 300."]
    ],
    mapa: ["Princípios", [["Clássicos", [["Entidade"], ["Continuidade"], ["Competência"], ["Prudência"]]], ["Fundamentais", [["Relevância"], ["Fidedigna"]]], ["Melhoria", [["Comparar"], ["Verificar"], ["A tempo"], ["Clara"]]], ["Elementos", [["Ativo: controle"], ["Passivo: dever presente"]]]]],
    itens: [
      ["E", "fund", "Comparabilidade e relevância são as características qualitativas fundamentais da informação contábil.", "1) Fundamentais: <b>relevância</b> e <b>representação fidedigna</b>. 2) Comparabilidade é de <b>melhoria</b>. 3) Uma trocada.", "Dado comparável e errado não serve.", "Comparar parece essencial.", "Comida boa e verdadeira antes do prato bonito.", "R e R: relevante, representa."],
      ["E", "ati", "Para ser ativo, o recurso deve ser de propriedade da entidade.", "1) O critério é <b>controle</b>. 2) Propriedade é só indício. 3) Bem arrendado pode gerar ativo de direito de uso.", "Loja alugada por 5 anos: ativo de direito de uso.", "No dia a dia, meu é o que comprei.", "Quem tem a chave e usa.", "Controle manda."],
      ["C", "ent", "O pagamento de despesa pessoal de sócio com recursos da empresa, registrado como despesa dela, fere o princípio da entidade.", "1) Patrimônios separados. 2) Deveria ser retirada ou crédito contra o sócio. 3) Também reduz imposto indevidamente.", "Mensalidade de R$ 2 mil do filho.", "Empresa de um dono só confunde.", "Cofrinho da turma não é seu.", "Dois bolsos."],
      ["C", "cont", "Afastada a continuidade, os ativos podem passar a ser avaliados por valores de realização.", "1) Depreciação supõe uso por anos. 2) Se vai fechar, vale o que se consegue vender. 3) Prazos também mudam: tudo pode virar curto.", "Máquina de 100 vendida às pressas por 30.", "Manter o custo por hábito.", "Mudança: vende os móveis pelo que der.", "Vai fechar, vale a venda."],
      ["E", "prud", "Pela Estrutura Conceitual vigente, a prudência autoriza subavaliar ativos deliberadamente.", "1) Prudência é <b>cautela</b> sob incerteza. 2) Apoia a <b>neutralidade</b>. 3) Subavaliar hoje aumenta o lucro amanhã: distorce.", "Criar provisão sem motivo: errado.", "A versão antiga dizia menor ativo.", "Cinto apertado, não estrangulado.", "Cauteloso, não pessimista."],
      ["C", "rev", "A competência continua aplicável, ainda que a resolução que listava os princípios de contabilidade tenha sido revogada.", "1) Está no CPC 00, no CPC 26 e na Lei 6.404. 2) Mudou a fonte, não a ideia. 3) Vale para todas, menos a DFC.", "Salário de dezembro em dezembro.", "Revogou a resolução, acabou a regra?", "Livro novo, mesma receita.", "Competência vive."]
    ]
  });

  n("PT.pont", {
    secoes: [["Vírgula e outros sinais",
      p("<b>Nunca</b> use vírgula para separar:") +
      t(["Par proibido", "Errado"], [["Sujeito e verbo", "Os auditores do DF<b>,</b> chegaram"], ["Verbo e complemento", "Comprei<b>,</b> livros"], ["Nome e complemento ou adjunto", "Necessidade<b>,</b> de ajuda"]]) + dica("<b>uma</b> vírgula separa e erra; <b>duas</b> isolam um termo no meio e acertam: “Os auditores<b>, ontem,</b> chegaram”.") +
      t(["Use vírgula", "Exemplo"], [["Enumeração", "Leu leis, decretos e livros"], ["<b>Adjunto adverbial deslocado</b> longo", "Na semana passada, choveu"], ["Curto: <b>facultativa</b>", "Hoje(,) choveu"], ["<b>Vocativo</b>", "Ana, venha"], ["<b>Aposto</b> explicativo", "Brasília, capital, ..."], ["Verbo omitido", "Eu leio leis; ela, romances"], ["Oposição e conclusão", "Estudou, mas errou"], ["Explicação e intercalação", "isto é, ou seja, porém"], ["Oração adverbial <b>antes</b> da principal", "Quando chegou, choveu"], ["“E” com <b>sujeitos diferentes</b>", "Ele saiu, e ela ficou (facultativa para muitos)"]]) +
      p("<b>Oração adjetiva</b>: a vírgula muda o sentido.") + t(["Tipo", "Frase", "Sentido"], [["<b>Restritiva</b>, sem", "Os alunos que estudaram passaram", "Só <b>alguns</b>"], ["<b>Explicativa</b>, com", "Os alunos, que estudaram, passaram", "<b>Todos</b>"]]) +
      t(["Sinal", "Uso"], [["<b>Ponto e vírgula</b>", "Separa itens que já têm vírgula; orações longas"], ["<b>Dois-pontos</b>", "Anuncia: lista, explicação, fala"], ["<b>Travessão</b> duplo", "Isola, no lugar de vírgulas ou parênteses"], ["Parênteses", "Informação extra"], ["Aspas", "Citação, ironia, palavra estranha"], ["Reticências", "Suspensão"]]) + ex("“O DF — sede da União — arrecada” = “O DF, sede da União, arrecada”.") +
      p("<b>Trocas seguras</b>: vírgulas por travessões se isolam o mesmo termo; ponto por ponto e vírgula, com minúscula depois; dois-pontos por “pois”, se explica.") + ex("“Não saí: chovia” = “Não saí, pois chovia”.") +
      p("“<b>Etc.</b>”: vírgula antes é aceita, mas facultativa. “<b>Porém</b>” no meio: entre vírgulas.") +
      p("<b>Sujeito oracional ou longo</b> também não aceita vírgula.") + ex("“Quem estuda<b>,</b> passa”: errado na norma-padrão.") +
      p("<b>Na prova</b>, pergunte: 1) mantém a <b>correção</b>? 2) mantém o <b>sentido</b>? Uma vírgula pode estar correta e mudar o sentido.") + ex("adjetiva: as duas formas são corretas, com sentidos diferentes.")]],
    pontos: [
      ["sv", "Pode separar sujeito e verbo?", "Não com uma vírgula. Com duas, isola termo intercalado.", "Os auditores, ontem, chegaram."],
      ["adv", "Adjunto deslocado pede vírgula?", "Longo: sim. Curto: facultativa.", "Hoje(,) choveu."],
      ["adj", "O que muda na adjetiva?", "Com vírgula: todos. Sem: alguns.", "Alunos que estudaram."],
      ["omi", "Quando a vírgula marca verbo omitido?", "Quando ele se repetiria.", "Ela, romances."],
      ["pv", "Uso do ponto e vírgula?", "Itens com vírgulas ou orações longas.", "Lista de leis."],
      ["dp", "Uso dos dois-pontos?", "Anunciar lista, explicação ou fala.", "Não saí: chovia."],
      ["trav", "Travessão troca por vírgulas?", "Sim, ao isolar o mesmo termo, os dois.", "O DF — sede — arrecada."],
      ["voc", "Vocativo leva vírgula?", "Sempre.", "Ana, venha."],
      ["duas", "Que duas perguntas fazer?", "Continua correto? Continua com o mesmo sentido?", "Adjetivas."]
    ],
    mapa: ["Pontuação", [["Proibido", [["Sujeito , verbo"], ["Verbo , objeto"]]], ["Vírgula", [["Deslocado"], ["Vocativo e aposto"], ["Verbo omitido"]]], ["Adjetiva", [["Com: todos"], ["Sem: alguns"]]], ["Outros", [["; itens"], [": anuncia"], ["— isola"]]]]],
    itens: [
      ["E", "sv", "Está correta a pontuação de “Os servidores aprovados no último concurso, tomaram posse ontem”.", "1) Sujeito: “Os servidores ... concurso”. 2) Verbo: tomaram. 3) Uma vírgula os separa: errado. 4) O tamanho não importa.", "Certo sem vírgula.", "A pausa ao falar engana.", "Não ponha porta entre a cabeça e o corpo.", "Respirar não é regra."],
      ["C", "adj", "A inserção de vírgulas em “Os contribuintes que pagaram em dia terão desconto”, isolando a oração adjetiva, altera o sentido do período.", "1) Sem: só <b>os que</b> pagaram. 2) Com: <b>todos</b> pagaram. 3) As duas são corretas, sentidos distintos.", "O governo gastaria mais com vírgula.", "Se perguntasse correção, seria mantida.", "Filho que mora fora x filho, que mora fora: um ou vários.", "Vírgula abraça todos."],
      ["C", "adv", "Em “Ontem, o prazo acabou”, a vírgula é facultativa.", "1) “Ontem” é adjunto <b>curto</b>. 2) Pode ficar sem. 3) Longo: “Na última semana do ano, ...” recomenda-se.", "Ontem o prazo acabou.", "Achar obrigatória em qualquer deslocado.", "Casaco leve em dia ameno.", "Curto escolhe."],
      ["C", "trav", "Em “O DF, sede da União, arrecada ICMS e ISS”, as vírgulas podem ser trocadas por travessões, sem prejuízo da correção.", "1) Isolam <b>aposto</b>. 2) Travessões ou parênteses também. 3) Troque as <b>duas</b>.", "Uma vírgula e um travessão: errado.", "Pensar que travessão é só de fala.", "Par de sapatos.", "Dois por dois."],
      ["E", "omi", "Em “O fisco cobra; o contribuinte, paga”, a vírgula marca a omissão de um verbo.", "1) O verbo “paga” <b>está lá</b>. 2) A vírgula separa sujeito e verbo: erro. 3) Omissão seria “O fisco cobra ICMS; o município, ISS”.", "“município, ISS”: cobra omitido.", "Estrutura parecida.", "Cadeira vazia só se alguém faltou.", "Só marca o que sumiu."],
      ["C", "dp", "Em “Não houve multa: o pagamento foi feito no prazo”, os dois-pontos podem ser substituídos por “, pois”, mantido o sentido.", "1) A segunda parte <b>explica</b>. 2) “Pois” antes do verbo explica. 3) Vírgula antes dele.", "Trocar por “portanto” inverteria.", "Trocar causa por conclusão.", "Porta que abre para o motivo.", "Dois-pontos explicam."]
    ]
  });

  n("DT.fed", {
    secoes: [["Impostos da União e repartição",
      t(["Imposto", "Fato", "Marca"], [["<b>II</b>", "Entrada do produto", "Extrafiscal; muda por ato do Executivo; sem anterioridades"], ["<b>IE</b>", "Saída", "Igual ao II; imposto no preço <b>não</b> é cobrado se a lei isenta"], ["<b>IPI</b>", "Industrializado: desembaraço, saída, arrematação", "Seletivo e não cumulativo <b>obrigatórios</b>; exportação imune; espera <b>90 dias</b>, não o ano"], ["<b>IOF</b>", "Crédito, câmbio, seguro, títulos", "Executivo muda; <b>ouro</b> financeiro: só IOF, mínimo 1%"], ["<b>IR</b>", "Renda e proventos", "<b>Geral, universal, progressivo</b>; espera o ano, não os 90"], ["<b>ITR</b>", "Imóvel rural", "Progressivo contra terra parada; <b>pequena gleba</b> imune se única e explorada pelo dono"], ["<b>IGF</b>", "Grandes fortunas", "Lei <b>complementar</b>; nunca criado"], ["<b>Seletivo</b>", "Bens nocivos", "Cobrança desde 1º/3/2027"], ["Residual / extraordinário", "Novo, por lei <b>complementar</b>, não cumulativo e com base inédita / guerra, por lei ordinária", ""]]) +
      dica("<b>IR</b>: respeita o ano, não os 90 dias. <b>IPI</b>: o contrário.") +
      p("<b>IR</b>: “dinheiro não tem cheiro”: renda ilícita paga. Desde 2026, quem ganha até <b>R$ 5 mil por mês</b> fica isento, com desconto parcial até R$ 7.350, e altas rendas têm imposto mínimo (Lei 15.270/2025).") +
      t(["Repartição <b>direta</b>", "Vai a", "Quanto"], [["IR retido dos próprios pagamentos", "Quem pagou: estado, DF, município", "<b>100%</b>"], ["ITR", "Município", "<b>50%</b>; <b>100%</b> se ele fiscaliza"], ["IOF-ouro", "Estado / município de origem", "30% / 70%"], ["IPVA", "Município do licenciamento", "50%"], ["ICMS e IBS estadual", "Municípios", "25%"], ["Imposto residual", "Estados e DF", "20%"], ["CIDE-combustíveis", "Estados e DF (25% disso aos municípios)", "29%"], ["IPI e IS de exportadores", "Estados e DF (25% aos municípios)", "10%"]]) +
      t(["<b>Fundos</b>: 50% do IR, IPI e Imposto Seletivo", "%"], [["Fundo dos <b>estados</b> e DF (FPE)", "21,5"], ["Fundo dos <b>municípios</b> (FPM)", "22,5 + 1 + 1 + 1 = 25,5"], ["Norte, Nordeste e <b>Centro-Oeste</b>", "3"]]) +
      p("O <b>DF</b> recebe dos <b>dois</b> fundos e <b>não reparte</b> com municípios: fica com 100% de ICMS e IPVA.") + ex("servidor do DF tem IR retido: fica com o DF, embora o imposto seja da União.") +
      p("<b>ICMS dos municípios</b>: ao menos <b>65%</b> pelo valor adicionado e até <b>35%</b> por lei estadual, com no mínimo 10 pontos por <b>educação</b>.") +
      p("É <b>proibido reter</b> repasses, salvo para receber dívidas e fazer cumprir o mínimo em saúde. Incentivo fiscal da União que reduz IR e IPI <b>reduz</b> também o fundo (Tema 653).") + ex("quem ganha com a repartição não ganha competência para criar o imposto.") +
      p("Não são repartidos: II, IE, IOF comum, ITCD, tributos municipais, taxas e a maioria das contribuições.")]],
    pontos: [
      ["exc", "Que impostos o Executivo ajusta por ato?", "II, IE, IPI e IOF, nos limites da lei.", "Decreto."],
      ["ant", "IR e IPI na anterioridade?", "IR: só ano. IPI: só 90 dias.", "Trocados."],
      ["ir", "Critérios do IR?", "Geral, universal e progressivo.", "Todas as pessoas, todas as rendas, alíquota cresce."],
      ["itr", "Quanto do ITR vai ao município?", "50%, ou 100% se fiscaliza e cobra.", "Por opção."],
      ["irrf", "De quem é o IR retido do servidor do DF?", "Do DF, 100%.", "Repartição direta."],
      ["fun", "Quanto do IR, IPI e IS vai aos fundos?", "50%: 21,5 + 25,5 + 3.", "FPE, FPM, regiões."],
      ["df", "Como fica o DF na repartição?", "Recebe como estado e município e não divide.", "Dois fundos."],
      ["ret", "A União pode reter repasses?", "Só para dívidas e mínimo da saúde.", "Art. 160."],
      ["igf", "Como se cria o IGF?", "Lei complementar.", "Nunca criado."]
    ],
    mapa: ["Impostos federais", [["Extrafiscais", [["II, IE, IOF"], ["IPI: 90 dias"]]], ["Outros", [["IR: ano"], ["ITR: 50%"], ["IGF: complementar"]]], ["Fundos", [["50% de IR, IPI, IS"], ["Estados 21,5"], ["Municípios 25,5"]]], ["DF", [["Dois fundos"], ["Não reparte"]]]]],
    itens: [
      ["E", "ant", "A majoração do IPI submete-se à anterioridade anual, mas não à nonagesimal.", "1) IPI: dispensa o <b>ano</b>. 2) Respeita <b>90 dias</b>. 3) O descrito é do IR.", "Decreto em 1º/3: vale em 30/5.", "Inverte.", "IPI é industrial, rápido, mas avisa.", "IPI: 90."],
      ["C", "irrf", "Pertence ao DF o produto do imposto de renda retido na fonte sobre rendimentos que ele pagar.", "1) Art. 157, I, e 158, I. 2) <b>100%</b>. 3) Restituição: ação contra o DF (Súmula 447 do STJ). 4) Vale também para serviços contratados.", "Servidor com IR de 800: fica no DF.", "O imposto é federal.", "A gorjeta fica com quem serviu.", "Reteve, ficou."],
      ["E", "df", "O DF participa apenas do fundo dos estados, por não ter municípios.", "1) Acumula funções. 2) Recebe dos <b>dois</b>. 3) E não divide ICMS e IPVA.", "Cota no FPE e no FPM.", "O fato de não ter municípios parece excluir.", "Dois crachás.", "DF: em dobro."],
      ["C", "fun", "Do produto da arrecadação do IR, 21,5% são destinados ao fundo de participação dos estados e do DF.", "1) Total: 50%. 2) Estados 21,5. 3) Municípios 25,5. 4) Regiões 3.", "R$ 100: 21,50 ao fundo.", "Trocar com 22,5.", "Fatias do bolo.", "Estados: 21,5."],
      ["E", "itr", "O município que opta por fiscalizar o ITR recebe metade da arrecadação dos imóveis nele situados.", "1) Sem opção: 50%. 2) <b>Com</b> opção: <b>100%</b>. 3) Não pode reduzir o imposto.", "R$ 10 mil: fica tudo.", "50% é o número mais lembrado.", "Quem lava a louça come tudo.", "Trabalhou, levou 100."],
      ["C", "ret", "É vedada a retenção dos recursos atribuídos aos entes, salvo para pagamento de créditos da União e cumprimento dos gastos mínimos em saúde.", "1) Art. 160. 2) Protege a autonomia. 3) A exceção inclui autarquias da União.", "DF deve à União: pode descontar.", "Achar que nunca há exceção.", "Mesada só desconta o que você deve.", "Retém por dívida."]
    ]
  });

  n("ECO.deficit", {
    secoes: [["Dívida pública e tipos de déficit",
      t(["Resultado", "Conta", "Exemplo"], [["<b>Primário</b>", "Receitas − despesas, <b>sem juros</b>", "200 − 190 = +10"], ["<b>Nominal</b>", "Primário − <b>juros nominais</b>", "10 − 40 = <b>−30</b>"], ["<b>Operacional</b>", "Primário − juros <b>reais</b> (sem correção pela inflação)", "10 − 15 = −5"]]) +
      p("<b>NFSP</b> (necessidade de financiamento do setor público) é o <b>déficit nominal</b>: quanto precisa pegar emprestado.") + ex("NFSP nominal de 30: a dívida sobe 30.") +
      dica("sinal: em NFSP, <b>positivo é déficit</b>. No Brasil é comum superávit primário e déficit nominal ao mesmo tempo.") +
      t(["Critério", "Mede", "Quem"], [["<b>Abaixo da linha</b>", "Variação da <b>dívida</b>", "Banco Central"], ["<b>Acima da linha</b>", "Receitas e despesas, mostra a <b>causa</b>", "Tesouro"]]) +
      t(["Dívida", "Conceito"], [["<b>Bruta</b> do governo geral", "Tudo o que deve, sem descontar ativos; inclui operações compromissadas do Banco Central"], ["<b>Líquida</b> do setor público", "Desconta ativos, como <b>reservas</b> e créditos"]]) + ex("comprar dólar com títulos: bruta sobe, líquida igual.") +
      p("<b>Dinâmica</b>: a relação dívida/PIB cai se a economia cresce mais que os juros, ou com superávit primário.") +
      p("Conta: variação ≈ (juro real − crescimento) × dívida − superávit primário, tudo em % do PIB.") + ex("dívida 80%, juro real 5%, crescimento 2%: 0,03 × 80 = 2,4. Para estabilizar, superávit de <b>2,4%</b> do PIB.") +
      t(["Financiar o déficit", "Risco"], [["Vender <b>títulos</b>", "Juros sobem; expulsa investimento privado (<b>crowding out</b>)"], ["<b>Emitir moeda</b>", "Inflação; senhoriagem"], ["Empréstimo externo", "Câmbio"]]) +
      p("<b>Efeito Tanzi</b> (Olivera-Tanzi): a inflação <b>corrói a receita</b>, paga com atraso. <b>Patinkin</b>: a inflação corrói a <b>despesa</b> e melhora o resultado.") + ex("imposto de 100 pago 2 meses depois vale 90 reais.") +
      p("<b>Equivalência ricardiana</b>: déficit hoje é visto como imposto amanhã; as famílias poupam e a demanda não muda.") + ex("ganha R$ 100 de corte e guarda para o futuro.") +
      p("<b>Regra de ouro</b>: operações de crédito não podem superar despesas de <b>capital</b>. <b>Arcabouço fiscal</b> (LC 200/2023): despesa da União cresce de <b>0,6% a 2,5%</b> real, até 70% do crescimento da receita.") + ex("receita +2% real: despesa +1,4%.") +
      p("<b>Estabilizadores automáticos</b>: na recessão, imposto cai e seguro-desemprego sobe sozinhos. Resultado <b>estrutural</b> tira o efeito do ciclo.") +
      p("<b>Gestão da dívida</b>: composição (prefixado, Selic, inflação, câmbio) e <b>prazo</b>. Mais Selic: alta de juros pesa na hora.")]],
    pontos: [
      ["pri", "O que é resultado primário?", "Receitas menos despesas, sem juros.", "+10."],
      ["nom", "E o nominal?", "Primário menos juros nominais.", "−30."],
      ["ope", "E o operacional?", "Desconta só juros reais.", "−5."],
      ["nfsp", "O que é NFSP positiva?", "Déficit.", "Precisa tomar emprestado."],
      ["linha", "Abaixo e acima da linha?", "Variação da dívida; receitas e despesas.", "Banco Central x Tesouro."],
      ["bl", "Dívida bruta e líquida?", "Líquida desconta ativos.", "Reservas."],
      ["din", "Quando a dívida/PIB cai?", "Crescimento maior que juros ou superávit primário suficiente.", "2,4%."],
      ["tan", "Efeito Tanzi e Patinkin?", "Inflação corrói a receita; corrói a despesa.", "Atraso no imposto."],
      ["cro", "O que é crowding out?", "Dívida pública sobe juros e expulsa investimento privado.", "Empresa desiste."],
      ["ric", "O que diz a equivalência ricardiana?", "Déficit é imposto futuro; as famílias poupam.", "Demanda igual."]
    ],
    mapa: ["Déficit e dívida", [["Resultados", [["Primário: sem juros"], ["Nominal: com juros"], ["Operacional: juro real"]]], ["Medir", [["Abaixo: dívida"], ["Acima: causas"]]], ["Dívida", [["Bruta"], ["Líquida: − ativos"], ["Juro x crescimento"]]], ["Efeitos", [["Tanzi: receita"], ["Patinkin: despesa"], ["Crowding out"]]]]],
    itens: [
      ["C", "nom", "É possível haver superávit primário e déficit nominal no mesmo exercício.", "1) Primário +10. 2) Juros 40. 3) Nominal −30. 4) Basta os juros superarem o superávit.", "Família economiza 100 e deve 300 de juros.", "Dois sinais opostos parecem contradição.", "Sobra no mês, falta no cartão.", "Juro vira o sinal."],
      ["E", "ope", "O resultado operacional exclui todos os juros da dívida.", "1) Quem exclui todos é o <b>primário</b>. 2) Operacional exclui só a <b>correção pela inflação</b>. 3) Mantém juros reais.", "Juros 40, sendo 25 de inflação: conta 15.", "Nomes técnicos parecidos.", "Tira a espuma, fica a cerveja.", "Operacional: juro real."],
      ["C", "din", "Com dívida de 80% do PIB, juro real de 5% e crescimento de 2%, a estabilização da dívida requer superávit primário de cerca de 2,4% do PIB.", "1) 5 − 2 = 3%. 2) 3% × 80 = <b>2,4</b>. 3) Menos que isso: cresce. 4) Forma exata divide por 1,02: 2,35.", "Primário 1%: sobe 1,4 ponto.", "Multiplicar só o juro: 4.", "Esteira anda; você precisa andar igual.", "(j − g) × dívida."],
      ["E", "tan", "O efeito Tanzi descreve a redução do valor real das despesas públicas causada pela inflação.", "1) Tanzi: <b>receita</b>. 2) Despesa: Patinkin. 3) Tanzi piora o déficit; Patinkin melhora.", "Imposto pago com atraso vale menos.", "Mesmo motor, lados opostos.", "Tanzi tira do caixa.", "Tanzi: tributo."],
      ["E", "bl", "A compra de reservas internacionais financiada por títulos eleva a dívida líquida no mesmo valor.", "1) Dívida sobe 100. 2) Ativo (dólar) sobe 100. 3) <b>Líquida</b> igual. 4) <b>Bruta</b> sobe. O custo é a diferença de juros.", "Deve 100, tem 100 em dólar.", "Mais dívida parece pior em tudo.", "Empréstimo guardado no cofre.", "Líquida desconta o cofre."],
      ["C", "linha", "Pelo critério acima da linha, apura-se o resultado fiscal com base nas receitas e despesas, o que permite identificar suas causas.", "1) Tesouro. 2) Mostra imposto e gasto. 3) Abaixo: só a dívida que mudou, pelo Banco Central.", "Sabe se a queda foi do ICMS ou do gasto.", "Trocar os critérios.", "Extrato x saldo.", "Acima vê a causa."]
    ]
  });
})();
