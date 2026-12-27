/* Semanas de 13/5/2027 em diante, parte 3. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut15", id, o); };

  n("DA.regime", {
    secoes: [["Regime jurídico e princípios",
      p("<b>Regime jurídico-administrativo</b>: regras próprias do Estado, com duas bases.") + t(["Base", "Dá", "Exemplo"], [["<b>Supremacia</b> do interesse público", "<b>Poderes</b>", "Desapropriar, multar"], ["<b>Indisponibilidade</b> do interesse público", "<b>Limites</b>", "Licitar, concurso; não abrir mão de tributo sem lei"]]) +
      p("<b>Interesse primário</b>: da sociedade. <b>Secundário</b>: do Estado como pessoa, como arrecadar. O secundário só vale se combina com o primário.") +
      t(["Expresso (art. 37): <b>LIMPE</b>", "Sentido", "Exemplo"], [["<b>L</b>egalidade", "Só faz o que a <b>lei autoriza</b>; o particular faz tudo que ela não proíbe", "Decreto não cria multa"], ["<b>I</b>mpessoalidade", "Sem favorecer nem perseguir; o ato é do <b>órgão</b>", "Obra sem nome do governador"], ["<b>M</b>oralidade", "Honesto, além de legal", "Nepotismo"], ["<b>P</b>ublicidade", "Tornar público", "Portal da transparência"], ["<b>E</b>ficiência", "Resultado com menor custo; veio com a <b>EC 19/1998</b>", "Avaliação de desempenho"]]) +
      t(["Implícito ou em lei", "Sentido"], [["<b>Razoabilidade e proporcionalidade</b>", "Medida adequada, necessária e na dose"], ["<b>Autotutela</b>", "Rever os próprios atos"], ["<b>Segurança jurídica</b>", "Não aplicar interpretação nova ao passado"], ["<b>Motivação</b>", "Dizer os fatos e a lei"], ["<b>Continuidade</b>", "O serviço não para"], ["<b>Tutela</b>", "Controlar a entidade criada"], ["Presunção de legitimidade", "Vale até prova contrária"]]) +
      p("<b>Publicidade</b>: em regra é condição de <b>eficácia</b>, não parte do ato. Exceções: segurança do Estado e intimidade. Salário de servidor <b>pode</b> ser divulgado com nome (Tema 483); a EC 143/2026 passou a <b>exigir</b> a divulgação individual de tudo o que o agente recebe (art. 37, X-A).") +
      p("<b>Nepotismo</b> (Súmula Vinculante 13): cônjuge e parente até o <b>3º grau</b> em cargo de confiança, inclusive <b>cruzado</b>. Não alcança, em regra, cargo <b>político</b>, como secretário, salvo falta de qualificação ou fraude. Não precisa de lei para proibir.") + ex("governador nomeia irmão secretário: em regra pode; assessor: não.") +
      p("Não há hierarquia fixa entre princípios: <b>pondera-se</b>. <b>Fontes</b>: lei (primária), jurisprudência, doutrina, costume.") + dica("ato pode ser <b>legal e imoral</b>, e cair por isso.")]],
    pontos: [
      ["bas", "As duas bases?", "Supremacia e indisponibilidade.", "Poder e limite."],
      ["leg", "Legalidade para o administrador?", "Só o que a lei autoriza.", "Particular: o que não proíbe."],
      ["imp", "Nome do governador na placa?", "Proibido.", "Impessoalidade."],
      ["efi", "Quando veio a eficiência?", "EC 19/1998.", "Os outros: 1988."],
      ["pub", "Publicidade é o quê do ato?", "Condição de eficácia.", "Tem sigilo possível."],
      ["nep", "Nepotismo até que grau?", "3º.", "Cargo político: em regra, não."],
      ["sec", "Interesse secundário?", "Do Estado como pessoa.", "Arrecadar."],
      ["pro", "Proporcionalidade?", "Adequada, necessária, na dose.", "Mosquito e canhão."],
      ["seg", "Interpretação nova vale para trás?", "Não.", "Segurança jurídica."]
    ],
    mapa: ["Regime", [["Bases", [["Supremacia"], ["Indisponibilidade"]]], ["LIMPE", [["Legalidade"], ["Impessoalidade"], ["Moralidade"], ["Publicidade"], ["Eficiência"]]], ["Outros", [["Proporcional"], ["Motivação"], ["Segurança"]]], ["Casos", [["Nepotismo: 3º grau"], ["Placa sem nome"]]]]],
    itens: [
      ["E", "efi", "A eficiência consta do art. 37 da Constituição desde sua promulgação.", "1) Veio com a <b>EC 19/1998</b>. 2) Reforma gerencial. 3) Os outros quatro são de 1988.", "O “E” chegou depois.", "Pensar na lista atual.", "Último a entrar na foto.", "E de Emenda."],
      ["C", "imp", "A inclusão de nome ou símbolo de autoridade em publicidade de obra pública ofende a impessoalidade.", "1) Art. 37, §1º. 2) A propaganda deve educar ou informar. 3) Vale para slogan que lembre o gestor.", "“Mais uma obra de Fulano.”", "Marcar só moralidade.", "Presente comprado com a vaquinha não leva seu nome.", "Obra do órgão."],
      ["C", "nep", "A vedação ao nepotismo independe de lei formal, por decorrer diretamente da Constituição.", "1) Moralidade e impessoalidade bastam. 2) Súmula Vinculante 13. 3) Até o 3º grau.", "Sobrinho assessor.", "Exigir lei por causa da legalidade.", "Regra óbvia da casa.", "Direto da Constituição."],
      ["E", "leg", "A Administração pode fazer tudo o que a lei não proíbe.", "1) Isso é do <b>particular</b>. 2) Ela só faz o <b>autorizado</b>. 3) Sem lei, não cria obrigação.", "Multa por portaria.", "Trocar os lados.", "Funcionário segue a ordem; dono faz o que quer.", "Autorizou, faz."],
      ["C", "bas", "A indisponibilidade do interesse público impõe restrições ao administrador, como o dever de licitar.", "1) O bem não é dele. 2) Supremacia dá poder; esta, limite. 3) Renunciar receita pede lei.", "Não pode perdoar imposto por simpatia.", "Trocar as bases.", "Caseiro não vende a fazenda.", "Não é meu, não disponho."],
      ["C", "sec", "O interesse público secundário só pode ser perseguido quando coincidente com o primário.", "1) Primário: coletividade. 2) Secundário: caixa do Estado. 3) Negar indenização devida para poupar é errado.", "Atrasar pagamento justo.", "Igualar os dois.", "Economia da casa não pode deixar filho sem remédio.", "Primeiro o povo."]
    ]
  });

  n("DC.nac", {
    secoes: [["Nacionalidade",
      p("<b>Nacionalidade</b>: vínculo com o Estado. <b>Cidadania</b>: poder votar e ser votado.") +
      t(["Brasileiro <b>nato</b>", "Condição"], [["Nasceu <b>no Brasil</b>", "Mesmo de pais estrangeiros, se nenhum <b>está a serviço do país deles</b>"], ["Nasceu fora, pai <b>ou</b> mãe brasileiro <b>a serviço do Brasil</b>", "Automático"], ["Nasceu fora, pai <b>ou</b> mãe brasileiro", "<b>Registro</b> em repartição brasileira; <b>ou</b> vir morar aqui e <b>optar</b>, a qualquer tempo, depois dos 18"]]) + ex("filha de diplomata francês nascida em Brasília: não é brasileira. Filha de turista francês: é. Pais franceses a serviço da <b>Itália</b>: é, porque não é o país deles.") +
      t(["Naturalizado", "Requisito"], [["<b>Ordinária</b>, na lei", "Em regra, 4 anos de residência, português, sem condenação"], ["De países de <b>língua portuguesa</b>", "<b>1 ano</b> e idoneidade moral"], ["<b>Extraordinária</b>", "<b>15 anos</b> e sem condenação <b>penal</b>; se pedir, tem direito"], ["Português com residência permanente", "Direitos de brasileiro, <b>sem</b> naturalizar, se houver reciprocidade"]]) +
      p("A lei <b>não</b> pode diferenciar nato e naturalizado; só a <b>Constituição</b>.") +
      t(["Só para nato", ""], [["<b>MP3.COM</b>", "<b>M</b>inistro do STF; <b>P</b>residente e vice; <b>P</b>residente da Câmara; <b>P</b>residente do Senado; <b>C</b>arreira diplomática; <b>O</b>ficial das Forças Armadas; <b>M</b>inistro da Defesa"], ["Conselho da República", "6 vagas de cidadãos natos"], ["Dono de empresa jornalística", "Nato, ou naturalizado há mais de <b>10 anos</b>"]]) + dica("senador, deputado, governador, ministro do STJ e auditor <b>podem</b> ser naturalizados.") +
      t(["Extradição (entregar a outro país)", "Regra"], [["Nato", "<b>Nunca</b>"], ["Naturalizado", "Crime <b>comum antes</b> de naturalizar, ou <b>tráfico</b> a qualquer tempo"], ["Estrangeiro", "Pode; não por crime <b>político</b> ou de opinião"]]) +
      t(["Perda (<b>EC 131/2023</b>)", "Regra"], [["Naturalização <b>cancelada por sentença</b>", "Fraude no processo ou atentado contra a ordem constitucional e o Estado Democrático"], ["<b>Pedido expresso</b>", "Desde que não fique sem pátria; pode readquirir"], ["Adquirir outra nacionalidade", "<b>Não</b> faz mais perder"]]) + ex("vira cidadã americana em 2026: continua brasileira.") + p("<b>Língua</b>: portuguesa. <b>Símbolos</b>: bandeira, hino, armas e selo; Estados e DF podem ter os seus.")]],
    pontos: [
      ["sol", "Filho de turistas nascido aqui?", "Nato.", "Diplomata do próprio país: não."],
      ["reg", "Nascido fora de mãe brasileira?", "Registro ou opção.", "Nato."],
      ["por", "Língua portuguesa?", "1 ano e idoneidade.", "Angola."],
      ["ext", "Extraordinária?", "15 anos e sem condenação penal.", "Direito."],
      ["mp3", "Cargos de nato?", "MP3.COM.", "Senador comum pode."],
      ["nat", "Nato é extraditado?", "Nunca.", "Naturalizado: exceções."],
      ["per", "Outra nacionalidade faz perder?", "Não, desde a EC 131.", "Só a pedido."],
      ["dis", "Lei pode distinguir nato?", "Não.", "Só a Constituição."],
      ["jor", "Empresa de jornal?", "Nato ou naturalizado há 10 anos.", "Art. 222."]
    ],
    mapa: ["Nacionalidade", [["Nato", [["Nasceu aqui"], ["A serviço"], ["Registro ou opção"]]], ["Naturalizado", [["1 ano: português"], ["15 anos"]]], ["Diferença", [["MP3.COM"], ["Extradição"]]], ["Perda", [["Sentença"], ["Pedido"]]]]],
    itens: [
      ["E", "per", "O brasileiro que adquire voluntariamente outra nacionalidade perde a brasileira.", "1) Regra antiga. 2) <b>EC 131/2023</b>: só com <b>pedido expresso</b> ou sentença. 3) Dupla nacionalidade é livre.", "Virou portuguesa e segue brasileira.", "Material velho.", "Ganhar amigo novo não apaga o antigo.", "Só perde se pedir."],
      ["C", "sol", "Filho de pais estrangeiros que não estão a serviço de seu país, nascido no Brasil, é brasileiro nato.", "1) Vale o <b>solo</b>. 2) Exceção: a serviço <b>do país deles</b>. 3) Situação dos pais não importa.", "Filho de turistas.", "Exigir residência.", "Nasceu na casa, é da casa.", "Solo manda."],
      ["E", "mp3", "O cargo de senador é privativo de brasileiro nato.", "1) Só o de <b>Presidente do Senado</b>. 2) Senador: nato ou naturalizado. 3) Idade: 35.", "Naturalizado senador, sem presidir.", "Ler “Senado”.", "Pode jogar, não ser o capitão.", "Presidente, sim."],
      ["C", "nat", "O naturalizado pode ser extraditado por envolvimento comprovado em tráfico de drogas, ainda que posterior à naturalização.", "1) Tráfico: qualquer tempo. 2) Crime comum: só antes. 3) Nato: nunca.", "Naturalizado em 2020, tráfico em 2026.", "Aplicar o “antes” ao tráfico.", "Exceção mais dura.", "Tráfico não tem data."],
      ["C", "por", "De originários de países de língua portuguesa exigem-se, para a naturalização, apenas residência por um ano ininterrupto e idoneidade moral.", "1) Art. 12, II, a. 2) Extraordinária: 15 anos. 3) Outros: lei.", "Moçambicano.", "Trocar por 4 anos.", "Já fala a língua.", "1 ano."],
      ["E", "dis", "Lei ordinária pode reservar a natos cargos estratégicos não previstos na Constituição.", "1) Só a <b>Constituição</b> diferencia. 2) Lista fechada. 3) Nem lei complementar.", "Auditor fiscal: naturalizado pode.", "“Estratégico” parece justificar.", "Lista do convite já impressa.", "Só Constituição."]
    ]
  });

  n("DA.serv", {
    secoes: [["Serviços públicos e concessões",
      p("O <b>poder público</b> presta serviço direto ou por <b>concessão ou permissão</b>, <b>sempre com licitação</b> (art. 175). A titularidade continua dele; passa só a execução.") +
      t(["", "Concessão", "Permissão", "Autorização"], [["O que é", "Contrato", "Contrato de <b>adesão</b>, precário", "Ato unilateral"], ["Licitação", "<b>Concorrência ou diálogo competitivo</b>", "Qualquer modalidade cabível", "Em regra, não"], ["Com quem", "Pessoa <b>jurídica ou consórcio</b>", "Pessoa <b>física ou jurídica</b>", "Física ou jurídica"]]) + dica("física <b>não</b> recebe concessão comum.") +
      t(["Classificação", "Exemplo", "Paga com"], [["<b>Uti universi</b> (geral, indivisível)", "Iluminação, segurança", "Imposto; iluminação: contribuição própria"], ["<b>Uti singuli</b> (individual)", "Água, energia, ônibus", "Taxa ou tarifa"]]) +
      p("<b>Princípios</b>: regularidade, <b>continuidade</b>, eficiência, segurança, atualidade, generalidade, cortesia e <b>modicidade</b> da tarifa.") +
      p("<b>Cortar o serviço</b>: pode em <b>emergência</b>, ou com <b>aviso prévio</b>, por segurança técnica ou <b>falta de pagamento</b>. Por falta de pagamento, não pode começar na <b>sexta, no fim de semana, no feriado nem na véspera</b>. Dívida antiga ou de morador anterior não autoriza corte.") +
      t(["Fim da concessão", "Motivo", "Detalhe"], [["<b>Termo</b>", "Prazo", "Bens <b>revertem</b>"], ["<b>Encampação</b>", "Interesse público", "<b>Lei</b> + indenização <b>antes</b>"], ["<b>Caducidade</b>", "<b>Culpa da empresa</b>", "Processo + <b>decreto</b>; indenização não precisa ser antes"], ["<b>Rescisão</b>", "Culpa do <b>poder público</b>", "Pela <b>Justiça</b>; não para até o fim do processo"], ["<b>Anulação</b>", "Ilegal", ""], ["Falência, extinção, morte do titular", "", ""]]) + dica("en<b>C</b>ampação: <b>C</b>onveniência. <b>C</b>aducidade: <b>C</b>ulpa dela.") +
      t(["<b>Parceria público-privada</b> (Lei 11.079)", "Regra"], [["<b>Patrocinada</b>", "Tarifa <b>+</b> dinheiro público"], ["<b>Administrativa</b>", "O governo é o usuário e paga tudo: presídio"], ["Valor", "No mínimo <b>R$ 10 milhões</b>"], ["Prazo", "<b>5 a 35</b> anos"], ["Não pode", "Só mão de obra, só equipamento ou só obra"], ["Mais de <b>70%</b> pago pelo governo", "Precisa de lei"], ["Riscos", "<b>Divididos</b>"], ["Empresa", "Sociedade de propósito específico, antes do contrato"]]) +
      p("<b>Concessão comum</b>: por conta e <b>risco</b> da empresa; responde de forma objetiva. <b>Subconcessão</b>: com licitação, se o contrato previr e o poder autorizar. <b>Intervenção</b>: decreto; processo em 30 dias, concluído em 180.") +
      p("<b>Novidade</b> (EC 143/2026, art. 175-A): o que o ente deve em contratos de concessão, comum ou PPP, é pago <b>na forma e no prazo do contrato</b>, fora da fila de <b>precatórios</b>.")]],
    pontos: [
      ["lic", "Concessão exige licitação?", "Sempre.", "Concorrência ou diálogo."],
      ["pf", "Pessoa física pode?", "Permissão, sim; concessão, não.", "Táxi é outro caso."],
      ["enc", "Encampação?", "Interesse público, lei, indenização antes.", "Conveniência."],
      ["cad", "Caducidade?", "Culpa da empresa, decreto.", "Com processo."],
      ["res", "Rescisão?", "Culpa do poder público, na Justiça.", "Empresa pede."],
      ["cor", "Pode cortar por falta de pagamento?", "Sim, com aviso; não na sexta.", "Emergência: sem aviso."],
      ["ppp", "Limites da PPP?", "R$ 10 milhões, 5 a 35 anos.", "Riscos divididos."],
      ["pat", "Patrocinada ou administrativa?", "Tarifa + governo; só governo.", "Metrô x presídio."],
      ["pre", "Pagamento de concessão entra em precatório?", "Não, desde a EC 143/2026.", "Art. 175-A."]
    ],
    mapa: ["Serviço público", [["Formas", [["Concessão"], ["Permissão"], ["PPP"]]], ["Princípios", [["Continuidade"], ["Modicidade"]]], ["Fim", [["Encampação: lei"], ["Caducidade: decreto"], ["Rescisão: juiz"]]], ["PPP", [["10 milhões"], ["5 a 35 anos"], ["70%: lei"]]]]],
    itens: [
      ["E", "enc", "A encampação decorre do descumprimento do contrato pela concessionária.", "1) Isso é <b>caducidade</b>. 2) Encampação: interesse público. 3) Exige lei e indenização prévia.", "Governo quer operar o metrô.", "Trocar os C.", "Pegar de volta porque precisa x porque quebrou.", "Encampa por querer."],
      ["C", "ppp", "É vedada a celebração de parceria público-privada com valor inferior a R$ 10 milhões.", "1) Lei 11.079. 2) Antes, eram R$ 20 milhões. 3) Prazo de 5 a 35 anos.", "Creche de 6 milhões: não.", "Lembrar de 20.", "Só projeto grande.", "10 milhões."],
      ["E", "cor", "A continuidade impede a interrupção do serviço por inadimplemento do usuário.", "1) Pode, com <b>aviso</b>. 2) Considera-se o interesse da coletividade. 3) Hospital: cuidado especial.", "Luz atrasada, avisada na segunda.", "“Contínuo” como absoluto.", "Quem não paga prejudica quem paga.", "Avisou, corta."],
      ["C", "pat", "Na concessão administrativa, a Administração é usuária direta ou indireta do serviço.", "1) Ela paga tudo. 2) Preso não paga diária. 3) Patrocinada: usuário também paga.", "Presídio.", "Trocar com patrocinada.", "Conta por minha conta.", "Administração usa e paga."],
      ["C", "res", "A concessionária não pode interromper o serviço por atraso do poder concedente antes de decisão judicial transitada em julgado.", "1) Lei 8.987, art. 39. 2) Rescisão é na Justiça. 3) Regra mais dura que a da Lei 14.133.", "Tarifa sem reajuste.", "Usar os 2 meses da Lei 14.133.", "Médico não larga a cirurgia.", "Só com juiz."],
      ["E", "pf", "A permissão de serviço público dispensa licitação por ser precária.", "1) Art. 175: <b>sempre</b> com licitação. 2) Formaliza-se por contrato de adesão. 3) Pode ser com pessoa física.", "Permissão de transporte.", "Precária não é informal.", "Vaga temporária também tem seleção.", "Sempre licita."]
    ]
  });

  n("DC.leg", {
    secoes: [["Poder Legislativo",
      t(["", "Câmara", "Senado"], [["Representa", "O <b>povo</b>", "Os <b>Estados e o DF</b>"], ["Eleição", "<b>Proporcional</b>", "<b>Majoritária</b>"], ["Quantos", "8 a 70 por unidade; <b>DF: 8</b>", "<b>3</b> por unidade: 81"], ["Mandato", "4 anos", "<b>8</b> anos; renova 1/3 e 2/3"], ["Idade", "21", "35"]]) + p("<b>Câmara Legislativa do DF</b>: uma só casa, <b>24</b> deputados distritais, soma o papel de estadual e municipal.") +
      t(["Quem decide", "Exemplo"], [["Congresso <b>com sanção</b> (art. 48)", "Tributo, orçamento, criar cargos"], ["Congresso <b>sem sanção</b> (art. 49)", "Tratado, sustar decreto, julgar contas do Presidente, autorizar guerra"], ["<b>Câmara</b>", "Autorizar processo contra o Presidente: 2/3"], ["<b>Senado</b>", "<b>Julgar</b> o Presidente; aprovar ministros; limites da <b>dívida</b>; alíquotas do ICMS interestadual; suspender lei inconstitucional"]]) +
      t(["Quórum", "Para"], [["<b>Maioria simples</b>: dos presentes", "Lei <b>ordinária</b>"], ["<b>Maioria absoluta</b>: de todos", "Lei <b>complementar</b>; derrubar veto"], ["<b>3/5</b>, 2 turnos, 2 Casas", "Emenda"], ["2/3", "Processar e condenar o Presidente"]]) + ex("Senado com 81 e 60 presentes: ordinária, 31 votos; complementar, 41; emenda, 49.") +
      t(["Processo da lei", "Regra"], [["Sancionar ou vetar", "<b>15 dias úteis</b>; silêncio é sanção"], ["<b>Veto</b>", "Total ou de artigo, parágrafo, inciso ou alínea <b>inteiros</b>; derruba-se em sessão conjunta, <b>30 dias</b>, maioria absoluta"], ["Projeto <b>rejeitado</b>", "Volta no mesmo ano só com maioria absoluta de uma Casa"], ["<b>Emenda</b> rejeitada", "<b>Não</b> volta na mesma sessão legislativa"], ["Emenda", "Sem sanção; não durante intervenção, defesa ou sítio"]]) +
      t(["<b>Medida provisória</b>", "Regra"], [["Prazo", "<b>60 + 60</b> dias; parado no recesso"], ["Tranca a pauta", "Após <b>45</b> dias"], ["Não pode", "Penal, processual, eleitoral, nacionalidade, matéria de lei <b>complementar</b>, orçamento, salvo crédito extraordinário"], ["Imposto", "Pode criar ou subir; em regra vale no ano seguinte se virar <b>lei até 31/12</b>"]]) +
      t(["Parlamentar", "Garantia"], [["<b>Material</b>", "Não responde por <b>opinião, palavra e voto</b> ligados ao mandato"], ["<b>Prisão</b>", "Só em <b>flagrante</b> de crime <b>inafiançável</b>; a Casa decide em 24 h"], ["Foro", "STF, crime no cargo e em razão dele"], ["Vereador", "Só a material, no Município"]]) +
      p("<b>CPI</b>: 1/3 dos membros, fato certo, prazo certo. <b>Pode</b>: quebrar sigilo bancário e fiscal, ouvir testemunha, prender em flagrante. <b>Não pode</b>: ouvir telefonema, buscar em casa, bloquear bens, condenar.") + p("<b>Sessão legislativa</b>: 2/2 a 17/7 e 1º/8 a 22/12. <b>Legislatura</b>: 4 anos.")]],
    pontos: [
      ["cam", "Câmara x Senado?", "Povo, proporcional; Estados, majoritário.", "DF: 8 e 3."],
      ["quo", "Lei complementar?", "Maioria absoluta.", "Ordinária: simples."],
      ["emd", "Emenda?", "3/5, 2 turnos, 2 Casas, sem sanção.", "49 senadores."],
      ["vet", "Derrubar veto?", "Maioria absoluta, sessão conjunta.", "30 dias."],
      ["mpr", "Prazo da medida provisória?", "60 + 60.", "Tranca em 45."],
      ["mpn", "Não cabe medida provisória?", "Penal, lei complementar, orçamento.", "Salvo extraordinário."],
      ["cpi", "CPI faz escuta?", "Não; quebra sigilo bancário.", "1/3."],
      ["imu", "Imunidade material?", "Opinião, palavra, voto.", "Ligada ao mandato."],
      ["pri", "Parlamentar preso quando?", "Flagrante inafiançável.", "Casa decide."],
      ["cl", "Deputados distritais?", "24.", "Uma só casa."]
    ],
    mapa: ["Legislativo", [["Casas", [["Câmara: povo"], ["Senado: Estados"], ["CLDF: 24"]]], ["Votos", [["Simples"], ["Absoluta"], ["3/5"]]], ["Medida provisória", [["60 + 60"], ["Vedações"]]], ["Controle", [["CPI"], ["Contas"], ["Susta decreto"]]]]],
    itens: [
      ["C", "quo", "A lei complementar é aprovada por maioria absoluta.", "1) Mais da metade de <b>todos</b>. 2) Câmara: 257; Senado: 41. 3) Ordinária: maioria dos presentes.", "60 presentes: precisa de 41.", "Contar os presentes.", "Votos da turma inteira, não de quem veio.", "Complementar, completa."],
      ["E", "cpi", "Comissão parlamentar de inquérito pode determinar interceptação telefônica.", "1) Só o <b>juiz</b>. 2) CPI: sigilo bancário, fiscal e dos <b>registros</b> telefônicos. 3) Registro não é conversa.", "Lista de chamadas: sim. Áudio: não.", "Poder de investigação do juiz não é tudo.", "Conta detalhada x escutar atrás da porta.", "Extrato sim, escuta não."],
      ["E", "mpn", "Medida provisória pode disciplinar matéria reservada a lei complementar, desde que haja urgência.", "1) <b>Vedado</b>. 2) Senão, o quórum maior seria driblado. 3) Também: penal e processual.", "Norma geral de tributo.", "Urgência não cura.", "Atalho por portão trancado.", "Complementar não."],
      ["E", "emd", "A emenda à Constituição depende de sanção do Presidente.", "1) <b>Sem</b> sanção nem veto. 2) Promulgam as Mesas da Câmara e do Senado. 3) Ele pode <b>propor</b>.", "Presidente propõe, não assina.", "Comparar com lei.", "Reforma do prédio é da assembleia.", "Emenda sem caneta."],
      ["C", "mpr", "O prazo da medida provisória fica suspenso durante o recesso do Congresso Nacional.", "1) 60 + 60 sem contar o recesso. 2) Tranca a pauta no 45º dia. 3) Não votada: perde efeito desde o início.", "Editada em dezembro.", "Contar 120 corridos.", "Relógio parado nas férias.", "Recesso pausa."],
      ["C", "vet", "O veto parcial somente abrange texto integral de artigo, parágrafo, inciso ou alínea.", "1) Não veta <b>palavra</b>. 2) Evita mudar o sentido. 3) Juiz, ao declarar inconstitucional, pode atingir palavra.", "Tirar um “não”.", "Achar que veta expressão.", "Tira o prato inteiro, não o tempero.", "Peça inteira."]
    ]
  });

  n("DA.proc", {
    secoes: [["Processo administrativo (Lei 9.784/1999)",
      p("É lei <b>federal</b>. No DF vale porque a <b>Lei distrital 2.834/2001</b> a adotou. Processo com lei própria, como o fiscal, segue a própria, e esta <b>completa</b>.") +
      t(["Critério", "Sentido"], [["<b>Oficialidade</b>", "A Administração <b>começa e move</b> sozinha"], ["<b>Formalismo moderado</b>", "Forma só a necessária"], ["<b>Verdade material</b>", "Busca o que ocorreu, além dos autos"], ["<b>Gratuidade</b>", "Sem custas, salvo lei"], ["<b>Advogado</b>", "<b>Facultativo</b> (Súmula Vinculante 5)"]]) +
      t(["Prazo", "Quanto"], [["Ato sem prazo próprio", "<b>5 dias</b>, pode dobrar"], ["Intimar para comparecer", "<b>3 dias úteis</b> antes"], ["Alegações finais", "<b>10 dias</b>"], ["Parecer", "15 dias"], ["<b>Decidir</b>", "<b>30 dias</b> + 30, com motivo"], ["<b>Recorrer</b>", "<b>10 dias</b>"], ["Reconsiderar", "<b>5 dias</b>; depois, sobe"], ["Julgar recurso", "30 + 30"], ["<b>Anular</b> ato que favorece", "<b>5 anos</b>, salvo má-fé"]]) + p("Prazos em <b>dias corridos</b>: exclui o começo, inclui o fim; se cai em dia sem expediente, vai ao seguinte.") + ex("ciência na sexta, 10 dias: conta desde sábado; vence na segunda da outra semana, dia 10.") +
      p("<b>Recurso</b>: até <b>3 instâncias</b>; por legalidade ou mérito; em regra <b>sem suspender</b>; <b>sem depósito</b> (Súmula Vinculante 21). Pode <b>piorar</b> a situação, depois de avisar. <b>Revisão</b> de punição: a qualquer tempo, com fato novo, e <b>não</b> pode piorar.") + dica("Recurso: pode Ruim. re<b>V</b>isão: <b>V</b>antagem ou igual.") +
      t(["<b>Impedimento</b>", "<b>Suspeição</b>"], [["Interesse na matéria; foi perito ou testemunha; briga na Justiça com o interessado", "<b>Amizade íntima ou inimizade notória</b>"], ["<b>Dever</b> de avisar; calar é falta <b>grave</b>", "Pode ser alegada; negar cabe recurso sem suspender"]]) +
      p("<b>Não se delega</b>: ato normativo, recurso, competência exclusiva.") + p("<b>Precisa de motivação</b>: negar, punir, decidir recurso, dispensar licitação, <b>anular, revogar</b>. Pode ser por <b>remissão</b> a parecer.") +
      p("<b>Não responder</b> à intimação <b>não</b> é confissão. <b>Desistir</b>: o processo pode seguir, se houver interesse público. <b>Prioridade</b>: 60 anos ou mais, deficiência, doença grave.") + p("<b>Convalidar</b>: defeito <b>sanável</b>, sem prejuízo a ninguém. <b>Silêncio</b> não é decisão, salvo lei.")]],
    pontos: [
      ["df", "Vale no DF?", "Sim, pela Lei 2.834/2001.", "Fiscal: lei própria antes."],
      ["ofi", "Quem move o processo?", "A Administração, sozinha.", "Oficialidade."],
      ["adv", "Precisa de advogado?", "Não.", "Súmula Vinculante 5."],
      ["rec", "Prazo de recurso?", "10 dias; até 3 instâncias.", "Reconsiderar: 5."],
      ["dec", "Prazo de decidir?", "30 + 30.", "Depois da instrução."],
      ["pio", "Recurso pode piorar?", "Sim, com aviso; revisão não.", "V de vantagem."],
      ["imp", "Amizade íntima?", "Suspeição.", "Interesse: impedimento."],
      ["anu", "Prazo para anular?", "5 anos, salvo má-fé.", "Ato favorável."],
      ["rev", "Não responder é confessar?", "Não.", "Segue com defesa."],
      ["dep", "Depósito para recorrer?", "Inconstitucional.", "Súmula Vinculante 21."]
    ],
    mapa: ["Lei 9.784", [["Ideias", [["Oficialidade"], ["Gratuidade"], ["Verdade material"]]], ["Prazos", [["Ato 5"], ["Recurso 10"], ["Decisão 30+30"], ["Anular 5 anos"]]], ["Pessoas", [["Impedido"], ["Suspeito"]]], ["Rever", [["Recurso pode piorar"], ["Revisão não"]]]]],
    itens: [
      ["C", "pio", "O órgão competente para decidir o recurso pode agravar a situação do recorrente, desde que lhe permita manifestar-se antes.", "1) Art. 64. 2) Na <b>revisão</b>, não pode. 3) Avisar é obrigatório.", "Advertência vira suspensão.", "Copiar a regra penal.", "Pediu recontagem, pode perder ponto.", "Recurso arrisca."],
      ["E", "rev", "O desatendimento da intimação importa reconhecimento da verdade dos fatos.", "1) <b>Não</b> importa. 2) Nem renúncia a direito. 3) Ainda pode defender-se depois.", "Não respondeu a carta.", "Lembrar do processo civil.", "Faltar à reunião não é assinar a ata.", "Silêncio não confessa."],
      ["E", "imp", "É impedido o servidor que tem amizade íntima com o interessado.", "1) É <b>suspeito</b>. 2) Impedimento: fatos objetivos. 3) Suspeição: sentimento.", "Padrinho de casamento.", "Trocar.", "Coração: suspeito; contrato: impedido.", "Sentiu, suspeito."],
      ["C", "adv", "A falta de defesa técnica por advogado em processo disciplinar não ofende a Constituição.", "1) Súmula Vinculante 5. 2) Pode levar advogado, se quiser. 3) Processo penal exige.", "Servidor se defende sozinho.", "Pensar em ampla defesa.", "Pode ir acompanhado, não é obrigado.", "Facultativo."],
      ["C", "ofi", "O processo administrativo pode iniciar-se de ofício ou a pedido do interessado.", "1) Oficialidade. 2) Juiz, em regra, espera pedido. 3) Também segue após desistência, se houver interesse.", "Fiscalização por denúncia.", "Exigir requerimento.", "Síndico age sem ninguém reclamar.", "Sozinha anda."],
      ["E", "anu", "A Administração pode anular a qualquer tempo ato ilegal que gere efeitos favoráveis a destinatário de boa-fé.", "1) <b>5 anos</b>. 2) Má-fé: não corre. 3) Pagamento mensal: conta do primeiro.", "Gratificação de 2018, em 2027: não.", "Pensar que nulidade não prescreve.", "Troca na loja tem prazo.", "Cinco anos."]
    ]
  });

  n("DC.metod", {
    secoes: [["Métodos e princípios de interpretação",
      t(["Método", "Autor", "Ideia"], [["<b>Jurídico</b> (clássico)", "Forsthoff; Savigny", "Constituição se lê como <b>lei</b>: letra, história, sistema, finalidade"], ["<b>Tópico-problemático</b>", "<b>Viehweg</b>", "Do <b>problema</b> para a norma"], ["<b>Hermenêutico-concretizador</b>", "<b>Hesse</b>", "Da <b>norma</b> (pré-compreensão) para o problema: ida e volta"], ["<b>Científico-espiritual</b>", "<b>Smend</b>", "Valores e <b>realidade</b>; integração"], ["<b>Normativo-estruturante</b>", "<b>Müller</b>", "Norma é mais que o <b>texto</b>: texto é a ponta do iceberg"], ["<b>Sociedade aberta</b> dos intérpretes", "<b>Häberle</b>", "<b>Todos</b> interpretam: audiências públicas, amicus curiae"]]) + dica("<b>V</b>iehweg: <b>V</b>em do problema. <b>H</b>esse: <b>H</b>ermenêutico. <b>S</b>mend: e<b>S</b>piritual. <b>M</b>üller: nor<b>M</b>ativo.") +
      t(["Princípio", "Pede", "Exemplo"], [["<b>Unidade</b>", "Ler como um <b>todo</b>, sem contradição", "Propriedade e função social"], ["<b>Efeito integrador</b>", "Preferir o que une politicamente", ""], ["<b>Máxima efetividade</b>", "Dar o <b>maior efeito</b>, sobretudo a direitos", "Saúde"], ["<b>Concordância prática</b> (harmonização)", "Em conflito, cada um cede <b>um pouco</b>", "Imprensa e intimidade"], ["<b>Força normativa</b>", "Dar eficácia e <b>atualidade</b> ao texto", ""], ["<b>Justeza</b> (conformidade funcional)", "Não mexer na <b>divisão de funções</b>", "Juiz não vira legislador"], ["<b>Interpretação conforme</b>", "Entre vários sentidos, o que <b>salva</b> a lei", "Marcha de protesto não é apologia"]]) +
      p("<b>Interpretação conforme</b>: só se a lei tiver <b>mais de um sentido</b>; não pode ir <b>contra o texto</b> claro nem criar regra nova.") + p("<b>Proporcionalidade</b>: <b>adequação</b> (serve?), <b>necessidade</b> (há meio menos duro?), <b>medida justa</b> (compensa?).") + ex("fechar loja para cobrar tributo: serve, mas há execução fiscal, menos dura. Falha na necessidade (Súmula 70).") +
      p("<b>Princípios x regras</b>: regra é <b>tudo ou nada</b>; princípio se <b>pondera</b>. Conflito de regras: uma sai. Colisão de princípios: um pesa mais <b>naquele caso</b>.") + p("<b>Poderes implícitos</b>: quem recebeu o fim recebeu os <b>meios</b>.") + ex("Tribunal de Contas pode dar medida cautelar.")]],
    pontos: [
      ["vie", "Viehweg?", "Do problema para a norma.", "Tópico."],
      ["hes", "Hesse?", "Da norma para o problema.", "Concretizador."],
      ["mul", "Müller?", "Texto é a ponta do iceberg.", "Estruturante."],
      ["sme", "Smend?", "Valores e integração.", "Espiritual."],
      ["hab", "Häberle?", "Todos interpretam.", "Amicus curiae."],
      ["con", "Concordância prática?", "Cada um cede um pouco.", "Imprensa x intimidade."],
      ["cfe", "Limite da interpretação conforme?", "Texto claro.", "Precisa de vários sentidos."],
      ["jus", "Justeza?", "Não alterar a divisão de funções.", "Juiz x legislador."],
      ["pro", "Três testes da proporcionalidade?", "Adequação, necessidade, medida justa.", "Loja fechada."]
    ],
    mapa: ["Interpretar", [["Métodos", [["Viehweg: problema"], ["Hesse: norma"], ["Smend: valores"], ["Müller: iceberg"]]], ["Princípios", [["Unidade"], ["Harmonizar"], ["Efetividade"], ["Justeza"]]], ["Salvar a lei", [["Conforme"], ["Vários sentidos"]]], ["Pesar", [["Adequado"], ["Necessário"], ["Justo"]]]]],
    itens: [
      ["E", "vie", "O método tópico-problemático parte da norma constitucional para a solução do problema.", "1) Parte do <b>problema</b>. 2) Da norma: hermenêutico-concretizador. 3) Prova troca os dois.", "“Este caso pede o quê?”", "Autores difíceis.", "Começar pela dor, não pela bula.", "Viehweg vem do problema."],
      ["E", "cfe", "A interpretação conforme autoriza o juiz a contrariar o sentido literal inequívoco da lei.", "1) Só com <b>vários</b> sentidos. 2) Texto claro e contrário: inconstitucional. 3) Juiz não reescreve.", "“Vedado” não vira “permitido”.", "Boa intenção de salvar.", "Traduzir, não inventar.", "Texto é limite."],
      ["C", "con", "Pela concordância prática, bens em conflito devem ser coordenados, evitando o sacrifício total de um deles.", "1) Cada um cede. 2) No caso concreto. 3) Não há hierarquia prévia.", "Notícia sem nome da vítima.", "Confundir com unidade.", "Dividir a TV entre irmãos.", "Cede um pouco."],
      ["C", "mul", "No método normativo-estruturante, a norma não se confunde com o seu texto.", "1) Müller. 2) Norma = texto + realidade. 3) Iceberg.", "“Casa” inclui escritório fechado.", "Trocar por Smend.", "Receita não é o bolo.", "Ponta do iceberg."],
      ["C", "jus", "A justeza impede que o intérprete chegue a resultado que altere a repartição de funções da Constituição.", "1) Conformidade funcional. 2) Mira separação de Poderes. 3) Vale até para o STF.", "Juiz não cria tributo.", "Confundir com justiça do resultado.", "Goleiro não bate escanteio.", "Cada um na sua função."],
      ["C", "hab", "A participação de amicus curiae relaciona-se à ideia de sociedade aberta dos intérpretes da Constituição.", "1) Häberle. 2) Quem vive a norma ajuda a ler. 3) A decisão final é do Tribunal.", "Associação de pacientes no STF.", "Atribuir a Hesse.", "Ouvir os moradores antes da obra.", "Aberta a todos."]
    ]
  });

  n("DA.agent", {
    secoes: [["Agentes públicos",
      t(["Tipo", "Exemplo"], [["<b>Políticos</b>", "Governador, secretário, deputado"], ["<b>Servidor estatutário</b>", "Auditor"], ["<b>Empregado público</b>", "Do BRB: CLT"], ["<b>Temporário</b>", "Necessidade excepcional; <b>sem concurso</b>, com seleção"], ["<b>Particulares em colaboração</b>", "Jurado, mesário, tabelião"], ["Militares", "Regime próprio"]]) +
      t(["", "Cargo em comissão", "Função de confiança"], [["Quem", "Qualquer um; parte mínima de servidores", "<b>Só servidor efetivo</b>"], ["Para", "Direção, chefia, <b>assessoramento</b>", "O mesmo"], ["Concurso", "Não", "Já fez"]]) +
      p("<b>Concurso</b>: validade <b>até 2 anos</b>, prorrogável <b>uma vez</b> pelo mesmo tempo. Aprovado <b>dentro das vagas</b> tem direito à nomeação no prazo; fora, só se for passado para trás ou houver vaga nova com preterição (Tema 784). Exame psicotécnico precisa de <b>lei</b>.") +
      t(["Estabilidade", "Regra"], [["Ganha", "<b>3 anos</b> de exercício + avaliação especial"], ["Perde", "Sentença definitiva; processo com defesa; <b>avaliação periódica</b>, por lei complementar; <b>excesso de gasto</b> com pessoal"], ["É no", "Serviço público; <b>efetividade</b> é do cargo"]]) +
      t(["Forma de prover", "O que é"], [["<b>Nomeação</b>", "Única <b>originária</b>"], ["Promoção", "Sobe na carreira"], ["<b>Readaptação</b>", "Limitação de saúde"], ["<b>Reversão</b>", "Aposentado volta"], ["<b>Reintegração</b>", "Demissão <b>anulada</b>"], ["<b>Recondução</b>", "Volta ao cargo anterior"], ["<b>Aproveitamento</b>", "Estava em disponibilidade"], ["<b>Ascensão, transposição</b>", "<b>Inconstitucionais</b> (Súmula Vinculante 43)"]]) + dica("reIN<b>TEGRA</b>: demissão injusta, volta íntegro. re<b>VERTE</b>: aposentado. re<b>CONDUZ</b>: levado de volta ao antigo.") +
      t(["Acumular (com horário compatível e teto)", ""], [["2 de professor", "Pode"], ["<b>Professor + qualquer outro cargo</b>", "Pode desde a <b>EC 138/2025</b>"], ["2 da saúde, profissão regulamentada", "Pode"], ["Resto", "Não, inclusive em empresa estatal"]]) + p("<b>Teto</b>: subsídio de ministro do STF; em acumulação legal, conta <b>cada</b> cargo (Temas 377 e 384). Verba indenizatória prevista em lei fica fora.") +
      p("<b>Salário</b>: só por <b>lei</b>; juiz não aumenta por <b>isonomia</b> (Súmula Vinculante 37). Revisão geral: anual, mesma data. <b>Greve</b>: pode, com desconto dos dias (Tema 531), menos policiais. <b>Sindicato</b>: civil pode, militar não.") +
      p("<b>Regime único</b>: o STF validou em 2024 o fim da obrigação de regime único (ADI 2.135); quem já é estatutário não muda.") + p("<b>Eleito</b>: federal, estadual ou distrital se afasta; prefeito se afasta e <b>escolhe</b> o salário; vereador <b>acumula</b>, se der horário. <b>Aposentadoria compulsória</b>: 75 anos.")]],
    pontos: [
      ["com", "Função de confiança é de quem?", "Só efetivo.", "Comissão: qualquer um."],
      ["con", "Validade do concurso?", "Até 2 anos, uma prorrogação.", "2 + 2."],
      ["vag", "Aprovado dentro das vagas?", "Direito à nomeação.", "Tema 784."],
      ["est", "Estabilidade?", "3 anos e avaliação.", "Serviço público."],
      ["int", "Demissão anulada?", "Reintegração.", "Volta ao cargo."],
      ["rev", "Aposentado volta?", "Reversão.", "Readaptação: saúde."],
      ["acu", "Professor + auditor?", "Pode, EC 138/2025.", "Horário compatível."],
      ["tet", "Teto em dois cargos?", "Cada um separado.", "Acumulação legal."],
      ["iso", "Juiz dá aumento por isonomia?", "Não.", "Súmula Vinculante 37."],
      ["ver", "Servidor eleito vereador?", "Acumula, se couber.", "Prefeito escolhe."]
    ],
    mapa: ["Agentes", [["Entrar", [["Concurso"], ["Comissão"], ["Temporário"]]], ["Ficar", [["3 anos"], ["Avaliação"]]], ["Voltar", [["Reintegra"], ["Reverte"], ["Reconduz"]]], ["Dinheiro", [["Lei"], ["Teto"], ["Acumular"]]]]],
    itens: [
      ["C", "acu", "É permitida a acumulação de um cargo de professor com outro de qualquer natureza, havendo compatibilidade de horários.", "1) <b>EC 138/2025</b>. 2) Antes: só técnico ou científico. 3) Teto por cargo.", "Auditor que dá aula na universidade pública.", "Material antigo.", "Porta alargada.", "Professor + qualquer."],
      ["E", "com", "As funções de confiança podem ser exercidas por pessoas sem vínculo efetivo com a Administração.", "1) Só <b>efetivo</b>. 2) Sem vínculo: cargo em <b>comissão</b>. 3) Os dois só para direção, chefia, assessoramento.", "Chefe de seção.", "Tratar como iguais.", "Confia em quem já é da casa.", "Função: efetivo."],
      ["C", "vag", "O candidato aprovado dentro do número de vagas do edital tem direito subjetivo à nomeação.", "1) O governo escolhe <b>quando</b>, dentro da validade. 2) Exceção rara e motivada. 3) Fora das vagas: expectativa.", "10 vagas, 8º lugar.", "“Mera expectativa”.", "Promessa escrita no cartaz.", "Edital obriga."],
      ["E", "rev", "Reversão é o retorno do servidor demitido após anulação da demissão.", "1) É <b>reintegração</b>. 2) Reversão: aposentado. 3) Quem ocupava é reconduzido, se estável.", "Ganha os atrasados.", "Nomes com “re”.", "Íntegro de novo.", "Reintegra o injustiçado."],
      ["C", "iso", "Não cabe ao Judiciário aumentar vencimentos de servidores sob fundamento de isonomia.", "1) Súmula Vinculante 37. 2) Só lei. 3) Vale também para gratificação.", "Analista quer o salário do vizinho.", "Achar que igualdade basta.", "Juiz não assina cheque.", "Só lei paga."],
      ["E", "est", "O servidor estável só perde o cargo por sentença transitada em julgado.", "1) Há <b>outras</b>: processo administrativo, avaliação, excesso de despesa. 2) “Só” derruba. 3) Vitalício, sim, depende de sentença.", "Demitido em processo disciplinar.", "Trocar com juiz.", "Quatro portas de saída.", "Estável não é vitalício."]
    ]
  });

  n("DC.econ", {
    secoes: [["Ordem econômica e financeira",
      p("<b>Bases</b> (art. 170): <b>valorização do trabalho humano</b> e <b>livre iniciativa</b>. <b>Fim</b>: existência digna, conforme a justiça social.") +
      t(["Princípios", ""], [["Soberania nacional", "<b>Propriedade privada</b> e sua <b>função social</b>"], ["<b>Livre concorrência</b>", "Defesa do <b>consumidor</b>"], ["Defesa do <b>meio ambiente</b>", "Reduzir desigualdades regionais e sociais"], ["Busca do <b>pleno emprego</b>", "Tratamento favorecido à <b>pequena empresa</b> brasileira, com sede e administração no país"]]) + dica("<b>livre iniciativa</b> é <b>base</b>; <b>livre concorrência</b> é <b>princípio</b>.") + p("Qualquer atividade é livre, <b>sem autorização</b>, salvo nos casos da lei.") + ex("lei que proíbe transporte por aplicativo: inconstitucional (Tema 967).") +
      t(["Estado na economia", "Quando"], [["<b>Explora</b> direto (art. 173)", "Só por <b>segurança nacional</b> ou <b>relevante interesse coletivo</b>, na forma da lei"], ["Estatal que explora", "Mesmas regras da empresa privada; <b>sem</b> privilégio fiscal que as outras não tenham"], ["<b>Regula</b> (art. 174)", "Fiscaliza, incentiva, <b>planeja</b>: obriga o <b>setor público</b> e só <b>indica</b> ao privado"], ["<b>Serviço público</b> (art. 175)", "Direto ou concessão, com licitação"]]) +
      p("A lei <b>reprime</b> o abuso que vise dominar o mercado, eliminar concorrente ou aumentar lucro de forma arbitrária.") + ex("lei municipal que impede loja do mesmo ramo por perto: fere a livre concorrência (Súmula Vinculante 49).") +
      t(["Monopólio da União (art. 177)", "Pode contratar?"], [["Petróleo e gás: pesquisa, extração, refino, transporte marítimo e por duto, importação", "<b>Sim</b>, estatal ou privada"], ["<b>Nuclear</b>", "Não, salvo radioisótopos para uso médico, agrícola e industrial, por <b>permissão</b>"]]) + p("Jazidas são da <b>União</b>; quem explora fica com o <b>produto</b>; o dono do solo tem participação.") +
      t(["Propriedade", "Urbana", "Rural"], [["Função social", "Segue o <b>plano diretor</b>: obrigatório acima de 20 mil habitantes", "Aproveitar bem, ambiente, trabalho, bem-estar"], ["Se não cumpre", "1º parcelar ou construir; 2º <b>IPTU progressivo</b> no tempo; 3º desapropriar com títulos da dívida <b>pública</b>, até <b>10 anos</b>", "Reforma agrária: títulos da dívida <b>agrária</b>, até <b>20 anos</b>; benfeitoria útil e necessária em <b>dinheiro</b>"], ["Usucapião especial", "<b>250 m²</b>, 5 anos, moradia", "<b>50 ha</b>, 5 anos, moradia e trabalho"]]) + dica("nas duas: sem outro imóvel e nunca em terra pública. <b>Não</b> se desapropria para reforma agrária: pequena e média propriedade de quem não tem outra, e a <b>produtiva</b>.") +
      p("<b>Sistema financeiro</b> (art. 192): regulado por leis <b>complementares</b>; inclui <b>cooperativas</b> de crédito. O limite de juros de 12% <b>saiu</b> do texto em 2003.") + p("Competência para direito econômico: <b>concorrente</b>.")]],
    pontos: [
      ["bas", "Bases da ordem econômica?", "Trabalho humano e livre iniciativa.", "Concorrência é princípio."],
      ["exp", "Quando o Estado explora atividade?", "Segurança nacional ou interesse coletivo.", "Exceção."],
      ["est", "Estatal com privilégio fiscal?", "Só se estendido às privadas.", "Art. 173, §2º."],
      ["pla", "Planejamento obriga quem?", "Setor público; privado só indica.", "Art. 174."],
      ["mon", "Petróleo: empresa privada pode?", "Sim, contratada.", "Nuclear não."],
      ["urb", "Sequência urbana?", "Construir, IPTU, desapropriar.", "Títulos em 10 anos."],
      ["rur", "Títulos agrários?", "Até 20 anos.", "Benfeitoria em dinheiro."],
      ["usu", "Usucapião especial?", "250 m² ou 50 ha, 5 anos.", "Nunca pública."],
      ["sv", "Proibir loja igual por perto?", "Inconstitucional.", "Súmula Vinculante 49."]
    ],
    mapa: ["Economia", [["Bases", [["Trabalho"], ["Livre iniciativa"]]], ["Estado", [["Explora: exceção"], ["Regula"], ["Concede"]]], ["Monopólio", [["Petróleo: contrata"], ["Nuclear"]]], ["Terra", [["Cidade: 250 m²"], ["Campo: 50 ha"], ["Títulos"]]]]],
    itens: [
      ["E", "pla", "O planejamento econômico estatal é determinante para os setores público e privado.", "1) Público: determinante. 2) Privado: <b>indicativo</b>. 3) A livre iniciativa explica.", "Plano de energia sugere, não manda na padaria.", "“Estatal” parece obrigar todos.", "GPS sugere ao carro; o ônibus segue a linha.", "Manda em si, indica aos outros."],
      ["C", "sv", "Ofende a livre concorrência lei municipal que impede a instalação de estabelecimentos do mesmo ramo em determinada área.", "1) Súmula Vinculante 49. 2) O Município ordena o solo, mas não protege loja. 3) Exceção: segurança, como posto de combustível.", "Farmácia perto de farmácia.", "Ver interesse local.", "Vizinho novo não é crime.", "49: concorra."],
      ["E", "est", "Empresas públicas exploradoras de atividade econômica podem gozar de privilégios fiscais exclusivos.", "1) Só se valerem para as <b>privadas</b>. 2) Concorrência justa. 3) Correios e serviço público são outro caso.", "Banco público paga imposto como o privado.", "Pensar na imunidade.", "Mesma linha de largada.", "Sem favor exclusivo."],
      ["C", "urb", "O IPTU progressivo no tempo pressupõe exigência anterior de parcelamento, edificação ou utilização compulsórios.", "1) É o <b>segundo</b> passo. 2) Depois, desapropriação. 3) Diferente do progressivo pelo valor.", "Terreno vazio no centro.", "Pular etapas.", "Aviso, multa, reboque.", "Construa, pague, perca."],
      ["C", "bas", "A livre iniciativa é fundamento da ordem econômica, e a livre concorrência, um de seus princípios.", "1) Caput x inciso IV. 2) Uma é entrar no jogo; a outra, jogar limpo. 3) Também é fundamento da República, no valor social.", "Abrir loja x não formar cartel.", "Tratar como iguais.", "Direito de jogar e regra do jogo.", "Iniciativa inicia."],
      ["E", "usu", "Adquire-se por usucapião especial imóvel público urbano de até 250 m² possuído por cinco anos.", "1) Público <b>nunca</b>. 2) Pode haver concessão de uso para moradia. 3) Particular: sim.", "Ocupação em área do DF.", "Cumprir os números e esquecer o dono.", "Banco da praça não vira seu.", "Público não prescreve."]
    ]
  });
})();
