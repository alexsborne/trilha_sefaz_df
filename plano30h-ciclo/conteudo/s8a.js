/* Semana de 10/2/2027, parte 1: Contabilidade, Tributário, Civil, AFO e Contabilidade Pública. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut8", id, o); };

  n("CG.conc", {
    secoes: [["Conceito, objeto e equação do patrimônio",
      p("<b>Contabilidade</b> é ciência <b>social</b>. <b>Objeto</b>: o <b>patrimônio</b>. <b>Finalidade</b>: dar informação útil para decidir. <b>Campo</b>: qualquer entidade com patrimônio, com ou sem lucro.") + ex("condomínio e igreja também têm contabilidade.") +
      t(["Função", "Exemplo"], [["<b>Administrativa</b>: controlar o patrimônio", "Quanto há em estoque"], ["<b>Econômica</b>: apurar o resultado", "Lucro do ano"]]) +
      t(["Técnica", "Faz"], [["<b>Escrituração</b>", "Registra"], ["<b>Demonstrações</b>", "Resume"], ["<b>Auditoria</b>", "Confere"], ["<b>Análise</b>", "Interpreta"]]) +
      p("<b>Patrimônio</b> = <b>bens + direitos + obrigações</b>.") + ex("carro, valor a receber e empréstimo.") +
      p("<b>Equação</b>: <b>Ativo = Passivo exigível + Patrimônio líquido</b>. Sempre fecha.") +
      t(["Situação", "Conta", "Nome"], [["A 100, P 60", "PL <b>40</b>", "Ativa, superavitária"], ["A 100, P 0", "PL 100", "Só capital próprio"], ["A 100, P 100", "PL <b>0</b>", "Nula"], ["A 100, P 130", "PL <b>−30</b>", "<b>Passivo a descoberto</b>"], ["A 0, P 30", "PL −30", "Pior caso"]]) +
      dica("o ativo e o passivo exigível <b>nunca</b> são negativos no total. Só o PL pode ser.") +
      t(["Termo", "Significa"], [["Capital <b>próprio</b>", "Patrimônio líquido"], ["Capital <b>de terceiros</b>", "Passivo exigível"], ["Capital <b>total à disposição</b>", "Próprio + terceiros = passivo total"], ["Capital <b>social</b> subscrito", "Prometido pelos sócios"], ["Capital <b>a integralizar</b>", "Prometido e não entregue; <b>reduz</b> o PL"], ["Capital integralizado", "Já entregue"], ["Capital autorizado", "Limite no estatuto, sem registro"]]) + ex("subscreveu 100, entregou 70: PL de 70.") +
      p("<b>Origens e aplicações</b>: o lado direito mostra <b>de onde</b> veio o dinheiro; o esquerdo, <b>onde</b> está.") + ex("empréstimo (origem) virou máquina (aplicação).") +
      t(["Teoria das contas", "Divide em"], [["<b>Patrimonialista</b>, usada hoje", "Patrimoniais e de resultado"], ["<b>Personalista</b>", "Agentes consignatários (bens), correspondentes (direitos e obrigações) e proprietário"], ["<b>Materialista</b>", "Integrais (bens, direitos e obrigações) e diferenciais (PL e resultado)"]]) +
      p("<b>Usuários</b>: internos (gestor) e externos (investidor, credor, fisco).")]],
    pontos: [
      ["obj", "Qual o objeto da Contabilidade?", "O patrimônio.", "Não é o lucro."],
      ["fin", "Qual a finalidade?", "Informar para decidir.", "Banco empresta."],
      ["tec", "Quais as técnicas?", "Escrituração, demonstrações, auditoria e análise.", "Registrar a interpretar."],
      ["eq", "Qual a equação?", "Ativo = passivo + PL.", "100 = 60 + 40."],
      ["desc", "O que é passivo a descoberto?", "Passivo exigível maior que o ativo.", "PL −30."],
      ["prop", "Capital próprio e de terceiros?", "PL e passivo exigível.", "40 e 60."],
      ["int", "Capital a integralizar faz o quê?", "Reduz o PL.", "100 − 30 = 70."],
      ["teo", "Que teoria usamos?", "Patrimonialista: contas patrimoniais e de resultado.", "Materialista: integrais e diferenciais."]
    ],
    mapa: ["Conceito", [["Ciência social", [["Objeto: patrimônio"], ["Fim: informar"]]], ["Técnicas", [["Registrar"], ["Demonstrar"], ["Auditar"], ["Analisar"]]], ["Equação", [["A = P + PL"], ["PL pode ser negativo"]]], ["Capital", [["Próprio"], ["Terceiros"], ["A integralizar"]]]]],
    itens: [
      ["E", "obj", "O objeto de estudo da Contabilidade é o lucro das entidades com fins econômicos.", "1) É o <b>patrimônio</b>. 2) De <b>qualquer</b> entidade. 3) O lucro é uma das variações.", "Igreja: patrimônio sem lucro.", "Empresas são o caso mais visto.", "O médico estuda o corpo, não só a febre.", "Patrimônio de todos."],
      ["C", "desc", "Se o ativo é de R$ 100 mil e o passivo exigível é de R$ 130 mil, há passivo a descoberto de R$ 30 mil.", "1) 100 − 130 = <b>−30</b>. 2) Os bens não cobrem as dívidas. 3) O PL aparece negativo do lado direito.", "Vendendo tudo, ainda deve 30.", "Pôr o PL no ativo.", "Cobertor curto.", "Dívida maior que tudo."],
      ["E", "int", "O capital a integralizar aumenta o patrimônio líquido, por representar direito contra os sócios.", "1) Aparece no PL com sinal <b>negativo</b>. 2) O dinheiro ainda não veio. 3) PL: 100 − 30 = 70.", "Débito em capital a integralizar; crédito em capital.", "É de fato uma promessa a receber, mas a lei manda reduzir.", "Prometer a vaquinha não enche o cofre.", "Prometeu, subtrai."],
      ["C", "tec", "Escrituração, elaboração de demonstrações, auditoria e análise são técnicas contábeis.", "1) As quatro clássicas. 2) Nessa ordem. 3) Técnica não é finalidade.", "Lançar, resumir, conferir, interpretar.", "Trocar análise por gestão.", "Cozinhar, servir, provar, opinar.", "Registra, resume, revê, reflete."],
      ["E", "teo", "Na teoria materialista, as contas dividem-se em patrimoniais e de resultado.", "1) Isso é <b>patrimonialista</b>. 2) Materialista: <b>integrais e diferenciais</b>. 3) Personalista: agentes e proprietário.", "Caixa: integral. Capital: diferencial.", "Nomes parecidos.", "Três jeitos de arrumar o armário.", "Patrimonialista: patrimoniais."],
      ["C", "eq", "O pagamento de uma dívida em dinheiro reduz o ativo e o passivo e mantém o patrimônio líquido.", "1) 100 = 60 + 40. 2) Paga 20: 80 = 40 + 40. 3) PL igual.", "Caixa −20, fornecedor −20.", "Sair dinheiro sugere perda.", "Devolver o livro emprestado.", "Os dois pratos descem juntos."]
    ]
  });

  n("DT.garant", {
    secoes: [["Garantias e privilégios do crédito tributário",
      p("<b>Garantia</b> assegura o pagamento. <b>Privilégio</b> é ser pago antes. A lista do CTN <b>não é fechada</b>, e a garantia não muda a natureza do crédito (art. 183).") + ex("hipoteca de imóvel para garantir ICMS: o crédito continua tributário.") +
      p("Respondem <b>todos</b> os bens e rendas do devedor, até com hipoteca ou cláusula de impenhorabilidade <b>voluntária</b>. Só escapam os que a <b>lei</b> diz <b>absolutamente</b> impenhoráveis (art. 184).") + ex("salário e ferramentas de trabalho escapam. Imóvel que o pai doou com cláusula: não. Bem de família: protegido, salvo tributos do próprio imóvel.") +
      p("<b>Fraude à execução</b> (art. 185): presume-se se o devedor vende ou onera bens depois da <b>inscrição em dívida ativa</b>, sem reservar o bastante.") + ex("inscrito em 10/3, vende o carro em 15/3 e fica sem nada: a venda não vale contra o fisco.") +
      dica("no tributário a presunção é <b>absoluta</b> e não importa a boa-fé do comprador nem registro de penhora (STJ, Tema 290). O marco é a inscrição, não a citação.") +
      p("<b>Indisponibilidade</b> (art. 185-A): o juiz bloqueia bens se o devedor foi <b>citado</b>, <b>não pagou nem ofereceu bens</b> e <b>nada foi achado</b> depois de buscas. Limita-se ao valor total.") + ex("achou mais que o devido: libera o excesso.") +
      p("<b>Preferência</b> (art. 186): o crédito tributário passa na frente de todos, <b>menos</b> os do <b>trabalho</b> e de <b>acidente de trabalho</b>.") +
      t(["Ordem na falência (Lei 11.101, art. 83)", "Observação"], [["Antes: extraconcursais", "Surgidos <b>depois</b> da falência, inclusive tributos"], ["1. <b>Trabalho até 150 salários mínimos</b> e acidente", "Acima disso: quirografário"], ["2. <b>Garantia real</b>", "Até o valor do bem"], ["3. <b>Tributos</b>", "Sem as multas"], ["4. Quirografários", ""], ["5. <b>Multas</b>, inclusive tributárias", ""], ["6. Subordinados; 7. juros após a falência", ""]]) + dica("fora da falência, o tributo ganha da garantia real. <b>Na falência, perde.</b>") +
      p("O crédito <b>não</b> se sujeita a concurso, falência, recuperação ou inventário (art. 187): a execução segue. A ordem “União primeiro, depois estados, depois municípios” <b>caiu</b> no STF (ADPF 357, de 2021).") + ex("DF e União concorrem em pé de igualdade.") +
      t(["Exige prova de quitação", "Para"], [["Extinguir as obrigações do falido", ""], ["<b>Conceder recuperação judicial</b>", "Ou parcelamento"], ["Partilha", "Tributos dos bens; o arrolamento sumário não exige o ITCD antes (STJ, Tema 1.074)"], ["Contratar com o poder público", "Tributos do ente e da atividade"]]) +
      p("No <b>inventário</b> e na <b>liquidação</b>, tributos são pagos com preferência sobre os demais encargos.") +
      p("<b>Penhora</b>: dinheiro vem primeiro. Fiança bancária e seguro-garantia não podem ser recusados só pela ordem legal (STJ, Tema 1.385, de 2026).")]],
    pontos: [
      ["bens", "Que bens respondem?", "Todos, menos os que a lei torna absolutamente impenhoráveis.", "Cláusula do pai não protege."],
      ["fra", "Quando se presume fraude?", "Venda após a inscrição em dívida ativa sem reserva de bens.", "Boa-fé do comprador não salva."],
      ["ind", "Requisitos da indisponibilidade?", "Citado, não pagou nem indicou bens, e nada foi achado.", "Limite: valor devido."],
      ["pref", "Quem vem antes do tributo?", "Trabalho e acidente de trabalho.", "Fora da falência."],
      ["fal", "E na falência?", "Trabalho até 150 mínimos, garantia real, depois tributos.", "Multas bem depois."],
      ["conc", "União tem preferência sobre o DF?", "Não mais: ADPF 357.", "Igualdade."],
      ["ext", "Tributo surgido depois da falência?", "Extraconcursal: vem antes da fila.", "Art. 188."],
      ["rec", "Recuperação judicial exige quitação?", "Sim, ou parcelamento.", "Art. 191-A."],
      ["rol", "A lista de garantias é fechada?", "Não.", "Lei pode criar outras."]
    ],
    mapa: ["Garantias", [["Bens", [["Todos respondem"], ["Só a lei exclui"]]], ["Fraude", [["Desde a inscrição"], ["Boa-fé não importa"]]], ["Fila", [["Comum: após trabalho"], ["Falência: após garantia real"], ["Multa: depois"]]], ["Entes", [["Sem União primeiro"]]]]],
    itens: [
      ["E", "fra", "A presunção de fraude tributária exige que a alienação ocorra após a citação do devedor na execução.", "1) Era assim até a LC 118/2005. 2) Hoje: <b>inscrição em dívida ativa</b>. 3) Salvo se reservou bens suficientes.", "Inscrição 10/3, venda 15/3, citação 1º/6: fraude.", "No processo civil o marco é outro.", "A sirene toca na inscrição.", "Inscreveu, congelou."],
      ["C", "fal", "Na falência, o crédito com garantia real, até o limite do valor do bem, prefere ao crédito tributário.", "1) Exceção criada em 2005. 2) Trabalho, garantia real, tributo. 3) Fora da falência inverte.", "Banco com hipoteca de 300 recebe antes do ICMS.", "Aplicar a regra geral.", "Na festa cheia, muda a fila.", "Faliu, o banco passa."],
      ["E", "conc", "No concurso entre entes, a União recebe antes dos estados e do DF.", "1) O CTN dizia isso. 2) STF, ADPF 357: <b>não recepcionado</b>. 3) Fere o pacto federativo. 4) A Súmula 563 foi cancelada.", "Dividem conforme o caso.", "O texto antigo continua impresso.", "Irmãos na mesma fila.", "Federação sem primogênito."],
      ["E", "bens", "O imóvel gravado com cláusula de impenhorabilidade por testamento não responde pelos tributos do proprietário.", "1) Cláusula de <b>vontade</b> não vale contra o fisco. 2) Só a impenhorabilidade <b>legal</b> absoluta. 3) Vale qualquer data da cláusula.", "Fazenda herdada com cláusula: penhorável.", "Funciona contra credores comuns.", "Placa particular não para o trânsito.", "Só a lei protege."],
      ["C", "ext", "São extraconcursais os créditos tributários de fatos geradores ocorridos no curso da falência.", "1) CTN, art. 188. 2) Mantêm a massa funcionando. 3) Pagos antes dos concursais.", "ICMS da venda do estoque pela massa.", "Pôr todos os tributos no mesmo lugar.", "Conta de luz do velório vem antes da herança.", "Depois da quebra, fora da fila."],
      ["C", "pref", "Fora da falência, o crédito tributário prefere a qualquer outro, ressalvados os de natureza trabalhista e de acidente de trabalho.", "1) Art. 186. 2) Não importa a data nem a natureza do outro. 3) Garantia real perde aqui.", "Hipoteca de 2020 x ICMS de 2026: ICMS.", "Lembrar só da ordem da falência.", "Só o prato do trabalhador vem antes.", "Trabalho, tributo, o resto."]
    ]
  });

  n("CEP.obr", {
    secoes: [["Obrigações no Código Civil",
      t(["Tipo", "Regra", "Exemplo"], [["<b>Dar coisa certa</b>", "Acessórios vão juntos; credor não é obrigado a receber outra, mesmo mais valiosa", "Aquele carro"], ["Dar coisa <b>incerta</b>", "Gênero e quantidade; quem escolhe é o <b>devedor</b>, em regra; nem o pior, nem o melhor", "10 sacas de café"], ["<b>Fazer</b>", "Se recusar algo pessoal: perdas e danos; se não, terceiro faz à custa dele", "Pintor famoso x pedreiro"], ["Não fazer", "Descumpre ao fazer", "Não construir muro"], ["<b>Alternativa</b>", "Uma entre várias; escolha do <b>devedor</b>", "Carro ou moto"]]) +
      t(["Coisa perdida antes da entrega", "Efeito"], [["<b>Sem culpa</b>", "Resolve; devolve o que recebeu"], ["<b>Com culpa</b>", "<b>Valor + perdas e danos</b>"]]) + dica("“o gênero nunca perece”: perder o café do armazém não libera quem deve café.") +
      t(["", "Divisível", "<b>Solidária</b>"], [["Ideia", "Cada um a sua parte", "Cada um pelo <b>todo</b>"], ["Origem", "Regra", "<b>Não se presume</b>: lei ou vontade"], ["Pagou tudo", "", "Cobra dos outros a cota"], ["Perdoou um", "", "Desconta a parte dele"], ["Virou perdas e danos", "", "Solidariedade <b>continua</b>; a culpa responde só o culpado"]]) + ex("3 devem 300 solidários: o credor cobra 300 de um; ele cobra 100 de cada.") +
      p("Se um devedor solidário é <b>insolvente</b>, os outros dividem a parte dele, até o exonerado.") +
      t(["Transmissão", "Precisa de quem"], [["<b>Cessão de crédito</b>", "<b>Notificar</b> o devedor, sem anuência; o cedente garante a <b>existência</b>, não que ele pague"], ["<b>Assunção de dívida</b>", "<b>Consentimento expresso</b> do credor; silêncio é <b>recusa</b>"]]) + ex("vender um cheque x o amigo assumir seu empréstimo.") +
      p("<b>Pagamento</b>: lugar, em regra, <b>domicílio do devedor</b> (quesível). Pagar repetidamente em outro lugar faz presumir renúncia. Quitação da <b>última</b> parcela presume as anteriores. Terceiro <b>interessado</b> (fiador) se sub-roga; o não interessado só tem reembolso se pagar em nome próprio.") +
      t(["Forma especial", "É", "Exemplo"], [["<b>Consignação</b>", "Depósito quando o credor recusa", "Aluguel recusado"], ["<b>Sub-rogação</b>", "Quem paga toma o lugar do credor", "Fiador"], ["Imputação", "Escolher qual dívida paga; juros antes", ""], ["<b>Dação</b>", "Credor <b>aceita</b> outra coisa", "Moto por dinheiro"], ["<b>Novação</b>", "Nova dívida <b>extingue</b> a antiga; exige intenção", "Troca de contrato"], ["<b>Compensação</b>", "Devem um ao outro: líquidas, vencidas, fungíveis", "100 x 60: sobra 40"], ["<b>Confusão</b>", "Credor e devedor viram um", "Herdou do credor"], ["<b>Remissão</b>", "Perdão aceito", ""]]) +
      p("<b>Inadimplemento</b>: <b>mora</b> (atraso, ainda útil) x <b>absoluto</b> (não serve mais). Com data certa, a mora é automática; sem data, precisa cobrar. Em ilícito, desde o fato. Quem está em mora responde até por caso fortuito, salvo provar que o dano viria igual.") + ex("vestido de noiva entregue depois da festa: absoluto.") +
      p("<b>Perdas e danos</b>: o que perdeu + o que <b>deixou de ganhar</b>. <b>Juros legais</b> desde a Lei 14.905/2024: <b>Selic menos IPCA</b>; correção pelo IPCA.") +
      p("<b>Cláusula penal</b>: multa combinada. Teto: o valor da obrigação; o juiz <b>deve</b> reduzir se cumpriu parte ou é excessiva. Não precisa provar prejuízo. <b>Arras</b> (sinal): quem deu e desistiu perde; quem recebeu e desistiu <b>devolve em dobro</b>.") + ex("sinal de 5 mil: vendedor desiste, paga 10 mil.")]],
    pontos: [
      ["cert", "Coisa certa perdida: e agora?", "Sem culpa, resolve; com culpa, valor mais perdas e danos.", "Carro queimado."],
      ["inc", "Quem escolhe na coisa incerta?", "O devedor, em regra, sem dar o pior.", "Café médio."],
      ["sol", "Solidariedade se presume?", "Não: lei ou vontade.", "Cada um pelo todo."],
      ["ces", "Cessão de crédito precisa de aceite do devedor?", "Não, só notificação.", "Assunção precisa do credor."],
      ["sub", "O que é sub-rogação?", "Quem paga assume o lugar do credor.", "Fiador."],
      ["nov", "O que é novação?", "Nova obrigação que extingue a antiga, com intenção.", "Contrato novo."],
      ["comp", "Requisitos da compensação?", "Dívidas líquidas, vencidas e de coisas fungíveis.", "100 x 60."],
      ["mora", "Mora e inadimplemento absoluto?", "Atraso ainda útil; prestação inútil.", "Vestido após a festa."],
      ["pen", "Cláusula penal exige provar prejuízo?", "Não.", "Teto: valor da obrigação."],
      ["arr", "Quem recebeu sinal e desistiu?", "Devolve em dobro.", "5 mil: paga 10."]
    ],
    mapa: ["Obrigações", [["Tipos", [["Certa e incerta"], ["Fazer"], ["Solidária: todo"]]], ["Transmitir", [["Crédito: avisa"], ["Dívida: credor aceita"]]], ["Extinguir", [["Dação"], ["Novação"], ["Compensação"]]], ["Descumprir", [["Mora"], ["Cláusula penal"], ["Arras em dobro"]]]]],
    itens: [
      ["E", "sol", "Havendo mais de um devedor, presume-se a solidariedade.", "1) Art. 265: <b>não se presume</b>. 2) Lei ou vontade. 3) Sem isso, cada um paga a sua parte.", "3 devem 300: 100 cada.", "Protegeria o credor, mas não é a regra.", "Dividir a conta é o normal.", "Solidário só se escrito."],
      ["C", "ces", "A cessão de crédito independe da concordância do devedor, mas só produz efeito contra ele após notificação.", "1) Muda só para quem paga. 2) Sem aviso, pagar ao antigo vale. 3) Na dívida, ao contrário, o credor precisa aceitar.", "Loja vende o carnê ao banco e avisa.", "Confundir com assunção.", "Mudou o endereço do pagamento: avise.", "Crédito avisa; dívida pede."],
      ["E", "arr", "Se quem recebeu as arras desistir do contrato, deverá restituí-las na forma simples.", "1) Devolve <b>em dobro</b>, com correção e juros. 2) Quem <b>deu</b> e desistiu: perde. 3) Pode haver indenização extra nas confirmatórias.", "Recebeu 5, paga 10.", "Devolver parece justo.", "Quebrou a palavra, paga dobrado.", "Recebeu e fugiu: dobro."],
      ["C", "cert", "Perdendo-se a coisa certa sem culpa do devedor, antes da tradição, resolve-se a obrigação para ambas as partes.", "1) Ninguém deve nada. 2) Devolve o que foi pago. 3) Com culpa: valor + perdas.", "Raio queima o carro vendido.", "Impor perdas e danos sem culpa.", "Show cancelado por tempestade: devolve ingresso.", "Sem culpa, volta tudo."],
      ["E", "inc", "Perecendo por incêndio o café do devedor de dez sacas não individualizadas, resolve-se a obrigação.", "1) Coisa <b>incerta</b>: gênero. 2) Pode comprar outro café. 3) Só libera depois da <b>escolha</b>, comunicada.", "Compra de outro produtor.", "Aplicar regra da coisa certa.", "Perdeu a nota de 10, ainda deve 10.", "Gênero não morre."],
      ["C", "nov", "Na novação, a constituição de nova obrigação extingue a anterior.", "1) Precisa de intenção de novar. 2) Extinguem-se garantias, salvo acordo. 3) Fiador não consultado fica livre.", "Dívida de 10 trocada por outra de 8 em 12 vezes.", "Confundir com parcelar, que mantém a dívida.", "Troca o quadro, não a moldura.", "Nova mata a velha."]
    ]
  });

  n("DF.lrfplan", {
    secoes: [["LRF: LDO, LOA, programação e limitação (arts. 3º a 10)",
      p("A <b>Lei de Responsabilidade Fiscal</b> (LC 101/2000) deu novas tarefas aos orçamentos. O art. 3º, sobre plano plurianual, foi <b>vetado</b>.") +
      t(["A LDO passou a tratar de", "Exemplo"], [["<b>Equilíbrio</b> entre receita e despesa", ""], ["Critérios de <b>limitação de empenho</b>", "Cortar viagem primeiro"], ["Controle de <b>custos</b> e avaliação de programas", ""], ["Condições para <b>transferir</b> a entidades públicas e privadas", "Asilo"]]) +
      t(["Anexo da LDO", "Contém"], [["<b>Metas Fiscais</b>", "Metas de receita, despesa, <b>resultado primário e nominal</b> e dívida, para o ano e os <b>2 seguintes</b>; avaliação do <b>ano anterior</b>; evolução do patrimônio líquido em <b>3 anos</b>; situação previdenciária; <b>renúncia</b> de receita e margem de expansão das despesas continuadas"], ["<b>Riscos Fiscais</b>", "<b>Passivos contingentes</b> e outros riscos, e o que fazer"]]) + ex("ação judicial que pode custar R$ 500 milhões: riscos.") +
      dica("os dois anexos são da <b>LDO</b>, não da LOA. A mensagem da União traz ainda um anexo com política monetária e metas de inflação.") +
      t(["Na LOA", "Regra"], [["<b>Demonstrativo</b> de compatibilidade com as metas", "Anexo"], ["Demonstrativo do efeito das renúncias", ""], ["<b>Reserva de contingência</b>", "Percentual da receita corrente líquida, definido na <b>LDO</b>; para passivos contingentes"], ["Dívida: refinanciamento", "Aparece <b>separado</b>"], ["Correção do principal refinanciado", "Não pode passar do índice da LDO"], ["Investimento de mais de um ano", "Só se no plano plurianual"], ["Dotação <b>ilimitada</b> ou de finalidade <b>imprecisa</b>", "Proibida"]]) +
      p("<b>Banco Central</b>: lucro vai ao Tesouro; prejuízo é obrigação do Tesouro. Regras depois detalhadas em lei própria (13.820/2019).") +
      t(["Prazo", "O quê", "Artigo"], [["<b>30 dias</b> após publicar o orçamento", "Programação financeira e <b>cronograma mensal</b> de desembolso, pelo Executivo", "8º"], ["<b>Bimestre</b>: receita ameaça a meta", "Poderes e Ministério Público limitam empenho <b>nos 30 dias seguintes</b>, por ato próprio", "9º"], ["Fim de <b>maio, setembro e fevereiro</b>", "Executivo mostra as metas do quadrimestre em <b>audiência pública</b>", "9º, §4º"], ["30 dias após publicar", "Metas <b>bimestrais</b> de arrecadação e medidas contra a sonegação", "13"]]) + ex("receita caiu em março e abril: corte até 30 de maio.") +
      p("<b>Não se corta</b>: obrigação constitucional ou legal, <b>serviço da dívida</b>, o que a LDO ressalvar e, desde a LC 177/2021, <b>inovação e pesquisa</b> do fundo próprio.") +
      dica("o Executivo <b>não</b> pode cortar o orçamento dos outros Poderes: o STF derrubou essa regra (ADI 2.238).") +
      p("Se a receita volta, recompõe-se de forma <b>proporcional</b> aos cortes.") + p("Dinheiro <b>vinculado</b> só vai ao seu fim, <b>mesmo em outro ano</b>.") + ex("sobra da saúde de 2026 segue na saúde em 2027.") +
      p("<b>Art. 10</b>: a execução identifica quem recebe <b>precatórios</b>, para respeitar a ordem.")]],
    pontos: [
      ["ldo", "O que a LRF pôs na LDO?", "Equilíbrio, limitação de empenho, custos e condições de transferência.", "Art. 4º."],
      ["amf", "O que há no Anexo de Metas?", "Metas do ano e dos 2 seguintes, avaliação anterior e renúncias.", "Primário e nominal."],
      ["arf", "E no de Riscos?", "Passivos contingentes e providências.", "Ação judicial."],
      ["res", "Onde fica a reserva de contingência?", "Na LOA; forma e montante na LDO.", "% da receita corrente líquida."],
      ["p30", "O que se faz em 30 dias após o orçamento?", "Programação financeira e cronograma mensal.", "Executivo."],
      ["lim", "Quando limitar empenho?", "Se ao fim do bimestre a receita ameaça a meta, nos 30 dias seguintes.", "Cada Poder por ato próprio."],
      ["nao", "O que não se corta?", "Obrigação legal, dívida, ressalvas da LDO, pesquisa.", "Precatório."],
      ["aud", "Quando são as audiências?", "Até o fim de maio, setembro e fevereiro.", "Quadrimestre."],
      ["vin", "Recurso vinculado muda de ano?", "Continua vinculado.", "Saúde."]
    ],
    mapa: ["LRF planejamento", [["LDO", [["Metas: 3 anos"], ["Riscos"], ["Critérios de corte"]]], ["LOA", [["Reserva"], ["Compatível"], ["Sem dotação ilimitada"]]], ["Execução", [["30 dias: cronograma"], ["Bimestre: corte"]]], ["Controle", [["Maio, setembro, fevereiro"]]]]],
    itens: [
      ["E", "arf", "O Anexo de Riscos Fiscais integra a lei orçamentária anual.", "1) É da <b>LDO</b> (art. 4º, §3º). 2) A LOA traz a <b>reserva</b> para eles. 3) Um avisa, o outro guarda.", "LDO: risco de ação de 500 milhões. LOA: reserva de 1%.", "A reserva na LOA confunde.", "Previsão do tempo x guarda-chuva.", "LDO prevê."],
      ["E", "lim", "Se o Judiciário não limitar o empenho no prazo, o Executivo está autorizado a fazê-lo.", "1) Era o art. 9º, §3º. 2) STF: <b>inconstitucional</b>. 3) Separação dos Poderes. 4) Cada um por ato próprio.", "Tribunal responde pela omissão, mas o governador não corta.", "O texto ainda aparece na lei.", "Vizinho não corta sua luz.", "Cada Poder, sua tesoura."],
      ["C", "nao", "O pagamento do serviço da dívida não se sujeita à limitação de empenho.", "1) Art. 9º, §2º. 2) Nem obrigações legais. 3) Nem o ressalvado na LDO.", "Corta viagem, não juros.", "Achar que tudo pode ser cortado por igual.", "Aperta o lazer, não o aluguel.", "Dívida não corta."],
      ["C", "p30", "O Poder Executivo estabelecerá a programação financeira e o cronograma mensal de desembolso até trinta dias após a publicação dos orçamentos.", "1) Art. 8º. 2) Mensal. 3) As metas de arrecadação é que são <b>bimestrais</b>.", "Publicou em 5/1: até 4/2.", "Trocar mensal por bimestral.", "Salário caiu, planeje o mês.", "30 dias, por mês."],
      ["C", "amf", "O Anexo de Metas Fiscais traz metas para o exercício a que se refere e para os dois seguintes.", "1) Total: 3 anos. 2) Valores correntes e constantes. 3) Avalia também o ano anterior.", "LDO 2028: 2028, 2029, 2030.", "Somar três seguintes.", "Este e mais dois.", "1 + 2."],
      ["E", "vin", "Recursos vinculados não utilizados até 31 de dezembro ficam livres para outra finalidade no ano seguinte.", "1) Art. 8º, parágrafo único. 2) Continuam no <b>mesmo</b> fim. 3) Ainda que em outro exercício.", "Sobra de 1 milhão da saúde.", "A anualidade sugere zerar.", "Dinheiro da escola guardado segue da escola.", "Vínculo não vence."]
    ]
  });

  n("CG.dmpl", {
    secoes: [["DMPL e DLPA",
      t(["", "DLPA", "DMPL"], [["Mostra", "Só <b>lucros ou prejuízos acumulados</b>", "<b>Todas</b> as contas do PL"], ["Exigida por", "Lei 6.404, art. 186", "CVM e CPC 26"], ["Relação", "Pode ser <b>incluída</b> na DMPL", "Mais completa"]]) + ex("quem publica a DMPL não precisa publicar a DLPA.") +
      p("A <b>DLPA</b> traz: saldo inicial, ajustes de anos anteriores, <b>reversão</b> de reservas, lucro do ano, transferências para reservas, <b>dividendos</b> e saldo final. Deve indicar o <b>dividendo por ação</b>.") + ex("saldo 0 + lucro 100 − reservas 65 − dividendos 35 = 0.") +
      dica("na S/A, o saldo final de lucros acumulados deve ser <b>zero</b>: tudo precisa de destino. Prejuízo acumulado pode ficar.") +
      p("<b>Ajustes de anos anteriores</b>: só mudança de <b>critério contábil</b> e <b>erro</b> de ano passado. Vão direto ao PL.") + ex("esqueceu depreciação de 2025: ajusta em 2026, sem passar pelo resultado.") +
      p("<b>Colunas da DMPL</b>: capital, reservas de capital, <b>ajustes de avaliação</b>, reservas de lucros, ações em tesouraria, lucros acumulados, participação de não controladores.") +
      t(["Fato", "Efeito no total do PL"], [["Lucro do ano", "<b>+</b>"], ["Aumento de capital em <b>dinheiro ou bens</b>", "<b>+</b>"], ["Ágio na emissão de ações", "+"], ["Venda de ações em tesouraria", "+"], ["Outros resultados abrangentes", "+ ou −"], ["<b>Dividendos</b> e juros sobre capital próprio", "<b>−</b>"], ["Prejuízo", "−"], ["<b>Compra</b> de ações próprias", "<b>−</b>"], ["Aumento de capital com <b>reservas</b>", "<b>0</b>"], ["Constituir reserva legal", "<b>0</b>"], ["Reverter reserva", "<b>0</b>"], ["Absorver prejuízo com reserva", "<b>0</b>"]]) +
      t(["Exemplo (R$ mil)", "Capital", "Reservas", "Lucros", "Total"], [["Início", "500", "100", "0", "600"], ["Capital em dinheiro", "+50", "", "", "+50"], ["Capital com reservas", "+40", "−40", "", "0"], ["Lucro", "", "", "+100", "+100"], ["Reservas", "", "+65", "−65", "0"], ["Dividendos", "", "", "−35", "−35"], ["<b>Fim</b>", "<b>590</b>", "<b>125</b>", "<b>0</b>", "<b>715</b>"]]) +
      p("<b>Ordem para absorver prejuízo</b>: lucros acumulados, <b>reservas de lucros</b> e, por último delas, a <b>legal</b>. Depois, se quiser, reservas de capital.") +
      p("<b>Reserva legal</b>: 5% do lucro, até 20% do capital; facultativa se, com reservas de capital, passar de 30%.") + ex("lucro 100: 5.") +
      p("<b>Resultado abrangente</b> = lucro + outros resultados abrangentes (como ajuste de investimento no exterior). Pode aparecer separado.") + ex("lucro 100 + ajuste 8 = 108.")]],
    pontos: [
      ["dif", "DLPA e DMPL?", "Lucros acumulados; todo o PL.", "A segunda inclui a primeira."],
      ["zero", "O saldo de lucros acumulados na S/A?", "Zero: todo lucro tem destino.", "Prejuízo pode ficar."],
      ["aj", "O que são ajustes de anos anteriores?", "Mudança de critério ou erro, direto no PL.", "Depreciação esquecida."],
      ["mais", "O que aumenta o PL?", "Lucro, capital em dinheiro ou bens, ágio.", "+150."],
      ["men", "O que diminui?", "Dividendos, prejuízo e compra de ações próprias.", "−35."],
      ["nada", "O que não altera o total?", "Movimentos internos: reservas e capital com reservas.", "Troca de coluna."],
      ["abs", "Ordem para absorver prejuízo?", "Lucros acumulados, reservas de lucros, legal por último.", "Art. 189."],
      ["leg", "Regra da reserva legal?", "5% do lucro até 20% do capital.", "Lucro 100: 5."]
    ],
    mapa: ["DMPL", [["Entra", [["Lucro"], ["Capital novo"], ["Ágio"]]], ["Sai", [["Dividendo"], ["Ações próprias"], ["Prejuízo"]]], ["Só troca", [["Reserva legal"], ["Capital com reservas"]]], ["DLPA", [["Só lucros"], ["Saldo zero"], ["Dividendo por ação"]]]]],
    itens: [
      ["E", "nada", "O aumento do capital social com reservas de lucros eleva o total do patrimônio líquido.", "1) Capital +40. 2) Reserva −40. 3) Total <b>igual</b>. 4) Só dinheiro ou bens novos aumentam.", "500 + 100 = 540 + 60.", "“Aumento” no nome.", "Passar dinheiro de um bolso a outro.", "Troca de coluna, total igual."],
      ["C", "men", "A aquisição de ações da própria companhia reduz o patrimônio líquido.", "1) Sai caixa. 2) Ações em tesouraria são <b>dedução</b> do PL. 3) Não são ativo.", "Compra por 20: PL −20.", "Ações costumam ser investimento.", "Devolver dinheiro ao sócio.", "Tesouraria subtrai."],
      ["E", "aj", "Erro de exercício anterior descoberto no ano deve ser corrigido no resultado do ano corrente.", "1) Não é desempenho deste ano. 2) Vai a lucros acumulados. 3) Reapresenta-se o comparativo. 4) Mudança de <b>estimativa</b>, sim, vai ao resultado, daqui para a frente.", "Depreciação de 2025 omitida.", "Descoberto agora, parece ser de agora.", "Corrigir a prova antiga, não a nova.", "Erro velho: PL."],
      ["C", "dif", "A DLPA pode ser incluída na demonstração das mutações do patrimônio líquido.", "1) Lei 6.404, art. 186, §2º. 2) A coluna de lucros da DMPL é a DLPA. 3) O contrário não vale.", "Publica só a DMPL.", "Inverter.", "Mapa do estado contém a cidade.", "Maior engloba."],
      ["C", "mais", "PL inicial de R$ 600 mil, capital em dinheiro de R$ 50 mil, lucro de R$ 100 mil e dividendos de R$ 35 mil resultam em PL final de R$ 715 mil.", "1) 600 + 50 = 650. 2) +100 = 750. 3) −35 = <b>715</b>. 4) Reservas criadas não mudam.", "Se criou reserva de 65: igual.", "Tirar também as reservas.", "Entra e sai do pote.", "Só o que cruza a porta."],
      ["E", "zero", "Na companhia, é permitido manter saldo positivo em lucros acumulados no balanço de encerramento.", "1) Desde a Lei 11.638/2007 e o art. 202, §6º, não. 2) Destina: reservas ou <b>dividendos</b>. 3) Durante o ano a conta é usada.", "Sobrou 10 sem destino: dividendo.", "A conta continua existindo.", "Mesa limpa no fim do jantar.", "Lucro com destino."]
    ]
  });

  n("CPU.estd", {
    secoes: [["Estágios da despesa",
      t(["Estágio", "O que é", "Exemplo: 10 computadores, R$ 30 mil"], [["Fixação", "Dotação na lei", "Há crédito"], ["<b>1. Empenho</b>", "Ato que <b>reserva</b> dotação e cria obrigação pendente ou não de condição", "Reserva 30 mil"], ["<b>2. Liquidação</b>", "Verifica o <b>direito</b> do credor por documentos", "Conferiu nota e entrega"], ["<b>3. Pagamento</b>", "Entrega o dinheiro após <b>ordem</b>", "Transfere"]]) +
      p("É <b>proibido</b> gastar sem empenho <b>prévio</b>. A <b>nota</b> de empenho (documento) pode ser dispensada em lei; o empenho, <b>nunca</b>.") + ex("folha de pessoal: dispensa a nota.") +
      t(["Tipo de empenho", "Valor", "Pagamento", "Exemplo"], [["<b>Ordinário</b>", "Certo", "Uma vez", "Mesa"], ["<b>Global</b>", "Certo", "<b>Parcelado</b>", "Aluguel"], ["<b>Estimativo</b>", "<b>Incerto</b>", "Vários", "Luz, água"]]) +
      p("O empenho não passa do crédito. Estimou <b>menos</b>: reforça. Estimou <b>mais</b>: anula a sobra.") + ex("luz: empenhou 12 mil, gastou 11 mil: anula mil.") +
      p("<b>Liquidação</b> apura: <b>origem e objeto</b>, <b>valor exato</b>, <b>a quem</b> pagar. Base: contrato, nota de empenho e <b>prova da entrega</b>.") + dica("liquidar não é pagar. É conferir.") +
      p("<b>Ordem de pagamento</b>: despacho da autoridade. O pagamento exige despesa <b>liquidada</b>. Pagamento antecipado é exceção, com garantia (Lei 14.133, art. 145).") +
      t(["Situação em 31/12", "Fica como"], [["Liquidado, não pago", "Restos a pagar <b>processados</b>; não devem ser cancelados"], ["Empenhado, não liquidado", "<b>Não processados</b>; ou anula"], ["Ano encerrado, com saldo e sem processar na época; prescrição interrompida; compromisso reconhecido depois", "<b>Despesas de exercícios anteriores</b>, orçamento atual"]]) + ex("professor teve promoção de 2025 reconhecida em 2027: exercícios anteriores.") +
      p("<b>Suprimento de fundos</b> (adiantamento): dinheiro entregue a <b>servidor</b> para gasto que não pode esperar o processo. Sempre com empenho antes e prestação de contas.") +
      t(["Não recebe adiantamento", ""], [["Em <b>alcance</b> (não prestou contas no prazo)", ""], ["Responsável por <b>dois</b> adiantamentos", ""]]) + ex("gasolina em viagem.") +
      t(["Estágio", "Lei 4.320 (orçamento)", "Patrimônio"], [["Empenho", "<b>Despesa do ano</b>", "Em regra, nada"], ["Liquidação", "Crédito liquidado", "Passivo, se ainda não havia"], ["Pagamento", "Pago", "Baixa caixa e passivo"]]) +
      p("<b>Etapas do planejamento</b> antes: fixação, descentralização de créditos, programação, licitação e contrato.") +
      p("Final de mandato: nos <b>últimos dois quadrimestres</b> não se assume obrigação que não possa ser paga no mandato ou sem caixa (LRF, art. 42).")]],
    pontos: [
      ["ord", "Qual a ordem?", "Empenho, liquidação e pagamento.", "Reserva, confere, paga."],
      ["emp", "Pode dispensar o empenho?", "Não. Só a nota, em casos legais.", "Folha."],
      ["tip", "Tipos de empenho?", "Ordinário, global e estimativo.", "Mesa, aluguel, luz."],
      ["liq", "O que a liquidação apura?", "Origem e objeto, valor e credor.", "Nota e entrega."],
      ["rp", "Restos processados?", "Liquidados e não pagos.", "Não se cancelam."],
      ["dea", "O que são despesas de exercícios anteriores?", "Dívidas de ano encerrado pagas no orçamento atual.", "Promoção reconhecida depois."],
      ["sup", "Quem não recebe adiantamento?", "Em alcance ou com dois em aberto.", "Lei 4.320, art. 69."],
      ["ant", "Paga antes da entrega?", "Só como exceção, com regras e garantia.", "Lei 14.133."],
      ["reg", "Quando a despesa pertence ao ano?", "Quando empenhada.", "Orçamento."]
    ],
    mapa: ["Estágios da despesa", [["Empenho", [["Reserva"], ["Ordinário"], ["Global"], ["Estimativo"]]], ["Liquidação", [["O quê"], ["Quanto"], ["A quem"]]], ["Pagamento", [["Ordem"], ["Dinheiro"]]], ["31/12", [["Processado"], ["Não processado"], ["Anos anteriores"]]]]],
    itens: [
      ["E", "emp", "Em casos especiais, a lei permite a realização de despesa sem prévio empenho.", "1) Art. 60: <b>vedada</b>. 2) O §1º dispensa a <b>nota</b>. 3) Documento não é o ato.", "Folha: empenhada, sem nota.", "Lê “dispensada” e esquece o quê.", "Dispensar o recibo, não a compra.", "Nota sim, empenho não."],
      ["C", "tip", "O empenho de despesa com valor certo e pagamento parcelado, como aluguel, é do tipo global.", "1) Certo + parcelas = <b>global</b>. 2) Incerto = estimativo. 3) Certo + único = ordinário.", "12 × 5 mil = 60 mil.", "Parcelado lembra estimativo.", "Mensalidade fixa.", "Global: sabe tudo, paga aos poucos."],
      ["E", "liq", "A liquidação consiste na entrega do numerário ao credor.", "1) Isso é <b>pagamento</b>. 2) Liquidar: <b>verificar o direito</b>. 3) No comércio, liquidar é quitar; aqui, não.", "Conferiu os 10 computadores.", "Sentido comum da palavra.", "Conferir a conta antes de abrir a carteira.", "Liquidar é conferir."],
      ["C", "rp", "Despesa empenhada e liquidada, não paga até 31 de dezembro, é inscrita em restos a pagar processados.", "1) Credor cumpriu. 2) Tem direito. 3) Cancelar seria calote. 4) Sem liquidação: não processado.", "Entregou em 20/12.", "Trocar pela falta de pagamento.", "Comeu, falta pagar.", "Processou, deve."],
      ["C", "sup", "É vedado conceder suprimento de fundos a servidor responsável por dois adiantamentos.", "1) Art. 69 da Lei 4.320. 2) Nem a quem está em alcance. 3) Um aberto: pode mais um.", "Já tem dois sem prestar contas.", "Achar que um já impede.", "Terceira mesada só após explicar as duas.", "Dois é o limite."],
      ["E", "dea", "As despesas de exercícios anteriores são pagas à conta do orçamento do ano em que ocorreu o fato.", "1) Aquele orçamento <b>acabou</b>. 2) Usa o <b>atual</b>, elemento 92. 3) Resto a pagar é diferente: já estava empenhado.", "Dívida de 2025 reconhecida em 2027: orçamento de 2027.", "“Anteriores” puxa para trás.", "Conta velha, dinheiro de hoje.", "Orçamento de quando paga."]
    ]
  });

  n("DT.juris", {
    secoes: [["Jurisprudência do STF e do STJ que mais importa",
      p("Situação pesquisada até <b>27/12/2026</b>. Decisões podem ter novos recursos.") +
      t(["ICMS", "Decisão"], [["Transferência entre lojas do mesmo dono", "Não incide (ADC 49; Tema 1.099)"], ["Energia e telecomunicações", "Alíquota acima da geral é inconstitucional (Tema 745)"], ["<b>DIFAL</b> a não contribuinte", "Exigiu lei complementar (Tema 1.093); com a LC 190, cobrança desde <b>abril de 2022</b> (Tema 1.266)"], ["Substituição: preço final <b>menor</b>", "Devolve a diferença (Tema 201)"], ["Substituição: preço final <b>maior</b>", "Estado pode cobrar o complemento, com lei própria"], ["Declarar e <b>não repassar</b> com dolo e repetição", "É crime (RHC 163.334)"], ["Nota inidônea, comprador de boa-fé", "Mantém crédito (Súmula 509 STJ)"], ["Demanda de energia contratada", "Só a <b>utilizada</b> (Tema 176)"], ["Apreender mercadoria para cobrar", "Proibido (Súmula 323)"], ["<b>Revogar benefício</b> de convênio sozinho", "Não: depende do CONFAZ (2026)"]]) +
      t(["ISS", "Decisão"], [["Locação de <b>bens móveis</b>, só a locação", "Não incide (SV 31)"], ["Software, padrão ou sob medida", "<b>ISS</b> (ADI 1.945)"], ["Lista", "Taxativa, com leitura extensiva (Tema 296)"], ["Industrialização por encomenda de item que volta à venda", "Não é ISS (Tema 816)"], ["Franquia; plano de saúde", "Incide ISS"]]) +
      t(["Patrimônio", "Decisão"], [["ITBI na integralização de capital", "Imune mesmo para imobiliária (<b>Tema 1.348</b>, 10/2026), até o capital (Tema 796)"], ["Base do ITBI", "Valor declarado presume-se certo (STJ, Tema 1.113)"], ["Alíquota de <b>IPTU pela área</b>", "Inconstitucional (Tema 1.455, 2026)"], ["IPTU: aumentar base por decreto", "Só inflação (Súmula 160 STJ), salvo critérios em lei"], ["ITCD progressivo", "Pode (Tema 21), hoje <b>deve</b>"], ["ITCD do exterior", "Exigia lei complementar (Tema 825)"], ["<b>VGBL e PGBL</b> por morte", "Não paga ITCD (Tema 1.214)"], ["IPVA: locadora e domicílio", "Estado do domicílio do dono (Tema 708)"]]) +
      t(["Federais", "Decisão"], [["ICMS na base do PIS e Cofins", "<b>Fora</b> (Tema 69)"], ["ISS na base do PIS e Cofins", "<b>Fora</b> (Tema 118, 2026)"], ["Selic em devolução de tributo", "Sem IR e CSLL (Tema 962)"]]) +
      t(["Multas, juros, processo", "Decisão"], [["Multa de <b>mora</b>", "Até <b>20%</b> (Tema 816)"], ["Multa <b>qualificada</b>", "Até 100%; <b>150%</b> na reincidência (Tema 863)"], ["Multa <b>isolada</b>", "Até 60% do tributo; com agravante, 100% (Tema 487)"], ["Juros e correção de estados e municípios", "Não passam da <b>Selic</b> (Temas 1.062 e 1.217)"], ["Fechar loja; proibir nota por dívida", "Sanção política: proibido (Súmulas 70 e 547)"], ["Depósito para recorrer", "Inconstitucional (SV 21)"], ["Crime do art. 1º da Lei 8.137", "Só após <b>lançamento definitivo</b> (SV 24)"], ["Redirecionar ao sócio", "Dissolução irregular (Súmula 435); só não pagar, não (Súmula 430)"], ["Execução fiscal de pequeno valor", "Pode ser extinta por falta de interesse (Tema 1.184)"]]) +
      dica("leia quem perguntou: “segundo a <b>lei</b>” ou “segundo o <b>STF</b>”. A resposta pode ser oposta.") +
      p("<b>Modulação</b>: o Tribunal escolhe a data do efeito.") + ex("a decisão da ADC 49 valeu a partir de 2024.")]],
    pontos: [
      ["sv31", "Locação de móvel paga ISS?", "Não (SV 31).", "Só a locação pura."],
      ["soft", "Software paga o quê?", "ISS.", "Padrão ou sob medida."],
      ["t69", "ICMS e ISS na base do PIS e Cofins?", "Fora, os dois.", "Temas 69 e 118."],
      ["t1348", "Imobiliária integraliza capital com imóvel?", "Imune ao ITBI, até o capital.", "Outubro de 2026."],
      ["vgbl", "VGBL por morte paga ITCD?", "Não.", "Tema 1.214."],
      ["mult", "Limites das multas?", "Mora 20%; qualificada 100% ou 150%; isolada 60% em regra.", "Temas 816, 863, 487."],
      ["sel", "Juros do DF podem passar da Selic?", "Não.", "Tema 1.062."],
      ["pol", "O que é sanção política?", "Forçar pagamento impedindo a atividade.", "Fechar a loja."],
      ["soc", "Não pagar basta para cobrar o sócio?", "Não. Dissolução irregular, sim.", "Súmulas 430 e 435."],
      ["sv24", "Quando há crime material tributário?", "Após o lançamento definitivo.", "SV 24."],
      ["iptu", "IPTU com alíquota pela metragem?", "Inconstitucional.", "Tema 1.455."]
    ],
    mapa: ["Jurisprudência", [["ICMS", [["Filial: não"], ["DIFAL: abril de 2022"], ["ST: devolve"]]], ["Municipais", [["Software: ISS"], ["Móvel alugado: não"], ["ITBI: capital imune"]]], ["Multas", [["20, 60, 100, 150"], ["Selic é teto"]]], ["Limites", [["Sem sanção política"], ["Sócio: precisa de causa"]]]]],
    itens: [
      ["C", "t1348", "Segundo decisão do STF de 2026, a imunidade do ITBI na integralização de capital alcança empresa cuja atividade preponderante seja a locação de imóveis.", "1) Tema 1.348, 19/10/2026. 2) A ressalva da preponderância é só para fusão, incorporação, cisão e extinção. 3) Vale até o valor do capital. 4) Salvo fraude.", "Holding da família põe casa de 500 mil no capital: imune.", "Livros até 2026 dizem o contrário.", "Regra do convidado não vale para o dono da festa.", "Capital é incondicional."],
      ["E", "soc", "O simples inadimplemento do ICMS declarado autoriza redirecionar a execução ao sócio-gerente.", "1) Súmula 430 do STJ: não. 2) Exige excesso de poder, infração ou <b>dissolução irregular</b>. 3) Fechar sem avisar: Súmula 435.", "Loja aberta que deve: só a empresa.", "Dever é infração no senso comum.", "Perder dinheiro não é roubar.", "Dever só, não."],
      ["C", "vgbl", "Não incide ITCD sobre os valores de VGBL recebidos por beneficiários em razão da morte do titular.", "1) Tema 1.214. 2) É contratual, não herança. 3) Também PGBL. 4) Cuidado com simulação.", "Filha recebe 200 mil do plano: sem ITCD.", "Recebeu por morte parece herança.", "Seguro de vida também não é herança.", "Plano não é herança."],
      ["E", "mult", "É constitucional multa moratória de 50% sobre o tributo pago com atraso.", "1) Tema 816: teto de <b>20%</b>. 2) Os 100% ou 150% são da <b>qualificada</b>, por fraude. 3) Vedação ao confisco.", "Deve 1.000: multa de mora até 200.", "Misturar tipos.", "Atrasar não é enganar.", "Mora: 20."],
      ["E", "soft", "Sobre o licenciamento de software de prateleira incide ICMS.", "1) STF mudou em 2021. 2) Todo software: <b>ISS</b>, subitem 1.05. 3) Não importa se é padrão.", "Assinatura de antivírus: ISS.", "A distinção antiga está nos livros.", "Programa é serviço, com caixa ou sem.", "Software: serviço."],
      ["C", "pol", "É inadmissível a interdição de estabelecimento como meio coercitivo para cobrança de tributo.", "1) Súmula 70. 2) Também apreender mercadoria (323) e impedir compra de selos (547). 3) O fisco tem execução. 4) O <b>protesto</b> é permitido.", "Lacrar a loja por ICMS: não.", "Protesto e interdição não são iguais.", "Cobrar sem quebrar a perna do devedor.", "Cobra, não fecha."],
      ["C", "t69", "O ICMS não compõe a base de cálculo do PIS e da Cofins.", "1) Tema 69. 2) É dinheiro que passa pela empresa. 3) O destacado na nota. 4) Em 2026, o mesmo para o ISS.", "Venda 1.000, ICMS 200: base 800.", "Parecer faturamento.", "Troco do cliente não é seu.", "Imposto não é receita."]
    ]
  });
})();
