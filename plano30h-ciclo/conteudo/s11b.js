/* Semana de 3/3/2027, parte 2. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut11", id, o); };

  n("MAT.jsimp", {
    secoes: [["Juros simples e descontos",
      p("<b>Juros simples</b>: só o capital <b>inicial</b> rende. <b>J = C × i × n</b>; <b>M = C × (1 + i × n)</b>. Taxa e prazo na <b>mesma unidade</b>.") + ex("R$ 2.000 a 3% ao mês por 5 meses: J = 2.000 × 0,03 × 5 = 300; M = 2.300.") +
      t(["Converter", "Simples"], [["12% ao ano", "1% ao mês (divide)"], ["2% ao mês", "24% ao ano (multiplica)"], ["45 dias", "1,5 mês"]]) + dica("no simples a taxa é <b>proporcional</b> e também equivalente. No composto, não.") +
      t(["Contagem dos dias", "Mês", "Ano"], [["<b>Comercial</b>", "30", "360"], ["<b>Exato</b>", "Calendário", "365 ou 366"]]) +
      p("<b>Capital médio, taxa média, prazo médio</b>: média ponderada pelos outros dois fatores.") + ex("1.000 por 2 meses e 3.000 por 4 meses à mesma taxa: (2.000 + 12.000)/4.000 = 3,5 meses.") +
      p("<b>Comparar</b>: até 1 período o simples rende <b>mais</b> que o composto; em 1 período, iguais; depois, menos.") +
      p("<b>Desconto</b>: abatimento por receber ou pagar <b>antes</b>. N = valor no vencimento (nominal); A = valor hoje (atual).") +
      t(["Desconto simples", "Incide sobre", "Fórmula", "N = 1.100, 2% ao mês, 5 meses"], [["<b>Racional</b> (por dentro)", "Valor <b>atual</b>", "A = N ÷ (1 + i·n)", "1.100/1,10 = <b>1.000</b>; desconto 100"], ["<b>Comercial</b> (por fora, bancário)", "Valor <b>nominal</b>", "A = N × (1 − i·n)", "1.100 × 0,90 = <b>990</b>; desconto 110"]]) +
      p("<b>Relação</b>: comercial = racional × (1 + i·n): 100 × 1,10 = 110. O comercial é <b>sempre maior</b>.") +
      p("<b>Taxa efetiva</b> do desconto comercial: quanto custou de verdade: desconto ÷ valor recebido ÷ prazo.") + ex("110 ÷ 990 = 11,11% em 5 meses: <b>2,22%</b> ao mês, e não 2%. Ou i = d/(1 − d·n) = 0,02/0,90.") +
      p("Com <b>taxa administrativa</b>: tira também do nominal: 1.100 × (1 − 0,10 − 0,01) = 979.") +
      p("<b>Equivalência simples</b>: depende da <b>data</b> escolhida; no composto, não.")]],
    pontos: [
      ["jur", "Fórmula dos juros simples?", "J = C·i·n.", "300."],
      ["mon", "Montante?", "C × (1 + i·n).", "2.300."],
      ["uni", "Cuidado com unidade?", "Taxa e prazo iguais.", "45 dias = 1,5 mês."],
      ["com", "Ano comercial e exato?", "360; 365 ou 366.", "Dias."],
      ["cmp", "Simples ou composto rende mais?", "Antes de 1 período, simples; depois, composto.", "Empatam em 1."],
      ["rac", "Desconto racional?", "Sobre o atual: divide.", "1.000."],
      ["cml", "Desconto comercial?", "Sobre o nominal: multiplica.", "990."],
      ["efe", "Taxa efetiva do comercial?", "Desconto ÷ valor recebido ÷ prazo.", "2,22%."],
      ["med", "Prazo médio?", "Média ponderada pelo capital.", "3,5 meses."]
    ],
    mapa: ["Juros simples", [["Juros", [["C·i·n"], ["Mesma unidade"]]], ["Racional", [["Divide"], ["Menor"]]], ["Comercial", [["Multiplica"], ["Maior"], ["Efetiva maior"]]], ["Comparar", [["1 período: empata"]]]]],
    itens: [
      ["C", "jur", "Um capital de R$ 2.000 a juros simples de 3% ao mês rende R$ 300 em cinco meses.", "1) 3% de 2.000 = 60 por mês. 2) 60 × 5 = 300. 3) Todo mês igual.", "Em 10 meses: 600.", "Usar composto: 318,55.", "Mesada fixa.", "Sessenta por mês."],
      ["C", "cml", "Um título de R$ 1.100 descontado por fora a 2% ao mês, cinco meses antes do vencimento, tem valor atual de R$ 990.", "1) 2% × 5 = 10%. 2) 10% de 1.100 = 110. 3) 1.100 − 110.", "Por dentro: 1.000.", "Dividir por 1,10.", "Desconto na etiqueta.", "Fora: tira do nominal."],
      ["E", "efe", "No desconto comercial simples, a taxa efetiva da operação é igual à taxa de desconto.", "1) Você recebe <b>menos</b> e paga juros sobre isso. 2) 110/990 em 5 meses. 3) 2,22% > 2%.", "d = 5%, 4 meses: 0,05/0,80 = 6,25%.", "O contrato só mostra a menor.", "Pagar por 10 pães e levar 9.", "Efetiva é maior."],
      ["E", "cmp", "Para prazo inferior a um período de capitalização, o montante composto é maior que o simples.", "1) É o <b>contrário</b>. 2) Meio mês a 10%: simples 1,05; composto 1,0488. 3) Depois de 1, composto vence.", "Dois meses: 1,20 x 1,21.", "Achar que composto sempre ganha.", "A bola de neve começa pequena.", "Antes de 1, simples."],
      ["C", "rac", "Nas mesmas condições, o desconto racional simples é inferior ao comercial simples.", "1) Incide sobre o atual, base <b>menor</b>. 2) 100 < 110. 3) Comercial = racional × (1 + i·n).", "Para o cliente, racional é melhor.", "Inverter.", "10% de hoje ou do total futuro.", "Dentro, menor."],
      ["C", "uni", "Taxa simples de 24% ao ano aplicada por 45 dias, no ano comercial, corresponde a juros de 3% do capital.", "1) 24/12 = 2% ao mês. 2) 45/30 = 1,5. 3) 2 × 1,5 = 3%.", "R$ 1.000: R$ 30.", "Multiplicar 24 por 45.", "Converter metros antes de somar.", "Primeiro iguale."]
    ]
  });

  n("DA.atos", {
    secoes: [["Atos administrativos: elementos e atributos",
      p("<b>Ato administrativo</b>: declaração do Estado, ou de quem o representa, sob regime <b>público</b>, abaixo da lei e sujeita ao Judiciário.") +
      t(["Elemento", "Pergunta", "Vício", "Tem conserto?"], [["<b>Competência</b>", "Quem?", "Excesso; usurpação", "<b>Sim</b>, se não for exclusiva nem por matéria"], ["<b>Finalidade</b>", "Para quê?", "<b>Desvio</b>", "Não"], ["<b>Forma</b>", "Como?", "Falta de rito", "<b>Sim</b>, se não for essencial"], ["<b>Motivo</b>", "Por quê?", "Fato falso", "Não"], ["<b>Objeto</b>", "O quê?", "Ilícito, impossível", "Não, em regra"]]) + dica("conserta: <b>FO-CO</b> (forma e competência). Vinculados sempre: competência, finalidade e forma. <b>Mérito</b>: motivo e objeto.") +
      p("<b>Motivo</b>: o fato e o direito. <b>Motivação</b>: escrever os motivos. <b>Teoria dos motivos determinantes</b>: motivo declarado <b>vincula</b>; se for falso, o ato cai.") + ex("exonera cargo em comissão “por falta de verba” e contrata outro no dia seguinte: nulo, embora nem precisasse motivar.") +
      t(["Atributo", "O que é", "Está em todos?"], [["<b>Presunção</b> de legitimidade e veracidade", "Vale até prova contrária, que cabe ao particular", "<b>Sim</b>"], ["<b>Autoexecutoriedade</b>", "Executa sem juiz", "Não: só por lei ou urgência"], ["<b>Tipicidade</b>", "Corresponde a figura da lei", "Sim, nos unilaterais"], ["<b>Imperatividade</b>", "Impõe sem concordância", "Não: licença não impõe"]]) + dica("<b>PATI</b>. Multa: impõe-se, mas <b>cobrar à força</b> exige execução judicial.")],
      ["Classificação, espécies e extinção",
      t(["Ato", "Vontade", "Exemplo"], [["<b>Simples</b>", "Um órgão, mesmo colegiado", "Decisão de conselho"], ["<b>Complexo</b>", "<b>Dois</b> órgãos, <b>um</b> ato", "Aposentadoria (com registro no Tribunal de Contas)"], ["<b>Composto</b>", "Um pratica, outro <b>aprova</b>: dois atos", "Parecer com visto"]]) +
      p("Aposentadoria: o Tribunal tem <b>5 anos</b> da chegada do processo (Tema 445).") +
      t(["Espécie", "Exemplo"], [["Normativos", "Decreto, regimento"], ["Ordinatórios", "Portaria, ordem de serviço, circular"], ["Negociais", "Licença, autorização, permissão"], ["Enunciativos", "Certidão, atestado, parecer"], ["Punitivos", "Multa, interdição"]]) +
      t(["Negocial", "Tipo"], [["<b>Licença</b>", "Vinculada, definitiva: construir"], ["<b>Autorização</b>", "Discricionária, precária: porte de arma"], ["Permissão de uso", "Discricionária: banca na calçada"]]) +
      t(["", "<b>Anulação</b>", "<b>Revogação</b>", "<b>Convalidação</b>"], [["Por quê", "Ilegal", "Inconveniente", "Vício <b>sanável</b>"], ["Quem", "Administração ou Judiciário", "<b>Só</b> a Administração que praticou", "Administração"], ["Efeito", "Desde o início (ex tunc)", "Daqui em diante (<b>ex nunc</b>)", "Desde o início"]]) +
      p("<b>Não se revoga</b>: vinculado, já executado, enunciativo, com direito adquirido, etapa vencida de processo.") + p("<b>Prazo para anular</b> ato favorável: <b>5 anos</b>, salvo má-fé (Lei 9.784, art. 54, aplicada no DF pela Lei 2.834/2001). Afronta direta à Constituição: o STF não aplica o prazo.") +
      t(["Outra extinção", "Causa"], [["<b>Cassação</b>", "Beneficiário descumpriu"], ["<b>Caducidade</b>", "Lei nova proibiu"], ["<b>Contraposição</b>", "Ato novo oposto: exoneração x nomeação"]]) + ex("hotel vira outra coisa: cassa o alvará. Lei nova veda hotel ali: caducidade.")]],
    pontos: [
      ["ele", "Quais os elementos?", "Competência, finalidade, forma, motivo, objeto.", "COFIFOMOB."],
      ["mer", "Onde está o mérito?", "Motivo e objeto.", "Só no discricionário."],
      ["det", "Motivos determinantes?", "Motivo declarado vincula.", "Falta de verba falsa."],
      ["atr", "Quais os atributos?", "Presunção, autoexecutoriedade, tipicidade, imperatividade.", "PATI."],
      ["con", "O que se convalida?", "Forma e competência.", "FOCO."],
      ["cpx", "Complexo e composto?", "Dois órgãos, um ato; um aprova o outro.", "Aposentadoria x visto."],
      ["anu", "Anulação e revogação?", "Ilegal, retroage; inconveniente, não.", "Judiciário só anula."],
      ["praz", "Prazo para anular?", "5 anos, salvo má-fé.", "Favorável."],
      ["cas", "Cassação e caducidade?", "Descumpriu; lei nova.", "Hotel."],
      ["lic", "Licença e autorização?", "Vinculada; discricionária.", "Construir x arma."]
    ],
    mapa: ["Atos", [["Elementos", [["Competência"], ["Finalidade"], ["Forma"], ["Motivo"], ["Objeto"]]], ["Atributos", [["Presunção"], ["Auto"], ["Típico"], ["Impõe"]]], ["Fim", [["Anula: ilegal"], ["Revoga: conveniência"], ["Cassa"], ["Caduca"]]], ["Conserta", [["Forma"], ["Competência"]]]]],
    itens: [
      ["C", "det", "Se o motivo declarado para a exoneração de cargo em comissão for falso, o ato pode ser anulado, ainda que a motivação fosse dispensável.", "1) Ao declarar, <b>vinculou-se</b>. 2) Fato falso: vício de motivo. 3) Sem motivo escrito, valeria.", "“Extinguimos a vaga”, e nomeia outro.", "Achar que livre exoneração permite tudo.", "Não precisava explicar, mas mentiu.", "Falou, amarrou."],
      ["E", "anu", "O Judiciário pode revogar ato administrativo inconveniente praticado pelo Executivo.", "1) Judiciário só <b>anula</b>. 2) Revogar é mérito de quem fez. 3) O Judiciário revoga os <b>seus</b> atos administrativos.", "Tribunal revoga a própria licitação.", "Controle parece amplo.", "Juiz apita falta, não escala o time.", "Conveniência é do dono."],
      ["E", "atr", "A autoexecutoriedade está presente em todos os atos administrativos.", "1) Só por lei ou <b>urgência</b>. 2) Cobrança de multa exige execução. 3) Em todos: presunção.", "Apreender comida estragada: sim.", "Decorar o nome sem a exceção.", "Bombeiro arromba; cobrador, não.", "Presunção é a universal."],
      ["C", "con", "Ato praticado por autoridade incompetente, em matéria delegável, pode ser convalidado pela autoridade competente.", "1) Competência não exclusiva. 2) Chama-se ratificação. 3) Sem lesão ao interesse público nem a terceiros.", "Chefe confirma alvará assinado pelo substituto.", "Dizer que todo vício é fatal.", "Assinatura que faltava.", "FOCO tem conserto."],
      ["C", "cas", "Caducidade é a extinção do ato por norma posterior que torna inadmissível a situação antes permitida.", "1) Lei <b>nova</b>. 2) Descumprimento: cassação. 3) Em concessão, caducidade é outra coisa: falha da empresa.", "Zoneamento proíbe o circo.", "O mesmo nome tem dois sentidos.", "A regra do prédio mudou.", "Ato caduca pela lei."],
      ["E", "cpx", "O ato composto resulta da vontade de dois órgãos que se fundem em um único ato.", "1) Isso é <b>complexo</b>. 2) Composto: principal + acessório. 3) Aposentadoria: complexo.", "Portaria de dois ministros: complexo.", "Nomes trocados.", "Dueto x cantor com produtor.", "Complexo: um só ato."]
    ]
  });

  n("PT.conc", {
    secoes: [["Concordância verbal e nominal",
      p("<b>Regra</b>: o verbo concorda com o <b>núcleo do sujeito</b>. Ache o verbo, pergunte “quem?” e ignore o que está no meio.") + ex("A <b>lista</b> de contribuintes devedores <b>foi</b> publicada.") +
      t(["Caso", "Verbo", "Exemplo"], [["Sujeito composto <b>antes</b>", "Plural", "O fiscal e o gerente <b>saíram</b>"], ["Composto <b>depois</b>", "Plural ou com o mais próximo", "<b>Saiu/saíram</b> o fiscal e o gerente"], ["<b>Haver</b> = existir; <b>fazer</b> = tempo", "<b>Singular</b>", "<b>Houve</b> falhas; <b>faz</b> dez anos; <b>deve haver</b> erros"], ["<b>Existir</b>, ocorrer, faltar, bastar", "Concorda", "<b>Existem</b> falhas; faltam dois dias"], ["Verbo direto + <b>se</b>", "Concorda", "<b>Vendem-se</b> casas"], ["Verbo com preposição + <b>se</b>", "Singular", "<b>Precisa-se</b> de fiscais"], ["<b>A maioria de</b> + plural", "Singular ou plural", "A maioria dos casos <b>foi/foram</b>"], ["<b>Mais de um</b>", "Singular", "Mais de um <b>errou</b>"], ["Porcentagem com expressão", "Com o número ou com o termo", "30% da população <b>votou/votaram</b>"], ["<b>Que</b>", "Com o antecedente", "Fui eu que <b>fiz</b>"], ["<b>Quem</b>", "3ª pessoa ou antecedente", "Fui eu quem <b>fez</b>/fiz"], ["<b>Um dos que</b>", "Plural de preferência; singular aceito", "É um dos que <b>erram</b>"], ["<b>Ou</b>", "Exclui: singular; soma: plural", "Ana ou Rui <b>será</b> o chefe"], ["Nome só no plural", "Com artigo: plural", "Os Estados Unidos <b>são</b>"], ["<b>Nem um nem outro</b>", "Singular, de preferência", "Nem um nem outro <b>veio</b>"]]) + dica("teste do <b>haver</b>: trocou por existir? Haver fica no singular, existir concorda.") +
      t(["<b>Ser</b>", "Exemplo"], [["Horas, datas", "<b>São</b> duas horas; <b>é</b> uma hora; hoje são/é 5 de maio"], ["Tudo, isso + plural", "Tudo <b>são</b> flores (ou é)"], ["Quantidade + é muito", "Cem reais <b>é</b> pouco"], ["Pessoa manda", "O orgulho da mãe <b>eram</b> os filhos"]]) +
      p("<b>Infinitivo</b>: em locução, não varia: “devem <b>pagar</b>”, nunca “devem pagarem”.") +
      t(["Nominal", "Regra", "Exemplo"], [["Adjetivo depois de vários", "Plural ou o mais próximo", "Lei e decreto <b>novos</b>/novo"], ["Adjetivo antes", "Mais próximo", "<b>Nova</b> lei e decreto"], ["<b>Anexo, incluso, obrigado, mesmo, próprio, quite</b>", "Variam", "Seguem <b>anexas</b> as notas; <b>elas mesmas</b>"], ["<b>Em anexo</b>, alerta, menos", "Não variam", "<b>Menos</b> pessoas"], ["<b>Meio</b>", "Um pouco: fixo; metade: varia", "<b>Meio</b> cansada; <b>meia</b> hora"], ["<b>Bastante</b>", "= muitos: varia; = muito: fixo", "<b>Bastantes</b> erros; bastante feliz"], ["<b>É proibido, é necessário</b>", "Sem artigo: fixo", "É proibido entrada; é proibid<b>a a</b> entrada"], ["<b>Possível</b>", "Segue o artigo: o mais / os mais", "Os mais simples <b>possíveis</b>"]]) + p("<b>Acentos que marcam plural</b>: ele <b>tem</b>, eles <b>têm</b>; ele <b>mantém</b>, eles <b>mantêm</b>.")]],
    pontos: [
      ["nuc", "Com que o verbo concorda?", "Núcleo do sujeito.", "A lista foi."],
      ["hav", "Haver = existir?", "Sempre singular, até o auxiliar.", "Deve haver erros."],
      ["exi", "Existir?", "Concorda.", "Devem existir erros."],
      ["se", "Vendem-se e precisa-se?", "Direto concorda; com preposição, singular.", "Casas x de fiscais."],
      ["mai", "A maioria de + plural?", "Os dois.", "Foi/foram."],
      ["que", "Eu que / eu quem?", "Fiz; fez ou fiz.", "Antecedente."],
      ["ane", "Anexo varia?", "Sim; em anexo não.", "Anexas as notas."],
      ["mei", "Meio?", "Pouco: fixo; metade: varia.", "Meio cansada, meia hora."],
      ["pro", "É proibido entrada?", "Sem artigo, fixo.", "Proibida a entrada."],
      ["ace", "Tem e têm?", "Singular; plural.", "Eles mantêm."]
    ],
    mapa: ["Concordância", [["Verbo", [["Ache o núcleo"], ["Haver: singular"], ["Se: teste"]]], ["Livre", [["Maioria de"], ["Composto depois"], ["Porcentagem"]]], ["Nome", [["Anexo varia"], ["Meio, bastante"], ["É proibido"]]]]],
    itens: [
      ["E", "hav", "Está correta a frase “Devem haver muitos recursos pendentes”.", "1) Haver = existir: impessoal. 2) Passa a regra ao <b>auxiliar</b>: “<b>deve</b> haver”. 3) Com existir: “devem existir”.", "Pode haver falhas.", "O plural “recursos” atrai.", "Verbo sem dono não faz plural.", "Haver contagia o vizinho."],
      ["C", "mai", "Na frase “A maioria dos contribuintes pagou o imposto”, a forma “pagaram” também seria correta.", "1) Núcleo “maioria”: singular. 2) Com “contribuintes”: plural. 3) Vale para parte de, metade de.", "Metade dos autos foi/foram.", "Aceitar só uma.", "O grupo ou as pessoas.", "Maioria: escolha."],
      ["C", "se", "Está correta a concordância em “Publicaram-se os editais ontem”.", "1) Editais <b>foram publicados</b>. 2) Sujeito: editais. 3) Passiva: concorda.", "“Trata-se de editais”: singular.", "Achar que “se” prende no singular.", "Teste do foram.", "Virou passiva, plural."],
      ["E", "nuc", "Está correta a frase “O aumento das alíquotas dos impostos prejudicaram o setor”.", "1) Núcleo: <b>aumento</b>. 2) “prejudicou”. 3) O meio está ali para enganar.", "A queda dos preços ajudou.", "Concordar com o vizinho.", "Quem dirige é o motorista, não os passageiros.", "Pule o “de”."],
      ["C", "ane", "Está correta a frase “Seguem anexas as certidões solicitadas”.", "1) Anexo é adjetivo. 2) Concorda com certidões. 3) “Em anexo” não varia.", "Segue anexo o recibo.", "Deixar “anexo” fixo.", "Etiqueta do tamanho da caixa.", "Anexo combina."],
      ["C", "mei", "Em “A servidora estava meio preocupada”, “meio” não deve ir para o feminino.", "1) = um pouco: advérbio. 2) Advérbio não varia. 3) Metade: “meia folha”.", "Meio-dia e meia (hora).", "Concordar por atração.", "Um pouco não tem gênero.", "Trocou por um pouco? Fixo."]
    ]
  });

  n("ECO.efic", {
    secoes: [["Eficiência e equilíbrio geral",
      p("<b>Ótimo de Pareto</b>: não dá para melhorar alguém <b>sem piorar</b> outro. <b>Melhoria de Pareto</b>: alguém ganha e ninguém perde.") + ex("ingressos: Ana quer rock e tem samba; Rui, o contrário. Trocar melhora os dois. Depois da troca: eficiente.") + dica("eficiente <b>não</b> quer dizer <b>justo</b>. Um com tudo e outro com nada pode ser eficiente.") +
      p("<b>Equilíbrio parcial</b>: um mercado. <b>Geral</b>: todos ao mesmo tempo, ligados.") + ex("imposto no diesel mexe com frete, comida e salário.") +
      p("<b>Lei de Walras</b>: se todos os mercados <b>menos um</b> estão em equilíbrio, o último também está. A soma dos excessos de demanda, em valor, é zero.") +
      t(["Caixa de Edgeworth", "Significa"], [["Tamanho", "Total dos dois bens"], ["Ponto dentro", "Uma divisão entre duas pessoas"], ["Curvas de indiferença <b>tangentes</b>", "Eficiente"], ["<b>Curva de contrato</b>", "Todos os pontos eficientes"], ["<b>Núcleo</b>", "Parte da curva que os dois aceitam a partir do que já tinham"]]) +
      t(["Eficiência em", "Condição"], [["<b>Troca</b>", "Taxa marginal de substituição igual entre consumidores"], ["<b>Produção</b>", "Taxa marginal de substituição técnica igual entre empresas; está <b>sobre</b> a fronteira de possibilidades"], ["<b>Produto</b>", "Taxa de substituição = taxa de transformação"]]) + ex("Ana trocaria 3 maçãs por 1 pão; Rui, 1 por 1: ainda há troca boa, então não é eficiente.") +
      t(["Teorema do bem-estar", "Diz"], [["<b>Primeiro</b>", "Equilíbrio <b>competitivo</b> é eficiente"], ["<b>Segundo</b>", "Toda alocação eficiente pode ser alcançada pelo mercado, com <b>redistribuição inicial</b> adequada e preferências convexas"]]) + p("O primeiro falha com <b>poder de mercado</b>, <b>externalidade</b>, <b>bem público</b> e <b>informação assimétrica</b>.") +
      p("<b>Kaldor-Hicks</b>: ganhos <b>poderiam</b> compensar as perdas, mesmo sem pagar. Base da análise custo-benefício.") +
      t(["Excedente", "Área"], [["Consumidor", "Entre a demanda e o preço"], ["Produtor", "Entre o preço e a oferta"], ["Total", "Máximo no equilíbrio competitivo"]]) + ex("demanda P = 100 − Q; oferta P = 20 + Q. Q = 40; P = 60. Consumidor: 40 × 40/2 = 800; produtor: 800; total 1.600.") +
      p("<b>Imposto de 20</b>: Q cai para 30; arrecada 600; peso morto = 20 × 10/2 = <b>100</b>.") +
      p("<b>Segundo melhor</b> (second best): se uma falha não pode ser corrigida, corrigir só as outras <b>pode piorar</b>.") + p("<b>Impossibilidade de Arrow</b>: nenhuma votação transforma preferências individuais em ordem social atendendo a todos os critérios razoáveis.")]],
    pontos: [
      ["par", "O que é ótimo de Pareto?", "Ninguém melhora sem piorar alguém.", "Após a troca."],
      ["jus", "Eficiente é justo?", "Não.", "Um com tudo."],
      ["wal", "Lei de Walras?", "N − 1 em equilíbrio, o último também.", "Soma zero."],
      ["edg", "Curva de contrato?", "Pontos de tangência, eficientes.", "Caixa de Edgeworth."],
      ["prim", "Primeiro teorema?", "Equilíbrio competitivo é eficiente.", "Sem falhas."],
      ["seg", "Segundo teorema?", "Redistribui o início e o mercado chega lá.", "Separa justiça e eficiência."],
      ["kal", "Kaldor-Hicks?", "Compensação possível, não paga.", "Custo-benefício."],
      ["exc", "Excedente total?", "Consumidor + produtor.", "1.600."],
      ["pm", "Peso morto do imposto?", "Trocas perdidas: imposto × queda ÷ 2.", "100."],
      ["2nd", "Segundo melhor?", "Corrigir só parte pode piorar.", "Falhas ligadas."]
    ],
    mapa: ["Eficiência", [["Pareto", [["Sem melhora grátis"], ["Não é justiça"]]], ["Edgeworth", [["Tangência"], ["Curva de contrato"]]], ["Teoremas", [["1º: mercado é eficiente"], ["2º: redistribui antes"]]], ["Excedente", [["Consumidor"], ["Produtor"], ["Peso morto"]]]]],
    itens: [
      ["E", "jus", "Uma alocação eficiente no sentido de Pareto é necessariamente equitativa.", "1) Pareto não olha <b>divisão</b>. 2) Um com tudo: tirar dele o piora. 3) Justiça é outro critério.", "99 para um e 1 para outro.", "“Ótimo” soa como o melhor para todos.", "Bolo sem sobras, mas mal dividido.", "Pareto não é justiça."],
      ["C", "prim", "Na ausência de falhas de mercado, o equilíbrio competitivo é eficiente no sentido de Pareto.", "1) Primeiro teorema. 2) Todos veem os mesmos preços, e as taxas se igualam. 3) Monopólio quebra.", "Feira com muitos vendedores.", "Esquecer a condição.", "Trocas até ninguém querer mais trocar.", "Competiu, eficiente."],
      ["C", "wal", "Em uma economia com três mercados, se dois estão em equilíbrio, o terceiro também está.", "1) Lei de Walras. 2) A soma dos excessos é zero. 3) Basta resolver n − 1.", "Pão, leite e trabalho.", "Achar que cada um é independente.", "Vasos ligados: a água se nivela.", "Falta um? Já está."],
      ["C", "pm", "Com demanda P = 100 − Q e oferta P = 20 + Q, um imposto de 20 por unidade gera peso morto de 100.", "1) Sem imposto: Q = 40. 2) Com: 100 − Q = 20 + Q + 20, Q = 30. 3) 20 × 10/2 = 100.", "Arrecadação: 20 × 30 = 600.", "Usar a arrecadação como perda.", "Negócios que deixaram de acontecer.", "Triângulo."],
      ["E", "kal", "Pelo critério de Kaldor-Hicks, a mudança só é aprovada se os perdedores forem efetivamente indenizados.", "1) Basta <b>poder</b> indenizar. 2) Pagando de fato e ninguém perdendo: Pareto. 3) É menos exigente.", "Obra gera 100 e prejudica 60.", "Trocar possível por efetivo.", "Dá para pagar x pagou.", "Kaldor: potencial."],
      ["C", "edg", "Na caixa de Edgeworth, a curva de contrato reúne as alocações em que as taxas marginais de substituição dos dois consumidores são iguais.", "1) Tangência. 2) Sem ganho mútuo sobrando. 3) O preço competitivo leva a um ponto dela.", "2 por 1 para ambos.", "Confundir com a dotação inicial.", "Fim da negociação.", "Tangenciou, contratou."]
    ]
  });
})();
