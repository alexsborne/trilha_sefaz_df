/* Explicação passo a passo dos pontos de tributação. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("DT.lanc", `
@def|Lançar é fazer a conta e dizer quem deve
A dívida nasce quando o fato acontece. Mas ninguém pode cobrar um valor que ainda não foi calculado. O lançamento faz isso.
1. Verifica se o fato aconteceu: João tem carro em 1º/1.
2. Acha a base: o carro vale R$ 50.000.
3. Calcula: 3% = R$ 1.500.
4. Diz quem deve: João.
5. Se houver infração, propõe a multa.
| Quem pode lançar | Quem não pode
| Autoridade administrativa: o auditor | O juiz, o banco, o contador
ex: o juiz percebe em um processo que faltou cobrar ICMS. Ele não lança: avisa o fisco.
O ato é **vinculado e obrigatório**: o auditor que vê a dívida não escolhe se lança. Deixar de lançar gera responsabilidade.
! Na homologação, quem calcula é o contribuinte. Mesmo assim, o CTN trata o lançamento como ato da autoridade, que confere.
= Fato, base, conta, devedor.
§ CTN, art. 142.
@nat|Declara a obrigação e constitui o crédito
São dois nascimentos, em dias diferentes.
| Dia | O que aconteceu | O que nasceu
| 1º/1 | João tinha o carro | **Obrigação**: já deve
| 20/1 | O DF lançou R$ 1.500 | **Crédito**: já pode ser cobrado
1. O lançamento **criou** a dívida? Não, ela é de 1º/1. Só a **declarou**.
2. O lançamento criou o poder de cobrar valor certo? Sim. **Constituiu** o crédito.
ex: pense na conta do restaurante. Você já deve ao comer. O garçom só pode cobrar depois de somar.
**Consequência prática**: como a dívida é de 1º/1, usa-se a lei de 1º/1, mesmo que mude em 10/1.
! “O lançamento constitui a obrigação tributária” está errado. Constitui o **crédito**.
= Fato faz a obrigação. Lançamento faz o crédito.
§ CTN, arts. 113, § 1º, 139 e 142.
@lei|O tributo usa a lei do dia do fato
**ICMS de uma venda de R$ 1.000 em 2024, lançado em 2027**
| Ano | Alíquota
| 2024 (fato) | 18%
| 2027 (lançamento) | 20%
1. Quando foi a venda? 2024.
2. Que alíquota valia? 18%.
3. Imposto: **R$ 180**, mesmo que aquela lei já esteja revogada.
E se a alíquota tivesse **caído**? A mesma coisa: vale a do dia do fato.
| Assunto | Qual lei
| Alíquota, base, contribuinte | Do fato gerador
| Multa | A mais leve, se o caso ainda não acabou
| Dólar da importação | Câmbio do fato gerador
ex: importou por US$ 1.000 com dólar a R$ 5. Lançou-se quando estava a R$ 6. Base: R$ 5.000.
! A banca mistura: diz que alíquota menor retroage. Só a **multa** menor retroage.
= Imposto olha para trás. Multa olha para a melhor.
§ CTN, arts. 143, 144 e 106.
@proc|Ferramenta nova pode olhar fato velho
Separe **quanto se deve** de **como se descobre**.
| Lei de 2027 que | Vale para fato de 2025?
| Aumenta a alíquota | Não
| Permite cruzar dados bancários | Sim
| Amplia os poderes do auditor | Sim
| Dá mais garantia ao crédito | Sim
| Torna o contador responsável pela dívida | **Não**
**Por quê?** Um radar melhor não muda o limite de velocidade. Ninguém tem direito a que a fiscalização seja ruim. Mas criar um novo devedor para trás seria surpresa.
ex: em 2027 o DF passa a receber as vendas de cartão. Descobre R$ 50.000 não declarados em 2025. Pode lançar, com a alíquota de 2025.
! A exceção é o ponto cobrado: garantia nova aplica-se, **exceto** para atribuir responsabilidade a terceiros.
= Radar novo, limite antigo.
§ CTN, art. 144, § 1º.
@mod|Três modalidades: veja quem trabalha
| Modalidade | Contribuinte | Fisco | Exemplo
| De ofício | Nada | Tudo | IPTU, IPVA
| Por declaração | Informa e depois paga | Calcula | ITBI
| Por homologação | Calcula e paga | Confere depois | ICMS, ISS, IR
1. O carnê já chega pronto? De ofício.
2. Você informa e espera o cálculo? Declaração.
3. Você calcula e paga antes de qualquer conferência? Homologação.
ex: a loja apura R$ 60.000 de débito e R$ 40.000 de crédito, paga R$ 20.000 no dia 20. O auditor só olhará anos depois: homologação.
Qualquer um deles pode virar **de ofício** se houver erro ou omissão. A loja declarou R$ 20.000 e devia R$ 30.000: o auditor lança os R$ 10.000.
! Arbitramento não é uma quarta modalidade. É um modo de achar a base.
= Fisco sozinho, os dois, ou você primeiro.
§ CTN, arts. 147, 149 e 150.
@tac|Homologação tácita: o silêncio de cinco anos
1. A loja calculou e pagou.
2. O fisco tem 5 anos, contados do **fato gerador**, para conferir.
3. Não disse nada? A conta está aceita. O crédito está extinto de vez.
| Data | Fato
| 10/3/2027 | Venda: fato gerador
| 20/4/2027 | Pagou R$ 800, mas devia R$ 1.000
| 10/3/2032 | Fim do prazo
| 11/3/2032 | Os R$ 200 não podem mais ser lançados
ex: o auditor descobre a diferença em 2033: tarde demais.
Antes da homologação, o pagamento já extingue o crédito, mas **sob condição**: pode ser revisto.
! Não vale para quem agiu com **dolo, fraude ou simulação**. Aí o prazo começa em 1º/1 do ano seguinte.
! O prazo é do fato gerador, e não do pagamento.
= Pagou, calou-se o fisco por 5 anos, acabou.
§ CTN, art. 150, §§ 1º e 4º.
@arb|Arbitrar é estimar quando não há em que confiar
**Loja sem livros nem notas**
1. O auditor pede documentos. Não existem ou são falsos.
2. Usa outros sinais: R$ 60.000 de compras no mês e margem comum do setor de 40%.
3. Vendas estimadas: 60.000 × 1,40 = **R$ 84.000**.
4. Aplica o imposto sobre isso.
5. A loja pode contestar, com prova.
| Pode arbitrar | Não pode
| Livros inexistentes | Só porque o auditor acha o valor baixo, sem processo
| Documentos falsos | Como castigo
ex: a loja mostra recibo de incêndio que destruiu R$ 20.000 de estoque. A estimativa é refeita.
! Não é multa nem modalidade de lançamento. É técnica para achar a base.
= Sem papel confiável, estima. Com defesa.
§ CTN, art. 148.
## 2
@alt|Depois de notificado, só três chaves mudam o lançamento
| Chave | Exemplo
| Impugnação do contribuinte | João mostra que o carro foi avaliado errado: 1.500 vira 1.200
| Recurso de ofício | O julgador cancelou valor alto; o tribunal revê
| Iniciativa do fisco, nos casos da lei | Descobriu fraude ou erro de fato
**Por quê?** Segurança: o contribuinte notificado não pode receber um novo valor a cada mês.
1. O prazo de cinco anos ainda está aberto? Se não, nem de ofício se revê para cobrar mais.
2. Há uma das três chaves? Então muda.
ex: o DF notificou IPTU de R$ 900. Um mês depois, um servidor acha “pouco” e manda R$ 1.100 sem fato novo. Não pode.
! Notificado não é imutável. É alterável **só** nesses casos.
= Reclamação, recurso ou erro previsto em lei.
§ CTN, arts. 145 e 149.
@erro|Errou o fato: revê. Mudou de ideia: só para frente
| | Erro de fato | Erro de direito
| O que é | O fisco não sabia a verdade | Sabia, mas interpretou de um jeito
| Exemplo | Casa de 200 m² cadastrada com 100 m² | Classificou o produto a 7% e agora acha que é 20%
| Pode cobrar o passado? | Sim | **Não**
**IPTU**
1. Área real descoberta: o dobro.
2. Lança a diferença dos anos ainda não decaídos.
**ICMS**
1. Em maio o fisco muda o entendimento.
2. Vendas até abril: ficam como estavam.
3. Vendas depois da mudança: regra nova.
ex: a loja vendeu R$ 100.000 em março a 7%, como o fisco aceitava. Não deve os 13 pontos de diferença, R$ 13.000.
! A proteção vale **em relação a um mesmo sujeito passivo**, para fatos posteriores à mudança.
= Não sabia: corrige. Sabia: respeita.
§ CTN, arts. 146 e 149, VIII.
@s436|Declarou: o crédito já existe
1. A loja entrega a declaração: “devo R$ 10.000”.
2. Não paga.
3. O DF precisa mandar um auditor lançar? **Não.** A declaração já constituiu o crédito.
4. Inscreve em dívida ativa e executa.
| Situação | O que corre
| Declarou 10.000 e não pagou | Prescrição: 5 anos para cobrar
| Devia 15.000 e declarou 10.000 | Sobre os 5.000 escondidos: decadência, 5 anos para lançar
ex: no segundo caso, os R$ 10.000 vão direto à cobrança; os R$ 5.000 precisam de auto de infração.
Consequências para quem declara e não paga:
- não há denúncia espontânea;
- não sai certidão negativa;
- não há defesa administrativa contra o próprio valor declarado.
! “O fisco deve notificar e lançar o valor declarado” está errado.
= Confessou, constituiu.
§ Súmula 436 do STJ.
@dec|Decadência: duas perguntas acham a data
Prazo de 5 anos para lançar. A dúvida é de onde contar.
1. O tributo é por homologação e houve **algum pagamento ou declaração**, sem fraude?
2. **Sim**: conte do fato gerador.
3. **Não**: conte de 1º de janeiro do ano seguinte.
**Fato gerador em 10/3/2027**
| Situação | Começa | Termina
| Pagou menos que devia | 10/3/2027 | 10/3/2032
| Não pagou nem declarou | 1º/1/2028 | 31/12/2032
| Pagou parte, mas com fraude | 1º/1/2028 | 31/12/2032
| IPTU, IPVA: de ofício | 1º/1 do ano seguinte | 31/12, cinco anos depois
ex: auto lavrado em 1º/9/2032. No primeiro caso é tarde. No segundo, ainda vale.
Lançamento anulado por **vício formal** (faltou assinatura)? Ganha mais cinco anos da decisão.
! Liminar que suspende a cobrança **não** para a decadência: o fisco deve lançar mesmo assim, sem multa.
= Pagou algo: do fato. Nada ou fraude: do ano novo.
? ISS com fato em 5/8/2026, sem declaração nem pagamento. Até quando se lança? => Começa em 1º/1/2027. Termina em 31/12/2031.
§ CTN, arts. 150, § 4º, e 173; Súmula 555 do STJ.
`);
  P("DT.ext", `
@remissao|Remissão, anistia e isenção: três perdões diferentes
| Nome | Perdoa | Efeito
| **Remissão** | A dívida, tributo ou multa já lançados | **Extingue**
| **Anistia** | A infração, antes de a multa ser lançada | **Exclui**
| **Isenção** | O tributo de fatos futuros | **Exclui**
**Linha do tempo**
1. Antes do fato: a lei dispensa o IPVA de táxis. Isenção.
2. Depois da infração, antes de lançar a multa: a lei esquece a infração. Anistia.
3. Depois do lançamento: a lei perdoa os R$ 800 devidos. Remissão.
ex: lei perdoa IPVA de 2020 já lançado, de até R$ 500 por carro: remissão.
Moratória, parcelamento e depósito não perdoam nada: só **suspendem**.
! Na dúvida, pergunte: o crédito já existia? Se sim e sumiu, foi extinto.
= Remissão mata o que nasceu. Anistia e isenção não deixam nascer.
§ CTN, arts. 156, IV, 172, 175 e 180.
@novas|Duas formas novas de extinção
A LC 236/2026 somou duas portas à lista do art. 156:
| Forma | Quando extingue
| Arbitragem | Sentença **favorável ao contribuinte**, transitada em julgado
| Mediação | Quando o acordo é **cumprido**
1. Na mediação, assinar não basta. Só o cumprimento encerra a dívida.
2. Na arbitragem, se o fisco ganha, a dívida continua: ainda falta pagar.
**Dívida de R$ 100.000, acordo de pagar R$ 80.000 em 4 meses**
| Mês | Pago | Crédito
| 1 | 20.000 | Existe
| 3 | 60.000 | Existe
| 4 | 80.000 | Extinto
ex: a empresa para no terceiro mês. O crédito não foi extinto e volta a ser cobrado, abatido o que pagou.
! Item “segundo o CTN” com lista antiga pode ter sido escrito antes de 2026. Veja a data.
= Árbitro deu razão ou acordo cumprido: acabou.
§ CTN, art. 156, com a LC 236/2026.
@dacao|Dação: só imóvel, e com lei
Dar um bem no lugar do dinheiro.
| Oferta | Aceita?
| Terreno, com lei do ente que permita | Sim
| Terreno, sem lei que regule | Não
| Carro | Não: é móvel
| Computadores que a repartição precisa | Não: são móveis
**Dívida de R$ 300.000**
1. Existe lei do ente que aceita imóveis? Sim.
2. Avalia-se o terreno: R$ 250.000.
3. Extingue-se R$ 250.000. Faltam R$ 50.000 em dinheiro.
ex: a empresa entrega o terreno, passa a escritura ao DF e paga a diferença.
**Isso contradiz “tributo é prestação em moeda”?** Não: a definição aceita valor que possa ser expresso em moeda, e a lei abriu só a porta do imóvel.
! “Dação em pagamento de bens **móveis e imóveis**” está errado.
= Terreno, sim. Carro, não.
§ CTN, art. 156, XI.
@parcela|Recibo da última não prova as anteriores
| | Direito civil | Tributário
| Recibo da parcela 5 | Presume pagas a 1 a 4 | Não presume nada
1. IPTU de R$ 1.200 em 6 parcelas de R$ 200.
2. João tem o recibo da sexta e não acha o da quarta.
3. O DF cobra a quarta. Pode? Sim: João precisa provar.
ex: João paga R$ 200 com multa de 10% e juros, ou encontra o comprovante no banco.
A mesma lógica vale entre tributos: ter pago o IPVA de 2027 não prova o de 2026.
E a multa? Também não substitui o tributo: pagou multa de R$ 100, ainda deve os R$ 500 do imposto.
! O item copia a regra do Código Civil. No CTN, é o contrário.
= Cada recibo prova só a si mesmo.
§ CTN, arts. 157 e 158.
@comp170a|Compensar crédito discutido: espere a decisão final
Compensar é acertar contas: devo 500, tenho 300 a receber, pago 200.
Exige:
1. **lei** do ente que autorize;
2. crédito **certo** (existe) e **líquido** (valor conhecido);
3. se está na Justiça, **trânsito em julgado**.
| Fase da ação | Pode compensar?
| Liminar favorável | Não
| Ganhou na primeira instância, com recurso | Não
| Decisão final | Sim
ex: a loja diz ter R$ 50.000 de ICMS a receber e ganhou em primeira instância. Compensa logo com o imposto do mês. Se perder o recurso, o DF ficou sem o dinheiro. Por isso a lei manda esperar.
! Compensação **não** é automática só porque os dois se devem, como é no direito civil. Precisa de lei.
! Súmula 213 do STJ: mandado de segurança pode **declarar o direito** de compensar. Isso não dispensa o trânsito em julgado.
= Sem lei, não. Sem decisão final, não.
§ CTN, arts. 170 e 170-A.
@restit|Pagou a mais: cinco anos para pedir
**IPVA de R$ 1.000 pago duas vezes em 10/3/2023**
1. Conte 5 anos do **pagamento**: até 10/3/2028.
2. Não precisa provar que reclamou na hora, nem que pagou por engano desculpável.
3. O DF negou em 5/2/2027? Há **2 anos** para a ação que anula a negativa: até 5/2/2029.
| Prazo | Para quê | De quando
| 5 anos | Pedir | Do pagamento
| 2 anos | Ir ao juiz contra a negativa | Da decisão
ex: pediu em 11/3/2028, um dia depois. Perdeu.
Na homologação (ICMS, ISS), também se conta do **pagamento antecipado**, e não da homologação. A antiga tese dos “cinco mais cinco” acabou.
A devolução vem corrigida pelo mesmo índice que o fisco usa contra você, e traz a multa e os juros pagos sobre o excesso.
= Cinco para pedir, dois para brigar.
§ CTN, arts. 165 a 169; LC 118/2005, art. 3º.
@indireto|ICMS pago a mais: quem sentiu o peso?
No imposto indireto, a loja paga, mas o cliente é que sente, no preço.
**Produto com ICMS de R$ 20, quando o certo era R$ 12. Diferença: R$ 8**
| Quem suportou os R$ 8 | A loja recebe?
| A loja, que manteve o preço antigo | Sim, se provar
| O cliente, no preço | Só com autorização dele
| Ninguém prova nada | Não
**Por quê?** Se a loja já recebeu os R$ 8 do cliente e ainda recebesse do DF, ganharia duas vezes.
1. O tributo é indireto? ICMS, IPI: sim. IPVA, IPTU: não, e a regra não se aplica.
2. Prove que não repassou ou traga a autorização.
ex: a loja mostra que vendia por R$ 100 antes e depois do aumento errado. Absorveu a diferença: recebe.
! Exceção cobrada: no ICMS da energia, o consumidor pode pedir ele mesmo a devolução da concessionária ao Estado (Tema 537 do STJ).
= Só recebe quem perdeu.
§ CTN, art. 166.
## 2
@decpres|Decadência é para lançar, prescrição é para cobrar
Pense em uma linha com um marco no meio:
| Trecho | Prazo | Nome
| Do fato até o lançamento | 5 anos | Decadência
| Do crédito definitivo até a ação | 5 anos | Prescrição
**Venda em março de 2021, nada declarado**
1. Decadência começa em 1º/1/2022 e vai até 31/12/2026.
2. Auto em 10/6/2025: a tempo. A decadência acabou de contar.
3. A empresa recorre e perde em 2027, com crédito definitivo em 1º/8/2027.
4. Prescrição: até 1º/8/2032 para a execução.
ex: durante o recurso, de 2025 a 2027, nenhum dos dois corre.
| | Civil | Tributário
| Pagou dívida prescrita | Não recebe de volta | **Recebe**: o crédito já estava extinto
! As duas **extinguem** o crédito e só lei complementar trata delas (Súmula Vinculante 8).
= Antes do lançamento, decai. Depois, prescreve.
§ CTN, arts. 156, V, 173 e 174; Súmula 622 do STJ.
@inicio|Quando conta do próprio fato gerador
Três condições juntas:
1. tributo por **homologação**;
2. houve **pagamento**, ainda que pequeno;
3. sem dolo, fraude ou simulação.
**ICMS de 10/5/2021: devia R$ 1.000**
| O que fez | Conta de | Fim
| Pagou 700 | 10/5/2021 | 10/5/2026
| Pagou 0, não declarou | 1º/1/2022 | 31/12/2026
| Pagou 700 com nota falsa | 1º/1/2022 | 31/12/2026
**Por que o pagamento muda o prazo?** Porque avisa o fisco de que existe algo para conferir.
ex: auto lavrado em 1º/8/2026. No primeiro caso, os R$ 300 já caducaram. Nos outros, não.
! Sem pagamento, o item tenta contar do fato gerador. Súmula 555 do STJ: vale 1º de janeiro do ano seguinte.
= Pagou, conta já. Não pagou, espera o ano novo.
§ CTN, art. 150, § 4º.
@declara|Declarou e não pagou: corre a prescrição
1. A declaração constituiu o crédito. Decadência: não existe mais sobre esse valor.
2. Começa a prescrição de cinco anos.
3. De que dia? Compare vencimento e entrega: vale o **mais tarde**.
| Vencimento | Declaração | Conta de
| 10/2 | 20/2 | 20/2
| 20/2 | 10/2 | 20/2
**Por que o mais tarde?** Antes do vencimento, não se pode cobrar. Antes da declaração, o fisco não sabe.
ex: declarou R$ 1.000 em 20/2/2026, com vencimento em 10/2/2026. O DF pode ajuizar até 20/2/2031.
| Tributo | Prescrição começa
| ICMS declarado | Mais tarde entre os dois
| IPVA e IPTU | Dia seguinte ao vencimento
! “O fisco tem cinco anos para lançar o que foi declarado e outros cinco para cobrar” está errado.
= Confessou: só resta cobrar.
§ CTN, art. 174; Súmula 436 do STJ.
@interr|Interromper é zerar o relógio
Passaram 4 anos. Acontece uma destas causas. Volta a zero, com **5 anos novos**.
| Causa | Exemplo
| Juiz manda citar | Despacho em 5/3
| Protesto | O DF leva a dívida ao cartório
| Devedor reconhece | Pede parcelamento
| Cobrança judicial em mora | Notificação judicial
| Mediação ou arbitragem | Instaurada, desde 2026
**Dívida definitiva em 1º/8/2022**
1. Prazo iria até 1º/8/2027.
2. Em 1º/6/2026 a empresa pede parcelamento: reconheceu a dívida. Zerou.
3. Enquanto paga as parcelas, o prazo fica parado.
4. Parou de pagar em 1º/2/2028: cinco anos novos, até 1º/2/2033.
ex: não adiantou esperar quase quatro anos: o pedido jogou fora o tempo já corrido.
! É o **despacho** do juiz que interrompe, e não a citação em si. O efeito volta à data da ação.
= Interrompeu, começa do zero.
§ CTN, art. 174, parágrafo único.
@suspint|Pausa e recomeço não são a mesma coisa
| | Suspender | Interromper
| O tempo já corrido | Fica guardado | É jogado fora
| Depois | Continua de onde parou | Começa de novo
**Já correram 2 anos dos 5**
| Evento | Depois dele restam
| Liminar por 1 ano (suspende) | 3 anos
| Despacho que manda citar (interrompe) | 5 anos
ex: suspender é apertar pausa no filme. Interromper é voltar ao começo.
Causas de **pausa**: moratória, parcelamento em curso, depósito integral, recurso administrativo, liminar.
Causas de **recomeço**: despacho do juiz, protesto, reconhecimento da dívida.
1. O parcelamento faz as duas coisas: o **pedido** interrompe (reconheceu), e o **acordo em vigor** suspende.
! Execução sem bens: um ano parada e, depois, cinco anos até a prescrição intercorrente (Súmula 314 do STJ).
= Pausa guarda. Zerar apaga.
§ CTN, arts. 151 e 174.
`);
  P("DT.princ", `
@legal|O que um decreto pode, e o que só a lei pode
Tributo tira dinheiro das pessoas. Por isso, quem decide é o Legislativo.
| Medida | Precisa de lei?
| Criar taxa de R$ 50 | Sim
| Subir o IPVA de 3% para 4% | Sim
| Baixar o IPVA de 3% para 2% | Sim
| Criar multa | Sim
| Corrigir a base do IPTU pela inflação | Não
| Mudar o vencimento | Não
| Mexer em II, IE, IPI e IOF, dentro dos limites da lei | Não
**Teste do IPTU, inflação de 4%**
1. Decreto corrige o imóvel de 300.000 para 312.000: 4%. Só atualizou. Válido.
2. Decreto leva para 330.000: 10%. Passou da inflação. Virou aumento. **Precisa de lei**.
ex: desde a EC 132/2023, o Executivo pode atualizar a base do IPTU por critérios que a lei municipal fixou.
! Reduzir tributo também exige lei. Não é só aumentar.
= Mexeu no quanto: lei. Mexeu no quando: decreto.
§ Constituição, art. 150, I; CTN, art. 97; Súmula 160 do STJ.
@isonomia|Tratar igual quem está na mesma situação
1. Compare as pessoas: a **situação econômica** é a mesma?
2. A diferença feita pela lei tem a ver com riqueza ou com um motivo aceito pela Constituição?
3. Não tem? É inconstitucional.
| Lei | Válida?
| Isenta de IR quem ganha pouco | Sim: a renda é diferente
| Isenta de IR só juízes | Não: olha a profissão
| IPVA menor para carro de deficiente | Sim: motivo de proteção
| IPTU menor para auditores fiscais | Não
ex: Ana, juíza, e Beto, dentista, ganham R$ 20.000 cada. Se só Ana fosse isenta, Beto pagaria a conta dela.
A **capacidade contributiva** é a outra face: quem pode mais paga mais. É daí que vêm as alíquotas progressivas.
! O texto proíbe distinção por ocupação “independentemente da denominação” do rendimento: chamar de auxílio não resolve.
= Diferença pela riqueza, sim. Pelo cargo, não.
§ Constituição, arts. 145, § 1º, e 150, II.
## 2
@prazo|Antecipar o vencimento não é aumentar
A anterioridade protege contra tributo **novo ou maior**. Mudar o dia de pagar não muda o valor.
| Mudança | Espera?
| ICMS de R$ 1.000, do dia 20 para o dia 10 | Não
| Alíquota de 18% para 20% | Sim: ano seguinte e 90 dias
| Fim de desconto que aumenta a conta | Sim
1. O valor subiu? Se não, não há surpresa protegida.
2. Pode ser por decreto? Sim.
3. Vale já no mês seguinte? Sim.
ex: decreto de 5/6 antecipa o vencimento de julho do dia 20 para o dia 10. A loja perde dez dias de caixa, mas o imposto é o mesmo.
! O item afirma que a antecipação “equivale a aumento indireto e deve respeitar a anterioridade”. O STF rejeitou.
= Mudou o dia, não mudou a dívida.
§ Súmula Vinculante 50.
@soma|Anual e noventena: faça as duas contas
**Lei de 20/12/2026 aumenta o ICMS**
1. **Anual**: ano seguinte. Libera em 1º/1/2027.
2. **Noventena**: 90 dias da publicação. Libera em 20/3/2027.
3. Vale a data **mais distante**: 20/3/2027.
A anual, para qualquer lei de 2026, libera em 1º/1/2027. Compare com os 90 dias:
| Lei de 2026 | 90 dias | Vale em
| 20/12 | 20/3/2027 | 20/3/2027
| 10/5 | 8/8/2026 | 1º/1/2027
| 3/10 | 1º/1/2027 | 1º/1/2027
**Por que existem duas?** Só com a anual, uma lei de 31/12 valeria no dia seguinte. A noventena evita essa surpresa.
ex: loja vende R$ 10.000 em 10/2/2027, depois da lei de 20/12. Paga pela alíquota **antiga**.
! Não se somam os prazos: não é 1º/1 mais 90 dias. As duas contas partem da publicação e correm juntas.
= Duas contas, uma data: a maior.
? Lei de 1º/11/2026 aumenta o ISS. Quando vale? => Anual: 1º/1/2027. 90 dias: 30/1/2027. Vale 30/1/2027.
§ Constituição, art. 150, III, “b” e “c”.
@livre|Os que não esperam nada
| Tributo | Por que não espera
| Imposto de importação e exportação | Regula o comércio exterior
| IOF | Regula o crédito e o câmbio
| Imposto extraordinário | Guerra
| Empréstimo compulsório de guerra ou calamidade | Urgência
1. É um deles? Vale na data que a norma disser, até no mesmo dia.
2. Não é? Procure se escapa de uma só.
**Memorize o quadro**
| Escapa de | Tributos
| Tudo | II, IE, IOF, guerra, calamidade
| Só da anual | IPI, contribuições sociais, CIDE e ICMS de combustíveis (restabelecer)
| Só da noventena | IR, base do IPTU e do IPVA
ex: IOF do cartão no exterior sobe hoje. A compra de R$ 1.000 feita amanhã já paga a alíquota nova.
! Empréstimo compulsório para **investimento** não está aqui: respeita as duas.
= Fronteira, crédito, guerra e tragédia não esperam.
§ Constituição, arts. 148, 150, § 1º, e 153, § 1º.
@ipi|IPI: só os 90 dias
1. Respeita a anual? **Não**: regula a indústria.
2. Respeita a noventena? **Sim**.
**Decreto de 1º/6 sobe o IPI de 5% para 10%**
| Venda da fábrica, R$ 1.000 | IPI
| Em 15/7 | 5%: R$ 50
| A partir de 30/8 | 10%: R$ 100
Não precisa esperar janeiro.
ex: o governo quer frear a venda de um produto. Anuncia o aumento e, em três meses, vale. A indústria tem tempo de ajustar preços.
| | II | IPI | IR
| Anual | Não | Não | Sim
| 90 dias | Não | **Sim** | Não
! IPI pode ser alterado por **decreto** e não espera o ano seguinte. A banca junta o IPI ao II e diz que os dois têm efeito imediato. O IPI não tem.
= IPI: decreto e 90 dias.
§ Constituição, art. 150, § 1º; STF, ADI 4.661.
@ir|IR: só o ano seguinte
1. Respeita a anual? **Sim**.
2. Respeita a noventena? **Não**.
**Lei publicada em 30/12/2026 aumenta o IR**
| Salário de | Regra
| Dezembro de 2026 | Antiga
| Janeiro de 2027 | Nova, embora só tenham passado dois dias
ex: alíquota de 27,5% para 30% sobre R$ 10.000 tributáveis: R$ 250 a mais já em janeiro.
**Compare com o ICMS**: a mesma lei de 30/12 só valeria em 30/3.
**Por que o IR escapa?** Foi escolha da Constituição, em 2003. Não há lógica a deduzir: decore.
! IR é o inverso do IPI. Um espera o ano e não os 90 dias; o outro espera os 90 dias e não o ano.
= IR: vira o ano, vale.
§ Constituição, art. 150, § 1º.
@ipva|IPVA e IPTU: base não espera 90 dias, alíquota espera
**Lei de 15/12/2026**
| O que mudou | Anual | Noventena | Vale em
| Base: tabela do carro de 50 para 55 mil | Sim | Não | 1º/1/2027
| Alíquota: de 3% para 3,5% | Sim | Sim | 15/3/2027
1. O fato gerador do IPVA é 1º/1.
2. A nova base já estava valendo: usa 55.000.
3. A nova alíquota ainda não: usa 3%.
4. IPVA de 2027: 55.000 × 3% = **R$ 1.650**. A alíquota de 3,5% só alcança 2028.
ex: por isso os governos publicam a tabela de preços em dezembro sem problema.
! “O IPVA não se submete à noventena” está incompleto. Só a fixação da **base de cálculo** escapa.
= Base corre, alíquota espera.
§ Constituição, art. 150, § 1º.
@mp|Medida provisória e aumento de imposto
MP vale como lei desde já, mas precisa virar lei. Para **impostos**, a Constituição pede mais:
1. editada em um ano;
2. **convertida em lei** até 31/12 do mesmo ano;
3. só então produz efeito no ano seguinte.
| MP de outubro de 2026 sobre o IR | Convertida em | Vale
| Caso A | 10/12/2026 | 2027
| Caso B | 5/2/2027 | **2028**
Não precisam disso: II, IE, IPI, IOF e imposto de guerra.
ex: caso B: em 2027 o contribuinte segue na regra antiga o ano todo.
**O que MP não pode?** Tratar de matéria de lei complementar: empréstimo compulsório, imposto residual, imposto seletivo.
! “MP não pode instituir tributo” está errado. Pode, se bastar lei ordinária.
! A regra da conversão está escrita para **impostos**. Taxas e contribuições não entram nela.
= Converteu no ano, vale no seguinte.
§ Constituição, art. 62, §§ 1º, III, e 2º.
## 3
@multa|Confisco: também na multa
Confisco é tomar tudo, ou tanto que inviabiliza. A Constituição fala em **tributo**, mas o STF aplica também à **multa**.
| Multa | Teto sobre o tributo
| Atraso (moratória) | 20%
| Infração comum | 75%
| Com fraude | 100%
| Fraude e reincidência | 150%
**ICMS sonegado de R$ 10.000, multa de 200% na lei local**
1. Multa cobrada: R$ 20.000.
2. Teto com fraude: R$ 10.000.
3. O juiz não apaga a multa: **reduz** ao teto.
ex: pagou com atraso de dois meses e a lei previa 30%: cai para 20%, R$ 2.000 em vez de R$ 3.000.
! O confisco se mede pelo conjunto: dois tributos sobre a mesma renda podem, somados, ser excessivos.
= Punir pode. Quebrar, não.
§ Constituição, art. 150, IV; CTN, art. 113-A; Temas 816 e 863 do STF.
@heter|Isenção heterônoma: ninguém dá o que é dos outros
“Heterônoma” quer dizer que vem de fora. Quem isenta é quem cobra.
| Quem isenta | De qual tributo | Pode?
| DF, por lei | ISS do DF | Sim
| União, por lei federal | ISS do DF | **Não**
| Tratado internacional | ICMS de produto importado | Sim
**Por que o tratado pode?** Quem assina é o Brasil inteiro, a República. A União, sozinha, é só um dos sócios.
1. Lei federal? Só alcança tributo federal.
2. Tratado? Pode alcançar todos.
ex: lei federal isenta de ISS as obras de um estádio em Brasília. O DF perderia R$ 500.000 por decisão alheia. Inválida.
! A proibição vale para a União como ente. Não confunda com o presidente assinando tratado: ele representa o país.
= Cada um perdoa o que é seu.
§ Constituição, art. 151, III; STF, RE 229.096.
@ec132|Os cinco princípios da Reforma
| Princípio | Em português | Exemplo
| Simplicidade | Fácil de cumprir | Uma lei nacional para o IBS no lugar de 27
| Transparência | Dá para ver o imposto | Valor destacado na nota
| Justiça tributária | Quem pode mais paga mais | Devolução a famílias pobres
| Cooperação | Fisco e contribuinte colaboram | Aviso antes da multa
| Defesa do meio ambiente | Poluir custa | Imposto Seletivo sobre produto nocivo
**Como lembrar**: STJ-CD. **S**implicidade, **T**ransparência, **J**ustiça, **C**ooperação, **D**efesa do meio ambiente.
ex: nota de R$ 126,50, com R$ 100 de produto e R$ 26,50 de tributo escrito ao lado: transparência. (A alíquota é só ilustrativa.)
A emenda disse ainda que mudanças no sistema devem buscar **atenuar efeitos regressivos**, isto é, evitar que o pobre pague proporcionalmente mais.
! A banca troca um deles por “neutralidade”. Ela existe, mas como princípio do **IBS e da CBS**, em outro artigo.
= STJ-CD.
§ Constituição, art. 145, §§ 3º e 4º.
## 4
@lc236|Os tetos do art. 113-A, na conta
**ICMS devido: R$ 10.000**
| Conduta | Teto | Multa máxima | Total sem juros
| Errou sem má-fé | 75% | 7.500 | 17.500
| Fraude, sonegação ou conluio | 100% | 10.000 | 20.000
| Fraude de novo (reincidente) | 150% | 15.000 | 25.000
1. Houve dolo? Não: até 75%.
2. Houve. É a primeira vez? Até 100%.
3. Reincidiu? Até 150%.
**São tetos, não a multa.** A lei do DF pode prever 50% para o primeiro caso.
ex: a lei local de 200% precisa ser adaptada. Os entes têm dois anos para isso.
E a **multa isolada**, de valor fixo, como R$ 300 por não entregar um arquivo? Não é calculada sobre tributo, então não usa esses percentuais. Mas também precisa ser proporcional.
! 100 e 150 já vinham do STF. A novidade escrita no CTN é o teto geral de **75%**.
= 75, 100, 150.
§ CTN, art. 113-A; Tema 863 do STF.
@retro|A lei volta ao passado para ajudar na multa
| Lei nova | Volta ao passado?
| Só explica o sentido de outra lei | Sim
| Deixa de tratar como infração | Sim, se o caso não acabou
| Baixa a multa | Sim, se o caso não acabou
| Baixa o imposto | **Não**
| Aumenta qualquer coisa | Não
**Fato de 2025: ICMS a 20% sobre R$ 50.000 e multa de 100%. Ainda em recurso.**
1. Lei nova: alíquota de 18% e multa de 75%.
2. Imposto: continua 20%, R$ 10.000.
3. Multa: cai para 75%, R$ 7.500.
4. Total: R$ 17.500, em vez de R$ 20.000.
ex: se a empresa já perdeu de forma definitiva, a multa continua em 100%.
! “Não definitivamente julgado” inclui a discussão **na Justiça**, e não só no fisco.
= Multa menor volta. Imposto menor, não.
§ CTN, art. 106.
@benef|Tirar o desconto também é aumentar
Para quem paga, tanto faz se a alíquota subiu ou se o desconto acabou.
**Arroz com ICMS reduzido: paga 7% em vez de 20%**
| Venda de R$ 1.000 | Imposto
| Com o benefício | 70
| Sem o benefício | 200
1. Em 10/12/2026, revogam o benefício.
2. A carga subiu R$ 130. É aumento indireto.
3. Aplique as anterioridades do ICMS: anual e 90 dias.
4. Só cobra 200 a partir de 10/3/2027.
ex: a loja que vende arroz em janeiro continua a pagar R$ 70.
! O entendimento antigo dizia que revogar isenção valia na hora. Mudou: Tema 1.383 do STF.
! E o prazo de pagamento? Esse não espera, porque não aumenta a carga.
= Acabou o desconto, espera como aumento.
§ Constituição, art. 150, III; Tema 1.383 do STF.
@sancao|Tributo não é castigo
| | Tributo | Multa
| Por que se paga | Fato lícito: ter, ganhar, vender | Fato ilícito: descumprir
| Pode punir? | Não | Existe para isso
**Obra sem alvará**
1. O DF quer punir. Pode cobrar multa de R$ 2.000? **Sim**.
2. Pode dobrar o IPTU como castigo? **Não**.
3. Pode cobrar o IPTU normal da casa irregular? **Sim**: ser dono do imóvel é o fato.
ex: IPTU de R$ 900 continua R$ 900, com ou sem alvará. A multa vem à parte.
**E o IPTU progressivo no tempo**, para quem deixa terreno abandonado? A Constituição permite, para forçar o uso social do imóvel. É a exceção que a prova gosta de lembrar.
! “Renda ilícita é tributada” não contraria isso: tributa-se a renda, e não a ilicitude.
= Fez errado, multa. Tem riqueza, tributo.
§ CTN, art. 3º; Constituição, art. 182, § 4º, II.
`);
})();
