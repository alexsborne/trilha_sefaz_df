/* Semana de 17/2/2027, parte 2. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut9", id, o); };

  n("CC.padrao", {
    secoes: [["Custo-padrão e variações",
      p("<b>Custo-padrão</b>: quanto o produto <b>deveria</b> custar em boas condições. Compara-se com o <b>custo real</b> para achar e explicar desvios. É ferramenta de <b>controle</b>, não outro método de custeio.") +
      t(["Tipo", "Ideia"], [["<b>Ideal</b>", "Sem perda nenhuma; quase inalcançável, desanima"], ["<b>Corrente</b>", "Difícil, mas <b>possível</b>, com as perdas normais: o mais usado"], ["<b>Estimado</b>", "O que <b>vai</b> custar, pela média passada"]]) + ex("padrão corrente: 2 kg por peça. Média do ano passado: 2,3 kg (estimado).") +
      p("O <b>padrão físico</b> (kg, horas) é da engenharia; o <b>monetário</b> (R$) é da contabilidade.") +
      p("<b>Contas da variação</b> (padrão − real):") +
      t(["Variação do material", "Conta", "Padrão: 2 kg a R$ 10. Real: 2,2 kg a R$ 11"], [["<b>Quantidade</b>", "(Qp − Qr) × <b>preço padrão</b>", "(2 − 2,2) × 10 = <b>−2,00</b>"], ["<b>Preço</b>", "(Pp − Pr) × <b>quantidade padrão</b>", "(10 − 11) × 2 = <b>−2,00</b>"], ["<b>Mista</b>", "(Qp − Qr) × (Pp − Pr)", "0,2 × 1 = <b>−0,20</b>"], ["<b>Total</b>", "Qp×Pp − Qr×Pr", "20 − 24,20 = <b>−4,20</b>"]]) +
      dica("negativo aqui: gastou <b>mais</b> que o padrão, <b>desfavorável</b>. Quando a questão fala só em duas variações, a mista vai para o <b>preço</b>: (Pp − Pr) × quantidade <b>real</b> = −2,20.") +
      t(["Mão de obra", "Nome"], [["Horas", "Variação de <b>eficiência</b>"], ["Valor da hora", "Variação de <b>taxa</b>"]]) + ex("padrão 3 h a R$ 20; real 2,5 h a R$ 22. Eficiência: 0,5 × 20 = +10. Taxa: −2 × 3 = −6. Mista: 0,5 a menos com 2 a mais = +1. Total: 60 − 55 = <b>+5</b>, favorável.") +
      p("Na mista com sinais opostos, confira pelo <b>total</b>: 10 − 6 + x = 5, então x = +1.") +
      t(["Custo indireto (CIF)", "Compara"], [["<b>Volume</b>", "Fixo rateado por produção diferente da prevista"], ["<b>Custo</b>", "Gasto real x o previsto para aquele volume"], ["<b>Eficiência</b>", "Horas usadas x horas padrão"]]) + ex("CIF fixo 10.000 para 1.000 peças = R$ 10. Fez 800: cada uma leva 12,50. Variação de volume −2,50 por peça.") +
      t(["Quem explica o desvio", ""], [["Preço do material", "Compras"], ["Quantidade", "Produção"], ["Taxa", "Recursos humanos"], ["Eficiência", "Chefia da fábrica"]]) +
      p("<b>Contabilidade</b>: o estoque pode ficar ao padrão durante o mês, mas no balanço deve chegar perto do <b>real</b>; o CPC 16 aceita o padrão se os resultados forem próximos do custo. Os padrões devem ser <b>revistos</b> com regularidade.")]],
    pontos: [
      ["def", "O que é custo-padrão?", "O que o produto deveria custar.", "Meta de controle."],
      ["tip", "Ideal, corrente e estimado?", "Perfeito; possível; previsto pela média.", "2 kg x 2,3 kg."],
      ["qtd", "Variação de quantidade?", "(Qp − Qr) × preço padrão.", "−2,00."],
      ["pre", "Variação de preço?", "(Pp − Pr) × quantidade padrão.", "−2,00."],
      ["mis", "Variação mista?", "Diferença de quantidade × diferença de preço.", "−0,20."],
      ["fav", "Quando é favorável?", "Real menor que o padrão.", "Gastou 55 de 60."],
      ["mod", "Nomes na mão de obra?", "Eficiência (horas) e taxa (valor).", "3 h x 2,5 h."],
      ["cif", "O que é variação de volume do CIF?", "Efeito de produzir quantidade diferente sobre o fixo.", "10 vira 12,50."],
      ["est", "Pode ficar no balanço?", "Se próximo do custo real.", "CPC 16."]
    ],
    mapa: ["Custo-padrão", [["Tipos", [["Ideal"], ["Corrente"], ["Estimado"]]], ["Material", [["Quantidade"], ["Preço"], ["Mista"]]], ["Mão de obra", [["Eficiência"], ["Taxa"]]], ["Leitura", [["Real maior: desfavorável"], ["Confira pelo total"]]]]],
    itens: [
      ["C", "qtd", "Se o padrão é 2 kg a R$ 10 e o real foi 2,2 kg a R$ 11, a variação de quantidade é desfavorável em R$ 2.", "1) Diferença de quantidade: 0,2 kg. 2) Vezes o preço <b>padrão</b>: 0,2 × 10 = 2. 3) Usou mais: desfavorável.", "Se tivesse usado 1,8 kg: favorável em 2.", "Multiplicar pelo preço real daria 2,20.", "Gastou mais arroz: conte pelo preço combinado.", "Quantidade usa preço padrão."],
      ["E", "tip", "O custo-padrão corrente considera condições perfeitas, sem perdas ou paradas.", "1) Essa é a definição do <b>ideal</b>. 2) O corrente inclui perdas normais. 3) É desafiador e alcançável.", "Corrente aceita 3% de sobra de tecido.", "“Padrão” soa como perfeição.", "Meta de corrida que dá para bater.", "Corrente corre com tropeços."],
      ["C", "fav", "Quando o custo real é inferior ao custo-padrão, a variação é considerada favorável.", "1) Gastou menos. 2) Padrão 60, real 55: 5 favorável. 3) Mesmo favorável deve ser investigada: pode ter caído a qualidade.", "Comprou material pior e barato.", "Achar que favorável dispensa análise.", "Sobrou no orçamento.", "Real menor, bom."],
      ["E", "def", "O custo-padrão é um método de custeio que substitui o custeio por absorção.", "1) É ferramenta de <b>controle</b>. 2) Pode ser usado com absorção ou variável. 3) Método diz <b>quais</b> custos entram; padrão diz <b>quanto</b> deveriam ser.", "Absorção com valores padrão e ajuste no fim do mês.", "Colocar o nome na lista dos métodos.", "Régua não é a mesa.", "Padrão mede, não substitui."],
      ["C", "mod", "A diferença entre horas padrão e horas reais, multiplicada pela taxa padrão, é a variação de eficiência da mão de obra.", "1) Horas = eficiência. 2) Taxa padrão isola o efeito das horas. 3) Valor da hora = variação de taxa.", "(3 − 2,5) × 20 = 10 favorável.", "Trocar eficiência por taxa.", "Rapidez é uma coisa, salário é outra.", "Hora: eficiência. Valor: taxa."],
      ["E", "cif", "Se a produção cai e o custo indireto fixo total não muda, o custo fixo unitário também permanece igual.", "1) Fixo no <b>total</b>. 2) Dividido por menos peças, <b>sobe</b>. 3) 10.000/1.000 = 10; 10.000/800 = 12,50.", "Aluguel do salão com menos convidados.", "“Fixo” parece valer por unidade.", "Pizza dividida por menos gente: parte maior.", "Menos peças, fixo unitário sobe."]
    ]
  });

  n("MAT.prop", {
    secoes: [["Razão, proporção, regra de três e porcentagem",
      p("<b>Razão</b>: divisão entre dois valores. <b>Proporção</b>: duas razões iguais; o produto dos meios é igual ao dos extremos.") + ex("2/3 = x/12: 3x = 24, x = 8.") +
      t(["Grandezas", "Comportamento", "Conta"], [["<b>Diretas</b>", "Uma dobra, a outra dobra", "Multiplica cruzado"], ["<b>Inversas</b>", "Uma dobra, a outra cai à metade", "O <b>produto</b> é constante"]]) + ex("6 auditores fazem em 10 dias: 60 dias de trabalho. Com 4: 60/4 = 15 dias.") +
      p("<b>Regra de três composta</b>: monte a razão da incógnita e multiplique pelas outras, <b>invertendo</b> as inversas.") + ex("5 pessoas, 8 h por dia, analisam 200 processos em 4 dias. Com 8 pessoas a 5 h, 300 processos: trabalho = 5×8×4 = 160 horas para 200, ou 0,8 h cada. 300 × 0,8 = 240 h. Por dia: 8×5 = 40 h. <b>6 dias</b>.") +
      dica("contar <b>horas de trabalho</b> por unidade resolve quase toda regra de três composta sem setas.") +
      t(["Divisão", "Como fazer"], [["<b>Direta</b> a 2, 3 e 5 (total 1.000)", "Soma 10; cada parte 100: 200, 300, 500"], ["<b>Inversa</b> a 2, 3 e 6 (total 600)", "Direta a 1/2, 1/3, 1/6 = 3, 2, 1; soma 6: 300, 200, 100"], ["Direta e inversa", "Peso = direta ÷ inversa"]]) +
      p("<b>Porcentagem</b>: fração de 100. 15% de 80 = 0,15 × 80 = 12.") +
      t(["Situação", "Multiplicador", "Exemplo"], [["Aumento de 20%", "1,20", "100 → 120"], ["Desconto de 20%", "0,80", "100 → 80"], ["<b>Seguidos</b>", "<b>Multiplica</b>", "+20% e −20%: 1,2 × 0,8 = 0,96, cai <b>4%</b>"], ["Valor <b>antes</b>", "<b>Divide</b>", "Pagou 80 com 20% off: 80/0,8 = 100"], ["Variação", "(novo − velho)/<b>velho</b>", "De 50 a 60: 20%"]]) +
      p("<b>Ponto percentual</b>: diferença entre taxas.") + ex("alíquota de 12% para 18%: subiu <b>6 pontos</b>, ou <b>50%</b>.") +
      t(["Lucro", "Base"], [["Sobre o <b>custo</b>", "Custo 80, venda 100: 20/80 = 25%"], ["Sobre a <b>venda</b>", "20/100 = 20%"]]) +
      p("<b>Imposto por dentro</b>: preço sem imposto 820, ICMS 18% no próprio preço: 820/(1 − 0,18) = <b>1.000</b>.") +
      p("<b>Torneiras</b>: somam-se as frações por hora. Uma enche em 6 h e outra em 3 h: 1/6 + 1/3 = 1/2: <b>2 h</b>. <b>Mistura</b>: 40 litros com 25% de álcool têm 10; mais 10 de água: 10/50 = 20%.") +
      p("<b>Escala</b> 1:50.000: 1 cm no papel vale 50.000 cm, ou 500 m.")]],
    pontos: [
      ["dir", "Grandezas diretas e inversas?", "Razão constante; produto constante.", "6 × 10 = 4 × 15."],
      ["comp", "Como resolver a composta?", "Horas de trabalho por unidade.", "6 dias."],
      ["inv", "Dividir inversamente?", "Dividir direto aos inversos.", "300, 200, 100."],
      ["seg", "Aumentos seguidos?", "Multiplica os fatores.", "0,96."],
      ["ant", "Achar o valor antes do desconto?", "Dividir pelo fator.", "80/0,8 = 100."],
      ["pp", "Percentual x ponto percentual?", "Relativo; diferença simples.", "12% a 18%: 6 pontos, 50%."],
      ["luc", "Lucro sobre custo e venda?", "Muda a base da divisão.", "25% x 20%."],
      ["den", "Imposto por dentro?", "Divide por (1 − alíquota).", "820 → 1.000."],
      ["tor", "Como somar torneiras?", "Pelas frações por hora.", "2 h."],
      ["mis", "Como resolver mistura?", "Seguir a parte que não muda.", "10 litros de álcool."]
    ],
    mapa: ["Proporção", [["Regra de três", [["Direta"], ["Inversa"], ["Horas de trabalho"]]], ["Porcentagem", [["Fatores"], ["Seguidos multiplicam"], ["Voltar: dividir"]]], ["Divisão", [["Direta"], ["Inversa"]]], ["Fiscal", [["Por dentro"], ["Ponto percentual"]]]]],
    itens: [
      ["E", "seg", "Um preço que sobe 20% e depois cai 20% volta ao valor inicial.", "1) 100 × 1,2 = 120. 2) 120 × 0,8 = 96. 3) Cai <b>4%</b>: os 20% da queda são sobre base maior.", "Com 10%: 110 × 0,9 = 99.", "Somar +20 e −20.", "Tirar um quinto do bolo maior tira mais.", "Seguidos multiplicam."],
      ["C", "dir", "Se 6 auditores concluem uma tarefa em 10 dias, 4 auditores com o mesmo ritmo a concluem em 15 dias.", "1) Inversa: menos gente, mais tempo. 2) 6 × 10 = 60. 3) 60 ÷ 4 = 15.", "Com 12 auditores: 5 dias.", "Fazer direta: 6,67 dias.", "Menos braços, mudança mais longa.", "Inversa: produto igual."],
      ["E", "pp", "A elevação de uma alíquota de 12% para 18% corresponde a aumento de 6%.", "1) São 6 <b>pontos percentuais</b>. 2) Em porcentagem: 6/12 = <b>50%</b>. 3) O imposto de 100 vira 150.", "Base 1.000: de 120 a 180.", "Ler a diferença como percentual.", "Nota de 4 para 6: 2 pontos, 50%.", "Diferença: ponto. Divisão: %."],
      ["C", "den", "Com alíquota de 18% por dentro e valor de R$ 820 sem o imposto, o preço com o imposto é R$ 1.000.", "1) O imposto faz parte do preço. 2) 820 é 82%. 3) 820/0,82 = 1.000. 4) Imposto: 180.", "Por fora daria 967,60.", "Multiplicar por 1,18.", "A embalagem pesa dentro do peso total.", "Por dentro: divide."],
      ["C", "inv", "Dividindo-se R$ 600 em partes inversamente proporcionais a 2, 3 e 6, a maior parte é R$ 300.", "1) Inversos: 1/2, 1/3, 1/6. 2) Vezes 6: 3, 2, 1. 3) Soma 6; cada parte 100. 4) 300, 200, 100.", "Quem tem 2 ganha mais que quem tem 6.", "Dar mais ao número maior.", "Prêmio maior para quem errou menos.", "Inverteu, menor ganha."],
      ["E", "luc", "Um produto de custo R$ 80 vendido por R$ 100 tem lucro de 20% sobre o custo.", "1) Lucro: 20. 2) Sobre <b>custo</b>: 20/80 = <b>25%</b>. 3) Sobre a venda: 20%.", "Custo 50, venda 100: 100% e 50%.", "Dividir pela venda.", "Pergunte: por cento de quê?", "Base é o que vem depois de “sobre”."]
    ]
  });

  n("AP.acc", {
    secoes: [["Accountability e governo eletrônico",
      p("<b>Accountability</b>: dever de <b>prestar contas</b>, <b>explicar-se</b> e <b>sofrer consequências</b>. Não há tradução exata.") +
      t(["Elemento", "Pergunta"], [["Informação (transparência)", "O que foi feito?"], ["Justificação", "Por quê?"], ["<b>Responsabilização</b>", "E se foi errado?"]]) +
      t(["Tipo", "Quem cobra", "Exemplo"], [["<b>Vertical</b>", "O <b>povo</b>, de baixo para cima", "Voto, protesto, ação popular"], ["<b>Horizontal</b>", "<b>Órgãos</b> do Estado, entre si", "Tribunal de Contas, Ministério Público, Legislativo"], ["<b>Societal</b>", "Imprensa, associações, movimentos", "ONG que denuncia obra parada"]]) + dica("vertical e horizontal são de <b>O'Donnell</b>. Muitos autores tratam a societal como parte da vertical, mas <b>sem eleição</b>.") +
      p("<b>Transparência</b>: <b>ativa</b> (publica sem pedido) e <b>passiva</b> (responde a pedido). Lei de Acesso à Informação (Lei 12.527/2011): <b>20 dias</b>, prorrogáveis por <b>10</b>, sem exigir motivo. Sigilo é exceção.") +
      t(["Classificação do sigilo", "Prazo máximo"], [["Ultrassecreta", "25 anos"], ["Secreta", "15 anos"], ["Reservada", "5 anos"]]) + ex("folha de salários no portal: ativa. Cidadão pede cópia de contrato: passiva.") +
      p("<b>Controle social</b>: o cidadão participa e fiscaliza: conselhos, audiências, orçamento participativo, ouvidoria.") +
      p("<b>Governo eletrônico</b>: usar tecnologia para informar, atender e se organizar melhor. <b>Governo digital</b>: vai além, <b>redesenha</b> o serviço em torno do cidadão.") +
      t(["Relação", "Entre", "Exemplo"], [["<b>G2C</b>", "Governo e cidadão", "Emitir IPVA"], ["<b>G2B</b>", "Governo e empresa", "Pregão eletrônico, nota fiscal"], ["<b>G2G</b>", "Governo e governo", "Convênio de troca de dados"], ["<b>G2E</b>", "Governo e servidor", "Contracheque"]]) +
      t(["Estágio", "O que faz"], [["Presença", "Mostra informação"], ["Interação", "Baixa formulário, fala por e-mail"], ["Transação", "Resolve tudo na internet"], ["Integração", "Um só lugar para vários órgãos"]]) +
      p("<b>Lei do Governo Digital</b> (14.129/2021): digital por padrão, sem acabar com o atendimento presencial; <b>CPF ou CNPJ</b> como número suficiente; dados abertos; interoperabilidade; não pedir o que o governo já tem; base nacional de serviços; proteção de dados.") +
      p("<b>Dados abertos</b>: completos, <b>primários</b>, atuais, acessíveis, <b>legíveis por máquina</b>, sem discriminação, sem formato proprietário e sem licença.") + ex("planilha CSV: aberta. Foto da tabela em PDF: não.") +
      p("<b>Exclusão digital</b>: quem não tem internet ou não sabe usar fica de fora. Por isso o canal presencial continua.")]],
    pontos: [
      ["acc", "O que é accountability?", "Prestar contas, explicar e responder pelos atos.", "Sem punição, incompleta."],
      ["ver", "Vertical?", "Povo sobre governantes.", "Voto."],
      ["hor", "Horizontal?", "Entre órgãos do Estado.", "Tribunal de Contas."],
      ["soc", "Societal?", "Imprensa e sociedade organizada, sem eleição.", "ONG."],
      ["tra", "Transparência ativa e passiva?", "Sem pedido; com pedido.", "Portal x solicitação."],
      ["lai", "Prazo da resposta?", "20 dias, mais 10 com justificativa.", "Não exige motivo."],
      ["rel", "G2C, G2B, G2G?", "Cidadão, empresa, outro governo.", "IPVA, pregão, convênio."],
      ["dig", "Governo eletrônico e digital?", "Usa tecnologia; redesenha para o cidadão.", "Digital por padrão."],
      ["abe", "O que torna um dado aberto?", "Completo, primário, legível por máquina, sem licença.", "CSV."],
      ["exc", "Digital acaba com o balcão?", "Não.", "Exclusão digital."]
    ],
    mapa: ["Accountability", [["Tipos", [["Vertical: voto"], ["Horizontal: órgãos"], ["Societal: imprensa"]]], ["Transparência", [["Ativa"], ["Passiva: 20 + 10"]]], ["Governo digital", [["G2C"], ["G2B"], ["G2G"], ["Mantém presencial"]]], ["Dados abertos", [["Primários"], ["Por máquina"]]]]],
    itens: [
      ["E", "ver", "A fiscalização do Executivo pelo Tribunal de Contas é exemplo de accountability vertical.", "1) É entre <b>órgãos do Estado</b>. 2) Isso é <b>horizontal</b>. 3) Vertical parte do povo.", "Voto: vertical.", "Achar que o Tribunal está acima.", "Colegas que se conferem x cliente que reclama.", "Órgão com órgão: horizontal."],
      ["C", "acc", "A accountability abrange a possibilidade de sanção ao agente que descumpre seus deveres.", "1) Informar + justificar + <b>responsabilizar</b>. 2) Só publicar dados é transparência. 3) A consequência dá força à cobrança.", "Contas rejeitadas: multa.", "Reduzir a prestar informação.", "Filho mostra o boletim e responde pela nota.", "Contou, explicou, respondeu."],
      ["E", "tra", "A divulgação de contratos no portal, sem solicitação, é exemplo de transparência passiva.", "1) Sem pedido: <b>ativa</b>. 2) Passiva responde a alguém. 3) O nome fala da atitude do governo.", "Pedido de cópia pelo sistema: passiva.", "Achar passivo quem só publica.", "Cardápio na porta x perguntar ao garçom.", "Ativa age antes."],
      ["C", "rel", "Um pregão eletrônico é exemplo da relação entre governo e empresa (G2B).", "1) B de <b>business</b>. 2) Fornecedores disputam na internet. 3) Cidadão: G2C.", "Emissão de certidão da empresa.", "Confundir com G2G.", "Portão certo para cada visita.", "Empresa: B."],
      ["E", "lai", "O pedido de acesso à informação deve indicar os motivos da solicitação.", "1) Lei 12.527, art. 10, §3º: <b>vedado</b> exigir motivo de interesse público. 2) Precisa identificar o requerente. 3) E especificar a informação.", "“Quero o contrato X”: basta.", "Outros requerimentos pedem justificativa.", "Quem é dono não explica por que olha.", "Diz quem, diz o quê, não o porquê."],
      ["E", "exc", "A prestação digital de serviços públicos dispensa a administração de manter atendimento presencial.", "1) A Lei 14.129 preserva o <b>presencial</b>. 2) Há quem não tenha internet. 3) Digital é preferência, não exclusividade.", "Idoso agenda no balcão.", "“Digital por padrão” parece “só digital”.", "Porta automática com maçaneta.", "Padrão não é único."]
    ]
  });

  n("DA.contr", {
    secoes: [["Contratos administrativos na Lei 14.133/2021",
      p("<b>Contrato administrativo</b>: acordo regido pelo direito público, com poderes especiais do governo (<b>cláusulas exorbitantes</b>). É formal, de adesão e, em regra, <b>pessoal</b>.") +
      t(["Prerrogativa (art. 104)", "Limite"], [["<b>Modificar</b> unilateralmente", "Manter o equilíbrio econômico"], ["<b>Extinguir</b> unilateralmente", "Motivo e defesa"], ["<b>Fiscalizar</b>", ""], ["<b>Aplicar sanções</b>", "Defesa"], ["<b>Ocupar</b> bens e pessoal", "Serviço essencial, risco ou apuração"]]) + dica("cláusulas de <b>preço e reajuste</b> não mudam sem o contratado concordar.") +
      t(["Alteração unilateral de valor", "Limite sobre o valor inicial atualizado"], [["Obras, serviços, compras", "<b>25%</b> a mais ou a menos"], ["<b>Reforma</b> de edifício ou equipamento", "Até <b>50% de acréscimo</b>"]]) + ex("contrato de 100 mil: pode exigir até 125 mil. Reforma: até 150 mil, mas redução só até 75 mil.") +
      p("<b>Forma</b>: escrita. Verbal é nulo, salvo pequenas compras de pronto pagamento, até R$ 10 mil na lei, <b>R$ 13.098,41 em 2026</b>. O valor muda todo ano por ato federal; em 27/12/2026 o de 2027 ainda não tinha saído.") +
      p("<b>Eficácia</b>: publicar no <b>PNCP</b> em <b>20 dias úteis</b> (licitação) ou <b>10</b> (contratação direta). Substitui-se o termo por nota de empenho na dispensa por valor e na entrega imediata.") +
      t(["Garantia", "Limite"], [["Regra", "Até <b>5%</b>"], ["Complexidade técnica e risco, justificados", "Até <b>10%</b>"], ["Obra de <b>grande vulto</b>, seguro com retomada", "Até <b>30%</b>"], ["Quem escolhe a forma", "O <b>contratado</b>: dinheiro ou títulos, seguro, fiança bancária, título de capitalização"]]) +
      t(["Duração", "Máximo"], [["Serviço ou fornecimento <b>contínuo</b>", "5 anos, prorrogável até <b>10</b>"], ["Gera receita, sem investimento", "10 anos"], ["Gera receita, com investimento", "35 anos"], ["Serviço em <b>monopólio</b> (água, luz)", "Indeterminado"], ["Operação de sistemas estruturantes de tecnologia", "15 anos"], ["Por <b>escopo</b>", "Prorroga até terminar"]]) +
      t(["Equilíbrio", "Quando"], [["<b>Reajuste</b>", "Inflação, por índice; 1 ano da data do <b>orçamento estimado</b>"], ["<b>Repactuação</b>", "Mão de obra dedicada: variação de custos comprovada"], ["<b>Revisão</b>", "Fato imprevisível; a qualquer tempo"]]) + ex("pandemia dobra o preço do aço: revisão.") +
      p("<b>Encargos</b>: o contratado responde pelos trabalhistas, previdenciários, fiscais e comerciais. Em serviço contínuo com mão de obra exclusiva, a Administração responde <b>solidariamente</b> pela <b>previdência</b> e <b>subsidiariamente</b> pelos <b>trabalhistas</b>, se provada <b>falha na fiscalização</b>. O STF (Tema 1.118) põe a prova da falha com quem alega.") +
      t(["O contratado pode parar ou extinguir", ""], [["Atraso de pagamento", "Mais de <b>2 meses</b>"], ["Suspensão por ordem escrita", "Mais de <b>3 meses</b>; ou repetidas que somem 90 dias úteis"], ["Redução além do limite", ""]]) +
      t(["Sanção", "Alcance"], [["Advertência", "Falta leve"], ["Multa", "<b>0,5% a 30%</b>; soma com as outras"], ["<b>Impedimento</b> de licitar", "Até <b>3 anos</b>, só no ente que puniu"], ["<b>Inidoneidade</b>", "<b>3 a 6 anos</b>, em todos os entes"]]) + ex("DF impede por 2 anos: pode vender a Goiás. Inidônea: não vende a ninguém.") +
      p("<b>Nulidade</b>: avalia-se o interesse público antes de anular; paga-se o que foi executado, se a culpa não for do contratado. <b>Recebimento</b>: provisório pelo fiscal, definitivo por servidor ou comissão. <b>Arbitragem</b> e mediação são permitidas.")]],
    pontos: [
      ["exo", "Quais as prerrogativas?", "Modificar, extinguir, fiscalizar, punir, ocupar.", "Com equilíbrio mantido."],
      ["lim", "Limite da alteração unilateral?", "25%; reforma, 50% só para acréscimo.", "100 → 125."],
      ["ver", "Pode contrato verbal?", "Só pequena compra de pronto pagamento.", "R$ 13.098,41 em 2026."],
      ["pub", "Prazos do PNCP?", "20 dias úteis; direta, 10.", "Condição de eficácia."],
      ["gar", "Percentuais da garantia?", "5%, 10% e 30%.", "Forma: contratado escolhe."],
      ["dur", "Duração do serviço contínuo?", "5 anos, até 10.", "Limpeza."],
      ["equ", "Reajuste, repactuação e revisão?", "Índice; mão de obra; imprevisto.", "Aço dobrou."],
      ["enc", "Quem responde pelos trabalhistas?", "Contratado; Administração subsidiária se falhou.", "Previdência: solidária."],
      ["atr", "Atraso que permite parar?", "Mais de 2 meses.", "Contado da nota."],
      ["san", "Impedimento e inidoneidade?", "3 anos no ente; 3 a 6 em todos.", "DF x país."]
    ],
    mapa: ["Contratos", [["Poderes", [["Modificar 25%"], ["Extinguir"], ["Punir"]]], ["Regras", [["Escrito"], ["PNCP"], ["Garantia 5/10/30"]]], ["Equilíbrio", [["Reajuste"], ["Repactuação"], ["Revisão"]]], ["Sanções", [["Multa até 30%"], ["Impedimento: ente"], ["Inidônea: todos"]]]]],
    itens: [
      ["E", "lim", "Na reforma de edifício, o contratado é obrigado a aceitar acréscimos ou supressões de até 50%.", "1) 50% só para <b>acréscimo</b>. 2) Supressão: <b>25%</b>. 3) Art. 125.", "Reforma de 100 mil: entre 75 e 150.", "Estender os 50% aos dois lados.", "Reforma sempre cresce.", "50 sobe, 25 desce."],
      ["E", "san", "O impedimento de licitar e contratar alcança a administração pública de todos os entes federativos.", "1) Só o <b>ente que aplicou</b>. 2) Alcança administração direta e indireta dele. 3) Todos: <b>inidoneidade</b>.", "Impedida no DF, vende a Goiás.", "As duas proíbem licitar.", "Barrado num clube x em todos.", "Impede aqui; inidônea, em tudo."],
      ["C", "equ", "A repactuação destina-se a contratos de serviços contínuos com dedicação exclusiva ou predominância de mão de obra.", "1) Analisa <b>custos</b>. 2) Nova convenção coletiva aumenta salário. 3) Reajuste usa índice.", "Vigilância após dissídio.", "Trocar pelo reajuste.", "Pessoas: refaz a conta. Coisas: índice.", "Repactua gente."],
      ["C", "enc", "Nos serviços contínuos com mão de obra exclusiva, a responsabilidade da Administração por encargos trabalhistas é subsidiária e depende de falha comprovada na fiscalização.", "1) Art. 121, §2º. 2) Previdenciários: <b>solidária</b>. 3) Não é automática.", "Empresa não pagou, órgão nunca conferiu.", "Dizer que basta não pagar.", "Fiador cobrado depois do devedor.", "Trabalho sub; previdência só."],
      ["E", "gar", "Cabe à Administração escolher a modalidade de garantia a ser prestada.", "1) A <b>exigência</b> é da Administração, no edital. 2) A <b>forma</b>, do contratado. 3) Art. 96, §1º.", "Prefere seguro a dinheiro parado.", "Quem exige parece escolher.", "A escola pede caderno; você escolhe a capa.", "Um pede, outro escolhe."],
      ["E", "atr", "O contratado só pode suspender a execução após atraso de pagamento superior a 90 dias.", "1) 90 dias era da <b>Lei 8.666</b>. 2) Agora: mais de <b>2 meses</b>. 3) Conta da emissão da nota fiscal.", "Nota em 1/3: a partir de maio.", "Livro antigo.", "O prazo encolheu.", "Dois meses, não três."],
      ["C", "dur", "Contratos de serviços contínuos podem ser prorrogados até a vigência máxima de dez anos.", "1) Art. 107. 2) Precisa previsão no edital e preço vantajoso. 3) Antes eram 60 meses.", "Limpeza: 2027 a 2037.", "Lembrar dos 5 anos iniciais.", "Aluguel que se renova.", "Contínuo: 5 vira 10."]
    ]
  });

  n("PT.sint", {
    secoes: [["Termos da oração",
      p("Comece sempre pelo <b>verbo</b>, depois pergunte <b>quem</b> pratica ou sofre: é o sujeito. O resto se liga ao verbo ou a um nome.") +
      t(["Sujeito", "Como reconhecer", "Exemplo"], [["Simples", "Um núcleo", "<b>O auditor</b> chegou"], ["Composto", "Dois ou mais", "<b>Ana e Rui</b> chegaram"], ["Oculto", "Pela terminação", "Chegamos (nós)"], ["<b>Indeterminado</b>", "Verbo na 3ª do plural sem referência; ou verbo que não pede objeto direto + <b>se</b>", "Roubaram o carro. Precisa-<b>se</b> de fiscais"], ["<b>Inexistente</b>", "<b>Haver</b> = existir, <b>fazer</b> = tempo, chuva", "Havia dúvidas. Faz dois anos"]]) +
      t(["Partícula “se”", "Teste", "Exemplo"], [["<b>Apassivadora</b>", "Vira “é feito”; o verbo concorda", "Venderam-se casas = casas foram vendidas"], ["<b>Índice de indeterminação</b>", "Verbo pede preposição: sempre singular", "Trata-<b>se</b> de casos"]]) +
      t(["Verbo", "Precisa de"], [["Intransitivo", "Nada: “nasceu”"], ["Transitivo <b>direto</b>", "Objeto direto, sem preposição obrigatória: “leu <b>o livro</b>”"], ["Transitivo <b>indireto</b>", "Objeto com preposição: “gosta <b>de café</b>”"], ["Os dois", "“Deu <b>o livro</b> <b>a Ana</b>”"], ["De <b>ligação</b>", "Predicativo: “está <b>cansado</b>”"]]) + dica("o = objeto direto; <b>lhe</b> = objeto indireto. “Vi-o”, “obedeci-lhe”.") +
      t(["Predicado", "Núcleo", "Exemplo"], [["Verbal", "Verbo de ação", "Ela saiu"], ["Nominal", "Predicativo", "Ela está feliz"], ["Verbo-nominal", "Os dois", "Ela saiu <b>feliz</b>"]]) +
      t(["Termo ligado ao nome", "Regra", "Exemplo"], [["<b>Adjunto adnominal</b>", "<b>Agente</b> ou posse; ou ligado a nome concreto", "Crítica <b>do chefe</b> (ele criticou)"], ["<b>Complemento nominal</b>", "<b>Alvo</b>; nome abstrato, adjetivo, advérbio; sempre com preposição", "Crítica <b>ao chefe</b> (foi criticado)"], ["Predicativo", "Qualidade dada pelo verbo", "Achei a prova <b>fácil</b>"]]) + ex("“a construção <b>da ponte</b>”: a ponte é construída, complemento nominal. “A construção <b>do engenheiro</b>”: ele construiu, adjunto.") +
      t(["Outros", "Exemplo"], [["<b>Agente da passiva</b>", "Foi lido <b>por todos</b>"], ["<b>Adjunto adverbial</b>", "Chegou <b>ontem</b> (tempo, lugar, modo, causa)"], ["<b>Aposto</b>: explica nome", "Brasília, <b>capital do país</b>, cresceu"], ["<b>Vocativo</b>: chama", "<b>Maria</b>, venha cá"]]) +
      p("“O povo de Brasília” (adjunto adnominal) x “chegou de Brasília” (adjunto adverbial): veja a que palavra se liga.") +
      p("“O prefeito, <b>irritado</b>, saiu”: predicativo do sujeito. “O prefeito irritado saiu”: adjunto. A vírgula muda a função.")]],
    pontos: [
      ["suj", "Quando o sujeito não existe?", "Haver = existir, fazer = tempo, natureza.", "Havia dúvidas."],
      ["ind", "Quando é indeterminado?", "3ª do plural sem referência, ou verbo com preposição + se.", "Precisa-se de."],
      ["se", "Como achar a apassivadora?", "Trocar por “ser + particípio”.", "Vendem-se casas."],
      ["obj", "Objeto direto e indireto?", "Sem e com preposição exigida.", "O x lhe."],
      ["adn", "Adjunto adnominal x complemento nominal?", "Agente; alvo.", "Crítica do chefe x ao chefe."],
      ["pred", "Predicado verbo-nominal?", "Ação + estado.", "Saiu feliz."],
      ["apo", "Aposto e vocativo?", "Explica; chama.", "Capital do país x Maria,"],
      ["age", "O que é agente da passiva?", "Quem faz na voz passiva.", "Por todos."],
      ["vir", "A vírgula muda a função?", "Sim: “, irritado,” é predicativo.", "Sem vírgula, adjunto."]
    ],
    mapa: ["Termos da oração", [["Sujeito", [["Oculto"], ["Indeterminado"], ["Inexistente"]]], ["Verbo", [["Direto"], ["Indireto"], ["Ligação"]]], ["Nome", [["Adjunto: agente"], ["Complemento: alvo"]]], ["Soltos", [["Aposto"], ["Vocativo"]]]]],
    itens: [
      ["E", "suj", "Em “Havia muitas dúvidas sobre o edital”, o termo “muitas dúvidas” é o sujeito.", "1) Haver = existir: <b>sem sujeito</b>. 2) “Muitas dúvidas” é <b>objeto direto</b>. 3) Por isso “havia” fica no singular.", "Com “existiam”: aí é sujeito e o verbo vai ao plural.", "Trocar haver por existir e manter a análise.", "Frase sem dono.", "Haver não tem sujeito."],
      ["C", "adn", "Em “a cobrança do imposto foi rápida”, “do imposto” é complemento nominal.", "1) Cobrança vem de cobrar. 2) O imposto <b>é cobrado</b>: alvo. 3) “Cobrança do fiscal”: ele cobra, adjunto.", "Amor à pátria: complemento. Amor de mãe: adjunto.", "Ver “do” e marcar adjunto.", "Quem chuta e a bola.", "Alvo complementa."],
      ["E", "se", "Em “Trata-se de casos urgentes”, o “se” é partícula apassivadora.", "1) Tratar <b>de</b>: indireto. 2) Não vira passiva: “casos são tratados de” não existe. 3) É <b>índice de indeterminação</b>.", "“Tratam-se os pacientes”: aí é passiva.", "Achar que todo “se” é passivo.", "Preposição no caminho fecha a passiva.", "Tem “de”? Singular."],
      ["C", "ind", "Em “Telefonaram para você”, sem referência anterior, o sujeito é indeterminado.", "1) 3ª do plural. 2) O texto não diz quem. 3) Se antes viesse “Os fiscais saíram”, seria oculto.", "Bateram no meu carro.", "Marcar “eles” como sujeito oculto.", "Bilhete sem assinatura.", "Plural sem dono."],
      ["C", "vir", "Em “O contribuinte, preocupado, procurou a agência”, “preocupado” é predicativo do sujeito.", "1) Estado naquele momento. 2) As vírgulas o separam do nome. 3) Pode mudar de lugar: “Preocupado, o contribuinte…”.", "“O contribuinte preocupado procura”: adjunto.", "Achar que adjetivo ao lado é sempre adjunto.", "Humor do dia x jeito de ser.", "Entre vírgulas, estado."],
      ["E", "obj", "Em “Entregou o relatório ao chefe”, “ao chefe” é objeto direto preposicionado.", "1) Entregar <b>algo</b> (direto) <b>a alguém</b> (indireto). 2) Troque: entregou-<b>lhe</b>. 3) Preposicionado seria “amar <b>a</b> Deus”.", "Entregou-o ao chefe; entregou-lhe o relatório.", "Lembrar de um caso raro.", "Pacote e destinatário.", "Coube “lhe”? Indireto."]
    ]
  });

  n("ECO.bpag", {
    secoes: [["Balanço de pagamentos",
      p("<b>Balanço de pagamentos</b>: registro das transações entre <b>residentes</b> e <b>não residentes</b> em um período. É um <b>fluxo</b>, como o extrato do mês.") +
      p("<b>Residente</b>: quem tem o centro de interesse econômico no país, não a nacionalidade.") + ex("fábrica alemã no Brasil: residente. Brasileiro que mora em Lisboa: não residente. Embaixada: do país dela.") +
      t(["Conta (BPM6, manual do FMI)", "O que entra", "Exemplo"], [["<b>Transações correntes</b>", "", ""], ["Bens (balança comercial)", "Exporta − importa", "Soja, máquinas"], ["Serviços", "Viagem, frete, software, aluguel de equipamento", "Turista em Miami"], ["<b>Renda primária</b>", "Lucros, juros, salários", "Dividendos à matriz"], ["<b>Renda secundária</b>", "Transferências sem troca", "Remessa à família, doação"], ["<b>Conta capital</b>", "Ativo não produzido, transferência de capital", "Passe de jogador, marca"], ["<b>Conta financeira</b>", "Investimento direto, em carteira, derivativos, outros, <b>reservas</b>", "Compra de ações"], ["Erros e omissões", "Ajuste", ""]]) +
      dica("<b>10%</b> ou mais do poder de voto: investimento <b>direto</b>. Menos: em <b>carteira</b>.") + ex("empréstimo recebido: conta financeira. Os <b>juros</b> dele: renda primária.") +
      p("<b>Igualdade</b>: correntes + capital + erros = conta financeira (ativos − passivos).") + ex("correntes −50, capital +2, erros −2: financeira −50, ou seja, o país <b>se endividou</b> ou recebeu investimento de 50.") +
      p("Déficit em correntes = <b>poupança externa</b> positiva: o país usa mais do que produz.") +
      t(["Conta", "Fórmula"], [["Correntes = poupança interna − investimento", "S − I"], ["Produto e renda nacional", "Renda <b>nacional</b> = produto <b>interno</b> + renda primária líquida recebida"], ["Exportação líquida", "Bens + serviços: transfere recursos reais"]]) + ex("investe 20% do PIB, poupa 17%: déficit de 3%.") +
      p("<b>Partida dobrada</b>: cada transação tem dois lançamentos, por isso a soma é zero.") + ex("exportou 100 à vista: +100 em bens; +100 em depósitos no exterior, um ativo.") +
      t(["No BPM5 (antigo)", "No BPM6 (Brasil desde 2015)"], [["Rendas / transferências unilaterais", "Renda primária / secundária"], ["Entrada de capital era positiva na conta", "Conta mostra ativos menos passivos"], ["Lucro <b>reinvestido</b> pouco registrado", "Entra como renda e volta como investimento"]]) +
      p("<b>Posição de investimento internacional</b>: <b>estoque</b> de ativos e dívidas numa data. É a foto; o balanço é o filme.") +
      p("<b>Reservas</b>: moeda forte no Banco Central. Vender dólar reduz as reservas e segura o câmbio. <b>Dívida externa líquida</b> = bruta − reservas e créditos.")]],
    pontos: [
      ["def", "O que é o balanço de pagamentos?", "Transações entre residentes e não residentes num período.", "Fluxo."],
      ["res", "Quem é residente?", "Quem tem centro de interesse econômico no país.", "Multinacional aqui."],
      ["cor", "O que compõe as correntes?", "Bens, serviços, renda primária e secundária.", "Frete: serviço."],
      ["ren", "Primária e secundária?", "Lucros e juros; doações.", "Dividendo x remessa."],
      ["fin", "Investimento direto ou em carteira?", "10% do voto separa.", "15%: direto."],
      ["jur", "Onde ficam empréstimo e juros?", "Financeira; renda primária.", "Principal x custo."],
      ["pou", "Déficit em correntes significa?", "Poupança externa.", "I − S."],
      ["pii", "Balanço e posição de investimento?", "Fluxo; estoque.", "Filme x foto."],
      ["pib", "PIB e renda nacional?", "Diferem na renda primária líquida.", "Lucro enviado reduz a nacional."]
    ],
    mapa: ["Balanço de pagamentos", [["Correntes", [["Bens"], ["Serviços"], ["Renda primária"], ["Renda secundária"]]], ["Capital", [["Marcas"]]], ["Financeira", [["Direto: 10%"], ["Carteira"], ["Reservas"]]], ["Leitura", [["Déficit: poupança externa"], ["Fluxo, não estoque"]]]]],
    itens: [
      ["E", "jur", "O pagamento de juros da dívida externa é registrado na conta financeira.", "1) Juros são <b>renda primária</b>, em correntes. 2) O <b>principal</b> fica na financeira. 3) Um é custo, o outro devolve o dinheiro.", "Paga 100 + 5: 100 na financeira, 5 em renda.", "Tudo da dívida parece financeiro.", "Aluguel do dinheiro x o dinheiro.", "Juro é renda."],
      ["C", "pou", "O déficit em transações correntes corresponde ao uso de poupança externa.", "1) Investe mais do que poupa. 2) O resto do mundo financia. 3) Correntes = S − I.", "20% − 17% = 3% do PIB.", "Achar que déficit quer dizer falta de dólar.", "Família que gasta mais usa crédito.", "Déficit: dinheiro de fora."],
      ["E", "res", "As vendas de filial brasileira de empresa estrangeira a consumidores brasileiros entram no balanço de pagamentos.", "1) A filial é <b>residente</b>. 2) Residente com residente: não entra. 3) O <b>lucro</b> enviado à matriz entra.", "Carro feito aqui e vendido aqui.", "Ver a marca estrangeira.", "Vizinho estrangeiro mora aqui.", "Onde vive, não a bandeira."],
      ["C", "fin", "A aquisição por não residente de 15% do capital votante de empresa brasileira é classificada como investimento direto.", "1) A partir de <b>10%</b> do voto. 2) Indica influência duradoura. 3) 5%: carteira.", "Fundo compra 2% na bolsa: carteira.", "Exigir controle de mais de 50%.", "Sócio x torcedor.", "Dez por cento: direto."],
      ["E", "pii", "O balanço de pagamentos mostra o estoque da dívida externa do país em determinada data.", "1) É <b>fluxo</b> do período. 2) Estoque: posição de investimento internacional. 3) Os fluxos mudam o estoque.", "Dívida de 300 no dia 31/12: estoque.", "“Balanço” lembra o patrimonial, que é foto.", "Extrato x saldo.", "Pagamentos: filme."],
      ["C", "ren", "As remessas de trabalhadores no exterior a familiares no país são registradas na renda secundária.", "1) Não há troca. 2) Transferência corrente. 3) Salário pago a quem trabalha fora por pouco tempo: primária.", "Mil dólares para a mãe.", "Achar que é renda do trabalho.", "Presente x pagamento.", "Doou: secundária."]
    ]
  });
})();
