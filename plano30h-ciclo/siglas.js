/* Glossário do Ciclo 30 h, derivado do que fica no fim de ../plano30h/assets/app.js. Sigla nova: acrescente aqui. */
/* Siglas: ao passar o mouse, mostra o que cada sigla significa (title em <abbr>). */
(function () {
  var G = {
    "DEA": "Despesas de Exercícios Anteriores", "VRL": "Valor Realizável Líquido", "IP": "Protocolo de Internet: o endereço de cada máquina na rede", "SMTP": "Protocolo de envio de e-mail", "IMAP": "Protocolo de recebimento de e-mail com sincronização", "POP3": "Protocolo de recebimento de e-mail que baixa as mensagens", "DNS": "Sistema de Nomes de Domínio", "DHCP": "Protocolo que distribui endereços IP", "TCP": "Protocolo de Controle de Transmissão", "UDP": "Protocolo de Datagrama do Usuário", "VPN": "Rede Privada Virtual", "VGBL": "Plano de previdência privada com cobertura por sobrevivência (Vida Gerador de Benefício Livre)", "PGBL": "Plano Gerador de Benefício Livre, de previdência privada", "HTTP": "Protocolo de transferência de páginas da web", "FTP": "Protocolo de Transferência de Arquivos", "SSH": "Acesso remoto cifrado (Secure Shell)", "URL": "Endereço de um recurso na web", "FUB": "Fundação Universidade de Brasília", "NFC-e": "Nota Fiscal de Consumidor eletrônica", "CIAP": "Controle de Crédito de ICMS do Ativo Permanente", "MVA": "Margem de Valor Agregado", "ETL": "Extração, Transformação e Carga", "OLAP": "Processamento Analítico On-line", "OLTP": "Processamento de Transações On-line", "SQL": "Linguagem de Consulta Estruturada", "DANFE": "Documento Auxiliar da Nota Fiscal Eletrônica", "CT-e": "Conhecimento de Transporte eletrônico", "MDF-e": "Manifesto Eletrônico de Documentos Fiscais", "PIL": "Produto Interno Líquido", "PNB": "Produto Nacional Bruto", "RNB": "Renda Nacional Bruta",
    "MC": "Margem de Contribuição", "PE": "Ponto de Equilíbrio", "VPA": "Variação Patrimonial Aumentativa", "VPD": "Variação Patrimonial Diminutiva", "DVP": "Demonstração das Variações Patrimoniais", "TARF": "Tribunal Administrativo de Recursos Fiscais do DF", "AC": "Autoridade Certificadora", "ACs": "Autoridades Certificadoras", "AR": "Autoridade de Registro", "DAS": "Documento de Arrecadação do Simples Nacional", "EPP": "Empresa de Pequeno Porte", "ME": "Microempresa", "MEI": "Microempreendedor Individual", "PMg": "Produto Marginal", "PMe": "Produto Médio", "SELIC": "Taxa básica de juros (Sistema Especial de Liquidação e de Custódia)", "AES": "Algoritmo de criptografia simétrica (Advanced Encryption Standard)", "RSA": "Algoritmo de criptografia assimétrica (iniciais de Rivest, Shamir e Adleman)", "CTDF": "Código Tributário do Distrito Federal", "SLA": "Acordo de Nível de Serviço", "OLA": "Acordo de Nível Operacional", "JK": "Juscelino Kubitschek", "ITR": "Imposto sobre a Propriedade Territorial Rural", "CDB": "Certificado de Depósito Bancário", "SHA": "Família de funções de hash (Secure Hash Algorithm)", "INPC": "Índice Nacional de Preços ao Consumidor", "IPCA": "Índice Nacional de Preços ao Consumidor Amplo", "IBGE": "Instituto Brasileiro de Geografia e Estatística", "HTTPS": "Protocolo seguro da web (HTTP com criptografia)", "FGTS": "Fundo de Garantia do Tempo de Serviço", "MCASP": "Manual de Contabilidade Aplicada ao Setor Público", "INPI": "Instituto Nacional da Propriedade Industrial", "ECC": "Criptografia de Curvas Elípticas", "ICP": "Infraestrutura de Chaves Públicas", "UNESCO": "Organização das Nações Unidas para a Educação, a Ciência e a Cultura", "RAs": "Regiões Administrativas", "CGSN": "Comitê Gestor do Simples Nacional", "DODF": "Diário Oficial do Distrito Federal", "IIA": "Instituto dos Auditores Internos", "ECD": "Escrituração Contábil Digital", "SPED": "Sistema Público de Escrituração Digital", "PNCP": "Portal Nacional de Contratações Públicas", "JCP": "Juros sobre o Capital Próprio", "IPEDF": "Instituto de Pesquisa e Estatística do Distrito Federal", "EIRELI": "Empresa Individual de Responsabilidade Limitada (extinta)", "ITI": "Instituto Nacional de Tecnologia da Informação", "LCR": "Lista de Certificados Revogados", "CEI": "Campanha de Erradicação de Invasões", "URV": "Unidade Real de Valor", "FGV": "Fundação Getulio Vargas", "REFIS": "Programa de recuperação fiscal",
    "EAP": "Estrutura Analítica do Projeto", "VA": "Valor Agregado", "VP": "Valor Planejado", "CR": "Custo Real", "CPF": "Cadastro de Pessoas Físicas", "CNPJ": "Cadastro Nacional da Pessoa Jurídica", "CLT": "Consolidação das Leis do Trabalho", "ADPF": "Arguição de Descumprimento de Preceito Fundamental", "OAB": "Ordem dos Advogados do Brasil", "INSS": "Instituto Nacional do Seguro Social", "ONG": "Organização Não Governamental", "PMO": "Escritório de projetos", "PIB": "Produto Interno Bruto", "IFRS": "Normas internacionais de contabilidade", "LIMPE": "Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência",
    "RICMS": "Regulamento do ICMS (no DF, Decreto 18.955/1997)", "RISS": "Regulamento do ISS (no DF, Decreto 25.508/2005)", "ITCD": "Imposto sobre Transmissão Causa Mortis e Doação (nome usado no DF)",
    "TLP": "Taxa de Limpeza Pública", "CIP": "Contribuição de Iluminação Pública", "CONFAZ": "Conselho Nacional de Política Fazendária, que reúne as fazendas dos estados e do DF",
    "SINIEF": "Sistema Nacional Integrado de Informações Econômico-Fiscais", "NF-e": "Nota Fiscal eletrônica", "ECF": "Emissor de Cupom Fiscal", "EFD": "Escrituração Fiscal Digital",
    "ADC": "Ação Declaratória de Constitucionalidade", "ADI": "Ação Direta de Inconstitucionalidade", "ADIs": "Ações Diretas de Inconstitucionalidade",
    "PEPS": "Primeiro que Entra, Primeiro que Sai", "UEPS": "Último que Entra, Primeiro que Sai", "CMV": "Custo das Mercadorias Vendidas", "DLPA": "Demonstração dos Lucros ou Prejuízos Acumulados",
    "ABC": "Custeio Baseado em Atividades (Activity-Based Costing)", "NFSP": "Necessidade de Financiamento do Setor Público", "SAC": "Sistema de Amortização Constante",
    "TIR": "Taxa Interna de Retorno", "TMA": "Taxa Mínima de Atratividade", "PCASP": "Plano de Contas Aplicado ao Setor Público", "PMBOK": "Guia de boas práticas em gerenciamento de projetos",
    "ITIL": "Biblioteca de boas práticas de gestão de serviços de TI", "BPM": "Gestão de Processos de Negócio (Business Process Management)", "BPMN": "Notação para desenhar processos de negócio",
    "RIDE": "Região Integrada de Desenvolvimento do Distrito Federal e Entorno", "LINDB": "Lei de Introdução às Normas do Direito Brasileiro", "LODF": "Lei Orgânica do Distrito Federal",
    "DASP": "Departamento Administrativo do Serviço Público, criado em 1938", "NBC PG": "Norma Brasileira de Contabilidade, Profissional Geral", "NBC TI 01": "Norma de auditoria interna do CFC",
    "PA": "Profissional do Auditor independente", "PI": "Profissional do auditor Interno",
    "EMPREGA": "Programa de incentivo fiscal do DF ligado à geração de emprego", "TEC": "Tec Concursos, site de questões", "P1": "Prova 1: conhecimentos básicos", "P2": "Prova 2: conhecimentos específicos, com peso três vezes maior em 2020", "MP": "Medida Provisória",
    "SEEC": "Secretaria de Estado de Economia do DF, que organizou o concurso de 2020", "D+": "Dias depois do último estudo", "PDF": "Formato de documento",
    "SOMASE": "Função que soma com condição", "PROCV": "Função Procura Vertical", "SIA": "Setor de Indústria e Abastecimento, em Brasília", "IA": "Inteligência Artificial", "ID": "Número que identifica a questão",
    "CF": "Constituição Federal de 1988", "CTN": "Código Tributário Nacional (Lei 5.172/1966)", "ADCT": "Ato das Disposições Constitucionais Transitórias, a parte final da Constituição",
    "EC": "Emenda Constitucional", "LC": "Lei Complementar", "MP": "Medida Provisória", "STF": "Supremo Tribunal Federal", "STJ": "Superior Tribunal de Justiça",
    "SV": "Súmula Vinculante do STF", "TCU": "Tribunal de Contas da União", "TCDF": "Tribunal de Contas do Distrito Federal", "CGU": "Controladoria-Geral da União",
    "SEFAZ": "Secretaria de Estado de Fazenda", "DF": "Distrito Federal", "ES": "Espírito Santo", "CN": "Congresso Nacional",
    "ICMS": "Imposto sobre Circulação de Mercadorias e Serviços (estadual)", "ISS": "Imposto Sobre Serviços (municipal)", "IPI": "Imposto sobre Produtos Industrializados (federal)",
    "IPVA": "Imposto sobre a Propriedade de Veículos Automotores (estadual)", "IPTU": "Imposto Predial e Territorial Urbano (municipal)",
    "ITCMD": "Imposto sobre Transmissão Causa Mortis e Doação (estadual)", "ITBI": "Imposto sobre Transmissão de Bens Imóveis entre vivos (municipal)",
    "IR": "Imposto de Renda (federal)", "IRPF": "Imposto de Renda da Pessoa Física", "IRPJ": "Imposto de Renda da Pessoa Jurídica", "IOF": "Imposto sobre Operações Financeiras (federal)",
    "IE": "Imposto de Exportação (federal)", "IS": "Imposto Seletivo (federal, criado pela EC 132/2023)", "IGF": "Imposto sobre Grandes Fortunas (federal, ainda não instituído)",
    "IBS": "Imposto sobre Bens e Serviços (estados, DF e municípios; Reforma Tributária)", "CBS": "Contribuição sobre Bens e Serviços (federal; Reforma Tributária)",
    "IVA": "Imposto sobre Valor Agregado", "PIS": "Programa de Integração Social (contribuição federal)", "Cofins": "Contribuição para o Financiamento da Seguridade Social",
    "COFINS": "Contribuição para o Financiamento da Seguridade Social", "CSLL": "Contribuição Social sobre o Lucro Líquido",
    "CIDE": "Contribuição de Intervenção no Domínio Econômico", "Cide": "Contribuição de Intervenção no Domínio Econômico",
    "COSIP": "Contribuição para o custeio do Serviço de Iluminação Pública (municipal)", "DIFAL": "Diferencial de alíquota do ICMS entre estados",
    "ZFM": "Zona Franca de Manaus", "FPE": "Fundo de Participação dos Estados", "FPM": "Fundo de Participação dos Municípios",
    "ARO": "Operação de crédito por Antecipação de Receita Orçamentária", "Fundeb": "Fundo de Manutenção e Desenvolvimento da Educação Básica",
    "LRF": "Lei de Responsabilidade Fiscal (LC 101/2000)", "LOA": "Lei Orçamentária Anual", "LDO": "Lei de Diretrizes Orçamentárias", "PPA": "Plano Plurianual",
    "RCL": "Receita Corrente Líquida", "NBC": "Norma Brasileira de Contabilidade", "NBC TA": "Norma Brasileira de Contabilidade, Técnica de Auditoria independente",
    "NBC PA": "Norma Brasileira de Contabilidade, Profissional do Auditor independente", "NBC TI": "Norma Brasileira de Contabilidade, Técnica de auditoria Interna",
    "NBC PI": "Norma Brasileira de Contabilidade, Profissional do auditor Interno", "NBC TR": "Norma Brasileira de Contabilidade, Técnica de Revisão",
    "NBC TO": "Norma Brasileira de Contabilidade, Técnica de Outros trabalhos de asseguração", "NBC TSC": "Norma Brasileira de Contabilidade, Técnica de Serviços Correlatos",
    "CFC": "Conselho Federal de Contabilidade", "CPC": "Comitê de Pronunciamentos Contábeis (ou um pronunciamento dele)", "CPCs": "Pronunciamentos do Comitê de Pronunciamentos Contábeis",
    "PL": "Patrimônio Líquido (em contabilidade)", "DRE": "Demonstração do Resultado do Exercício", "DFC": "Demonstração dos Fluxos de Caixa",
    "DW": "Data Warehouse, armazém de dados para análise", "SCD": "Slowly Changing Dimension, dimensão que muda devagar", "ELT": "Extract, Load, Transform: extrair, carregar e depois transformar",
    "MOLAP": "OLAP em cubo próprio (multidimensional)", "ROLAP": "OLAP sobre banco relacional", "HOLAP": "OLAP híbrido",
    "PDRAE": "Plano Diretor da Reforma do Aparelho do Estado (1995)", "PSO": "Public Service Orientation, serviço orientado ao público",
    "TJDFT": "Tribunal de Justiça do Distrito Federal e dos Territórios", "MPDFT": "Ministério Público do Distrito Federal e Territórios",
    "DACTE": "Documento Auxiliar do Conhecimento de Transporte Eletrônico", "DAMDFE": "Documento Auxiliar do Manifesto Eletrônico de Documentos Fiscais",
    "NFS-e": "Nota Fiscal de Serviços eletrônica", "CVM": "Comissão de Valores Mobiliários",
    "OSCIP": "Organização da Sociedade Civil de Interesse Público", "OSC": "Organização da Sociedade Civil", "BRB": "Banco de Brasília",
    "NBASP": "Normas Brasileiras de Auditoria do Setor Público", "ISSAI": "Normas Internacionais das Entidades Fiscalizadoras Superiores", "INTOSAI": "Organização Internacional das Entidades Fiscalizadoras Superiores",
    "CDA": "Certidão de Dívida Ativa", "SGBD": "Sistema Gerenciador de Banco de Dados", "ACID": "Atomicidade, Consistência, Isolamento e Durabilidade",
    "ANEEL": "Agência Nacional de Energia Elétrica", "BCNF": "Boyce-Codd Normal Form, forma normal mais rígida que a 3ª", "DDL": "Data Definition Language, comandos de estrutura", "DML": "Data Manipulation Language, comandos de dados", "DCL": "Data Control Language, comandos de permissão",
    "NTFS": "New Technology File System, sistema de arquivos do Windows", "RAM": "Random Access Memory, memória de trabalho", "GPL": "General Public License, licença de software livre",
    "ABM": "Activity-Based Management, gestão baseada em atividades", "PGR": "Procurador-Geral da República",
    "TSP": "Técnica do Setor Público (em NBC TSP)", "G2C": "Government to Citizen: governo para o cidadão", "G2B": "Government to Business: governo para a empresa", "G2G": "Government to Government: governo para governo", "G2E": "Government to Employee: governo para o servidor", "PERT": "Program Evaluation and Review Technique: técnica de estimativa com três durações", "PO": "Product Owner: quem define a prioridade do produto", "CIF": "Custos Indiretos de Fabricação", "IPSAS": "International Public Sector Accounting Standards: normas internacionais de contabilidade do setor público", "CSV": "Comma-Separated Values: planilha em texto separado por vírgulas", "BPM6": "Balance of Payments Manual, 6ª edição: manual do balanço de pagamentos", "BPM5": "Balance of Payments Manual, 5ª edição", "WBS": "Work Breakdown Structure: estrutura analítica do projeto (EAP)", "RACI": "Responsible, Accountable, Consulted, Informed: quem faz, responde, é consultado e é informado", "IDP": "Índice de Desempenho de Prazo", "IDC": "Índice de Desempenho de Custo", "FMI": "Fundo Monetário Internacional", "VPL": "Valor Presente Líquido", "RREO": "Relatório Resumido da Execução Orçamentária", "RGF": "Relatório de Gestão Fiscal", "AS-IS": "do inglês “como é”: o processo atual", "TO-BE": "do inglês “como será”: o processo futuro", "TJ": "Tribunal de Justiça", "BPMS": "Business Process Management System: sistema que apoia a gestão de processos", "PDCA": "Plan, Do, Check, Act: planejar, fazer, checar, agir", "SIGGO": "Sistema Integrado de Gestão Governamental (DF)", "SIAFI": "Sistema Integrado de Administração Financeira do Governo Federal", "RG": "Registro Geral: carteira de identidade", "CBOK": "Common Body of Knowledge: guia de conhecimentos em gestão de processos", "CMM": "Capability Maturity Model: modelo de maturidade", "TSE": "Tribunal Superior Eleitoral", "PERFAD": "macete: Promulgada, Escrita, Rígida, Formal, Analítica, Dogmática", "MODERECOPA": "macete: moratória, depósito, reclamações e recursos, concessão de liminar ou tutela, parcelamento", "GAO": "Grau de Alavancagem Operacional", "RTO": "Recovery Time Objective: tempo objetivado de recuperação", "RPO": "Recovery Point Objective: ponto objetivado de recuperação (perda de dados aceita)", "MTBF": "Mean Time Between Failures: tempo médio entre falhas", "MTTR": "Mean Time To Repair: tempo médio para reparo", "BIA": "Business Impact Analysis: análise de impacto nos negócios", "MTPD": "Maximum Tolerable Period of Disruption: período máximo tolerável de interrupção", "MBCO": "Minimum Business Continuity Objective: nível mínimo de serviço", "PCN": "Plano de Continuidade de Negócios", "PRD": "Plano de Recuperação de Desastres", "ISO": "International Organization for Standardization: organização internacional de normas", "PATI": "macete: Presunção, Autoexecutoriedade, Tipicidade, Imperatividade", "PLAR": "macete: Previsão, Lançamento, Arrecadação, Recolhimento", "COFIFOMOB": "macete: COmpetência, FInalidade, FOrma, MOtivo, OBjeto", "CID": "macete: Confidencialidade, Integridade, Disponibilidade", "IPS": "Intrusion Prevention System: sistema que detecta e bloqueia invasões", "IDS": "Intrusion Detection System: sistema que detecta invasões", "SPC": "Serviço de Proteção ao Crédito", "DMZ": "Demilitarized Zone: zona de rede separada para servidores públicos", "RKW": "sigla alemã do custeio pleno, que inclui custos e despesas", "APA": "Área de Proteção Ambiental", "CRISP-DM": "Cross Industry Standard Process for Data Mining: roteiro de seis fases para mineração de dados", "KDD": "Knowledge Discovery in Databases: descoberta de conhecimento em bases de dados", "OS": "Organização Social", "SVM": "Support Vector Machine: técnica de classificação que traça a melhor fronteira entre grupos", "DBSCAN": "técnica de agrupamento por densidade", "PCA": "Principal Component Analysis: análise de componentes principais", "k-NN": "k-Nearest Neighbors: classifica pelos vizinhos mais próximos", "SENAI": "Serviço Nacional de Aprendizagem Industrial", "DMPL": "Demonstração das Mutações do Patrimônio Líquido", "DVA": "Demonstração do Valor Adicionado", "BP": "Balanço Patrimonial",
    "PECLD": "Perdas Estimadas em Créditos de Liquidação Duvidosa", "RA": "Risco de Auditoria", "TI": "Tecnologia da Informação",
    "LGPD": "Lei Geral de Proteção de Dados (Lei 13.709/2018)", "LAI": "Lei de Acesso à Informação (Lei 12.527/2011)", "SUS": "Sistema Único de Saúde",
    "CEBRASPE": "Centro Brasileiro de Pesquisa em Avaliação e Seleção e de Promoção de Eventos, a banca", "Cebraspe": "Centro Brasileiro de Pesquisa em Avaliação e Seleção e de Promoção de Eventos, a banca"
  };
  var ks = Object.keys(G).sort(function (a, b) { return b.length - a.length; }).map(function (k) { return k.replace(/ /g, "\\s"); });
  var L = "A-Za-zÀ-ÖØ-öø-ÿ0-9";
  var RE = new RegExp("(^|[^" + L + "])(" + ks.join("|") + ")(?=$|[^" + L + "])", "g");
  var FORA = "script,style,abbr,code,pre,input,textarea,select,option,#gate,#nuvem-btn,#nuvem-pnl,#hl-bar,.tec-l,.tec-a,.tec-b";
  function marca(raiz) {
    if (!raiz) return;
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, { acceptNode: function (t) {
      var pe = t.parentElement; RE.lastIndex = 0;
      return pe && !pe.closest(FORA) && RE.test(t.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } }), nos = [], n;
    while ((n = w.nextNode())) nos.push(n);
    nos.forEach(function (t) {
      var s = t.data, f = document.createDocumentFragment(), i = 0, m;
      RE.lastIndex = 0;
      while ((m = RE.exec(s))) {
        var ini = m.index + m[1].length, sig = m[2];
        if (ini > i) f.appendChild(document.createTextNode(s.slice(i, ini)));
        var ab = document.createElement("abbr");
        ab.title = G[sig] || G[sig.replace(/\s+/g, " ")] || ""; ab.textContent = sig; f.appendChild(ab);
        i = ini + sig.length;
      }
      if (i < s.length) f.appendChild(document.createTextNode(s.slice(i)));
      t.parentNode.replaceChild(f, t);
    });
  }
  var app = null, fila = false;
  function roda() { fila = false; marca(app); }
  function inicia() {
    app = document.getElementById("app"); if (!app) return;
    roda();
    new MutationObserver(function () { if (!fila) { fila = true; setTimeout(roda, 0); } }).observe(app, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicia); else inicia();
  if (window.SEFAZ) window.SEFAZ.siglas = G;
  /* No celular não existe passar o mouse: tocar na sigla mostra a explicação. */
  document.addEventListener("click", function (e) {
    var v = document.getElementById("sigla-b"); if (v) v.remove();
    var ab = e.target.closest && e.target.closest("abbr[title]");
    if (!ab || ab.closest("button,a,summary,[role=button]")) return;
    var r = ab.getBoundingClientRect(), b = document.createElement("div");
    b.id = "sigla-b"; b.setAttribute("role", "status"); b.textContent = ab.textContent + ": " + ab.title; document.body.appendChild(b);
    b.style.top = (window.scrollY + r.bottom + 6) + "px"; b.style.left = Math.max(8, Math.min(r.left, innerWidth - b.offsetWidth - 8)) + "px";
  });
})();
