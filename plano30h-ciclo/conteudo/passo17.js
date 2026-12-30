/* Explicação passo a passo dos pontos de Contabilidade Pública. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("CPU.conc", `
@obj|Objeto e objetivo da contabilidade pública
| Pergunta | Resposta |
| O que estuda? | O patrimônio **público** |
| Para quê? | Prestar contas, responsabilizar e decidir |
Na empresa, o leitor quer saber do lucro. No governo, quer saber se o dinheiro virou serviço.
ex: O cidadão vê que a escola do bairro custou R$ 900 por aluno e a vizinha, R$ 1.300. Pode cobrar explicação: isso é prestação de contas.
! Dizer que o objeto é o **orçamento**. Ele é uma parte do que se registra; o objeto é o patrimônio.
= Estuda o que é do povo para prestar contas ao povo.
@camp|Quem é obrigado a seguir as normas do setor público
| Entidade | Segue? |
| Entes, Poderes, Tribunais de Contas, Ministério Público, Defensoria | Sim |
| Autarquias, fundações públicas, fundos, consórcios públicos | Sim |
| Estatal **dependente** | As duas: a pública e a comercial |
| Estatal **independente** | Só a comercial, obrigatoriamente |
ex: Empresa que vive do dinheiro do Tesouro entra na soma das contas públicas. A que se sustenta vendendo serviço faz contas como qualquer empresa.
! "Toda empresa pública segue obrigatoriamente a contabilidade pública."
= Vive do Tesouro, segue o Tesouro.
@usu|Usuários primários
1. Quem **usa** os serviços.
2. Quem **fornece** os recursos (contribuinte, credor).
3. Quem os **representa** (Legislativo).
| Usuário | Tipo |
| Cidadão, contribuinte, deputado | Primário |
| Imprensa, agência de risco, banco | Não primário |
ex: O relatório é escrito para o morador e o vereador. O jornalista também lê, mas não é para ele que se decide o que publicar.
! Dizer que o principal usuário é o **investidor**, como nas empresas.
= Usa, paga ou representa.
@car|Seis características no mesmo nível
| Setor | Como divide |
| Empresas | 2 fundamentais + 4 de melhoria |
| Público | **6, sem hierarquia** |
As seis: relevância, representação fidedigna, compreensibilidade, tempestividade, comparabilidade, verificabilidade.
Três **restrições** limitam a informação: materialidade, custo-benefício e equilíbrio entre elas.
ex: Balanço perfeito publicado três anos depois não serve. No setor público, chegar a tempo pesa tanto quanto estar certo.
! Levar a divisão das empresas para a prova de contabilidade pública.
= Público: seis iguais.
@orc|Regime orçamentário
| Lado | Conta no ano em que |
| Receita | É **arrecadada** |
| Despesa | É **empenhada** |
1. IPTU de 2026 pago em 2027: receita de 2027.
2. Obra empenhada em 2026 e paga em 2027: despesa de 2026.
Por quê: é prudente. Só conta o que entrou e já conta o que se comprometeu.
ex: Na sua planilha: o salário só entra quando cai, mas a compra parcelada já é compromisso no dia em que você assina.
Por juntar dois critérios, chama-se **misto**.
! Dizer que a despesa pertence ao ano do **pagamento** ou da liquidação.
= Entrou e prometi.
§ Lei 4.320/1964, art. 35.
@pat|Regime patrimonial: competência
No patrimônio, vale a data do **fato**, não do dinheiro nem do empenho.
| Fato | Patrimônio | Orçamento |
| IPTU lançado em janeiro, pago em março | Janeiro | Março |
| Férias do servidor | Um pedaço por mês | Quando empenhar |
| Depreciação | Todo ano | Nunca |
ex: Lançado o IPTU de 100, o governo já tem um direito de 100: ficou mais rico em janeiro.
! "A contabilidade pública usa só o regime misto." Ela usa os dois, cada um em sua natureza.
= Patrimônio olha o fato.
@ati|Ativo no setor público
**Recurso controlado no presente, por evento passado, com potencial de serviços ou de benefício econômico.**
| Bem | Gera dinheiro? | É ativo? |
| Prédio alugado | Sim | Sim |
| Parque construído | Não | Sim, presta serviço |
| Praia | Não | Não registrada: é natural, sem gasto público |
ex: Uma ponte não cobra pedágio, mas leva gente ao trabalho: tem potencial de serviço.
! Exigir retorno financeiro. A diferença para a empresa está no **potencial de serviços**.
= Serve ao povo, é ativo.
@nor|Quem edita cada norma
| Norma | Quem |
| Lei 4.320 e LRF | Congresso |
| MCASP e PCASP | Secretaria do Tesouro Nacional |
| NBC TSP | Conselho Federal de Contabilidade |
| IPSAS | Organismo internacional, base das NBC TSP |
ex: A lei manda; o Conselho traduz a norma mundial; o Tesouro escreve o manual que o servidor usa no dia a dia.
Pela Lei 4.320 são quatro demonstrações: orçamentário, financeiro, patrimonial e variações patrimoniais. Fluxos de caixa e mutações do patrimônio líquido vieram depois.
! Dizer que o MCASP é do Conselho Federal.
= Tesouro faz o manual, Conselho faz a norma.
`);
  P("CPU.rec", `
@extra|Caução: ingresso extraorçamentário
1. Empresa deposita R$ 50 mil de garantia.
2. Caixa do governo: +50.
3. Dívida com a empresa: +50.
4. Fim do contrato: devolve.
| Pergunta | Caução | IPVA |
| Vai devolver? | Sim | Não |
| Orçamentária? | Não | Sim |
ex: Guardar o dinheiro da vaquinha não o torna seu.
Se a empresa descumpre o contrato e **perde** a caução, aí ela vira receita orçamentária.
! Classificar pela entrada em caixa. Todo ingresso entra em caixa.
= Vai devolver: extra.
@credito|Empréstimo é receita, mas não enriquece
| Pergunta | Empréstimo longo |
| Orçamentária? | Sim |
| Categoria | Capital |
| Efetiva? | Não |
1. Toma 100 para o metrô: caixa +100.
2. Dívida +100.
3. Patrimônio líquido: igual.
ex: Você fez um financiamento: tem dinheiro para gastar, então entra no orçamento da casa, mas não ficou mais rico.
! Responder "não é receita porque terá de devolver". A devolução ao banco é outra coisa: o dinheiro **pertence** ao ente e financia gasto.
= Orçamentária de capital, não efetiva.
@aro|ARO é só adiantamento
| Ponto | Empréstimo comum | ARO |
| Aumenta o que pode gastar? | Sim | Não |
| Orçamento | Orçamentária | Extraorçamentária |
1. ICMS de abril já está previsto: 100.
2. Em março, toma 40 para pagar a folha.
3. Em abril, paga os 40 com o ICMS.
ex: Pedir ao patrão metade do salário no dia 15: o salário do mês não aumentou.
O **principal** é extraorçamentário; os **juros** pagos são despesa orçamentária.
! Dizer que os juros da ARO também ficam fora do orçamento.
= Adianta, não acrescenta.
@juros|Principal é capital, juros são correntes
O ente emprestou 100 e recebe 108:
1. 100: devolução do principal, receita de **capital**.
2. 8: remuneração, receita **corrente**.
| Parte | Categoria | Efetiva? |
| Principal | Capital | Não |
| Juros | Corrente | Sim |
ex: Dos R$ 108, só 8 são ganho. Os outros 100 já eram seus.
! Usar a categoria do contrato para tudo.
= Volta do meu: capital. Ganho novo: corrente.
@efetiva|Receita efetiva
A que aumenta o patrimônio líquido.
| Receita | Troca por algo? | Efetiva |
| Imposto | Não | Sim |
| Aluguel | Não | Sim |
| Venda de terreno pelo valor contábil | Terreno sai | Não |
| Empréstimo | Dívida nasce | Não |
| Convênio para construir escola | Não | Sim |
ex: Ganhou na rifa: efetiva. Vendeu o celular pelo que valia: não efetiva.
! "Toda receita de capital é não efetiva." A **transferência** de capital recebida é efetiva.
= Ficou mais rico?
@etapas|PLAR: as quatro etapas
| Etapa | Quem age | Exemplo do IPVA |
| Previsão | Governo, na LOA | Estima 1 bilhão |
| Lançamento | Fisco | Calcula o de cada carro |
| Arrecadação | Contribuinte | Paga ao banco |
| Recolhimento | Banco | Passa à conta única |
ex: Festa paga: estima quantos vêm, manda o convite com o valor, a pessoa paga na portaria, o porteiro entrega ao tesoureiro.
Nem toda receita passa por todas: **doação** não tem lançamento.
! Trocar arrecadação e recolhimento. O contribuinte arrecada no banco; o banco **recolhe** ao Tesouro.
= Prevê, lança, arrecada, recolhe.
@super|Superávit corrente não se conta de novo
1. Correntes recebidas: 100. Gastas: 80.
2. Sobram 20 para obras.
3. A lei os chama de receita de capital.
4. Se lançasse 20 como nova receita, o total viraria 120. Mas só entraram 100.
| Afirmação | Certa? |
| É receita de capital (Lei 4.320) | Sim |
| É item de receita orçamentária | Não |
ex: Passar R$ 20 da carteira para o cofrinho não aumenta seu dinheiro.
! Aceitar "constitui item de receita orçamentária".
= Mudou de bolso, não é novo.
@tipo|O último dígito da natureza
São 8 dígitos: categoria, origem, espécie, quatro de desdobramento e **tipo**.
| Tipo | Significa |
| 1 | Principal |
| 2 | Multas e juros |
| 3 | Dívida ativa |
| 4 | Multas e juros da dívida ativa |
1. IPVA pago em dia: final 1.
2. Pago com atraso: o imposto em 1 e a multa em 2.
3. Já inscrito em dívida ativa: 3 e 4.
ex: É o mesmo IPVA com quatro etiquetas para saber **em que situação** foi pago.
! Procurar a dívida ativa no começo do código. O começo segue o tributo.
= O fim do código conta a história do pagamento.
## 2
@orig|Originária ou derivada
| Pergunta | Originária | Derivada |
| O Estado usou poder? | Não | Sim |
| Relação | Como particular | De império |
| Exemplo | Aluguel, venda | ICMS, multa |
ex: O governo vende muda de planta: você compra se quiser (originária). Cobra ICMS da muda: não há escolha (derivada).
! Classificar o empréstimo comum como derivada. O banco empresta por contrato: originária.
= Contrato é originária; lei que obriga é derivada.
@dativa|Receber dívida ativa não enriquece
1. 2025: lança IPVA de 1.000. Direito +1.000, patrimônio +1.000.
2. 2026: o dono paga. Caixa +1.000, direito −1.000.
3. Em 2026 o patrimônio não mudou.
| Ano | Patrimônio | Orçamento |
| 2025 | +1.000 | 0 |
| 2026 | 0 | Receita de 1.000 |
ex: Quando o amigo reconheceu que te deve R$ 100, você já contava com eles. No dia em que paga, troca a promessa pela nota.
É a exceção: receita **corrente** e **não efetiva**.
! "Corrente, logo efetiva."
= Já tinha o direito, só virou dinheiro.
@regime|Receita é do ano em que foi arrecadada
| IPTU de 2026 pago em | Receita orçamentária de |
| 20/12/2026 | 2026 |
| 10/01/2027 | 2027 |
| 30/12/2026, repassado pelo banco em 4/1/2027 | **2026** |
ex: O que vale é o carimbo do banco no carnê, não o dia em que o malote chegou ao Tesouro.
! Usar o ano do **lançamento** (2026) no segundo caso. Lançamento vale para o patrimônio.
! Usar o **recolhimento** no terceiro.
= Dia em que o contribuinte pagou.
@restit|Devolução de receita
| Quando a receita entrou | Como trata |
| Mesmo ano | **Dedução** da receita |
| Ano anterior, receita que não existe mais | Despesa orçamentária |
1. O dono pagou IPVA em dobro: 400 em vez de 200.
2. O DF devolve 200 no mesmo ano.
3. Receita líquida: 400 − 200 = 200.
ex: Cobrou a mais e devolveu troco: você não gastou, só corrigiu a venda.
! Tratar toda devolução como despesa. Infla receita e despesa sem necessidade.
= Devolveu no ano, abate.
`);
  P("CPU.desp", `
@quatro|As quatro classificações
Reforma de hospital:
| Classificação | Pergunta | Resposta |
| Institucional | Quem? | Secretaria de Saúde, Hospital Regional |
| Funcional | Onde? | 10 Saúde, 302 Hospitalar |
| Programática | Para quê? | Programa Saúde em Ação |
| Natureza | O quê? | 4.4.90.51, obra |
ex: Ficha de um livro na biblioteca: quem comprou, estante, projeto de leitura, tipo de obra. Quatro etiquetas no mesmo livro.
! Achar que se escolhe uma. Todas existem juntas em cada gasto.
= Quem, área, objetivo, objeto.
@codigo|Decifrando 3.3.90.30
1. **3**: despesa corrente.
2. **3**: grupo outras correntes.
3. **90**: o próprio órgão aplica.
4. **30**: material de consumo.
| Código | Compra |
| 3.3.90.30 | Papel |
| 3.3.90.39 | Limpeza por empresa |
| 4.4.90.52 | Computador |
| 4.5.90.61 | Imóvel pronto |
ex: Trocar só o começo muda tudo: de 3.3 para 4.4, o gasto passa de uso no dia a dia para bem durável.
! Ler o grupo 3 como "categoria". São duas posições diferentes com o mesmo número.
= Categoria, grupo, modalidade, elemento.
@grupos|Seis grupos em duas categorias
| 3 Corrente | 4 Capital |
| 1 Pessoal e encargos | 4 Investimentos |
| 2 Juros e encargos | 5 Inversões financeiras |
| 3 Outras correntes | 6 Amortização |
ex: Prestação da dívida de R$ 100: 30 de juros vão ao grupo 2, 70 de principal ao grupo 6.
A Lei 4.320 usa nomes mais antigos: corrente é **custeio** e **transferências correntes**; capital é investimentos, inversões e transferências de capital.
! Pagar aposentado: na lei é transferência corrente; na classificação atual, **pessoal**. Veja qual a questão pede.
= 1, 2, 3 correm; 4, 5, 6 ficam.
@inversao|Comprar pronto é inversão
| Operação | O país ganhou algo novo? | Grupo |
| Construir prédio | Sim | 4 Investimento |
| Comprar prédio em uso | Não | 5 Inversão |
| Comprar computador novo | Sim | 4 Investimento |
ex: Se todos os governos só comprassem prédios usados, o número de prédios no país seria o mesmo.
O terreno **necessário à obra** acompanha a obra: investimento.
! Pensar "é um bem durável, logo investimento".
= Trocou de dono, inverteu.
@acao|Projeto e atividade
| Pergunta | Projeto | Atividade |
| Tem data para acabar? | Sim | Não |
| Efeito | Cria, amplia, melhora | Mantém |
| Escola | Construir | Luz, professor |
ex: Comprar a geladeira é projeto; encher toda semana é atividade.
Operação especial é o terceiro tipo: não entrega produto (juros, sentença).
! Classificar uma campanha de vacinação **anual** como projeto por ter datas. Repete-se sempre: atividade.
= Acaba ou continua?
@encargos|Função 28: Encargos especiais
Reúne gastos que **não geram produto** do governo no período.
| Gasto | Função |
| Juros da dívida | 28 |
| Sentença judicial | 28 |
| Salário do médico | 10 Saúde |
| Ressarcimento | 28 |
ex: Pagar a multa de trânsito não melhora o carro nem leva ninguém a lugar nenhum.
Anda junto com a **operação especial** na classificação programática. E não pode ser combinada com subfunção de outras áreas.
! Colocar os juros de empréstimo do hospital na função Saúde.
= Pagou sem produzir: 28.
@consumo|Consumo ou permanente: basta um critério
1. Dura até dois anos?
2. É frágil?
3. É perecível?
4. Vai ser incorporado a outro bem?
5. Vai ser transformado?
Um "sim" já faz material de **consumo**.
| Item | Critério | Classe |
| Pen drive | Frágil | Consumo |
| Peça do ar-condicionado | Incorporável | Consumo |
| Mesa | Nenhum | Permanente |
ex: A tinta dura anos na parede, mas é transformada e incorporada: consumo.
! Olhar o preço. Item caro pode ser de consumo.
= Um "sim" consome.
@efetiva|Computador: gasto que não empobrece
1. Paga 3.000: caixa −3.000.
2. Recebe computador: bens +3.000.
3. Patrimônio líquido: igual. **Não efetiva**.
4. Nos anos seguintes, a depreciação reduz o patrimônio, sem passar pelo orçamento.
| Despesa | Efetiva? |
| Salário | Sim |
| Material para o almoxarifado | Não |
| Auxílio de capital a entidade | Sim |
ex: O dinheiro virou outra coisa que ainda é sua.
! Achar que o material de almoxarifado reduz o patrimônio na compra. Só quando for **usado**.
= Virou bem, não empobreceu.
@extra|Saída extraorçamentária
| Saída | Por quê |
| Devolver caução | Dinheiro era de terceiro |
| Pagar restos a pagar | Já foi despesa no ano do empenho |
| Repassar consignação ao banco | Era do servidor |
| Resgatar ARO | Era só adiantamento |
1. 2026: empenha 900 e paga 850.
2. 2027: paga os 50 que faltavam.
3. Contar os 50 como despesa de 2027 seria contar **duas vezes**.
ex: Devolver o guarda-chuva emprestado não é gasto.
! Dizer que restos a pagar são despesa orçamentária do ano do pagamento.
= Não era meu, ou já foi contado.
`);
  P("CPU.estd", `
@ord|ELP: empenho, liquidação, pagamento
Compra de 10 computadores, R$ 30 mil:
1. **Empenho**: reserva 30 mil da dotação.
2. **Liquidação**: chegaram, a nota confere: o fornecedor tem direito.
3. **Pagamento**: transfere.
| Estágio | Verbo |
| Empenho | Reservar |
| Liquidação | Conferir |
| Pagamento | Entregar o dinheiro |
ex: Restaurante: faz o pedido, confere se veio certo, paga a conta.
Antes de tudo há a **fixação**, na LOA.
! Colocar a liquidação depois do pagamento, pelo sentido comum de "liquidar a dívida".
= Reserva, confere, paga.
@emp|Empenho nunca se dispensa; a nota, sim
| Item | O que é | Dispensável? |
| Empenho | O **ato** de reservar | Nunca |
| Nota de empenho | O **papel** | Em casos previstos em lei |
ex: Casar é o ato; a certidão é o papel. A folha de pagamento dispensa a nota, mas a verba foi reservada.
O empenho não pode passar do crédito disponível. Estimou 12 mil e gastou 11: **anula** mil. Faltou: **reforça**.
! "É permitida, em casos especiais, a realização de despesa sem prévio empenho." O que se dispensa é a **nota**.
= Ato sempre, papel quase sempre.
§ Lei 4.320/1964, art. 60.
@tip|Três tipos de empenho
| Tipo | Valor | Pagamento | Exemplo |
| Ordinário | Certo | Uma vez | Mesa |
| Global | Certo | Em parcelas | Aluguel do ano |
| Estimativo | **Incerto** | Vários | Luz |
1. Sei o valor? Não: estimativo.
2. Sei. Paga de uma vez? Sim: ordinário. Não: global.
ex: Compra no mercado, prestação da TV, conta de água.
! Chamar o aluguel de estimativo por ter várias parcelas. O valor é conhecido: global.
= Incerto, estima; certo em parcelas, global.
@liq|O que a liquidação apura
1. **Origem e objeto** do que se deve pagar.
2. **Valor exato**.
3. **A quem** pagar.
| Documento | Prova |
| Contrato | O que foi combinado |
| Nota de empenho | O que foi reservado |
| Comprovante de entrega | O que foi feito |
ex: Antes de pagar o pedreiro: o que ele combinou, quanto, e a parede está de pé?
! "Liquidação é a quitação da dívida." É a **verificação do direito** do credor.
! Incluir a data do pagamento entre os itens apurados.
= O quê, quanto, a quem.
§ Lei 4.320/1964, art. 63.
@rp|Restos a pagar
Empenhado e não pago até 31/12.
| Tipo | Situação | Pode cancelar? |
| Processado | Liquidado: já entregou | Não deve |
| Não processado | Não liquidado | Pode, conforme a regra |
1. Obra entregue em 20/12 e conferida, sem pagamento: processado.
2. Obra empenhada e não feita: não processado.
ex: O encanador já consertou: não dá para "cancelar". Se ele nem veio, dá.
! Inverter: "processado" não quer dizer pago.
= Processado é conferido.
@dea|Despesas de exercícios anteriores
Dívida de ano **encerrado** paga com o orçamento **atual**.
| Hipótese | Exemplo |
| Havia crédito e saldo, não se processou na época | Fornecedor entregou, empenho foi cancelado |
| Restos a pagar com prescrição interrompida | Cancelado, mas o credor ainda tem direito |
| Compromisso reconhecido depois | Promoção de 2025 reconhecida em 2027 |
ex: Achou na gaveta a conta de luz do ano passado: paga com o salário deste ano.
! Tratar como restos a pagar. Aqui o empenho é **novo**, no elemento 92.
= Dívida velha, orçamento novo.
@sup|Quem não recebe adiantamento
| Servidor | Recebe? |
| Em **alcance** | Não |
| Responsável por **dois** adiantamentos | Não |
| Com um adiantamento aberto, no prazo | Sim |
Alcance é não ter prestado contas no prazo, ou ter tido as contas recusadas.
ex: O filho ainda não mostrou o troco das duas últimas compras: não leva a terceira nota.
Mesmo rápido, há **empenho antes** e prestação de contas depois.
! "Responsável por um adiantamento" está errado: o limite é dois.
= Deve contas ou já tem dois.
§ Lei 4.320/1964, art. 69.
@ant|Pagamento antecipado
A regra é pagar **depois** de liquidar, porque sem entrega não há direito do credor.
| Situação | Pode? |
| Regra geral | Não |
| Condição indispensável para obter o bem, ou economia relevante, com previsão e justificativa | Sim, como exceção |
1. Previsto no edital.
2. Justificado.
3. Em regra, com garantia possível.
4. Não entregou: devolve.
ex: Assinatura de revista: paga-se antes porque ninguém vende de outro modo.
! "É absolutamente vedado." Há exceção na Lei 14.133, art. 145.
= Regra: entregou, pagou.
@reg|A que ano pertence a despesa
| Empenhou | Liquidou | Pagou | Orçamento de |
| 2026 | 2026 | 2026 | 2026 |
| 2026 | 2027 | 2027 | **2026** |
| 2027 | 2027 | 2027 | 2027 |
ex: Comprou no cartão em dezembro: a compra é de dezembro, mesmo que a fatura venha em janeiro.
No **patrimônio**, o que vale é o fato gerador: o serviço prestado, por exemplo.
! Marcar o ano da liquidação ou do pagamento.
! No fim do mandato há outro freio: nos dois últimos quadrimestres, nada sem caixa.
= Despesa é do ano em que foi legalmente empenhada.
`);
  P("CPU.pcasp", `
@cls|As oito classes
| Ímpar | Par |
| 1 Ativo | 2 Passivo e PL |
| 3 Variação diminutiva (VPD) | 4 Variação aumentativa (VPA) |
| 5 Aprovação do orçamento | 6 Execução do orçamento |
| 7 Controles devedores | 8 Controles credores |
ex: Quatro gavetas duplas: o que tenho e devo; o que perdi e ganhei; o que planejei e executei; os lembretes.
! Trocar 3 e 4. Pense: o **3** (VPD) fica do lado do ativo, devedor, como a despesa na empresa.
= Tem e deve, perde e ganha, planeja e executa, lembra.
@nat|Três naturezas que não se misturam
| Natureza | Classes | Pergunta |
| Patrimonial | 1 a 4 | O que tem, deve, ganhou, perdeu? |
| Orçamentária | 5 e 6 | O orçamento andou? |
| Controle | 7 e 8 | O que pode afetar depois? |
O lançamento fecha **dentro** da mesma natureza.
1. Débito na 1 e crédito na 2: certo.
2. Débito na 5 e crédito na 6: certo.
3. Débito na 5 e crédito na 1: **errado**.
ex: Três cadernos. Cada fato pode ser anotado nos três, mas cada caderno fecha sozinho.
! Achar que um fato só aparece em um deles.
= Cada caderno fecha em si.
@par|Ímpar devedora, par credora
| Classe | Saldo |
| 1, 3, 5, 7 | Devedor |
| 2, 4, 6, 8 | Credor |
1. Arrecadou imposto: debita caixa (1) e credita VPA (4).
2. Salário: debita VPD (3) e credita obrigação a pagar (2).
ex: Portas ímpares à esquerda da rua, pares à direita: débito é o lado esquerdo.
Exceções são as **retificadoras**: depreciação acumulada está na classe 1 com saldo credor.
! Dizer que a classe 5 é credora por tratar de aprovação de receita.
= Ímpar esquerda, par direita.
@niv|O 5º nível evita contar duas vezes
A conta tem 7 níveis: classe, grupo, subgrupo, título, subtítulo, item, subitem. O **5º** (subtítulo) diz com quem é a operação.
| Dígito | Com quem |
| 1 | Fora: consolidação |
| 2 | **Dentro** do mesmo ente (intra) |
| 3, 4, 5 | Outro ente: União, estado, município (inter) |
1. Autarquia do DF deve 100 à Secretaria.
2. As duas marcam o dígito 2.
3. Na soma do DF, os 100 são eliminados.
ex: O irmão deve R$ 10 à irmã: para a família, ninguém deve nada.
! Procurar isso no 3º nível.
= Quinto nível: com quem.
@emp|Empenhar não muda o patrimônio
Empenho é reserva. O fornecedor ainda não entregou, então o governo não deve.
| Natureza | O que muda ao empenhar 20 |
| Orçamentária | Crédito disponível −20, empenhado +20 |
| Controle | Dinheiro comprometido |
| Patrimonial | **Nada**, em regra |
ex: Reservar mesa no restaurante não gera conta a pagar.
Exceção: quando o fato gerador já aconteceu **antes**, o passivo já existia, e o empenho só o acompanha.
! "O empenho gera passivo para o ente." No patrimônio, só o fato gerador gera.
= Reservou, não deve ainda.
@arr|Um fato, três registros
Arrecadou 30 de imposto não lançado antes:
| Natureza | Registro |
| Orçamentária | Receita a realizar vira receita realizada |
| Patrimonial | Caixa +30 e VPA +30 |
| Controle | Disponibilidade por destinação +30 |
Se o imposto **já tinha sido lançado**, no patrimônio troca-se crédito a receber por caixa, sem nova VPA.
ex: Chegou o salário: você risca a previsão, soma na conta e anota "R$ 300 são do aluguel".
! Lançar VPA duas vezes: no lançamento e na arrecadação.
= Orçamento, patrimônio e destino.
@fp|Atributo F ou P
| Atributo | Significa | Exemplo |
| F (financeiro) | Não depende de autorização no orçamento | Caixa, restos a pagar |
| P (permanente) | Depende | Prédio, dívida longa |
1. Some os ativos F: 100.
2. Tire os passivos F: 70.
3. Superávit financeiro: **30**, fonte de crédito adicional.
ex: Dinheiro livre na mão é o da carteira menos as contas já assumidas. A casa não entra.
! Confundir com circulante e não circulante. Uma dívida que vence mês que vem, mas ainda depende de empenho, é P.
= F entra na conta do dinheiro livre.
@liq|"Em liquidação": entregou, falta conferir
| Fase | Fornecedor entregou? | Conferido? |
| A liquidar | Não | Não |
| **Em liquidação** | Sim | Não |
| Liquidado a pagar | Sim | Sim |
1. Computador chega hoje: já existe passivo no patrimônio.
2. A conferência é na semana que vem.
3. Sem essa fase, o superávit financeiro descontaria duas vezes: o empenho a liquidar **e** o passivo.
ex: A encomenda está na portaria, mas você ainda não abriu a caixa.
! Dizer que é sinônimo de liquidado.
= Chegou, mas não conferi.
@reg|Dois regimes convivendo
| IPTU de 100 | Janeiro (lançou) | Março (pagou) |
| Patrimônio | Crédito +100, VPA +100 | Troca crédito por caixa |
| Orçamento | Nada | Receita de 100 |
ex: Dois relógios na parede com fusos diferentes. Nenhum está errado.
Quem faz a consolidação nacional e edita PCASP e MCASP é a Secretaria do Tesouro Nacional.
! Dizer que o PCASP acabou com o regime da Lei 4.320. Ele separou os dois em naturezas distintas.
= Fato no patrimônio, dinheiro e empenho no orçamento.
`);
  P("CPU.supr", `
@def|Suprimento de fundos
Dinheiro entregue a um **servidor**, com empenho antes, para gasto que **não pode esperar** o processo normal.
1. Empenha 1.000.
2. Entrega ao servidor.
3. Ele gasta na viagem.
4. Presta contas e devolve a sobra.
| É | Não é |
| Exceção | Jeito de fugir da licitação |
| Com empenho prévio | Dinheiro sem controle |
ex: A equipe está na estrada e o pneu estoura às 22h. Não há como abrir licitação.
! "Dispensa empenho, por ser urgente."
= Rápido, mas com empenho e prova.
@casos|Os três casos federais
| Caso | Exemplo |
| Despesa eventual de **pronto pagamento**, inclusive em viagem | Pneu |
| Despesa **sigilosa** | Operação policial |
| **Pequeno vulto** | Chave, carimbo |
ex: Urgente, secreto ou miúdo. Fora disso, processo normal.
Pegue a palavra que denuncia: "aquisição de computadores para a secretaria" não é nenhum dos três.
! Usar para despesa previsível e repetida, como o papel do mês.
! No DF há regulamento próprio; os prazos podem ser outros.
= Pronto, secreto, pequeno.
§ Decreto 93.872/1986, art. 45.
@nao|Quem não pode receber
| Quem | Motivo |
| Já responde por **dois** suprimentos | Acúmulo |
| Está em **alcance** | Deve contas |
| Guarda o material a comprar, salvo se não houver outro | Conferiria a si mesmo |
| Não prestou contas no prazo | Mesma lógica |
ex: O almoxarife compraria, receberia e guardaria: ninguém veria se faltou.
! "Servidor em alcance é o que responde a processo disciplinar." Alcance é **dever contas**.
= Dois, devendo ou guardando.
@reg|A entrega não é ainda perda de patrimônio
1. Entrega 1.000: despesa orçamentária de 1.000 (empenho, liquidação, pagamento).
2. Patrimônio: caixa −1.000, **direito** contra o servidor +1.000. Igual.
3. Prestou contas: gastou 800.
4. VPD de **800**. Devolveu 200 ao caixa.
| Momento | Orçamento | Patrimônio |
| Entrega | −1.000 | 0 |
| Prestação de contas | 0 | −800 |
ex: Deu R$ 100 ao filho para o mercado: enquanto ele não volta, os 100 são dele prestar contas, não gasto.
! Registrar a VPD na entrega.
= Entrega é troca; prova do gasto é perda.
@dev|Devolução da sobra
| Devolveu | Tratamento |
| No **mesmo** exercício | Anula a despesa, volta à dotação |
| No exercício **seguinte** | Receita orçamentária |
1. Sobraram 200.
2. Devolvidos em 20/12: a dotação recupera 200 e dá para gastar de novo.
3. Devolvidos em 10/1: o orçamento anterior já fechou, então vira receita nova.
ex: Troco devolvido antes de fechar o caixa corrige a venda; no dia seguinte, é entrada nova.
! Tratar sempre como receita.
= Ano aberto, anula; ano fechado, receita.
@dea|DEA: despesa de ano encerrado
É gasto que **pertence ao passado** e só agora será pago, com a dotação de **hoje**.
| Ponto | DEA |
| Empenho | Novo |
| Elemento | 92 |
| Orçamento | Atual |
| Patrimônio | Pode ajustar o PL, se foi erro antigo |
ex: Servidor promovido em 2025, com reconhecimento em 2027. O dinheiro sai da dotação de 2027.
! Lançar no resultado patrimonial de 2027 como se fosse gasto do ano. Se é erro do passado, ajusta o patrimônio líquido.
= O fato é velho, a verba é nova.
@hip|As três portas da DEA
1. Havia **crédito e saldo** no ano, mas a despesa **não foi processada** na época.
2. Restos a pagar com **prescrição interrompida**.
3. **Compromisso reconhecido** depois do encerramento.
| Caso | Porta |
| Empenho cancelado e o fornecedor tinha entregue | 1 |
| Resto a pagar cancelado, credor cobra no prazo | 2 |
| Direito do servidor reconhecido depois | 3 |
ex: Entregou e não processaram; cancelaram e ele cobrou; reconheceram tarde.
! Incluir conta deste ano que atrasou. Ano ainda aberto não é DEA.
= Não processou, interrompeu, reconheceu.
§ Lei 4.320/1964, art. 37.
@rp|DEA e restos a pagar lado a lado
| Ponto | Restos a pagar | DEA |
| Empenho | Do ano de origem | Novo |
| Orçamento | Do ano passado | Do atual |
| Pagamento | Extraorçamentário | Orçamentário |
| Elemento | O original | 92 |
A pergunta que decide: **foi empenhado naquele ano e o empenho continua valendo?** Sim: restos a pagar. Não: DEA.
ex: Conta de dezembro que já estava no envelope separado (restos) e conta de dezembro que você nem sabia que existia (DEA).
! "Os dois são pagos com o orçamento do ano em curso."
= Tem empenho velho? Restos. Não tem? DEA.
`);
  P("CPU.dvp", `
@def|O que a DVP responde
**O patrimônio público cresceu ou encolheu, e por quê?**
1. Aumentos (VPA): 500.
2. Diminuições (VPD): 460.
3. Resultado patrimonial: 500 − 460 = **40**.
| Empresa | Setor público |
| DRE | DVP |
| Receita e despesa | VPA e VPD |
| Lucro | Superávit patrimonial |
ex: Ganhou salário e presente (VPA), gastou comida e o carro desvalorizou (VPD). Sobrou patrimônio maior.
! Confundir com o balanço **orçamentário**, que compara previsto e realizado.
= Ganhou menos perdeu.
@comp|A DVP segue a competência
| Fato | Mês da DVP | Mês do caixa |
| IPTU lançado em janeiro, pago em junho | Janeiro | Junho |
| Salário de dezembro, pago em janeiro | Dezembro | Janeiro |
| Material usado em maio, comprado em março | Maio | Março |
ex: O trabalho do servidor em dezembro já criou a dívida, mesmo antes do depósito.
! Usar arrecadação e empenho. Esses são do orçamento.
= Quando aconteceu, não quando pagou.
@quali|Quantitativa muda o tamanho; qualitativa, a forma
Pergunta: **ficou mais rico ou mais pobre?**
| Fato | Resposta | Tipo |
| Lançar imposto | Mais rico | Quantitativa |
| Receber imposto já lançado | Igual | Qualitativa |
| Tomar empréstimo | Igual | Qualitativa |
| Comprar computador | Igual | Qualitativa |
| Depreciar | Mais pobre | Quantitativa |
| Pagar salário já registrado | Igual | Qualitativa |
ex: Trocar uma nota de 100 por duas de 50 é qualitativa. Perder uma delas é quantitativa.
O resultado patrimonial só usa as **quantitativas**.
! "Pagou, então diminuiu." Se a dívida já estava registrada, só trocou.
= Quantia mudou, quantitativa.
@rec|Receita orçamentária não é VPA
| Fato | Receita orçamentária? | VPA? |
| Empréstimo | Sim | Não |
| Imposto pago à vista, sem lançar antes | Sim | Sim |
| Doação de remédios | Não | Sim |
| IPTU lançado, não pago | Não | Sim |
ex: Financiou a moto: tem dinheiro para gastar (orçamento) e continua com a mesma riqueza (patrimônio).
! Somar todas as receitas orçamentárias para achar a VPA.
= Poder gastar é uma coisa; ficar mais rico é outra.
@desp|VPD não é despesa orçamentária
| Fato | Despesa orçamentária? | VPD? |
| Depreciação | Não | Sim |
| Compra de computador | Sim | Não |
| Salário do mês, empenhado | Sim | Sim |
| Perda de estoque por enchente | Não | Sim |
ex: O carro perdeu R$ 2.000 de valor no ano e nenhum dinheiro saiu.
A depreciação não é empenhada porque o gasto já passou pelo orçamento na **compra**.
! "Toda VPD foi autorizada na LOA."
= Perder valor não precisa de empenho.
@classes|Classes 3 e 4 formam a DVP
| Classe | Nome | Saldo |
| 3 | VPD: diminui | Devedor |
| 4 | VPA: aumenta | Credor |
1. Classe 4 no ano: 500.
2. Classe 3: 460.
3. Diferença, 40, vai ao PL, na classe 2.
4. As classes 3 e 4 zeram para o próximo ano.
ex: Funcionam como receita e despesa da empresa: zeram todo ano.
! Trocar os números. Dica: 4 é **maior** que 3, e aumenta.
= 3 tira, 4 põe.
@venda|Venda de bem com ganho
1. Bem com valor contábil de 70, vendido por 90.
2. 70 é troca: sai o bem, entra dinheiro. Qualitativa.
3. 20 é ganho: **VPA de 20**.
| Vendeu por | Resultado |
| 90 | VPA 20 |
| 70 | Nada |
| 60 | VPD 10 |
No orçamento, a receita é o valor **todo**: 90, de capital.
ex: Vendeu a bicicleta que valia R$ 70 por 90: ficou R$ 20 mais rico, não 90.
! Lançar VPA de 90.
= Só o que passou do valor é ganho.
@pl|O resultado vai para o patrimônio líquido
1. PL em 1º/1: 1.000.
2. Resultado do ano: +40.
3. PL em 31/12: **1.040**, se nada mais mudar.
| Resultado | PL |
| Superávit 40 | Sobe 40 |
| Déficit 25 | Cai 25 |
Ajuste de exercícios anteriores vai direto ao PL, sem passar pela DVP.
ex: A foto do fim do ano é a foto do começo mais o filme.
! Tratar superávit patrimonial como **meta**. O governo não busca lucro; o número mostra se está formando ou consumindo patrimônio.
= DVP explica, balanço guarda.
@formas|Modelo sintético e analítico
| Modelo | Mostra | Para quem |
| Sintético | Totais por grupo | Leitura rápida |
| Analítico | Cada subgrupo | Estudo detalhado |
ex: Extrato com "alimentação: 900" e outro com cada compra do mês. O total é o mesmo.
Grupos de VPA: tributos, contribuições, exploração de bens e serviços, financeiras, transferências, ganhos com ativos. Grupos de VPD: pessoal, previdência, uso de bens e serviços, financeiras, transferências, perdas.
! Achar que os dois modelos podem chegar a resultados diferentes.
= Resumo e detalhe do mesmo número.
`);
  P("CPU.demo", `
@orc|Resultado orçamentário
**Receita arrecadada − despesa empenhada.**
1. Arrecadou 950.
2. Empenhou 900 (pagou só 850).
3. Resultado: 950 − 900 = **+50**, superávit.
| Se usasse | Daria | Certo? |
| Empenhada | 50 | Sim |
| Paga | 100 | Não |
| Prevista | Outra coisa | Não |
ex: Para saber se o mês fechou, conte o que entrou e o que você já se comprometeu a pagar.
O superávit aparece no lado da **despesa** para igualar as colunas; o déficit, no da receita.
! Usar a despesa paga ou a receita prevista.
= Entrou menos empenhei.
@excesso|Excesso ou insuficiência de arrecadação
**Arrecadada − prevista.**
| Prevista | Arrecadada | Resultado |
| 1.000 | 1.050 | Excesso de 50 |
| 1.000 | 950 | Insuficiência de 50 |
ex: Esperava R$ 1.000 na rifa e juntou 950: faltaram 50. Isso não diz se deu prejuízo, porque não olha o gasto.
1. Excesso compara **receita com receita**.
2. Resultado compara receita com **despesa**.
! Chamar de superávit o excesso de arrecadação.
= Entrou contra o que esperava.
@econ|Economia de despesa
**Dotação atualizada − despesa empenhada.**
1. Autorizado: 980.
2. Empenhado: 900.
3. Economia: **80**.
| Indicador | Compara |
| Economia | Despesa com despesa |
| Excesso | Receita com receita |
| Resultado | Receita com despesa |
ex: Tinha R$ 980 para a reforma e contratou por 900.
Nem sempre é bom: pode ser obra que não saiu do papel.
! Usar a dotação **inicial** quando houve créditos adicionais. Vale a atualizada.
= Podia menos usei.
@finan|Balanço financeiro: tudo o que passou pelo caixa
| Ingressos | Dispêndios |
| Receita orçamentária | Despesa orçamentária |
| Transferências recebidas | Transferências concedidas |
| Extraorçamentários (cauções) | Extraorçamentários (devoluções) |
| Saldo do ano anterior | Saldo para o ano seguinte |
1. Caixa inicial 100, final 180.
2. Resultado financeiro: 180 − 100 = **+80**.
ex: Extrato da conta: tem o dinheiro que é seu e o que você só guardou.
Os dois lados são iguais, porque o saldo final fecha a conta.
! Dizer que só tem itens orçamentários.
= Tudo que entrou, tudo que saiu, e o saldo.
@rap|Restos a pagar como ingresso: por quê?
A despesa entra no balanço financeiro pelo **empenhado**, mas parte não saiu do caixa. O ingresso compensa.
1. Empenhou 900: dispêndio de 900.
2. Pagou 850. Ficaram 50 em restos a pagar.
3. Lança ingresso extraorçamentário de 50.
4. Efeito no caixa: −900 + 50 = **−850**, a saída real.
| No ano seguinte | |
| Pagou os 50 | Dispêndio extraorçamentário |
ex: Você anotou o gasto de 900, mas 50 ainda estão no bolso: soma de volta.
! Achar que entrou dinheiro de verdade.
= Entrada de mentira para corrigir saída que não houve.
@superf|Superávit financeiro sai do balanço patrimonial
**Ativo financeiro − passivo financeiro.**
1. Caixa e semelhantes: 500.
2. Restos a pagar e depósitos: 300.
3. Superávit: **200**, menos créditos reabertos.
| Nome | De onde vem |
| Superávit **financeiro** | Balanço patrimonial |
| Resultado financeiro | Balanço financeiro |
| Superávit orçamentário | Balanço orçamentário |
ex: Dinheiro na conta menos os boletos já assumidos: o que dá para usar em coisa nova.
! O nome puxa para o balanço financeiro. É a pegadinha mais comum do assunto.
= Financeiro, mas no patrimonial.
@perman|Financeiro e permanente
A linha divisória: **precisa de autorização do orçamento?**
| Item | Precisa? | Grupo |
| Caixa | Não | Ativo financeiro |
| Restos a pagar, caução | Não | Passivo financeiro |
| Prédio | Sim, para vender | Ativo permanente |
| Empréstimo de 20 anos | Sim, para pagar | Passivo permanente |
ex: Devolver a caução é automático. Pagar a parcela do financiamento precisa estar na LOA.
Convive com a divisão atual em circulante e não circulante, que olha o **prazo**.
! Usar 12 meses como critério de permanente.
= Autorização, não prazo.
@compens|Contas de compensação
Registram o que **ainda não** mexeu no patrimônio, mas **pode** mexer.
| Ato | Pode virar |
| Garantia dada a empréstimo | Dívida |
| Contrato assinado, a executar | Obrigação |
| Convênio firmado | Repasse |
ex: Ser fiador do primo não diminui seu dinheiro hoje, mas é bom deixar anotado na porta da geladeira.
No plano de contas atual, esse papel está nas classes 7 e 8.
! Somar o valor delas ao ativo ou ao passivo.
= Lembrete, não dívida.
@fluxo|Fluxos de caixa no setor público
| Movimento | Fluxo |
| ICMS arrecadado | Operacional |
| Salários | Operacional |
| **Juros** da dívida | Operacional |
| Ambulância | Investimento |
| Empréstimo tomado | Financiamento |
| Amortização do principal | Financiamento |
1. Pagou 100 ao banco: 30 de juros e 70 de principal.
2. 30 no operacional, 70 no financiamento.
ex: O dia a dia, as compras duráveis e a relação com o banco.
Usa-se o método **direto**.
! Levar a regra nova das empresas (juros no financiamento) para o setor público.
= Juro é do dia a dia; principal é financiamento.
`.replace("| No ano seguinte | |", "| No ano seguinte | Registro |"));
  P("CPU.divida", `
@flut|Dívida flutuante
Curto prazo, que se paga **sem nova autorização** no orçamento.
| Item | Exemplo |
| Restos a pagar | Obra entregue e não paga |
| Serviços da dívida a pagar | Juros vencidos |
| Depósitos | Caução de R$ 10 mil |
| Débitos de tesouraria | ARO |
ex: As contas do mês e o dinheiro dos outros que está com você.
Memorize **RSDD**: restos, serviços, depósitos, débitos.
! Colocar restos a pagar na fundada por serem altos. O critério não é o valor.
= Curta e já autorizada.
§ Lei 4.320/1964, art. 92.
@fund|Dívida fundada
Compromissos de prazo **superior a 12 meses**, assumidos para cobrir desequilíbrio ou financiar obras.
| Ponto | Flutuante | Fundada |
| Prazo | Curto | Mais de 12 meses |
| Autorização para pagar | Não precisa | Precisa |
| Exemplo | ARO | Financiamento do metrô |
ex: Cartão que vence dia 10 e financiamento da casa em 20 anos.
Fundada e **consolidada** são o mesmo termo.
! Dizer que a parte do ano (12 parcelas) deixa de ser fundada. No balanço vai para o circulante, mas a dívida continua fundada.
= Longa, com autorização.
@lrf|O que a LRF somou à consolidada
1. Operações com prazo **menor** que 12 meses cujas receitas constaram do **orçamento**.
2. **Precatórios** desde 5/5/2000, não pagos no ano em que foram incluídos.
| Empréstimo de 10 meses | Consolidada? |
| Previsto na LOA | Sim |
| ARO (fora do orçamento) | Não |
ex: O governo não escapa do limite trocando um empréstimo de 13 meses por um de 11.
! Responder pela Lei 4.320 quando a questão diz "para fins da LRF".
= Curta orçada e precatório vencido também contam.
@liq|Dívida consolidada líquida
1. Consolidada: 500.
2. Caixa, aplicações e outros haveres financeiros: 90.
3. Tire desses haveres os restos a pagar processados: 90 − 10 = 80.
4. Líquida: 500 − 80 = **420**.
| Se os restos passarem do caixa | Dedução |
| Haveres 20, restos 30 | Zero |
ex: Deve 500 e tem 90 guardados, mas 10 já são do encanador. Falta de verdade: 420.
É a **líquida** que se compara com o limite do Senado.
! Subtrair todo o caixa sem tirar os restos.
= Dívida menos dinheiro livre.
@emp|Tomar empréstimo não muda o patrimônio líquido
| Fato | Caixa | Dívida | PL |
| Recebe 100 | +100 | +100 | 0 |
| Paga principal 20 | −20 | −20 | 0 |
| Juros do mês 1 | 0 | +1 | **−1** |
ex: O banco pôs R$ 100 na sua conta e um boleto de R$ 100 na sua gaveta.
No orçamento, o recebimento é receita de **capital** e o principal pago, despesa de capital.
! "É receita, então aumenta o patrimônio."
= Entra dinheiro, nasce dívida.
@juros|Juros contam quando nascem, não quando pagam
1. Dívida de 100, juros de 1% ao mês.
2. Fim de janeiro: passivo +1, VPD 1.
3. Pagamento em junho: caixa −6, passivo −6. PL igual.
| Quando | Patrimônio | Orçamento |
| Cada mês | −1 | 0 |
| Empenho e pagamento | 0 | Despesa corrente |
ex: O taxímetro soma enquanto o carro anda, e não só quando você paga.
Variação do **dólar** segue a mesma ideia: subiu, a dívida cresce na hora.
! Esperar o empenho para reconhecer.
= O tempo passou, o juro nasceu.
@aro|ARO na contabilidade
| Ponto | Tratamento |
| Entrada | Extraorçamentária |
| Classe de dívida | **Flutuante** (débito de tesouraria) |
| Devolução do principal | Extraorçamentária |
| Juros | Despesa orçamentária |
1. Março: caixa +40, passivo +40.
2. Junho: paga 42. 40 baixam o passivo; 2 são juros.
ex: Vale do salário com uma pequena taxa: o vale não é renda, a taxa é gasto.
! Somar a ARO à dívida consolidada.
= Entra e sai por fora; o juro entra por dentro.
@pf|Passivo financeiro e permanente
| Passivo | Depende de autorização para pagar? | Exemplo |
| Financeiro | Não | Restos a pagar, caução |
| Permanente | Sim | Financiamento |
1. Ativo financeiro: 100.
2. Passivo financeiro: 70.
3. Superávit financeiro: 30, que pode abrir crédito adicional.
ex: O que já está liberado para sair e o que ainda precisa do "sim" da Câmara.
! Subtrair também o permanente (200, por exemplo). O superávit daria negativo e errado.
= Financeiro é liberado.
@rp|Restos processados e não processados
| Situação em 31/12 | Tipo | O credor já tem direito? |
| Obra entregue e conferida | Processado | Sim |
| Obra empenhada, não feita | Não processado | Ainda não |
1. Empenhado: 900. Liquidado: 870. Pago: 850.
2. Processados: 870 − 850 = **20**.
3. Não processados: 900 − 870 = **30**.
4. Total: 50.
ex: Encomenda recebida e não paga; encomenda ainda na estrada.
! Calcular os processados como empenhado menos pago. Isso é o total.
= Conferido é processado.
? Empenhado 500, liquidado 420, pago 400. => Processados 20; não processados 80.
`);
  P("CPU.prog", `
@pro|Programação financeira
Ajusta o **ritmo do gasto** ao ritmo da entrada.
1. Publica o orçamento.
2. Em até **30 dias**, o Executivo fixa a programação e o cronograma **mensal** de desembolso.
3. Cada órgão sabe quanto poderá pagar por mês.
| Norma | Fala em |
| LRF, art. 8º | Cronograma mensal |
| Lei 4.320, art. 47 | Cotas **trimestrais** |
ex: O DF arrecada 60% no segundo semestre: se pagar tudo em março, falta dinheiro em maio.
! Misturar as normas: "segundo a Lei 4.320, cotas mensais".
= Orçamento é o ano; programação é o mês.
@cr|Crédito é licença, recurso é dinheiro
| Palavra | É | Pergunta |
| Crédito | Autorização | Posso? |
| Recurso | Dinheiro | Tenho? |
| Situação | Consegue gastar? |
| Crédito sem recurso | Empenha, mas não paga |
| Recurso sem crédito | Não empenha |
ex: Limite no cartão da empresa (crédito) e saldo na conta (recurso). Precisa dos dois.
! Usar as palavras como sinônimas. Toda a tabela de descentralização depende dessa diferença.
= Pode e tem.
@prov|Provisão: crédito para dentro
Descentralização **interna** de crédito, no mesmo órgão.
| Movimento | O que anda | Para onde |
| **Provisão** | Crédito | Dentro |
| Sub-repasse | Dinheiro | Dentro |
| Destaque | Crédito | Fora |
| Repasse | Dinheiro | Fora |
1. A Secretaria de Saúde tem dotação de 10.
2. Passa 4 de autorização ao hospital dela: provisão.
3. Manda o dinheiro dos 4: sub-repasse.
ex: A mãe diz ao filho "pode comprar o pão" (provisão) e dá o dinheiro (sub-repasse).
! Confundir com a provisão contábil (passivo incerto). É outro assunto.
= Dentro: provisão e sub-repasse.
@des|Destaque: crédito para fora
Descentralização **externa**: para outro órgão, do mesmo ente.
1. A Saúde precisa de um posto.
2. Quem sabe construir é a Secretaria de Obras.
3. A Saúde passa a autorização: **destaque**.
4. Depois o dinheiro: **repasse**.
| Vai para | Crédito | Dinheiro |
| Mesmo órgão | Provisão | Sub-repasse |
| Outro órgão | **Destaque** | **Repasse** |
ex: Destacar é arrancar a folha e entregar a outro.
! Chamar de destaque o que vai ao hospital da própria Secretaria.
= Fora: destaque e repasse.
@rep|Repasse e sub-repasse
Os dois levam **dinheiro**.
| Nome | Para | Anda com |
| Cota | Tesouro ao órgão setorial | Dotação |
| Repasse | Outro órgão ou entidade | Destaque |
| Sub-repasse | Dentro do mesmo órgão | Provisão |
1. Tesouro libera à Saúde: cota.
2. Saúde manda a Obras: repasse.
3. Saúde manda ao seu hospital: sub-repasse.
ex: "Sub" é de baixo: desce dentro da mesma casa.
! Trocar os pares: destaque com sub-repasse não existe.
= Sub é dentro.
@cont|Limitação de empenho (contingenciamento)
1. Fim do **bimestre**: a receita não sustenta a meta.
2. Em **30 dias**, cada Poder limita empenho e pagamento, por ato próprio.
3. Voltou a receita: recompõe na proporção.
| Fica fora do corte | |
| Obrigação constitucional ou legal | Salário, saúde mínima |
| Serviço da dívida | Juros e principal |
| Ressalva da LDO | O que ela listar |
ex: O salário veio menor: cancela o passeio, mantém a prestação.
! Dizer que o corte **cancela** a dotação. Ela fica suspensa e pode voltar.
= Bimestre, 30 dias, por ato próprio.
@cla|Descentralizar não muda a despesa
Muda só **quem executa**. A função, o programa e a natureza continuam.
| Operação | Muda a classificação? |
| Descentralização | Não |
| Crédito adicional | Altera o orçamento |
| Transferência voluntária a outro ente | É despesa na origem |
1. Verba de posto de saúde vai para Obras.
2. Continua na função **Saúde**.
ex: Pedir ao vizinho que compre o seu remédio não transforma o remédio em gasto dele.
! Tratar a descentralização como despesa do órgão que passou o crédito, contando duas vezes.
= Troca a mão, não o destino.
@uo|Os papéis das unidades
| Unidade | Papel |
| Orçamentária | Recebe **dotação própria** na LOA |
| Gestora executora | Empenha, liquida, paga |
| Administrativa | Recebe crédito por descentralização |
| Ordenador de despesa | Pessoa que autoriza e responde |
ex: Quem tem a mesada, quem vai ao caixa, quem recebe um pedido, quem assina.
O dinheiro fica na **conta única**. Da União, no Banco Central; de estados, DF e municípios, em instituições financeiras **oficiais**.
| Sistema | Ente |
| SIGGO | DF |
| SIAFI | União |
! Dizer que o caixa do DF fica no Banco Central.
= Dotação, execução, pedido, assinatura.
`.replace("| Fica fora do corte | |", "| Fica fora do corte | Exemplo |"));
  P("CPU.patr", `
@tipos|Depreciação, amortização e exaustão
| Perda | De quê | Exemplo |
| Depreciação | Bem **físico** | Carro |
| Amortização | **Intangível** com prazo | Software, licença |
| Exaustão | **Recurso natural** | Mina, floresta |
ex: O carro gasta, a licença vence, a mina acaba.
As três são o mesmo raciocínio: repartir o custo pelos anos em que o bem serve.
! Depreciar software. O nome é amortização.
! Intangível **sem** prazo definido não é amortizado: faz-se teste de recuperação.
= Gasta, vence, acaba.
@lin|Conta linear
1. Custo: 60.000.
2. Valor residual (quanto valerá no fim): 10.000.
3. Base: 60.000 − 10.000 = 50.000.
4. Vida útil: 5 anos.
5. Por ano: 50.000 ÷ 5 = **10.000**.
6. Fim do 2º ano: 60.000 − 20.000 = **40.000**.
| Método | 1º ano |
| Linear | 10.000 |
| Soma dos dígitos (5/15) | 16.667 |
ex: O carro de 60 mil que será vendido por 10 mil perde 50 mil, não 60.
! Esquecer de tirar o residual.
! Calcular o saldo a partir de 50.000. O valor contábil parte do custo **cheio**.
= Custo menos residual, dividido pela vida.
@ini|Quando começa e quando para
| Fato | Deprecia? |
| Bem pronto para uso, ainda na caixa | Sim |
| Máquina parada por falta de operador | Sim |
| Bem em construção | Não |
| Vendido ou baixado | Para |
Por quê: o tempo e a obsolescência agem mesmo com o bem parado.
ex: O celular na gaveta fica velho do mesmo jeito.
! "Começa quando o bem é colocado em uso." É quando está **em condições de uso**.
! No método por unidades produzidas, sem produção a depreciação pode ser zero.
= Pronto para usar, começou.
@nao|O que não se deprecia
| Bem | Por quê |
| Terreno | Não se gasta |
| Obra de arte, antiguidade | Não perde valor pelo uso |
| Bem de coleção | Idem |
| Animal de exposição | Idem |
1. Comprou imóvel por 1 milhão.
2. Terreno: 400 mil. Prédio: 600 mil.
3. Deprecia só os **600 mil**.
ex: A casa envelhece; o chão embaixo dela não.
! Depreciar o valor total do imóvel.
= Chão e arte não gastam.
@orc|Depreciação não passa pelo orçamento
| Pergunta | Resposta |
| Reduz o patrimônio? | Sim, é VPD |
| Precisa de empenho? | Não |
| Sai dinheiro? | Não |
| É despesa orçamentária? | **Não** |
1. Compra do carro: despesa orçamentária de 60.000, sem reduzir o patrimônio.
2. Cada ano: VPD de 10.000, sem orçamento.
ex: O dinheiro saiu na compra; o valor vai embora aos poucos.
! Criar dotação para depreciação.
= Orçamento na compra, patrimônio no uso.
@rea|Reavaliação
Ajusta o bem ao valor justo. Vale para **toda a classe**, não para um item escolhido.
| Mudou | Vai para |
| Para mais | Reserva no patrimônio líquido |
| Para menos | Consome a reserva e o resto vai ao resultado |
| Para mais, revertendo perda antiga da classe | Resultado |
1. Terreno de 100 vai a 130: reserva +30.
2. Cai para 90: tira os 30 da reserva e perde 10 no resultado.
ex: Se só um dos prédios subiu, não vale mostrar só ele: reavalia todos.
! Lançar o aumento como VPA.
= Subiu, reserva; desceu, gasta a reserva primeiro.
@gra|Bem recebido de graça
Entra pelo **valor justo** na data do recebimento, não por zero.
1. Empresa doa ambulância que vale 200 mil.
2. Ativo +200 mil.
3. VPA +200 mil (o governo ficou mais rico).
4. Orçamento: nada, porque não houve dinheiro.
| Bem | Medida inicial |
| Comprado | Custo |
| Doado | Valor justo |
ex: O presente vale algo, mesmo sem ter sido pago.
! Registrar por R$ 1 ou deixar de fora.
= De graça para mim, com valor no balanço.
## 2
@pro|Quando registrar provisão
| Chance de pagar | Dá para estimar? | O que fazer |
| Provável | Sim | **Provisão** |
| Provável | Não | Nota |
| Possível | Tanto faz | Nota |
| Remota | Tanto faz | Nada |
1. Servidores processam o DF.
2. Procuradoria: perda provável, 500 mil.
3. Passivo +500 mil, VPD 500 mil.
ex: O juiz ainda não decidiu, mas o advogado diz que é quase certo e sabe o valor: melhor contar.
A provisão é revista todo balanço e só paga aquilo para que foi criada.
! Exigir sentença definitiva. Aí já não é provisão, é obrigação certa.
= Provável e estimável.
@pos|Se é só possível
Não vai ao balanço: vai à **nota explicativa** e às contas de controle.
| Passivo | Ativo contingente |
| Possível: nota | Provável: nota |
| Remoto: nada | Praticamente certo: registra |
ex: O vizinho disse que "talvez" processe: você comenta, mas não separa dinheiro.
Para ganho, a régua é mais alta: provável só se **divulga**.
! Tratar perda possível e ganho provável da mesma forma no balanço: nenhum dos dois é registrado, mas por motivos diferentes.
= Possível se conta em palavras, não em números.
@fer|Férias e 13º não são provisão
O valor e a data são quase certos. É **apropriação por competência**.
| Obrigação | Incerteza | Nome |
| Férias | Mínima | Apropriação |
| Ação judicial | Alta | Provisão |
| Conta de luz de dezembro | Mínima | Apropriação |
1. Salário de 6.000.
2. Por mês: 6.000 ÷ 12 = 500 de 13º.
3. Em junho: passivo de 3.000.
ex: Você sabe que o aniversário chega e quanto custa o bolo: não é risco, é conta futura.
O **ajuste para perdas** da dívida ativa também não é provisão: ele reduz um ativo.
! Usar o termo antigo "provisão de férias".
= Certo e com data: apropria.
`);
  P("CPU.custos", `
@obr|Sistema de custos é obrigatório
| Norma | Diz |
| Lei 4.320, arts. 85 e 99 | A contabilidade deve permitir conhecer custos |
| LRF, art. 50, § 3º | A administração **manterá** sistema de custos |
| NBC TSP 34 | Como fazer |
ex: A Escola A gasta 900 por aluno, a B gasta 1.300. Sem sistema de custos, ninguém saberia da diferença.
Serve para comparar, decidir, avaliar e prestar contas. Não para ter lucro.
! Dizer que é facultativo por o Estado não visar lucro.
= Quem gasta o dinheiro dos outros precisa saber quanto custa.
@obj|Objeto de custo
É **o que se quer medir**.
| Órgão | Objeto possível |
| Escola | Aluno |
| Hospital | Consulta, internação |
| Fisco | Auditoria realizada |
| Governo | Programa |
1. Escola gastou 900 mil no ano, com 1.000 alunos.
2. Objeto: aluno.
3. Custo: 900.
ex: Quer saber o preço da festa ou o preço por convidado? A escolha muda a conta.
! Confundir com centro de custo, que é o **setor** onde o gasto se acumula.
= Quanto custa o quê?
@cus|Gasto, desembolso e custo
Remédio de R$ 100:
| Momento | Nome |
| Comprou a prazo | Gasto |
| Está no estoque | Investimento (ativo) |
| Pagou | Desembolso |
| Aplicou no paciente | **Custo** |
| Venceu e foi ao lixo | Perda |
ex: Custo só nasce quando o recurso é **consumido** para prestar o serviço.
! Dizer que o custo ocorre no pagamento.
! Colocar a vacina estragada no custo da vacinação. Consumo anormal é perda.
= Usou, custou.
@com|Custos seguem a competência
| Papel de dezembro | Conta no custo de |
| Comprado em novembro, usado em dezembro | Dezembro |
| Empenhado em dezembro, usado em janeiro | Janeiro |
| Pago em fevereiro, usado em dezembro | Dezembro |
ex: O arroz comprado em maio e comido em junho faz parte do almoço de junho.
O orçamento usa o empenho; por isso a despesa do ano **não é** o custo do ano, e é preciso ajustar.
! Somar a despesa empenhada e chamar de custo.
= Mês em que consumiu.
@aju|Da despesa ao custo
1. Despesa liquidada: 1.000.
2. Tira equipamento comprado: −300 (durará anos).
3. Soma depreciação: +40.
4. Soma estoque antigo usado: +60.
5. Custo: **800**.
| Tira | Soma |
| Bem durável comprado | Depreciação |
| Amortização da dívida | Estoque antigo consumido |
| Despesa de anos anteriores | Férias já devidas |
| Compra que ficou no estoque | Serviço usado e não empenhado |
ex: Para saber quanto custou morar em casa no mês, tire a TV nova da fatura e some o desgaste do sofá.
! Somar o equipamento **e** a depreciação dele.
= Tira o que não usou, soma o que usou sem pagar.
? Liquidou 500; 120 de veículo; depreciação 30; sobrou estoque de 20 comprado no mês. => 500 − 120 + 30 − 20 = 390.
@dir|Direto e indireto no serviço público
| Hospital | Tipo |
| Remédio daquele paciente | Direto |
| Limpeza | Indireto: precisa de rateio |
| Direção geral | Indireto |
1. Limpeza: 10.000.
2. Enfermaria 600 m², centro cirúrgico 400 m².
3. Rateio: 6.000 e 4.000.
ex: No prato do paciente, o arroz se mede; o salário do diretor se divide.
Fixo e variável é **outra** pergunta: seringa é variável; aluguel, fixo.
! Dizer que direto é sinônimo de variável.
= Mediu ou dividiu.
@met|A norma não impõe método
| Método | Leva ao objeto |
| Direto | Só os diretos |
| Variável | Só os variáveis |
| Absorção | Todos os de produção |
| Pleno | Todos, com administração |
| ABC | Passa pelas atividades |
A NBC TSP 34 deixa escolher **conforme o objetivo**.
ex: Para comparar duas escolas, o direto pode bastar. Para saber o custo total do aluno, o pleno.
! "No setor público é obrigatório o custeio por absorção." É das empresas, para estoque.
= A pergunta escolhe o método.
@acu|Por ordem ou contínua
| Forma | Serve para | Exemplo |
| Por ordem | Trabalho **único** | Uma ponte |
| Contínua (processo) | Serviço **repetido** | Vacinação, matrícula |
1. Ponte: soma tudo o que foi gasto nela.
2. Vacinação: custo do mês ÷ doses aplicadas.
3. 50.000 ÷ 10.000 = R$ 5 por dose.
ex: Bolo de casamento e pão francês.
! Acumular uma obra por período. Ela atravessa meses: ordem.
= Único, soma nele; repetido, divide.
`);
  P("CPU.estr", `
@est|PLAR com um carnê de IPTU
1. **P**revisão: a LOA estima 100 milhões.
2. **L**ançamento: o fisco identifica você e o seu valor, 800.
3. **A**rrecadação: você paga ao banco.
4. **R**ecolhimento: o banco entrega ao Tesouro.
| Etapa | Fase |
| Previsão | Planejamento |
| As outras três | Execução |
ex: Planejar a festa, mandar o convite com preço, receber na porta, entregar ao tesoureiro.
Doação e aluguel não têm lançamento.
! Colocar o lançamento antes da previsão.
= PLAR.
@arr|Arrecadar e recolher
| Ato | De quem para quem | Data |
| Arrecadação | Contribuinte ao banco | 30/12/2026 |
| Recolhimento | Banco ao Tesouro | 4/1/2027 |
ex: Você pôs o dinheiro na caixinha do prédio; o síndico esvazia no dia seguinte.
O recolhimento segue a **unidade de tesouraria**: tudo vai para o mesmo caixa, sem caixas especiais.
! Inverter os nomes. "Recolher" na linguagem comum é o contribuinte pagar; aqui é o **banco** entregar.
= Povo arrecada no banco, banco recolhe ao cofre.
@ano|De que ano é a receita
1. Pagou ao banco em 30/12/2026.
2. O banco entregou em 4/1/2027.
3. Receita orçamentária de **2026**.
| Critério | Ano |
| Lançamento | Não define o orçamento |
| Arrecadação | **Define** |
| Recolhimento | Não define |
ex: O gol vale no minuto em que a bola entra, não quando o placar muda.
! Marcar 2027 por causa da entrada no Tesouro.
= Valeu o dia do banco.
## 2
@def|Dívida ativa é ativo
O nome engana: é dinheiro que os outros **devem ao governo**.
| Nome | O que é | Lado |
| Dívida **ativa** | Crédito vencido e inscrito | Ativo |
| Dívida **pública** (passiva) | O que o governo deve | Passivo |
1. IPTU venceu e não foi pago.
2. Apurou-se que é líquido e certo.
3. Inscreveu: dívida ativa.
ex: O caderninho de fiado da venda, só com os atrasados.
! Classificá-la no passivo por ter "dívida" no nome.
= Ativa: tenho a receber.
@tip|Tributária e não tributária
| Tipo | Exemplos |
| Tributária | IPTU, ICMS, com juros e multa **do tributo** |
| Não tributária | Multa de trânsito, aluguel, multa do Tribunal de Contas |
ex: Atrasou o IPTU: imposto e multa do IPTU são tributária. Passou no sinal vermelho: não tributária.
As duas são cobradas pela mesma lei de execução fiscal (Lei 6.830/1980). Uma diferença: a inscrição suspende a prescrição por 180 dias só na **não tributária**.
! Pensar que toda multa é não tributária. Multa por não pagar tributo acompanha o tributo.
= Nasceu do tributo ou não.
@cda|CDA: presunção relativa
Certidão de dívida ativa é título **executivo**: permite cobrar direto na Justiça.
| Presunção | O devedor pode provar o contrário? |
| Relativa (é a da CDA) | Sim |
| Absoluta | Não |
1. O governo cobra 800.
2. Presume-se certo.
3. O devedor mostra o comprovante: a presunção cai.
ex: Placar oficial: vale até alguém mostrar o vídeo.
Quem inscreve é a **Procuradoria**, que controla a legalidade. A CDA também pode ser protestada em cartório.
! "Presunção absoluta de certeza e liquidez."
= Vale até provar.
@ins|Inscrever não muda o patrimônio
| Momento | Conta que sai | Conta que entra |
| Lançou IPTU | Nada | Crédito a receber (VPA) |
| Inscreveu | Crédito a receber | Dívida ativa |
1. Crédito a receber −800, dívida ativa +800.
2. Total do ativo: igual.
Se muda de órgão (da Fazenda para a Procuradoria), um baixa e o outro reconhece; no **ente**, nada muda.
ex: Passar o nome do freguês da página "a vencer" para a "atrasados".
! Lançar nova VPA na inscrição.
Mudam o patrimônio: juros (aumentam), perdas esperadas e perdão (diminuem).
= Trocou de página.
@rec|Receber dívida ativa
Dívida de 100, perda esperada de 60: ativo líquido 40. Recebeu 30:
| Natureza | Efeito |
| Patrimônio | Caixa +30, dívida ativa −30 |
| Orçamento | Receita de 30, **deste ano** |
ex: O fiado de 2024 pago em 2027 entra no caixa de 2027.
A natureza da receita segue o tributo original; o **tipo** no fim muda: 3 para o principal e 4 para multa e juros.
! Dizer que é receita do ano do tributo.
! Dizer que é receita efetiva: é troca.
= Orçamento ganha, patrimônio troca.
@ces|Vender a dívida ativa (LC 208/2024)
O ente pode **ceder** créditos, inscritos ou não, a investidores, e receber antes.
| Ponto | Regra |
| É operação de crédito? | Não |
| Quem cobra o devedor? | Continua a Administração |
| O valor devido muda? | Não |
1. Tem 100 a receber em anos.
2. Vende o direito por 60 hoje.
3. O investidor fica com o que entrar.
ex: Vender o carnê de recebimentos da loja com desconto, para ter dinheiro já.
A mesma lei incluiu o **protesto** entre as causas que interrompem a prescrição.
! Chamar de empréstimo. Se fosse, entraria nos limites da dívida.
= Vende o direito, não toma emprestado.
`);
})();
