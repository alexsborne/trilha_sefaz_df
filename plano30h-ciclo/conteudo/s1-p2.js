/* Semana 1 (23 a 29/12/2026), disciplinas da P2. Texto próprio, escrito a partir da lei seca e das normas.
   S.C[assunto] = { secoes: [[título, html]], pontos: [[id, pergunta, explicação, exemplo]], mapa: [raiz, [ramos]] }
   Os pontos viram flashcards e o comentário exibido ao registrar uma questão. Não mude um id já publicado: o progresso depende dele. */
(function () {
  var C = (window.SEFAZ.C = window.SEFAZ.C || {});
  function ex(t) { return "<div class='ex'><b>Exemplo:</b> " + t + "</div>"; }
  function lei(t) { return "<div class='lei'>" + t + "</div>"; }
  function dica(t) { return "<div class='dica'><b>Pegadinha:</b> " + t + "</div>"; }

  C["LT.ricms"] = {
    secoes: [
      ["Incidência, não incidência e fato gerador",
        "<p>O RICMS-DF regulamenta a Lei distrital 1.254/1996, que segue a LC 87/1996 (Lei Kandir). O ICMS incide sobre três grupos: circulação de mercadorias, transporte interestadual e intermunicipal, e comunicação onerosa.</p>" +
        "<p><b>Circulação de mercadoria</b> é a transferência da propriedade do bem com intuito comercial. Mover a mercadoria de lugar não basta.</p>" + ex("a loja que vende uma geladeira pratica fato gerador. A rede que leva a geladeira da filial de Taguatinga para a do Gama não pratica, porque a dona continua a mesma (ADC 49 do STF, Súmula 166 do STJ e LC 204/2023).") +
        "<p><b>Importação:</b> incide na entrada de bem do exterior por pessoa física ou jurídica, mesmo que não seja contribuinte habitual e qualquer que seja a finalidade.</p>" + ex("uma médica que importa um aparelho para o próprio consultório deve ICMS. O fato gerador ocorre no desembaraço aduaneiro (Súmula Vinculante 48).") +
        "<table><tr><th>Não incide</th><th>Exemplo</th></tr><tr><td>Exportação de mercadorias e serviços</td><td>Indústria do DF que vende móveis para Portugal, e ainda mantém os créditos.</td></tr><tr><td>Livros, jornais, periódicos e o papel de impressão</td><td>Venda de livro didático, em papel ou digital.</td></tr><tr><td>Ouro como ativo financeiro</td><td>Compra de ouro por investidor: incide IOF. O ouro de uma aliança paga ICMS.</td></tr><tr><td>Arrendamento mercantil</td><td>Leasing de caminhão. Se o arrendatário comprar o bem no fim, essa venda é tributada.</td></tr><tr><td>Bem salvado de sinistro passado à seguradora</td><td>Carro com perda total transferido à seguradora. A revenda feita por ela também não paga (Súmula Vinculante 32).</td></tr></table>" +
        dica("software, padronizado ou sob encomenda, paga ISS, não ICMS (ADIs 1.945 e 5.659). E o transporte que começa e termina dentro do DF é serviço sujeito ao ISS.")],
      ["Contribuinte, responsável e substituição tributária",
        "<p><b>Contribuinte</b> é quem realiza as operações com habitualidade ou em volume que caracterize intuito comercial.</p>" + ex("quem vende o próprio sofá usado não é contribuinte. Quem compra e revende dez sofás por mês é, mesmo sem empresa aberta.") +
        "<p><b>Responsável</b> é quem não pratica o fato gerador, mas a lei manda pagar.</p>" + ex("o transportador que leva mercadoria sem documento fiscal responde pelo imposto.") +
        "<p><b>Substituição tributária</b> concentra o recolhimento em um só contribuinte da cadeia. Há três formas:</p><table><tr><th>Tipo</th><th>O que recolhe</th><th>Exemplo</th></tr><tr><td>Para trás (diferimento)</td><td>Imposto de operações anteriores</td><td>O laticínio paga o ICMS do leite comprado de vários produtores.</td></tr><tr><td>Concomitante</td><td>Imposto do próprio momento</td><td>A indústria que contrata o frete paga o ICMS do transportador autônomo.</td></tr><tr><td>Para frente</td><td>Imposto de operações futuras</td><td>A fábrica de refrigerante recolhe o próprio ICMS e o da distribuidora e do mercado.</td></tr></table>" +
        ex("preço de fábrica de R$ 100, margem de valor agregado de 40% e alíquota de 20%. ICMS próprio: 100 × 20% = 20. Base da substituição: 100 × 1,40 = 140. ICMS total: 28. A fábrica retém 28 − 20 = <b>R$ 8</b> por substituição.") +
        dica("se o preço final real for menor que o presumido, cabe restituição da diferença (Tema 201 do STF). Se o fato gerador presumido não ocorrer, a restituição é imediata e preferencial.")],
      ["Base de cálculo e alíquotas",
        "<p><b>Base de cálculo</b> é o valor da operação. O ICMS integra a própria base, o chamado cálculo por dentro.</p>" + ex("mercadoria que custa R$ 80 sem imposto, com alíquota de 20%: preço = 80 ÷ (1 − 0,20) = R$ 100, e o ICMS é R$ 20. Aplicar 20% sobre 80 daria R$ 16 e estaria errado.") +
        "<p>Entram na base: seguros, juros e demais importâncias pagas, descontos <b>condicionais</b> e o frete cobrado pelo próprio remetente. Fica fora o desconto <b>incondicional</b>.</p>" + ex("o desconto de 10% dado na nota, sem exigência, reduz a base. O desconto de 5% que depende de pagar até o dia 10 não reduz.") +
        "<p><b>IPI fora da base:</b> só quando três condições aparecem juntas: operação entre contribuintes, produto destinado a industrialização ou comercialização, e fato gerador dos dois impostos.</p>" + ex("fábrica vende televisor à loja para revenda: o IPI fica fora. Se vende direto ao consumidor, o IPI entra na base do ICMS.") +
        "<table><tr><th>Alíquota</th><th>Quando</th><th>Exemplo</th></tr><tr><td>20%</td><td>Regra geral interna do DF, desde janeiro de 2024 (Lei 7.326/2023)</td><td>Venda de roupa em Brasília a morador do DF.</td></tr><tr><td>12%</td><td>Saída do DF para qualquer outro estado</td><td>Atacadista do DF vende a uma loja de Goiânia.</td></tr><tr><td>7%</td><td>Entrada no DF vinda do Sul e do Sudeste, exceto Espírito Santo</td><td>Fábrica paulista vende a loja de Brasília.</td></tr><tr><td>4%</td><td>Operação interestadual com importado (Resolução do Senado 13/2012)</td><td>Eletrônico importado revendido de Santa Catarina ao DF.</td></tr></table>" +
        "<p><b>DIFAL</b> é a diferença entre a alíquota interna do destino e a interestadual, devida ao estado de destino.</p>" + ex("loja de São Paulo vende a consumidor de Brasília: 20% − 7% = 13% ficam com o DF. Se o consumidor não é contribuinte, quem recolhe é o remetente. Se é contribuinte, recolhe o destinatário.") +
        dica("há mercadorias com alíquota própria e um adicional de 2% do fundo de combate à pobreza sobre supérfluos. Confira os percentuais no art. 46 do RICMS atualizado antes da prova.")],
      ["Não cumulatividade e créditos",
        lei("<b>CF, art. 155, § 2º, I</b>: o imposto será não cumulativo, compensando-se o que for devido em cada operação com o montante cobrado nas anteriores.") +
        "<p><b>Não cumulatividade</b> é o abatimento do ICMS pago na compra do ICMS devido na venda.</p>" + ex("a loja compra por R$ 1.000 com ICMS de R$ 200 e vende por R$ 1.500 com ICMS de R$ 300. Recolhe 300 − 200 = R$ 100.") +
        "<table><tr><th>Entrada</th><th>Crédito</th><th>Exemplo</th></tr><tr><td>Mercadoria para revenda ou insumo</td><td>Imediato</td><td>Farinha comprada pela padaria.</td></tr><tr><td>Ativo permanente</td><td>1/48 por mês</td><td>Forno com ICMS de R$ 4.800: R$ 100 por mês, durante 48 meses.</td></tr><tr><td>Uso e consumo</td><td>Só a partir de 1º/1/2033 (LC 171/2019)</td><td>Material de limpeza do escritório: hoje não gera crédito.</td></tr><tr><td>Energia elétrica</td><td>Só se consumida na industrialização, revendida como energia ou ligada à exportação</td><td>Indústria credita a energia da produção. A loja de roupas não credita.</td></tr></table>" +
        "<p><b>Isenção ou não incidência:</b> salvo lei em contrário, não gera crédito para a operação seguinte e obriga a estornar o crédito anterior. A exportação é a exceção: mantém o crédito.</p>" + ex("compra tributada de R$ 50 de ICMS e saída isenta: os R$ 50 devem ser estornados. Se a saída for exportação, os R$ 50 permanecem.") +
        "<p><b>Decadência do crédito:</b> cinco anos da emissão do documento fiscal.</p>" + ex("nota emitida em 10/3/2021 e não aproveitada: o direito acaba em março de 2026.") +
        dica("redução de base de cálculo equivale a isenção parcial, então o crédito é estornado na mesma proporção, salvo lei que o mantenha.")],
      ["Benefícios fiscais, obrigações acessórias e transição",
        "<p><b>Benefício fiscal de ICMS</b> depende de convênio no CONFAZ (LC 24/1975): decisão <b>unânime</b> dos presentes para conceder e de <b>quatro quintos</b> para revogar.</p>" + ex("o DF não pode, só por lei própria, isentar os móveis fabricados aqui. Sem convênio, o benefício é inconstitucional.") +
        "<table><tr><th>Figura</th><th>O que é</th><th>Exemplo</th></tr><tr><td>Isenção</td><td>A lei dispensa o pagamento</td><td>Convênio que isenta um equipamento hospitalar.</td></tr><tr><td>Redução de base</td><td>Parte do valor não é tributada</td><td>Base de R$ 100 reduzida a R$ 60: ICMS de 20% cai de 20 para 12.</td></tr><tr><td>Crédito presumido</td><td>Crédito fixado em lei, sem relação com a compra real</td><td>Crédito de 5% das saídas, no lugar dos créditos das notas.</td></tr><tr><td>Diferimento</td><td>Adia o pagamento para etapa futura; não é dispensa</td><td>O leite cru sai sem ICMS, que é pago pelo laticínio.</td></tr></table>" +
        "<p><b>Obrigação acessória</b> é o dever de fazer ou não fazer no interesse da fiscalização. Existe mesmo sem imposto a pagar.</p>" + ex("a empresa com todas as vendas isentas continua obrigada a ter inscrição no Cadastro Fiscal do DF, emitir NF-e e entregar a EFD.") +
        "<p><b>Transição da Reforma:</b> o ICMS é reduzido entre 2029 e 2032 e extinto em 2033, substituído pelo IBS.</p>" + ex("de 2029 a 2032 as alíquotas do ICMS caem para 90%, 80%, 70% e 60% do valor atual. Uma alíquota de 20% seria de 18% em 2029.")]
    ],
    pontos: [
      ["transf", "Transferência entre estabelecimentos do mesmo dono paga ICMS?", "Não. Falta a mudança de titularidade (ADC 49, Súmula 166 do STJ, LC 204/2023). O crédito das operações anteriores é preservado.", "Rede leva televisores do depósito no SIA para a loja de Ceilândia: não há fato gerador."],
      ["import", "Pessoa física que importa para uso próprio deve ICMS?", "Sim. A incidência alcança quem não é contribuinte habitual, qualquer que seja a finalidade. O fato gerador ocorre no desembaraço aduaneiro.", "Médica importa aparelho para o consultório e paga ICMS no desembaraço."],
      ["naoinc", "Quais são as não incidências mais cobradas?", "Exportação, livros e periódicos, ouro ativo financeiro, arrendamento mercantil e salvados de sinistro.", "Leasing de caminhão não paga ICMS. A venda do caminhão ao arrendatário no fim do contrato paga."],
      ["st", "Como se calcula o ICMS por substituição para frente?", "Base presumida (preço com margem agregada) vezes a alíquota interna, menos o ICMS próprio do substituto.", "Preço 100, margem 40%, alíquota 20%: 140 × 20% − 20 = 8."],
      ["difer", "Diferimento é o mesmo que isenção?", "Não. No diferimento o imposto existe e o pagamento é adiado para etapa posterior. Na isenção o pagamento é dispensado.", "O leite sai do produtor sem recolhimento e o laticínio paga depois."],
      ["dentro", "O que é o cálculo por dentro?", "O ICMS integra a própria base. Preço = valor sem imposto ÷ (1 − alíquota).", "80 ÷ 0,80 = 100. O ICMS é 20, e não 16."],
      ["desc", "Qual desconto reduz a base do ICMS?", "Só o incondicional, que não depende de evento futuro.", "10% de desconto na nota reduz a base. 5% para quem pagar até o dia 10 não reduz."],
      ["ipi", "Quando o IPI fica fora da base do ICMS?", "Quando a operação é entre contribuintes, o produto se destina a industrialização ou comercialização, e há fato gerador dos dois impostos.", "Fábrica vende à loja para revenda: IPI fora. Vende ao consumidor: IPI dentro."],
      ["difal", "Quem recolhe o DIFAL?", "O remetente, se o destinatário não é contribuinte. O destinatário, se é contribuinte. O valor fica com o estado de destino.", "Loja paulista vende a pessoa física de Brasília: a loja recolhe 20% − 7% = 13% ao DF."],
      ["inter", "Quais alíquotas interestaduais envolvem o DF?", "Saída do DF: 12%. Entrada do Sul e Sudeste, exceto ES: 7%. Entrada das demais regiões e do ES: 12%. Importados: 4%.", "Do Paraná para o DF, 7%. Do Espírito Santo para o DF, 12%."],
      ["ativo", "Como se credita o ICMS do ativo permanente?", "Em 48 parcelas mensais, na proporção das saídas tributadas.", "ICMS de 4.800 no forno: 100 por mês. Se metade das saídas é isenta, aproveita 50."],
      ["estorno", "Saída isenta mantém o crédito da entrada?", "Em regra não: estorna-se. A exportação mantém o crédito.", "Compra com 50 de crédito e saída isenta: estorna 50. Exportação: conserva 50."],
      ["confaz", "Qual o quórum do CONFAZ?", "Unanimidade dos presentes para conceder e quatro quintos para revogar benefício.", "Um único estado presente que vote contra impede a isenção."]
    ],
    mapa: ["ICMS no DF", [
      ["Incidência", [["Mercadorias", [["Exige troca de dono"], ["Transferência entre filiais não paga"]]], ["Transporte", [["Entre estados ou municípios"], ["Dentro do DF: ISS"]]], ["Comunicação onerosa"], ["Importação", [["Até pessoa física"], ["Fato gerador no desembaraço"]]]]],
      ["Não incidência", [["Exportação (mantém crédito)"], ["Livros e periódicos"], ["Ouro ativo financeiro: IOF"], ["Leasing, salvo venda final"], ["Salvados de sinistro"]]],
      ["Sujeito passivo", [["Contribuinte: habitualidade ou volume"], ["Responsável: transportador sem nota"], ["Substituição", [["Para trás: diferimento"], ["Concomitante: frete"], ["Para frente: margem agregada"], ["Restitui se a base real for menor"]]]]],
      ["Base de cálculo", [["Por dentro: ÷ (1 − alíquota)"], ["Entra: frete do remetente, juros, desconto condicional"], ["Sai: desconto incondicional"], ["IPI fora com 3 condições"]]],
      ["Alíquotas", [["Interna geral 20%"], ["Saída interestadual 12%"], ["Do Sul e Sudeste, exceto ES: 7%"], ["Importado 4%"], ["DIFAL", [["Consumidor comum: remetente paga"], ["Contribuinte: destinatário paga"]]]]],
      ["Créditos", [["Revenda e insumo: imediato"], ["Ativo: 48 parcelas"], ["Uso e consumo: 2033"], ["Isenção: estorna"], ["Prazo de 5 anos"]]],
      ["Benefícios", [["Convênio CONFAZ"], ["Conceder: unanimidade"], ["Revogar: quatro quintos"]]],
      ["Transição", [["Redução de 2029 a 2032"], ["Extinção em 2033: IBS"]]]
    ]]
  };

  C["AUD.normas"] = {
    secoes: [
      ["Objetivo da auditoria e asseguração (NBC TA 200)",
        "<p><b>Auditoria independente</b> aumenta o grau de confiança dos usuários nas demonstrações contábeis, por meio de uma opinião sobre se elas foram elaboradas, em todos os aspectos relevantes, conforme a estrutura de relatório financeiro aplicável.</p>" + ex("o banco que vai emprestar a uma empresa confia mais no balanço examinado por um auditor sem vínculo com ela.") +
        "<p><b>Segurança razoável</b> é um nível alto, mas não absoluto, de segurança.</p>" + ex("o auditor testa 80 de 5.000 notas. Pode deixar passar um erro relevante mesmo trabalhando bem, porque há amostragem, julgamento e fraude ocultada.") +
        "<table><tr><th>Administração</th><th>Auditor</th></tr><tr><td>Elabora as demonstrações</td><td>Emite opinião sobre elas</td></tr><tr><td>Mantém o controle interno</td><td>Entende o controle para planejar testes</td></tr><tr><td>Previne e detecta fraude em primeiro lugar</td><td>Busca segurança razoável de que não há distorção relevante, por fraude ou erro</td></tr></table>" + ex("se o caixa foi desviado por falta de conferência, a responsabilidade primária é da administração, não do auditor.") +
        "<p><b>Ceticismo profissional</b> é a postura questionadora e alerta para indícios de distorção.</p>" + ex("o cliente entrega um extrato em PDF com fontes diferentes. O auditor cético confirma o saldo direto com o banco.") +
        "<p><b>Julgamento profissional</b> é aplicar treinamento e experiência para decidir em cada caso.</p>" + ex("definir se a materialidade será 5% do lucro ou 1% da receita.") +
        dica("a opinião não garante a viabilidade futura da empresa nem a eficiência da administração.")],
      ["Ética e independência (NBC PG 100 e NBC PA 400)",
        "<table><tr><th>Princípio</th><th>Significado</th><th>Exemplo de violação</th></tr><tr><td>Integridade</td><td>Ser franco e honesto</td><td>Assinar relatório que sabe ser enganoso.</td></tr><tr><td>Objetividade</td><td>Não deixar interesse ou influência afetar o julgamento</td><td>Aliviar o parecer para agradar um amigo.</td></tr><tr><td>Competência e devido zelo</td><td>Manter conhecimento e agir com diligência</td><td>Auditar banco sem conhecer as normas do setor.</td></tr><tr><td>Confidencialidade</td><td>Não divulgar informação do cliente sem autorização ou dever legal</td><td>Contar o lucro ainda não publicado a um parente.</td></tr><tr><td>Comportamento profissional</td><td>Cumprir leis e não desacreditar a profissão</td><td>Fazer propaganda exagerada dos serviços.</td></tr></table>" +
        "<p><b>Independência</b> tem duas faces. A <b>de pensamento</b> é o estado mental que permite opinar sem influência. A <b>aparência</b> é evitar situações que façam um terceiro informado duvidar do auditor.</p>" + ex("o auditor é imparcial, mas a esposa é diretora financeira do cliente: pode ter independência de pensamento, porém não a aparente.") +
        "<table><tr><th>Ameaça</th><th>Exemplo</th></tr><tr><td>Interesse próprio</td><td>Auditor possui ações do cliente.</td></tr><tr><td>Autorrevisão</td><td>Auditor examina a contabilidade que ele mesmo fez.</td></tr><tr><td>Defesa do interesse do cliente</td><td>Auditor representa o cliente em um litígio.</td></tr><tr><td>Familiaridade</td><td>Dez anos com o mesmo cliente e amizade com o diretor.</td></tr><tr><td>Intimidação</td><td>Cliente ameaça trocar de auditor se houver ressalva.</td></tr></table>" +
        dica("salvaguarda reduz a ameaça a nível aceitável, como o rodízio do sócio. Se nada reduzir, o auditor recusa ou encerra o trabalho.")],
      ["Risco, materialidade e documentação (NBC TA 200, 320 e 230)",
        "<p><b>Risco de auditoria</b> é o de expressar opinião inadequada quando as demonstrações têm distorção relevante. Risco de auditoria = risco inerente × risco de controle × risco de detecção.</p>" + ex("aceita-se 5% de risco. Inerente de 80% e controle de 50% dão 40% de distorção relevante. O risco de detecção máximo é 5% ÷ 40% = 12,5%, o que exige mais testes.") +
        "<table><tr><th>Risco</th><th>Origem</th><th>Exemplo</th></tr><tr><td>Inerente</td><td>Natureza da conta, antes dos controles</td><td>Estoque de joias, fácil de furtar e difícil de avaliar.</td></tr><tr><td>De controle</td><td>Falha do controle interno em prevenir ou detectar</td><td>A mesma pessoa compra, recebe e paga.</td></tr><tr><td>De detecção</td><td>Falha dos procedimentos do auditor</td><td>Amostra pequena que não alcançou a nota falsa.</td></tr></table>" +
        dica("inerente e controle são da entidade: o auditor avalia, mas não altera. Só o de detecção ele controla, e a relação é inversa: quanto maior o risco de distorção, menor deve ser o de detecção.") +
        "<p><b>Materialidade</b> é o valor a partir do qual a distorção pode influenciar decisões dos usuários.</p>" + ex("erro de R$ 1 mil em lucro de R$ 50 milhões é irrelevante. O mesmo erro pode importar se transformar prejuízo em lucro.") +
        "<p><b>Materialidade para execução</b> é um valor menor, usado nos testes para que erros pequenos somados não ultrapassem o total.</p>" + ex("materialidade de R$ 500 mil e de execução de R$ 375 mil.") +
        "<p><b>Documentação</b> (papéis de trabalho) é o registro dos procedimentos, evidências e conclusões. Pertence ao auditor. O arquivo final é montado em até 60 dias da data do relatório e guardado por no mínimo 5 anos.</p>" + ex("relatório de 15/3: o arquivo deve estar fechado até 14/5. Depois disso, nada é excluído antes do fim da retenção.")],
      ["Relatório e tipos de opinião (NBC TA 700, 701, 705 e 706)",
        "<p>A <b>opinião não modificada</b> é emitida quando as demonstrações estão corretas em todos os aspectos relevantes. As modificadas são três:</p>" +
        "<table><tr><th>Situação</th><th>Relevante, mas não generalizado</th><th>Relevante e generalizado</th></tr><tr><td>Há distorção comprovada</td><td>Com ressalva</td><td>Adversa</td></tr><tr><td>Faltou evidência suficiente</td><td>Com ressalva</td><td>Abstenção</td></tr></table>" +
        ex("<br><i>Ressalva:</i> estoque superavaliado em valor relevante, restrito a essa conta.<br><i>Adversa:</i> controladora não consolidou as controladas, o que distorce quase todo o balanço.<br><i>Abstenção:</i> incêndio destruiu os registros e não há como auditar.") +
        "<p><b>Parágrafo de ênfase</b> chama atenção para assunto <b>já divulgado</b> e fundamental ao entendimento. Não modifica a opinião.</p>" + ex("a nota explicativa descreve um processo judicial de resultado incerto e o auditor aponta o leitor para essa nota.") +
        "<p><b>Outros assuntos</b> trata de tema <b>não divulgado</b> nas demonstrações, mas relevante para entender a auditoria.</p>" + ex("informar que o ano anterior foi examinado por outro auditor.") +
        "<p><b>Principais assuntos de auditoria</b> são os mais significativos do trabalho. Obrigatórios em companhias listadas.</p>" + ex("o teste de recuperabilidade do ágio, que exigiu muitas estimativas.") +
        dica("incerteza relevante sobre continuidade operacional, se bem divulgada, vai em seção própria e a opinião não é modificada. Se a divulgação for inadequada, cabe ressalva ou opinião adversa.")]
    ],
    pontos: [
      ["razoavel", "Segurança razoável é absoluta?", "Não. É alta, mas limitada por amostragem, julgamento e natureza da evidência.", "Testar 80 de 5.000 notas pode não revelar uma nota falsa."],
      ["fraude", "Quem responde primeiro por prevenir fraude?", "A administração e a governança. O auditor busca segurança razoável de que não há distorção relevante.", "Desvio de caixa por falta de conferência é falha primária da administração."],
      ["cetic", "O que é ceticismo profissional?", "Postura questionadora, alerta a indícios de erro ou fraude e crítica quanto à evidência.", "Confirmar o saldo com o banco ao receber um extrato suspeito."],
      ["aparente", "Independência de pensamento e aparente são a mesma coisa?", "Não. A primeira é estado mental. A segunda é não dar motivo para um terceiro informado duvidar.", "Esposa diretora financeira do cliente quebra a independência aparente."],
      ["autorrev", "O que é ameaça de autorrevisão?", "O auditor avaliar trabalho feito por ele ou por sua firma.", "Auditar a contabilidade que o próprio escritório preparou."],
      ["riscos", "Quais riscos o auditor não altera?", "O inerente e o de controle, que pertencem à entidade. Ele só ajusta o de detecção.", "Controle fraco leva o auditor a aumentar os testes, não a consertar o controle."],
      ["inversa", "Qual a relação entre risco de distorção e de detecção?", "Inversa, para um mesmo risco de auditoria.", "Risco de distorção de 40% e de auditoria de 5%: detecção de 12,5%. Com 20%, a detecção sobe a 25%."],
      ["mater", "Materialidade é só valor?", "Não. Considera valor e natureza, conforme a necessidade dos usuários.", "Erro pequeno que transforma prejuízo em lucro é relevante."],
      ["docs", "Quais os prazos da documentação?", "Até 60 dias da data do relatório para montar o arquivo e no mínimo 5 anos de guarda.", "Relatório em 15/3: arquivo até 14/5."],
      ["adversa", "Quando a opinião é adversa?", "Há evidência suficiente de distorção relevante e generalizada.", "Controladora que não consolidou as controladas."],
      ["abst", "Quando há abstenção de opinião?", "Falta evidência suficiente e os efeitos possíveis são relevantes e generalizados.", "Incêndio destruiu os registros contábeis."],
      ["enfase", "Ênfase modifica a opinião?", "Não. Destaca assunto já divulgado. Se não foi divulgado, usa-se Outros assuntos.", "Apontar a nota explicativa sobre um processo judicial."]
    ],
    mapa: ["Normas do auditor independente", [
      ["Objetivo", [["Opinião sobre as demonstrações"], ["Segurança razoável, não absoluta"], ["Administração elabora e controla"], ["Postura", [["Ceticismo"], ["Julgamento profissional"]]]]],
      ["Ética", [["Integridade"], ["Objetividade"], ["Competência e zelo"], ["Confidencialidade"], ["Comportamento profissional"]]],
      ["Independência", [["De pensamento"], ["Aparente"], ["Ameaças", [["Interesse próprio: ações"], ["Autorrevisão: auditou o que fez"], ["Defesa do cliente: litígio"], ["Familiaridade: longa relação"], ["Intimidação: pressão"]]], ["Salvaguardas ou recusa"]]],
      ["Risco", [["Inerente (entidade)"], ["Controle (entidade)"], ["Detecção (auditor)"], ["Relação inversa"]]],
      ["Materialidade", [["Influi na decisão do usuário"], ["Valor e natureza"], ["De execução: menor"]]],
      ["Documentação", [["Pertence ao auditor"], ["60 dias para montar"], ["5 anos de guarda"]]],
      ["Relatório", [["Não modificada"], ["Ressalva: não generalizado"], ["Adversa: distorção generalizada"], ["Abstenção: sem evidência"], ["Ênfase: já divulgado"], ["Outros assuntos: não divulgado"]]]
    ]]
  };

  C["CG.bp"] = {
    secoes: [
      ["Estrutura do balanço e ativo circulante",
        "<p><b>Balanço Patrimonial</b> mostra a posição patrimonial e financeira em uma data. É estático. Ativo = Passivo + PL.</p>" + ex("em 31/12 a empresa tem R$ 500 em bens e direitos e R$ 300 em obrigações. O PL é R$ 200.") +
        "<p>O <b>ativo</b> aparece em ordem decrescente de <b>liquidez</b> e o <b>passivo</b>, em ordem decrescente de <b>exigibilidade</b>.</p>" + ex("caixa vem antes de estoque, que vem antes de imóvel. Fornecedores vêm antes de financiamento de longo prazo.") +
        "<p><b>Ativo circulante</b> reúne disponibilidades, direitos realizáveis até o fim do exercício seguinte e despesas antecipadas.</p>" + ex("no balanço de 31/12/2026, duplicata que vence em 10/11/2027 é circulante. A que vence em 5/1/2028 é não circulante. Seguro pago por 12 meses é despesa antecipada.") +
        dica("se o ciclo operacional for maior que 12 meses, ele define o curto prazo. Em um estaleiro com ciclo de 24 meses, o navio em construção é circulante.")],
      ["Ativo não circulante",
        "<table><tr><th>Grupo</th><th>O que entra</th><th>Exemplo</th></tr><tr><td>Realizável a longo prazo</td><td>Direitos após o exercício seguinte e créditos não usuais com partes relacionadas</td><td>Empréstimo a um diretor, mesmo com vencimento em 3 meses.</td></tr><tr><td>Investimentos</td><td>Participações permanentes e bens fora da atividade</td><td>Ações de controlada; terreno alugado a terceiros.</td></tr><tr><td>Imobilizado</td><td>Bens corpóreos usados na atividade</td><td>Máquina da fábrica, inclusive a de leasing que transfere riscos e controle.</td></tr><tr><td>Intangível</td><td>Bens incorpóreos identificáveis</td><td>Marca comprada, software e patente.</td></tr></table>" +
        dica("o mesmo bem muda de grupo conforme o uso. Um imóvel é estoque na construtora que o vende, imobilizado na loja que o ocupa e investimento para quem o aluga.") +
        "<p><b>Contas retificadoras do ativo</b> têm saldo credor e reduzem o ativo.</p>" + ex("máquina de R$ 100 mil com depreciação acumulada de R$ 30 mil aparece por R$ 70 mil. Outras: PECLD e amortização acumulada.")],
      ["Passivo e provisões",
        "<p><b>Passivo circulante</b> são obrigações que vencem até o fim do exercício seguinte. As demais ficam no <b>não circulante</b>.</p>" + ex("financiamento de R$ 60 mil em 60 parcelas mensais iguais, em 31/12: 12 parcelas (R$ 12 mil) no circulante e 48 (R$ 48 mil) no não circulante.") +
        "<p><b>Provisão</b> (CPC 25) é passivo de prazo ou valor incerto. Reconhece-se quando há obrigação presente, saída <b>provável</b> de recursos e estimativa confiável.</p>" +
        "<table><tr><th>Chance de perda</th><th>Tratamento</th><th>Exemplo: ação trabalhista de R$ 50 mil</th></tr><tr><td>Provável</td><td>Reconhece e divulga</td><td>Provisão de R$ 50 mil no passivo.</td></tr><tr><td>Possível</td><td>Só divulga em nota</td><td>Passivo contingente, fora do balanço.</td></tr><tr><td>Remota</td><td>Nada</td><td>Sem registro e sem nota.</td></tr></table>" +
        dica("ativo contingente só é divulgado se a entrada for provável, e só é reconhecido se for praticamente certa. Duplicatas descontadas são classificadas como passivo, porque a empresa mantém o risco do crédito.")],
      ["Patrimônio líquido e critérios de avaliação",
        lei("<b>Lei 6.404/1976, art. 178, § 2º, III</b>: capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, ações em tesouraria e prejuízos acumulados.") +
        "<table><tr><th>Conta</th><th>Exemplo</th></tr><tr><td>Reserva de capital</td><td>Ação de valor nominal R$ 1 vendida por R$ 3: R$ 2 de ágio vão para a reserva, sem passar pelo resultado.</td></tr><tr><td>Reserva legal</td><td>Lucro de R$ 200 mil: 5% = R$ 10 mil, até a reserva atingir 20% do capital.</td></tr><tr><td>Ajustes de avaliação patrimonial</td><td>Variação de instrumento financeiro a valor justo que a norma manda registrar em outros resultados abrangentes.</td></tr><tr><td>Ações em tesouraria</td><td>Empresa recompra ações próprias por R$ 20 mil: reduz o PL em R$ 20 mil.</td></tr></table>" +
        dica("a companhia não pode manter saldo final em lucros acumulados. O lucro deve ser destinado. Só prejuízos acumulados permanecem no balanço.") +
        "<table><tr><th>Ativo</th><th>Mensuração</th><th>Exemplo</th></tr><tr><td>Estoque</td><td>Menor entre custo e valor realizável líquido</td><td>Custo 100, venda 95 e gasto de venda 5: registra 90.</td></tr><tr><td>Imobilizado</td><td>Custo menos depreciação e perdas</td><td>100 − 30 − 10 = 60.</td></tr><tr><td>Participação em controlada ou coligada</td><td>Equivalência patrimonial</td><td>Controlada lucra 100 e a investidora tem 60%: ganho de 60.</td></tr></table>"]
    ],
    pontos: [
      ["estatico", "O balanço é estático ou dinâmico?", "Estático: mostra uma data. A DRE é dinâmica, pois mostra um período.", "Balanço em 31/12; DRE de 1º/1 a 31/12."],
      ["curto", "O que define o ativo circulante?", "Realização até o fim do exercício seguinte, ou dentro do ciclo operacional se ele for maior.", "Balanço de 31/12/2026: duplicata de 10/11/2027 é circulante."],
      ["diretor", "Empréstimo de 3 meses a diretor vai para onde?", "Realizável a longo prazo, por ser crédito não usual com parte relacionada, qualquer que seja o prazo.", "R$ 5 mil emprestados ao diretor em dezembro para pagar em março."],
      ["imovel", "Onde se classifica um imóvel?", "Depende do uso: venda é estoque, uso próprio é imobilizado, aluguel é investimento.", "O mesmo prédio é estoque para a construtora e imobilizado para o supermercado."],
      ["retif", "O que são contas retificadoras do ativo?", "Contas de saldo credor que reduzem o ativo.", "Depreciação acumulada de 30 leva a máquina de 100 para 70."],
      ["prov", "Quando reconhecer provisão?", "Obrigação presente, saída provável e estimativa confiável.", "Ação trabalhista com perda provável de R$ 50 mil."],
      ["conting", "O que fazer com a perda possível?", "Divulgar em nota explicativa como passivo contingente, sem reconhecer.", "Advogado avalia a perda como possível: só nota."],
      ["legal", "Como se calcula a reserva legal?", "5% do lucro líquido, até a reserva chegar a 20% do capital social.", "Lucro 200 mil, capital 100 mil e reserva de 15 mil: o limite é 20 mil, então destina só 5 mil."],
      ["agio", "Ágio na emissão de ações passa pelo resultado?", "Não. Vai para reserva de capital, no PL.", "Ação de R$ 1 vendida por R$ 3: R$ 2 em reserva."],
      ["tesour", "Ações em tesouraria são ativo?", "Não. São conta redutora do PL.", "Recompra por 20 mil reduz caixa e PL em 20 mil."],
      ["estoque", "Como se avalia o estoque?", "Pelo menor entre o custo e o valor realizável líquido.", "Custo 100; venda 95 menos despesa 5: registra 90."],
      ["desc", "Onde ficam as duplicatas descontadas?", "No passivo, pois a empresa mantém o risco e a operação funciona como empréstimo.", "Desconta R$ 10 mil no banco e continua responsável se o cliente não pagar."]
    ],
    mapa: ["Balanço Patrimonial", [
      ["Ativo circulante", [["Disponibilidades"], ["Clientes até o exercício seguinte"], ["Estoques"], ["Despesas antecipadas"], ["Ciclo operacional maior prevalece"]]],
      ["Ativo não circulante", [["Realizável a longo prazo", [["Partes relacionadas, qualquer prazo"]]], ["Investimentos", [["Participações permanentes"], ["Imóvel alugado"]]], ["Imobilizado: corpóreo em uso"], ["Intangível: marca, software"]]],
      ["Retificadoras", [["PECLD"], ["Depreciação acumulada"], ["Amortização acumulada"]]],
      ["Passivo", [["Circulante: até o exercício seguinte"], ["Não circulante"], ["Provisões", [["Provável: reconhece"], ["Possível: nota"], ["Remota: nada"]]], ["Duplicatas descontadas"]]],
      ["Patrimônio líquido", [["Capital social"], ["Reservas de capital: ágio"], ["Ajustes de avaliação"], ["Reservas de lucros", [["Legal: 5% até 20% do capital"]]], ["Ações em tesouraria (−)"], ["Prejuízos acumulados (−)"]]],
      ["Avaliação", [["Estoque: menor valor"], ["Imobilizado: custo − depreciação"], ["Controladas: equivalência"]]]
    ]]
  };

  C["DT.princ"] = {
    secoes: [
      ["Legalidade e isonomia",
        "<p><b>Legalidade</b> (CF, art. 150, I): só a lei cria ou aumenta tributo.</p>" + ex("decreto do governador não pode criar uma taxa nem subir a alíquota do IPVA.") +
        "<table><tr><th>Exige lei</th><th>Não exige lei</th></tr><tr><td>Criar, extinguir, aumentar e reduzir tributo</td><td>Atualizar a base pela inflação oficial (CTN, art. 97, § 2º)</td></tr><tr><td>Definir fato gerador, base e alíquota</td><td>Mudar o prazo de recolhimento</td></tr><tr><td>Fixar penalidades, isenção e anistia</td><td>Criar obrigação acessória (basta a legislação tributária)</td></tr></table>" + ex("corrigir a planta do IPTU em 4%, igual à inflação, pode ser por decreto. Subir 10% com inflação de 4% exige lei (Súmula 160 do STJ), salvo se a lei municipal já fixou os critérios de atualização, como permite a EC 132/2023.") +
        "<p><b>Exceções:</b> o Executivo altera, nos limites da lei, as alíquotas de <abbr title='Imposto de Importação (federal)'>II</abbr>, IE, IPI e IOF. A CIDE-combustíveis pode ser reduzida e restabelecida, e o ICMS monofásico sobre combustíveis é definido por convênio dos estados.</p>" + ex("decreto presidencial sobe a alíquota do <abbr title='Imposto de Importação (federal)'>II</abbr> de carros elétricos dentro do limite legal.") +
        "<p><b>Isonomia</b> (art. 150, II) proíbe tratamento desigual entre contribuintes em situação equivalente.</p>" + ex("lei que isenta de IR só os juízes é inconstitucional. Isentar quem ganha até certo valor é válido, pois a situação econômica é diferente.") +
        "<p><b>Capacidade contributiva</b> (art. 145, § 1º) gradua os impostos conforme a riqueza, sempre que possível.</p>" + ex("IR progressivo e ITCD progressivo, obrigatório desde a EC 132/2023.")],
      ["Irretroatividade e anterioridades",
        "<p><b>Irretroatividade</b> (art. 150, III, a): a lei não alcança fatos geradores anteriores à sua vigência.</p>" + ex("lei de 10/5 que aumenta o ITBI não atinge a venda registrada em 2/5.") +
        "<p><b>Anterioridade anual</b> (alínea b): não se cobra no mesmo exercício em que a lei que criou ou aumentou o tributo foi publicada. <b>Noventena</b> (alínea c): não se cobra antes de 90 dias da publicação. Em regra as duas se somam e vale a data mais distante.</p>" + ex("lei publicada em 20/12/2026 aumenta o ICMS. A anual permitiria 1º/1/2027 e a noventena só libera em 20/3/2027: vale 20/3/2027.") +
        "<table><tr><th>Tributo</th><th>Anual</th><th>Noventena</th><th>Exemplo de lei publicada em 15/12</th></tr><tr><td>II, IE, IOF, imposto extraordinário de guerra, empréstimo compulsório de guerra ou calamidade</td><td>Não</td><td>Não</td><td>IOF maior vale já.</td></tr><tr><td>IPI, contribuições para a seguridade, restabelecimento de CIDE e ICMS-combustíveis</td><td>Não</td><td>Sim</td><td>IPI maior vale 90 dias depois.</td></tr><tr><td>IR; base de cálculo de IPTU e IPVA</td><td>Sim</td><td>Não</td><td>Nova base do IPVA vale em 1º/1.</td></tr><tr><td>Demais, como ICMS, ISS, ITBI, ITCD e taxas</td><td>Sim</td><td>Sim</td><td>Taxa nova vale em 15/3.</td></tr></table>" +
        dica("a exceção do IPVA e do IPTU é só para a <b>base de cálculo</b>. Aumento de <b>alíquota</b> respeita as duas. E mudar o prazo de pagamento não se sujeita à anterioridade (Súmula Vinculante 50).") +
        "<p><b>Medida provisória</b> que aumenta imposto só vale no ano seguinte se for convertida em lei até 31/12, exceto <abbr title='Imposto de Importação (federal)'>II</abbr>, IE, IPI, IOF e imposto de guerra.</p>" + ex("MP de outubro sobe o IR e só é convertida em fevereiro: o aumento vale apenas no exercício seguinte ao da conversão.")],
      ["Não confisco, liberdade de tráfego e demais princípios",
        "<p><b>Não confisco</b> (art. 150, IV) proíbe tributo que consuma o patrimônio ou a renda. Vale também para multas.</p>" + ex("multa punitiva de 200% do imposto é confiscatória. O CTN (art. 113-A, incluído pela LC 236/2026) limita a multa a 75% do tributo em regra, 100% com dolo, fraude, sonegação ou conluio e 150% na reincidência. O STF limita a moratória a 20% (Tema 816).") +
        "<p><b>Liberdade de tráfego</b> (art. 150, V) proíbe tributo que limite a circulação entre estados ou municípios, ressalvado o pedágio.</p>" + ex("o DF não pode cobrar uma taxa de entrada de quem vem de Goiás. O pedágio da rodovia é permitido e tem natureza de preço público.") +
        "<p><b>Uniformidade geográfica</b> (art. 151, I): tributo federal é igual em todo o país, salvo incentivo para reduzir desigualdades regionais.</p>" + ex("IPI menor na Zona Franca de Manaus é válido. IR maior só para moradores do Sul não é.") +
        "<p><b>Isenção heterônoma</b> é a dada por um ente sobre tributo de outro. A União não pode concedê-la (art. 151, III).</p>" + ex("lei federal não pode isentar do ISS uma empresa de Brasília. Tratado internacional pode, porque quem o firma é a República.") +
        "<p><b>Não discriminação por procedência ou destino</b> (art. 152) vincula estados, DF e municípios.</p>" + ex("o DF não pode cobrar IPVA maior de carro importado só por ser importado.") +
        "<p><b>Princípios da EC 132/2023</b> (art. 145, § 3º): simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente.</p>" + ex("mostrar na nota quanto o consumidor paga de IBS e CBS atende à transparência.")]
    ],
    pontos: [
      ["legal", "O que decreto pode fazer sem ferir a legalidade?", "Atualizar a base pela inflação oficial, mudar prazo de recolhimento e, nos limites da lei, alterar alíquotas de <abbr title='Imposto de Importação (federal)'>II</abbr>, IE, IPI e IOF.", "Decreto corrige a planta do IPTU pela inflação de 4%."],
      ["prazo", "Mudar o prazo de recolhimento respeita a anterioridade?", "Não precisa (Súmula Vinculante 50).", "Vencimento antecipado do dia 20 para o dia 10 já no mês seguinte."],
      ["soma", "Como combinar anual e noventena?", "Aplicam-se juntas e vale a data mais distante.", "Lei de 20/12/2026 sobre ICMS: cobrança em 20/3/2027."],
      ["livre", "Quais tributos escapam das duas anterioridades?", "<abbr title='Imposto de Importação (federal)'>II</abbr>, IE, IOF, imposto extraordinário de guerra e empréstimo compulsório de guerra ou calamidade.", "IOF aumentado hoje pode ser cobrado hoje."],
      ["ipi", "O IPI respeita qual anterioridade?", "Só a noventena.", "Decreto de 1º/6 aumenta o IPI: cobra a partir de 30/8."],
      ["ir", "O IR respeita qual anterioridade?", "Só a anual.", "Lei de 30/12 aumenta o IR: vale para fatos a partir de 1º/1."],
      ["ipva", "IPVA e noventena: qual a regra?", "Base de cálculo não respeita a noventena. Alíquota respeita.", "Lei de 15/12: nova base vale em 1º/1, nova alíquota só em 15/3."],
      ["multa", "O não confisco vale para multa?", "Sim. Pelo CTN (art. 113-A), até 75% em regra, 100% com fraude e 150% na reincidência. A moratória vai até 20% (Tema 816).", "Multa de 200% sobre o ICMS sonegado é reduzida."],
      ["isonomia", "Pode haver isenção por profissão?", "Não. A Constituição proíbe distinção por ocupação profissional ou função.", "Isentar só juízes do IR é inconstitucional."],
      ["heter", "A União pode isentar tributo distrital?", "Não por lei. Tratado internacional pode, pois é firmado pela República.", "Lei federal não isenta ISS do DF. Acordo internacional pode afastar o ICMS de um produto."],
      ["mp", "MP pode aumentar imposto?", "Pode, se o tributo não exigir lei complementar. O efeito no ano seguinte exige conversão em lei até 31/12, salvo exceções.", "MP de outubro convertida em fevereiro: só no exercício seguinte ao da conversão."],
      ["ec132", "Quais princípios a EC 132/2023 incluiu?", "Simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente.", "Valor do IBS destacado na nota: transparência."]
    ],
    mapa: ["Princípios tributários", [
      ["Legalidade", [["Criar e aumentar: lei"], ["Decreto pode", [["Atualizar pela inflação"], ["Mudar prazo de pagamento"]]], ["Exceções: <abbr title='Imposto de Importação (federal)'>II</abbr>, IE, IPI, IOF"]]],
      ["Isonomia", [["Sem privilégio por profissão"], ["Capacidade contributiva"], ["ITCD progressivo"]]],
      ["Irretroatividade", [["Só fatos após a vigência"]]],
      ["Anterioridade", [["Nenhuma: <abbr title='Imposto de Importação (federal)'>II</abbr>, IE, IOF, guerra"], ["Só noventena: IPI e seguridade"], ["Só anual: IR; base de IPTU e IPVA"], ["As duas: ICMS, ISS, taxas"], ["Prazo de pagamento está fora"]]],
      ["Não confisco", [["Multa: 75%, 100% com fraude, 150% na reincidência"], ["Multa moratória: 20%"]]],
      ["Liberdade de tráfego", [["Pedágio permitido"]]],
      ["Limites da União", [["Uniformidade geográfica"], ["Sem isenção heterônoma", [["Tratado pode"]]]]],
      ["EC 132/2023", [["Simplicidade"], ["Transparência"], ["Justiça tributária"], ["Cooperação"], ["Meio ambiente"]]]
    ]]
  };

  C["CC.class"] = {
    secoes: [["Gastos, custos, despesas e classificação",
      "<table><tr><th>Termo</th><th>Definição</th><th>Exemplo em uma padaria</th></tr><tr><td>Gasto</td><td>Sacrifício financeiro para obter bem ou serviço</td><td>Comprar farinha a prazo.</td></tr><tr><td>Desembolso</td><td>Saída de dinheiro</td><td>Pagar a farinha 30 dias depois.</td></tr><tr><td>Investimento</td><td>Gasto ativado por benefício futuro</td><td>Forno novo e farinha em estoque.</td></tr><tr><td>Custo</td><td>Gasto usado na produção</td><td>Farinha assada e salário do padeiro.</td></tr><tr><td>Despesa</td><td>Gasto para administrar, vender ou financiar</td><td>Comissão do vendedor e juros.</td></tr><tr><td>Perda</td><td>Consumo anormal e involuntário</td><td>Farinha destruída por enchente.</td></tr></table>" +
      dica("sobra normal do processo, como a massa que gruda na forma, é custo. Só a anormal é perda e vai direto ao resultado.") +
      "<p><b>Custo direto</b> é medido em cada produto. <b>Indireto</b> precisa de rateio.</p>" + ex("a madeira da mesa é direta. O aluguel da fábrica que faz mesas e cadeiras é indireto.") +
      "<p><b>Custo fixo</b> não muda com o volume dentro de certa faixa. <b>Variável</b> acompanha o volume.</p>" + ex("aluguel de R$ 10 mil é fixo no total: com 1.000 mesas custa R$ 10 por mesa, com 2.000 custa R$ 5. A madeira de R$ 50 por mesa é variável no total e constante por unidade.") +
      "<p><b>Custo primário</b> = matéria-prima + mão de obra direta. <b>Custo de transformação</b> = mão de obra direta + custos indiretos.</p>" + ex("matéria-prima 100, mão de obra direta 60 e indiretos 40: primário 160, transformação 100 e total 200.") +
      "<p><b>Custo dos produtos vendidos</b> = estoque inicial de acabados + produção acabada − estoque final de acabados.</p>" + ex("estoque inicial 50, produção acabada 200 e final 30: custo dos vendidos de 220.")]],
    pontos: [
      ["custodesp", "Qual a diferença entre custo e despesa?", "Custo é gasto na produção. Despesa é gasto para administrar, vender ou financiar.", "Salário do padeiro é custo. Comissão do vendedor é despesa."],
      ["perda", "Perda normal e anormal têm o mesmo tratamento?", "Não. A normal integra o custo. A anormal vai ao resultado do período.", "Apara de tecido é custo. Tecido queimado em incêndio é perda."],
      ["direto", "O que torna um custo indireto?", "Precisar de rateio para chegar ao produto.", "Aluguel da fábrica dividido entre mesas e cadeiras."],
      ["fixo", "O custo fixo unitário é constante?", "Não. O total é constante e o unitário cai quando a produção sobe.", "R$ 10 mil ÷ 1.000 = 10; ÷ 2.000 = 5."],
      ["variav", "O custo variável unitário muda com o volume?", "Não. Ele é constante por unidade, e o total é que varia.", "Madeira de R$ 50 por mesa, faça 10 ou 1.000."],
      ["primario", "O que é custo primário?", "Matéria-prima mais mão de obra direta.", "100 + 60 = 160."],
      ["transf", "O que é custo de transformação?", "Mão de obra direta mais custos indiretos.", "60 + 40 = 100. A matéria-prima fica fora."],
      ["cpv", "Como se acha o custo dos produtos vendidos?", "Estoque inicial de acabados + produção acabada − estoque final.", "50 + 200 − 30 = 220."]
    ],
    mapa: ["Classificação dos custos", [
      ["Terminologia", [["Gasto: sacrifício financeiro"], ["Desembolso: pagamento"], ["Investimento: benefício futuro"], ["Custo: produção"], ["Despesa: administrar e vender"], ["Perda: anormal"]]],
      ["Quanto ao produto", [["Direto: medido no produto"], ["Indireto: rateio"]]],
      ["Quanto ao volume", [["Fixo", [["Total constante"], ["Unitário decrescente"]]], ["Variável", [["Total cresce"], ["Unitário constante"]]]]],
      ["Agrupamentos", [["Primário: matéria-prima + mão de obra"], ["Transformação: mão de obra + indiretos"]]],
      ["Custo dos vendidos", [["Inicial + produção − final"]]]
    ]]
  };

  C["DF.ppa"] = {
    secoes: [
      ["As três leis orçamentárias",
        "<table><tr><th>Lei</th><th>Função</th><th>Exemplo</th></tr><tr><td>PPA</td><td>Diretrizes, objetivos e metas, de forma regionalizada, para despesas de capital e outras delas decorrentes e para programas de duração continuada. Dura 4 anos.</td><td>Construir 10 escolas no DF em quatro anos e mantê-las depois.</td></tr><tr><td>LDO</td><td>Metas e prioridades, diretrizes de política fiscal, orientação da LOA, mudanças na legislação tributária e política das agências de fomento.</td><td>Priorizar 3 escolas no próximo ano e fixar a meta de resultado primário.</td></tr><tr><td>LOA</td><td>Estima a receita e fixa a despesa do ano.</td><td>Reservar R$ 30 milhões para as 3 escolas.</td></tr></table>" +
        "<p>Todas são leis <b>ordinárias</b>, de iniciativa <b>exclusiva do chefe do Executivo</b>.</p>" + ex("um deputado distrital não pode apresentar projeto de LOA, mas pode emendar o que o governador enviou.") +
        "<p>A LOA tem três orçamentos: <b>fiscal</b>, de <b>investimento</b> das estatais em que o ente tem maioria do capital votante, e da <b>seguridade social</b> (saúde, previdência e assistência).</p>" + ex("hospital fica na seguridade, a obra de uma estatal independente fica no investimento, e a polícia fica no fiscal.") +
        dica("os orçamentos fiscal e de investimento têm a função de reduzir desigualdades regionais. O da seguridade não tem.")],
      ["Prazos, emendas e vedações",
        "<table><tr><th>Lei</th><th>Envio (União)</th><th>Devolução</th></tr><tr><td>PPA</td><td>31/8 do 1º ano de mandato</td><td>22/12</td></tr><tr><td>LDO</td><td>15/4</td><td>17/7</td></tr><tr><td>LOA</td><td>31/8</td><td>22/12</td></tr></table>" + ex("o PPA de um presidente vale do 2º ano do mandato dele ao 1º do sucessor. Os prazos do DF estão na Lei Orgânica: confira lá.") +
        "<p><b>Emenda à LOA</b> precisa ser compatível com PPA e LDO e indicar recursos vindos de anulação de despesa, exceto pessoal, serviço da dívida e transferências constitucionais.</p>" + ex("para criar uma creche, a emenda pode cortar publicidade, mas não a folha de salários.") +
        "<p><b>Emendas impositivas:</b> individuais até 2% e de bancada até 1% da RCL. Metade das individuais vai para a saúde.</p>" + ex("com RCL de R$ 100 bilhões, individuais somam até R$ 2 bilhões, sendo R$ 1 bilhão para saúde.") +
        "<p><b>Exclusividade:</b> a LOA não trata de matéria estranha, salvo autorização para créditos suplementares e operações de crédito, inclusive ARO.</p>" + ex("não pode criar cargos nem aumentar imposto.") +
        "<p><b>Regra de ouro</b> (art. 167, III): operações de crédito não podem superar despesas de capital, salvo créditos aprovados por maioria absoluta.</p>" + ex("com R$ 100 de despesas de capital, tomar R$ 130 emprestados para pagar salários é proibido.") +
        "<p><b>Não afetação</b> (art. 167, IV): imposto não pode ser vinculado, salvo exceções como saúde, ensino, administração tributária, repartição e garantia de ARO.</p>" + ex("reservar 5% do ICMS para estradas é inconstitucional. Vincular uma taxa ao serviço dela é permitido.")]
    ],
    pontos: [
      ["ppa", "O que o PPA estabelece?", "Diretrizes, objetivos e metas, regionalizados, para despesas de capital, as delas decorrentes e programas de duração continuada.", "Construir 10 escolas em 4 anos e depois mantê-las."],
      ["ldo", "O que a LDO faz?", "Define metas e prioridades, orienta a LOA e trata de mudanças tributárias e agências de fomento.", "Escolhe quais 3 das 10 escolas saem no próximo ano."],
      ["loa", "Quais orçamentos formam a LOA?", "Fiscal, de investimento das estatais e da seguridade social.", "Hospital: seguridade. Polícia: fiscal."],
      ["inic", "De quem é a iniciativa?", "Exclusiva do chefe do Executivo. O Legislativo pode emendar.", "Deputado não apresenta LOA, mas propõe emenda."],
      ["prazos", "Quais os prazos federais?", "PPA e LOA: 31/8 a 22/12. LDO: 15/4 a 17/7.", "Sem aprovar a LDO até 17/7, a sessão legislativa não é interrompida."],
      ["emenda", "O que uma emenda não pode anular?", "Pessoal e encargos, serviço da dívida e transferências constitucionais.", "Pode cortar publicidade para criar creche, não a folha."],
      ["exclus", "Quais as exceções à exclusividade?", "Autorização para créditos suplementares e para operações de crédito, inclusive ARO.", "A LOA autoriza suplementar até 20%, mas não cria cargos."],
      ["ouro", "O que diz a regra de ouro?", "Operações de crédito não superam despesas de capital, salvo créditos aprovados por maioria absoluta.", "Emprestar 130 com capital de 100 é vedado."],
      ["afet", "A não afetação vale para taxas?", "Não. Vale para impostos.", "Taxa de lixo pode custear só a coleta. ICMS não pode ser reservado a estradas."]
    ],
    mapa: ["PPA, LDO e LOA", [
      ["PPA", [["4 anos"], ["Regionalizado"], ["Diretrizes, objetivos, metas"], ["Capital e duração continuada"]]],
      ["LDO", [["Metas e prioridades"], ["Orienta a LOA"], ["Legislação tributária"], ["Agências de fomento"]]],
      ["LOA", [["Fiscal"], ["Investimento das estatais"], ["Seguridade", [["Saúde"], ["Previdência"], ["Assistência"]]], ["Exclusividade", [["Salvo suplementares"], ["Salvo operações de crédito"]]]]],
      ["Processo", [["Iniciativa do Executivo"], ["Prazos federais", [["PPA e LOA: 31/8 a 22/12"], ["LDO: 15/4 a 17/7"]]], ["Emendas", [["Compatíveis com PPA e LDO"], ["Não cortam pessoal nem dívida"], ["Individuais 2%, bancada 1%"]]]]],
      ["Vedações", [["Regra de ouro"], ["Não afetação de impostos"], ["Despesa sem autorização"]]]
    ]]
  };
})();
