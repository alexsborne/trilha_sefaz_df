/* Semana de 10/3/2027, parte 1. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut12", id, o); };

  n("CEP.fal", {
    secoes: [["Recuperação judicial e extrajudicial (Lei 11.101/2005)",
      p("<b>Recuperação</b>: salvar a empresa viável. <b>Falência</b>: liquidar a inviável e pagar credores em ordem. Vale para <b>empresário e sociedade empresária</b>.") +
      p("<b>Fora da lei</b>: empresa pública e sociedade de economia mista; bancos, cooperativa de crédito, consórcio, previdência complementar, plano de saúde, seguradora e capitalização.") +
      t(["Para pedir recuperação judicial", ""], [["Atividade regular", "Mais de <b>2 anos</b>"], ["Falido", "Não, salvo obrigações extintas"], ["Recuperação anterior", "Não ter obtido há menos de <b>5 anos</b>"], ["Crime falimentar", "Sem condenação"], ["<b>Devedor contumaz</b>", "Impedido pela LC 225/2026; o STF validou (ADI 7.943, 2026)"]]) +
      t(["Etapa", "Prazo"], [["Juiz <b>defere o processamento</b>", "Suspende execuções por <b>180 dias</b>, prorrogável <b>uma vez</b>"], ["<b>Plano</b>", "<b>60 dias</b>, sem prorrogar; perdeu, falência"], ["Objeção do credor", "30 dias; havendo, <b>assembleia</b>"], ["Juiz <b>concede</b>", "Credores ficam presos ao plano: novação"], ["Fiscalização", "Até <b>2 anos</b>; descumpriu nesse tempo, falência"]]) + dica("<b>deferir o processamento</b> só abre o caminho. <b>Conceder</b> vem depois do plano aprovado.") +
      p("<b>Entram</b> os créditos existentes na data do pedido, mesmo não vencidos.") +
      t(["Ficam de fora", "Exemplo"], [["<b>Tributos</b>", "Execução fiscal continua; o juízo da recuperação pode trocar a penhora de bem essencial"], ["<b>Alienação fiduciária</b>, leasing, reserva de domínio", "Caminhão financiado; não sai bem essencial durante os 180 dias"], ["Adiantamento de câmbio", "Exportador"]]) +
      p("<b>Trabalhistas</b>: pagos em até <b>1 ano</b>, com extensão de até 2 anos se houver garantias e aprovação; salários dos <b>3 meses</b> anteriores, até <b>5 salários mínimos</b>: 30 dias. O devedor <b>continua</b> na administração, vigiado pelo administrador judicial.") +
      p("<b>Micro e pequena</b>: plano especial, até <b>36 parcelas</b>, a 1ª em 180 dias.") + p("<b>Extrajudicial</b>: acordo privado levado ao juiz; com <b>mais da metade</b> dos créditos de cada espécie, obriga todos dela. Não alcança tributos.")],
      ["Falência",
      t(["Motivo para pedir", "Exemplo"], [["<b>Impontualidade</b>", "Título protestado acima de <b>40 salários mínimos</b>; credores podem somar"], ["<b>Execução frustrada</b>", "Não pagou nem indicou bens: qualquer valor"], ["<b>Atos de falência</b>", "Fugir, vender tudo às pressas"]]) +
      p("<b>Pede</b>: credor, o próprio devedor, sócio, herdeiro. A 3ª Turma do STJ admitiu em 2026 o pedido pela <b>Fazenda Pública</b> após execução frustrada. O devedor evita com <b>depósito elisivo</b> no prazo de <b>10 dias</b>.") +
      p("<b>Efeitos</b>: afasta o devedor, vence dívidas antecipadamente, juízo <b>universal</b>, forma a <b>massa</b>. <b>Termo legal</b>: até <b>90 dias</b> antes do pedido, da recuperação ou do 1º protesto. Contra a decretação: <b>agravo</b>; contra a negativa: <b>apelação</b>.") +
      t(["Ordem de pagamento", "Quem"], [["Antes de todos: <b>extraconcursais</b>", "Administrador, dívidas e tributos <b>depois</b> da falência, financiamento da recuperação"], ["1", "<b>Trabalhista</b> até <b>150 salários mínimos</b> por credor; <b>acidente</b> sem limite"], ["2", "<b>Garantia real</b>, até o valor do bem"], ["3", "<b>Tributos</b>, sem as multas"], ["4", "<b>Quirografários</b>: comuns e o que passou de 150 salários mínimos"], ["5", "<b>Multas</b>, inclusive tributárias"], ["6", "Subordinados: sócios"], ["7", "Juros após a falência"]]) + ex("empregado com 200 salários mínimos: 150 na classe 1 e 50 na 4.") +
      t(["Ato antes da falência", "Tipo"], [["<b>Ineficaz</b>", "Lista da lei, sem provar fraude: pagar dívida não vencida no termo legal; doar nos <b>2 anos</b> anteriores"], ["<b>Revogável</b>", "Exige prova de conluio e prejuízo; ação em <b>3 anos</b>"]]) + p("Quem compra a empresa na falência <b>não herda</b> dívidas, nem tributárias, salvo sócio, parente ou laranja.")]],
    pontos: [
      ["req", "Tempo de atividade para recuperação?", "Mais de 2 anos.", "E 5 da última."],
      ["stay", "Quanto dura a suspensão?", "180 dias, prorrogável uma vez.", "Execuções comuns."],
      ["plano", "Prazo do plano?", "60 dias.", "Perdeu: falência."],
      ["trib", "Tributo entra na recuperação?", "Não.", "Execução fiscal segue."],
      ["cont", "Devedor contumaz pode pedir?", "Não, segundo a LC 225/2026.", "ADI 7.943."],
      ["imp", "Valor mínimo da impontualidade?", "Mais de 40 salários mínimos.", "Protestado."],
      ["ord", "Ordem principal?", "Trabalhista, garantia real, tributo, quirografário, multa.", "Extraconcursal antes."],
      ["tra", "Limite trabalhista?", "150 salários mínimos; acidente, sem limite.", "200: 150 + 50."],
      ["ine", "Ineficaz e revogável?", "Sem provar fraude; com prova.", "2 anos; 3 anos."],
      ["fora", "Quem não segue a lei?", "Estatais e bancos.", "Lei própria."]
    ],
    mapa: ["Crise da empresa", [["Recuperação", [["2 anos"], ["180 dias"], ["Plano: 60"], ["Tributo fora"]]], ["Falência", [["40 salários"], ["Execução frustrada"], ["Atos"]]], ["Ordem", [["Extraconcursal"], ["Trabalho: 150"], ["Garantia"], ["Tributo"], ["Comum"], ["Multa"]]], ["Atos antigos", [["Ineficaz"], ["Revogável"]]]]],
    itens: [
      ["E", "trib", "O crédito tributário submete-se ao plano de recuperação judicial aprovado pela assembleia.", "1) <b>Não</b> se sujeita. 2) Há parcelamento e transação próprios. 3) Execução fiscal não para.", "ICMS atrasado: negocia com o DF.", "Aprovado por todos, valeria para todos.", "O fisco não senta nessa mesa.", "Tributo corre fora."],
      ["C", "tra", "Na falência, o crédito trabalhista que exceder 150 salários mínimos é classificado como quirografário.", "1) Limite por credor. 2) Excesso: classe comum. 3) Acidente: sem limite.", "200: 150 + 50.", "Achar que tudo é privilegiado.", "Fila preferencial com limite de itens.", "Passou de 150, fila comum."],
      ["E", "ord", "Na falência, o crédito tributário anterior à quebra tem preferência sobre o crédito com garantia real.", "1) Garantia real vem <b>antes</b>, até o valor do bem. 2) Fora da falência, tributo vence a hipoteca. 3) CTN, art. 186, parágrafo único.", "Banco com hipoteca recebe antes.", "Regra geral do CTN.", "Na quebra, a fila muda.", "Trabalho, garantia, tributo."],
      ["C", "plano", "A não apresentação do plano em sessenta dias da decisão que deferir o processamento acarreta a falência.", "1) Prazo improrrogável. 2) Chama-se convolação. 3) Outras causas: rejeição e descumprimento.", "Deferiu em 1º/3: até 30/4.", "Trocar 60 por 180.", "Pediu prazo e não trouxe proposta.", "60 ou quebra."],
      ["C", "fora", "As sociedades de economia mista não se sujeitam à falência da Lei 11.101/2005.", "1) Art. 2º, I. 2) Também empresa pública e bancos. 3) O STF confirmou que vale mesmo quando competem no mercado.", "BRB.", "Direito privado levaria à falência.", "Porta fechada para estatal.", "Estatal não fale."],
      ["C", "imp", "Se a dívida protestada equivale a 30 salários mínimos, os credores podem unir-se para alcançar o valor mínimo do pedido de falência.", "1) Mais de 40. 2) Litisconsórcio permitido. 3) Execução frustrada não tem mínimo.", "30 + 15 = 45.", "Achar que cada um precisa de 40.", "Vaquinha de credores.", "Somou, passou."]
    ]
  });

  n("DF.lrfdesp", {
    secoes: [["LRF: geração de despesa e pessoal",
      t(["Aumentar despesa (art. 16)", ""], [["Exige", "<b>Impacto</b> no ano e nos <b>2 seguintes</b> + <b>declaração do ordenador</b>: cabe na LOA e combina com PPA e LDO"], ["É condição para", "Empenho, licitação e desapropriação de imóvel urbano"], ["Dispensa", "Despesa irrelevante, conforme a LDO"]]) +
      t(["<b>Despesa obrigatória continuada</b> (art. 17)", ""], [["O que é", "<b>Corrente</b>, criada por lei, MP ou ato normativo, por <b>mais de 2 exercícios</b>"], ["Exige", "Impacto, origem do dinheiro, não afetar metas"], ["Compensa", "Aumento <b>permanente de receita</b> ou redução <b>permanente de despesa</b>"], ["Não vale antes", "Da compensação"], ["Não se aplica", "Serviço da dívida; revisão geral anual"]]) + ex("lei cria bolsa por 5 anos: continuada. Por 1 ano: não. Prorrogar conta como aumento.") +
      p("<b>Seguridade</b>: benefício novo exige fonte de custeio.")],
      ["Limites de pessoal",
      p("<b>Despesa com pessoal</b>: ativos, inativos, pensionistas, mandatos, encargos. Soma o mês e os <b>11 anteriores</b>, por <b>competência</b>, sobre remuneração <b>bruta</b>. Terceirização que <b>substitui servidor</b> entra como “outras despesas de pessoal”.") +
      p("<b>Não entram</b>: indenização por demissão; incentivo à demissão voluntária; decisão judicial de período <b>anterior</b>; inativos pagos com recurso próprio do regime; e, no DF, o que a <b>União</b> paga.") +
      t(["Ente", "Limite da RCL", "Divisão"], [["<b>União</b>", "<b>50%</b>", "Legislativo 2,5; Judiciário 6; MP 0,6; Executivo 40,9"], ["<b>Estados e DF</b>", "<b>60%</b>", "Legislativo com Tribunal de Contas 3; Judiciário 6; MP 2; <b>Executivo 49</b>"], ["<b>Municípios</b>", "<b>60%</b>", "Legislativo 6; <b>Executivo 54</b>"]]) + dica("no DF, Judiciário e MP são mantidos pela <b>União</b>.") +
      t(["Nível", "% do limite", "Executivo de 49%", "O que acontece"], [["<b>Alerta</b>", "90", "44,10", "Tribunal de Contas avisa"], ["<b>Prudencial</b>", "95", "46,55", "<b>Veda</b> aumento, cargo novo, mudança de carreira, contratação (salvo reposição em <b>saúde, educação e segurança</b>) e hora extra"], ["<b>Máximo</b>", "100", "49", "Eliminar em <b>2 quadrimestres</b>, <b>1/3 no primeiro</b>"]]) +
      p("<b>Não reduziu</b>: sem transferência <b>voluntária</b>, garantia nem operação de crédito, salvo refinanciar dívida e reduzir pessoal.") +
      t(["Como cortar (Constituição, art. 169)", "Ordem"], [["1", "Ao menos <b>20%</b> dos gastos com cargos em comissão e confiança"], ["2", "Servidores <b>não estáveis</b>"], ["3", "<b>Estáveis</b>, com indenização de 1 mês por ano; cargo extinto por <b>4 anos</b>"]]) +
      p("O STF (ADI 2.238) <b>proibiu</b> reduzir jornada com redução de salário e reduzir o valor da remuneração do cargo.") +
      p("<b>Nulo</b> (art. 21): ato que aumente pessoal nos <b>180 dias finais do mandato</b>, ou com parcela que caia <b>depois</b> dele. Vale para todos os Poderes, também na reeleição.") + ex("mandato acaba em 5/1/2031: a partir de julho de 2030, aumento é nulo.")]],
    pontos: [
      ["a16", "O que exige aumentar despesa?", "Impacto em 3 anos e declaração do ordenador.", "Antes da licitação."],
      ["con", "O que é despesa obrigatória continuada?", "Corrente, por lei, mais de 2 exercícios.", "Bolsa de 5 anos."],
      ["comp", "Como compensar?", "Mais receita ou menos despesa, permanentes.", "Diferente da renúncia."],
      ["lim", "Limites globais?", "União 50; demais 60.", "RCL."],
      ["exe", "Limite do Executivo?", "União 40,9; estado 49; município 54.", "Dentro do global."],
      ["ale", "Alerta e prudencial?", "90% e 95% do limite.", "44,1 e 46,55."],
      ["red", "Prazo para reduzir?", "2 quadrimestres, 1/3 no primeiro.", "8 meses."],
      ["ord", "Ordem dos cortes?", "Comissão 20%, não estáveis, estáveis.", "Art. 169."],
      ["jor", "Pode cortar jornada e salário?", "Não.", "ADI 2.238."],
      ["fim", "Fim de mandato?", "Nulo nos 180 dias finais.", "Todos os Poderes."]
    ],
    mapa: ["Despesa na LRF", [["Criar", [["Impacto: 3 anos"], ["Declaração"], ["Compensar"]]], ["Limites", [["União 50"], ["Estado 60"], ["Município 60"]]], ["Avisos", [["90 alerta"], ["95 trava"], ["100 corta"]]], ["Nulo", [["180 dias finais"]]]]],
    itens: [
      ["C", "con", "Despesa corrente derivada de lei que obrigue o ente por mais de dois exercícios é obrigatória de caráter continuado.", "1) Corrente. 2) Lei, MP ou ato normativo. 3) <b>Superior a dois</b> exercícios.", "Gratificação permanente.", "Construir escola é capital: não é.", "Assinatura sem fim x compra única.", "Corrente, legal, 2+."],
      ["E", "red", "Ultrapassado o limite de pessoal, o excesso deve ser eliminado no quadrimestre seguinte.", "1) <b>Dois</b> quadrimestres. 2) <b>Um terço</b> no primeiro. 3) Prazo dobra em recessão (art. 66).", "Excesso 9: cair 3 e depois 6.", "Encurtar o prazo.", "Dieta em duas etapas.", "Dois tempos."],
      ["C", "ale", "Se o limite do Executivo estadual é de 49% da RCL, o limite prudencial corresponde a 46,55%.", "1) 49 × 0,95. 2) Alerta: 44,1. 3) É 95% <b>do limite</b>, não 95% da RCL.", "Município: 54 × 0,95 = 51,3.", "Subtrair 5 pontos: 44.", "95% do copo, não da jarra.", "Multiplique."],
      ["E", "jor", "É válida a redução temporária da jornada com adequação dos vencimentos para cumprir o limite de pessoal.", "1) ADI 2.238: <b>inconstitucional</b>. 2) Vencimento é irredutível. 3) O texto ainda aparece na LRF.", "Cortar 20% dos cargos em comissão: pode.", "Ler só a lei.", "A placa ficou, a regra caiu.", "Salário não encolhe."],
      ["C", "ord", "A exoneração de servidores estáveis para adequação aos limites só ocorre se insuficientes a redução de cargos em comissão e a exoneração de não estáveis.", "1) Art. 169, §§3º e 4º. 2) Ordem obrigatória. 3) Há indenização.", "Primeiro 20% dos comissionados.", "Achar que estável nunca sai.", "Último a sair do barco.", "Comissão, novo, estável."],
      ["C", "fim", "É nulo o ato que aumente despesa com pessoal nos 180 dias anteriores ao final do mandato do titular do Poder.", "1) Art. 21, II. 2) Também parcela para depois do mandato. 3) Vale na reeleição.", "Reajuste em novembro do último ano.", "Só o Executivo? Não, todos.", "Não deixe a conta para o próximo.", "180 dias, mãos paradas."]
    ]
  });

  n("CPU.patr", {
    secoes: [["Depreciação, reavaliação e provisões no setor público",
      t(["Perda de valor", "De quê", "Exemplo"], [["<b>Depreciação</b>", "Bem físico: uso, tempo, obsolescência", "Carro"], ["<b>Amortização</b>", "Intangível de vida definida", "Software, licença"], ["<b>Exaustão</b>", "Recurso natural esgotável", "Mina"]]) +
      p("<b>Conta linear</b>: (valor bruto − <b>residual</b>) ÷ vida útil.") + ex("R$ 60.000, residual 10.000, 5 anos: 10.000 por ano. Ao fim do 2º: 60.000 − 20.000 = <b>40.000</b>.") +
      t(["Método", "Ideia"], [["Cotas constantes", "Igual todo ano"], ["<b>Soma dos dígitos</b>", "Maior no começo: 5/15, 4/15, 3/15…"], ["Unidades produzidas", "Pelo uso"]]) + ex("soma dos dígitos, base 50.000: 1º ano 16.667.") +
      p("<b>Começa</b> quando o bem está <b>em condições de uso</b>, mesmo parado. <b>Para</b>: baixa ou venda. Não para por ociosidade.") +
      p("<b>Não se depreciam</b>: <b>terrenos</b>, obras de arte, bens de coleção, animais de exposição. Terreno e prédio: separados.") + dica("depreciação é variação patrimonial <b>diminutiva</b>, sem empenho: <b>não</b> é despesa orçamentária.") +
      t(["Medida", "Regra"], [["Imobilizado", "Custo; recebido de graça: <b>valor justo</b>"], ["Depois", "<b>Custo</b> ou <b>reavaliação</b>, para <b>toda a classe</b>"], ["<b>Reavaliação para mais</b>", "Reserva no <b>patrimônio líquido</b>, salvo se reverte perda anterior da classe"], ["Para menos", "Resultado, depois de consumir a reserva"], ["<b>Redução ao valor recuperável</b>", "Contábil > recuperável: perda"], ["Estoques", "Custo ou valor realizável líquido, o menor; distribuição grátis: <b>custo de reposição</b>; saída: média ponderada"]]) +
      ex("ativo que não gera caixa: compara com o valor em uso do <b>serviço</b>. Escola com metade das salas fechadas.")],
      ["Provisões e passivos contingentes",
      p("<b>Provisão</b>: passivo de <b>prazo ou valor incerto</b>.") +
      t(["Chance de pagar", "Estimável?", "O que fazer"], [["<b>Provável</b>", "Sim", "<b>Provisão</b> no passivo"], ["Provável", "Não", "Divulga em nota; contas de controle"], ["<b>Possível</b>", "", "<b>Nota</b> e controle"], ["<b>Remota</b>", "", "Nada"]]) + ex("ação trabalhista, perda provável de 500 mil: registra. Possível: só nota.") +
      p("<b>Ativo contingente</b>: não se registra; divulga-se se o ganho for provável. <b>Praticamente certo</b>: vira ativo.") +
      t(["Não confunda", ""], [["<b>Apropriação por competência</b>", "Férias, 13º: valor quase certo; não é provisão"], ["<b>Ajuste para perdas</b>", "Reduz ativo: dívida ativa"], ["Previdência do servidor", "Provisão <b>matemática</b>"]]) + p("Provisão é revista a cada balanço e só paga o gasto para o qual foi criada.")]],
    pontos: [
      ["tipos", "Depreciação, amortização, exaustão?", "Físico, intangível, recurso natural.", "Carro, software, mina."],
      ["lin", "Conta linear?", "(Bruto − residual)/vida.", "10.000."],
      ["ini", "Quando começa?", "Em condições de uso.", "Mesmo parado."],
      ["nao", "O que não deprecia?", "Terreno, arte.", "Separar do prédio."],
      ["orc", "Depreciação é despesa orçamentária?", "Não.", "Sem empenho."],
      ["rea", "Reavaliação para mais vai aonde?", "Patrimônio líquido.", "Toda a classe."],
      ["gra", "Bem recebido de graça?", "Valor justo.", "Doação."],
      ["pro", "Quando provisiona?", "Provável e estimável.", "500 mil."],
      ["pos", "E se for só possível?", "Nota.", "Remota: nada."],
      ["fer", "Férias é provisão?", "Não, apropriação por competência.", "Valor conhecido."]
    ],
    mapa: ["Patrimônio", [["Desgaste", [["Depreciação"], ["Amortização"], ["Exaustão"]]], ["Valor", [["Custo"], ["Reavaliar a classe"], ["Recuperável"]]], ["Provisão", [["Provável: registra"], ["Possível: nota"], ["Remota: nada"]]], ["Orçamento", [["Não passa"]]]]],
    itens: [
      ["E", "ini", "A depreciação deve ser interrompida enquanto o bem estiver ocioso.", "1) Continua: o tempo e a obsolescência agem. 2) Para na baixa. 3) Por unidades produzidas, pode ser zero sem produção.", "Carro na garagem perde valor.", "Achar que só o uso gasta.", "Leite fechado também vence.", "Parado, deprecia."],
      ["C", "orc", "A depreciação afeta o resultado patrimonial, mas não exige empenho.", "1) Não sai dinheiro. 2) É variação diminutiva. 3) O gasto orçamentário foi na compra.", "10.000 por ano.", "Buscar dotação.", "O carro envelhece sem você pagar boleto.", "Diminui, não empenha."],
      ["C", "pro", "Perda provável em ação judicial, com valor estimado com segurança, exige registro de provisão.", "1) Obrigação presente. 2) Provável. 3) Estimável. Faltou uma: nota.", "500 mil no passivo.", "Esperar a sentença final.", "Nuvem escura: leve guarda-chuva.", "Provável pesa."],
      ["E", "rea", "O ente pode reavaliar apenas um dos imóveis de determinada classe, mantendo os demais ao custo.", "1) <b>Toda a classe</b>. 2) Evita escolher só o que subiu. 3) Classe: uso semelhante.", "Todos os prédios escolares.", "Achar que é por bem.", "Régua igual para a turma.", "Um, todos."],
      ["C", "lin", "Bem de R$ 60.000, valor residual de R$ 10.000 e vida útil de cinco anos terá valor contábil de R$ 40.000 ao fim do segundo ano.", "1) 50.000/5 = 10.000. 2) Dois anos: 20.000. 3) 60 − 20.", "Fim do quinto: 10.000.", "Esquecer o residual: 36.000.", "Degraus iguais até o piso.", "Tire o residual da base."],
      ["E", "pos", "Passivo contingente classificado como possível é reconhecido no balanço patrimonial.", "1) Só <b>nota</b> e controle. 2) Provável: balanço. 3) Remoto: nem nota.", "Perda possível de 2 milhões.", "Prudência sugere registrar.", "Talvez chova: avise, não alugue barco.", "Possível, nota."]
    ]
  });

  n("TI.seg", {
    secoes: [["Princípios da segurança da informação",
      t(["Princípio", "Garante", "Exemplo de quebra"], [["<b>Confidencialidade</b>", "Só <b>autorizado</b> vê", "Vazar declaração"], ["<b>Integridade</b>", "Não foi <b>alterada</b> sem permissão", "Mudar valor da nota"], ["<b>Disponibilidade</b>", "<b>Acessível</b> quando precisa", "Site fora do ar"], ["<b>Autenticidade</b>", "<b>Origem</b> verdadeira", "E-mail falso"], ["<b>Não repúdio</b>", "Autor não pode <b>negar</b>", "“Não fui eu que assinei”"]]) + dica("a tríade é <b>CID</b>. Assinatura digital dá integridade, autenticidade e não repúdio; <b>não</b> dá confidencialidade.") +
      p("<b>Identificar</b> (quem diz ser) → <b>autenticar</b> (provar) → <b>autorizar</b> (o que pode) → <b>auditar</b> (registro).") +
      t(["Fator de autenticação", "Exemplo"], [["O que <b>sabe</b>", "Senha"], ["O que <b>tem</b>", "Token, celular"], ["O que <b>é</b>", "Digital"]]) + ex("senha + pergunta secreta: <b>um</b> fator, repetido. Senha + código do celular: dois.") +
      t(["Conceito", "É", "Exemplo"], [["<b>Ativo</b>", "O que tem valor", "Base de dados"], ["<b>Ameaça</b>", "Pode causar dano", "Invasor, incêndio"], ["<b>Vulnerabilidade</b>", "Fraqueza <b>interna</b>", "Sistema sem atualização"], ["<b>Risco</b>", "Probabilidade × impacto", ""], ["<b>Incidente</b>", "Aconteceu", "Invasão"]]) +
      t(["Tratar o risco", "Exemplo"], [["<b>Mitigar</b>", "Instalar controle"], ["<b>Evitar</b>", "Abandonar a atividade"], ["<b>Transferir</b>", "Seguro"], ["<b>Aceitar</b>", "Custo maior que o dano"]]) +
      t(["Ataque", "Como age"], [["<b>Phishing</b>", "Isca para roubar dados"], ["<b>Ransomware</b>", "Cifra e pede resgate"], ["<b>Vírus</b>", "Precisa de hospedeiro e de <b>execução</b>"], ["<b>Worm</b>", "Espalha-se <b>sozinho</b> pela rede"], ["<b>Cavalo de Troia</b>", "Parece útil"], ["Spyware, keylogger", "Espiona; grava teclas"], ["<b>DDoS</b>", "Muitos computadores derrubam o serviço"], ["Engenharia social", "Engana a <b>pessoa</b>"]]) +
      t(["Defesa", "Faz"], [["<b>Firewall</b>", "Filtra tráfego por regra; não é antivírus"], ["<b>IDS / IPS</b>", "Detecta / detecta e <b>bloqueia</b>"], ["<b>VPN</b>", "Túnel cifrado"], ["DMZ", "Zona separada para servidores públicos"], ["Backup", "Disponibilidade"]]) +
      p("<b>Menor privilégio</b>: só o necessário. <b>Segregação de funções</b>: quem pede não aprova. <b>Defesa em profundidade</b>: camadas.") +
      p("Normas: <b>ISO 27001</b> (requisitos; certifica <b>organizações</b>), <b>27002</b> (como fazer os controles: 93 em 4 temas na versão 2022), <b>27005</b> (riscos).")]],
    pontos: [
      ["cid", "O que é CID?", "Confidencialidade, integridade, disponibilidade.", "Ver, alterar, acessar."],
      ["aut", "Autenticidade?", "Origem verdadeira.", "Quem enviou."],
      ["rep", "Não repúdio?", "Autor não nega.", "Assinatura digital."],
      ["fat", "Dois fatores?", "De tipos diferentes.", "Senha + celular."],
      ["ris", "Ameaça e vulnerabilidade?", "Pode causar; fraqueza.", "Invasor e porta aberta."],
      ["mal", "Vírus e worm?", "Precisa executar; vai sozinho.", "Hospedeiro."],
      ["ran", "Ransomware?", "Cifra e pede resgate.", "Ataca a disponibilidade."],
      ["ids", "IDS e IPS?", "Avisa; bloqueia.", "P de prevenção."],
      ["iso", "ISO 27001 e 27002?", "Requisitos; guia de controles.", "Certifica pela 27001."],
      ["pri", "Menor privilégio?", "Só o acesso necessário.", "Estagiário sem poder apagar."]
    ],
    mapa: ["Segurança", [["CID", [["Sigilo"], ["Sem alteração"], ["No ar"]]], ["Risco", [["Ameaça"], ["Vulnerabilidade"], ["Tratar"]]], ["Ataques", [["Phishing"], ["Ransomware"], ["Worm sozinho"]]], ["Defesas", [["Firewall"], ["IPS bloqueia"], ["Dois fatores"]]]]],
    itens: [
      ["E", "cid", "A alteração não autorizada do valor de uma nota eletrônica viola o princípio da confidencialidade.", "1) Alterar: <b>integridade</b>. 2) Ver sem permissão: confidencialidade. 3) Pode haver as duas, mas o descrito é alterar.", "R$ 100 vira R$ 10.", "Achar que toda invasão é de sigilo.", "Ler a carta x rasurar a carta.", "Mexeu: integridade."],
      ["C", "fat", "Senha associada a resposta de pergunta secreta não constitui autenticação de dois fatores.", "1) As duas são algo que se <b>sabe</b>. 2) Precisa de tipos distintos. 3) Senha + token: sim.", "Cartão + senha.", "Contar duas etapas como dois fatores.", "Duas chaves do mesmo chaveiro.", "Tipo diferente conta."],
      ["C", "mal", "O worm propaga-se pela rede sem depender da execução de um arquivo hospedeiro pelo usuário.", "1) Explora vulnerabilidades. 2) Vírus precisa de hospedeiro. 3) Consome rede.", "Infecta mil máquinas numa noite.", "Trocar os dois.", "Minhoca anda sozinha; vírus pega carona.", "Worm caminha."],
      ["E", "iso", "A certificação de organizações é feita com base na ISO 27002, que estabelece requisitos obrigatórios.", "1) Requisitos: <b>27001</b>. 2) 27002 orienta. 3) “Deve” x “convém”.", "Empresa certificada 27001.", "Números vizinhos.", "Lei e manual.", "1 exige, 2 explica."],
      ["C", "ran", "Manter cópia de segurança desconectada da rede reduz o dano de um ataque de ransomware.", "1) O que está conectado também é cifrado. 2) A cópia restaura sem resgate. 3) Atende à disponibilidade.", "HD guardado no cofre.", "Achar que sincronizar na nuvem basta.", "Chave reserva fora de casa.", "Fora da rede, a salvo."],
      ["C", "ris", "Sistema operacional desatualizado é exemplo de vulnerabilidade, e não de ameaça.", "1) Fraqueza do ativo. 2) Ameaça: quem explora. 3) Juntas geram risco.", "Porta sem tranca e ladrão.", "Usar como sinônimos.", "Telhado furado x chuva.", "Fraqueza é dentro."]
    ]
  });

  n("CC.compara", {
    secoes: [["Comparação entre métodos de custeio",
      t(["Método", "O que vai para o produto", "Serve para"], [["<b>Absorção</b>", "Todos os custos de <b>produção</b>, fixos e variáveis", "Balanço e fisco: <b>aceito</b>"], ["<b>Variável</b> (direto)", "Só custos <b>variáveis</b>", "Decidir; <b>não</b> aceito no balanço"], ["<b>ABC</b>", "Indiretos por <b>atividades</b>", "Gerir; melhora o rateio"], ["<b>Pleno</b> (RKW)", "Custos <b>e despesas</b>", "Preço; não aceito"], ["Padrão", "Quanto deveria custar", "Controle"]]) + dica("despesa <b>variável</b> de venda, como comissão, entra na margem de contribuição, mas <b>não</b> no estoque.") +
      p("<b>Exemplo único</b>: produz 1.000, vende 800 a R$ 50. Variável R$ 20 por peça. Fixo R$ 10.000. Despesa fixa R$ 5.000.") +
      t(["", "Absorção", "Variável"], [["Custo por peça", "20 + 10 = <b>30</b>", "<b>20</b>"], ["Receita", "40.000", "40.000"], ["Custo do vendido", "24.000", "16.000"], ["Fixo de produção", "Dentro do custo", "10.000 inteiro"], ["Despesa", "5.000", "5.000"], ["<b>Lucro</b>", "<b>11.000</b>", "<b>9.000</b>"], ["Estoque final, 200", "6.000", "4.000"]]) +
      ex("diferença de lucro: 2.000 = 200 peças em estoque × fixo de R$ 10.") +
      t(["Produção x venda", "Lucro maior"], [["Produziu <b>mais</b> que vendeu", "<b>Absorção</b>: parte do fixo fica no estoque"], ["Produziu = vendeu", "Iguais"], ["Vendeu <b>mais</b>, usando estoque", "<b>Variável</b>"]]) +
      p("<b>Lucro na absorção</b> pode subir só por <b>produzir</b> mais, sem vender. No variável, depende das <b>vendas</b>.") +
      p("<b>ABC</b>: recursos → <b>atividades</b> → produtos, por <b>direcionadores</b>.") + ex("compras custam 9.000 para 90 pedidos: R$ 100 cada. Produto X usou 60: 6.000. Pelo volume, receberia menos.") +
      t(["Direcionador de", "Liga"], [["<b>Recursos</b>", "Gasto → atividade"], ["<b>Atividade</b>", "Atividade → produto"]]) +
      p("<b>Teoria das restrições</b>: priorize a maior margem <b>por unidade do gargalo</b>.") + ex("A: margem 60 em 3 h = 20/h; B: 40 em 1 h = 40/h. Primeiro B.")]],
    pontos: [
      ["abs", "O que absorve?", "Todos os custos de produção.", "30."],
      ["var", "Variável?", "Só os variáveis; fixo é do período.", "20."],
      ["ace", "Qual é aceito no balanço?", "Absorção.", "CPC 16."],
      ["dif", "De onde vem a diferença de lucro?", "Fixo por peça × variação do estoque.", "2.000."],
      ["mai", "Produziu mais que vendeu?", "Lucro maior na absorção.", "11.000 x 9.000."],
      ["abc", "O que é ABC?", "Custeio por atividades.", "R$ 100 por pedido."],
      ["dir", "Dois direcionadores?", "Recursos; atividade.", "Primeira e segunda etapa."],
      ["rkw", "Custeio pleno?", "Inclui despesas.", "Preço."],
      ["gar", "Com gargalo, o que priorizar?", "Margem por hora do gargalo.", "B."]
    ],
    mapa: ["Custeios", [["Absorção", [["Fixo no produto"], ["Legal"]]], ["Variável", [["Fixo no período"], ["Decisão"]]], ["Lucro", [["Estoque sobe: absorção"], ["Igual: empata"], ["Desce: variável"]]], ["Outros", [["ABC: atividades"], ["Pleno: despesas"]]]]],
    itens: [
      ["C", "mai", "Se a produção supera as vendas, sem estoque inicial, o lucro pelo custeio por absorção é maior que pelo variável.", "1) Parte do fixo fica no estoque. 2) Menos custo no resultado. 3) Diferença: fixo por peça × estoque.", "200 × 10 = 2.000.", "Achar que variável sempre dá mais.", "Conta empurrada para o mês que vem.", "Estocou, absorveu."],
      ["E", "ace", "O custeio variável é aceito pela legislação do imposto de renda para avaliar estoques.", "1) Exige <b>absorção</b>. 2) Variável adia menos lucro, mas fere a norma. 3) Uso interno.", "Relatório da diretoria: pode.", "Por ser útil, parecer oficial.", "Rascunho não vale como contrato.", "Balanço absorve."],
      ["C", "dif", "Com custo fixo unitário de R$ 10 e 200 unidades em estoque, sem estoque inicial, a diferença de lucro entre absorção e variável é de R$ 2.000.", "1) 200 × 10. 2) Absorção maior. 3) Nem precisa do preço.", "11.000 − 9.000.", "Usar o custo total por peça.", "Só o fixo viaja no estoque.", "Estoque × fixo."],
      ["E", "abc", "O custeio ABC apropria os custos indiretos aos produtos com base exclusivamente no volume de produção.", "1) Usa <b>atividades</b>. 2) Direcionador: pedidos, inspeções, setups. 3) Volume é o rateio tradicional.", "Lote pequeno consome muito setup.", "Todo rateio parece volume.", "Conta do bar pelo que cada um pediu.", "Atividade causa custo."],
      ["C", "gar", "Havendo gargalo de horas, deve-se priorizar o produto com maior margem de contribuição por hora.", "1) A: 60/3 = 20. 2) B: 40/1 = 40. 3) Sem gargalo: maior margem por peça.", "Em 30 h: A dá 600; B, 1.200.", "Escolher a de 60.", "Mala pequena: valor por quilo.", "Divida pelo escasso."],
      ["E", "var", "No custeio variável, os custos fixos de produção integram o estoque de produtos acabados.", "1) Vão direto ao <b>resultado</b>. 2) Estoque só com variável. 3) No absorção, integram.", "200 × 20 = 4.000.", "Trocar os métodos.", "Aluguel do mês é do mês.", "Fixo não estoca."]
    ]
  });
})();
