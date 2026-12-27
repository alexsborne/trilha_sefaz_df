/* Semana de 3/3/2027, parte 1. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut11", id, o); };

  n("CEP.sa", {
    secoes: [["Sociedade anônima (Lei 6.404/1976)",
      p("<b>S/A</b>: capital em <b>ações</b>; cada acionista responde só pelo <b>preço de emissão</b> das que subscreveu. Sempre <b>empresária</b>. Nome: denominação com “S.A.” ou “Companhia” (esta não vai no fim).") +
      t(["", "Aberta", "Fechada"], [["Valores na bolsa", "Sim, com registro na CVM", "Não"], ["Conselho de administração", "<b>Obrigatório</b>", "Facultativo, salvo capital autorizado ou economia mista"], ["Convocar assembleia", "<b>21 dias</b>", "<b>8 dias</b>"]]) +
      p("<b>Constituir</b>: subscrição de todo o capital por <b>2 ou mais</b> pessoas; <b>10%</b> em dinheiro na entrada (banco: 50%); depósito em banco. Subsidiária integral pode ter <b>um</b> acionista, <b>sociedade brasileira</b>.") +
      t(["Ação", "Direito"], [["<b>Ordinária</b>", "Comum, com <b>voto</b>"], ["<b>Preferencial</b>", "Prioridade em dividendo ou reembolso; voto pode faltar. Sem voto ou com restrição: até <b>50%</b> do total. Adquire voto se não recebe dividendo por até <b>3 exercícios</b> seguidos"], ["De fruição", "No lugar de amortizada"], ["<b>Golden share</b>", "Do ente que privatizou: poder especial, como <b>veto</b>"], ["Voto <b>plural</b>", "Ordinária com até <b>10 votos</b>, por 7 anos, prorrogável; vedado em estatal"]]) +
      t(["Outro título", "O que é"], [["<b>Debênture</b>", "<b>Empréstimo</b> à empresa: credor"], ["Bônus de subscrição", "Direito de comprar ações novas"], ["<b>Partes beneficiárias</b>", "Participação de até 10% do lucro; aberta <b>não</b> pode emitir"], ["Commercial paper", "Dívida de curto prazo"]]) +
      t(["Órgão", "Regra"], [["<b>Assembleia geral</b>", "Ordinária: nos <b>4 primeiros meses</b> após o exercício; contas, lucro, eleição. Extraordinária: o resto, como reformar o estatuto (instala com <b>2/3</b>)"], ["<b>Conselho de administração</b>", "Mínimo <b>3</b>; até 3 anos; orienta e elege diretores"], ["<b>Diretoria</b>", "Mínimo <b>1</b>, pessoa natural; representa"], ["<b>Conselho fiscal</b>", "Existir é obrigatório; <b>funcionar</b>, facultativo; 3 a 5"]]) + dica("só a <b>diretoria representa</b> a companhia; conselho delibera em grupo.") +
      t(["Direitos essenciais", "Não é essencial"], [["Lucro, acervo, fiscalizar, preferência, retirada", "O <b>voto</b>"]]) +
      p("<b>Controlador</b>: tem maioria permanente dos votos <b>e</b> usa o poder. Responde por <b>abuso</b>.") +
      p("<b>Administrador</b>: não responde por ato regular; responde por culpa ou dolo, ou se viola lei e estatuto. Deveres: diligência, lealdade, sigilo, informar.") + ex("comprar ação antes de anunciar fusão: informação privilegiada, viola lealdade.") +
      p("<b>Dividendo obrigatório</b>: o do estatuto; se ele cala, <b>metade</b> do lucro ajustado; se passa a fixar depois, no mínimo <b>25%</b>. <b>Reserva legal</b>: 5% do lucro até <b>20%</b> do capital.") + ex("lucro 1.000: reserva 50; ajustado 950; estatuto calado: 475.") + p("Capital pode ter ações <b>com ou sem</b> valor nominal; não se emite <b>abaixo</b> do nominal; o excesso é <b>ágio</b>, reserva de capital.") + p("Desde a Lei 15.177/2025, conselhos de <b>estatais</b> reservam vagas a mulheres, de forma gradual até <b>30%</b>.")]],
    pontos: [
      ["resp", "Como responde o acionista?", "Pelo preço de emissão das suas ações.", "Não cobre a parte dos outros."],
      ["ord", "Ordinária e preferencial?", "Voto; vantagem econômica.", "Até 50% sem voto."],
      ["deb", "Debenturista é sócio?", "Não, é credor.", "Empresta."],
      ["ago", "Quando é a assembleia ordinária?", "4 primeiros meses após o exercício.", "Até 30/4."],
      ["cad", "Quando o conselho de administração é obrigatório?", "Aberta, capital autorizado, economia mista.", "Mínimo 3."],
      ["dir", "Quem representa a companhia?", "A diretoria.", "Mínimo 1."],
      ["cf", "Conselho fiscal é obrigatório?", "Existir sim; funcionar, conforme estatuto ou pedido.", "3 a 5."],
      ["voto", "Voto é direito essencial?", "Não.", "Preferencial sem voto."],
      ["div", "Dividendo com estatuto calado?", "50% do lucro ajustado.", "475."],
      ["ctr", "Quem é o controlador?", "Tem os votos e usa o poder.", "Os dois requisitos."]
    ],
    mapa: ["S/A", [["Ações", [["Ordinária: voto"], ["Preferencial: prioridade"], ["Golden share"]]], ["Títulos", [["Debênture: credor"], ["Bônus"]]], ["Órgãos", [["Assembleia"], ["Conselho"], ["Diretoria"], ["Fiscal"]]], ["Lucro", [["Reserva: 5%"], ["Calado: 50%"]]]]],
    itens: [
      ["C", "resp", "O acionista que integralizou suas ações não responde pela parte que outro acionista deixou de pagar.", "1) S/A: só o preço de <b>suas</b> ações. 2) Na limitada, há solidariedade. 3) É a grande diferença.", "Pagou 10 mil: nada mais deve.", "Levar a regra da limitada.", "Cada um paga o próprio ingresso.", "S/A: cada um no seu."],
      ["E", "voto", "O direito de voto é essencial e não pode ser retirado de nenhum acionista.", "1) Fora do art. 109. 2) Preferenciais podem não votar. 3) Essenciais: lucro, acervo, fiscalizar, preferência, retirada.", "Preferencial na bolsa.", "Parece o direito mais importante.", "Convidado come, mas nem sempre decide o cardápio.", "Lucro sim, voto talvez."],
      ["C", "cf", "Toda companhia tem conselho fiscal, mas seu funcionamento pode não ser permanente.", "1) Art. 161. 2) O estatuto escolhe. 3) Acionistas podem pedir a instalação.", "Instalado só em ano de crise.", "Confundir existir e funcionar.", "Extintor na parede.", "Existe sempre, funciona quando chamado."],
      ["E", "deb", "A debênture confere a seu titular a condição de sócio, com direito a dividendos.", "1) É <b>dívida</b>. 2) Recebe juros. 3) Pode ser <b>conversível</b> em ação: só então vira sócio.", "Empresta 1.000 por 5 anos.", "É negociada como a ação.", "Banco não é dono da casa.", "Debênture, débito."],
      ["C", "div", "Se o estatuto for omisso, o dividendo obrigatório corresponde à metade do lucro líquido ajustado.", "1) Art. 202, I. 2) Os 25% são o piso se o estatuto <b>passar</b> a fixar. 3) Ajusta tirando a reserva legal.", "950 × 50% = 475.", "Marcar 25%.", "Quem cala paga mais.", "Omisso: meio."],
      ["E", "dir", "A representação da companhia cabe aos membros do conselho de administração.", "1) Privativa dos <b>diretores</b>. 2) O conselho é órgão <b>colegiado</b>. 3) Conselheiro sozinho não assina.", "Diretor assina contrato.", "Conselho parece superior.", "Conselho decide; diretor fala.", "Assina a diretoria."]
    ]
  });

  n("DF.orc", {
    secoes: [["Classificações orçamentárias da despesa",
      p("Um mesmo gasto é visto por <b>várias perguntas</b>.") +
      t(["Classificação", "Pergunta", "Exemplo"], [["<b>Institucional</b>", "<b>Quem</b> gasta?", "Órgão: Secretaria de Educação; unidade orçamentária"], ["<b>Funcional</b>", "Em que <b>área</b>?", "Função 12, Educação; subfunção Ensino Fundamental"], ["<b>Programática</b>", "<b>Para quê</b>?", "Programa → ação"], ["<b>Natureza</b>", "<b>O que</b> compra e que <b>efeito</b> tem?", "Investimento, obras"], ["<b>Fonte</b>", "Com que <b>dinheiro</b>?", "Imposto, convênio"]]) +
      p("<b>Institucional</b>: órgão pode ser fictício, como “Encargos Gerais”.") +
      p("<b>Funcional</b> (Portaria 42/1999): <b>28 funções</b>; vale para <b>todos</b> os entes. A subfunção pode combinar com função <b>diferente</b>: <b>matricial</b>.") + ex("função Educação + subfunção Tecnologia da Informação. Dívida e indenização: função <b>28, Encargos Especiais</b>.") +
      t(["Ação", "Tempo", "Gera produto?", "Exemplo"], [["<b>Projeto</b>", "Limitado", "Expande ou aperfeiçoa", "Construir escola"], ["<b>Atividade</b>", "Contínuo", "Mantém", "Merenda"], ["<b>Operação especial</b>", "", "<b>Não</b> gera produto nem contraprestação direta", "Juros, precatório"]]) + dica("a estrutura <b>programática</b> é de cada ente; a <b>funcional</b> é nacional.") +
      p("<b>Natureza</b>: código <b>C.G.MM.EE.DD</b>.") +
      t(["Nível", "Valores"], [["<b>C</b>ategoria econômica", "3 corrente; 4 capital"], ["<b>G</b>rupo", "1 <b>pessoal</b>; 2 <b>juros</b>; 3 <b>outras correntes</b>; 4 <b>investimentos</b>; 5 <b>inversões</b>; 6 <b>amortização</b>"], ["<b>MM</b>odalidade", "Quem aplica: 90 direta; 91 entre órgãos do mesmo orçamento; 40 municípios; 50 entidade sem fins lucrativos"], ["<b>EE</b>lemento", "Objeto: 11 vencimentos; 30 material de consumo; 39 serviços de empresa; 51 obras; 52 permanente"], ["<b>D</b>esdobramento", "Facultativo"]]) + ex("4.4.90.51: capital, investimento, direto, obras. 3.3.90.30: remédio do hospital.") +
      t(["Não confunda", ""], [["<b>Investimento</b>", "Obra, equipamento novo; <b>aumenta</b> o produto do país"], ["<b>Inversão financeira</b>", "Imóvel ou bem <b>já em uso</b>; ações de empresa existente"], ["Juros x amortização", "Corrente x capital"]]) +
      t(["Classificação da Lei 4.320", ""], [["Correntes", "Custeio; transferências correntes"], ["Capital", "Investimentos; inversões; transferências de capital"]]) +
      p("<b>Efeito no patrimônio</b>: <b>efetiva</b> diminui (salário); <b>não efetiva</b> troca (compra de carro). Em regra corrente é efetiva; exceção: comprar <b>material para estoque</b>. Capital é não efetiva; exceção: <b>transferência</b> de capital.") +
      p("<b>Fonte</b>: liga receita e despesa e mostra dinheiro <b>vinculado</b>. A LOA pode discriminar a despesa só até a <b>modalidade</b>; o elemento aparece na execução.") + p("<b>Material permanente</b>: dura mais de <b>2 anos</b>; o resto, consumo, salvo critérios como fragilidade.")]],
    pontos: [
      ["inst", "Institucional responde o quê?", "Quem gasta.", "Secretaria."],
      ["func", "Funcional?", "Área; 28 funções nacionais.", "Educação."],
      ["mat", "O que é matricialidade?", "Subfunção com função diferente.", "Educação + tecnologia."],
      ["aca", "Projeto, atividade, operação especial?", "Limitado; contínuo; sem produto.", "Escola, merenda, juros."],
      ["nat", "Ordem da natureza?", "Categoria, grupo, modalidade, elemento.", "4.4.90.51."],
      ["gru", "Os seis grupos?", "Pessoal, juros, outras; investimentos, inversões, amortização.", "1 a 6."],
      ["inv", "Investimento e inversão?", "Novo; já em uso.", "Prédio construído x comprado."],
      ["efe", "Despesa não efetiva?", "Troca, não reduz patrimônio.", "Compra de veículo."],
      ["fon", "Para que a fonte?", "Ligar receita e despesa.", "Vinculação."]
    ],
    mapa: ["Despesa", [["Perguntas", [["Quem: institucional"], ["Área: funcional"], ["Para quê: programa"], ["O quê: natureza"]]], ["Ações", [["Projeto"], ["Atividade"], ["Operação especial"]]], ["Natureza", [["Categoria"], ["Grupo"], ["Modalidade"], ["Elemento"]]], ["Cuidado", [["Imóvel usado: inversão"], ["Juros: corrente"]]]]],
    itens: [
      ["C", "aca", "O pagamento de juros da dívida é classificado como operação especial.", "1) Não gera produto. 2) Função 28. 3) Não é projeto nem atividade.", "Precatório também.", "Por ser contínuo, marcar atividade.", "Pagar o passado não constrói nada.", "Sem produto: especial."],
      ["E", "inv", "A aquisição de prédio já construído e em utilização é classificada como investimento.", "1) Já em uso: <b>inversão financeira</b>. 2) Não cria riqueza nova no país. 3) Construir: investimento.", "Comprar sede usada: grupo 5.", "No dia a dia, imóvel é investimento.", "Trocar de dono não cria casa.", "Usado, inversão."],
      ["C", "mat", "A subfunção pode ser combinada com função diferente daquela a que está vinculada.", "1) Portaria 42/1999. 2) É a matricialidade. 3) Exceção: função 28 só com as suas.", "Função Saúde, subfunção Formação de Recursos Humanos.", "Achar que uma está presa à outra.", "Camisa de um conjunto com calça de outro.", "Sub é livre."],
      ["E", "func", "A classificação funcional varia conforme o ente, que pode criar suas próprias funções.", "1) É <b>nacional</b> e padronizada. 2) Serve para consolidar. 3) A <b>programática</b> é própria.", "Educação é 12 em todo o país.", "Trocar funcional e programática.", "CEP igual para todos; apelido, cada um escolhe.", "Função única, programa próprio."],
      ["C", "nat", "No código 4.4.90.51, o segundo dígito identifica o grupo de natureza da despesa.", "1) Categoria 4. 2) <b>Grupo 4</b>: investimentos. 3) 90 direta. 4) 51 obras.", "3.1.90.11: folha.", "Chamar de categoria.", "Endereço do geral ao detalhe.", "Ca-Gru-Mo-El."],
      ["C", "efe", "A compra à vista de um veículo é despesa orçamentária não efetiva, pois não altera o patrimônio líquido.", "1) Sai dinheiro, entra carro. 2) Troca. 3) A depreciação reduz depois.", "Salário: efetiva.", "Achar que todo gasto empobrece.", "Trocar nota por moeda.", "Trocou, não perdeu."]
    ]
  });

  n("CPU.estr", {
    secoes: [["Estágios da receita e dívida ativa",
      t(["Estágio da receita", "O que é", "Exemplo"], [["<b>Previsão</b>", "Estimar na LOA", "IPTU: 100 milhões"], ["<b>Lançamento</b>", "Identificar devedor e valor", "Carnê"], ["<b>Arrecadação</b>", "Contribuinte paga ao <b>banco</b>", "Pagou em 10/3"], ["<b>Recolhimento</b>", "Banco entrega ao <b>Tesouro</b>", "12/3"]]) + dica("<b>PLAR</b>. A receita orçamentária pertence ao exercício em que é <b>arrecadada</b>, não recolhida. Previsão é planejamento; os outros, execução. Nem toda receita é lançada: doação, aluguel.") +
      ex("pago em 30/12/2026, entra no Tesouro em 4/1/2027: receita de <b>2026</b>.") +
      p("<b>Recolhimento</b> segue a <b>unidade de tesouraria</b>: sem caixas especiais.") +
      t(["Estágio da despesa", "O que é"], [["Fixação", "Na LOA"], ["<b>Empenho</b>", "Reserva; <b>antes</b> do gasto"], ["<b>Liquidação</b>", "Confere a entrega e o direito do credor"], ["<b>Pagamento</b>", "Ordem e entrega do dinheiro"]])],
      ["Dívida ativa",
      p("<b>Dívida ativa</b>: créditos <b>a favor</b> do ente, vencidos e não pagos, inscritos após apurar liquidez e certeza. É <b>ativo</b>, não dívida do governo.") +
      t(["Tipo", "Exemplo"], [["<b>Tributária</b>", "IPTU, com juros e multa"], ["<b>Não tributária</b>", "Multa de trânsito, aluguel, ressarcimento, multa do Tribunal de Contas"]]) +
      p("<b>Inscrição</b>: ato da Procuradoria, controla a <b>legalidade</b>. Gera a <b>certidão (CDA)</b>, título executivo, com presunção <b>relativa</b> de certeza e liquidez. Pode ser <b>protestada</b>.") +
      t(["Evento contábil", "Efeito no patrimônio"], [["Inscrever", "Troca: crédito a receber por <b>dívida ativa</b>; no conjunto, não muda"], ["Se passa de um órgão a outro", "Um baixa, o outro reconhece"], ["Atualizar e juros", "Aumenta"], ["<b>Ajuste para perdas</b>", "Reduz: conta redutora"], ["<b>Receber</b>", "Troca por caixa; no orçamento é <b>receita</b> do ano em que entra"], ["Cancelar, perdoar", "Reduz"]]) + ex("dívida 100, perda esperada 60: ativo líquido 40. Recebeu 30: caixa +30, dívida −30, receita orçamentária 30.") +
      p("A receita da dívida ativa segue a natureza do tributo original; o último dígito, <b>tipo</b>, separa: 1 principal; 2 multas e juros; <b>3 dívida ativa</b>; 4 multas e juros dela.") +
      p("A <b>LC 208/2024</b> permite <b>ceder</b> créditos inscritos ou não a investidores, sem operação de crédito; a Administração segue cobrando. Também incluiu o <b>protesto</b> como causa que interrompe a prescrição.") +
      p("Curto e longo prazo: conforme a expectativa de receber. A dívida ativa não tributária usa a mesma cobrança (Lei 6.830/1980); nela, a inscrição suspende a prescrição por <b>180 dias</b>, o que <b>não</b> vale para a tributária.")]],
    pontos: [
      ["est", "Estágios da receita?", "Previsão, lançamento, arrecadação, recolhimento.", "PLAR."],
      ["arr", "Arrecadar e recolher?", "Pagar ao banco; banco ao Tesouro.", "30/12 x 4/1."],
      ["ano", "De que exercício é a receita?", "Do ano da arrecadação.", "2026."],
      ["def", "Dívida ativa é passivo?", "Não, é ativo.", "Governo é credor."],
      ["tip", "Tributária e não tributária?", "IPTU; multa de trânsito.", "Os dois tipos."],
      ["cda", "Presunção da CDA?", "Relativa.", "Devedor prova."],
      ["ins", "Inscrever muda o patrimônio?", "No conjunto, não: troca.", "Já era crédito."],
      ["rec", "Receber dívida ativa?", "Receita orçamentária do ano; troca no patrimônio.", "30."],
      ["ces", "O que permite a LC 208/2024?", "Ceder créditos ao mercado.", "Não é operação de crédito."]
    ],
    mapa: ["Receita e dívida ativa", [["Estágios", [["Previsão"], ["Lançamento"], ["Arrecadação: ano"], ["Recolhimento"]]], ["Dívida ativa", [["É ativo"], ["Tributária ou não"], ["CDA"]]], ["Contábil", [["Inscrever: troca"], ["Perdas: reduz"], ["Receber: receita"]]]]],
    itens: [
      ["E", "ano", "Tributo pago ao banco em 30/12/2026 e entregue ao Tesouro em 4/1/2027 é receita orçamentária de 2027.", "1) Vale a <b>arrecadação</b>. 2) 30/12: 2026. 3) Recolhimento é só o repasse.", "O banco é a mão do Tesouro.", "Olhar quando o Tesouro recebe.", "Pagou no caixa do mercado, está pago.", "Arrecadou, contou."],
      ["E", "def", "A dívida ativa representa obrigações do ente com terceiros e figura no passivo.", "1) É o que <b>devem</b> ao governo. 2) Ativo. 3) O contrário é a dívida <b>pública</b>.", "IPTU atrasado.", "A palavra dívida.", "O fiado que o dono da padaria tem a receber.", "Ativa: ativo."],
      ["C", "tip", "Multa de trânsito não paga pode ser inscrita como dívida ativa não tributária.", "1) Não é tributo, é sanção. 2) Mesma execução fiscal. 3) Multa <b>tributária</b> vai na tributária.", "R$ 293 vencida.", "Achar que só tributo se inscreve.", "Gaveta com duas divisórias.", "Sem tributo, não tributária."],
      ["C", "rec", "O recebimento de dívida ativa gera receita orçamentária e, no patrimônio, permuta entre ativos.", "1) Caixa sobe, crédito cai. 2) Orçamento: arrecadou. 3) A variação ocorreu antes, no lançamento.", "30 de caixa por 30 de crédito.", "Contar ganho duas vezes.", "Amigo paga o empréstimo: você não ficou mais rico.", "Entra no orçamento, troca no patrimônio."],
      ["C", "cda", "A certidão de dívida ativa goza de presunção relativa de certeza e liquidez.", "1) Devedor pode provar o contrário. 2) CTN, art. 204. 3) A certidão nasce da inscrição.", "Prova que já pagou.", "Trocar por absoluta.", "Placar vale até o vídeo mostrar erro.", "Relativa: aceita prova."],
      ["C", "est", "Há receitas que não passam pelo estágio do lançamento.", "1) Doação, serviço. 2) A Lei 4.320 manda lançar impostos e rendas com vencimento certo. 3) Toda receita arrecadada é recolhida.", "Venda de publicações.", "Decorar 4 estágios e exigir todos.", "Nem todo prato vai ao forno.", "Doação não se lança."]
    ]
  });

  n("TI.cont", {
    secoes: [["Continuidade de negócio",
      p("<b>Gestão de continuidade</b>: manter o essencial <b>funcionando</b> num desastre e voltar ao normal. Norma: <b>ISO 22301</b>.") +
      t(["Conceito", "Pergunta", "Exemplo"], [["<b>BIA</b> (análise de impacto)", "O que para e quanto custa?", "Emissão de nota: 1 h já é grave"], ["<b>RTO</b>", "Em quanto <b>tempo</b> volta?", "4 horas"], ["<b>RPO</b>", "Quanto <b>dado</b> aceito perder?", "15 minutos"], ["<b>MTPD</b>", "Máximo tolerável parado", "8 horas; RTO deve ser menor"], ["MBCO", "Nível mínimo de serviço", "50%"]]) + dica("RTO olha <b>para a frente</b> (tempo); RPO olha <b>para trás</b> (ponto do último backup).") + ex("backup às 12 h, queda às 15 h: perdeu 3 h. Se RPO era 1 h, falhou. Voltou às 18 h: RTO 3 h.") +
      t(["Plano", "Foco"], [["<b>Continuidade (PCN)</b>", "O negócio inteiro"], ["<b>Recuperação de desastre (PRD)</b>", "A tecnologia"], ["<b>Resposta a incidente</b>", "Conter o evento"], ["<b>Administração de crise</b>", "Quem decide e fala"]]) +
      t(["Site alternativo", "Pronto?", "Custo"], [["<b>Hot</b>", "Equipado e com dados; minutos", "Alto"], ["<b>Warm</b>", "Parte pronta; horas ou dias", "Médio"], ["<b>Cold</b>", "Só espaço, luz e rede; semanas", "Baixo"]]) +
      t(["Backup", "Copia", "Restaurar (quarta, com completo no domingo)"], [["<b>Completo</b>", "Tudo", "Só ele"], ["<b>Incremental</b>", "Desde o <b>último backup de qualquer tipo</b>", "Completo + <b>todos</b>: seg, ter, qua"], ["<b>Diferencial</b>", "Desde o <b>último completo</b>", "Completo + <b>último</b>: qua"]]) + dica("incremental: grava rápido, restaura devagar. Diferencial: o contrário.") +
      p("<b>Regra 3-2-1</b>: 3 cópias, 2 mídias, 1 fora do local. Contra sequestro de dados, uma cópia <b>desconectada ou imutável</b>. <b>Testar</b> a restauração.") +
      t(["Teste", "Do leve ao pesado"], [["Leitura", "Revisar o papel"], ["Mesa", "Discutir cenário"], ["Simulação", "Ensaiar"], ["Paralelo", "Liga o reserva, sem parar o principal"], ["Interrupção total", "Desliga o principal: mais realista e arriscado"]]) +
      t(["Disponibilidade", "Parada por ano"], [["99%", "3,65 dias"], ["99,9%", "8,76 horas"], ["99,99%", "Cerca de 53 minutos"]]) +
      p("<b>Redundância</b>: espelhar, agrupar servidores (<b>cluster</b>), duas energias. <b>MTBF</b>: tempo médio entre falhas; <b>MTTR</b>: para reparar. Disponibilidade = MTBF/(MTBF + MTTR).") + ex("99 h funcionando e 1 h de reparo: 99%.")]],
    pontos: [
      ["bia", "O que faz a BIA?", "Mede impacto e define prioridades.", "Nota: grave em 1 h."],
      ["rto", "RTO?", "Tempo para voltar.", "4 horas."],
      ["rpo", "RPO?", "Perda de dados aceita, em tempo.", "Último backup."],
      ["mtp", "RTO e MTPD?", "RTO deve ser menor.", "4 h x 8 h."],
      ["sit", "Hot, warm, cold?", "Pronto; parcial; vazio.", "Custo cai junto."],
      ["inc", "Incremental?", "Desde o último backup qualquer.", "Restaura com todos."],
      ["dif", "Diferencial?", "Desde o último completo.", "Completo + último."],
      ["321", "Regra 3-2-1?", "3 cópias, 2 mídias, 1 fora.", "E teste."],
      ["dis", "Conta da disponibilidade?", "MTBF/(MTBF + MTTR).", "99%."]
    ],
    mapa: ["Continuidade", [["Análise", [["BIA"], ["RTO: tempo"], ["RPO: dados"]]], ["Lugar", [["Hot"], ["Warm"], ["Cold"]]], ["Backup", [["Completo"], ["Incremental: todos"], ["Diferencial: último"]]], ["Provar", [["Testes"], ["3-2-1"]]]]],
    itens: [
      ["E", "rpo", "O RPO define o tempo máximo para o serviço ser restabelecido após a interrupção.", "1) Esse é o <b>RTO</b>. 2) RPO: quanto <b>dado</b> se perde. 3) RPO de 1 h pede backup a cada hora ou menos.", "RPO zero: cópia simultânea.", "Siglas gêmeas.", "Quando volta a luz x o que não foi salvo.", "T de tempo, P de ponto."],
      ["C", "inc", "Para restaurar dados com backup incremental, são necessários o último completo e todos os incrementais seguintes.", "1) Cada um tem só o que mudou. 2) Faltou um, quebra. 3) Diferencial: completo + último.", "Domingo + seg + ter + qua.", "Trocar os dois tipos.", "Novela: precisa de todos os capítulos.", "Incremental, inteira a fila."],
      ["C", "mtp", "O tempo objetivado de recuperação deve ser inferior ao período máximo tolerável de interrupção.", "1) Senão o dano já é inaceitável. 2) A folga cobre imprevistos. 3) BIA fornece os dois.", "Volta em 4 h, aguenta 8.", "Aceitar igual ou maior.", "Chegue antes de fechar a loja.", "RTO menor que o limite."],
      ["E", "sit", "O cold site tem equipamentos ligados e dados atualizados, pronto para assumir em minutos.", "1) Isso é <b>hot</b>. 2) Cold: só a infraestrutura básica. 3) Leva dias ou semanas.", "Sala vazia com energia.", "Frio parece datacenter refrigerado.", "Casa vazia x casa mobiliada.", "Quente está pronto."],
      ["C", "dis", "Um sistema com tempo médio entre falhas de 99 horas e reparo médio de 1 hora tem disponibilidade de 99%.", "1) 99/(99 + 1). 2) 0,99. 3) Reparar mais rápido melhora sem reduzir falhas.", "Reparo em 0,5 h: 99,5%.", "Dividir 1 por 99.", "Loja aberta 99 de 100 horas.", "Funciona ÷ total."],
      ["C", "bia", "A análise de impacto nos negócios identifica atividades críticas e subsidia a definição dos tempos de recuperação.", "1) Vem antes da estratégia. 2) Mede efeito no tempo. 3) A análise de <b>risco</b> vê causas e chances.", "Atendimento aguenta 2 dias; nota, 1 hora.", "Confundir com análise de risco.", "O que salvar primeiro num incêndio.", "Impacto antes do plano."]
    ]
  });

  n("CC.alav", {
    secoes: [["Alavancagem, margem de segurança e markup",
      p("<b>Alavancagem operacional</b>: por causa do custo <b>fixo</b>, uma pequena mudança na venda provoca mudança <b>maior</b> no lucro.") +
      p("<b>Grau (GAO)</b> = variação % do lucro ÷ variação % das vendas = <b>margem de contribuição total ÷ lucro operacional</b>.") +
      ex("vende 1.000 a R$ 50; variável R$ 30; fixo R$ 15.000. Margem: 20.000. Lucro: 5.000. GAO = <b>4</b>. Vendas +10%: lucro +<b>40%</b>: 22.000 − 15.000 = 7.000.") +
      t(["Situação", "GAO"], [["Perto do ponto de equilíbrio", "Muito alto"], ["Longe, para cima", "Cai, tende a 1"], ["Sem custo fixo", "Igual a 1"], ["Mais custo fixo", "Maior: mais ganho <b>e</b> mais risco"]]) + dica("a alavanca vale para os dois lados: venda −10%, lucro −40%.") +
      p("<b>Margem de segurança</b>: quanto as vendas podem cair até o equilíbrio.") + ex("equilíbrio: 15.000/20 = 750. Vende 1.000: margem de 250, ou <b>25%</b>. Veja: 1/GAO = 1/4 = 25%.") +
      t(["Alavancagem", "Causa", "Conta"], [["<b>Operacional</b>", "Custo fixo", "Margem ÷ lucro antes de juros"], ["<b>Financeira</b>", "<b>Dívida</b>", "Lucro antes de juros ÷ lucro depois deles"], ["<b>Total</b>", "As duas", "Multiplica"]]) + ex("lucro antes de juros 5.000, juros 1.000: 5.000/4.000 = 1,25. Total: 4 × 1,25 = <b>5</b>.") + p("Dívida ajuda o dono quando o retorno do negócio <b>supera</b> o custo dela.")],
      ["Markup e formação de preço",
      p("<b>Markup</b>: índice que, aplicado ao <b>custo</b>, dá o preço que cobre tributos, despesas e lucro medidos sobre a <b>venda</b>.") +
      t(["Passo", "Exemplo: ICMS 18%, comissão 5%, despesas 7%, lucro 10%"], [["Soma", "40%"], ["<b>Divisor</b>", "1 − 0,40 = <b>0,60</b>"], ["<b>Multiplicador</b>", "1 ÷ 0,60 = <b>1,6667</b>"], ["Custo de 90", "90 ÷ 0,60 = <b>150</b>"]]) + ex("prova: 150 × 40% = 60; 150 − 60 = 90. Fechou.") +
      dica("somar 40% ao custo daria 126, e o lucro sumiria: os percentuais são sobre o <b>preço</b>.") +
      t(["Preço por", "Base"], [["Custo", "Markup"], ["Mercado", "Concorrência"], ["<b>Custo-alvo</b>", "Preço de mercado − lucro desejado = custo máximo"], ["Decisão especial", "Aceita se cobre o <b>variável</b> e há capacidade ociosa"]]) + ex("mercado paga 100, lucro desejado 15: custo-alvo 85.")]],
    pontos: [
      ["def", "O que causa a alavancagem operacional?", "Custos fixos.", "Venda +10%, lucro +40%."],
      ["gao", "Fórmula do GAO?", "Margem de contribuição ÷ lucro operacional.", "20/5 = 4."],
      ["per", "GAO perto do equilíbrio?", "Muito alto.", "Lucro quase zero."],
      ["seg", "Margem de segurança e GAO?", "Uma é o inverso da outra.", "25% e 4."],
      ["fin", "Alavancagem financeira?", "Efeito da dívida.", "1,25."],
      ["tot", "Alavancagem total?", "Operacional × financeira.", "5."],
      ["mkp", "Markup divisor?", "1 − soma dos percentuais sobre a venda.", "0,60."],
      ["mul", "Markup multiplicador?", "1 ÷ divisor.", "1,6667."],
      ["alv", "O que é custo-alvo?", "Preço de mercado menos lucro.", "85."]
    ],
    mapa: ["Alavancagem e preço", [["Operacional", [["Custo fixo"], ["Margem ÷ lucro"], ["Vale para baixo"]]], ["Financeira", [["Juros"]]], ["Segurança", [["1 ÷ GAO"]]], ["Markup", [["1 − soma"], ["Custo ÷ divisor"]]]]],
    itens: [
      ["C", "gao", "Uma empresa com margem de contribuição de R$ 20.000 e lucro operacional de R$ 5.000 tem lucro 40% maior se as vendas crescerem 10%.", "1) GAO = 4. 2) 4 × 10% = 40%. 3) Prova: 22.000 − 15.000 = 7.000.", "Queda de 10%: lucro 3.000.", "Achar que o lucro sobe 10%.", "Alavanca: força pequena, peso grande.", "GAO multiplica."],
      ["E", "per", "Quanto mais distante do ponto de equilíbrio, para cima, maior o grau de alavancagem operacional.", "1) O lucro cresce e o GAO <b>cai</b>. 2) Perto do equilíbrio é enorme. 3) Tende a 1.", "Vendas 2.000: 40/25 = 1,6.", "Achar que crescer aumenta a alavanca.", "Primeiro passo da subida é o que mais muda.", "Longe, calma."],
      ["C", "mul", "Com percentuais sobre a venda que somam 40%, o markup divisor é 0,60, e um custo de R$ 90 leva ao preço de R$ 150.", "1) 1 − 0,40. 2) 90/0,60. 3) Confere: 150 − 60 = 90.", "Custo 60: preço 100.", "90 × 1,40 = 126.", "O custo é a fatia de 60% da pizza.", "Divida pelo que sobra."],
      ["C", "seg", "Se o grau de alavancagem operacional é 4, a margem de segurança operacional é de 25%.", "1) Inversos. 2) 1/4. 3) Vendas podem cair 25% até lucro zero.", "GAO 5: 20%.", "Achar relação direta.", "Mais inclinado, menos folga.", "Um sobre o outro."],
      ["E", "fin", "A alavancagem financeira decorre da existência de custos fixos de produção.", "1) Vem de <b>juros</b> da dívida. 2) Custo fixo: operacional. 3) As duas se multiplicam.", "Empresa sem dívida: grau 1.", "Trocar as causas.", "Alavanca da fábrica x do banco.", "Financeira, financiamento."],
      ["C", "alv", "No custo-alvo, parte-se do preço que o mercado aceita e subtrai-se o lucro desejado.", "1) O caminho é inverso ao markup. 2) 100 − 15 = 85. 3) O projeto precisa caber.", "Carro popular.", "Confundir com custo-padrão.", "Orçamento da festa antes do cardápio.", "Preço manda no custo."]
    ]
  });
})();
