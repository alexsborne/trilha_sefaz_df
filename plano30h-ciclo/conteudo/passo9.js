/* Explicação passo a passo dos pontos de tributação. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("LT.reforma", `
@troca|Cinco saem, três entram
| Sai | Entra | De quem
| PIS e Cofins | **CBS** | União
| ICMS e ISS | **IBS** | Estados, DF e municípios
| IPI, quase todo | **Imposto Seletivo** ocupa o papel de desestimular | União
**Oficina: peça de R$ 500 e conserto de R$ 300**
1. Hoje: ICMS sobre 500, ISS sobre 300, PIS e Cofins sobre os 800. Três fiscos, três regras.
2. Depois: IBS e CBS sobre 800. Uma regra.
3. Acaba a briga “é mercadoria ou é serviço?”.
ex: o aplicativo de música, que gerava dúvida entre ICMS e ISS, paga os dois novos sem discussão.
**Não mudam de nome nem de dono**: IR, IPVA, IPTU, ITBI, ITCD, contribuição previdenciária.
! O IPI não some por completo: continua para produtos que concorrem com a Zona Franca de Manaus.
! “IBS substitui PIS e Cofins” é a troca mais comum. Lembre: C**B**S é da União, com contri**b**uição no nome.
= Contribuição por contribuição, imposto por imposto.
§ EC 132/2023; LC 214/2025.
@gem|Gêmeos com pais diferentes
| | IBS | CBS
| Fato gerador, base, contribuinte | Iguais | Iguais
| Imunidades e créditos | Iguais | Iguais
| De quem é | Estados, DF, municípios | União
| Quem administra | Comitê Gestor e os entes | Receita Federal
| Tipo | Imposto | Contribuição
**Compra de R$ 1.000, com IBS de 17,6% e CBS de 10,4% (o IBS é hipótese)**
1. Base dos dois: 1.000.
2. IBS: 176. CBS: 104.
3. Total: 1.280.
**Por que dois, se são iguais?** Porque estados e municípios não quiseram depender da União para receber. O nome técnico é IVA **dual**.
ex: produto isento de um é isento do outro. Não existe “isento só de CBS”, salvo o que a Constituição separar.
! Crédito não se mistura: crédito de IBS paga IBS; crédito de CBS paga CBS.
= Mesma cara, contas separadas.
§ Constituição, arts. 149-B, 156-A e 195, V.
@fora|Por fora: o preço e o imposto ficam separados
| | ICMS, por dentro | IBS e CBS, por fora
| Preço sem imposto | 800 | 800
| Alíquota | 20% | 20%
| Conta | 800 ÷ 0,80 = 1.000 | 800 × 1,20 = 960
| Imposto | **200** | **160**
1. Por dentro: o imposto é parte do próprio preço, e incide sobre si mesmo.
2. Por fora: calcula-se sobre o preço limpo e soma.
ex: 20% por dentro equivale a 25% por fora: 200 ÷ 800. Por isso a alíquota do IBS parece alta: ela mostra o que antes ficava escondido.
**Conta com 28%**: produto de R$ 100. Imposto: 28. Paga-se 128.
**O que entra na base do IBS?** O preço e o Imposto Seletivo. Não entram o próprio IBS nem a CBS.
! “O IBS integra a base da CBS” está errado: um não entra na do outro.
= 100 mais 28 é 128. Sem truque.
§ Constituição, art. 156-A, § 1º, IX.
@dest|Destino: o imposto mora onde mora o cliente
**Loja de São Paulo vende geladeira de R$ 3.000 a João, do DF**
| | ICMS hoje | IBS
| São Paulo recebe | 7%: 210 | Nada, no fim da transição
| DF recebe | Diferença: 13% | Tudo
| Alíquota aplicada | Duas | A do **DF**
1. Onde o bem é entregue ou o serviço é consumido?
2. Usa-se a alíquota **desse** lugar.
3. O dinheiro vai para lá.
**Por que isso acaba com a guerra fiscal?** Se o imposto é do estado do comprador, não adianta oferecer desconto para a fábrica se mudar: a fábrica pagará igual onde estiver.
ex: município pequeno com muitos moradores e nenhuma fábrica passa a arrecadar.
! A transição da **partilha** é longa: até 2077 parte ainda se divide pela receita antiga. Mas quem paga já usa a regra do destino.
= Imposto acompanha a entrega.
§ Constituição, art. 156-A, § 1º, VII e § 5º, IV.
@aliq|Uma alíquota por ente, igual para tudo
| Quem | Faz
| Senado | Fixa a alíquota de **referência**
| DF, por lei | Fixa a sua, maior ou menor
| Se o DF ficar calado | Vale a de referência
**Alíquota de quem compra em Goiânia e em Brasília (hipótese)**
| | Estadual | Municipal | IBS
| Goiânia | 14% | 3,6% | 17,6%
| Brasília | 14%, do DF | 3,6%, do DF | 17,6%
1. O DF quer incentivar farmácias: pode baixar só a delas? **Não.**
2. Pode baixar tudo de 17,6 para 17? Sim, por lei.
ex: baixou 0,6 ponto: a compra de R$ 1.000 fica R$ 6 mais barata, em **todos** os produtos.
**E os alimentos com alíquota menor?** Vêm da Constituição e da lei nacional, iguais em todo o país.
! O Senado não fixa a alíquota do DF. Só a de referência.
! A alíquota **própria** exige lei, não decreto.
= Cada um escolhe um número, um só.
§ Constituição, art. 156-A, § 1º, V a VII e XII.
@is|Imposto Seletivo: o que faz mal paga mais
| Marca | Como é
| Alvo | Prejudicial à saúde ou ao meio ambiente
| Exemplos | Cigarro, bebida alcoólica e açucarada, veículo, aposta, minério
| Quantas vezes incide | **Uma**
| Dá crédito? | Não
| Quem fixa a alíquota | Lei **ordinária**
| Não alcança | Energia elétrica, telecomunicações, exportação
**Cerveja de R$ 100, IS de 20% e IBS + CBS de 28% (hipótese)**
1. IS: 20.
2. Base do IBS e da CBS: 100 + 20 = **120**.
3. IBS e CBS: 120 × 28% = 33,60.
4. Preço: **R$ 153,60**.
ex: sem o IS, seria R$ 128. A diferença de R$ 25,60 é o “desestímulo”.
**Minério é diferente**: a extração paga até 1%, mesmo se for exportado.
! O IS entra na base dos outros, mas não na **própria**.
! Criar o IS exigiu lei complementar. A **alíquota** é por lei ordinária.
= Uma vez, sem volta, sobre o que faz mal.
§ Constituição, art. 153, VIII e § 6º.
## 2
@data|Quando começa a cobrar: 1º de março de 2027
| Período | O que se paga
| 2026 | Teste: CBS 0,9% e IBS 0,1%, com compensação ou dispensa
| Até 28/2/2027 | PIS, Cofins e IPI, como antes
| Desde 1º/3/2027 | CBS cheia, IBS de 0,1% e Imposto Seletivo
**Venda de R$ 1.000 pela loja**
1. Em fevereiro de 2027: PIS e Cofins.
2. Em março: CBS de 10,4% = 104, mais IBS de 0,1% = 1.
3. O ICMS continua nas duas datas.
**De onde veio essa data?** A lei previa 1º de janeiro. Um acordo homologado no STF, em 21/12/2026, adiou para março.
ex: a data ainda depende do julgamento do Plenário. Se a prova vier depois, confira.
! Questão feita antes do acordo diz 1º/1/2027. Leia o que o item cita: a letra da LC 214 ou a situação atual.
= Janeiro na lei, março no acordo.
§ LC 214/2025; ADIs 8.053 e 8.071 do STF.
@trans|A escada do ICMS e do ISS
**Loja que deve R$ 1.000 de ICMS pela regra cheia**
| Ano | Fica | ICMS | O IBS
| 2028 | 100% | 1.000 | 0,1%
| 2029 | 90% | 900 | Sobe para cobrir 10%
| 2030 | 80% | 800 | Sobe
| 2031 | 70% | 700 | Sobe
| 2032 | 60% | 600 | Cobre 40%
| 2033 | 0 | **0** | Cheio
1. Alíquota de 20% em 2030: 20 × 0,8 = **16%**.
2. ISS de 5% em 2031: 5 × 0,7 = **3,5%**.
3. Benefício de ICMS: cai na mesma medida.
ex: o DF não perde arrecadação de uma vez: o que sai de um lado entra pelo outro.
! De 2032 para 2033 não há degraus de 50, 40, 30. Cai de 60% a zero.
! A redução é das **alíquotas**, multiplicando. 20% com queda de 10% é 18%, e não 10%.
= 90, 80, 70, 60, fim.
? ICMS de 12% em 2032: quanto fica? => 12 × 0,6 = 7,2%.
§ ADCT, arts. 128 e 129.
@red|Quem paga menos: 40, 70 ou zero
Cuidado: a lei fala em quanto se **reduz**. Você paga o resto.
**Alíquota padrão de 28% (hipótese), serviço de R$ 1.000**
| Reduz | Paga | Imposto | Quem
| Nada | 28% | 280 | Roupa
| 30% | 19,6% | 196 | Advogado, contador
| **60%** | 11,2% | 112 | Escola, saúde, alimentos
| 100% | 0 | 0 | Cesta básica nacional
1. Ache a redução.
2. 100 menos ela é o que se paga.
3. Multiplique: 28 × 0,40 = 11,2.
ex: o erro comum é cobrar 60% da escola: 16,8%. O certo é 40%: 11,2%.
**Regimes específicos** são outra coisa: combustíveis, bancos, imóveis, hotéis, bares têm **conta própria**, e não só um desconto.
! As exceções são nacionais. O DF não cria nem retira.
= Reduz 60, paga 40.
§ LC 214/2025; EC 132/2023, art. 9º.
@cash|Cashback: o imposto volta para o mais pobre
**Quem recebe**: família no Cadastro Único, com renda de até **meio salário mínimo por pessoa**.
| Conta | CBS devolvida | IBS devolvido
| Luz, água, esgoto, gás, telecomunicações | **100%** | 20%
| Outras compras | 20% | 20%
| Produto do Imposto Seletivo | Não | Não
**Conta de luz com R$ 10 de CBS e R$ 17 de IBS**
1. CBS: volta 10.
2. IBS: 17 × 20% = 3,40.
3. Devolução: **R$ 13,40**.
ex: compra de roupa com os mesmos valores: 2 + 3,40 = R$ 5,40.
**Por que devolver, em vez de isentar?** Isentar a luz ajudaria também o rico, que gasta mais. A devolução vai só a quem precisa.
O DF pode aumentar a **sua** parte: devolver, por exemplo, 50% do IBS.
! O limite é meio salário **por pessoa** da família, e não da família inteira.
= Paga na compra, recebe de volta.
§ LC 214/2025; Constituição, arts. 156-A, § 5º, VIII, e 195, § 18.
## 3
@cg|Comitê Gestor: o síndico do IBS
| Faz | Não faz
| Regulamento único | Criar alíquota
| Interpreta igual para todos | Fiscalizar no lugar do auditor
| Arrecada, compensa e distribui | Cuidar da CBS
| Julga o processo administrativo do IBS | Ser órgão da União
**Quem decide**: Conselho Superior com 27 representantes de estados e DF e 27 de municípios e DF.
1. Para aprovar pelo lado dos estados: maioria dos votos **e** mais de 50% da população.
2. Pelo lado dos municípios: maioria absoluta.
3. Precisa dos dois lados.
ex: 14 estados pequenos, com 30% da população, não aprovam sozinhos.
**Auto de R$ 50.000 de IBS em Brasília**
| Etapa | Quem
| Lavrou | Auditor do DF
| Julga a defesa administrativa | Comitê
| Fica com o dinheiro | Entes de destino
! O DF participa **dos dois lados**: como estado e como município.
= Regra, caixa e juiz administrativo. Fiscal, não.
§ Constituição, art. 156-B; LC 227/2026.
@fundo|Dois fundos, duas dores
| | Compensação de Benefícios | Desenvolvimento Regional
| Para quem | **Empresas** | **Estados e DF**
| Que dor | Perderam desconto de ICMS | Não podem mais atrair fábrica com desconto
| Quando | Paga de 2029 a 2032 | De 2029 em diante
| Quanto | R$ 160 bilhões | R$ 8 bi em 2029 até R$ 60 bi por ano, em 2043
1. É empresa com benefício **oneroso** e prazo certo? Primeiro fundo.
2. É governo querendo fazer infraestrutura ou apoiar a produção? Segundo.
Divisão do segundo: 70% pelos critérios do Fundo de Participação dos Estados e 30% pela população.
ex: a fábrica do EMPREGA-DF que perde R$ 20.000 em 2030 pede ao primeiro. O DF usa o segundo para fazer uma área industrial.
! O dinheiro dos dois é da **União**.
! O de Desenvolvimento Regional não pode ser dado como desconto de IBS: o IBS não aceita benefício local.
= Um conserta a promessa, outro substitui a guerra.
§ EC 132/2023, art. 12; Constituição, art. 159-A.
@part|Partilha: 49 anos para ninguém levar susto
Mudar o imposto da origem para o destino tira de uns e dá a outros.
**Estado X arrecadava 100 e, pelo destino, passaria a 70. Estado Y iria de 100 para 130.**
1. No começo, retém-se quase tudo do IBS e divide-se como antes: X recebe perto de 100.
2. A cada ano, a parte antiga diminui um pouco.
3. Em 2078, só vale o destino.
| Transição | Período | Quem sente
| Dos tributos (ICMS para IBS) | 2029 a 2032 | Empresa e consumidor
| Da **partilha** | 2029 a **2077** | Só os governos
ex: João compra uma geladeira em 2035: paga a alíquota do DF, normalmente. Por trás, parte ainda vai a outros entes.
Para onde vai a parte dos municípios (25% do IBS estadual)?
- 80% pela população;
- 10% por educação;
- 5% por ambiente;
- 5% igual para todos.
O DF não divide: fica com as duas partes.
! Não confunda 2033 (fim do ICMS) com 2077 (fim da transição da partilha).
= Contribuinte muda em 4 anos. Governo, em 49.
§ ADCT, art. 131; Constituição, art. 158, § 2º.
`);
  P("LT.lodf", `
@comp|Tributo do DF passa pela Câmara
1. Alguém apresenta o projeto.
2. A Câmara Legislativa vota.
3. O governador sanciona ou veta.
4. Vira lei.
| Quer mudar | Caminho
| Alíquota do ITBI | Lei
| Código tributário | Lei complementar
| Data de vencimento | Decreto
| Orçamento | Lei, só por projeto do governador
ex: ITBI de 3% para 2%: foi a Lei 7.635/2024, aprovada na Câmara. Numa compra de R$ 400.000, R$ 4.000 a menos.
**Projeto sobre tributo é só do governador?** O STF entende que não: deputado também pode propor lei tributária, mesmo de redução. O que é exclusivo do governador é a lei **orçamentária**.
**A Câmara faz papel duplo**: de assembleia (ICMS) e de câmara municipal (ISS).
! “Compete **privativamente** à Câmara, sem sanção do governador” está errado para tributos.
= Câmara vota, governador sanciona.
§ LODF, arts. 15 e 58.
@art31|Auditor lança, fiscaliza e arrecada
| Tarefa | Quem
| Lançar ICMS, ISS, IPVA | **Só** a carreira de auditoria tributária
| Fiscalizar esses tributos | Só ela
| Taxa ligada a **poder de polícia** (obra, vigilância) | Pode ser o órgão que fiscaliza
**Por que essa reserva?** Para a cobrança não depender de indicação política. A Constituição também trata a administração tributária como atividade essencial, de carreira específica.
1. É imposto? Auditor.
2. É taxa de polícia? Ressalva: o fiscal do órgão pode.
ex: o fiscal de obras cobra taxa de R$ 300 pela licença. Mas, se encontra a loja vendendo sem nota, avisa a Receita: ele não lança o ICMS.
**Terceirizar?** Empresa pode digitar ou manter sistemas, mas não lavrar auto.
! A palavra é **privativa**. Item que permite “delegar a servidor de outra carreira por portaria” está errado.
= Imposto, só auditor.
§ LODF, art. 31.
@codigo|Código tributário: 13 votos
| Tipo de lei | Votos | Com 24 deputados
| Ordinária | Maioria dos **presentes** | 13 presentes: 7 votos
| **Complementar** | Maioria dos **membros** | 13 votos, sempre
| Emenda à LODF | 2/3, em dois turnos | 16 votos
1. Maioria absoluta é mais da metade de **todos**: 24 ÷ 2 = 12, então 13.
2. Se só 15 foram à sessão, precisa de 13 desses 15.
ex: a LC 4/1994 é o código tributário do DF. Lei ordinária não pode mudar o que é reservado a ela.
**Toda lei de imposto do DF é complementar?** Não. As leis de ITBI (3.830) e IPVA (7.431) são **ordinárias**. O que a LODF reserva é o **código**.
! Não confunda com a lei complementar **nacional** (LC 87, LC 116), feita pelo Congresso.
= Código pede 13.
§ LODF, art. 75.
@adi|Benefício em ano de eleição: a proibição caiu
| | Antes | Desde junho de 2025
| Dar isenção no último ano da legislatura | Proibido pela LODF, art. 131, II | A proibição foi **derrubada** pelo STF
**Por que caiu?** O STF achou a proibição absoluta demais: o governo ficaria sem agir nem em uma crise. Já existem controles nacionais: LRF e, no ICMS, convênio.
1. A questão transcreve a proibição “segundo a LODF”? Veja a data e se menciona o STF.
2. Pede a situação atual? É possível conceder, com lei específica e cumprindo a LRF.
ex: em um ano eleitoral, a Câmara aprova isenção de IPTU para atingidos por enchente. Pela regra antiga, inválida. Hoje, possível.
! A **lei eleitoral** continua a limitar a distribuição gratuita de benefícios em ano de eleição. É outra norma.
= Último ano não é mais barreira da LODF.
§ LODF, art. 131, II; ADI 4.065 do STF.
@espec|Benefício fiscal: lei que fale só disso
| Ato | Vale?
| Decreto isenta IPTU de idosos | Não
| Lei sobre festas da cidade, com um artigo escondido dando isenção de ISS | Não
| Lei só sobre a isenção | Sim
| Lei que trata só daquele tributo | Sim
**Lei específica** cuida exclusivamente do benefício **ou** do tributo. A ideia é que os deputados saibam o que estão votando.
**Para o ICMS, some mais uma chave**
1. Convênio no CONFAZ.
2. Lei do DF.
Para todos, a **LRF** pede estimativa do que se perde e como compensar.
ex: isentar 1.000 idosos de R$ 900: R$ 900.000 por ano. O projeto precisa mostrar esse número.
! Alguns materiais citam quórum de dois terços na LODF para benefícios. Isso não foi confirmado no texto atual: leia o art. 131 antes da prova.
= Decreto não perdoa. Lei escondida, também não.
§ LODF, art. 131; Constituição, art. 150, § 6º; LRF, art. 14.
@inic|Orçamento: só o governador começa
| Lei | O que traz | Quem propõe
| PPA | Plano de quatro anos | Governador
| LDO | Regras para o próximo ano | Governador
| LOA | Quanto e onde gastar | Governador
**Um deputado quer R$ 1 milhão para uma creche**
1. Pode apresentar um projeto de LOA? Não.
2. Pode propor **emenda** ao projeto do governador? Sim, com as condições.
**E se o governador não enviar?** Ninguém o substitui na iniciativa. A Constituição e a LODF tratam do atraso como falha grave dele.
ex: o projeto do orçamento anual chega à Câmara até 15 de setembro, segundo o estudo consultado.
**A Câmara e o TCDF** fazem suas propostas parciais, mas o governador é quem junta e envia.
! Iniciativa exclusiva é para as leis de **orçamento**. Lei de tributo pode nascer de deputado.
= Deputado emenda, governador envia.
§ LODF, art. 71; Constituição, art. 165.
@ouro|Regra de ouro: não se endividar para pagar salário
**Regra**: dívida nova não pode passar das despesas de **capital** (obra, máquina).
| | Caso A | Caso B
| Empréstimos do ano | 80 milhões | 120 milhões
| Despesas de capital | 100 milhões | 100 milhões
| Pode? | Sim | Não: 20 milhões iriam para gasto comum
**Exceção**: créditos suplementares ou especiais, com finalidade precisa, aprovados pela Câmara por **maioria absoluta**: 13 votos.
ex: é como a família que toma empréstimo para comprar a casa (fica um bem), mas não para o supermercado.
1. Compare os dois números.
2. Passou? Só com crédito específico e 13 votos.
! O quórum é maioria **absoluta**, e não 2/3 nem maioria simples.
! A comparação é com despesa de **capital**, e não com a receita corrente.
= Dívida só para o que fica.
§ LODF, art. 151; Constituição, art. 167, III.
@emenda|Emenda ao orçamento: diga de onde tira
Três condições:
1. combinar com o PPA e a LDO;
2. indicar o recurso, só por **anulação** de outra despesa;
3. não tirar de: **pessoal, dívida, transferências obrigatórias**.
**Deputado quer R$ 1.000.000 para uma creche**
| Tirar de | Pode?
| Propaganda | Sim
| Reforma de prédio | Sim
| Salários | Não
| Juros da dívida | Não
| “Excesso de arrecadação que virá” | Não: não é anulação
ex: propaganda de 5 milhões cai para 4; a creche ganha 1. O total do orçamento não mudou.
Também se admite emenda para **corrigir erro** ou ajustar o texto.
! Regra geral: projeto exclusivo do governador não aceita aumento de despesa por emenda. No orçamento, aceita com esse rito, porque nada aumenta no total.
= Põe aqui, tira dali.
§ LODF, art. 150; Constituição, art. 166, § 3º.
@quor|Quórum: 7, 13 ou 16
**Câmara com 24 deputados**
| Assunto | Quórum | Votos
| Lei ordinária | Maioria dos presentes, com 13 na sessão | A partir de 7
| Lei complementar | Maioria absoluta | 13
| Derrubar veto | Maioria absoluta | 13
| Emenda à LODF | 2/3, dois turnos | 16 + 16
1. “Simples”: conte os presentes.
2. “Absoluta”: conte todos, metade mais um.
3. “Dois terços”: 24 × 2/3 = 16.
**Veto**: o governador tem 15 dias **úteis**. Calou? É **sanção**.
ex: projeto chega em 1º/3 e ele não se manifesta no prazo: vira lei.
Iniciativa popular: 1% do eleitorado, distribuído em três zonas.
! A Constituição Federal muda com **3/5**. A LODF, com **2/3**, como lei orgânica de município. A banca cruza.
= Presentes, metade mais um, dois terços.
§ LODF, arts. 70 a 75.
@tcdf|TCDF: parecer para um, julgamento para os outros
| Contas de | O TCDF | Quem julga
| Governador | Dá **parecer** | Câmara Legislativa
| Secretário, diretor, gestor | **Julga** | O próprio TCDF
| Quem recebeu dinheiro público | Julga | TCDF
1. É o chefe do Executivo? Parecer.
2. É outra pessoa que cuida de dinheiro público? Julgamento.
ex: diretor de escola compra R$ 50.000 em material que não chegou. O TCDF julga irregular, manda devolver e multa. A decisão vale como título para execução.
ex: as contas do governador recebem parecer pela rejeição. A Câmara pode aprovar mesmo assim, pelo voto.
**O TCDF é órgão do Judiciário?** Não. Auxilia a Câmara no controle externo, com autonomia. E não é subordinado a ela.
! “O TCDF julga as contas do governador” é o erro certo da banca.
= Governador: opinião. Gestor: sentença do Tribunal de Contas.
§ LODF, arts. 77 e 78; Constituição, art. 71.
`);
  P("LT.etica", `
@leis|Duas leis, dois assuntos
| Lei | Trata de
| **845/1994** | Código de **ética** da carreira
| **4.717/2011** | **Estrutura** da carreira: cargo único
Antes de 2011 havia três cargos: Auditor Tributário, Agente Fiscal Tributário e Fiscal Tributário. A lei juntou em um: **Auditor-Fiscal da Receita do DF**, com 1.000 cargos.
1. A questão fala em dever, conduta, comissão de ética? Lei 845.
2. Fala em cargo, quantidade, reestruturação? Lei 4.717.
ex: quem era Fiscal Tributário em 2010 passou a integrar a estrutura nova.
| Também valem para o auditor | Para quê
| LC 840/2011 | Regime do servidor: deveres e punições
| CTN | Lançamento e sigilo
| Lei 8.429 | Improbidade
! O texto integral das duas leis não pôde ser aberto nas fontes públicas usadas aqui. Leia no site da Câmara Legislativa antes da prova.
= 845 é conduta. 4.717 é cargo.
§ Leis 845/1994 e 4.717/2011 do DF.
@vinc|O auditor não escolhe a quem cobrar
1. Achou o fato gerador? Tem de lançar.
2. É amigo, pobre, simpático? Não muda.
3. Achou a lei injusta? Também não.
| Situação | Pode deixar de lançar?
| Viúva sem dinheiro, sem isenção na lei | Não
| Há isenção na lei, e ela cumpre | Sim, porque a lei manda
| Valor pequeno, com lei que dispensa cobrança | Conforme a lei
**Consequência**: deixar de lançar por pena gera responsabilidade funcional. Por dinheiro, crime.
ex: o auditor encontra R$ 5.000 de ICMS não pago na padaria do primo. Primeiro, ele nem devia estar no caso: há impedimento. Segundo, o imposto tem de ser lançado por outro.
Por que isso é **ético**, e não só legal? Porque tratar todos igual é o que dá valor ao tributo. Quem paga em dia seria o bobo da história.
! “Pode dispensar por equidade” está errado: o CTN proíbe usar a equidade para dispensar tributo.
= Achou, lançou.
§ CTN, arts. 3º, 108, § 2º, e 142, parágrafo único.
@sigilo|O que você viu no trabalho fica no trabalho
Sigilo cobre:
1. situação **econômica ou financeira**;
2. natureza e estado dos **negócios**;
3. do contribuinte **ou de terceiros**;
4. que o auditor soube **pelo cargo**.
| Conversa | Quebra o sigilo?
| “A padaria fatura R$ 80.000 por mês”, no churrasco | Sim
| “A empresa X está quase quebrando”, ao cunhado | Sim
| “A empresa X está em dívida ativa” | Não
| Explicar a lei do ICMS a um amigo | Não
ex: a informação é verdadeira e ninguém teve prejuízo. Mesmo assim houve quebra.
**Aposentou-se?** O dever continua, pelo que soube no cargo.
| Consequência | Onde
| Administrativa | Processo disciplinar
| Penal | Violação de sigilo funcional
| Civil | Indenização
! Consultar dados de famoso “por curiosidade” no sistema já é irregular, mesmo sem contar a ninguém.
= Soube pelo cargo, guarda.
§ CTN, art. 198.
@exc|O que se pode dizer
**Pode divulgar ao público**
| Informação | Exemplo
| Representação para fins penais | “O caso foi enviado ao Ministério Público”
| Dívida ativa | Lista de devedores com valor
| Parcelamento ou moratória | “A empresa parcelou”
| Benefício fiscal de **pessoa jurídica** | “Tem crédito presumido de 67%”
**Pode passar a certas pessoas**
| A quem | Condição
| Juiz | Requisição no interesse da justiça
| Autoridade administrativa | Processo aberto contra a pessoa, entrega com recibo
| Outro fisco | Lei ou convênio
ex: jornalista pergunta sobre a empresa X. O auditor pode dizer que ela deve R$ 200.000 em dívida ativa. Não pode dizer quanto vendeu em março.
1. Está na primeira tabela? Público.
2. Está na segunda? Só para aquela pessoa, com formalidade.
! Colega auditor curioso, sem ligação com o caso, não está em nenhuma tabela.
= Dívida, sim. Faturamento, não.
§ CTN, arts. 198, §§ 1º a 3º, e 199.
@imped|Família, amigo ou dinheiro: passe o caso
| Fiscalizado | O auditor
| Empresa da irmã | Afasta-se
| Empresa em que tem ações | Afasta-se
| Inimigo declarado | Afasta-se
| Loja onde compra pão | Pode atuar, em regra
1. Percebeu a ligação? **Avise** a chefia, por escrito.
2. Não espere que descubram.
3. Outro auditor assume.
ex: a empresa da irmã estava em ordem e o auditor a aprovou corretamente. Ainda assim errou: quem olha de fora não pode confiar.
**Por quê?** Imparcialidade precisa existir **e** parecer existir.
| Princípio | Liga-se a
| Impessoalidade | Não favorecer nem perseguir
| Moralidade | Agir com honestidade
! “Só há impedimento se houver prejuízo ao erário” está errado.
! Vale nos dois sentidos: autuar o inimigo com mais rigor também é falta.
= Tem laço, passa o laço adiante.
§ Constituição, art. 37; LC 840/2011.
@vant|Presente do fiscalizado: recuse e registre
**Durante a fiscalização, o dono da loja dá um relógio de R$ 3.000**
1. Aceitar já é falta, ainda que o auto saia certo.
2. Recuse.
3. **Registre** e comunique a chefia, para se proteger.
| Se aceitou | Pode responder por
| Ética | Censura, conforme o código
| Disciplina | Até demissão
| Improbidade | Enriquecimento ilícito, com dolo
| Crime | Lei 8.137, art. 3º, II, se ligado a deixar de lançar ou cobrar; corrupção passiva, em outros casos
ex: um cafezinho servido durante a visita não é vantagem. O limite é o que pode influenciar ou parecer influenciar.
**Precisa ter feito o favor?** Não. No crime, basta **pedir ou aceitar** a vantagem em razão da função.
! “Aceitou depois de terminada a fiscalização, então pode” está errado: a ligação com o cargo continua.
= Recusar, registrar, comunicar.
§ Lei 8.137/1990, art. 3º, II; Código Penal, art. 317; Lei 8.429/1992, art. 9º.
@conflito|Conflito de interesses: o risco já basta
**Conflito** é quando o interesse particular **pode** atrapalhar a decisão pública.
| Situação | Conflito?
| Auditor dá consultoria tributária a empresas do DF nas folgas | Sim
| Auditor é sócio de loja do DF que ele poderia fiscalizar | Sim
| Auditor dá aula de contabilidade em horário livre | Em regra, não
| Auditor escreve um romance | Não
1. A atividade particular cruza com a função?
2. Alguém poderia pagar pela atividade para agradar o cargo?
3. Um “sim” já é conflito.
ex: o auditor cobra R$ 5.000 por mês de consultoria a um atacadista. Nunca o fiscalizou nem o ajudou. É conflito mesmo assim: o atacadista compra acesso.
**Precisa de prejuízo?** Não. Nem de vantagem recebida.
| Conflito de interesses | Crime
| Basta o risco | Exige a conduta descrita na lei
! O item acrescenta “desde que comprovado dano ao erário”. Errado.
= Pode atrapalhar? Já atrapalhou.
§ Constituição, art. 37; LC 840/2011.
@indep|Um fato, vários processos
**Auditor recebe R$ 10.000 para não lançar R$ 100.000**
| Esfera | Quem julga | Pena possível
| Ética | Comissão | Censura
| Disciplinar | Administração | Demissão
| Improbidade | Juiz cível | Perda do cargo, multa
| Penal | Juiz criminal | Prisão de 3 a 8 anos
1. Correm ao mesmo tempo.
2. Uma não espera a outra.
3. Uma pena não desconta a outra, pois são de naturezas diferentes.
ex: a Administração demite em 2027. O processo criminal só acaba em 2030. Tudo certo.
**Quando o juiz criminal influencia os outros?**
| Absolvição penal por | Vincula?
| O fato **não existiu** | Sim
| O réu **não foi o autor** | Sim
| Falta de provas | Não
! A absolvição por falta de provas não devolve o cargo.
! “Punir nas quatro esferas é bis in idem” está errado.
= Cada balcão, sua senha.
§ LC 840/2011; Lei 8.429/1992; Código de Processo Penal, arts. 65 e 66.
`);
  P("AUD.efd", `
@danfe|O DANFE é a foto, a nota é a pessoa
| | NF-e | DANFE
| O que é | Arquivo digital | Papel com resumo
| Tem valor jurídico? | Sim | Não sozinho
| Para que serve | Documentar a venda | Acompanhar a carga e consultar
| Se perder | Continua no sistema | Imprime outro
**Barreira na estrada: caminhão com DANFE de R$ 50.000**
1. O auditor lê a chave de **44 números**.
2. Consulta o sistema.
3. Nota autorizada: segue.
4. Nota inexistente ou cancelada: o papel não vale nada. Mercadoria sem documento.
ex: ICMS de 20% sobre R$ 50.000 = R$ 10.000, mais multa.
O destinatário deve guardar o **arquivo** (XML), e não só o papel.
! “O DANFE substitui a NF-e para todos os efeitos” está errado.
! Creditar-se pelo DANFE de nota não autorizada é crédito indevido.
= Papel acompanha. Arquivo vale.
§ Ajuste SINIEF 7/2005.
@valid|Duas chaves: assinatura e autorização
| Chave | Quem | Garante
| Assinatura digital | Emitente | Foi ele, e ninguém alterou
| **Autorização de uso** | Fisco | Pode circular
1. A loja gera o arquivo.
2. Assina com certificado digital.
3. Envia ao fisco.
4. O sistema confere formato, cadastro e numeração, em segundos.
5. Autorizou: só agora a mercadoria sai.
**O que o fisco não conferiu?** Se o preço é verdadeiro e se a alíquota está certa.
ex: a loja usou 12% em vez de 20% numa venda de R$ 1.000. A nota foi autorizada. Dois anos depois, o auditor cobra os R$ 80 de diferença, com multa.
| Resposta do sistema | E agora
| Rejeitada | Corrige e reenvia, mesmo número
| Denegada | Problema cadastral; o número foi gasto
! “A autorização implica convalidação das informações” está errado.
= Autorizar é abrir o portão, não aprovar a conta.
§ Ajuste SINIEF 7/2005.
@canc|Cancelar: 24 horas e mercadoria parada
As **duas** condições juntas:
1. até 24 horas da autorização;
2. a mercadoria ainda **não saiu**.
| Situação | Cancela?
| 3 horas depois, caixa na loja | Sim
| 3 horas depois, caminhão já saiu | Não
| 30 horas depois, caixa na loja | Fora do prazo comum
**E se não der para cancelar?**
| Problema | Solução
| Cliente devolveu | Nota de **devolução**, com ICMS estornado
| Erro de dado secundário | Carta de correção
| Faltou valor | Nota complementar
ex: venda de R$ 1.000 com R$ 200 de ICMS. O cliente recusou na entrega: nota de entrada em devolução, e os R$ 200 se anulam.
**Para o auditor**: muitas notas canceladas no fim do dia são sinal de alerta. O cliente levou o produto e a venda sumiu?
! Cancelar não é apagar: o registro continua no sistema.
= Um dia, e parada.
§ Ajuste SINIEF 7/2005.
@cce|Carta de correção: só o que não mexe no imposto
| Quer corrigir | Pode?
| Transportadora | Sim
| Complemento do endereço | Sim
| Descrição incompleta, sem mudar o produto | Sim
| Alíquota, preço, quantidade | **Não**
| Trocar o comprador por outro | **Não**
| Data de emissão ou de saída | **Não**
1. Muda o valor do imposto? Não pode.
2. Muda **quem** comprou ou vendeu? Não pode.
3. Muda a data? Não pode.
4. Nada disso? Pode, em até 720 horas (30 dias).
ex: nota saiu com 10 caixas e foram 12. Não use a carta: emita nota **complementar** das 2 caixas, com o ICMS delas.
**Mais de uma correção?** A última deve reunir todas: vale a mais recente.
! Item clássico: carta para corrigir “destaque de ICMS a menor”. Errado.
= Detalhe, sim. Dinheiro, pessoa e data, não.
§ Convênio s/nº de 1970, art. 7º, § 1º-A; Ajuste SINIEF 7/2005.
@nfce|Cliente com CNPJ: só NF-e
| Venda | Documento, desde 4/5/2026
| Mercado a João, com ou sem CPF | NFC-e, modelo 65
| Mercado a uma empresa, com CNPJ | **NF-e**, modelo 55
| Fábrica a uma loja | NF-e
1. O comprador é consumidor final pessoa física, presente ou com entrega local? NFC-e.
2. Informou CNPJ? NF-e.
**Por que mudou?** A NFC-e é simplificada. A empresa que compra pode ter crédito ou retenção, e o fisco precisa dos dados completos.
ex: escritório compra R$ 200 de papel e pede “CNPJ na nota”. O caixa não pode mais emitir a NFC-e: emite a NF-e.
| | NF-e | NFC-e
| Papel | DANFE | DANFE com QR Code
| Uso | Geral | Varejo
! Antes de maio de 2026, era comum pôr CNPJ na NFC-e. Questão antiga aceita.
= CPF no caixa, NFC-e. CNPJ, NF-e.
§ Ajustes SINIEF 11/2025 e 43/2025.
@ecf|O velho emissor de cupom: X olha, Z fecha
Máquina lacrada no caixa, antes da NFC-e.
| Nome | O que faz | Zera o dia?
| Leitura **X** | Mostra o parcial | Não
| Redução **Z** | Fecha o dia | Sim
| Memória fiscal | Guarda os totais por anos | Nunca
**Um dia de loja**
1. 12h: leitura X mostra R$ 3.000.
2. 22h: redução Z mostra R$ 8.000 e fecha.
3. A memória fiscal grava 8.000, sem poder apagar.
ex: o auditor soma as 30 reduções Z do mês: R$ 240.000. A loja declarou 200.000. Diferença: R$ 40.000.
**Só uma Z por dia.** Falta de Z em um dia de loja aberta é indício.
| “ECF” pode ser | O que é
| Emissor de Cupom Fiscal | A máquina antiga
| Escrituração Contábil Fiscal | Declaração do IR das empresas
! Mesma sigla, coisas diferentes. Veja o contexto.
= X espia, Z encerra.
§ Convênio ICMS 85/2001.
## 2
@efd|EFD no DF: um arquivo, dois impostos
| Pergunta | Resposta
| O que é? | Livros fiscais em arquivo digital
| De quanto em quanto tempo? | Mensal
| Desde quando no DF? | **1º/7/2019**
| O que substituiu? | O Livro Fiscal Eletrônico
| O que tem de diferente? | Traz também o **ISS**
**Oficina, em março**
| Venda | Onde declara
| Peças, 5.000 | Bloco C
| Conserto, 3.000 | Bloco B
| Apuração do ICMS | Bloco E
Tudo no mesmo arquivo, com assinatura digital.
ex: sem movimento no mês? Entrega assim mesmo, com os blocos vazios.
**Por quê só no DF?** Porque só ele cobra ICMS e ISS ao mesmo tempo. Nos estados, o bloco do ISS não se usa.
| EFD | ECD
| Fiscal: ICMS, IPI, ISS no DF | Contábil: diário e razão
! A EFD é obrigação **acessória**. Entregar não quita, mas declarar constitui o crédito.
= Julho de 2019, ICMS e ISS juntos.
§ Decreto 39.789/2019; Ajuste SINIEF 2/2009.
@bloco|Os blocos pelas letras
| Bloco | Conteúdo | Como lembrar
| 0 | Cadastros | Início
| **B** | ISS | **B**rasília
| **C** | Mercadorias: notas | **C**ompras e vendas
| D | Transporte e comunicação | **D**eslocamento
| **E** | Apuração do ICMS | **E**xtrato
| G | Crédito do imobilizado | Bens da empresa
| **H** | Inventário | Estoque contado
| K | Produção e estoque | Fábrica
| 1 | Outras informações | Extra
| 9 | Encerramento | Fim
**Siga uma geladeira de R$ 2.000**
1. Comprou: bloco C, entrada, crédito de ICMS.
2. Vendeu por 3.000: bloco C, saída, débito.
3. Fim do mês: bloco E, débito menos crédito.
4. 31/12: sobrou uma no estoque? Bloco H.
5. Comprou uma máquina para a loja? Bloco G, 1/48 por mês.
ex: o auditor quer ver o crédito do imobilizado: vai direto ao G.
! Trocas comuns: H por K (H é a **contagem**, K é a **produção**), e C por E (C são as notas, E é a conta).
= B serviço, C nota, E conta, H estoque.
§ Guia Prático da EFD ICMS/IPI.
@ret|Retificar: três meses livres
**EFD de janeiro**
1. Mês da apuração: janeiro, encerrado em 31/1.
2. Terceiro mês depois: **abril**.
3. Até 30/4: corrige **sem pedir**.
4. Depois: precisa de autorização.
| Apuração | Livre até
| Janeiro | 30/4
| Março | 30/6
| Outubro | 31/1 do ano seguinte
ex: em 10/3, a loja percebe que esqueceu nota de venda de R$ 10.000 de janeiro. Envia arquivo novo, completo, e paga R$ 2.000 com multa de atraso e juros.
**Já está sob fiscalização daquele mês?** Não pode retificar para fugir. Acabou a espontaneidade.
! O arquivo retificador **substitui** o anterior inteiro. Não é um “complemento”.
! A retificação para declarar mais imposto não dispensa o pagamento.
= Três meses para arrumar sozinho.
§ Ajuste SINIEF 2/2009, cláusula décima terceira.
@cruz|Contar o estoque revela a venda sem nota
**Levantamento quantitativo**
| Passo | Unidades
| Estoque inicial | 100
| + Compras com nota | 500
| − Vendas com nota | 400
| **Deveria haver** | **200**
| Contado no inventário | 120
| **Faltam** | **80**
1. Faltou mercadoria: saiu **sem nota**.
2. 80 × R$ 50 = R$ 4.000 de receita omitida.
3. ICMS de 20%: R$ 800, mais multa.
**E se sobrasse?** Contou 250: 50 entraram **sem nota de compra**.
| Diferença | Indica
| Falta | Venda omitida
| Sobra | Compra omitida
ex: a loja alega que 10 quebraram. Tem laudo ou baixa registrada? Então são 70.
Outros cruzamentos: cartão de R$ 80.000 contra notas de R$ 50.000; notas emitidas contra o CNPJ e não lançadas.
! Use **quantidade** do mesmo produto, e não valores: preços mudam.
= Inicial mais compras menos vendas. Compare com a prateleira.
? Inicial 60, compras 300, vendas 280, contado 95. O que houve? => Deveria haver 80. Há 95: sobram 15, compradas sem nota.
§ Regulamento do ICMS; técnica de auditoria fiscal.
@pres|Caixa negativo não existe
**Livro caixa da loja**
| Dia 10 | R$
| Saldo inicial | 2.000
| Entradas registradas | 5.000
| Pagamentos | −12.000
| **Saldo** | **−5.000**
1. Pode sair mais dinheiro do que há na gaveta? Não.
2. Então entraram pelo menos R$ 5.000 que não foram registrados.
3. Presume-se **venda sem nota**.
ex: ICMS de 20% sobre 5.000: R$ 1.000, com multa.
| Sinal | O que presume
| Caixa com saldo **credor** (negativo) | Receita omitida
| **Passivo fictício**: dívida já paga ainda no livro | Pagou com dinheiro escondido
| Sócio “emprestou” 50.000 sem provar de onde | Receita omitida
**É certeza?** Não. O contribuinte pode provar o contrário: um empréstimo bancário que esqueceu de lançar.
! Em contabilidade, caixa é conta **devedora**. “Saldo credor de caixa” é o negativo, e não “muito dinheiro”.
= Gaveta não deve. Se deve, veio de fora.
§ Regulamento do ICMS; técnica de auditoria fiscal.
`);
  P("CG.merc", `
@cmv|CMV: o que saiu da prateleira
**CMV = estoque inicial + compras líquidas − estoque final**
| Passo | R$
| Tinha no começo | 50
| + Comprou | 300
| = Podia vender | 350
| − Sobrou | 70
| **= Saiu: CMV** | **280**
**Por que funciona?** Tudo que entrou e não está mais lá foi vendido (ou perdido).
1. Vendas de 500.
2. Lucro bruto: 500 − 280 = 220.
**Se o estoque final estiver errado?**
| Estoque final | CMV | Lucro
| Certo: 70 | 280 | 220
| Inflado: 100 | 250 | 250
ex: aumentar o estoque final em 30 aumenta o lucro em 30. É fraude comum em balanço. E, no ano seguinte, esse mesmo 30 vira custo.
! Compras aqui são **líquidas**: já sem ICMS recuperável, descontos e devoluções, e com o frete.
= Tinha, comprou, sobrou. O resto saiu.
? Inicial 80, final 60, CMV 420. Quanto comprou? => 420 = 80 + C − 60. C = 400.
§ CPC 16.
@desc|Desconto na nota ou desconto por pagar antes
| | Comercial | Financeiro
| Quando | Na hora da venda, **na nota** | Depois, ao pagar
| Tem condição? | Não | Sim: pagar antes
| Para quem vende | Dedução da receita | **Despesa financeira**
| Para quem compra | Custo menor | **Receita financeira**
**Compra de R$ 1.000, com 10% por volume e mais 2% se pagar em 5 dias**
1. Comercial: 1.000 − 100 = **900**. É o valor da nota e do estoque.
2. Pagou em 5 dias: 900 × 2% = **18**.
3. O estoque continua 900. Os 18 são receita financeira.
4. Saiu do caixa: 882.
ex: o vendedor registra receita líquida de 900 e despesa financeira de 18.
**E o abatimento?** Vem depois, por defeito ou atraso. Reduz o custo de quem comprou, como o comercial.
**No ICMS**: o desconto incondicional sai da base. O condicional não sai.
! O financeiro não altera o lucro **bruto**.
= Na nota, preço. No pagamento, finanças.
§ CPC 16; CPC 47; LC 87/1996, art. 13, § 1º, II, “a”.
@icms|ICMS dentro, IPI fora
**Mercadoria de R$ 1.000, ICMS de 18%, IPI de 10%**
| | Conta | Total da nota
| ICMS | 1.000 × 18% = 180, **já dentro** | 1.000
| IPI | 1.000 × 10% = 100, **somado** | **1.100**
1. O comprador paga 1.100.
2. O vendedor fica com 1.000 e entrega 180 ao estado. Sobram 820.
3. Os 100 de IPI vão para a União.
ex: produto que precisa render R$ 820 limpos: 820 ÷ 0,82 = 1.000. Não é 820 × 1,18 = 967,60.
**O IPI entra na base do ICMS?**
| Venda | Entra?
| Fábrica para loja **revender** | Não: base 1.000
| Fábrica para **consumidor final** | Sim: base 1.100, ICMS 198
! São três condições para o IPI ficar fora: entre contribuintes, para revenda ou industrialização, e fato gerador dos dois. Faltou uma, entra.
= Dentro não aparece na soma. Fora aparece.
§ Constituição, art. 155, § 2º, XI; LC 87/1996, art. 13.
@comerc|O comerciante: tira o ICMS, engole o IPI
**Nota: mercadoria 1.000 + IPI 100 = 1.100. ICMS de 180 dentro.**
1. Quanto pagou? 1.100.
2. O que volta como crédito? ICMS, 180. O IPI não volta: loja não é contribuinte dele.
3. Custo: 1.100 − 180 = **920**.
| Lançamento | Débito | Crédito
| Mercadorias | 920 | 0
| ICMS a recuperar | 180 | 0
| Fornecedores | 0 | 1.100
**Por que tirar o ICMS?** Porque ele será abatido do que a loja deve. Não é custo: é adiantamento.
ex: frete de R$ 50 na compra, sem crédito: custo sobe para 970.
Se a loja for do Simples, não aproveita o ICMS: custo de 1.100.
! Quem esquece o IPI responde 820. Quem esquece o ICMS responde 1.100. A banca põe os dois.
= Volta, não é custo. Não volta, é custo.
§ CPC 16, item 11.
@ind|A indústria: recupera os dois
**A mesma nota: 1.000 + IPI 100, ICMS de 180, para produzir**
1. Pagou: 1.100.
2. IPI volta: 100.
3. ICMS volta: 180.
4. Custo: 1.100 − 100 − 180 = **820**.
| Quem compra | ICMS volta? | IPI volta? | Custo
| Indústria, para produzir | Sim | Sim | 820
| Loja, para revender | Sim | Não | 920
| Escritório, para usar | Não | Não | 1.100
ex: a fábrica compra papel para o **escritório**: é uso e consumo. Custo de 1.100, sem crédito por enquanto.
**A pergunta é sempre a mesma**: o que vou fazer com isso, e que imposto vou dever depois? Só abate quem vai dever.
! “Indústria sempre recupera” está errado: depende do destino da compra.
! Se houver PIS e Cofins não cumulativos no enunciado, tire também.
= Vai virar produto? Tira os dois.
§ CPC 16, item 11; Constituição, art. 153, § 3º, II.
@frete|Frete: antes do estoque ou depois da venda?
| Frete de | Quem pagou | Vai para
| **Compra** | O comprador | Custo do estoque
| **Venda** | O vendedor | Despesa de venda
**Loja compra por 800, com frete de 40. Vende por 1.500 e paga 30 de entrega.**
1. Estoque: 800 + 40 = **840**.
2. Ao vender: CMV de 840.
3. Lucro bruto: 1.500 − 840 = **660**.
4. Frete de venda: −30, depois do lucro bruto.
5. Resultado: 630.
ex: se não vendeu ainda, os 40 estão no **estoque**, no balanço. Não são despesa.
Seguro da carga e descarregamento seguem o frete da compra.
| Sigla | Quem paga o frete
| CIF | Vendedor
| FOB | Comprador
! Frete da venda **não** muda o lucro bruto. O item afirma que muda.
! O frete da compra também pode ter ICMS recuperável: tire-o do custo.
= Trouxe para a loja: custo. Levou ao cliente: despesa.
§ CPC 16, itens 11 e 16.
## 2
@rl|Da receita bruta à líquida
| Linha | R$
| Receita bruta | 1.000
| − Devoluções | 50
| − Descontos na nota e abatimentos | 20
| − ICMS, PIS, Cofins, ISS | 200
| **= Receita líquida** | **730**
| − CMV | 400
| **= Lucro bruto** | **330**
1. Voltou mercadoria? Tira.
2. Baixou o preço? Tira.
3. Imposto sobre a venda? Tira.
4. Outra coisa? Não tira aqui.
| Não entra nas deduções | Onde vai
| Comissão do vendedor | Despesa de venda
| Frete da entrega | Despesa de venda
| Desconto por pagar antes | Despesa financeira
| Cliente que não pagou | Perda com crédito
ex: comissão de 50: receita líquida continua 730 e lucro bruto, 330.
! E o **IPI**? Se a questão parte do faturamento bruto, tire o IPI antes para chegar à receita bruta.
! As margens e percentuais, em regra, são sobre a **líquida**.
= Voltou, baixou, tributou.
§ Lei 6.404/1976, art. 187; CPC 47.
@dev|Devolução de venda: desfaça os três
**Venda de 1.000, ICMS de 180, custo de 400. O cliente devolveu 10%.**
| O que foi feito na venda | O que se desfaz
| Receita de 1.000 | Devolução de **100**
| ICMS a recolher de 180 | Volta **18**
| CMV de 400 | Volta **40** ao estoque
1. Receita líquida cai: 100 − 18 = 82.
2. CMV cai: 40.
3. Lucro bruto cai: 82 − 40 = **42**.
ex: conferindo: lucro bruto original de 1.000 − 180 − 400 = 420. Dez por cento: 42. Bate.
| Devolução de | Quem registra | Efeito
| Venda | Vendedor | Dedução da receita
| Compra | Comprador | Reduz as compras
! O estoque volta pelo **custo** (40), e não pelo preço (100).
! Devolução de venda não é **despesa**. Devolução de compra não é **receita**.
= Três lançamentos vão, três voltam.
§ CPC 16; CPC 47.
@apur|ICMS do mês: o que cobrei menos o que já paguei
**Março**
| | Base | ICMS a 18%
| Vendas | 1.000 | **180** a recolher
| Compras | 700 | **126** a recuperar
| **Pagar** | 180 − 126 | **54**
1. ICMS a recolher é **passivo**: devo ao estado.
2. ICMS a recuperar é **ativo**: tenho a abater.
3. No fim do mês, um cancela o outro: sobra 54 no passivo.
**E se comprei mais do que vendi?**
| Vendas | Compras | Saldo
| 180 | 216 | **36** de crédito para abril
O estado não devolve em dinheiro: passa para o mês seguinte.
ex: abril: débito de 200, crédito de 126, mais 36: paga 38.
! O saldo a pagar **não** é a despesa. Na demonstração do resultado, a dedução é de 180, o ICMS sobre **vendas**. Os 126 nunca foram custo.
! Vendeu isento? Lembre do estorno do crédito.
= Débito das vendas menos crédito das compras.
§ LC 87/1996, arts. 19 e 20.
@mark|Margem olha o preço, markup olha o custo
**Custo de 80, preço de 100, lucro de 20**
| Nome | Conta | Resultado
| Margem | 20 ÷ **100** | 20%
| Markup | 20 ÷ **80** | 25%
O lucro é o mesmo. Muda o divisor.
**Achar o preço**
| Quero | Conta | Preço
| Markup de 25% | 80 × 1,25 | 100
| Margem de 20% | 80 ÷ 0,80 | 100
| Margem de 25% | 80 ÷ 0,75 | 106,67
ex: “lucro de 40% sobre a receita líquida de 500”: lucro de 200, CMV de 300 (60%).
ex: “lucro de 40% sobre o **custo**”, venda de 500: custo = 500 ÷ 1,40 = 357,14.
1. Leia depois da palavra “sobre”.
2. “Sobre as vendas”: margem.
3. “Sobre o custo”: markup.
! Markup é sempre maior que a margem para o mesmo lucro, porque divide por um número menor.
= Margem no preço, markup no custo.
? Custo de 60, margem de 40%. Qual é o preço? => 60 ÷ 0,60 = R$ 100.
§ Matemática comercial.
`);
  P("CEP.8137", `
@a1|Art. 1º: só há crime se o tributo diminuiu
Dois pedaços precisam existir:
1. **fraude**: omitir, mentir, falsificar, usar nota fria;
2. **resultado**: tributo suprimido ou reduzido.
| Fato | Art. 1º?
| Vendeu 100.000 sem nota e deixou de pagar 20.000 | Sim
| Usou notas falsas de compra e pagou menos | Sim
| Mentiu, mas o fisco percebeu antes e nada se perdeu | Não: veja o art. 2º
| Declarou tudo certo e não pagou | Não: não houve fraude
Pena: **2 a 5 anos** e multa.
ex: compra notas frias de R$ 50.000 para gerar crédito de R$ 10.000: usa documento falso e reduz o ICMS. Incisos II e IV.
**Inciso V** é diferente: negar nota obrigatória já basta, e a Súmula Vinculante 24 não o alcança.
**Precisa de intenção?** Sim. Erro do contador, sem saber, não é crime: não há forma culposa.
! Suprimir é não pagar nada. Reduzir é pagar menos. Os dois servem.
= Mentira + imposto a menos.
§ Lei 8.137/1990, art. 1º.
@a2|Art. 2º: a tentativa já é o crime
| | Art. 1º | Art. 2º
| Precisa do prejuízo? | Sim | **Não**
| Nome técnico | Material | Formal
| Pena | 2 a 5 anos | 6 meses a 2 anos
| Espera o lançamento definitivo? | Sim, I a IV | Não
**Condutas**
1. Mentir **para** não pagar, ainda que não consiga.
2. Descontar imposto de outro e não repassar.
3. Cobrar comissão sobre incentivo fiscal.
4. Desviar o incentivo.
5. Usar programa que mostra uma conta ao fisco e outra ao dono.
ex: a empresa declara falsa perda de R$ 100.000, e o auditor descobre antes de aceitar. O DF não perdeu nada. Há crime do art. 2º, I.
ex: programa de caixa com “botão” que esconde vendas: só usá-lo já é crime, inciso V.
! Mentiu **e** conseguiu pagar menos? Art. 1º, mais grave. Não se somam os dois pelo mesmo fato.
= Conseguiu: 1º. Só tentou: 2º.
§ Lei 8.137/1990, art. 2º.
@a3|Art. 3º: o crime de quem está do outro lado do balcão
| Inciso | Conduta | Pena
| I | Sumir com livro ou processo, causando pagamento errado | 3 a 8 anos
| **II** | Pedir ou receber vantagem para **não lançar ou cobrar menos** | 3 a 8 anos
| III | Defender interesse privado perante o fisco | 1 a 4 anos
**Auditor pede R$ 10.000 para não lançar R$ 100.000**
1. É funcionário público? Sim.
2. O pedido é para não lançar tributo? Sim.
3. Art. 3º, II, e não corrupção passiva do Código Penal.
**Por quê?** Lei especial afasta a geral.
| Se fosse | Crime
| Policial pedindo para não multar | Corrupção passiva
| Auditor pedindo para não lançar | Lei 8.137, art. 3º, II
ex: o empresário recusou. O crime já estava completo no **pedido**.
E o particular que **oferece**? Corrupção ativa do Código Penal: o art. 3º não fala dele.
! O inciso II junta “exigir, solicitar, receber”. Por isso afasta também a concussão.
= Fiscal, tributo, vantagem: art. 3º.
§ Lei 8.137/1990, art. 3º.
@sv|Súmula Vinculante 24: primeiro a conta, depois o crime
O art. 1º exige tributo reduzido. Quem diz se houve tributo é o **fisco**. Enquanto ele decide, falta uma peça do crime.
| Momento | Pode denunciar pelo art. 1º, I a IV?
| Auditor lavrou o auto | Não
| Recurso no TARF | Não
| Decisão final: deve | **Sim**
| Decisão final: não deve | Nunca
**E a prescrição penal?** Só começa no lançamento definitivo.
ex: fato em 2022, auto em 2025, decisão final em 2028: o prazo penal começa em 2028.
**Exceções**
| Caso | Espera?
| Art. 1º, V (negar nota) | Não
| Art. 2º | Não
| Embaraço à fiscalização, outros crimes junto | Pode investigar antes
! O item diz “art. 1º, **I a V**”. Errado: é até o IV.
! Se a empresa ainda pode discutir na **Justiça** cível, isso não impede a ação penal, em regra: basta o fim no fisco.
= Lançamento definitivo abre a porta criminal.
§ Súmula Vinculante 24.
@icm|Declarou o ICMS e não pagou: às vezes é crime
A loja cobra o ICMS **dentro do preço**. O cliente pagou. Se ela fica com o dinheiro de propósito e sempre, apropria-se do que era do estado.
**O STF exige os dois**
1. **contumácia**: repetição, não um atraso;
2. **dolo de apropriação**: intenção de ficar com o valor.
| Caso, ICMS de R$ 10.000 por mês | Crime?
| Um mês, na crise | Não
| Três meses, mas pagou salários e negociou | Difícil: falta dolo
| 24 meses seguidos, e o dono comprou uma casa | **Sim**
Crime: art. 2º, II. Pena de 6 meses a 2 anos.
ex: 24 × 10.000 = R$ 240.000 cobrados dos clientes e não entregues.
**Por que não o art. 1º?** Porque ela **declarou**: não houve fraude.
Pistas de dolo: lojas em nome de laranja, venda abaixo do custo, patrimônio do dono crescendo.
! “O mero inadimplemento de ICMS declarado é crime” e “nunca é crime” estão ambos errados.
= Sempre e de propósito.
§ RHC 163.334 do STF; Lei 8.137/1990, art. 2º, II.
@pag|Pagou tudo, acabou o processo
| O que fez | Efeito penal
| Pagou **tudo** | **Extingue** a punibilidade
| Parcelou **antes** de o juiz receber a denúncia | **Suspende** o processo e a prescrição
| Parcelou depois | Não suspende, em regra
| Terminou de pagar o parcelamento | Extingue
**Dívida de R$ 200.000 com multa e juros**
1. Pagou em qualquer fase: extingue. Os tribunais aceitam até depois da condenação.
2. Parcelou em 60 vezes, antes da denúncia: tudo parado.
3. Deixou de pagar na 10ª: o processo volta a andar.
ex: é criticado por parecer que quem tem dinheiro escapa. Mas o objetivo da lei é trazer o tributo de volta.
**Compare**: no furto, devolver a coisa só **diminui** a pena.
! Precisa pagar **principal e acessórios**: só o imposto, sem multa e juros, não basta.
! O devedor **contumaz** assim declarado perdeu esses favores.
= Pagar apaga. Parcelar pausa.
§ Lei 10.684/2003, art. 9º; Lei 9.430/1996, art. 83.
@ctz|Devedor contumaz: sem a saída do pagamento
**Contumaz** não é quem está em dificuldade. É quem faz da dívida um modo de vida: valor alto, repetição e sem motivo justo.
| | Devedor comum | Contumaz declarado
| Pagou tudo | Extingue a punição | **Não** tem esse favor
| Parcelou | Suspende o processo | **Não**
| Recuperação judicial | Pode pedir | Sofre restrição
1. Precisa ser **declarado** em processo administrativo, com defesa.
2. Só depois perde os benefícios.
ex: rede de postos que troca de nome a cada dois anos e deixa R$ 50 milhões de ICMS para trás.
**Por que ser mais duro?** Quem não paga nunca vende mais barato e quebra o concorrente honesto.
A loja que atrasou por causa de uma enchente é contumaz? Não: há motivo e boa-fé.
! Dívida em discussão, suspensa ou parcelada em dia não faz alguém contumaz.
! “Inadimplente” e “contumaz” não são sinônimos.
= Dever por negócio não tem perdão fácil.
§ LC 225/2026.
@aum|Aumento de um terço até a metade
Três situações, ligadas aos crimes dos arts. 1º e 2º:
| Causa | Exemplo
| **Grave dano** à coletividade | Sonegação de milhões
| Praticado por **servidor** no exercício da função | Funcionário que ajuda na fraude
| Bem **essencial** à vida ou à saúde | Remédio, alimento
**Pena de 3 anos**
1. Um terço: 3 + 1 = 4 anos.
2. Metade: 3 + 1,5 = 4 anos e 6 meses.
3. O juiz escolhe entre esses limites, com motivo.
ex: laboratório vende remédio de câncer sem nota e sonega R$ 5 milhões: grave dano e bem essencial.
**Há também redução**: em quadrilha ou coautoria, quem conta tudo espontaneamente ganha menos **1/3 a 2/3**.
| | Aumenta | Diminui
| Quanto | 1/3 até 1/2 | 1/3 a 2/3
| Por quê | Mais grave | Colaborou
! A banca troca as frações: aumento até a **metade**, redução até **dois terços**.
= Dano, servidor, essencial: mais um terço ou mais.
§ Lei 8.137/1990, arts. 12 e 16, parágrafo único.
@ins|Insignificância: o valor que o fisco não persegue
Se o próprio governo não executa dívida pequena, não faz sentido prender por ela.
| Tributo | Limite aceito
| **Federal** | R$ 20.000
| Estadual ou do DF | Depende da **lei local**
| Contribuição previdenciária | O STF tem negado
**Sonegou R$ 15.000 de IR**: insignificante, em regra.
**Sonegou R$ 15.000 de ICMS do DF**
1. Não aplique os R$ 20.000 federais.
2. Existe lei do DF que dispense a execução até certo valor?
3. Compare com esse valor.
ex: se a lei local dispensasse até R$ 10.000 (hipótese), os R$ 15.000 não seriam insignificantes.
**Conta-se o quê?** O tributo, sem multa e juros.
Quem repete a conduta perde o benefício, em geral.
! Não é perdão da dívida: o DF continua cobrando os R$ 15.000 no caminho civil.
= Vinte mil é da União. O DF tem a sua régua.
§ Tema 157 do STJ; jurisprudência do STF.
`);
})();
