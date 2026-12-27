/* Semanas de 22/4/2027 em diante, parte 2. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut15", id, o); };

  n("CEP.bens", {
    secoes: [["Bens",
      t(["Imóvel", "Móvel"], [["Solo e o que se <b>incorpora</b> a ele", "O que se move ou se remove sem estragar"], ["Direitos <b>reais</b> sobre imóvel e suas ações", "<b>Energia</b> com valor econômico; direitos reais sobre móvel; <b>créditos</b>"], ["<b>Direito à herança aberta</b>", "Material de <b>demolição</b> e o ainda não usado"], ["Casa que se move <b>inteira</b>; telha retirada para <b>voltar</b>", "Gado"]]) + dica("telha <b>retirada para voltar</b>: imóvel. Telha da <b>casa demolida</b>: móvel. Navio e avião são móveis, mas aceitam <b>hipoteca</b>.") +
      t(["Classe", "Sentido", "Exemplo"], [["<b>Fungível</b>", "Troca por outro igual; só <b>móvel</b>", "Arroz, dinheiro; não o quadro raro"], ["<b>Consumível</b>", "Acaba no uso, ou está <b>à venda</b>", "Comida; livro na loja"], ["<b>Divisível</b>", "Divide sem perder valor ou uso", "Terreno grande"], ["Indivisível", "Pela natureza, pela <b>lei</b> ou por <b>vontade</b>", "Cavalo"], ["<b>Singular</b>", "Vale sozinho", "Um livro"], ["<b>Universalidade de fato</b>", "Bens da mesma pessoa com destino único", "Biblioteca, rebanho"], ["<b>Universalidade de direito</b>", "Conjunto de <b>relações jurídicas</b>", "Herança, patrimônio"]]) +
      p("<b>Principal e acessório</b>: o acessório <b>segue</b> o principal.") + ex("vendeu a casa, foi a porta.") +
      p("<b>Pertença</b>: ajuda outro bem sem fazer parte dele. <b>Não segue</b> o principal, salvo lei, vontade ou circunstâncias.") + ex("trator da fazenda: vende-se a fazenda, o trator fica com o vendedor, se nada disser.") +
      t(["Benfeitoria", "Para", "Possuidor de boa-fé", "De má-fé"], [["<b>Necessária</b>", "Conservar: telhado", "Indeniza e <b>retém</b>", "Indeniza, sem reter"], ["<b>Útil</b>", "Facilitar o uso: garagem", "Indeniza e <b>retém</b>", "Nada"], ["<b>Voluptuária</b>", "Luxo: fonte", "Pode <b>retirar</b>, sem estragar", "Nada"]]) + dica("na <b>locação</b>: necessária se indeniza mesmo sem autorização, salvo se o contrato disser o contrário; útil, só autorizada.") +
      p("<b>Fruto</b> renova: aluguel, maçã. <b>Produto</b> se esgota: minério.") +
      t(["Bem público", "Exemplo"], [["<b>Uso comum do povo</b>", "Rua, praça, rio"], ["<b>Uso especial</b>", "Prédio da Secretaria, escola"], ["<b>Dominical</b>", "Terreno sem uso, terra devoluta"]]) + p("Todos: <b>não</b> se penhoram, <b>não</b> se perdem por usucapião, <b>não</b> se dão em garantia. Só o <b>dominical</b> pode ser vendido, cumprida a lei; os outros, só depois de <b>desafetados</b>. Uso comum pode ser <b>pago</b>.") +
      p("<b>Bem de família legal</b> (Lei 8.009): a moradia não se penhora; vale até para solteiro (Súmula 364). <b>Exceções</b>: financiamento do próprio imóvel, <b>pensão alimentícia</b>, <b>IPTU, taxa e condomínio do imóvel</b>, hipoteca dada pela família, produto de crime, <b>fiança de locação</b>.") + ex("deve ICMS da empresa: a casa não responde. Deve IPTU da casa: responde.")]],
    pontos: [
      ["her", "Herança aberta é que bem?", "Imóvel.", "Cessão por escritura."],
      ["ene", "Energia elétrica?", "Móvel.", "Pode ser furtada."],
      ["dem", "Telha de demolição?", "Móvel.", "Retirada para voltar: imóvel."],
      ["con", "Livro à venda é?", "Consumível para o livreiro.", "Destinado à venda."],
      ["per", "Pertença segue o principal?", "Não, em regra.", "Trator."],
      ["ben", "Três benfeitorias?", "Necessária, útil, voluptuária.", "Telhado, garagem, fonte."],
      ["fru", "Fruto ou produto?", "Renova; esgota.", "Aluguel x minério."],
      ["pub", "Qual bem público se vende?", "Dominical.", "Outros: desafetar."],
      ["usu", "Usucapião de bem público?", "Nunca.", "Nem dominical."],
      ["fam", "IPTU da casa penhora a casa?", "Sim.", "ICMS não."]
    ],
    mapa: ["Bens", [["Por si", [["Imóvel, móvel"], ["Fungível"], ["Consumível"]]], ["Entre si", [["Acessório segue"], ["Pertença não"], ["Benfeitorias"]]], ["Públicos", [["Comum"], ["Especial"], ["Dominical"]]], ["Família", [["Lei 8.009"], ["Exceções"]]]]],
    itens: [
      ["C", "her", "O direito à sucessão aberta é considerado bem imóvel, ainda que a herança só contenha móveis.", "1) Por determinação da lei. 2) Por isso, ceder exige escritura pública. 3) Vale até a partilha.", "Herança só de carros.", "Olhar os itens de dentro.", "A caixa é imóvel, não importa o recheio.", "Herança: imóvel."],
      ["E", "per", "As pertenças seguem automaticamente o bem principal no negócio jurídico.", "1) Em regra <b>não</b>. 2) Só por lei, vontade ou circunstância. 3) Parte integrante segue.", "Trator fica; porta vai.", "Aplicar a regra do acessório.", "Vendeu a casa, levou o sofá.", "Pertença não segue."],
      ["E", "dem", "Materiais provenientes da demolição de um prédio conservam a qualidade de imóveis.", "1) Voltam a ser <b>móveis</b>. 2) Imóvel: os separados para <b>reempregar</b> no mesmo prédio. 3) Material novo na loja também é móvel.", "Tijolo de demolição à venda.", "Trocar os dois casos.", "Peça na oficina x sucata.", "Demoliu, moveu."],
      ["C", "pub", "Os bens dominicais podem ser alienados, observadas as exigências da lei.", "1) Não têm uso público. 2) Lei, avaliação, licitação. 3) Mesmo assim, sem usucapião.", "Terreno sem uso do DF.", "Achar que nada público se vende.", "Carro parado na garagem.", "Dominical: domínio, vende."],
      ["C", "fam", "O imóvel residencial da família pode ser penhorado para pagar IPTU incidente sobre ele.", "1) Exceção da Lei 8.009. 2) O tributo é <b>do próprio</b> imóvel. 3) IPVA ou ICMS não permitem.", "Condomínio atrasado também.", "Aplicar a regra geral.", "Casa paga a própria conta.", "Dívida da casa, casa responde."],
      ["C", "ben", "O possuidor de boa-fé tem direito de retenção pelas benfeitorias necessárias e úteis.", "1) Fica com a coisa até receber. 2) Luxo: só retira. 3) Má-fé: indeniza só as necessárias, sem reter.", "Trocou o telhado.", "Estender à má-fé.", "Mecânico segura o carro.", "Boa-fé retém N e U."]
    ]
  });

  n("DC.polit", {
    secoes: [["Direitos políticos e partidos",
      t(["Voto", "Quem"], [["<b>Obrigatório</b>", "De 18 a 70 anos, alfabetizado"], ["<b>Facultativo</b>", "<b>16 e 17</b>; mais de <b>70</b>; <b>analfabeto</b>"], ["<b>Proibido</b>", "Estrangeiro; <b>conscrito</b>, no serviço militar obrigatório"]]) +
      t(["Idade mínima", "Cargo"], [["<b>35</b>", "Presidente, vice, senador"], ["<b>30</b>", "Governador e vice"], ["<b>21</b>", "Deputado, prefeito, vice, juiz de paz"], ["<b>18</b>", "Vereador"]]) + dica("ligue para <b>3530-2118</b>. A idade se confere na <b>posse</b>; vereador, no registro.") +
      p("<b>Condições para ser eleito</b>: nacionalidade brasileira, direitos políticos, alistamento, <b>domicílio</b> eleitoral, <b>filiação</b> a partido, idade.") +
      t(["Inelegível", "Regra"], [["<b>Total</b>", "<b>Analfabeto</b> e quem não pode se alistar. Analfabeto <b>vota</b>, não é votado"], ["<b>Reeleição</b>", "Chefe do Executivo: <b>uma</b> seguida"], ["<b>Outro cargo</b>", "Chefe do Executivo <b>renuncia 6 meses</b> antes"], ["<b>Parentes</b>", "Cônjuge e até o <b>2º grau</b>, no <b>território</b> do chefe; salvo se já tem mandato e busca reeleição"]]) + ex("esposa do governador do DF não pode ser candidata a deputada pelo DF; em Goiás, pode.") + dica("divórcio <b>durante</b> o mandato não resolve (Súmula Vinculante 18); a <b>morte</b> do chefe afasta a proibição.") +
      p("Outros casos vêm em <b>lei complementar</b>: LC 64/1990, com a Ficha Limpa. A LC 219/2025 mudou a contagem de prazos e é contestada no STF (ADI 7.881); confira o resultado antes da prova.") +
      t(["Militar", "Regra"], [["Menos de 10 anos", "<b>Afasta-se</b> da atividade"], ["Mais de 10", "É agregado; eleito, vai para a <b>inatividade</b>"]]) +
      t(["Perda e suspensão (art. 15); <b>cassação é proibida</b>", "Tipo"], [["Cancelar naturalização por sentença", "Perda"], ["Incapacidade civil absoluta", "Suspensão"], ["Condenação criminal <b>definitiva</b>, enquanto durar", "Suspensão, mesmo com pena leve"], ["<b>Prisão provisória</b>", "Suspensão enquanto durar: novidade da <b>EC 142/2026</b>"], ["Recusar obrigação de todos <b>e</b> a alternativa", "Perda, para a maioria; há quem diga suspensão"], ["<b>Improbidade</b>", "Suspensão"]]) +
      p("<b>Plebiscito</b>: consulta <b>antes</b>. <b>Referendo</b>: <b>depois</b>. Congresso <b>autoriza</b> referendo e <b>convoca</b> plebiscito. <b>Iniciativa popular</b> federal: <b>1%</b> do eleitorado, em <b>5 Estados</b>, com <b>0,3%</b> em cada.") +
      p("<b>Anualidade</b> (art. 16): lei que muda o processo eleitoral vale na data da publicação, mas não se aplica à eleição que ocorra até <b>1 ano</b>.") + p("<b>Impugnar mandato</b>: 15 dias da diplomação, na Justiça Eleitoral, em segredo.") +
      p("<b>Partidos</b>: livres; caráter <b>nacional</b>; prestam contas; personalidade pelo <b>registro civil</b>, depois o TSE; sem dinheiro estrangeiro nem milícia. <b>Coligação</b>: só na eleição <b>majoritária</b>. Mandato proporcional: sair sem justa causa perde a vaga. <b>Doação a campanhas</b>: a EC 143/2026 (art. 17, §10) permite, nos termos da lei, doações de pessoas <b>físicas e jurídicas</b>. Antes, o STF proibia as de empresas.")]],
    pontos: [
      ["vot", "Para quem o voto é facultativo?", "16 e 17, mais de 70, analfabeto.", "Conscrito não vota."],
      ["ida", "3530-2118?", "Presidente, governador, deputado, vereador.", "35, 30, 21, 18."],
      ["ana", "Analfabeto pode ser votado?", "Não; só vota.", "Inelegível."],
      ["par", "Parente até que grau?", "2º, no território do chefe.", "Salvo reeleição."],
      ["ren", "Governador quer ser senador?", "Renuncia 6 meses antes.", "Reeleição não."],
      ["cas", "Cassar direitos políticos?", "Proibido.", "Perda ou suspensão."],
      ["pro", "Preso provisório vota?", "Direitos suspensos desde a EC 142/2026.", "Enquanto durar."],
      ["ple", "Plebiscito ou referendo?", "Antes; depois.", "PLE vem PRÉvio."],
      ["pop", "Iniciativa popular?", "1%, 5 Estados, 0,3%.", "Câmara."],
      ["anu", "Lei eleitoral nova?", "Não vale até 1 ano.", "Art. 16."]
    ],
    mapa: ["Políticos", [["Votar", [["16 a 18: pode"], ["18 a 70: deve"]]], ["Ser votado", [["Idade"], ["Filiação"], ["Parentes"]]], ["Perder", [["Sem cassação"], ["Condenação"], ["Improbidade"]]], ["Direto", [["Plebiscito"], ["Referendo"], ["Iniciativa"]]]]],
    itens: [
      ["E", "ana", "O analfabeto é inalistável e inelegível.", "1) Pode <b>se alistar</b> e votar, se quiser. 2) É <b>inelegível</b>. 3) Inalistáveis: estrangeiro e conscrito.", "Vota aos 40, não concorre.", "Juntar os dois.", "Torce, mas não joga.", "Vota, não é votado."],
      ["E", "cas", "A condenação por improbidade acarreta a cassação dos direitos políticos.", "1) Cassação é <b>vedada</b>. 2) É <b>suspensão</b>. 3) Tem prazo.", "Suspensos por até 14 anos, conforme o caso.", "Palavra parecida.", "Pausa x rasgar o título.", "Cassar nunca."],
      ["C", "ple", "O plebiscito é convocado com anterioridade ao ato legislativo ou administrativo.", "1) Antes. 2) Referendo confirma depois. 3) Lei 9.709.", "1993: forma de governo, plebiscito. 2005: armas, referendo.", "Trocar.", "Perguntar antes de cozinhar.", "Plebiscito prévio."],
      ["C", "ren", "Para concorrer a outro cargo, o governador deve renunciar até seis meses antes do pleito.", "1) Art. 14, §6º. 2) Para <b>reeleição</b>, não renuncia. 3) Vice que não assumiu também não.", "Governador candidato ao Senado.", "Exigir na reeleição.", "Troca de cadeira pede levantar.", "Outro cargo: sai."],
      ["C", "par", "Cônjuge do governador que já é deputado distrital pode candidatar-se à reeleição.", "1) Exceção: já titular e mesma <b>reeleição</b>. 2) Para cargo novo no DF, não. 3) Regra evita uso da máquina.", "Eleito antes do parente.", "Proibir sempre.", "Quem já estava na fila fica.", "Já tinha, repete."],
      ["C", "ida", "A idade mínima para senador é de 35 anos.", "1) Igual a presidente. 2) Governador: 30. 3) Deputado: 21.", "3530-2118.", "Pensar em 30.", "Telefone.", "Senado: sênior."]
    ]
  });

  n("CEP.fe", {
    secoes: [["Crimes contra a fé pública",
      p("<b>Fé pública</b>: confiança em moeda, papéis e documentos. Todos exigem <b>dolo</b>: não há forma culposa. A falsificação tem de <b>enganar</b>; se é grosseira, não é falso.") + ex("nota grosseira que engana alguém: <b>estelionato</b> (Súmula 73 do STJ).") +
      t(["Crime", "O que é", "Pena"], [["<b>Moeda falsa</b> (289)", "Fabricar, alterar, usar, guardar", "3 a 12 anos"], ["Recebeu de boa-fé e <b>passou adiante</b> ao saber", "Forma leve", "6 meses a 2 anos"], ["<b>Papéis públicos</b> (293)", "Selo de controle <b>tributário</b>, guia, talão", "2 a 8"], ["<b>Documento público</b> (297)", "Forma falsa", "2 a 6"], ["<b>Documento particular</b> (298)", "Inclui <b>cartão</b> de crédito e débito", "1 a 5"], ["<b>Falsidade ideológica</b> (299)", "Forma verdadeira, <b>conteúdo</b> mentiroso", "Público: 1 a 5; particular: 1 a 3"], ["<b>Atestado médico</b> falso (302)", "Só o <b>médico</b>", "1 mês a 1 ano"], ["<b>Uso</b> de documento falso (304)", "Usar", "A do falso"], ["Destruir ou esconder documento (305)", "Não podia dispor dele", "Público: 2 a 6; particular: 1 a 5"], ["<b>Falsa identidade</b> (307)", "Diz ser outro, <b>sem documento</b>", "3 meses a 1 ano"], ["Placa e chassi (311)", "Adulterar veículo", "3 a 6"], ["<b>Fraude em concurso</b> (311-A)", "Divulgar ou usar conteúdo sigiloso", "1 a 4; com dano, 2 a 6"]]) +
      t(["Material x ideológica", "Material", "Ideológica"], [["O que é falso", "O <b>papel</b>", "A <b>informação</b>"], ["Quem faz", "Quem não podia", "Quem podia escrever"], ["Perícia", "Em regra, sim", "Não"]]) + ex("imprimir diploma de faculdade: material. Declarar em escritura preço menor: ideológica.") +
      dica("equiparam-se a documento <b>público</b>: o de entidade <b>paraestatal</b>, título ao portador ou transmissível por <b>endosso</b> (cheque), <b>ações</b>, <b>livros mercantis</b> e <b>testamento particular</b>.") + ex("alterar cheque: documento público para o Código Penal.") +
      p("<b>Funcionário público</b> que abusa do cargo: pena aumenta <b>1/6</b> em vários destes crimes.") +
      p("<b>Quem falsifica e usa</b>: responde por <b>um</b> só, em geral o falso. <b>Falso para estelionato</b>: se se esgota nele, é absorvido (Súmula 17). O mesmo para sonegação.") +
      p("Dar <b>nome falso</b> à polícia para esconder antecedentes <b>é crime</b> (Súmula 522): não é defesa.") + p("<b>Competência</b> no uso: conta o órgão <b>a quem</b> se mostrou o documento (Súmula 546).") + ex("carteira falsa do Detran mostrada à Polícia Rodoviária Federal: Justiça Federal.")]],
    pontos: [
      ["mat", "Material ou ideológica?", "Papel falso; conteúdo falso.", "Diploma x preço na escritura."],
      ["che", "Cheque é documento?", "Público, para o Código Penal.", "Endosso."],
      ["car", "Cartão clonado?", "Documento particular.", "Art. 298."],
      ["gro", "Nota grosseira?", "Estelionato, se engana.", "Súmula 73."],
      ["boa", "Passar nota recebida de boa-fé?", "Moeda falsa, pena menor.", "Depois de saber."],
      ["ide", "Falsa identidade ou uso de documento?", "Sem papel; com papel.", "Só falar x mostrar."],
      ["ate", "Quem comete atestado falso do art. 302?", "Médico.", "Outro: falso comum."],
      ["def", "Nome falso à polícia é defesa?", "Não: crime.", "Súmula 522."],
      ["abs", "Falso só para estelionato?", "Absorvido.", "Súmula 17."],
      ["cul", "Há forma culposa?", "Não.", "Dolo."]
    ],
    mapa: ["Fé pública", [["Moeda", [["3 a 12"], ["Grosseira: estelionato"]]], ["Documento", [["Público"], ["Particular"], ["Ideológica"], ["Uso"]]], ["Pessoa", [["Falsa identidade"], ["Fraude em concurso"]]], ["Fisco", [["Selo e guia: 293"], ["Absorção"]]]]],
    itens: [
      ["E", "mat", "Inserir declaração falsa em escritura pública autêntica configura falsificação material de documento público.", "1) O papel é <b>verdadeiro</b>. 2) A informação é falsa: <b>ideológica</b>. 3) Exige fim de prejudicar, criar obrigação ou mudar fato relevante.", "Preço de 500 declarado 200.", "Ver “documento público”.", "Embalagem original, conteúdo trocado.", "Ideia falsa: ideológica."],
      ["C", "che", "Para efeitos penais, o cheque equipara-se a documento público.", "1) Transmissível por <b>endosso</b>. 2) Art. 297, §2º. 3) Livro mercantil também.", "Mudou 100 para 1.000.", "Banco privado, logo particular.", "Passa de mão em mão.", "Endossou, é público."],
      ["C", "gro", "A utilização de papel-moeda grosseiramente falsificado configura, em tese, estelionato, de competência da Justiça estadual.", "1) Súmula 73. 2) Não ameaça a fé pública. 3) Moeda falsa de verdade: Justiça Federal.", "Nota de R$ 100 em papel comum.", "Marcar moeda falsa.", "Brinquedo não abala o banco.", "Grosseira, estelionato."],
      ["E", "def", "A atribuição de falsa identidade perante autoridade policial é atípica quando feita em autodefesa.", "1) Súmula 522: <b>típica</b>. 2) Calar pode. 3) Mentir sobre quem é, não.", "Dá o nome do irmão.", "Confundir com o silêncio.", "Ficar quieto x vestir máscara.", "Silêncio sim, nome não."],
      ["C", "abs", "Quando o falso se exaure no estelionato, sem mais potencialidade lesiva, é por este absorvido.", "1) Súmula 17. 2) Cheque usado uma vez. 3) Identidade falsa que serve para outros golpes: dois crimes.", "Recibo único.", "Somar sempre.", "Chave feita só para uma porta.", "Esgotou, absorveu."],
      ["C", "car", "A clonagem de cartão de crédito é falsificação de documento particular.", "1) Art. 298, parágrafo único. 2) Mesmo de banco público. 3) Pena de 1 a 5 anos.", "Tarja copiada.", "Comparar com o cheque.", "Cartão é seu contrato com o banco.", "Cartão: particular."]
    ]
  });

  n("DA.ctrl", {
    secoes: [["Controle da Administração",
      t(["Critério", "Tipos"], [["Quem controla", "Administrativo, <b>legislativo</b>, <b>judicial</b>"], ["De onde", "<b>Interno</b>, externo, popular"], ["Quando", "Prévio, durante, posterior"], ["O que olha", "<b>Legalidade</b> ou <b>mérito</b>"]]) +
      p("<b>Autotutela</b> (Súmula 473): a Administração <b>anula</b> o ilegal e <b>revoga</b> o inconveniente, sem Justiça. Se atinge direito de alguém, dá <b>defesa</b> antes. Prazo para anular o que favorece: <b>5 anos</b>, salvo má-fé.") +
      p("<b>Judicial</b>: só <b>legalidade</b>, incluindo razoabilidade e finalidade; <b>só se provocado</b>; não troca o mérito. No Brasil, <b>jurisdição única</b>: não precisa esgotar a via administrativa.") + dica("exceções, em que se vai antes ao órgão: Justiça <b>Desportiva</b>, <b>habeas data</b>, benefício do <b>INSS</b> (pedido inicial), reclamação por súmula vinculante contra ato administrativo.") +
      t(["Legislativo", "Exemplo"], [["Sustar decreto que <b>exorbita</b>", "Art. 49, V"], ["Julgar contas do chefe do Executivo", "Art. 49, IX"], ["CPI", "1/3 dos membros, fato certo, prazo certo"], ["Convocar ministro ou secretário", "Falta sem motivo: crime de responsabilidade"]]) +
      t(["<b>Tribunal de Contas</b>", "Faz"], [["Contas do <b>chefe do Executivo</b>", "Só <b>parecer</b>, em 60 dias; quem julga é o Legislativo"], ["Contas dos <b>demais</b>", "<b>Julga</b>"], ["Admissão e aposentadoria", "Aprecia para registro; <b>não</b> comissão, nem melhoria sem mudar a base"], ["Decisão com débito ou multa", "<b>Título executivo</b>; quem cobra é o ente"], ["<b>Ato</b> ilegal", "Susta <b>direto</b>, se não corrigido"], ["<b>Contrato</b> ilegal", "O <b>Legislativo</b> susta; se em 90 dias ninguém agir, o Tribunal decide"]]) +
      dica("Tribunal de Contas <b>não</b> é do Judiciário nem subordinado ao Legislativo: auxilia. A EC 139/2026 o declarou permanente, vedando extingui-lo.") +
      t(["Prazo e defesa", "Regra"], [["Registro inicial de aposentadoria", "Sem defesa antes (Súmula Vinculante 3), mas o Tribunal tem <b>5 anos</b> desde a chegada do processo (Tema 445)"], ["Cobrar débito fixado pelo Tribunal", "<b>Prescreve</b> (Tema 899)"], ["Dano por improbidade <b>dolosa</b>", "Não prescreve (Tema 897)"]]) +
      p("<b>Controle interno</b>: cada Poder tem o seu; quem vê irregularidade e cala é <b>responsável solidário</b>. <b>Popular</b>: qualquer cidadão denuncia ao Tribunal de Contas.") + p("<b>Recurso hierárquico próprio</b>: mesma estrutura. <b>Impróprio</b>: outra entidade, só com <b>lei</b>. No DF: Câmara Legislativa e <b>TCDF</b>.")]],
    pontos: [
      ["aut", "Anular ou revogar?", "Ilegal; inconveniente.", "Súmula 473."],
      ["jud", "Juiz revoga ato do Executivo?", "Não: só anula.", "Mérito não."],
      ["esg", "Precisa esgotar a via administrativa?", "Não, em regra.", "Exceção: desportiva."],
      ["pre", "Contas do governador: quem julga?", "O Legislativo; o Tribunal dá parecer.", "60 dias."],
      ["out", "Contas do secretário?", "O Tribunal julga.", "Demais administradores."],
      ["sus", "Quem susta contrato?", "O Legislativo.", "Ato: o Tribunal."],
      ["tit", "Decisão com multa vale?", "Título executivo.", "Ente cobra."],
      ["445", "Prazo para registrar aposentadoria?", "5 anos.", "Tema 445."],
      ["sol", "Controle interno que cala?", "Solidário.", "Art. 74."],
      ["imp", "Recurso impróprio?", "Outra entidade, com lei.", "Secretaria x autarquia."]
    ],
    mapa: ["Controle", [["Próprio", [["Anula"], ["Revoga"]]], ["Juiz", [["Legalidade"], ["Provocado"]]], ["Legislativo", [["Susta decreto"], ["CPI"], ["Contrato"]]], ["Tribunal de Contas", [["Parecer: chefe"], ["Julga: demais"], ["Título executivo"]]]]],
    itens: [
      ["E", "pre", "Compete ao Tribunal de Contas julgar as contas anuais do chefe do Poder Executivo.", "1) Dá <b>parecer prévio</b>. 2) Julga: Legislativo. 3) As dos demais, o Tribunal julga.", "Governador: Câmara Legislativa.", "Trocar apreciar por julgar.", "Perito opina, juiz decide.", "Chefe: parecer."],
      ["C", "sus", "No caso de contrato, a sustação é adotada diretamente pelo Poder Legislativo.", "1) Ato: Tribunal. 2) Contrato: Legislativo. 3) Parados por 90 dias, o Tribunal decide.", "Obra superfaturada.", "Aplicar a regra do ato.", "Assunto grande vai ao dono.", "Contrato: Congresso."],
      ["E", "jud", "O Poder Judiciário pode revogar ato administrativo discricionário inoportuno.", "1) Revogar é <b>mérito</b>. 2) Só quem praticou. 3) Juiz <b>anula</b> o ilegal. No próprio ato administrativo dele, pode revogar.", "Fechar a feira por ser má ideia: não.", "Confundir revogar com anular.", "Juiz apita falta, não escala o time.", "Juiz anula."],
      ["C", "aut", "A administração deve anular seus próprios atos ilegais e pode revogá-los por conveniência ou oportunidade.", "1) Súmula 473. 2) Anular volta atrás; revogar vale dali em diante. 3) Respeita direito adquirido.", "Licença dada por erro.", "Inverter efeitos.", "Corrigir x mudar de ideia.", "Ilegal anula."],
      ["C", "445", "Os Tribunais de Contas têm cinco anos, a contar da chegada do processo, para julgar a legalidade da concessão inicial de aposentadoria.", "1) Tema 445. 2) Passou: considera-se registrada. 3) Protege a confiança.", "Chegou em 2020, 2026 já não pode.", "Contar da aposentadoria.", "Prazo do correio começa no recebimento.", "Chegou, 5 anos."],
      ["E", "esg", "O acesso ao Judiciário contra ato administrativo depende do esgotamento da via administrativa.", "1) <b>Não</b> depende. 2) Art. 5º, XXXV. 3) Exceções pontuais.", "Auto de infração: pode ir direto.", "Lembrar da exceção como regra.", "A porta do fórum fica aberta.", "Sem fila."]
    ]
  });

  n("CEP.8137", {
    secoes: [["Crimes contra a ordem tributária (Lei 8.137/1990)",
      t(["", "Art. 1º", "Art. 2º", "Art. 3º"], [["Quem", "<b>Particular</b>", "<b>Particular</b>", "<b>Funcionário público</b>"], ["Precisa do dano?", "<b>Sim</b>: suprimir ou reduzir tributo", "Não: basta agir", "Não"], ["Pena", "<b>2 a 5</b> anos e multa", "<b>6 meses a 2</b> anos e multa", "I e II: <b>3 a 8</b>; III: 1 a 4"], ["Súmula Vinculante 24", "Incisos <b>I a IV</b>", "Não se aplica", "Não"]]) +
      t(["Art. 1º: suprimir ou reduzir tributo por meio de", ""], [["I", "<b>Omitir</b> informação ou declarar falso"], ["II", "<b>Fraudar</b> a fiscalização com dado inexato em livro"], ["III", "<b>Falsificar</b> nota, fatura, duplicata"], ["IV", "Fazer ou <b>usar</b> documento que sabe ou <b>deva saber</b> falso"], ["V", "<b>Negar nota</b> obrigatória, ou dar em desacordo"]]) + ex("vende 100 sem nota e deixa de recolher 18: art. 1º. Dono de empresa que lança notas falsas de compra: art. 1º, II e IV.") +
      t(["Art. 2º", ""], [["I", "Mentir ou fraudar <b>para</b> não pagar, mesmo sem conseguir"], ["II", "<b>Não recolher</b> tributo <b>descontado ou cobrado</b> de outro"], ["III e IV", "Comissão sobre incentivo; desviar incentivo"], ["V", "Usar <b>programa</b> que mostra ao Fisco conta diferente"]]) +
      p("<b>ICMS declarado e não pago</b> (STF, RHC 163.334): é crime do art. 2º, II, se houver <b>contumácia</b> e <b>dolo de se apropriar</b>. Atraso eventual não é crime.") + ex("deixou de pagar 1 mês na crise: não. Dois anos seguidos, enriquecendo: sim.") +
      t(["Art. 3º: funcionário", ""], [["I", "Extraviar ou inutilizar livro ou processo, gerando pagamento errado"], ["II", "<b>Exigir, pedir, receber</b> vantagem para não lançar ou cobrar"], ["III", "<b>Patrocinar</b> interesse privado perante o Fisco"]]) + dica("é especial: afasta concussão, corrupção e advocacia administrativa do Código Penal.") +
      p("<b>Súmula Vinculante 24</b>: não há crime do art. 1º, I a IV, antes do <b>lançamento definitivo</b>. A <b>prescrição</b> só começa aí. Exceção: já dá para investigar quando há embaraço à fiscalização ou outros crimes.") +
      t(["Pagamento", "Efeito"], [["Pagar <b>tudo</b>", "<b>Extingue</b> a punição, a qualquer tempo, até depois da condenação, segundo os tribunais"], ["<b>Parcelar</b> antes de o juiz receber a denúncia", "<b>Suspende</b> o processo e a prescrição"], ["<b>Devedor contumaz</b> assim declarado", "Perde esses dois benefícios (LC 225/2026)"]]) +
      p("<b>Aumento de 1/3 até a metade</b>: grave dano à coletividade, praticado por <b>servidor</b> no exercício, ou ligado a bens essenciais à vida ou à saúde. <b>Contar tudo</b> espontaneamente, em quadrilha ou coautoria: reduz <b>1/3 a 2/3</b>.") +
      p("<b>Insignificância</b>: tributo federal até <b>R$ 20 mil</b>; para estaduais e do DF, depende de lei local. <b>Ação</b>: pública, sem depender da vítima. <b>Dívida</b> inexistente, sem fraude: não pagar não é crime. Não há forma culposa.") + dica("sócio não é culpado só por ser sócio: precisa ter <b>participado</b>.")]],
    pontos: [
      ["a1", "Art. 1º exige o quê?", "Suprimir ou reduzir tributo.", "Material."],
      ["a2", "Art. 2º?", "Basta a conduta.", "Declarar falso para fugir."],
      ["a3", "Art. 3º, II?", "Funcionário e vantagem para não cobrar.", "3 a 8 anos."],
      ["sv", "Súmula Vinculante 24?", "Esperar lançamento definitivo: art. 1º, I a IV.", "Inciso V fora."],
      ["icm", "ICMS declarado e não pago?", "Crime com contumácia e dolo.", "Art. 2º, II."],
      ["pag", "Pagamento integral?", "Extingue.", "Parcelar suspende."],
      ["ctz", "E o devedor contumaz?", "Não tem o benefício.", "LC 225/2026."],
      ["aum", "Causas de aumento?", "Dano grave, servidor, bem essencial.", "1/3 à metade."],
      ["ins", "Insignificância federal?", "R$ 20 mil.", "Local: lei própria."]
    ],
    mapa: ["Lei 8.137", [["Particular", [["Art. 1º: reduziu"], ["Art. 2º: tentou enganar"], ["ICMS contumaz"]]], ["Servidor", [["Extravia"], ["Vantagem"], ["Patrocina"]]], ["Quando", [["Lançamento definitivo"]]], ["Sai", [["Paga: extingue"], ["Parcela: suspende"]]]]],
    itens: [
      ["C", "sv", "Não se tipifica crime material contra a ordem tributária, previsto no art. 1º, I a IV, antes do lançamento definitivo do tributo.", "1) Súmula Vinculante 24. 2) Enquanto há recurso, não há certeza do tributo. 3) Prescrição começa depois.", "Auto de 2027, decisão final em 2029.", "Estender ao art. 2º.", "Sem laudo, sem doença.", "Primeiro lança, depois acusa."],
      ["E", "icm", "Todo contribuinte que declara e deixa de recolher ICMS próprio comete crime.", "1) Exige <b>contumácia</b>. 2) E <b>dolo de apropriação</b>. 3) Inadimplência simples: só cobrança.", "Um mês de atraso.", "“Todo”.", "Esquecer a conta x viver de calote.", "Contumaz e doloso."],
      ["E", "a3", "O auditor que solicita vantagem para deixar de lançar tributo responde por corrupção passiva do Código Penal.", "1) Lei <b>especial</b>: art. 3º, II. 2) Pena 3 a 8. 3) Exigir também cai aqui.", "Pede 5 mil para rasgar o auto.", "Lembrar só do art. 317.", "Regra da casa vence a da rua.", "Tributo: 8.137."],
      ["C", "a2", "Fazer declaração falsa sobre rendas para eximir-se de tributo consuma-se ainda que não haja redução efetiva.", "1) Art. 2º, I: <b>formal</b>. 2) Se reduziu de fato: art. 1º. 3) Penas diferentes.", "O Fisco descobriu a tempo.", "Exigir prejuízo.", "Mentira já é falta.", "Art. 2º basta agir."],
      ["C", "pag", "O pagamento integral do tributo, inclusive acessórios, extingue a punibilidade do crime tributário, ressalvada a situação do devedor contumaz.", "1) Lei 10.684, art. 9º. 2) Parcelar: suspende. 3) LC 225/2026 afasta para o contumaz declarado.", "Pagou 100 mil com multa e juros.", "Achar que parcelar extingue.", "Devolveu tudo, encerra.", "Pagou, acabou."],
      ["E", "sv", "A Súmula Vinculante 24 aplica-se à negativa de fornecer nota fiscal (art. 1º, V).", "1) Ela cita só <b>I a IV</b>. 2) Inciso V: pune-se sem esperar. 3) A recusa é provada na hora.", "Loja nega o cupom.", "Pensar no artigo inteiro.", "Flagrante no balcão.", "Do I ao IV."]
    ]
  });

  n("DC.soc", {
    secoes: [["Direitos sociais (arts. 6º a 11)",
      p("<b>Art. 6º</b>: educação, saúde, <b>alimentação</b>, trabalho, <b>moradia</b>, <b>transporte</b>, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados. Também: <b>renda básica familiar</b> a quem está em vulnerabilidade (EC 114).") + dica("água e internet <b>não</b> estão escritas no art. 6º.") +
      t(["Trabalhador (art. 7º)", "Regra"], [["<b>Jornada</b>", "8 h por dia e <b>40 h</b> por semana, em <b>5 dias</b> (EC 141/2026). Transição: <b>42 h</b> desde 16/12/2026; 40 h a partir de 16/12/2027"], ["<b>Descanso</b>", "<b>2 dias</b> por semana, com preferência ao domingo, e sem reduzir salário"], ["Turno ininterrupto de revezamento", "<b>6 h</b>, salvo negociação"], ["<b>Hora extra</b>", "No mínimo <b>+50%</b>"], ["Férias", "<b>+1/3</b>"], ["Salário", "Não se reduz, salvo <b>acordo ou convenção coletiva</b>"], ["Salário mínimo", "Nacional; não serve de índice"], ["Gestante", "<b>120 dias</b>"], ["Pai", "Lei 15.371/2026: <b>10 dias</b> em 2027, 15 em 2028 e 20 em 2029"], ["Aviso-prévio", "No mínimo <b>30 dias</b>, mais conforme o tempo"], ["Cobrar na Justiça", "<b>5 anos</b> para trás, até <b>2</b> após sair"], ["Creche", "Até <b>5 anos</b>"]]) + ex("saiu em 1º/6/2027; entrou com ação em 1º/6/2028: cobra desde 1º/6/2023.") + dica("material antigo diz 44 horas: era a regra até a EC 141.") +
      t(["Idade", "Pode"], [["Menos de 14", "Nada"], ["<b>14 e 15</b>", "Aprendiz"], ["<b>16 e 17</b>", "Sim, menos noturno, perigoso e insalubre"], ["18", "Tudo"]]) +
      p("<b>Servidor</b> tem parte da lista (art. 39, §3º): mínimo, 13º, férias, hora extra, licenças, noturno. <b>Não</b>: FGTS, aviso-prévio, <b>acordo coletivo</b> para salário.") +
      t(["Sindicato (art. 8º)", "Regra"], [["Criar", "Sem <b>autorização</b> do Estado; só registro"], ["<b>Unicidade</b>", "Um por categoria na base, no mínimo um <b>Município</b>"], ["Filiar-se", "Ninguém é obrigado"], ["Defende", "Toda a <b>categoria</b>, filiado ou não"], ["Negociação coletiva", "Participação <b>obrigatória</b>"], ["Dirigente", "Estável do registro da candidatura até 1 ano após o mandato"], ["Contribuição <b>confederativa</b>", "Só filiado (Súmula Vinculante 40)"], ["Contribuição <b>assistencial</b>", "Pode de todos, com direito de <b>oposição</b> (Tema 935)"]]) +
      p("<b>Greve</b> (art. 9º): o trabalhador decide <b>quando e por quê</b>; serviço essencial mantém o mínimo. Servidor civil pode, usando a lei da iniciativa privada; <b>militar e policial não</b>.") + p("Empresa com mais de <b>200</b> empregados: um representante eleito.") +
      p("<b>Reserva do possível</b>: limite do dinheiro. <b>Mínimo existencial</b>: o básico que o Estado não pode negar. <b>Vedação ao retrocesso</b>: não desmontar o que se conquistou.")]],
    pontos: [
      ["lis", "Quais entraram por emenda?", "Moradia, alimentação, transporte.", "EC 26, 64, 90."],
      ["jor", "Jornada semanal?", "40 h, com transição de 42 h até 16/12/2027.", "EC 141/2026."],
      ["des", "Descanso semanal?", "2 dias.", "Preferência ao domingo."],
      ["sal", "Reduzir salário?", "Só por negociação coletiva.", "Acordo individual não."],
      ["pre", "Prazo para cobrar?", "5 anos, até 2 após sair.", "5 e 2."],
      ["ida", "Aprendiz?", "A partir de 14.", "16 comum."],
      ["uni", "Sindicatos na mesma base?", "Um por categoria.", "Município no mínimo."],
      ["ass", "Contribuição assistencial?", "De todos, com oposição.", "Confederativa: filiado."],
      ["gre", "Policial faz greve?", "Não.", "Tema 541."],
      ["ser", "Servidor tem FGTS?", "Não.", "Art. 39, §3º."]
    ],
    mapa: ["Sociais", [["Art. 6º", [["Moradia"], ["Alimentação"], ["Transporte"]]], ["Trabalho", [["40 h"], ["2 folgas"], ["+50% e +1/3"], ["5 e 2 anos"]]], ["Sindicato", [["Um por base"], ["Livre"], ["Obrigatório negociar"]]], ["Greve", [["Trabalhador decide"], ["Policial não"]]]]],
    itens: [
      ["C", "jor", "Com a EC 141/2026, a duração normal do trabalho passou a ser de 40 horas semanais, observada regra de transição.", "1) 42 h desde 16/12/2026. 2) 40 h a partir de 16/12/2027. 3) Sem redução de salário.", "Seis dias viram cinco.", "Marcar 44 de memória.", "Semana com duas folgas.", "40, mas antes 42."],
      ["E", "sal", "É admitida a redução salarial mediante acordo individual escrito.", "1) Só <b>convenção ou acordo coletivo</b>. 2) Protege o lado fraco. 3) Na pandemia, houve regra excepcional.", "Sindicato negocia 10% por 6 meses.", "“Escrito” parece suficiente.", "Sozinho não se negocia com o gigante.", "Coletivo."],
      ["E", "uni", "É livre a criação de mais de um sindicato da mesma categoria na mesma base territorial.", "1) <b>Unicidade</b>. 2) Base mínima: um Município. 3) Liberdade é de criar sem autorização e de se filiar.", "Dois sindicatos de auditores no DF: não.", "“Livre associação”.", "Um síndico por prédio.", "Único."],
      ["C", "pre", "O trabalhador urbano pode cobrar créditos dos últimos cinco anos, até dois anos após a extinção do contrato.", "1) Dois prazos juntos. 2) Conta da <b>ação</b> para trás. 3) Rural: igual.", "Demorou 2 anos: só recupera 3 do contrato.", "Contar 5 da saída.", "Torneira pinga enquanto espera.", "5 para trás, 2 para agir."],
      ["C", "ass", "É constitucional a contribuição assistencial cobrada de não filiados, por negociação coletiva, assegurado o direito de oposição.", "1) Tema 935. 2) Confederativa: só filiado. 3) Contribuição sindical: precisa autorizar.", "Carta de oposição.", "Usar a Súmula Vinculante 40.", "Paga, a não ser que diga não.", "Oposição garante."],
      ["C", "ida", "O adolescente de 14 anos pode trabalhar na condição de aprendiz.", "1) 14: aprendiz. 2) 16: comum. 3) 18: noturno, perigoso, insalubre.", "Aprendiz de 15 numa loja.", "Trocar 14 por 16.", "Escada de idade.", "14-16-18."]
    ]
  });

  n("CEP.part", {
    secoes: [["Crimes de particular contra a Administração",
      t(["Crime", "O que é", "Pena"], [["<b>Usurpação de função</b> (328)", "Exercer função pública sem ser", "3 meses a 2 anos; com vantagem, 2 a 5"], ["<b>Resistência</b> (329)", "Impedir ato <b>legal</b> com <b>violência ou ameaça</b> a funcionário", "2 meses a 2 anos"], ["<b>Desobediência</b> (330)", "Não cumprir <b>ordem legal</b>, sem violência", "15 dias a 6 meses"], ["<b>Desacato</b> (331)", "Ofender funcionário na função ou por causa dela, <b>na presença</b>", "6 meses a 2 anos"], ["<b>Tráfico de influência</b> (332)", "Pedir vantagem <b>fingindo</b> influir em funcionário", "2 a 5"], ["<b>Corrupção ativa</b> (333)", "<b>Oferecer ou prometer</b> vantagem para ato de ofício", "2 a 12"], ["<b>Descaminho</b> (334)", "Mercadoria <b>permitida</b>, sem pagar o imposto da entrada ou saída", "1 a 4"], ["<b>Contrabando</b> (334-A)", "Mercadoria <b>proibida</b>", "2 a 5"], ["Inutilizar edital ou sinal (336)", "Rasgar lacre fiscal", "1 mês a 1 ano"], ["Subtrair livro ou processo (337)", "Sob guarda de funcionário", "2 a 5"], ["<b>Sonegar contribuição previdenciária</b> (337-A)", "Suprimir ou reduzir por omissão", "2 a 5"]]) +
      dica("segurou o braço do fiscal: <b>resistência</b>. Só não abriu a porta: <b>desobediência</b>. Xingou: <b>desacato</b>. Correr sem violência não é resistência.") +
      p("<b>Resistência + lesão</b>: somam as penas. <b>Desobediência</b>: se a lei já prevê multa e não ressalva a punição penal, em regra não há crime.") +
      p("<b>Corrupção ativa</b>: verbos <b>oferecer e prometer</b>. Consuma-se <b>ao oferecer</b>, mesmo recusada. Se o funcionário de fato falha no dever: +1/3. Quem <b>só entrega</b> o que o funcionário <b>exigiu</b> é vítima de concussão.") + ex("dá 200 ao guarda, que recusa: crime completo. Um pode ser corrupto sem o outro.") +
      dica("<b>ativa</b> = particular oferece; <b>passiva</b> = funcionário pede ou recebe. Exceção à regra de todos no mesmo crime.") +
      t(["", "Descaminho", "Contrabando"], [["Ofende", "O <b>Fisco</b>", "Saúde, segurança, moral"], ["<b>Insignificância</b>", "Até <b>R$ 20 mil</b>, se não é habitual", "<b>Não</b>, em regra; cigarro até <b>1.000 maços</b> sem repetição (Tema 1.143 do STJ)"], ["Precisa de lançamento definitivo", "<b>Não</b>: é formal", "Não"], ["Por avião, navio ou rio", "Pena em <b>dobro</b>", "Em dobro"]]) + ex("celulares sem imposto: descaminho. Cigarro proibido: contrabando.") +
      p("<b>Sonegação previdenciária</b>: extingue-se se <b>confessa e declara</b> antes da <b>ação fiscal</b>, mesmo sem pagar; pagar também extingue. <b>Apropriação indébita previdenciária</b> (168-A): descontou do empregado e não repassou.") +
      p("<b>Tráfico de influência</b>: funcionário em geral. <b>Exploração de prestígio</b> (357): juiz, jurado, promotor, perito, testemunha.") + p("Servidor também pode praticar estes crimes, quando age como particular.")]],
    pontos: [
      ["res", "Resistência x desobediência?", "Com violência; sem.", "Empurrou x não abriu."],
      ["des", "Desacato por carta?", "Não: precisa da presença.", "Pode ser injúria."],
      ["ati", "Verbos da corrupção ativa?", "Oferecer e prometer.", "Consuma ao oferecer."],
      ["con", "Pagou porque o fiscal exigiu?", "Vítima de concussão.", "Não é corrupção ativa."],
      ["dc", "Descaminho ou contrabando?", "Sem imposto; proibida.", "Celular x cigarro."],
      ["ins", "Insignificância no descaminho?", "R$ 20 mil.", "Não habitual."],
      ["for", "Descaminho espera lançamento?", "Não.", "Formal."],
      ["tra", "Tráfico de influência?", "Finge influir.", "Juiz: exploração de prestígio."],
      ["pre", "Sonegação previdenciária?", "Confessar antes da fiscalização extingue.", "Art. 337-A."]
    ],
    mapa: ["Particular", [["Contra o agente", [["Resistência"], ["Desobediência"], ["Desacato"]]], ["Compra", [["Corrupção ativa"], ["Influência"]]], ["Fronteira", [["Descaminho"], ["Contrabando"]]], ["Previdência", [["337-A"], ["168-A"]]]]],
    itens: [
      ["C", "ati", "A corrupção ativa consuma-se com o oferecimento da vantagem, ainda que recusada.", "1) Formal. 2) Recusa não apaga. 3) O funcionário que recusa não comete nada.", "200 reais ao guarda.", "Marcar tentativa.", "Proposta feita é proposta feita.", "Ofereceu, consumou."],
      ["E", "dc", "Importar mercadoria permitida sem recolher o tributo devido configura contrabando.", "1) Permitida: <b>descaminho</b>. 2) Proibida: contrabando. 3) Penas e insignificância mudam.", "Celular na mala.", "Uso popular da palavra.", "Contra a lei x driblar o caixa.", "Contra: proibida."],
      ["C", "for", "A constituição definitiva do crédito não é condição para a persecução do descaminho.", "1) Crime formal. 2) Bem maior que o imposto: controle da fronteira. 3) Súmula Vinculante 24 não se aplica.", "Preso na aduana.", "Copiar a regra da Lei 8.137.", "Pulou a catraca, já errou.", "Aduana não espera."],
      ["E", "res", "Quem se recusa a abrir o estabelecimento ao fiscal, sem violência ou ameaça, comete resistência.", "1) Falta violência. 2) Pode ser <b>desobediência</b>, se a ordem é legal. 3) Embaraço também gera multa.", "Fechou a porta e saiu.", "Usar a palavra no sentido comum.", "Cruzar os braços x empurrar.", "Resistência tem força."],
      ["C", "con", "O particular que paga vantagem exigida por fiscal, por medo, não comete corrupção ativa.", "1) É vítima. 2) O fiscal: Lei 8.137, art. 3º, ou concussão. 3) Se ele ofereceu, muda tudo.", "“Pague ou fecho.”", "Achar que quem paga sempre corrompe.", "Entregar a carteira ao ladrão.", "Exigido é vítima."],
      ["E", "ins", "Aplica-se, em regra, a insignificância ao contrabando de até R$ 20 mil.", "1) O valor vale para <b>descaminho</b>. 2) Contrabando ofende a saúde e a segurança. 3) Exceção: até 1.000 maços de cigarro.", "Remédio proibido.", "Mesmos números.", "Pouco veneno ainda é veneno.", "Proibido não é bagatela."]
    ]
  });
})();
