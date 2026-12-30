/* Explicação passo a passo dos pontos de Direito Financeiro (parte 1). Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("DF.princ", `
@unid|Unidade: um só orçamento
Cada ente (União, estado, DF, município) tem **uma** lei orçamentária por ano. Serve para impedir orçamento paralelo, escondido.
| Parte da LOA | Exemplo no DF |
| Fiscal | Polícia, educação |
| Seguridade social | Hospital, assistência |
| Investimento | Obra de estatal |
ex: A família tem uma planilha com três abas. São três partes de **uma** planilha, não três orçamentos.
! "A existência dos orçamentos fiscal, da seguridade e de investimento é exceção à unidade." Não é: os três formam uma só lei (por isso também se fala em **totalidade**).
= Uma lei, três partes.
@univ|Universalidade: tudo dentro
Toda receita e toda despesa do ente devem estar na LOA, até o empréstimo tomado.
| Princípio | Frase |
| Unidade | Um só |
| Universalidade | Tudo dentro |
| Exclusividade | Só isso dentro |
| Bruto | Sem desconto |
ex: Planilha da casa que esquece o cartão de crédito engana o dono. A universalidade obriga a pôr tudo.
Ficam fora os ingressos **extraorçamentários**: caução é dinheiro dos outros, só guardado.
! Confundir com unidade. Se a questão diz "todas as receitas e despesas", é universalidade; "um só documento", unidade.
= Universo é tudo.
@anual|Anualidade: vale por um ano
A autorização dura um exercício financeiro, que no Brasil coincide com o ano civil: 1º/1 a 31/12.
1. LOA de 2027 vale até 31/12/2027.
2. Em 2028 é preciso outra autorização.
3. O Legislativo, assim, controla o governo todo ano.
| Exceção | O que ocorre |
| Crédito especial ou extraordinário autorizado de setembro a dezembro | Reabre no ano seguinte, pelo saldo |
ex: Mesada anual: acabou o ano, os pais decidem de novo.
! Confundir com **anterioridade** tributária, que trata de quando se pode cobrar o tributo.
! O PPA vale 4 anos e isso não fere a anualidade: o princípio é do orçamento anual.
= Um ano, uma autorização.
@excl|Exclusividade: só receita e despesa
A LOA não pode levar "carona" de outro assunto. Isso evita aprovar às pressas algo que nada tem a ver.
| Na LOA | Pode? |
| Criar cargo | Não |
| Aumentar imposto | Não |
| Autorizar crédito **suplementar** | Sim |
| Autorizar operação de crédito, inclusive ARO | Sim |
ex: Contrato de aluguel que traz no meio uma cláusula de venda do carro: assunto estranho.
ARO é a antecipação de receita orçamentária, empréstimo curto para cobrir falta de caixa.
! Trocar suplementar por **especial** nas exceções. O especial precisa de lei própria.
= Só isso, mais suplementar e crédito.
§ CF, art. 165, § 8º.
@bruto|Orçamento bruto: sem descontar
Receitas e despesas aparecem pelo valor **cheio**, para o leitor ver os dois movimentos.
1. O estado arrecada 100.
2. Deve repassar 25 aos municípios.
3. Certo: receita 100 e despesa 25.
4. Errado: receita 75.
| Forma | Receita | Despesa |
| Bruta | 100 | 25 |
| Líquida (proibida) | 75 | 0 |
ex: O contracheque mostra salário de 3.000 e desconto de 300, e não só 2.700.
! Confundir com universalidade. Aqui a receita **está** no orçamento, mas pela metade.
= Cheio dos dois lados.
§ Lei 4.320/1964, art. 6º.
@espec|Especificação: nada de verba genérica
A despesa precisa ser detalhada para o Legislativo saber o que autoriza.
| Dotação | Pode? |
| "Material hospitalar: 10 milhões" | Sim |
| "Despesas diversas: 10 milhões" | Não |
| Reserva de contingência | Sim, exceção |
| Programa especial de trabalho | Sim, exceção |
ex: O filho pede R$ 200 "para coisas". A resposta é: diga para quê.
A reserva de contingência é exceção porque imprevisto, por definição, não dá para detalhar.
! Chamar de especialidade e achar que é outro princípio. É o mesmo.
= Diga em quê.
§ Lei 4.320/1964, art. 5º.
@afet|Não afetação: imposto não nasce carimbado
A receita de **impostos** não pode ser presa a um gasto, para o governo poder escolher prioridades.
| Receita | Pode vincular? |
| Imposto | Não, em regra |
| Taxa | Sim |
| Contribuição | Sim |
Exceções para impostos: saúde, ensino, administração tributária, repartição entre entes, garantia de ARO e outras da Constituição.
ex: Reservar IPVA só para estradas: proibido. Taxa de lixo para pagar a coleta: permitido.
! "O princípio proíbe vincular receita de **tributos**." Troque por **impostos**.
! Achar que quem paga IPVA tem direito a ver o dinheiro nas ruas. Imposto não tem contrapartida certa.
= Imposto livre, salvo o que a Constituição prende.
§ CF, art. 167, IV.
@estorno|Proibição de estorno: mudar verba pede lei
Passar dinheiro de um órgão, programa ou categoria para outro muda o que o Legislativo aprovou.
| Movimento | Precisa |
| Saúde para esporte | Lei |
| Ciência, tecnologia e inovação | Ato do Executivo basta |
1. A LOA deu 5 milhões à saúde.
2. O governador quer 1 milhão no esporte.
3. Pede autorização legislativa.
ex: O dinheiro que a mãe separou para o remédio não pode virar cinema sem ela concordar.
! Estender a exceção à educação ou à saúde. É só **ciência, tecnologia e inovação**.
= Mudou de gaveta, peça à Câmara.
§ CF, art. 167, VI e § 5º.
@l4320|Onde cada princípio está escrito
| Princípio | Onde |
| Unidade, universalidade, anualidade | Lei 4.320, art. 2º |
| Especificação | Lei 4.320, art. 5º |
| Bruto | Lei 4.320, art. 6º |
| Exclusividade | CF, art. 165, § 8º |
| Não afetação | CF, art. 167, IV |
ex: A questão "são princípios do art. 2º da Lei 4.320" aceita três: **UUA**, de unidade, universalidade e anualidade.
! Incluir equilíbrio ou exclusividade no art. 2º. Eles existem, mas não ali.
= Art. 2º: UUA.
`);
  P("DF.ppa", `
@ppa|PPA: o plano de quatro anos
Decore as três palavras **DOM**: diretrizes, objetivos e metas, de forma **regionalizada**.
1. Para despesas de **capital** (construir).
2. Para as **delas decorrentes** (manter o que foi construído).
3. Para programas de **duração continuada**.
| Expressão | Lei |
| Diretrizes, objetivos e metas | PPA |
| Metas e **prioridades** | LDO |
ex: Construir 10 escolas em quatro anos (capital) e depois pagar luz e professores (decorrentes).
O PPA começa no 2º ano do mandato e vai até o 1º ano do sucessor, para não haver quebra.
! Ver "metas" e marcar PPA. Olhe a companhia: com **prioridades** é LDO.
= DOM no PPA, quatro anos.
@ldo|LDO: a ponte entre o plano e o orçamento
| A LDO | Exemplo |
| Define metas e prioridades | 3 das 10 escolas em 2027 |
| Orienta a LOA | Regras para montar |
| Trata de mudança na lei tributária | Avisa alteração no IPVA |
| Política das agências de fomento | Foco do banco de desenvolvimento |
| Traz anexos da LRF | Metas e riscos fiscais |
ex: PPA: "vou reformar a casa em 4 anos". LDO: "este ano, a cozinha". LOA: "R$ 20 mil, sendo 8 em piso".
! Dizer que a LDO **fixa despesa** ou estima receita do orçamento. Isso é LOA.
! Dizer que a LDO aumenta tributo. Ela só **dispõe sobre as alterações**; o aumento vem em lei própria.
= Prioriza e orienta.
@loa|LOA: três orçamentos
| Orçamento | O que tem | Reduz desigualdade regional? |
| Fiscal | Polícia, educação, órgãos | Sim |
| Investimento | Estatais com maioria do capital votante | Sim |
| Seguridade | Saúde, previdência, assistência | **Não** |
ex: Hospital: seguridade. Polícia: fiscal. Obra de estatal que se sustenta: investimento.
Estatal **dependente** (que recebe dinheiro para folha e custeio) fica no fiscal ou na seguridade, não no de investimento.
! Colocar a **educação** na seguridade. São só três letras: S, P, A de saúde, previdência, assistência.
= SPA na seguridade; o resto no fiscal.
@inic|Quem começa e quem mexe
| Ato | Quem |
| Enviar o projeto | Só o chefe do Executivo |
| Emendar | Parlamentar |
| Votar | Legislativo |
| Sancionar | Executivo |
1. Deputado distrital não pode apresentar projeto de LOA.
2. Pode propor emenda ao projeto do governador.
ex: O chef monta o cardápio; o cliente pede troca de acompanhamento, mas não entra na cozinha para criar outro.
As três são leis **ordinárias**. A lei que diz como elas funcionam é que é complementar.
! "A iniciativa é concorrente entre os Poderes."
= Executivo propõe, Legislativo emenda.
@exclus|Exceções à exclusividade
1. Autorização para **crédito suplementar**.
2. Autorização para **operação de crédito**, inclusive ARO.
| Está na LOA | Válido? |
| "O Executivo pode suplementar até 20%" | Sim |
| "Pode contratar ARO" | Sim |
| "Fica criado o cargo de analista" | Não |
| "Pode abrir crédito especial" | Não |
ex: Já deixar combinado que pode faltar gasolina e o que fazer (suplementar) tem relação com o orçamento. Criar cargo não tem.
! Trocar suplementar por especial ou extraordinário.
= Suplementar e empréstimo pegam carona; o resto desce.
@ouro|Regra de ouro
**Operações de crédito não passam das despesas de capital.** A ideia: só se endivida para construir, não para pagar conta do mês.
1. Despesa de capital: 100.
2. Empréstimos até 100: permitido.
3. Empréstimos de 130: 30 pagariam despesa corrente. **Vedado.**
| Exceção | Exigência |
| Crédito suplementar ou especial com fim preciso | **Maioria absoluta** do Legislativo |
ex: Financiar a casa faz sentido, porque a casa fica. Financiar o supermercado do mês é sinal de alerta.
! Trocar maioria absoluta por dois terços, ou despesas de capital por **correntes**.
= Dívida para o que dura.
§ CF, art. 167, III.
@afet|Não afetação na prova de PPA e LOA
| Vinculação | Válida? |
| 5% do ICMS para estradas | Não |
| Impostos para saúde e ensino | Sim |
| Impostos para a administração tributária | Sim |
| Taxa de lixo para a coleta | Sim: não é imposto |
1. Pergunte: é **imposto**? Se não, pode.
2. Se é, está nas exceções da Constituição? Se não, não pode.
ex: Lei do DF que reserva parte do ICMS a um fundo de turismo é inconstitucional.
! Dizer que a vedação vale para todos os tributos.
= Imposto, só com licença da Constituição.
## 2
@prazos|Prazos federais
| Lei | Envio | Devolução |
| PPA | 31/8 do 1º ano de mandato | 22/12 |
| LDO | 15/4 | 17/7 |
| LOA | 31/8 | 22/12 |
1. A LDO vem antes, porque orienta a LOA.
2. PPA e LOA têm as mesmas datas; o PPA só no 1º ano do mandato.
3. Sem aprovar a LDO até 17/7, a sessão legislativa **não é interrompida**: não há recesso.
ex: O professor só sai de férias depois de entregar o plano da prova.
! Usar esses prazos para o DF. Os dele estão na Lei Orgânica.
! Dizer que a LDO pode ser rejeitada.
= LDO no meio do ano, as outras no fim.
@emenda|O que a emenda não pode cortar
Emenda à LOA precisa de três coisas:
1. Ser **compatível** com PPA e LDO.
2. Indicar **de onde sai** o dinheiro: só de anulação de despesa.
3. Não tirar de: **pessoal** e encargos, **serviço da dívida**, **transferências** constitucionais.
| Cortar para criar creche | Pode? |
| Publicidade | Sim |
| Folha de salários | Não |
| Juros da dívida | Não |
ex: Para pagar o curso, você corta o cinema, não o aluguel já contratado.
Emendas **impositivas** federais: individuais até 2% da receita corrente líquida (metade para saúde) e de bancada até 1%.
! "A emenda pode indicar excesso de arrecadação como fonte." Só anulação de despesa (além da correção de erro).
= Pessoal, dívida e repasse são intocáveis.
## 3
@anexos|Anexos de Metas e de Riscos: na LDO
| Anexo | Responde |
| Metas Fiscais | Quanto queremos arrecadar, gastar, economizar e dever |
| Riscos Fiscais | O que pode dar errado e o que faremos |
1. Meta: resultado primário de R$ 500 milhões. Metas.
2. Ação judicial que pode custar R$ 300 milhões. Riscos.
ex: Plano de viagem com a meta de gasto (metas) e o que fazer se o carro quebrar (riscos).
Quem exige é a **LRF**; quem carrega é a **LDO**.
! Colocar os anexos na LOA. Nela fica a **reserva de contingência**, que paga o risco se ele acontecer.
= Meta e risco na LDO; dinheiro guardado na LOA.
@plurian|Investimento de mais de um ano
Só pode **começar** se estiver no PPA ou em lei que autorize incluí-lo. Sem isso, é crime de responsabilidade.
| Gasto | Precisa do PPA? |
| Metrô, 3 anos de obra | Sim |
| Computadores comprados no ano | Não |
Por quê: evita obra começada que o próximo governo não termina.
ex: Você não assina um consórcio de 36 meses sem olhar o plano dos próximos anos.
! Usar o critério "obra de valor alto". O que vale é passar de **um exercício**.
= Atravessou o ano, entra no plano.
§ CF, art. 167, § 1º.
@mensagem|Até quando o Executivo pode mudar o projeto
Enquanto **não começar a votação, na comissão mista, da parte** que ele quer alterar.
| Situação | Pode mudar? |
| Comissão ainda não votou nada | Sim, tudo |
| Votou o relatório da saúde | Não a saúde; sim o resto |
| Já foi ao plenário | Não |
ex: Dá para trocar o pedido enquanto o cozinheiro não começou aquele prato.
| Outro ponto | Regra |
| Verba sem destino por veto ou emenda | Pode virar crédito, com autorização legislativa |
! Trocar por "enquanto não votado em plenário" ou "enquanto não iniciada a votação do projeto". É da **parte**, na **comissão**.
= Parte não votada, parte mutável.
`);
  P("DF.rec", `
@extra|Extraorçamentário: dinheiro dos outros
Entrou, mas não é seu: terá de devolver ou repassar.
| Ingresso | Orçamentário? |
| ICMS | Sim |
| Caução de licitação | Não |
| Consignação em folha | Não |
| Depósito judicial de terceiro | Não |
| Doação não prevista | **Sim** |
1. Pergunte: o dinheiro **pertence** ao ente?
2. Sim: orçamentário, esteja ou não na LOA.
3. Não: extraorçamentário.
ex: O síndico recebe R$ 500 de caução da festa no salão. Está na conta do prédio, mas é do morador.
! "Receita não prevista na LOA é extraorçamentária." A previsão não importa; a propriedade sim.
= É meu? Orçamentário.
@aro|ARO e empréstimo comum
| Ponto | Operação de crédito | ARO |
| Para quê | Financiar gasto novo | Cobrir falta de caixa |
| Orçamento | Orçamentária, de capital | **Extra**orçamentária |
| Paga com | Receitas futuras | Receita já prevista no ano |
1. IPTU de 100 entra em maio e já está na LOA.
2. Em março toma ARO de 40.
3. Se contasse os 40 como receita, o orçamento teria 140, mas só há 100.
4. Por isso a ARO fica fora: evita **contar duas vezes**.
ex: Vale do salário: não é dinheiro a mais, é o mesmo antes da hora.
! Dizer que toda operação de crédito é extraorçamentária.
= Empréstimo soma; antecipação só adianta.
@corr|Receitas correntes
São as do funcionamento normal do governo.
| Origem | Exemplo |
| Impostos, taxas e melhoria | IPTU |
| Contribuições | Iluminação pública |
| Patrimonial | Aluguel, dividendos |
| Agropecuária, industrial, de serviços | Venda de água |
| Transferências correntes | Repasse para custeio |
| Outras | Multa |
ex: Para uma família: salário, aluguel recebido e juros da poupança.
Frase para lembrar: **TRI**butos, **CON**tribuições, **PA**trimonial, **A**gropecuária, **I**ndustrial, **S**erviços, **T**ransferências, **O**utras.
! Colocar venda de imóvel como patrimonial. Aluguel é patrimonial; **vender** é de capital.
= Entra todo mês sem vender nada.
@cap|Receitas de capital
| Origem | Exemplo |
| Operações de crédito | Empréstimo para obra |
| Alienação de bens | Venda de terreno |
| Amortização de empréstimos | O principal que me devolvem |
| Transferências de capital | Repasse para construir |
| Outras | Integralização de capital |
Em geral, ou aumentam a dívida, ou diminuem um bem: por isso **não enriquecem**.
ex: Família que vende o carro ou pega empréstimo tem mais dinheiro, mas não ficou mais rica.
! "Amortização" confunde: **receber** a amortização é receita de capital; **pagar** é despesa de capital.
! Dinheiro da venda de bens não pode, em regra, pagar despesa corrente (LRF, art. 44).
= OAATO: operações, alienação, amortização, transferências, outras.
@juros|Juros de um lado, principal do outro
O DF emprestou 100 e recebeu 110:
1. 100 de principal: **receita de capital** (amortização).
2. 10 de juros: **receita corrente** (patrimonial ou de serviços, conforme o caso).
| Movimento | Principal | Juros |
| Recebe | Capital | Corrente |
| Paga | Capital | Corrente |
ex: Você emprestou R$ 100 ao irmão. Os 100 de volta já eram seus. Só os 10 são ganho.
A regra vale dos dois lados: juros **sempre** corrente, principal **sempre** capital.
! Colocar os 110 inteiros em um só grupo.
= Juro corre, principal é capital.
@super|Superávit corrente: capital, mas sem item
1. Receitas correntes: 100. Despesas correntes: 90.
2. Sobram 10, que financiam obra.
3. A Lei 4.320 trata os 10 como receita de **capital**.
4. Mas não os lança como item de receita **orçamentária**: os 100 já foram contados.
| Pergunta | Resposta |
| É receita de capital? | Sim |
| É item de receita orçamentária? | Não |
ex: Do salário de R$ 3.000 você guardou 300 para reforma. A renda do mês é 3.000, não 3.300.
! Marcar "é receita orçamentária de capital" por parecer coerente.
= Sobrou do corrente, financia o capital, não se soma de novo.
§ Lei 4.320/1964, art. 11, § 3º.
@orig|Originária e derivada
| Tipo | De onde vem | Exemplo |
| Originária | Do patrimônio, em relação de direito privado | Aluguel, venda de produto |
| Derivada | Do poder de **impor** | Imposto, taxa, multa |
ex: O governo aluga um prédio: você paga porque quis alugar (originária). Cobra IPTU: você paga porque a lei manda (derivada).
Pergunte: **a pessoa podia escolher não pagar?** Se sim, originária.
! Trocar os nomes pela intuição de que o imposto é a "origem" de tudo.
= Originária nasce do que é do Estado; derivada, do bolso dos outros.
@efet|Receita efetiva e não efetiva
| Receita | Entra caixa | Muda outra coisa | Efetiva? |
| IPTU | +100 | Nada | Sim |
| Empréstimo | +100 | Dívida +100 | Não |
| Venda de terreno | +100 | Terreno −100 | Não |
Regra: corrente é efetiva, capital não é. Duas exceções:
1. Recebimento de **dívida ativa**: corrente e **não** efetiva (já era direito registrado).
2. **Transferência de capital** recebida: de capital e efetiva (não devolve).
ex: Ganhar um presente enriquece; trocar a bicicleta por dinheiro, não.
! Dizer "toda corrente é efetiva".
= Enriqueceu? Efetiva.
@prim|Primária ou financeira
Serve para o **resultado primário**, que mostra se o governo se sustenta sem contar dívida e juros.
| Receita | Tipo |
| Tributos | Primária |
| Aluguel | Primária |
| Operação de crédito | Financeira |
| Juros de aplicação | Financeira |
1. Tributos 100, empréstimo 30, despesas sem juros 95.
2. Primário: 100 − 95 = **5**.
3. Com o empréstimo pareceria 35, e enganaria.
ex: Para saber se seu salário paga as contas, não some o limite do cartão.
! Marcar empréstimo como primária por entrar em caixa.
= Ganhou é primária; pegou ou rendeu, financeira.
@regime|A receita orçamentária é do ano em que entra
| Fato | Ano da receita orçamentária |
| IPTU de 2026 pago em 2027 | 2027 |
| IPTU de 2027 pago em 2027 | 2027 |
As etapas ajudam a achar o momento:
1. **Previsão**: estima na LOA.
2. **Lançamento**: identifica quem deve e quanto.
3. **Arrecadação**: o contribuinte paga ao banco. **Aqui** conta.
4. **Recolhimento**: o banco passa ao Tesouro.
ex: Para o dono da venda, o fiado de dezembro só vira dinheiro quando o freguês paga em janeiro.
! Usar o recolhimento. A lei fala em receitas **arrecadadas**.
! No **patrimônio** (contabilidade), o critério é outro: competência.
= Pagou ao banco, é daquele ano.
§ Lei 4.320/1964, art. 35.
`);
  P("DF.desp", `
@quatro|Quatro perguntas sobre o mesmo gasto
Hospital compra seringa:
| Classificação | Pergunta | Resposta |
| Institucional | Quem gasta? | Secretaria de Saúde |
| Funcional | Em que área? | 10 Saúde |
| Programática | Para quê? | Programa de atenção hospitalar |
| Natureza | Com o quê? | 3.3.90.30, consumo |
ex: O mesmo gasto de férias: quem pagou (mãe), área (lazer), objetivo (visitar a avó), objeto (passagem).
As quatro existem **ao mesmo tempo**; uma não exclui a outra.
! Trocar institucional por funcional: Secretaria de Saúde é quem (institucional); Saúde é a área (funcional).
= Quem, onde, para quê, com quê.
@matr|Matricialidade: subfunção com outra função
Funcional = função (2 dígitos) + subfunção (3 dígitos). A subfunção pode "visitar" outra função.
| Combinação | Pode? |
| 12 Educação + 126 Tecnologia da Informação | Sim |
| 10 Saúde + 301 Atenção básica | Sim, a natural |
| 28 Encargos especiais + subfunção de outra | **Não** |
ex: Informática existe na escola, no hospital e na polícia. Não é preciso uma função para cada.
A função **28** cuida de dívida, sentença e indenização: gastos sem produto. Só combina com as suas.
! Dizer que toda subfunção só combina com a função a que está ligada.
= Livre para combinar, menos a 28.
@acao|Projeto, atividade e operação especial
| Ação | Tem fim? | Gera produto? | Exemplo |
| Projeto | Sim | Sim, novo | Construir escola |
| Atividade | Não | Sim, mantém | Manter a escola |
| Operação especial | Não importa | **Não** | Juros da dívida |
1. Constrói o posto: projeto.
2. Paga luz e médico todo mês: atividade.
3. Paga o empréstimo da obra: operação especial.
ex: Casar é projeto; cuidar da casa é atividade; pagar a dívida da festa é operação especial.
Na União, o número ajuda: ímpar é projeto, par é atividade, zero é operação especial.
! Marcar reforma que **amplia** como atividade. Se aperfeiçoa ou expande, é projeto.
= Começa e acaba; não acaba; só paga.
@nat|Lendo o código 3.3.90.30
| Parte | Número | Significa |
| Categoria | 3 | Corrente |
| Grupo | 3 | Outras correntes |
| Modalidade | 90 | Aplicação direta |
| Elemento | 30 | Material de consumo |
1. 4.4.90.51: capital, investimento, direta, obras.
2. 3.1.90.11: corrente, pessoal, direta, vencimentos.
3. 4.6.90.71: capital, amortização, direta, principal da dívida.
ex: É como CEP: do geral (estado) ao particular (rua).
Na LOA, basta detalhar até a **modalidade**; o elemento pode aparecer só na execução.
! Trocar a ordem de grupo e modalidade. É C-G-M-E.
= Categoria, grupo, modalidade, elemento.
@juros|Juros correm, amortização é capital
| Pagamento | Categoria | Grupo |
| Juros e encargos | Corrente (3) | 2 |
| Amortização (principal) | Capital (4) | 6 |
1. Parcela da dívida: 110.
2. Principal 100: grupo 6, capital. A dívida diminui.
3. Juros 10: grupo 2, corrente. O patrimônio diminui.
ex: Na prestação da casa, a parte do principal deixa você mais dono; os juros só vão embora.
! Colocar "serviço da dívida" todo em um grupo. Serviço da dívida é a **soma** dos dois.
= Juro não devolve dívida, só custa.
@inv|Investimento ou inversão financeira
Pergunte: **o país ganhou algo novo, ou só trocou de dono?**
| Compra | Classificação |
| Terreno **para construir** hospital | Investimento |
| Construção | Investimento |
| Equipamento novo | Investimento |
| Prédio pronto, já em uso | Inversão |
| Ações de empresa já existente, sem aumentar o capital | Inversão |
ex: Construir uma casa aumenta o número de casas da cidade. Comprar uma usada, não.
! Classificar todo imóvel como inversão. O terreno necessário à obra é investimento.
= Novo, investe; usado, inverte.
@m91|Modalidade 91: entre órgãos do mesmo orçamento
A modalidade diz **quem aplica** o dinheiro.
| Código | Quem |
| 90 | O próprio ente, direto |
| 91 | Outro órgão do **mesmo** orçamento |
| 40 | Municípios |
| 50 | Entidade sem fins lucrativos |
1. A secretaria paga 100 de contribuição patronal ao instituto de previdência do DF.
2. Para uma é despesa, para o outro é receita.
3. Marcada com 91, a soma geral desconta e não conta em dobro.
ex: A mãe dá R$ 50 ao filho: a família não gastou 50.
! Dizer que a 91 é transferência a outro ente.
= Saiu de um bolso e entrou em outro da mesma calça.
@subv|Subvenção social e econômica
| Tipo | Quem recebe | Exemplo |
| Social | Entidade **sem fins lucrativos** de assistência, saúde, educação ou cultura | Asilo |
| Econômica | **Empresa**, pública ou privada | Transporte coletivo |
As duas cobrem **custeio** (despesa do dia a dia) e são despesa corrente.
ex: Ajuda para o asilo comprar comida: social. Dinheiro para a empresa de ônibus manter a tarifa baixa: econômica.
! Entidade sem lucro recebendo dinheiro para **construir** não é subvenção: é auxílio ou contribuição de capital.
= Sem lucro, social; empresa, econômica.
@cons|Material de consumo: um critério basta
| Critério | Exemplo |
| Dura até 2 anos | Uniforme |
| Frágil | Copo de vidro |
| Perecível | Alimento |
| Incorporável a outro bem | Peça de carro |
| Transformável | Tijolo |
1. Pen drive: pode durar mais de 2 anos, mas é frágil. Consumo.
2. Mesa: não cai em nenhum. Permanente.
ex: O tijolo dura cem anos, mas vira parede: consumo.
! Decidir só pela durabilidade, ou pelo preço.
! Exigir todos os critérios juntos.
= Basta um para consumir.
@efet|Despesa efetiva e não efetiva
| Despesa | Caixa | Outra mudança | Efetiva? |
| Salário | −100 | Nada | Sim |
| Comprar carro | −100 | Carro +100 | Não |
| Amortizar dívida | −100 | Dívida −100 | Não |
| Material para estoque | −100 | Estoque +100 | Não |
Regra: corrente é efetiva, capital não. Exceções: material para **estoque** (corrente, não efetiva) e **transferência de capital** (de capital, efetiva).
ex: Jantar fora empobrece; comprar um celular troca dinheiro por celular.
! "Toda despesa corrente reduz o patrimônio."
= Sobrou algo no lugar? Não efetiva.
`);
  P("DF.cred", `
@tres|Os três créditos adicionais
| Crédito | Situação | Exemplo |
| Suplementar | A dotação **existe** e é pouca | Faltou gasolina |
| Especial | A dotação **não existe** | Hospital fora do plano |
| Extraordinário | Urgente **e** imprevisível | Enchente |
1. Já existe verba? Sim: suplementar.
2. Não, mas pode esperar a lei? Especial.
3. Não dá para esperar nem prever? Extraordinário.
ex: Planilha de casa: aumentar o valor da linha "luz" (suplementar), criar a linha "curso" (especial), pagar o cano que estourou (extraordinário).
! Chamar de extraordinário o que era previsível, como a folha de pagamento.
= Reforça, cria, socorre.
@loa|Só o suplementar cabe na LOA
| Crédito | Autorização |
| Suplementar | Na própria LOA ou em lei |
| Especial | Lei **específica** |
| Extraordinário | Não precisa de lei antes |
Por quê: a LOA pode prever que uma verba conhecida falte. Não pode prever o que nem existe.
ex: "Fica o Executivo autorizado a suplementar até 20%" resolve sem ir à Câmara toda vez.
Abertura: em geral por **decreto**. Na União, o suplementar autorizado em lei própria e o especial já são abertos com a lei.
! "A LOA pode autorizar créditos suplementares e especiais."
= Suplementar pega carona, especial não.
@rec|Quem dispensa indicar a fonte
| Crédito | Indica recurso? |
| Suplementar | Sim |
| Especial | Sim |
| Extraordinário | **Não é obrigatório** |
As fontes dos dois primeiros: superávit financeiro, excesso de arrecadação, anulação de dotação, operação de crédito, reserva de contingência e recursos sem despesa.
ex: Quando a casa pega fogo, primeiro se chama o bombeiro, depois se vê a conta.
! Dizer que ele é **proibido** de indicar. Pode, mas não precisa.
! E, por ter sido aberto sem fonte, ele é descontado do excesso de arrecadação depois.
= Emergência gasta primeiro.
@ano|Quais passam para o ano seguinte
| Crédito | Passa? |
| Suplementar | **Nunca** |
| Especial autorizado em outubro | Sim, pelo saldo |
| Extraordinário aberto em novembro | Sim, pelo saldo |
| Especial autorizado em junho | Não |
1. Especial de 50, autorizado em outubro.
2. Gastou 30 até dezembro.
3. Reabre **20** no ano seguinte.
ex: O vale-presente comprado perto do Natal pode ser usado em janeiro; o de junho já venceu.
Os quatro meses são setembro a dezembro, contados da **autorização**.
! Contar da abertura, ou reabrir o valor cheio.
= Fim de ano, com saldo, menos o suplementar.
@sup|Superávit financeiro: a conta
Usa o **balanço patrimonial do ano anterior**.
1. Ativo financeiro: 100.
2. Passivo financeiro: −70. Sobram 30.
3. Saldo de crédito reaberto: −10 (já tem dono).
4. Operação de crédito ligada a ele: + (se houver).
5. Disponível: **20**.
| Se houvesse empréstimo ligado de | Superávit |
| 0 | 20 |
| 4 | 24 |
ex: Tem 100 na conta, deve 70, e já prometeu 10 ao pintor. Livre: 20. Se o banco ainda vai liberar 4 para o pintor, sobram 24.
! Confundir com superávit **orçamentário** (receita menos despesa do ano).
! Somar o saldo reaberto.
= Tenho, menos devo, menos prometi, mais o que vem para isso.
? Ativo financeiro 500, passivo 380, reabertos 40, operações ligadas 15. => 500 − 380 − 40 + 15 = 95.
@exc|Excesso de arrecadação: a conta
1. Previsto até outubro: 400. Arrecadado: 450.
2. Diferença: 50, considerando a tendência do resto do ano.
3. Extraordinários abertos no ano: −15.
4. Disponível: **35**.
| Passo | Por quê |
| Olhar a tendência | Novembro pode cair |
| Tirar o extraordinário | Foi aberto sem fonte e já comeu parte |
ex: Ganhou R$ 50 de hora extra, mas gastou 15 no pronto-socorro sem ter previsto. Livres: 35.
! Esquecer de descontar os extraordinários.
! Usar o saldo do ano anterior: aquele é o superávit financeiro.
= A mais que o previsto, menos a emergência.
@mp|Como se abre o extraordinário
| Ente | Instrumento |
| União | Medida provisória |
| Estado com medida provisória na Constituição | Medida provisória |
| Onde ela não existe | Decreto, com aviso **imediato** ao Legislativo |
É a única matéria orçamentária em que cabe medida provisória.
ex: Enchente no sábado: não há como esperar votação. Abre-se, usa-se, e o Legislativo é avisado.
O requisito é dobrado: **imprevisível e urgente**, como guerra, comoção interna ou calamidade.
! "Pode-se abrir crédito especial por medida provisória em caso de relevância." Não pode.
= Só o extraordinário cabe em MP.
@rem|Remanejar não é abrir crédito
| Movimento | De onde para onde |
| Remanejar | De um **órgão** a outro |
| Transpor | De um **programa** a outro, no mesmo órgão |
| Transferir | De uma **categoria econômica** a outra |
| Crédito adicional | Dotação insuficiente ou inexistente |
1. Extinguiu a Secretaria A: a verba vai para a B. Remanejamento.
2. Faltou dinheiro para vacina: suplementar.
ex: Mudar de ideia sobre a viagem (remanejar) é diferente de descobrir que ela custa mais (suplementar).
Os três precisam de lei, exceto em **ciência, tecnologia e inovação**.
! Usar "remanejamento" para qualquer troca de verba.
= Falta de dinheiro: crédito. Mudança de plano: remanejo.
`);
  P("DF.lrfplan", `
@ldo|O que a LRF mandou pôr na LDO
| Tarefa | Exemplo |
| Equilíbrio entre receita e despesa | Não gastar o que não entra |
| Critérios de limitação de empenho | Cortar viagem primeiro |
| Controle de custos e avaliação | Quanto custa um aluno |
| Condições para repassar a entidades | Regras para ajudar o asilo |
| Dois anexos | Metas e riscos |
ex: A Constituição criou a LDO como lista de prioridades; a LRF a transformou também em manual de disciplina.
Por que o critério de corte vem antes: na crise ninguém quer ceder, então a regra é combinada com calma.
O art. 3º, que tratava do **PPA**, foi vetado: não há regra da LRF ali.
! Colocar a reserva de contingência **dentro** da LDO. Ela define forma e montante; o dinheiro fica na LOA.
= Equilíbrio, corte, custo, repasse, anexos.
@amf|Anexo de Metas Fiscais
| Contém | Período |
| Metas de receita, despesa, primário, nominal e dívida | Ano + 2 seguintes |
| Avaliação das metas | Ano anterior |
| Evolução do patrimônio líquido | Últimos 3 anos |
| Situação da previdência | Atual e projetada |
| Renúncia de receita e margem para gasto continuado | Ano |
1. LDO para 2028: metas de 2028, 2029 e 2030.
2. Avalia o cumprimento de 2026.
3. Mostra patrimônio de três anos.
ex: Meta de emagrecer com três marcas futuras, o resultado do ano passado e o histórico da balança.
! Trocar os números: metas olham **3 anos para a frente** (o ano e dois); patrimônio olha **3 para trás**.
= Futuro com metas, passado com contas.
@arf|Anexo de Riscos Fiscais
Lista o que **pode** abalar as contas e o que se fará.
| Risco | Providência |
| Ação judicial de R$ 500 milhões | Usar a reserva de contingência |
| Garantia a empréstimo de outro | Cobrar a contragarantia |
| Queda na economia | Limitar empenho |
**Passivo contingente** é dívida que depende de algo incerto, como perder um processo.
ex: No plano da viagem, a página "e se o carro quebrar?".
! Colocar aqui dívida **certa**. Precatório já reconhecido é dívida, não risco.
! Dizer que é anexo da LOA.
= O que pode dar errado e o plano B.
@res|Reserva de contingência em duas leis
| Lei | Papel |
| LDO | Define a **forma de uso** e o **montante** |
| LOA | **Contém** o dinheiro |
1. LDO: "1% da receita corrente líquida".
2. RCL de 30 bilhões: 300 milhões.
3. LOA: dotação de 300 milhões.
4. Perdeu a ação: abre crédito usando a reserva.
ex: A regra da casa diz "guardar 5% do salário" (LDO). O envelope com o dinheiro é a LOA.
É exceção à especificação: não diz em que será gasta.
! "A reserva de contingência é fixada na LDO e nela fica consignada."
= LDO diz quanto, LOA guarda.
@p30|Trinta dias depois do orçamento
1. Publica a LOA.
2. Em até **30 dias**, o **Executivo** fixa a programação financeira e o cronograma **mensal** de desembolso.
3. No mesmo prazo, desdobra a receita em metas **bimestrais** de arrecadação.
| Documento | Ritmo |
| Desembolso (saída) | Mensal |
| Arrecadação (entrada) | Bimestral |
ex: Saiu o orçamento da casa: agora se decide o que pagar em cada mês, pois o salário não entra todo em janeiro.
! Trocar mensal por bimestral, ou dizer que cada Poder faz o seu cronograma. É o Executivo.
= 30 dias: sai por mês, entra por bimestre.
§ LRF, arts. 8º e 13.
@lim|Limitação de empenho
1. Fim do **bimestre**: a receita ameaça a meta de resultado primário ou nominal.
2. Nos **30 dias seguintes**, cada Poder e o Ministério Público limitam empenho e movimentação, por **ato próprio**.
3. Critério: o que a LDO fixou.
4. A receita voltou? Recompõe **proporcionalmente** ao corte.
| Quem corta o Legislativo? | Resposta |
| O próprio Legislativo | Sim |
| O Executivo | Não: STF, ADI 2.238 |
ex: Receita caiu em março e abril: corte até 30 de maio.
! "Se o Poder não cortar, o Executivo corta por ele." Estava na LRF e foi derrubado.
! Olhar por quadrimestre. A verificação é **bimestral**.
= Bimestre ruim, 30 dias para apertar.
§ LRF, art. 9º.
@nao|O que não pode ser cortado
| Despesa | Corta? |
| Obrigação constitucional ou legal | Não |
| Serviço da dívida | Não |
| O que a LDO ressalvar | Não |
| Inovação e pesquisa de fundo próprio | Não |
| Viagem, propaganda, evento | Sim |
ex: Apertou o mês: você corta o streaming, não a pensão nem a prestação da casa.
A pesquisa entrou na lista com a LC 177/2021.
! "Investimentos não podem ser limitados." Podem, salvo se a LDO ressalvar.
= Obrigação, dívida, ressalva, pesquisa.
@aud|Audiências públicas das metas
O Executivo mostra o cumprimento das metas de cada **quadrimestre**.
| Quadrimestre | Audiência até o fim de |
| Janeiro a abril | Maio |
| Maio a agosto | Setembro |
| Setembro a dezembro | Fevereiro |
1. Acabou o quadrimestre.
2. Tem o mês seguinte para apresentar.
3. O último dá um mês a mais: fevereiro.
ex: Reunião de pais depois de cada etapa do ano.
Ocorre na comissão do Legislativo que cuida do orçamento.
! Trocar por bimestre, ou por janeiro no último.
= Maio, setembro, fevereiro.
@vin|Dinheiro carimbado não perde o carimbo
Recurso vinculado só serve ao seu fim, **mesmo em outro ano**.
1. Verba da saúde em 2026: 100.
2. Gastou 80.
3. Os 20 seguem em 2027 **para a saúde**.
| Uso em 2027 | Pode? |
| Remédio | Sim |
| Asfalto | Não |
ex: O dinheiro que a avó deu para o material escolar não vira videogame porque sobrou em janeiro.
! "Encerrado o exercício, o saldo fica livre." Não fica.
= Virou o ano, não virou o destino.
§ LRF, art. 8º, parágrafo único.
`);
})();
