/* Semana 2 (30/12/2026 a 5/1/2027), disciplinas da P1. Texto próprio. Formato em ajuda.js.
   Conferido em 27/12/2026: EC 138/2025 (acumulação de cargos) e ADI 2.135 (regime jurídico). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, lei = H.lei;

  S.novo("TI.pmbok", {
    secoes: [
      ["Projeto, grupos de processos e áreas",
        p("<b>Projeto</b> é um esforço <b>temporário</b> para criar um produto, serviço ou resultado <b>único</b>. <b>Operação</b> é contínua e repetitiva.") + ex("criar o novo sistema de IPVA é projeto. Atender os contribuintes todo dia é operação.") +
        t(["Termo", "Definição", "Exemplo"], [["Programa", "Projetos relacionados, geridos juntos para ganhar mais", "Modernização do fisco: sistema, treinamento e novo portal."], ["Portfólio", "Projetos, programas e operações agrupados pela estratégia, mesmo sem relação entre si", "Tudo em que a secretaria investe no ano."], ["Escritório de projetos (PMO)", "Padroniza e apoia. Pode ser de suporte, controle ou diretivo", "O diretivo gerencia os projetos; o de suporte só dá modelos."]]) +
        p("O <b>PMBOK 6</b> tem <b>5 grupos</b>, <b>10 áreas</b> e <b>49 processos</b>. Grupos não são fases: podem se repetir em cada fase.") +
        t(["Grupo", "Processos", "O que faz", "Exemplo"], [["Iniciação", "2", "Autoriza o projeto", "Termo de abertura e lista de partes interessadas"], ["Planejamento", "24", "Define como será feito", "Cronograma, orçamento, riscos"], ["Execução", "10", "Faz o trabalho", "Equipe programa o sistema"], ["Monitoramento e controle", "12", "Compara e corrige", "Atraso de 5 dias gera ajuste"], ["Encerramento", "1", "Finaliza", "Aceite e lições aprendidas"]]) +
        t(["Área", "Cuida de", "Processo típico"], [["Integração (7)", "Unir tudo. Única presente nos 5 grupos", "Desenvolver o termo de abertura"], ["Escopo (6)", "O que será e o que não será feito", "Criar a EAP"], ["Cronograma (6)", "Prazo", "Sequenciar as atividades"], ["Custos (4)", "Dinheiro", "Determinar o orçamento"], ["Qualidade (3)", "Atender aos requisitos", "Controlar a qualidade"], ["Recursos (6)", "Pessoas e materiais", "Desenvolver a equipe"], ["Comunicações (3)", "Informação certa a quem precisa", "Gerenciar as comunicações"], ["Riscos (7)", "Incertezas, boas e ruins", "Realizar a análise qualitativa"], ["Aquisições (3)", "Comprar de fora", "Conduzir as aquisições"], ["Partes interessadas (4)", "Quem afeta ou é afetado", "Identificar as partes interessadas"]]) +
        dica("<b>termo de abertura</b> é da <b>integração</b>, na iniciação, e dá autoridade ao gerente. <b>Identificar partes interessadas</b> é o outro processo da iniciação. Todos os demais “planejar” ficam no planejamento.") +
        p("Pista pelo verbo: <b>planejar, definir, estimar, criar a EAP</b> = planejamento; <b>gerenciar, conduzir, adquirir, desenvolver, implementar</b> = execução; <b>controlar, monitorar, validar</b> = monitoramento e controle.") + ex("“Validar o escopo” é controle: o cliente aceita a entrega. “Gerenciar a qualidade” é execução. “Controlar a qualidade” é controle.")],
      ["Ferramentas, contas e novas edições",
        p("<b>EAP</b> (estrutura analítica do projeto) divide a <b>entrega</b> em partes menores. O menor nível é o <b>pacote de trabalho</b>. Não mostra datas nem ordem.") + ex("Sistema de IPVA → Cadastro, Cálculo, Portal. Em Portal → tela de consulta (pacote).") +
        p("<b>Linha de base do escopo</b> = especificação do escopo + EAP + dicionário da EAP.") + ex("se pedem um módulo que não está na linha de base, é mudança e precisa de aprovação.") +
        p("<b>Caminho crítico</b> é a sequência <b>mais longa</b>, que define o menor prazo possível. Suas atividades têm folga zero, em geral.") + ex("A (3 dias) → B (5) → D (2) = 10. A (3) → C (4) → D (2) = 9. O crítico é A-B-D. C pode atrasar 1 dia sem mudar o fim.") +
        t(["Encurtar o prazo", "Como", "Risco", "Exemplo"], [["Compressão", "Pôr mais recursos", "Aumenta o custo", "Pagar hora extra"], ["Paralelismo", "Fazer junto o que seria em sequência", "Aumenta o risco de refazer", "Programar antes de fechar o desenho"]]) +
        p("<b>Valor agregado</b> mede prazo e custo com três números: <b>VP</b>, valor planejado; <b>VA</b>, valor agregado, do que foi feito; <b>CR</b>, custo real.") +
        ex("planejado para hoje R$ 100; feito o equivalente a R$ 80; gasto R$ 90. Variação de custo = VA − CR = −10 (acima do orçamento). Variação de prazo = VA − VP = −20 (atrasado). Índice de custo = 80 ÷ 90 = 0,89. Índice de prazo = 80 ÷ 100 = 0,80.") +
        dica("nas quatro contas o <b>VA vem primeiro</b>. Negativo ou menor que 1 é ruim.") +
        t(["Resposta a risco ruim", "Exemplo", "Resposta a risco bom", "Exemplo"], [["Prevenir (eliminar)", "Trocar a tecnologia instável", "Explorar", "Pôr os melhores para garantir o ganho"], ["Transferir", "Contratar seguro", "Compartilhar", "Fazer parceria"], ["Mitigar (reduzir)", "Fazer cópia de segurança", "Melhorar", "Aumentar a chance de terminar antes"], ["Aceitar", "Guardar reserva", "Aceitar", "Aproveitar se vier"]]) +
        p("Também existe <b>escalar</b>: passar o risco a um nível superior, se estiver fora do alcance do projeto.") + ex("mudança de lei que afeta o sistema: leva ao secretário.") +
        p("<b>Estimativas:</b> análoga usa projeto parecido; paramétrica usa conta; três pontos usa otimista, provável e pessimista; ascendente soma as partes.") + ex("três pontos beta: (O + 4M + P) ÷ 6 = (4 + 4 × 6 + 14) ÷ 6 = 7 dias.") +
        p("<b>PMBOK 7</b> (2021) trocou processos por <b>12 princípios</b> e <b>8 domínios de desempenho</b>, com foco em valor. Uma 8ª edição saiu depois. O caderno e o edital de 2020 usam a 6ª: confira a edição pedida no novo edital.") + ex("“49 processos” é pista da 6ª edição; “domínios de desempenho” é pista das seguintes.")]
    ],
    pontos: [
      ["projeto", "O que distingue projeto de operação?", "Projeto é temporário e único; operação é contínua e repetitiva.", "Criar o sistema x atender todo dia."],
      ["portf", "Programa e portfólio são iguais?", "Não. Programa reúne projetos relacionados; portfólio reúne o que serve à estratégia, relacionado ou não.", "Modernização do fisco x todos os investimentos do ano."],
      ["numeros", "Quais os números do PMBOK 6?", "5 grupos, 10 áreas e 49 processos.", "2, 24, 10, 12 e 1 processos por grupo."],
      ["integ", "Qual área aparece nos cinco grupos?", "Integração.", "Vai do termo de abertura ao encerramento."],
      ["inic", "Quais processos formam a iniciação?", "Desenvolver o termo de abertura e identificar as partes interessadas.", "Autorizar o projeto e listar quem é afetado."],
      ["eap", "A EAP mostra prazo?", "Não. Divide as entregas em partes, até o pacote de trabalho.", "Sistema → Portal → tela de consulta."],
      ["critico", "O caminho crítico é o mais curto?", "Não. É o mais longo e define o menor prazo do projeto.", "10 dias contra 9: o de 10 é crítico."],
      ["comprim", "Compressão e paralelismo são iguais?", "Não. Compressão usa mais recursos e custa mais; paralelismo faz junto e arrisca mais.", "Hora extra x programar antes de fechar o desenho."],
      ["va", "Como ler o valor agregado?", "VA − CR é custo e VA − VP é prazo. Negativo é ruim.", "80 − 90 = −10; 80 − 100 = −20."],
      ["risco", "Seguro é qual resposta ao risco?", "Transferir.", "O prejuízo passa à seguradora."],
      ["ed7", "O que mudou no PMBOK 7?", "Passou a 12 princípios e 8 domínios, no lugar dos processos como base.", "“Domínio de desempenho” não é da 6ª."]],
    mapa: ["PMBOK", [
      ["Conceitos", [["Projeto: temporário e único"], ["Programa: relacionados"], ["Portfólio: estratégia"]]],
      ["Grupos (5)", [["Iniciação: 2"], ["Planejamento: 24"], ["Execução: 10"], ["Controle: 12"], ["Encerramento: 1"]]],
      ["Áreas (10)", [["Integração: nos 5 grupos"], ["Escopo, cronograma, custos"], ["Qualidade, recursos, comunicações"], ["Riscos, aquisições, partes"]]],
      ["Ferramentas", [["EAP: entregas"], ["Caminho crítico: o mais longo"], ["VA − CR; VA − VP"], ["Riscos: prevenir, transferir, mitigar, aceitar"]]],
      ["7ª edição", [["12 princípios"], ["8 domínios"]]]]]
  });

  S.novo("CPU.desp", {
    secoes: [["Despesa orçamentária: as quatro classificações",
      p("<b>Despesa orçamentária</b> depende de autorização na lei do orçamento. <b>Extraorçamentária</b> é a saída que não depende, porque devolve dinheiro de terceiro ou paga restos de outro ano.") + ex("pagar salário é orçamentária. Devolver a caução é extraorçamentária. Pagar em 2027 uma despesa empenhada em 2026 (restos a pagar) é saída extraorçamentária.") +
      t(["Classificação", "Pergunta", "Exemplo"], [["Institucional", "<b>Quem</b> gasta?", "Órgão: Secretaria de Saúde. Unidade: Hospital Regional."], ["Funcional", "Em que <b>área</b>?", "Função 10, Saúde. Subfunção 302, Assistência Hospitalar."], ["Programática", "<b>Para quê</b>?", "Programa “Saúde em Ação” → ação “Reforma de hospitais”."], ["Por natureza", "<b>O que</b> se compra e com que efeito?", "Código 4.4.90.51: obra."]]) +
      p("<b>Função</b> é a maior área de atuação; <b>subfunção</b>, uma parte. A subfunção pode ser combinada com função diferente da sua (matricialidade).") + ex("treinar médicos no hospital militar: função Defesa com subfunção de formação de recursos humanos.") +
      p("<b>Encargos especiais</b> (função 28) reúne gasto que não gera produto do governo.") + ex("pagamento de juros da dívida e de sentenças judiciais.") +
      t(["Tipo de ação", "O que é", "Exemplo"], [["Projeto", "Tem fim e aumenta ou melhora a ação do governo", "Construir uma escola."], ["Atividade", "Contínua, mantém o que existe", "Pagar professores e luz da escola."], ["Operação especial", "Não gera bem nem serviço direto", "Pagar juros da dívida."]]) +
      p("<b>Natureza da despesa</b> tem o formato <b>c.g.mm.ee.dd</b>: categoria, grupo, modalidade, elemento e desdobramento facultativo.") +
      ex("<b>3.3.90.30</b>: 3 = corrente; 3 = outras despesas correntes; 90 = aplicação direta; 30 = material de consumo. É a compra de papel pelo próprio órgão.") +
      t(["Categoria", "Grupos", "Exemplo"], [["3 — Corrente", "1 Pessoal e encargos; 2 Juros e encargos da dívida; 3 Outras despesas correntes", "Salário; juros; papel, luz, diária"], ["4 — Capital", "4 Investimentos; 5 Inversões financeiras; 6 Amortização da dívida", "Obra e equipamento; compra de prédio pronto; pagar o principal"]]) +
      dica("<b>construir</b> prédio é investimento, porque aumenta o PIB. <b>Comprar prédio já em uso</b> é inversão financeira, porque só troca de dono. E <b>juros</b> são correntes; <b>principal</b> é de capital.") +
      t(["Modalidade", "Quem aplica", "Exemplo"], [["90", "O próprio órgão", "Secretaria compra o remédio."], ["91", "Operação entre órgãos do mesmo orçamento", "Secretaria paga a imprensa oficial do próprio DF."], ["30, 40, 50…", "Transferência a estado, município ou entidade privada sem fins lucrativos", "Verba para uma associação cuidar de idosos (50)."]]) +
      t(["Elemento", "Exemplo"], [["11 Vencimentos", "Salário do servidor"], ["30 Material de consumo", "Papel, gasolina"], ["36 Serviços de pessoa física", "Palestrante autônomo"], ["39 Serviços de pessoa jurídica", "Empresa de limpeza"], ["51 Obras e instalações", "Construção da escola"], ["52 Equipamento e material permanente", "Computador, carteira"], ["61 Aquisição de imóveis", "Compra de terreno"], ["92 Despesas de exercícios anteriores", "Conta de 2025 reconhecida em 2027"]]) +
      p("<b>Consumo ou permanente?</b> É de consumo se durar até dois anos, for frágil, perecível, incorporável a outro bem ou destinado a transformação. Basta <b>um</b> desses critérios.") + ex("pen drive e caneta: consumo. Mesa: permanente. Peça trocada no ar-condicionado: consumo, pois se incorpora.") +
      p("<b>Efetiva</b> é a despesa que reduz o patrimônio líquido. <b>Não efetiva</b> só troca elementos.") + ex("salário reduz o PL: efetiva. Comprar computador: sai caixa e entra bem, não efetiva. Compra de material para o almoxarifado é corrente e não efetiva, pois o PL só cai quando o material é usado.") +
      dica("em regra, corrente é efetiva e de capital é não efetiva. Exceções: material para estoque (corrente não efetiva) e auxílio de capital a outra entidade (capital efetiva).") +
      p("<b>Lei 4.320/1964 e portaria têm nomes diferentes.</b> Na lei, a despesa corrente se divide em <b>custeio</b> e <b>transferências correntes</b>; a de capital, em investimentos, inversões e <b>transferências de capital</b> (que incluem a amortização).") + ex("pagar aposentado: transferência corrente na lei; pessoal e encargos na portaria.")]],
    pontos: [
      ["quatro", "Quais as quatro classificações da despesa?", "Institucional (quem), funcional (área), programática (para quê) e por natureza (o quê).", "Secretaria de Saúde; função Saúde; programa; obra."],
      ["codigo", "O que significa 3.3.90.30?", "Corrente, outras despesas correntes, aplicação direta, material de consumo.", "O órgão compra papel."],
      ["grupos", "Quais os grupos de natureza?", "1 Pessoal, 2 Juros, 3 Outras correntes, 4 Investimentos, 5 Inversões, 6 Amortização.", "Juros são grupo 2 e o principal é grupo 6."],
      ["inversao", "Comprar prédio pronto é investimento?", "Não, é inversão financeira. Construir é investimento.", "Prédio já em uso só troca de dono."],
      ["acao", "Qual a diferença entre projeto e atividade?", "Projeto tem fim e amplia; atividade é contínua e mantém.", "Construir a escola x pagar a luz dela."],
      ["encargos", "Onde ficam os juros da dívida na classificação funcional?", "Na função 28, Encargos Especiais.", "Não geram produto do governo."],
      ["consumo", "Quando o material é de consumo?", "Quando atende a pelo menos um critério: durar até dois anos, ser frágil, perecível, incorporável ou transformável.", "Pen drive é consumo; mesa é permanente."],
      ["efetiva", "Compra de computador é despesa efetiva?", "Não. Sai caixa e entra um bem; o PL não muda.", "Salário, ao contrário, reduz o PL."],
      ["extra", "Devolver caução é despesa orçamentária?", "Não. É extraorçamentária, pois o dinheiro era de terceiro.", "Licitante recebe de volta R$ 50 mil."]],
    mapa: ["Despesa orçamentária", [
      ["Classificações", [["Institucional: quem"], ["Funcional: área"], ["Programática: para quê"], ["Natureza: o quê"]]],
      ["Natureza", [["3 Corrente", [["1 Pessoal"], ["2 Juros"], ["3 Outras"]]], ["4 Capital", [["4 Investimentos"], ["5 Inversões"], ["6 Amortização"]]], ["90: direta"], ["Elemento: 30, 39, 51, 52"]]],
      ["Ações", [["Projeto: tem fim"], ["Atividade: contínua"], ["Operação especial: sem produto"]]],
      ["Patrimônio", [["Efetiva: reduz PL"], ["Não efetiva: troca"], ["Estoque: corrente não efetiva"]]]]]
  });

  S.novo("MAT.arg", {
    secoes: [["Lógica de argumentação",
      p("<b>Argumento</b> é um conjunto de <b>premissas</b> (o que se afirma) e uma <b>conclusão</b>. É <b>válido</b> quando não há como as premissas serem todas verdadeiras e a conclusão falsa.") + ex("“Todo gato voa. Mimi é gato. Logo, Mimi voa.” É válido, apesar de a primeira frase ser falsa. Se as premissas <b>fossem</b> verdadeiras, a conclusão seria obrigatória.") +
      dica("validade é a <b>forma</b>; verdade é o <b>conteúdo</b>. Argumento é válido ou inválido, nunca verdadeiro. Conclusão verdadeira não prova que o argumento é válido.") +
      t(["Forma válida", "Esquema", "Exemplo"], [["Afirmar o antecedente", "P → Q; P; logo Q", "Se chove, molha. Choveu. Logo, molhou."], ["Negar o consequente", "P → Q; ¬Q; logo ¬P", "Se chove, molha. Não molhou. Logo, não choveu."], ["Encadear", "P → Q; Q → R; logo P → R", "Estuda → acerta; acerta → passa; logo, estuda → passa."], ["Eliminar opção", "P ∨ Q; ¬P; logo Q", "Foi Ana ou Beto. Não foi Ana. Foi Beto."]]) +
      t(["Forma <b>inválida</b>", "Esquema", "Por que falha"], [["Afirmar o consequente", "P → Q; Q; logo P", "Molhou, mas pode ter sido a mangueira."], ["Negar o antecedente", "P → Q; ¬P; logo ¬Q", "Não choveu, mas a mangueira pode ter molhado."]]) +
      p("<b>Método 1, premissas verdadeiras:</b> suponha todas verdadeiras e siga. Comece pela premissa <b>simples</b> ou pelo <b>e</b>, que dão valor certo.") +
      ex("P1: A → B. P2: B → ¬C. P3: C. Passo 1: C é V. Passo 2: ¬C é F, então B tem de ser F (senão P2 seria V → F). Passo 3: B é F, então A tem de ser F. Conclusão válida: <b>¬A</b>.") +
      p("<b>Método 2, conclusão falsa:</b> use quando não há premissa simples e a conclusão é condicional ou “ou”. Suponha a conclusão falsa e tente deixar as premissas verdadeiras. Se <b>conseguir</b>, é inválido. Se der contradição, é válido.") +
      ex("premissas A → B e B → C; conclusão A → C. Conclusão falsa exige A = V e C = F. De A → B, B = V. Mas B → C ficaria V → F, falsa. Não foi possível: o argumento é <b>válido</b>.") +
      p("<b>Método 3, conjuntos:</b> para “todo”, “algum” e “nenhum”, desenhe círculos.") +
      t(["Frase", "Desenho", "O que se pode concluir"], [["Todo A é B", "A dentro de B", "Algum B é A, se A tiver alguém. <b>Não</b> que todo B é A."], ["Algum A é B", "Círculos que se cruzam", "Algum B é A. Não que algum A não é B."], ["Nenhum A é B", "Círculos separados", "Nenhum B é A."]]) +
      ex("“Todo auditor é servidor. Algum servidor é músico. Logo, algum auditor é músico.” Inválido: o músico pode ser um servidor que não é auditor.") +
      ex("“Todo auditor é servidor. Nenhum servidor é menor. Logo, nenhum auditor é menor.” Válido: auditor está dentro de servidor, e servidor está separado de menor.") +
      p("<b>Dedução x indução:</b> na dedutiva, a conclusão é obrigatória; na indutiva, é provável.") + ex("dedução: todo número par é divisível por 2; 8 é par; logo, 8 é divisível por 2. Indução: os 50 cisnes que vi são brancos; logo, todos são.") +
      dica("se as premissas se contradizem, qualquer conclusão torna o argumento válido, pois nunca ocorre premissas todas verdadeiras com conclusão falsa.")]],
    pontos: [
      ["valido", "Argumento válido precisa ter premissas verdadeiras?", "Não. Basta que a conclusão seja obrigatória se elas forem verdadeiras.", "Todo gato voa; Mimi é gato; Mimi voa: válido."],
      ["tollens", "De P → Q e ¬Q, o que se conclui?", "¬P.", "Se chove, molha. Não molhou: não choveu."],
      ["consq", "De P → Q e Q, conclui-se P?", "Não. É a falácia de afirmar o consequente.", "Molhou por causa da mangueira."],
      ["antec", "De P → Q e ¬P, conclui-se ¬Q?", "Não. É a falácia de negar o antecedente.", "Sem chuva, a mangueira ainda pode molhar."],
      ["disj", "De P ∨ Q e ¬P, o que se conclui?", "Q.", "Ana ou Beto; não foi Ana: foi Beto."],
      ["todo", "“Todo A é B” permite dizer “todo B é A”?", "Não.", "Todo auditor é servidor, mas nem todo servidor é auditor."],
      ["algum", "“Todo A é B” e “algum B é C” provam “algum A é C”?", "Não. O C pode estar na parte de B fora de A.", "O servidor músico pode não ser auditor."],
      ["metodo", "Por onde começar a resolver?", "Pela premissa simples ou pelo e, supondo todas as premissas verdadeiras.", "C é V, então B é F, então A é F."]],
    mapa: ["Argumentação", [
      ["Validade", [["Forma, não conteúdo"], ["Inválido: premissas V e conclusão F"]]],
      ["Válidas", [["P → Q, P: Q"], ["P → Q, ¬Q: ¬P"], ["Encadeamento"], ["P ou Q, ¬P: Q"]]],
      ["Falácias", [["Afirmar o consequente"], ["Negar o antecedente"]]],
      ["Métodos", [["Premissas verdadeiras"], ["Conclusão falsa"], ["Conjuntos: todo, algum, nenhum"]]]]]
  });

  S.novo("DC.art5", {
    secoes: [
      ["Direitos e deveres individuais mais cobrados",
        p("<b>Quem é protegido:</b> brasileiros, estrangeiros residentes e, segundo o STF, também estrangeiros de passagem e pessoas jurídicas, no que couber.") + ex("turista preso ilegalmente pode usar habeas corpus. Uma empresa tem direito ao sigilo de seus dados.") +
        p("<b>Aplicação imediata</b> (§ 1º) não quer dizer que toda norma seja completa. O rol é <b>aberto</b> (§ 2º). Tratado de direitos humanos aprovado em dois turnos, por 3/5, nas duas Casas, vale como <b>emenda</b> (§ 3º); sem esse rito, fica acima da lei e abaixo da Constituição.") + ex("a Convenção sobre Pessoas com Deficiência vale como emenda. O Pacto de São José é supralegal, e por ele não há mais prisão de depositário infiel (Súmula Vinculante 25).") +
        t(["Eficácia da norma", "O que é", "Exemplo"], [["Plena", "Produz tudo desde logo e não pode ser reduzida", "Remédios constitucionais."], ["Contida", "Produz tudo, mas a lei pode restringir", "Livre exercício de profissão (XIII): lei exige o exame da OAB."], ["Limitada", "Depende de lei para efeito completo", "Defesa do consumidor na forma da lei (XXXII)."]]) +
        p("<b>Casa inviolável</b> (XI): entrar sem consentimento só em flagrante, desastre ou para prestar socorro, a <b>qualquer hora</b>; ou por <b>ordem judicial, durante o dia</b>.") + ex("mandado às 22h: não pode entrar. Incêndio às 22h: pode. Casa inclui quarto de hotel ocupado e escritório fechado ao público. O fiscal tributário também precisa de ordem judicial se o dono recusar.") +
        p("<b>Sigilo das comunicações</b> (XII): a interceptação <b>telefônica</b> exige ordem <b>judicial</b>, lei e fim de investigação <b>criminal</b> ou processo penal.") + ex("não se pode grampear telefone em um processo disciplinar. Mas a prova colhida no processo penal pode ser emprestada a ele.") +
        p("<b>Sigilo bancário e fisco:</b> a Receita pode receber dados dos bancos sem ordem judicial, na forma da LC 105/2001, porque há transferência do sigilo, não quebra (STF, Tema 225).") + ex("o fisco compara a renda declarada de R$ 30 mil com depósitos de R$ 900 mil.") +
        p("<b>Pensamento</b> (IV e V): livre, mas o <b>anonimato</b> é proibido. Direito de resposta proporcional, além de indenização.") + ex("denúncia anônima não basta para abrir processo, mas permite averiguação inicial.") +
        t(["Direito", "Regra", "Exemplo"], [["Reunião (XVI)", "Pacífica, sem armas, em local público, sem autorização, com prévio <b>aviso</b>", "Ato na Esplanada: avisa, não pede licença. Não pode frustrar outro já marcado."], ["Associação (XVII a XXI)", "Livre para fins lícitos; proibida a paramilitar. Suspender atividades: decisão judicial. Dissolver: trânsito em julgado", "Juiz suspende por liminar; para fechar de vez, só com decisão final."], ["Propriedade (XXII a XXVI)", "Função social. Desapropriação com indenização justa, prévia e em dinheiro, com exceções. Requisição em perigo: indenização <b>depois</b>, se houver dano", "Bombeiros usam a piscina do vizinho para apagar o fogo."], ["Pequena propriedade rural", "Trabalhada pela família, não é penhorada por dívida da própria atividade", "Sítio da família e empréstimo para plantar."], ["Informação (XXXIII e XXXIV)", "Petição e certidão são <b>gratuitas</b>, sem taxa", "Pedir certidão para defender direito."], ["Acesso à justiça (XXXV)", "Não é preciso esgotar a via administrativa, em regra", "Exceções: justiça desportiva e reclamação por violar súmula vinculante."]]) +
        dica("associação: <b>suspender</b> aceita liminar; <b>dissolver</b> exige trânsito em julgado. E a associação precisa de <b>autorização</b> expressa para representar filiados em ação comum, mas não no mandado de segurança coletivo.")],
      ["Direitos penais e remédios constitucionais",
        t(["Crime (XLII a XLIV)", "Inafiançável", "Imprescritível", "Sem graça ou anistia"], [["Racismo", "Sim", "Sim", "—"], ["Ação de grupos armados contra a ordem constitucional", "Sim", "Sim", "—"], ["Tortura, tráfico, terrorismo e hediondos", "Sim", "Não", "Sim"]]) + ex("injúria racial é tratada como racismo: não prescreve. O tráfico prescreve.") +
        dica("todos são inafiançáveis. <b>Imprescritíveis</b> são só <b>R</b>acismo e <b>A</b>ção armada (RA).") +
        p("<b>Pena não passa da pessoa</b> (XLV), mas a obrigação de reparar e o perdimento de bens alcançam os sucessores até o valor da herança.") + ex("o condenado deixou R$ 50 mil e um dano de R$ 80 mil: os filhos respondem até R$ 50 mil.") +
        p("<b>Penas proibidas</b> (XLVII): morte, salvo guerra declarada; perpétua; trabalhos forçados; banimento; cruéis.") + ex("condenação a 40 anos é permitida; perpétua, não.") +
        p("<b>Extradição</b> (LI): brasileiro <b>nato</b>, nunca. <b>Naturalizado</b>, por crime comum anterior à naturalização ou por tráfico, a qualquer tempo. Estrangeiro não é extraditado por crime político ou de opinião.") + ex("naturalizado em 2020 que cometeu roubo em 2018 no exterior: pode. Roubo em 2022: não. Tráfico em 2022: pode.") +
        p("<b>Presunção de inocência</b> (LVII): culpa só com trânsito em julgado. <b>Prova ilícita</b> (LVI) não é aceita, nem a que deriva dela, salvo fonte independente.") + ex("grampo sem ordem revela um endereço; a droga achada ali também cai.") +
        p("<b>Prisão</b> (LXI): só em flagrante ou por ordem escrita de juiz, salvo transgressão ou crime militar. <b>Prisão civil</b> por dívida (LXVII) só do devedor voluntário de pensão alimentícia.") + ex("não se prende quem não paga o cartão de crédito.") +
        t(["Remédio", "Protege", "Custo e autor", "Exemplo"], [["Habeas corpus", "Ir e vir", "Gratuito; qualquer pessoa, sem advogado", "Preso sem ordem judicial."], ["Habeas data", "Conhecer ou corrigir dado <b>da própria pessoa</b> em banco público", "Gratuito, com advogado; exige recusa anterior", "O fisco se nega a mostrar meus registros (Tema 582)."], ["Mandado de segurança", "Direito líquido e certo, não coberto pelos dois anteriores", "Pago; prazo de 120 dias; prova documental", "Candidato eliminado contra o edital."], ["Mandado de segurança coletivo", "Direito do grupo", "Partido com representante no Congresso, sindicato, entidade ou associação com <b>1 ano</b>", "Sindicato de auditores."], ["Mandado de injunção", "Falta de norma que impede direito constitucional", "Pago; quem é prejudicado", "Greve de servidor sem lei."], ["Ação popular", "Patrimônio público, moralidade, meio ambiente", "Só <b>cidadão</b> (eleitor); grátis, salvo má-fé", "Eleitor contra obra superfaturada."]]) +
        dica("certidão negada → mandado de segurança, <b>não</b> habeas data. Empresa e Ministério Público não propõem ação popular. O sindicato não precisa de 1 ano; a exigência é da associação.") +
        p("<b>Gratuidade:</b> habeas corpus e habeas data para todos; registro de nascimento e certidão de óbito para os reconhecidamente pobres, pela Constituição.") +
        p("<b>Dados pessoais</b> (LXXIX, EC 115/2022): a proteção, inclusive nos meios digitais, é direito fundamental. <b>Duração razoável</b> do processo (LXXVIII) vale na justiça e na administração.") + ex("processo administrativo parado há seis anos viola a duração razoável.")]
    ],
    pontos: [
      ["casa", "Quando se entra na casa à noite sem consentimento?", "Flagrante, desastre ou socorro. Ordem judicial só durante o dia.", "Mandado às 22h: não. Incêndio às 22h: sim."],
      ["grampo", "Interceptação telefônica serve para processo disciplinar?", "Não. Só investigação criminal ou processo penal. A prova pode ser emprestada depois.", "Grampo autorizado no caso criminal usado no disciplinar."],
      ["reuniao", "Reunião em praça precisa de autorização?", "Não. Só de aviso prévio, e deve ser pacífica e sem armas.", "Aviso ao órgão para o ato na Esplanada."],
      ["assoc", "O que se exige para dissolver associação?", "Decisão judicial com trânsito em julgado. Para suspender, basta decisão judicial.", "Liminar suspende, mas não dissolve."],
      ["impresc", "Quais crimes são imprescritíveis?", "Racismo e ação de grupos armados contra a ordem constitucional.", "Tráfico é inafiançável, mas prescreve."],
      ["extrad", "Brasileiro naturalizado pode ser extraditado?", "Sim, por crime comum anterior à naturalização ou por tráfico, a qualquer tempo. O nato, nunca.", "Tráfico depois de naturalizado: pode."],
      ["hd", "Certidão negada se resolve com habeas data?", "Não, com mandado de segurança. Habeas data é para informação da própria pessoa em banco de dados.", "Fisco se recusa a mostrar meu cadastro: habeas data."],
      ["ms", "Qual o prazo do mandado de segurança?", "120 dias, com prova documental já pronta.", "Eliminado em 1º/3: até 29/6."],
      ["apop", "Quem propõe ação popular?", "Só o cidadão, isto é, o eleitor.", "Empresa e Ministério Público não podem."],
      ["tratado", "Que tratado vale como emenda?", "O de direitos humanos aprovado nas duas Casas, em dois turnos, por 3/5.", "Convenção das Pessoas com Deficiência."],
      ["eficacia", "O livre exercício de profissão é norma de que eficácia?", "Contida: vale desde logo, mas a lei pode exigir qualificação.", "Exame da OAB."],
      ["bancario", "O fisco pode receber dados bancários sem juiz?", "Sim, na forma da LC 105/2001 (Tema 225 do STF).", "Depósitos comparados à renda declarada."]],
    mapa: ["Art. 5º", [
      ["Liberdades", [["Casa: ordem judicial só de dia"], ["Telefone: juiz e fim penal"], ["Reunião: aviso, sem licença"], ["Associação: dissolver só no fim"]]],
      ["Propriedade", [["Função social"], ["Requisição: indeniza depois"]]],
      ["Penal", [["Imprescritível: racismo e grupo armado"], ["Nato não se extradita"], ["Prisão civil: só pensão"]]],
      ["Remédios", [["Habeas corpus: ir e vir"], ["Habeas data: dado próprio"], ["Mandado de segurança: 120 dias"], ["Injunção: falta norma"], ["Popular: cidadão"]]],
      ["Parágrafos", [["Aplicação imediata"], ["Rol aberto"], ["Tratado por 3/5 em 2 turnos: emenda"]]]]]
  });

  S.novo("AP.art37", {
    secoes: [
      ["Princípios, ingresso, acumulação e teto",
        t(["Princípio (LIMPE)", "Ideia", "Exemplo"], [["Legalidade", "O agente só faz o que a lei permite", "Sem lei, o fiscal não multa."], ["Impessoalidade", "Sem favor nem promoção pessoal", "Placa de obra não leva o nome nem o símbolo do governador."], ["Moralidade", "Honestidade além da letra da lei", "Nomear a esposa para cargo de confiança fere a Súmula Vinculante 13."], ["Publicidade", "Transparência, salvo sigilo legal", "Salário do servidor publicado na internet."], ["Eficiência", "Bom resultado com bom uso do recurso (EC 19/1998)", "Atendimento digital no lugar de fila."]]) +
        dica("a Súmula Vinculante 13 atinge parente até o <b>3º grau</b> em cargo em comissão ou função. Cargo <b>político</b>, como secretário, em regra fica fora, salvo falta clara de qualificação ou fraude.") +
        p("<b>Acesso a cargos</b> (I e II): brasileiros que cumpram a lei e estrangeiros, na forma da lei. Exige <b>concurso</b> de provas ou de provas e títulos, salvo cargo em <b>comissão</b>.") + ex("concurso só de títulos não existe. Psicotécnico só vale se previsto em lei (Súmula Vinculante 44).") +
        p("<b>Validade do concurso</b> (III): <b>até</b> 2 anos, prorrogável <b>uma vez por igual período</b>.") + ex("edital com 1 ano só pode prorrogar por mais 1. Não pode por 2.") +
        p("<b>Direito à nomeação:</b> aprovado dentro das vagas tem direito, durante a validade. Fora das vagas, tem expectativa, salvo se for preterido.") + ex("265 vagas e você em 200º: deve ser nomeado. Em 300º: só se abrirem vagas e o órgão passar outro na frente, por exemplo.") +
        t(["Forma", "Quem pode ocupar", "Exemplo"], [["Função de confiança", "Só servidor <b>efetivo</b>", "Auditor que chefia o setor."], ["Cargo em comissão", "Qualquer pessoa, com mínimo de servidores de carreira fixado em lei", "Assessor de fora do quadro."]]) + p("As duas só servem para <b>direção, chefia e assessoramento</b>.") + ex("cargo em comissão de motorista é inconstitucional.") +
        p("<b>Contrato temporário</b> (IX): por lei, para necessidade temporária de excepcional interesse público.") + ex("agentes de saúde contratados por seis meses em surto de dengue.") +
        p("<b>Acumulação de cargos</b> (XVI) é proibida, salvo com <b>horários compatíveis</b> e nestes casos:") +
        t(["Pode acumular", "Exemplo"], [["Dois cargos de professor", "Escola do DF de manhã e universidade à noite."], ["Um de professor com outro de <b>qualquer natureza</b> (EC 138/2025)", "Auditor fiscal e professor."], ["Dois de profissional de saúde, com profissão regulamentada", "Enfermeira em dois hospitais."]]) +
        dica("antes da EC 138, de dezembro de 2025, o segundo cargo do professor tinha de ser técnico ou científico. Questão antiga usa essa regra; a atual, não. A proibição alcança empregos e funções em autarquias, fundações, estatais e subsidiárias.") +
        p("<b>Teto</b> (XI): ninguém recebe mais que ministro do STF. Nos estados e no DF: governador no Executivo, deputado no Legislativo e desembargador no Judiciário, este limitado a 90,25% do ministro. O ente pode, por emenda à constituição estadual ou à Lei Orgânica, adotar o teto do desembargador para todos, menos deputados e vereadores.") + ex("teto local de R$ 41 mil e salário de R$ 45 mil: desconta R$ 4 mil. Verba de <b>indenização</b> prevista em lei, como diária, não entra.") +
        p("Em acumulação permitida, o teto se aplica a <b>cada cargo</b>, não à soma (STF, Temas 377 e 384).") + ex("médico com R$ 30 mil em cada hospital recebe R$ 60 mil.") +
        p("<b>Outras regras de remuneração:</b> só lei específica fixa ou altera (X), com revisão geral anual; é vedado vincular uma remuneração a outra (XIII); acréscimo não serve de base para outro (XIV).") + ex("lei que diz “o auditor ganha 80% do juiz” é inconstitucional.")],
      ["Greve, responsabilidade, mandato, estabilidade e aposentadoria",
        p("<b>Greve e sindicato</b> (VI e VII): o servidor civil pode. Falta lei própria, então se aplica a da iniciativa privada, por decisão do STF. Militares e policiais não podem fazer greve. Os dias parados são descontados, salvo se a greve veio de ato ilícito do poder público.") + ex("salário atrasado causou a greve: sem desconto.") +
        p("<b>Entidades</b> (XIX e XX): lei específica <b>cria</b> autarquia e <b>autoriza</b> empresa pública, sociedade de economia mista e fundação. Subsidiária precisa de autorização legislativa, que pode ser genérica.") + ex("a lei cria uma autarquia no ato. Já a empresa pública só nasce com o registro.") +
        p("<b>Responsabilidade civil</b> (§ 6º): objetiva, sem precisar provar culpa, para pessoas de direito público e privadas que prestam <b>serviço público</b>. O agente responde só em ação de regresso, com dolo ou culpa. A vítima processa o <b>Estado</b>, não o agente (Tema 940).") + ex("ambulância do DF bate no carro de Lia. Ela prova o fato, o dano e o nexo. O DF paga e, se o motorista estava bêbado, cobra dele.") +
        dica("estatal que explora atividade <b>econômica</b> não segue o § 6º. Concessionária de ônibus segue, mesmo se a vítima não era passageira.") +
        t(["Servidor eleito (art. 38)", "O que faz", "Exemplo"], [["Federal, estadual ou distrital", "Afasta-se e recebe pelo mandato", "Auditor eleito deputado distrital."], ["Prefeito", "Afasta-se e <b>escolhe</b> a remuneração", "Escolhe o salário de auditor, maior."], ["Vereador", "Com horário compatível, acumula os dois; sem, vale a regra do prefeito", "Sessão à noite e trabalho de dia: recebe os dois."]]) + p("O tempo conta para tudo, menos <b>promoção por merecimento</b>.") +
        p("<b>Regime jurídico</b> (art. 39): em 2024 o STF validou o fim da obrigação de regime único (ADI 2.135). O ente pode contratar por estatuto ou pela CLT, por lei. A decisão vale daí em diante e não muda o regime de quem já era servidor.") + ex("o DF pode criar carreira nova pela CLT, mas o auditor estatutário continua estatutário.") +
        p("<b>Estabilidade</b> (art. 41): <b>3 anos</b> de efetivo exercício, cargo efetivo por concurso e avaliação especial de desempenho. O estável perde o cargo por sentença transitada em julgado, processo administrativo com ampla defesa, avaliação periódica (lei complementar) e excesso de gasto com pessoal (art. 169).") + ex("em comissão não há estabilidade. Quem é demitido e ganha na justiça volta por <b>reintegração</b>.") +
        t(["Retorno ou mudança", "O que é", "Exemplo"], [["Reintegração", "Anulada a demissão, volta com tudo que perdeu", "Pedro volta. Quem estava na vaga é reconduzido, aproveitado ou fica em disponibilidade."], ["Disponibilidade", "Cargo extinto: fica em casa com salário <b>proporcional</b> ao tempo", "Cargo de datilógrafo extinto."], ["Readaptação", "Limitação de saúde: cargo compatível, mantido o salário de origem", "Motorista que perdeu a visão de um olho."]]) +
        p("<b>Aposentadoria</b> (art. 40): regime próprio, contributivo e solidário. Compulsória aos <b>75</b> anos, proporcional ao tempo. Voluntária na União: 62 anos (mulher) e 65 (homem); estados e DF fixam a idade por emenda. Cargo só em comissão vai para o <b>regime geral</b> (INSS).") + ex("assessor comissionado contribui para o INSS, não para o regime próprio.") +
        p("<b>Improbidade</b> (§ 4º): suspensão dos direitos políticos, perda da função, indisponibilidade dos bens e ressarcimento, sem prejuízo da ação penal.") + ex("a Constituição fala em <b>suspensão</b>, não em cassação, dos direitos políticos.") +
        p("<b>Administrações tributárias</b> (XXII): atividade <b>essencial</b> ao Estado, com carreira específica, recursos prioritários e atuação integrada entre os entes. O fisco tem precedência sobre os outros setores, dentro de sua área (XVIII).") + ex("Receita Federal e fisco do DF trocam cadastros, na forma da lei ou convênio.")]
    ],
    pontos: [
      ["limpe", "Quais os princípios expressos do art. 37?", "Legalidade, impessoalidade, moralidade, publicidade e eficiência.", "Eficiência veio com a EC 19/1998."],
      ["valid", "Concurso de 1 ano pode ser prorrogado por 2?", "Não. A prorrogação é uma só, por igual período.", "1 ano + 1 ano."],
      ["conf", "Quem pode exercer função de confiança?", "Só servidor efetivo. Cargo em comissão aceita gente de fora.", "Auditor que chefia o setor."],
      ["acum", "Professor pode acumular com qual cargo?", "Com outro de professor ou com um de qualquer natureza (EC 138/2025), se os horários forem compatíveis.", "Auditor fiscal e professor."],
      ["teto", "Na acumulação permitida, o teto vale para a soma?", "Não. Vale para cada cargo (Temas 377 e 384).", "30 mil + 30 mil = 60 mil."],
      ["respciv", "A vítima pode processar direto o agente?", "Não. Processa o Estado, que cobra do agente em regresso, com dolo ou culpa (Tema 940).", "Batida de ambulância: ação contra o DF."],
      ["mandato", "Servidor eleito prefeito recebe os dois salários?", "Não. Afasta-se e escolhe um. O vereador pode receber os dois se os horários permitirem.", "Vereador com sessão à noite."],
      ["rju", "O regime jurídico único ainda é obrigatório?", "Não. O STF validou em 2024 o fim da exigência, sem mudar os servidores atuais.", "Nova carreira pode ser pela CLT."],
      ["estab", "Quando vem a estabilidade?", "Após 3 anos de efetivo exercício em cargo efetivo, com avaliação.", "Comissionado não adquire."],
      ["dispon", "Na disponibilidade, o salário é integral?", "Não. É proporcional ao tempo de serviço.", "Cargo extinto com 10 anos de serviço."],
      ["cria", "A lei cria empresa pública?", "Não, só autoriza. Cria diretamente a autarquia.", "Empresa nasce com o registro."],
      ["compuls", "Com que idade é a aposentadoria compulsória?", "75 anos, com proventos proporcionais.", "Servidor que faz 75 anos sai mesmo sem querer."]],
    mapa: ["Administração na Constituição", [
      ["Princípios", [["LIMPE"], ["Nepotismo: até 3º grau"]]],
      ["Ingresso", [["Concurso: até 2 + igual"], ["Comissão: livre"], ["Confiança: só efetivo"]]],
      ["Acumulação", [["2 professor"], ["Professor + qualquer (EC 138)"], ["2 saúde"], ["Teto por cargo"]]],
      ["Responsabilidade", [["Estado: objetiva"], ["Agente: regresso, dolo ou culpa"]]],
      ["Servidor", [["Estabilidade: 3 anos"], ["Reintegração: volta com tudo"], ["Disponibilidade: proporcional"], ["Compulsória: 75"]]],
      ["Mandato", [["Prefeito: escolhe"], ["Vereador: pode os dois"]]]]]
  });

  S.novo("ECO.pol", {
    secoes: [["Políticas fiscal, monetária e cambial",
      t(["Política", "Quem usa", "Expansiva (estimula)", "Contracionista (freia)"], [["Fiscal", "Governo", "Gasta mais ou cobra menos imposto", "Gasta menos ou cobra mais"], ["Monetária", "Banco Central", "Mais moeda, juros menores", "Menos moeda, juros maiores"], ["Cambial", "Banco Central", "Real desvalorizado ajuda exportar", "Real valorizado barateia importar e segura preços"]]) +
      p("<b>Multiplicador do gasto:</b> R$ 1 gasto pelo governo vira renda de alguém, que gasta uma parte, e assim por diante. k = 1 ÷ (1 − c), sendo c a propensão marginal a consumir. Com imposto proporcional: k = 1 ÷ [1 − c(1 − t)].") +
      ex("c = 0,8: k = 1 ÷ 0,2 = 5. Gasto de 100 gera até 500 de renda. Com imposto de 25%: k = 1 ÷ (1 − 0,8 × 0,75) = 1 ÷ 0,4 = 2,5, e a renda sobe 250.") +
      p("<b>Multiplicador do imposto</b> = −c ÷ (1 − c). É menor que o do gasto, porque parte do corte de imposto é poupada.") + ex("c = 0,8: −4. Cortar 100 de imposto gera 400; gastar 100 gera 500.") +
      p("<b>Orçamento equilibrado:</b> gasto e imposto sobem juntos e a renda sobe no <b>mesmo valor</b> (multiplicador 1, com imposto fixo).") + ex("+100 de gasto: +500. +100 de imposto: −400. Saldo: +100.") +
      t(["Instrumento monetário", "Para aumentar a moeda", "Exemplo"], [["Mercado aberto", "Banco Central <b>compra</b> títulos", "Paga R$ 1 bi aos bancos e injeta dinheiro."], ["Depósito compulsório", "<b>Reduz</b> o percentual retido", "De 30% para 20%: o banco empresta mais."], ["Redesconto", "<b>Reduz</b> a taxa cobrada dos bancos", "Socorro mais barato ao banco com falta de caixa."]]) +
      dica("<b>vender</b> títulos retira moeda (contracionista). A banca troca compra por venda. A mais usada no dia a dia é o mercado aberto.") +
      p("<b>IS-LM</b> junta mercado de bens (IS) e de moeda (LM). Gasto maior desloca a IS para a direita: renda e <b>juros sobem</b>. Moeda maior desloca a LM para a direita: renda sobe e <b>juros caem</b>.") + ex("o governo gasta mais, toma empréstimo e os juros sobem. Com juros altos, uma empresa desiste da fábrica: é o <b>efeito deslocamento</b> (crowding out), que reduz parte do estímulo.") +
      t(["Caso extremo", "LM", "Qual política funciona"], [["Armadilha da liquidez", "Horizontal, juros já no mínimo", "Fiscal funciona ao máximo; monetária, nada"], ["Caso clássico", "Vertical", "Monetária funciona; fiscal só troca gasto privado por público"]]) + ex("com juros perto de zero, o Banco Central injeta moeda e as pessoas só a guardam.") +
      p("<b>Economia aberta com capital livre (Mundell-Fleming):</b>") + t(["Câmbio", "Fiscal", "Monetária", "Por quê"], [["Fixo", "<b>Eficaz</b>", "Ineficaz", "O Banco Central precisa comprar ou vender moeda estrangeira para manter a taxa, e isso reforça a fiscal e anula a monetária."], ["Flutuante", "Ineficaz", "<b>Eficaz</b>", "Gasto sobe os juros, entra dólar, o real valoriza e a exportação cai. Já a moeda maior desvaloriza o real e ajuda a exportar."]]) +
      dica("memorize <b>Fi-Fi</b>: <b>fi</b>xo com <b>fi</b>scal. O flutuante fica com a monetária.") +
      p("<b>Desvalorizar o real</b> encarece importados e ajuda exportadores. Também pressiona a inflação.") + ex("dólar de R$ 5 para R$ 6: a soja de US$ 100 rende R$ 600, não R$ 500. O celular importado de US$ 200 passa de R$ 1.000 a R$ 1.200.") +
      p("<b>Taxa real de câmbio</b> = câmbio nominal × preço externo ÷ preço interno. Mostra a competitividade.") + ex("câmbio nominal +10%, inflação daqui 10% e de fora zero: câmbio real igual, sem ganho para o exportador.") +
      p("<b>Estabilizadores automáticos</b> agem sem nova lei.") + ex("na crise, a renda cai, o imposto de renda cai mais e o seguro-desemprego aumenta.") +
      p("<b>Regime de metas de inflação:</b> o Banco Central ajusta a Selic para levar a inflação à meta. Juros maiores freiam consumo, investimento e o dólar.") + ex("inflação acima da meta: Selic sobe, o financiamento fica caro e a venda de carros cai.")]],
    pontos: [
      ["multg", "Como se calcula o multiplicador do gasto?", "1 ÷ (1 − c). Com imposto proporcional, 1 ÷ [1 − c(1 − t)].", "c = 0,8: 5. Com t = 25%: 2,5."],
      ["orceq", "Qual o efeito de subir gasto e imposto no mesmo valor?", "A renda sobe nesse mesmo valor, com imposto fixo.", "+500 − 400 = +100."],
      ["titulos", "Comprar títulos aumenta ou reduz a moeda?", "Aumenta. O Banco Central entrega dinheiro em troca.", "Vender títulos retira dinheiro."],
      ["compul", "Subir o compulsório faz o quê?", "Reduz a moeda, porque o banco empresta menos.", "De 20% para 30%: menos crédito."],
      ["islm", "O que ocorre com os juros na política fiscal expansiva?", "Sobem, junto com a renda. Na monetária expansiva, caem.", "Governo toma empréstimo e disputa dinheiro."],
      ["crowd", "O que é efeito deslocamento?", "Gasto público eleva os juros e reduz o investimento privado.", "Empresa desiste da fábrica por causa dos juros."],
      ["liquid", "Na armadilha da liquidez, qual política funciona?", "A fiscal. A monetária não reduz mais os juros.", "Juros perto de zero: moeda extra fica guardada."],
      ["mundell", "Com câmbio fixo e capital livre, qual política é eficaz?", "A fiscal. Com câmbio flutuante, a monetária.", "Fi-Fi: fixo com fiscal."],
      ["desval", "Quem ganha com o real desvalorizado?", "O exportador. O importado fica mais caro.", "Soja de US$ 100: de R$ 500 para R$ 600."]],
    mapa: ["Políticas econômicas", [
      ["Fiscal", [["Gasto e imposto"], ["k = 1 ÷ (1 − c)"], ["Desloca a IS; juros sobem"], ["Deslocamento do privado"]]],
      ["Monetária", [["Compra títulos: mais moeda"], ["Compulsório menor: mais moeda"], ["Desloca a LM; juros caem"]]],
      ["Cambial", [["Desvaloriza: exporta mais"], ["Câmbio real: preços dentro e fora"]]],
      ["Extremos", [["Armadilha da liquidez: fiscal"], ["Clássico: monetária"]]],
      ["Capital livre", [["Fixo: fiscal"], ["Flutuante: monetária"]]]]]
  });
})();
