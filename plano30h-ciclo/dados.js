/* Ciclo 30h · SEFAZ-DF: disciplinas, itens da prova de 2020 e fila de assuntos.
   n = ordem de cobrança e indicação do TEC (opcional): questões do assunto nos cadernos da pasta "Auditor Fiscal da Receita do Distrito Federal (SEFAZ DF)/2020" do TEC (lidos em 22/12/2026).
   Só contagens: nada de enunciado, comentário ou desempenho pessoal neste arquivo (o site é público).
   Assunto: [id, nome, n, blocos de 1h, dica opcional, página do site opcional] */
(function () {
  var S = (window.SEFAZ = window.SEFAZ || {});
  var T = function (n) { return "https://www.tecconcursos.com.br/questoes/cadernos/971194" + n; };
  /* tec: [nome completo do caderno, endereço, 1 = nome conferido em captura de tela de 27/12/2026 ou 0 = nome provável, no mesmo padrão] */
  S.DISC = [
    { id: "LT", nome: "Legislação Tributária", itens: 25, prova: "P2", tec: [["Legislação Tributária do DF e Decretos Distritais para Auditor - Sefaz DF - 2020", T(48), 1], ["Legislação Tributária Federal para Auditor - Sefaz DF - 2020", T(49), 0]], fila: [
      ["ricms", "RICMS-DF (Decreto 18.955/1997)", 145, 5, "Leia a LC 87/1996 (Lei Kandir) como base antes do decreto."],
      ["riss", "RISS-DF (Decreto 25.508/2005)", 89, 3],
      ["lc116", "ISS: LC 116/2003", 62, 2],
      ["sn", "Simples Nacional: LC 123/2006", 60, 3],
      ["pat", "Processo administrativo tributário do DF (Lei 4.567/2011 e Decreto 33.269/2011)", 60, 3],
      ["ctdf", "Código Tributário do DF (LC 4/1994)", 35, 2],
      ["etica", "Código de Ética da carreira (Lei 845/1994) e Lei 4.717/2011", 33, 1],
      ["tlp", "TLP e CIP (Decretos 16.090/1994 e 23.499/2002)", 27, 1],
      ["itbi", "ITBI-DF (Lei 3.830/2006 e Decreto 27.576/2006)", 20, 1],
      ["iptu", "IPTU-DF (Decreto 28.445/2007)", 20, 1],
      ["itcd", "ITCD-DF (Lei 3.804/2006 e Decreto 34.982/2013)", 20, 1],
      ["ipva", "IPVA-DF (Lei 7.431/1985 e Decreto 34.024/2012)", 20, 1],
      ["lodf", "Tributação e orçamento na Lei Orgânica do DF", 20, 1],
      ["dl82", "Decreto-Lei 82/1966 e parcelamento (LC 833/2011)", 17, 1],
      ["confaz", "LC 24/1975 e CONFAZ", 17, 1],
      ["benef", "Benefícios fiscais e EMPREGA-DF (Decretos 39.753 e 39.803/2019)", 17, 1],
      ["kandir", "ICMS: LC 87/1996 (Lei Kandir)", 16, 2],
      ["reforma", "Reforma Tributária (EC 132/2023): IBS, CBS e Imposto Seletivo", 0, 3, "Não aparece nos cadernos, montados sobre o edital de 2020. Entrou por ser mudança recente e provável no novo edital.", "../plano30h/s01/ter-ltc-reforma.html"]
    ] },
    { id: "AUD", nome: "Auditoria Fiscal (ICMS e ISS)", itens: 20, prova: "P2", tec: [["Auditoria do ICMS e do ISS para Auditor - Sefaz DF - 2020", T(33), 1], ["Auditoria Fiscal para Auditor - Sefaz DF - 2020", T(34), 1]], fila: [
      ["normas", "Normas profissionais do auditor independente (NBC TA e PA)", 228, 4, "", "../auditoria/T7_trilha00_auditoria_aula00.html"],
      ["testes", "Testes e procedimentos de auditoria", 210, 4],
      ["interna", "Auditoria interna (NBC TI 01 e PI 01)", 139, 3, "", "../auditoria/T38_trilha03_auditoria_aula01.html"],
      ["amostra", "Amostragem", 126, 3],
      ["planej", "Planejamento da auditoria", 81, 2],
      ["evid", "Evidência de auditoria", 74, 2],
      ["fraude", "Fraude e erro", 72, 2],
      ["areas", "Testes em áreas específicas das demonstrações", 66, 2],
      ["intind", "Auditoria interna x auditoria independente", 36, 1],
      ["efd", "Escrituração fiscal: Ajustes SINIEF, NF-e, ECF e EFD no DF", 20, 2],
      ["gov", "Auditoria governamental", 16, 1]
    ] },
    { id: "CG", nome: "Contabilidade Geral", itens: 9, prova: "P2", tec: [["Contabilidade Geral para Auditor - Sefaz DF - 2020", T(37), 1]], fila: [
      ["bp", "Balanço Patrimonial", 142, 4, "Travou nos lançamentos? Reveja antes a página de patrimônio.", "../contabilidade%20geral/T23_trilha02_contabilidade_geral_aula01.html"],
      ["dre", "DRE e destinação do resultado", 124, 3],
      ["escr", "Escrituração, livros e partidas dobradas", 113, 3, "", "../contabilidade%20geral/T44_trilha04_contabilidade_geral_aula02.html"],
      ["dfc", "Demonstração dos Fluxos de Caixa (CPC 03)", 108, 3],
      ["estoq", "Estoques: CPC 16, PEPS, UEPS e média ponderada", 102, 2],
      ["merc", "Operações com mercadorias (CMV, tributos, frete)", 58, 2],
      ["dva", "Demonstração do Valor Adicionado (CPC 09)", 55, 2],
      ["fatos", "Atos e fatos contábeis", 53, 1],
      ["princ", "Princípios contábeis", 52, 1],
      ["conc", "Conceito, objeto, finalidade e equação patrimonial", 49, 1, "", "../contabilidade%20geral/T3_trilha00_contabilidade_geral_aula00.html"],
      ["dmpl", "DMPL e DLPA", 45, 1],
      ["regime", "Regimes de competência e de caixa", 28, 1]
    ] },
    { id: "DT", nome: "Direito Tributário", itens: 15, prova: "P2", tec: [["Direito Tributário para Auditor - Sefaz DF - 2020", T(45), 0]], fila: [
      ["princ", "Princípios tributários (limitações ao poder de tributar)", 110, 3, "", "../direito%20tribut%C3%A1rio/T33_trilha03_direito_tributario_aula01.html"],
      ["obrig", "Obrigação tributária: fato gerador, sujeitos, solidariedade e domicílio", 94, 2],
      ["ext", "Extinção do crédito tributário", 77, 2],
      ["comp", "Competência tributária", 73, 2],
      ["especies", "Conceito de tributo e demais espécies", 71, 1, "", "../direito%20tribut%C3%A1rio/T2_trilha00_direito_tributario_aula00.html"],
      ["resp", "Responsabilidade tributária", 66, 2],
      ["legis", "Legislação tributária: vigência, aplicação e interpretação (CTN)", 65, 1],
      ["imun", "Imunidades", 54, 2, "", "../direito%20tribut%C3%A1rio/T55_trilha05_direito_tributario_aula02.html"],
      ["est", "Impostos estaduais", 44, 1],
      ["lanc", "Lançamento e constituição do crédito", 43, 2],
      ["taxas", "Taxas", 41, 1, "", "../direito%20tribut%C3%A1rio/T12_trilha01_direito_tributario_aula00.html"],
      ["adm", "Administração tributária: fiscalização, dívida ativa e certidões", 36, 1],
      ["fed", "Impostos federais e repartição de receitas", 35, 1],
      ["garant", "Garantias e privilégios do crédito", 30, 1],
      ["juris", "Jurisprudência do STF e do STJ", 30, 1],
      ["mun", "Impostos municipais", 29, 1],
      ["susp", "Suspensão da exigibilidade", 24, 1],
      ["excl", "Exclusão do crédito: isenção e anistia", 20, 1]
    ] },
    { id: "CC", nome: "Contabilidade de Custos", itens: 6, prova: "P2", tec: [["Contabilidade de Custos para Auditor - Sefaz DF - 2020", T(36), 1]], fila: [
      ["class", "Gastos, custos, despesas e perdas; classificação dos custos", 235, 1],
      ["abs", "Custeio por absorção", 210, 2],
      ["cvl", "Ponto de equilíbrio e relação custo/volume/lucro", 197, 2],
      ["mc", "Margem de contribuição", 93, 1],
      ["var", "Custeio variável", 63, 1],
      ["abc", "Custeio ABC", 49, 1],
      ["padrao", "Custo-padrão", 47, 1],
      ["equiv", "Equivalente de produção e departamentalização", 41, 1],
      ["alav", "Alavancagem operacional e markup", 36, 1],
      ["compara", "Comparação entre sistemas de custeio", 31, 1]
    ] },
    { id: "DF", nome: "Direito Financeiro", itens: 5, prova: "P2", tec: [["Direito Financeiro para Auditor - Sefaz DF - 2020", T(43), 0]], fila: [
      ["ppa", "PPA, LDO e LOA na Constituição", 152, 2, "", "../afo/T9_trilha00_afo_aula00.html"],
      ["divida", "Dívida pública e endividamento (LRF, arts. 29 a 42)", 91, 1],
      ["princ", "Princípios orçamentários", 89, 1, "", "../afo/T40_trilha03_afo_aula01.html"],
      ["rec", "Receita pública: conceitos e classificação", 88, 1],
      ["desp", "Classificação da despesa orçamentária", 81, 1],
      ["cred", "Créditos adicionais", 69, 1],
      ["lrfplan", "LRF: planejamento (arts. 3º a 10)", 64, 1],
      ["lrfrec", "LRF: disposições preliminares e receita (arts. 1º, 2º e 11 a 14)", 57, 1],
      ["lrftransp", "LRF: transparência, controle e fiscalização (arts. 48 a 59)", 56, 1],
      ["orc", "Classificações do orçamento público", 46, 1],
      ["lrfdesp", "LRF: despesa pública e pessoal (arts. 15 a 24)", 43, 1],
      ["intro", "Normas gerais e funções de governo", 30, 1]
    ] },
    { id: "PT", nome: "Português", itens: 10, prova: "P1", tec: [["Português para Auditor - Sefaz DF - 2020", T(50), 0]], fila: [
      ["interp", "Interpretação de textos", 385, 3],
      ["reesc", "Reescrita de frases", 136, 2],
      ["coes", "Coesão e coerência", 85, 1],
      ["pont", "Pontuação", 64, 1],
      ["morf", "Classes de palavras", 61, 1, "", "../portugu%C3%AAs/T32_trilha03_portugues_aula01.html"],
      ["sint", "Funções sintáticas", 61, 1],
      ["reg", "Regência e crase", 43, 1],
      ["conc", "Concordância", 38, 1],
      ["tipo", "Tipologia e gênero textual", 24, 1],
      ["coloc", "Colocação pronominal", 17, 1],
      ["orto", "Ortografia", 11, 1, "", "../portugu%C3%AAs/T1_trilha00_portugues_aula00.html"]
    ] },
    { id: "ECO", nome: "Economia e Finanças Públicas", itens: 10, prova: "P1", tec: [["Economia para Auditor - Sefaz DF - 2020", T(46), 0], ["Finanças Públicas para Auditor - Sefaz DF - 2020", T(47), 0]], fila: [
      ["merc", "Estruturas de mercado", 90, 1],
      ["pol", "Políticas fiscal, monetária e cambial", 78, 1],
      ["prod", "Teoria da produção", 64, 1],
      ["moeda", "Moeda e inflação", 63, 1],
      ["falhas", "Falhas de mercado", 60, 1],
      ["contas", "Contas nacionais", 59, 1],
      ["deficit", "Dívida pública, NFSP e tipos de déficit", 58, 1],
      ["dem", "Conceitos básicos, demanda e oferta", 56, 1],
      ["bpag", "Balanço de pagamentos", 46, 1],
      ["elast", "Elasticidades", 43, 1],
      ["efic", "Eficiência e equilíbrio geral", 30, 1],
      ["func", "Bem-estar e funções do governo", 27, 1],
      ["cambio", "Regimes cambiais", 26, 1],
      ["custos", "Custos de produção", 23, 1]
    ] },
    { id: "MAT", nome: "Mat. Financeira, Estatística e Raciocínio Lógico", itens: 10, prova: "P1", tec: [["Matemática Financeira, Estatística e Raciocínio Lógico para Auditor - Sefaz DF - 2020", T(51), 0]], fila: [
      ["tab", "Proposições, conectivos e tabela-verdade", 76, 1, "", "../racioc%C3%ADnio%20l%C3%B3gico/T14_trilha01_raciocinio_logico_aula00.html"],
      ["arg", "Lógica de argumentação", 73, 1],
      ["equiv", "Equivalências e negações", 67, 1],
      ["comb", "Análise combinatória", 67, 1],
      ["jcomp", "Juros e descontos compostos; taxas equivalentes", 67, 1],
      ["prob", "Probabilidade", 64, 1],
      ["desc", "Estatística descritiva: posição e dispersão", 51, 1],
      ["amort", "Sistemas de amortização (SAC e Price)", 45, 1],
      ["prop", "Porcentagem e regra de três", 40, 1],
      ["inv", "Análise de investimentos: TIR e TMA", 39, 1],
      ["jsimp", "Juros e descontos simples", 38, 1],
      ["rendas", "Rendas uniformes", 26, 1],
      ["amos", "Amostragem", 24, 1],
      ["geo", "Geometria plana", 23, 1]
    ] },
    { id: "CPU", nome: "Contabilidade Pública", itens: 8, prova: "P1", tec: [["Contabilidade Pública para Auditor - Sefaz DF - 2020", T(38), 1]], fila: [
      ["rec", "Receita pública: conceitos e classificação", 87, 1],
      ["desp", "Classificação da despesa orçamentária", 83, 1],
      ["demo", "Balanços orçamentário, financeiro e patrimonial; fluxo de caixa", 79, 1],
      ["dvp", "Demonstração das variações patrimoniais", 71, 1],
      ["supr", "Suprimento de fundos e despesas de exercícios anteriores", 58, 1],
      ["divida", "Dívida pública", 55, 1],
      ["pcasp", "PCASP e escrituração contábil", 55, 1],
      ["estd", "Estágios da despesa", 47, 1],
      ["conc", "Conceitos, campo de aplicação e regimes", 45, 1],
      ["prog", "Programação e descentralização de créditos", 43, 1],
      ["estr", "Estágios da receita e dívida ativa", 39, 1],
      ["patr", "Depreciação, provisões e contingências", 28, 1],
      ["custos", "Custos no setor público", 25, 1]
    ] },
    { id: "CEP", nome: "Direito Civil, Empresarial e Penal", itens: 10, prova: "P1", tec: [["Direito Civil para Auditor - Sefaz DF - 2020", T(40), 1], ["Direito Empresarial para Auditor - Sefaz DF - 2020", T(42), 0], ["Direito Penal para Auditor - Sefaz DF - 2020", T(44), 0]], fila: [
      ["crime", "Penal: teoria do crime", 250, 2],
      ["tit", "Empresarial: títulos de crédito", 209, 1],
      ["emp", "Empresarial: empresário, estabelecimento e escrituração", 179, 1],
      ["coisas", "Civil: posse e direitos reais", 158, 1],
      ["contr", "Civil: contratos", 154, 1],
      ["pess", "Civil: pessoas naturais, jurídicas e domicílio", 145, 1],
      ["obr", "Civil: obrigações", 137, 1],
      ["soc", "Empresarial: sociedades personificadas", 113, 1],
      ["fatos", "Civil: negócio jurídico, prescrição e decadência", 106, 1],
      ["sa", "Empresarial: sociedade anônima", 105, 1],
      ["fal", "Empresarial: recuperação judicial e falência", 99, 1],
      ["func", "Penal: crimes de funcionário público contra a Administração", 95, 1],
      ["lindb", "Civil: LINDB", 89, 1],
      ["lei", "Penal: aplicação da lei penal", 76, 1],
      ["cmerc", "Empresarial: contratos mercantis e bancários", 64, 1],
      ["suc", "Civil: sucessões", 53, 1],
      ["bens", "Civil: bens", 44, 1],
      ["fe", "Penal: crimes contra a fé pública", 34, 1],
      ["8137", "Penal: crimes contra a ordem tributária (Lei 8.137/1990)", 31, 1],
      ["part", "Penal: crimes de particular contra a Administração", 20, 1]
    ] },
    { id: "TI", nome: "Tecnologia da Informação", itens: 8, prova: "P1", tec: [["Tecnologia da Informação para Auditor - Sefaz DF - 2020", T(52), 0]], fila: [
      ["office", "Suítes de escritório (Microsoft Office e LibreOffice)", 108, 1],
      ["pmbok", "PMBOK 6: áreas de conhecimento e grupos de processo", 103, 1],
      ["itil", "ITIL", 96, 1],
      ["cripto", "Criptografia, assinatura e certificado digital", 83, 1],
      ["net", "Internet, navegadores e e-mail", 80, 1],
      ["dw", "Data Warehouse e Data Mart", 73, 1],
      ["bd", "Modelo relacional e modelo entidade-relacionamento", 68, 1, "", "../banco%20de%20dados/T28_trilha02_banco_de_dados_aula16.html"],
      ["so", "Sistemas operacionais (Windows e Linux)", 66, 1],
      ["gp", "Noções de gestão de projetos", 64, 1],
      ["bpm", "Gestão de processos: BPM e BPMN", 63, 1],
      ["cont", "Gestão da segurança e continuidade de negócio", 41, 1],
      ["seg", "Princípios da segurança da informação", 32, 1],
      ["min", "Mineração de dados", 25, 1],
      ["hw", "Hardware", 23, 1],
      ["aud", "Auditoria de sistemas", 19, 1]
    ] },
    { id: "DA", nome: "Direito Administrativo", itens: 8, prova: "P1", tec: [["Direito Administrativo para Auditor - Sefaz DF - 2020", T(39), 1], ["Direito Penal para Auditor - Sefaz DF - 2020", T(44), 0]], fila: [
      ["improb", "Improbidade administrativa (Lei 8.429/1992)", 316, 1],
      ["licit", "Licitações (Lei 14.133/2021)", 176, 2],
      ["lc840", "Estatuto dos servidores do DF (LC 840/2011)", 107, 1],
      ["contr", "Contratos administrativos (Lei 14.133/2021)", 87, 1],
      ["atos", "Atos administrativos", 66, 1],
      ["org", "Organização administrativa", 65, 1, "", "../direito%20administrativo/T37_trilha03_direito_administrativo_aula02.html"],
      ["pod", "Poderes e deveres da Administração", 52, 1],
      ["resp", "Responsabilidade civil do Estado", 45, 1],
      ["ctrl", "Controle da Administração", 40, 1],
      ["regime", "Regime jurídico e princípios", 34, 1, "", "../direito%20administrativo/T6_trilha00_direito_administrativo_aula00.html"],
      ["serv", "Serviços públicos e concessões", 31, 1],
      ["proc", "Processo administrativo (Lei 9.784/1999)", 30, 1],
      ["agent", "Agentes públicos", 29, 1]
    ] },
    { id: "DC", nome: "Direito Constitucional", itens: 8, prova: "P1", tec: [["Direito Constitucional para Auditor - Sefaz DF - 2020", T(41), 0]], fila: [
      ["art5", "Direitos e deveres individuais e coletivos (art. 5º)", 221, 2, "", "../direito%20constitucional/T46_trilha04_direito_constitucional_aula01.html"],
      ["ctrl", "Controle de constitucionalidade", 73, 1],
      ["efic", "Eficácia das normas constitucionais", 62, 1, "", "../direito%20constitucional/T5_trilha00_direito_constitucional_aula00.html"],
      ["rem", "Remédios constitucionais", 54, 1],
      ["conc", "Constituição: conceito, supremacia e classificação", 50, 1],
      ["fund", "Princípios fundamentais (arts. 1º a 4º)", 50, 1, "", "../direito%20constitucional/T15_trilha01_direito_constitucional_aula00.html"],
      ["polit", "Direitos políticos", 45, 1],
      ["lodf", "Lei Orgânica do DF: organização do DF e dos Poderes", 84, 1],
      ["soc", "Direitos sociais", 40, 1],
      ["nac", "Nacionalidade", 32, 1],
      ["leg", "Poder Legislativo", 28, 1],
      ["metod", "Métodos e princípios de interpretação", 26, 1],
      ["econ", "Ordem econômica e financeira", 24, 1]
    ] },
    { id: "AP", nome: "Administração Pública", itens: 6, prova: "P1", tec: [["Administração Pública para Auditor - Sefaz DF - 2020", T(32), 1]], fila: [
      ["evol", "Evolução da Administração no Brasil: reformas burocrática e gerencial", 123, 1],
      ["art37", "Administração Pública na Constituição (arts. 37 a 43)", 115, 1],
      ["comp", "Competências da União, comuns e concorrentes", 110, 1],
      ["modelos", "Modelos patrimonialista, burocrático e gerencial", 67, 1],
      ["mun", "Municípios, Estados e Distrito Federal", 85, 1],
      ["org", "Organização político-administrativa (arts. 18 e 19)", 36, 1],
      ["interv", "Intervenção federal e estadual", 23, 1],
      ["acc", "Accountability e governo eletrônico", 29, 1]
    ] },
    { id: "CDF", nome: "Conhecimentos sobre o DF", itens: 2, prova: "P1", tec: [["Conhecimentos sobre o DF para Auditor - Sefaz DF - 2020", T(35), 1]], fila: [
      ["real", "Realidade social, histórica e geográfica do DF e da RIDE", 175, 2],
      ["geo", "Geografia do DF", 28, 1]
    ] }
  ];
  S.DISC.forEach(function (d) { d.fila.sort(function (a, b) { return b[2] - a[2]; }); });
  /* em qual caderno de S.DISC[].tec está cada assunto (posição na lista); sem linha aqui, é o primeiro */
  S.TEC_DE = {
    "LT.lc116": [1], "LT.sn": [1], "LT.kandir": [1], "LT.confaz": [1, 0], "AUD.efd": [1], "DA.improb": [1],
    "ECO.falhas": [1, 0], "ECO.deficit": [1, 0], "ECO.func": [1, 0], "ECO.pol": [0, 1],
    "CEP.tit": [1], "CEP.emp": [1], "CEP.soc": [1], "CEP.sa": [1], "CEP.fal": [1], "CEP.cmerc": [1],
    "CEP.crime": [2], "CEP.func": [2], "CEP.lei": [2], "CEP.fe": [2], "CEP.8137": [2], "CEP.part": [2]
  };
  /* O que digitar na busca do navegador (Ctrl+F), com o Índice do caderno todo expandido. Palavras prováveis no nome do assunto no TEC; "|" separa a segunda tentativa. */
  S.TEC_BUSCA = {
    "LT": {"ricms": "18.955", "riss": "25.508", "lc116": "116", "sn": "123 | Simples Nacional", "pat": "4.567 | 33.269", "ctdf": "Código Tributário | nº 4", "etica": "845 | 4.717", "tlp": "16.090 | 23.499 | TLP", "itbi": "3.830 | 27.576 | ITBI", "iptu": "28.445 | IPTU", "itcd": "3.804 | 34.982 | ITCD", "ipva": "7.431 | 34.024 | IPVA", "lodf": "Tributação | Orçamento", "dl82": "82/1966 | 833", "confaz": "CONFAZ | 24/1975", "benef": "39.753 | 39.803", "kandir": "87/1996 | Kandir"},
    "AUD": {"normas": "NBC TA | NBC PA | Normas", "testes": "Testes | Procedimentos", "interna": "Auditoria Interna | TI 01", "amostra": "Amostragem", "planej": "Planejamento", "evid": "Evidência", "fraude": "Fraude", "areas": "Áreas específicas | Testes", "intind": "Interna e | Independente", "efd": "SINIEF | EFD | NF-e", "gov": "Governamental"},
    "CG": {"bp": "Balanço Patrimonial", "dre": "DRE | Resultado do Exercício", "escr": "Escrituração | Partidas", "dfc": "Fluxos de Caixa | DFC", "estoq": "Estoques | PEPS", "merc": "Mercadorias | CMV", "dva": "Valor Adicionado | DVA", "fatos": "Fatos Contábeis", "princ": "Princípios", "conc": "Conceito | Equação", "dmpl": "DMPL | Mutações", "regime": "Regime | Competência"},
    "DT": {"princ": "Princípios | Limitações", "obrig": "Obrigação", "ext": "Extinção", "comp": "Competência", "especies": "Conceito de Tributo | Espécies", "resp": "Responsabilidade", "legis": "Legislação Tributária | Vigência", "imun": "Imunidade", "est": "Impostos Estaduais | Estados", "lanc": "Lançamento", "taxas": "Taxas", "adm": "Administração Tributária | Dívida Ativa", "fed": "Impostos Federais | Repartição", "garant": "Garantias", "juris": "Jurisprudência | Súmula", "mun": "Impostos Municipais | Municípios", "susp": "Suspensão", "excl": "Exclusão | Isenção"},
    "CC": {"class": "Classificação | Gastos", "abs": "Absorção", "cvl": "Ponto de Equilíbrio | Volume", "mc": "Margem de Contribuição", "var": "Custeio Variável", "abc": "ABC | Atividades", "padrao": "Padrão", "equiv": "Equivalente | Departamentalização", "alav": "Alavancagem | Markup", "compara": "Comparação | Sistemas"},
    "DF": {"ppa": "PPA | LDO", "divida": "Dívida | 29 a", "princ": "Princípios", "rec": "Receita", "desp": "Despesa", "cred": "Créditos Adicionais", "lrfplan": "Planejamento | 3º a", "lrfrec": "Disposições Preliminares | 11 a", "lrftransp": "Transparência | 48", "orc": "Orçamento | Tipos", "lrfdesp": "Pessoal | 15 a", "intro": "Normas Gerais | Funções"},
    "PT": {"interp": "Interpretação | Compreensão", "reesc": "Reescrita | Reescritura", "coes": "Coesão | Coerência", "pont": "Pontuação", "morf": "Classes de Palavras | Morfologia", "sint": "Sintaxe | Funções Sintáticas", "reg": "Regência | Crase", "conc": "Concordância", "tipo": "Tipologia | Gênero", "coloc": "Colocação", "orto": "Ortografia"},
    "ECO": {"merc": "Estruturas de Mercado | Monopólio", "pol": "Política Fiscal | Política Monetária", "prod": "Produção", "moeda": "Moeda | Inflação", "falhas": "Falhas de Mercado | Externalidades", "contas": "Contas Nacionais", "deficit": "NFSP | Déficit", "dem": "Demanda | Oferta", "bpag": "Balanço de Pagamentos", "elast": "Elasticidade", "efic": "Eficiência | Equilíbrio Geral", "func": "Bem-Estar | Funções", "cambio": "Câmbio | Cambial", "custos": "Custos"},
    "MAT": {"tab": "Tabela | Conectivos", "arg": "Argumentação", "equiv": "Equivalência | Negação", "comb": "Combinatória", "jcomp": "Compostos | Equivalentes", "prob": "Probabilidade", "desc": "Dispersão | Média", "amort": "Amortização | SAC", "prop": "Porcentagem | Regra de Três", "inv": "TIR | Investimentos", "jsimp": "Simples", "rendas": "Rendas", "amos": "Amostragem", "geo": "Geometria"},
    "CPU": {"rec": "Receita", "desp": "Despesa", "demo": "Balanço Orçamentário | Balanço Financeiro", "dvp": "Variações Patrimoniais", "supr": "Suprimento | Exercícios Anteriores", "divida": "Dívida", "pcasp": "PCASP | Plano de Contas", "estd": "Estágios | Empenho", "conc": "Conceito | Regime", "prog": "Programação | Descentralização", "estr": "Estágios | Dívida Ativa", "patr": "Depreciação | Provisões", "custos": "Custos"},
    "CEP": {"crime": "Crime | Tipicidade", "tit": "Títulos de Crédito", "emp": "Empresário | Estabelecimento", "coisas": "Posse | Propriedade", "contr": "Contratos", "pess": "Pessoas | Domicílio", "obr": "Obrigações", "soc": "Sociedade | Limitada", "fatos": "Negócio Jurídico | Prescrição", "sa": "Anônima | 6.404", "fal": "Falência | 11.101", "func": "Funcionário | Peculato", "lindb": "LINDB | Introdução", "lei": "Lei Penal", "cmerc": "Mercantis | Bancários", "suc": "Sucessões", "bens": "Bens", "fe": "Fé Pública", "8137": "8.137 | Ordem Tributária", "part": "Particular"},
    "TI": {"office": "Office | Word | Excel", "pmbok": "PMBOK", "itil": "ITIL", "cripto": "Criptografia | Certificado", "net": "Navegadores | Internet", "dw": "Data Warehouse | Mart", "bd": "Relacional | Entidade", "so": "Sistemas Operacionais | Windows", "gp": "Projetos", "bpm": "BPM", "cont": "Continuidade | 27001", "seg": "Segurança da Informação", "min": "Mineração | Data Mining", "hw": "Hardware", "aud": "Auditoria"},
    "DA": {"improb": "8.429 | Improbidade", "licit": "14.133 | Licitações", "lc840": "840", "contr": "Contratos", "atos": "Atos Administrativos", "org": "Organização | Autarquias", "pod": "Poderes", "resp": "Responsabilidade Civil", "ctrl": "Controle", "regime": "Regime Jurídico | Princípios", "serv": "Serviços Públicos | Concessões", "proc": "9.784", "agent": "Agentes"},
    "DC": {"art5": "Individuais e Coletivos | 5º", "ctrl": "Controle de Constitucionalidade", "efic": "Eficácia | Aplicabilidade", "rem": "Remédios | Habeas", "conc": "Conceito | Classificação", "fund": "Princípios Fundamentais | 1º a", "polit": "Políticos", "lodf": "Lei Orgânica", "soc": "Sociais", "nac": "Nacionalidade", "leg": "Legislativo", "metod": "Interpretação | Hermenêutica", "econ": "Ordem Econômica"},
    "AP": {"evol": "Evolução | Reformas", "art37": "37", "comp": "Competências | União", "modelos": "Modelos | Burocrático", "mun": "Municípios | Estados", "org": "Político-Administrativa | 18", "interv": "Intervenção", "acc": "Accountability | Eletrônico"},
    "CDF": {"real": "Realidade | RIDE", "geo": "Geografia"}
  };
  /* Matéria (primeiro nível do Índice) com o nome exato do TEC, conferida só no caderno de Legislação Tributária do DF (captura de tela enviada em 27/12/2026).
     A distribuição dos assuntos entre as matérias foi deduzida pelo tema e pela quantidade de questões. */
  S.TEC_MAT = {
    "LT.ricms": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.riss": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.pat": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.ctdf": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.tlp": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.itbi": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.iptu": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.itcd": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.ipva": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.dl82": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.benef": "Legislação Tributária dos Estados e do Distrito Federal",
    "LT.lodf": "Direito Constitucional Estadual e Distrital",
    "LT.etica": "Ética no Serviço Público e, depois, Legislação Geral Estadual e do DF"
  };
  S.INICIO = "2026-12-23";
  S.META_BLOCO = 40; /* questões por bloco de 1h; a meta do dia é horas × 40 */
  /* ---------- fila de estudo (app.js: estadoFila) ----------
     ORDEM: ordem dos assuntos dentro da disciplina, do que serve de base ao que depende dele e, entre equivalentes, do que mais cai ao que menos cai.
     PRE: pré-requisitos de outra disciplina ou que não podem ser pulados. O assunto só entra na fila com eles vencidos.
     CURTOS: fora dos 80% da contagem do TEC na disciplina e sem item na prova de 2020. Ficam na 2ª volta, em meio bloco. Nenhum assunto sai do plano.
     BASE: curtos que outros assuntos usam; continuam em meio bloco, mas entram na 1ª volta.
     Mudar estas listas muda só o que ainda não foi estudado. */
  S.ORDEM = {
    LT: "kandir ricms lc116 riss ctdf pat sn reforma iptu ipva itbi itcd lodf tlp etica dl82 confaz benef",
    AUD: "normas planej evid testes fraude amostra areas interna efd intind gov",
    CG: "conc princ fatos regime escr bp estoq merc dre dfc dva dmpl",
    DT: "especies princ comp obrig resp legis lanc ext adm garant imun taxas est fed susp excl mun juris",
    CC: "class abs var mc cvl abc padrao equiv compara alav",
    DF: "princ ppa rec desp cred lrfplan lrfrec divida lrftransp orc lrfdesp intro",
    PT: "interp morf sint reg conc pont coes reesc tipo coloc orto",
    ECO: "dem elast prod custos merc falhas contas moeda deficit pol cambio bpag efic func",
    MAT: "tab equiv arg prop jsimp jcomp desc comb prob amort inv rendas amos geo",
    CPU: "conc rec desp estd pcasp supr dvp demo divida prog patr custos estr",
    CEP: "lindb pess emp crime fatos soc tit obr func contr sa fal coisas 8137 fe suc cmerc lei bens part",
    TI: "net so office seg cripto bd dw gp pmbok itil bpm hw aud cont min",
    DA: "regime org atos improb proc licit contr pod lc840 resp serv ctrl agent",
    DC: "conc fund efic art5 rem ctrl lodf polit econ soc leg nac metod",
    AP: "modelos evol art37 comp mun acc org interv",
    CDF: "real geo"
  };
  S.PRE = {
    "LT.kandir": ["DT.especies"], "LT.ricms": ["LT.kandir"], "LT.lc116": ["DT.especies"], "LT.riss": ["LT.lc116"], "LT.ctdf": ["DT.obrig"], "LT.pat": ["DT.lanc"],
    "LT.reforma": ["LT.kandir", "LT.lc116"], "LT.confaz": ["LT.kandir"], "LT.benef": ["LT.ricms"], "LT.lodf": ["DF.ppa"],
    "AUD.testes": ["AUD.evid"], "AUD.areas": ["CG.bp"], "AUD.efd": ["LT.ricms"], "AUD.intind": ["AUD.interna"],
    "CG.princ": ["CG.conc"], "CG.escr": ["CG.fatos", "CG.regime"], "CG.bp": ["CG.escr"], "CG.dre": ["CG.regime", "CG.merc"], "CG.dfc": ["CG.dre"], "CG.dva": ["CG.dre"], "CG.dmpl": ["CG.bp"],
    "DT.imun": ["DT.comp"], "DT.resp": ["DT.obrig"], "DT.ext": ["DT.lanc"], "DT.susp": ["DT.lanc"], "DT.excl": ["DT.lanc"],
    "CC.abs": ["CC.class"], "CC.cvl": ["CC.mc"], "CC.compara": ["CC.abs", "CC.var", "CC.abc"], "CC.alav": ["CC.cvl"],
    "DF.cred": ["DF.desp"], "PT.reesc": ["PT.sint", "PT.pont"], "PT.reg": ["PT.sint"], "PT.conc": ["PT.sint"],
    "ECO.elast": ["ECO.dem"], "ECO.merc": ["ECO.custos", "ECO.elast"], "ECO.pol": ["ECO.moeda", "ECO.contas"], "ECO.efic": ["ECO.merc"],
    "MAT.equiv": ["MAT.tab"], "MAT.arg": ["MAT.equiv"], "MAT.jcomp": ["MAT.jsimp"], "MAT.amort": ["MAT.jcomp"], "MAT.inv": ["MAT.jcomp"], "MAT.rendas": ["MAT.jcomp"], "MAT.prob": ["MAT.comb"], "MAT.amos": ["MAT.desc"],
    "CPU.rec": ["DF.rec"], "CPU.desp": ["DF.desp"], "CPU.pcasp": ["CG.escr"], "CPU.demo": ["CPU.pcasp"],
    "CEP.sa": ["CEP.soc"], "CEP.tit": ["CEP.emp"], "CEP.func": ["CEP.crime"], "CEP.fe": ["CEP.crime"], "CEP.8137": ["CEP.crime"], "CEP.part": ["CEP.func"], "CEP.contr": ["CEP.obr"], "CEP.obr": ["CEP.fatos"],
    "TI.cripto": ["TI.seg"], "TI.dw": ["TI.bd"], "TI.min": ["TI.dw"], "TI.pmbok": ["TI.gp"],
    "DA.atos": ["DA.regime"], "DA.contr": ["DA.licit"], "DC.ctrl": ["DC.conc"], "DC.rem": ["DC.art5"], "AP.evol": ["AP.modelos"]
  };
  S.CURTOS = "LT.confaz LT.benef AUD.intind AUD.gov CG.conc CG.dmpl CG.regime DT.juris DT.mun DT.susp DT.excl CC.alav DF.lrfdesp DF.intro PT.coloc PT.orto ECO.efic ECO.func ECO.custos MAT.rendas MAT.amos MAT.geo CPU.estr CEP.lei CEP.cmerc CEP.bens CEP.part TI.cont TI.seg TI.min DA.ctrl DA.regime DA.agent DC.soc DC.nac DC.leg DC.metod AP.org AP.interv".split(" ");
  S.BASE = ["CG.conc", "CG.regime", "ECO.custos", "TI.seg", "DA.regime"];
  /* Questões da página. Autorais: conteudo/*-questoes.js e s1-mais.js. De prova oficial: reescritas, sem sair do assunto e com a mesma profundidade,
     com a origem sempre citada e o gabarito conferido contra o texto reescrito. S.QUESTOES.push({
       id: "seec2020-p2-51", a: "LT.ricms", ponto: "dentro" (opcional), reescrita: true, fonte: "Cebraspe · SEEC-DF · Auditor-Fiscal · 2020 · P2, item 51",
       texto: "" (opcional), enun: "...", ops: null (Certo/Errado) ou ["A...", "B..."], gab: "C" | "E" | "A".."E" | "X" (anulada), com: "explicação", ex: "exemplo" }) */
  S.QUESTOES = S.QUESTOES || [];
})();
