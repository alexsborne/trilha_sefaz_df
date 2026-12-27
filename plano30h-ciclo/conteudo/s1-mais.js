/* Semana 1, segunda versão (27/12/2026): partes novas de teoria, com os pontos que ainda não estavam explicados.
   Regras conferidas em 27/12/2026: LC 236/2026 (CTN), EC 132/2023, LC 204/2023. */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, lei = H.lei;

  S.amplia("LT.ricms", {
    secoes: [["Momento do fato gerador, local da operação e autonomia dos estabelecimentos",
      p("<b>Momento do fato gerador</b> é o instante em que o imposto nasce. Ele decide qual lei e qual alíquota valem.") +
      t(["Situação", "O ICMS nasce", "Exemplo"], [
        ["Venda de mercadoria", "Na saída do estabelecimento do contribuinte", "O caminhão sai da loja dia 31/12 e chega dia 2/1: vale a alíquota de 31/12."],
        ["Bar e restaurante", "No fornecimento da refeição, com o serviço incluído", "Conta de R$ 100, com garçom e mesa: ICMS sobre o total. Não há ISS (Súmula 163 do STJ)."],
        ["Transporte entre estados ou municípios", "No início da prestação", "Frete de Brasília a Goiânia: nasce em Brasília."],
        ["Importação", "No desembaraço aduaneiro", "A mercadoria chega ao porto dia 5 e é liberada dia 20: nasce dia 20."],
        ["Venda interestadual a consumidor final", "Na saída (DIFAL)", "Loja de São Paulo envia um celular a Brasília."]]) +
      p("<b>Local da operação</b> diz a qual estado o imposto pertence. Em regra, é onde está o estabelecimento quando ocorre o fato gerador. Na importação, é o estado do <b>destinatário jurídico</b>, quem de fato comprou, mesmo que a carga entre por outro estado.") +
      ex("empresa de Brasília importa pelo porto de Santos para uso em sua loja: o ICMS é do DF, não de São Paulo.") +
      p("<b>Autonomia dos estabelecimentos</b>: cada loja, depósito ou filial tem inscrição, notas e escrituração próprias. Isso serve para controlar. Não transforma remessa entre lojas do mesmo dono em venda.") +
      p("<b>Transferência entre lojas do mesmo dono (LC 204/2023)</b>: não há ICMS e o crédito não se perde. Entre estados, o crédito acompanha a mercadoria até o limite da alíquota interestadual, e a diferença fica com o estado de origem. A empresa pode <b>optar</b> por tratar a remessa como operação tributada.") +
      ex("mercadoria de R$ 1.000 com R$ 170 de crédito vai da filial do DF à de Goiás, com alíquota interestadual de 12%. A filial goiana recebe R$ 120 de crédito e a do DF guarda R$ 50.") +
      p("<b>Seletividade:</b> o imposto pode ser menor em produto essencial. Energia elétrica e telecomunicações são essenciais, então não podem ter alíquota acima da geral (Tema 745 do STF).") +
      ex("com alíquota geral de 20%, o DF não pode cobrar 25% na conta de luz.") +
      dica("a data da nota, a do pagamento e a da entrega não definem o fato gerador da venda. O que vale é a <b>saída</b>.")]],
    pontos: [
      ["saida", "Quando nasce o ICMS na venda de mercadoria?", "Na saída do estabelecimento do contribuinte. Pagamento e entrega não importam.", "Saída em 31/12 e entrega em 2/1: vale a lei de 31/12."],
      ["resta", "Refeição servida em restaurante paga ICMS ou ISS?", "ICMS sobre o valor total, incluindo o serviço (Súmula 163 do STJ).", "Conta de R$ 100 com atendimento à mesa: base de R$ 100."],
      ["localimp", "A qual estado pertence o ICMS da importação?", "Ao estado do destinatário jurídico, que é quem de fato adquiriu a mercadoria.", "Compra de empresa do DF desembaraçada em Santos: ICMS do DF."],
      ["energia", "A energia elétrica pode ter alíquota maior que a geral?", "Não. É bem essencial (Tema 745 do STF).", "Alíquota geral de 20%: a conta de luz não pode pagar 25%."]],
    mapa: [["Momento e local", [["Venda: na saída"], ["Restaurante: fornecimento, valor total"], ["Transporte: no início"], ["Importação: desembaraço, estado do destinatário"]]]]
  });

  S.amplia("AUD.normas", {
    secoes: [["Distinções finas que viram questão",
      t(["Par parecido", "Como separar", "Exemplo"], [
        ["Erro x fraude", "Fraude é intencional; erro não é", "Digitar 100 no lugar de 1.000 é erro. Esconder a dívida do banco é fraude."],
        ["Suficiente x apropriada", "Suficiente é quantidade; apropriada é qualidade (relevância e confiabilidade)", "50 cópias fracas são muitas, mas não são apropriadas."],
        ["Relevante x generalizado", "Relevante muda decisões; generalizado contamina o conjunto", "Estoque errado em 10% do lucro é relevante. Balanço inteiro sem consolidação é generalizado."],
        ["Condições prévias x objetivo", "Antes de aceitar, a administração confirma suas responsabilidades", "O cliente se recusa a dar acesso aos documentos: o trabalho não deve ser aceito."]]) +
      p("<b>Afirmações</b> são o que a administração diz, de forma expressa ou não, ao apresentar um número. O auditor testa cada uma.") +
      ex("ao publicar “estoque: R$ 1 milhão”, a empresa afirma que ele existe, é dela, está completo e vale esse preço.") +
      p("<b>Data do relatório:</b> não pode ser anterior à data em que o auditor obteve evidência suficiente, incluindo a aprovação das demonstrações por quem responde por elas.") +
      ex("os trabalhos terminaram em 10/3 e a diretoria aprovou o balanço em 12/3: o relatório não pode ter data de 11/3.") +
      p("<b>Comunicação com a governança:</b> o auditor informa o alcance do trabalho, os achados relevantes e as deficiências significativas de controle interno, estas por escrito.") +
      ex("o auditor descobre que uma só pessoa aprova e paga despesas. Comunica por escrito ao conselho, mesmo que a opinião seja limpa.") +
      p("<b>Limitação imposta pela administração:</b> primeiro o auditor pede que ela seja retirada, depois tenta outros testes. Se não der e o efeito possível for relevante e generalizado, renuncia ao trabalho, quando a lei permitir, ou se abstém de opinar.") +
      ex("o diretor proíbe contatar os clientes devedores. O auditor testa os recebimentos posteriores. Só modifica a opinião se nem assim obtiver evidência.") +
      dica("controle interno ruim não gera, sozinho, opinião modificada. O que modifica é distorção relevante ou falta de evidência.")]],
    pontos: [
      ["errofraude", "O que diferencia erro de fraude?", "A intenção. Fraude é ato intencional para obter vantagem; erro é involuntário.", "Trocar um zero por distração é erro. Criar cliente fictício é fraude."],
      ["sufapr", "Evidência suficiente e apropriada são a mesma coisa?", "Não. Suficiente mede quantidade; apropriada mede qualidade.", "50 documentos feitos pelo próprio cliente podem valer menos que uma carta do banco."],
      ["limita", "O que fazer se a administração limitar o trabalho?", "Pedir a retirada, tentar procedimentos alternativos e, sem evidência, ressalvar, abster-se ou renunciar.", "Proibido de consultar clientes, o auditor confere os recebimentos seguintes."]],
    mapa: [["Pares que confundem", [["Erro sem intenção, fraude com intenção"], ["Suficiente: quantidade"], ["Apropriada: qualidade"], ["Limitação: pedir, testar, só depois modificar"]]]]
  });

  S.amplia("CG.bp", {
    secoes: [["Como classificar qualquer conta, passo a passo",
      p("Use sempre esta ordem de perguntas:") +
      "<ol><li><b>É direito ou obrigação?</b> Se a empresa vai receber, é ativo. Se vai entregar, é passivo.</li><li><b>Envolve parte relacionada fora do negócio usual?</b> Se for direito, vai para o longo prazo.</li><li><b>Até quando?</b> Até o fim do exercício seguinte é circulante.</li><li><b>Para que serve o bem?</b> Vender, usar ou render.</li></ol>" +
      ex("adiantamento de R$ 5 mil feito <u>a</u> fornecedor: a empresa vai receber mercadoria, então é ativo. Adiantamento de R$ 5 mil recebido <u>de</u> cliente: ela deve entregar mercadoria, então é passivo.") +
      t(["Conta", "Grupo", "Por quê"], [
        ["Seguros pagos antecipadamente", "Ativo", "O serviço ainda será recebido."],
        ["Aluguel recebido antecipadamente", "Passivo", "A empresa ainda deve o uso do imóvel."],
        ["PECLD (perda esperada com clientes)", "Redutora do ativo", "Parte dos clientes não deve pagar."],
        ["ICMS a recuperar", "Ativo", "Será abatido do imposto devido."],
        ["Ajuste a valor presente de clientes", "Redutora do ativo", "Retira os juros embutidos na venda a prazo."],
        ["Reserva de lucros a realizar", "Patrimônio líquido", "Lucro que ainda não virou dinheiro."]]) +
      p("<b>Equivalência patrimonial</b> é ajustar o investimento pela parte da investidora no PL da investida. Vale para controladas, coligadas (influência significativa, presumida a partir de 20% do capital votante) e controladas em conjunto.") +
      ex("a investidora tem 30% de uma coligada. A coligada lucra R$ 100 mil: investimento +30 e receita de equivalência +30. A coligada distribui R$ 40 mil de dividendos: caixa +12 e investimento −12, sem nova receita.") +
      p("<b>Teste de recuperabilidade</b> (CPC 01): se o valor contábil supera o recuperável, reconhece-se perda. Recuperável é o <b>maior</b> entre o valor justo menos despesa de venda e o valor em uso.") +
      ex("máquina contabilizada por 100, valor de venda líquido 80 e valor em uso 90. Recuperável = 90. Perda = 10.") +
      dica("no estoque compara-se com o <b>menor</b> valor. No recuperável, escolhe-se o <b>maior</b> entre venda e uso, e só depois se compara com o contábil.") +
      p("<b>Capital de giro:</b> capital circulante líquido = ativo circulante − passivo circulante.") +
      ex("ativo circulante de 150 e passivo circulante de 110: capital circulante líquido de 40.")]],
    pontos: [
      ["adiant", "Adiantamento de cliente é ativo ou passivo?", "Passivo, pois a empresa recebeu e ainda deve entregar. Adiantamento a fornecedor é ativo.", "Recebeu R$ 5 mil por uma mesa ainda não entregue: passivo de R$ 5 mil."],
      ["mep", "O dividendo da coligada é receita na equivalência patrimonial?", "Não. Reduz o investimento, porque o lucro já foi reconhecido.", "30% de R$ 40 mil: caixa +12 mil, investimento −12 mil."],
      ["recup", "O que é valor recuperável?", "O maior entre valor justo líquido de despesa de venda e valor em uso.", "80 e 90: recuperável de 90. Contábil de 100 gera perda de 10."]],
    mapa: [["Passo a passo", [["Vai receber: ativo; vai entregar: passivo"], ["Parte relacionada fora do usual: longo prazo"], ["Equivalência: dividendo reduz investimento"], ["Recuperável: maior entre venda e uso"]]]]
  });

  S.amplia("DT.princ", {
    secoes: [["Multas depois da LC 236/2026 e casos que a banca repete",
      p("A LC 236, de 4/9/2026, mudou o CTN. O <b>art. 113-A</b> manda a multa ser razoável e proporcional e fixa tetos sobre o valor do tributo ou crédito:") +
      t(["Situação", "Teto da multa", "Exemplo com ICMS de R$ 10 mil"], [["Regra geral", "75%", "Até R$ 7,5 mil."], ["Dolo, fraude, sonegação ou conluio", "100%", "Até R$ 10 mil."], ["Reincidência", "150%", "Até R$ 15 mil."]]) +
      p("O teto não vale para multa isolada, que não é calculada sobre tributo, mas ela também deve ser proporcional. Estados, DF e municípios têm dois anos para adaptar suas leis.") +
      dica("os tetos de 100% e 150% já vinham do Tema 863 do STF, e o de 20% para a multa moratória, do Tema 816. A novidade é o teto <b>geral</b> de 75% escrito no CTN.") +
      p("<b>Tributo não é sanção</b> (CTN, art. 3º). Multa pune; tributo não.") +
      ex("cobrar IPTU maior de quem construiu sem alvará, como castigo, é proibido. Aplicar multa pela obra irregular é permitido.") +
      p("<b>Irretroatividade tem exceções</b> (CTN, art. 106): a lei volta ao passado quando é <b>expressamente interpretativa</b> ou, em ato não definitivamente julgado, quando reduz ou extingue <b>penalidade</b>. Nunca para diminuir o próprio tributo.") +
      ex("multa de 100% lançada em 2025 e ainda em discussão. A lei nova reduz a multa para 75%: vale 75%. Se a lei nova reduz a alíquota de 20% para 18%, o fato de 2025 continua com 20%.") +
      p("<b>Redução ou extinção de benefício fiscal</b> que aumente a carga também respeita a anterioridade, segundo o STF (Tema 1.383).") +
      ex("o governo revoga em 10/12 o benefício que reduzia o ICMS do arroz. Não pode cobrar a diferença já no dia 11.") +
      p("<b>Quem pode criar tributo por medida provisória:</b> só para matéria de lei ordinária. Empréstimo compulsório, imposto residual, imposto seletivo e contribuição residual exigem lei complementar.") +
      ex("medida provisória não pode instituir empréstimo compulsório.") +
      p("<b>Progressividade e seletividade:</b> progressivo é o tributo cuja alíquota cresce com a base; seletivo é o que varia pela essencialidade.") +
      ex("ITCD de 4% até certo valor e 6% acima: progressivo. Alíquota menor para feijão do que para perfume: seletivo.")]],
    pontos: [
      ["lc236", "Quais os tetos de multa do art. 113-A do CTN?", "75% em regra, 100% com dolo, fraude, sonegação ou conluio e 150% na reincidência, sobre o tributo ou crédito.", "ICMS de R$ 10 mil: até 7,5 mil, 10 mil ou 15 mil."],
      ["retro", "Quando a lei tributária volta ao passado?", "Quando é expressamente interpretativa ou reduz penalidade em caso não definitivamente julgado (CTN, art. 106).", "Multa em discussão cai de 100% para 75%. A alíquota do fato antigo não muda."],
      ["benef", "Revogar benefício fiscal respeita a anterioridade?", "Sim, quando aumenta a carga (Tema 1.383 do STF).", "Fim do ICMS reduzido do arroz não vale no dia seguinte."],
      ["sancao", "Tributo pode ser usado como castigo?", "Não. Tributo não é sanção de ato ilícito (CTN, art. 3º).", "Obra sem alvará gera multa, não IPTU maior."]],
    mapa: [["Multas e retroação", [["Teto geral 75%"], ["Fraude 100%, reincidência 150%"], ["Penalidade menor retroage"], ["Alíquota menor não retroage"]]]]
  });

  S.amplia("CC.class", {
    secoes: [["Resolver itens de conta sem errar",
      p("<b>Roteiro:</b> 1) o gasto foi na fábrica ou fora dela? 2) dá para medir em cada produto? 3) o total muda com o volume?") +
      t(["Gasto", "Classificação", "Raciocínio"], [
        ["Energia das máquinas, medida por produto", "Custo direto e variável", "É da fábrica, medido e cresce com o uso."],
        ["Depreciação linear da fábrica", "Custo indireto e fixo", "É da fábrica, precisa de rateio e não muda com o volume."],
        ["Salário do supervisor da fábrica", "Custo indireto e fixo", "Ele cuida de vários produtos."],
        ["Embalagem usada na produção", "Custo direto e variável", "Sai da fábrica já embalado."],
        ["Embalagem de presente feita na loja", "Despesa variável", "Acontece na venda."],
        ["Frete de entrega ao cliente", "Despesa", "Acontece depois da produção."],
        ["Frete da compra de matéria-prima", "Custo do material", "É gasto para trazer o insumo."]]) +
      p("<b>Semivariável</b> tem uma parte fixa e outra variável. <b>Semifixo</b> sobe em degraus.") +
      ex("conta de energia com taxa mínima de R$ 500 mais R$ 2 por peça: semivariável. Um supervisor para cada 1.000 peças: com 1.001 peças são dois supervisores, custo semifixo.") +
      p("<b>Sequência de contas da indústria:</b> 1) material consumido = inicial + compras − final; 2) custo de produção = material + mão de obra direta + indiretos; 3) produção acabada = produtos em elaboração iniciais + custo de produção − finais; 4) custo dos vendidos = acabados iniciais + produção acabada − finais.") +
      ex("material: 20 + 100 − 30 = 90. Produção: 90 + 60 + 50 = 200. Acabada: 10 + 200 − 25 = 185. Vendidos: 40 + 185 − 35 = <b>190</b>.") +
      dica("custo de <b>produção</b>, custo da produção <b>acabada</b> e custo dos produtos <b>vendidos</b> são três números diferentes. Só coincidem se não houver variação de estoques.")]],
    pontos: [
      ["semiv", "O que é custo semivariável?", "O que tem parte fixa e parte variável.", "Energia com mínimo de R$ 500 mais R$ 2 por peça: 100 peças custam R$ 700."],
      ["fluxo", "Como sair do material e chegar aos vendidos?", "Material consumido, custo de produção, produção acabada e custo dos vendidos, sempre inicial + entrada − final.", "90; 200; 185; 190 no exemplo da teoria."],
      ["deprec", "Depreciação da fábrica é custo ou despesa?", "Custo indireto. A do escritório é despesa.", "Máquina da linha: custo. Computador do setor de vendas: despesa."]],
    mapa: [["Fluxo das contas", [["Material: inicial + compras − final"], ["Produção: material + mão de obra + indiretos"], ["Acabada: em elaboração inicial + produção − final"], ["Vendidos: acabados inicial + acabada − final"]]]]
  });

  S.amplia("DF.ppa", {
    secoes: [["O que mais confunde: LDO, ciclo e créditos",
      t(["Expressão do item", "Lei", "Exemplo"], [
        ["Diretrizes, objetivos e metas, de forma regionalizada", "PPA", "Construir 10 escolas em quatro anos, por região."],
        ["Metas e prioridades", "LDO", "Priorizar 3 escolas no ano que vem."],
        ["Alterações na legislação tributária", "LDO", "Avisar que haverá mudança no IPVA."],
        ["Agências financeiras oficiais de fomento", "LDO", "Definir o foco do banco de desenvolvimento."],
        ["Anexo de Metas Fiscais e de Riscos Fiscais", "LDO (exigência da LRF)", "Meta de resultado primário e ações judiciais que podem gerar gasto."],
        ["Estima receita e fixa despesa", "LOA", "Receita de R$ 60 bilhões e despesa de igual valor."],
        ["Reserva de contingência", "LOA", "Valor guardado para imprevistos."]]) +
      p("<b>Investimento que passa de um ano</b> só começa se estiver no PPA ou em lei que autorize a inclusão, sob pena de crime de responsabilidade (art. 167, § 1º).") + ex("metrô com três anos de obra precisa estar no PPA. Uma compra de computadores feita no mesmo ano, não.") +
      p("<b>Alterar o projeto:</b> o chefe do Executivo pode mandar mensagem mudando o projeto enquanto não começar a votação, na comissão mista, da parte que quer alterar.") + ex("a comissão já votou o relatório da saúde: o governo não pode mais mudar a parte da saúde.") +
      p("<b>Se a LOA for rejeitada</b>, os recursos que ficaram sem despesa podem ser usados por créditos especiais ou suplementares, com autorização legislativa. O projeto da LDO não pode ser rejeitado, pois a sessão legislativa não é interrompida sem aprová-lo.") + ex("emenda corta R$ 5 milhões de uma obra e ninguém redireciona o valor: ele pode financiar um crédito suplementar.") +
      p("<b>Emendas impositivas:</b> no plano federal, as individuais somam até 2% da receita corrente líquida (RCL) do ano anterior, com metade para a saúde. As de bancada, até 1%. A execução é obrigatória, salvo impedimento técnico.") + ex("o parlamentar indica verba para um posto de saúde em terreno que não existe: há impedimento técnico.") +
      dica("a LDO <b>orienta</b> a elaboração da LOA. A LDO não fixa despesa nem estima receita do orçamento.")]],
    pontos: [
      ["anexos", "Em que lei ficam os Anexos de Metas e de Riscos Fiscais?", "Na LDO, por exigência da LRF.", "Meta de superávit e risco de perder ações judiciais."],
      ["plurian", "Quando o investimento precisa estar no PPA?", "Quando a execução passa de um exercício, sob pena de crime de responsabilidade.", "Obra de três anos precisa; compra feita no mesmo ano, não."],
      ["mensagem", "Até quando o Executivo pode mudar o projeto?", "Enquanto não começar, na comissão mista, a votação da parte a ser alterada.", "Votado o relatório da saúde, a saúde não muda mais por mensagem."]],
    mapa: [["Pistas da LDO", [["Metas e prioridades"], ["Legislação tributária"], ["Agências de fomento"], ["Anexos de Metas e de Riscos"]]]]
  });

  S.amplia("PT.interp", {
    secoes: [["Treino guiado: um texto, seis itens",
      "<div class='lei'><b>Texto (autoral):</b> Até 2019, a repartição atendia somente pela manhã. Com a adoção do agendamento eletrônico, as filas praticamente desapareceram, embora parte dos idosos ainda prefira o balcão. Para esse público, o órgão manteve dois guichês, pois a tecnologia, por si só, não garante acesso.</div>" +
      t(["Item", "Gabarito", "Prova no texto"], [
        ["Infere-se que, depois de 2019, o horário de atendimento mudou.", "Certo", "“Até 2019 […] somente pela manhã” pressupõe mudança depois."],
        ["As filas acabaram por completo.", "Errado", "“Praticamente” admite resto de fila."],
        ["Os idosos preferem o balcão.", "Errado", "O texto diz “parte dos idosos”. O item generalizou."],
        ["“Embora” introduz ideia contrária que não impede a principal.", "Certo", "É concessão: as filas caíram mesmo com a preferência."],
        ["“Pois” poderia ser trocado por “porque” sem mudar o sentido.", "Certo", "Vem antes do verbo e explica o motivo dos guichês."],
        ["O autor é contrário ao uso de tecnologia.", "Errado", "Ele diz que ela não basta “por si só”, não que seja ruim."]]) +
      p("<b>Ideia principal</b> é o que sobra se você resumir o texto em uma frase. <b>Tese</b> é a opinião defendida. <b>Argumento</b> é o que a sustenta.") +
      ex("tese do texto: tecnologia sozinha não garante acesso. Argumento: parte dos idosos ainda usa o balcão.") +
      p("<b>Sentido denotativo</b> é o literal; <b>conotativo</b> é o figurado.") + ex("“o fiscal pescou um peixe” é literal. “O fiscal pescou uma contradição” é figurado.") +
      p("<b>Polissemia</b> é uma palavra com vários sentidos; <b>ambiguidade</b> é quando a frase deixa dúvida.") + ex("“banco” pode ser assento ou instituição (polissemia). “Vi o auditor com o binóculo” não deixa claro quem tinha o binóculo (ambiguidade).") +
      dica("“segundo o texto” pede o que está escrito. “Infere-se” pede conclusão. Marcar errado só porque a frase não aparece igual no texto é erro comum em item de inferência.")]],
    pontos: [
      ["tese", "Qual a diferença entre tese e argumento?", "Tese é a opinião defendida; argumento é o que a sustenta.", "Tese: a tecnologia não basta. Argumento: parte dos idosos usa o balcão."],
      ["denot", "O que é sentido conotativo?", "O figurado. O literal é denotativo.", "“Pescou uma contradição” é conotativo."],
      ["restr", "Que palavras mudam o alcance da afirmação?", "Parte, alguns, praticamente, em geral limitam. Todos, sempre, somente ampliam ou fecham.", "“Praticamente desapareceram” não é “desapareceram”."]],
    mapa: [["Sentido", [["Denotativo: literal"], ["Conotativo: figurado"], ["Tese: opinião"], ["Argumento: sustentação"]]]]
  });

  S.amplia("ECO.merc", {
    secoes: [["Curto prazo, elasticidade e contas de prova",
      p("<b>Curto prazo na concorrência perfeita:</b> a empresa produz se o preço cobrir ao menos o custo <b>variável</b> médio. Abaixo disso, fecha as portas temporariamente.") +
      ex("custo fixo de 100 e custo variável médio de 8. Preço de 9: cada unidade cobre os 8 e sobra 1 para o fixo, então produz mesmo com prejuízo. Preço de 7: cada venda aumenta a perda, então para.") +
      p("<b>Curva de oferta</b> da empresa competitiva é o trecho da curva de custo marginal acima do custo variável médio mínimo.") + ex("no caso acima, com custo variável médio mínimo de 8, a empresa não oferta nada a preços menores que 8.") +
      p("<b>Índice de Lerner</b> mede o poder de mercado: (P − custo marginal) ÷ P = 1 ÷ |elasticidade|.") + ex("P = 60 e custo marginal = 20: (60 − 20) ÷ 60 = 0,67. Na concorrência perfeita, zero.") +
      p("<b>Receita marginal com demanda linear:</b> se P = a − bQ, a receita marginal é a − 2bQ.") + ex("P = 100 − 2Q: receita marginal = 100 − 4Q. Com custo marginal 20: Q = 20 e P = 60.") +
      p("<b>Oligopólio e jogos:</b> no <b>equilíbrio de Nash</b>, ninguém ganha mudando sozinho de decisão. O cartel é instável porque cada membro ganha se vender escondido um pouco mais.") + ex("dois postos combinam R$ 6. Se um baixa para R$ 5,90, leva os clientes. Os dois pensam igual e o acordo cai.") +
      p("<b>Demanda quebrada:</b> se uma empresa sobe o preço, as rivais não seguem; se baixa, seguem. Por isso o preço tende a ficar rígido.") + ex("uma companhia aérea sobe a tarifa sozinha e perde passageiros; se baixa, todas baixam e ninguém ganha clientes.") +
      p("<b>Regulação do monopólio natural:</b> preço igual ao custo marginal seria eficiente, mas daria prejuízo, porque o custo médio está acima. A saída usual é preço igual ao custo médio ou subsídio.") + ex("custo marginal de 2 e custo médio de 5 por m³ de água: cobrar 2 gera perda de 3 por m³.") +
      dica("lucro econômico = receita − custos contábeis − custo de oportunidade. Lucro econômico zero pode conviver com lucro contábil positivo.")]],
    pontos: [
      ["fechar", "Quando a empresa competitiva para de produzir no curto prazo?", "Quando o preço fica abaixo do custo variável médio.", "Variável médio 8: com preço 9 produz, com preço 7 para."],
      ["lerner", "O que mede o índice de Lerner?", "O poder de mercado: (P − custo marginal) ÷ P.", "(60 − 20) ÷ 60 = 0,67."],
      ["nash", "O que é equilíbrio de Nash?", "Situação em que ninguém melhora mudando sozinho de decisão.", "Dois postos no preço igual ao custo: subir sozinho perde todos os clientes."],
      ["regnat", "Por que não fixar preço igual ao custo marginal no monopólio natural?", "Porque o custo médio é maior e a empresa teria prejuízo.", "Marginal 2, médio 5: perda de 3 por m³."]],
    mapa: [["Curto prazo", [["Produz se P cobre o variável médio"], ["Lerner: (P − custo marginal) ÷ P"], ["Nash: ninguém muda sozinho"]]]]
  });

  S.amplia("CPU.rec", {
    secoes: [["Classificar qualquer ingresso em quatro perguntas",
      "<ol><li><b>Vai devolver a terceiro?</b> Se sim, é extraorçamentário.</li><li><b>Vem de dívida, venda de bem, devolução de principal ou verba para obra?</b> É de capital. O resto é corrente.</li><li><b>Aumenta o patrimônio líquido?</b> Se sim, é efetiva.</li><li><b>O Estado usou poder para cobrar?</b> Se sim, é derivada. Se agiu como particular, é originária.</li></ol>" +
      t(["Ingresso", "Orçamentário?", "Categoria", "Efetiva?", "Origem do poder"], [
        ["ICMS", "Sim", "Corrente", "Sim", "Derivada"], ["Aluguel de prédio público", "Sim", "Corrente", "Sim", "Originária"], ["Empréstimo de longo prazo", "Sim", "Capital", "Não", "Originária"], ["Venda de terreno pelo valor contábil", "Sim", "Capital", "Não", "Originária"], ["Convênio para construir escola", "Sim", "Capital", "Sim", "Originária"], ["Recebimento de dívida ativa", "Sim", "Corrente, em regra", "Não", "Segue o crédito"], ["Caução", "Não", "—", "—", "—"]]) +
      p("<b>Atenção à dívida ativa:</b> o ganho patrimonial foi reconhecido quando o crédito nasceu. Quando o dinheiro entra, só troca crédito por caixa. Por isso é receita corrente <b>não efetiva</b>.") + ex("IPVA de R$ 1.000 lançado em 2025: direito +1.000 e patrimônio +1.000. Em 2026 o dono paga: caixa +1.000 e direito −1.000.") +
      p("<b>Estágio da receita orçamentária:</b> pertence ao exercício a receita nele <b>arrecadada</b> (Lei 4.320/1964, art. 35).") + ex("IPTU de 2026 pago em janeiro de 2027 é receita orçamentária de 2027.") +
      p("<b>Restituição</b> de receita do próprio exercício é tratada como <b>dedução da receita</b>, não como despesa.") + ex("o DF devolve R$ 200 de IPVA pago em dobro no mesmo ano: a receita cai R$ 200.") +
      p("<b>Fonte de recursos</b> mostra para onde o dinheiro pode ir. Ela liga a receita à despesa.") + ex("verba do salário-educação leva um código próprio e só paga despesa de educação.") +
      dica("transferência é de capital pela <b>finalidade</b> dada por quem transfere: gastar em despesa de capital. Não importa se quem manda usou dinheiro de imposto.")]],
    pontos: [
      ["orig", "O que é receita originária?", "A que vem da exploração do patrimônio do Estado, sem poder de cobrança.", "Aluguel é originária. ICMS é derivada."],
      ["dativa", "Receber dívida ativa é receita efetiva?", "Não. O patrimônio já aumentou quando o crédito foi reconhecido.", "Caixa +1.000 e direito a receber −1.000."],
      ["regime", "Em que ano se registra a receita orçamentária?", "No ano da arrecadação (Lei 4.320/1964, art. 35).", "IPTU de 2026 pago em 2027 é receita de 2027."],
      ["restit", "Como se trata a devolução de receita do ano?", "Como dedução da receita, não como despesa.", "Devolver R$ 200 de IPVA reduz a receita em R$ 200."]],
    mapa: [["Quatro perguntas", [["Devolve? Extraorçamentário"], ["Dívida, venda, principal, obra: capital"], ["Patrimônio aumenta? Efetiva"], ["Usou poder? Derivada"]]]]
  });

  S.amplia("MAT.tab", {
    secoes: [["Traduzir frases e resolver a tabela com atalhos",
      t(["Como a frase aparece", "Símbolo", "Exemplo"], [
        ["P, mas Q / P, embora Q", "P ∧ Q", "É barato, mas é bom."], ["P se Q", "Q → P", "Viajo se receber: receber → viajar."], ["P somente se Q", "P → Q", "Passa somente se estudar: passar → estudar."], ["Quando P, Q / Todo P é Q", "P → Q", "Quando chove, molha."], ["P é necessário para Q", "Q → P", "Estudar é necessário para passar: passar → estudar."], ["Não é verdade que P", "¬P", "Não é verdade que choveu."]]) +
      p("<b>Precedência</b> sem parênteses: negação, e, ou, condicional, bicondicional.") + ex("P ∨ Q → R lê-se (P ∨ Q) → R.") +
      p("<b>Atalho para achar V ou F:</b> comece pelo conectivo principal e procure o único caso que o torna falso.") + ex("(P ∧ Q) → R com R falsa e P e Q verdadeiras: V → F = F. Em qualquer outra combinação é V. Então a tabela de 8 linhas tem 7 V e 1 F.") +
      p("<b>Proposição simples</b> tem uma ideia só, mesmo longa. <b>Composta</b> tem conectivo ligando ideias.") + ex("“O auditor e o contador são irmãos” é simples: afirma uma relação entre os dois. “O auditor e o contador chegaram” é composta: um chegou e o outro chegou.") +
      p("<b>Contar resultados verdadeiros:</b> P ∧ Q tem 1 V em 4; P ∨ Q tem 3; P ⊻ Q tem 2; P → Q tem 3; P ↔ Q tem 2.") + ex("a banca pede quantas linhas V tem P → Q: três, pois só V → F falha.") +
      dica("“se” e “somente se” invertem a seta. “Viajo <b>se</b> receber” põe receber antes da seta. “Viajo <b>somente se</b> receber” põe viajar antes.")]],
    pontos: [
      ["somse", "“P somente se Q” vira qual condicional?", "P → Q. Já “P se Q” vira Q → P.", "Passa somente se estuda: passar → estudar."],
      ["mas", "Qual conectivo “mas” representa?", "O e (∧). A ideia de contraste não muda o valor lógico.", "É barato, mas é bom: barato ∧ bom."],
      ["contav", "Quantas linhas verdadeiras tem cada conectivo com duas proposições?", "E: 1. Ou: 3. Ou exclusivo: 2. Condicional: 3. Bicondicional: 2.", "P → Q só falha em V → F."]],
    mapa: [["Tradução", [["P se Q: Q → P"], ["P somente se Q: P → Q"], ["Mas: e"], ["Todo P é Q: P → Q"]]]]
  });

  S.amplia("CEP.crime", {
    secoes: [["Tempo, lugar, concurso de pessoas e concurso de crimes",
      p("<b>Tempo do crime</b> é o da ação ou omissão (teoria da atividade). <b>Lugar</b> é tanto o da ação quanto o do resultado (ubiquidade).") + ex("atira aos 17 anos e a vítima morre quando ele já tem 18: vale a idade da ação, e ele é inimputável. Carta-bomba enviada do Paraguai e aberta no Brasil: o crime também ocorreu aqui.") +
      p("<b>Nexo causal:</b> causa é a ação sem a qual o resultado não ocorreria. Causa superveniente relativamente independente que, <b>por si só</b>, produz o resultado rompe o nexo.") + ex("vítima baleada morre porque a ambulância bateu: o atirador responde por tentativa. Se morre por infecção do ferimento, responde por homicídio consumado.") +
      p("<b>Omissão imprópria:</b> responde pelo resultado quem tinha dever de agir e podia evitar.") + ex("salva-vidas que vê o banhista se afogar e não age, podendo agir, responde pela morte. Um banhista comum responde por omissão de socorro.") +
      p("<b>Concurso de pessoas</b> exige várias pessoas, contribuição relevante, vontade ligada e mesmo crime. <b>Partícipe</b> ajuda sem executar. Participação de menor importância reduz a pena de 1/6 a 1/3.") + ex("um entra na casa e o outro vigia a rua: os dois respondem pelo furto.") +
      t(["Concurso de crimes", "O que ocorre", "Pena", "Exemplo"], [["Material", "Mais de uma ação e mais de um crime", "Soma", "Furta de manhã e agride à tarde."], ["Formal próprio", "Uma ação, vários resultados, sem desígnios autônomos", "A maior, aumentada de 1/6 até metade", "Um acidente culposo fere três pessoas."], ["Formal impróprio", "Uma ação com vontade de cada resultado", "Soma", "Uma bomba para matar dois desafetos."], ["Crime continuado", "Crimes da mesma espécie em condições parecidas", "A maior, aumentada de 1/6 a 2/3", "Caixa desvia R$ 100 todo dia por um mês."]]) +
      p("<b>Excesso:</b> quem exagera na defesa responde pelo excesso, doloso ou culposo.") + ex("depois de desarmar o agressor caído, continua a bater: responde pelas lesões a mais.") +
      dica("crime consumado reúne todos os elementos da definição legal. Exaurimento vem depois e não é exigido: na corrupção passiva, basta <b>solicitar</b>; receber é exaurimento.")]],
    pontos: [
      ["tempo", "Qual teoria define o tempo do crime?", "A da atividade: vale o momento da ação ou omissão.", "Atira aos 17 e a morte ocorre aos 18: é inimputável."],
      ["nexo", "Quando a causa superveniente exclui a imputação do resultado?", "Quando é relativamente independente e, por si só, produz o resultado.", "Baleado que morre em acidente da ambulância: tentativa para o atirador."],
      ["contin", "O que é crime continuado?", "Crimes da mesma espécie, em condições semelhantes, tratados como continuação do primeiro. Pena aumentada de 1/6 a 2/3.", "Caixa que desvia R$ 100 por dia durante um mês."],
      ["garant", "Quem responde por omissão imprópria?", "Quem tinha dever de agir e podia evitar o resultado.", "Salva-vidas que deixa o banhista se afogar."]],
    mapa: [["Aplicação e concurso", [["Tempo: ação"], ["Lugar: ação e resultado"], ["Garante responde pelo resultado"], ["Material: soma"], ["Continuado: +1/6 a 2/3"]]]]
  });

  S.amplia("TI.office", {
    secoes: [["Funções, recursos e formatos que aparecem em prova",
      t(["Função", "Resultado com A1:A5 = 3, 7, 9, 12, 15", "Observação"], [["=MÉDIA(A1:A5)", "9,2", "46 ÷ 5. Ignora célula vazia, mas conta zero."], ["=MED(A1:A5)", "9", "Valor do meio na ordem."], ["=MAIOR(A1:A5;2)", "12", "Segundo maior valor."], ["=CONT.NÚM(A1:A5)", "5", "Conta só números."], ["=CONT.VALORES(A1:A5)", "5", "Conta tudo que não está vazio."], ["=SOMASE(A1:A5;\"&gt;8\")", "36", "9 + 12 + 15."]]) +
      ex("com B1 vazio e B2 = 0, a média de 10, vazio e 0 é (10 + 0) ÷ 2 = 5, porque o vazio não entra na conta.") +
      t(["Erro", "Significado", "Exemplo"], [["#DIV/0!", "Divisão por zero", "=10/0"], ["#N/D", "Valor não encontrado", "PROCV sem correspondência"], ["#REF!", "Referência a célula apagada", "Excluir a coluna usada"], ["#NOME?", "Nome de função errado", "=SOMMA(A1)"], ["#####", "Coluna estreita", "Basta alargar"]]) +
      p("<b>Ordem das operações:</b> porcentagem, potência, multiplicação e divisão, soma e subtração, comparação.") + ex("=2+3*2^2 dá 2 + 3 × 4 = 14.") +
      p("<b>PROCV</b> só olha para a direita da coluna procurada. <b>PROCX</b>, nas versões novas, procura para qualquer lado.") + ex("se o CPF está na coluna B e o nome na A, o PROCV pelo CPF não alcança o nome, e o PROCX alcança.") +
      p("<b>Tabela dinâmica</b> resume muitos dados sem alterar a origem. Depois de mudar a origem, é preciso atualizar.") + ex("de 10 mil notas, ela mostra o total de ICMS por mês.") +
      p("<b>Filtro</b> esconde linhas sem apagar. <b>Validação de dados</b> limita o que se digita. <b>Congelar painéis</b> mantém o cabeçalho visível.") + ex("a validação aceita só datas de 2026 na coluna Vencimento.") +
      p("<b>No Word:</b> controlar alterações registra quem mudou o quê; mala direta junta um modelo a uma lista; pincel copia a formatação; quebra de página é Ctrl+Enter.") + ex("com mala direta, uma carta e uma planilha de 200 nomes geram 200 cartas.") +
      p("<b>No PowerPoint:</b> o <b>slide mestre</b> define o padrão de todos os slides. <b>Transição</b> é entre slides; <b>animação</b> é dentro do slide. F5 começa do início e Shift+F5, do slide atual.") + ex("trocar o logotipo no slide mestre muda todos os slides de uma vez.") +
      dica("salvar em PDF não é o mesmo que proteger. E .docm e .xlsm são formatos <b>com macro</b>, que podem carregar vírus.")]],
    pontos: [
      ["vazio", "MÉDIA conta célula vazia?", "Não. Mas conta célula com zero.", "10, vazio e 0: média 5."],
      ["erros", "O que significa #N/D?", "Valor não encontrado. #REF! é referência apagada e #DIV/0! é divisão por zero.", "PROCV de um CPF que não está na lista."],
      ["dinam", "A tabela dinâmica altera os dados de origem?", "Não. Só resume, e precisa ser atualizada quando a origem muda.", "Total de ICMS por mês a partir de 10 mil notas."],
      ["mestre", "Para que serve o slide mestre?", "Definir o padrão visual de todos os slides.", "Mudar o logotipo uma vez só."]],
    mapa: [["Mais cobrados", [["MÉDIA ignora vazio, conta zero"], ["#N/D: não achou"], ["PROCV: só à direita"], ["Tabela dinâmica: atualizar"], ["F5 início, Shift+F5 atual"]]]]
  });

  S.amplia("DA.improb", {
    secoes: [["Processo, sanções e detalhes de cobrança literal",
      t(["Conduta", "Artigo", "Como reconhecer"], [["Receber vantagem para omitir ato", "9º", "O agente <b>ganha</b> algo."], ["Usar carro e servidor públicos em obra particular", "9º", "O agente tem proveito próprio."], ["Permitir que terceiro use bem público sem formalidade", "10", "O agente não ganha, mas o <b>erário perde</b>."], ["Frustrar licitação com perda efetiva", "10", "É preciso provar o dano."], ["Revelar segredo, negar publicidade, fraudar concurso, nepotismo", "11", "Fere princípio, sem ganho nem dano exigidos."]]) +
      ex("o chefe empresta o trator do órgão ao amigo, sem ganhar nada: art. 10. Se usa o trator no próprio sítio: art. 9º.") +
      p("<b>Perda da função:</b> cabe nos arts. 9º e 10. No art. 11, não está entre as sanções atuais.") + ex("quem frauda concurso recebe multa e proibição de contratar.") +
      p("<b>Multa em dobro:</b> o juiz pode dobrar a multa se o valor for ineficaz diante da situação econômica do réu.") + ex("multa de R$ 100 mil a um réu milionário pode ir a R$ 200 mil.") +
      p("<b>Sucessor</b> responde só pela reparação do dano e até o limite da herança.") + ex("o pai desviou R$ 500 mil e deixou R$ 200 mil: o filho responde por até R$ 200 mil e não perde direitos políticos.") +
      p("<b>Acordo de não persecução civil:</b> pode ser feito, e exige ao menos o ressarcimento integral do dano e a devolução da vantagem.") + ex("o agente devolve tudo e aceita multa. O juiz homologa.") +
      p("<b>Sanção e trânsito em julgado:</b> as sanções só são executadas após a decisão definitiva. O afastamento cautelar do agente é possível por até 90 dias, prorrogável uma vez, sem perda da remuneração.") + ex("durante a investigação, o servidor é afastado por 90 dias para não destruir documentos e continua recebendo.") +
      p("<b>Entidades privadas:</b> a lei alcança quem recebe subvenção, benefício ou incentivo público. O ressarcimento se limita à parcela de dinheiro público.") + ex("associação que recebeu R$ 100 mil do DF e desviou a verba.") +
      dica("a ação de improbidade é repressiva e de caráter sancionador, <b>não</b> é ação civil comum. Não cabe improbidade por mera divergência de interpretação da lei baseada em jurisprudência.")]],
    pontos: [
      ["nove10", "Como separar o art. 9º do art. 10?", "No 9º o agente obtém vantagem. No 10 o erário perde, mesmo sem ganho do agente.", "Trator no próprio sítio: 9º. Trator emprestado ao amigo: 10."],
      ["sucess", "O herdeiro responde por improbidade?", "Só pela reparação do dano, até o limite da herança.", "Dano de 500 mil e herança de 200 mil: responde por até 200 mil."],
      ["afast", "O agente pode ser afastado antes da condenação?", "Sim, por até 90 dias, prorrogáveis uma vez, com remuneração.", "Afastamento para proteger documentos da investigação."],
      ["perdaf", "Violação a princípio gera perda da função?", "Não. As sanções são multa e proibição de contratar.", "Fraude em concurso: multa de até 24 remunerações."]],
    mapa: [["Detalhes", [["9º: agente ganha"], ["10: erário perde"], ["11: princípio, lista fechada"], ["Herdeiro: até a herança"], ["Afastamento: 90 + 90 dias"]]]]
  });

  S.amplia("AP.evol", {
    secoes: [["Linha do tempo e comparações que a banca monta",
      t(["Aspecto", "Burocrática", "Gerencial", "Exemplo"], [["Controle", "Antes, sobre o processo", "Depois, sobre o resultado", "Conferir cada carimbo x cobrar a meta de consultas."], ["Foco", "A própria máquina e a norma", "O cidadão", "Horário bom para o órgão x horário bom para o usuário."], ["Decisão", "Centralizada", "Descentralizada, com autonomia", "Tudo no ministério x diretor do hospital decide."], ["Problema típico", "Excesso de regras, lentidão", "Metas mal definidas", "Cinco assinaturas para comprar papel."]]) +
      p("<b>Disfunções da burocracia</b> são os exageros do modelo, não o modelo ideal de Weber: apego às regras, papelada, resistência a mudanças.") + ex("negar o atendimento porque o formulário foi preenchido em azul e não em preto.") +
      p("<b>Fases da visão gerencial:</b> gerencialismo puro (cortar custos, contribuinte), consumerismo (qualidade, cliente) e orientação ao serviço público (equidade, cidadão).") + ex("reduzir funcionários é gerencialismo puro. Pesquisa de satisfação é consumerismo. Conselho com participação dos moradores é orientação ao serviço público.") +
      p("<b>Governabilidade</b> é o apoio político para governar. <b>Governança</b> é a capacidade de fazer. <b>Accountability</b> é prestar contas e ser responsabilizado.") + ex("ter maioria no Legislativo: governabilidade. Ter equipe e sistema para cobrar o imposto: governança. Publicar gastos e responder por eles: accountability.") +
      p("<b>Contrato de gestão</b> fixa metas e recursos com organização social ou órgão. <b>Agência executiva</b> é a autarquia ou fundação que recebe essa qualificação após plano de reestruturação e contrato de gestão.") + ex("um instituto de metrologia vira agência executiva e ganha limites maiores para dispensar licitação.") +
      p("<b>Reforma de 1967 x 1995:</b> a primeira levou serviço à administração indireta. A segunda incluiu também o setor público não estatal e a venda de empresas.") + ex("1967: criar uma empresa pública. 1995: passar um museu a uma organização social.") +
      dica("a crise vista pelo Plano Diretor era de <b>governança</b>, não de governabilidade: o governo eleito tinha apoio, mas não tinha capacidade de executar.")]],
    pontos: [
      ["governan", "Governabilidade e governança são iguais?", "Não. Governabilidade é apoio político; governança é capacidade de executar.", "Maioria no Legislativo x sistema que arrecada bem."],
      ["disf", "O que são disfunções da burocracia?", "Exageros do modelo, como apego à regra e excesso de papel.", "Recusar formulário pela cor da caneta."],
      ["fases", "Quais as fases da visão gerencial?", "Gerencialismo puro (contribuinte), consumerismo (cliente) e orientação ao serviço público (cidadão).", "Cortar custos; medir satisfação; ouvir moradores."]],
    mapa: [["Comparações", [["Burocrática: controla antes"], ["Gerencial: controla o resultado"], ["Governabilidade: apoio"], ["Governança: capacidade"], ["Accountability: prestar contas"]]]]
  });

  S.itens("aut1b", {
    "LT.ricms": [
      ["E", "saida", "Se a mercadoria sair do estabelecimento vendedor em 30 de dezembro e for entregue ao comprador em 3 de janeiro, aplicar-se-á à operação a alíquota de ICMS vigente na data da entrega.", "O fato gerador da venda ocorre na <b>saída</b> da mercadoria. A lei que vale é a da data do fato gerador, aqui 30 de dezembro. A entrega é só a parte física da viagem.", "alíquota de 18% em 30/12 e de 20% em 1º/1. Mercadoria de R$ 1.000: ICMS de R$ 180, mesmo entregue em janeiro.", "o item troca saída por entrega. Troca parecida: data do pagamento."],
      ["C", "localimp", "Empresa sediada no Distrito Federal que importa equipamento para uso próprio, com desembaraço no porto de Santos, deve recolher ao Distrito Federal o ICMS incidente na importação.", "Na importação, o imposto cabe ao estado do <b>destinatário jurídico</b>, quem adquiriu de fato a mercadoria. O porto é só o lugar de passagem. O momento é o desembaraço, mas o credor é o DF.", "equipamento de R$ 100 mil, comprador em Brasília: o ICMS vai ao DF. Se a compradora fosse de Campinas, iria a São Paulo.", "não misture <b>quando</b> (desembaraço) com <b>para quem</b> (estado do destinatário)."],
      ["E", "resta", "No fornecimento de refeições por restaurante, incide ICMS sobre as mercadorias e ISS sobre o serviço de atendimento à mesa.", "A operação não é dividida. A LC 87/1996 manda cobrar ICMS sobre o valor total do fornecimento de alimentação, incluindo os serviços. A Súmula 163 do STJ confirma.", "almoço de R$ 80 mais R$ 20 de serviço cobrado pela casa: base do ICMS de R$ 100, e ISS zero.", "dividir a conta parece justo, mas a lei escolheu um imposto só."],
      ["E", "energia", "Por ter função arrecadatória relevante, a energia elétrica pode ser tributada pelo ICMS com alíquota superior à das operações em geral.", "O STF decidiu (Tema 745) que, se o estado adota a seletividade, não pode tratar energia e telecomunicações como supérfluos. São essenciais, então a alíquota não passa da geral.", "alíquota geral de 20%. Conta de luz de R$ 300: ICMS calculado a, no máximo, 20%.", "arrecadar muito não é critério. O critério é ser essencial."]],
    "AUD.normas": [
      ["E", "sufapr", "A apropriação da evidência de auditoria refere-se à quantidade de evidência obtida pelo auditor.", "Quantidade é <b>suficiência</b>. Apropriação é <b>qualidade</b>: se a evidência é relevante para a afirmação testada e se vem de fonte confiável.", "uma confirmação enviada direto pelo banco (1 documento) pode ser mais apropriada que 50 planilhas feitas pelo cliente.", "suficiente responde “quanto?”. Apropriada responde “quão boa?”."],
      ["E", "limita", "Diante de limitação imposta pela administração ao alcance dos trabalhos, o auditor deve abster-se imediatamente de emitir opinião.", "Há uma ordem. Primeiro pede que a limitação seja retirada. Depois comunica à governança e tenta procedimentos alternativos. Só se não obtiver evidência é que modifica a opinião ou renuncia.", "o diretor não deixa escrever aos clientes. O auditor confere os depósitos que os clientes fizeram depois do balanço. Se isso basta, a opinião pode sair limpa.", "“imediatamente” pula as etapas."],
      ["C", "errofraude", "O fator que distingue a fraude do erro é o caráter intencional ou não da ação que resulta em distorção.", "A norma define assim: fraude é ato <b>intencional</b> que envolve engano para obter vantagem; erro é involuntário. O valor não importa para a distinção.", "deixar de lançar uma conta por esquecimento é erro. Esconder a mesma conta para melhorar o lucro é fraude.", "um erro grande continua sendo erro, e uma fraude pequena continua sendo fraude."]],
    "CG.bp": [
      ["C", "adiant", "O valor recebido antecipadamente de cliente, por mercadoria ainda não entregue, é registrado no passivo.", "A empresa já tem o dinheiro, mas ainda deve algo: a mercadoria. Dever é obrigação, então é passivo. A receita só surge na entrega.", "recebe R$ 5 mil por uma mesa sob encomenda: caixa +5 mil e adiantamento de clientes +5 mil. Na entrega, o passivo some e nasce a receita.", "adiantamento <b>a</b> fornecedor é o inverso: ativo."],
      ["E", "mep", "Avaliado o investimento pelo método da equivalência patrimonial, os dividendos recebidos da investida devem ser reconhecidos como receita da investidora.", "Na equivalência, a investidora reconhece sua parte quando a investida <b>lucra</b>. O dividendo é só a entrega em dinheiro de um lucro já reconhecido. Lançar de novo contaria duas vezes. Por isso ele reduz o investimento.", "30% de lucro de R$ 100 mil: investimento +30 mil e receita +30 mil. Dividendo de R$ 12 mil: caixa +12 mil e investimento −12 mil.", "no método do <b>custo</b>, sim, o dividendo é receita."],
      ["E", "recup", "Um ativo com valor contábil de R$ 100 mil, valor justo líquido de despesas de venda de R$ 80 mil e valor em uso de R$ 90 mil deve sofrer perda por desvalorização de R$ 20 mil.", "Passo 1: recuperável é o <b>maior</b> entre 80 e 90, ou seja, 90. Passo 2: perda = 100 − 90 = R$ 10 mil. A empresa racional escolheria a opção que rende mais: usar.", "se o valor em uso fosse 110, o recuperável seria 110, maior que o contábil, e não haveria perda.", "o item usou o menor (80), como se fosse estoque."]],
    "DT.princ": [
      ["C", "lc236", "Conforme o Código Tributário Nacional, a multa calculada sobre o tributo não poderá, em regra, exceder a 75% do valor deste, limite que se eleva a 100% nos casos de dolo, fraude, sonegação ou conluio.", "É o art. 113-A, incluído pela LC 236/2026. São três degraus: 75% em regra, 100% com dolo, fraude, sonegação ou conluio e 150% na reincidência.", "tributo de R$ 20 mil: multa de até R$ 15 mil em regra, R$ 20 mil com fraude e R$ 30 mil na reincidência.", "o teto não alcança a multa isolada, que não tem o tributo como base."],
      ["E", "retro", "Lei que reduza a alíquota de um imposto aplica-se a fatos geradores pretéritos, desde que o lançamento não esteja definitivamente julgado.", "O que volta ao passado é a lei mais branda sobre <b>penalidade</b> (CTN, art. 106, II). Alíquota não é penalidade. O tributo segue a lei da data do fato gerador (art. 144).", "fato de 2025 com alíquota de 20% e multa de 100%. A lei de 2026 traz 18% e 75%. Resultado, em caso pendente: imposto a 20% e multa a 75%.", "o item junta a condição verdadeira (não julgado) com o objeto errado (alíquota)."],
      ["C", "benef", "Segundo o STF, a revogação de benefício fiscal que resulte em aumento indireto da carga tributária sujeita-se ao princípio da anterioridade.", "Tirar o desconto tem o mesmo efeito de subir o imposto: a pessoa paga mais. Por isso o STF aplica as mesmas esperas (Tema 1.383).", "o arroz pagava 7% por benefício e volta a 20%. O comerciante precisa de tempo para se planejar, como em qualquer aumento.", "não confunda com o fim de isenção no prazo que a própria lei já previa."]],
    "CC.class": [
      ["C", "fluxo", "Se uma indústria tiver custo de produção de R$ 200 mil no período, estoque inicial de produtos em elaboração de R$ 10 mil e estoque final de produtos em elaboração de R$ 25 mil, o custo da produção acabada será de R$ 185 mil.", "Regra: o que havia + o que entrou − o que restou. 10 + 200 − 25 = 185. O estoque em elaboração cresceu 15, então 15 dos 200 gastos ainda não viraram produto pronto.", "havia 1 mesa pela metade, gastou-se o equivalente a 20 e restaram 2,5: ficaram prontas 18,5.", "não confunda com o custo dos vendidos, que usa o estoque de <b>acabados</b>."],
      ["E", "semiv", "Uma conta de energia composta por tarifa mínima de R$ 500 e de R$ 2 por unidade produzida é um custo fixo.", "Teste com dois volumes: 100 unidades custam 700; 200 custam 900. O total mudou, então não é fixo. Mas não é zero sem produção, então também não é puramente variável. É <b>semivariável</b>.", "aluguel de R$ 500 sem nenhuma variação: fixo. Energia de R$ 2 por peça sem mínimo: variável.", "a presença de uma parte fixa não torna o todo fixo."],
      ["E", "deprec", "A depreciação das máquinas usadas na produção é despesa do período em que é incorrida.", "A máquina trabalha na fábrica, então seu desgaste faz parte do custo do produto. Vai para o estoque e só vira resultado quando o produto é vendido.", "R$ 1.000 de depreciação e 100 peças: R$ 10 em cada peça. Se 40 forem vendidas, R$ 400 vão ao resultado e R$ 600 ficam no estoque.", "a depreciação do computador do escritório, sim, é despesa."]],
    "DF.ppa": [
      ["C", "anexos", "O Anexo de Riscos Fiscais, que avalia passivos contingentes e outros riscos capazes de afetar as contas públicas, integra a lei de diretrizes orçamentárias.", "A LRF (art. 4º, § 3º) manda a LDO trazer esse anexo e as providências caso o risco se confirme. O Anexo de Metas Fiscais também fica nela.", "o DF pode perder uma ação de R$ 300 milhões. Isso aparece no Anexo de Riscos da LDO, com a reserva prevista.", "a <b>reserva de contingência</b>, que é dinheiro, fica na LOA."],
      ["E", "plurian", "Nenhum investimento pode ser iniciado sem prévia inclusão no plano plurianual.", "A exigência vale para investimento cuja execução <b>ultrapasse um exercício financeiro</b>, e ainda admite lei que autorize a inclusão (art. 167, § 1º).", "comprar 50 computadores em março e receber em maio: não precisa do PPA. Construir um hospital em três anos: precisa.", "“nenhum” apagou a condição do prazo."],
      ["C", "mensagem", "O chefe do Poder Executivo pode propor modificação no projeto de lei orçamentária enquanto não iniciada, na comissão mista, a votação da parte cuja alteração é proposta.", "É a regra do art. 166, § 5º, da Constituição. O marco é a votação da <b>parte</b> na comissão, não do projeto todo no plenário.", "a comissão votou a parte de educação e não a de saúde: o governo ainda pode mudar a da saúde.", "a banca costuma trocar por “até a votação em plenário”."]],
    "PT.interp": [
      ["E", "restr", "Texto: “Com o agendamento, as filas praticamente desapareceram.” Segundo o texto, já não há filas no local.", "“Praticamente” significa quase. O texto admite que ainda exista alguma fila. O item apagou essa palavra e transformou quase em totalmente.", "“o copo está praticamente vazio” não quer dizer que não há uma gota.", "procure no texto: quase, praticamente, em parte, tende a. O item costuma retirá-las."],
      ["C", "denot", "Texto: “A comissão mergulhou nos documentos por três semanas.” No trecho, o verbo “mergulhar” foi empregado em sentido figurado.", "Ninguém entra fisicamente nos papéis. O verbo quer dizer dedicar-se por completo. Sentido não literal é <b>conotativo</b>, ou figurado.", "literal: “o atleta mergulhou na piscina”.", "denotativo é o do dicionário: <b>d</b>e <b>d</b>icionário."],
      ["C", "tese", "Texto: “O teletrabalho deve ser mantido, pois reduziu gastos e não prejudicou prazos.” No texto, a redução de gastos é apresentada como argumento em favor da manutenção do teletrabalho.", "Tese: deve ser mantido (opinião). “Pois” anuncia os motivos: reduziu gastos e não prejudicou prazos. São argumentos.", "“Chegue cedo, pois há fila”: a tese é o conselho; a fila é a razão.", "conectores de causa e explicação costumam introduzir argumentos."]],
    "ECO.merc": [
      ["C", "fechar", "No curto prazo, uma empresa em concorrência perfeita pode continuar produzindo mesmo com prejuízo, desde que o preço cubra o custo variável médio.", "O custo fixo será pago produzindo ou não. Se o preço passa do variável, cada unidade ajuda a pagar parte do fixo. Parar daria prejuízo maior.", "fixo 100, variável 8, preço 9 e 50 unidades: prejuízo de 100 − 50 = 50. Parada, perderia 100.", "no <b>longo</b> prazo, todos os custos são variáveis e o prejuízo faz a empresa sair."],
      ["E", "lerner", "Quanto maior for o índice de Lerner, menor será o poder de mercado da empresa.", "Lerner = (P − custo marginal) ÷ P. Ele cresce quando o preço se afasta do custo marginal, e isso só ocorre com mais poder de mercado. A relação é direta.", "preço 60 e custo 20: 0,67. Preço 25 e custo 20: 0,20. A primeira empresa manda mais no preço.", "zero é concorrência perfeita, não monopólio."],
      ["C", "nash", "Em um equilíbrio de Nash, nenhum dos participantes melhora sua situação alterando unilateralmente sua estratégia.", "É a definição. Dada a escolha dos outros, cada um já faz o melhor que pode. Isso não garante que o resultado seja bom para todos.", "duas empresas anunciam na televisão. Se só uma parar, perde clientes. As duas seguem gastando, embora fosse melhor para ambas parar juntas.", "Nash não é o mesmo que resultado eficiente."]],
    "CPU.rec": [
      ["E", "dativa", "O recebimento de crédito inscrito em dívida ativa constitui receita orçamentária efetiva, por aumentar o patrimônio líquido do ente.", "O patrimônio cresceu antes, quando o crédito foi reconhecido. No recebimento, entra caixa e sai o direito a receber. A soma não muda, então é <b>não efetiva</b>.", "crédito de R$ 1.000 em 2025: patrimônio +1.000. Pagamento em 2026: caixa +1.000 e crédito −1.000.", "ser receita orçamentária não significa ser efetiva. São duas classificações."],
      ["E", "regime", "Imposto lançado em 2026 e pago pelo contribuinte em janeiro de 2027 é receita orçamentária do exercício de 2026.", "A Lei 4.320/1964 (art. 35) diz que pertencem ao exercício as receitas nele <b>arrecadadas</b>. O pagamento foi em 2027.", "IPTU de R$ 600: a variação patrimonial aparece em 2026, e a receita orçamentária, em 2027.", "o enfoque patrimonial usa competência; o orçamentário, a arrecadação."],
      ["C", "orig", "A receita obtida pelo ente público com o aluguel de imóvel de sua propriedade é classificada como originária.", "O ente agiu como qualquer dono de imóvel, por contrato, sem obrigar ninguém. Receita da exploração do próprio patrimônio é originária.", "aluguel de R$ 5 mil: originária. Multa e ICMS: derivadas, porque são impostos pela lei.", "originária não quer dizer mais antiga nem principal."]],
    "MAT.tab": [
      ["C", "somse", "A frase “Ana será aprovada somente se estudar” pode ser representada pela condicional “Se Ana for aprovada, então ela estudou”.", "“P somente se Q” quer dizer que P não acontece sem Q. Se vi P, sei que houve Q: P → Q. Aqui, aprovada → estudou.", "se Ana estudou e não passou, a frase não foi desmentida. Só seria falsa se passasse sem estudar.", "“aprovada <b>se</b> estudar”, sem “somente”, seria estudar → aprovada."],
      ["E", "mas", "A proposição “O servidor é experiente, mas chegou atrasado” não pode ser representada por uma conjunção, já que expressa oposição.", "Para a lógica, só importa se as partes são V ou F. “Mas” afirma as duas ideias ao mesmo tempo, como “e”. O contraste é estilo.", "é verdadeira só se ele for experiente <b>e</b> tiver chegado atrasado: P ∧ Q.", "o português distingue “e” de “mas”; a lógica, não."],
      ["C", "contav", "A tabela-verdade da proposição P → Q apresenta exatamente três linhas com valor lógico verdadeiro.", "São quatro linhas. A única falsa é V → F. Restam três: V→V, F→V e F→F.", "P ∧ Q teria uma linha V; P ∨ Q, três; P ↔ Q, duas.", "se a proposição tivesse uma terceira letra, o total seria de oito linhas."]],
    "CEP.crime": [
      ["E", "tempo", "Considera-se praticado o crime no momento em que se produz o resultado, ainda que outro seja o momento da ação.", "O Código Penal (art. 4º) escolheu o momento da <b>ação ou omissão</b>, ainda que outro seja o do resultado. O item inverteu a frase da lei.", "atira em 10/1, com 17 anos. A vítima morre em 20/2, quando ele já tem 18. O tempo do crime é 10/1.", "LU-TA: lugar, ubiquidade; tempo, atividade."],
      ["C", "nexo", "Se a vítima de um disparo morrer exclusivamente em decorrência de acidente com a ambulância que a socorria, o autor do disparo responderá por tentativa de homicídio.", "O acidente só atingiu a vítima porque ela estava na ambulância, mas matou por conta própria. É causa superveniente que, <b>por si só</b>, produziu o resultado (art. 13, § 1º). O atirador responde pelo que fez.", "se a morte viesse da infecção do ferimento, haveria continuidade natural e o crime seria consumado.", "pergunte: a morte foi consequência esperada do tiro?"],
      ["E", "contin", "No crime continuado, somam-se as penas de todos os crimes praticados.", "Soma é do concurso <b>material</b>. Na continuidade, aplica-se uma pena, a maior, aumentada de 1/6 a 2/3 (art. 71). A lei trata a sequência como um crime só, para efeito de pena.", "30 desvios iguais de R$ 100, com pena de 2 anos cada: em vez de 60 anos, 2 anos com aumento de até 2/3.", "exige mesma espécie, e tempo, lugar e modo parecidos."]],
    "TI.office": [
      ["C", "vazio", "No Excel, se A1 contiver 10, A2 estiver vazia e A3 contiver 0, a fórmula =MÉDIA(A1:A3) retornará 5.", "MÉDIA ignora vazio e conta zero. Soma: 10 + 0 = 10. Quantidade: 2 células. 10 ÷ 2 = 5.", "se A2 tivesse 0 no lugar do vazio, seriam 3 células: 10 ÷ 3 = 3,33.", "vazio e zero parecem iguais, mas não são para a função."],
      ["E", "dinam", "Alterados os dados de origem, a tabela dinâmica do Excel é sempre recalculada no mesmo instante, sem ação do usuário.", "Diferente da fórmula comum, a tabela dinâmica trabalha com uma cópia dos dados. É preciso <b>atualizar</b> (Alt+F5) ou configurar a atualização ao abrir o arquivo.", "você corrige uma nota de 100 para 1.000. O total por mês só muda depois de Atualizar.", "“sempre” e “no mesmo instante” são os sinais do erro."],
      ["C", "erros", "O erro #N/D em uma célula com a função PROCV pode indicar que o valor procurado não existe na primeira coluna da tabela.", "#N/D quer dizer não disponível. Com FALSO no último argumento, o PROCV exige valor igual. Se não acha, devolve #N/D.", "procurar o CPF 111 em uma lista sem esse CPF. Se a coluna usada fosse apagada, o erro seria #REF!.", "espaço sobrando no texto também impede a correspondência."]],
    "DA.improb": [
      ["C", "nove10", "Configura ato de improbidade que causa prejuízo ao erário a conduta dolosa do agente que permite a terceiro usar bem público sem observância das formalidades legais, com perda patrimonial comprovada, ainda que o agente nada receba.", "Pergunta 1: o agente ganhou? Não, então não é o art. 9º. Pergunta 2: o erário perdeu? Sim. É o art. 10. Exige dolo e perda comprovada.", "o chefe empresta o trator ao vizinho e o órgão gasta R$ 20 mil no conserto. Se o trator fosse para o sítio do chefe: art. 9º.", "a ausência de ganho do agente não elimina a improbidade."],
      ["E", "sucess", "O sucessor de quem praticou ato de improbidade responde pela multa civil e pela suspensão dos direitos políticos aplicadas ao falecido.", "Pena não passa da pessoa do condenado. O herdeiro só repara o dano ou devolve o acréscimo, e até o limite do que herdou (Lei 8.429/1992, art. 8º).", "o pai causou R$ 500 mil de dano e deixou R$ 200 mil: o filho responde por até R$ 200 mil.", "sanção pessoal não se herda. Dívida de reparação, sim, até a herança."],
      ["E", "afast", "O afastamento cautelar do agente público investigado por improbidade implica a suspensão de sua remuneração.", "O afastamento serve para proteger a investigação, não para punir. Por isso ocorre <b>sem prejuízo da remuneração</b>, por até 90 dias, prorrogáveis uma vez.", "afastado em 1º/3 por 90 dias, recebe o salário normalmente. Só a condenação definitiva pode tirá-lo do cargo.", "cautelar protege o processo; sanção vem depois do trânsito em julgado."]],
    "AP.evol": [
      ["E", "governan", "Segundo o Plano Diretor da Reforma do Aparelho do Estado, a crise do Estado brasileiro decorria principalmente da falta de governabilidade.", "O diagnóstico era o contrário: havia apoio político (governabilidade), mas faltava capacidade de transformar decisão em resultado, a <b>governança</b>.", "o presidente aprova a lei (governabilidade), mas o órgão não tem gente nem sistema para aplicá-la (falta governança).", "governabilidade = poder decidir. Governança = conseguir fazer."],
      ["C", "disf", "O apego excessivo a regulamentos, que transforma a regra de meio em fim, constitui disfunção do modelo burocrático.", "A regra deveria ajudar a prestar o serviço. Quando cumprir a regra vira mais importante que atender, há disfunção, um defeito do modelo na prática.", "recusar o pedido porque o formulário veio com tinta azul.", "disfunção não é característica do tipo ideal descrito por Weber."],
      ["E", "fases", "No consumerismo, o usuário do serviço público é visto essencialmente como contribuinte, cujo dinheiro deve ser poupado.", "Essa é a visão do <b>gerencialismo puro</b>, focado em custo. No consumerismo, o usuário é <b>cliente</b> e o foco é qualidade. Na última fase, é cidadão.", "cortar pessoal: contribuinte. Pesquisa de satisfação: cliente. Conselho de moradores: cidadão.", "ordem: contribuinte, cliente, cidadão."]]
  });
})();
