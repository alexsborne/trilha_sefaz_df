/* Explicação e exemplo de cada conceito dos mapas mentais, na ordem da fila. Formato em ajuda.js (S.mapaX). */
(function () {
  "use strict";
  var M = window.SEFAZ.mapaX;
  M("CG.merc", `
Bens comprados para revender. | Camisas da loja.
Quanto custou a mercadoria. | O valor que vai ao estoque.
O frete pago na compra soma ao custo. | 1.000 + 100 = 1.100.
O ICMS que vira crédito sai do custo. | 1.000 com 180 de ICMS: 820.
Quem revende sem ser indústria põe o IPI no custo. | Loja: 1.000 + 100 de IPI = 1.100.
Quanto a venda rendeu. | Duas contas seguidas.
Tira devoluções, descontos na nota e impostos. | 2.000 − 500 = 1.500.
CMV é o custo da mercadoria vendida. | 1.500 − 900 = 600.
Dois tipos, com destino diferente. | A banca troca.
Já vem na nota e reduz a receita bruta. | 10% no ato da compra.
Depende de pagar cedo: é despesa ou receita financeira. | 5% para pagar em 10 dias.
Imposto estadual sobre a mercadoria. | Dois cuidados.
Está dentro do preço. | Preço 100 a 18%: imposto 18, e não por cima.
Paga a diferença entre vendas e compras. | 360 − 180 = 180.`);
  M("PT.reg", `
Regência: o verbo ou nome pede preposição? Crase: encontro de a + a. | Fui à feira.
Alguns mudam de sentido conforme a preposição. | Decore quatro.
No sentido de ver, pede “a”. | Assisti ao filme. (Ajudar: assisti o doente.)
No sentido de querer alcançar, pede “a”. | Visa ao cargo. (Dar visto: visou o cheque.)
No sentido de causar, é direto. | O atraso implica multa.
Prefere-se uma coisa a outra, sem “do que”. | Prefiro café a chá.
Quando usar o acento. | Três testes.
Troque por palavra masculina: virou “ao”, tem crase. | Fui à loja: fui ao mercado.
Hora certa leva crase. | A aula é às 8h.
Expressões femininas fixas. | À noite, às vezes, à medida que.
Onde não existe crase. | Falta o artigo “a”.
Palavra masculina não leva. | Andar a pé.
Antes de verbo não leva. | Começou a chover.
“A” no singular com palavra no plural. | Refiro-me a pessoas.
As duas formas são certas. | Três casos.
Nome de mulher. | Dei a Ana, ou à Ana.
Pronome possessivo feminino no singular. | Fui a sua casa, ou à sua casa.
Depois de “até”. | Fui até a praia, ou até à praia.`);
  M("LT.etica", `
Regras de conduta de quem fiscaliza tributos. | Agir certo mesmo sem ninguém ver.
Duas normas próprias. | O texto integral deve ser lido na Câmara Legislativa.
Código de ética dos servidores da carreira. | Rege a conduta.
Reorganizou a carreira em cargo único de auditor-fiscal. | Uniu os cargos antigos.
O que se espera do auditor. | Quatro pontos.
Achou tributo devido, tem de cobrar. | Mesmo do vizinho.
Não contar a situação do contribuinte. | Não dizer quanto a padaria vende.
Não atuar quando o caso o beneficia ou envolve parente. | Empresa da irmã: passa a outro.
Não aceitar presente ou dinheiro de fiscalizado. | Devolver o relógio caro.
Dados que o CTN não protege por sigilo. | Três principais.
A inscrição de um devedor pode ser pública. | “A empresa X está inscrita.”
Acordo de pagar em parcelas também. | “A empresa Y parcelou.”
Comunicação de possível crime ao Ministério Público. | Nota falsa.
Uma falta pode gerar várias punições, separadas. | Receber propina gera todas.
Julgamento da conduta moral. | Censura.
Pena do estatuto do servidor. | Demissão.
Ação civil por desonestidade. | Multa e perda da função.
Pena por crime. | Corrupção passiva: reclusão.`);
  M("CEP.soc", `
Pessoas que se juntam para um negócio e dividem o resultado. | Dois amigos abrem uma loja.
O registro define a espécie. | Três situações.
Exerce empresa; registra-se na Junta Comercial. | Loja Ltda.
Atividade intelectual, sem organização de empresa. Registra-se no cartório de pessoas jurídicas. | Dois médicos no consultório.
Sociedade em comum: os sócios respondem com seus bens. | Loja nunca registrada.
O tipo mais usado. | Ltda.
O capital se divide em partes dos sócios. | 100 cotas de R$ 1.000.
Cada um responde pela sua cota, mas todos pelo que falta pôr no capital. | Faltam 20 mil: cobra de qualquer um.
Limitada com uma pessoa só é permitida. | Ana, única dona.
Votos para decidir. | Conta-se o capital.
Mudar o contrato exige mais da metade do capital (desde 2022). | 51 de 100 cotas.
Vender cota a alguém de fora é barrado por mais de 1/4 do capital. | Quem tem 30% impede.
Formas de reorganizar. | Olhe quem some.
As antigas somem e nasce uma nova. | A + B = C.
Uma absorve a outra. | A engole B: fica A.
A empresa passa parte ou todo o patrimônio a outra. | A vira A e B.
Venda do estabelecimento. | Vende a loja montada; responde pelas dívidas contabilizadas.`);
  M("TI.bd", `
Dados guardados de forma organizada. | Cadastro de contribuintes.
Desenhar antes de criar. | Entidade e relação.
Coisa sobre a qual se guardam dados. | Cliente.
Um para muitos: a chave vai para o lado “muitos”. | Pedido guarda o código do cliente.
Muitos para muitos: cria-se tabela no meio. | Aluno e curso: tabela matrícula.
Campos que identificam e ligam. | CPF, código.
Identifica a linha; não repete nem fica vazia. | CPF do cliente.
Aponta para a chave de outra tabela; pode ficar vazia ou repetir. | Pedido sem vendedor.
Regras para evitar repetição. | Três primeiras formas.
Um valor por campo. | Dois telefones: outra tabela.
Cada dado depende da chave composta inteira. | Nome do produto não depende do pedido.
O dado depende só da chave, e não de outro campo. | Nome da cidade sai da tabela de clientes.
Conjunto de operações que vale como uma só. | Pix: debita e credita.
Atomicidade: faz tudo ou desfaz tudo. | Caiu no meio: volta o débito.
Confirmou, não se perde. | Faltou luz: o Pix continua feito.`);
  M("LT.dl82", `
Duas normas do DF. | Uma de tributos, outra de dívida em parcelas.
Decreto-Lei 82/1966, antigo código tributário. | Boa parte já caiu.
Traz as regras do imposto sobre imóvel urbano. | Alíquota de 0,30%.
Cobrada de quem teve o imóvel valorizado por obra. | Asfalto novo.
Cuidados antes de cobrar. | Limite: o custo da obra.
Publica-se o projeto e o dono pode questionar por no mínimo esse prazo. | Achou o custo alto: prova.
A parte de quem é isento não passa aos vizinhos. | Cota da igreja fica com o DF.
Programa extraordinário começa a pedido dos donos. | 20 de 30 casas.
Lei do parcelamento de dívidas do DF. | IPTU atrasado.
Prazo máximo comum. | R$ 6.000 em 60 de R$ 100.
Primeiro pagamento mínimo. | Dívida de 10 mil: R$ 500.
Três não pagas, ou uma há mais de 90 dias. | Perde o acordo.
O que não se pode parcelar. | Três casos.
Dívida por sonegação ou conluio. | Nota falsa.
Dinheiro de terceiro que não foi repassado. | ISS retido do prestador.
Tributo do próprio ano. | IPVA de 2027 em 2027.`);
  M("MAT.jcomp", `
O juro entra no saldo e rende também. | 100 a 10%: 110, depois 121.
Valor final. | Capital mais juros.
Capital vezes o fator elevado ao tempo. | 1.000 × 1,1² = 1.210.
O segundo mês rende sobre o primeiro. | 10% de 110 = 11.
Como passar de um período a outro. | Nominal é diferente de efetiva.
Anunciada em um prazo e capitalizada em outro: divide-se. | 12% ao ano, por mês: 1% ao mês.
A que vale de fato. | 1,01¹² − 1 = 12,68% ao ano.
Do ano para o mês, tira-se a raiz. | 21% em 2 meses: 10% ao mês.
Antecipar um valor futuro. | Dois jeitos.
Por dentro: valor ÷ (1+i)ⁿ. | 1.210 ÷ 1,21 = 1.000.
Por fora: valor × (1−i)ⁿ. | 1.210 × 0,81 = 980,10.
Sobra menos para quem antecipa. | 980,10 contra 1.000.
Juntar valores de épocas diferentes. | Não some direto.
Leve todos ao mesmo dia. | 110 em um mês a 10% = 100 hoje.`);
  M("DA.licit", `
Lei de licitações e contratos: disputa para o governo contratar. | Comprar computadores.
Formas de disputa. | São cinco.
Bem ou serviço comum, por menor preço ou maior desconto. | Papel, limpeza.
Bem e serviço especial e obra. | Construir escola.
Escolhe trabalho técnico, científico ou artístico. | Projeto de monumento.
Vende bem a quem der mais. | Carros velhos.
Conversa com o mercado para achar solução nova. | Sistema que ainda não existe.
Ordem do processo. | A habilitação vem depois do julgamento.
Planeja e publica o edital. | No portal nacional (PNCP).
Empresas ofertam e escolhe-se a melhor. | Lances.
Confere documentos, ouve recursos e confirma. | Vencedor sem certidão: chama o próximo.
Contratação direta. | Dois tipos.
Só um pode fornecer, ou serviço único. A lista é de exemplos. | Show de um cantor famoso.
Dava para disputar, mas a lei dispensa. | Valor pequeno, emergência.
Penas para quem falha. | Com defesa.
Falta leve. | Atraso pequeno na entrega.
Sobre o valor do contrato; soma com outras. | Contrato de 100 mil: de 500 a 30 mil.
Até três anos, só no ente que puniu. | Punida no DF, vende a Goiás.
De três a seis anos, em todo o país. | Fraudou a licitação.`);
  M("DT.taxas", `
Tributo por algo que o Estado faz para você. | Taxa do lixo.
Só dois fatos permitem cobrar. | Polícia ou serviço.
Fiscalização de atividade; precisa haver órgão que fiscalize. | Alvará de restaurante.
Serviço que dá para dividir por pessoa, usado ou à disposição. | Coleta na porta.
Casos aceitos. | STF.
Coleta e destino do lixo do imóvel (SV 19). | Casa vazia também paga.
O STF passou a aceitar taxa estadual pelo uso ou disposição de serviço de bombeiros (2025). | Antes, só imposto. Veja a data da questão.
Pode usar um item da base de imposto (SV 29). | Metragem da casa.
Casos recusados. | Não dá para dividir por pessoa, ou é proibido.
Luz da rua (SV 41). | Usa-se contribuição.
Limpar ruas e praças. | Serve a todos.
Universidade pública não cobra para matricular (SV 12). | Especialização pode.
Taxa não pode ter a mesma base de um imposto. | Cobrar sobre o valor venal inteiro.
Preço público: não é tributo, vem de contrato. | Não precisa de lei a cada aumento.
Tem natureza de preço, segundo o STF. | Rodovia.
Conta de água e esgoto é preço. | Prescreve pelo Código Civil.`);
  M("CC.padrao", `
Meta de custo para comparar com o real. | Deveria custar 10, custou 12.
Quanto a meta é exigente. | Três ideias.
Perfeição, sem nenhuma perda. | Serve mais para o longo prazo.
Difícil, mas possível; aceita perda normal. | O mais usado.
O que se acha que vai custar, com base no passado. | Média dos últimos meses.
Diferença no material. | Padrão: 2 kg a R$ 5; real: 3 kg a R$ 6.
Gastou mais ou menos que o previsto, ao preço padrão. | (3 − 2) × 5 = 5.
Pagou mais ou menos, na quantidade padrão. | (6 − 5) × 2 = 2.
As duas juntas. | 1 × 1 = 1. Total: 8.
Diferença no trabalho. | Padrão: 2 h a R$ 10.
Horas a mais ou a menos. | Usou 3 h: 1 × 10 = 10.
Valor da hora diferente. | Pagou 11: 1 × 2 h = 2.
Como dizer se foi bom ou ruim. | Compare real e padrão.
Gastou mais que a meta. | 18 contra 10: 8 desfavorável.
A soma das partes deve dar a diferença total. | 5 + 2 + 1 = 8.`);
  M("DF.lrfrec", `
O que a lei exige sobre arrecadar. | E sobre abrir mão.
Quem obedece. | Todos os Poderes.
União, estados, DF e municípios. | Com Judiciário e Ministério Público.
Empresa que recebe dinheiro do ente para se manter. | Se vive só de vendas: fora.
Receita corrente líquida: medida para os limites. | Base do gasto com pessoal.
Tributos, serviços, transferências. | Venda de prédio não entra.
Mês atual e os onze anteriores. | Não é o ano civil.
Tira a contribuição do servidor para a previdência, entre outras. | 100 − 5 = 95.
Dever de cuidar da receita. | Três verbos.
Criar todos os tributos que lhe cabem. | Cidade sem ISS: errado.
Estimar com base técnica. | Explica a conta.
Arrecadar de verdade. | Quem não faz nos impostos perde transferência voluntária.
Dar benefício que tira receita. | Isenção para fábrica.
Estimar o efeito no ano e nos dois seguintes. | 2027, 2028 e 2029.
Já estava na previsão da receita, ou há medida para compensar. | Aumenta outro imposto.`);
  M("ECO.contas", `
Medem o que o país produz e ganha. | IBGE calcula.
Produto Interno Bruto: valor do que se produz. | Por ano ou trimestre.
Só bem final, para não contar duas vezes. | O pão, não a farinha dele.
Feito aqui, mesmo por empresa estrangeira. | Carro japonês feito no Paraná.
Produzido no período. | Venda de carro usado não entra.
Três caminhos com o mesmo resultado. | Produção = gasto = renda.
Soma o valor que cada etapa acrescenta. | Trigo 10, farinha 5, pão 15: 30.
Consumo, investimento, governo, exportação menos importação. | 60 + 20 + 20 + 15 − 10 = 105.
Soma salários, lucros, juros e aluguéis. | Mais impostos sobre produção.
Passar de um conceito a outro. | Leia as palavras.
Tira a renda enviada ao exterior, líquida da recebida. | PIB 105 − 5 = 100.
Tira o desgaste das máquinas. | 100 − 10 = 90.
Tira impostos indiretos e soma subsídios. | 90 − 15 + 5 = 80.
A alta pode ser só de preço. | Compare com cuidado.
Quantidade de hoje, preço de hoje. | 10 pães a 2 = 20.
Quantidade de hoje, preço do ano-base. | 10 pães a 1 = 10.
Nominal ÷ real × 100: mede os preços. | 20 ÷ 10 × 100 = 200.`);
  M("AP.comp", `
Quem faz o quê na Federação. | União, estados, DF e municípios.
Tarefas administrativas. | Verbos: manter, cuidar, emitir.
Só a União, sem passar a outros. | Emitir moeda.
Todos os entes cuidam. | Proteger o meio ambiente.
Criar leis. | “Legislar sobre”.
Só a União; lei complementar pode autorizar estados em ponto específico. | Direito penal.
União faz o geral e estados e DF completam. | Direito tributário.
Municípios cuidam do interesse local. | Horário do comércio.
Matérias privativas da União. | Use a frase de memória.
Civil, Aeronáutico, Penal, Agrário, Comercial, Eleitoral, Trabalho, Espacial, Processual, Marítimo. | Lei estadual de crime: inconstitucional.
Também são só da União. | Multa de trânsito e seguridade social.
Matérias divididas. | Município não está na lista do artigo.
Tributário, Urbanístico, Penitenciário, Econômico, Financeiro. | Orçamento também.
Cria só as normas gerais. | CTN.
Sem lei da União, o estado legisla por inteiro; se ela vier, suspende o que contraria. | IPVA não tem lei geral.`);
  M("DT.est", `
Impostos de estados e do DF. | ICMS, ITCD e IPVA.
Imposto sobre circulação de mercadorias e certos serviços. | O que mais arrecada.
Fato: venda, transporte entre cidades ou estados, comunicação. | Ônibus Brasília a Goiânia.
Desconta o que foi pago antes. | 180 − 126 = 54.
Alíquotas entre estados. | SP ao DF: 7%. DF a SP: 12%. Importado: 4%.
Diminui de 2029 a 2032 e termina. | O IBS toma o lugar.
Imposto de herança e doação. | Pai doa ao filho.
Teto fixado pelo Senado. | Estado não cobra 9%.
Quem recebe mais paga taxa maior. | 4, 5 e 6% no DF.
Imposto do veículo. | Todo ano.
Alíquota mínima fixada pelo Senado. | Evita guerra entre estados.
A EC 132 permitiu cobrar. | Helicóptero particular.
Onde não se cobra ICMS. | Três casos.
Venda para fora do país, com crédito mantido. | Soja.
Mover mercadoria entre lojas do mesmo dono. | Da matriz à filial.
Seguradora vende o carro batido (SV 32). | Não é comércio.`);
  M("CPU.supr", `
Dois casos especiais de gasto. | Adiantamento e conta antiga.
Adiantamento para gasto que não segue o caminho normal. | Empenha antes.
Dinheiro entregue ao servidor, que depois presta contas. | R$ 1.000 para viagem.
Casos em que cabe. | Gasto eventual, em segredo ou de pouco valor.
Quem já tem dois adiantamentos não recebe outro. | Também não quem atrasou a prestação.
Dinheiro que sobrou volta. | Depende da data.
Cancela a despesa e a verba volta à dotação. | Devolveu R$ 200 em novembro.
Entra como receita do novo ano. | Devolveu em janeiro.
Despesas de exercícios anteriores. | Conta velha paga agora.
O fato é de ano que já acabou. | Promoção devida desde 2024.
Usa a verba deste ano, em elemento próprio (92). | É despesa orçamentária.
Precisa empenhar agora. | Reconhece a dívida e empenha.
Diferente da despesa de exercício anterior. | Compare.
Foi empenhado no ano certo. | Empenho de dezembro de 2026.
O pagamento não usa a verba do ano novo. | Paga em fevereiro.`);
  M("CG.dre", `
Mostra o lucro do período e para onde ele vai. | Regime de competência.
O que sobra das vendas após as deduções. | 1.000 − 320 = 680.
Cliente devolveu: tira. | Devolveu 50.
Desconto dado na nota: tira. | 30 no ato.
ICMS, PIS e Cofins sobre a venda: tira. | 240.
Do lucro bruto ao líquido. | Siga a ordem.
Receita líquida menos o custo do que foi vendido. | 680 − 400 = 280.
Vendas, administração, juros, ganhos avulsos. | 280 − 90 = 190.
Imposto de renda e contribuição social. | 190 − 60 = 130.
Debêntures, Empregados, Administradores, Partes beneficiárias, Fundos. | Cada uma sobre o que sobrou da anterior.
Erros comuns. | A banca troca o lugar.
O desconto por pagar cedo não reduz a receita. | 5% para pagar em 10 dias.
Não existe essa linha. | Incêndio: outras despesas.
Frete da compra é custo; o da venda é despesa. | Trazer x entregar.
Parte do lucro que fica guardada. | Ficam no patrimônio líquido.
Obrigatória, com teto de 20% do capital. | Lucro 100: 5.
Criada no estatuto, com fim e limite. | Para investir.
Para perda provável futura. | Risco de seca.
A soma das reservas de lucro não passa do capital, salvo contingências, incentivos fiscais e lucros a realizar. | Passou: aumenta capital ou distribui.
Parte do lucro paga aos sócios. | Quanto é o mínimo?
Se o estatuto não diz, metade do lucro ajustado. | (100 − 5) × 50% = 47,5.
O mínimo obrigatório já é dívida em 31/12. | O que passa dele fica no PL até aprovar.
Nova norma de apresentação, que divide o resultado em categorias. | Troca o CPC 26.
O principal da empresa e o que não cabe nas outras. | Venda de roupas.
Renda de aplicações que rendem à parte. | Aluguel de imóvel de renda.
Custo de obter dinheiro. | Juros do empréstimo.`);
  M("CEP.tit", `
Papel que vale dinheiro e circula. | Cheque.
Três ideias que dão segurança. | Quem recebe confia no papel.
Precisa ter o documento, com exceções digitais. | Sem o cheque, não executa.
Vale só o que está escrito nele. | Juro combinado de boca não conta.
Cada obrigação é separada; quem recebeu de boa-fé está protegido. | Compra desfeita: o banco ainda cobra.
Quatro mais cobrados. | Ordem ou promessa?
Uma pessoa manda outra pagar a um terceiro. | Três posições.
Eu prometo pagar. | Duas posições; não tem aceite.
Ordem ao banco; paga-se ao apresentar. | Pré-datado: o banco paga, mas cabe dano moral.
Só nasce de venda ou serviço de verdade. | Sem venda: duplicata fria.
O que se faz no título. | Quatro atos.
O sacado concorda em pagar. | Assinou a letra.
Passa o título a outro. | Assina no verso.
Terceiro garante. Vale mesmo se a dívida do avalizado cair. | O pai avaliza.
Prova em cartório que não pagou. | Permite cobrar os endossantes.
Tempo para executar. | Depois, há outras ações.
Contra o devedor da letra, promissória e duplicata, do vencimento. | Venceu em 1º/3/2026: até 1º/3/2029.
Contra quem endossou, do protesto. | Regresso do portador.
Do fim do prazo de apresentação: 30 dias na praça, 60 fora. | Cheque da mesma cidade: 30 dias + 6 meses.`);
  M("PT.conc", `
Uma palavra se ajusta à outra. | “As casas são altas.”
O verbo segue o sujeito. | Pessoa e número.
Procure a palavra principal do sujeito. | “A lista de nomes sumiu.”
No sentido de existir, não vai ao plural. | “Há vagas”; “Houve erros”.
Passiva: concorda. Indeterminado: singular. | Vendem-se casas; precisa-se de pedreiros.
Duas formas são aceitas. | Três casos.
Singular ou plural. | “A maioria dos alunos saiu” ou “saíram”.
Se o sujeito vem depois, soma ou segue o mais próximo. | “Chegou o pai e o filho” ou “chegaram”.
Pode seguir o número ou o termo. | “20% da turma faltou” ou “faltaram”.
O adjetivo segue o substantivo. | Gênero e número.
É adjetivo. | “Seguem anexas as notas.”
Como advérbio, não mudam; como adjetivo ou numeral, mudam. | “Meio cansada”; “meia hora”; “bastantes livros”.
Sem artigo, não varia; com artigo, varia. | “É proibido entrada”; “é proibida a entrada”.`);
  M("TI.dw", `
Grande depósito de dados para análise. O data mart é a parte de um setor. | Vendas de dez anos.
Quatro marcas de Inmon. | Decore.
Organizado por tema, não por sistema. | “Vendas”, “clientes”.
Padroniza dados de várias fontes. | M/F e 1/2 viram um padrão.
Guarda a história. | Preço de cada mês.
Em regra só se carrega e consulta, não se altera. | A venda antiga fica.
Desenho dimensional. | Tabelas de dois tipos.
Guarda o que se mede. | Valor e quantidade vendida.
Guarda por que olhar. | Data, loja, produto.
Estrela: dimensões em uma tabela só. Floco: divididas. | Floco separa cidade de estado.
Operações para analisar. | Como girar um dado.
Vai do geral ao fino; roll up faz o contrário. | Do ano para o mês.
Fixa um valor de uma dimensão. | Só 2026.
Corta em mais de uma dimensão. | 2026 e 2027, DF e GO.
Como se monta. | Carga e método.
Extrair, transformar e carregar. | Tira do caixa, limpa, grava.
Primeiro o depósito geral, depois os setores. | De cima para baixo.
Primeiro os setores, que juntos formam o todo. | De baixo para cima.`);
  M("DT.fed", `
Impostos da União. | IR, IPI, IOF e outros.
Servem para regular a economia. | O Executivo muda a alíquota dentro da lei.
Importação, exportação e operações financeiras: valem na hora. | Sobe hoje, cobra hoje.
Não espera o ano, mas espera noventena. | Subiu em 1º/3: vale em 30/5.
Regras próprias de cada um. | Três exemplos.
Espera o ano seguinte, não os 90 dias. | Lei de dezembro vale em janeiro.
Metade vai ao município; tudo, se ele fiscalizar. | R$ 100: 50 ou 100.
Grandes fortunas: exige lei complementar e nunca foi criado. | Está só no papel.
Parte vai aos outros entes. | Dinheiro repartido.
Imposto de Renda, de produtos industrializados e Seletivo. | De R$ 100, 50 saem.
Fundo dos estados e do DF. | De R$ 100: R$ 21,50.
Fundo dos municípios, já com os três adicionais. | De R$ 100: R$ 25,50.
Situação especial. | Faz papel de estado e município.
Recebe dos fundos de estados e de municípios. | Duas entradas.
Não tem municípios: fica com tudo. | IPVA e ICMS inteiros.`);
  M("DC.rem", `
Ações para defender direitos. | Escolha pelo problema.
Liberdade de andar. | Preso ou ameaçado.
Grátis, sem advogado, qualquer pessoa pede. | A mãe pede pelo filho.
Informação sobre mim. | Em banco público.
Para ver, corrigir ou explicar. Não serve para dado de outro. | Meu cadastro errado.
Só cabe se houve recusa ou demora. | Pediu e o órgão negou.
Fato provado por documento. | Não há testemunhas.
Quando não cabe habeas corpus nem habeas data. | Aprovado que foi eliminado sem motivo.
Conta do dia em que soube do ato. | Perdeu o prazo: usa ação comum.
A Constituição dá o direito, mas falta regra. | Omissão.
O juiz fixa como usar o direito até a lei vir. | Aposentadoria especial do servidor.
Patrimônio público, moralidade, ambiente, cultura. | Não é interesse próprio.
Anula o ato que causa dano. | Obra superfaturada.
Precisa de título de eleitor; empresa não pode. | Grátis, salvo má-fé.`);
  M("MAT.desc", `
Resume um conjunto de números. | Notas de uma turma.
Onde está o centro. | Média, mediana, moda.
Valor extremo a puxa. | 1, 2, 3, 94: média 25.
O valor do meio não liga para extremos. | 1, 2, 3, 94: 2,5.
Dividem os dados em quatro partes. | Q1 deixa 25% abaixo.
Quanto os dados se espalham. | Turmas de mesma média.
Média dos desvios ao quadrado. | 2 e 4: média 3; variância 1.
Raiz da variância, na unidade dos dados. | Variância 9: desvio 3.
Coeficiente de variação: desvio ÷ média. | 3 ÷ 30 = 10%.
Mexer em todos os dados. | O que muda?
A média muda, o espalhamento não. | +10 para todos.
O desvio multiplica por k. | Dobrou: desvio 2×, variância 4×.
Como os dados se distribuem. | Simétrico ou torto.
Cauda à direita: média maior que mediana. | Poucos salários altos.
Fora de Q1 ou Q3 mais 1,5 vez a distância entre eles, é ponto atípico. | Q1 10, Q3 20: acima de 35.`);
  M("CC.equiv", `
Fábrica que não para, com produto igual. | Tinta, cimento.
Transforma peças pela metade em peças inteiras. | 10 pela metade = 5 inteiras.
Soma as prontas com as inacabadas vezes o quanto já andaram. | 80 + 20 × 50% = 90.
Custo do mês dividido pelas unidades equivalentes. | 900 ÷ 90 = 10.
Prontas mais em processo deve dar o custo total. | 800 + 100 = 900.
Se já havia peças do mês anterior. | Dois métodos.
Termina primeiro as antigas; conta só o que faltava nelas. | Estavam a 40%: conta 60%.
Mistura custo antigo e novo. | (100 + 900) ÷ total.
A fábrica se divide em setores. | Facilita controlar.
Onde o produto passa. | Corte, costura.
Apoia os outros. | Manutenção, limpeza.
Passar o custo do apoio à produção. | Três jeitos.
Vai só aos de produção, ignorando os outros apoios. | Limpeza para corte e costura.
Um apoio passa aos outros e se fecha. | Limpeza, depois manutenção.
Considera que os apoios se atendem. | Resolve com equações.`);
  M("DF.divida", `
Limites para o ente se endividar. | LRF.
Nomes que a lei define. | Leia com calma.
Dívida com prazo maior que um ano, e a de até um ano se entrou no orçamento. | Empréstimo de 10 anos.
Dívida em papéis emitidos. | Tesouro Direto.
Reconhecer dívida conta como operação de crédito. | Parcela dívida antiga.
Quanto se pode dever. | Compara com a receita corrente líquida.
Fixa por resolução, por proposta do presidente. | Resolução 40/2001.
Teto de estados e DF: duas vezes a receita; municípios: 1,2. | Receita 30 bi: até 60 bi.
Passou: tem um ano para voltar, cortando ao menos 1/4 do excesso no primeiro quadrimestre. | Excesso de 8: corta 2.
Não se endividar para custear o dia a dia. | Empréstimo é para obra.
Empréstimos do ano não passam das despesas de capital. | Capital 100: até 100.
Crédito suplementar ou especial com fim preciso, aprovado assim. | Mais da metade dos membros.
Antecipação de receita: empréstimo curto para falta de caixa. | Espera o IPTU entrar.
Só a partir do décimo dia do ano e paga até essa data. | Pegou em fevereiro, paga em dezembro.
Proibida no último ano de mandato do chefe do Executivo. | 2026, para governador.
Fim de mandato sem deixar conta. | Vale para cada Poder.
De maio a dezembro do último ano. | 1º/5 a 31/12.
Só assume obrigação que possa pagar ou que deixe dinheiro para pagar. | Contrato em junho: deixa o caixa.`);
  M("ECO.moeda", `
Dinheiro e subida geral de preços. | Tudo fica mais caro.
O que se aceita para pagar. | Real, saldo em conta.
Três funções. | Compro, comparo preços, guardo.
Dinheiro na mão e depósito à vista. | R$ 50 no bolso e 200 na conta.
Quanto o banco multiplica; r é a parte guardada em reserva. | r de 20%: 1 ÷ 0,2 = 5.
Controla a quantidade de dinheiro. | Três ferramentas.
Parte do depósito que o banco não pode emprestar. | Sobe: menos crédito.
Empréstimo do Banco Central aos bancos. | Taxa sobe: menos dinheiro.
Vendeu título, recebeu dinheiro e tirou da rua. | Comprou: põe na rua.
Por que os preços sobem. | Três causas.
Muita gente querendo comprar. | Crédito fácil.
Produzir ficou mais caro. | Alta do petróleo.
Sobe hoje porque subiu ontem. | Aluguel com reajuste automático.
O que a inflação causa. | Em juros, imposto e emprego.
Juro acima da inflação. | (1,10 ÷ 1,05) − 1 = 4,76%.
Imposto pago depois vale menos. | Atraso de um mês com 10% de inflação.
Inflação maior com desemprego menor, só por um tempo. | No longo prazo não há troca.`);
  M("CPU.dvp", `
Mostra o que aumentou e diminuiu o patrimônio no ano. | Parecida com a DRE.
O saldo do período. | Superávit ou déficit patrimonial.
Aumentos menos diminuições. | 100 − 80 = 20.
O saldo entra no patrimônio líquido. | PL sobe 20.
Variações aumentativas. | Mesmo sem dinheiro.
Lançou, já conta. | IPTU de R$ 900.
Ganhou um bem. | Terreno de R$ 50 mil.
Vendeu por mais que o valor no livro. | 80 − 70 = 10.
Variações diminutivas. | Mesmo sem pagar.
Salários e encargos do mês. | Folha de dezembro.
Desgaste dos bens. | Não precisa de orçamento.
Usou o material do estoque. | 10 caixas de papel.
Troca de um item por outro. | Não aparece como resultado.
Entra dinheiro e entra dívida. | +100 e +100.
Sai dinheiro e entra carro. | −60 e +60.
O aumento já foi contado no lançamento. | Cliente pagou o IPTU.`);
  M("CEP.obr", `
Dever de dar, fazer ou não fazer algo a alguém. | Entregar o carro vendido.
Formas de obrigação. | Três cobradas.
Certa: aquele bem. Incerta: só gênero e quantidade. | Este cavalo; dez sacas.
Realizar um serviço. | Pintor contratado.
Cada devedor deve tudo; não se presume. | Dois devem 100: cobra 100 de um só.
Trocar uma das partes. | Regras diferentes.
Cessão: não precisa de aceite, mas o devedor deve ser avisado. | Vendi meu crédito ao banco.
Assunção: só com acordo de quem recebe; silêncio é recusa. | Meu irmão assume minha dívida.
Acabar sem o pagamento comum. | Três casos.
O credor aceita outra coisa. | Devia 500, entrega a bicicleta.
Cria dívida nova no lugar da antiga. | Troca cinco boletos por um contrato.
Um deve ao outro: abate-se. | Devo 100, me deve 70: pago 30.
O que ocorre se falha. | Juros, perdas, multa.
Atraso que ainda serve ao credor. | Pagou dez dias depois.
Multa combinada; não passa do valor principal. | 10% se atrasar.
Sinal: quem deu e desistiu perde; quem recebeu e desistiu devolve com igual valor. | Deu 1.000: recebe 2.000.`);
  M("AP.mun", `
Membros da Federação, todos autônomos. | Nenhum manda no outro.
Distrito Federal: caso especial. | Sede em Brasília.
Aprovada por 2/3 da Câmara, em dois turnos. | 16 de 24.
Soma as competências legislativas dos dois. | Cobra ICMS e ISS.
Não pode ter municípios. | Tem regiões administrativas.
Civil, penal, militar e bombeiros: a União organiza e mantém. | O governador comanda, a União paga.
Cidade com prefeito e câmara. | Autonomia própria.
Votação da lei orgânica, com dez dias de intervalo. | 10 de 15 vereadores.
Só acima desse número de eleitores. | Cidade pequena: um turno.
Quem julga é o Judiciário do estado ou da União. | Prefeito vai ao Tribunal de Justiça.
Tem constituição própria. | 26 estados.
Fica com o que não foi dado aos outros. | Ônibus entre cidades.
Cria por lei complementar para juntar municípios vizinhos. | Grande São Paulo.
Surgir ente novo. | O povo é ouvido.
Lei federal com prazo, estudo de viabilidade, plebiscito e lei estadual. | Distrito que quer virar cidade.
Plebiscito e lei complementar federal. | Tocantins saiu de Goiás.`);
  M("PT.pont", `
Sinais que organizam a leitura. | Mudam o sentido.
Não separe o que depende um do outro. | Erro mais cobrado.
Não se põe vírgula entre os dois. | Errado: “Os alunos, saíram.”
Nem entre verbo e complemento. | Errado: “Comprei, um livro.”
Quando se usa. | Três casos comuns.
Termo longo que saiu do fim da frase. | “Ontem à noite, choveu.”
Chamado e explicação. | “Ana, venha”; “Brasília, a capital, cresceu”.
Marca verbo que foi cortado. | “Eu leio; ela, escreve cartas” não; “ela, cartas” sim.
Oração com “que” que fala de um nome. | A vírgula muda tudo.
Explica o grupo inteiro. | “Os alunos, que estudaram, passaram.”
Restringe a parte dele. | “Os alunos que estudaram passaram.”
Sinais menos usados. | Três.
Separa partes longas ou de uma lista. | Incisos de lei.
Apresenta lista, fala ou explicação. | “Levou tudo: roupa e livros.”
Destaca um comentário. | “Ele — meu irmão — ligou.”`);
  M("CC.compara", `
Formas de calcular o custo, lado a lado. | O mesmo dado, lucros diferentes.
Todo custo de fabricar vai para a peça. | Fixos e variáveis.
O aluguel da fábrica é dividido pelas peças. | 1.000 ÷ 100 = 10 cada.
Aceito pela contabilidade e pelo fisco. | Vai ao balanço.
Só o que varia vai para a peça. | Material, comissão à parte.
Vai inteiro ao resultado do mês. | 1.000 de aluguel de uma vez.
Ajuda a escolher. | Aceitar pedido extra?
Quem mostra lucro maior? | Olhe o estoque.
Parte do fixo fica guardada no estoque. | Sobraram 20 peças × 10: 200 a mais.
Produziu e vendeu o mesmo. | Lucros iguais.
Vendeu estoque antigo: o fixo guardado sai agora. | O variável mostra mais.
Dois métodos a mais. | Veja a diferença.
Reparte pelo que cada produto exige de tarefa. | Pedidos, inspeções.
Leva também despesas de venda e administração à peça. | Não vale para o balanço.`);
  M("TI.gp", `
Esforço para criar algo novo, com prazo. | Construir um sistema.
O que é um projeto. | Difere da rotina.
Tem começo e fim. | A folha mensal não é projeto.
Entrega algo próprio. | Uma ponte.
Documento que autoriza e nomeia o gerente. | Abre o projeto.
Definir o caminho. | Escopo, prazo, custo.
Estrutura analítica: divide a entrega em partes. | Casa: base, parede, teto.
Sequência mais longa; atrasou uma, atrasa tudo. | Folga zero.
Estima com três números: (O + 4M + P) ÷ 6. | (2 + 4×4 + 12) ÷ 6 = 5 dias.
Ver se está no rumo. | VA é o valor do que foi feito.
Contra o planejado: negativo é atraso. | 40 − 50 = −10.
Contra o custo real: negativo é gasto demais. | 40 − 45 = −5.
Entrega em partes, com ajuste constante. | Mostra ao cliente cedo.
Dono do produto, Scrum Master e desenvolvedores. | Não há gerente no time.
Ciclo fixo que gera algo pronto. | Duas semanas.
Quadro que limita o trabalho em andamento. | A fazer, fazendo, feito.`);
  M("MAT.comb", `
Contar sem listar. | Quantas senhas existem?
Todos os itens entram. | Muda só a ordem.
Multiplica do n até 1. | 4 pessoas: 4×3×2×1 = 24.
Divide pelo fatorial dos repetidos. | ANA: 3! ÷ 2! = 3.
Um lugar fica fixo. | 4 na mesa redonda: 3! = 6.
Escolhe só alguns. | A ordem muda algo?
Trocar a ordem dá outro caso. | Ouro e prata entre 5: 5×4 = 20.
Trocar não muda. | Dupla entre 5: 20 ÷ 2 = 10.
Atalhos. | Três úteis.
Escolha seguida multiplica; alternativa soma. | 3 camisas e 2 calças: 6.
Conte tudo e tire o que não quer. | Senhas de 2 dígitos com algum 7: 100 − 81 = 19.
Cole os dois como um só. | A e B juntos entre 4: 3! × 2 = 12.`);
  M("DF.lrftransp", `
Mostrar as contas ao público. | Portal com gastos em tempo real.
Relatório Resumido da Execução Orçamentária. | Visão geral.
Sai até 30 dias após cada bimestre. | Janeiro e fevereiro: até 30/3.
Um só para todos os Poderes. | Publica o Executivo.
Compara previsto e feito. | Previu 100, entrou 90.
Relatório de Gestão Fiscal. | Olha os limites.
Sai até 30 dias após cada quadrimestre. | Janeiro a abril: até 30/5.
Cada um faz o seu. | Câmara, Tribunal, Ministério Público.
Pessoal, dívida, garantias, crédito. | Gasto de pessoal: 45% da receita.
O que perde quem não publica. | Até publicar.
Não recebe transferência voluntária, salvo saúde, educação e assistência. | Convênio para praça.
Não contrata empréstimo, salvo para refinanciar a dívida principal. | Fica sem financiamento.
Tribunal de Contas acompanha. | Avisa antes do limite.
Aviso ao passar desse ponto do limite. | Limite de 49%: 44,1%.
Já traz proibições: aumento, cargo novo, hora extra. | 95% de 49% = 46,55%.`);
  M("DC.ctrl", `
Verificar se a lei respeita a Constituição. | Lei contrária cai.
O defeito da norma. | Onde está o erro?
Erro no modo de fazer. | Deputado propõe o que é só do governador.
Erro no conteúdo. | Lei que cria pena perpétua.
Faltou fazer a lei. | Direito sem regra há anos.
Dentro de um caso comum. | Vale entre as partes, em regra.
O juiz deixa de aplicar a lei ali. | Ação para não pagar taxa.
No tribunal, só a maioria absoluta do plenário ou órgão especial declara. | Turma sozinha não (SV 10).
Ação direta no STF, que vale para todos. | Só autores da lista do art. 103.
Ação direta de inconstitucionalidade. Lei municipal não entra. | Lei do DF: só a de tipo estadual.
Ação declaratória: confirma a lei. | Precisa de dúvida entre juízes.
Descumprimento de preceito: quando não cabe outra. | Lei municipal ou anterior a 1988.
Votos e efeitos. | No STF.
Maioria absoluta para declarar, com oito presentes. | 6 de 11.
Dois terços podem adiar o efeito. | Vale só de 2028 em diante.
O Congresso pode fazer nova lei igual. | Vincula juízes e Administração.`);
  M("CDF.geo", `
Natureza e população do Distrito Federal. | Planalto Central.
Relevo e solo. | Alto e plano.
Área; é a menor unidade da Federação. | Cabe quase 4 vezes em Sergipe.
Terreno alto e plano, entre 1.000 e 1.300 m. | Boa para agricultura com máquina.
Solo fundo, ácido e pobre. | Corrige com calcário.
Duas estações e uma vegetação. | Chuva e seca.
Umidade pode ficar abaixo de 20%. | Queimadas em agosto.
Árvore torta, casca grossa, raiz funda. | Pequi, ipê.
Divide três grandes bacias. | Águas Emendadas liga duas.
Recebe a maior parte dos rios. | Paranoá, São Bartolomeu.
Ao norte. | Rio Maranhão.
A leste. | Rio Preto.
Maior sistema de água. | Lago a oeste, na divisa com Goiás.
População e economia. | Dados recentes.
3.009.996 na estimativa de 2026. | 2.817.381 no Censo de 2022.
Regiões administrativas, com duas criadas em 2026. | 26 de Setembro e Ponte Alta.
Cerca de 95% da economia. | Só o governo é 42%.`);
  M("DA.contr", `
Acordo do governo com regras de direito público. | Empresa que limpa a escola.
O governo tem força extra. | Cláusulas exorbitantes.
Aumenta ou reduz sozinho até 25%; reforma, aumento até 50%. | 100 mil: até 125 mil.
Encerrar antes, com motivo e defesa. | Empresa abandonou a obra.
Aplica sanção sem ir ao juiz. | Multa por atraso.
Formalidades. | Três básicas.
Verbal só em compra pequena de pronto pagamento. | Trocar uma lâmpada.
Publicar no portal nacional para ter efeito. | 20 dias úteis; 10 na contratação direta.
Até 5%; 10% se complexo; 30% em obra de grande vulto com seguro. | 100 mil: 5 mil.
Manter a conta justa. | Três instrumentos.
Corrige pela inflação, após um ano do orçamento. | Índice de 4%.
Custos de mão de obra dedicada. | Novo piso do vigilante.
Fato imprevisível, a qualquer tempo. | Aço dobrou de preço.
Do leve ao grave. | Há também advertência.
De 0,5% a 30% do contrato. | 100 mil: 500 a 30 mil.
Até três anos, só naquele ente. | DF puniu: vende a Goiás.
De três a seis anos, em todos os entes. | Documento falso.`);
  M("ECO.deficit", `
Déficit é o que falta no ano; dívida é o que se acumulou. | Falta 10 por ano: dívida cresce.
Três contas do governo. | O que entra em cada?
Receitas menos despesas, fora os juros. | 100 − 95 = 5 de superávit.
Inclui juros. | 5 − 20 = −15.
Conta só o juro acima da inflação. | Juro 20, inflação 12: 5 − 8 = −3.
Dois jeitos de achar o mesmo número. | NFSP: necessidade de financiamento do setor público.
Olha quanto a dívida mudou. | Banco Central.
Olha receitas e gastos. | Tesouro.
Tudo o que se deve. | Compara com o PIB.
Soma sem descontos. | Deve 100.
Desconta o que o governo tem a receber. | 100 − 30 = 70.
Se o juro passa do crescimento, a dívida pesa mais. | Juro 6%, PIB 2%: sobe sem superávit.
O que a inflação e o gasto fazem. | Três nomes.
Inflação corrói o imposto que chega atrasado. | Déficit aumenta.
Inflação corrói o gasto adiado. | Déficit parece menor.
Governo toma empréstimo, juro sobe e a empresa investe menos. | Expulsa o privado.`);
  M("CG.dfc", `
Mostra de onde veio e para onde foi o dinheiro. | Caixa de 10 para 25.
O que conta como dinheiro. | Saldo em banco também.
Aplicação de vencimento curto, contado da compra. | CDB de 60 dias.
Quase sem chance de mudar de valor. | Ações não entram.
Dinheiro da atividade principal. | Dois métodos.
Lista entradas e saídas. | Recebeu 100, pagou 70.
Parte do lucro e corrige o que não é caixa. | Lucro 20 + depreciação 10 = 30.
Dinheiro em bens e aplicações. | Futuro.
Comprar ou vender máquina. | −50.
Comprar parte de outra empresa. | −30.
Dinheiro de sócios e bancos. | Fonte de recursos.
Emissão de ações recebida em dinheiro. | +40.
Pegar ou pagar o principal. | +60 e −20.
Classificação incentivada pelo CPC para o pagamento aos sócios. | −15.
O que não aparece. | Só em nota.
Comprou sem mexer no caixa. | Terreno pago com ações.
É passar de um bolso a outro. | Do banco para CDB de 30 dias.`);
  M("CEP.func", `
Crimes de quem trabalha no serviço público, até sem salário. | Mesário também conta.
Usa o cargo para ficar com bem. | Público ou particular.
Apropria-se do que tem em mãos, desvia, ou furta com a facilidade do cargo. | Leva o notebook da repartição.
Descuido que ajuda outro. Pagar antes da sentença final livra; depois, reduz metade. | Deixou o cofre aberto.
Buscar ganho indevido. | Olhe o verbo.
Ordena: “tem de pagar”. | Fiscal exige R$ 5 mil.
Solicita, recebe ou aceita promessa. | Pede “um café”.
Deixa de agir. | Olhe o motivo.
Por interesse ou sentimento pessoal. | Não multa o amigo.
Chefe tem dó e não pune o subordinado. | “Coitado, deixa.”
Crimes na área de tributos. | Dois.
Cobrar tributo que sabe ou devia saber indevido, ou de modo vexatório. | Cobrança com humilhação.
Crime próprio do fiscal: exigir ou pedir para não lançar. | Auditor cobra para anular o auto.`);
  M("CPU.demo", `
Relatórios do fim do ano no setor público. | Lei 4.320 e manual.
Compara plano e realidade. | Previsto x feito.
Quanto se esperava e quanto entrou. | 100 e 110.
Quanto se podia e quanto se empenhou. | 100 e 95.
Receita arrecadada menos despesa empenhada. | 110 − 95 = 15 de superávit.
Mostra o dinheiro do ano. | Com o saldo.
Tudo o que entrou e saiu. | Orçamento e fora dele.
Valores de terceiros e restos a pagar. | Caução recebida.
Começa com o que havia e termina com o que ficou. | 20 + 15 = 35.
Mostra bens, direitos e obrigações. | Foto em 31/12.
Divisão pelo prazo. | 12 meses.
Divisão pela Lei 4.320: depende ou não de autorização no orçamento. | Prédio: permanente.
Ativo financeiro menos passivo financeiro; abre crédito adicional. | 50 − 30 = 20.
Movimento do caixa. | Três grupos.
Tributos e serviços do dia a dia. | +100 e −80.
Obras e venda de bens. | −15.
Empréstimos e pagamento da dívida. | +10.`);
})();
