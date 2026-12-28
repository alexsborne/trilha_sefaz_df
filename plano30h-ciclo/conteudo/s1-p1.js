/* Semana 1 (23 a 29/12/2026), disciplinas da P1. Formato descrito em s1-p2.js. */
(function () {
  var C = (window.SEFAZ.C = window.SEFAZ.C || {});
  function ex(t) { return "<div class='ex'><b>Exemplo:</b> " + t + "</div>"; }
  function dica(t) { return "<div class='dica'><b>Pegadinha:</b> " + t + "</div>"; }

  C["PT.interp"] = {
    secoes: [
      ["Compreender, interpretar e inferir",
        "<p><b>Compreensão</b> é localizar o que o texto diz. Comandos: “segundo o texto”, “o autor afirma”.</p><p><b>Interpretação</b> é concluir o que o texto permite. Comandos: “infere-se”, “depreende-se”.</p>" +
        ex("texto: “Depois da ciclovia, a farmácia da esquina passou a fechar mais tarde.” Compreensão: a farmácia fecha mais tarde do que antes. Inferência válida: a mudança ocorreu após a ciclovia. Extrapolação: a ciclovia aumentou as vendas.") +
        "<p><b>Pressuposto</b> é a informação implícita marcada por uma palavra. <b>Subentendido</b> depende do contexto.</p>" + ex("“Ana parou de fumar” pressupõe que ela fumava, por causa do verbo parar. “Está frio aqui”, dito perto da janela aberta, pode subentender um pedido para fechá-la.") +
        "<table><tr><th>Erro típico do item</th><th>Exemplo para “Alguns auditores trabalham em casa”</th></tr><tr><td>Extrapolar</td><td>“O trabalho em casa aumenta a produtividade.”</td></tr><tr><td>Generalizar</td><td>“Os auditores trabalham em casa.”</td></tr><tr><td>Contradizer</td><td>“Nenhum auditor trabalha em casa.”</td></tr><tr><td>Trocar causa por sequência</td><td>“Trabalham em casa porque são auditores.”</td></tr></table>"],
      ["Coesão e sentido dos conectores",
        "<p><b>Referenciação</b> é retomar ou antecipar um termo. Anáfora retoma e catáfora antecipa.</p>" + ex("“O fiscal chegou cedo. <u>Ele</u> trouxe a nota.” (anáfora). “Só peço <u>isto</u>: silêncio.” (catáfora).") +
        "<table><tr><th>Relação</th><th>Conectores</th><th>Exemplo</th></tr><tr><td>Oposição</td><td>mas, porém, contudo</td><td>Estudou, mas errou.</td></tr><tr><td>Concessão</td><td>embora, ainda que, conquanto</td><td>Embora tenha estudado, errou.</td></tr><tr><td>Causa</td><td>porque, visto que, porquanto</td><td>Errou porque leu depressa.</td></tr><tr><td>Conclusão</td><td>logo, portanto, pois (depois do verbo)</td><td>Leu bem; acertou, pois.</td></tr><tr><td>Condição</td><td>se, caso, desde que</td><td>Caso leia bem, acertará.</td></tr></table>" +
        dica("conquanto é concessivo (= embora) e porquanto é causal (= porque). A banca troca um pelo outro.")],
      ["Método de prova e substituição de palavras",
        "<p>Leia o item, ache o trecho, compare palavra por palavra e só então julgue. Palavras como sempre, somente, todos e exclusivamente pedem prova no texto.</p>" + ex("texto: “em geral, a medida reduz filas”. Item: “a medida sempre reduz filas”. Errado, pois “em geral” admite exceção.") +
        "<p>Em itens de <b>substituição</b>, confira duas coisas separadas: a correção gramatical e a manutenção do sentido.</p>" + ex("trocar “há dez anos” por “fazem dez anos” erra a gramática, porque fazer indicando tempo fica no singular. Trocar “alguns” por “muitos” mantém a gramática e muda o sentido.") +
        "<p><b>Sinonímia</b> depende do contexto.</p>" + ex("em “a lei contempla dois casos”, contemplar significa prever. Trocar por observar mudaria o sentido.")]
    ],
    pontos: [
      ["inferir", "O que torna uma inferência válida?", "Ela decorre do texto, sem informação de fora.", "“Voltou a estudar” permite inferir que já estudou antes."],
      ["extrap", "O que é extrapolação?", "Afirmar algo plausível que o texto não autoriza.", "O texto diz que a farmácia fecha mais tarde. O item diz que ela lucra mais."],
      ["press", "Como reconhecer um pressuposto?", "Há uma palavra que o marca, como parar, continuar, ainda ou também.", "“Ele também passou” pressupõe que outra pessoa passou."],
      ["general", "Como a banca generaliza?", "Troca alguns por todos, ou em geral por sempre.", "“Alguns auditores” vira “os auditores”."],
      ["conq", "Conquanto e porquanto têm o mesmo sentido?", "Não. Conquanto é concessivo e porquanto é causal.", "Conquanto cansado, estudou. Descansou, porquanto estava cansado."],
      ["pois", "Quando pois é conclusivo?", "Depois do verbo e entre vírgulas. Antes do verbo é explicativo ou causal.", "“Leu bem; acertou, pois.” / “Acertou, pois leu bem.”"],
      ["anaf", "Qual a diferença entre anáfora e catáfora?", "Anáfora retoma e catáfora antecipa.", "“Comprei o livro e o li” (retoma). “Quero isto: paz” (antecipa)."],
      ["subst", "O que checar em itens de substituição?", "Correção gramatical e sentido, um de cada vez.", "“Alguns” por “muitos”: correto na gramática, sentido alterado."]
    ],
    mapa: ["Interpretação de textos", [
      ["Níveis", [["Compreender: está escrito"], ["Inferir: decorre do texto"], ["Pressuposto: marcado por palavra"], ["Subentendido: contexto"]]],
      ["Erros do item", [["Extrapolar"], ["Generalizar"], ["Contradizer"], ["Trocar sequência por causa"]]],
      ["Coesão", [["Anáfora retoma"], ["Catáfora antecipa"]]],
      ["Conectores", [["Oposição: mas, porém"], ["Concessão: embora, conquanto"], ["Causa: porque, porquanto"], ["Conclusão: logo, portanto"], ["Condição: se, caso"]]],
      ["Método", [["Ler o item"], ["Achar o trecho"], ["Desconfiar de sempre e somente"], ["Separar gramática de sentido"]]]
    ]]
  };

  C["ECO.merc"] = {
    secoes: [["Estruturas de mercado",
      "<table><tr><th>Estrutura</th><th>Empresas</th><th>Produto</th><th>Poder de preço</th><th>Exemplo</th></tr><tr><td>Concorrência perfeita</td><td>Muitas</td><td>Homogêneo</td><td>Nenhum</td><td>Produtores de soja.</td></tr><tr><td>Concorrência monopolística</td><td>Muitas</td><td>Diferenciado</td><td>Pequeno</td><td>Restaurantes de um bairro.</td></tr><tr><td>Oligopólio</td><td>Poucas</td><td>Homogêneo ou não</td><td>Alto, com interdependência</td><td>Companhias aéreas.</td></tr><tr><td>Monopólio</td><td>Uma</td><td>Sem substituto próximo</td><td>Máximo</td><td>Distribuição de água na cidade.</td></tr></table>" +
      "<p><b>Maximização do lucro:</b> toda empresa produz até receita marginal = custo marginal. Na concorrência perfeita, a receita marginal é o próprio preço.</p>" +
      ex("demanda P = 100 − Q e custo marginal de 20, sem custo fixo. Na concorrência, P = 20 e Q = 80. No monopólio, a receita marginal é 100 − 2Q = 20, então Q = 40, P = 60 e lucro = 1.600. O peso morto é (60 − 20) × (80 − 40) ÷ 2 = 800.") +
      "<p><b>Longo prazo:</b> com entrada livre, o lucro econômico tende a zero na concorrência perfeita e na monopolística.</p>" + ex("uma hamburgueria com lucro alto atrai rivais até o ganho extra sumir. O lucro contábil ainda pode ser positivo.") +
      "<p><b>Monopólio natural</b> ocorre quando uma só empresa atende o mercado a custo menor do que duas ou mais.</p>" + ex("duas redes de esgoto na mesma rua dobrariam o custo.") +
      "<p><b>Discriminação de preços</b> é cobrar valores diferentes pelo mesmo produto sem que o custo explique.</p>" + ex("1º grau: preço máximo de cada cliente, como em leilão. 2º grau: por quantidade, como leve 3 e pague 2. 3º grau: por grupo, como a meia-entrada.") +
      "<table><tr><th>Modelo de oligopólio</th><th>Decisão</th><th>Exemplo</th></tr><tr><td>Cournot</td><td>Quantidade, ao mesmo tempo</td><td>Nos dados acima, cada uma produz 26,7 e o preço fica em 46,7.</td></tr><tr><td>Stackelberg</td><td>Quantidade, com líder e seguidora</td><td>A líder escolhe 40 e a seguidora, 20.</td></tr><tr><td>Bertrand</td><td>Preço, com produto igual</td><td>Preço cai a 20, igual ao custo marginal.</td></tr><tr><td>Cartel</td><td>Atuam como monopolista</td><td>Somam 40 unidades a preço 60.</td></tr></table>" +
      dica("o monopolista não tem curva de oferta e sempre opera na parte elástica da demanda.")]],
    pontos: [
      ["regra", "Qual a condição de lucro máximo?", "Receita marginal igual ao custo marginal, em qualquer estrutura.", "Monopólio com P = 100 − Q e custo marginal 20: Q = 40."],
      ["perf", "Quem fixa o preço na concorrência perfeita?", "O mercado. A empresa é tomadora de preço.", "O produtor de soja vende pela cotação do dia."],
      ["monopist", "O que diferencia a concorrência monopolística?", "Muitas empresas com produto diferenciado e entrada livre.", "Restaurantes de um bairro, cada um com seu cardápio."],
      ["lp", "Qual o lucro econômico de longo prazo com entrada livre?", "Zero, na concorrência perfeita e na monopolística.", "Rivais abrem até o lucro extra da hamburgueria sumir."],
      ["morto", "O que é o peso morto do monopólio?", "Bem-estar perdido porque se produz menos do que na concorrência.", "(60 − 20) × (80 − 40) ÷ 2 = 800."],
      ["natural", "O que gera o monopólio natural?", "Economias de escala em toda a faixa relevante de produção.", "Uma única rede de água por cidade."],
      ["disc", "Meia-entrada é discriminação de qual grau?", "Terceiro, porque separa grupos de consumidores.", "Leve 3 e pague 2 é de segundo grau."],
      ["bert", "Qual o resultado de Bertrand com produto igual?", "Preço igual ao custo marginal, como na concorrência perfeita.", "Dois postos idênticos baixam o preço até o custo."],
      ["cour", "Quem produz mais: Cournot ou cartel?", "Cournot. O cartel age como monopolista e restringe a produção.", "Cournot: 53,3 no total. Cartel: 40."]
    ],
    mapa: ["Estruturas de mercado", [
      ["Concorrência perfeita", [["Produto homogêneo"], ["Preço = custo marginal"], ["Lucro econômico zero no longo prazo"]]],
      ["Concorrência monopolística", [["Produto diferenciado"], ["Entrada livre"], ["Lucro zero no longo prazo"]]],
      ["Oligopólio", [["Cournot: quantidade"], ["Stackelberg: líder"], ["Bertrand: preço"], ["Cartel: age como monopólio"]]],
      ["Monopólio", [["Receita marginal = custo marginal"], ["Peso morto"], ["Natural: escala"], ["Discriminação", [["1º: cada cliente"], ["2º: quantidade"], ["3º: grupo"]]]]]
    ]]
  };

  C["CPU.rec"] = {
    secoes: [["Receita pública: conceitos, classificação e etapas",
      "<p><b>Receita orçamentária</b> pertence ao ente e financia despesas. <b>Ingresso extraorçamentário</b> é valor de terceiros, que será devolvido.</p>" + ex("IPVA é orçamentária. A caução de uma empresa em licitação é extraorçamentária.") +
      "<table><tr><th>Corrente</th><th>Exemplo</th></tr><tr><td>Impostos, taxas e contribuições de melhoria</td><td>ICMS</td></tr><tr><td>Contribuições</td><td>Contribuição de iluminação pública</td></tr><tr><td>Patrimonial</td><td>Aluguel de imóvel público, juros de aplicação</td></tr><tr><td>Agropecuária, industrial e de serviços</td><td>Venda de mudas, de impressos e serviço de transporte</td></tr><tr><td>Transferências correntes</td><td>Fundo de Participação dos Estados</td></tr><tr><td>Outras correntes</td><td>Multas administrativas e indenizações</td></tr></table>" +
      "<table><tr><th>De capital</th><th>Exemplo</th></tr><tr><td>Operações de crédito</td><td>Empréstimo para construir o metrô</td></tr><tr><td>Alienação de bens</td><td>Venda de terreno público</td></tr><tr><td>Amortização de empréstimos</td><td>Ente recebe de volta o principal que emprestou</td></tr><tr><td>Transferências de capital</td><td>Convênio para construir hospital</td></tr><tr><td>Outras de capital</td><td>Integralização de capital social</td></tr></table>" +
      dica("o principal devolvido é receita de capital, mas os juros são receita corrente. O superávit do orçamento corrente é receita de capital, porém não é item da receita orçamentária, para não contar duas vezes.") +
      "<p><b>Receita efetiva</b> aumenta o patrimônio líquido. <b>Não efetiva</b> só troca elementos.</p>" + ex("imposto recebido é efetiva. Empréstimo tomado é não efetiva, porque entra caixa e nasce dívida.") +
      "<p><b>Etapas:</b> previsão, lançamento, arrecadação e recolhimento.</p>" + ex("a LOA estima o IPVA (previsão), o fisco calcula o valor de cada carro (lançamento), o dono paga ao banco (arrecadação) e o banco repassa à conta única (recolhimento). Doação não passa por lançamento.") +
      "<p><b>Natureza da receita</b> tem 8 dígitos: categoria, origem, espécie, quatro de desdobramento e tipo.</p>" + ex("em um código iniciado por 1.1.1, o primeiro 1 é receita corrente, o segundo é a origem impostos, taxas e contribuições de melhoria, e o terceiro é a espécie impostos. O tipo 1 no fim é o principal, e o 3 é a dívida ativa.")]],
    pontos: [
      ["extra", "Caução em dinheiro é receita orçamentária?", "Não. É ingresso extraorçamentário, pois será devolvida.", "Empresa deposita R$ 50 mil de garantia em contrato."],
      ["credito", "Empréstimo tomado é receita?", "Sim, orçamentária de capital e não efetiva.", "Financiamento do metrô: entra caixa e nasce dívida."],
      ["aro", "E a operação por antecipação de receita (ARO)?", "É extraorçamentária, pois só antecipa caixa.", "Empréstimo de março para pagar contas até o ICMS entrar."],
      ["juros", "Juros de empréstimo concedido são receita de capital?", "Não. Os juros são correntes e o principal é de capital.", "Recebe 100 de principal (capital) e 8 de juros (corrente)."],
      ["efetiva", "O que é receita efetiva?", "A que aumenta o patrimônio líquido no momento em que é reconhecida.", "Imposto é efetiva. Venda de terreno pelo valor contábil não é."],
      ["etapas", "Qual a ordem das etapas?", "Previsão, lançamento, arrecadação e recolhimento.", "Pagar o IPVA no banco é arrecadação. O banco repassar é recolhimento."],
      ["super", "O superávit corrente é item da receita orçamentária?", "Não, embora a Lei 4.320/1964 o trate como receita de capital.", "Correntes de 100 e despesas de 80: os 20 já foram contados."],
      ["tipo", "O que indica o último dígito da natureza?", "O tipo: principal, multas e juros, ou dívida ativa.", "Final 1: IPVA pago em dia. Final 3: IPVA inscrito em dívida ativa."]
    ],
    mapa: ["Receita pública", [
      ["Natureza do ingresso", [["Orçamentária: do ente"], ["Extraorçamentária", [["Caução"], ["ARO"], ["Consignações"]]]]],
      ["Correntes", [["Impostos e taxas"], ["Contribuições"], ["Patrimonial: aluguel, juros"], ["Serviços, industrial, agropecuária"], ["Transferências correntes"]]],
      ["De capital", [["Operações de crédito"], ["Alienação de bens"], ["Amortização: principal"], ["Transferências de capital"]]],
      ["Efeito no patrimônio", [["Efetiva: aumenta"], ["Não efetiva: permuta"]]],
      ["Etapas", [["1. Previsão"], ["2. Lançamento"], ["3. Arrecadação"], ["4. Recolhimento"]]],
      ["Código", [["Categoria"], ["Origem"], ["Espécie"], ["Desdobramento"], ["Tipo"]]]
    ]]
  };

  C["MAT.tab"] = {
    secoes: [["Proposições, conectivos e tabela-verdade",
      "<p><b>Proposição</b> é a frase declarativa que pode ser verdadeira ou falsa, mas não as duas.</p>" + ex("“Brasília fica no DF” é proposição. “Que horas são?”, “Estude!” e “x + 2 = 5” não são: pergunta, ordem e sentença aberta.") +
      "<table><tr><th>Conectivo</th><th>Quando é falsa</th><th>Exemplo</th></tr><tr><td>P e Q (∧)</td><td>Se ao menos uma for falsa</td><td>Estudo e trabalho.</td></tr><tr><td>P ou Q (∨)</td><td>Só se as duas forem falsas</td><td>Leio ou resolvo questões.</td></tr><tr><td>Ou P ou Q (⊻)</td><td>Se tiverem valores iguais</td><td>Ou viajo ou fico.</td></tr><tr><td>Se P, então Q (→)</td><td>Só com P verdadeira e Q falsa</td><td>Se chove, então molha.</td></tr><tr><td>P se e somente se Q (↔)</td><td>Se tiverem valores diferentes</td><td>Aprovo se e somente se atingir a nota.</td></tr></table>" +
      "<table><tr><th>P</th><th>Q</th><th>P ∧ Q</th><th>P ∨ Q</th><th>P ⊻ Q</th><th>P → Q</th><th>P ↔ Q</th></tr><tr><td>V</td><td>V</td><td>V</td><td>V</td><td>F</td><td>V</td><td>V</td></tr><tr><td>V</td><td>F</td><td>F</td><td>V</td><td>V</td><td>F</td><td>F</td></tr><tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td><td>V</td><td>F</td></tr><tr><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>V</td><td>V</td></tr></table>" +
      "<p><b>Número de linhas</b> = 2 elevado ao número de proposições simples distintas.</p>" + ex("(P ∧ Q) → (R ∨ P) tem três distintas: 2³ = 8 linhas.") +
      "<p>Na condicional, P é condição <b>suficiente</b> para Q, e Q é <b>necessária</b> para P.</p>" + ex("“se é goiano, então é brasileiro”: ser goiano basta para ser brasileiro, e ser brasileiro é necessário para ser goiano.") +
      "<p><b>Tautologia</b> é sempre verdadeira, <b>contradição</b> é sempre falsa e <b>contingência</b> varia.</p>" + ex("P ∨ ¬P é tautologia (chove ou não chove). P ∧ ¬P é contradição. P → Q é contingência.") +
      dica("condicional com antecedente falso é sempre verdadeira: “se 2 é ímpar, então a Lua é quadrada” é V.")]],
    pontos: [
      ["prop", "“x + 2 = 5” é proposição?", "Não. É sentença aberta, pois depende de x.", "“3 + 2 = 5” é proposição verdadeira."],
      ["cond", "Quando a condicional é falsa?", "Só com antecedente verdadeiro e consequente falso.", "“Se choveu, então molhou” é falsa se choveu e não molhou."],
      ["ou", "Qual a diferença entre ou e ou... ou?", "O inclusivo aceita as duas verdadeiras. O exclusivo exige exatamente uma.", "“Ou viajo ou fico” não admite as duas."],
      ["bic", "Quando a bicondicional é verdadeira?", "Quando as duas partes têm o mesmo valor.", "F ↔ F é verdadeira."],
      ["linhas", "Quantas linhas tem a tabela?", "2 elevado ao número de proposições simples distintas.", "Quatro proposições: 16 linhas."],
      ["sufic", "Quem é suficiente e quem é necessária?", "O antecedente é suficiente e o consequente é necessário.", "Goiano é suficiente para brasileiro."],
      ["taut", "O que é tautologia?", "Composta verdadeira em todas as linhas.", "P ∨ ¬P: chove ou não chove."]
    ],
    mapa: ["Lógica proposicional", [
      ["Proposição", [["Declarativa com valor V ou F"], ["Não são: pergunta, ordem, sentença aberta"]]],
      ["Conectivos", [["E: V só com V e V"], ["Ou: F só com F e F"], ["Ou... ou: valores diferentes"], ["Se... então: F só em V → F"], ["Se e somente se: valores iguais"]]],
      ["Condicional", [["Antecedente: suficiente"], ["Consequente: necessário"]]],
      ["Tabela", [["Linhas: 2 elevado a n"]]],
      ["Resultado", [["Tautologia: sempre V"], ["Contradição: sempre F"], ["Contingência: varia"]]]
    ]]
  };

  C["CEP.crime"] = {
    secoes: [
      ["Fato típico, dolo, culpa e tentativa",
        "<p><b>Crime</b>, no conceito analítico, é fato típico, ilícito e culpável. O fato típico tem conduta, resultado, nexo causal e tipicidade.</p>" + ex("empurrar alguém durante uma crise de epilepsia não é crime: falta conduta voluntária.") +
        "<table><tr><th>Elemento</th><th>Definição</th><th>Exemplo</th></tr><tr><td>Dolo direto</td><td>Quer o resultado</td><td>Fiscal exige propina de propósito.</td></tr><tr><td>Dolo eventual</td><td>Prevê e aceita o resultado</td><td>Atira para o alto na multidão e pensa “se acertar, tudo bem”.</td></tr><tr><td>Culpa consciente</td><td>Prevê, mas confia que não ocorrerá</td><td>Atirador de facas certo da própria habilidade.</td></tr><tr><td>Culpa inconsciente</td><td>Não prevê o que era previsível</td><td>Motorista distraído com o celular.</td></tr></table>" +
        dica("só há crime culposo se a lei previr. Dano culposo a carro particular não é crime no Código Penal.") +
        "<table><tr><th>Instituto</th><th>O que ocorre</th><th>Exemplo</th></tr><tr><td>Tentativa</td><td>Não se consuma por circunstância alheia. Reduz de 1/3 a 2/3.</td><td>Ladrão é contido ao pegar a bolsa.</td></tr><tr><td>Desistência voluntária</td><td>Para durante a execução. Responde só pelo que fez.</td><td>Entra na casa, desiste e sai sem levar nada.</td></tr><tr><td>Arrependimento eficaz</td><td>Termina a execução e impede o resultado. Responde só pelo que fez.</td><td>Envenena e dá o antídoto a tempo.</td></tr><tr><td>Arrependimento posterior</td><td>Repara o dano até o recebimento da denúncia, sem violência ou grave ameaça. Reduz de 1/3 a 2/3.</td><td>Autor de furto devolve o celular.</td></tr><tr><td>Crime impossível</td><td>Meio ineficaz ou objeto impróprio em termos absolutos. Não se pune.</td><td>Atirar em quem já estava morto.</td></tr></table>"],
      ["Ilicitude, culpabilidade e erro",
        "<table><tr><th>Excludente de ilicitude</th><th>Exemplo</th></tr><tr><td>Estado de necessidade</td><td>Quebrar o vidro de um carro para salvar um bebê.</td></tr><tr><td>Legítima defesa</td><td>Empurrar quem ataca com faca.</td></tr><tr><td>Estrito cumprimento do dever legal</td><td>Policial cumpre mandado de prisão.</td></tr><tr><td>Exercício regular de direito</td><td>Lesão dentro das regras em luta de boxe.</td></tr></table>" +
        dica("legítima defesa exige agressão humana injusta. Contra ataque espontâneo de cão, é estado de necessidade.") +
        "<p><b>Culpabilidade</b> tem três elementos: imputabilidade, potencial consciência da ilicitude e exigibilidade de conduta diversa.</p>" + ex("menor de 18 anos é inimputável. O gerente que abre o cofre com a família refém age sob coação moral irresistível, sem exigibilidade de conduta diversa.") +
        "<p><b>Embriaguez:</b> voluntária ou culposa não exclui a imputabilidade. Só a completa, por caso fortuito ou força maior, isenta de pena.</p>" + ex("quem bebe por vontade e agride responde. Quem foi drogado sem saber e perdeu toda a compreensão não responde.") +
        "<p><b>Erro de tipo</b> recai sobre elemento do crime e exclui o dolo. <b>Erro de proibição</b> recai sobre a proibição: se inevitável, isenta de pena; se evitável, reduz de 1/6 a 1/3.</p>" + ex("levar a mala alheia pensando ser a sua é erro de tipo. O estrangeiro que faz algo permitido no país dele, sem poder saber que aqui é crime, age em erro de proibição.")]
    ],
    pontos: [
      ["dolocul", "Dolo eventual e culpa consciente: qual a diferença?", "Nos dois há previsão. No dolo eventual o agente aceita o resultado e na culpa consciente confia que não ocorrerá.", "“Se acertar, tudo bem” é dolo eventual. “Eu nunca erro” é culpa consciente."],
      ["culposo", "Todo crime admite forma culposa?", "Não. Só quando a lei prevê.", "Furto culposo não existe."],
      ["tent", "Como se pune a tentativa?", "Pena do consumado reduzida de 1/3 a 2/3, salvo exceção legal.", "Ladrão contido ao pegar a bolsa."],
      ["desist", "Desistência voluntária gera tentativa?", "Não. O agente responde só pelos atos já praticados.", "Entrou na casa e desistiu do furto: responde por violação de domicílio."],
      ["poster", "Quando cabe arrependimento posterior?", "Crime sem violência ou grave ameaça à pessoa e reparação até o recebimento da denúncia.", "Devolver o celular furtado antes da denúncia. Em roubo não cabe."],
      ["cao", "Defender-se de cão bravo é legítima defesa?", "É estado de necessidade. Será legítima defesa se alguém usar o animal como arma.", "Cão solto na rua x cão atiçado pelo dono."],
      ["tipo", "Qual o efeito do erro de tipo?", "Exclui o dolo. Se evitável, pune-se por culpa quando a lei previr.", "Levar a mala errada no aeroporto."],
      ["proib", "Qual o efeito do erro de proibição?", "Inevitável isenta de pena. Evitável reduz de 1/6 a 1/3.", "Estrangeiro sem meios de saber que a conduta é crime no Brasil."],
      ["embr", "Embriaguez voluntária exclui o crime?", "Não. Só a completa por caso fortuito ou força maior isenta de pena.", "Bebida adulterada sem conhecimento da vítima."]
    ],
    mapa: ["Teoria do crime", [
      ["Fato típico", [["Conduta voluntária", [["Dolo direto"], ["Dolo eventual: aceita"], ["Culpa consciente: confia"], ["Culpa inconsciente: não prevê"]]], ["Resultado"], ["Nexo causal"], ["Tipicidade"]]],
      ["Não consumação", [["Tentativa: −1/3 a 2/3"], ["Desistência voluntária"], ["Arrependimento eficaz"], ["Crime impossível"]]],
      ["Arrependimento posterior", [["Sem violência"], ["Até receber a denúncia"], ["−1/3 a 2/3"]]],
      ["Ilicitude: excludentes", [["Estado de necessidade"], ["Legítima defesa"], ["Dever legal"], ["Exercício de direito"]]],
      ["Culpabilidade", [["Imputabilidade"], ["Consciência da ilicitude"], ["Conduta diversa exigível"]]],
      ["Erro", [["De tipo: exclui o dolo"], ["De proibição: isenta ou reduz"]]]
    ]]
  };

  C["TI.office"] = {
    secoes: [["Suítes de escritório",
      "<table><tr><th>Função</th><th>Microsoft</th><th>LibreOffice</th><th>Formatos</th></tr><tr><td>Texto</td><td>Word</td><td>Writer</td><td>.docx e .odt</td></tr><tr><td>Planilha</td><td>Excel</td><td>Calc</td><td>.xlsx e .ods</td></tr><tr><td>Apresentação</td><td>PowerPoint</td><td>Impress</td><td>.pptx e .odp</td></tr></table>" + ex("o Calc abre e salva .xlsx, mas parte da formatação pode mudar. Pasta com macro no Excel usa .xlsm.") +
      "<p><b>Referência relativa</b> muda ao copiar. <b>Absoluta</b> ($) não muda. <b>Mista</b> trava só a linha ou só a coluna.</p>" + ex("C1 contém =$A1+B$1. Copiada para D3, vira =$A3+C$1: a coluna A e a linha 1 ficaram presas.") +
      "<p><b>Dois-pontos</b> indica intervalo e <b>ponto e vírgula</b> separa argumentos.</p>" + ex("com A1=10, A2=20 e A3=30: =SOMA(A1:A3) dá 60 e =SOMA(A1;A3) dá 40.") +
      "<table><tr><th>Função</th><th>O que faz</th><th>Exemplo com 10, 20 e 30 em A1:A3</th></tr><tr><td>SE</td><td>Escolhe conforme um teste</td><td>=SE(A1&gt;5;\"sim\";\"não\") dá sim</td></tr><tr><td>CONT.SE</td><td>Conta com condição</td><td>=CONT.SE(A1:A3;\"&gt;15\") dá 2</td></tr><tr><td>SOMASE</td><td>Soma com condição</td><td>=SOMASE(A1:A3;\"&gt;15\") dá 50</td></tr><tr><td>PROCV</td><td>Procura na 1ª coluna e devolve outra</td><td>=PROCV(20;A1:B3;2;FALSO) devolve B2</td></tr></table>" +
      dica("no Word em português, negrito é Ctrl+N e salvar é Ctrl+B. No Writer, negrito é Ctrl+B e salvar é Ctrl+S.") +
      "<p><b>Estilo</b> é um conjunto nomeado de formatações. É ele que alimenta o sumário automático.</p>" + ex("aplicar Título 1 aos capítulos permite gerar o sumário e atualizá-lo com um clique.") +
      "<p><b>Quebra de seção</b> permite configuração diferente em partes do documento.</p>" + ex("deixar só a página da tabela na horizontal.")]],
    pontos: [
      ["mista", "Copiar =$A1+B$1 de C1 para D3 resulta em quê?", "=$A3+C$1. O cifrão trava o que vem logo depois dele.", "$A trava a coluna e $1 trava a linha."],
      ["dois", "Qual a diferença entre : e ; no Excel?", "Dois-pontos é intervalo e ponto e vírgula separa argumentos.", "SOMA(A1:A3) = 60; SOMA(A1;A3) = 40."],
      ["contse", "O que faz CONT.SE?", "Conta as células que atendem a um critério.", "Valores 10, 20 e 30 com critério >15: resultado 2."],
      ["procv", "Para que serve FALSO no PROCV?", "Exige correspondência exata.", "Com VERDADEIRO, a primeira coluna deve estar ordenada e aceita aproximação."],
      ["atalho", "Ctrl+B faz o mesmo no Word e no Writer?", "Não. No Word em português salva e no Writer aplica negrito.", "No Word, negrito é Ctrl+N."],
      ["fmt", "Quais os formatos nativos do LibreOffice?", ".odt para texto, .ods para planilha e .odp para apresentação.", "Relatório do Writer: relatorio.odt."],
      ["secao", "Como deitar só uma página do documento?", "Com quebra de seção antes e depois dela.", "Tabela larga na horizontal, resto na vertical."],
      ["estilo", "O que alimenta o sumário automático?", "Os estilos de título.", "Título 1 nos capítulos e Título 2 nas seções."]
    ],
    mapa: ["Suítes de escritório", [
      ["Texto", [["Word (.docx) e Writer (.odt)"], ["Estilos geram sumário"], ["Quebra de seção: layout por parte"]]],
      ["Planilha", [["Excel (.xlsx) e Calc (.ods)"], ["Referências", [["Relativa: A1"], ["Absoluta: $A$1"], ["Mista: $A1 ou A$1"]]], ["Funções", [["SE"], ["CONT.SE"], ["SOMASE"], ["PROCV"]]], ["Sinais", [["Dois-pontos: intervalo"], ["Ponto e vírgula: argumentos"]]]]],
      ["Apresentação", [["PowerPoint (.pptx) e Impress (.odp)"], ["Slide mestre: padrão visual"]]],
      ["Atalhos", [["Word: Ctrl+N negrito, Ctrl+B salva"], ["Writer: Ctrl+B negrito, Ctrl+S salva"]]]
    ]]
  };

  C["DA.improb"] = {
    secoes: [["Improbidade administrativa",
      "<p><b>Improbidade</b> é conduta <b>dolosa</b> tipificada nos arts. 9º, 10 ou 11 da Lei 8.429/1992. Desde a Lei 14.230/2021 não há forma culposa, e o STF confirmou isso (Tema 1.199 e ADIs 7.156 e 7.236).</p>" + ex("servidor que erra uma conta e causa prejuízo sem intenção pode ressarcir e responder a processo disciplinar, mas não por improbidade.") +
      "<table><tr><th>Espécie</th><th>Exemplo</th><th>Suspensão dos direitos políticos</th><th>Multa</th><th>Proibição de contratar</th></tr><tr><td>Enriquecimento ilícito (art. 9º)</td><td>Auditor recebe dinheiro para não autuar.</td><td>Até 14 anos</td><td>Valor do acréscimo</td><td>Até 14 anos</td></tr><tr><td>Prejuízo ao erário (art. 10)</td><td>Dispensa indevida de licitação com perda comprovada.</td><td>Até 12 anos</td><td>Valor do dano</td><td>Até 12 anos</td></tr><tr><td>Violação a princípios (art. 11)</td><td>Fraudar concurso para favorecer candidato.</td><td>Não há</td><td>Até 24 vezes a remuneração</td><td>Até 4 anos</td></tr></table>" +
      dica("o rol do art. 11 é taxativo. Os dos arts. 9º e 10 são exemplificativos.") +
      "<p><b>Quem responde:</b> agentes públicos, inclusive temporários, e o particular que induz ou concorre com dolo.</p>" + ex("empresário que combina a fraude com o servidor responde junto. O particular não responde sozinho, sem agente público.") +
      "<p><b>Quem propõe a ação:</b> Ministério Público e a pessoa jurídica lesada (ADIs 7.042 e 7.043).</p>" + ex("o DF, por sua procuradoria, pode ajuizar ação contra servidor distrital.") +
      "<p><b>Prescrição:</b> 8 anos do fato ou do fim da permanência. Interrompida, recomeça por inteiro.</p>" + ex("fato em 2020 e ação em 2024: o prazo volta a correr por 8 anos, e não por 4. Em 1º/7/2026 o STF derrubou a contagem pela metade e fixou teto de 20 anos. O ressarcimento por ato doloso é imprescritível (Tema 897).") +
      "<p><b>Mudanças de 2026 no STF:</b> a perda da função pode atingir outros vínculos do agente; a absolvição criminal não encerra sempre a ação; o particular responde também por benefício indireto; o juiz pode mudar o enquadramento legal feito pelo autor; e a proibição de contratar volta a poder ir além do ente lesado.</p>" + ex("servidor absolvido por falta de provas ainda pode ser condenado por improbidade. Se a sentença penal negar o fato ou a autoria, a ação cai.") +
      "<p>Confira o acórdão das ADIs 7.156 e 7.236 antes da prova: este resumo usa notícias e um blog especializado sobre o julgamento.</p>"]],
    pontos: [
      ["dolo", "Existe improbidade culposa?", "Não. As três espécies exigem dolo.", "Erro de cálculo sem intenção não é improbidade."],
      ["taxat", "O rol do art. 11 é exemplificativo?", "Não, é taxativo. Os arts. 9º e 10 trazem rol exemplificativo.", "Conduta não listada no art. 11 não pode ser punida por violar princípio."],
      ["polit", "Quais os prazos de suspensão dos direitos políticos?", "Até 14 anos no enriquecimento e até 12 no prejuízo. Não há na violação a princípios.", "Fraude a concurso: multa e proibição de contratar, sem suspensão."],
      ["partic", "Particular pode responder?", "Sim, se induzir ou concorrer com dolo, mas não sozinho.", "Empresário que combina a fraude com o servidor."],
      ["legit", "Quem pode propor a ação?", "Ministério Público e pessoa jurídica interessada (ADIs 7.042 e 7.043).", "O DF contra servidor distrital."],
      ["presc", "Qual o prazo de prescrição?", "8 anos. Interrompido, recomeça por inteiro, com teto de 20 anos (STF, 2026).", "Ação em 2024 interrompe: novo prazo de 8 anos."],
      ["ressarc", "O ressarcimento prescreve?", "Não, se o ato foi doloso (Tema 897 do STF).", "Desvio doloso de 2005 ainda pode gerar cobrança do dano."],
      ["penal", "Absolvição criminal encerra a ação?", "Só se negar a existência do fato ou a autoria.", "Absolvido por falta de provas: a ação continua."],
      ["indisp", "A indisponibilidade de bens pode cobrir o enriquecimento?", "Sim. O STF, em 2026, admitiu alcançar também o valor do enriquecimento ilícito, com decisão fundamentada.", "Auditor recebeu R$ 1 milhão: o bloqueio pode mirar esse valor."]
    ],
    mapa: ["Improbidade administrativa", [
      ["Requisito", [["Dolo sempre"], ["Sem forma culposa"]]],
      ["Espécies", [["Enriquecimento ilícito (art. 9º)", [["Suspensão até 14 anos"]]], ["Prejuízo ao erário (art. 10)", [["Suspensão até 12 anos"]]], ["Princípios (art. 11)", [["Rol taxativo"], ["Sem suspensão"], ["Multa até 24 remunerações"]]]]],
      ["Sujeitos", [["Agentes públicos"], ["Particular que concorre"], ["Autores: Ministério Público e ente lesado"]]],
      ["Prescrição", [["8 anos"], ["Recomeça por inteiro"], ["Teto de 20 anos"], ["Ressarcimento doloso: imprescritível"]]],
      ["STF em 2026", [["Perda da função atinge outros vínculos"], ["Absolvição penal não encerra sempre"], ["Benefício indireto também conta"]]]
    ]]
  };

  C["AP.evol"] = {
    secoes: [["Evolução da Administração no Brasil",
      "<table><tr><th>Modelo</th><th>Ideia central</th><th>Exemplo</th></tr><tr><td>Patrimonialista</td><td>Confunde o público com o privado</td><td>Cargo dado a parente do governante.</td></tr><tr><td>Burocrático</td><td>Regras, hierarquia, mérito e controle de processos</td><td>Concurso e carimbos em cada etapa.</td></tr><tr><td>Gerencial</td><td>Resultados, eficiência e foco no cidadão</td><td>Hospital com metas de atendimento.</td></tr></table>" +
      dica("os modelos se sucedem, mas não se eliminam. Nepotismo hoje é traço patrimonialista que sobreviveu.") +
      "<table><tr><th>Marco</th><th>O que mudou</th><th>Exemplo</th></tr><tr><td>Anos 1930 e DASP (1938)</td><td>Reforma burocrática: mérito, padronização, centralização</td><td>Ingresso por concurso e compras padronizadas.</td></tr><tr><td>Decreto-Lei 200/1967</td><td>Descentralização, planejamento e expansão da administração indireta. Primeiro sinal gerencial.</td><td>Criação de empresas públicas com contratação mais flexível.</td></tr><tr><td>Programa de Desburocratização (1979)</td><td>Foco no usuário e simplificação</td><td>Fim de exigências de firma reconhecida.</td></tr><tr><td>Constituição de 1988</td><td>Volta de controles rígidos; vista como retrocesso burocrático pelos reformistas</td><td>Regime jurídico único também para fundações e autarquias.</td></tr><tr><td>Plano Diretor (1995) e EC 19/1998</td><td>Reforma gerencial de Bresser-Pereira</td><td>Eficiência no art. 37 e contratos de gestão.</td></tr></table>" +
      "<p>O <b>Plano Diretor da Reforma do Aparelho do Estado</b> dividiu o Estado em quatro setores:</p><table><tr><th>Setor</th><th>Propriedade</th><th>Exemplo</th></tr><tr><td>Núcleo estratégico</td><td>Estatal</td><td>Ministérios e tribunais.</td></tr><tr><td>Atividades exclusivas</td><td>Estatal</td><td>Fiscalização tributária.</td></tr><tr><td>Serviços não exclusivos</td><td>Pública não estatal</td><td>Universidades e hospitais, com organizações sociais.</td></tr><tr><td>Produção para o mercado</td><td>Privada</td><td>Siderúrgicas, com privatização.</td></tr></table>" +
      "<p><b>Publicização</b> é passar serviço não exclusivo ao setor público não estatal. <b>Privatização</b> é vender ao setor privado.</p>" + ex("museu gerido por organização social é publicização. Venda de uma mineradora estatal é privatização.") +
      dica("a administração gerencial não abandona a burocracia: conserva mérito e impessoalidade, e desloca o controle dos processos para os resultados.")]],
    pontos: [
      ["patrim", "O que marca o patrimonialismo?", "Confusão entre patrimônio público e privado.", "Usar carro oficial em viagem de família."],
      ["dasp", "O que o DASP representou?", "A implantação da administração burocrática: mérito, padronização e centralização.", "Concurso público como regra de ingresso."],
      ["dl200", "Qual o papel do Decreto-Lei 200/1967?", "Descentralizar e expandir a administração indireta. Foi o primeiro momento gerencial.", "Autarquias e empresas públicas com mais autonomia."],
      ["cf88", "Por que 1988 é visto como retrocesso burocrático?", "Porque enrijeceu a administração indireta e ampliou controles.", "Regime único estendido a autarquias e fundações."],
      ["setores", "Quais os quatro setores do Plano Diretor?", "Núcleo estratégico, atividades exclusivas, serviços não exclusivos e produção para o mercado.", "Fiscalização tributária é atividade exclusiva."],
      ["public", "Publicização é privatização?", "Não. Transfere serviço a entidade pública não estatal, sem venda.", "Hospital gerido por organização social."],
      ["geren", "O modelo gerencial rompe com a burocracia?", "Não por completo. Mantém mérito e impessoalidade e muda o foco para resultados.", "Concurso continua, com metas de desempenho."],
      ["ec19", "O que a EC 19/1998 incluiu no art. 37?", "O princípio da eficiência.", "Avaliação de desempenho para adquirir estabilidade."]
    ],
    mapa: ["Evolução da Administração", [
      ["Patrimonialista", [["Público e privado se confundem"], ["Nepotismo"]]],
      ["Burocrática", [["Anos 1930, DASP em 1938"], ["Mérito e padronização"], ["Controle de processos"]]],
      ["Transição", [["Decreto-Lei 200/1967: descentralização"], ["1979: desburocratização"], ["1988: retorno de rigidez"]]],
      ["Gerencial", [["Plano Diretor de 1995"], ["EC 19/1998: eficiência"], ["Controle de resultados"]]],
      ["Setores do Plano Diretor", [["Núcleo estratégico: estatal"], ["Exclusivas: estatal"], ["Não exclusivos: pública não estatal", [["Publicização"]]], ["Mercado: privada", [["Privatização"]]]]]
    ]]
  };
})();
