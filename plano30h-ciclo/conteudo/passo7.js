/* Explicação passo a passo dos pontos de tributação. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("DT.garant", `
@bens|Quase tudo do devedor pode pagar o tributo
1. Liste os bens e rendas do devedor.
2. Tire só os que a **lei** diz absolutamente impenhoráveis.
3. O resto responde.
| Bem | Responde?
| Loja, estoque, carro de passeio | Sim
| Terreno com hipoteca do banco | Sim
| Imóvel doado pelo pai com cláusula de impenhorabilidade | **Sim**
| Salário, ferramenta de trabalho | Não
| Casa onde a família mora | Não, em regra
| A mesma casa, por IPTU **dela** | Sim
**Por que a cláusula do pai não vale?** Porque é vontade de particular. Ninguém pode combinar em casa que não paga imposto.
ex: dívida de ICMS de R$ 80.000. João só tem a casa da família e um terreno doado com cláusula, de R$ 100.000. Penhora-se o terreno.
! O item diz “bens gravados por cláusula de impenhorabilidade não respondem”. Só a impenhorabilidade da **lei** protege.
= Lei protege. Contrato, não.
§ CTN, art. 184; Lei 8.009/1990, art. 3º, IV.
@fra|Vendeu depois de inscrito: a venda não vale para o fisco
**Linha do tempo de uma dívida de R$ 50.000**
| Data | Fato | Fraude?
| 1º/2 | Vende um carro, dívida ainda sem inscrição | Não
| 10/3 | DF inscreve em dívida ativa | Marco
| 15/3 | Vende o terreno e fica sem nada | **Sim**, presumida
1. A dívida estava **inscrita** antes da venda? Sim.
2. Sobrou patrimônio que pague? Se sobrou R$ 50.000 em outros bens, não há fraude.
3. Não sobrou: o DF pode penhorar o terreno, mesmo na mão do comprador.
| | Dívida comum | Dívida tributária
| Marco | Ação ou registro da penhora | **Inscrição**
| Boa-fé do comprador | Protege | Não protege
ex: Maria comprou o terreno de boa-fé. Perde para o fisco e cobra de João. Por isso se pede certidão antes de comprar.
! A banca põe “citação” ou “ajuizamento” como marco. Desde a LC 118/2005, é a **inscrição**.
= Inscreveu, não venda sem guardar.
§ CTN, art. 185; Tema 290 do STJ.
@ind|Bloqueio geral: três fracassos antes
O juiz só torna **todos** os bens indisponíveis se:
1. o devedor foi **citado**;
2. não pagou **nem** indicou bens no prazo;
3. o fisco procurou e **não achou** bens penhoráveis.
Aí o juiz comunica cartórios, bancos e Detran.
| Situação | Cabe?
| Ainda não foi citado | Não
| Citado, indicou um carro | Não, a princípio
| Citado, calado, nada achado em banco, cartório e Detran | Sim
**Limite**: dívida de R$ 50.000 e bloqueio achou R$ 70.000. O juiz libera R$ 20.000 logo.
ex: é diferente da penhora de um bem. É um cadeado sobre tudo, inclusive o que aparecer depois.
! Não confunda com a **penhora on-line** de dinheiro: essa não exige esgotar buscas.
! Quem decreta é o **juiz**, e não o fisco.
= Citou, calou, não achou: bloqueia até o valor.
§ CTN, art. 185-A; Súmula 560 do STJ.
@pref|Fora da falência: só o trabalho passa na frente
**João deve e tem um imóvel de R$ 100.000**
| Credor | Valor | Ordem
| Empregado | 30.000 | 1º
| DF, ICMS | 50.000 | 2º
| Banco, com hipoteca | 60.000 | 3º
1. Paga o empregado: sobram 70.000.
2. Paga o DF: sobram 20.000.
3. O banco recebe 20.000 e fica sem 40.000, embora tivesse hipoteca.
**Por quê?** O salário é comida na mesa. O tributo é de todos. O banco assumiu risco.
ex: acidente de trabalho recebe a mesma preferência do salário.
| | Fora da falência | Na falência
| Tributo contra hipoteca | Tributo ganha | Hipoteca ganha
! O item não diz se há falência? Use a regra geral, do art. 186, caput.
= Trabalho, tributo, o resto.
§ CTN, art. 186.
@fal|Na falência, a fila muda
**Massa falida com R$ 1.000.000**
| Ordem | Credor | Crédito | Recebe | Sobra
| Antes | Dívidas da própria massa | 100 mil | 100 | 900
| 1º | Trabalho até 150 mínimos e acidente | 300 mil | 300 | 600
| 2º | Banco com garantia real | 400 mil | 400 | 200
| 3º | Tributos, **sem multa** | 350 mil | **200** | 0
| 4º | Comuns (quirografários) | 500 mil | 0 | 0
| 5º | Multas, inclusive tributárias | 80 mil | 0 | 0
1. Tire primeiro o que surgiu depois da falência.
2. Siga a fila até o dinheiro acabar.
ex: empregado com crédito acima de 150 salários mínimos: o excesso cai para a fila dos comuns.
**Garantia real só até o valor do bem.** Empréstimo de 400 com imóvel de 300: 100 vão para os comuns.
! Três trocas da banca: tributo antes da garantia real; multa junto do tributo; trabalho sem limite.
= Trabalho, garantia, tributo, comuns, multa.
§ CTN, art. 186, parágrafo único; Lei 11.101/2005, art. 83.
@conc|União e DF: ninguém fura a fila
Antes: União recebia primeiro, depois estados e DF, depois municípios.
Desde 2021: o STF disse que isso fere a igualdade entre os entes.
**Bem de R$ 60.000; dívida de 60.000 com a União e 60.000 com o DF**
| | Regra antiga | Hoje
| União | 60.000 | Concorre
| DF | 0 | Concorre
1. O texto do CTN ainda pode trazer a ordem antiga.
2. O STF a considerou não recebida pela Constituição.
3. A Súmula 563 do STF foi cancelada.
ex: com dívidas iguais, uma divisão proporcional daria R$ 30.000 a cada um.
**E “não se sujeita a concurso”?** Quer dizer que o fisco não precisa entrar na fila da falência ou do inventário: a execução fiscal dele continua.
! “Segundo o CTN, a União prefere aos estados” foi letra da lei. Pela jurisprudência atual, está errado.
= Federação não tem irmão mais velho.
§ CTN, art. 187; ADPF 357 do STF.
@ext|Tributo depois da falência: vem antes da fila
Olhe a **data do fato gerador**.
| Fato gerador | Nome | Posição
| Antes da falência | Concursal | 3º lugar
| Durante a falência | **Extraconcursal** | Antes da fila
**Falência decretada em 10/5**
1. ICMS de março, R$ 40.000: 3º lugar.
2. IPTU do prédio no ano seguinte, R$ 10.000: extraconcursal, pago antes dos empregados com créditos antigos.
**Por quê?** A massa continua existindo, usando prédios e vendendo bens. Se não pagasse as próprias contas, ninguém lidaria com ela.
ex: a massa vende o estoque por R$ 200.000 para pagar credores: o ICMS dessa venda é extraconcursal.
! Existem gastos ainda mais urgentes dentro dos extraconcursais, na ordem da Lei 11.101. Mas todos vêm antes do 1º da fila.
= Nasceu depois, recebe antes.
§ CTN, art. 188; Lei 11.101/2005, art. 84.
@rec|Quer recuperação? Acerte com o fisco
1. A empresa pede recuperação judicial.
2. Os credores aprovam o plano.
3. Para o juiz **conceder**, é preciso prova de regularidade fiscal.
4. Não pode pagar tudo? **Parcelar** basta: gera certidão positiva com efeito de negativa.
| Dívida tributária de R$ 500.000 | Juiz concede?
| Ignorada | Não, em regra
| Paga | Sim
| Parcelada, em dia | Sim
Outras situações que pedem quitação:
| Ato | Prova de quitação de
| Extinguir obrigações do falido | Todos os tributos
| Partilha de herança | Tributos dos bens
| Contratar com o governo | Tributos do ente e da atividade
ex: a empresa parcela R$ 500.000 em condições especiais da lei e apresenta a certidão.
! Tributo **não entra** no plano de recuperação: os credores não votam desconto de ICMS.
! Arrolamento sumário: a partilha sai sem o ITCD pago antes (Tema 1.074 do STJ).
= Sem certidão, sem recuperação.
§ CTN, arts. 191 a 193.
@rol|A lista de garantias pode crescer
1. O CTN enumera garantias.
2. Diz também que elas **não excluem outras** previstas em lei.
3. Logo, a lista é só de exemplos.
| Garantia | Está no CTN? | Vale?
| Preferência na cobrança | Sim | Sim
| Arrolamento de bens (Lei 9.532) | Não | Sim: outra lei criou
| Fiança bancária oferecida | Não | Sim
**A garantia não muda a natureza do crédito**
ex: a empresa dá um imóvel em hipoteca para garantir ICMS de R$ 200.000. Virou dívida civil? Não. Continua tributária, com prescrição do CTN e execução fiscal.
| Garantia | Privilégio
| Assegura o pagamento | Coloca na frente
| Hipoteca, fiança | Preferência
! “Rol taxativo” ou “a garantia altera a natureza do crédito para a da obrigação garantida”: as duas estão erradas.
= Pode somar garantia. O crédito segue tributo.
§ CTN, art. 183.
`);
  P("DT.juris", `
@sv31|Aluguel de coisa: nem ISS nem ICMS
1. ISS exige **serviço**: alguém fazendo algo para você.
2. ICMS exige **mudança de dono**.
3. Aluguel não tem nenhum dos dois.
| Contrato | ISS | ICMS
| Aluguel de carro sem motorista, R$ 200 | Não | Não
| Carro com motorista, R$ 400 | Pode haver, é outro serviço | Não
| Venda do carro | Não | Sim, se é comerciante
ex: locadora fatura R$ 1.000.000 em aluguéis. ISS de 5% seriam R$ 50.000: indevido.
Paga então o quê? IR, PIS e Cofins sobre a receita. E, com a Reforma, **IBS e CBS**, que alcançam bens e serviços em geral, inclusive locação.
! Se o contrato mistura aluguel e serviço de forma inseparável, o ISS pode incidir. A súmula fala da **locação pura**.
= Só emprestou por dinheiro: sem ISS.
§ Súmula Vinculante 31.
@soft|Software: a disputa entre estado e município acabou
| Antes | Hoje
| Prateleira: ICMS | ISS
| Sob encomenda: ISS | ISS
| Baixado: os dois queriam | ISS
1. O programa é criação intelectual e tem suporte.
2. Você recebe **licença de uso**.
3. Está na lista da LC 116.
ex: antivírus de R$ 200 por ano, ISS de 2%: R$ 4. Se fosse ICMS de 20%: R$ 40.
**E quem pagou ICMS no passado?** O STF **modulou**: marcou uma data em 2021 para separar os casos, sem cobrar os dois impostos do mesmo contribuinte.
| Também é ISS, segundo o STF | Também não é
| Franquia | Locação pura
| Plano de saúde | Industrialização de bem que volta à venda
! O aparelho em que o programa vem continua com ICMS.
= Programa, ISS sempre.
§ ADIs 1.945 e 5.659 do STF.
@t69|ICMS e ISS não são faturamento da loja
PIS e Cofins incidem sobre a receita. O ICMS passa pelo caixa da loja, mas é do estado.
**Venda de R$ 1.000, com ICMS de R$ 200; PIS e Cofins de 9,25%**
| | Base | Contribuição
| Com ICMS dentro | 1.000 | 92,50
| Sem ICMS (Tema 69) | 800 | 74,00
Diferença: R$ 18,50 a menos em cada venda dessas.
1. A receita é da empresa? Entra.
2. Só passa por ela e vai ao estado ou município? Sai.
O mesmo raciocínio foi aplicado ao **ISS** (Tema 118, em 2026).
ex: qual ICMS se tira? O **destacado na nota**, R$ 200, e não o que sobrou a pagar depois dos créditos.
! A regra é de PIS e Cofins. Não a estenda sozinho a outros tributos: o STF decidiu diferente em casos como a contribuição sobre a receita bruta (Tema 1.048).
= Dinheiro de passagem não é receita.
§ Temas 69 e 118 do STF.
@t1348|Sócio entrega imóvel à empresa: sem ITBI, até o capital
**Prédio de R$ 1.000.000; capital integralizado de R$ 700.000; o resto vai para reserva**
| Parte | ITBI
| R$ 700.000, capital | Imune
| R$ 300.000, reserva | Paga: 2% = R$ 6.000
E se a empresa vive de vender ou alugar imóveis?
| Situação | Dúvida antiga | Tema 1.348, de 2026
| Integralização de **capital**, imobiliária | Pagava | **Imune**
| Fusão, incorporação, cisão | Paga se a atividade principal é imobiliária | A ressalva continua para esses casos
1. É integralização de capital? Imune, qualquer que seja a atividade.
2. O valor passou do capital? O excesso paga (Tema 796).
ex: João cria uma empresa de aluguel e entrega um apartamento de R$ 400.000 como capital de R$ 400.000. Não paga ITBI.
! Material anterior a outubro de 2026 diz que imobiliária paga na integralização. Veja a data.
= Virou capital, imune. Sobrou, paga.
§ Constituição, art. 156, § 2º, I; Temas 796 e 1.348 do STF.
@vgbl|VGBL na morte não é herança
1. João paga um VGBL por anos e indica Ana como beneficiária.
2. João morre. O plano paga R$ 300.000 a Ana.
3. Isso veio da **herança**? Não: veio do **contrato** com a seguradora, como um seguro de vida.
4. Sem herança, sem ITCD.
| O que Ana recebeu | ITCD a 4%
| Apartamento de R$ 300.000 | R$ 12.000
| VGBL de R$ 300.000 | Zero
| PGBL de R$ 300.000 | Zero
ex: a lei de um estado cobrava sobre o plano. O STF a derrubou.
**E o imposto de renda?** É outra conversa: pode incidir no resgate, conforme o plano.
! A decisão trata da **morte do titular**. Não cubra com ela fraudes: usar o plano só para esconder doação pode ser questionado pelo fisco.
= Seguro não é herança.
§ Tema 1.214 do STF.
@mult|Quatro tetos de multa
| Multa | Quando | Teto | Em ICMS de R$ 10.000
| Moratória | Só atrasou | 20% | 2.000
| Isolada | Descumpriu dever ligado a tributo | 60%, em regra | 6.000
| Qualificada | Fraude | 100% | 10.000
| Qualificada, reincidente | Fraude de novo | 150% | 15.000
1. Veja o que aconteceu: atraso, papel ou fraude.
2. Aplique o teto.
ex: nota emitida com erro em operação que já teve o imposto pago: multa isolada de 80% cai para 60%, R$ 6.000. Com agravante, o teto sobe a 100%.
A LC 236/2026 levou ao CTN o teto **geral** de 75% para a multa comum.
! Confira a que multa o item se refere. “O STF fixou 20%” só vale para a **moratória**.
= Atraso 20, papel 60, fraude 100, repetiu 150.
§ Temas 816, 487 e 863 do STF; CTN, art. 113-A.
@sel|Juro do DF: no máximo a SELIC
1. Estados, DF e municípios podem ter regra própria de juros e correção.
2. Mas não podem passar do que a União usa: a **SELIC**.
| Dívida de R$ 10.000, SELIC de 10% no ano | Válido?
| Lei local cobra 8% | Sim
| Lei local cobra 10% | Sim
| Lei local cobra 1% ao mês mais inflação de 4%: 16% | Não: reduz a 10%
ex: o contribuinte paga R$ 1.000 de encargos, e não R$ 1.600.
**A SELIC já é juros e correção juntos.** Por isso não se soma a ela outro índice no mesmo período.
E quando o DF devolve? Usa o mesmo índice que cobra.
! O 1% do mês do pagamento faz parte do modelo federal e do DF. A regra do STF é sobre não ultrapassar o padrão da União.
= Pode ser menor, nunca maior.
§ Temas 1.062 e 1.217 do STF.
@pol|Sanção política: cobrar pelo sufoco
O fisco tem caminho próprio: inscrever, protestar, executar. Não pode sufocar o negócio.
| Medida para forçar pagamento | Pode?
| Fechar a loja | Não: Súmula 70
| Reter mercadoria até pagar | Não: Súmula 323
| Proibir de emitir nota | Não: Súmula 547
| Protestar a dívida em cartório | **Sim**
| Negar certidão negativa | Sim
| Executar e penhorar | Sim
1. A medida impede de trabalhar? Proibida.
2. Só cobra ou informa? Permitida.
ex: caminhão com R$ 50.000 de mercadoria sem nota. O fiscal pode reter **pelo tempo de** documentar a infração. Lavrado o auto, libera: não pode dizer “só sai se pagar”.
! Exceção cobrada: cassar registro de fabricante de cigarros devedor contumaz foi aceito pelo STF, pelo caso extremo. E o regime do **devedor contumaz** (LC 225/2026) traz restrições próprias.
= Cobrar pode. Estrangular, não.
§ Súmulas 70, 323 e 547 do STF.
@soc|Sócio não é fiador automático
| Fato | Cobra do sócio-gerente?
| Loja declarou R$ 30.000 e não pagou | Não: Súmula 430
| Loja sumiu do endereço | Sim: Súmula 435
| Gerente vendeu sem nota | Sim: infração à lei
| Sócio sem poder de gerência | Não
1. Existe **ato ilícito** do administrador? Se é só falta de dinheiro, não.
2. Quem administrava **no momento do ato**? É ele quem responde.
ex: a loja quebrou, comunicou o encerramento e deixou dívida de R$ 30.000. O dono não paga do próprio bolso só por isso.
ex: outra loja fechou de noite e não avisou ninguém. Dissolução irregular presumida: cobra-se do gerente.
**Quem prova?** Se o nome dele já está na certidão da dívida, ele precisa provar que não agiu mal. Se não está, o fisco prova.
! “O mero inadimplemento configura infração à lei” está errado.
= Quebrar não é crime. Sumir é indício.
§ Súmulas 430 e 435 do STJ.
@sv24|Crime de sonegação: espere o fisco terminar
Crime do art. 1º da Lei 8.137 (incisos I a IV) é **material**: exige que o tributo tenha sido mesmo reduzido.
1. O auditor autua R$ 100.000.
2. A empresa recorre ao TARF. Ainda não se sabe se havia tributo.
3. Logo, ainda não há crime a processar.
4. O TARF confirma: **lançamento definitivo**. Agora sim.
| Momento | Denúncia?
| Auto lavrado | Não
| Recurso pendente | Não
| Decisão final contra a empresa | Sim
| Decisão final a favor | Nunca
ex: a prescrição **penal** só começa a correr no lançamento definitivo.
| Crime | Precisa esperar?
| Art. 1º, I a IV | Sim
| Art. 1º, V (negar nota) | Não
| Art. 2º, formais | Não
! E pagar? Quitado o tributo, extingue-se a punibilidade.
= Sem conta fechada, sem crime.
§ Súmula Vinculante 24.
@iptu|IPTU pode variar por valor, uso e lugar. Por metro, não
| Critério da alíquota | Vale?
| Valor: 1% até 500 mil, 1,5% acima | Sim
| Uso: 0,3% casa, 1% comércio | Sim
| Localização | Sim
| Área: 0,5% até 100 m², 1% acima | **Não**
**Por quê?** A Constituição listou os critérios. Tamanho não está lá, e não mede riqueza.
ex: apartamento de 90 m² no Lago vale R$ 2.000.000; casa de 200 m² em cidade distante vale R$ 200.000. Pela metragem, a casa barata pagaria alíquota maior.
**A área pode entrar na base?** Sim: valor venal é área × preço do metro. O que não pode é a área escolher a **alíquota**.
1. Área serve para calcular quanto vale? Pode.
2. Serve para mudar a porcentagem? Não pode.
! Progressividade por valor só é aceita em lei posterior à EC 29/2000 (Súmula 668 do STF).
= Metro mede a base, não a alíquota.
§ Constituição, art. 156, § 1º; Tema 1.455 do STF.
`);
  P("DT.mun", `
@tres|Três impostos municipais, três ideias
| Imposto | Ideia | Exemplo
| IPTU | **Ter** imóvel urbano | R$ 900 por ano
| ITBI | **Comprar** imóvel | 2% uma vez
| ISS | **Prestar** serviço | 2% a 5% do preço
**João, dentista, compra uma sala por R$ 300.000**
1. Na compra: ITBI de 2% = R$ 6.000.
2. Todo ano: IPTU da sala.
3. A cada cliente: ISS.
| | IPTU | ITBI | ISS
| Quem calcula | Fisco | Declaração e fisco | Ele mesmo
| Modalidade | Ofício | Declaração, em geral | Homologação
ex: se João **herdasse** a sala, não haveria ITBI. Herança é ITCD, do estado.
No DF, os três são do próprio DF, que não tem municípios.
! Imóvel **rural** paga ITR, federal, em vez de IPTU.
! ISS acaba em 2033, trocado pelo IBS. IPTU e ITBI continuam.
= Ter, comprar, servir.
§ Constituição, arts. 147 e 156.
@prog|Duas progressões do IPTU: rico e parado
| | Por valor | No tempo
| Para quê | Quem tem mais paga mais | Forçar o uso do terreno
| Tipo | Fiscal | Extrafiscal
| Cresce com | O preço do imóvel | Os anos sem uso
| Artigo | 156, § 1º, I | 182, § 4º, II
**Por valor**: imóvel de R$ 300.000 a 0,5% = 1.500. De R$ 2.000.000 a 1% = 20.000.
**No tempo**: terreno vazio de R$ 200.000. Ano 1: 1% (2.000). Ano 2: 2% (4.000). Ano 3: 4% (8.000).
1. O item fala em riqueza? Por valor.
2. Fala em função social, terreno vazio? No tempo.
ex: os dois podem conviver na mesma cidade.
! No tempo **parece** castigo, e “tributo não é sanção”. A Constituição autorizou expressamente.
! As duas não valem por área do imóvel nem pelo número de imóveis do dono (Súmula 589 do STF).
= Valor mede riqueza. Tempo empurra o dono.
§ Constituição, arts. 156, § 1º, e 182, § 4º.
@tempo|IPTU no tempo: passo a passo até a desapropriação
1. A cidade tem plano diretor e lei para a área.
2. **Notifica** o dono do terreno vazio.
3. Ele tem 1 ano para apresentar projeto e 2 anos, depois do projeto aprovado, para começar a obra.
4. Não fez: IPTU progressivo, por **5 anos**.
5. Cada ano, no máximo o **dobro** do anterior. Teto: **15%**.
6. Nada mudou? Desapropria e paga com **títulos** da dívida pública.
**Terreno de R$ 200.000, partindo de 1%**
| Ano | Alíquota | IPTU
| 1 | 2% | 4.000
| 2 | 4% | 8.000
| 3 | 8% | 16.000
| 4 | 15%, e não 16% | 30.000
| 5 | 15% | 30.000
ex: em cinco anos, R$ 88.000: quase metade do terreno. A pressão funciona.
Passados os cinco anos sem uso, a cidade pode manter a alíquota máxima até o dono cumprir.
! A ordem é obrigatória: primeiro **notificar para construir**, depois IPTU, por fim desapropriar. Pular etapa é erro de item.
= Avisa, aperta, toma.
§ Estatuto da Cidade, arts. 5º a 8º.
@itbi|ITBI: vai para onde está o imóvel
**Comprador de Goiânia e vendedor de São Paulo assinam em Anápolis a venda de um apartamento em Brasília**
| Cidade | Recebe ITBI?
| Goiânia, São Paulo, Anápolis | Não
| **Brasília** | Sim
R$ 500.000 × 2% = R$ 10.000 ao DF.
| Transmissão | ITBI?
| Venda | Sim
| Troca de imóveis | Sim, em cada transmissão
| Doação, herança | Não: é ITCD
| Hipoteca | Não: é direito de garantia
| Usucapião | Não: ninguém transmitiu
| Entrega do imóvel como capital de empresa | Imune
1. É entre vivos? É por dinheiro ou troca (onerosa)? É imóvel ou direito real? Três “sim”: ITBI.
ex: João ganhou metade do apartamento e comprou a outra: ITCD sobre a primeira, ITBI sobre a segunda.
! O fato gerador é o **registro** no cartório de imóveis, segundo o STF e o STJ.
= Siga o imóvel, não as pessoas.
§ Constituição, art. 156, II e § 2º.
@loc|ISS: sede ou local do serviço?
Regra: cidade do **estabelecimento do prestador**. Exceções: serviço que mexe com um lugar.
| Serviço de firma de Goiânia em Brasília | ISS para
| Contabilidade | Goiânia
| Limpeza de prédio | **Brasília**
| Obra | Brasília
| Vigilância | Brasília
| Show | Brasília
1. Precisa de gente ou coisa naquele lugar, e está na lista do art. 3º? Local.
2. Não está na lista? Prestador.
ex: limpeza de R$ 8.000 a 5%: R$ 400 ao DF, e em geral quem contrata retém.
**O que é estabelecimento?** Onde a empresa de fato atua, ainda que chame de “escritório de apoio”. Nome no contrato não decide.
! As exceções são uma lista **fechada**. Serviço que só “parece” local segue a regra.
! Com o IBS, isso muda: o imposto vai para o **destino**.
= Cabeça na sede, mão na obra.
§ LC 116/2003, arts. 3º e 4º.
@aliq|ISS entre 2% e 5%
| Limite | Onde está | Violou?
| Máximo 5% | LC 116, art. 8º | Paga só 5%
| Mínimo 2% | LC 116, art. 8º-A | A lei local é nula
O mínimo olha a **carga final**, e não o número escrito.
1. Alíquota de 3% com base reduzida a 50%: 3% × 0,5 = 1,5%.
2. Abaixo de 2%: proibido.
Podem ficar abaixo do piso:
- construção civil (7.02);
- reforma (7.05);
- transporte coletivo municipal (16.01).
ex: serviço de R$ 10.000: o ISS fica entre R$ 200 e R$ 500.
**Por que um piso?** Para uma cidade vizinha não atrair empresas de fachada com ISS de 0,5%.
! Quem fixa mínimo e máximo é **lei complementar** da União, e não o Senado. O Senado cuida de ICMS, ITCD e IPVA.
= Dois a cinco, na carga de verdade.
§ Constituição, art. 156, § 3º, I; LC 116/2003.
@exp|Exportar serviço: onde está o resultado?
| Serviço de empresa de Brasília para cliente de Lisboa | Resultado | ISS
| Projeto de prédio que será erguido em Lisboa | Fora | Não
| Consultoria para abrir filial em Lisboa | Fora | Não
| Limpeza do escritório do cliente em Brasília | Aqui | **Sim**
| Conserto, em Brasília, de turbina que volta para voar lá fora | Discutido; o STJ já viu resultado aqui | Sim, nesse julgado
1. Quem paga mora fora? Não decide nada.
2. O dinheiro veio em dólar? Também não.
3. **Onde o efeito do serviço se verifica?** Isso decide.
ex: projeto de R$ 50.000: ISS de 5% seria R$ 2.500. Com resultado em Lisboa, zero.
E o contrário, **importar** serviço? Paga ISS aqui, e o responsável é quem contratou.
! “Todo serviço pago por residente no exterior é exportação” está errado.
= Efeito lá, sem ISS. Efeito aqui, com ISS.
§ LC 116/2003, art. 2º, I e parágrafo único.
@mix|Serviço com peça: consulte a lista
| O serviço está na lista? | Tem ressalva? | Imposto
| Não | Não importa | ICMS sobre tudo
| Sim | Não | ISS sobre tudo
| Sim | Sim | ISS no serviço, ICMS nas peças
**Três contas**
| Caso | Total | Cálculo
| Restaurante | 100 | ICMS sobre 100
| Dentista, com resina incluída | 500 | ISS sobre 500
| Oficina: 300 + peças 500 | 800 | ISS sobre 300; ICMS sobre 500
ex: a oficina com ISS de 5% e ICMS de 20%: 15 + 100 = R$ 115.
**Na nota**, a oficina separa os valores. Se não separar, o fisco arbitra.
! Não decida pelo valor maior nem pelo que o cliente “queria”. O critério é a lista e a ressalva.
! Outras ressalvas: construção (material feito fora da obra), bufê (comida e bebida), recapagem não tem.
= Lista, ressalva, resposta.
§ LC 116/2003, art. 1º, § 2º.
@noven|IPTU: base corre, alíquota espera
**Lei de 20/12/2026. Fato gerador do IPTU: 1º/1/2027.**
| Mudança | Espera o ano? | Espera 90 dias? | Vale para 2027?
| Base (planta de valores) | Sim | **Não** | Sim
| Alíquota | Sim | Sim | **Não**: só 2028
1. Imóvel de R$ 300.000 passa a valer R$ 330.000 na planta.
2. Alíquota passa de 0,5% para 0,6%.
3. IPTU de 2027: 330.000 × 0,5% = **R$ 1.650**.
4. IPTU de 2028: 330.000 × 0,6% = R$ 1.980.
ex: se a lei fosse de 20/9/2026, os 90 dias acabariam em 19/12 e as duas valeriam em 2027.
E a simples **correção pela inflação**? Nem lei exige.
! ITBI e ISS não têm essa folga: base e alíquota esperam as duas.
= Mesma exceção do IPVA: só a base.
§ Constituição, art. 150, § 1º.
`);
  P("DT.susp", `
@lista|MO-DE-RE-CO-PA: seis pausas
| Sigla | Causa | Exemplo
| MO | Moratória | Enchente: paga em 6 meses
| DE | Depósito integral | Deposita e discute
| RE | Reclamações e recursos | Impugnou o auto
| CO | Concessão de liminar ou tutela | O juiz mandou esperar
| PA | Parcelamento | 60 vezes
Liminar em mandado de segurança e tutela em outra ação são duas causas na lei, juntas no “CO”.
1. A dívida existe? Sim.
2. O fisco pode cobrar hoje? Não.
3. É suspensão.
ex: auto de R$ 10.000 impugnado. O DF não inscreve nem executa até a decisão.
| Suspende | Exclui | Extingue
| Pausa | Não deixa nascer | Acaba
| Parcelamento | Isenção, anistia | Pagamento, remissão
! A lista é fechada, para essa finalidade. **Consulta** e **penhora** não estão nela, embora também protejam de algum modo.
= Existe, mas espera.
§ CTN, art. 151.
@ace|Pausa no pagamento, não no papel
| Dever | Com liminar
| Pagar o ICMS discutido | Parado
| Emitir nota fiscal | Continua
| Entregar a escrituração | Continua
| Guardar documentos | Continua
| Pagar o ICMS **não** discutido | Continua
**Por quê?** Se a loja perder a ação, o fisco precisa saber quanto cobrar.
ex: a loja tem liminar contra um adicional de 2%. Vende R$ 100.000: não recolhe os R$ 2.000, mas destaca, declara e paga os outros 20%.
1. Não entregou a declaração porque “está suspenso”?
2. Multa de R$ 500, e essa **não** está suspensa.
! A frase vale também para exclusão (isenção e anistia): nem suspender nem excluir dispensa acessória.
= Para o dinheiro, não a caneta.
§ CTN, art. 151, parágrafo único.
@dep|Depósito: tudo e em dinheiro
**Dívida: tributo 8.000 + multa 1.500 + juros 500 = R$ 10.000**
| O contribuinte ofereceu | Suspende?
| R$ 10.000 em dinheiro | Sim
| R$ 8.000 em dinheiro | Não: falta parte
| Fiança bancária de 10.000 | Não pelo art. 151; na execução tem regra própria
| Um carro de 15.000 | Não
1. É integral, pelo valor que o **fisco** cobra? Sim.
2. É em dinheiro? Sim.
3. Suspende, sem pedir licença: é um direito.
**Vantagem**: param também os juros contra ele. Se ganhar, recebe corrigido.
ex: perder e ter depositado custa R$ 10.000. Perder sem depósito, dois anos depois, custa os juros a mais.
! Depositar não é **obrigatório** para entrar na Justiça (Súmula Vinculante 28) nem para recorrer ao fisco (Súmula Vinculante 21).
= Todo o valor, em dinheiro, porque quero.
§ CTN, art. 151, II; Súmula 112 do STJ.
@cert|Suspenso: certidão que abre portas
1. Há débito? Sim: não sai **negativa**.
2. Pode ser cobrado? Não.
3. Sai **positiva com efeito de negativa**.
| Serve para | Aceita?
| Licitação | Sim
| Financiamento público | Sim
| Vender imóvel | Sim
ex: a empresa deve R$ 200.000 parcelados. Vence licitação de R$ 1.000.000 e assina o contrato com essa certidão.
| Perdeu a pausa | Efeito
| Atrasou parcelas e o acordo foi rompido | Volta a ser positiva
| Liminar cassada | Volta a ser positiva
! O item afirma que a suspensão gera “certidão negativa”. Errado no nome: é positiva, com os **efeitos** da negativa.
= Deve, mas passa.
§ CTN, art. 206.
@mor|Moratória para um só: favor que pode acabar
| | Geral | Individual
| Para quem | Todos do grupo ou região | Quem pede e prova
| Como | A lei já concede | Lei e **despacho**
| Exemplo | Todos os lojistas da área alagada | A loja que provar perda acima de 50%
**Loja recebe 12 meses de prazo e depois se descobre que não perdeu nada**
1. Era individual: não gera direito adquirido.
2. A autoridade **revoga**.
3. Cobra o tributo com juros.
ex: imposto de R$ 6.000: paga 6.000 mais juros do período. Se mentiu, também multa.
**A União pode dar moratória de tributo do DF?** Só geral, e se der ao mesmo tempo dos tributos dela e das dívidas privadas. Nunca usada.
! A mesma regra de “não gera direito adquirido” vale para isenção, anistia e remissão individuais.
= Prazo concedido a um, com prova, pode cair.
§ CTN, arts. 152 a 155.
@dolo|Mentiu para ganhar prazo: dois castigos
| Revogação | Sem dolo | Com dolo
| Paga | Tributo + juros | Tributo + juros + **multa**
| Tempo da moratória | **Conta** na prescrição | **Não conta**
| Até quando revoga | Antes de prescrever | O fisco não perdeu tempo
**Moratória de 2 anos, revogada. Prescrição de 5 anos.**
1. Sem dolo: os 2 anos correram. Restam ao fisco 3.
2. Com dolo: os 2 anos não contam. Restam 5.
ex: a loja apresentou laudo falso de enchente. Imposto de R$ 6.000: paga 6.000, juros e multa. E o DF ainda tem o prazo inteiro.
**Por quê?** Quem enganou não pode ganhar com o tempo da própria mentira.
! A banca inverte a coluna do tempo. Pense em quem merece o prejuízo: sem dolo, o fisco; com dolo, o contribuinte.
= Dolo: mais multa e relógio parado.
§ CTN, art. 155.
@parc|Parcelar não perdoa
1. A lei específica autoriza.
2. A empresa **confessa** a dívida.
3. A cobrança para enquanto ela paga.
**Tributo 10.000 + multa 2.000 + juros 1.000**
| | Regra | Se a lei der desconto
| Total a parcelar | 13.000 | Por exemplo, sem multa: 11.000
| 20 parcelas | 650 | 550
A multa e os juros só saem se a **lei disser**.
| O que o parcelamento faz | Efeito
| O pedido | **Interrompe** a prescrição: zera
| Enquanto dura | **Suspende**: relógio parado
| Rompeu | Cinco anos novos, inteiros
ex: faltava 1 mês para prescrever. A empresa pediu parcelamento: o fisco ganhou outros 5 anos.
! Parcelamento é **suspensão**, e não extinção nem novação da dívida. Só a última parcela extingue.
! Parcelar não é denúncia espontânea: não afasta a multa.
= Divide a conta, não diminui.
§ CTN, art. 155-A.
@lan|Lançar com a cobrança parada: pode e deve
São dois relógios:
| Relógio | A liminar para?
| Decadência (para **lançar**) | **Não**
| Prescrição (para **cobrar**) | Sim
1. A loja tem liminar em 2027 para não pagar um ICMS.
2. A liminar dura 6 anos e cai.
3. Se o auditor não tivesse lançado, a decadência teria levado tudo.
4. Por isso ele lança em 2027, e só não cobra.
ex: auto de R$ 40.000 “para prevenir a decadência”. Sem multa de ofício, porque a loja não errou: estava protegida pelo juiz.
| Pode com liminar | Não pode
| Lançar, notificar | Inscrever, executar, protestar
! “Suspensa a exigibilidade, o fisco está impedido de lançar” está errado. O que se suspende é a **exigência**.
! Se há **depósito integral**, o STJ entende que ele já constitui o crédito.
= Escreve a conta, guarda na gaveta.
§ CTN, arts. 142 e 151, com a LC 236/2026.
@fim|Fim do processo: para onde vai o depósito
**Depósito de R$ 10.000, processo de 3 anos, correção de 30%: R$ 13.000**
| Quem ganhou | O que acontece | Crédito
| Fisco | **Converte em renda** do DF | Extinto
| Contribuinte | Levanta os 13.000 | Extinto pela decisão
| Parte para cada | Divide na proporção | Extinto
1. Enquanto depositado: suspensão.
2. Convertido em renda: extinção (art. 156, VI).
ex: a mesma quantia passa por dois artigos do CTN. A banca pergunta em que **momento** você está.
**Pode levantar no meio do caminho?** Não, em regra: só depois do trânsito em julgado.
! “O depósito integral extingue o crédito” está errado. Quem extingue é a **conversão** em renda.
= Depositou, parou. Converteu, acabou.
§ CTN, arts. 151, II, e 156, VI.
`);
  P("DT.excl", `
@duas|Excluir é impedir que o crédito nasça
Só duas causas: **isenção** e **anistia**.
| Momento | Nome | Causas
| Antes de lançar | Exclusão | Isenção, anistia
| Depois, por um tempo | Suspensão | MO-DE-RE-CO-PA
| Depois, para sempre | Extinção | Pagamento, remissão, prescrição...
1. O fato aconteceu: João tem táxi em 1º/1.
2. A lei isenta táxi.
3. O DF não lança. O crédito não nasce.
ex: IPVA de R$ 1.200 que seria do táxi: não aparece nem como dívida.
A exclusão não dispensa o dever de papel: a empresa isenta continua a emitir nota.
| Parecem, mas não são | Onde estão
| Imunidade | Constituição
| Remissão | Extinção
| Alíquota zero | Incide e dá zero
! O CTN lista só duas. Item com três (“isenção, anistia e remissão”) está errado.
= Exclui: I de isenção, A de anistia.
§ CTN, art. 175.
@dif|Isenção olha o imposto, anistia olha a multa
| | Isenção | Anistia
| Dispensa | Tributo | Penalidade
| Olha para | Frente | Trás
| Exemplo | Carro de pessoa com deficiência | Quem atrasou a declaração até a data da lei
**Lei de 1º/6/2027**
1. “Ficam isentos de IPVA os carros elétricos”: vale para 1º/1/2028 em diante.
2. “Ficam anistiadas as multas por declaração atrasada até hoje”: vale para o que já passou.
ex: João atrasou a declaração em março, multa possível de R$ 300 ainda não lançada. Com a anistia: zero. Atrasar de novo em agosto: multa normal.
**Por que a anistia não vale para a frente?** Seria autorizar a infração.
! Se a pessoa também devia o tributo, a anistia só tira a multa. O tributo e os juros continuam.
= Isenção: imposto futuro. Anistia: castigo passado.
§ CTN, arts. 176 e 180.
@rem|Anistia ou remissão? Veja se já foi lançado
| O que se perdoa | Antes do lançamento | Depois
| Multa | **Anistia** | **Remissão**, para a maioria
| Tributo | (seria isenção, para fatos futuros) | **Remissão**
1. Existe crédito constituído? Olhe se já houve auto ou notificação.
2. Não: o perdão da infração é anistia, que **exclui**.
3. Sim: o perdão da dívida é remissão, que **extingue**.
Infração em março. A lei de perdão é de junho.
- Auto só em agosto: não poderá ser lavrado. Anistia.
- Auto já lavrado em maio, R$ 300: apagado. Remissão.
ex: IPVA de R$ 800 já lançado e perdoado por lei: remissão.
**Remissão** com dois “s” é perdão. **Remição** com “ç” é resgate, pagamento.
! Há quem chame de anistia todo perdão de multa. Se o item seguir o CTN, use a data do lançamento.
= Não nasceu: anistia. Já nasceu: remissão.
§ CTN, arts. 156, IV, 172 e 180.
@imu|Isenção mora na lei, imunidade na Constituição
| Pergunta | Isenção | Imunidade
| Quem dá | O ente que cobraria | A Constituição
| Existe poder de tributar? | Sim | Não
| Lei comum pode acabar? | Sim | Não
| Como se interpreta | Ao pé da letra | Pela finalidade
| Exemplo | Táxi | Templo
ex: o DF está sem dinheiro. Pode revogar a isenção dos táxis e arrecadar R$ 1.200 por carro no ano seguinte. Não pode cobrar IPTU da igreja, nem com lei unânime.
1. Achou a regra na Constituição? Imunidade, ainda que o texto diga “isento”.
2. Achou só na lei? Isenção.
! Imunidade não é causa de **exclusão** do crédito: sem poder de tributar, não há obrigação, e nada a excluir.
= Lei dá, lei tira. Constituição, não.
§ Constituição, art. 150, VI; CTN, art. 176.
@het|A União não isenta o que é do DF
1. O IPTU é do DF.
2. Lei federal isenta IPTU de aposentados.
3. O DF perderia arrecadação sem ter decidido. **Proibido.**
| Quem | De qual tributo | Pode?
| Lei do DF | IPTU | Sim
| Lei federal | IPTU, IPVA, ISS | Não
| Tratado internacional | ICMS de importado | Sim
| Convênio e lei do DF | ICMS | Sim
| Constituição | Qualquer | Sim: é imunidade
ex: embaixada: não paga IPTU por causa de tratado, a Convenção de Viena.
**A LC 24 e a LC 116 não são isenção da União?** Não: são normas gerais. A Constituição mandou a lei complementar cuidar, por exemplo, da exportação de serviços.
! “Salvo autorização do ente” ou “salvo relevante interesse nacional” são exceções inventadas pela banca.
= Só isenta quem cobra. Tratado fala pelo país.
§ Constituição, art. 151, III.
@rev|Isenção onerosa: promessa que a lei não quebra
Precisa das **duas** ao mesmo tempo: prazo certo **e** condição.
| Isenção | Prazo? | Condição? | Pode revogar?
| Táxi, sem prazo | Não | Não | Sim
| Táxi por 5 anos, sem exigência | Sim | Não | Sim
| Fábrica que gerar 100 empregos, sem prazo | Não | Sim | Sim
| Fábrica com 100 empregos, por 10 anos | Sim | Sim | **Não**, para quem cumpre
**A fábrica investiu R$ 5 milhões contando com 10 anos**
1. No 4º ano, a lei é revogada.
2. Ela cumpriu a condição: segue isenta até o 10º.
3. Quem não tinha entrado ainda não entra mais.
ex: fábrica que demitiu e ficou com 60 empregados descumpriu: perde.
**E quando pode revogar?** O STF manda esperar a anterioridade, porque a carga aumenta.
! O CTN usa “**e**”. O item usa “ou”. Errado.
= Prazo + condição = palavra dada.
§ CTN, art. 178; Súmula 544 do STF.
@tax|Isenção não se espalha
Salvo se a lei disser, a isenção **não** alcança:
1. taxas;
2. contribuições de melhoria;
3. tributos criados **depois** dela.
**Lei de 2020: “a empresa X fica isenta de tributos”**
| Cobrança em 2027 | Isenta?
| IPTU | Sim
| Taxa de lixo | Não
| Contribuição pelo asfalto novo | Não
| Imposto criado em 2025 | Não
**Por quê?** Taxa e melhoria pagam algo que o Estado fez **para aquela pessoa**. E ninguém pode ter pensado, em 2020, em um tributo que não existia.
ex: aposentado isento de IPTU de R$ 900 recebe carnê com TLP de R$ 400: paga os R$ 400, salvo se a lei da TLP também isentar.
! “Salvo disposição de lei em contrário” faz parte da regra. A lei **pode** isentar taxa, desde que diga.
= Isenção de imposto é só de imposto, e do que já existia.
§ CTN, art. 177.
@ant|O que a anistia não perdoa
| Infração | Anistia alcança?
| Atrasou a declaração por esquecimento | Sim
| Crime ou contravenção | Não
| Fraude, dolo, simulação | Não
| Combinou com outra empresa (conluio) | Não, **salvo se a lei disser**
| Cometida depois da lei | Não
1. Houve má-fé? Fora.
2. Houve acordo entre duas empresas? Fora, a menos que a lei inclua.
3. Foi antes da lei? Se não, fora.
A lei pode limitar ainda mais: só ICMS; só multas de até R$ 1.000; só uma região; só para quem pagar o tributo em 60 dias.
ex: loja com multa possível de R$ 800 por atraso e R$ 5.000 por nota falsa. A anistia tira os 800. Os 5.000 ficam.
! Só o **conluio** traz “salvo disposição em contrário”. Para crime e dolo, não há essa ressalva.
= Esquecimento, sim. Esperteza, não.
§ CTN, arts. 180 e 181.
@lit|Isenção se lê ao pé da letra
**Lei: “isento o IPVA de veículo usado como táxi, de até R$ 100.000”**
| Pedido | Resposta
| Táxi de R$ 90.000 | Isento
| Táxi de R$ 110.000 | Não
| Aplicativo de R$ 60.000 | Não
| Táxi de R$ 90.000, e o fisco exige que seja branco | Isento: a lei não pede cor
1. Leia cada palavra da lei.
2. Preencheu todas? Concede.
3. Faltou uma? Nega, mesmo que pareça injusto.
4. O fisco quer algo que não está lá? Não pode.
ex: a última linha é a parte esquecida: literal vale para os **dois** lados.
Mesma regra para suspensão e para dispensa de obrigação acessória.
! Literal não proíbe entender a finalidade: o STJ já usou o contexto para aplicar isenção. O que não se faz é **ampliar** por analogia.
= Nem mais, nem menos do que está escrito.
§ CTN, art. 111.
`);
})();
