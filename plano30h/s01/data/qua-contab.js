SEFAZ.add({
  id: "s01-qua-contab",
  arquivo: "s01/qua-contabilidade.html",
  dia: "Quarta · 23/12",
  duracao: "2h",
  disciplina: "Contabilidade Geral",
  titulo: "Patrimônio: ativo, passivo, PL, situações patrimoniais e capitais",
  estrategia: "Contabilidade Geral e Avançada para SEFAZ-DF → capítulo 2 (Patrimônio: componentes patrimoniais, ativo, passivo e patrimônio líquido), incluindo as Questões Comentadas Cebraspe do item 2.2.",
  roteiro: [
    "45 min · Teoria no Estratégia (capítulo 2).",
    "5 min · Monte de cabeça um balanço simples com 5 contas e confira a equação A = P + PL.",
    "60 min · Resolva os 30 itens desta página (há itens de cálculo: use papel).",
    "10 min · Caderno de erros e <b>Concluí este bloco</b>."
  ],
  resumo:
    "<h3>Componentes</h3><table><tr><th>Grupo</th><th>Conteúdo</th><th>Exemplos</th></tr>" +
    "<tr><td><b>Bens</b></td><td>Coisas capazes de satisfazer necessidades, avaliáveis em dinheiro</td><td>Caixa, estoques, veículos, imóveis, marcas e softwares (intangíveis)</td></tr>" +
    "<tr><td><b>Direitos</b></td><td>Valores a receber de terceiros</td><td>Clientes (duplicatas a receber), adiantamentos a fornecedores, impostos a recuperar</td></tr>" +
    "<tr><td><b>Obrigações</b></td><td>Valores devidos a terceiros</td><td>Fornecedores, salários a pagar, empréstimos, impostos a recolher</td></tr></table>" +
    "<p class='lei'><b>Ativo</b> = bens + direitos (aplicações de recursos). <b>Passivo exigível</b> = obrigações com terceiros. <b>Patrimônio Líquido</b> = Ativo − Passivo. <b>Equação fundamental:</b> A = P + PL.</p>" +
    "<h3>Situações patrimoniais</h3><table><tr><th>Situação</th><th>Relação</th><th>Nome</th></tr>" +
    "<tr><td>A &gt; P</td><td>PL positivo</td><td>Situação líquida positiva (superavitária)</td></tr>" +
    "<tr><td>A = P</td><td>PL nulo</td><td>Situação líquida nula</td></tr>" +
    "<tr><td>A &lt; P</td><td>PL negativo</td><td><b>Passivo a descoberto</b> (situação líquida negativa)</td></tr>" +
    "<tr><td>P = 0</td><td>A = PL</td><td>Inexistência de capital de terceiros</td></tr></table>" +
    "<h3>Origens e aplicações</h3><ul><li>Lado direito (Passivo + PL) = <b>origens</b> de recursos: de terceiros (passivo) e próprias (PL).</li><li>Lado esquerdo (Ativo) = <b>aplicações</b> de recursos.</li><li>Total das origens = total das aplicações, sempre.</li></ul>" +
    "<h3>Capitais (nomenclatura clássica)</h3><table><tr><th>Termo</th><th>Igual a</th></tr>" +
    "<tr><td>Capital próprio</td><td>PL</td></tr><tr><td>Capital de terceiros</td><td>Passivo exigível</td></tr>" +
    "<tr><td>Capital total à disposição</td><td>Ativo (= capital próprio + de terceiros)</td></tr>" +
    "<tr><td>Capital social subscrito</td><td>Valor que os sócios se comprometeram a integralizar</td></tr>" +
    "<tr><td>Capital a realizar (a integralizar)</td><td>Parte subscrita ainda não paga (conta redutora do PL)</td></tr>" +
    "<tr><td>Capital realizado (integralizado)</td><td>Subscrito − a realizar</td></tr></table>" +
    "<p class='dica'>Pegadinhas: (1) dinheiro em caixa é <b>bem</b>, não direito; (2) adiantamento <b>a</b> fornecedor é direito (ativo), adiantamento <b>de</b> cliente é obrigação (passivo); (3) passivo a descoberto não significa que a empresa encerrou atividades.</p>",
  questoes: [
    ["C", "O ativo é formado pelos bens e direitos da entidade.", "Ativo = bens + direitos."],
    ["E", "O saldo da conta Caixa representa um direito da entidade, pois corresponde a valores que ela pode exigir.", "Dinheiro em caixa é bem (numerário)."],
    ["C", "Duplicatas a receber de clientes constituem direito da entidade e integram o ativo.", "Correto."],
    ["E", "Adiantamentos recebidos de clientes por mercadorias ainda não entregues representam direitos da entidade.", "São obrigações (passivo): a entidade deve entregar a mercadoria ou devolver o dinheiro."],
    ["C", "Adiantamentos concedidos a fornecedores representam direitos da entidade adquirente.", "Ela tem direito de receber o bem ou o dinheiro."],
    ["C", "A equação fundamental do patrimônio estabelece que o ativo é igual à soma do passivo exigível com o patrimônio líquido.", "A = P + PL."],
    ["C", "Uma empresa com ativo de R$ 500.000 e passivo exigível de R$ 320.000 possui patrimônio líquido de R$ 180.000.", "PL = 500.000 − 320.000 = 180.000."],
    ["E", "Uma empresa com bens de R$ 200.000, direitos de R$ 100.000 e obrigações de R$ 350.000 apresenta situação líquida positiva.", "A = 300.000; P = 350.000; PL = −50.000: passivo a descoberto."],
    ["C", "Quando o passivo exigível supera o ativo, diz-se que há passivo a descoberto.", "PL negativo."],
    ["E", "A situação de passivo a descoberto implica, necessariamente, a extinção da empresa.", "Indica desequilíbrio, mas a empresa pode continuar operando."],
    ["C", "Se o passivo exigível for nulo, o ativo será igual ao patrimônio líquido.", "A = 0 + PL."],
    ["E", "Se o ativo for igual ao passivo exigível, a entidade apresenta situação líquida positiva.", "PL nulo: situação líquida nula."],
    ["C", "O passivo exigível e o patrimônio líquido representam as origens dos recursos aplicados no ativo.", "Origens = P + PL; aplicações = A."],
    ["E", "O ativo representa as origens dos recursos da entidade, e o passivo, as aplicações.", "Invertido."],
    ["C", "O capital de terceiros corresponde ao passivo exigível, enquanto o capital próprio corresponde ao patrimônio líquido.", "Nomenclatura clássica."],
    ["C", "O capital total à disposição da entidade corresponde ao total do ativo.", "Capital próprio + capital de terceiros = ativo."],
    ["E", "Capital social subscrito e capital realizado são expressões sinônimas.", "Realizado = subscrito − a realizar."],
    ["C", "Se o capital subscrito é de R$ 100.000 e os sócios integralizaram R$ 70.000, o capital a realizar é de R$ 30.000.", "100.000 − 70.000."],
    ["C", "O capital a realizar é apresentado como conta redutora do patrimônio líquido.", "Reduz o capital subscrito."],
    ["E", "Marcas e patentes não integram o ativo, pois não possuem existência física.", "São bens intangíveis, integram o ativo."],
    ["C", "Salários a pagar e impostos a recolher são obrigações e compõem o passivo exigível.", "Correto."],
    ["E", "Empréstimos obtidos junto a bancos são classificados como direitos, pois aumentam o caixa da entidade.", "O dinheiro recebido entra no ativo, mas a dívida é obrigação (passivo)."],
    ["C", "Uma empresa com PL de R$ 80.000 e capital de terceiros de R$ 120.000 tem ativo total de R$ 200.000.", "A = 120.000 + 80.000."],
    ["C", "Em uma empresa com ativo de R$ 90.000 e passivo exigível de R$ 100.000, o patrimônio líquido é negativo em R$ 10.000.", "PL = 90.000 − 100.000 = −10.000 (passivo a descoberto)."],
    ["C", "O patrimônio líquido também é denominado situação líquida patrimonial.", "Sinônimos usuais."],
    ["C", "Na constituição de uma empresa, a integralização do capital em dinheiro aumenta o ativo e o patrimônio líquido no mesmo valor.", "D Caixa / C Capital Social."],
    ["E", "A compra de mercadorias a prazo aumenta o patrimônio líquido da entidade.", "Aumenta ativo (estoque) e passivo (fornecedores); PL inalterado."],
    ["C", "O pagamento de uma obrigação com recursos do caixa reduz o ativo e o passivo no mesmo valor, sem alterar o patrimônio líquido.", "Fato permutativo diminutivo."],
    ["E", "O recebimento de duplicatas de clientes aumenta o total do ativo.", "Troca um direito por dinheiro: o ativo total não muda."],
    ["C", "Bens, direitos e obrigações, avaliados em moeda, compõem o patrimônio da entidade.", "Conceito de patrimônio."]
  ],
  extra: "Complete com 20 itens Cebraspe de <i>Contabilidade Geral → Patrimônio / Equação patrimonial</i> no Sistema de Questões."
});
