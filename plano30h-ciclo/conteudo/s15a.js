/* Semanas de 1º/4/2027 em diante, parte 1. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut15", id, o); };

  n("CEP.lei", {
    secoes: [["Aplicação da lei penal",
      p("<b>Legalidade</b>: não há crime sem lei <b>anterior</b> que o defina. Só <b>lei</b> cria crime: nem medida provisória, nem decreto, nem costume.") + ex("medida provisória não pode criar crime de sonegação.") +
      t(["Lei no tempo", "Regra", "Exemplo"], [["Nova lei <b>pior</b>", "<b>Não</b> volta ao passado", "Pena sobe hoje; fato de ontem usa a antiga"], ["Nova lei <b>melhor</b>", "<b>Volta</b>, mesmo com condenação definitiva", "Pena cai de 4 para 2"], ["<b>Abolitio criminis</b>: deixa de ser crime", "Apaga a pena e os efeitos <b>penais</b>; os <b>civis ficam</b>", "Ainda indeniza"], ["<b>Temporária ou excepcional</b>", "Vale para o fato da época, mesmo depois de acabar", "Lei durante a calamidade"], ["Crime <b>continuado ou permanente</b>", "Lei nova, mesmo pior, se veio <b>antes de acabar</b> (Súmula 711)", "Sequestro em curso"]]) + dica("juntar pedaços bons de duas leis é <b>proibido</b> (Súmula 501 do STJ). Depois da sentença definitiva, quem aplica a lei melhor é o juiz da <b>execução</b> (Súmula 611).") +
      t(["", "Teoria", "Considera"], [["<b>Lugar</b> do crime", "<b>U</b>biquidade", "Onde agiu <b>e</b> onde deu ou daria resultado"], ["<b>Tempo</b> do crime", "<b>A</b>tividade", "O momento da <b>ação</b>"]]) + dica("<b>LUTA</b>: Lugar Ubiquidade, Tempo Atividade.") + ex("aos 17 anos e 364 dias atira; a vítima morre dias depois. Era menor na ação: não responde pelo Código Penal.") +
      t(["Espaço", "Regra"], [["<b>Territorialidade</b>", "Crime no Brasil: lei brasileira, salvo tratado"], ["Embarcação e aeronave <b>públicas</b> ou a serviço do governo", "Brasil em <b>qualquer</b> lugar"], ["<b>Privadas</b> brasileiras", "Brasil no alto-mar ou espaço aéreo correspondente"]]) +
      t(["Crime no exterior", "Quais"], [["<b>Incondicionada</b>: pune mesmo que julgado lá", "Vida ou liberdade do <b>Presidente</b>; patrimônio ou fé pública dos entes; Administração, por quem a serve; <b>genocídio</b> por brasileiro ou domiciliado"], ["<b>Condicionada</b>: entrar no país, ser crime lá, caber extradição, não ter sido absolvido ou cumprido pena", "Tratado; praticado por <b>brasileiro</b>; em aeronave ou navio privado não julgado lá"]]) + p("Pena cumprida fora: <b>desconta</b>, se igual; <b>atenua</b>, se diferente.") +
      t(["Duas normas para um fato", "Vence"], [["<b>Especialidade</b>", "A especial: Lei 8.137 sobre a falsidade geral"], ["<b>Subsidiariedade</b>", "A principal; a outra é reserva"], ["<b>Consunção</b>", "O fim absorve o meio: falso usado só para sonegar"], ["Alternatividade", "Vários verbos, um crime"]]) +
      p("<b>Analogia</b>: só a <b>favor</b> do réu. <b>Prazo penal</b>: <b>inclui</b> o dia do começo; frações de dia se desprezam.") + ex("pena de 1 mês iniciada em 10/3 acaba em 9/4.") + p("<b>Norma penal em branco</b>: precisa de complemento, como a lista de drogas.")]],
    pontos: [
      ["leg", "Medida provisória cria crime?", "Não: só lei.", "Legalidade."],
      ["ben", "Lei melhor alcança condenado?", "Sim, sempre.", "Juiz da execução."],
      ["abo", "Efeitos civis na abolitio criminis?", "Permanecem.", "Indenizar."],
      ["711", "Lei pior no crime permanente?", "Aplica, se veio antes do fim.", "Sequestro."],
      ["luta", "LUTA?", "Lugar ubiquidade, tempo atividade.", "Ação e resultado."],
      ["tem", "Lei temporária acabou: e o fato?", "Continua punido.", "Ultrativa."],
      ["inc", "Crime contra a vida do Presidente fora?", "Lei brasileira, sem condição.", "Mesmo julgado lá."],
      ["con", "Consunção?", "Fim absorve o meio.", "Falso para sonegar."],
      ["pra", "Prazo penal inclui o primeiro dia?", "Sim.", "10/3 a 9/4."],
      ["ana", "Analogia contra o réu?", "Proibida.", "Só a favor."]
    ],
    mapa: ["Lei penal", [["Tempo", [["Melhor volta"], ["Pior não"], ["Temporária fica"]]], ["Lugar e tempo", [["LUTA"]]], ["Espaço", [["Território"], ["Incondicionada"], ["Condicionada"]]], ["Conflito", [["Especial"], ["Consunção"]]]]],
    itens: [
      ["C", "711", "A lei penal mais grave aplica-se ao crime permanente se sua vigência é anterior à cessação da permanência.", "1) Súmula 711. 2) Ele seguiu no crime já com a lei nova. 3) Vale também para o continuado.", "Sequestro de janeiro a março; lei de fevereiro.", "Aplicar “lei pior não retroage” sem olhar o fim.", "Continuou dirigindo após a placa nova.", "Fim depois da lei: lei nova."],
      ["E", "luta", "Considera-se praticado o crime no momento do resultado.", "1) Tempo: <b>atividade</b>. 2) Vale a ação ou omissão. 3) Para o lugar, os dois contam.", "Atirou aos 17: inimputável.", "Trocar tempo e lugar.", "Carta vale pela data em que foi escrita.", "LUTA."],
      ["C", "tem", "A lei excepcional aplica-se ao fato praticado durante sua vigência, mesmo depois de cessadas as circunstâncias que a determinaram.", "1) É ultrativa. 2) Senão, bastaria atrasar o processo. 3) Art. 3º.", "Racionamento em calamidade.", "Pensar em abolitio.", "Regra da festa vale para quem quebrou na festa.", "Fato da época, lei da época."],
      ["E", "abo", "A abolitio criminis faz cessar os efeitos penais e civis da condenação.", "1) Só os <b>penais</b>. 2) Dever de indenizar fica. 3) Reincidência some.", "Adultério deixou de ser crime.", "“Apaga tudo”.", "Perdão da multa não conserta o carro.", "Civil fica."],
      ["C", "con", "O falso que se exaure na sonegação fiscal, sem mais potencialidade lesiva, é por ela absorvido.", "1) Consunção. 2) Falso é o meio. 3) Se serve para outros golpes, responde pelos dois.", "Recibo médico só para o IR.", "Somar sempre os crimes.", "Quebrar o ovo faz parte da omelete.", "Fim engole meio."],
      ["C", "inc", "Fica sujeito à lei brasileira o crime contra a vida do Presidente da República cometido no estrangeiro, ainda que o agente tenha sido absolvido lá.", "1) Extraterritorialidade incondicionada. 2) Art. 7º, I e §1º. 3) A pena cumprida fora desconta.", "Atentado em viagem.", "Exigir a entrada no país.", "Símbolo do país vai junto.", "Presidente: sem condição."]
    ]
  });

  n("TI.aud", {
    secoes: [["Auditoria de sistemas",
      p("<b>Auditoria de sistemas</b>: exame independente para saber se os sistemas são seguros, corretos, eficientes e seguem as regras.") +
      t(["Fase", "O que faz"], [["<b>Planejar</b>", "Objetivo, escopo, <b>riscos</b>, equipe"], ["<b>Executar</b>", "Testar e juntar <b>evidências</b>"], ["<b>Relatar</b>", "Achado, causa, efeito, recomendação"], ["<b>Acompanhar</b> (follow-up)", "Conferir se corrigiu"]]) + dica("o auditor <b>recomenda</b>; quem corrige é o <b>gestor</b>. Se o auditor opera, perde a independência.") +
      t(["Controle", "Age", "Exemplo"], [["<b>Preventivo</b>", "Antes", "Senha, separar funções"], ["<b>Detectivo</b>", "Descobre", "Registro de acesso, conciliação"], ["<b>Corretivo</b>", "Conserta", "Restaurar cópia"]]) +
      t(["Nível", "Cobre", "Exemplo"], [["<b>Gerais</b>", "Todo o ambiente", "Acesso, mudança de programas, cópia, continuidade"], ["<b>De aplicação</b>", "Um sistema: entrada, processamento, saída", "Campo só aceita CPF válido"]]) + ex("controle geral fraco derruba o de aplicação: se qualquer um altera o programa, a validação não vale nada.") +
      p("<b>Separar funções</b>: quem programa não coloca em produção; quem autoriza não paga.") +
      p("<b>Trilha de auditoria</b> (log): quem, o quê, quando e de onde. Precisa ser protegida contra mudança, até do administrador, com relógios acertados.") +
      t(["Técnica com computador (CAAT)", "Como"], [["<b>Dados de teste</b>", "Entra com casos inventados e confere a saída"], ["<b>Teste integrado</b> (ITF)", "Empresa fictícia dentro do sistema <b>real</b>"], ["<b>Simulação paralela</b>", "Dados <b>reais</b> num programa do <b>auditor</b>"], ["<b>Análise de dados</b>", "Procura duplicados, falhas de sequência"], ["Módulo embutido", "Coleta durante a operação"], ["Rastreamento e mapeamento", "Segue o caminho do programa"]]) + dica("dados de teste: <b>dados falsos, programa verdadeiro</b>. Simulação paralela: <b>dados verdadeiros, programa do auditor</b>.") +
      p("<b>Abordagens</b>: <b>ao redor</b> do computador (só entrada e saída), <b>através</b> (testa por dentro), <b>com</b> o computador (como ferramenta).") +
      p("<b>COBIT 2019</b>: guia de <b>governança e gestão</b> de TI, da ISACA. <b>Governança</b>: avaliar, dirigir, monitorar (EDM). <b>Gestão</b>: planejar (APO), construir (BAI), entregar (DSS), monitorar (MEA). São <b>40</b> objetivos.") + p("<b>Risco de auditoria</b> = inerente × controle × detecção.")]],
    pontos: [
      ["fas", "Fases?", "Planejar, executar, relatar, acompanhar.", "Follow-up."],
      ["pap", "Auditor corrige a falha?", "Não: recomenda.", "Independência."],
      ["ctr", "Log é que controle?", "Detectivo.", "Senha: preventivo."],
      ["ger", "Controle geral ou de aplicação?", "Ambiente; um sistema.", "Acesso x CPF válido."],
      ["tes", "Dados de teste x simulação paralela?", "Dados falsos no sistema real; dados reais no do auditor.", "Inverso."],
      ["itf", "ITF?", "Empresa fictícia no sistema real.", "Precisa limpar depois."],
      ["seg", "Por que separar funções?", "Um só não erra e esconde.", "Programar x produção."],
      ["cob", "COBIT separa o quê?", "Governança e gestão.", "EDM x APO, BAI, DSS, MEA."],
      ["tri", "Trilha boa?", "Quem, o quê, quando, sem alteração.", "Protegida até do administrador."]
    ],
    mapa: ["Auditoria de TI", [["Fases", [["Plano"], ["Execução"], ["Relatório"], ["Follow-up"]]], ["Controles", [["Previne"], ["Detecta"], ["Corrige"]]], ["Técnicas", [["Dados de teste"], ["ITF"], ["Simulação paralela"]]], ["COBIT", [["Governança"], ["Gestão"]]]]],
    itens: [
      ["E", "tes", "Na simulação paralela, o auditor insere dados fictícios no sistema em produção.", "1) Usa dados <b>reais</b>. 2) Em programa <b>próprio</b>. 3) Fictícios: dados de teste ou ITF.", "Recalcula a folha e compara.", "Trocar as técnicas.", "Refazer a conta do restaurante na sua calculadora.", "Paralela: outro programa."],
      ["C", "ctr", "A revisão periódica de registros de acesso é controle detectivo.", "1) Descobre <b>depois</b>. 2) Bloquear a entrada: preventivo. 3) Restaurar: corretivo.", "Acesso às 3h da manhã.", "Achar que todo controle previne.", "Câmera x cadeado x seguro.", "Descobriu: detectivo."],
      ["C", "seg", "O fato de o mesmo analista desenvolver e implantar programas em produção é fragilidade de segregação de funções.", "1) Pode incluir código sem ninguém ver. 2) Outro deve aprovar. 3) Equipe pequena: compense com revisão.", "Centavos desviados.", "Confundir com eficiência.", "Quem joga não apita.", "Fez? Outro libera."],
      ["E", "pap", "Cabe ao auditor de sistemas implantar as correções que recomendou.", "1) É do <b>gestor</b>. 2) Senão auditaria a si mesmo. 3) O auditor verifica depois.", "Prazo e responsável no relatório.", "Parece proativo.", "Fiscal não faz a obra.", "Recomenda e volta."],
      ["C", "ger", "Deficiências nos controles gerais podem comprometer a eficácia dos controles de aplicação.", "1) Geral é a base. 2) Se o programa pode ser mudado, a validação cai. 3) Por isso testa-se o geral antes.", "Senha de administrador compartilhada.", "Tratá-los como independentes.", "Cofre bom em casa sem parede.", "Base primeiro."],
      ["C", "cob", "O COBIT 2019 distingue governança de gestão.", "1) Governança: avaliar, dirigir, monitorar. 2) Gestão: planejar, construir, executar, monitorar. 3) Quem governa define rumo.", "Conselho x diretoria.", "Usar como sinônimos.", "Dono do barco x comandante.", "EDM governa."]
    ]
  });

  n("DA.pod", {
    secoes: [["Poderes e deveres da Administração",
      t(["Poder", "Serve para", "Exemplo"], [["<b>Vinculado</b>", "Fazer o único caminho da lei", "Conceder licença a quem cumpre tudo"], ["<b>Discricionário</b>", "Escolher por conveniência e oportunidade, <b>dentro da lei</b>", "Autorizar feira na praça"], ["<b>Hierárquico</b>", "Ordenar, fiscalizar, rever, delegar, avocar", "Chefe refaz ato"], ["<b>Disciplinar</b>", "Punir servidor <b>e quem tem vínculo especial</b>", "Suspender servidor; multar contratada"], ["<b>Regulamentar</b>", "Detalhar a lei", "Decreto do ICMS"], ["<b>De polícia</b>", "Limitar direito de <b>todos</b> pelo interesse público", "Interditar bar"]]) + dica("multou a <b>contratada</b>? <b>Disciplinar</b>. Multou o <b>cidadão comum</b>? <b>Polícia</b>.") +
      p("<b>Delegar</b>: passar o exercício, até sem subordinação. <b>Avocar</b>: puxar para si, do subordinado, por exceção e com motivo. <b>Não se delega</b>: ato <b>normativo</b>, decisão de <b>recurso</b>, competência <b>exclusiva</b>.") + dica("<b>CE-NO-RA</b>: Competência Exclusiva, NOrmativo, RecursoA. Responde quem <b>praticou</b>: o delegado.") +
      p("<b>Regulamento</b> não cria obrigação nova. <b>Decreto autônomo</b> (art. 84, VI): organização sem aumento de despesa nem criar ou extinguir <b>órgão</b>; extinguir cargo <b>vago</b>. Passou do limite: o Legislativo <b>susta</b>.") +
      t(["Poder de polícia", "Regra"], [["<b>Atributos</b>", "Discricionariedade (em regra), <b>autoexecutoriedade</b>, coercibilidade"], ["Exceção", "<b>Cobrar multa</b> precisa de execução; licença é vinculada"], ["<b>Ciclo</b>", "Ordem, <b>consentimento</b>, fiscalização, sanção"], ["Delegar", "Pessoas de direito público: tudo. Estatal com capital majoritário público, serviço próprio e sem concorrência: <b>tudo menos a ordem</b> (Tema 532). Empresa privada: só apoio material"], ["Prescrição (federal)", "<b>5 anos</b>; parado 3: intercorrente"]]) + ex("instalar radar: empresa pode. Aplicar multa: não.") +
      t(["Polícia", "Olha"], [["<b>Administrativa</b>", "Bens, direitos e atividades; vários órgãos; mais preventiva"], ["<b>Judiciária</b>", "Pessoas e crimes; Polícia Civil e Federal"]]) +
      t(["Abuso de poder", "Falha em"], [["<b>Excesso</b>", "<b>Competência</b>: foi além"], ["<b>Desvio</b>", "<b>Finalidade</b>: usou para outro fim"], ["Omissão", "Não agiu quando devia"]]) + ex("remover servidor para puni-lo: desvio.") +
      p("<b>Deveres</b>: agir (poder-dever), eficiência, probidade, prestar contas.")]],
    pontos: [
      ["dis", "Multa a contratada: que poder?", "Disciplinar.", "Vínculo especial."],
      ["pol", "Multa a particular sem vínculo?", "Polícia.", "Bar interditado."],
      ["del", "O que não se delega?", "Normativo, recurso, exclusiva.", "CENORA."],
      ["avo", "Avocar?", "Exceção, do subordinado, com motivo.", "Temporário."],
      ["dec", "Decreto autônomo?", "Organizar sem despesa; extinguir cargo vago.", "Art. 84, VI."],
      ["aut", "Multa é autoexecutória?", "A cobrança não.", "Execução fiscal."],
      ["cic", "O que estatal não recebe?", "A ordem de polícia.", "Tema 532."],
      ["exc", "Excesso ou desvio?", "Competência; finalidade.", "Remoção punitiva."],
      ["jud", "Polícia administrativa ou judiciária?", "Atividades; crimes.", "Vigilância x Civil."]
    ],
    mapa: ["Poderes", [["Dentro", [["Hierárquico"], ["Disciplinar"]]], ["Normas", [["Regulamentar"], ["Decreto autônomo"]]], ["Fora", [["Polícia"], ["Ciclo"], ["Atributos"]]], ["Abuso", [["Excesso: competência"], ["Desvio: finalidade"]]]]],
    itens: [
      ["E", "dis", "A aplicação de multa a empresa contratada por atraso na obra decorre do poder de polícia.", "1) Há <b>contrato</b>: vínculo especial. 2) Poder <b>disciplinar</b>. 3) Polícia atinge qualquer um.", "Escola suspende aluno: disciplinar.", "Ver multa e marcar polícia.", "Regra do clube x lei da rua.", "Vínculo: disciplinar."],
      ["C", "exc", "A remoção de servidor com o fim de puni-lo caracteriza desvio de finalidade.", "1) Remoção serve ao serviço. 2) Punição tem processo próprio. 3) O ato é nulo.", "Mandado para longe após denúncia.", "Marcar excesso.", "Usar a ambulância para ir à praia.", "Fim errado: desvio."],
      ["E", "del", "A decisão de recursos administrativos pode ser delegada por razões de eficiência.", "1) <b>Proibido</b>. 2) Também normativo e competência exclusiva. 3) O resto pode, em parte.", "Portaria delega assinar férias.", "Eficiência não vence a lei.", "Juiz do recurso não manda outro.", "CENORA."],
      ["C", "aut", "A cobrança de multa administrativa não goza de autoexecutoriedade.", "1) Aplicar: pode sozinha. 2) Receber à força: Justiça. 3) Autoexecutório: apreender, interditar.", "Execução fiscal da multa.", "Generalizar o atributo.", "Guincha o carro, mas não entra na sua conta.", "Dinheiro pede juiz."],
      ["C", "cic", "É possível delegar fiscalização e sanção de polícia a sociedade de economia mista prestadora exclusiva de serviço público, com capital majoritariamente estatal.", "1) Tema 532. 2) Precisa de <b>lei</b> e de não concorrer. 3) A ordem não vai.", "Empresa municipal de trânsito.", "Aplicar a qualquer estatal.", "Porteiro do prédio próprio.", "Menos a ordem."],
      ["C", "dec", "O chefe do Executivo pode extinguir por decreto cargo público vago.", "1) Art. 84, VI, b. 2) Cargo <b>ocupado</b>: lei. 3) Criar cargo: lei.", "Datilógrafo vago.", "Estender a órgão.", "Cadeira vazia sai; ocupada, não.", "Vago: decreto."]
    ]
  });

  n("CEP.cmerc", {
    secoes: [["Contratos mercantis e bancários",
      t(["Contrato", "Ideia", "Ponto que cai"], [["<b>Compra e venda</b>", "Troca coisa por preço", "Fecha com o <b>acordo</b>; a propriedade passa na <b>entrega</b>"], ["<b>Representação comercial</b> (Lei 4.886)", "Agencia pedidos, sem emprego", "Sem justa causa: indenização de no mínimo <b>1/12</b> do que recebeu"], ["<b>Comissão</b>", "Vende em nome <b>próprio</b>, por conta de outro", "Com cláusula <b>del credere</b>, responde se o cliente não pagar"], ["<b>Agência e distribuição</b>", "Promove negócios em uma zona", "Distribuidor tem a coisa à disposição"], ["<b>Concessão mercantil</b>", "Revenda", "Veículos: Lei 6.729"], ["<b>Franquia</b> (Lei 13.966/2019)", "Usa marca e método", "Entregar a <b>circular de oferta 10 dias</b> antes; não é consumo nem emprego"], ["<b>Corretagem</b>", "Aproxima as partes", "Comissão pelo <b>resultado</b> útil"]]) + dica("comissário: nome <b>próprio</b>. Mandatário: nome <b>do cliente</b>.") +
      t(["Financiamento", "Quem é dono", "Ponto que cai"], [["<b>Alienação fiduciária</b>", "O <b>credor</b>, até quitar", "Móvel: busca e apreensão; precisa comprovar a <b>mora</b> (Súmula 72)"], ["<b>Leasing</b>", "O arrendador", "No fim: <b>compra, renova ou devolve</b>; adiantar o residual não desfaz o leasing (Súmula 293)"], ["<b>Reserva de domínio</b>", "O vendedor", "Venda parcelada de móvel"], ["<b>Factoring</b>", "O faturizador compra créditos", "Não é banco; em regra <b>sem voltar</b> contra quem vendeu, se o devedor só não pagou"]]) + ex("carro financiado: após a apreensão, o devedor tem <b>5 dias</b> para pagar <b>toda</b> a dívida pendente e reaver o bem.") + dica("notificação da alienação: basta <b>enviar</b> ao endereço do contrato; não precisa provar que ele recebeu (Tema 1.132 do STJ).") +
      t(["Contrato bancário", "O que é"], [["<b>Depósito</b>", "Banco guarda e pode usar; devolve igual"], ["<b>Mútuo</b>", "Empresta dinheiro"], ["<b>Abertura de crédito</b>", "Limite à disposição: cheque especial"], ["<b>Desconto</b>", "Adianta título a vencer; se o devedor falha, <b>volta</b> ao cliente"], ["<b>Carta de crédito</b>", "Banco paga o exportador contra documentos"]]) + dica("operações <b>ativas</b>: o banco é credor (empréstimo). <b>Passivas</b>: é devedor (depósito).") +
      t(["Juros de banco", "Regra"], [["Limite da Lei da Usura", "Não se aplica (Súmula 596 do STF)"], ["Acima de 12% ao ano", "Sozinho, <b>não</b> é abuso (Súmula 382 do STJ)"], ["Juros sobre juros em menos de um ano", "Pode desde 31/3/2000, se <b>combinado</b> (Súmula 539)"], ["Taxa anual maior que 12 vezes a mensal", "Já mostra que foi combinado (Súmula 541)"], ["Código do Consumidor", "Vale para bancos (Súmula 297)"], ["Fraude em conta por falha interna", "Banco responde <b>sem culpa</b> (Súmula 479)"]])]],
    pontos: [
      ["com", "Comissário age em que nome?", "Próprio.", "Mandatário: do cliente."],
      ["del", "Del credere?", "Garante o pagamento do cliente.", "Comissão maior."],
      ["fra", "Prazo da circular de oferta?", "10 dias antes.", "Franquia."],
      ["rep", "Indenização do representante?", "No mínimo 1/12.", "Sem justa causa."],
      ["fid", "Quem é dono na alienação fiduciária?", "O credor, até quitar.", "5 dias para pagar tudo."],
      ["lea", "Opções do leasing?", "Compra, renova ou devolve.", "Três."],
      ["fac", "Factoring é banco?", "Não.", "Assume o risco."],
      ["des", "Desconto difere do factoring?", "Volta ao cliente se não pagarem.", "Banco."],
      ["jur", "Juros acima de 12% são abusivos?", "Não por si só.", "Súmula 382."],
      ["cap", "Juros sobre juros mensais?", "Pode, se combinado.", "Súmula 539."]
    ],
    mapa: ["Contratos", [["Vender por outro", [["Comissão"], ["Representação"], ["Corretagem"]]], ["Usar marca", [["Franquia"]]], ["Garantia", [["Fiduciária"], ["Leasing"], ["Reserva de domínio"]]], ["Banco", [["Mútuo"], ["Desconto"], ["Juros"]]]]],
    itens: [
      ["E", "com", "O comissário contrata em nome do comitente.", "1) Em nome <b>próprio</b>. 2) Por conta do comitente. 3) Quem contrata com ele não aciona o comitente, em regra.", "Loja de carros em consignação.", "Trocar com mandato.", "Vendo como se fosse meu.", "Comissário: meu nome."],
      ["E", "fid", "Na alienação fiduciária em garantia, o devedor mantém a propriedade do bem, e o credor, a posse direta.", "1) É o <b>contrário</b>. 2) Credor: propriedade resolúvel. 3) Devedor: posse direta.", "Você dirige, o banco é dono.", "Trocar propriedade e posse.", "Livro da biblioteca com você.", "Posse comigo, dono o banco."],
      ["C", "jur", "A estipulação de juros remuneratórios superiores a 12% ao ano, por si só, não indica abusividade.", "1) Súmula 382. 2) Compara-se com a <b>média do mercado</b>. 3) Muito acima: pode reduzir.", "Média 25%, contrato 26%.", "Lembrar da Lei da Usura.", "Caro não é sempre abuso.", "Olhe a média."],
      ["C", "lea", "Ao fim do arrendamento mercantil, o arrendatário pode comprar o bem, renovar o contrato ou devolvê-lo.", "1) Três opções. 2) Compra pelo valor residual. 3) Adiantar o residual não descaracteriza.", "Máquina de fábrica.", "Achar que a compra é obrigatória.", "Aluguel com porta para comprar.", "C-R-D."],
      ["C", "fra", "A circular de oferta de franquia deve ser entregue ao candidato com antecedência mínima de dez dias.", "1) Antes de contrato <b>ou pagamento</b>. 2) Sem ela, pode anular. 3) Lei 13.966.", "Lanchonete.", "Trocar por 30.", "Ler a bula antes.", "10 dias."],
      ["E", "fac", "No factoring, a faturizadora pode, em regra, cobrar do faturizado se o devedor do título ficar insolvente.", "1) Ela <b>assume o risco</b>. 2) Volta só se o crédito for <b>falso</b> ou viciado. 3) No desconto bancário, volta.", "Duplicata fria: responde.", "Igualar ao banco.", "Comprou o bilhete, correu o risco.", "Comprou o risco."]
    ]
  });

  n("DC.fund", {
    secoes: [["Princípios fundamentais (arts. 1º a 4º)",
      p("<b>Forma de Estado</b>: federação. <b>Forma de governo</b>: república. <b>Sistema</b>: presidencialismo. <b>Regime</b>: democracia.") + dica("<b>FE</b>deração é <b>E</b>stado; <b>R</b>epública é <b>G</b>overno. A Federação é cláusula que emenda não abole; a República, expressamente, não está na lista.") +
      p("República Federativa: união <b>indissolúvel</b> dos <b>Estados, Municípios e Distrito Federal</b>. Não há direito de sair.") +
      t(["Fundamentos (art. 1º): o que o Brasil <b>é</b>", "<b>SO-CI-DI-VA-PLU</b>"], [["<b>So</b>berania", "Independência"], ["<b>Ci</b>dadania", "Participar"], ["<b>Di</b>gnidade da pessoa humana", "Base de todos os direitos"], ["<b>Va</b>lores sociais do trabalho e da <b>livre iniciativa</b>", "Os dois juntos"], ["<b>Plu</b>ralismo político", "Várias ideias; não só vários partidos"]]) +
      t(["Objetivos (art. 3º): o que ele <b>quer fazer</b>", "Começam com verbo"], [["<b>Construir</b>", "Sociedade livre, justa e solidária"], ["<b>Garantir</b>", "O desenvolvimento nacional"], ["<b>Erradicar</b>", "Pobreza e marginalização; <b>reduzir</b> desigualdades sociais e regionais"], ["<b>Promover</b>", "O bem de todos, sem preconceito"]]) + dica("<b>CON-GA-ER-PRO</b>. <b>Pobreza se erradica; desigualdade se reduz</b>.") +
      t(["Relações internacionais (art. 4º)", ""], [["Independência nacional", "Direitos humanos <b>prevalecem</b>"], ["Autodeterminação dos povos", "<b>Não</b> intervenção"], ["<b>Igualdade</b> entre Estados", "Defesa da <b>paz</b>"], ["Solução <b>pacífica</b>", "Repúdio ao <b>terrorismo</b> e ao <b>racismo</b>"], ["Cooperação entre povos", "Asilo político"]]) + p("Parágrafo único: buscar integração da <b>América Latina</b>: econômica, política, social e cultural.") + dica("a banca põe “soberania” no art. 3º, “erradicar a pobreza” no art. 1º, ou “América do Sul” no lugar de Latina.") +
      p("<b>Poder</b>: emana do povo, exercido por <b>representantes ou diretamente</b> (plebiscito, referendo, iniciativa popular): democracia <b>semidireta</b>.") +
      p("<b>Separação dos Poderes</b> (art. 2º): <b>independentes e harmônicos</b>. Cada um tem função <b>típica</b> e <b>atípicas</b>; freios e contrapesos.") + ex("Senado julga o Presidente (atípica); Executivo edita medida provisória; Judiciário faz concurso.") +
      t(["Modelo de Estado", "Traço"], [["<b>De direito</b>", "Lei limita o poder"], ["<b>Social</b>", "Age para reduzir desigualdade"], ["<b>Democrático de direito</b>", "Lei + povo + direitos"]])]],
    pontos: [
      ["fun", "Fundamentos?", "Soberania, cidadania, dignidade, valores sociais, pluralismo.", "SOCIDIVAPLU."],
      ["obj", "Objetivos?", "Construir, garantir, erradicar, promover.", "Verbos."],
      ["pob", "Erradicar ou reduzir?", "Pobreza; desigualdades.", "Troca comum."],
      ["int", "Asilo político é?", "Princípio internacional.", "Art. 4º."],
      ["lat", "Integração com quem?", "América Latina.", "Não do Sul."],
      ["for", "Forma de Estado e de governo?", "Federação; república.", "Presidencialismo é sistema."],
      ["pod", "Como o povo exerce o poder?", "Representantes ou diretamente.", "Plebiscito."],
      ["sep", "Função atípica?", "A de outro Poder, prevista.", "Medida provisória."],
      ["plu", "Pluralismo político é só partido?", "Não: ideias.", "Diversidade."]
    ],
    mapa: ["Arts. 1º a 4º", [["É (1º)", [["SOCIDIVAPLU"]]], ["Poderes (2º)", [["Independentes"], ["Harmônicos"]]], ["Quer (3º)", [["Construir"], ["Garantir"], ["Erradicar"], ["Promover"]]], ["Lá fora (4º)", [["Paz"], ["Asilo"], ["América Latina"]]]]],
    itens: [
      ["E", "fun", "A garantia do desenvolvimento nacional é fundamento da República.", "1) É <b>objetivo</b>. 2) Tem verbo: garantir. 3) Fundamento é substantivo.", "Dignidade: fundamento.", "Lista toda parecida.", "Quem sou x o que quero.", "Verbo: objetivo."],
      ["C", "pob", "São objetivos fundamentais erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais.", "1) Texto do art. 3º, III. 2) Um erradica, outro reduz. 3) Provas trocam os verbos.", "“Erradicar as desigualdades”: errado.", "Ler rápido.", "Matar a fome x diminuir a distância.", "Erradica pobre, reduz desigual."],
      ["C", "int", "A concessão de asilo político é princípio que rege o Brasil nas relações internacionais.", "1) Art. 4º, X. 2) Asilo: perseguição política. 3) Não é direito absoluto do estrangeiro.", "Perseguido por opinião.", "Pôr no art. 1º.", "Abrir a porta a quem foge.", "Asilo é lá fora."],
      ["E", "for", "A República é a forma de Estado adotada no Brasil.", "1) Forma de <b>governo</b>. 2) Estado: federação. 3) Sistema: presidencialista.", "Reino Unido: monarquia, governo.", "Troca dos nomes.", "Como dividir a casa x quem é o síndico.", "FEderação, Estado."],
      ["E", "lat", "O Brasil buscará a integração econômica, política, social e cultural dos povos da América do Sul.", "1) América <b>Latina</b>. 2) Inclui o México. 3) Quatro integrações.", "Texto do parágrafo único.", "Pensar no Mercosul.", "Família grande, não só vizinhos.", "Latina."],
      ["C", "sep", "O julgamento do Presidente da República pelo Senado, em crime de responsabilidade, é exercício de função atípica.", "1) Típica do Legislativo: legislar e fiscalizar. 2) Aqui julga. 3) A própria Constituição prevê.", "Impeachment.", "Ver violação da separação.", "Professor que também apita o jogo.", "Atípica, mas prevista."]
    ]
  });

  n("CEP.suc", {
    secoes: [["Sucessões",
      p("<b>Saisine</b>: na <b>morte</b>, a herança passa <b>na hora</b> aos herdeiros. O inventário só formaliza. Vale a lei da data da morte; abre-se no <b>último domicílio</b>.") +
      p("A herança é um todo <b>indivisível</b> até a partilha, tratada como bem <b>imóvel</b>. O herdeiro paga dívidas <b>só até</b> o que recebeu.") +
      t(["Quem herda (art. 1.829)", "Com quem o cônjuge divide"], [["1º <b>Descendentes</b>", "<b>Com o cônjuge</b>, conforme o regime"], ["2º <b>Ascendentes</b>", "Com o cônjuge, em <b>qualquer</b> regime"], ["3º <b>Cônjuge</b>", "Fica com tudo"], ["4º <b>Colaterais</b> até o 4º grau", "Só se não houver os outros"]]) + dica("<b>companheiro</b> tem os mesmos direitos do cônjuge (Tema 809).") +
      t(["Cônjuge + filhos", "Herda dos bens particulares?"], [["Comunhão <b>parcial</b>", "Sim, se houver <b>bens particulares</b>, só neles"], ["Comunhão <b>universal</b>", "Não: já tem metade"], ["Separação <b>obrigatória</b>", "Não"], ["Separação <b>combinada</b>", "<b>Sim</b>"]]) + dica("<b>meação não é herança</b>. Onde meia, não herda; onde não meia, herda, menos na separação obrigatória.") +
      ex("parcial; 600 mil comuns, 300 mil particulares; viúva e 2 filhos. Meação: 300. Herança dos comuns, 300: só os filhos, 150 cada. Particulares: 3 partes de 100. Viúva: 400 no total; cada filho: 250.") + p("Se for mãe ou pai de <b>todos</b> os filhos que herdam, o cônjuge tem no mínimo <b>1/4</b> do que se divide.") +
      p("<b>Legítima</b>: <b>metade</b> reservada aos herdeiros <b>necessários</b>: descendentes, ascendentes e cônjuge. Irmão <b>não</b> é.") +
      t(["Representação", "Quem morreu antes é substituído"], [["Descendentes", "Sempre: netos no lugar do pai"], ["Ascendentes", "<b>Nunca</b>"], ["Colaterais", "Só <b>filhos de irmãos</b>"]]) + ex("dois filhos, um já morto com 2 filhos: filho vivo 1/2; netos 1/4 cada.") +
      t(["Renúncia e aceitação", "Regra"], [["Aceitar", "Expressa, tácita ou presumida; não se desfaz"], ["<b>Renunciar</b>", "Só <b>expressa</b>: escritura pública ou nos autos; no todo; não se desfaz"], ["Filhos do renunciante", "<b>Não</b> representam"], ["A favor de alguém", "É doação: paga outro imposto"]]) +
      p("<b>Testamento</b>: a partir de <b>16 anos</b>; pessoal; <b>revogável</b>. Comuns: público, cerrado, particular (3 testemunhas). Prazo para anular: 5 anos do registro.") + p("<b>Indignidade</b> (sentença, ou automática com condenação penal definitiva) x <b>deserdação</b> (testamento, só para necessário). Os filhos do excluído <b>representam</b>.") + p("<b>Colação</b>: descendente traz de volta o que ganhou em vida, para igualar.") + dica("<b>ITCD</b>: herança e doação. No DF, sobre cada quinhão.")]],
    pontos: [
      ["sai", "Quando a herança passa?", "Na morte.", "Saisine."],
      ["ord", "Ordem?", "Descendentes, ascendentes, cônjuge, colaterais.", "Até 4º grau."],
      ["par", "Comunhão parcial com filhos?", "Herda só nos particulares.", "Meia no resto."],
      ["sep", "Separação combinada?", "Herda.", "Obrigatória não."],
      ["leg", "Legítima?", "Metade dos necessários.", "Irmão fora."],
      ["rep", "Quem representa?", "Netos; sobrinhos.", "Renunciante não."],
      ["ren", "Forma da renúncia?", "Escritura ou nos autos.", "Expressa."],
      ["tes", "Idade para testar?", "16.", "Revogável."],
      ["com", "Companheiro herda como cônjuge?", "Sim.", "Tema 809."],
      ["div", "Herdeiro paga dívida além da herança?", "Não.", "Limite do recebido."]
    ],
    mapa: ["Herança", [["Início", [["Morte"], ["Último domicílio"]]], ["Quem", [["Filhos"], ["Pais"], ["Cônjuge"], ["Colaterais"]]], ["Limite", [["Legítima: metade"], ["Testamento: resto"]]], ["Atos", [["Renúncia"], ["Colação"], ["Exclusão"]]]]],
    itens: [
      ["C", "sai", "Aberta a sucessão, a herança transmite-se desde logo aos herdeiros.", "1) Art. 1.784. 2) No instante da morte. 3) Inventário declara e divide.", "Imposto usa a lei da data da morte.", "Dizer “com a partilha”.", "Bastão passado na queda.", "Morreu, passou."],
      ["E", "leg", "Tendo apenas um irmão, o testador só pode dispor de metade de seus bens.", "1) Irmão <b>não</b> é necessário. 2) Pode dar <b>tudo</b> a terceiro. 3) Metade: se tiver filho, pai ou cônjuge.", "Deixa tudo ao amigo.", "Achar irmão protegido.", "Família próxima tem cadeira marcada.", "Colateral sem legítima."],
      ["E", "rep", "Os filhos do herdeiro renunciante herdam por representação.", "1) Renúncia: é como se ele nunca existisse. 2) Só herdam por conta própria se <b>todos</b> do grau renunciarem. 3) No indigno, representam.", "Um de dois filhos renuncia: o outro fica com tudo.", "Igualar a indignidade.", "Saiu da fila, levou a senha.", "Renunciou, não representa."],
      ["C", "sep", "No regime de separação convencional, o cônjuge concorre com os descendentes.", "1) Não tem meação. 2) A exceção da lei é a separação <b>obrigatória</b>. 3) STJ pacificou.", "Viúva + 2 filhos: 1/3 cada.", "Pensar que o pacto afasta a herança.", "Contas separadas em vida, não na morte.", "Combinada herda."],
      ["C", "com", "É inconstitucional distinguir regimes sucessórios entre cônjuges e companheiros.", "1) Tema 809. 2) Usa o art. 1.829. 3) Vale também para casais do mesmo sexo.", "União estável de 10 anos.", "Lembrar do art. 1.790.", "Mesma família, mesma regra.", "Igual."],
      ["E", "ren", "A renúncia à herança pode ser tácita, quando o herdeiro deixa de se manifestar.", "1) Só <b>expressa</b>. 2) Silêncio, depois de intimado, vale como <b>aceite</b>. 3) Escritura pública ou nos autos.", "Usa o carro do pai: aceitou.", "Trocar os dois.", "Recusar presente pede “não”.", "Calou, aceitou."]
    ]
  });

  n("DA.resp", {
    secoes: [["Responsabilidade civil do Estado",
      p("<b>Regra</b> (art. 37, §6º): pessoas de direito <b>público</b> e as privadas que prestam <b>serviço público</b> respondem pelo dano que seus agentes, <b>nessa qualidade</b>, causam. É <b>objetiva</b>: não precisa provar culpa.") +
      t(["Precisa provar", "Exemplo"], [["<b>Ação</b>", "Viatura avança"], ["<b>Dano</b>", "Carro batido"], ["<b>Ligação</b> entre os dois", "Bateu por causa da viatura"]]) + p("Vale para ato <b>lícito</b> também, se o dano for <b>anormal e específico</b>.") + ex("obra legal fecha uma só loja por meses.") +
      t(["Quem", "Responde"], [["Estado, para a vítima", "<b>Objetiva</b>"], ["<b>Agente</b>, para o Estado", "<b>Subjetiva</b>: dolo ou culpa, em ação de <b>regresso</b>"], ["Vítima contra o agente direto", "<b>Não pode</b> (Tema 940)"], ["Concessionária, até com quem <b>não</b> é usuário", "Objetiva (Tema 130)"], ["Estatal de atividade <b>econômica</b>", "Regra privada"], ["<b>Cartório</b>", "Estado objetiva, com regresso obrigatório (Tema 777)"]]) +
      t(["Teoria", "Ideia"], [["Irresponsabilidade", "“O rei não erra”"], ["<b>Culpa do serviço</b>", "Não funcionou, funcionou mal ou tarde"], ["<b>Risco administrativo</b>", "Adotada; admite <b>excludentes</b>"], ["<b>Risco integral</b>", "Sem excludentes: dano <b>nuclear, ambiental</b>"]]) +
      t(["Tira a culpa do Estado", ""], [["Culpa <b>exclusiva</b> da vítima; ato de terceiro; força maior", "Rompem a ligação"], ["Culpa <b>concorrente</b>", "Só <b>reduz</b> o valor"]]) +
      t(["Omissão", "Regra"], [["<b>Genérica</b>", "Subjetiva: provar falha do serviço"], ["<b>Específica</b>: tinha dever de cuidar", "Objetiva: preso, aluno, paciente"], ["<b>Preso</b> morto", "Responde, se podia evitar, até suicídio (Tema 592)"], ["Preso em cela sem dignidade", "Dano moral em dinheiro (Tema 365)"], ["Crime de <b>foragido</b>", "Só se houver ligação <b>direta</b> com a fuga (Tema 362)"], ["Bala perdida em operação", "Responde, mesmo com perícia inconclusiva (Tema 1.237)"]]) +
      p("<b>Leis e sentenças</b>: em regra não geram dever. Exceções: lei inconstitucional, lei de efeito concreto; erro judiciário e prisão além do tempo.") +
      p("<b>Prazo</b>: vítima, <b>5 anos</b>. Regresso por ilícito civil também prescreve; ressarcimento por ato <b>doloso de improbidade</b> é <b>imprescritível</b>.") + p("As esferas civil, penal e administrativa são <b>independentes</b>; vincula a absolvição penal por <b>fato inexistente</b> ou <b>não ser o autor</b>.")]],
    pontos: [
      ["obj", "Precisa provar culpa do Estado?", "Não: ação, dano e ligação.", "Objetiva."],
      ["age", "E o agente?", "Dolo ou culpa, em regresso.", "Subjetiva."],
      ["dir", "Processar o servidor direto?", "Não.", "Tema 940."],
      ["ter", "Concessionária e não usuário?", "Objetiva.", "Ciclista atropelado."],
      ["exc", "Culpa concorrente?", "Reduz.", "Exclusiva afasta."],
      ["int", "Risco integral?", "Sem excludente: nuclear, ambiental.", "Exceção."],
      ["omi", "Preso morto?", "Objetiva, dever de cuidar.", "Tema 592."],
      ["fug", "Crime de foragido?", "Ligação direta.", "Tema 362."],
      ["lic", "Ato lícito indeniza?", "Sim, dano anormal e específico.", "Obra."],
      ["pre", "Prazo da vítima?", "5 anos.", "Improbidade dolosa: sem prazo."]
    ],
    mapa: ["Estado paga", [["Requisitos", [["Ação"], ["Dano"], ["Ligação"]]], ["Quem", [["Público"], ["Privado com serviço público"]]], ["Afasta", [["Vítima"], ["Terceiro"], ["Força maior"]]], ["Omissão", [["Genérica: falha"], ["Específica: objetiva"]]]]],
    itens: [
      ["E", "dir", "A vítima pode escolher entre acionar o Estado ou diretamente o servidor que causou o dano no exercício da função.", "1) Só o <b>Estado</b>. 2) Garantia dupla: vítima recebe, servidor só responde ao Estado. 3) Tema 940.", "Processa o DF; o DF cobra do motorista.", "Pensar em solidariedade.", "Reclama com a loja, não com o balconista.", "Primeiro o Estado."],
      ["C", "ter", "A concessionária de transporte responde objetivamente por danos a terceiro não usuário.", "1) Tema 130. 2) O serviço é público. 3) Culpa exclusiva da vítima afasta.", "Ciclista atropelado por ônibus.", "Limitar ao passageiro.", "Quem lucra com a rua responde na rua.", "Usuário ou não."],
      ["E", "fug", "O Estado responde por qualquer crime praticado por foragido do sistema prisional.", "1) Precisa de ligação <b>direta</b>. 2) Meses depois: não. 3) Durante a fuga: sim.", "Assalto 3 meses após fugir.", "“Se não tivesse fugido…”", "Dominó longe demais.", "Direto ou nada."],
      ["C", "exc", "A culpa concorrente da vítima não exclui, mas reduz a responsabilidade estatal.", "1) Os dois contribuíram. 2) Divide. 3) Só a <b>exclusiva</b> afasta.", "Viatura sem sirene, carro em excesso de velocidade.", "Marcar exclusão.", "Dois quebraram o vaso.", "Junto reduz."],
      ["C", "lic", "A responsabilidade objetiva do Estado pode decorrer de ato lícito.", "1) Importa o dano <b>anormal e específico</b>. 2) Reparte o peso do bem comum. 3) Incômodo geral não indeniza.", "Viaduto deixa um posto sem acesso.", "Exigir ilegalidade.", "Obra boa, prejuízo de um só.", "Lícito também paga."],
      ["E", "int", "O risco administrativo, adotado como regra, não admite excludentes.", "1) <b>Admite</b>. 2) Sem excludente é o risco <b>integral</b>. 3) Nuclear e ambiental.", "Suicida se joga na viatura.", "Nomes parecidos.", "Seguro com exceções x total.", "Integral: sem saída."]
    ]
  });
})();
