SEFAZ.add({
  id: "s01-sex-contab",
  arquivo: "s01/sex-contabilidade.html",
  dia: "Sexta · 25/12",
  duracao: "1h30",
  disciplina: "Contabilidade Geral",
  titulo: "Contas: débito, crédito e saldo; contas patrimoniais, de resultado e redutoras",
  estrategia: "Contabilidade Geral e Avançada para SEFAZ-DF → capítulo 3 (Contas: conceito; débito, crédito e saldo; função e estrutura; contas patrimoniais e de resultado).",
  roteiro: [
    "35 min · Teoria no Estratégia (capítulo 3).",
    "45 min · Resolva os 20 itens desta página. Use razonetes (T) no papel.",
    "10 min · Caderno de erros e <b>Concluí este bloco</b>."
  ],
  resumo:
    "<h3>Conta</h3><p>Nome técnico que identifica um componente patrimonial ou de resultado. Registra aumentos e diminuições. Representação didática: o <b>razonete</b> (T), com <b>débito à esquerda</b> e <b>crédito à direita</b>.</p>" + "<div class='ex'><b>Exemplo:</b> no razonete da conta Caixa, uma venda à vista de R$ 300 entra no lado esquerdo (débito) e o pagamento da conta de luz de R$ 100 entra no lado direito (crédito). O saldo é devedor de R$ 200.</div>" +
    "<h3>Natureza do saldo (método das partidas dobradas)</h3><table><tr><th>Grupo</th><th>Aumenta com</th><th>Diminui com</th><th>Saldo normal</th></tr>" +
    "<tr><td>Ativo</td><td>Débito</td><td>Crédito</td><td>Devedor</td></tr>" +
    "<tr><td>Passivo</td><td>Crédito</td><td>Débito</td><td>Credor</td></tr>" +
    "<tr><td>Patrimônio Líquido</td><td>Crédito</td><td>Débito</td><td>Credor</td></tr>" +
    "<tr><td>Despesas (e custos, perdas)</td><td>Débito</td><td>Crédito</td><td>Devedor</td></tr>" +
    "<tr><td>Receitas (e ganhos)</td><td>Crédito</td><td>Débito</td><td>Credor</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> <br><i>Compra de mercadoria a prazo, R$ 1.000</i>: débito em Estoques (ativo aumenta) e crédito em Fornecedores (passivo aumenta)<br><i>Aporte dos sócios, R$ 10.000</i>: débito em Caixa e crédito em Capital Social (PL aumenta)<br><i>Pagamento do aluguel, R$ 2.000</i>: débito em Despesa de Aluguel e crédito em Caixa<br><i>Serviço prestado à vista, R$ 5.000</i>: débito em Caixa e crédito em Receita de Serviços</div>" +
    "<p class='lei'><b>Partidas dobradas</b>: não há débito sem crédito correspondente de igual valor. A soma dos débitos é sempre igual à soma dos créditos.</p>" + "<div class='ex'><b>Exemplo:</b> a empresa compra uma máquina de R$ 30 mil, paga R$ 10 mil à vista e financia R$ 20 mil. Lançamento: débito em Máquinas, R$ 30.000; crédito em Caixa, R$ 10.000; crédito em Financiamentos, R$ 20.000. Débitos (30 mil) = créditos (10 + 20 mil).</div>" +
    "<h3>Contas redutoras (retificadoras)</h3><table><tr><th>Conta</th><th>Grupo que reduz</th><th>Saldo</th></tr>" +
    "<tr><td>Depreciação / amortização acumulada</td><td>Ativo imobilizado / intangível</td><td>Credor</td></tr>" +
    "<tr><td>Perdas estimadas em créditos de liquidação duvidosa (PECLD)</td><td>Ativo (clientes)</td><td>Credor</td></tr>" +
    "<tr><td>Capital a realizar</td><td>PL</td><td>Devedor</td></tr>" +
    "<tr><td>Ações em tesouraria</td><td>PL</td><td>Devedor</td></tr>" +
    "<tr><td>Prejuízos acumulados</td><td>PL</td><td>Devedor</td></tr></table>" + "<div class='ex'><b>Exemplo:</b> um veículo de R$ 80 mil com R$ 20 mil de depreciação acumulada aparece no balanço por R$ 60 mil líquidos. Clientes de R$ 50 mil com PECLD de R$ 2 mil valem R$ 48 mil. E se a companhia recompra as próprias ações por R$ 5 mil, as ações em tesouraria reduzem o PL nesse valor.</div>" +
    "<h3>Teorias</h3><ul><li><b>Patrimonialista</b> (adotada no Brasil): contas <b>patrimoniais</b> (ativo, passivo, PL) e <b>de resultado</b> (receitas e despesas).<div class='ex'><b>Exemplo:</b> Caixa, Fornecedores e Capital Social são contas patrimoniais; Receita de Vendas e Despesa de Salários são contas de resultado.</div></li><li>Contas de resultado são <b>encerradas</b> ao fim do exercício e transferidas para a apuração do resultado; as patrimoniais permanecem.<div class='ex'><b>Exemplo:</b> em 31/12, receitas de R$ 100 mil e despesas de R$ 70 mil são zeradas contra a conta de apuração do resultado, que mostra lucro de R$ 30 mil, levado ao PL. Em 1º de janeiro as receitas começam do zero, mas o Caixa continua com o saldo que tinha.</div></li></ul>" +
    "<p class='dica'>Débito e crédito não significam \"bom\" ou \"ruim\". Debitar o caixa é <b>aumentá-lo</b>. Pegadinha clássica: \"o débito em conta de ativo reduz seu saldo\" está errado.</p>" + "<div class='ex'><b>Exemplo:</b> ao receber R$ 1.000 de um cliente, debita-se Caixa (que aumenta) e credita-se Clientes (que diminui). O débito aumentou o caixa, e o crédito reduziu um direito da empresa.</div>",
  questoes: [
    ["C", "Pelo método das partidas dobradas, a todo débito corresponde um crédito de igual valor.", "Princípio do método."],
    ["C", "As contas do ativo aumentam por débito e diminuem por crédito.", "Natureza devedora."],
    ["E", "As contas do passivo exigível têm natureza devedora, aumentando por débito.", "Passivo é credor: aumenta por crédito."],
    ["C", "As contas do patrimônio líquido, em regra, possuem saldo credor.", "Exceções: redutoras (capital a realizar, ações em tesouraria, prejuízos acumulados)."],
    ["C", "As contas de despesa têm natureza devedora, e as de receita, natureza credora.", "Correto."],
    ["E", "O lançamento a débito da conta Caixa reduz o saldo disponível da entidade.", "Débito no ativo aumenta o saldo."],
    ["C", "No pagamento de fornecedor com dinheiro, debita-se Fornecedores e credita-se Caixa.", "Reduz passivo (débito) e reduz ativo (crédito)."],
    ["E", "Na compra de mercadorias à vista, debita-se Caixa e credita-se Mercadorias.", "Invertido: D Mercadorias (aumenta estoque) / C Caixa (sai dinheiro)."],
    ["C", "Na venda de serviços a prazo, debita-se Clientes e credita-se Receita de Serviços.", "Aumenta direito (débito) e receita (crédito)."],
    ["C", "A depreciação acumulada é conta retificadora do ativo, com saldo credor.", "Reduz o imobilizado."],
    ["E", "A conta Ações em Tesouraria tem saldo credor e aumenta o patrimônio líquido.", "Tem saldo devedor e reduz o PL."],
    ["C", "A conta Capital a Realizar tem saldo devedor e é redutora do patrimônio líquido.", "Correto."],
    ["C", "As perdas estimadas em créditos de liquidação duvidosa são apresentadas como redução da conta Clientes no ativo.", "Conta retificadora de saldo credor."],
    ["E", "As contas de resultado permanecem com saldo de um exercício para o outro, assim como as contas patrimoniais.", "As de resultado são encerradas no fim do exercício."],
    ["C", "Pela teoria patrimonialista, as contas dividem-se em patrimoniais e de resultado.", "Teoria adotada no Brasil."],
    ["C", "Uma conta de ativo com débitos de R$ 15.000 e créditos de R$ 9.000 apresenta saldo devedor de R$ 6.000.", "15.000 − 9.000 = 6.000 devedor."],
    ["E", "Se uma conta de passivo recebe créditos de R$ 4.000 e débitos de R$ 10.000, seu saldo é credor de R$ 6.000.", "Débitos > créditos: saldo devedor de R$ 6.000, o que é anormal para passivo."],
    ["C", "No pagamento de despesa de aluguel à vista, debita-se Despesa de Aluguel e credita-se Caixa.", "Correto."],
    ["E", "Na integralização de capital em dinheiro, debita-se Capital Social e credita-se Caixa.", "Invertido: D Caixa / C Capital Social."],
    ["C", "Na obtenção de empréstimo bancário, debita-se Caixa ou Bancos e credita-se Empréstimos a Pagar.", "Aumenta ativo e passivo."]
  ],
  extra: "Complete com 15 itens Cebraspe de <i>Contabilidade Geral → Contas e lançamentos</i> no Sistema de Questões."
});
