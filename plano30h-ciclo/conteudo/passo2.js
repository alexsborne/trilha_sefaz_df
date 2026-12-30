/* Explicação passo a passo dos pontos de tributação. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("LT.lc116", `
@taxat|A lista é fechada, mas o nome não engana
Duas ideias que parecem brigar e não brigam:
1. **Lista taxativa**: serviço que não está nela não paga ISS. A cidade não pode criar item novo.
2. **Leitura extensiva**: dentro de cada item, vale o que o serviço é, e não o nome que recebeu.
| Cobrança | Está na lista? | ISS?
| “Tarifa de cadastro” do banco | Sim | Sim
| “Tarifa de reserva de cadastro”, nome novo para o mesmo serviço | O nome não, o serviço sim | Sim
| Serviço realmente novo, sem parente na lista | Não | Não
ex: o banco cobra R$ 50 pela tarifa de nome novo. ISS de 5%: R$ 2,50.
! “Taxativa, logo não admite interpretação extensiva” é o erro mais comum.
= Fechada por fora, elástica por dentro.
§ Tema 296 do STF.
@locacao|Alugar coisa não é prestar serviço
Serviço é um **fazer**. Aluguel é um **dar para usar**. Sem alguém trabalhando para você, não há ISS.
| Contrato | Fazer? | ISS
| Betoneira sem operador, R$ 1.000 | Não | Zero
| Guindaste R$ 5.000 e operador R$ 2.000, em cláusulas separadas | Só o operador | Sobre 2.000: a 5%, R$ 100
| Içamento de carga por preço único de R$ 7.000 | Sim, é serviço | Sobre 7.000: R$ 350
1. Há trabalho humano para o cliente?
2. O preço do trabalho está separado do aluguel?
3. Separado: tributa só o trabalho. Misturado em um serviço único: tributa tudo.
! ICMS também não incide no aluguel: o bem não muda de dono.
= Só a máquina: nada. Máquina com gente: ISS no trabalho.
§ Súmula Vinculante 31.
@soft|Software: sempre ISS
Antes se separava o programa “de prateleira” (ICMS) do feito sob encomenda (ISS). O STF acabou com a divisão.
| Programa de R$ 1.000 | Regra antiga | Regra atual
| Comprado pronto | ICMS | ISS
| Baixado pela internet | Dúvida | ISS
| Feito sob encomenda | ISS | ISS
**Por quê?** Você não vira dono do programa: recebe licença de uso de algo criado pelo trabalho de alguém. E o item está na lista da LC 116.
ex: licença de R$ 1.000 a 2%: ISS de R$ 20. ICMS: zero.
! O computador em que o programa vem instalado continua sendo mercadoria e paga ICMS.
= Programa: ISS. Aparelho: ICMS.
§ ADIs 1.945 e 5.659; LC 116/2003, item 1.05.
@oficina|Serviço com mercadoria: três respostas possíveis
1. O serviço está na lista? **Não**: ICMS sobre tudo.
2. Está, e o item não fala das peças? **ISS sobre tudo**.
3. Está, e o item ressalva as mercadorias? **Divide**: ISS no serviço, ICMS nas peças.
| Caso | Resposta | Conta
| Restaurante, R$ 100 | 1 | ICMS sobre 100
| Hospital, internação de R$ 3.000 com remédio e comida | 2 | ISS sobre 3.000
| Oficina, mão de obra de R$ 300 e peças de R$ 500 | 3 | ISS sobre 300 e ICMS sobre 500
ex: na oficina, ISS de 5% sobre 300 = R$ 15. ICMS de 20% sobre 500 = R$ 100.
! Não some tudo e escolha um imposto “pela parte maior”. O critério é o texto da lista.
= Fora da lista, ICMS. Na lista, ISS. Lista com ressalva, os dois.
§ LC 116/2003, art. 1º, § 2º; LC 87/1996, art. 2º, IV e V.
@encom|Industrialização por encomenda: para onde vai a peça?
Uma empresa corta aço que é de outra. É serviço ou etapa de fábrica? Siga o destino da peça.
| Quem encomenda | Destino da peça | Imposto
| Fábrica de geladeiras | Vira parte de produto à venda | ICMS e IPI, não ISS
| Morador que quer um portão para sua casa | Uso próprio | ISS
1. A peça volta para a indústria ou o comércio? É mais uma etapa da produção.
2. Fica com quem encomendou, para uso final? É serviço.
**Por quê?** Se houvesse ISS no meio da fábrica, ele não geraria crédito e encareceria toda a cadeia.
ex: corte de aço por R$ 10.000 para a fábrica: sem ISS. O município que cobrava 5% (R$ 500) perdeu a discussão.
! A decisão é de 2025 (Tema 816). Item antigo pode afirmar que há ISS.
= Volta à venda: ICMS. Fica com o cliente: ISS.
§ Tema 816 do STF.
## 2
@local|Consultoria paga onde a empresa está
Serviço intelectual segue a regra geral: o ISS é da cidade do estabelecimento de quem presta, não da cidade do cliente.
**Advogado de Brasília cobra R$ 10.000 de cliente em Palmas**
1. O serviço está nas exceções do art. 3º? Não.
2. Onde fica o escritório? Brasília.
3. ISS do DF: 10.000 × 5% = R$ 500 (se não pagar valor fixo).
| Serviço | Vai para
| Contabilidade, advocacia, consultoria | Sede de quem presta
| Produção de eventos (12.13) | Sede de quem presta
| Show, limpeza, vigilância, obra | Onde ocorre
| Guincho e guindaste | Onde ocorre, desde a LC 218/2025
ex: o advogado viaja a Palmas para uma audiência. Nada muda: ele não abriu escritório lá.
! Produzir o evento e realizar o evento são itens diferentes. O primeiro segue a sede.
= Trabalho de cabeça segue a sede.
§ LC 116/2003, art. 3º.
@planos|Plano de saúde e cartão: a mudança que não valeu
1. Regra antiga: ISS no município da operadora.
2. Em 2016 e 2020, leis mandaram pagar onde mora o cliente.
3. Em 2023 o STF derrubou a mudança: a lei não definia direito quem era o tomador, e milhares de cidades cobrariam a mesma empresa.
4. Resultado: volta à **sede do prestador**.
| Serviço | Onde paga hoje
| Plano de saúde | Operadora
| Administração de cartão | Administradora
| Consórcio, fundos, leasing | Prestador
ex: operadora de São Paulo com 1.000 clientes no DF. O ISS das mensalidades é de São Paulo, não do DF.
! O regulamento do DF ainda traz o texto derrubado. “Segundo o RISS” e “segundo o STF” têm respostas diferentes.
= O cliente mora aqui, mas o imposto fica com a sede.
§ ADPF 499; ADIs 5.835 e 5.862.
@minmax|Piso de 2% e teto de 5%
A lei nacional põe os dois limites para impedir abuso e guerra entre cidades.
**Teste do piso**: não olhe só a alíquota, olhe a carga final.
| Cidade | Alíquota | Base | Carga | Pode?
| A | 4% | 50% do preço | 2% | Sim
| B | 4% | 25% do preço | 1% | Não
| C | 6% | 100% | 6% | Não: passa do teto
1. Multiplique a alíquota pela parte da base que ficou: 4% × 25% = 1%.
2. Compare com 2%.
Só três serviços podem ficar abaixo: construção (7.02), reforma (7.05) e transporte coletivo municipal (16.01).
ex: cidade cobra 0,5% para atrair empresas que atendem Brasília. A lei é nula, e o ISS passa a ser devido no local do tomador.
! Quem dá benefício abaixo do piso pode responder por improbidade.
= Carga final entre 2% e 5%.
§ LC 116/2003, arts. 8º e 8º-A.
## 3
@respons|Esqueceu de reter? Paga do mesmo jeito
Responsável é quem a lei manda descontar e recolher. A obrigação dele não depende de ter descontado.
**Condomínio contrata limpeza por R$ 4.000, a 5%**
| O que fez | Paga à empresa | Recolhe ao DF | Custo
| Certo: reteve | 3.800 | 200 | 4.000
| Errado: esqueceu | 4.000 | 200 + multa | Mais de 4.200
Depois ele pode cobrar os R$ 200 da empresa de limpeza, em outra conversa que não envolve o fisco.
1. A lei o indicou como responsável? Sim.
2. Descontou? Não importa.
3. O DF cobra imposto, multa e juros dele.
ex: vale até para imune: partido político que contrata vigilância também deve reter.
! Prestador do Simples: retém-se pela alíquota dele, não por 5%. Alíquota de 2,8% sobre R$ 1.000 = R$ 28.
= Não descontou, tirou do bolso.
§ LC 116/2003, art. 6º; LC 123/2006, art. 21, § 4º.
@trans|O ISS vai encolhendo até 2033
A redução é uma **parte da alíquota**, e não pontos.
**Alíquota de 5%**
| Ano | Conta | Alíquota | ISS de R$ 1.000
| 2028 | 5 × 1,0 | 5% | 50
| 2029 | 5 × 0,9 | 4,5% | 45
| 2030 | 5 × 0,8 | 4% | 40
| 2031 | 5 × 0,7 | 3,5% | 35
| 2032 | 5 × 0,6 | 3% | 30
| 2033 | Acabou | Zero | 0
1. Ache o ano na tabela.
2. Multiplique a alíquota cheia pela parte que ficou.
O espaço que o ISS deixa é ocupado pelo IBS.
ex: a alíquota mínima de 2% também cai: em 2029, 2 × 0,9 = 1,8%.
! Em 2032 ainda há 60%. A queda para zero é de uma vez, em 2033.
= Perde um décimo por ano, por quatro anos, e some.
§ LC 116/2003, art. 8º-B; LC 214/2025.
`);
  P("LT.confaz", `
@pq|Por que um estado precisa da permissão dos outros
O ICMS é de cada estado, mas o desconto de um tira empresa do outro. É a **guerra fiscal**.
**Veja o efeito**: a fábrica vende R$ 1.000.000 por mês.
| Onde fica | ICMS | Decisão da empresa
| DF, alíquota efetiva de 12% | 120.000 | Sai
| Estado vizinho, com isenção | 0 | Vai para lá
1. O vizinho ganha a fábrica e os empregos.
2. O DF perde R$ 120.000 por mês e responde com outro desconto.
3. No fim, todos arrecadam menos.
Por isso a Constituição exige acordo prévio no CONFAZ, feito por **convênio**.
Precisa de convênio tudo que reduz a carga: isenção, base menor, crédito presumido, devolução do imposto.
ex: “crédito presumido de 50%” não se chama isenção, mas corta metade do imposto. Precisa de convênio.
! Mudar só a data do pagamento, sem desconto, não precisa.
= Reduziu o ICMS, precisa dos vizinhos.
§ Constituição, art. 155, § 2º, XII, “g”; LC 24/1975, art. 1º.
@conc|Conceder: todos os presentes
1. Abre a reunião? É preciso a **maioria dos entes**: 14 de 27.
2. Aprova? É preciso o voto de **todos os presentes**.
| Presentes | A favor | Contra | Resultado
| 27 | 27 | 0 | Aprovado
| 27 | 26 | 1 | Rejeitado
| 20 | 20 | 0 | Aprovado, e vale para os 7 ausentes
| 12 | 12 | 0 | Nem abre: falta quórum
ex: o DF quer isentar um remédio e só um estado se opõe. Não passa.
! “Unanimidade dos entes da Federação” está errado: é dos representados na reunião.
= Para dar, ninguém contra.
§ LC 24/1975, art. 2º, § 2º.
@rev|Revogar: quatro quintos
Tirar um benefício é mais fácil que dar.
| Presentes | Conta | Votos para revogar
| 27 | 27 × 0,8 = 21,6 | 22
| 25 | 25 × 0,8 | 20
| 20 | 20 × 0,8 | 16
**Por que mais fácil?** O benefício é exceção. Se fosse preciso unanimidade para acabar com ele, um só estado beneficiado o manteria para sempre.
ex: convênio que isenta um produto vai a votação com 20 presentes: 17 querem acabar, 3 não. Acaba, porque 17 passa de 16.
! A banca troca os dois: unanimidade para revogar ou 4/5 para conceder. Errado nos dois.
= Dar é 100%. Tirar é 80%.
§ LC 24/1975, art. 2º, § 2º.
@rat|Ratificação: quem cala aceita
Aprovar na reunião não encerra. Cada Executivo confirma por decreto.
| Passo | Prazo | Exemplo
| Reunião aprova | No dia | 1º/3
| Publica no Diário da União | 10 dias | Até 11/3
| Cada estado ratifica ou rejeita | 15 dias da publicação | Até 26/3
| Ninguém rejeitou | Publica a ratificação nacional | Até 10 dias depois
| Começa a valer | 30º dia após essa publicação | Salvo outra data no convênio
1. Estado aprova por decreto: ratificou.
2. Estado não diz nada: **ratificou também**.
3. Estado que não foi à reunião: vale a mesma regra.
ex: um estado ausente rejeita por decreto no 10º dia. O convênio de benefício cai para todos.
! Silêncio é sim, e não veto.
= Quinze dias para reclamar. Calou, aceitou.
§ LC 24/1975, arts. 4º a 6º.
@lei|Convênio autoriza, lei concede
São duas chaves. Com uma só, a porta não abre.
1. **Convênio**: os outros estados permitem.
2. **Lei do DF**: a Câmara Legislativa decide se quer dar.
| Tem convênio? | Tem lei do DF? | Vale?
| Sim | Não | Não
| Não | Sim | Não
| Sim | Sim | Sim
**Por quê?** O convênio é assinado por secretários do Executivo. Abrir mão de imposto exige o Legislativo.
ex: convênio permite isentar um remédio de R$ 1.000 (ICMS de R$ 200). Sem a norma do DF aprovada, a farmácia ainda deve os R$ 200.
! Item que diz “o convênio, por si só, concede o benefício” contraria o STF.
= Vizinhos deixam, deputados dão.
§ Constituição, art. 150, § 6º; ADI 5.929.
@l160|LC 160/2017: arrumar a casa velha
Durante anos, estados deram benefícios sem convênio. Derrubar todos quebraria empresas que investiram. A LC 160 permitiu **perdoar e regularizar**.
Em vez de unanimidade, bastaram dois números juntos:
| Exigência | Conta
| 2/3 de todos os entes | 18 de 27
| 1/3 dos entes de cada região | Centro-Oeste tem 4: ao menos 2
Depois, cada estado teve de publicar a lista dos seus benefícios e registrá-la no CONFAZ (Convênio 190/2017).
**Até quando duram?** Em geral, até 2032. Para comércio e portos, também, mas com queda de 20% por ano desde 2029.
ex: crédito de 3% do atacadista: 2,4% em 2029; 1,8% em 2030; 1,2% em 2031; 0,6% em 2032.
! A LC 160 não acabou com a unanimidade para benefícios **novos**.
= Para o passado, 2/3 e 1/3. Para o novo, todos.
§ LC 160/2017, arts. 2º e 3º; LC 186/2021.
@cola|Colar: copiar o benefício do vizinho
Se Goiás regularizou um benefício, o DF ficaria em desvantagem. A lei deixa copiar.
Condições:
1. O benefício foi regularizado pelo Convênio 190/2017.
2. O estado copiado é da **mesma região**.
3. A cópia vale só enquanto valer o original.
| O DF pode copiar de | Pode?
| Goiás | Sim
| Mato Grosso do Sul | Sim
| São Paulo | Não: é outra região
ex: o DF copiou de Goiás o benefício do atacado (Decreto 39.753) e de Mato Grosso do Sul o da indústria (Decreto 39.803, EMPREGA-DF).
! Não precisa de novo convênio unânime: a própria LC 160 autoriza.
= Pode colar do colega ao lado, não da outra sala.
§ LC 160/2017, art. 3º, § 8º.
@sanc|Benefício sem convênio: quem paga a conta
Duas pessoas sofrem: quem recebeu o desconto e quem comprou dela.
**Exemplo**: fábrica vende a uma loja do DF por R$ 10.000. A nota destaca 12% (R$ 1.200), mas a fábrica só pagou R$ 200, por benefício irregular.
| Quem | Consequência | Valor
| Fábrica | O estado dela cobra o que dispensou | 1.000
| Loja do DF | O crédito do valor não pago não vale | Perde 1.000 de crédito
1. O ato é nulo.
2. O crédito do comprador fica sem efeito.
3. O imposto dispensado volta a ser devido.
ex: a loja que contava com R$ 1.200 de crédito fica com R$ 200.
! O STF confirmou que o estado de destino pode recusar esse crédito (Tema 490), para operações ainda não regularizadas pela LC 160.
= Desconto ilegal de um vira dívida de dois.
§ LC 24/1975, art. 8º.
@ajuste|Convênio, protocolo e ajuste: cada um no seu papel
| Ato | Quem assina | Serve para | Dá benefício?
| Convênio | Todos | Isenção, redução, regras gerais | **Sim**
| Protocolo | Alguns estados | Fiscalização, substituição tributária entre eles | Não
| Ajuste SINIEF | Todos | Padronizar notas e escrituração | Não
**Como não esquecer**: benefício mexe com o bolso de todos, então só o ato de todos, feito para isso, serve.
1. Leu “isenção” ou “crédito presumido”? Procure convênio.
2. Leu “nota fiscal”, “escrituração”? Ajuste.
3. Leu “DF e São Paulo combinaram cobrar na origem”? Protocolo.
ex: DF e SP assinam protocolo para a fábrica paulista reter o ICMS das vendas ao DF. Não reduz imposto: só muda quem recolhe.
! “Protocolo entre dois estados pode conceder isenção no comércio entre eles” está errado.
= Isenção só por convênio.
§ LC 24/1975; Regimento do CONFAZ.
`);
  P("LT.sn", `
@limite|Os tamanhos: MEI, ME e EPP
Olhe a **receita bruta do ano**, e não o lucro.
| Porte | Receita por ano | Média por mês
| MEI, desde 2027 | Até R$ 110 mil (era 81 mil até 2026) | R$ 9.166
| ME | Até R$ 360 mil | R$ 30 mil
| EPP | Acima de 360 mil até 4,8 milhões | Até R$ 400 mil
1. Some tudo o que vendeu no ano.
2. Tire vendas canceladas e descontos incondicionais.
3. Ache a faixa.
ex: loja vende R$ 370.000 e teve R$ 15.000 de devoluções: 355.000. Continua ME.
Vendas para o exterior têm um limite separado, do mesmo tamanho: R$ 4 milhões aqui e R$ 3 milhões fora ainda cabem no Simples.
! Quem fatura exatamente R$ 360.000 é ME. EPP é **acima** disso.
= 360 mil separa a micro da pequena. 4,8 milhões é o teto.
§ LC 123/2006, arts. 3º e 18-A.
@bruta|Receita bruta não é lucro
Receita bruta é o que entra pelas vendas. Aluguel, salário e mercadoria comprada **não** diminuem esse número.
| Item | Valor | Conta?
| Vendas do ano | 400.000 | Soma
| Devoluções | −20.000 | Diminui
| Desconto dado na nota | −10.000 | Diminui
| Compra de mercadoria | 250.000 | Não mexe
| Salários e aluguel | 100.000 | Não mexe
1. Receita bruta: 400 − 20 − 10 = **R$ 370.000**.
2. Porte: passou de 360 mil, é **EPP**.
3. O lucro foi de só R$ 20.000, e isso não muda nada.
ex: outra loja com receita de R$ 300 mil e lucro de R$ 200 mil é ME, embora ganhe dez vezes mais.
! “É microempresa porque o lucro foi baixo” está errado.
= Porte se mede pela venda, não pela sobra.
§ LC 123/2006, art. 3º, § 1º.
@propor|Abriu no meio do ano: limite por mês
O limite anual vira mensal. Mês começado conta inteiro.
1. Divida o limite por 12.
2. Multiplique pelos meses de vida no ano, contando o de abertura.
**Abriu em 20 de outubro**: outubro, novembro e dezembro são 3 meses.
| Porte | Por mês | × 3
| ME | 360.000 ÷ 12 = 30.000 | 90.000
| EPP | 4.800.000 ÷ 12 = 400.000 | 1.200.000
ex: vendeu R$ 150.000 em três meses. Passou de 90.000: é EPP no ano da abertura, embora R$ 150.000 pareça pouco.
! Não conte dias. Abriu dia 31: o mês inteiro conta.
= Limite ÷ 12 × meses.
? Abriu em 5 de setembro. Até quanto pode vender no ano e ainda ser ME? => Setembro a dezembro: 4 meses. 30.000 × 4 = R$ 120.000.
§ LC 123/2006, art. 3º, § 2º.
@pj|Sócia empresa: fora, mesmo que seja pequena
O Simples protege o negócio de gente comum. Se o dono é outra empresa, o grupo pode ser grande.
| Situação da padaria com receita de R$ 200 mil | Pode?
| Sócios: Ana e Beto | Sim
| Sócia: uma holding | Não
| A padaria é sócia de outra empresa | Não
| É S.A. | Não
| Beto tem 5% de uma empresa grande fora do Simples | Sim
| Beto tem 20% dela, e juntas faturam 6 milhões | Não
1. Alguém do capital é pessoa jurídica? Fora.
2. A empresa participa de outra? Fora.
3. O sócio tem **mais de 10%** de outra fora do Simples? Some as receitas e compare com 4,8 milhões.
ex: padaria de 200 mil + empresa de 3 milhões = 3,2 milhões: passa no teste.
! O tamanho pequeno não salva quem tem sócio pessoa jurídica.
= Dono tem de ser gente.
§ LC 123/2006, art. 3º, § 4º.
@debito|Não é o débito que impede: é o débito “solto”
Pergunte se o fisco **pode cobrar hoje**.
| Dívida de ICMS de R$ 8.000 | Pode cobrar hoje? | Opta pelo Simples?
| Vencida e esquecida | Sim | Não
| Parcelada e em dia | Não | Sim
| Com impugnação pendente | Não | Sim
| Com liminar | Não | Sim
| Com depósito integral | Não | Sim
Essas situações têm nome: **exigibilidade suspensa** (CTN, art. 151).
ex: a loja deve R$ 8.000. Antes do fim do prazo de opção, parcela em 40 vezes de R$ 200 e entra no Simples.
E quem já está no Simples e deve? Recebe aviso. Se paga ou parcela no prazo, não sai.
! “Empresa com débito tributário não pode optar” está incompleto, e por isso errado.
= Deve, mas está suspenso: pode.
§ LC 123/2006, art. 17, V.
## 2
@fora|O que o boleto do Simples não cobre
O DAS paga oito tributos, entre eles ICMS e ISS. Mas o ICMS **das vendas comuns**. Alguns ficam de fora.
| Situação da loja | No DAS? | Paga como
| Vende camisa ao cliente | Sim | Boleto único
| Importa uma máquina | Não | ICMS na liberação
| Vende bebida cujo ICMS a fábrica já reteve | Não paga de novo | Separa a receita no cálculo
| Compra de outro estado com diferença de alíquota | Não | Guia própria
| Mercadoria sem nota | Não | Cobrança normal, com multa
| Prestou serviço e o cliente reteve o ISS | Não | O cliente recolheu
Também fora: FGTS, IOF, imposto de importação, ITR.
ex: importou máquina de R$ 80.000: ICMS por dentro a 20% = 80.000 ÷ 0,80 × 20% = R$ 20.000, além do DAS do mês.
! “O Simples abrange todo o ICMS” está errado.
= Venda comum: dentro. Substituição, importação e nota falha: fora.
§ LC 123/2006, art. 13, § 1º, XIII e XIV.
@sublim|Entre 3,6 e 4,8 milhões: Simples pela metade
São dois limites diferentes:
| Receita do ano | Tributos federais | ICMS e ISS
| Até 3,6 milhões | No DAS | No DAS
| De 3,6 a 4,8 milhões | No DAS | **Por fora**, regra comum
| Acima de 4,8 milhões | Por fora | Por fora
**Mercado com R$ 4 milhões no ano**
1. Passou do sublimite de 3,6? Sim.
2. Passou do limite de 4,8? Não.
3. Continua no Simples, mas calcula o ICMS com débito menos crédito, emite a nota normal e entrega a escrituração.
ex: em um mês, vende R$ 300.000 com ICMS de R$ 60.000 e tem R$ 45.000 de créditos: paga R$ 15.000 ao DF, além do DAS federal.
! Passar do sublimite **não** exclui do Simples.
= 3,6 tira o ICMS do boleto. 4,8 tira a empresa.
§ LC 123/2006, arts. 13-A e 19.
@efetiva|A conta do DAS em quatro passos
A tabela traz uma alíquota **nominal** e uma parcela a deduzir. O que se paga é a alíquota **efetiva**, menor.
**Loja, 12 meses de R$ 300.000, vendas do mês de R$ 25.000.** Faixa: 7,3%, parcela de R$ 5.940.
1. Receita × nominal: 300.000 × 7,3% = **21.900**.
2. Menos a parcela: 21.900 − 5.940 = **15.960**.
3. Divida pela receita: 15.960 ÷ 300.000 = **5,32%**. É a efetiva.
4. Aplique ao mês: 25.000 × 5,32% = **R$ 1.330**.
**Para que serve a parcela?** Sem ela, quem passasse de faixa por R$ 1 pagaria muito mais sobre tudo. Ela faz a alíquota subir aos poucos.
| Erro comum | Dá | Certo
| Aplicar 7,3% no mês | 1.825 | 1.330
| Tirar 5.940 do mês | Número absurdo | A parcela é sobre os 12 meses
! A receita de 12 meses acha a alíquota. A receita do mês acha o valor.
= Vezes, menos, dividido; depois, vezes o mês.
? Receita de 12 meses de R$ 600.000, nominal de 9,5%, parcela de R$ 13.860, mês de R$ 50.000. Qual é o DAS? => 600.000 × 9,5% = 57.000. − 13.860 = 43.140. ÷ 600.000 = 7,19%. 50.000 × 7,19% = R$ 3.595.
§ LC 123/2006, art. 18, § 1º-A.
@fatorr|Fator r: quem emprega paga menos
Alguns serviços (consultoria, academia, clínica) podem cair em duas tabelas. O que decide é o peso da folha.
**r = folha de 12 meses ÷ receita de 12 meses**
| Empresa com receita de R$ 300.000 | Folha | r | Anexo
| A | 90.000 | 30% | III, mais barato
| B | 60.000 | 20% | V, mais caro
| C | 84.000 | 28% | III: exatamente 28% já vale
**Quanto muda?** Na primeira faixa, o Anexo III começa em 6% e o V, em 15,5%. Mês de R$ 10.000: R$ 600 contra R$ 1.550.
1. Some salários, encargos e retirada dos sócios (pró-labore).
2. Divida pela receita.
3. 28% ou mais: Anexo III.
ex: a empresa B aumenta o pró-labore em R$ 24.000 por ano: folha de 84.000, r de 28%. Muda de tabela.
! O fator r não vale para comércio nem indústria.
= Folha gorda, imposto magro.
§ LC 123/2006, art. 18, §§ 5º-J a 5º-M.
@credito|Comprar de empresa do Simples dá crédito, mas pequeno
A empresa do Simples não usa crédito. Mas quem compra dela **pode** usar o ICMS que ela realmente pagou no DAS.
**Venda de R$ 1.000 a uma loja comum**
| Vendedor | ICMS que pagou | Crédito do comprador
| Empresa comum, a 20% | 200 | 200
| Empresa do Simples, com 1,8% de ICMS no DAS | 18 | **18**
Condições:
1. O comprador não é do Simples.
2. A mercadoria é para revender ou industrializar.
3. A nota informa a alíquota e o valor do crédito.
ex: a loja comum que vende depois por R$ 1.500 deve 300 de ICMS. Abate 18 e paga 282.
! Compra para uso próprio não dá esse crédito. E o crédito nunca é de 20%, pois o vendedor não pagou isso.
= Crédito do tamanho do que foi pago.
§ LC 123/2006, art. 23.
## 3
@excesso|Estourou o limite: sai agora ou em janeiro?
A linha é de 20% acima: 4,8 × 1,2 = **R$ 5,76 milhões**.
| Receita do ano | Excesso | Sai
| 5,5 milhões | 14,6% | Em 1º de janeiro seguinte
| 5,76 milhões | 20% exatos | Em 1º de janeiro seguinte
| 6 milhões, ultrapassados em setembro | 25% | Em 1º de outubro
1. Passou de 4,8? Então vai sair.
2. Passou de 5,76? Sai já no mês seguinte.
3. Não passou de 5,76? Termina o ano no Simples.
ex: mercado soma R$ 5,5 milhões em novembro. Paga o DAS até dezembro e muda em janeiro.
! No **ano de abertura**, passar mais de 20% do limite proporcional tem efeito desde o início da atividade. É mais grave.
= Excesso pequeno espera a virada. Excesso grande, não.
§ LC 123/2006, arts. 30 e 31.
@visita|Primeira visita que só orienta: não vale para imposto
| Fiscal de | Primeira visita | Exemplo
| Trabalho, sanitário, ambiente, segurança, medidas | Orienta e volta | Extintor vencido
| **Tributos** | Autua na hora | Venda sem nota
A orientação também cai se houver risco alto, repetição, fraude, resistência ou falta de registro de empregado.
1. O assunto é tributo? Autua.
2. Não é. O risco é alto ou é reincidente? Autua.
3. Nenhum dos dois: orienta e marca retorno.
ex: o auditor do DF encontra R$ 10.000 em vendas sem nota em uma microempresa. Lavra o auto na primeira visita.
! “Toda fiscalização de microempresa deve ser primeiro orientadora” está errado por causa do tributário.
= Extintor orienta. Nota fiscal autua.
§ LC 123/2006, art. 55.
@licit|Empate ficto: a pequena pode cobrir a oferta
A lei finge que há empate quando a pequena chega perto. Ela não ganha automaticamente: ganha a **chance de baixar**.
| Disputa | Margem | Melhor oferta de R$ 100 mil: empata até
| Pregão | 5% | R$ 105 mil
| Demais | 10% | R$ 110 mil
**Pregão**: grande oferece R$ 100 mil e a EPP, R$ 104 mil.
1. 104 está até 105? Sim, empate ficto.
2. A EPP é chamada e pode oferecer menos de 100, em 5 minutos.
3. Ofereceu R$ 99.900: vence. Não ofereceu: a grande vence.
ex: se a melhor oferta já é de outra pequena empresa, não há empate ficto.
Benefício extra: se vencer com certidão fiscal vencida, tem 5 dias úteis, prorrogáveis, para regularizar.
! O documento vencido precisa ser **apresentado** mesmo assim. O prazo é para consertar, não para esquecer.
= Chegou perto, pode cobrir.
§ LC 123/2006, arts. 42 a 45.
`);
  P("LT.pat", `
@uteis|Contar prazo em dias úteis
Desde a Lei 7.587/2024, sábado, domingo e feriado não contam no processo fiscal do DF.
1. Jogue fora o dia da intimação.
2. Comece no próximo dia útil.
3. Conte só dias úteis.
4. O último dia está dentro do prazo.
**Embargos de 5 dias, intimado na quinta-feira**
| Dia | Conta?
| Quinta (intimação) | Não
| Sexta | 1
| Sábado e domingo | Não
| Segunda a quinta | 2, 3, 4 e 5
O prazo acaba na quinta seguinte. Em dias corridos teria acabado na terça.
ex: 30 dias úteis dão cerca de seis semanas.
No TARF, tudo para de 20/12 a 10/1. O que faltava volta a correr depois.
! Material anterior a 2024 fala em dias corridos.
= Tira o primeiro, pula fim de semana, inclui o último.
§ Lei 4.567/2011, na redação da Lei 7.587/2024.
@padrao|Sem prazo na lei: 30 dias
1. A lei diz um prazo para aquele ato? Use-o.
2. Não diz? São **30 dias úteis**.
| Ato | Prazo
| Impugnar o auto | 30
| Recurso voluntário | 30
| Recurso ao Pleno | 20
| Embargos de declaração | 5
| Ato sem previsão | 30
ex: o fisco pede um documento e não marca data nem há regra própria. A empresa tem 30 dias úteis.
Intimação por publicação no Diário Oficial tem uma folga antes: só se considera feita 30 dias depois de publicada. Aí começa o prazo.
ex: publicou em 1º/3. A intimação vale a partir de 31/3, e só então correm os 30 dias úteis da defesa.
! Não junte as duas contagens em uma só: a primeira faz nascer a intimação, a segunda é o prazo.
= Na dúvida, 30.
§ Lei 4.567/2011.
@volunt|Jurisdição voluntária: pedir sem brigar
Pergunte se há conflito.
| | Contenciosa | Voluntária
| Há briga? | Sim | Não
| O que é | Contestar cobrança | Pedir ou perguntar
| Exemplos | Impugnar auto de infração | Isenção, consulta, regime especial, restituição
| Última palavra | TARF | TARF; na consulta, o Secretário
1. A empresa recebeu cobrança e discorda? Contenciosa.
2. Quer algo do fisco sem ter sido cobrada? Voluntária.
ex: João, aposentado, pede isenção de IPTU de R$ 900: voluntária. Se recebe um auto por ter declarado área errada e contesta: contenciosa.
! O nome “jurisdição” não quer dizer juiz. É tudo dentro da Administração.
= Reclamar é contenciosa. Pedir é voluntária.
§ Lei 4.567/2011.
## 2
@espont|Espontaneidade: até quando dá para consertar sem multa
Quem confessa e paga **antes** de o fisco começar não paga multa de infração.
| Aviso recebido | A fiscalização começou? | Ainda é espontâneo?
| Monitoramento: “há diferença, verifique em 30 dias” | Não | Sim
| Termo de início | Sim | Não
| Auto de infração | Sim | Não
**Deve R$ 10.000 e recebe aviso de monitoramento**
1. Paga R$ 10.000 com juros dentro do aviso.
2. Multa de infração: zero.
3. Se esperasse o termo de início, poderia pagar até mais R$ 7.500 de multa (75%).
ex: descobriu o erro e pagou na segunda. O termo chegou na terça: está salvo.
! Imposto que a empresa já **declarou** e só pagou atrasado não tem esse benefício: paga a multa de atraso (Súmula 360 do STJ).
= Monitorar é avisar. Iniciar é fiscalizar.
§ CTN, art. 138; Lei 4.567/2011.
@valid|O termo de início vale 60 dias
O termo tira do contribuinte a chance de se corrigir sem multa. Por isso não pode durar para sempre.
1. Vale por **60 dias**.
2. Pode ser renovado por igual período, com aviso.
3. Acabou e ninguém renovou nem fez outro ato? A espontaneidade volta.
| Data | Fato | Espontâneo?
| Dia da ciência | Termo de início | Não
| Fim dos 60 dias | Ninguém renovou | Volta a ser
| Semana seguinte | Empresa paga R$ 10.000 com juros | Sim: sem multa
| Depois | Chega novo termo | Tarde: já pagou
ex: se o fisco tivesse avisado a renovação antes do fim, o pagamento daquela semana não afastaria a multa.
! O vencimento do termo não anula a fiscalização. Só devolve ao contribuinte a chance de se corrigir.
= Sessenta dias sem renovar, reabre a porta.
§ Lei 4.567/2011; Decreto 33.269/2011.
@impug|Impugnar para a cobrança do que se discute
Impugnação é a defesa contra o auto. Prazo: 30 dias úteis.
**Auto de R$ 10.000: a empresa contesta só R$ 4.000**
| Parte | Situação | O DF pode cobrar?
| 4.000 discutidos | Exigibilidade suspensa | Não, até a decisão final
| 6.000 não discutidos | Aceitos | Sim, já
1. Impugnou no prazo? Abre a fase de disputa.
2. A dívida discutida não vai para dívida ativa.
3. A empresa tira certidão positiva com efeito de negativa, se o resto estiver em dia.
4. Não fez nada? **Revelia**: tudo segue para cobrança.
ex: enquanto discute, a empresa participa de licitação com essa certidão.
! Não é preciso depositar nem dar garantia para se defender (Súmula Vinculante 21).
= Brigou por parte, parou a parte.
§ CTN, art. 151, III; Lei 4.567/2011.
@declar|Declarou e não pagou: não há o que impugnar
A própria empresa disse quanto deve. Seria estranho contestar a si mesma.
| | Fiscal descobriu | Empresa declarou
| Documento | Auto de infração | Aviso de lançamento
| Quem calculou | Fisco | Empresa
| Cabe impugnação? | Sim | Não
| Próximo passo | Defesa ou pagamento | Dívida ativa
ex: a loja informa ICMS de R$ 5.000 na escrituração e não recolhe. O DF inscreve os R$ 5.000 direto, com multa de atraso e juros.
**E se declarou errado?** O caminho é retificar a declaração e provar o erro, não impugnar.
1. Crédito constituído pela declaração.
2. Não há mais decadência do que foi declarado.
3. Corre a prescrição: cinco anos para cobrar.
! O item diz que o fisco precisa lançar de novo o valor declarado. Errado.
= Quem confessa não contesta.
§ Súmula 436 do STJ.
## 3
@tarf|TARF: quem são os 14 julgadores
Tribunal Administrativo de Recursos Fiscais: segunda instância, dentro do governo do DF.
| Parte | Número
| Representantes da Fazenda | 7
| Representantes dos contribuintes | 7
| Mandato | 3 anos, com uma recondução
| Câmaras | 2, cada uma com 3 + 3
| Pleno | Reunião geral
**Por que metade e metade?** Para a decisão não ficar só com o governo.
**E o empate?** Na Câmara, 3 a 3: o presidente dá o voto de qualidade.
ex: Câmara empata em um auto de R$ 200.000. O presidente, da Fazenda, desempata.
1. Presidência: Fazenda.
2. Vice: contribuintes.
3. Defesa do DF na sessão: Procuradoria.
! O TARF não é do Judiciário. Quem perde ali ainda pode ir ao juiz.
= 7 + 7, 3 anos + 3, empate do presidente.
§ Lei 4.567/2011.
@reexame|Reexame necessário: o recurso que ninguém pediu
Quando o DF perde muito, a decisão sobe sozinha. É uma segunda conferência do dinheiro público.
| Quem decidiu | Valor retirado do contribuinte | Sobe para
| 1ª instância | Mais de R$ 40 mil | Câmara do TARF
| Câmara, sem unanimidade | Mais de R$ 80 mil | Pleno
| Caso | Sobe?
| 1ª instância cancela auto de R$ 100 mil | Sim
| 1ª instância reduz de 100 mil para 70 mil | Não: retirou 30 mil
| Câmara cancela 100 mil por 6 a 0 | Não: foi unânime
| Câmara cancela 100 mil por 4 a 2 | Sim
ex: olhe o quanto foi **retirado**, e não o tamanho do auto.
! Antes de 2024 os valores eram R$ 10 mil e R$ 30 mil.
= Perdeu mais de 40, confere. Mais de 80 e dividido, confere no Pleno.
§ Lei 4.567/2011, na redação da Lei 7.587/2024.
@extra|Recurso extraordinário ao Pleno: 20 dias
O Pleno não é uma terceira chance para todos. É preciso um motivo:
1. A decisão da Câmara **não foi unânime**; ou
2. contrariou a lei ou a prova; ou
3. é diferente de outra decisão do próprio TARF, ainda que unânime.
| Decisão da Câmara | Cabe?
| 4 a 2 contra a empresa | Sim
| 6 a 0, igual a todas as anteriores | Não, em regra
| 6 a 0, mas a outra Câmara decidiu o contrário | Sim: divergência
ex: a 1ª Câmara cobra ICMS de um tipo de venda e a 2ª não cobra. A empresa mostra as duas decisões e pede ao Pleno que escolha.
! O nome lembra o recurso ao STF, mas é outro: este é interno do DF.
! Prazo de **20** dias, e não de 30.
= Dividiu, errou ou divergiu: Pleno em 20.
§ Lei 4.567/2011.
@embarg|Embargos: pedir para explicar, não para mudar
Servem quando a decisão está **obscura, omissa ou contraditória**. Prazo: **5 dias**.
| Problema | Exemplo
| Omissão | A empresa alegou decadência e o voto não falou disso
| Contradição | O voto diz que não houve venda, mas mantém o imposto
| Obscuridade | Não dá para saber se a multa ficou em 50% ou 75%
1. Achou um desses defeitos? Embargos.
2. Só não gostou do resultado? O recurso é outro.
ex: a Câmara mantém um auto de R$ 50.000 sem tratar da decadência. Nos embargos, ela reconhece que R$ 20.000 já tinham caducado. A correção acabou mudando o valor.
! Embargos não são, em regra, para rejulgar.
= Não entendi ou faltou algo: 5 dias.
§ Lei 4.567/2011.
@consulta|Consulta: quem responde e quem revê
Consulta é a pergunta oficial de quem tem dúvida sobre a lei.
| Instância | Consulta | Restituição e benefício
| 1ª | Subsecretaria da Receita | Subsecretário da Receita
| 2ª | **Secretário** | **TARF**
**Por que não o TARF?** Ele julga conflitos. Na consulta não há conflito: há uma orientação do governo sobre como entende a lei.
1. A empresa pergunta se um serviço novo paga ISS.
2. A Subsecretaria responde que sim.
3. A empresa recorre em 30 dias ao Secretário.
ex: aplicativo de entrega de R$ 100.000 por mês quer saber se paga 2% ou 5%. A diferença é de R$ 3.000 por mês: vale perguntar.
! A troca do Secretário pelo TARF é a pegadinha certa deste ponto.
= Dúvida vai ao Secretário. Briga vai ao TARF.
§ Lei 4.567/2011.
@efcons|O escudo da consulta
Quem pergunta antes do vencimento fica protegido enquanto espera.
| Efeito | Exemplo com imposto de R$ 3.000
| Não paga juros nem multa de atraso sobre o tema | Resposta em 6 meses: deve só R$ 3.000
| O fisco não abre fiscalização sobre aquele assunto | Sobre outros assuntos, pode
A consulta **não** vale (é ineficaz) se:
1. a empresa já estava sob fiscalização do tema;
2. a lei ou uma resposta anterior já é clara;
3. foi feita só para ganhar tempo, sem descrever o caso.
ex: imposto vence dia 20. Consulta no dia 15: protegida. Consulta no dia 25: não afasta os acréscimos do que já venceu.
! A consulta não dispensa o tributo. Se a resposta for “deve”, paga-se o valor.
= Pergunte antes de vencer e antes de o fiscal chegar.
§ CTN, art. 161, § 2º.
@renun|Foi ao juiz: acabou a defesa no fisco
Não há por que duas autoridades decidirem a mesma coisa, e a palavra do juiz prevalece.
| O contribuinte | Efeito no processo administrativo
| Entra na Justiça sobre o mesmo tema | Desistência
| Paga o auto | Desistência
| Parcela | Desistência e confissão
| Entra na Justiça sobre outro tema | Segue normal
ex: auto de R$ 50.000 com dois temas: ICMS de R$ 40.000 e multa formal de R$ 10.000. A empresa vai ao juiz só contra o ICMS. O TARF continua a julgar os R$ 10.000.
1. Compare os pedidos.
2. A parte igual para.
3. A parte diferente continua.
! Não é preciso esgotar o TARF para ir ao juiz. É escolha do contribuinte.
= Mesma briga, um só ringue: o do juiz.
§ Lei 4.567/2011; Lei 6.830/1980, art. 38, parágrafo único.
`);
})();
