/* Semana de 24/2/2027, parte 2. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut10", id, o); };

  n("MAT.inv", {
    secoes: [["Análise de investimentos",
      p("<b>Fluxo de caixa</b>: o que sai e o que entra em cada data. <b>TMA</b> (taxa mínima de atratividade): o <b>mínimo</b> que o investidor aceita, quanto ganharia em outra opção de risco parecido.") +
      t(["Critério", "O que é", "Aceita se"], [["<b>VPL</b>", "Entradas trazidas a hoje pela TMA − investimento", "<b>VPL &gt; 0</b>"], ["<b>TIR</b>", "Taxa que faz <b>VPL = 0</b>", "<b>TIR &gt; TMA</b>"], ["<b>Payback simples</b>", "Tempo para recuperar, sem juros", "Menor que o prazo máximo"], ["<b>Payback descontado</b>", "Igual, com valores de hoje", "Sempre <b>maior</b> que o simples, com taxa positiva"], ["<b>Índice de lucratividade</b>", "Entradas a hoje ÷ investimento", "&gt; 1"]]) +
      ex("investe 1.000; recebe 550 no ano 1 e 605 no ano 2, TMA 10%. 550/1,1 = 500; 605/1,21 = 500. VPL = 500 + 500 − 1.000 = <b>0</b>. Então a TIR é <b>10%</b>.") +
      p("<b>TIR com uma só entrada</b>: investe 1.000, recebe 1.440 em 2 anos: (1 + i)² = 1,44; i = <b>20%</b>.") +
      p("<b>TIR com duas entradas</b>: chame x = 1/(1 + i) e resolva a equação de 2º grau. Ou <b>teste</b> a taxa do item: é mais rápido.") + ex("investe 100, recebe 60 e 72; testa 20%: 60/1,2 = 50; 72/1,44 = 50. Soma 100: TIR = 20%.") +
      p("<b>Relação</b>: quanto <b>maior</b> a taxa, <b>menor</b> o VPL (fluxo comum: sai primeiro, entra depois).") +
      t(["Taxa usada", "VPL"], [["Menor que a TIR", "Positivo"], ["Igual à TIR", "Zero"], ["Maior que a TIR", "Negativo"]]) +
      dica("VPL dá <b>reais</b>; TIR dá <b>%</b>. Se dois projetos exclusivos discordam, siga o <b>VPL</b>.") + ex("A: investe 100, ganha VPL 20 e TIR 40%. B: investe 1.000, VPL 90 e TIR 25%. Escolha B: enriquece mais.") +
      p("<b>Limites da TIR</b>: supõe reinvestir à própria TIR; com mais de uma troca de sinal no fluxo pode haver <b>várias</b> ou nenhuma. <b>TIR modificada</b>: reinveste a uma taxa realista.") +
      p("<b>Taxa de Fisher</b> (interseção): a que iguala o VPL de dois projetos.") +
      p("<b>Prazos diferentes</b>: compare pelo <b>valor anual equivalente</b>, ou repita até o mínimo múltiplo comum.") +
      p("<b>Payback simples</b>: investe 1.000, recebe 400 por ano: 2 anos dão 800; faltam 200/400 = 0,5: <b>2,5 anos</b>. Falha: ignora o que vem depois.") + p("<b>Perpetuidade</b>: valor hoje = parcela ÷ taxa: 500 por mês a 0,5% = 100.000.")]],
    pontos: [
      ["tma", "O que é TMA?", "Retorno mínimo exigido.", "Outra aplicação parecida."],
      ["vpl", "Como calcula o VPL?", "Entradas a valor de hoje menos investimento.", "Positivo: aceita."],
      ["tir", "O que é TIR?", "Taxa que zera o VPL.", "1.440 em 2 anos: 20%."],
      ["dec", "Quando aceitar pela TIR?", "Maior que a TMA.", "20% x 12%."],
      ["rel", "Taxa sobe, VPL?", "Cai.", "Fluxo comum."],
      ["conf", "VPL e TIR discordam?", "Siga o VPL.", "Projetos exclusivos."],
      ["pay", "Payback simples e descontado?", "Sem e com juros; o descontado é maior.", "2,5 anos."],
      ["mul", "Pode haver várias TIR?", "Sim, com várias trocas de sinal.", "Sai, entra, sai."],
      ["perp", "Valor da perpetuidade?", "Parcela ÷ taxa.", "500/0,005."]
    ],
    mapa: ["Investimentos", [["VPL", [["Em reais"], ["Positivo aceita"], ["Desempata"]]], ["TIR", [["Zera o VPL"], ["Maior que TMA"], ["Pode ter várias"]]], ["Payback", [["Simples"], ["Descontado"]]], ["Atalho", [["Teste a taxa"]]]]],
    itens: [
      ["C", "tir", "Um investimento de R$ 1.000 que devolve R$ 1.440 em parcela única após dois anos tem TIR de 20% ao ano.", "1) 1.440/1.000 = 1,44. 2) Raiz: 1,2. 3) 20%. Dividir 44% por 2 daria 22%, errado.", "1.210: raiz de 1,21 = 10%.", "Usar juro simples.", "Dois degraus iguais até 1,44.", "Tire a raiz."],
      ["C", "rel", "Em fluxo convencional, se a TMA for maior que a TIR, o VPL será negativo.", "1) Na TIR, zero. 2) Acima dela, desconta mais. 3) VPL abaixo de zero: rejeita.", "TIR 20%, TMA 25%.", "Inverter o sinal.", "Exige mais do que o projeto dá.", "Passou da TIR, negativou."],
      ["E", "pay", "O payback descontado é menor que o simples, pois considera juros.", "1) O desconto <b>reduz</b> as entradas. 2) Leva <b>mais</b> tempo. 3) Com taxa zero, iguais.", "Simples 2,5 anos; descontado perto de 3.", "Achar que juros ajudam.", "Moedas encolhidas enchem devagar.", "Descontado demora."],
      ["E", "conf", "Entre projetos mutuamente exclusivos, deve-se escolher sempre o de maior TIR.", "1) TIR não vê o <b>tamanho</b>. 2) O <b>VPL</b> mede riqueza. 3) Pode haver conflito.", "40% de 100 ou 25% de 1.000.", "Percentual alto seduz.", "50% de R$ 10 ou 10% de R$ 1.000.", "Reais desempatam."],
      ["C", "vpl", "Com TMA de 10%, investimento de R$ 1.000 e entradas de R$ 550 e R$ 605 nos dois anos seguintes, o VPL é zero.", "1) 550/1,1 = 500. 2) 605/1,21 = 500. 3) 1.000 − 1.000 = 0. 4) A TIR é 10%.", "Com TMA de 8%: positivo.", "Somar 1.155 e achar lucro de 155.", "Dinheiro de amanhã vale menos.", "Zero: rende a TMA."],
      ["C", "mul", "Um fluxo com mais de uma inversão de sinal pode apresentar mais de uma TIR.", "1) Cada troca pode criar raiz. 2) Exemplo: mina com gasto de fechamento no fim. 3) Use VPL.", "−100, +230, −132: 10% e 20%.", "Achar a TIR sempre única.", "Estrada com subidas e descidas cruza o nível mais de uma vez.", "Troca de sinal, cuidado."]
    ]
  });

  n("AP.interv", {
    secoes: [["Intervenção federal e estadual",
      p("<b>Regra</b>: autonomia, ninguém intervém. <b>Exceção</b>: casos <b>taxativos</b> da Constituição (arts. 34 a 36), por tempo e alcance limitados.") + p("A <b>União</b> intervém em <b>estados e DF</b>. O <b>estado</b> intervém em seus municípios. A União só intervém em município de <b>território federal</b>.") + dica("o DF pode <b>sofrer</b> intervenção, mas não intervém em ninguém: não tem municípios.") +
      t(["Motivo (art. 34)", "Como começa"], [["Integridade nacional; invasão; grave ordem pública; finanças", "<b>De ofício</b> pelo Presidente"], ["Livre exercício de Poder: Executivo ou Legislativo", "<b>Solicitação</b> do Poder coagido"], ["Livre exercício do <b>Judiciário</b>", "<b>Requisição</b> do STF"], ["<b>Ordem ou decisão judicial</b>", "Requisição do STF, STJ ou TSE"], ["Lei federal; <b>princípios sensíveis</b>", "STF <b>provido</b> em ação do <b>Procurador-Geral da República</b>"]]) +
      p("<b>Finanças</b>: suspender a dívida <b>fundada</b> por <b>mais de 2 anos seguidos</b>, salvo força maior; ou não repassar aos municípios sua receita.") +
      p("<b>Princípios sensíveis</b>: forma republicana, sistema representativo e regime democrático; direitos da pessoa humana; <b>autonomia municipal</b>; prestação de contas; <b>mínimo em saúde e educação</b>.") + ex("estado aplica 20% em educação, e não 25%: intervenção por princípio sensível.") +
      p("<b>Solicitação</b>: o Presidente <b>avalia</b>. <b>Requisição</b>: é <b>obrigado</b>.") +
      t(["Decreto", "Regra"], [["Conteúdo", "<b>Amplitude, prazo, condições</b> e, se couber, interventor"], ["Congresso", "Aprecia em <b>24 horas</b>; em recesso, convoca-se em 24 h"], ["Dispensa o Congresso", "Ordem judicial, lei federal e princípios sensíveis, se <b>basta suspender o ato</b>"], ["Ouve antes", "Conselho da República e de Defesa: opinam"], ["Acabou", "Autoridades <b>voltam</b>, salvo impedimento"], ["Durante", "<b>Não se emenda</b> a Constituição"]]) +
      ex("DF, janeiro de 2023: intervenção <b>parcial</b>, só na segurança pública. Rio, 2018: igual.") +
      t(["Estado em município (art. 35)", ""], [["Dívida fundada", "Não paga por <b>2 anos</b> seguidos"], ["Contas", "Não prestadas"], ["Mínimo", "Educação e saúde"], ["TJ", "Dá provimento a representação: princípios da Constituição estadual, lei, ordem judicial"]]) + p("O decreto vai à <b>Assembleia</b> em 24 horas. Contra a decisão do TJ não cabe recurso extraordinário (Súmula 637).") +
      p("<b>Precatório</b> não pago: o STF exige atuação <b>dolosa</b>; falta de dinheiro não basta.")]],
    pontos: [
      ["quem", "Quem intervém em quem?", "União em estados e DF; estado em municípios.", "DF só sofre."],
      ["of", "Quando é de ofício?", "Integridade, invasão, ordem, finanças.", "Presidente."],
      ["sol", "Solicitação e requisição?", "Avalia; obriga.", "Legislativo x STF."],
      ["sen", "Princípios sensíveis?", "República, direitos humanos, autonomia municipal, contas, mínimos.", "Ação do PGR."],
      ["con", "Prazo do Congresso?", "24 horas.", "Recesso: convoca."],
      ["dis", "Quando dispensa o Congresso?", "Se basta suspender o ato, nos casos judiciais.", "Lei estadual suspensa."],
      ["em", "Pode emendar a Constituição?", "Não durante a intervenção.", "Limite circunstancial."],
      ["div", "Dívida que autoriza?", "Fundada, mais de 2 anos seguidos.", "Salvo força maior."],
      ["mun", "Estado: quem aprecia?", "Assembleia, 24 horas.", "Súmula 637."]
    ],
    mapa: ["Intervenção", [["Quem", [["União: estados e DF"], ["Estado: municípios"]]], ["Como", [["De ofício"], ["Solicitação"], ["Requisição"], ["Ação do PGR"]]], ["Decreto", [["Amplitude"], ["Prazo"], ["24 horas"]]], ["Limite", [["Sem emenda"], ["Voltam ao cargo"]]]]],
    itens: [
      ["E", "quem", "A União pode intervir em município de estado que não aplique o mínimo em educação.", "1) Cabe ao <b>estado</b>. 2) A União só em município de <b>território</b>. 3) Taxativo.", "Goiás intervém em município goiano.", "O motivo é verdadeiro, o autor não.", "Avô não manda na casa do neto.", "Um degrau abaixo."],
      ["C", "sol", "A requisição do STF vincula o Presidente da República, que deve decretar a intervenção.", "1) Requisição é <b>ordem</b>. 2) Solicitação permite avaliar. 3) Descumprir gera responsabilidade.", "Judiciário estadual coagido.", "Igualar as duas palavras.", "Pedir x mandar.", "Requisitou, cumpra."],
      ["C", "dis", "Se a suspensão do ato impugnado bastar ao restabelecimento da normalidade, dispensa-se a apreciação do decreto pelo Congresso.", "1) Art. 36, §3º. 2) Só nos casos ligados a decisão judicial. 3) Não vale para invasão.", "Suspende a lei estadual e pronto.", "Estender a todos os casos.", "Desligou o alarme, não precisa de bombeiro.", "Suspendeu e resolveu."],
      ["E", "div", "Autoriza intervenção federal a suspensão do pagamento da dívida flutuante por mais de dois anos.", "1) Dívida <b>fundada</b>. 2) Consecutivos. 3) Força maior afasta.", "Financiamento longo não pago de 2024 a 2027.", "Troca de uma palavra.", "Fundada é a de raiz.", "Fundada, dois anos."],
      ["C", "em", "Durante a intervenção federal, ainda que parcial, a Constituição não pode ser emendada.", "1) Art. 60, §1º. 2) Também estado de defesa e de sítio. 3) Propor e discutir gera debate; promulgar, não pode.", "Rio, 2018: reforma ficou parada.", "Achar que parcial não conta.", "Não reforme a casa durante a crise.", "Interveio, congelou."],
      ["E", "con", "O decreto de intervenção só produz efeito após aprovação do Congresso, a quem é submetido em 48 horas.", "1) <b>24</b> horas. 2) Vale <b>antes</b>; o controle é posterior. 3) O Congresso pode suspender (art. 49, IV).", "Decreto de manhã, interventor à tarde.", "Dois erros numa frase.", "Bombeiro age, depois faz relatório.", "24 horas, já valendo."]
    ]
  });

  n("DC.efic", {
    secoes: [["Constituição: classificação e eficácia das normas",
      t(["Eficácia (José Afonso da Silva)", "Aplica", "Lei pode reduzir?", "Exemplo"], [["<b>Plena</b>", "Direta, imediata, integral", "Não", "Poderes independentes (art. 2º)"], ["<b>Contida</b>", "Direta, imediata, <b>restringível</b>", "<b>Sim</b>", "Profissão livre, “atendidas as qualificações que a lei estabelecer”: OAB"], ["<b>Limitada</b>", "<b>Mediata</b>: espera lei", "A lei <b>completa</b>", "Greve do servidor"]]) + dica("<b>contida</b> nasce cheia e pode encolher; <b>limitada</b> nasce pequena e a lei faz crescer.") +
      t(["Limitada", "Tipo"], [["<b>Institutiva</b>", "Manda criar órgão ou estrutura: “a lei disporá sobre a organização…”"], ["<b>Programática</b>", "Traça metas: reduzir desigualdades"]]) +
      p("Norma limitada <b>tem efeito mínimo</b>: revoga lei anterior contrária, impede lei nova contrária, orienta a interpretação.") + ex("lei que proibisse toda greve de servidor seria inconstitucional, mesmo antes da regulamentação.") +
      p("Falta de lei: <b>mandado de injunção</b> (caso) ou <b>ação por omissão</b> (geral). O STF aplica a lei de greve privada aos servidores.") +
      p("“Direitos fundamentais têm <b>aplicação imediata</b>” (art. 5º, §1º): não quer dizer que todos têm eficácia plena.") +
      t(["A Constituição de 1988 é", "Porque"], [["<b>Promulgada</b>", "Feita por representantes do povo; outorgada é imposta"], ["<b>Escrita</b>", "Um documento"], ["<b>Rígida</b>", "Emenda é mais difícil que lei: 3/5, 2 turnos, 2 Casas"], ["<b>Analítica</b>", "Longa"], ["<b>Formal</b>", "Tudo no texto é constitucional"], ["<b>Dogmática</b>", "Feita de uma vez, com ideias da época"], ["<b>Dirigente</b>", "Traça planos"], ["<b>Normativa</b> (pretensão)", "Loewenstein: normativa, nominal, semântica"]]) +
      t(["Sentido", "Autor", "Constituição é"], [["Sociológico", "<b>Lassalle</b>", "Soma dos poderes reais; senão, folha de papel"], ["Político", "<b>Schmitt</b>", "Decisão fundamental"], ["Jurídico", "<b>Kelsen</b>", "Norma superior"], ["Força normativa", "<b>Hesse</b>", "Também transforma a realidade"]]) +
      t(["Poder constituinte", "Características"], [["<b>Originário</b>", "Inicial, ilimitado, incondicionado"], ["<b>Derivado</b> reformador", "Emenda: limitado"], ["Derivado <b>decorrente</b>", "Constituição dos estados; o STF estende à <b>LODF</b>"], ["Difuso", "Muda o sentido sem mudar o texto: <b>mutação</b>"]]) +
      t(["Lei antiga e Constituição nova", ""], [["<b>Recepção</b>", "Compatível no <b>conteúdo</b>: fica. A forma pode mudar: o CTN era lei ordinária e vale como complementar"], ["Não recepção", "Revogada; não é inconstitucional"], ["<b>Repristinação</b>", "Não é automática"], ["<b>Desconstitucionalização</b>", "Norma velha virar lei: não se aceita sem previsão"]]) +
      p("<b>Cláusulas pétreas</b>: forma <b>federativa</b>; voto direto, secreto, universal e periódico; separação dos Poderes; direitos e garantias <b>individuais</b>. O <b>preâmbulo</b> não é norma; o <b>ADCT</b> é.")]],
    pontos: [
      ["ple", "Eficácia plena?", "Direta, imediata, integral.", "Art. 2º."],
      ["con", "Contida?", "Vale já, mas a lei pode restringir.", "Profissão e OAB."],
      ["lim", "Limitada?", "Depende de lei.", "Greve do servidor."],
      ["min", "Limitada produz algum efeito?", "Sim, revoga e impede lei contrária.", "Efeito mínimo."],
      ["cla", "Como é a CF de 1988?", "Promulgada, escrita, rígida, analítica, formal, dogmática.", "PERFAD."],
      ["sen", "Lassalle, Schmitt, Kelsen?", "Sociológico, político, jurídico.", "Folha de papel."],
      ["pod", "Originário e derivado?", "Ilimitado; limitado.", "LODF: decorrente."],
      ["rec", "O que exige a recepção?", "Compatibilidade de conteúdo.", "CTN."],
      ["pet", "Quais as cláusulas pétreas?", "Federação, voto, Poderes, direitos individuais.", "Art. 60, §4º."],
      ["pre", "Preâmbulo é norma?", "Não; ADCT é.", "“Sob a proteção de Deus”."]
    ],
    mapa: ["Constituição", [["Eficácia", [["Plena"], ["Contida: encolhe"], ["Limitada: cresce"]]], ["Poder", [["Originário"], ["Derivado"]]], ["Lei antiga", [["Recepção: conteúdo"], ["Senão, revogada"]]], ["Pétreas", [["Federação"], ["Voto"], ["Poderes"], ["Direitos"]]]]],
    itens: [
      ["C", "con", "A norma que assegura o livre exercício profissional, atendidas as qualificações que a lei estabelecer, tem eficácia contida.", "1) Sem lei, qualquer um exerce. 2) A lei pode exigir. 3) Aplica-se de imediato.", "Advogado: exame. Artesão: livre.", "Ver “lei” e marcar limitada.", "Porta aberta que alguém pode estreitar.", "Contida: já vale."],
      ["E", "min", "As normas de eficácia limitada não produzem nenhum efeito antes da lei regulamentadora.", "1) Efeito <b>negativo</b>: barra lei contrária. 2) Revoga a antiga. 3) Orienta o juiz.", "Lei contra a greve cairia.", "“Limitada” soa como nenhuma.", "Obra parada já ocupa o terreno.", "Pouco não é zero."],
      ["C", "rec", "O Código Tributário Nacional, editado como lei ordinária, foi recepcionado com força de lei complementar.", "1) A nova Constituição exige lei complementar. 2) O <b>conteúdo</b> era compatível. 3) A forma antiga não impede.", "Só lei complementar o altera, no que é norma geral.", "Exigir igualdade de forma.", "Documento antigo aceito no novo sistema.", "Olha o conteúdo."],
      ["E", "sen", "Para Lassalle, a Constituição é a decisão política fundamental do titular do poder constituinte.", "1) Decisão: <b>Schmitt</b>. 2) Lassalle: <b>fatores reais de poder</b>. 3) Kelsen: norma.", "Exército, bancos e trabalhadores: poderes reais.", "Trocar autores.", "Lassalle, sociedade; Schmitt, decisão.", "S de Lassalle social; K de norma."],
      ["E", "pet", "A forma republicana de governo é cláusula pétrea expressa.", "1) Expressa é a <b>federativa</b>, de Estado. 2) República é princípio sensível. 3) Parte da doutrina a vê como pétrea <b>implícita</b>.", "Emenda para acabar com estados: barrada.", "Federação e república andam juntas no art. 1º.", "Conferir a lista de quatro.", "Pétrea: federação."],
      ["C", "cla", "A Constituição de 1988 é rígida, pois sua alteração exige procedimento mais difícil que o das leis.", "1) 3/5, dois turnos, duas Casas. 2) Lei ordinária: maioria simples. 3) Rigidez permite controle de constitucionalidade.", "Emenda: 308 deputados e 49 senadores.", "Dizer imutável.", "Cofre abre, mas com senha.", "Rígida muda com esforço."]
    ]
  });

  n("PT.reg", {
    secoes: [["Regência e crase",
      p("<b>Regência</b>: qual preposição o verbo ou o nome pede. Muda o sentido.") +
      t(["Verbo", "Sem preposição", "Com preposição"], [["<b>Assistir</b>", "Ajudar: assiste o doente", "<b>Ver</b>: assiste <b>ao</b> jogo; caber: assiste <b>a</b> ele"], ["<b>Visar</b>", "Mirar; pôr visto: visa o cheque", "<b>Ter em vista</b>: visa <b>ao</b> lucro"], ["<b>Aspirar</b>", "Respirar: aspira o pó", "<b>Desejar</b>: aspira <b>ao</b> cargo"], ["<b>Implicar</b>", "<b>Acarretar</b>: implica multa", "Ter birra: implica <b>com</b>"], ["<b>Proceder</b>", "Ter fundamento: não procede", "Dar início: procede <b>à</b> leitura"], ["<b>Obedecer</b>", "", "Sempre: obedece <b>à</b> lei"], ["<b>Preferir</b>", "", "Prefiro isto <b>a</b> aquilo, nunca “do que”"], ["<b>Chegar, ir</b>", "", "<b>a</b> um lugar: chegou <b>ao</b> DF"], ["<b>Lembrar, esquecer</b>", "Esqueci o nome", "Esqueci-<b>me do</b> nome"], ["<b>Pagar, perdoar</b>", "A <b>coisa</b>: pagou a conta", "À <b>pessoa</b>: pagou <b>ao</b> médico"], ["<b>Informar</b>", "Um direto e um indireto", "Informo-<b>o do</b> prazo, ou informo-<b>lhe o</b> prazo"]]) +
      p("<b>Relativo</b>: a preposição vem <b>antes</b> do “que”.") + ex("o filme <b>a que</b> assisti; a lei <b>de que</b> preciso; o cargo <b>a que</b> aspiro.") +
      p("<b>Crase</b>: junção de <b>a</b> (preposição) + <b>a</b> (artigo ou início de aquele).") + dica("<b>teste</b>: troque por palavra masculina. Virou <b>ao</b>? Há crase: “fui à feira”, “fui <b>ao</b> mercado”.") +
      t(["Há crase", "Exemplo"], [["Verbo ou nome pede <b>a</b> + palavra feminina com artigo", "Referência <b>à</b> lei"], ["<b>Horas</b> exatas", "<b>Às</b> 8 h"], ["Locuções femininas", "À noite, à vista, à medida que, às vezes"], ["“À moda de” oculto", "Bife <b>à</b> milanesa; gol <b>à</b> Pelé"], ["Àquele, àquela, àquilo", "Refiro-me <b>àquele</b> caso"], ["Lugar que aceita “da”", "Vou <b>à</b> Bahia (volto <b>da</b>)"]]) +
      t(["Não há crase", "Exemplo"], [["Antes de <b>masculino</b>", "A prazo, a pé"], ["Antes de <b>verbo</b>", "A partir de"], ["Antes da maioria dos pronomes", "A ela, a esta, a Vossa Senhoria, a qualquer"], ["<b>a</b> no singular + <b>plural</b>", "A pessoas; mas às pessoas"], ["Palavras repetidas", "Cara a cara"], ["Lugar que não aceita “da”", "Vou a Brasília (volto <b>de</b>)"], ["Depois de outra preposição", "Perante a lei; desde as 8 h"], ["“Casa” própria e “terra” firme", "Voltei a casa"]]) +
      t(["<b>Facultativa</b>", "Exemplo"], [["Nome próprio <b>feminino</b>", "Dei a/à Ana"], ["Possessivo feminino <b>singular</b>", "Refiro-me a/à sua proposta"], ["Depois de <b>até</b>", "Fui até a/à porta"]]) +
      p("“Fui a Brasília”, mas “fui <b>à</b> Brasília de JK”: com qualificação, aparece o artigo. <b>À distância</b> de 10 metros: com crase; “a distância”, sem medida: aceitam-se as duas. <b>Há</b> = tempo passado: “há dois anos”; <b>a</b> = futuro: “daqui a dois dias”.")]],
    pontos: [
      ["ass", "Assistir = ver pede o quê?", "A preposição a.", "Assisti ao jogo."],
      ["vis", "Visar = ter em vista?", "Visar a.", "Visa ao lucro."],
      ["imp", "Implicar = acarretar?", "Sem “em”.", "Implica multa."],
      ["pref", "Preferir?", "Isto a aquilo.", "Nunca “do que”."],
      ["rel", "Onde vai a preposição?", "Antes do relativo.", "A lei de que preciso."],
      ["tes", "Teste da crase?", "Trocar por masculino: virou ao.", "À feira, ao mercado."],
      ["nao", "Onde nunca há crase?", "Masculino, verbo, a + plural, repetidas.", "A partir de."],
      ["fac", "Quando é facultativa?", "Nome feminino, possessivo singular, depois de até.", "À sua proposta."],
      ["lug", "Lugar: como saber?", "Volto da: crase. Volto de: não.", "Bahia x Brasília."],
      ["ha", "Há ou a no tempo?", "Passado: há; futuro: a.", "Há dois anos."]
    ],
    mapa: ["Regência e crase", [["Verbos", [["Assistir a"], ["Visar a"], ["Implicar (sem em)"], ["Preferir a"]]], ["Crase", [["Virou ao"], ["Horas"], ["Locuções"]]], ["Nunca", [["Masculino"], ["Verbo"], ["A + plural"]]], ["Opcional", [["Ana"], ["Sua"], ["Até"]]]]],
    itens: [
      ["E", "imp", "Segundo a norma-padrão tradicional, está correta a frase “O atraso implica em multa”.", "1) Implicar = acarretar: <b>direto</b>. 2) Correto: “implica multa”. 3) “Implicar com”: birra.", "A mudança implica custos.", "O uso do dia a dia tem “em”.", "Causa multa, não “causa em” multa.", "Troque por causar."],
      ["C", "fac", "Em “Refiro-me à sua proposta”, o sinal de crase pode ser retirado sem prejuízo da correção.", "1) Possessivo feminino singular: artigo opcional. 2) A preposição fica. 3) Plural: “às suas” ou “a suas”.", "A sua / à sua.", "Achar obrigatório por causa de “referir-se a”.", "“Meu carro” ou “o meu carro”.", "Antes de sua, escolha."],
      ["E", "nao", "Na frase “O benefício foi concedido a pessoas carentes”, falta o sinal de crase.", "1) “a” singular + plural: só preposição. 2) Com artigo: “<b>às</b> pessoas”. 3) “À pessoas” não existe.", "A empresas; às empresas.", "Ver feminino e marcar crase.", "Artigo combina em número.", "A + plural, sem acento."],
      ["C", "rel", "Está correta a regência em “O cargo a que ele aspira exige nível superior”.", "1) Aspirar = desejar pede <b>a</b>. 2) A preposição sobe para antes do “que”. 3) Sem ela, erro.", "O filme a que assisti.", "Achar o “a” sobrando.", "A preposição pega carona na frente.", "Pediu? Vai antes do que."],
      ["C", "ass", "Em “A Secretaria assiste os contribuintes com dúvidas”, o verbo tem sentido de ajudar.", "1) Sem preposição: <b>prestar ajuda</b>. 2) “Aos contribuintes”: ver ou caber. 3) A preposição muda o sentido.", "O médico assiste o doente.", "Pedir “aos” sempre.", "Assistente ajuda.", "Direto ajuda."],
      ["C", "lug", "Está correta a ausência de crase em “O auditor viajou a Brasília”.", "1) Volto <b>de</b> Brasília: sem artigo. 2) Só preposição. 3) “À Brasília de JK”: com qualificação.", "Viajou à Bahia.", "Achar que feminino basta.", "Volta diz como foi.", "Volto da, crase há."]
    ]
  });

  n("ECO.elast", {
    secoes: [["Elasticidades",
      p("<b>Elasticidade</b>: quanto a quantidade reage, em <b>%</b>, a uma mudança de 1% em outra coisa.") + p("<b>Elasticidade-preço da demanda</b> = variação % da quantidade ÷ variação % do preço. É negativa; usa-se o valor sem sinal.") + ex("preço +10%, quantidade −20%: 2, elástica.") +
      t(["Valor", "Nome", "Receita se o preço <b>sobe</b>", "Exemplo"], [["&gt; 1", "<b>Elástica</b>", "<b>Cai</b>", "Uma marca de biscoito"], ["= 1", "Unitária", "Igual", ""], ["&lt; 1", "<b>Inelástica</b>", "<b>Sobe</b>", "Sal, remédio"], ["0", "Perfeitamente inelástica", "Sobe igual ao preço; reta <b>vertical</b>", "Insulina"], ["Infinita", "Perfeitamente elástica", "Vai a zero; reta <b>horizontal</b>", "Produtor pequeno"]]) +
      p("<b>Fica mais elástica</b> com: muitos <b>substitutos</b>, produto supérfluo, <b>peso</b> grande no orçamento, mais <b>tempo</b>, mercado definido de forma <b>estreita</b>.") + ex("“comida” é inelástica; “maçã da marca X”, muito elástica.") +
      p("<b>Na reta de demanda</b> a elasticidade <b>muda</b>: preço alto, elástica; no meio, 1; preço baixo, inelástica. A <b>inclinação</b> é que é constante.") + ex("Q = 100 − 2P. Em P = 25: Q = 50; 2 × 25/50 = <b>1</b>: receita máxima, 1.250. Em P = 40: Q = 20; 2 × 40/20 = 4.") +
      p("<b>No ponto</b>: (dQ/dP) × (P/Q). <b>No arco</b> (ponto médio): usa as médias. Q = A·P<sup>−b</sup>: elasticidade constante, <b>b</b>.") +
      t(["Outra", "Conta com", "Leitura"], [["<b>Renda</b>", "Renda", "&gt; 1 luxo; entre 0 e 1 necessidade; <b>negativa: inferior</b>"], ["<b>Cruzada</b>", "Preço de outro bem", "<b>Positiva: substitutos</b>; <b>negativa: complementares</b>; zero: independentes"], ["<b>Oferta</b>", "Preço do bem", "Positiva; maior no longo prazo"]]) + ex("café +10%, chá +5%: 0,5, substitutos. Gasolina +10%, carro −4%: −0,4, complementares.") +
      p("Oferta linear: cruza o eixo do <b>preço</b>: elástica; a <b>origem</b>: 1; o eixo da <b>quantidade</b>: inelástica.") +
      p("<b>Imposto e quem paga</b>: recai mais sobre o lado <b>mais inelástico</b>, não importa quem recolhe.") + t(["Demanda", "Oferta", "Paga mais"], [["Inelástica", "Elástica", "<b>Consumidor</b>"], ["Elástica", "Inelástica", "<b>Produtor</b>"]]) + ex("imposto de R$ 3; elasticidade da oferta 2 e da demanda 1: consumidor paga 2/(2 + 1) = R$ 2.") + dica("fatia do consumidor = oferta ÷ (oferta + demanda).") +
      p("<b>Peso morto</b>: perda de trocas. Maior com curvas elásticas. Por isso taxar bem inelástico (cigarro, energia) arrecada mais e distorce menos. A perda cresce com o <b>quadrado</b> do imposto.")]],
    pontos: [
      ["def", "O que é elasticidade?", "Variação % da quantidade ÷ variação % da causa.", "20/10 = 2."],
      ["rec", "Preço sobe e a receita?", "Elástica cai; inelástica sobe.", "Biscoito x sal."],
      ["det", "O que deixa elástica?", "Substitutos, luxo, peso, tempo.", "Marca."],
      ["ret", "Na reta é constante?", "Não; a inclinação é.", "Meio: 1."],
      ["ren", "Elasticidade-renda negativa?", "Bem inferior.", "Ônibus."],
      ["cru", "Cruzada positiva e negativa?", "Substitutos; complementares.", "Café e chá."],
      ["imp", "Quem paga o imposto?", "O lado mais inelástico.", "R$ 2 de 3."],
      ["mor", "Peso morto cresce quando?", "Curvas elásticas.", "Quadrado do imposto."],
      ["ext", "Vertical e horizontal?", "Zero; infinita.", "Insulina."]
    ],
    mapa: ["Elasticidade", [["Preço", [["Maior que 1: receita cai"], ["Menor que 1: sobe"]]], ["Renda", [["Luxo"], ["Necessidade"], ["Inferior"]]], ["Cruzada", [["+ substituto"], ["− complementar"]]], ["Imposto", [["Inelástico paga"], ["Peso morto"]]]]],
    itens: [
      ["C", "rec", "Se a demanda é inelástica, o aumento do preço eleva a receita total.", "1) Quantidade cai <b>menos</b> que o preço sobe. 2) 1,10 × 0,95 = 1,045. 3) Elástica: 1,10 × 0,80 = 0,88.", "Remédio essencial.", "Achar que vender menos sempre reduz receita.", "Conta de água sobe, e você paga.", "Inelástica: preço manda."],
      ["E", "ret", "Uma curva de demanda linear tem a mesma elasticidade em todos os pontos.", "1) Constante é a <b>inclinação</b>. 2) A razão P/Q muda. 3) Em cima elástica, embaixo inelástica.", "Q = 100 − 2P: 1 em 25; 4 em 40.", "Reta parece igual em tudo.", "Mesmo degrau, altura diferente.", "Reta: inclina igual, reage diferente."],
      ["E", "imp", "A carga de um imposto recai sobre quem a lei obriga a recolhê-lo.", "1) Quem recolhe é um; quem <b>suporta</b> é outro. 2) Depende das elasticidades. 3) O inelástico não foge.", "Loja recolhe; fumante paga.", "Confundir contribuinte com quem arca.", "Quem não pode sair segura a conta.", "Inelástico paga."],
      ["C", "cru", "Elasticidade-preço cruzada positiva indica que os bens são substitutos.", "1) Um encarece, o outro vende mais. 2) Negativa: usados juntos. 3) Zero: sem relação.", "Manteiga e margarina.", "Achar que positivo é “combinam”.", "Um cansa, entra o reserva.", "Mais: substituto."],
      ["C", "imp", "Com elasticidade da oferta igual a 2 e da demanda, em módulo, igual a 1, o consumidor suporta dois terços de um imposto por unidade.", "1) Oferta ÷ (oferta + demanda). 2) 2/3. 3) Produtor: 1/3. 4) O menos elástico paga mais.", "Imposto 3: paga 2.", "Colocar a demanda em cima: 1/3.", "Quem tem menos saída leva mais peso.", "Consumidor usa a oferta em cima."],
      ["E", "ren", "Um bem com elasticidade-renda de −0,3 é considerado de luxo.", "1) Negativa: <b>inferior</b>. 2) Luxo: maior que 1. 3) Renda sobe, compra menos.", "Trocar ônibus por carro.", "Olhar só o número pequeno.", "Subiu de vida, largou.", "Sinal menos: inferior."]
    ]
  });
})();
