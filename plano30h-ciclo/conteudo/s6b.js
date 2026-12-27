/* Semana de 27/1/2027, parte 2: Civil, AFO, Contabilidade Pública, TI, Matemática, Administração Pública, Constitucional, Português e Economia.
   Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut6", id, o); };

  n("CEP.contr", {
    secoes: [["Contratos no Código Civil",
      p("<b>Contrato</b> é acordo que cria, muda ou extingue obrigações. Vale a <b>autonomia</b>, limitada pela <b>função social</b> e pela <b>boa-fé objetiva</b> (arts. 421 e 422): agir com lealdade antes, durante e depois.") + ex("vender carro sabendo do defeito no motor e calar viola a boa-fé.") +
      t(["Fruto da boa-fé", "Ideia", "Exemplo"], [["<b>Venire contra factum proprium</b>", "Não contradizer a própria conduta", "Aceitou aluguel no dia 10 por anos e multa por não ser dia 5"], ["<b>Supressio</b>", "Perde direito por não usar", "O locador, no caso acima"], ["<b>Surrectio</b>", "O outro ganha o direito", "O inquilino pode pagar no dia 10"], ["<b>Tu quoque</b>", "Quem descumpre não pode cobrar", "Não pagou e exige a entrega"]]) +
      p("<b>Formação</b>: proposta + aceitação. A proposta <b>obriga</b> quem a fez. Aceitação com mudança é <b>nova proposta</b>.") + ex("“vendo por 10 mil”; “aceito por 9”: contraproposta.") +
      p("Entre ausentes, forma-se quando a aceitação é <b>expedida</b>, salvo retratação que chegue antes ou junto. Lugar: onde foi <b>proposto</b>.") + ex("carta de aceite postada em 5/3: contrato em 5/3.") +
      t(["Classificação", "Significa", "Exemplo"], [["Bilateral x unilateral", "Obrigação para os dois ou para um", "Venda x doação pura"], ["Oneroso x gratuito", "Vantagem para os dois ou para um", "Locação x comodato"], ["Comutativo x <b>aleatório</b>", "Prestações certas ou com risco", "Venda x seguro, safra futura"], ["Consensual x <b>real</b>", "Basta acordo ou exige entrega", "Venda x <b>empréstimo e depósito</b>"], ["De <b>adesão</b>", "Um só escreve as cláusulas", "Plano de internet"]]) +
      p("Na <b>adesão</b>: cláusula ambígua favorece o <b>aderente</b>; renúncia antecipada a direito típico do negócio é <b>nula</b>.") +
      p("<b>Contrato preliminar</b>: promete fazer o definitivo; precisa dos requisitos deste, <b>menos a forma</b>.") + ex("promessa de compra de casa em papel particular é válida.") +
      p("<b>Vício redibitório</b>: defeito <b>oculto</b> que torna a coisa imprópria ou menos valiosa. Pode <b>devolver</b> ou pedir <b>abatimento</b>. Prazo da entrega: <b>30 dias</b> móvel, <b>1 ano</b> imóvel; metade, da alienação, se já tinha a posse. Defeito que só aparece depois: conta da ciência, até 180 dias (móvel) e 1 ano (imóvel).") + ex("cavalo comprado com doença escondida.") +
      dica("se o vendedor <b>sabia</b>: devolve + perdas e danos. Se não sabia: devolve + despesas do contrato.") +
      p("<b>Evicção</b>: perder a coisa para o verdadeiro dono por decisão. O vendedor oneroso responde, até em leilão. As partes podem aumentar, reduzir ou excluir a garantia, por cláusula expressa.") + ex("comprou carro furtado e a Justiça o devolve ao dono.") +
      t(["Fim do contrato", "Causa", "Exemplo"], [["<b>Distrato</b> (resilição bilateral)", "Os dois querem; <b>mesma forma</b> exigida para o contrato", ""], ["Resilição unilateral (denúncia)", "Um avisa, se a lei permite", "Sair do plano"], ["<b>Resolução</b>", "<b>Descumprimento</b>", "Não pagou"], ["<b>Onerosidade excessiva</b>", "Contrato longo, fato <b>extraordinário e imprevisível</b>, <b>extrema vantagem</b> ao outro", "Insumo decuplica"], ["Exceção do contrato não cumprido", "Não cumpriu a sua, não exige a do outro", "Só entrego se pagar"]]) +
      t(["Contrato", "O que cai"], [["<b>Compra e venda</b>", "Não transfere a propriedade: móvel pela <b>entrega</b>, imóvel pelo <b>registro</b>. Ascendente a descendente sem consentimento: <b>anulável</b>. Condômino de coisa indivisível oferece antes aos outros"], ["<b>Doação</b>", "Proibida a de <b>tudo</b>, sem reservar o necessário (nula), e a parte acima da que podia deixar em testamento. Revoga-se por <b>ingratidão</b> ou encargo descumprido"], ["<b>Comodato</b>", "Empréstimo gratuito de coisa que <b>não</b> se consome: casa"], ["<b>Mútuo</b>", "Empréstimo de coisa que se <b>substitui</b>: dinheiro. Passa a propriedade"], ["<b>Locação</b>", "Uso por aluguel"], ["<b>Mandato</b>", "Agir em nome de outro; a <b>procuração</b> é o instrumento"], ["<b>Fiança</b>", "Garantia pessoal, <b>escrita</b>, sem interpretação ampla; cônjuge deve autorizar, salvo separação absoluta"], ["<b>Seguro</b>", "Lei própria: <b>15.040/2024</b>, em vigor desde 12/2025"]])]],
    pontos: [
      ["boafe", "O que é boa-fé objetiva?", "Dever de lealdade nas fases antes, durante e depois do contrato.", "Avisar do defeito."],
      ["prop", "Aceitação com alteração fecha o contrato?", "Não: é nova proposta.", "“Aceito por 9.”"],
      ["aus", "Quando se forma o contrato entre ausentes?", "Quando a aceitação é expedida.", "Carta postada em 5/3."],
      ["ades", "Cláusula ambígua em contrato de adesão favorece quem?", "O aderente.", "Plano de internet."],
      ["vicio", "O que é vício redibitório?", "Defeito oculto que torna a coisa imprópria ou menos valiosa. Devolve ou pede abatimento.", "30 dias móvel, 1 ano imóvel."],
      ["evic", "O que é evicção?", "Perda da coisa para quem tem direito anterior. O alienante responde.", "Carro furtado."],
      ["fim", "Diferença entre resilição e resolução?", "Resilição: vontade. Resolução: descumprimento.", "Distrato x falta de pagamento."],
      ["oner", "Quando se resolve por onerosidade excessiva?", "Contrato continuado, fato extraordinário e imprevisível e extrema vantagem ao outro.", "Insumo dez vezes mais caro."],
      ["cv", "O contrato de venda transfere a propriedade?", "Não: móvel pela entrega; imóvel pelo registro.", "Escritura sem registro."],
      ["emp", "Comodato e mútuo: qual a diferença?", "Comodato devolve a mesma coisa; mútuo, outra igual.", "Casa x dinheiro."],
      ["asc", "Pai pode vender a um filho sem os outros?", "É anulável, salvo consentimento.", "Protege os irmãos."]
    ],
    mapa: ["Contratos", [["Formar", [["Proposta obriga"], ["Expedição da aceitação"]]], ["Garantias", [["Vício: defeito oculto"], ["Evicção: dono verdadeiro"]]], ["Terminar", [["Distrato: vontade"], ["Resolução: descumpriu"], ["Onerosidade"]]], ["Tipos", [["Comodato: a mesma"], ["Mútuo: outra igual"], ["Fiança: escrita"]]]]],
    itens: [
      ["E", "cv", "Celebrada por escritura pública, a compra e venda de imóvel transfere a propriedade ao comprador.", "1) O contrato só cria a <b>obrigação</b> de transferir. 2) Imóvel passa com o <b>registro</b> no cartório de imóveis. 3) Escritura é a forma. 4) Quem não registra não é dono.", "Assinou em março e registrou em maio: dono em maio.", "Escritura parece o ato final.", "Comprar o ingresso ainda não é sentar na cadeira.", "Quem não registra não é dono."],
      ["C", "emp", "O mútuo é empréstimo de coisas fungíveis e transfere o domínio da coisa ao mutuário.", "1) Fungível: substituível, como dinheiro. 2) Quem recebe vai <b>gastar</b>, logo vira dono. 3) Devolve o mesmo gênero, qualidade e quantidade. 4) Comodato: infungível, sem mudar o dono.", "Emprestou R$ 100: volta outra nota.", "Trocar os nomes.", "Xícara de açúcar é mútuo; a xícara é comodato.", "Mútuo muda de dono."],
      ["E", "prop", "A aceitação da proposta com modificação do preço conclui o contrato pelo preço original.", "1) Não houve acordo. 2) O art. 431 diz: <b>nova proposta</b>. 3) O primeiro proponente decide. 4) Vale também para aceitação fora do prazo.", "Ofereceu por 10; resposta 9; só há contrato se ele aceitar 9.", "Usa a palavra “aceitação”.", "Mudou a pergunta, espera nova resposta.", "Aceitou mudando? Propôs."],
      ["C", "vicio", "O adquirente de coisa com defeito oculto pode, em vez de rejeitá-la, reclamar abatimento no preço.", "1) Duas opções. 2) Devolver: ação <b>redibitória</b>. 3) Abater: <b>quanti minoris</b>. 4) Escolhe o comprador.", "Carro de 40 mil com motor ruim: devolve ou pede 5 mil.", "Supor que só pode devolver.", "Fruta machucada: devolva ou peça desconto.", "Devolve ou desconta."],
      ["E", "fim", "O distrato é a extinção do contrato por inadimplemento de uma das partes.", "1) Distrato é <b>acordo</b> para acabar. 2) Inadimplemento gera <b>resolução</b>. 3) O distrato segue a forma exigida para o contrato.", "Inquilino e dono concordam em encerrar.", "Todo fim lembra briga.", "Namoro que acaba de comum acordo.", "Distrato: dois querem."],
      ["C", "evic", "O alienante responde pela evicção ainda que a aquisição tenha ocorrido em hasta pública.", "1) O art. 447 diz isso. 2) O comprador de leilão também pagou. 3) Tem direito ao preço, frutos, despesas e prejuízos. 4) Não responde se o comprador <b>sabia</b> que era alheia.", "Arrematou terreno e o verdadeiro dono o retoma.", "Leilão parece definitivo.", "Loja devolve o valor do produto roubado que vendeu.", "Perdeu para o dono, cobra de quem vendeu."],
      ["E", "asc", "É nula a venda de ascendente a descendente sem o consentimento dos demais descendentes.", "1) O Código, art. 496, diz <b>anulável</b>. 2) Alguém precisa pedir. 3) Prazo de 2 anos. 4) O cônjuge também consente, salvo separação obrigatória. Já a doação de <b>tudo</b> é nula.", "Pai vende sítio à filha; o irmão tem prazo para agir.", "Troca anulável por nula.", "Cartão amarelo, não vermelho.", "Venda a filho: anulável."],
      ["C", "aus", "Em regra, o contrato entre ausentes torna-se perfeito com a expedição da aceitação.", "1) Regra do art. 434. 2) Exceções: retratação que chega antes ou junto, promessa de esperar resposta, prazo não cumprido. 3) Por telefone, são considerados <b>presentes</b>.", "E-mail de aceite enviado às 10h.", "Trocar por recebimento.", "Carta no correio já é resposta dada.", "Mandou, fechou."]
    ]
  });

  n("DF.desp", {
    secoes: [["As classificações da despesa",
      p("Cada classificação responde a uma pergunta.") +
      t(["Classificação", "Pergunta", "Exemplo"], [["<b>Institucional</b>", "<b>Quem</b> gasta?", "Secretaria de Saúde (órgão e unidade)"], ["<b>Funcional</b>", "Em que <b>área</b>?", "10 Saúde, 301 Atenção básica"], ["<b>Programática</b>", "Para quê? Qual <b>programa</b>?", "Construir postos"], ["<b>Natureza</b>", "Com <b>o quê</b>? Qual efeito?", "4.4.90.51: obra"]]) +
      p("<b>Funcional</b>: função (2 números) + subfunção (3). Pode-se combinar subfunção com função diferente (<b>matricialidade</b>). A exceção é a função <b>28 Encargos especiais</b>, que só combina com as suas.") + ex("informática (126) dentro da Educação (12). Função 28: dívida e sentenças, sem produto.") +
      t(["Ação", "Característica", "Exemplo"], [["<b>Projeto</b>", "Tem <b>fim</b>; cria ou <b>expande</b>", "Construir escola"], ["<b>Atividade</b>", "<b>Contínua</b>; mantém", "Manter a escola"], ["<b>Operação especial</b>", "Não gera produto nem bem", "Juros da dívida"]]) +
      p("Na União, o código do projeto começa com número <b>ímpar</b>; atividade, com <b>par</b>, menos o 0; operação especial, com <b>0</b>.") +
      p("<b>Natureza</b>, no formato <b>c.g.mm.ee.dd</b>: categoria, grupo, modalidade, elemento e desdobramento facultativo.") + ex("3.3.90.30: corrente, outras correntes, aplicação direta, material de consumo.") +
      t(["Categoria", "Grupos"], [["<b>3 Corrente</b>: não forma <b>diretamente</b> bem de capital", "1 Pessoal; 2 Juros e encargos; 3 Outras correntes"], ["<b>4 Capital</b>: contribui para formar bem de capital", "4 Investimentos; 5 Inversões financeiras; 6 <b>Amortização</b> da dívida"]]) +
      dica("<b>juros</b> são correntes; <b>amortização</b> é de capital. É a pegadinha mais cobrada.") +
      t(["", "Investimento (4)", "Inversão financeira (5)"], [["Ideia", "Cria riqueza nova", "Troca de dono do que já existe"], ["Exemplos", "Obra, equipamento novo, imóvel <b>necessário à obra</b>", "Prédio <b>já pronto em uso</b>, ações de empresa existente sem aumento de capital"]]) + ex("terreno para erguer hospital: investimento. Prédio pronto para a secretaria: inversão.") +
      p("<b>Modalidade</b>: se o ente aplica ou transfere. 90 direta; <b>91</b> entre órgãos do mesmo orçamento; 40 a municípios; 50 a entidade sem lucro. Evita <b>contagem dupla</b>.") +
      t(["Elemento", "Código", "Exemplo"], [["Vencimentos", "11", ""], ["Material de consumo", "30", "Papel"], ["Serviço de pessoa física / jurídica", "36 / 39", ""], ["Obras", "51", ""], ["Equipamento e material permanente", "52", "Computador"], ["Exercícios anteriores", "92", ""]]) +
      p("<b>Lei 4.320</b>: corrente = custeio e transferências correntes; capital = investimentos, inversões e transferências de capital. <b>Subvenção social</b>: entidade sem lucro de assistência, saúde, educação ou cultura. <b>Subvenção econômica</b>: cobre custeio de empresa.") + ex("asilo x empresa de ônibus.") +
      p("<b>Material</b>: é consumo se dura até <b>2 anos</b>, é frágil, perecível, incorporável ou transformável. Basta <b>um</b> critério.") + ex("pen drive e tijolo: consumo.") +
      dica("na lei orçamentária, a discriminação por natureza deve ir, no mínimo, até a <b>modalidade</b>; o elemento pode vir na execução.") +
      p("<b>Despesa efetiva</b> reduz o patrimônio; <b>não efetiva</b>, só troca.") + ex("salário: efetiva. Comprar carro: não. Corrente pode ser não efetiva: material para estoque.")]],
    pontos: [
      ["quatro", "Quais as quatro classificações?", "Institucional (quem), funcional (área), programática (programa) e natureza (o quê).", "Saúde compra seringa."],
      ["matr", "O que é matricialidade?", "Combinar subfunção com função diferente. Exceção: função 28.", "Informática na Educação."],
      ["acao", "Projeto, atividade ou operação especial?", "Projeto tem fim; atividade é contínua; operação especial não gera produto.", "Construir, manter, pagar juros."],
      ["nat", "O que há em 3.3.90.30?", "Corrente, outras correntes, direta, material de consumo.", "Papel."],
      ["juros", "Juros e amortização são iguais?", "Juros: corrente. Amortização: capital.", "Grupos 2 e 6."],
      ["inv", "Investimento ou inversão?", "Novo ou para obra: investimento. Já em uso: inversão.", "Prédio pronto: 5."],
      ["m91", "Para que serve a modalidade 91?", "Operações entre órgãos do mesmo orçamento, sem contar em dobro.", "Contribuição patronal ao instituto."],
      ["subv", "Subvenção social e econômica?", "Social: entidade sem lucro. Econômica: empresa.", "Asilo x ônibus."],
      ["cons", "Quando é material de consumo?", "Um critério basta: até 2 anos, frágil, perecível, incorporável ou transformável.", "Pen drive."],
      ["efet", "O que é despesa efetiva?", "A que reduz o patrimônio.", "Salário sim; carro não."]
    ],
    mapa: ["Despesa", [["Perguntas", [["Quem: institucional"], ["Área: funcional"], ["Programa"], ["O quê: natureza"]]], ["Corrente (3)", [["Pessoal"], ["Juros"], ["Outras"]]], ["Capital (4)", [["Investimento"], ["Inversão"], ["Amortização"]]], ["Ação", [["Projeto acaba"], ["Atividade continua"], ["Especial: sem produto"]]]]],
    itens: [
      ["E", "juros", "O pagamento de juros da dívida pública classifica-se como despesa de capital, por decorrer de operação de crédito.", "1) O <b>empréstimo</b> recebido é receita de capital. 2) Devolver o principal: capital. 3) <b>Juros</b>: preço do uso do dinheiro, <b>corrente</b>, grupo 2. 4) A origem não define a classe.", "Parcela de 1.000: 300 juros (corrente) e 700 principal (capital).", "Põe tudo da dívida no mesmo saco.", "Aluguel do dinheiro é gasto do mês.", "Juro corre."],
      ["C", "inv", "A aquisição de prédio já em utilização para sediar uma secretaria é inversão financeira.", "1) O prédio já existia. 2) Nada novo na economia: só mudou o dono. 3) Grupo <b>5</b>. 4) Construir seria investimento.", "Compra de prédio de 1990: 4.5. Obra: 4.4.", "Imóvel comprado parece investimento.", "Comprar carro usado não aumenta os carros do mundo.", "Já existia: inversão."],
      ["E", "acao", "A manutenção dos serviços administrativos de uma escola é classificada como projeto.", "1) Manter é <b>contínuo</b>. 2) É <b>atividade</b>. 3) Projeto tem início e <b>fim</b>. 4) Ampliar a escola seria projeto.", "Limpeza todo mês x novo bloco.", "No dia a dia, tudo se chama projeto.", "Construir a casa acaba; varrer, nunca.", "Continua? Atividade."],
      ["C", "matr", "Em regra, uma subfunção pode ser combinada com função diferente daquela a que está vinculada.", "1) É a matricialidade. 2) A subfunção mostra o que se faz; a função, a área maior. 3) A 28 é exceção. 4) Vale para todos os entes (Portaria 42/1999).", "Alimentação e nutrição (306, da Saúde) na função Educação (12).", "Esquecer o “em regra”.", "Cozinha existe em hospital e em escola.", "Mistura, menos a 28."],
      ["E", "quatro", "A classificação funcional identifica o órgão responsável pela despesa.", "1) Órgão é classificação <b>institucional</b>. 2) A funcional diz a <b>área</b>. 3) Uma secretaria pode gastar em várias funções.", "Secretaria de Obras constrói escola: órgão Obras, função Educação.", "Secretaria de Saúde e função Saúde têm o mesmo nome.", "Quem cozinha não é o prato.", "Quem: institucional."],
      ["C", "subv", "Transferência destinada a cobrir despesas de custeio de instituição assistencial sem fins lucrativos é subvenção social.", "1) Custeio: dia a dia. 2) Sem lucro: <b>social</b>. 3) Empresa: econômica. 4) Se fosse para obra: auxílio, transferência de capital.", "R$ 5 mil ao asilo para comida.", "Trocar por econômica.", "Ajuda na feira da creche.", "Sem lucro: social."],
      ["E", "efet", "Toda despesa corrente é efetiva, isto é, reduz o patrimônio líquido.", "1) A regra geral é essa. 2) Exceção: <b>material para estoque</b>: sai dinheiro, entra papel. 3) Também há despesa de capital efetiva: transferência de capital. 4) “Toda” derruba.", "Compra 100 de papel para o almoxarifado: patrimônio igual.", "A palavra toda.", "Trocar dinheiro por comida na despensa.", "Estoque é troca."],
      ["C", "nat", "Na natureza 4.4.90.52, o último par indica o elemento equipamentos e material permanente.", "1) 4: capital. 2) 4: investimentos. 3) 90: direta. 4) <b>52</b>: equipamentos. 51 seria obra; 30, consumo.", "Ambulância nova.", "Trocar 51 e 52.", "CEP que vai do estado à rua.", "51 obra, 52 equipamento."]
    ]
  });

  n("CPU.divida", {
    secoes: [["Dívida pública na contabilidade",
      t(["Dívida", "O que é", "Exemplo"], [["<b>Flutuante</b>", "Curto prazo, sem autorização orçamentária para pagar", "Restos a pagar"], ["<b>Fundada</b> ou consolidada", "Longo prazo, <b>mais de 12 meses</b>", "Financiamento de 20 anos"]]) +
      p("Segundo a Lei 4.320, art. 92, a <b>flutuante</b> tem: <b>restos a pagar</b> (sem os serviços da dívida), <b>serviços da dívida a pagar</b>, <b>depósitos</b> e <b>débitos de tesouraria</b> (ARO).") + ex("caução de R$ 10 mil recebida de uma construtora: depósito, dívida flutuante.") +
      p("A LRF ampliou a <b>consolidada</b>: inclui operações de prazo <b>inferior a 12 meses</b> cujas receitas estiveram no <b>orçamento</b>, e <b>precatórios</b> desde 5/5/2000 não pagos no ano em que foram incluídos.") + ex("empréstimo de 10 meses previsto no orçamento: consolidada.") +
      t(["Conceito", "Conta"], [["Dívida consolidada <b>líquida</b>", "Consolidada − caixa, aplicações e demais haveres financeiros (já sem os restos a pagar processados)"], ["Dívida <b>mobiliária</b>", "Títulos emitidos"]]) + ex("consolidada 500 − disponível 80 = líquida 420.") +
      p("<b>Registro patrimonial</b>: passivo <b>circulante</b> se vence em até 12 meses do balanço; senão, <b>não circulante</b>. A parte que se aproxima é transferida.") + ex("12 parcelas do próximo ano saem do longo para o curto.") +
      t(["Fato", "Orçamento", "Patrimônio"], [["Recebe empréstimo de 100", "Receita de <b>capital</b>", "Caixa +100, dívida +100: <b>PL igual</b>"], ["Paga principal de 20", "Despesa de <b>capital</b>", "Caixa −20, dívida −20: PL igual"], ["Juros do mês, 1", "Despesa <b>corrente</b> quando empenhada", "Variação <b>diminutiva</b>: PL −1, mesmo antes de pagar"], ["<b>ARO</b>", "<b>Extraorçamentária</b> na entrada; juros são orçamentários", "Passivo"], ["Perdão da dívida", "Nada", "Variação <b>aumentativa</b>"], ["Dólar sobe", "Nada até pagar", "Variação diminutiva"]]) +
      dica("inscrever em restos a pagar é <b>receita extraorçamentária</b> no balanço financeiro, só para compensar a despesa empenhada e não paga.") +
      p("<b>Balanço patrimonial pela Lei 4.320</b>: passivo <b>financeiro</b> é o que <b>não</b> depende de autorização orçamentária (flutuante); <b>permanente</b>, o que depende (fundada).") + ex("ativo financeiro 100 − passivo financeiro 70 = superávit 30, que pode abrir crédito adicional.") +
      p("<b>Restos a pagar</b>: empenhados e não pagos em 31/12. <b>Processados</b>: já liquidados. <b>Não processados</b>: não liquidados.") + ex("obra entregue e não paga: processado. Obra ainda não feita: não processado.") +
      p("<b>Precatório</b>: ordem judicial de pagamento. As regras de prazo mudaram com a <b>EC 136/2025</b>, que limita o pagamento anual de estados, DF e municípios a uma faixa de <b>1% a 5%</b> da receita corrente líquida, conforme o atraso. Precatório apresentado até <b>1º de fevereiro</b> entra no orçamento do ano seguinte.") + ex("vitória do servidor contra o DF entra na fila.")]],
    pontos: [
      ["flut", "O que forma a dívida flutuante?", "Restos a pagar, serviços da dívida a pagar, depósitos e débitos de tesouraria.", "Caução."],
      ["fund", "O que é dívida fundada?", "Compromisso de mais de 12 meses.", "Financiamento de 20 anos."],
      ["lrf", "O que a LRF somou à consolidada?", "Operações abaixo de 12 meses com receita no orçamento e precatórios não pagos.", "Empréstimo de 10 meses orçado."],
      ["liq", "Como achar a dívida líquida?", "Consolidada menos disponibilidades e haveres financeiros.", "500 − 80 = 420."],
      ["emp", "Receber empréstimo aumenta o patrimônio líquido?", "Não: caixa e dívida sobem juntos.", "Fato permutativo."],
      ["juros", "Juros reduzem o patrimônio quando?", "Quando passam a ser devidos, por competência.", "Antes de pagar."],
      ["aro", "Como entra a ARO?", "Receita extraorçamentária; é dívida flutuante.", "Débito de tesouraria."],
      ["pf", "Passivo financeiro e permanente?", "Financeiro não depende de autorização; permanente depende.", "Restos a pagar x financiamento."],
      ["rp", "Restos processados e não processados?", "Liquidados e não liquidados.", "Entregou ou não entregou."]
    ],
    mapa: ["Dívida pública", [["Flutuante", [["Restos a pagar"], ["Depósitos"], ["ARO"]]], ["Fundada", [["+ de 12 meses"], ["Precatório vencido"]]], ["Contas", [["Empréstimo: PL igual"], ["Juros: PL cai"], ["Líquida: menos caixa"]]], ["Lei 4.320", [["Financeiro: sem autorização"], ["Permanente: com"]]]]],
    itens: [
      ["E", "emp", "A contratação de empréstimo de longo prazo gera variação patrimonial aumentativa.", "1) Entra caixa 100. 2) Nasce dívida 100. 3) PL <b>não muda</b>. 4) É receita orçamentária, mas não patrimonial.", "Tinha PL de 50; continua 50.", "No orçamento é receita, e isso confunde.", "Cheque especial não deixa ninguém rico.", "Entrou devendo, não ganhou."],
      ["C", "flut", "As cauções recebidas em dinheiro integram a dívida flutuante.", "1) O dinheiro é de terceiro. 2) Terá de ser devolvido. 3) São <b>depósitos</b>, art. 92 da Lei 4.320. 4) Entram como receita extraorçamentária.", "R$ 10 mil da construtora.", "Dinheiro na conta parece receita.", "Guardar a mochila do amigo.", "Depósito se devolve."],
      ["C", "lrf", "Operação de crédito de prazo inferior a doze meses cuja receita constou do orçamento integra a dívida consolidada, para a LRF.", "1) Regra do art. 29, §3º. 2) Impede fugir do limite com contratos curtos. 3) A ARO não entra, por ser extraorçamentária.", "Empréstimo de 10 meses previsto na lei: conta.", "Aplicar só o corte de 12 meses.", "Dieta conta também os lanches.", "Estava no orçamento, consolida."],
      ["E", "juros", "Os juros da dívida afetam o patrimônio apenas quando pagos.", "1) Patrimônio usa <b>competência</b>. 2) O mês passou, os juros são devidos. 3) Registra-se variação diminutiva e passivo. 4) O pagamento só baixa a dívida.", "Dezembro: juros de 1, pagos em janeiro. PL cai em dezembro.", "O orçamento segue outro ritmo.", "A conta de luz existe antes do boleto.", "Venceu o tempo, nasceu o juro."],
      ["E", "pf", "O passivo financeiro compreende as dívidas cujo pagamento depende de autorização orçamentária.", "1) Está trocado. 2) Financeiro: pagamento <b>independe</b> de autorização. 3) Permanente: depende. 4) O dos restos a pagar já foi autorizado antes.", "Resto a pagar: financeiro. Financiamento: permanente.", "Tira só o “não”.", "O que já está no carrinho aprovado, paga.", "Financeiro já tem licença."],
      ["C", "liq", "Dívida consolidada de R$ 500 milhões e haveres financeiros líquidos de R$ 80 milhões resultam em dívida consolidada líquida de R$ 420 milhões.", "1) 500 − 80 = <b>420</b>. 2) Os haveres já devem estar sem os restos a pagar processados. 3) Essa líquida é a comparada à receita corrente líquida.", "Receita corrente líquida de 300: 140%.", "Somar em vez de tirar.", "Devo 500, tenho 80 no banco.", "Líquida é menos o que tenho."],
      ["E", "rp", "Despesa empenhada e liquidada, mas não paga em 31 de dezembro, é inscrita em restos a pagar não processados.", "1) Liquidada: o serviço foi conferido. 2) Falta só pagar: <b>processado</b>. 3) Não processado: sem liquidação.", "Computadores entregues em 20/12.", "“Não paga” puxa para “não processado”.", "Prato entregue, conta em aberto.", "Liquidou, processou."]
    ]
  });

  n("TI.dw", {
    secoes: [["Data Warehouse e Data Mart",
      p("<b>Data Warehouse (DW)</b> é um grande banco feito para <b>análise</b>, que junta dados de vários sistemas. Quatro características:") +
      t(["Característica", "Significa", "Exemplo"], [["<b>Orientado por assunto</b>", "Organiza por tema, não por sistema", "Arrecadação"], ["<b>Integrado</b>", "Mesmo padrão", "“M/F” e “1/2” viram um só"], ["<b>Variável no tempo</b>", "Guarda história", "ICMS mês a mês desde 2010"], ["<b>Não volátil</b>", "Carrega e consulta; não edita no dia a dia", "Venda de 2015 não muda"]]) +
      t(["", "OLTP (operação)", "OLAP (análise)"], [["Uso", "Registrar", "Decidir"], ["Dados", "Atuais, detalhados", "Históricos, resumidos"], ["Operação", "Muitas gravações pequenas", "Poucas consultas grandes"], ["Modelo", "<b>Normalizado</b>", "<b>Dimensional</b>"], ["Exemplo", "Emitir nota", "ICMS por setor em 5 anos"]]) +
      p("<b>ETL</b>: extrair, <b>transformar</b> (limpar, padronizar) e carregar. No <b>ELT</b>, carrega bruto e transforma depois. <b>Staging area</b>: área de passagem.") + ex("datas 1/2/27 e 2027-02-01 ficam iguais antes de carregar.") +
      p("<b>Data Mart</b>: pedaço do DW para um <b>departamento</b>.") + t(["Abordagem", "Ordem"], [["<b>Inmon</b> (de cima para baixo)", "DW completo, depois Data Marts; normalizado"], ["<b>Kimball</b> (de baixo para cima)", "Data Marts primeiro, unidos por <b>dimensões conformadas</b>; dimensional"]]) +
      p("<b>Modelo dimensional</b>:") + t(["Tabela", "Guarda", "Exemplo"], [["<b>Fato</b>", "Números (<b>medidas</b>) + chaves das dimensões", "Valor da venda, quantidade"], ["<b>Dimensão</b>", "Descrições para filtrar e agrupar", "Tempo, produto, loja"]]) +
      t(["", "Estrela", "Floco de neve"], [["Dimensões", "<b>Desnormalizadas</b>, uma tabela cada", "<b>Normalizadas</b>, em várias"], ["Consulta", "Mais <b>rápida</b> e simples", "Mais junções"], ["Espaço", "Mais repetição", "Menos"]]) + ex("produto com a categoria na mesma tabela: estrela. Categoria em outra: floco.") +
      dica("nos dois modelos a tabela <b>fato</b> é o centro. O que muda é a dimensão.") +
      p("<b>Granularidade</b>: nível de detalhe. Quanto <b>mais detalhe, menor</b> o grão (granularidade mais fina).") + ex("venda por item: fina. Venda por mês: grossa.") +
      t(["Operação no cubo", "Faz", "Exemplo"], [["<b>Drill down</b>", "Mais detalhe", "Ano para mês"], ["<b>Roll up</b> (drill up)", "Menos detalhe", "Mês para ano"], ["<b>Slice</b>", "Fatia: fixa <b>uma</b> dimensão", "Só 2026"], ["<b>Dice</b>", "Subcubo: filtra <b>várias</b>", "2026 e 2027, lojas A e B"], ["<b>Pivot</b>", "Gira linhas e colunas", ""], ["Drill across", "Cruza fatos por dimensão comum", "Venda e estoque"]]) +
      t(["Tipo de OLAP", "Onde guarda"], [["MOLAP", "Cubo próprio: rápido"], ["ROLAP", "Banco relacional: grande volume"], ["HOLAP", "Mistura"]]) +
      p("<b>Dimensão que muda devagar</b> (SCD): tipo 1 <b>sobrescreve</b>; tipo 2 cria <b>nova linha</b> e guarda história; tipo 3 cria coluna com o valor anterior. Usa-se <b>chave substituta</b>.") + ex("cliente mudou de Taguatinga para Guará: tipo 2 mantém os dois períodos.") +
      p("<b>Data lake</b>: guarda dados <b>brutos</b>, de qualquer formato, com estrutura definida só na leitura.") + ex("vídeos, textos e planilhas juntos.")]],
    pontos: [
      ["car", "Quais as quatro características do DW?", "Por assunto, integrado, variável no tempo e não volátil.", "História que não se edita."],
      ["oltp", "OLTP e OLAP: para que servem?", "Registrar operações; analisar.", "Emitir nota x comparar anos."],
      ["etl", "O que é ETL?", "Extrair, transformar e carregar.", "Padronizar datas."],
      ["mart", "O que é Data Mart?", "Parte do DW para um departamento.", "Só arrecadação."],
      ["ink", "Inmon e Kimball?", "Inmon: DW primeiro. Kimball: Data Marts primeiro.", "Cima x baixo."],
      ["fato", "Fato e dimensão?", "Fato: medidas. Dimensão: descrições.", "Valor x produto."],
      ["estr", "Estrela e floco de neve?", "Estrela: dimensão desnormalizada. Floco: normalizada.", "Estrela é mais rápida."],
      ["drill", "Drill down e roll up?", "Mais e menos detalhe.", "Ano ↔ mês."],
      ["slice", "Slice e dice?", "Fixa uma dimensão; filtra várias.", "Fatia x cubinho."],
      ["scd", "O que faz o SCD tipo 2?", "Cria nova linha e preserva a história.", "Mudou de endereço."]
    ],
    mapa: ["Data Warehouse", [["Características", [["Assunto"], ["Integrado"], ["Tempo"], ["Não volátil"]]], ["Modelo", [["Fato: números"], ["Dimensão: descrição"], ["Estrela x floco"]]], ["Cubo", [["Drill down: detalhe"], ["Slice: uma"], ["Dice: várias"]]], ["Construir", [["ETL"], ["Inmon: DW antes"], ["Kimball: mart antes"]]]]],
    itens: [
      ["E", "car", "Por ser não volátil, o Data Warehouse não recebe novos dados após a carga inicial.", "1) Não volátil: o que entrou <b>não é alterado</b> no dia a dia. 2) Novas cargas <b>acrescentam</b>. 3) Sem isso não haveria história.", "Todo mês entra o ICMS do mês.", "Parece “congelado”.", "Álbum de fotos: não se muda a foto, mas entram outras.", "Não apaga, acrescenta."],
      ["C", "estr", "No esquema floco de neve, as tabelas de dimensão são normalizadas, o que tende a exigir mais junções.", "1) Normalizar é <b>dividir</b> para não repetir. 2) Mais tabelas, mais junções. 3) Economiza espaço, perde velocidade. 4) Estrela: o contrário.", "Produto → categoria → departamento.", "Trocar os nomes.", "O floco tem mais pontas.", "Floco divide."],
      ["E", "drill", "Passar da visão mensal para a anual de arrecadação é operação de drill down.", "1) Do mês ao ano: <b>menos</b> detalhe. 2) É <b>roll up</b>. 3) Drill down: ano para mês.", "12 números viram 1.", "“Descer” confunde com ir ao total.", "Afastar o zoom do mapa.", "Down: mais detalhe."],
      ["C", "fato", "Na tabela fato ficam as medidas numéricas do negócio e as chaves que a ligam às dimensões.", "1) Centro do modelo. 2) Medida: valor, quantidade. 3) Chaves apontam para tempo, produto, loja. 4) Descrição fica na dimensão.", "R$ 50, produto 7, loja 2, dia 1/2.", "Pôr o nome do produto na fato.", "Fato é o recibo; dimensão, a ficha.", "Fato conta, dimensão descreve."],
      ["E", "ink", "Na abordagem de Kimball, constrói-se primeiro o Data Warehouse corporativo e dele derivam os Data Marts.", "1) Isso é <b>Inmon</b>. 2) Kimball começa pelos marts. 3) Une por dimensões conformadas.", "Kimball: arrecadação, depois fiscalização.", "Troca de autor.", "Inmon faz o bolo e corta; Kimball junta cupcakes.", "Kimball começa pequeno."],
      ["C", "slice", "Fixar o ano de 2026 em um cubo com tempo, região e produto corresponde à operação slice.", "1) Fixou <b>uma</b> dimensão. 2) Resta região × produto. 3) Dice filtraria várias.", "Tabela só de 2026.", "Trocar por dice.", "Uma fatia do pão.", "Slice: uma."],
      ["E", "oltp", "Sistemas OLTP são otimizados para consultas complexas sobre grande histórico de dados.", "1) OLTP: <b>transações</b> rápidas. 2) A descrição é de <b>OLAP</b>. 3) T de transação.", "Caixa do mercado x relatório anual.", "Uma letra muda.", "Caixa x contador.", "T transaciona, A analisa."],
      ["C", "scd", "No tratamento do tipo 2 de dimensão de mudança lenta, a alteração de atributo gera novo registro, preservando o histórico.", "1) Tipo 1 perde o antigo. 2) Tipo 2: <b>nova linha</b>, com datas. 3) Tipo 3: coluna do anterior.", "Loja em Taguatinga até 2026, Guará desde 2027.", "Trocar 1 por 2.", "Novo RG sem rasgar o velho.", "Dois: duas linhas."]
    ]
  });

  n("MAT.prob", {
    secoes: [["Probabilidade passo a passo",
      p("<b>Probabilidade</b> = casos favoráveis ÷ casos possíveis, se todos têm a mesma chance. Vai de 0 a 1.") + ex("sair par em um dado: 3 ÷ 6 = 50%.") +
      t(["Regra", "Fórmula", "Exemplo"], [["<b>Contrário</b>", "1 − P(A)", "Não chover com 30%: 70%"], ["<b>Ou</b> (união)", "P(A) + P(B) − P(A e B)", "Copas ou rei: 13 + 4 − 1 = 16 em 52"], ["Ou, sem nada em comum (<b>exclusivos</b>)", "Soma simples", "Sair 1 ou 2 no dado: 2/6"], ["<b>E</b>, independentes", "P(A) × P(B)", "Duas caras: 1/4"], ["<b>E</b>, dependentes", "P(A) × P(B depois de A)", "2 ases sem repor: 4/52 × 3/51"], ["<b>Condicional</b>", "P(A dado B) = P(A e B) ÷ P(B)", "Saiu par; chance de ser 2: 1/3"]]) +
      dica("<b>exclusivos</b> não ocorrem juntos; <b>independentes</b> não se influenciam. Se dois eventos têm chance maior que zero e são exclusivos, eles são <b>dependentes</b>: um impede o outro.") +
      p("<b>“Pelo menos um”</b>: faça 1 − nenhum.") + ex("3 moedas, ao menos uma cara: 1 − 1/8 = 7/8.") +
      p("<b>Com ou sem reposição</b>: sem repor, o total diminui.") + ex("urna com 3 azuis e 2 verdes. Duas azuis sem repor: 3/5 × 2/4 = 30%. Repondo: 3/5 × 3/5 = 36%.") +
      p("<b>Um de cada, em qualquer ordem</b>: some as ordens.") + ex("azul e verde sem repor: 3/5 × 2/4 + 2/5 × 3/4 = 60%.") +
      p("<b>Retirar grupo</b>: use combinação.") + ex("comissão de 2 entre 3 auditores e 2 técnicos, só auditores: C(3,2) ÷ C(5,2) = 3/10.") +
      p("<b>Probabilidade total</b>: some por caminhos. <b>Bayes</b>: caminho desejado ÷ total.") +
      t(["Empresa", "Parte", "Com erro", "Em 1.000"], [["Pequena", "80%", "5%", "800: <b>40</b> com erro"], ["Grande", "20%", "20%", "200: <b>40</b> com erro"]]) + ex("chance de erro: 80/1.000 = 8%. Achou erro; chance de ser grande: 40/80 = <b>50%</b>, embora sejam só 20% das empresas.") +
      dica("em Bayes, invente 1.000 pessoas e conte. Fica quase sem fórmula.") +
      p("<b>Binomial</b>: n repetições independentes, só sucesso ou fracasso. P = C(n,k) × p^k × (1−p)^(n−k). Média = <b>np</b>; variância = <b>np(1−p)</b>.") + ex("3 moedas, 2 caras: 3 × 1/4 × 1/2 = 3/8. Em 100 moedas, média 50, variância 25.") +
      t(["Outra distribuição", "Uso", "Média e variância"], [["<b>Poisson</b>", "Contar eventos raros em um tempo", "Ambas = λ"], ["<b>Normal</b>", "Curva de sino, simétrica", "Média = mediana = moda"], ["Uniforme de a até b", "Todos iguais", "(a+b)/2 e (b−a)²/12"]]) +
      p("<b>Normal</b>: troque por <b>Z = (X − média) ÷ desvio</b>. Dentro de 1 desvio: 68%; <b>1,96: 95%</b>; 3: 99,7%.") + ex("média 100, desvio 10. Acima de 119,6: Z = 1,96, sobra 2,5%.") +
      p("<b>Valor esperado</b>: soma de valor × chance.") + ex("ganha 10 com 30%, perde 2 com 70%: 3 − 1,4 = 1,6.")]],
    pontos: [
      ["uniao", "Como calcular A ou B?", "Soma menos a parte comum.", "13 + 4 − 1 = 16/52."],
      ["indep", "Quando multiplicar direto?", "Quando os eventos são independentes.", "Duas caras: 1/4."],
      ["excl", "Exclusivos são independentes?", "Não, se têm chance maior que zero: um impede o outro.", "Cara e coroa na mesma moeda."],
      ["cond", "Como calcular a condicional?", "P(A e B) ÷ P(B).", "2 dado que é par: 1/3."],
      ["um", "Como calcular pelo menos um?", "1 − nenhum.", "1 − 1/8."],
      ["repo", "O que muda sem reposição?", "O total e os favoráveis diminuem.", "3/5 × 2/4."],
      ["bayes", "Como resolver Bayes fácil?", "Conte em 1.000: caminho desejado ÷ total do resultado.", "40 de 80."],
      ["bin", "Média e variância da binomial?", "np e np(1−p).", "100 moedas: 50 e 25."],
      ["norm", "Como usar a normal?", "Z = (X − média) ÷ desvio.", "1,96: 95% no meio."],
      ["esp", "O que é valor esperado?", "Soma de cada valor vezes sua chance.", "3 − 1,4 = 1,6."]
    ],
    mapa: ["Probabilidade", [["Básico", [["Favoráveis ÷ possíveis"], ["Contrário: 1 − P"], ["Ou: soma − comum"]]], ["Juntos", [["Independentes: multiplica"], ["Sem repor: total cai"]]], ["Condicional", [["Muda o total"], ["Bayes: conte 1.000"]]], ["Distribuições", [["Binomial: np"], ["Poisson: λ"], ["Normal: Z"]]]]],
    itens: [
      ["C", "repo", "De urna com 3 bolas azuis e 2 verdes, retiradas duas sem reposição, a probabilidade de ambas serem azuis é de 30%.", "1) Primeira: 3/5. 2) Sobram 2 azuis em 4: 2/4. 3) 3/5 × 2/4 = 6/20 = <b>30%</b>.", "Com reposição: 9/25 = 36%.", "Usar 3/5 duas vezes.", "Comeu um bombom, há um a menos na caixa.", "Tirou, diminuiu."],
      ["E", "excl", "Dois eventos mutuamente exclusivos, de probabilidades não nulas, são independentes.", "1) Se A ocorreu, B <b>não pode</b>. 2) Logo A muda a chance de B para zero. 3) Isso é dependência. 4) Independente exige P(A e B) = P(A)×P(B), e aqui dá 0.", "Cara 1/2, coroa 1/2: juntas 0, e não 1/4.", "“Separados” parece independentes.", "Só uma cadeira: quem senta impede o outro.", "Um impede o outro: dependem."],
      ["C", "bayes", "Se 80% das empresas são pequenas, com 5% de erro, e 20% são grandes, com 20% de erro, a probabilidade de uma empresa com erro ser grande é de 50%.", "1) Em 1.000: 800 pequenas, 40 com erro. 2) 200 grandes, 40 com erro. 3) Com erro: 80. 4) 40 ÷ 80 = <b>50%</b>.", "Chance geral de erro: 8%.", "Responder 20%.", "Turma pequena e bagunceira dá tantos bilhetes quanto a grande e calma.", "Conte mil."],
      ["E", "uniao", "Em um baralho de 52 cartas, a probabilidade de retirar uma carta de copas ou um rei é de 17/52.", "1) Copas: 13. 2) Reis: 4. 3) Rei de copas contado 2 vezes. 4) 13 + 4 − 1 = <b>16</b>.", "16/52 = 4/13.", "Esquecer a carta comum.", "Quem está nas duas listas é uma pessoa só.", "Tire o repetido."],
      ["C", "um", "Lançadas três moedas honestas, a probabilidade de ao menos uma cara é de 7/8.", "1) Contrário: nenhuma cara. 2) 1/2³ = 1/8. 3) 1 − 1/8 = <b>7/8</b>.", "4 moedas: 15/16.", "Somar 1/2 + 1/2 + 1/2.", "É mais fácil contar quem faltou.", "Ao menos um: tire nenhum."],
      ["E", "bin", "Uma variável binomial com n = 100 e p = 0,5 tem variância igual a 50.", "1) Média: np = 50. 2) Variância: np(1−p) = <b>25</b>. 3) Desvio: 5.", "p = 0,1: média 10, variância 9.", "Troca média por variância.", "O centro não é a largura.", "Variância tem um fator a mais."],
      ["C", "cond", "Sabendo-se que o resultado de um dado foi par, a probabilidade de ter sido 2 é de 1/3.", "1) O total virou {2, 4, 6}. 2) Um favorável. 3) <b>1/3</b>. 4) Sem a informação: 1/6.", "Fórmula: (1/6) ÷ (3/6).", "Manter 6 no total.", "Saber que é homem encurta a lista.", "Informação corta o total."],
      ["C", "norm", "Em distribuição normal com média 100 e desvio padrão 10, se P(Z > 1,96) = 0,025, a probabilidade de X superar 119,6 é de 2,5%.", "1) Z = (119,6 − 100) ÷ 10 = 1,96. 2) A direita vale 2,5%. 3) Pela simetria, à esquerda de 80,4 também 2,5%.", "Entre 80,4 e 119,6: 95%.", "Dividir pela variância, 100.", "Trocar a moeda para comparar.", "Tire a média, divida pelo desvio."]
    ]
  });

  n("AP.modelos", {
    secoes: [["Patrimonialista, burocrático, gerencial e governança",
      t(["", "Patrimonialista", "Burocrático", "Gerencial"], [["Época no Brasil", "Colônia, Império, República Velha", "Anos <b>1930</b> (DASP, <b>1938</b>)", "<b>1995</b> (Bresser-Pereira)"], ["Ideia", "O Estado é extensão do <b>governante</b>", "Regras, mérito, impessoalidade", "<b>Resultados</b>, foco no cidadão"], ["Controle", "Nenhum", "Antes, sobre <b>processos</b>", "Depois, sobre <b>resultados</b>"], ["Problema", "Nepotismo, corrupção, clientelismo", "Lentidão, apego ao papel (<b>disfunções</b>)", "Risco de copiar demais a empresa"]]) + ex("cargo dado ao primo; concurso com prova; hospital com meta de fila.") +
      p("<b>Burocracia</b> de <b>Weber</b>: autoridade <b>racional-legal</b>, hierarquia, formalismo, carreira, separação entre bem público e privado.") + ex("carimbo não é o objetivo: é garantia de que todos são iguais.") +
      dica("“burocracia” na prova é o modelo <b>eficiente</b> de Weber. Lentidão é <b>disfunção</b>.") +
      t(["Autoridade em Weber", "Base", "Exemplo"], [["Tradicional", "Costume", "Rei"], ["Carismática", "Qualidade pessoal", "Líder popular"], ["Racional-legal", "Norma", "Auditor concursado"]]) +
      p("O gerencial <b>não abandona</b> a burocracia: apoia-se nela e mantém concurso, carreira e impessoalidade. A mudança está na <b>forma de controle</b>.") + ex("continua o concurso, mas o gestor tem meta.") +
      p("Os modelos <b>convivem</b>: nenhum sumiu.") + ex("ainda há indicação de parente e fila com carimbo.") +
      t(["Marco", "O que foi"], [["1936 a 1938: <b>DASP</b>", "Concurso, padronização: burocracia"], ["1967: <b>Decreto-Lei 200</b>", "Descentralização, administração indireta: <b>primeiro ensaio gerencial</b>"], ["1979 a 1982: Ministério da Desburocratização", "Hélio Beltrão, foco no usuário"], ["<b>1988</b>: Constituição", "Voltou a enrijecer: visto como <b>retrocesso burocrático</b>"], ["<b>1995</b>: Plano Diretor da Reforma do Aparelho do Estado (PDRAE)", "Gerencial"], ["<b>EC 19/1998</b>", "Eficiência, avaliação de desempenho, contrato de gestão"]]) +
      t(["Setor no PDRAE", "Quem faz", "Propriedade", "Exemplo"], [["<b>Núcleo estratégico</b>", "Estado", "Estatal", "Ministérios, tribunais"], ["<b>Atividades exclusivas</b>", "Agências executivas e reguladoras", "Estatal", "<b>Fiscalização</b>, polícia"], ["<b>Serviços não exclusivos</b>", "Organizações sociais (<b>publicização</b>)", "<b>Pública não estatal</b>", "Hospital, museu"], ["Produção para o <b>mercado</b>", "Empresas (<b>privatização</b>)", "Privada", "Telefonia"]]) +
      t(["Fase do gerencialismo inglês", "Trata a pessoa como", "Foco"], [["<b>Gerencialismo puro</b> (managerialism)", "<b>Contribuinte</b>", "Economia: fazer mais com menos"], ["<b>Consumerism</b>", "<b>Cliente</b>", "Qualidade"], ["<b>Serviço orientado ao público</b> (PSO)", "<b>Cidadão</b>", "Equidade e participação"]]) +
      p("<b>Governança pública</b>: vai além do gerencial. O Estado <b>coordena redes</b> com sociedade e empresas, com transparência e prestação de contas. <b>Governabilidade</b> é apoio político; <b>governança</b>, capacidade de executar.") + ex("governo eleito com maioria tem governabilidade; sem equipe técnica, falta governança.")]],
    pontos: [
      ["patr", "O que marca o patrimonialismo?", "Mistura entre bem público e privado.", "Cargo para o primo."],
      ["buro", "O que marca a burocracia?", "Regras, mérito, impessoalidade e controle prévio de processos.", "Concurso."],
      ["ger", "O que marca o gerencial?", "Controle de resultados e foco no cidadão, apoiado na burocracia.", "Meta de fila."],
      ["disf", "O que é disfunção da burocracia?", "Desvio do modelo: lentidão, apego à regra.", "Exigir papel inútil."],
      ["marco", "Quais os marcos no Brasil?", "DASP em 1938, DL 200 em 1967, PDRAE em 1995, EC 19 em 1998.", "Linha do tempo."],
      ["cf", "Como a teoria vê a Constituição de 1988?", "Retrocesso burocrático, por enrijecer a administração indireta.", "Bresser-Pereira."],
      ["set", "Quais os setores do PDRAE?", "Núcleo estratégico, atividades exclusivas, serviços não exclusivos e mercado.", "Fisco: exclusivo."],
      ["fases", "Contribuinte, cliente e cidadão são de que fases?", "Gerencialismo puro, consumerism e PSO.", "Nessa ordem."],
      ["gov", "Governança e governabilidade?", "Capacidade de executar; apoio político.", "Equipe x maioria."],
      ["weber", "Quais as autoridades de Weber?", "Tradicional, carismática e racional-legal.", "Rei, líder, auditor."]
    ],
    mapa: ["Modelos", [["Patrimonialista", [["Público = privado"], ["Nepotismo"]]], ["Burocrático", [["Weber, 1938"], ["Processo, antes"], ["Mérito"]]], ["Gerencial", [["1995"], ["Resultado, depois"], ["Mantém o concurso"]]], ["Governança", [["Redes"], ["Transparência"]]]]],
    itens: [
      ["E", "ger", "A administração gerencial rompeu com a burocrática, abandonando o concurso e a impessoalidade.", "1) Ela <b>se apoia</b> na burocrática. 2) Mantém mérito, carreira e impessoalidade. 3) Muda o controle: do processo ao <b>resultado</b>.", "Auditor é concursado e tem meta.", "“Reforma” soa como começar do zero.", "Casa reformada mantém o alicerce.", "Gerencial constrói em cima."],
      ["C", "buro", "O modelo burocrático surgiu como reação ao patrimonialismo, com controle rígido dos processos.", "1) Havia corrupção e favor. 2) A resposta foi regra igual para todos. 3) Controle <b>a priori</b>. 4) Parte da desconfiança.", "Concurso no lugar da indicação.", "Achar que nasceu para ser lento.", "Fila com senha acaba com o furo.", "Regra contra favor."],
      ["E", "marco", "O Decreto-Lei 200/1967 implantou o modelo burocrático no Brasil.", "1) O burocrático veio com o <b>DASP</b>. 2) O DL 200 trouxe <b>descentralização</b>. 3) É o primeiro ensaio gerencial.", "Criou espaço para autarquias e empresas.", "É lei antiga, parece burocrática.", "Primeiro ensaio antes do show.", "200 descentraliza."],
      ["E", "set", "No PDRAE, a fiscalização tributária integra o setor de serviços não exclusivos.", "1) Fiscalizar usa <b>poder de Estado</b>. 2) É <b>atividade exclusiva</b>. 3) Não exclusivos: saúde, ensino, cultura, onde também há privados.", "Hospital: organização social. Fisco: nunca.", "É “serviço”, e a palavra engana.", "Só o juiz apita.", "Poder de Estado: exclusivo."],
      ["C", "fases", "No consumerism, o usuário do serviço público é visto como cliente, com foco na qualidade.", "1) Puro: contribuinte, <b>custo</b>. 2) Consumerism: <b>cliente</b>, qualidade. 3) PSO: cidadão, equidade.", "Prazo máximo de atendimento publicado.", "Trocar cliente por cidadão.", "Loja que pergunta se gostou.", "Consumidor é cliente."],
      ["C", "gov", "Um governo com ampla maioria legislativa, mas sem capacidade técnica de execução, tem governabilidade e carece de governança.", "1) Governabilidade: <b>condições políticas</b>. 2) Governança: <b>capacidade</b> de fazer. 3) O caso tem a primeira.", "Aprova lei e não consegue aplicá-la.", "Palavras parecidas.", "Ter permissão para dirigir não é saber dirigir.", "Governança faz."],
      ["E", "patr", "O patrimonialismo foi totalmente superado com a criação do DASP.", "1) Traços <b>persistem</b>. 2) Os modelos convivem. 3) “Totalmente” derruba.", "Súmula Vinculante 13 contra nepotismo só foi necessária por isso, em 2008.", "A data certa ajuda a engolir o advérbio.", "Trocar o piso não tira toda a poeira.", "Nenhum modelo morreu."],
      ["C", "cf", "Segundo parte da doutrina, a Constituição de 1988 representou retrocesso burocrático.", "1) Estendeu regras rígidas à administração indireta. 2) Regime único, estabilidade ampla. 3) Era reação ao clientelismo. 4) Por isso veio a EC 19.", "Autarquia passou a seguir regras do ministério.", "“Constituição Cidadã” parece só avanço.", "Mais cadeados por medo de ladrão.", "1988 apertou, 1998 soltou."]
    ]
  });

  n("DC.lodf", {
    secoes: [["Lei Orgânica do DF: organização e Poderes",
      p("O DF <b>não se divide em municípios</b>. Tem as competências de <b>estado e município</b> e é regido por <b>Lei Orgânica</b>, votada em <b>2 turnos</b>, com intervalo mínimo de <b>10 dias</b>, por <b>2/3</b> da Câmara (Constituição, art. 32).") + ex("cobra IPVA e IPTU.") +
      p("O STF trata a LODF como <b>constituição estadual</b> para o controle de constitucionalidade.") + ex("lei distrital que contraria a LODF: ação direta no TJDFT.") +
      p("<b>Regiões Administrativas (RA)</b>: descentralização, sem autonomia política. Criar ou extinguir: <b>lei</b> aprovada pela <b>maioria absoluta</b>. Administrador indicado pelo governador, com participação popular na forma da lei.") + ex("Ceilândia não tem prefeito nem câmara.") +
      t(["Quem", "O que cuida, embora sirva ao DF"], [["<b>União</b>", "Judiciário, Ministério Público (MPDFT), e <b>organiza e mantém</b> polícia civil, militar, penal e bombeiros"], ["<b>DF</b>", "<b>Defensoria Pública</b> (desde a EC 69/2012)"]]) +
      t(["Órgão", "Regra", "Exemplo"], [["<b>Câmara Legislativa</b>", "<b>24</b> deputados distritais, 4 anos (8 deputados federais × 3)", ""], ["<b>Tribunal de Contas do DF</b>", "<b>7</b> conselheiros: <b>4</b> pela Câmara e <b>3</b> pelo governador", "Auxilia a Câmara no controle externo. Pela EC 139/2026, Tribunais de Contas são <b>permanentes e essenciais</b>; não podem ser extintos"], ["<b>Governador</b>", "4 anos, uma reeleição; posse em <b>6 de janeiro</b> desde o eleito em 2026 (EC 111/2021)", "Posse em 6/1/2027"], ["Substituição", "Vice, <b>presidente da Câmara</b>, presidente do <b>TJDFT</b>", ""]]) +
      p("<b>Processo legislativo</b> (arts. 69 e seguintes):") +
      t(["Tema", "Regra na LODF"], [["Emenda à LODF: quem propõe", "<b>1/3</b> dos deputados, <b>governador</b> ou cidadãos (<b>1%</b> do eleitorado, em ao menos 3 zonas)"], ["Aprovação da emenda", "2 turnos, 10 dias entre eles, <b>2/3</b>; promulga a <b>Mesa</b>, sem sanção"], ["Lei complementar", "<b>Maioria absoluta</b>"], ["Urgência pedida pelo governador", "<b>45 dias</b>"], ["Sanção ou veto", "<b>15 dias úteis</b>; silêncio é sanção"], ["Derrubar veto", "<b>Maioria absoluta</b>, em 30 dias"]]) + ex("projeto recebido em 1º/3 e sem resposta em 15 dias úteis: sancionado tacitamente.") +
      dica("a LODF exige <b>2/3</b> para emenda; a Constituição federal, <b>3/5</b>. Não troque.") +
      p("<b>Só o governador</b> propõe leis sobre cargos e salários do Executivo, servidores, criação de órgãos, <b>plano diretor</b> e uso do solo, <b>orçamento</b>. Emenda de deputado não pode <b>aumentar a despesa</b> nesses projetos, salvo no orçamento, com condições.") + ex("deputado cria gratificação para auditor: vício de iniciativa, que a sanção não cura.") +
      p("A LODF <b>pode</b> ser emendada, mas não durante intervenção federal, estado de defesa ou de sítio.") + ex("há leis distritais declaradas inconstitucionais por copiarem mal a Constituição.") +
      p("<b>Símbolos e valores</b>: Brasília é a capital federal e sede do governo do DF. São valores fundamentais a autonomia, a cidadania, a dignidade, o trabalho e a livre iniciativa, e o pluralismo.")]],
    pontos: [
      ["nat", "Como é regido o DF?", "Por Lei Orgânica, com 2 turnos, 10 dias e 2/3. Não se divide em municípios.", "Estado e município juntos."],
      ["ra", "O que são as Regiões Administrativas?", "Descentralização sem autonomia política, criadas por lei de maioria absoluta.", "Ceilândia não tem prefeito."],
      ["uni", "O que a União mantém no DF?", "Judiciário, Ministério Público, polícias e bombeiros.", "Defensoria é do DF."],
      ["cldf", "Quantos deputados distritais há?", "24, por 4 anos.", "8 × 3."],
      ["tcdf", "Como se compõe o Tribunal de Contas?", "7 conselheiros: 4 da Câmara, 3 do governador.", "Controle externo."],
      ["em", "Quem propõe emenda à LODF?", "1/3 dos deputados, governador ou 1% do eleitorado.", "Aprova com 2/3."],
      ["veto", "Qual o prazo do veto e o quórum para derrubá-lo?", "15 dias úteis; maioria absoluta.", "Silêncio: sanção."],
      ["ini", "Quem propõe lei sobre servidores?", "O governador, no Executivo.", "Sanção não cura o vício."],
      ["subs", "Quem substitui o governador?", "Vice, presidente da Câmara, presidente do TJDFT.", "Nessa ordem."]
    ],
    mapa: ["LODF", [["DF", [["Sem municípios"], ["Estado + município"], ["RA sem autonomia"]]], ["Poderes", [["24 distritais"], ["Judiciário é da União"], ["TCDF: 4 + 3"]]], ["Leis", [["Emenda: 2/3"], ["Complementar: absoluta"], ["Veto: 15 dias úteis"]]], ["Iniciativa", [["Servidor: governador"], ["Popular: 1%"]]]]],
    itens: [
      ["E", "em", "A emenda à Lei Orgânica do DF exige aprovação de três quintos dos deputados distritais, em dois turnos.", "1) Três quintos é da <b>Constituição federal</b>. 2) LODF: <b>2/3</b>. 3) Em 24: 16 votos. 4) Dois turnos está certo, com 10 dias.", "3/5 de 24 seriam 15; precisa de 16.", "Simetria com a federal parece óbvia.", "Cada clube com seu estatuto.", "DF: dois terços."],
      ["E", "uni", "Compete ao DF organizar e manter a sua Defensoria Pública e o seu Ministério Público.", "1) Defensoria: <b>DF</b>, desde a EC 69/2012. 2) Ministério Público: <b>União</b> (MPDFT). 3) Metade errada, tudo errado.", "Promotor do DF é do Ministério Público da União.", "Junta as duas instituições.", "Um paga a luz, outro o aluguel.", "Defensoria é nossa; promotor é da União."],
      ["C", "ra", "A criação de Região Administrativa depende de lei aprovada pela maioria absoluta dos deputados distritais.", "1) LODF, art. 13. 2) 13 de 24. 3) Não vira município: a Constituição proíbe.", "Nova RA com nome e limites em lei.", "Achar que decreto basta.", "Dividir o condomínio em blocos.", "RA: 13 votos."],
      ["C", "ini", "É inconstitucional lei distrital de iniciativa parlamentar que crie gratificação para servidores do Executivo, mesmo que sancionada.", "1) Iniciativa <b>privativa</b> do governador. 2) O defeito nasce na proposta. 3) A sanção <b>não</b> corrige. 4) O STF entende assim há anos.", "Deputado propõe, governador sanciona: cai.", "Se o governador concordou, parece resolvido.", "Aplaudir não muda quem fez o gol.", "Nasceu torto, morre torto."],
      ["E", "veto", "Se o governador não se manifestar em quinze dias úteis, o projeto é considerado vetado.", "1) Silêncio é <b>sanção</b>. 2) Veto precisa ser expresso e motivado. 3) Derruba-se por maioria absoluta.", "Recebeu e engavetou: virou lei.", "Silêncio costuma ser não.", "Quem cala consente.", "Calou, sancionou."],
      ["C", "tcdf", "O Tribunal de Contas do DF é integrado por sete conselheiros, quatro deles escolhidos pela Câmara Legislativa.", "1) Total 7, como nos estados. 2) Súmula 653 do STF: 4 do Legislativo, 3 do Executivo. 3) Dos 3, um é livre; os outros, auditor e membro do Ministério Público de Contas.", "4 + 3.", "Usar 9, do TCU.", "Banca com maioria do Legislativo.", "4 da Casa, 3 do governador."],
      ["E", "nat", "O DF pode dividir-se em municípios mediante plebiscito e lei federal.", "1) Art. 32: <b>vedada</b> a divisão. 2) Nenhuma lei muda. 3) Usa-se RA.", "Taguatinga é RA III.", "A regra vale para estados.", "Apartamento único não vira prédio.", "DF não divide."]
    ]
  });

  n("PT.coes", {
    secoes: [["Coesão e coerência",
      p("<b>Coesão</b>: ligação entre as partes, visível nas palavras. <b>Coerência</b>: sentido, lógica das ideias.") + ex("“Choveu, <b>por isso</b> levei casaco”: coeso e coerente. “Choveu, por isso reguei as plantas”: coeso, incoerente.") +
      t(["Mecanismo", "Como funciona", "Exemplo"], [["<b>Anáfora</b>", "Retoma o que veio <b>antes</b>", "O auditor chegou. <b>Ele</b> sorriu"], ["<b>Catáfora</b>", "Anuncia o que vem <b>depois</b>", "Quero <b>isto</b>: férias"], ["<b>Dêixis</b> (exófora)", "Aponta para <b>fora</b> do texto", "<b>Eu</b>, <b>aqui</b>, <b>hoje</b>"], ["<b>Elipse</b>", "Omite", "Ana saiu e [ela] voltou"], ["<b>Substituição lexical</b>", "Sinônimo, geral no lugar do específico", "O gato fugiu. O <b>animal</b>..."], ["<b>Repetição</b>", "Mesma palavra, pode ser intencional", ""], ["<b>Sequencial</b>", "Conectores", "porém, logo, embora"]]) +
      p("<b>Este, esse, aquele</b>: este aponta para o que <b>vem</b>; esse retoma o que <b>já veio</b>. Com dois citados: <b>este</b> é o último, <b>aquele</b> o primeiro.") + ex("Ana e Bia passaram: <b>esta</b> (Bia) em 1º, <b>aquela</b> (Ana) em 2º.") +
      t(["Relativo", "Uso", "Exemplo"], [["que", "Geral", "O livro que li"], ["<b>cujo</b>", "Posse, entre dois nomes, <b>sem artigo depois</b>", "O autor cujo livro li"], ["<b>onde</b>", "Só <b>lugar</b>", "A sala onde estudo"], ["o qual", "Desfaz dúvida", "A mãe do réu, a qual saiu"], ["quem", "Pessoa, com preposição", "A quem me refiro"]]) +
      dica("“o autor cujo <b>o</b> livro” está errado. E “a época <b>onde</b>” também: use “em que”.") +
      t(["Relação", "Conectores", "Troca segura"], [["Oposição", "mas, porém, contudo, todavia, entretanto", "Entre si"], ["<b>Concessão</b>", "embora, ainda que, conquanto, posto que", "Pedem <b>subjuntivo</b>"], ["Causa", "porque, já que, visto que, uma vez que", "Entre si"], ["Conclusão", "logo, portanto, <b>pois</b> (depois do verbo)", ""], ["Explicação", "porque, <b>pois</b> (antes do verbo)", ""], ["Condição", "se, caso, desde que", "“Se” para “caso” muda o verbo: se for, caso seja"], ["Finalidade", "para que, a fim de que", ""], ["Proporção", "à medida que", "Não é “na medida em que” (causa)"]]) +
      p("<b>Embora x mas</b>: dizem oposição, mas mudam a frase.") + ex("“Estudou, mas falhou” = “Embora <b>tenha estudado</b>, falhou”.") +
      p("<b>Referente ambíguo</b> quebra a coesão.") + ex("“João disse a Pedro que <b>seu</b> carro quebrou”: de quem? Melhor: o carro <b>deste</b>.") +
      p("<b>Fatores de coerência</b>: não se contradizer, avançar (progressão), relacionar, combinar com o mundo do texto.") + ex("fábula com bicho que fala é coerente no seu mundo.") +
      p("<b>Na questão Cebraspe</b> de referência: troque o pronome pelo termo e leia. Confira gênero, número e <b>sentido</b>. O termo mais próximo nem sempre é o certo.") + ex("“As leis dos estados que <b>as</b> aprovaram”: “as” = leis.")]],
    pontos: [
      ["dif", "Coesão e coerência?", "Coesão liga palavras; coerência dá lógica.", "Conector certo com ideia absurda."],
      ["ana", "Anáfora e catáfora?", "Retoma antes; anuncia depois.", "Ele x isto:"],
      ["dei", "O que é dêixis?", "Referência à situação, fora do texto.", "Eu, aqui, hoje."],
      ["este", "Este e aquele com dois citados?", "Este: o último. Aquele: o primeiro.", "Ana e Bia."],
      ["cujo", "Como usar cujo?", "Posse, concorda com o que vem depois, sem artigo.", "Autor cujas obras li."],
      ["onde", "Quando usar onde?", "Só para lugar.", "Época em que."],
      ["conc", "O que muda ao trocar mas por embora?", "A posição e o verbo, que vai ao subjuntivo.", "Embora tenha estudado."],
      ["pois", "Pois explica ou conclui?", "Antes do verbo: explica. Depois: conclui.", "Venceu; está, pois, feliz."],
      ["med", "À medida que e na medida em que?", "Proporção; causa.", "À medida que estudo, melhoro."],
      ["ref", "Como achar o referente?", "Troque e leia: gênero, número e sentido.", "“As” = leis."]
    ],
    mapa: ["Coesão e coerência", [["Referência", [["Anáfora: antes"], ["Catáfora: depois"], ["Dêixis: fora"]]], ["Pronomes", [["Cujo: sem artigo"], ["Onde: lugar"], ["Este: último"]]], ["Conectores", [["Mas: indicativo"], ["Embora: subjuntivo"], ["Pois: duas funções"]]], ["Coerência", [["Lógica"], ["Sem contradição"]]]]],
    itens: [
      ["E", "ana", "Em “O desejo do candidato era este: a aprovação”, o pronome “este” é anafórico.", "1) O que é “este”? A aprovação. 2) Ela vem <b>depois</b>. 3) É <b>catáfora</b>.", "“Aprovação: esse era o desejo”: anáfora.", "Anáfora é o nome mais famoso.", "Trailer antes do filme.", "Antes: ana. Depois: cata."],
      ["C", "conc", "“O fiscal estudou muito, mas errou a questão” pode ser reescrito, sem prejuízo do sentido, como “Embora tenha estudado muito, o fiscal errou a questão”.", "1) Oposição mantida. 2) Verbo no <b>subjuntivo</b>: tenha. 3) “Embora” ficou na ideia que <b>não impediu</b>. 4) Certo.", "Errado seria “Embora estudou”.", "Colocar embora na outra parte: “Estudou, embora errasse”.", "Mesma cena, outra câmera.", "Embora pede “tenha”."],
      ["E", "cujo", "Está correta a frase “Conheci o professor cujo o livro foi premiado”.", "1) “Cujo” já faz o papel do artigo. 2) Depois dele, direto o nome. 3) Certo: <b>cujo livro</b>. 4) Concorda com livro, não com professor.", "Professora cujos livros.", "A fala comum aceita.", "Não use dois chapéus.", "Cujo não quer o."],
      ["E", "onde", "Em “Vivemos uma época onde tudo muda”, o pronome “onde” foi empregado conforme a norma-padrão.", "1) Época é <b>tempo</b>. 2) “Onde” é de lugar. 3) Use “em que” ou “na qual”.", "A cidade onde nasci: certo.", "Muito comum em jornais.", "GPS só acha lugar.", "Tempo: em que."],
      ["C", "este", "Em “Ouro e prata subiram; esta, 5%, aquele, 8%”, a prata subiu 5%.", "1) “Esta”: o termo mais <b>próximo</b>, prata. 2) “Aquele”: mais distante, ouro. 3) O gênero confirma.", "Ouro 8%.", "Seguir a ordem da frase.", "Este perto, aquele longe.", "Esta: a última."],
      ["E", "med", "“À medida que” e “na medida em que” são equivalentes e intercambiáveis.", "1) À medida que: <b>proporção</b>. 2) Na medida em que: <b>causa</b>. 3) Trocar muda o sentido.", "À medida que chove, o rio sobe. Na medida em que não pagou, foi inscrito.", "Diferem por poucas letras.", "Termômetro x motivo.", "À medida: junto e aos poucos."],
      ["C", "dif", "Um texto pode ter conectores corretos e ser incoerente.", "1) Coesão olha a <b>ligação</b>. 2) Coerência, a <b>lógica</b>. 3) Uma não garante a outra.", "“Está calor, portanto vou de casaco.”", "Achar que andam sempre juntas.", "Ponte firme para lugar nenhum.", "Ligado não é lógico."],
      ["C", "pois", "Em “O prazo acabou; o recurso é, pois, intempestivo”, o vocábulo “pois” expressa conclusão.", "1) Está <b>depois do verbo</b>, entre vírgulas. 2) Equivale a <b>portanto</b>. 3) Antes do verbo seria explicação.", "“Corra, pois o prazo acabou”: explicação.", "Pois lembra sempre porque.", "A posição muda o papel.", "Depois do verbo: portanto."]
    ]
  });

  n("ECO.contas", {
    secoes: [["Contas nacionais",
      p("<b>PIB</b>: valor dos <b>bens e serviços finais</b> produzidos <b>dentro</b> do país em um período.") + ex("não soma trigo, farinha e pão: só o pão. Carro usado não entra; a comissão do vendedor entra.") +
      t(["Ótica", "Conta", "Exemplo"], [["<b>Produção</b>", "Soma dos valores adicionados + impostos − subsídios sobre produtos", "Trigo 10 + moinho 15 + padeiro 25 = 50"], ["<b>Despesa</b>", "<b>C + I + G + X − M</b>", "60 + 20 + 18 + 12 − 10 = 100"], ["<b>Renda</b>", "Salários + lucros, juros e aluguéis (excedente) + impostos − subsídios", ""]]) +
      dica("as três dão o <b>mesmo</b> número. Importação é subtraída porque já está dentro de C, I e G.") +
      p("<b>I</b> (formação bruta de capital) = máquinas, obras e <b>variação de estoques</b>. Comprar ações <b>não</b> é investimento aqui. Aposentadoria e Bolsa Família <b>não</b> entram em G: são transferências.") + ex("fábrica fez 100 e vendeu 90: os 10 entram como investimento.") +
      t(["De", "Para", "Faça"], [["<b>Interno</b>", "<b>Nacional</b>", "− renda líquida enviada ao exterior (+ recebida)"], ["<b>Bruto</b>", "<b>Líquido</b>", "− depreciação"], ["<b>Preço de mercado</b>", "<b>Custo de fatores</b>", "− impostos indiretos + subsídios"]]) + ex("PIB 1.000; envia 50 e recebe 20: PNB = 970. Depreciação 70: produto nacional líquido = 900. Impostos 120, subsídios 20: a custo de fatores = <b>800</b>, a renda nacional.") +
      p("No Brasil, manda-se mais renda do que se recebe: <b>PIB maior que PNB</b>.") + ex("lucro de montadora estrangeira.") +
      p("<b>Renda nacional disponível</b> = renda nacional + transferências do exterior.") + ex("dinheiro que o emigrante manda à família.") +
      t(["Medida", "Fórmula", "Exemplo"], [["PIB <b>nominal</b>", "Preços do ano", "10 × R$ 12 = 120"], ["PIB <b>real</b>", "Preços do ano-<b>base</b>", "10 × R$ 10 = 100"], ["<b>Deflator</b>", "Nominal ÷ real × 100", "120: preços 20% acima"]]) + p("<b>Crescimento real</b> ≈ nominal − inflação; exato: (1 + nominal) ÷ (1 + inflação) − 1.") + ex("nominal 10%, deflator 4%: 1,10 ÷ 1,04 = 5,77%.") +
      p("<b>Poupança = investimento</b>. Investimento = poupança <b>privada + pública + externa</b>. A externa é o <b>déficit em transações correntes</b>.") + ex("investe 20, poupa 17 internamente: 3 vêm de fora.") +
      p("<b>Absorção interna</b> = C + I + G.") + ex("produz 100, absorve 98: exporta 2 líquido.") +
      p("O PIB <b>não</b> mede bem-estar, distribuição, trabalho doméstico nem dano ambiental. Inclui estimativa do aluguel de casa própria.") + ex("consertar estrago de enchente aumenta o PIB.") +
      p("<b>Paridade do poder de compra</b> compara países corrigindo o custo de vida. <b>PIB per capita</b>: PIB ÷ população.")]],
    pontos: [
      ["pib", "O que entra no PIB?", "Bens e serviços finais produzidos no país no período.", "Pão, não a farinha."],
      ["desp", "Qual a fórmula pela despesa?", "C + I + G + X − M.", "60 + 20 + 18 + 12 − 10."],
      ["est", "Estoque não vendido entra?", "Sim, como investimento.", "Fez 100, vendeu 90."],
      ["trans", "Aposentadoria entra em G?", "Não: é transferência, sem produção em troca.", "Igual ao Bolsa Família."],
      ["pnb", "Como ir de PIB a PNB?", "Subtrai a renda líquida enviada ao exterior.", "1.000 − 30 = 970."],
      ["liq", "Como ir de bruto a líquido?", "Subtrai a depreciação.", "970 − 70."],
      ["cf", "Como ir de preço de mercado a custo de fatores?", "− impostos indiretos + subsídios.", "900 − 120 + 20."],
      ["defl", "O que é o deflator?", "PIB nominal ÷ real × 100.", "120 ÷ 100."],
      ["poup", "O que é poupança externa?", "Déficit em transações correntes.", "Falta 3, vem de fora."],
      ["lim", "O PIB mede bem-estar?", "Não.", "Enchente e conserto."]
    ],
    mapa: ["Contas nacionais", [["PIB", [["Final"], ["No país"], ["Novo"]]], ["Três óticas", [["Produção"], ["C + I + G + X − M"], ["Renda"]]], ["Converter", [["Nacional: − enviada"], ["Líquido: − depreciação"], ["Fatores: − impostos"]]], ["Preços", [["Nominal: do ano"], ["Real: da base"], ["Deflator"]]]]],
    itens: [
      ["C", "cf", "Com PIB a preços de mercado de 1.000, renda líquida enviada ao exterior de 30, depreciação de 70, impostos indiretos de 120 e subsídios de 20, a renda nacional é de 800.", "1) 1.000 − 30 = 970. 2) −70 = 900. 3) −120 + 20 = <b>800</b>. 4) É o produto nacional líquido a custo de fatores.", "Sem a renda externa: 830 (interno).", "Trocar o sinal do subsídio.", "Descer três degraus.", "Exterior, desgaste, imposto."],
      ["E", "trans", "Aposentadorias pagas pelo governo compõem os gastos do governo no cálculo do PIB pela despesa.", "1) G é compra de <b>bens e serviços</b>. 2) Aposentadoria não tem produção em troca. 3) É transferência. 4) Entra em C quando a pessoa gasta.", "Salário do professor: G. Aposentadoria dele: não.", "Sai do orçamento, parece G.", "Mesada não cria produto.", "Sem produção, sem PIB."],
      ["E", "pib", "A venda de um apartamento usado por R$ 300 mil eleva o PIB em R$ 300 mil.", "1) Foi produzido em outro ano. 2) Só troca de dono. 3) Entra a <b>comissão</b> do corretor. 4) E os serviços do cartório.", "Comissão de 15 mil: +15 mil.", "Muito dinheiro circulou.", "Trocar figurinha não imprime figurinha.", "Usado não conta."],
      ["C", "est", "O aumento de estoques de produtos não vendidos é contabilizado como investimento.", "1) Foi <b>produzido</b> no ano. 2) Precisa entrar. 3) Vai em variação de estoques. 4) No ano da venda, estoque cai e consumo sobe: soma zero.", "100 feitos, 90 vendidos: C 90 + I 10.", "Pensar que só o vendido conta.", "O bolo assado conta mesmo sem comer.", "Fez, contou."],
      ["E", "pnb", "País que envia ao exterior mais renda do que recebe tem PNB maior que o PIB.", "1) PNB = PIB − renda líquida <b>enviada</b>. 2) Envia mais: tira. 3) PNB <b>menor</b>. 4) É o caso do Brasil.", "1.000 − 30 = 970.", "Inverte o sinal.", "Trabalhou aqui, o lucro foi para fora.", "Mandou, diminuiu."],
      ["C", "defl", "PIB nominal de 120 e PIB real de 100 indicam deflator de 120, isto é, preços 20% acima do ano-base.", "1) 120 ÷ 100 × 100 = <b>120</b>. 2) Ano-base vale 100. 3) A alta é de 20%. 4) O deflator mede todos os bens do PIB; o IPCA, a cesta da família.", "Nominal 150, real 125: também 120.", "Dizer que a alta é 120%.", "Tirar o fermento do bolo.", "Nominal sobre real."],
      ["E", "desp", "As importações são subtraídas do PIB porque reduzem a produção nacional.", "1) Elas já foram somadas em C, I e G. 2) Tira-se para não contar produto <b>de fora</b>. 3) É ajuste, não perda. 4) O efeito líquido é zero.", "Comprou celular importado de 2: C +2, M −2.", "O sinal de menos sugere queda.", "Tirar da conta o prato do vizinho.", "Entrou em C, sai em M."],
      ["C", "poup", "Se o investimento é de 20 e a poupança interna é de 17, a poupança externa é de 3 e corresponde a déficit em transações correntes.", "1) Investimento = poupança total. 2) 20 − 17 = <b>3</b>. 3) O resto do mundo financia. 4) Isso é déficit externo.", "Superávit: o país empresta.", "Achar que poupança externa é reserva do país.", "Obra maior que a economia: empréstimo do vizinho.", "Faltou aqui, veio de lá."]
    ]
  });
})();
