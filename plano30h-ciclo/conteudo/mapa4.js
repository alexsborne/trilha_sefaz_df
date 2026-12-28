/* Explicação e exemplo de cada conceito dos mapas mentais, na ordem da fila. Formato em ajuda.js (S.mapaX). */
(function () {
  "use strict";
  var M = window.SEFAZ.mapaX;
  M("LT.ctdf", `
É a lei local com regras gerais dos tributos do DF. | Diz a multa por atraso do IPTU.
Quem paga. | Dono, sucessor ou comprador.
Pratica o fato gerador. | Dono do imóvel em 1º de janeiro.
Responde no lugar do devedor, por lei. | Espólio paga o imposto do falecido.
Responde junto, e o fisco escolhe de quem cobrar. | Comprador da loja que não exigiu certidão.
Pagou fora do prazo: há multa e juros. | IPTU vencido em maio e pago em julho.
Multa menor para quem paga logo. | R$ 1.000 com 20 dias de atraso: R$ 50.
Passou de 30 dias, a multa dobra. | R$ 1.000 com 45 dias: R$ 100.
Juros: SELIC somada dos meses, mais 1% no mês do pagamento. | SELIC de 2% + 1% sobre R$ 1.000: R$ 30.
Crédito vencido e inscrito para cobrança. | IPVA de 2026 não pago.
Pode-se cobrar por carta antes de ir ao juiz. | Primeiro aviso, depois execução fiscal.
Ninguém reduz a dívida por conta própria. | O servidor não pode dar 10% de abatimento.
Documento que mostra a situação com o fisco. | Exigida para licitar.
Prazo para emitir, contado do pedido. | Pediu dia 1º: até dia 11.
Dívida descoberta depois ainda pode ser cobrada. | Certidão em março; débito de janeiro achado em junho.
Quem compra o estabelecimento sem pedir a certidão assume junto. | Havia R$ 12 mil de ICMS: cobram do comprador.
Castigo por descumprir a lei. | Vender sem nota.
Descontos menores a cada fase que passa. | Multa de R$ 1.000 paga na primeira fase: R$ 500.
Com dolo, o percentual é o mais alto. O CTN hoje fixa tetos nacionais. | Nota falsa: o DF previa 200%; o teto do CTN é 100%, ou 150% na reincidência.`);
  M("CC.var", `
Só o custo que muda com a produção vai para a peça. | Serve para decidir, não para o balanço.
O que forma o custo da peça. | Material, mão de obra e gastos variáveis.
Fixos ficam fora. | Variável 10, fixo 5: custo de 10.
Gasto indireto que varia também entra. | Energia das máquinas.
O que vai direto ao resultado do mês. | Não fica guardado no estoque.
O aluguel da fábrica inteiro é gasto do mês, venda ou não. | R$ 5 mil no resultado, mesmo com sobra.
Compara o lucro com o da absorção. | A diferença vem do fixo.
Se sobra estoque, a absorção mostra lucro maior. | Fez 1.000 e vendeu 800.
Fixo por peça vezes a variação do estoque. | 5 × 200 = 1.000.
Para que serve. | Escolher produto, preço, corte.
Ajuda o gerente a decidir. | Vale a pena manter a linha B?
Não é aceito nas demonstrações oficiais nem no Imposto de Renda. | O balanço usa absorção.`);
  M("DT.resp", `
A lei manda pagar quem não praticou o fato gerador. | O comprador da casa paga o IPTU atrasado.
Um terceiro ocupa o lugar do contribuinte desde o início. | Fábrica paga pelo varejista.
O imposto das etapas anteriores é pago pelo comprador. | Laticínio paga pelo produtor de leite.
Paga-se antes por vendas futuras; se o preço final for menor, devolve-se. | Presumiu 140, vendeu a 120: restitui sobre 20.
A dívida passa a quem recebe o bem ou a empresa. | Compra, herança, fusão.
Quem adquire responde, salvo se a escritura traz a prova de quitação. Em leilão, sai do preço. | Comprou lote com IPTU atrasado.
O herdeiro paga até o que recebeu. | Herdou 50 mil e a dívida é 80 mil: paga até 50 mil.
A empresa resultante assume. | A + B viram C: C deve tudo.
Comprou o negócio e segue no ramo: integral se o vendedor parou; subsidiária se ele continua ou volta em seis meses. | O vendedor abriu outra loja em três meses: cobra-se dele primeiro.
Pessoas que cuidam dos bens de outro. | Pais, tutor, sócio, administrador.
Falha do responsável; só se não for possível cobrar do devedor. | Pai que deixou de pagar o IPTU do filho.
Agiu com excesso de poder ou contra a lei: responde com o próprio bem. | Sócio que fechou a loja sem avisar o fisco. Só não pagar não basta.
Quem responde pela multa. | Regra e exceção.
Não depende de intenção, salvo lei em contrário. | Esqueceu a declaração: multa igual.
Confessar e pagar antes da fiscalização tira a multa. | Pagou R$ 1.000 com juros antes do termo de início. Imposto já declarado não tem esse direito.`);
  M("ECO.prod", `
Liga insumos à quantidade produzida. | 2 padeiros e 1 forno: 100 pães.
Período em que não dá para mudar tudo. | Contratar é rápido; ampliar a cozinha, não.
Ao menos um insumo não muda. | O forno é o mesmo.
Produto marginal: o que o próximo trabalhador acrescenta. Depois de certo ponto, cai. | 3º padeiro soma 30 pães; o 4º, 20.
É a faixa racional: do ponto em que o marginal cruza o médio até o marginal zero. | Contratar enquanto ainda soma, sem passar de zero.
Relação entre total, médio e marginal. | Total é a soma; médio é a divisão.
O marginal corta o médio no ponto mais alto deste. | Médio 40 e marginal 40: auge do médio.
Quando o próximo não soma nada, o total está no topo. | O 8º padeiro só atrapalha.
Curva com combinações de insumos que dão o mesmo produto. | 2 máquinas e 5 pessoas, ou 3 e 3.
Todos os pontos da curva produzem igual. | 100 pães em qualquer ponto.
Um insumo troca pelo outro sempre na mesma proporção. | Gás ou lenha.
Só servem juntos, em par fixo. | Um caminhão e um motorista.
Período em que tudo pode mudar. | Construir outra padaria.
Na função Cobb-Douglas, some os expoentes. | K⁰·⁵L⁰·⁵: soma 1, constante.
Soma acima de 1: dobrar insumos mais que dobra o produto. | 0,6 + 0,6 = 1,2.`);
  M("MAT.arg", `
Argumento é um conjunto de premissas que leva a uma conclusão. | “Todo A é B. X é A. Logo, X é B.”
É válido se a conclusão decorre das premissas. | Olhe a ligação, não o assunto.
Pode ser válido com frase absurda. | “Todo gato voa. Mimi é gato. Logo, voa.” Válido.
Se dá para ter premissas verdadeiras e conclusão falsa, não vale. | “Se chove, molha. Molhou. Logo, choveu”: podia ser a mangueira.
São os moldes que sempre funcionam. | Decore quatro.
Afirma a causa e conclui o efeito (modus ponens). | Se chove, molha. Choveu. Molhou.
Nega o efeito e conclui que não houve a causa (modus tollens). | Não molhou. Então não choveu.
Junta condicionais em cadeia. | A → B e B → C: A → C.
Nega uma opção e sobra a outra. | “Carro ou ônibus. Não foi carro. Foi ônibus.”
Moldes que parecem bons, mas falham. | São os dois mais cobrados.
Tem o efeito e conclui a causa. | “Molhou, logo choveu.”
Nega a causa e conclui que não há efeito. | “Não choveu, logo não molhou.”
Caminhos para testar. | Escolha pelo tipo de frase.
Suponha todas verdadeiras e veja se a conclusão é obrigada a ser. | Comece pela frase simples.
Suponha a conclusão falsa e tente manter as premissas verdadeiras. Conseguiu: inválido. | Bom para conclusão “se... então”.
Desenhe círculos. | “Todo A é B”: círculo A dentro do B.`);
  M("DT.lanc", `
Ato da autoridade que apura o fato, o valor e o devedor. | O fisco calcula o IPTU da sua casa.
O que o lançamento é, segundo o CTN. | Tem dois efeitos.
A obrigação já nasceu com o fato; ele apenas a reconhece. | O carro era seu em 1º/1.
Transforma a obrigação em valor cobrável. | “Você deve R$ 600.”
Quem não lança responde por isso. | Auditor não pode deixar passar.
Variam pela ajuda do contribuinte. | Nenhuma, alguma, quase toda.
O fisco faz tudo. | IPVA também.
O contribuinte informa e o fisco calcula. | Informa a venda do imóvel e recebe a guia.
O contribuinte calcula e paga; o fisco confere depois. | Loja paga o ICMS do mês.
Prazo para o fisco lançar. Passou, perde o direito. | Não lançou em cinco anos: acabou.
Homologação com pagamento, sem dolo: conta do fato gerador. | Fato em 10/3/2021: até 10/3/2026.
Sem pagamento, com dolo ou de ofício: do 1º dia do ano seguinte. | Fato em 2021: de 1º/1/2022 a 31/12/2026.
É a duração, nos dois casos. | O que muda é o começo.
Quando o lançamento pode ser revisto. | Depende do tipo de erro.
Erro sobre o fato permite corrigir, dentro do prazo. | A casa tinha 200 m², não 100 m².
Mudar a interpretação só vale para fatos futuros. | O fisco reclassifica o produto: só daqui para a frente.`);
  M("LT.pat", `
Caminho da discussão entre contribuinte e fisco no próprio DF. | Loja contesta um auto de infração.
Tempo para cada ato. | Exclui o primeiro dia e inclui o último.
Se a lei não disser outro, são 30, e só contam dias úteis desde 2024. | Intimado na segunda: conta da terça.
Intimação por publicação vale 30 dias depois de publicada. | Publicou em 1º/3: só depois começa o prazo.
No tribunal administrativo, os prazos ficam suspensos no fim do ano. | Faltavam 8 dias em 19/12: seguem após 10/1.
É a fase de briga. | Há contestação.
O auto aponta a infração e a impugnação contesta. | “A nota foi emitida, segue cópia.”
Enquanto se discute, não se cobra. | Sai certidão positiva com efeito de negativa.
Quem não paga nem contesta perde a fase, e a dívida é inscrita. | Impugnou só 4 mil de 10 mil: cobram 6 mil.
Quem perde pode pedir nova decisão. | Vai ao TARF.
Do contribuinte que perdeu na 1ª instância. | 30 dias.
Ao Pleno: decisão não unânime, contrária à lei ou à prova, ou divergente. | 20 dias.
Para esclarecer texto confuso ou omisso. | 5 dias.
Sobe sem ninguém pedir, se o DF perde muito: mais de 40 mil na 1ª instância e 80 mil na Câmara, se não unânime. | Auto de R$ 100 mil cancelado: sobe.
Tribunal que julga em 2ª instância. | Tribunal Administrativo de Recursos Fiscais.
Metade da Fazenda e metade dos contribuintes. | 7 + 7.
Mandato e chance de repetir uma vez. | No máximo seis anos seguidos.
As Câmaras julgam primeiro; o Pleno reúne todos. | Empate: voto do presidente.
Pedidos sem briga. | Consulta, isenção, restituição.
A dúvida sobre a lei vai à Subsecretaria e, em recurso, ao Secretário. | “Meu serviço paga ISS?”
Pedido de benefício ou devolução tem recurso ao TARF. | Isenção negada: recorre.
Nesses pedidos o recurso, em regra, não para a cobrança. | Pede isenção e paga enquanto espera.`);
  M("AP.evol", `
Como o Estado brasileiro mudou o jeito de administrar. | De favores a metas.
Fase de confusão entre governo e família. | Da colônia ao início da República.
O governante usa o cargo como bem próprio. | Terras públicas dadas a amigos.
Parente ocupa cargo. | Filho nomeado juiz sem concurso.
Primeira reforma: regras e carreira. | Era Vargas.
O DASP cuidou de concurso, material e orçamento. | Departamento Administrativo do Serviço Público.
Ingresso por prova e formulários iguais. | Concurso público.
Verifica cada passo. | Assinaturas e carimbos.
Fase com avanços e recuos. | De 1967 a 1988.
Deu autonomia à administração indireta e trouxe planejamento. | Autarquias e estatais cresceram.
Programa de Hélio Beltrão para cortar papel. | Dispensa de firma reconhecida.
A Constituição tornou a regra mais rígida para todos. | Regime jurídico único.
Busca resultado e foco no cidadão. | Governo FHC, com Bresser-Pereira.
Documento que desenhou a reforma. | Dividiu o Estado em quatro setores.
Pôs a eficiência no art. 37. | E a avaliação para ter estabilidade.
Cobra metas, com mais liberdade nos meios. | Contrato de gestão.
Cada setor teria um tipo de propriedade. | Do mais estatal ao privado.
Onde se decide a política. | Presidência, ministérios, tribunais.
Só o Estado faz, pelo poder de polícia e de impor. | Fiscalizar tributos.
O Estado divide com entidades sem lucro. | Hospital, universidade, museu.
Passar o serviço a uma organização social. | OS que administra hospital.
Produção de bens. | Siderúrgica.
Vender a estatal a particulares. | Venda da Vale.
Duplas que a banca inverte. | Leia o verbo.
Confere antes de agir. | Autoriza cada compra.
Confere depois, pelo que foi alcançado. | Fila caiu 30%?
Condição política para governar. | Maioria no Congresso.
Capacidade técnica e financeira de fazer. | Boa equipe e dinheiro.
Prestar contas e responder por elas. | Publicar gastos e ser punido por desvio.`);
  M("CG.bp", `
Foto do patrimônio em uma data: o que tem, o que deve e o que é dos sócios. | Em 31/12: ativo 100, passivo 60, PL 40.
Bens e direitos que viram dinheiro até o fim do exercício seguinte. | Balanço de 2026: até 31/12/2027.
Dinheiro pronto para uso. | Caixa, banco, aplicação de resgate imediato.
Vendas a prazo a receber no período. | Boleto que vence em março.
Mercadoria, material e produtos. | Camisas na loja.
Pago antes de usar. | Seguro do ano todo.
Se o ciclo passa de um ano, ele define o que é circulante. | Construtor de navio com ciclo de 2 anos.
O que demora ou é para uso. | Prédio, participação, marca.
Direitos que vencem depois do exercício seguinte. | Cliente que paga em 2029.
Empréstimo a sócio, diretor ou controlada, fora do negócio usual, vai aqui mesmo se vence logo. | Emprestou ao diretor por 60 dias: longo prazo.
Bens que não são usados na atividade nem são para vender. | Obra de arte.
Ações de outra empresa para manter. | 30% da fornecedora.
Imóvel para renda ou valorização. | Sala alugada a terceiro.
Bem físico usado na atividade. | Máquina, carro, prédio próprio.
Bem sem corpo, identificável. | Patente comprada por R$ 50 mil.
Contas que diminuem outra. | Saldo contrário ao do grupo.
Perda esperada com clientes que não vão pagar. | Clientes 100, perda 5: líquido 95.
Desgaste já registrado do bem físico. | Máquina 100, depreciação 30: 70.
Consumo já registrado do intangível. | Software de 5 anos, 2 passados: 40%.
Obrigações com terceiros. | Fornecedor, salário, imposto.
Dívida que vence no período. | Parcela do banco de 2027.
Dívida que vence depois. | Parcelas de 2028 em diante.
Passivo de prazo ou valor incerto. | Processo trabalhista.
Chance maior de pagar que de não pagar, e valor estimável. | Advogado diz que vai perder R$ 50 mil: lança.
Pode ou não ocorrer: só conta em nota. | Chance média.
Muito difícil ocorrer: não faz nada. | Ação sem fundamento.
A empresa adianta boletos no banco e continua devendo se o cliente não paga. | É passivo, como empréstimo.
Parte dos sócios. | Ativo − passivo.
Valor posto pelos sócios, menos o a integralizar. | 100 − 30 = 70.
Valor pago acima do valor da ação. Não passa pelo resultado. | Ação de 1 vendida por 3: 2 de ágio.
Variação de valor justo que ainda não é resultado. | Título classificado para essa conta.
Lucros guardados. | Legal, estatutária, contingências.
Tira-se 5% do lucro até a reserva chegar a 20% do capital. | Lucro 100: 5. Capital 200: teto de 40.
Ações da própria empresa recompradas: diminuem o PL. | Comprou R$ 10 mil das próprias ações.
Perdas ainda não cobertas: diminuem o PL. | Prejuízo de 20.
Por quanto cada item aparece. | Custo, valor justo, perda.
Entre custo e valor realizável líquido. | Custou 10 e só vende líquido por 8: 8.
Tira-se também a perda por recuperação, se houver. | 100 − 30 − 10 = 60.
O valor segue o patrimônio da controlada. | Tem 60% de empresa com PL de 100: 60.
Roteiro para classificar. | Faça a pergunta certa.
Direito é ativo; dever é passivo. | Adiantou a fornecedor: ativo. Recebeu de cliente: passivo.
A regra especial vence o prazo. | Vale para sócio e diretor.
Dividendo recebido não é receita, pois o lucro já foi reconhecido. | Investimento 60, recebeu 5: 55.
Se o valor no livro passa do recuperável, reconhece-se perda. | Livro 80, venda 60, uso 70: fica 70.`);
  M("AUD.fraude", `
Engano de propósito para obter vantagem. | Inventar vendas.
O que separa fraude de erro. | Ler NBC TA 240.
Sem intenção, é erro. | Digitou errado x alterou de propósito.
Demonstração falsa, em geral pela diretoria. | Inflar receita para ganhar bônus.
Apropriação de ativos, em geral por empregado. | Furtar mercadoria.
Três condições que costumam aparecer juntas. | Precisa, consegue e se justifica.
Motivo que empurra a pessoa. | Meta impossível; dívida pessoal.
Controle fraco abre a porta. | Uma pessoa compra e paga.
Racionalização: justificar para si. | “Depois eu devolvo.”
O que se espera dele. | Achar distorção relevante, por erro ou fraude.
Dúvida saudável, mesmo com cliente antigo. | Investigar documento rasurado.
O auditor deve presumir risco de fraude na receita. | Vendas falsas em dezembro.
O risco de a diretoria passar por cima dos controles existe sempre. | Testar lançamentos manuais.
A quem avisar quando encontra. | Do nível certo para cima.
Nível adequado, acima de quem fraudou. | Fraude do caixa: avisa o gerente.
Conselho ou comitê, se envolve a administração. | Diretor suspeito: conselho.
Só se a lei ou a norma exigir ou permitir. | Suspeita de lavagem de dinheiro.`);
  M("TI.office", `
Programas de texto, planilha e apresentação. | Word, Excel, PowerPoint.
Editor de documentos. | Ofício, relatório.
Um é da Microsoft, o outro é livre. Um abre o arquivo do outro. | relatorio.docx abre no Writer.
Usar Título 1 e Título 2 permite sumário automático. | Mudou o título: atualiza o sumário.
Permite página deitada só em uma parte. | Tabela larga no meio do relatório.
Células em linhas e colunas. | B3: coluna B, linha 3.
Programas de planilha. | Excel e Calc.
Modo de citar uma célula na fórmula. | Muda ou não ao copiar.
Muda ao copiar. | =A1 copiada uma linha abaixo vira =A2.
O cifrão trava coluna e linha. | =$A$1 fica igual em todo lugar.
Trava só um dos dois. | $A1 trava a coluna; A$1 trava a linha.
Contas prontas. | Começam com =.
Testa e devolve um de dois resultados. | =SE(A1>=7;"Aprovado";"Reprovado").
Conta quantas células atendem à condição. | =CONT.SE(A1:A9;">5").
Soma só o que atende à condição. | Somar as vendas de “DF”.
Procura na 1ª coluna e traz dado de outra. | Acha o CPF e traz o nome.
Mudam o sentido da fórmula. | Um sinal, outro resultado.
De uma célula até a outra. | A1:A3 = três células.
Separa itens. | SOMA(A1;A3) = só duas células.
Programa de slides. | Aula, reunião.
Um é da Microsoft, o outro do LibreOffice. | aula.pptx abre no Impress.
Muda fonte, cor e logotipo em todos de uma vez. | Pôs o logotipo no mestre: aparece em todos.
Teclas de atalho mudam conforme o programa. | A banca troca.
No Word em português, N de negrito; Ctrl+B é salvar. | Ctrl+S sublinha.
No Writer segue o inglês: B de bold, S de save. | Ctrl+S salva.
Pontos que se repetem em prova. | Decore cinco.
Célula em branco não entra na divisão; zero entra. | 10, vazio, 20: média 15. 10, 0, 20: 10.
PROCV não encontrou o valor. | Buscou nome que não está na lista.
Só traz coluna à direita da que foi pesquisada. | Nome antes do CPF: não traz.
Resume dados; se a base muda, é preciso atualizar. | Botão Atualizar.
Teclas do PowerPoint para começar a exibir. | Voltar de onde parou: Shift+F5.`);
  M("DF.desp", `
Dinheiro que o ente gasta, com autorização na lei. | Salário, obra, juros.
Quatro perguntas, quatro classificações. | O mesmo gasto recebe as quatro.
Órgão e unidade que gastam. | Secretaria de Saúde.
Função e subfunção: a área do gasto. | Educação; ensino fundamental.
O objetivo do governo. | “Escola para todos.”
Categoria, grupo, modalidade e elemento. | Material de consumo.
Gasto que, em regra, não forma nem compra bem de capital. | Manter o que existe.
Grupo 1: salários e encargos. | Folha dos professores.
Grupo 2: juros e encargos da dívida. | Juros do empréstimo.
Grupo 3: custeio em geral. | Luz, limpeza, remédio.
Gasto que forma bem, compra bem ou reduz dívida. | Construir escola.
Grupo 4: obra e bem novo. | Computadores.
Grupo 5: compra de bem já em uso. | Prédio pronto para a secretaria.
Grupo 6: pagar o principal. | R$ 800 da parcela.
É o que se faz para alcançar o programa. | Três tipos.
Tem começo e fim, e cria ou amplia algo. | Construir uma creche.
Repete-se e mantém o serviço. | Manter a creche.
Não gera produto nem melhora serviço. | Pagar dívida ou sentença.`);
  M("CPU.desp", `
Gasto que depende de autorização no orçamento. | Comprar remédio.
Modos de organizar o mesmo gasto. | Respondem a perguntas diferentes.
Mostra o órgão responsável. | Secretaria de Educação.
Mostra a área. | Função 12: educação.
Mostra o programa e a ação. | Programa de alfabetização.
Mostra o tipo econômico do gasto. | 3.3.90.30: material de consumo.
Código em ordem: categoria, grupo, modalidade, elemento. | 4.4.90.51: obra.
Categoria econômica 3. | Manter serviços.
Salários e encargos. | 3.1.90.11.
Juros e encargos da dívida. | 3.2.90.21.
Demais custeios. | 3.3.90.39: conta de luz.
Categoria econômica 4. | Formar patrimônio.
Obra, equipamento, bem novo. | 4.4.90.52: computador.
Bem já em uso, ações já existentes. | 4.5.90.61: prédio pronto.
Principal da dívida. | 4.6.90.71.
Modalidade 90: o próprio ente gasta, sem repassar. | Secretaria compra direto.
O objeto do gasto: consumo, serviço de empresa, obra, permanente. | Cadeira: 52. Papel: 30.
Tipo de ação orçamentária. | Olhe se tem fim.
Resultado que amplia ou aperfeiçoa. | Construir ponte.
Operação que se repete. | Limpeza das ruas.
Despesa sem produto. | Pagar aposentadoria ou dívida.
Efeito sobre o patrimônio líquido. | Diminui ou troca?
Diminui o patrimônio líquido. | Pagar salário do mês.
Sai dinheiro e entra bem ou cai dívida. | Comprar carro.
Comprar material para guardar é troca, embora seja despesa corrente. | Caixa −10, estoque +10.`);
  M("CEP.crime", `
Crime é fato típico, ilícito e culpável. | Faltou uma parte: não há crime ou não há pena.
Primeira parte: o que aconteceu e se cabe na lei. | Tem quatro itens.
Ação ou omissão controlada pela vontade. | Espasmo não é conduta.
Quer o resultado. | Atira para matar.
Prevê e não se importa. | “Se atropelar, paciência.”
Prevê, mas acredita que vai evitar. | Atirador de circo confia na pontaria.
Nem pensou, mas devia. | Esqueceu a panela no fogo.
A mudança causada. | A morte, no homicídio.
Ligação entre conduta e resultado. | Sem o tiro, não haveria a morte.
O fato se encaixa na descrição da lei. | “Matar alguém.”
Começou, mas não chegou ao fim. | Cada hipótese tem um efeito.
Parou por motivo alheio à vontade. Pena reduzida. | Errou o tiro e foi preso.
Desiste no meio, por querer. Responde só pelo que já fez. | Tinha mais balas e foi embora.
Terminou a ação e impediu o resultado. | Deu veneno e depois o antídoto: salvou.
Não havia como dar certo: não pune. | Atirar em quem já morreu.
Repara o dano depois do crime consumado. | Furtou e devolveu.
Só para crime sem violência ou grave ameaça à pessoa. | Furto sim, roubo não.
A devolução precisa ocorrer antes desse ato do juiz. | Depois disso, só atenuante.
A redução varia conforme a rapidez. | Pena de 3 anos: cai entre 1 e 2 anos.
Situações em que o direito permite o ato. | Não há crime.
Salvar um bem de perigo atual, sacrificando outro. | Quebrar vidro para tirar criança do carro quente.
Repelir agressão injusta, atual ou iminente, com meio moderado. | Empurrar quem ataca.
Agir por obrigação da lei. | Policial prende em flagrante.
Usar um direito. | Lesão normal no boxe.
Terceira parte: a pessoa merece censura? | Três requisitos.
Ter 18 anos e entender o que faz. | Menor de 18: medida própria, não pena.
Poder saber que é proibido. | Basta a possibilidade de saber.
Se não dava para agir de outro modo, não há culpa. | Coação moral irresistível.
Engano sobre fato ou sobre a regra. | São diferentes.
Engana-se sobre o que está fazendo. Pode restar culpa. | Leva o guarda-chuva alheio achando que é o seu.
Sabe o que faz, mas acha que é permitido. Inevitável: isenta. Evitável: reduz. | Estrangeiro que não conhecia a proibição.
Quando, onde e quantos crimes. | Regras do Código.
Vale o momento da conduta. | Atirou em maio, morreu em junho: maio.
Vale onde agiu e onde ocorreu ou deveria ocorrer. | Bomba enviada de outro país ao Brasil.
Quem tinha dever de evitar e podia. | Salva-vidas que não socorre.
Duas ou mais condutas, dois ou mais crimes: somam-se as penas. | Roubo em maio e fraude em julho.
Crimes da mesma espécie, em condições parecidas: a maior pena, aumentada. | Caixa que furta R$ 50 toda semana.`);
  M("DC.efic", `
Trata da força das normas e do poder que as cria. | Nem toda norma produz tudo sozinha.
Classificação de José Afonso da Silva. | Plena, contida, limitada.
Já produz todos os efeitos e não pode ser restringida por lei comum. | “São Poderes da União...”
Já vale inteira, mas a lei pode restringir. | Livre profissão: a lei pode exigir diploma.
Depende de lei para produzir todos os efeitos. | Greve do servidor nos termos da lei.
Quem faz e quem muda a Constituição. | Povo, por seus representantes.
Cria a Constituição. | Assembleia de 1987.
Reforma ou faz as estaduais, dentro dos limites. | EC 132/2023.
O que ocorre com norma anterior a 1988. | Examina-se o conteúdo.
A forma pode ser antiga; o que conta é ser compatível. | O CTN era lei comum e hoje vale como complementar.
Incompatível com a nova ordem: deixa de valer. | Lei de censura prévia.
Cláusulas que emenda não pode tender a abolir (art. 60, § 4º). | FO-VO-SE-DI.
Forma federativa de Estado. | Não se pode extinguir os estados.
Voto direto, secreto, universal e periódico. O obrigatório não está na lista. | Tornar o voto facultativo é possível.
Separação dos Poderes. | Não se fecha o Judiciário.
Direitos e garantias individuais. | Não se cria pena de morte comum por emenda.`);
  M("LT.sn", `
Regime que junta tributos em uma guia para empresa pequena. | A padaria paga um só documento por mês.
Medidos pela receita bruta do ano, sem tirar custos. | Vendeu 400 e gastou 350: conta 400.
Microempreendedor individual. Até 2026 eram R$ 81 mil. | Costureira que fatura R$ 90 mil em 2027: cabe.
Microempresa. | Loja com R$ 300 mil.
Empresa de pequeno porte, acima de 360 mil. | Mercado com R$ 2 milhões.
Acima desse valor, ICMS e ISS são pagos por fora. | Receita de R$ 4 milhões: federais na guia, ICMS fora.
Situações que impedem o regime. | O tamanho sozinho não basta.
Empresa que tem outra empresa como sócia. | Holding dona da padaria.
Companhia com ações não entra. | Padaria S.A.
Dívida em aberto impede; parcelada ou suspensa, não. | Parcelou o ICMS: pode ficar.
Como se acha o valor do mês. | Três passos.
Receita bruta dos 12 meses anteriores. | R$ 300 mil.
(Receita × alíquota − parcela a deduzir) ÷ receita. | (300.000 × 7,3% − 5.940) ÷ 300.000 = 5,32%.
Folha ÷ receita. Com 28% ou mais, certos serviços usam a tabela mais barata. | Folha 90, receita 300: 30%, Anexo III.
Tributos pagos à parte. | Mais de uma guia.
O imposto por substituição e o da importação não entram. | Máquina importada: ICMS à parte.
Se o cliente reteve, sai do cálculo da guia. | Banco reteve R$ 50.
Impostos sobre crédito e importação, e fundo de garantia. | FGTS dos empregados.
Quando a empresa sai. | Pelo limite, por pedido ou por punição.
Excesso pequeno: sai em 1º de janeiro. | R$ 5,5 milhões: até 5,76 milhões.
Excesso grande: sai logo. | Passou de 5,76 milhões em setembro: outubro.
O fisco exclui por falta grave; fraude dobra ou mais o castigo. | Vender sem nota várias vezes: três anos.`);
  M("CC.mc", `
Quanto cada venda deixa para pagar os fixos e dar lucro. | Vende por 100, gasta 60 variável: sobram 40.
Conta simples por unidade. | Preço menos tudo o que varia.
Tira custos e despesas variáveis. | 100 − 50 − 10 = 40.
Aluguel não entra. | O fixo é pago com a soma das margens.
Comissão de venda varia: entra. | 5% de 100 = 5.
Qual produto priorizar. | Depende se falta algo.
Com tempo e material à vontade, vende-se mais o de maior margem por peça. | A deixa 40, B deixa 30: A.
Se falta hora de máquina, divida a margem pelas horas. | A: 40 em 4 h = 10. B: 30 em 2 h = 15: B.
Fechar um produto pode piorar o lucro. | Olhe a margem antes do prejuízo contábil.
Ajuda a pagar fixos que continuariam. | Linha com margem de 5 mil e “prejuízo” de 2 mil: mantém.
Se um fixo some junto, compare com ele. | Margem 5 mil, fixo que some 6 mil: corta.
Encomenda extra, por preço menor. | Hotel pede 200 peças.
Se a fábrica está cheia, perde-se venda normal. | Há 300 horas livres: pode aceitar.
Todo real acima do variável aumenta o lucro. | Variável 60, oferta 70: aceita.`);
  M("AUD.amostra", `
Examinar parte para concluir sobre o todo. | 60 notas de 5.000.
O que define amostragem. | Parte, chance e projeção.
Se testa tudo, não é amostra. | 100% das obras acima de 1 milhão: exame completo.
Todo item deve poder ser escolhido. | Não tirar da lista as notas difíceis.
Escolher só os maiores é válido, mas não representa o resto. | Os 10 maiores contratos: conclui só sobre eles.
Como os itens são escolhidos. | Quatro formas comuns.
Sorteio. | Números gerados por programa.
Um a cada tantos, com início sorteado. | 5.000 ÷ 50 = um a cada 100.
Cada real tem chance; valores altos aparecem mais. | Nota de R$ 100 mil tem mais chance que a de R$ 100.
Sem técnica formal, evitando viés. Não serve para amostra estatística. | Pegar pastas sem olhar.
Chance de a parte enganar. | Dois riscos e um erro humano.
O mais grave: aceita algo errado e dá opinião errada. | Controle falho parece bom.
Menos grave: faz trabalho a mais. | Controle bom parece falho: testa mais.
Conclusão errada por outro motivo. | Não notou a assinatura falsa.
Quanto escolher. | Depende do erro e do risco.
Se espera mais erro, precisa de amostra maior. | De 1% para 3%: aumenta.
Se aceita mais erro, precisa de menos. | De 5% para 8%: diminui.
Acima de certo tamanho, quase não muda. | 10 mil ou 100 mil itens: amostra parecida.
O que fazer com os erros achados. | Entender e projetar.
Em valores, estende-se o erro ao total. | 2% de erro na amostra: 2% de R$ 1 milhão.
Documento não encontrado e sem outro teste conta como desvio. | Sumiu a nota 57.
Erro isolado, que prova não se repetir. Exige certeza alta. | Queda de energia em um só dia.`);
  M("DA.improb", `
Ato desonesto grave de agente público, com punição civil. | Auditor que cobra para não autuar.
O que não pode faltar. | Vontade.
É preciso querer o resultado ilícito. | Combinar a fraude com o vendedor.
Desde 2021, erro sem intenção não é improbidade. | Errou a conta: devolve, mas sem esta lei.
Três grupos, do mais ao menos grave. | Ganhar, causar dano, ferir princípio.
O agente ganha vantagem indevida. | Recebe propina.
Direitos políticos suspensos por até 14 anos. | Não vota nem se candidata.
O cofre público perde, mesmo sem ganho do agente. | Dispensa licitação e paga mais caro.
Até 12 anos. | O dano precisa ser provado.
Fere a honestidade, sem ganho nem dano. | Fraudar concurso para um amigo.
Só vale o que está na lista. | Conduta fora da lista: não pune por este artigo.
A pena política não existe aqui. | Só multa e proibição de contratar.
Multa de até 24 vezes o salário. | Salário de 10 mil: até 240 mil.
Quem responde e quem acusa. | Agente, terceiro, autor da ação.
Todos, até temporário e sem salário. | Estagiário também.
Terceiro que induz ou ajuda com dolo. Não responde sozinho. | Empresário que pagou.
Os dois podem propor. | O DF contra o servidor.
Tempo para punir. | Não é para sempre.
Conta do fato ou do fim da conduta contínua. | Fato em 2020: até 2028.
O STF derrubou a volta pela metade. | Ação em 2024: mais 8 anos, não 4.
Limite total dado pelo STF em 2026. | Não se renova sem fim.
Devolver o dinheiro não prescreve se houve dolo. | Cobrança em 2050 é possível.
Decisões de julho nas ADIs 7.156 e 7.236. | O acórdão ainda pode detalhar.
Pode perder também outro cargo que ocupe. | Trocou de órgão: perde o atual.
Só se a sentença nega o fato ou a autoria. | Absolvido por falta de prova: a ação segue.
Sócio responde se ganhou, direta ou indiretamente. | A empresa irmã lucrou com a fraude.
Pistas para não errar o artigo. | Pergunte quem ganhou.
Se o próprio agente lucra. | Usa o trator no seu sítio.
Se o cofre perde e o agente não ganha. | Empresta o trator ao amigo.
Se é princípio, procure na lista. | Revelar segredo.
O filho só devolve até o que recebeu. | Desvio de 500, herança de 200: 200.
O agente pode ser afastado na investigação, com salário. | Para não destruir provas.`);
  M("PT.morf", `
Cada palavra tem um tipo, conforme o papel na frase. | “O jovem” (nome); “homem jovem” (adjetivo).
Mudam em gênero, número, pessoa ou tempo. | Casa, casas.
Substantivo: nomeia. | Mesa, amor, Brasília.
Dá qualidade ao nome. | Mesa grande.
Substitui ou acompanha o nome. | Ela, este, meu.
Indica ação, estado ou fenômeno. | Correr, ser, chover.
Ficam sempre iguais. | Não têm plural.
Modifica verbo, adjetivo ou outro advérbio. | Ela está meio cansada.
Liga palavras. | Livro de Ana.
Liga orações. | Estudou, mas errou.
Palavra que muda de classe. | Faça o teste da troca.
Se cabe “o qual”, é pronome relativo. | O livro que li: o qual li.
Se cabe “isso” na oração inteira, é conjunção integrante. | Quero que venha: quero isso.
Outra palavra de várias funções. | Veja o sentido.
Se equivale a “caso”, é condição. | Se chover, fico.
Com verbo que pede objeto direto, é passiva. | Vendem-se casas: casas são vendidas.
Com verbo que pede preposição, o sujeito é indeterminado, no singular. | Precisa-se de pedreiros.`);
  M("ECO.custos", `
Quanto se gasta para produzir, na visão do economista. | Inclui o que se deixou de ganhar.
Três ideias de custo. | A banca troca.
O que foi pago e está nos livros. | Aluguel, salário.
O valor da melhor escolha abandonada. | Usa a loja própria: deixa de alugar por 3 mil.
Já gasto e sem volta: não deve pesar na decisão. | Pesquisa paga de um produto que fracassou.
Desenho dos custos conforme a produção. | Médio em forma de U.
O mesmo valor dividido por mais unidades. | 1.000 ÷ 10 = 100; ÷ 100 = 10.
O custo da próxima unidade corta o médio no ponto mais baixo deste. | Médio mínimo de 8: marginal também 8.
Quanto produzir e se vale continuar. | Compare com o preço.
Em concorrência, produz até o preço igualar o custo da próxima unidade. | Preço 10: para quando a próxima custa 10.
No curto prazo, fecha se o preço não paga nem o variável médio. | Preço 5, variável 6: fecha.
No longo prazo, sai se o preço não cobre o custo médio total. | Preço 9, médio 10: sai.
Todos os custos podem mudar. | Troca o tamanho da fábrica.
Produzir mais do mesmo baixa o custo médio. | Fábrica grande de cimento.
Produzir coisas diferentes juntas sai mais barato. | Padaria que faz pão e bolo no mesmo forno.`);
})();
