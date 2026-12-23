/* Semana 1: itens autorais no estilo Cebraspe (Certo/Errado). Não são de prova nem do TEC e aparecem com esse aviso.
   Formato: [gabarito, ponto, enunciado, comentário]. O ponto traz a regra e o exemplo exibidos depois da resposta.
   O id sai da posição: acrescente só no fim de cada lista. */
(function () {
  var S = window.SEFAZ, L = {
    "LT.ricms": [
      ["E", "transf", "Uma rede varejista com estabelecimentos em Taguatinga e no Gama transferiu entre eles, para reposição de estoque, televisores de sua propriedade. Nessa situação, a saída física dos bens do primeiro estabelecimento configura fato gerador do ICMS, dada a autonomia dos estabelecimentos.", "A autonomia dos estabelecimentos serve à escrituração e à fiscalização. Ela não substitui a mudança de titularidade, que é o núcleo do fato gerador."],
      ["C", "import", "O ICMS incide sobre a entrada de equipamento importado do exterior por pessoa física não contribuinte habitual do imposto, ainda que o bem se destine a uso próprio.", "Desde a EC 33/2001, a Constituição alcança a importação por pessoa física ou jurídica, qualquer que seja a finalidade."],
      ["E", "ipi", "Se um fabricante contribuinte do IPI vender mercadoria diretamente a consumidor final, o valor do IPI não integrará a base de cálculo do ICMS devido na operação.", "Falta uma das três condições: o produto não se destina a industrialização nem a comercialização. Logo, o IPI integra a base."],
      ["C", "dentro", "Se o valor de uma mercadoria sem o imposto for de R$ 400 e a alíquota interna for de 20%, o ICMS devido na operação, calculado por dentro, será de R$ 100.", "Preço = 400 ÷ 0,80 = 500. ICMS = 500 × 20% = 100. Quem aplica 20% direto sobre 400 chega a 80 e erra."],
      ["C", "st", "Considere que um fabricante venda refrigerantes por R$ 200, que a margem de valor agregado seja de 50% e que a alíquota interna seja de 20%. Nesse caso, o imposto retido por substituição tributária será de R$ 20.", "Base presumida: 200 × 1,5 = 300. ICMS total: 60. ICMS próprio: 40. Retenção: 60 − 40 = 20."],
      ["E", "difal", "Na venda interestadual de mercadoria a consumidor final não contribuinte do ICMS domiciliado no Distrito Federal, cabe ao adquirente recolher o diferencial de alíquotas.", "O adquirente só recolhe quando é contribuinte. Aqui a responsabilidade é do remetente."],
      ["E", "estorno", "A saída de mercadoria com destino ao exterior, por ser desonerada do ICMS, obriga o exportador a estornar o crédito relativo às operações anteriores.", "A Constituição assegura a manutenção e o aproveitamento do crédito na exportação. O estorno é a regra da isenção e da não incidência comuns."],
      ["E", "confaz", "A revogação total ou parcial de benefício fiscal de ICMS concedido por convênio depende de decisão unânime dos representantes presentes à reunião do CONFAZ.", "A unanimidade é exigida para conceder. Para revogar bastam quatro quintos dos presentes."]
    ],
    "AUD.normas": [
      ["E", "razoavel", "Por ter obtido evidência de auditoria apropriada e suficiente, o auditor independente assegura, de forma absoluta, que as demonstrações contábeis estão livres de distorção relevante.", "Mesmo com evidência suficiente, a segurança é razoável, em razão das limitações inerentes à auditoria."],
      ["E", "autorrev", "Configura ameaça de familiaridade a situação em que a firma de auditoria examina demonstrações cujos registros contábeis ela própria elaborou.", "O item descreve autorrevisão. Familiaridade nasce de relação longa ou próxima com o cliente."],
      ["C", "inversa", "Mantido o nível de risco de auditoria, quanto maior for o risco de distorção relevante avaliado pelo auditor, menor deverá ser o risco de detecção aceitável.", "Risco maior de haver distorção pede testes mais extensos, para diminuir a chance de não a encontrar."],
      ["C", "riscos", "Os riscos inerente e de controle são da entidade e existem independentemente da auditoria das demonstrações contábeis.", "Juntos, formam o risco de distorção relevante. O auditor os avalia e responde com o risco de detecção."],
      ["E", "adversa", "Se o auditor concluir, com base em evidência apropriada e suficiente, que as distorções são relevantes e generalizadas, deverá abster-se de expressar opinião.", "Se há evidência suficiente, não cabe abstenção. Distorção relevante e generalizada leva à opinião adversa."],
      ["E", "enfase", "A inclusão de parágrafo de ênfase no relatório do auditor independente constitui uma forma de modificação da opinião.", "A ênfase não modifica a opinião. São modificadas a ressalva, a adversa e a abstenção."],
      ["C", "fraude", "A responsabilidade primária pela prevenção e pela detecção de fraude é da administração da entidade e dos responsáveis pela sua governança.", "O auditor responde por obter segurança razoável, não por prevenir a fraude."]
    ],
    "CG.bp": [
      ["E", "diretor", "Empréstimo concedido por companhia a um de seus diretores, em operação não usual, com vencimento em 90 dias, deve ser classificado no ativo circulante.", "O prazo curto não importa. Crédito não usual com parte relacionada vai para o realizável a longo prazo."],
      ["C", "imovel", "Um mesmo tipo de imóvel pode ser classificado como estoque em uma construtora e como imobilizado em uma empresa comercial que o utilize como sede.", "O que define a classificação é a finalidade do bem para a entidade."],
      ["E", "conting", "Uma obrigação cuja saída de recursos seja avaliada como possível, mas não provável, deve ser reconhecida como provisão no balanço patrimonial.", "Perda possível gera só divulgação em nota explicativa. O reconhecimento exige que a perda seja provável."],
      ["C", "legal", "Considere que uma companhia com capital social de R$ 500 mil e reserva legal de R$ 95 mil tenha apurado lucro líquido de R$ 200 mil. Nesse caso, a destinação máxima à reserva legal, pelo limite de 20% do capital, será de R$ 5 mil.", "5% de 200 mil seriam 10 mil. O teto é 20% de 500 mil = 100 mil, e a reserva já tem 95 mil: cabem só 5 mil."],
      ["E", "tesour", "As ações em tesouraria são apresentadas no ativo não circulante, no subgrupo investimentos.", "A empresa não investe em si mesma. O valor reduz o patrimônio líquido."],
      ["C", "estoque", "Mercadoria adquirida por R$ 80, com preço de venda estimado de R$ 85 e despesas de venda estimadas de R$ 10, deve figurar no balanço por R$ 75.", "Valor realizável líquido: 85 − 10 = 75, menor que o custo de 80."],
      ["E", "agio", "O ágio obtido na emissão de ações é receita do período e, por isso, integra o lucro líquido da companhia.", "É contribuição de sócio. Vai direto para reserva de capital."]
    ],
    "DT.princ": [
      ["E", "prazo", "Norma que antecipa a data de recolhimento de tributo só pode produzir efeitos no exercício seguinte ao de sua publicação, em respeito à anterioridade.", "A Súmula Vinculante 50 afasta a anterioridade nesse caso, pois não houve criação nem aumento."],
      ["C", "ipva", "Lei publicada em 10 de dezembro que aumente a base de cálculo do IPVA pode ser aplicada aos fatos geradores ocorridos em 1.º de janeiro do ano seguinte.", "A base do IPVA está fora da noventena. A anterioridade anual foi respeitada."],
      ["E", "ipi", "Por ser imposto de função extrafiscal, o IPI pode ter a alíquota aumentada e cobrada de imediato, sem observância de qualquer anterioridade.", "O IPI escapa só da anual. A noventena se aplica."],
      ["C", "legal", "A atualização monetária da base de cálculo de tributo, dentro dos índices oficiais de correção, não constitui majoração e pode ser feita por ato infralegal.", "É o que resulta do art. 97, § 2º, do CTN. Acima do índice, é aumento e exige lei."],
      ["E", "heter", "Tratado internacional firmado pela República Federativa do Brasil não pode afastar a incidência de tributo estadual, em razão da vedação à isenção heterônoma.", "A vedação atinge a União como ente interno. No tratado, quem age é a República."],
      ["E", "multa", "A vedação ao confisco aplica-se exclusivamente aos tributos, não alcançando as multas tributárias.", "O STF estende a vedação às multas, embora elas não sejam tributo."],
      ["C", "soma", "Lei distrital publicada em 1.º de dezembro que aumente a alíquota do ICMS somente poderá fundamentar a cobrança majorada após noventa dias, ainda que já iniciado o exercício seguinte.", "Valem as duas anterioridades. Em 1.º de janeiro só a anual estaria cumprida."]
    ],
    "CC.class": [
      ["E", "fixo", "O custo fixo unitário permanece constante quando a quantidade produzida aumenta dentro da mesma faixa de capacidade.", "Constante é o total. Por unidade, ele cai, porque o mesmo valor se divide por mais peças."],
      ["C", "transf", "Se uma fábrica incorrer em R$ 300 de matéria-prima, R$ 120 de mão de obra direta e R$ 80 de custos indiretos, o custo de transformação será de R$ 200.", "120 + 80 = 200. A matéria-prima entra no custo primário, que seria de 420."],
      ["E", "perda", "O valor de matéria-prima destruída por incêndio deve ser incorporado ao custo dos produtos fabricados no período.", "É perda anormal e involuntária: vai direto ao resultado."],
      ["C", "cpv", "Com estoque inicial de produtos acabados de R$ 40 mil, produção acabada de R$ 150 mil e estoque final de R$ 60 mil, o custo dos produtos vendidos é de R$ 130 mil.", "40 + 150 − 60 = 130."],
      ["E", "custodesp", "A comissão paga a vendedores de uma indústria é classificada como custo variável de produção.", "Ela varia com as vendas, mas não ocorre na produção. É despesa variável."]
    ],
    "DF.ppa": [
      ["E", "ldo", "Compete à lei de diretrizes orçamentárias estabelecer, de forma regionalizada, as diretrizes, os objetivos e as metas para as despesas de capital e para os programas de duração continuada.", "Essa é a função do PPA. A LDO define metas e prioridades e orienta a LOA."],
      ["C", "exclus", "A autorização para contratação de operação de crédito por antecipação de receita pode constar da lei orçamentária anual sem ofensa ao princípio da exclusividade.", "É uma das exceções do art. 165, § 8º, da Constituição."],
      ["E", "emenda", "Emenda ao projeto de lei orçamentária anual pode indicar como fonte de recursos a anulação de dotação destinada ao serviço da dívida.", "Serviço da dívida, pessoal e transferências constitucionais não podem ser anulados por emenda."],
      ["E", "afet", "É vedada a vinculação da receita de taxas a órgão, fundo ou despesa.", "A vedação do art. 167, IV, trata de impostos."],
      ["C", "loa", "A lei orçamentária anual compreende o orçamento de investimento das empresas em que o ente detenha, direta ou indiretamente, a maioria do capital social com direito a voto.", "Os outros dois são o fiscal e o da seguridade social."]
    ],
    "PT.interp": [
      ["E", "extrap", "Texto: “Com a nova sala de leitura, a escola passou a abrir aos sábados.” Infere-se do texto que o rendimento dos alunos melhorou após a criação da sala.", "O texto fala só do horário de abertura. A melhora do rendimento é ideia de fora."],
      ["C", "press", "Texto: “O contribuinte deixou de entregar a declaração em papel.” Do emprego da expressão “deixou de” depreende-se que antes ele a entregava em papel.", "“Deixar de” marca o pressuposto de que a ação ocorria."],
      ["E", "conq", "Texto: “Não recorreu, porquanto concordava com a decisão.” A correção gramatical e o sentido seriam mantidos caso se substituísse “porquanto” por “conquanto”.", "Porquanto indica causa. Conquanto indica concessão e inverteria a relação entre as ideias."],
      ["E", "general", "Texto: “Em geral, a digitalização reduz o tempo de atendimento.” Segundo o texto, a digitalização sempre reduz o tempo de atendimento.", "“Em geral” admite exceção, e “sempre” não."],
      ["C", "anaf", "Texto: “A auditora revisou o processo e o devolveu ao setor.” No trecho, o pronome “o”, em “o devolveu”, retoma “o processo”.", "É anáfora: o pronome recupera um termo já citado."]
    ],
    "ECO.merc": [
      ["C", "lp", "Na concorrência monopolística, a livre entrada de empresas faz o lucro econômico tender a zero no longo prazo.", "O resultado coincide com o da concorrência perfeita, mas o preço continua acima do custo marginal."],
      ["E", "regra", "Para maximizar o lucro, o monopolista produz a quantidade em que o preço se iguala ao custo marginal.", "Ele iguala a receita marginal ao custo marginal, e o preço fica acima dos dois."],
      ["C", "morto", "Em um mercado com demanda P = 60 − Q e custo marginal constante de 20, o peso morto causado pelo monopólio é de 200.", "Concorrência: Q = 40 e P = 20. Monopólio: 60 − 2Q = 20, então Q = 20 e P = 40. Peso morto: 20 × 20 ÷ 2 = 200."],
      ["E", "bert", "No modelo de Bertrand com produtos homogêneos e custos marginais iguais, as empresas obtêm lucro econômico positivo.", "A guerra de preços leva o preço ao custo marginal, com lucro econômico zero."],
      ["C", "disc", "A cobrança de ingresso com desconto para estudantes é exemplo de discriminação de preços de terceiro grau.", "Os consumidores são separados em grupos identificáveis, com disposição a pagar diferente."]
    ],
    "CPU.rec": [
      ["E", "juros", "Os juros recebidos por empréstimo concedido por ente público classificam-se como receita de capital, assim como a amortização do principal.", "Só a amortização é de capital. Os juros são receita corrente."],
      ["C", "credito", "A receita de operação de crédito destinada a investimento é orçamentária, de capital e não efetiva.", "Não aumenta o patrimônio líquido, porque a entrada de caixa vem com uma dívida igual."],
      ["E", "etapas", "Na execução da receita pública, a etapa do recolhimento antecede a da arrecadação.", "Primeiro o contribuinte paga ao agente arrecadador. Depois o agente transfere ao tesouro."],
      ["C", "extra", "O depósito em caução efetuado por licitante é ingresso extraorçamentário, pois o ente é mero depositário do valor.", "Como será devolvido, o valor cria um passivo e não financia despesa."],
      ["E", "super", "O superávit do orçamento corrente constitui item da receita orçamentária de capital.", "A Lei 4.320/1964 o classifica como receita de capital, mas diz expressamente que não constitui item da receita orçamentária."]
    ],
    "MAT.tab": [
      ["C", "cond", "Se P for uma proposição falsa, a proposição P → Q será verdadeira, qualquer que seja o valor lógico de Q.", "A condicional só é falsa com antecedente verdadeiro e consequente falso."],
      ["E", "linhas", "A tabela-verdade da proposição (P ∨ Q) → (R ∧ P) tem 16 linhas.", "São três proposições simples distintas, P, Q e R: 2³ = 8 linhas. P repetida conta uma vez."],
      ["E", "prop", "A frase “Estude legislação tributária todos os dias” é uma proposição lógica.", "É uma ordem. Não pode ser julgada verdadeira nem falsa."],
      ["C", "taut", "A proposição (P ∧ Q) → P é uma tautologia.", "Para ser falsa, P ∧ Q teria de ser verdadeira e P falsa, o que é impossível."],
      ["E", "sufic", "Na proposição “Se Ana é auditora, então Ana é servidora”, ser servidora é condição suficiente para ser auditora.", "Ser servidora é condição necessária. A suficiente é ser auditora."]
    ],
    "CEP.crime": [
      ["E", "dolocul", "Age com culpa consciente o agente que prevê o resultado lesivo e, indiferente à sua ocorrência, prossegue na conduta.", "A indiferença indica aceitação do resultado: dolo eventual."],
      ["C", "desist", "Aquele que, durante a execução do crime, desiste voluntariamente de prosseguir responde apenas pelos atos já praticados.", "É a regra do art. 15 do Código Penal. Se a desistência for forçada por terceiro, há tentativa."],
      ["E", "poster", "A reparação integral do dano antes do recebimento da denúncia reduz a pena no crime de roubo praticado com grave ameaça.", "O arrependimento posterior exige crime sem violência ou grave ameaça à pessoa."],
      ["C", "proib", "O erro inevitável sobre a ilicitude do fato isenta o agente de pena.", "Sem possibilidade de conhecer a ilicitude, falta culpabilidade. Se o erro for evitável, a pena é reduzida."],
      ["E", "tipo", "O erro sobre elemento constitutivo do tipo legal exclui a culpabilidade, mas não o dolo.", "É o contrário do que diz o art. 20 do Código Penal: exclui o dolo e admite punição por culpa, se prevista."]
    ],
    "TI.office": [
      ["C", "mista", "No Excel, se a célula B2 contiver a fórmula =$A2*B$1 e for copiada para C3, a fórmula resultante será =$A3*C$1.", "Uma linha para baixo muda A2 para A3. Uma coluna à direita muda B$1 para C$1."],
      ["E", "dois", "No Excel, as fórmulas =SOMA(B1:B4) e =SOMA(B1;B4) produzem necessariamente o mesmo resultado.", "A primeira soma quatro células e a segunda, só duas."],
      ["E", "atalho", "No Microsoft Word em português e no LibreOffice Writer, o atalho Ctrl+B aplica negrito ao texto selecionado.", "No Word em português, Ctrl+B salva o documento."],
      ["C", "estilo", "No Word, a aplicação de estilos de título ao texto permite gerar sumário automático.", "O sumário lê os níveis de título. Depois de mudar o texto, basta atualizar o campo."],
      ["C", "contse", "Se o intervalo A1:A5 contiver os valores 3, 7, 9, 12 e 15, a fórmula =CONT.SE(A1:A5;\">8\") retornará 3.", "Atendem ao critério 9, 12 e 15. A função conta células e não soma valores."]
    ],
    "DA.improb": [
      ["E", "dolo", "A conduta culposa do agente público que cause prejuízo ao erário configura ato de improbidade administrativa.", "Era possível antes da Lei 14.230/2021. Hoje o dolo é exigido nas três espécies."],
      ["E", "polit", "A prática de ato que atente contra os princípios da administração pública sujeita o agente à suspensão dos direitos políticos por até quatro anos.", "Quatro anos é o limite da proibição de contratar. Não há suspensão de direitos políticos no art. 11."],
      ["C", "legit", "A pessoa jurídica lesada tem legitimidade para propor ação de improbidade administrativa, concorrentemente com o Ministério Público.", "O STF afastou a exclusividade do Ministério Público prevista na reforma de 2021."],
      ["E", "penal", "A absolvição criminal por insuficiência de provas impede o prosseguimento da ação de improbidade pelos mesmos fatos.", "Só vinculam a negativa do fato ou da autoria."],
      ["C", "taxat", "O rol de condutas que configuram improbidade por violação aos princípios da administração pública é taxativo.", "O STF validou essa opção da Lei 14.230/2021."]
    ],
    "AP.evol": [
      ["E", "public", "No Plano Diretor da Reforma do Aparelho do Estado, denomina-se publicização a venda de empresas estatais à iniciativa privada.", "A venda é privatização. Publicização é a transferência de serviços não exclusivos a entidades públicas não estatais."],
      ["C", "geren", "A administração pública gerencial conserva elementos da burocrática, como o mérito, e desloca o foco do controle para os resultados.", "O próprio Plano Diretor de 1995 diz apoiar-se na burocracia, flexibilizando alguns princípios."],
      ["E", "dasp", "A criação do DASP, em 1938, marcou o início da administração gerencial no Brasil.", "O DASP foi o motor da reforma burocrática."],
      ["C", "dl200", "O Decreto-Lei n.º 200/1967 promoveu a descentralização administrativa por meio da expansão da administração indireta.", "Por isso é apontado como a primeira experiência de administração gerencial no país."],
      ["E", "setores", "A fiscalização tributária integra, no Plano Diretor de 1995, o setor de serviços não exclusivos do Estado.", "Só o Estado pode fiscalizar e tributar: é atividade exclusiva."]
    ]
  };
  Object.keys(L).forEach(function (a) {
    L[a].forEach(function (q, i) {
      var p = S.C[a].pontos.filter(function (x) { return x[0] === q[1]; })[0];
      S.QUESTOES.push({ id: "aut1/" + a + "/" + (i + 1), a: a, ponto: q[1], autoral: true, fonte: "Item autoral, no estilo Cebraspe (não é de prova)", enun: q[2], gab: q[0], com: q[3] + "</p><p><b>" + p[1] + "</b> " + p[2], ex: p[3] });
    });
  });
})();
