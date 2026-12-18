SEFAZ.addSemana({
  id: "e01",
  titulo: "Semana 1 · Plano 30h SEFAZ-DF · versão Estratégia",
  sub: "21 a 27/12/2026 · 22h nos dias úteis + 4h no sábado + 4h no domingo · regra: 40% teoria, 60% questões Cebraspe. Conteúdo: resumos e questões Cebraspe tirados dos cursos do Estratégia. Fase 1 (Base): Contabilidade Geral, Direito Tributário, Legislação Tributária, Auditoria Fiscal e Português.",
  dias: [
    { nome: "Segunda", data: "2026-12-21", total: "4h30", itens: [
      { id: "e01-seg-contab", disciplina: "Contabilidade Geral", titulo: "Conceito, objeto, objetivo, campo de atuação e usuários", duracao: "2h", arquivo: "s01/seg-contabilidade.html" },
      { id: "e01-seg-dirtrib", disciplina: "Direito Tributário", titulo: "Conceito de tributo, natureza jurídica e classificações", duracao: "2h", arquivo: "s01/seg-direito-tributario.html" },
      { id: "e01-seg-port", disciplina: "Português", titulo: "Acentuação gráfica: regras gerais", duracao: "30 min", arquivo: "s01/seg-portugues.html" } ] },
    { nome: "Terça", data: "2026-12-22", total: "4h30", itens: [
      { id: "e01-ter-ltc", disciplina: "Legislação Tributária (LTC)", titulo: "EC 132/2023, parte 1: IBS, CBS e Imposto Seletivo", duracao: "2h30", arquivo: "s01/ter-ltc-reforma.html" },
      { id: "e01-ter-aud", disciplina: "Auditoria Fiscal", titulo: "Conceitos iniciais, tipos de auditoria e estrutura das normas", duracao: "2h", arquivo: "s01/ter-auditoria.html" } ] },
    { nome: "Quarta", data: "2026-12-23", total: "4h30", itens: [
      { id: "e01-qua-contab", disciplina: "Contabilidade Geral", titulo: "Patrimônio: ativo, passivo, PL e situações patrimoniais", duracao: "2h", arquivo: "s01/qua-contabilidade.html" },
      { id: "e01-qua-dirtrib", disciplina: "Direito Tributário", titulo: "Espécies tributárias: impostos, taxas e contribuição de melhoria", duracao: "2h", arquivo: "s01/qua-direito-tributario.html" },
      { id: "e01-qua-port", disciplina: "Português", titulo: "Acentuação: hiato, diferenciais e hífen", duracao: "30 min", arquivo: "s01/qua-portugues.html" } ] },
    { nome: "Quinta", data: "2026-12-24", total: "4h30", itens: [
      { id: "e01-qui-icms", disciplina: "Legislação Tributária (Estadual)", titulo: "ICMS na Constituição: competência, não cumulatividade e seletividade", duracao: "2h", arquivo: "s01/qui-icms.html" },
      { id: "e01-qui-aud", disciplina: "Auditoria Fiscal", titulo: "NBC TA 200: objetivos gerais, ceticismo, julgamento e risco", duracao: "2h30", arquivo: "s01/qui-auditoria.html" } ] },
    { nome: "Sexta", data: "2026-12-25", total: "4h", itens: [
      { id: "e01-sex-contab", disciplina: "Contabilidade Geral", titulo: "Contas: débito, crédito, saldo; contas patrimoniais e de resultado", duracao: "1h30", arquivo: "s01/sex-contabilidade.html" },
      { id: "e01-sex-ltc", disciplina: "Legislação Tributária (LTC)", titulo: "EC 132/2023, parte 2: transição, Comitê Gestor e lei seca", duracao: "1h", arquivo: "s01/sex-ltc-lei-seca.html" },
      { id: "e01-sex-port", disciplina: "Português", titulo: "Interpretação: tipologia textual", duracao: "1h30", arquivo: "s01/sex-portugues.html" } ] },
    { nome: "Sábado", data: "2026-12-26", total: "4h", itens: [
      { id: "e01-sab", disciplina: "Revisão + bateria", titulo: "Contabilidade, Direito Tributário e Português", duracao: "4h", arquivo: "s01/sabado.html", pronto: true } ] },
    { nome: "Domingo", data: "2026-12-27", total: "4h", itens: [
      { id: "e01-dom", disciplina: "Revisão + bateria", titulo: "Legislação Tributária e Auditoria Fiscal", duracao: "4h", arquivo: "s01/domingo.html", pronto: true } ] }
  ]
});

;
SEFAZ.add({
  id: "e01-seg-contab",
  arquivo: "s01/seg-contabilidade.html",
  dia: "Segunda · 21/12",
  duracao: "2h",
  disciplina: "Contabilidade Geral",
  titulo: "Aspectos introdutórios: conceito, objeto, objetivo, funções, técnicas e usuários",
  estrategia: "Contabilidade Geral e Avançada (Prof. Gilmar Possati) → capítulo 1: 1.1 Apresentação (vídeo), 1.2 Resumo e 1.3 Questões Comentadas Cebraspe.",
  roteiro: [
    "20 min · Vídeo 1.1 em 1,5x (só a parte de conteúdo).",
    "10 min · Leia o resumo 1.2 do Estratégia (reproduzido em esquema abaixo).",
    "75 min · Resolva os itens desta página: são questões reais do Cebraspe selecionadas pelo professor no item 1.3.",
    "15 min · Para cada item errado, abra o comentário do professor no LDI e anote a regra no caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no item 1.2 (Resumo) do curso do Estratégia.</p>" +
    "<table><tr><th>Tema</th><th>O que o professor destaca</th></tr>" +
    "<tr><td>Conceito</td><td>Ciência <b>social</b> que estuda e pratica as funções de <b>orientação, controle e registro</b> dos atos e fatos de uma administração econômica.</td></tr>" +
    "<tr><td>Objeto</td><td><b>Patrimônio</b>: bens, direitos e obrigações.</td></tr>" +
    "<tr><td>Campo de aplicação</td><td><b>Aziendas</b> = gestão + patrimônio: entidades econômico-administrativas, com ou sem fins lucrativos.</td></tr>" +
    "<tr><td>Objetivo / finalidade</td><td>(1) Controlar o patrimônio; (2) fornecer informações sobre a composição e as variações patrimoniais e sobre o resultado das atividades.</td></tr>" +
    "<tr><td>Funções</td><td><b>Administrativa</b> = controle do patrimônio. <b>Econômica</b> = apuração do resultado (rédito).</td></tr>" +
    "<tr><td>Técnicas</td><td><b>Escrituração</b> (registrar), <b>demonstrações</b> (evidenciar), <b>análise</b> (extrair informações para decisão), <b>auditoria</b> (examinar se a escrituração e a evidenciação seguem as normas).</td></tr>" +
    "<tr><td>Usuários internos</td><td>Ligados à gestão: administradores e sócios <b>controladores</b>.</td></tr>" +
    "<tr><td>Usuários externos</td><td>Fora da estrutura da entidade: sócios <b>não controladores</b> (investidores), bancos, fornecedores, governo etc.</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> numa padaria:<br><i>Objeto</i>: o caixa, o estoque de farinha e o forno (bens), o fiado a receber (direitos) e o empréstimo no banco (obrigações)<br><i>Campo de aplicação</i>: a padaria é uma azienda, mas um condomínio ou uma ONG também são<br><i>Objetivo</i>: controlar esse patrimônio e informar que o lucro do mês foi de R$ 8 mil<br><i>Funções</i>: conferir se o caixa bate com as vendas (administrativa) e apurar que receitas de R$ 50 mil menos despesas de R$ 42 mil deram lucro de R$ 8 mil (econômica)<br><i>Técnicas</i>: lançar a venda no Diário (escrituração), montar o balanço de 31/12 (demonstrações), calcular a liquidez (análise) e contar o estoque para conferir o balanço (auditoria)<br><i>Usuários</i>: o dono que administra a padaria é interno; o sócio investidor que não manda no dia a dia, o banco e a Receita são externos</div>" +
    "<p class='dica'>Padrões que o Cebraspe repete nesta aula: (1) o objeto é o patrimônio estudado nos aspectos <b>qualitativo e quantitativo</b>; (2) a contabilidade é ciência social, mas classificada nas <b>ciências sociais aplicadas</b>, não nas humanas; (3) a banca usa a definição clássica de que a contabilidade observa se a riqueza administrativa atinge os fins do sujeito aziendal.</p>" + "<div class='ex'><b>Exemplo:</b> o estoque da padaria é estudado em quantidade (300 kg de farinha) e em qualidade (que tipo de bem é, se está em condições de uso). E num item que diga que a contabilidade é ciência humana, a resposta é errado: é ciência social aplicada.</div>",
  questoes: [
    ["C", "(Cebraspe/Petrobras/2023) Uma finalidade da ciência contábil é observar se a riqueza administrativa está atingindo os fins propostos pelo sujeito contábil.", "Definição clássica de dicionários de contabilidade, que a banca repete: a contabilidade estuda a riqueza administrativa para verificar se ela atinge os fins do sujeito aziendal."],
    ["E", "(Cebraspe/TRF6/2025) O patrimônio de uma entidade, na visão da ciência contábil, é composto por itens de natureza inteiramente qualitativa, por itens de natureza inteiramente quantitativa e por itens que tem natureza tanto qualitativa quanto quantitativa.", "Todo item patrimonial tem os dois aspectos: qualitativo (o que é: caixa, veículo, fornecedor) e quantitativo (quanto vale em moeda). Não há itens 'inteiramente' de um só aspecto."],
    ["E", "(Cebraspe/TRF6/2025) Na ciência contábil, o patrimônio líquido de uma entidade é entendido como o conjunto de seus bens, direitos e obrigações.", "Esse é o conceito de patrimônio. O PL é a diferença entre ativo (bens e direitos) e passivo (obrigações)."],
    ["C", "(Cebraspe/PCDF/2025) Coletar informações, sintetizá-las e registrá-las são algumas das ações que visam ao acompanhamento sistemático do objeto da ciência contábil.", "São atividades de registro e controle do patrimônio (objeto)."],
    ["C", "(Cebraspe/PCDF/2025) O objeto da contabilidade, na teoria contábil atual, é mais que o conjunto de bens, direitos e obrigações de propriedade da entidade.", "Na visão atual, ativo é recurso <b>controlado</b> (não necessariamente de propriedade) e o patrimônio é estudado com suas variações. Por isso o objeto vai além dos itens de propriedade."],
    ["E", "(Cebraspe/PCDF/2025) O objetivo fundamental da contabilidade, hoje, é fornecer informações que auxiliem a tomada de decisões econômico-financeiras a todos os interessados.", "A banca considerou errado pela generalização 'a todos os interessados': a informação é dirigida aos usuários da contabilidade (internos e externos), e os relatórios para fins gerais têm usuários primários definidos."],
    ["C", "(Cebraspe/CAU-BR/2024) A contabilidade estuda o patrimônio em seus aspectos quantitativo e qualitativo, fornecendo subsídios ao processo de tomada de decisões econômico-financeiras por usuários internos e externos.", "Correto: objeto nos dois aspectos e finalidade informativa."],
    ["C", "(Cebraspe/MP-TO/2024) A contabilidade é a ciência social que estuda e controla o patrimônio das entidades com o objetivo de fornecer informações sobre sua composição e variação que sejam úteis ao tomador de decisão.", "Reúne conceito, objeto e finalidade como no resumo."],
    ["C", "(Cebraspe/ANTT/2024) A razão de ser da contabilidade é oferecer aos agentes econômicos informações úteis para que possam tomar suas decisões.", "Finalidade informativa."],
    ["E", "(Cebraspe/ANTT/2024) Contabilidade geral e contabilidade societária são expressões usadas para popularizar o termo ciência contábil.", "São ramos/aplicações da contabilidade, não apelidos para a ciência contábil."],
    ["C", "(Cebraspe/ANTT/2024) Se um trabalhador controla rigorosamente, em um caderno, todos os seus gastos e as suas rendas, e, com base nesse controle, decide o que lhe convém e o que não lhe convém fazer com seus recursos, então, agindo assim, ele reafirma o objetivo fundamental da contabilidade.", "Controle do patrimônio + informação para decisão. Pessoa física também é campo de aplicação."],
    ["E", "(Cebraspe/Petrobras/2024) Considere que um lote de mesas e cadeiras tenha sido adquirido para uso em uma entidade industrial por meio de um investimento significativo e que essas peças de mobiliário provavelmente serão empregadas nos setores administrativos da empresa por cinco ou mais anos. Nessa situação hipotética, do ponto de vista contábil, esse gasto não é relevante, pois extrapola o objetivo principal da contabilidade, que é controlar custos.", "O objetivo da contabilidade não se limita a controlar custos, e o gasto é relevante: é um ativo imobilizado que integra o patrimônio."],
    ["C", "(Cebraspe/Petrobras/2024) O cumprimento do objetivo da ciência contábil exige o emprego de técnicas cada vez mais sofisticadas para a realização de registro, estimação, organização e sintetização dos dados econômico-financeiros relativos às entidades.", "Técnicas contábeis a serviço do objetivo."],
    ["C", "(Cebraspe/Petrobras/2023) Contabilidade é uma ciência social.", "Conceito do resumo."],
    ["E", "(Cebraspe/Petrobras/2024) O suprimento de bens para a empresa inicia o principal processo da contabilidade, que é o controle dos itens patrimoniais.", "Suprimento de bens é atividade de gestão (compras), não 'processo da contabilidade'. A contabilidade registra os fatos decorrentes."],
    ["E", "(Cebraspe/TCE-AC/2024) Contabilidade é a ciência social que estuda e sistematiza os princípios de tomada de decisão sobre recursos disponíveis ao gerenciamento organizacional.", "Estudar princípios de tomada de decisão é campo da administração/economia. A contabilidade estuda o patrimônio e fornece informações para a decisão."],
    ["C", "(Cebraspe/TCE-AC/2024) Contribuir para a tomada de decisão sobre comprar, vender ou manter instrumento de patrimônio e de dívida das entidades é um dos fins da contabilidade.", "Linguagem da Estrutura Conceitual sobre as decisões dos usuários primários."],
    ["C", "(Cebraspe/Codevasf/2024) A ciência contábil diferencia-se de outras ciências ligadas direta ou indiretamente à gestão das entidades por ter o patrimônio da entidade como objeto de estudo.", "O objeto é o que distingue a contabilidade."],
    ["C", "(Cebraspe/TBG/2023) O objetivo das demonstrações contábeis é fornecer informações úteis para a tomada de decisão econômica pelos usuários dessas informações.", "Correto."],
    ["E", "(Cebraspe/Petrobras/2023) Contabilidade aplicada é sinônima de contabilidade geral visto que ambas se ocupam da aplicação dos métodos, conceitos e princípios contábeis a um ramo da economia.", "A contabilidade geral trata dos princípios gerais; a aplicada adapta-os a um ramo específico (pública, rural, bancária...). Não são sinônimas."],
    ["E", "(Cebraspe/ANP/2022) As ciências contábeis são uma ciência social pertencente à área de conhecimento das ciências humanas.", "Pela classificação usual (CNPq), as ciências contábeis pertencem às <b>ciências sociais aplicadas</b>, e não às ciências humanas."],
    ["C", "(Cebraspe/ANP/2022) Sob a ótica da ciência contábil, sem patrimônio não existe entidade contábil.", "Azienda = gestão + patrimônio."],
    ["C", "(Cebraspe/ANP/2022) Fornecer informações úteis que subsidiem o processo de tomada de decisões econômicas é um dos principais objetivos da contabilidade.", "Correto."]
  ],
  extra: "No LDI, o item 1.3 tem 30 questões; aqui estão as 23 de certo/errado. Faça as de múltipla escolha direto no LDI."
});

;
SEFAZ.add({
  id: "e01-seg-dirtrib",
  arquivo: "s01/seg-direito-tributario.html",
  dia: "Segunda · 21/12",
  duracao: "2h",
  disciplina: "Direito Tributário",
  titulo: "Conceito de tributo, natureza jurídica e classificações",
  estrategia: "Direito Tributário (Prof. Fábio Dutra) → capítulo 1: 1.1 Noções Introdutórias, 1.2 Conceito de Tributos, 1.3 Natureza Jurídica e 1.5 Classificação dos Tributos; questões do 1.6.",
  roteiro: [
    "45 min · Leitura do 1.1, 1.2 e 1.3 no LDI (marque o art. 3º e o art. 4º do CTN).",
    "15 min · Leitura do 1.5 (classificações) e do esquema abaixo.",
    "50 min · Itens desta página (Cebraspe, do item 1.6 do curso).",
    "10 min · Caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 1 do curso do Estratégia.</p>" +
    "<p><b>CTN, art. 3º:</b> tributo é toda prestação <b>pecuniária</b> compulsória, em moeda ou cujo valor nela se possa exprimir, que <b>não constitua sanção de ato ilícito</b>, instituída em <b>lei</b> e cobrada mediante atividade administrativa <b>plenamente vinculada</b>.</p>" + "<div class='ex'><b>Exemplo:</b> o IPVA é pago em dinheiro, é obrigatório para quem tem carro, não pune ato ilícito, foi criado por lei e é cobrado sem que o fisco escolha quem paga: é tributo. A multa de trânsito é sanção, então não é tributo; a tarifa de ônibus é contratual, então também não é.</div>" +
    "<p><b>CTN, art. 4º:</b> a natureza jurídica específica do tributo é definida pelo <b>fato gerador</b>; são irrelevantes a denominação e a destinação legal do produto da arrecadação (regra válida para impostos, taxas e contribuições de melhoria).</p>" + "<div class='ex'><b>Exemplo:</b> uma lei chama de “taxa de segurança” uma cobrança sobre o valor venal de todo imóvel, sem nenhum serviço específico em troca. Pelo fato gerador, é imposto, e o nome e o destino do dinheiro não mudam isso.</div>" +
    "<table><tr><th>Classificação</th><th>Ideia central</th></tr>" +
    "<tr><td>Vinculados × não vinculados</td><td>Taxa e contribuição de melhoria dependem de atuação estatal; imposto não.</td></tr>" +
    "<tr><td>Fiscal, extrafiscal, parafiscal</td><td>Arrecadar; intervir na economia/induzir condutas; arrecadar para entidade que não é o ente instituidor.</td></tr>" +
    "<tr><td>Progressivo × regressivo</td><td>Progressivo pesa mais em quem tem mais renda; tributos sobre consumo tendem a ser regressivos.</td></tr>" +
    "<tr><td>Direto × indireto</td><td>Indireto: o ônus é repassado ao contribuinte de fato (ICMS, IPI).</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> <br><i>Vinculação</i>: a taxa de emissão de passaporte depende de um serviço prestado ao contribuinte (vinculado); o imposto de renda não depende de nada que o Estado faça por ele (não vinculado)<br><i>Finalidade</i>: o IR serve para arrecadar (fiscal); a União aumenta o imposto de importação de carros para proteger a indústria nacional (extrafiscal); a anuidade do Conselho Regional de Contabilidade vai para o próprio conselho, e não para a União, que a instituiu (parafiscal)<br><i>Repercussão</i>: o IR descontado no contracheque é suportado pelo próprio assalariado (direto); o ICMS embutido no preço do arroz é recolhido pelo supermercado, mas pago de fato pelo consumidor (indireto)<br><i>Progressividade</i>: o IR cobra alíquota maior de quem ganha mais (progressivo); o ICMS do arroz é o mesmo para o rico e para o pobre, mas pesa muito mais no orçamento de quem ganha pouco (regressivo)</div>" +
    "<p class='dica'>Teoria pentapartida (STF): impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais. Multa nunca é tributo.</p>" + "<div class='ex'><b>Exemplo:</b> o IPTU (imposto), a taxa de coleta de lixo (taxa), a cobrança pelo asfaltamento que valorizou a rua (contribuição de melhoria), um empréstimo compulsório para enfrentar uma calamidade e a contribuição ao INSS (contribuição especial). Já a multa por atraso no pagamento do IPTU não é tributo de espécie nenhuma.</div>",
  questoes: [
    ["E", "(Cebraspe/Infra S.A./2026) O conceito de tributo, conforme o Código Tributário Nacional, abrange as sanções por atos ilícitos (multas), desde que estas tenham natureza pecuniária, sejam instituídas por lei e cobradas mediante atividade administrativa plenamente vinculada.", "O art. 3º exclui expressamente a sanção de ato ilícito. Multa não é tributo."],
    ["C", "(Cebraspe/CAU-MG/2025) O tributo é uma obrigação pecuniária imposta por lei, sem natureza de sanção, enquanto o imposto é uma espécie tributária não vinculada, cuja cobrança independe de qualquer contraprestação direta ao contribuinte.", "Art. 3º e art. 16 do CTN."],
    ["C", "(Cebraspe/Sefaz-RR/2023) Constitui elemento essencial do conceito de tributo o fato de este ser uma obrigação pecuniária compulsória.", "Prestação pecuniária compulsória: núcleo do art. 3º."],
    ["C", "(Cebraspe/Sefin Fortaleza/2023) O tributo não se confunde com punição por ato ilícito.", "Correto."],
    ["E", "(Cebraspe/Petrobras/2023) Impostos, taxas e multas são tipos de tributos que podem ser instituídos por qualquer ente federativo, respeitadas as restrições legais.", "Multa não é tributo."],
    ["C", "(Cebraspe/Sefin Fortaleza/2023) Uma estrutura tributária progressiva melhora a distribuição de renda.", "Quem ganha mais paga proporcionalmente mais."],
    ["C", "(Cebraspe/Sefin Fortaleza/2023) Sistemas tributários que privilegiam impostos indiretos, como os impostos de consumo, são considerados regressivos.", "O consumo pesa mais, proporcionalmente, na renda de quem ganha menos."],
    ["C", "(Cebraspe/Sefin Fortaleza/2023) Na categoria de impostos regressivos, pessoas com menor renda são tributadas com maior intensidade do que pessoas com maior renda.", "Definição de regressividade."],
    ["C", "(Cebraspe/Sefaz-CE/2021) O efeito extrafiscal de um tributo pode tanto ser uma decorrência secundária da tributação como ser deliberadamente planejado para dissuadir ou estimular certas condutas econômicas.", "Todo tributo tem algum efeito extrafiscal; em alguns ele é o objetivo principal."],
    ["C", "(Cebraspe/PF/2025) Embora não esteja previsto expressamente no Código Tributário Nacional como imposto, taxa ou contribuição de melhoria, a CSLL é um tipo de tributo constitucionalmente previsto e atende ao princípio da legalidade.", "Contribuição social (art. 195 da CF): espécie autônoma na teoria pentapartida."],
    ["C", "(Cebraspe/CAU-MG/2025) As anuidades cobradas pelos conselhos de fiscalização têm natureza jurídica de tributo, estando situadas no âmbito da competência exclusiva da União para edição de contribuições corporativas.", "Contribuições de interesse das categorias profissionais (art. 149 da CF). Exceção: OAB."],
    ["E", "(Cebraspe/CAU-MG/2025) Segundo a jurisprudência do STF, é legítimo aos conselhos de fiscalização suspender o registro profissional quando verificada a inadimplência reiterada das anuidades.", "O STF considera essa suspensão sanção política inconstitucional: a cobrança deve ser feita pelos meios próprios."],
    ["C", "(Cebraspe/ANM/2025) Em caso de déficit atuarial nos sistemas de custeio de regime próprio de previdência social, a contribuição ordinária dos aposentados e pensionistas poderá incidir sobre o valor dos proventos de aposentadoria e de pensões que supere o salário mínimo.", "Art. 149, §1º-A, da CF (EC 103/2019)."],
    ["C", "(Cebraspe/TCE-RJ/2023) Para o custeio do regime de previdência social, o estado do Rio de Janeiro pode cobrar contribuição de aposentados e pensionistas sobre o valor dos proventos de aposentadoria e de pensões que supere o salário-mínimo.", "Mesmo fundamento: art. 149, §1º-A, quando houver déficit atuarial."],
    ["E", "(Cebraspe/STM/2025) É competência comum à União, aos estados e ao Distrito Federal a instituição de contribuições sociais e de interesse das categorias profissionais ou econômicas.", "Competência exclusiva da União (art. 149). Estados, DF e municípios só instituem a previdenciária de seus servidores."],
    ["C", "(Cebraspe/Seplan-RR/2023) Ainda que auferidos por particulares, os emolumentos pagos aos cartórios extrajudiciais constituem tributo da espécie taxa, conforme decisão do STF.", "Custas e emolumentos têm natureza de taxa (STF, ADI 1.378)."]
  ],
  extra: "O item 1.6 do curso tem mais questões, incluindo as de múltipla escolha: resolva o restante no LDI."
});

;
SEFAZ.add({
  id: "e01-seg-port",
  arquivo: "s01/seg-portugues.html",
  dia: "Segunda · 21/12",
  duracao: "30 min",
  disciplina: "Português",
  titulo: "Acentuação gráfica: regras gerais (oxítonas, paroxítonas, proparoxítonas)",
  estrategia: "Português (Prof. Felipe Luccas e equipe) → capítulo 1: 1.4 Regras Gerais de Acentuação (teoria) e 1.14 Questões Comentadas.",
  roteiro: [
    "10 min · Leitura do 1.4 no LDI (ou só o esquema abaixo, se já domina).",
    "15 min · Itens desta página (do item 1.14 do curso).",
    "5 min · Anote no caderno de erros a regra de cada erro."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 1 do curso do Estratégia.</p>" +
    "<table><tr><th>Tonicidade</th><th>Acentua quando</th><th>Exemplos</th></tr>" +
    "<tr><td>Proparoxítona</td><td><b>Sempre</b></td><td>cérebro, técnica, pássaro</td></tr>" +
    "<tr><td>Paroxítona</td><td>Termina em l, n, r, x, ps, ã(s), ão(s), i(s), u(s), um, uns, on(s) e <b>ditongo oral</b> (crescente ou decrescente)</td><td>incrível, açúcar, ciência, médio, diária</td></tr>" +
    "<tr><td>Oxítona</td><td>Termina em a(s), e(s), o(s), em, ens</td><td>será, prevê, também, parabéns</td></tr>" +
    "<tr><td>Monossílabo tônico</td><td>Termina em a(s), e(s), o(s)</td><td>já, é, pó</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> ache a sílaba tônica e olhe a terminação. “Jacaré” é oxítona em e: acento. “Caráter” é paroxítona em r: acento. “Tributo” é paroxítona em o: sem acento. “Lâmpada” é proparoxítona: sempre acento. “Pé” é monossílabo tônico em e: acento.</div>" +
    "<p class='dica'>Após o Acordo: paroxítonas com ditongo aberto <b>ei/oi</b> perderam o acento (ideia, assembleia, Europeia, heroico). Nas oxítonas e monossílabos, o ditongo aberto continua acentuado (herói, céu, dói).</p>" + "<div class='ex'><b>Exemplo:</b> “A assembleia aprovou a ideia” (sem acento) × “Os papéis do herói” (com acento).</div>",
  questoes: [
    ["C", "(Adaptada) Os vocábulos “psicológica” e “únicas” são proparoxítonos e por isso recebem acento agudo.", "Toda proparoxítona é acentuada."],
    ["C", "(Adaptada) Na expressão “União Europeia”, a segunda palavra perdeu o acento agudo, como também ocorre com os vocábulos assembleia e ideia.", "Paroxítonas com ditongo aberto ei perderam o acento no Acordo de 2009."],
    ["E", "(Adaptada) Os vocábulos “diária” e “países” são acentuados de acordo com a mesma regra de acentuação.", "Diária: paroxítona terminada em ditongo. Países: i tônico em hiato."],
    ["C", "(Quadrix/2020) Os vocábulos “José”, “está” e “prevê” são acentuados graficamente de acordo com a mesma regra de acentuação gráfica.", "Todas são oxítonas terminadas em e/a."],
    ["C", "(Adaptada) “Será que têm bagagem suficiente para criticar?”: “será” recebe acento por se tratar de uma oxítona terminada em “a”.", "Correto."],
    ["C", "(Adaptada) “É incrível e, ao mesmo tempo, muito preocupante.”: “incrível” recebe o acento por corresponder a uma paroxítona terminada em “l”.", "Correto."],
    ["E", "(Quadrix/2020) A mesma regra explica a acentuação gráfica dos vocábulos “açúcar”, “substância”, “óleo” e “técnicas”.", "Açúcar: paroxítona em r. Substância e óleo: paroxítonas em ditongo. Técnicas: proparoxítona."],
    ["E", "(Quadrix/2020) As palavras “pássaros”, “aquático” e “poluídas” são acentuadas de acordo com a mesma regra de acentuação gráfica.", "Pássaros e aquático: proparoxítonas. Poluídas: i tônico em hiato."],
    ["E", "(Adaptada) As palavras cérebro, ergométrica e evidências são acentuadas porque são proparoxítonas.", "Evidências é paroxítona terminada em ditongo."],
    ["C", "(Adaptada) As palavras “ciência”, “médio” e “cerimônia” possuem a mesma justificativa para a sua acentuação gráfica.", "Paroxítonas terminadas em ditongo."],
    ["C", "(Adaptada) Os vocábulos “remédios” e “farmácia” são acentuados pela mesma regra.", "Paroxítonas terminadas em ditongo."],
    ["C", "(Adaptada) São exemplos de palavras oxítonas acentuadas graficamente: “também”, “permitirá” e “elevará”.", "Oxítonas em em e em a."],
    ["E", "(Adaptada) O vocábulo “perenes” é uma paroxítona e pode ser classificado como polissílabo.", "Pe-re-nes: trissílabo."],
    ["E", "(Adaptada) Assim como o vocábulo “remédios”, a forma verbal da oração “Eu sempre remédio a situação lá em casa” também está corretamente acentuada.", "O verbo remediar: eu remedio (paroxítona terminada em o, sem acento)."],
    ["C", "(Adaptada) Todas as palavras seguintes seguem a mesma regra de acentuação gráfica: arquitetônica, agronômico, tecnológico, científico, ética, últimas.", "Todas proparoxítonas."],
    ["E", "(Adaptada) Se a forma verbal “fabrico” não é acentuada, logo também não se deve acentuar o substantivo fabrica.", "O substantivo é fábrica, proparoxítona, sempre acentuada."]
  ],
  extra: "Itens adaptados pela equipe do Estratégia (multibancas, convertidos para certo/errado). O item 1.14 tem mais questões de múltipla escolha no LDI."
});

;
SEFAZ.add({
  id: "e01-ter-ltc",
  arquivo: "s01/ter-ltc-reforma.html",
  dia: "Terça · 22/12",
  duracao: "2h30",
  disciplina: "Legislação Tributária (LTC)",
  titulo: "Reforma Tributária (EC 132/2023), parte 1: IBS e CBS na Constituição",
  estrategia: "Direito Tributário (Prof. Fábio Dutra) → capítulo 17: 17.1 Imposto sobre Bens e Serviços (teoria) e 17.2 Questões Multibancas.",
  roteiro: [
    "60 min · Leitura do 17.1 no LDI, com a CF aberta no art. 156-A.",
    "15 min · Esquema abaixo.",
    "15 min · Itens desta página (os de certo/errado do 17.2).",
    "50 min · No LDI, as questões de múltipla escolha do 17.2: o curso tem poucas de certo/errado sobre a Reforma, então estas são o treino principal da sessão.",
    "10 min · Caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 17 do curso do Estratégia.</p>" +
    "<table><tr><th>Tributo</th><th>Competência</th><th>Substitui</th></tr>" +
    "<tr><td>IBS (art. 156-A)</td><td><b>Compartilhada</b>: estados, DF e municípios, por lei complementar</td><td>ICMS e ISS</td></tr>" +
    "<tr><td>CBS (art. 195, V)</td><td>União</td><td>PIS e Cofins</td></tr>" +
    "<tr><td>Imposto Seletivo (art. 153, VIII)</td><td>União</td><td>Parte do IPI; incide sobre bens e serviços prejudiciais à saúde ou ao meio ambiente</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> uma lata de refrigerante vendida hoje carrega ICMS (estadual), IPI (federal), PIS e Cofins. Quando a transição terminar, a mesma venda terá IBS (estado e município de destino), CBS (União) e, por ser bebida açucarada, Imposto Seletivo. Já um corte de cabelo, que hoje paga ISS, passará a pagar IBS e CBS, mas não IS.</div>" +
    "<ul><li>IBS: incidência ampla (bens materiais, imateriais e serviços), <b>não cumulatividade plena</b>, cobrança <b>por fora</b>, princípio do <b>destino</b>.<div class='ex'><b>Exemplo:</b> um software vendido por download sofre IBS sem a velha briga entre ICMS e ISS. Uma padaria credita o IBS pago na farinha, na conta de luz e no forno novo (não cumulatividade plena). Um produto de R$ 100,00 com IBS de 10% (alíquota hipotética) custa R$ 110,00, com o imposto somado ao preço (por fora). E na compra on-line feita do DF a uma loja de São Paulo, o IBS fica com o DF (destino).</div></li>" +
    "<li>Alíquota do IBS = soma da alíquota do estado com a do município de destino; cada ente fixa a sua por lei específica.<div class='ex'><b>Exemplo:</b> se o estado de Goiás fixar 10% e Goiânia 8% (números hipotéticos), uma venda para um consumidor de Goiânia paga 18% de IBS, venha a mercadoria de onde vier. No DF, que acumula as competências estadual e municipal, vale a alíquota fixada pela lei distrital.</div></li>" +
    "<li>IBS e CBS seguem as <b>mesmas regras</b> de fato gerador, base de cálculo, hipóteses de não incidência, imunidades, regimes específicos e sujeitos passivos (art. 149-B).<div class='ex'><b>Exemplo:</b> na venda de um celular por uma loja do DF, o fato gerador, a base de cálculo e o contribuinte são os mesmos para o IBS e para a CBS; se a venda é imune para um, é também para o outro. Muda só a alíquota e quem recebe: o IBS vai para o DF, a CBS para a União (“IVA dual”).</div></li>" +
    "<li>Comitê Gestor do IBS: arrecada, compensa e distribui o produto entre os entes.<div class='ex'><b>Exemplo:</b> a loja de São Paulo que vende a geladeira para o cliente do DF recolhe o IBS uma vez; o Comitê Gestor confere os créditos da loja e repassa o valor ao DF, destino da venda.</div></li></ul>",
  questoes: [
    ["C", "(Cebraspe/Câmara de Maceió/2024) A CF, conforme modificações implementadas pela Reforma Tributária, determina que lei complementar instituirá imposto sobre bens e serviços de competência compartilhada entre estados, Distrito Federal e municípios, o qual será cobrado pelo somatório das alíquotas do estado e do município destinatários da operação.", "Art. 156-A, caput e §1º, VI."],
    ["C", "(Cebraspe/MPO/2024) A Reforma Tributária aprovada em 2023 simplifica a cobrança dos tributos federais, estaduais e municipais; com isso, espera-se que haja aumento de produtividade e, consequentemente, redução de custos para consumidores e produtores.", "É o objetivo declarado da EC 132: simplificar a tributação do consumo."]
  ],
  extra: "Complete com as questões de múltipla escolha do 17.2 no LDI."
});

;
SEFAZ.add({
  id: "e01-ter-aud",
  arquivo: "s01/ter-auditoria.html",
  dia: "Terça · 22/12",
  duracao: "2h",
  disciplina: "Auditoria Fiscal",
  titulo: "Conceitos iniciais e classificação da auditoria",
  estrategia: "Auditoria Fiscal (Profs. Guilherme Sant'Anna e Tonyvan de Carvalho) → capítulo 1: 1.1 Motivação da Aula, 1.2 Classificação da Auditoria e 1.5 Resumo em Mapas e Esquemas.",
  roteiro: [
    "15 min · 1.1 Motivação da Aula (questões subjetivas) no LDI.",
    "60 min · Leitura do 1.2 Classificação da Auditoria.",
    "15 min · 1.5 Resumo em mapas e o esquema abaixo.",
    "25 min · No LDI, as questões 1 a 18 do item 1.4 (FGV e FCC, múltipla escolha).",
    "5 min · Caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 1 do curso do Estratégia.</p>" +
    "<table><tr><th>Critério</th><th>Tipos</th></tr>" +
    "<tr><td>Quem executa</td><td><b>Externa/independente</b> (sem vínculo, emite opinião para terceiros) × <b>interna</b> (empregado ou terceirizado, assessora a administração).</td></tr>" +
    "<tr><td>Objeto</td><td>Demonstrações contábeis, conformidade (compliance), operacional/desempenho, sistemas, fiscal/tributária.</td></tr>" +
    "<tr><td>Natureza do trabalho</td><td><b>Asseguração razoável</b> (auditoria: opinião em forma positiva) × <b>limitada</b> (revisão: conclusão em forma negativa).</td></tr>" +
    "<tr><td>Normas</td><td>NBC TA (auditoria independente), NBC TI/PI (interna), NBC TR (revisão), NBC PA (profissional).</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> <br><i>Quem executa</i>: a firma independente contratada para auditar o balanço anual de uma companhia aberta e publicar sua opinião é auditoria externa; a equipe de empregados que testa o processo de compras ao longo do ano é auditoria interna.<br><i>Objeto</i>: examinar o balanço é auditoria de demonstrações; ver se uma secretaria seguiu a Lei de Licitações é conformidade; avaliar se a merenda escolar atinge as metas com bom uso do dinheiro é operacional; testar o sistema de folha de pagamento é auditoria de sistemas; o auditor da Receita do DF que confere o ICMS de um atacadista faz auditoria fiscal.<br><i>Natureza</i>: na auditoria anual, o relatório diz “em nossa opinião, as demonstrações apresentam adequadamente…” (razoável, forma positiva); na revisão do balanço trimestral, diz “não temos conhecimento de nenhum fato que nos leve a acreditar que…” (limitada, forma negativa).<br><i>Normas</i>: o auditor independente segue as NBC TA para planejar e opinar e a NBC PA sobre independência (não pode ter ações da cliente); a auditoria interna segue NBC TI/PI; a revisão do trimestral, a NBC TR.</div>" +
    "<p class='dica'>Diferença que mais cai: o auditor externo dá opinião sobre as demonstrações; o interno avalia controles e processos para a administração, com independência em relação às áreas que examina, mas não à entidade.</p>" + "<div class='ex'><b>Exemplo:</b> a auditoria interna de um banco examina o setor de crédito e pode apontar falhas do gerente de lá, porque não responde a ele. Mas os auditores internos são empregados do banco e reportam ao conselho ou ao comitê de auditoria. Já a firma externa não tem vínculo nenhum com o banco e dá sua opinião para acionistas e mercado.</div>",
  questoes: [],
  extra: "No curso do Estratégia, as questões deste capítulo são da FGV e da FCC, de múltipla escolha, e não do Cebraspe. Por isso esta página não tem itens de certo/errado: o treino está no item 1.4 do LDI."
});

;
SEFAZ.add({
  id: "e01-qua-contab",
  arquivo: "s01/qua-contabilidade.html",
  dia: "Quarta · 23/12",
  duracao: "2h",
  disciplina: "Contabilidade Geral",
  titulo: "Patrimônio: ativo, passivo, PL e situações líquidas",
  estrategia: "Contabilidade Geral e Avançada (Prof. Gilmar Possati) → capítulo 2: 2.1 Patrimônio (teoria) e 2.2 Questões Comentadas Cebraspe.",
  roteiro: [
    "45 min · Teoria 2.1 no LDI.",
    "60 min · Resolva os itens desta página (questões reais do item 2.2).",
    "15 min · Faça no LDI as 8 questões de múltipla escolha do item 2.2 e anote os erros."
  ],
  resumo:
    "<p class='sub'>Esquema dos pontos do capítulo 2 que mais aparecem nas questões selecionadas pelo professor.</p>" +
    "<table><tr><th>Conceito</th><th>Definição cobrada</th></tr>" +
    "<tr><td>Ativo (CPC 00)</td><td>Recurso econômico <b>presente</b>, <b>controlado</b> pela entidade, resultante de <b>eventos passados</b>. Controle, não propriedade.</td></tr>" +
    "<tr><td>Passivo (CPC 00)</td><td><b>Obrigação presente</b> de transferir recurso econômico, resultante de eventos passados.</td></tr>" +
    "<tr><td>Patrimônio líquido</td><td><b>Participação residual</b> nos ativos após deduzir todos os passivos. PL = A − P.</td></tr>" +
    "<tr><td>Origens x aplicações</td><td>Ativo = aplicações. Passivo + PL = origens (fontes de financiamento).</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> uma empresa compra um caminhão financiado com alienação fiduciária: até a quitação o banco é o proprietário, mas quem usa e controla o caminhão é a empresa, então ele é ativo dela (controle, não propriedade). Os salários de dezembro, a pagar em janeiro, são passivo (obrigação presente de evento passado). Se os sócios colocam R$ 50 mil e o banco empresta R$ 30 mil (origens), e a empresa compra R$ 60 mil em máquinas e guarda R$ 20 mil (aplicações), ativo = R$ 80 mil = passivo de 30 + PL de 50.</div>" +
    "<h3>Situações líquidas</h3><table><tr><th>Situação</th><th>Equação</th><th>Leitura</th></tr>" +
    "<tr><td>Positiva (superavitária)</td><td>A &gt; P, PL &gt; 0</td><td>Ativo paga as dívidas e sobra para os sócios.</td></tr>" +
    "<tr><td>Nula</td><td>A = P, PL = 0</td><td>Ativo paga só as dívidas com terceiros; nada sobra para o capital próprio.</td></tr>" +
    "<tr><td>Negativa (passivo a descoberto)</td><td>A &lt; P, PL &lt; 0</td><td>Ativo insuficiente para pagar terceiros. Ocorre quando os prejuízos acumulados superam o capital e as demais contas do PL. Escreve-se também A + |PL| = P.</td></tr>" +
    "<tr><td>Inexistência de passivo</td><td>P = 0, A = PL</td><td>Única situação em que o PL iguala o ativo; ele nunca o supera.</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> ativo de R$ 33 mil e passivo de R$ 15 mil: PL de R$ 18 mil (positiva). Ativo de R$ 15 mil e passivo de R$ 15 mil: PL zero (nula). Ativo de R$ 10 mil e passivo de R$ 15 mil: PL de −R$ 5 mil (passivo a descoberto; 10 + 5 = 15). Sem dívidas e com ativo de R$ 18 mil: PL = A = R$ 18 mil.</div>" +
    "<p class='dica'>Pegadinhas da banca: (1) A = P é situação <b>nula</b>, não passivo a descoberto; (2) no passivo a descoberto o PL existe, só que é <b>negativo</b>; (3) a situação líquida nunca é maior que o ativo total.</p>" + "<div class='ex'><b>Exemplo:</b> num item que diga que “ativo de R$ 15 mil e passivo de R$ 15 mil caracterizam passivo a descoberto”, a resposta é errado: a situação é nula. E um PL de R$ 40 mil com ativo de R$ 30 mil é impossível, porque o passivo não pode ser negativo.</div>",
  questoes: [
    ["C", "(Cebraspe/TRF6/2025) Uma situação patrimonial de passivo a descoberto ocorre quando o ativo é insuficiente para cobrir todos os compromissos com terceiros assumidos pela entidade.", "A < P: PL negativo."],
    ["C", "(Cebraspe/PCDF/2025) Verifica-se uma situação líquida positiva caso haja, no balanço patrimonial de uma entidade, apenas os saldos: caixa e equivalentes R$ 10.000; contas a receber R$ 25.000; contas a pagar R$ 15.000; patrimônio líquido R$ 20.000.", "A = 35.000; P = 15.000; PL = 20.000 > 0."],
    ["C", "(Cebraspe/PCDF/2025) Ativo + patrimônio líquido < passivo exigível é uma expressão que sintetiza a situação de passivo a descoberto.", "Como PL = A − P, temos A + PL = 2A − P. A desigualdade 2A − P < P equivale a A < P, que é o passivo a descoberto."],
    ["E", "(Cebraspe/PCDF/2025) No cotidiano das entidades contábeis, é impossível ocorrer uma situação patrimonial expressa por ativos + |passivos| = patrimônio líquido, em que |x| representa o valor absoluto de x.", "Se o passivo for zero, A + 0 = PL: a situação é possível (inexistência de passivo)."],
    ["C", "(Cebraspe/CAU-BR/2024) Ativos são recursos controlados pela entidade, decorrentes de eventos passados e capazes de produzir benefícios econômicos.", "Definição do CPC 00."],
    ["C", "(Cebraspe/CAU-BR/2024) O patrimônio líquido representa a participação residual nos ativos de uma entidade após serem deduzidas todas as suas obrigações presentes de transferir recursos econômicos a terceiros.", "Definição do CPC 00."],
    ["E", "(Cebraspe/MP-TO/2024) Em uma entidade em que o total de passivos se iguala ao total de seus ativos, ocorre o chamado passivo a descoberto.", "A = P é situação líquida nula."],
    ["C", "(Cebraspe/CAU-BR/2024) O patrimônio líquido de uma organização se refere ao conjunto de bens e direitos da organização, deduzido o total de obrigações.", "PL = (bens + direitos) − obrigações."],
    ["C", "(Cebraspe/CAU-BR/2024) No balanço patrimonial, o ativo representa as aplicações de recursos, enquanto o passivo e o patrimônio líquido revelam as fontes que financiam as referidas aplicações.", "Origens e aplicações."],
    ["C", "(Cebraspe/ANTT/2024) Passivo a descoberto é a situação na qual os prejuízos acumulados pela empresa superam os capitais investidos pelos sócios e os demais itens que integram o patrimônio líquido.", "É como o PL fica negativo na prática."],
    ["C", "(Cebraspe/Dataprev/2023) Ativos são os recursos econômicos presentes, decorrentes de eventos passados, que se encontram sob o controle de uma entidade.", "CPC 00 (R2)."],
    ["C", "(Cebraspe/DPU/2015) Havendo liquidação de empresa em situação líquida nula ou equilibrada, o seu ativo será suficiente apenas para o pagamento das dívidas com terceiros, não sendo suficiente para o pagamento do capital próprio.", "A = P: paga os terceiros e nada resta aos sócios."],
    ["E", "(Cebraspe/Telebras/2015) A situação líquida nula ocorre caso o passivo seja igual ao patrimônio líquido.", "Situação nula: ativo igual ao passivo (PL = 0)."],
    ["C", "(Cebraspe/Telebras/2015) A situação líquida patrimonial será sempre positiva caso o patrimônio líquido seja positivo.", "Situação líquida é o próprio PL."],
    ["E", "(Cebraspe/Telebras/2015) O passivo a descoberto ocorre quando o ativo é igual ao passivo, fazendo com que o patrimônio líquido seja zero.", "Isso é situação nula."],
    ["E", "(Cebraspe/TCE-ES/2012) Denomina-se passivo a descoberto a situação em que o total de exigibilidades supera o total de bens e direitos, implicando na inexistência de patrimônio líquido.", "O PL existe e é negativo; inexistência de PL seria situação nula."],
    ["C", "(Cebraspe/TCE-RN/2015) A existência de saldo total de passivo maior que o saldo total de ativo configura que o direito dos sócios é negativo.", "PL negativo."],
    ["C", "(Cebraspe/TRT21/2010) Muitas são as condições em que a equação patrimonial de uma entidade pode apresentar-se, mas em nenhuma hipótese a situação líquida pode ser maior do que o ativo total.", "No máximo PL = A (quando P = 0)."]
  ],
  extra: "No LDI, o item 2.2 tem 26 questões: aqui estão as 18 de certo/errado. As 8 de múltipla escolha (Estrutura Conceitual e equação patrimonial) ficam para fazer no LDI."
});

;
SEFAZ.add({
  id: "e01-qua-dirtrib",
  arquivo: "s01/qua-direito-tributario.html",
  dia: "Quarta · 23/12",
  duracao: "2h",
  disciplina: "Direito Tributário",
  titulo: "Espécies tributárias: impostos, taxas, contribuição de melhoria, empréstimo compulsório e contribuições",
  estrategia: "Direito Tributário (Prof. Fábio Dutra) → capítulo 1: 1.4 Espécies de Tributos (teoria) e questões do 1.6.",
  roteiro: [
    "50 min · Leitura do 1.4 no LDI (CTN arts. 16, 77, 81 e CF arts. 145, 148, 149).",
    "55 min · Itens desta página.",
    "15 min · Caderno de erros e revisão D+1 dos itens de segunda."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no item 1.4 do curso do Estratégia.</p>" +
    "<table><tr><th>Espécie</th><th>Fato gerador / regra-chave</th></tr>" +
    "<tr><td>Imposto (CTN 16)</td><td>Situação <b>independente</b> de atividade estatal específica. Não vinculado.</td></tr>" +
    "<tr><td>Taxa (CTN 77; CF 145, II)</td><td><b>Poder de polícia</b> ou serviço público <b>específico e divisível</b>, utilizado efetiva <b>ou potencialmente</b>. Não pode ter base de cálculo própria de imposto (CF 145, §2º).</td></tr>" +
    "<tr><td>Contribuição de melhoria (CTN 81)</td><td>Valorização imobiliária decorrente de <b>obra pública</b>. Limites: custo total da obra e acréscimo de valor de cada imóvel.</td></tr>" +
    "<tr><td>Empréstimo compulsório (CF 148)</td><td>Só a <b>União</b>, por <b>lei complementar</b>: calamidade pública, guerra externa ou sua iminência; investimento público urgente e de relevante interesse nacional.</td></tr>" +
    "<tr><td>Contribuições especiais (CF 149)</td><td>Sociais, CIDE e corporativas: competência da <b>União</b>. Previdenciária dos servidores: todos os entes. COSIP: municípios e DF (149-A).</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> <br><i>Imposto</i>: João paga IPVA porque tem carro, não porque o DF fez algo por ele<br><i>Taxa</i>: a licença de funcionamento de um restaurante (poder de polícia) e a coleta de lixo de cada casa (serviço específico e divisível); uma taxa de lixo calculada sobre o valor venal, base do IPTU, seria inválida<br><i>Contribuição de melhoria</i>: a prefeitura asfalta uma rua e as casas se valorizam; se a obra custou R$ 1 milhão e uma casa valorizou R$ 20 mil, a arrecadação total não passa de R$ 1 milhão e aquela casa não paga mais que R$ 20 mil<br><i>Empréstimo compulsório</i>: a União, por lei complementar, cobra para socorrer vítimas de enchentes graves; um estado não poderia, nem a União por medida provisória<br><i>Contribuições especiais</i>: a contribuição das empresas ao INSS e a Cide-Combustíveis são da União; o DF cobra de seus servidores a contribuição para a previdência própria; a COSIP vem na conta de luz</div>" +
    "<p class='dica'>Iluminação pública não pode ser taxa (SV 41): o serviço é indivisível. Por isso existe a COSIP.</p>" + "<div class='ex'><b>Exemplo:</b> não dá para medir quanto cada morador usa da luz da rua, então uma “taxa de iluminação pública” é inconstitucional. O município cobra a COSIP na conta de luz, que é contribuição, não taxa.</div>",
  questoes: [
    ["E", "(Cebraspe/CAU-MG/2025) As taxas e as contribuições de melhoria possuem a mesma natureza jurídica, uma vez que ambas são tributos vinculados, exigidos como contraprestação direta por serviços públicos específicos e divisíveis.", "Ambas são vinculadas, mas a contribuição de melhoria decorre de obra pública com valorização imobiliária, não de serviço."],
    ["C", "(Cebraspe/INPI/2024) As taxas têm como fato gerador o exercício regular do poder de polícia, ou a utilização, efetiva ou potencial, de serviço público específico e divisível, prestado ao contribuinte ou posto à sua disposição.", "Texto do art. 77 do CTN."],
    ["C", "(Cebraspe/CGE-RJ/2024) A cobrança de taxa como contraprestação pelo serviço público de iluminação pública não encontra amparo constitucional, ante a indivisibilidade do serviço.", "Súmula Vinculante 41."],
    ["E", "(Cebraspe/Petrobras/2023) Para facilitar a gestão tributária, um imposto e uma taxa podem ter a mesma base de cálculo.", "Vedado pelo art. 145, §2º, da CF e art. 77, parágrafo único, do CTN."],
    ["C", "(Cebraspe/Petrobras/2023) Um tributo recolhido com a finalidade de custear a prestação de um serviço público é uma taxa.", "O Cebraspe considerou certo na linha do art. 77 (serviço público específico e divisível)."],
    ["C", "(Cebraspe/Sefin Fortaleza/2023) A União pode instituir empréstimo compulsório, mediante lei complementar, para atender a despesas extraordinárias decorrentes de calamidade pública, de guerra externa ou de sua iminência.", "Art. 148, I, da CF."],
    ["E", "(Cebraspe/Sefin Fortaleza/2023) O tributo cobrado em razão do exercício do poder de polícia pela União, pelos estados e pelos municípios é chamado de contribuição de melhoria.", "É taxa."],
    ["E", "(Cebraspe/Sefaz-AL/2021) No caso específico dos impostos, a União só pode fixar ou alterar as respectivas alíquotas de tributação por meio de lei em sentido estrito.", "II, IE, IPI e IOF podem ter alíquotas alteradas pelo Executivo, nos limites da lei (art. 153, §1º)."],
    ["E", "(Cebraspe/Sefaz-AL/2021) As taxas, por não possuírem cunho sinalagmático, podem ser instituídas com a finalidade específica de cumprimento de funções extrafiscais.", "Taxas têm caráter contraprestacional (sinalagmático) e finalidade fiscal: custear a atividade estatal."],
    ["C", "(Cebraspe/Sefaz-AL/2021) A contribuição de melhoria deve ser instituída para cada obra, demandando-se lei específica para a sua instituição.", "Posição adotada pela banca e pela doutrina majoritária."],
    ["C", "(Cebraspe/Sefaz-AL/2021) A União pode instituir empréstimos compulsórios, desde que mediante lei complementar.", "Art. 148 da CF."],
    ["C", "(Cebraspe/Sefaz-AL/2019) Os impostos são tributos não vinculados cuja obrigação tem como fato gerador uma situação independente de qualquer atividade estatal específica relativa ao contribuinte.", "Art. 16 do CTN."],
    ["E", "(Cebraspe/Sefaz-AL/2019) O conceito de taxa pressupõe a utilização efetiva de serviços públicos específicos e divisíveis, ou o exercício do regular poder de polícia.", "A utilização pode ser efetiva ou potencial."],
    ["E", "(Cebraspe/CGE-RJ/2024) É legítima a instituição, pelos estados, de contribuição de intervenção no domínio econômico que esteja atrelada à exploração de petróleo realizada no respectivo território.", "CIDE é de competência exclusiva da União."],
    ["E", "(Cebraspe/TCE-RJ/2022) Tanto a União quanto os estados e os municípios podem instituir contribuições de intervenção no domínio econômico, sendo cada ente limitado, todavia, à sua área de atuação.", "Só a União institui CIDE."],
    ["E", "(Cebraspe/Embrapa/2025) O STF reconheceu a legitimidade da contribuição ao INCRA, assentada a natureza de contribuição de intervenção sobre o domínio econômico, exceto no que diz respeito à cobrança em face das empresas urbanas, uma vez que a referida espécie tributária exige relação direta entre o contribuinte e a atuação estatal patrocinada pelo tributo.", "O STF validou a cobrança também das empresas urbanas: CIDE não exige referibilidade direta."]
  ],
  extra: "Complete no LDI as questões de múltipla escolha do 1.6."
});

;
SEFAZ.add({
  id: "e01-qua-port",
  arquivo: "s01/qua-portugues.html",
  dia: "Quarta · 23/12",
  duracao: "30 min",
  disciplina: "Português",
  titulo: "Acentuação: hiato, acentos diferenciais e hífen",
  estrategia: "Português (Prof. Felipe Luccas e equipe) → capítulo 1: 1.5 Hiato, 1.6 Acentos Diferenciais e 1.7 Hífen (teoria); questões 1.15, 1.16 e 1.17.",
  roteiro: [
    "10 min · Leitura do 1.5, 1.6 e 1.7 no LDI.",
    "15 min · Itens desta página.",
    "5 min · Caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 1 do curso do Estratégia.</p>" +
    "<ul><li><b>Hiato</b>: acentua-se o i/u tônico que fica sozinho na sílaba (ou com s): saída, saúde, raízes, país, reúne. Não se acentua se vier seguido de nh (rainha) ou se for paroxítona com ditongo antes (feiura).<div class='ex'><b>Exemplo:</b> “saúde” e “país” levam acento; “rainha” não, por causa do nh; “feiura” não, porque o u vem depois de ditongo numa paroxítona.</div></li>" +
    "<li><b>Diferenciais que ficaram</b>: pôr (verbo) × por; pôde × pode; têm/vêm (plural) × tem/vem (singular); derivados: contém/contêm. <b>Caíram</b>: para (verbo), pelo, polo, pera.<div class='ex'><b>Exemplo:</b> “Ontem ele não pôde vir; hoje pode”; “Eles têm prova, ele tem prova”; “A caixa contém dois livros; as caixas contêm dois livros”; “Ele para o carro no sinal” (sem acento).</div></li>" +
    "<li><b>Hífen com prefixos</b>: usa quando o 2º elemento começa por <b>h</b> ou pela <b>mesma vogal</b> do prefixo (semi-integrado, micro-ondas). Não usa com vogais diferentes (autoestrada, autointoxicação) nem com consoantes, exceto r/s, que dobram (antirrábico, contrassenso).<div class='ex'><b>Exemplo:</b> “micro-ondas” e “semi-integral” (mesma vogal), “anti-higiênico” (h), “autoescola” (vogais diferentes, sem hífen), “minissaia” e “ultrassom” (o s dobra), “antirrugas” (o r dobra).</div></li></ul>",
  questoes: [
    ["C", "(Quadrix/2019) Os vocábulos “ciúme”, “atribuída” e “reúne” são acentuados graficamente de acordo com a mesma regra de acentuação gráfica.", "I/u tônicos em hiato."],
    ["E", "(Adaptada) É aplicável a mesma justificativa para se acentuar as palavras “raízes”, “artífices” e “país”.", "Artífices é proparoxítona; as outras são hiato."],
    ["C", "(Adaptada) O termo “reúne” recebe acento gráfico com base na mesma regra que justifica o acento em “aí”.", "Hiato."],
    ["E", "(Adaptada) Assim como o vocábulo “saúde”, também estão corretamente acentuados saída, gratuíto e rúbrica.", "Gratuito (ditongo ui, sem acento) e rubrica (paroxítona, sem acento)."],
    ["E", "(Adaptada) Os vocábulos “País” e “Goiás” seguem a mesma regra de acentuação.", "País: hiato. Goiás: oxítona terminada em as."],
    ["E", "(Quadrix) Os vocábulos “têm”, “já” e “é” são acentuados graficamente de acordo com a mesma regra de acentuação gráfica.", "Têm: acento diferencial de plural. Já e é: monossílabos tônicos."],
    ["C", "(Adaptada) “Será que eles têm bagagem suficiente para criticar?”: o verbo “ter”, nesse contexto, recebe acento para que haja concordância com seu sujeito.", "Plural: eles têm."],
    ["E", "(Adaptada) “Tem” é o verbo ter no plural e “têm” é o verbo ter no singular.", "Invertido."],
    ["C", "(Adaptada) A conjugação do verbo “vir”, na 3ª pessoa, apresenta grafias diferentes no plural “vêm” e no singular “vem”.", "Correto."],
    ["C", "(Adaptada) A forma verbal “para” (3ª pessoa do singular do presente do indicativo) não deve mais ser acentuada, ainda que se queira diferenciá-la da preposição “para”.", "O acento diferencial de pára caiu com o Acordo."],
    ["E", "(Adaptada) Se o autor utilizasse a expressão “comércio intra-bloco”, o uso do hífen seria obrigatório.", "Intrabloco: prefixo terminado em vogal + consoante diferente de r/s, sem hífen."],
    ["E", "(Adaptada) O uso do hífen seria obrigatório caso se acrescentasse o prefixo “auto” ao vocábulo “intoxicação”.", "Vogais diferentes: autointoxicação."],
    ["E", "(Adaptada) Caso o autor quisesse acrescentar o prefixo semi ao vocábulo “integrado”, deveria escrever semiintegrado.", "Vogais iguais pedem hífen: semi-integrado."]
  ],
  extra: "Os itens 1.15 a 1.17 têm mais questões de múltipla escolha no LDI."
});

;
SEFAZ.add({
  id: "e01-qui-icms",
  arquivo: "s01/qui-icms.html",
  dia: "Quinta · 24/12",
  duracao: "2h",
  disciplina: "Legislação Tributária (Estadual)",
  titulo: "Impostos estaduais na Constituição: ICMS, ITCMD e IPVA",
  estrategia: "Direito Tributário (Prof. Fábio Dutra) → capítulo 15: 15.1 Impostos dos Estados e do DF (teoria), 15.2 Resumo e 15.3 Questões Cebraspe. Complemento: Legislação Tributária (Parte Estadual) → 1.1 Introdução ao ICMS (vídeo).",
  roteiro: [
    "30 min · Vídeo 1.1 do curso de Legislação Estadual (Introdução ao ICMS) em 1,5x.",
    "25 min · Resumo 15.2 do curso de Direito Tributário e o esquema abaixo.",
    "50 min · Itens desta página (todos de certo/errado do 15.3).",
    "15 min · Lei seca: art. 155 da CF (I a III e §§ 1º a 3º) e caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 15 do curso do Estratégia.</p>" +
    "<table><tr><th>Imposto</th><th>Pontos que o Cebraspe cobra</th></tr>" +
    "<tr><td>ICMS</td><td><b>Não cumulativo</b>; isenção/não incidência não gera crédito e <b>anula</b> o crédito anterior, salvo lei em contrário. <b>Seletividade facultativa</b> (\"poderá ser seletivo\"), ao contrário do IPI (obrigatória). Incide na importação, seja qual for a finalidade. DIFAL: só quando o destinatário é consumidor final. Serviços de comunicação: ICMS, não ISS.</td></tr>" +
    "<tr><td>ITCMD</td><td>Imóveis: estado da <b>situação do bem</b>. Móveis, títulos e créditos: estado do domicílio do <b>de cujus</b> ou do <b>doador</b>. Alíquotas máximas: <b>Senado</b>. Progressivo em razão do valor (EC 132).</td></tr>" +
    "<tr><td>IPVA</td><td>Devido ao estado do domicílio do proprietário (STF, Tema 708). Alíquotas mínimas: Senado. Pode ser progressivo por tipo, valor, utilização e impacto ambiental (EC 132).</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> <br><i>ICMS</i>: uma loja compra uma geladeira com R$ 180 de ICMS e a vende com R$ 270: recolhe R$ 90 (não cumulatividade). O DF pode, mas não é obrigado a, cobrar mais sobre perfume do que sobre arroz (seletividade facultativa). Uma pessoa física que importa um carro para uso próprio paga ICMS. Se um morador do DF compra uma TV de uma loja de SP, o DIFAL vai para o DF. O plano de celular paga ICMS, não ISS<br><i>ITCMD</i>: um falecido que morava no DF deixa um apartamento em Goiânia e dinheiro aplicado em São Paulo: o ITCMD do apartamento vai para Goiás (situação do bem) e o do dinheiro vai para o DF (domicílio do falecido); uma herança maior paga alíquota maior<br><i>IPVA</i>: quem mora em Brasília e registra o carro em outro estado para pagar menos continua devendo IPVA ao DF; carro elétrico pode ter alíquota menor</div>" +
    "<p class='dica'>Doação de imóvel é ITCMD (estadual), não ITBI. ITBI é só transmissão onerosa inter vivos.</p>" + "<div class='ex'><b>Exemplo:</b> o pai doa um apartamento ao filho: ITCMD, porque é gratuito. Se o filho comprasse o apartamento do pai, seria ITBI, porque é transmissão onerosa entre vivos.</div>",
  questoes: [
    ["E", "(Cebraspe/Telebras/2026) Atualmente, a prestação de serviços de comunicação sujeita-se à incidência do ISS, tributo de competência municipal.", "Serviços de comunicação estão no campo do ICMS (art. 155, II)."],
    ["E", "(Cebraspe/TBG/2023) Uma empresa comercial de Santa Catarina vendeu mercadorias a uma empresa comercial de Tocantins, que as revenderá a pessoas físicas da mesma cidade. A empresa de Santa Catarina deverá pagar o ICMS diferencial de alíquota para Tocantins, uma vez que a adquirente revenderá a mercadoria para pessoas físicas.", "DIFAL só cabe quando o destinatário é consumidor final. A adquirente é contribuinte e revende."],
    ["C", "(Cebraspe/TBG/2023) Incide ICMS sobre produto importado especificamente para ser doado a instituição filantrópica.", "O ICMS-importação incide qualquer que seja a finalidade (art. 155, §2º, IX, a)."],
    ["E", "(Cebraspe/TCE-PB/2022) Quando da definição de alíquotas do ICMS, deve o legislador submetê-las a uma seletividade, em função da essencialidade do produto.", "No ICMS a seletividade é facultativa (\"poderá\")."],
    ["C", "(Cebraspe/Sefaz-AL/2021) Caso uma empresa venda determinada mercadoria com isenção de ICMS, não havendo dispositivo específico em sentido contrário, tal isenção provocará a anulação do crédito relativo às operações anteriores.", "Art. 155, §2º, II, b."],
    ["E", "(Cebraspe/Sefaz-AL/2019) A seletividade em razão da essencialidade do bem é obrigatória tanto para o IPI quanto para o ICMS.", "Obrigatória só no IPI."],
    ["C", "(Cebraspe/Mossoró/2024) A pessoa que, residindo em Mossoró – RN, doe um carro para filho seu que more em Fortaleza – CE terá de pagar ITCMD para o estado do Rio Grande do Norte.", "Bem móvel: estado do domicílio do doador."],
    ["E", "(Cebraspe/Mossoró/2024) O IPTU e o ITCMD são impostos municipais que incidem sobre a propriedade.", "ITCMD é estadual e incide sobre transmissão, não propriedade."],
    ["C", "(Cebraspe/Codevasf/2024) As alíquotas máximas do ITD são fixadas pelo Senado Federal.", "Art. 155, §1º, IV."],
    ["C", "(Cebraspe/Codevasf/2024) O ITD será progressivo em razão do valor do quinhão, do legado ou da doação.", "Art. 155, §1º, VI (EC 132/2023)."],
    ["E", "(Cebraspe/Codevasf/2024) No que diz respeito à doação em dinheiro, o recolhimento do ITD é devido ao município de residência do doador.", "É devido ao estado (ou DF), não a município."],
    ["E", "(Cebraspe/Codevasf/2024) No que diz respeito a bens imóveis e respectivos direitos, a instituição de ITD compete ao município da situação do bem ou ao Distrito Federal.", "Compete ao estado da situação do bem ou ao DF."],
    ["C", "(Cebraspe/Codevasf/2024) Relativamente a bens móveis, títulos e créditos, a instituição de ITD compete ao estado onde era domiciliado o de cujus, ou tiver domicílio o doador, ou ao Distrito Federal.", "Art. 155, §1º, II (redação da EC 132)."],
    ["E", "(Cebraspe/Seplan-RR/2023) Se um imóvel for doado pelo proprietário a um filho, tal negócio será objeto do imposto sobre a transmissão de bens imóveis, o qual, por sua vez, é de competência municipal.", "Doação é ITCMD, estadual."],
    ["C", "(Cebraspe/Funpresp/2021) Sobre o patrimônio transmitido ao herdeiro incide o imposto de transmissão causa mortis, de competência dos estados e cuja alíquota pode variar de acordo com a unidade da Federação.", "Cada estado fixa a sua, respeitado o teto do Senado."],
    ["C", "(Cebraspe/Telebras/2021) O imposto sobre a propriedade de veículos automotores de uma empresa deve ser cobrado somente pelo estado em que a empresa contribuinte mantém sua sede.", "Gabarito da banca: IPVA é devido ao estado do domicílio do proprietário (STF, Tema 708). Atenção: para empresas, o domicílio pode ser o estabelecimento ao qual o veículo está vinculado."]
  ],
  extra: "Faça no LDI as questões de múltipla escolha do 15.3."
});

;
SEFAZ.add({
  id: "e01-qui-aud",
  arquivo: "s01/qui-auditoria.html",
  dia: "Quinta · 24/12",
  duracao: "2h30",
  disciplina: "Auditoria Fiscal",
  titulo: "NBC TA 200: objetivos gerais, ceticismo, julgamento e risco",
  estrategia: "Auditoria Fiscal (Profs. Guilherme Sant'Anna e Tonyvan de Carvalho) → capítulo 1: 1.3 NBC TA 200 e 1.4 Questões Resolvidas e Comentadas.",
  roteiro: [
    "70 min · Leitura do 1.3 NBC TA 200 no LDI, com a norma aberta.",
    "15 min · Esquema abaixo.",
    "55 min · No LDI, as questões 19 a 37 do item 1.4 (FGV e FCC).",
    "10 min · Caderno de erros e revisão D+1 da aula de terça."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no item 1.3 do curso do Estratégia.</p>" +
    "<ul><li><b>Objetivo da auditoria</b>: aumentar o grau de confiança dos usuários nas demonstrações, por meio de opinião sobre se foram elaboradas, em todos os aspectos relevantes, de acordo com a estrutura de relatório financeiro aplicável.<div class='ex'><b>Exemplo:</b> o banco que vai emprestar a uma rede de farmácias não refaz as contas dela, mas confia mais no balanço porque um auditor independente opinou que ele está adequado.</div></li>" +
    "<li><b>Segurança razoável</b>: nível alto, mas não absoluto, por causa das limitações inerentes (natureza dos testes, julgamento, evidência persuasiva e não conclusiva).<div class='ex'><b>Exemplo:</b> o auditor examina 60 de 10 mil notas fiscais escolhidas com critério: por isso a segurança é alta, mas não absoluta.</div></li>" +
    "<li><b>Ceticismo profissional</b>: postura questionadora, alerta a condições que indiquem distorção por erro ou fraude.<div class='ex'><b>Exemplo:</b> a empresa entrega uma confirmação de saldo bancário sem timbre do banco; o auditor desconfia e pede a confirmação direto ao banco.</div></li>" +
    "<li><b>Julgamento profissional</b>: aplicação de treinamento, conhecimento e experiência nas decisões do trabalho.<div class='ex'><b>Exemplo:</b> o auditor decide que a materialidade será 5% do lucro antes do imposto e registra por quê.</div></li>" +
    "<li><b>Risco de auditoria</b> = risco de distorção relevante (inerente × controle, da entidade) × risco de detecção (do auditor).<div class='ex'><b>Exemplo:</b> um estoque de joias (risco inerente alto) controlado por uma só pessoa, sem revisão (risco de controle alto), leva o auditor a aumentar a amostra e acompanhar a contagem no fim do ano, para reduzir o risco de detecção.</div></li>" +
    "<li>A responsabilidade pelas demonstrações é da <b>administração</b>; a auditoria não a exime.<div class='ex'><b>Exemplo:</b> se o balanço auditado tinha um erro, quem responde por tê-lo elaborado são os diretores e o contador da empresa; o relatório do auditor não transfere essa responsabilidade a ele.</div></li></ul>",
  questoes: [],
  extra: "O item 1.4 do curso traz 37 questões da FGV e da FCC (nenhuma do Cebraspe). Faça-as no LDI."
});

;
SEFAZ.add({
  id: "e01-sex-contab",
  arquivo: "s01/sex-contabilidade.html",
  dia: "Sexta · 25/12",
  duracao: "1h30",
  disciplina: "Contabilidade Geral",
  titulo: "Contas: débito, crédito, saldo; contas patrimoniais e de resultado",
  estrategia: "Contabilidade Geral e Avançada (Prof. Gilmar Possati) → capítulo 3: 3.1 Contas (Teoria) e 3.2 Questões Comentadas Cebraspe.",
  roteiro: [
    "25 min · Leitura dirigida do 3.1 (teoria de contas): natureza do saldo, retificadoras, plano de contas.",
    "50 min · Resolva os itens desta página (itens reais do Cebraspe do 3.2).",
    "15 min · Faça no LDI as 4 de múltipla escolha do 3.2 e anote os erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 3 do curso do Estratégia.</p>" +
    "<table><tr><th>Grupo</th><th>Natureza do saldo</th><th>Aumenta com</th></tr>" +
    "<tr><td>Ativo e despesas</td><td>Devedora</td><td>Débito</td></tr>" +
    "<tr><td>Passivo, PL e receitas</td><td>Credora</td><td>Crédito</td></tr>" +
    "<tr><td>Retificadoras do ativo (depreciação acumulada, PECLD, juros a apropriar)</td><td>Credora</td><td>Crédito</td></tr>" +
    "<tr><td>Retificadoras do passivo/PL (juros passivos a transcorrer, ações em tesouraria)</td><td>Devedora</td><td>Débito</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> <br><i>Ativo e despesas</i>: a compra de mercadoria a prazo debita Estoques; o pagamento do aluguel debita Despesa de Aluguel<br><i>Passivo, PL e receitas</i>: a mesma compra credita Fornecedores; o aporte dos sócios credita Capital Social; a venda à vista credita Receita de Vendas<br><i>Retificadoras do ativo</i>: um veículo de R$ 80 mil com R$ 20 mil de depreciação acumulada (saldo credor) vale R$ 60 mil líquidos<br><i>Retificadoras do PL</i>: a companhia recompra as próprias ações por R$ 5 mil: ações em tesouraria, com saldo devedor, reduzem o PL</div>" +
    "<ul><li><b>Patrimoniais</b> (ativo, passivo, PL) são permanentes: o saldo passa para o exercício seguinte.<div class='ex'><b>Exemplo:</b> o Caixa termina 2026 com R$ 12 mil e começa 2027 com os mesmos R$ 12 mil.</div></li>" +
    "<li><b>De resultado</b> (receitas e despesas) são temporárias: são zeradas no encerramento para apurar o resultado.<div class='ex'><b>Exemplo:</b> em 31/12, receitas de R$ 100 mil e despesas de R$ 70 mil são zeradas e o lucro de R$ 30 mil vai para o PL; em janeiro as receitas começam do zero.</div></li>" +
    "<li><b>Plano de contas</b> = elenco de contas + manual (função, funcionamento e natureza do saldo). Lançamentos só em contas <b>analíticas</b>; as <b>sintéticas</b> agregam.<div class='ex'><b>Exemplo:</b> “Disponível” é conta sintética, que soma “Caixa” e “Banco do Brasil c/c 1234”, que são analíticas; o lançamento de um depósito é feito na conta do banco, nunca em “Disponível”.</div></li>" +
    "<li><b>Função</b> da conta = o que ela registra. <b>Funcionamento</b> = quando debita e quando credita.<div class='ex'><b>Exemplo:</b> função da conta Fornecedores: registrar o que a empresa deve pelas compras a prazo. Funcionamento: credita-se quando compra a prazo e debita-se quando paga.</div></li></ul>" +
    "<p class='dica'>Armadilhas do Cebraspe: adiantamento de clientes é <b>passivo</b> (credora); adiantamento a fornecedores é <b>ativo</b> (devedora); depreciação acumulada é do ativo, mas credora.</p>" + "<div class='ex'><b>Exemplo:</b> uma loja paga R$ 2 mil adiantados a um fornecedor (ativo, saldo devedor); uma costureira recebe R$ 500 de sinal de uma cliente (passivo, saldo credor).</div>",
  textos: {
    t1: "<p><b>Rol de contas (PCDF/2025), valores em R$:</b> depreciação acumulada 7.000; seguros antecipados 1.000; caixa e equivalentes 1.000; contas a receber 30.000; estoques 12.000; empréstimos a dirigentes 10.000; adiantamento a fornecedores 10.000; adiantamento de clientes 11.000; imobilizado 25.000; capital social 29.000; contas a pagar 40.000; reserva para contingências 2.000.</p>"
  },
  questoes: [
    ["E", "(Cebraspe/PCDF/2025) No rol de contas apresentado, há duas contas credoras que não pertencem ao passivo exigível.", "São três: capital social e reserva para contingências (PL) e depreciação acumulada (retificadora do ativo).", "t1"],
    ["C", "(Cebraspe/PCDF/2025) No rol de contas apresentado, existem sete contas de natureza devedora e cinco contas de natureza credora.", "Devedoras: seguros antecipados, caixa, contas a receber, estoques, empréstimos a dirigentes, adiantamento a fornecedores, imobilizado (7). Credoras: depreciação acumulada, adiantamento de clientes, capital, contas a pagar, reserva (5).", "t1"],
    ["C", "(Cebraspe/PCDF/2025) Os saldos devedores somam R$ 89 mil.", "1 + 1 + 30 + 12 + 10 + 10 + 25 = 89 mil.", "t1"],
    ["E", "(Cebraspe/PCDF/2025) Os saldos credores somam R$ 82 mil.", "7 + 11 + 29 + 40 + 2 = 89 mil. Débitos e créditos sempre fecham iguais.", "t1"],
    ["E", "(Cebraspe/TRF6/2025) A conta juros ativos a transcorrer tem seu saldo aumentado por lançamentos a débito e reduzido por lançamentos a crédito.", "Juros ativos a transcorrer (a apropriar) é retificadora do ativo: natureza credora, aumenta com crédito."],
    ["E", "(Cebraspe/TRF6/2025) Quando o plano de contas de uma entidade estabelece que determinada conta tem seu saldo aumentado através de lançamentos a crédito e diminuído através de lançamentos a débito, ele está estabelecendo a finalidade dessa conta.", "Isso é o funcionamento da conta, não a função/finalidade."],
    ["C", "(Cebraspe/TRF6/2025) A elaboração de um plano de contas exige mais que a construção de um rol de contas a serem utilizadas no cotidiano da contabilidade.", "Além do elenco, há o manual de contas (função, funcionamento, natureza do saldo) e a codificação."],
    ["C", "(Cebraspe/TRF6/2025) O conhecimento e o entendimento do plano de contas da entidade são fundamentais para o serviço do departamento contábil, mas também são, pelo menos em entidades maiores, essenciais a outros departamentos.", "Outros setores (compras, financeiro, controladoria) classificam e informam operações pelo plano de contas."],
    ["C", "(Cebraspe/TCE-AC/2024) Contas de débito são contas típicas do ativo e das despesas; contas de crédito são tipicamente usadas para expressar itens do passivo e das receitas.", "Regra geral, ressalvadas as retificadoras."],
    ["E", "(Cebraspe/CAU-BR/2024) Os saldos contábeis das contas que compõem o passivo deverão ser reduzidos por meio de lançamentos a crédito.", "Passivo é credor: aumenta com crédito e diminui com débito."],
    ["C", "(Cebraspe/ANTT/2024) Contas representativas de bens e direitos são contas devedoras, enquanto contas representativas de obrigações são contas credoras, contudo, nem toda conta do passivo é credora.", "Retificadoras do passivo (ex.: juros passivos a transcorrer) são devedoras."],
    ["E", "(Cebraspe/FUB/2022) Os lançamentos em escrituração contábil podem ser realizados em contas sintéticas que compõem um plano de contas.", "Lança-se só em contas analíticas (último nível); as sintéticas apenas somam."],
    ["E", "(Cebraspe/FUB/2022) As contas de compensação não podem ser consideradas como contas analíticas.", "Contas de compensação também têm nível analítico, onde recebem lançamentos."],
    ["C", "(Cebraspe/CAGE-RS/2018, adaptada) As contas de receitas e despesas são contas de resultado, também denominadas de contas temporárias, pois seus saldos são encerrados para a apuração do resultado da entidade.", "Correto."],
    ["E", "(Cebraspe/CAGE-RS/2018, adaptada) As contas de receitas e despesas, denominadas contas patrimoniais, são encerradas no final do período para a apuração do resultado.", "São contas de resultado, não patrimoniais."],
    ["E", "(Cebraspe/CAGE-RS/2018, adaptada) As contas de despesas são de natureza credora, e as contas de receita são de natureza devedora.", "Invertido: despesas são devedoras; receitas, credoras."]
  ],
  extra: "Os demais itens do 3.2 dependem de tabelas ou são de múltipla escolha: resolva-os no LDI."
});

;
SEFAZ.add({
  id: "e01-sex-ltc",
  arquivo: "s01/sex-ltc-lei-seca.html",
  dia: "Sexta · 25/12",
  duracao: "1h",
  disciplina: "Legislação Tributária (LTC)",
  titulo: "Reforma Tributária, parte 2: LC 214/2025 (normas gerais do IBS e da CBS)",
  estrategia: "Direito Tributário (Prof. Fábio Dutra) → capítulo 18: 18.2 Normas Gerais do IBS e da CBS e 18.3 Questões Comentadas.",
  roteiro: [
    "30 min · Leitura dirigida do 18.2 no LDI (fato gerador, momento da ocorrência, local da operação, sujeito passivo).",
    "20 min · No LDI, as 11 questões do 18.3.",
    "10 min · Item desta página e caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 18 do curso do Estratégia.</p>" +
    "<ul><li>LC 214/2025 institui o IBS, a CBS e o Imposto Seletivo e traz as normas gerais comuns aos dois primeiros.<div class='ex'><b>Exemplo:</b> para saber se o café tem alíquota zero de IBS e CBS, procure a lista da cesta básica na LC 214/2025, e não na EC 132.</div></li>" +
    "<li>Regra de ouro: o que vale para o IBS vale para a CBS (mesmo fato gerador, base, imunidades, regimes e sujeitos passivos).<div class='ex'><b>Exemplo:</b> na venda de um celular por uma loja do DF, fato gerador, base de cálculo e contribuinte são os mesmos para IBS e CBS; muda só a alíquota e quem recebe (o DF ou a União).</div></li>" +
    "<li>Transição: CBS e IBS em fase de teste em 2026; extinção de PIS/Cofins em 2027; ICMS e ISS reduzidos gradualmente de 2029 a 2032 e extintos em 2033.<div class='ex'><b>Exemplo:</b> em 2026 a nota fiscal destaca CBS de 0,9% e IBS de 0,1%; em 2027 já não tem PIS nem Cofins; um ICMS de 20% (hipotético) cai para 18% em 2029 e chega a 12% em 2032; em 2033 a nota traz só IBS e CBS.</div></li></ul>",
  questoes: [
    ["C", "(Cebraspe/TRF6/2025) A Reforma Tributária do Consumo estabelece as mesmas hipóteses de imunidade para a contribuição sobre bens e serviços (CBS), de competência da União, e para o imposto sobre bens e serviços (IBS), de competência compartilhada entre estados, DF e municípios.", "Art. 149-B da CF: IBS e CBS observam as mesmas regras, inclusive imunidades."]
  ],
  extra: "O curso do Estratégia tem poucas questões de certo/errado sobre a LC 214: o 18.3 traz 11 de múltipla escolha."
});

;
SEFAZ.add({
  id: "e01-sex-port",
  arquivo: "s01/sex-portugues.html",
  dia: "Sexta · 25/12",
  duracao: "1h30",
  disciplina: "Português",
  titulo: "Interpretação: tipologia textual (narração, descrição, dissertação)",
  estrategia: "Português (Prof. Felipe Luccas e equipe) → capítulo 10: 10.1 a 10.6 e 10.9 (teoria) e 10.12 a 10.14 (Questões Comentadas Cebraspe).",
  roteiro: [
    "30 min · Leitura no LDI: 10.1 a 10.6 (tipos textuais) e 10.9 (tipo × gênero).",
    "45 min · No LDI, resolva os 14 itens Cebraspe de 10.12, 10.13 e 10.14 (dependem de textos longos, por isso ficam lá). Use o esquema abaixo como checklist.",
    "10 min · Itens desta página.",
    "5 min · Caderno de erros."
  ],
  resumo:
    "<p class='sub'>Esquema baseado no capítulo 10 do curso do Estratégia.</p>" +
    "<table><tr><th>Tipo</th><th>Marcas</th><th>Armadilha do Cebraspe</th></tr>" +
    "<tr><td>Narrativo</td><td>Fatos em sequência temporal, personagens, verbos de ação no pretérito.</td><td>Relato institucional (\"a unidade surgiu em 2004...\") pode ser expositivo, não narrativo.</td></tr>" +
    "<tr><td>Descritivo</td><td>Caracteriza seres, objetos e lugares; retrato estático; muitos adjetivos.</td><td>A banca chama de \"descritivo\" textos que, na verdade, expõem ou argumentam: quase sempre o item é <b>errado</b>.</td></tr>" +
    "<tr><td>Expositivo</td><td>Transmite informações, conceitos, dados, sem defender tese.</td><td>Textos de divulgação científica e institucionais.</td></tr>" +
    "<tr><td>Argumentativo</td><td>Defende uma tese com argumentos, exemplos, dados e citações de autoridade.</td><td>Dados e depoimentos podem estar a serviço da tese.</td></tr>" +
    "<tr><td>Injuntivo</td><td>Instrui; verbos no imperativo.</td><td>Manuais, receitas, normas.</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> <br><i>Argumentativo</i>: “A reforma tributária é necessária, porque a guerra fiscal prejudica o consumidor...” (defende uma tese)<br><i>Expositivo</i>: “O IBS é um imposto de competência compartilhada entre estados e municípios...” (só explica)<br><i>Narrativo</i>: “Naquela manhã, o fiscal chegou à loja, pediu as notas e, minutos depois, encontrou o erro.” (fatos em sequência, personagem)<br><i>Descritivo</i>: “O depósito era amplo, mal iluminado, com caixas empilhadas até o teto.” (características)<br><i>Injuntivo</i>: “Acesse o portal, digite o CPF e clique em Emitir.” (instruções no imperativo)</div>" +
    "<p class='dica'>Gênero (anedota, notícia, editorial) é a forma social do texto; tipo é a sequência linguística predominante. Um gênero pode misturar vários tipos.</p>" + "<div class='ex'><b>Exemplo:</b> uma notícia (gênero) sobre uma operação da Receita narra o que aconteceu (tipo narrativo), explica o que é sonegação (expositivo) e pode citar a opinião de um especialista (argumentativo). O tipo que predomina é o que a banca quer que você identifique.</div>",
  textos: {
    t1: "<p>O Departamento de Atendimento a Grupos Vulneráveis (DAGV) da Polícia Civil de Sergipe atende a um público específico, que frequentemente se torna vítima de diversos tipos de violência. Idosos, homossexuais, mulheres, crianças e adolescentes têm recebido atenção constante no DAGV, onde o atendimento ganha força e se especializa diariamente. A unidade surgiu como delegacia especializada em setembro de 2004. Agentes e delegados de atendimento a grupos vulneráveis realizam atendimento às vítimas, centralizam procedimentos relativos a crimes contra o público vulnerável registrados em outras delegacias, abrem inquéritos e termos circunstanciados e fazem investigações de queixas.</p><p><small>Internet: www.ssp.se.gov.br (com adaptações).</small></p>"
  },
  questoes: [
    ["C", "(Cebraspe/Sedu-ES/2010) Anedota, autobiografia e história em quadrinhos são gêneros textuais narrativos.", "Os três contam fatos em sequência, com personagens."],
    ["E", "(Cebraspe/PC-SE/2018) Predomina no texto a tipologia narrativa, a qual é adequada ao propósito comunicativo de apresentar ao leitor um relato linear e objetivo da história do DAGV desde o seu surgimento até os dias atuais.", "O texto é expositivo/informativo: apresenta o órgão e suas atribuições. A única marca temporal (2004) não faz dele uma narração.", "t1"]
  ],
  extra: "Os demais itens de tipologia do curso estão no LDI (10.12 a 10.14) porque dependem dos textos completos das provas."
});

;
SEFAZ.baterias = {
  sab: { id: "e01-sab", dia: "Sábado · 26/12", titulo: "Revisão + bateria: Contabilidade, Direito Tributário e Português",
    blocos: ["e01-seg-contab", "e01-qua-contab", "e01-sex-contab", "e01-seg-dirtrib", "e01-qua-dirtrib", "e01-seg-port", "e01-qua-port", "e01-sex-port"], max: 40,
    roteiro: ["90 min · Parte 1: refaça seus erros e chutes da semana. Antes, releia o resumo de cada bloco onde errou.",
              "10 min · Pausa.",
              "60 min · Parte 2: rebateria de 40 itens embaralhados, cronometrada.",
              "40 min · Parte 3: no Sistema de Questões do Estratégia, 30 itens Cebraspe inéditos dos mesmos assuntos.",
              "10 min · Corrija, atualize o caderno de erros e marque como concluído."],
    extra: "No Sistema de Questões do Estratégia, filtre banca Cebraspe e os assuntos da semana: Contabilidade (conceitos, patrimônio, contas), Direito Tributário (conceito e espécies de tributos) e Português (acentuação, tipologia). Faça 30 itens que você ainda não viu." },
  dom: { id: "e01-dom", dia: "Domingo · 27/12", titulo: "Revisão + bateria: Legislação Tributária e Auditoria Fiscal",
    blocos: ["e01-ter-ltc", "e01-sex-ltc", "e01-qui-icms", "e01-ter-aud", "e01-qui-aud"], max: 40,
    roteiro: ["60 min · Parte 1: refaça seus erros e chutes da semana e releia a lei seca dos artigos onde errou.",
              "10 min · Pausa.",
              "30 min · Parte 2: rebateria dos itens da semana, embaralhados.",
              "100 min · Parte 3: no Sistema de Questões do Estratégia, 50 itens Cebraspe de ICMS, Reforma Tributária e Auditoria (o curso tem poucos itens Cebraspe desses temas).",
              "10 min · Abra o painel da semana e veja a nota líquida por disciplina. Mande para o seu coach no check-in."],
    extra: "No Sistema de Questões do Estratégia, filtre banca Cebraspe e os assuntos: ICMS e impostos estaduais na Constituição, Reforma Tributária (EC 132/2023 e LC 214/2025) e Auditoria (conceitos, classificação e NBC TA 200). Faça 50 itens." }
};
