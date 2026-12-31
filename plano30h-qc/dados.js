/* QC 30h: números e critérios. Três ciclos completos de 40 horas.
   Fonte: QConcursos (questoes-de-concursos/disciplinas), lido em 30/12/2026. Só contagens: nenhuma questão de lá foi copiada.
   T: assunto do banco -> [questões no QConcursos (todas as bancas), endereço do tema no site, questões do Cebraspe de 2022 a 2026].
   Endereço ou número ausente: não foi conferido, e a página abre a disciplina inteira. Prova de 2020: itens e pesos do edital da SEEC-DF. */
window.SEFAZ = window.SEFAZ || {};
(function (S) {
  "use strict";
  S.KEY = "p30qc1"; S.Q_HORA = 40; S.FATIA = 20; S.LIDO = "30/12/2026";
  S.SITE = "https://www.qconcursos.com/questoes-de-concursos/disciplinas/";
  S.FILTRO = "/questoes?examining_board_ids[]=2" + [2022, 2023, 2024, 2025, 2026].map(function (a) { return "&publication_year[]=" + a; }).join("");
  /* disciplina: [endereço no site, total no site] */
  S.QCD = {
    LT: ["direito-legislacao-estadual/legislacao-do-distrito-federal-normas-distritais-e-federais", 1717], AUD: ["ciencias-contabeis-auditoria", 0], DT: ["direito-direito-tributario", 24796], CG: ["ciencias-contabeis-contabilidade-geral", 37066],
    CC: ["ciencias-contabeis-contabilidade-de-custos", 4985], DF: ["direito-direito-financeiro", 10784], PT: ["letras-portugues", 259531], ECO: ["economia-economia", 19072], MAT: ["matematica-raciocinio-logico", 32978],
    CEP: ["direito-direito-civil", 20372], CPU: ["ciencias-contabeis-contabilidade-publica", 31196], TI: ["tecnologia-da-informacao-nocoes-de-informatica", 74739], DA: ["direito-direito-administrativo", 86457],
    DC: ["direito-direito-constitucional", 64609], AP: ["administracao-administracao-publica", 14357], CDF: ["direito-legislacao-estadual", 0]
  };
  /* temas com muita questão no site e sem assunto próprio no Ciclo 30h */
  S.NOVOS = {
    LT: [["acess", "Obrigações acessórias: cupom fiscal, NF-e e livro fiscal eletrônico"]],
    AP: [["gestao", "Gestão pública: compliance, redes, qualidade e ética"]],
    DA: [["terc", "Lei das Estatais (13.303/2016) e terceiro setor"]],
    CEP: [["espec", "Civil: contratos em espécie"], ["fam", "Civil: casamento e regime de bens"]],
    MAT: [["conj", "Conjuntos, lógica de primeira ordem e problemas matriciais"]],
    AUD: [["trib", "Auditoria tributária: caixa, passivo fictício e receita omitida"], ["iss", "Auditoria do ISS: base de cálculo por setor"], ["relat", "Relatório e opinião do auditor"], ["ci", "Controle interno e gestão de riscos (COSO)"]],
    CG: [["prov", "Provisões e contingências (CPC 25)"], ["imob", "Imobilizado, intangível e valor recuperável"], ["mep", "Investimentos e equivalência patrimonial"]]
  };
  S.T = {
    /* Legislação do DF: o site tem poucas questões; a ordem vem dos itens da prova de 2020 (S.LT20) e do tema nacional do mesmo imposto */
    "LT.ricms": [1298], "LT.riss": [1245], "LT.lc116": [1245], "LT.kandir": [1298], "LT.sn": [533], "LT.pat": [251], "LT.ctdf": [18], "LT.etica": [19], "LT.tlp": [117], "LT.itbi": [635], "LT.iptu": [1269], "LT.itcd": [454], "LT.ipva": [356], "LT.lodf": [581], "LT.dl82": [4], "LT.confaz": [0], "LT.benef": [0], "LT.reforma": [54],
    "AUD.normas": [1942, "normas-de-auditoria", 120], "AUD.testes": [2585, "testes-procedimentos-e-tecnicas-de-auditoria", 139], "AUD.interna": [612, "auditoria-interna-contabil", 20], "AUD.amostra": [402], "AUD.planej": [447], "AUD.evid": [365], "AUD.fraude": [277], "AUD.areas": [99], "AUD.intind": [649, "tipos-de-auditoria"], "AUD.efd": [224], "AUD.gov": [0], "AUD.relat": [1549, "documentos-e-relatorios", 69], "AUD.ci": [1324, "controle-interno", 247],
    "CG.bp": [3633], "CG.dre": [5624, null, 225], "CG.escr": [2472, null, 105], "CG.dfc": [2036, null, 92], "CG.estoq": [1288, "operacoes-com-mercadorias"], "CG.merc": [1288, "operacoes-com-mercadorias"], "CG.dva": [761, null, 30], "CG.fatos": [804], "CG.princ": [1533], "CG.conc": [1236, "contabilidade-nocoes-gerais"], "CG.dmpl": [619], "CG.regime": [567], "CG.prov": [984, "provisoes-passivos-contingentes-e-ativos-contingentes", 80], "CG.imob": [2141, "amortizacao-depreciacao-e-exaustao"], "CG.mep": [2372, "investimentos", 120],
    "DT.princ": [2638, "limitacoes-constitucionais-ao-poder-de-tributar-principios-tributarios", 133], "DT.obrig": [2798, "obrigacao-tributaria", 97], "DT.ext": [1904, "extincao-do-credito-tributario", 79], "DT.comp": [2247, "competencia-tributaria", 82], "DT.especies": [2641, "conceito-de-tributo-e-especies-tributarias", 135], "DT.resp": [1055, "solidariedade-e-responsabilidade-tributaria", 44], "DT.legis": [1839, "legislacao-do-direito-tributario", 55], "DT.imun": [1403, "limitacoes-constitucionais-ao-poder-de-tributar-imunidades", 63], "DT.est": [2300, "impostos-estaduais", 159], "DT.lanc": [1343, "lancamento-tributario", 36], "DT.taxas": [1239, "conceito-de-tributo-e-especies-tributarias"], "DT.adm": [1554, "administracao-tributaria", 79], "DT.fed": [2805], "DT.garant": [433], "DT.juris": [0], "DT.mun": [4121, "tributos-municipais", 122], "DT.susp": [1160, "suspensao-do-credito-tributario", 49], "DT.excl": [1048, "exclusao-do-credito-tributario", 31],
    "CC.class": [1437], "CC.abs": [479], "CC.cvl": [609], "CC.mc": [372], "CC.var": [297], "CC.abc": [208], "CC.padrao": [93], "CC.equiv": [129], "CC.alav": [191], "CC.compara": [0],
    "DF.ppa": [2321, "as-leis-orcamentarias-ppa-ldo-e-loa"], "DF.divida": [837, "divida-e-endividamento"], "DF.princ": [673, "principios-orcamentarios"], "DF.rec": [1126, "a-receita-publica"], "DF.desp": [706, "a-despesa-publica"], "DF.cred": [500, "os-creditos-orcamentarios-e-adicionais"], "DF.lrfplan": [551, "lei-de-responsabilidade-fiscal-lc-n-101-de-2000"], "DF.lrfrec": [351, "lei-de-responsabilidade-fiscal-lc-n-101-de-2000"], "DF.lrftransp": [719], "DF.orc": [204, "o-orcamento-aspectos-gerais"], "DF.lrfdesp": [916], "DF.intro": [416],
    "PT.interp": [81348], "PT.reesc": [12609], "PT.coes": [20258], "PT.pont": [23734], "PT.morf": [43868], "PT.sint": [23576], "PT.reg": [25627], "PT.conc": [16599], "PT.tipo": [10251], "PT.coloc": [4946], "PT.orto": [27794],
    "ECO.merc": [1039], "ECO.pol": [1177], "ECO.prod": [1368], "ECO.moeda": [1645], "ECO.falhas": [452], "ECO.contas": [1296], "ECO.deficit": [0], "ECO.dem": [1110], "ECO.bpag": [1084], "ECO.elast": [518], "ECO.efic": [0], "ECO.func": [668], "ECO.cambio": [1084], "ECO.custos": [0],
    "MAT.tab": [7595], "MAT.arg": [2656], "MAT.equiv": [5237], "MAT.comb": [4364], "MAT.jcomp": [2460], "MAT.prob": [5926], "MAT.desc": [6652], "MAT.amort": [852], "MAT.prop": [1433], "MAT.inv": [853], "MAT.jsimp": [2321], "MAT.rendas": [141], "MAT.amos": [1540], "MAT.geo": [690],
    "CEP.crime": [4318], "CEP.tit": [1066], "CEP.emp": [1415], "CEP.coisas": [2720], "CEP.contr": [3719], "CEP.pess": [3092], "CEP.obr": [2394], "CEP.soc": [2128], "CEP.fatos": [4260], "CEP.sa": [901], "CEP.fal": [1256], "CEP.func": [2701], "CEP.lindb": [1629], "CEP.lei": [1729], "CEP.cmerc": [477], "CEP.suc": [1192], "CEP.bens": [1382], "CEP.fe": [833], "CEP.8137": [575], "CEP.part": [338],
    "CPU.rec": [2559], "CPU.desp": [1244], "CPU.demo": [4712], "CPU.dvp": [2406], "CPU.supr": [449], "CPU.divida": [1250], "CPU.pcasp": [2796], "CPU.estd": [848], "CPU.conc": [1370], "CPU.prog": [761], "CPU.estr": [763], "CPU.patr": [1781], "CPU.custos": [373],
    "TI.office": [37622], "TI.pmbok": [3058], "TI.itil": [2825], "TI.cripto": [3885], "TI.net": [24504], "TI.dw": [1740], "TI.bd": [4323], "TI.so": [17657], "TI.gp": [1939], "TI.bpm": [1633], "TI.cont": [2197], "TI.seg": [7283], "TI.min": [625], "TI.hw": [9358], "TI.aud": [1894],
    "DA.improb": [10241], "DA.licit": [12298], "DA.lc840": [335], "DA.contr": [3597], "DA.atos": [11831], "DA.org": [12104], "DA.pod": [6642], "DA.resp": [3539], "DA.ctrl": [4122], "DA.regime": [11306], "DA.serv": [5013], "DA.proc": [7944], "DA.agent": [18713],
    "DC.art5": [6644], "DC.lodf": [581], "DC.ctrl": [4543], "DC.efic": [936], "DC.rem": [5889], "DC.conc": [2629], "DC.fund": [3756], "DC.polit": [2733], "DC.soc": [4389], "DC.nac": [2221], "DC.leg": [8852], "DC.metod": [730], "DC.econ": [4643],
    "AP.evol": [861], "AP.art37": [8285], "AP.comp": [3047], "AP.mun": [3951], "AP.modelos": [1961], "AP.org": [3029], "AP.acc": [3445], "AP.interv": [750]
  };
  /* sem contagem própria no site (0 em S.T): peso arbitrado, usado só para escolher as questões; na tela aparece "sem contagem" */
  S.SEM = { "AUD.gov": 150, "DT.juris": 400, "CC.compara": 98, "ECO.deficit": 700, "ECO.efic": 300, "ECO.custos": 500, "CDF.real": 80, "CDF.geo": 20, "LT.confaz": 1, "LT.benef": 1 };
  /* itens da prova de 2020 por assunto de Legislação Tributária: mandam na ordem dela */
  S.LT20 = { ricms: 3, riss: 2, kandir: 1, tlp: 1, ctdf: 3, pat: 3, iptu: 3, ipva: 3, itbi: 3, dl82: 2, sn: 2, lodf: 3, etica: 2 };
  /* Três ciclos completos, de 40 blocos de 1 hora (120 horas). Cada ciclo passa por todas as disciplinas e tem 4 etapas de 10 blocos. Cada bloco tem duas fatias de 20 questões (30 minutos).
     Fatias por disciplina em cada ciclo: o bastante para as questões do nível daquele ciclo, com espaço para a volta dos erros; a sobra vai para a Prova 2, que tem peso 3.
     Os 30 primeiros blocos do ciclo 1 não podem mudar: há respostas guardadas neles. */
  S.CICLOS = [
    { nome: "Ciclo 1 · Base", txt: "Todas as disciplinas, com as questões mais fáceis de cada tema", b: ["LT LT", "AUD AUD", "DT PT", "CG CC", "LT DF", "DT MAT", "AUD CEP", "LT ECO", "DT DA", "CPU TI", "LT LT", "AUD CG", "DT DT", "CC AUD", "LT PT", "DF MAT", "AUD AUD", "DT CEP", "CG LT", "ECO DC", "LT LT", "AUD CC", "DT CG", "LT PT", "AUD CPU", "DF TI", "LT CG", "DT DA", "AUD AP", "REV REV", "ECO MAT", "TI CEP", "DA DC", "DF CPU", "CEP AP", "CDF ECO", "CEP MAT", "TI DA", "DC CEP", "REV REV"] },
    { nome: "Ciclo 2 · Avanço", txt: "Todas as disciplinas de novo, com as questões médias e a volta dos erros", b: ["CDF LT", "CEP AUD", "CG DT", "CC DF", "CPU MAT", "TI PT", "ECO DA", "AP DC", "LT CEP", "AUD CG", "DT CC", "DF CPU", "MAT TI", "LT CEP", "PT ECO", "DA AP", "DC AUD", "CG DT", "CC DF", "LT CEP", "CPU MAT", "TI AUD", "CG DT", "PT ECO", "DA AP", "DC LT", "CEP CC", "DF CPU", "MAT TI", "AUD CG", "DT LT", "CEP PT", "ECO DA", "AP DC", "CC DF", "CPU MAT", "TI AUD", "CG DT", "LT CEP", "REV REV"] },
    { nome: "Ciclo 3 · Prova", txt: "Todas as disciplinas pela terceira vez, com as questões mais difíceis e o fechamento dos erros", b: ["AP CDF", "LT AUD", "DT CEP", "CG LT", "DF ECO", "MAT AUD", "DA CC", "LT DT", "PT CPU", "TI AUD", "DC LT", "CEP CG", "DT AUD", "LT DF", "ECO MAT", "DA LT", "AUD CEP", "DT LT", "CC PT", "AUD CG", "CPU TI", "LT DC", "DT CEP", "AUD LT", "AP DF", "ECO MAT", "DA LT", "AUD DT", "CG CEP", "LT AUD", "CC PT", "DT LT", "CPU TI", "DC AUD", "DF ECO", "LT MAT", "DA CG", "CEP DT", "AUD LT", "REV REV"] }
  ];
})(window.SEFAZ);
