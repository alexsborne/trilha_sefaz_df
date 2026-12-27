/* Semana de 17/3/2027, parte 1. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut13", id, o); };

  n("CEP.func", {
    secoes: [["Crimes de funcionário público contra a Administração",
      p("<b>Funcionário público no Código Penal</b> (art. 327): quem exerce cargo, emprego ou função pública, <b>mesmo de passagem ou sem salário</b>. Vale também para quem trabalha em entidade paraestatal ou em empresa contratada para atividade típica do Estado.") + ex("mesário, jurado, estagiário e médico conveniado ao SUS.") +
      dica("cargo em <b>comissão</b>, direção ou assessoramento: pena aumenta <b>1/3</b>.") +
      t(["<b>Peculato</b>", "O que faz", "Pena"], [["<b>Apropriação</b>", "Fica com o que tinha em mãos pelo cargo", "2 a 12 anos"], ["<b>Desvio</b>", "Dá outro destino, em proveito próprio ou alheio", "2 a 12"], ["<b>Furto</b>", "Não tinha a posse; usa a <b>facilidade</b> do cargo", "2 a 12"], ["<b>Culposo</b>", "Por descuido, permite o crime de outro", "3 meses a 1 ano"], ["Por erro de outrem", "Recebe por engano alheio e fica", "1 a 4"]]) +
      p("<b>Peculato culposo, reparar o dano</b>: antes da sentença definitiva, <b>extingue</b> a punição; depois, reduz a pena à <b>metade</b>. Não vale para o doloso.") + ex("vigia esquece a porta aberta, furtam o computador e ele paga antes do fim do processo: não é punido.") +
      t(["Crime", "Verbo que decide", "Pena"], [["<b>Concussão</b> (316)", "<b>Exigir</b> vantagem indevida", "2 a 12"], ["<b>Corrupção passiva</b> (317)", "<b>Solicitar, receber, aceitar promessa</b>", "2 a 12"], ["Corrupção passiva <b>privilegiada</b>", "Cede a <b>pedido ou influência</b>, sem vantagem", "3 meses a 1 ano"], ["<b>Prevaricação</b> (319)", "Retarda ou deixa de agir por <b>interesse ou sentimento pessoal</b>", "3 meses a 1 ano"], ["<b>Condescendência criminosa</b> (320)", "Chefe, por <b>pena</b>, não pune o subordinado", "15 dias a 1 mês"], ["<b>Advocacia administrativa</b> (321)", "Patrocina interesse <b>privado</b> perante a Administração", "1 a 3 meses"], ["<b>Excesso de exação</b> (316, §1º)", "Exige tributo que <b>sabe ou deveria saber</b> indevido, ou cobra o devido com meio <b>vexatório</b>", "3 a 8"], ["Facilitar <b>contrabando</b> (318)", "Ajuda contrabando ou descaminho", "3 a 8"], ["Emprego irregular de verba (315)", "Aplica verba pública em <b>outro fim público</b>", "1 a 3 meses"], ["<b>Inserir dados falsos</b> (313-A)", "Funcionário <b>autorizado</b> no sistema", "2 a 12"], ["<b>Modificar sistema</b> sem autorização (313-B)", "Mexe no <b>programa</b>", "3 meses a 2 anos"]]) +
      dica("por que deixou de agir? <b>Dinheiro</b>: corrupção. <b>Pedido de amigo</b>: corrupção privilegiada. <b>Vontade própria</b>, como raiva ou preguiça interessada: prevaricação. <b>Dó do subordinado</b>: condescendência.") +
      p("<b>Quando se consuma</b>: concussão e corrupção passiva são <b>formais</b>: basta exigir ou pedir. Receber é só o esgotamento.") + ex("fiscal exige 10 mil na segunda e é preso na sexta ao receber: o crime já existia na segunda.") +
      p("Na corrupção passiva, a pena sobe <b>1/3</b> se ele <b>de fato</b> retarda ou deixa de praticar o ato por causa da vantagem.") +
      p("<b>Auditor e tributo</b>: exigir, pedir ou aceitar vantagem para <b>deixar de lançar ou cobrar</b> tributo é crime <b>especial</b>: art. 3º, II, da Lei 8.137/1990, 3 a 8 anos.") +
      p("<b>Particular junto</b>: responde pelo mesmo crime se <b>souber</b> da condição de funcionário do colega (art. 30).") + p("<b>Insignificância</b>: o STJ, em regra, não aplica a crimes contra a Administração (Súmula 599).")]],
    pontos: [
      ["fun", "Quem é funcionário para o Código Penal?", "Quem exerce função pública, mesmo sem pagamento.", "Mesário."],
      ["pec", "Três formas dolosas de peculato?", "Apropriação, desvio e furto.", "Posse x facilidade."],
      ["cul", "Efeito de reparar no peculato culposo?", "Antes do fim: extingue. Depois: metade.", "Vigia paga o computador."],
      ["con", "Concussão ou corrupção?", "Exigir; pedir, receber ou aceitar.", "Tom de ameaça."],
      ["pre", "Prevaricação?", "Interesse ou sentimento pessoal.", "Raiva do requerente."],
      ["pri", "Corrupção privilegiada?", "Atende a pedido, sem vantagem.", "Favor ao amigo."],
      ["exa", "Excesso de exação?", "Tributo indevido ou cobrança vexatória.", "Cobrar com carro de som."],
      ["cds", "Condescendência criminosa?", "Chefe não pune por pena.", "Indulgência."],
      ["for", "Quando a concussão se consuma?", "Ao exigir.", "Receber é esgotamento."],
      ["esp", "Auditor pede dinheiro para não lançar?", "Art. 3º, II, da Lei 8.137.", "Lei especial."]
    ],
    mapa: ["Funcionário", [["Peculato", [["Fica, desvia, furta"], ["Culposo: reparar ajuda"]]], ["Vantagem", [["Exige: concussão"], ["Pede ou recebe: corrupção"]]], ["Omissão", [["Interesse: prevaricação"], ["Pena: condescendência"]]], ["Fisco", [["Excesso de exação"], ["Lei 8.137, art. 3º"]]]]],
    itens: [
      ["E", "con", "Pratica corrupção passiva o servidor que exige, para si, vantagem indevida em razão da função.", "1) O verbo é <b>exigir</b>. 2) É <b>concussão</b>. 3) Corrupção passiva: solicitar, receber, aceitar promessa.", "“Ou paga ou fecho a loja”: concussão. “Que tal um café?”: corrupção.", "As penas são iguais, os nomes não.", "Assaltante x pedinte.", "Exigiu? Concussão."],
      ["C", "cul", "No peculato culposo, a reparação do dano antes da sentença irrecorrível extingue a punibilidade.", "1) Só no <b>culposo</b>. 2) Depois da sentença definitiva: pena pela metade. 3) No doloso, reparar no máximo atenua ou diminui.", "Vigia paga o notebook.", "Estender ao peculato doloso.", "Quebrou sem querer e pagou.", "Culposo: pagou, acabou."],
      ["C", "for", "O crime de concussão consuma-se com a exigência, ainda que a vantagem não seja recebida.", "1) Crime formal. 2) Receber é esgotamento. 3) Prisão no recebimento, dias depois, pode não ser flagrante da exigência.", "Exigiu segunda, preso sexta.", "Achar que sem dinheiro é tentativa.", "A ameaça já é o estrago.", "Exigiu, consumou."],
      ["C", "exa", "O funcionário que emprega, na cobrança de tributo devido, meio vexatório não autorizado em lei comete excesso de exação.", "1) Primeira forma: tributo indevido. 2) Segunda: devido, mas com <b>meio</b> vexatório ou gravoso. 3) Pena de 3 a 8 anos.", "Faixa de “caloteiro” na porta.", "Pensar que só há crime se o tributo é indevido.", "Dívida certa, cobrança errada.", "Indevido ou vexatório."],
      ["E", "cds", "Comete prevaricação o chefe que, por indulgência, deixa de responsabilizar o subordinado infrator.", "1) Indulgência = pena, tolerância. 2) É <b>condescendência criminosa</b>. 3) Prevaricação: interesse ou sentimento pessoal, por qualquer servidor.", "“Coitado, tem filhos.”", "Dó também é sentimento, mas há crime próprio.", "Mãe que não dá bronca.", "Dó do subordinado: condescendência."],
      ["C", "fun", "O jurado, embora não remunerado, é considerado funcionário público para fins penais.", "1) Art. 327: mesmo transitório ou sem remuneração. 2) Conta a <b>função</b>. 3) Se pedir dinheiro para votar, é corrupção passiva.", "Mesário também.", "Usar o conceito do Direito Administrativo.", "Voluntário com crachá.", "Função basta."]
    ]
  });

  n("DF.intro", {
    secoes: [["Normas gerais e funções de governo",
      p("<b>Atividade financeira do Estado</b>: conseguir, administrar e gastar dinheiro para atender à sociedade. É <b>meio</b>, não fim.") +
      t(["Parte", "O que é", "Exemplo"], [["<b>Receita</b>", "Obter", "ICMS"], ["<b>Despesa</b>", "Gastar", "Salário do professor"], ["<b>Orçamento</b>", "Planejar e autorizar", "Lei orçamentária"], ["<b>Crédito público</b>", "Tomar emprestado", "Título da dívida"]]) +
      dica("<b>Direito Financeiro</b> cuida das quatro. <b>Direito Tributário</b> cuida só da relação com quem paga <b>tributo</b>. <b>Ciência das Finanças</b> estuda, não impõe regra.") +
      t(["Quem legisla (art. 24, I e II)", "Regra"], [["<b>União</b>", "Normas <b>gerais</b>"], ["<b>Estados e DF</b>", "<b>Suplementam</b>; se não há norma geral, legislam por inteiro"], ["Lei federal que chega depois", "<b>Suspende</b> a estadual no que for contrária; não revoga"], ["Municípios", "Suplementam no que couber (art. 30, II)"]]) + ex("sem norma federal, o DF cria a sua. Anos depois vem a federal: a regra do DF contrária fica <b>suspensa</b>; se a federal cair, ela volta.") +
      t(["Exige lei complementar", "Onde"], [["Finanças públicas, dívida, garantias, fiscalização", "Art. 163"], ["Exercício financeiro, prazos e organização de PPA, LDO e LOA", "Art. 165, §9º"], ["Limite de pessoal", "Art. 169"]]) +
      p("<b>Lei 4.320/1964</b>: nasceu lei <b>ordinária</b>, foi recebida pela Constituição como <b>complementar</b>. Só outra complementar a altera na parte de normas gerais. <b>LRF</b>: lei complementar 101/2000.") +
      p("<b>Medida provisória</b>: proibida para PPA, LDO, LOA e créditos suplementares e especiais. Pode só no crédito <b>extraordinário</b>: guerra, comoção, calamidade.") +
      p("PPA, LDO e LOA são leis <b>ordinárias</b>, de iniciativa do <b>Executivo</b>.") +
      t(["Função do governo", "Objetivo", "Exemplo"], [["<b>Alocativa</b>", "Oferecer bens que o mercado não oferece bem", "Iluminação pública"], ["<b>Distributiva</b>", "Diminuir desigualdade", "Benefício social"], ["<b>Estabilizadora</b>", "Emprego e preços", "Obra na recessão"]]) +
      t(["Tributo quanto ao fim", "Exemplo"], [["<b>Fiscal</b>: arrecadar", "ICMS, IR"], ["<b>Extrafiscal</b>: influenciar", "Imposto de importação"], ["<b>Parafiscal</b>: outra entidade arrecada e fica", "Contribuição aos conselhos"]]) +
      p("<b>Finanças clássicas</b>: Estado pequeno, orçamento equilibrado, tributo neutro. <b>Finanças funcionais</b>: o orçamento é ferramenta para agir na economia.")]],
    pontos: [
      ["afe", "Atividade financeira é fim ou meio?", "Meio para atender à sociedade.", "Receita, despesa, orçamento, crédito."],
      ["com", "De quem é a competência?", "Concorrente: União faz normas gerais.", "Art. 24."],
      ["sus", "Lei federal posterior?", "Suspende a estadual contrária.", "Não revoga."],
      ["mun", "E o município?", "Suplementa.", "Art. 30, II."],
      ["432", "Natureza da Lei 4.320?", "Ordinária, recebida como complementar.", "Só complementar altera."],
      ["mp", "Medida provisória no orçamento?", "Só crédito extraordinário.", "Calamidade."],
      ["ord", "PPA, LDO e LOA: que lei?", "Ordinária, do Executivo.", "A lei sobre elas é complementar."],
      ["fun", "Três funções?", "Alocativa, distributiva, estabilizadora.", "Praça, renda, emprego."],
      ["ext", "Tributo extrafiscal?", "Influencia comportamento.", "Importação."]
    ],
    mapa: ["Direito Financeiro", [["Objeto", [["Receita"], ["Despesa"], ["Orçamento"], ["Crédito"]]], ["Quem legisla", [["União: geral"], ["DF suplementa"]]], ["Lei", [["Complementar: regras"], ["Ordinária: PPA, LDO, LOA"], ["Medida provisória: extraordinário"]]], ["Funções", [["Alocar"], ["Distribuir"], ["Estabilizar"]]]]],
    itens: [
      ["E", "com", "Compete privativamente à União legislar sobre direito financeiro.", "1) É <b>concorrente</b>, com Estados e DF. 2) União: normas gerais. 3) Também: tributário e orçamento.", "O DF tem lei própria de finanças.", "Privativa é de Direito Civil, Penal…", "Receita base e cada casa tempera.", "Dinheiro: concorrente."],
      ["C", "sus", "A superveniência de lei federal sobre normas gerais suspende a eficácia da lei estadual no que lhe for contrário.", "1) <b>Suspende</b>, não revoga. 2) Só no que contraria. 3) Se a federal sair, a estadual volta.", "Artigo 5º do DF para, o 6º segue.", "Trocar por “revoga”.", "Pausa, não apagar.", "Suspende."],
      ["C", "432", "A Lei 4.320/1964, formalmente ordinária, foi recepcionada com status de lei complementar.", "1) Forma: ordinária. 2) Matéria, hoje, pede complementar. 3) Muda só por complementar.", "Igual ao Código Tributário.", "Achar que lei ordinária pode mudá-la.", "Carteira antiga aceita como a nova.", "Forma ordinária, força complementar."],
      ["E", "mp", "É vedada a edição de medida provisória sobre qualquer matéria orçamentária.", "1) Há exceção: crédito <b>extraordinário</b>. 2) Precisa ser imprevisível e urgente. 3) O resto é proibido.", "Enchente: MP libera dinheiro.", "“Qualquer” é absoluto.", "Quebre o vidro em emergência.", "Extraordinário pode."],
      ["C", "ord", "A lei orçamentária anual é lei ordinária de iniciativa do chefe do Poder Executivo.", "1) Iniciativa vinculada. 2) A lei que <b>organiza</b> os orçamentos é que é complementar. 3) Maioria simples.", "Governador envia o projeto.", "Trocar pela do art. 165, §9º.", "Regra do jogo x cada partida.", "Partida: ordinária."],
      ["C", "ext", "O imposto de importação tem função predominantemente extrafiscal.", "1) Serve para proteger a indústria. 2) Por isso muda por decreto, nos limites da lei. 3) Também arrecada, mas em segundo plano.", "Alíquota sobe para frear importado.", "Achar que extrafiscal não arrecada.", "Multa de biblioteca: o objetivo é devolver o livro.", "Influencia: extrafiscal."]
    ]
  });

  n("CPU.custos", {
    secoes: [["Custos no setor público",
      p("<b>Para quê</b>: saber quanto custa cada serviço, comparar, decidir e prestar contas.") + ex("escola A gasta 900 por aluno; a B, 1.300. Por quê?") +
      t(["Base", "Diz"], [["<b>Lei 4.320</b>, arts. 85 e 99", "Contabilidade deve permitir conhecer custos; serviço <b>industrial</b> tem contabilidade própria"], ["<b>LRF</b>, art. 50, §3º", "Administração <b>manterá sistema de custos</b>"], ["<b>NBC TSP 34</b>", "Norma de custos no setor público"]]) +
      t(["Palavra", "Sentido", "Exemplo"], [["<b>Gasto</b>", "Sacrifício para obter algo", "Comprar remédio"], ["<b>Desembolso</b>", "Pagar", "Transferir o dinheiro"], ["<b>Custo</b>", "Recurso <b>consumido</b> no serviço", "Remédio aplicado"], ["<b>Investimento</b>", "Fica para o futuro", "Aparelho"], ["<b>Perda</b>", "Consumo anormal", "Vacina estragada"], ["<b>Objeto de custo</b>", "O que se quer medir", "Consulta, aluno, programa"]]) +
      dica("custo segue o regime de <b>competência</b>: conta quando <b>consome</b>, não quando empenha nem paga.") +
      p("<b>Da despesa orçamentária ao custo</b>: parta da despesa <b>liquidada</b> e ajuste.") +
      t(["Ajuste", "Por quê"], [["<b>Tire</b> compra de bem durável, amortização de dívida, despesa de anos anteriores", "Não foi consumo do período"], ["<b>Tire</b> compra que ficou no estoque", "Ainda não usou"], ["<b>Some</b> depreciação", "Consumiu, sem empenho"], ["<b>Some</b> estoque antigo consumido", "Comprado antes"]]) + ex("liquidou 1.000, sendo 300 de equipamento. Depreciação 40; usou 60 de estoque antigo. Custo: 1.000 − 300 + 40 + 60 = <b>800</b>.") +
      t(["Classe", "Exemplo no hospital"], [["<b>Direto</b>", "Remédio daquele paciente"], ["<b>Indireto</b>", "Limpeza, que precisa de rateio"], ["<b>Fixo</b>", "Aluguel"], ["<b>Variável</b>", "Seringa por paciente"]]) +
      t(["Método", "Leva ao objeto"], [["<b>Direto</b>", "Só os diretos"], ["<b>Variável</b>", "Só os variáveis"], ["<b>Absorção</b>", "Todos os de produção, fixos e variáveis"], ["<b>Pleno</b>", "Todos, com a administração"], ["<b>Por atividades</b> (ABC)", "Passa pelas atividades"]]) + p("A norma deixa <b>escolher</b> o método conforme o objetivo, sem impor um só.") +
      t(["Acumulação", "Serve"], [["<b>Por ordem</b>", "Projeto único: uma ponte"], ["<b>Contínua</b> (processo)", "Serviço repetido: matrícula, vacinação"]]) +
      p("<b>Informação boa</b>: útil, oportuna, confiável, comparável, com valor maior que seu custo. Quem usa define o <b>detalhe</b>. O sistema <b>integra</b> orçamento, contabilidade, pessoal e patrimônio.") + p("Lucro não é a meta; a meta é <b>eficiência</b> e transparência.")]],
    pontos: [
      ["obr", "O sistema de custos é obrigatório?", "Sim: LRF, art. 50, §3º.", "E Lei 4.320."],
      ["obj", "Objeto de custo?", "O que se quer medir.", "Aluno."],
      ["cus", "Custo ou desembolso?", "Consumo; pagamento.", "Remédio aplicado."],
      ["com", "Qual regime?", "Competência.", "Não é empenho."],
      ["aju", "Que ajuste soma?", "Depreciação e estoque consumido.", "Tira investimento."],
      ["dir", "Direto ou indireto?", "Identificado; rateado.", "Limpeza."],
      ["met", "Qual método a norma impõe?", "Nenhum: conforme o objetivo.", "Direto, variável, absorção, pleno, ABC."],
      ["acu", "Ordem ou contínua?", "Único; repetido.", "Ponte x vacinação."]
    ],
    mapa: ["Custo público", [["Base legal", [["LRF 50"], ["Lei 4.320"], ["NBC TSP 34"]]], ["Conceito", [["Consumo"], ["Competência"]]], ["Ajustes", [["− investimento"], ["− estoque parado"], ["+ depreciação"]]], ["Método", [["Livre"], ["Ordem ou contínua"]]]]],
    itens: [
      ["C", "obr", "A LRF determina que a administração pública mantenha sistema de custos que permita avaliar e acompanhar a gestão orçamentária, financeira e patrimonial.", "1) Art. 50, §3º. 2) “Manterá”: dever. 3) Vale para todos os entes.", "Comparar escolas.", "Pensar que é só recomendação.", "Saber o preço do almoço que você cozinha.", "Manterá custos."],
      ["E", "com", "O custo de um serviço público corresponde ao valor empenhado no período para sua execução.", "1) Empenho é <b>reserva</b>. 2) Custo é <b>consumo</b>. 3) Ajuste: tire investimento, some depreciação.", "Empenhou 1.000, consumiu 800.", "Confundir com despesa orçamentária.", "Lista de compras não é comida comida.", "Consumiu, custou."],
      ["C", "aju", "A depreciação de bens integra o custo dos serviços, ainda que não gere despesa orçamentária.", "1) O bem se gasta com o uso. 2) Não há empenho. 3) Entra por ajuste.", "Ambulância perde 40 no mês.", "Excluir por não ter pagamento.", "Pneu gasta sem nota fiscal.", "Some a depreciação."],
      ["C", "dir", "Em hospital público, a limpeza geral do prédio é custo indireto em relação a cada consulta.", "1) Não dá para medir por consulta. 2) Precisa de <b>rateio</b>, como área. 3) Material usado no paciente é direto.", "Rateio por metro quadrado.", "Achar que barato é indireto.", "Conta de luz dividida entre irmãos.", "Rateou, indireto."],
      ["E", "met", "A norma de custos do setor público impõe o custeio por absorção.", "1) O método depende do <b>objetivo</b>. 2) Pode ser direto, variável, absorção, pleno, atividades. 3) O fisco impõe absorção para <b>empresas</b>.", "Preço de serviço: pleno.", "Trazer a regra do IR.", "Ferramenta conforme o parafuso.", "Objetivo escolhe."],
      ["C", "acu", "A construção de uma ponte tende a ter os custos acumulados por ordem de serviço.", "1) Projeto único. 2) Serviço repetido usa acumulação <b>contínua</b>. 3) Acumulação não é o mesmo que método de custeio.", "Vacinação: contínua.", "Trocar por processo.", "Bolo de encomenda x pão da padaria.", "Único: ordem."]
    ]
  });

  n("TI.min", {
    secoes: [["Mineração de dados",
      p("<b>Mineração de dados</b> (data mining): achar <b>padrões úteis e desconhecidos</b> em muitos dados, com estatística e aprendizado de máquina.") + ex("descobrir que lojas com certo padrão de notas costumam sonegar.") +
      p("<b>KDD</b>, descoberta de conhecimento: seleção → pré-processamento → transformação → <b>mineração</b> → interpretação. A mineração é <b>uma etapa</b>.") +
      t(["<b>CRISP-DM</b>", "Pergunta"], [["1. Entender o <b>negócio</b>", "O que quero resolver?"], ["2. Entender os <b>dados</b>", "O que tenho?"], ["3. <b>Preparar</b> os dados", "Limpar, juntar: costuma ser a mais demorada"], ["4. <b>Modelar</b>", "Que técnica?"], ["5. <b>Avaliar</b>", "Atende ao negócio?"], ["6. <b>Implantar</b>", "Colocar em uso"]]) + dica("CRISP-DM é <b>cíclico</b>: dá para voltar.") +
      t(["Tarefa", "Tem resposta pronta para aprender?", "Resultado", "Exemplo"], [["<b>Classificação</b>", "Sim: <b>supervisionada</b>", "<b>Categoria</b>", "Sonega ou não"], ["<b>Regressão</b>", "Sim", "<b>Número</b>", "Prever arrecadação"], ["<b>Agrupamento</b> (cluster)", "Não: <b>não supervisionada</b>", "Grupos parecidos", "Perfis de contribuintes"], ["<b>Associação</b>", "Não", "Regras: quem leva A leva B", "Fralda e cerveja"], ["<b>Anomalia</b>", "Em geral não", "O que foge do padrão", "Nota de valor estranho"]]) +
      t(["Técnica", "Usada em"], [["<b>Árvore de decisão</b>", "Classificação, fácil de explicar"], ["Redes neurais, SVM, Naive Bayes, <b>k-NN</b>", "Classificação"], ["<b>k-means</b>, DBSCAN", "Agrupamento"], ["<b>Apriori</b>", "Associação"], ["PCA", "Reduzir o número de variáveis"]]) + dica("<b>k-NN</b> (vizinhos mais próximos) <b>classifica</b>; <b>k-means</b> <b>agrupa</b>.") +
      p("<b>Regra A → B</b>. <b>Suporte</b>: proporção de compras com A <b>e</b> B. <b>Confiança</b>: dos que têm A, quantos têm B. <b>Lift</b>: confiança ÷ frequência de B; acima de 1, ajuda.") + ex("100 compras; 20 têm pão; 15 têm pão e leite; 50 têm leite. Suporte 15%; confiança 15/20 = 75%; lift 0,75/0,5 = 1,5.") +
      t(["Medida (100 empresas; 20 sonegam; o modelo acusa 25 e acerta 15)", "Conta"], [["<b>Precisão</b>: dos acusados, quantos eram", "15/25 = 60%"], ["<b>Sensibilidade</b> (recall): dos que eram, quantos achou", "15/20 = 75%"], ["<b>Acurácia</b>: total de acertos", "(15 + 70)/100 = 85%"], ["F1", "Equilíbrio entre precisão e recall"]]) + dica("se só 1% sonega, dizer “ninguém sonega” acerta 99% e <b>não serve</b>.") +
      p("<b>Sobreajuste</b> (overfitting): decora o treino e erra no novo. <b>Subajuste</b>: nem o treino aprende. Defesa: separar <b>treino e teste</b>, validação cruzada, podar a árvore.") + p("<b>OLAP</b> confirma perguntas que você já tem; a <b>mineração</b> descobre o que você não perguntou. <b>Mineração de texto</b>: tira padrão de texto livre.")]],
    pontos: [
      ["kdd", "Mineração é o mesmo que KDD?", "Não: é uma etapa.", "Depois de preparar."],
      ["cri", "Primeira fase do CRISP-DM?", "Entender o negócio.", "Última: implantar."],
      ["cla", "Classificação ou agrupamento?", "Categorias conhecidas; grupos descobertos.", "Supervisionada x não."],
      ["reg", "Regressão devolve?", "Número.", "Arrecadação."],
      ["knn", "k-NN ou k-means?", "Classifica; agrupa.", "Vizinho x média."],
      ["sup", "Suporte e confiança?", "Os dois juntos no total; B dentro de A.", "15% e 75%."],
      ["pre", "Precisão e recall?", "Dos acusados; dos que eram.", "15/25 e 15/20."],
      ["acu", "Quando a acurácia engana?", "Classe rara.", "1% sonega."],
      ["ove", "Overfitting?", "Decora o treino.", "Podar a árvore."],
      ["ola", "OLAP ou mineração?", "Responde pergunta; descobre padrão.", "Consulta x descoberta."]
    ],
    mapa: ["Mineração", [["Processo", [["KDD"], ["CRISP-DM"]]], ["Com resposta", [["Classificação"], ["Regressão"]]], ["Sem resposta", [["Agrupamento"], ["Associação"], ["Anomalia"]]], ["Medir", [["Precisão"], ["Recall"], ["Overfitting"]]]]],
    itens: [
      ["E", "cla", "O agrupamento é técnica supervisionada, pois usa rótulos definidos previamente.", "1) Não há rótulo: <b>não supervisionada</b>. 2) Com rótulo: classificação. 3) O analista dá nome aos grupos depois.", "k-means forma 4 perfis.", "Trocar com classificação.", "Separar botões por semelhança.", "Sem gabarito, agrupa."],
      ["C", "sup", "Se 20 de 100 compras contêm pão e 15 contêm pão e leite, a confiança da regra pão → leite é de 75%.", "1) Confiança = 15/20. 2) Suporte = 15/100. 3) A ordem importa: leite → pão divide pelo leite.", "Com 50 leites: 30%.", "Responder 15%.", "Dos que têm guarda-chuva, quantos têm capa?", "Divide por quem vem antes."],
      ["C", "acu", "Em base com classes muito desbalanceadas, acurácia alta pode ocultar um modelo sem utilidade.", "1) 1% sonega. 2) “Ninguém” acerta 99%. 3) Olhe recall e precisão.", "Achou zero sonegadores.", "Confiar no 99%.", "Alarme que nunca toca acerta quase todo dia.", "Raro? Desconfie."],
      ["C", "ove", "Ocorre overfitting quando o modelo se ajusta demais ao treino e perde desempenho com dados novos.", "1) Decorou ruído. 2) Treino ótimo, teste ruim. 3) Podar, simplificar, validar.", "Treino 99%, teste 60%.", "Trocar com subajuste.", "Aluno que decora o simulado.", "Decorou, errou."],
      ["E", "cri", "A primeira fase do CRISP-DM é a preparação dos dados.", "1) <b>Entendimento do negócio</b>. 2) Depois, dos dados. 3) Preparação é a terceira.", "“Quero reduzir sonegação.”", "É a mais demorada, não a primeira.", "Antes de cortar, saiba o que vai cozinhar.", "Negócio primeiro."],
      ["E", "knn", "O algoritmo k-means é usado para classificar um registro conforme os vizinhos rotulados mais próximos.", "1) Isso é <b>k-NN</b>. 2) k-means forma k grupos em torno de médias. 3) O k também muda de sentido: vizinhos x grupos.", "k-NN com 3 vizinhos: 2 sonegam, então sonega.", "O “k” igual.", "Diga-me com quem andas: k-NN.", "Neighbor: vizinho."]
    ]
  });
})();
