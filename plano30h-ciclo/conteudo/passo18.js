/* Explicação passo a passo dos pontos de Matemática, raciocínio lógico e estatística. Formato em ajuda.js (S.passo). */
(function () {
  "use strict";
  var P = window.SEFAZ.passo;
  P("MAT.tab", `
@prop|É proposição?
1. Tem verbo e afirma algo?
2. Dá para dizer V ou F **agora**?
Dois "sim": é proposição.
| Frase | É? | Motivo |
| 3 + 2 = 5 | Sim | V |
| 3 + 2 = 9 | Sim | F também serve |
| x + 2 = 5 | Não | Falta saber x |
| Estude! | Não | Ordem |
| Que horas são? | Não | Pergunta |
ex: "Ele é auditor" não é proposição se ninguém sabe quem é "ele". "Ana é auditora" é.
! Descartar a frase por ser **falsa**. Falso é um valor lógico, então ela é proposição.
= Afirmou e dá para julgar.
@cond|A condicional é uma promessa
"Se chover, eu levo guarda-chuva." Quando menti?
| Choveu? | Levei? | Frase |
| V | V | V |
| V | F | **F** |
| F | V | V |
| F | F | V |
ex: Se não choveu, a promessa nem foi testada. Ninguém pode me acusar de mentir.
! Achar que antecedente falso torna a frase falsa. "Se 2 é ímpar, a Lua é quadrada" é **verdadeira**.
= Só V com F dá F.
@ou|Ou, e ou... ou
| P | Q | P ou Q | Ou P ou Q |
| V | V | **V** | **F** |
| V | F | V | V |
| F | V | V | V |
| F | F | F | F |
Só muda a primeira linha: as duas verdadeiras.
ex: "Aceito Pix ou cartão": pode usar os dois. "Ou viajo ou fico": os dois juntos não dá.
! Usar o sentido comum de "ou" como exclusivo. Na prova, um "ou" só é inclusivo.
= Um "ou" aceita os dois; dois "ou" querem um só.
@bic|Bicondicional: valores iguais
| P | Q | P ↔ Q |
| V | V | V |
| F | F | V |
| V | F | F |
| F | V | F |
ex: "Passa se e somente se tirar 60." Tirou e passou: certo. Não tirou e não passou: certo. Misturou: a regra foi quebrada.
É o contrário exato do "ou... ou".
! Marcar F ↔ F como falsa por ter dois F.
= Iguais, verdadeira.
@linhas|Número de linhas
**2 elevado ao número de letras diferentes.**
1. (P ∧ Q) → (R ∨ P).
2. Letras: P, Q, R. O P repetido conta uma vez.
3. 2³ = **8**.
| Letras | Linhas |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |
| 5 | 32 |
ex: Cada letra é um interruptor com duas posições: mais um interruptor dobra as combinações.
! Contar o P duas vezes, ou contar ¬P como letra nova.
= Letra diferente dobra.
? Quantas linhas tem (A → B) ∨ (¬A ∧ C)? => A, B, C: 8.
@sufic|Suficiente e necessária
Na seta P → Q:
| Quem | Papel |
| O que vem **antes** | Suficiente: basta |
| O que vem **depois** | Necessária: não pode faltar |
ex: Goiano → brasileiro. Ser goiano **basta** para ser brasileiro. Ser brasileiro é **preciso** para ser goiano, mas não basta: pode ser baiano.
Truque: **S**uficiente na **S**aída da seta; **N**ecessária na po**N**ta.
! "Ser brasileiro é suficiente para ser goiano."
= Saída basta; ponta é exigida.
@taut|Tautologia, contradição, contingência
| Nome | Tabela | Exemplo |
| Tautologia | Tudo V | P ∨ ¬P |
| Contradição | Tudo F | P ∧ ¬P |
| Contingência | Mistura | P → Q |
Como testar sem tabela: tente tornar a frase **falsa**. Se for impossível, é tautologia.
1. (P ∧ Q) → P: para ser falsa, precisa P ∧ Q = V e P = F.
2. Se P ∧ Q é V, P é V. Impossível.
3. Tautologia.
ex: "Amanhã chove ou não chove": a previsão que nunca erra.
! Chamar de tautologia uma frase só porque ela é verdadeira naquele caso.
= Nunca falha, tautologia.
@somse|"Se" e "somente se"
| Frase | Seta |
| P **se** Q | Q → P |
| P **somente se** Q | P → Q |
| P **se e somente se** Q | P ↔ Q |
1. "Viajo se receber": receber → viajar.
2. "Viajo somente se receber": viajar → receber.
ex: No segundo, me viu viajando? Então recebi. Mas posso receber e ficar em casa.
! Ler "somente se" como mais forte e pôr a seta ao contrário.
= "Se" cola em quem vem antes da seta; "somente se" cola em quem vem depois.
@mas|"Mas" é um E
A lógica só vê se as partes são verdadeiras. O tom de contraste não conta.
| Palavra | Símbolo |
| e, mas, porém, embora, contudo | ∧ |
| ou | ∨ |
| se, quando, caso, todo | → |
ex: "O carro é velho, mas anda." Só é verdade se for velho **e** andar.
! Procurar uma condicional em "embora".
= Contraste para o português, E para a lógica.
@contav|Quantos V tem cada conectivo
| Conectivo | V em 4 | Quando falha |
| E | 1 | Falhou uma |
| Ou | 3 | As duas F |
| Ou... ou | 2 | Valores iguais |
| Condicional | 3 | V com F |
| Bicondicional | 2 | Valores diferentes |
1. (P ∧ Q) → R tem 8 linhas.
2. Só é F com P ∧ Q = V e R = F: uma linha.
3. V: 8 − 1 = **7**.
ex: É mais rápido contar os casos que falham e tirar do total.
! Escrever a tabela inteira e perder tempo.
= Conte o que falha.
`);
  P("MAT.equiv", `
@contra|Contrapositiva: inverte e nega
P → Q é o mesmo que ¬Q → ¬P.
1. "Se chove, molha."
2. Inverte: "se molha, chove".
3. Nega as duas: "se **não molha, não chove**".
| Mudança | Vale? |
| Só inverter | Não |
| Só negar | Não |
| As duas | **Sim** |
ex: Chão seco? Então não choveu: se tivesse chovido, estaria molhado.
! Negar sem inverter: "se não chove, não molha". A mangueira pode molhar.
= Troca de lugar e troca o sinal.
@ou|De "se" para "ou"
P → Q é o mesmo que ¬P ∨ Q.
1. Nega o começo.
2. Troca por OU.
3. **Mantém** o fim.
"Se estudo, passo" = "não estudo **ou** passo".
| P | Q | P → Q | ¬P ∨ Q |
| V | F | F | F |
| Outros casos | qualquer | V | V |
ex: "Se não pagar, corta a luz" = "paga ou corta a luz". A gente fala assim todo dia.
Serve na volta: "leio ou durmo" = "se não leio, durmo".
! Negar também o fim.
= NEGA o começo OU MANTÉM o fim.
@recip|A volta não é garantida
De P → Q não sai Q → P.
| Frase | Nome | Equivale? |
| Q → P | Recíproca | Não |
| ¬P → ¬Q | Inversa | Não |
| ¬Q → ¬P | Contrapositiva | Sim |
ex: Todo cachorro tem quatro patas. Tem quatro patas? Pode ser uma mesa.
! A recíproca **pode** ser verdadeira em certo caso, mas não é consequência. Se a frase fosse "se e somente se", aí a volta valeria.
= Ida não garante volta.
@nege|Negar o E
¬(P ∧ Q) = ¬P ∨ ¬Q.
1. Nega a primeira.
2. Nega a segunda.
3. Troca E por OU.
| Afirma | Nega |
| Ana canta e dança | Ana **não** canta **ou não** dança |
ex: "Paguei luz e água." Se esqueci só a água, já é mentira. Basta **uma** falha: por isso OU.
! "Ana não canta **e** não dança." Isso exige as duas falhas, é forte demais.
= Um furo derruba o E.
@negou|Negar o OU
¬(P ∨ Q) = ¬P ∧ ¬Q.
| Afirma | Nega |
| Praia ou cinema | **Não** praia **e não** cinema |
ex: "Vou à praia ou ao cinema." Para eu ter mentido, preciso não ter ido a **nenhum**.
"Nem P nem Q" é outro jeito de dizer ¬P ∧ ¬Q.
! Manter o OU: "não vou à praia ou não vou ao cinema".
= OU só cai se as duas caírem.
@negse|Negar o SE: mantém E nega
¬(P → Q) = P ∧ ¬Q.
1. **Mantém** a primeira.
2. Troca por E.
3. **Nega** a segunda.
| Afirma | Nega |
| Se chove, molha | Chove **e não** molha |
ex: "Se tirar 10, te dou um sorvete." Quebrei a promessa quando você tirou 10 **e não** ganhou.
! Começar a negação com "se". Se a opção começa com "se", em geral está errada.
= A regra do MANÉ: MAntém e NEga.
? Negue: "Se o auto é nulo, o processo é extinto." => O auto é nulo e o processo não é extinto.
@negtodo|Negar o TODO
| Afirma | Nega |
| Todo A é B | **Algum** A **não** é B |
| Todo auditor viaja | Algum auditor não viaja |
ex: "Todos chegaram." Faltou só o João? Já é mentira. Não precisa faltar todo mundo.
Outras formas da negação: "pelo menos um não", "existe um que não", "nem todo".
! "Nenhum auditor viaja." É o extremo oposto, não a negação.
= Um contraexemplo basta.
@negalg|Negar o ALGUM e o NENHUM
| Afirma | Nega |
| Algum A é B | Nenhum A é B |
| Nenhum A é B | Algum A é B |
| Algum A **não** é B | Todo A é B |
ex: "Alguém comeu o bolo." Para ser mentira, ninguém pode ter comido.
! Negar "algum réu confessou" com "algum réu não confessou". As duas podem ser verdade ao mesmo tempo.
= Algum e nenhum são opostos.
@desig|Negar desigualdades
| Afirma | Nega |
| x > 5 | x ≤ 5 |
| x ≥ 5 | x < 5 |
| x = 5 | x ≠ 5 |
Desenhe a reta: a negação é **tudo o que sobrou**, inclusive o 5.
ex: "Tenho mais de R$ 100" é mentira também se eu tiver exatamente 100.
! Esquecer o igual: "x < 5".
= Vira o sinal e troca o igual de lado.
`);
  P("MAT.arg", `
@valido|Válido não é verdadeiro
| Palavra | Fala de | Aplica a |
| Válido | **Forma** | Argumento |
| Verdadeiro | Conteúdo | Frase |
Pergunta: se as premissas **fossem** verdadeiras, a conclusão seria obrigatória?
ex: "Todo gato voa. Mimi é gato. Logo, Mimi voa." Válido, embora gato não voe.
ex: "Brasília é no DF. A água molha. Logo, 2 + 2 = 4." Tudo verdade e **inválido**: a conclusão não sai das premissas.
! Julgar pela conclusão ser verdadeira.
= A receita está certa, mesmo que o ingrediente seja falso.
@tollens|Negar o fim nega o começo
P → Q e ¬Q: logo **¬P**.
1. Se chove, molha.
2. Não molhou.
3. Então não choveu: se tivesse chovido, teria molhado.
| Informação | Conclui |
| Choveu | Molhou |
| Não molhou | Não choveu |
| Molhou | Nada |
| Não choveu | Nada |
ex: "Se tem luz, a geladeira liga." Não ligou: não tem luz (supondo a regra verdadeira).
! Estender para "não choveu, logo não molhou".
= Afirma o começo ou nega o fim. Só isso.
@consq|Falácia: afirmar o fim
P → Q e Q. **Não** sai P.
ex: "Se sou de Goiânia, sou brasileiro. Sou brasileiro." Posso ser de Manaus.
| Premissa extra | Permitido concluir P? |
| Q é verdadeira | Não |
| Era "se e somente se" | Sim |
Por quê: Q pode ter outras causas.
! A conclusão parece natural, e pode até ser verdade. O argumento continua inválido.
= Efeito não prova a causa.
@antec|Falácia: negar o começo
P → Q e ¬P. **Não** sai ¬Q.
ex: "Se passar no concurso, compro um carro. Não passei." Posso comprar assim mesmo, com herança.
| Tenho | Erro comum | Certo |
| ¬P | ¬Q | Nada se conclui |
| Q | P | Nada se conclui |
! "Quem estuda passa; Beto não estudou; logo não passa."
= Sem a causa, outra pode agir.
@disj|Eliminar opção
P ∨ Q e ¬P: logo **Q**.
1. Foi Ana ou Beto.
2. Não foi Ana.
3. Foi Beto.
| Tipo de ou | Sei que foi Ana. E Beto? |
| Inclusivo | Nada sei |
| Ou... ou | Não foi Beto |
ex: A chave está na bolsa ou na mesa. Na bolsa não está. Está na mesa.
! No "ou" comum, concluir "foi Ana, logo não foi Beto". Podem ter sido os dois.
= Tirou um, sobra o outro.
@todo|"Todo A é B" não vira ao contrário
Desenhe o círculo A **dentro** do B.
| Frase | Sai dela? |
| Todo B é A | Não |
| Quem não é B não é A | **Sim** |
| Algum B é A | Sim, se existir algum A |
ex: Todo auditor é servidor. O professor é servidor e não é auditor.
! Trocar a ordem e achar que é a mesma coisa. Com "nenhum" e "algum", a troca vale; com "todo", não.
= Dentro não é igual.
@algum|Todo e algum juntos
"Todo A é B. Algum B é C." **Não** prova "algum A é C".
1. Desenhe A dentro de B.
2. Desenhe C cruzando B.
3. Dá para pôr C na parte de B **fora** de A? Sim.
4. Então não é obrigatório.
| Premissas | Conclusão certa |
| Todo A é B, algum **A** é C | Algum B é C |
| Todo A é B, nenhum B é C | Nenhum A é C |
ex: Todo auditor é servidor; algum servidor toca violão. Pode ser só o professor.
! Aceitar porque "é possível". Conclusão válida é a **obrigatória**.
= Se dá para desenhar sem, não vale.
@metodo|Por onde começar
| Tenho | Começo por |
| Premissa simples (C) | Ela, como V |
| Premissa com E | As duas partes são V |
| Só condicionais e conclusão com "se" | Suponha a conclusão **falsa** |
1. A → B, B → ¬C, C. Suponha tudo V.
2. C é V, então ¬C é F.
3. B → ¬C precisa ser V: B tem de ser F.
4. A → B precisa ser V: A tem de ser F.
ex: Quebra-cabeça: comece pelos cantos, que só têm um lugar.
! Começar por uma condicional, que é V em três casos e não decide nada.
= Do certo para o duvidoso.
? P → Q, Q → R, ¬R. O que se sabe de P? => R é F, Q é F, P é F.
`);
  P("MAT.prop", `
@dir|Direta ou inversa
Pergunte: **se uma dobra, o que a outra faz?**
| Resposta | Tipo | Conta |
| Dobra | Direta | Multiplica cruzado |
| Cai à metade | Inversa | Multiplica reto |
1. Direta: 3 kg custam 24. 5 kg: 24 ÷ 3 × 5 = **40**.
2. Inversa: 6 auditores levam 10 dias. Trabalho: 60. Com 4: 60 ÷ 4 = **15**.
ex: Mais gente na faxina, menos horas. Mais pão, mais dinheiro.
! Fazer 6 × x = 4 × 10 no caso inverso, chegando a menos dias com menos gente. Confira se a resposta faz sentido.
= Direta: divisão constante. Inversa: produto constante.
@comp|Regra de três composta sem setas
Ache quanto trabalho custa **uma unidade**.
1. 5 pessoas × 8 h × 4 dias = 160 horas para 200 processos.
2. Um processo: 160 ÷ 200 = 0,8 h.
3. 300 processos: 300 × 0,8 = 240 h.
4. 8 pessoas × 5 h = 40 h por dia.
5. 240 ÷ 40 = **6 dias**.
| Passo | Resultado |
| Total de horas | 160 |
| Por processo | 0,8 |
| Novo total | 240 |
ex: Quantas horas-pessoa custa uma parede? Sabendo isso, qualquer equipe se calcula.
! Se o serviço novo é mais **difícil** (o dobro), multiplique as horas por unidade antes.
= Horas por unidade resolvem.
? 4 pedreiros, 6 h por dia, fazem 48 m² em 3 dias. Em quantos dias 6 pedreiros, 8 h por dia, fazem 96 m²? => 72 h para 48 m²: 1,5 h cada. 96 × 1,5 = 144. Por dia 48. 3 dias.
@inv|Divisão inversa
Quem tem número maior recebe **menos**. Divida em partes diretas aos inversos.
Dividir 600 inversamente a 2, 3 e 6:
1. Inversos: 1/2, 1/3, 1/6.
2. Multiplique todos por 6: 3, 2, 1.
3. Soma 6; cada parte 600 ÷ 6 = 100.
4. **300, 200, 100**.
| Número | Peso | Recebe |
| 2 | 3 | 300 |
| 3 | 2 | 200 |
| 6 | 1 | 100 |
ex: Bônus maior para quem faltou menos: 2 faltas ganham mais que 6.
Confira: 2 × 300 = 3 × 200 = 6 × 100 = 600.
! Dividir direto a 2, 3 e 6, e só trocar a ordem. Com três pessoas dá errado.
= Inverta o número, depois divida normal.
@seg|Aumentos e descontos seguidos
Multiplique os fatores; **nunca some** as porcentagens.
1. +20%: fator 1,20.
2. −20%: fator 0,80.
3. 1,20 × 0,80 = 0,96: caiu **4%**.
| Sequência | Fator | Total |
| +10% e +10% | 1,21 | +21% |
| −10% e −10% | 0,81 | −19% |
| +50% e −50% | 0,75 | −25% |
ex: R$ 100 sobem para 120. Os 20% de desconto são sobre 120: tiram 24. Sobram 96.
! "Subiu 20 e caiu 20, ficou igual."
= Cada porcentagem olha para o valor novo.
@ant|Achar o valor de antes
**Divida pelo fator.**
1. Paguei 80 com 20% de desconto.
2. 80 é 80% do preço.
3. 80 ÷ 0,80 = **100**.
| Situação | Conta |
| Depois de −20% deu 80 | 80 ÷ 0,80 = 100 |
| Depois de +25% deu 100 | 100 ÷ 1,25 = 80 |
ex: Etiqueta rasgada: só sei o preço final e o desconto.
! Somar 20% a 80: daria 96, errado, porque os 20% eram sobre 100.
= Para voltar, divide.
@pp|Ponto percentual
Alíquota foi de 12% para 18%:
1. Diferença: 18 − 12 = **6 pontos** percentuais.
2. Aumento relativo: 6 ÷ 12 = 0,5 = **50%**.
| Pergunta | Resposta |
| Quantos pontos? | 6 |
| Quantos por cento? | 50% |
ex: Num imposto sobre 1.000: antes 120, agora 180. São 60 a mais, metade dos 120.
! "A alíquota subiu 6%." Subir 6% seria ir a 12,72%.
= Ponto é subtração; por cento é divisão.
@luc|Lucro sobre custo ou sobre venda
Custo 80, venda 100, lucro 20.
| Base | Conta | Resultado |
| Custo | 20 ÷ 80 | 25% |
| Venda | 20 ÷ 100 | 20% |
Para achar o preço com lucro de 20% **sobre a venda**:
1. O custo é 80% da venda.
2. 80 ÷ 0,80 = **100**.
ex: O mesmo lucro parece maior quando comparado com o número menor.
! Fazer 80 × 1,20 = 96 quando a questão diz "sobre a venda".
= Olhe a palavra depois de "sobre".
@den|Imposto por dentro
O imposto faz parte do próprio preço.
1. Sem imposto: 820. Alíquota: 18%.
2. 820 é 82% do preço final.
3. 820 ÷ 0,82 = **1.000**.
4. Imposto: 180. Confere: 18% de 1.000.
| Forma | Imposto |
| Por fora: 820 × 18% | 147,60 |
| Por dentro | 180 |
ex: 180 sobre 820 dá 21,95%: é o peso real para quem compra.
! Multiplicar por 1,18.
= Por dentro, divide por 1 menos a alíquota.
@tor|Torneiras e trabalho conjunto
Some o que cada uma faz **em uma hora**, não os tempos.
1. A enche em 6 h: 1/6 por hora.
2. B em 3 h: 1/3 = 2/6.
3. Juntas: 3/6 = 1/2 por hora.
4. Tempo: 1 ÷ 1/2 = **2 h**.
| Com ralo | Conta |
| Ralo esvazia em 4 h | 1/2 − 1/4 = 1/4 |
| Tempo | 4 h |
ex: Atalho para duas: (6 × 3) ÷ (6 + 3) = 2.
! Tirar a média: (6 + 3) ÷ 2 = 4,5. Juntas não podem demorar mais que a mais rápida.
= Soma por hora, depois vira.
@mis|Mistura: siga o que não muda
40 litros com 25% de álcool; põe 10 de água.
1. Álcool: 40 × 0,25 = 10 litros. Não muda.
2. Novo total: 50.
3. 10 ÷ 50 = **20%**.
| Item | Antes | Depois |
| Álcool | 10 | 10 |
| Total | 40 | 50 |
| Parte | 25% | 20% |
ex: Botar água no suco não tira o suco: só espalha.
Tirar água faz o contrário: divida a parte fixa pelo novo percentual.
! Fazer 25% − 10%.
= A parte fixa manda.
? 100 kg de fruta com 90% de água secam até 80% de água. Quanto pesam? => Polpa: 10 kg, agora 20% do total. 10 ÷ 0,20 = 50 kg.
`);
  P("MAT.jsimp", `
@jur|Juros simples
**J = C × i × n.** Todo mês rende o mesmo valor, porque só o capital inicial rende.
1. 2.000 a 3% ao mês.
2. Um mês: 2.000 × 0,03 = 60.
3. Cinco meses: 60 × 5 = **300**.
| Mês | Juros | Saldo |
| 1 | 60 | 2.060 |
| 2 | 60 | 2.120 |
| 5 | 60 | 2.300 |
ex: Aluguel de dinheiro com preço fixo por mês.
! Calcular o juro do 2º mês sobre 2.060. Isso é composto.
= Um mês vezes o número de meses.
@mon|Montante
**M = C + J = C × (1 + i × n).**
1. i × n = 0,03 × 5 = 0,15.
2. 1 + 0,15 = 1,15.
3. 2.000 × 1,15 = **2.300**.
Achar o que falta:
| Quero | Conta |
| Capital | 2.300 ÷ 1,15 = 2.000 |
| Taxa | (2.300 ÷ 2.000 − 1) ÷ 5 = 3% |
| Prazo | 0,15 ÷ 0,03 = 5 |
ex: Quanto pago no fim, juntando o que peguei e o aluguel do dinheiro.
! Responder o montante quando pedem os juros.
= Juro é a parte; montante é o todo.
? Em quantos meses um capital dobra a 4% ao mês, simples? => J = C: 0,04 × n = 1; n = 25.
@uni|Taxa e prazo na mesma unidade
| Tenho | Vira |
| 12% ao ano, em meses | 1% ao mês |
| 2% ao mês, em anos | 24% ao ano |
| 45 dias, em meses | 1,5 mês |
1. 1.200 a 12% ao ano por 45 dias.
2. 1% ao mês × 1,5 = 1,5%.
3. 1.200 × 0,015 = **18**.
ex: Não dá para somar metros com quilômetros.
Dividir e multiplicar a taxa assim só vale no **simples**.
! Multiplicar 12% por 45.
= Antes da conta, iguale a unidade.
@com|Ano comercial e exato
| Tipo | Mês | Ano |
| Comercial | 30 | 360 |
| Exato | O do calendário | 365 ou 366 |
1. 10.000 a 18% ao ano, 73 dias.
2. Exato: 10.000 × 0,18 × 73 ÷ 365 = **360**.
3. Comercial: 10.000 × 0,18 × 73 ÷ 360 = **365**.
ex: Dividir por 360 dá um pouco mais de juro por dia.
Sem indicação na questão, use o comercial.
! Contar os dias pelo calendário e dividir por 360 sem que se peça: esse é o juro bancário, um terceiro tipo.
= 30 e 360, salvo aviso.
@cmp|Simples contra composto
Taxa de 10% ao mês sobre 100:
| Prazo | Simples | Composto |
| Meio mês | 105,00 | 104,88 |
| 1 mês | 110 | 110 |
| 2 meses | 120 | 121 |
ex: O composto ganha com o tempo, porque o juro também rende. Antes de fechar um mês, ele ainda não ganhou nada com isso.
! "O composto sempre rende mais." Com menos de um período, não.
= Antes de 1, simples; em 1, empate; depois, composto.
@rac|Desconto racional (por dentro)
É o juro ao contrário: a taxa incide sobre o valor **de hoje**.
**A = N ÷ (1 + i × n).**
1. Título de 1.100, 2% ao mês, 5 meses.
2. 1 + 0,10 = 1,10.
3. 1.100 ÷ 1,10 = **1.000**. Desconto: 100.
4. Confere: 1.000 + 10% = 1.100.
| Nome | Outro nome |
| Racional | Por dentro, verdadeiro |
| Comercial | Por fora, bancário |
ex: Quanto preciso ter hoje para virar 1.100?
! Multiplicar por 0,90: isso é o comercial.
= Racional divide.
@cml|Desconto comercial (por fora)
A taxa incide sobre o valor **do título**.
**A = N × (1 − d × n).**
1. 1.100 × 10% = 110 de desconto.
2. Recebe 1.100 − 110 = **990**.
| Tipo | Desconto | Recebe |
| Racional | 100 | 1.000 |
| Comercial | 110 | 990 |
Relação: 100 × 1,10 = 110.
ex: O banco calcula sobre o número maior, então tira mais.
! Prazo muito longo dá valor negativo: 2% por 60 meses tiraria 120%. É o absurdo do método.
= Comercial tira do valor cheio.
@efe|Taxa efetiva do desconto comercial
Quanto custou de verdade sobre o que **entrou no bolso**.
1. Recebeu 990. Custo: 110.
2. 110 ÷ 990 = 11,11% em 5 meses.
3. ÷ 5 = **2,22%** ao mês.
| Taxa | Base |
| Anunciada 2% | 1.100, que você não recebeu |
| Efetiva 2,22% | 990, que recebeu |
ex: O banco diz 2%, mas você usou menos dinheiro do que ele fez as contas.
! Responder 2%.
= Custo dividido pelo que recebi.
? Título de 1.000 descontado por fora a 5% ao mês, 2 meses. Taxa efetiva mensal? => Recebe 900. 100 ÷ 900 = 11,11%; ÷ 2 = 5,56%.
@med|Prazo, taxa e capital médios
Média **ponderada**: pese pelo que não está sendo perguntado.
1. 1.000 por 2 meses: 1.000 × 2 = 2.000.
2. 3.000 por 4 meses: 12.000.
3. Soma 14.000 ÷ 4.000 = **3,5 meses**.
| Pede | Pesos |
| Prazo médio | Capital × taxa |
| Taxa média | Capital × prazo |
ex: O prazo médio puxa para 4, porque mais dinheiro ficou 4 meses.
! Média simples: (2 + 4) ÷ 2 = 3.
= Quem tem mais dinheiro puxa a média.
`);
  P("MAT.jcomp", `
@m|Montante composto
**M = C × (1 + i)ⁿ.** O juro de cada mês entra no bolo e rende também.
1. 1.000 a 10%.
2. Mês 1: 1.000 × 1,1 = 1.100.
3. Mês 2: 1.100 × 1,1 = **1.210**.
| Mês | Juro | Saldo |
| 1 | 100 | 1.100 |
| 2 | 110 | 1.210 |
| 3 | 121 | 1.331 |
ex: Bola de neve: quanto maior, mais neve gruda.
! Fazer 10% × 2 = 20% e responder 1.200.
= Multiplica pelo fator uma vez por mês.
? 2.000 a 5% ao mês por 2 meses. => 2.000 × 1,1025 = 2.205.
@comp|Quando o simples ganha
| Prazo em relação ao período | Maior |
| Menor que 1 | Simples |
| Igual a 1 | Empate |
| Maior que 1 | Composto |
1. 21% ao mês por meio mês, sobre 100.
2. Simples: 100 × 1,105 = 110,50.
3. Composto: 100 × √1,21 = 100 × 1,1 = **110,00**.
ex: Quem paga atraso de poucos dias prefere o composto; de vários meses, o simples.
! "O composto é sempre maior."
= A bola de neve precisa de tempo.
@nom|Taxa nominal: não use direto
É a que vem com **duas unidades diferentes**: "24% ao ano, capitalização mensal".
1. Quantas capitalizações no ano? 12.
2. 24 ÷ 12 = **2% ao mês**: essa é a efetiva.
3. Trabalhe com 2% e o prazo em meses.
| Anúncio | Efetiva do período |
| 24% ao ano, mensal | 2% ao mês |
| 40% ao ano, semestral | 20% ao semestre |
| 12% ao ano, trimestral | 3% ao trimestre |
ex: O nome de fachada e o preço real no caixa.
! Usar raiz aqui. Da nominal para o período **divide-se**.
= Duas unidades: divida primeiro.
@efe|Taxa efetiva do ano
40% ao ano com capitalização semestral:
1. Por semestre: 40 ÷ 2 = 20%.
2. No ano, dois semestres: 1,2 × 1,2 = 1,44.
3. Efetiva: **44%**.
| Capitaliza | Efetiva de 40% |
| Uma vez | 40% |
| Duas vezes | 44% |
| Quatro (10% cada) | 46,41% |
ex: Quanto mais vezes o juro entra no saldo, mais rende.
! Responder 40%.
= Divide, depois potência.
? 20% ao ano, capitalização semestral. Efetiva anual? => 10% ao semestre; 1,1² = 1,21; 21%.
@equi|Taxas equivalentes
Dão o **mesmo montante** no mesmo prazo.
1. 10% ao mês por 2 meses: 1,1² = 1,21.
2. Equivale a **21% ao bimestre**.
| Regime | 10% ao mês em 2 meses |
| Simples (proporcional) | 20% |
| Composto (equivalente) | 21% |
ex: Subir dois degraus de 10% ou um de 21%: chega ao mesmo andar.
! Chamar proporcional de equivalente no composto. Só no simples elas coincidem.
= Mesmo dinheiro no fim.
@raiz|Para período menor: raiz
21% ao bimestre, quanto ao mês?
1. Fator do bimestre: 1,21.
2. São dois meses: raiz quadrada.
3. √1,21 = 1,10: **10%** ao mês.
| Direção | Operação |
| Período maior | Potência |
| Período menor | Raiz |
ex: Desmontar o prédio em andares iguais: o fator de cada um, multiplicado, dá o total.
! Dividir 21 por 2 e responder 10,5%.
= Crescer é potência, encolher é raiz.
? 44% em 2 anos equivale a quanto por ano? => √1,44 = 1,2: 20%.
@vp|Trazer para hoje
**Valor hoje = valor futuro ÷ (1 + i)ⁿ.**
1. 1.210 daqui a 2 meses, 10%.
2. 1,1² = 1,21.
3. 1.210 ÷ 1,21 = **1.000**.
| Movimento | Conta |
| Para frente | Multiplica |
| Para trás | Divide |
ex: Quanto preciso guardar hoje para ter 1.210?
Para comparar propostas, leve tudo à mesma data: 550 em 1 mês e 605 em 2 meses valem hoje 500 cada um.
! Descontar 20% de 1.210.
= Voltar no tempo divide.
@drac|Desconto racional composto
É o valor presente com outro nome.
1. N = 1.210, 10%, 2 meses.
2. A = 1.210 ÷ 1,21 = 1.000.
3. Desconto: **210**.
| Símbolo | Significa |
| N | Valor no vencimento |
| A | Valor pago hoje |
| D | N − A |
ex: O desconto é o juro que os 1.000 renderiam.
Quando a questão não diz o tipo e o regime é composto, em geral é o **racional**.
! Responder A quando pedem D.
= Divide pelo fator.
@dcom|Desconto comercial composto
**A = N × (1 − d)ⁿ.**
1. 1º mês: 1.210 × 0,90 = 1.089.
2. 2º mês: 1.089 × 0,90 = **980,10**.
3. Desconto: 1.210 − 980,10 = 229,90.
| Tipo | A | Desconto |
| Racional | 1.000 | 210 |
| Comercial | 980,10 | 229,90 |
ex: Dois descontos seguidos de 10% numa vitrine. É a mesma conta da depreciação por taxa fixa.
! Tirar 20% de uma vez: 968.
= Comercial multiplica pelo que sobra.
@dequi|Igualar desconto e juro
**1 + i = 1 ÷ (1 − d).**
1. Desconto comercial de 20%.
2. Título de 100: recebe 80.
3. Juro sobre 80: 20 ÷ 80 = **25%**.
| d | i |
| 10% | 11,11% |
| 20% | 25% |
| 50% | 100% |
ex: Desconto olha para o valor grande; juro, para o pequeno. Por isso i é sempre maior.
Para saber a conta sem fórmula, use um título de 100.
! Responder que as taxas são iguais.
= Invente 100 e calcule sobre o que recebeu.
`);
  P("MAT.desc", `
@pos|Média, mediana, moda
Dados: 4, 9, 2, 6, 4.
1. **Ordene**: 2, 4, 4, 6, 9.
2. Média: soma 25 ÷ 5 = **5**.
3. Mediana: o do meio, 3º: **4**.
4. Moda: o que mais aparece: **4**.
| Quantidade | Mediana |
| Ímpar | O do meio |
| Par | Média dos dois do meio |
ex: 2, 4, 6, 9: mediana (4 + 6) ÷ 2 = 5.
! Pegar o do meio sem ordenar.
! Pode haver duas modas ou nenhuma.
= Divide, ordena, repete.
@var|Variância
Mede o quanto os números se **espalham** em volta da média.
1. Média: 5.
2. Diferenças: −3, −1, −1, 1, 4.
3. Quadrados: 9, 1, 1, 1, 16. Soma 28.
4. População: 28 ÷ 5 = **5,6**.
5. Amostra: 28 ÷ 4 = **7**.
| Medida | Unidade |
| Variância | Ao quadrado |
| Desvio padrão (raiz) | A mesma dos dados |
Atalho: média dos quadrados menos quadrado da média: 30,6 − 25 = 5,6.
ex: Dois alunos com média 7: um tira sempre 7, o outro 4 e 10. A variância os separa.
! Dividir por n quando a questão fala em **amostra**.
= Amostra tira 1.
@cv|Coeficiente de variação
**Desvio ÷ média.** Compara o espalhamento de coisas de tamanho diferente.
| Grupo | Média | Desvio | CV |
| Salários | 5.000 | 500 | 10% |
| Idades | 40 | 8 | 20% |
As idades variam **mais**, embora 8 seja menor que 500.
ex: Errar 1 kg ao pesar um boi é pouco; ao pesar um gato, é muito.
Não tem unidade: some anos, reais ou quilos.
! Comparar só os desvios.
= Erro proporcional ao tamanho.
@som|Somar o mesmo a todos
| Medida | Com +100 |
| Média, mediana, moda | +100 |
| Desvio, variância, amplitude | **Igual** |
1. 2, 4, 6: média 4, amplitude 4.
2. +10: 12, 14, 16: média 14, amplitude 4.
ex: Todo mundo subiu um degrau: a distância entre as pessoas não mudou.
O coeficiente de variação **cai**, porque a média cresceu e o desvio não.
! Somar 100 também ao desvio.
= Andar junto não espalha.
@mul|Multiplicar todos por k
| Medida | Com ×1,1 |
| Média, mediana, moda | ×1,1 |
| Desvio | ×1,1 |
| Variância | ×**1,21** |
| Coeficiente de variação | Igual |
1. 2, 4, 6 vezes 2: 4, 8, 12.
2. Desvio dobra. Variância quadruplica.
ex: Aumento de 10% a todos: quem ganha mais recebe mais reais, então a distância cresce.
Multiplicar por −2: o desvio fica ×2, porque nunca é negativo.
! Multiplicar a variância por k.
= Variância é ao quadrado: k ao quadrado.
@ext|Quem resiste ao valor extremo
Salários (mil): 2, 2, 3, 3, 40.
1. Média: 50 ÷ 5 = **10**.
2. Mediana: **3**.
| Medida | Sofre com extremo? |
| Média | Muito |
| Desvio | Muito |
| Mediana | Quase nada |
| Moda | Quase nada |
ex: Um milionário entra no ônibus: a média de renda dispara, mas o passageiro típico é o mesmo.
! Usar a média para descrever a renda "típica".
= Mediana não se assusta.
@ass|Assimetria
A média vai para o lado da **cauda**, porque é puxada pelos extremos.
| Cauda | Nome | Ordem |
| Direita | Positiva | Moda menor, mediana, média maior |
| Nenhuma | Simétrica | Iguais |
| Esquerda | Negativa | Média menor, mediana, moda maior |
1. Média 10, mediana 3.
2. Média maior: cauda à direita, positiva.
ex: Renda: muitos ganham pouco, poucos ganham muito. A cauda vai para os ricos, à direita.
! Achar que o nome vem de onde está o "monte". Vem da cauda.
= Siga a média: ela aponta a cauda.
@box|Valor atípico no boxplot
1. Q1 = 10, Q3 = 20.
2. Intervalo interquartil: 10.
3. 1,5 × 10 = 15.
4. Limites: 10 − 15 = **−5** e 20 + 15 = **35**.
5. 40 está fora: atípico.
| Parte do desenho | É |
| Caixa | De Q1 a Q3: 50% do meio |
| Traço dentro | Mediana |
| Pontos soltos | Atípicos |
ex: A cerca do quintal: quem está do lado de fora chama a atenção.
! Contar 1,5 a partir da **mediana**. É a partir dos quartis.
! Achar que o traço da caixa é a média.
= Uma caixa e meia para cada lado.
@har|Velocidade média: harmônica
Ida a 60 km/h, volta a 40, mesma distância.
1. Suponha 120 km.
2. Ida: 2 h. Volta: 3 h.
3. 240 km ÷ 5 h = **48 km/h**.
| Média | De 60 e 40 |
| Aritmética | 50 |
| Geométrica | 48,99 |
| Harmônica | 48 |
ex: Você passa mais tempo na velocidade baixa, então ela pesa mais.
Com dois valores: 2 × 60 × 40 ÷ 100 = 48.
! Responder 50.
! Se fosse o mesmo **tempo** em cada velocidade, aí seria 50.
= Mesma distância, harmônica.
@his|Histograma e gráfico de barras
| Ponto | Histograma | Barras |
| Dado | Número contínuo | Categoria |
| Barras | **Juntas** | Separadas |
| O que conta | A **área** | A altura |
| Exemplo | Idade por faixa | Cor do carro |
ex: Idade não tem buraco entre 29 e 30; "azul" e "preto" não têm ordem nem meio.
Se as faixas têm larguras diferentes, compare a área, não a altura.
! Dizer que histograma serve para categorias.
= Contínuo gruda.
`);
  P("MAT.comb", `
@mult|Multiplicar ou somar
| Palavra | Situação | Conta |
| **E** | Etapas em sequência | Multiplica |
| **OU** | Um caminho ou outro | Soma |
1. 3 camisas **e** 4 calças: 3 × 4 = 12.
2. 3 ônibus **ou** 2 trens: 3 + 2 = 5.
3. Mistura: ida (3 ou 2) e volta (3 ou 2): 5 × 5 = 25.
ex: Para cada camisa, há 4 calças possíveis: desenhe os galhos.
! Somar 3 + 4 = 7 no caso das roupas.
= E multiplica, OU soma.
@fat|Fatorial
Multiplique descendo até 1.
| n | n! |
| 0 | **1** |
| 3 | 6 |
| 4 | 24 |
| 5 | 120 |
| 6 | 720 |
Para dividir, abra o maior até encontrar o menor:
1. 10! ÷ 8! = 10 × 9 × 8! ÷ 8!.
2. Corta 8!: 10 × 9 = **90**.
ex: 0! = 1 porque há um único jeito de arrumar uma mesa vazia: não fazer nada.
! Cortar 10!/8! como 10/8.
! 3! + 2! não é 5!: 6 + 2 = 8.
= Abra o maior e corte.
@perm|Permutação: todos em fila
**n!**
1. 5 pessoas na fila.
2. 1º lugar: 5 opções. 2º: 4. 3º: 3. 4º: 2. 5º: 1.
3. 5 × 4 × 3 × 2 × 1 = **120**.
| Com condição | Conta |
| Ana na frente | 4! = 24 |
| Ana nas pontas | 2 × 4! = 48 |
ex: Quantas ordens para ler 5 livros?
! Fazer 5 × 5 × 5 × 5 × 5. A pessoa já colocada não volta.
= Uso todos e a ordem importa.
@rep|Letras repetidas
Divida pelo fatorial de cada repetição.
1. ARARA: 5 letras, 5! = 120.
2. A aparece 3 vezes: 3! = 6.
3. R aparece 2: 2! = 2.
4. 120 ÷ (6 × 2) = **10**.
| Palavra | Conta | Total |
| CASA | 4!/2! | 12 |
| ARARA | 5!/(3!2!) | 10 |
| BANANA | 6!/(3!2!) | 60 |
ex: Trocar um A por outro A não cria palavra nova: por isso se divide.
! Dividir pela **soma** (6 + 2).
= Iguais não contam troca.
@circ|Roda
**(n − 1)!**
1. 5 pessoas em mesa redonda.
2. Girar todos uma cadeira dá a mesma roda.
3. Fixe uma pessoa e permute as outras 4: 4! = **24**.
| Arrumação | 5 pessoas |
| Fila | 120 |
| Roda | 24 |
ex: O que importa é quem está ao seu lado, não o número da cadeira.
! Se as cadeiras forem **numeradas**, volta a ser fila: 120.
= Fixa um, arruma o resto.
@arr|Arranjo: parte, com ordem
1. Presidente e vice entre 10.
2. Presidente: 10 opções. Vice: 9.
3. 10 × 9 = **90**.
| Teste | Resposta |
| Troque Ana e Beto | Ana presidente é diferente de Beto presidente |
| Conclusão | A ordem importa |
ex: Pódio de uma corrida: ouro e prata não se trocam.
Não precisa de fórmula: ande com o princípio multiplicativo.
! Dividir por 2: isso é para comissão sem cargos.
= Cargo, posição, senha: ordem importa.
@comb|Combinação: parte, sem ordem
1. Comissão de 2 entre 10.
2. Com ordem: 10 × 9 = 90.
3. Cada dupla foi contada 2 vezes: Ana e Beto, Beto e Ana.
4. 90 ÷ 2 = **45**.
| Escolho | Conta |
| 2 de 10 | 45 |
| 3 de 8 | 8 × 7 × 6 ÷ 6 = 56 |
| 8 de 10 | O mesmo que 2 de 10: 45 |
ex: Salada de 3 frutas: a ordem de cortar não muda a salada.
! Esquecer de dividir por p!.
= Desce p números e divide por p!.
? Quantos apertos de mão entre 12 pessoas? => 12 × 11 ÷ 2 = 66.
@pelo|"Pelo menos um"
**Total − nenhum.**
1. Comissão de 3 entre 5 homens e 4 mulheres, com ao menos uma mulher.
2. Total: C(9,3) = 9 × 8 × 7 ÷ 6 = 84.
3. Nenhuma mulher: C(5,3) = 10.
4. 84 − 10 = **74**.
| Caminho longo | Conta |
| 1 mulher | 4 × 10 = 40 |
| 2 mulheres | 6 × 5 = 30 |
| 3 mulheres | 4 |
| Soma | 74 |
ex: Mais fácil contar os dias em que ninguém ligou do que todas as ligações.
! Escolher uma mulher (4) e depois 2 quaisquer (28): 112. Conta repetido.
= Tudo menos o que não serve.
@junto|Juntos e separados
5 pessoas, Ana e Beto **juntos**:
1. Amarre os dois: viram um bloco. São 4 "peças".
2. 4! = 24.
3. Dentro do bloco: Ana-Beto ou Beto-Ana: 2.
4. 24 × 2 = **48**.
Separados: 120 − 48 = **72**.
| Pede | Conta |
| Juntos em certa ordem | 24 |
| Juntos | 48 |
| Separados | 72 |
ex: Duas pessoas de mãos dadas ocupam um lugar só na fila.
! Esquecer a troca dentro do bloco.
= Amarra, arruma e troca por dentro.
@senha|Senhas
| Senha de 4 dígitos | Conta | Total |
| Pode repetir | 10 × 10 × 10 × 10 | 10.000 |
| Sem repetir | 10 × 9 × 8 × 7 | 5.040 |
| Não começa com 0, pode repetir | 9 × 10 × 10 × 10 | 9.000 |
Com restrição, comece pela casa mais difícil:
1. Número par de 3 algarismos distintos, com 1 a 5.
2. Última casa: 2 ou 4: 2 opções.
3. Primeira: 4. Segunda: 3.
4. 2 × 4 × 3 = **24**.
ex: Preencha primeiro a vaga que quase ninguém pode ocupar.
! Deixar a restrição para o fim.
= Difícil primeiro.
`);
  P("MAT.prob", `
@uniao|A ou B
**P(A) + P(B) − P(os dois).**
1. Baralho de 52: copas 13, reis 4.
2. O rei de copas está nos dois grupos: contado 2 vezes.
3. 13 + 4 − 1 = 16.
4. 16 ÷ 52 = **4/13**.
| Eventos | Conta |
| Com parte comum | Soma menos a comum |
| Sem parte comum | Só soma |
ex: Quem gosta de café ou de chá: quem gosta dos dois não pode ser contado duas vezes.
! Esquecer de tirar a parte comum.
= Soma e tira o repetido.
? 60% leem jornal, 50% leem revista, 30% leem os dois. Quantos leem ao menos um? => 60 + 50 − 30 = 80%.
@indep|Independentes: multiplica
Um **não muda** a chance do outro.
1. Cara na 1ª moeda: 1/2.
2. Cara na 2ª: 1/2.
3. As duas: 1/2 × 1/2 = **1/4**.
| Situação | Independentes? |
| Duas moedas | Sim |
| Duas cartas, com reposição | Sim |
| Duas cartas, sem reposição | Não |
Teste: P(A e B) = P(A) × P(B)? Se der igual, são.
ex: A moeda não lembra do que saiu antes.
! Achar que depois de 5 caras a coroa "está para vir". A chance continua 1/2.
= Sem memória, multiplica.
@excl|Exclusivo não é independente
| Palavra | Significa |
| Exclusivos | **Não podem** ocorrer juntos |
| Independentes | Um **não influi** no outro |
1. Cara e coroa na mesma moeda.
2. Saiu cara: a chance de coroa cai a **zero**.
3. Um influiu muito no outro: são dependentes.
ex: Estar em Goiânia e em Recife no mesmo instante: saber de um decide o outro.
! Tratar as duas palavras como sinônimas. A banca adora.
= Se um proíbe o outro, há influência.
@cond|Condicional: o mundo encolheu
**P(A dado B) = P(A e B) ÷ P(B).**
1. Dado: saiu par.
2. O novo mundo: 2, 4, 6.
3. Chance de ser 2: **1/3**.
| Pergunta | Total |
| Chance de sair 2 | 6 |
| Chance de sair 2, sabendo que é par | 3 |
ex: Procurar as chaves: se já sei que estão na cozinha, esqueço os outros cômodos.
Palavras que avisam: "sabendo que", "dado que", "entre os que".
! Continuar dividindo por 6.
! Trocar a ordem: P(A dado B) não é P(B dado A).
= Divida pelo novo total.
@um|Pelo menos um
**1 − nenhum.**
1. Três moedas, ao menos uma cara.
2. Nenhuma cara: 1/2 × 1/2 × 1/2 = 1/8.
3. 1 − 1/8 = **7/8**.
| Exemplo | Conta |
| 2 dados, ao menos um 6 | 1 − 25/36 = 11/36 |
| 2 notas com 10% de erro cada | 1 − 0,81 = 19% |
ex: Chance de alguém esquecer a chave: calcule a de ninguém esquecer e tire de 100%.
! Somar as chances: 10% + 10% = 20%.
= Tudo menos nenhum.
@repo|Com ou sem reposição
Urna: 3 azuis, 2 verdes. Duas azuis:
| Modo | 1ª | 2ª | Total |
| Com reposição | 3/5 | 3/5 | 36% |
| Sem reposição | 3/5 | **2/4** | 30% |
Uma de cada, sem repor:
1. Azul e depois verde: 3/5 × 2/4 = 30%.
2. Verde e depois azul: 2/5 × 3/4 = 30%.
3. Soma: **60%**.
ex: Tirou um bombom da caixa e comeu: sobrou um a menos.
! Esquecer da outra ordem e responder 30%.
= Sem repor, tira um de cima e um de baixo.
@bayes|Bayes sem fórmula: conte em 1.000
| Empresa | Quantas | Com erro |
| Pequena (80%, erro 5%) | 800 | 40 |
| Grande (20%, erro 20%) | 200 | 40 |
1. Total com erro: 80.
2. Chance de erro: 80 ÷ 1.000 = **8%**.
3. Achou erro. Chance de ser grande: 40 ÷ 80 = **50%**.
ex: As grandes são poucas, mas erram mais: por isso são metade dos erros.
! Responder 20%, que é a chance de uma grande **ter** erro. A pergunta é a contrária.
= Do resultado para a causa: conte e divida.
? 1% tem a doença; o teste acusa 90% dos doentes e 9% dos sãos. Deu positivo: chance de estar doente? => Em 1.000: 9 doentes e 89 sãos positivos. 9 ÷ 98 ≈ 9%.
@bin|Binomial
Repete-se n vezes; só há **sim ou não**; chance fixa.
1. 3 moedas, exatamente 2 caras.
2. Um caminho, cara-cara-coroa: 1/2 × 1/2 × 1/2 = 1/8.
3. Quantos caminhos? C(3,2) = 3.
4. 3 × 1/8 = **3/8**.
| Medida | Fórmula | 100 moedas |
| Média | n × p | 50 |
| Variância | n × p × (1 − p) | 25 |
| Desvio | raiz | 5 |
ex: Conferir 100 notas e contar quantas têm erro.
! Esquecer de multiplicar pelo número de caminhos.
= Um caminho vezes quantos caminhos.
@norm|Curva normal
**Z = (X − média) ÷ desvio**: a quantos desvios está da média.
1. Média 100, desvio 10. X = 119,6.
2. Z = 19,6 ÷ 10 = 1,96.
3. Entre −1,96 e 1,96 há 95%.
4. Sobram 5%, metade de cada lado: acima, **2,5%**.
| Até | Dentro |
| 1 desvio | 68% |
| 1,96 | 95% |
| 3 | 99,7% |
ex: Altura das pessoas: a maioria perto da média, poucos gigantes, poucos muito baixos.
É simétrica: média = mediana = moda.
! Responder 5% para um lado só.
= Subtrai, divide, olha a tabela.
@esp|Valor esperado
Média do que se ganha **se repetir muitas vezes**.
1. Ganha 10 com 30%: 10 × 0,30 = 3.
2. Perde 2 com 70%: −2 × 0,70 = −1,40.
3. Soma: **1,60** por jogada.
| Resultado | Leitura |
| Positivo | Compensa no longo prazo |
| Zero | Jogo justo |
| Negativo | Perde, como na loteria |
ex: Em 100 jogadas, espera ganhar uns R$ 160, mesmo que em cada uma nunca saia 1,60.
! Esquecer o sinal negativo da perda.
= Valor vezes chance, e soma.
`);
  P("MAT.amort", `
@pre|O que há na prestação
**Prestação = amortização + juros.**
1. Deve 1.000 a 2%. Paga 270.
2. Juros: 1.000 × 2% = 20.
3. Amortização: 270 − 20 = 250.
4. Nova dívida: 1.000 − 250 = **750**.
| Parte | Diminui a dívida? |
| Amortização | Sim |
| Juros | Não |
ex: Parte paga o aluguel do dinheiro; só o resto devolve o dinheiro.
! Fazer 1.000 − 270 = 730.
= Só a amortização mata a dívida.
@jur|Juros sobre o saldo anterior
1. Saldo no fim do mês 1: 750.
2. Juros do mês 2: 750 × 2% = **15**.
| Mês | Saldo antes | Juros |
| 1 | 1.000 | 20 |
| 2 | 750 | 15 |
| 3 | 500 | 10 |
ex: Você paga aluguel só pelo dinheiro que **ainda está** com você.
! Calcular sempre sobre os 1.000 iniciais.
! Usar o saldo **depois** do pagamento do próprio mês.
= Saldo de ontem, juro de hoje.
@sac|SAC: amortização constante
1.000 em 4 meses a 2%:
1. Amortização: 1.000 ÷ 4 = 250, sempre.
2. Juros: 20, 15, 10, 5.
3. Prestações: 270, 265, 260, 255.
Saldo depois de k parcelas: 1.000 − k × 250.
| Pede | Atalho |
| Juros do mês 3 | 2% × (1.000 − 500) = 10 |
| Prestação do mês 3 | 250 + 10 = 260 |
ex: Descer uma escada com degraus iguais.
! Descontar 3 parcelas para achar o juro do mês 3. São **2**, as já pagas.
= Divide a dívida; juros caem.
? 12.000 em 12 meses, SAC, 1%. Prestação do 5º mês? => Amortiza 1.000. Saldo antes: 8.000. Juros 80. 1.080.
@pri|Price: prestação constante
**P = D × i ÷ [1 − 1 ÷ (1 + i)ⁿ].**
1. 1.000 a 2%, 4 meses.
2. 1,02 elevado a 4 = 1,0824.
3. 1 ÷ 1,0824 = 0,92385.
4. 1 − 0,92385 = 0,07615.
5. 20 ÷ 0,07615 = **262,62**.
| Mês | Juros | Amortiza |
| 1 | 20,00 | 242,62 |
| 2 | 15,15 | 247,48 |
| 4 | 5,15 | 257,47 |
ex: Boleto igual todo mês; por dentro, o juro diminui e a devolução cresce.
! Dizer que no Price a amortização é constante.
= Price, preço fixo.
@tot|Onde se paga mais juros
| Sistema | Juros totais | 1ª prestação |
| SAC | 50,00 | 270,00 |
| Price | 50,50 | 262,62 |
| Americano | 80,00 | 20,00 |
Por quê: quem amortiza **mais cedo** fica menos tempo com o dinheiro alheio.
ex: Devolver o carro alugado aos poucos custa mais se você demora a devolver o primeiro.
No SAC, total de juros: i × D × (n + 1) ÷ 2 = 0,02 × 1.000 × 2,5 = 50.
! Achar que a primeira parcela menor significa custo menor.
= Devolve devagar, paga mais.
@cai|Quanto cai a prestação no SAC
**i × amortização**, sempre igual.
1. 2% × 250 = **5** por mês.
2. 270, 265, 260, 255.
| Prestação do mês k | Conta |
| Geral | 1ª − (k − 1) × 5 |
| 4ª | 270 − 15 = 255 |
ex: Todo mês você devolve 250, então deixa de pagar 2% sobre esses 250.
É uma progressão aritmética decrescente.
! Usar k no lugar de k − 1.
= Queda = taxa vezes amortização.
@amo|Amortização no Price cresce
**× (1 + i)** por mês.
1. 1ª: 262,62 − 20 = 242,62.
2. 2ª: 242,62 × 1,02 = **247,47** (247,48 na tabela, por arredondamento).
| Sistema | Amortização |
| SAC | Igual |
| Price | Cresce ×(1 + i) |
ex: Parcela fixa e juro caindo: o que o juro larga, a amortização pega.
! Dizer que cresce somando valor fixo (aritmética). É multiplicando (geométrica).
= Price multiplica, SAC repete.
@ame|Sistema americano
Só juros durante o prazo; o principal inteiro no **fim**.
| Mês | Paga | Deve |
| 1 | 20 | 1.000 |
| 2 | 20 | 1.000 |
| 3 | 20 | 1.000 |
| 4 | 1.020 | 0 |
ex: Aluga o dinheiro e devolve tudo no último dia.
Costuma vir com um **fundo**: a pessoa guarda por fora para ter os 1.000 no final.
! Pensar que o saldo cresce. Ele fica parado, porque os juros são pagos.
= Juro no caminho, principal no fim.
@mis|Sistema misto (SAM)
**Média** das prestações de SAC e Price.
1. 1ª no SAC: 270. No Price: 262,62.
2. (270 + 262,62) ÷ 2 = **266,31**.
| Mês | SAC | Price | Misto |
| 1 | 270 | 262,62 | 266,31 |
| 4 | 255 | 262,62 | 258,81 |
ex: Meio-termo: começa mais alto que o Price e cai mais devagar que o SAC.
Juros, amortização e saldo também são as médias.
! Tirar a média das taxas.
= Metade de cada um.
@sal|Metade do prazo não é metade da dívida
Depois de 2 das 4 parcelas:
| Sistema | Ainda deve |
| SAC | 500,00 |
| Price | **509,90** |
Por quê: no Price, no começo a parcela é mais juro que devolução.
1. O saldo é o valor de hoje das parcelas que faltam.
2. 262,62 ÷ 1,02 = 257,47.
3. 262,62 ÷ 1,0404 = 252,42.
4. Soma: 509,89, perto de 509,90.
ex: Financiamento de 30 anos no Price: aos 15 anos, ainda se deve bem mais que a metade.
! Marcar 500 no Price.
= No Price a dívida demora a cair.
`);
  P("MAT.inv", `
@tma|TMA: o mínimo aceitável
Taxa mínima de atratividade: quanto você ganharia **em outro lugar**, com risco parecido.
| Situação | TMA |
| Tenho aplicação a 12% | 12% |
| Preciso de empréstimo a 15% | 15% |
| Projeto mais arriscado | Mais alta |
ex: Só vale abrir a barraca de pastel se render mais que deixar o dinheiro aplicado.
Ela não é calculada no projeto: vem **de fora**, do investidor.
! Confundir com a TIR, que vem de dentro do projeto.
= Meu ganho se eu não fizer nada disso.
@vpl|VPL: quanto fico mais rico hoje
1. Investe 1.000. Recebe 660 no ano 1 e 605 no ano 2. TMA 10%.
2. 660 ÷ 1,1 = 600.
3. 605 ÷ 1,21 = 500.
4. VPL = 600 + 500 − 1.000 = **100**.
| VPL | Decisão |
| Positivo | Aceita |
| Zero | Tanto faz: rende a TMA |
| Negativo | Rejeita |
ex: Depois de pagar o investimento e o que você ganharia na aplicação, ainda sobram R$ 100 de hoje.
! Somar 660 + 605 sem descontar.
! Achar que VPL zero é prejuízo. Rende exatamente a TMA.
= Traz tudo para hoje e tira o que pôs.
@tir|TIR: a taxa que zera
A rentabilidade própria do projeto.
Uma entrada só:
1. Investe 1.000, recebe 1.440 em 2 anos.
2. 1.440 ÷ 1.000 = 1,44.
3. √1,44 = 1,2: **20%** ao ano.
| Entradas | Método |
| Uma | Raiz |
| Várias | Teste as taxas das opções |
Teste de 20% com 100 investidos, 60 e 72 recebidos: 50 + 50 = 100. Zerou.
ex: "Que aplicação me daria o mesmo resultado?"
! Dividir 44% por 2 e responder 22%.
= VPL igual a zero.
@dec|Decidir pela TIR
Compare com a TMA.
| Comparação | Decisão |
| TIR 20%, TMA 12% | Aceita |
| TIR 12%, TMA 12% | Indiferente |
| TIR 8%, TMA 12% | Rejeita |
ex: O projeto rende 20%, a aplicação 12%: vá de projeto.
Para um projeto sozinho, de fluxo comum, VPL e TIR dão **a mesma** resposta.
! Aceitar só porque a TIR é positiva.
= Tem de ganhar da TMA.
@rel|Taxa sobe, VPL desce
Investe 1.000, recebe 1.210 em 2 anos:
| Taxa | VPL |
| 0% | 210 |
| 10% | **0** (é a TIR) |
| 20% | −160 aproximadamente |
Por quê: com taxa maior, o dinheiro do futuro vale menos hoje, e o investimento já saiu.
ex: Quanto melhor a aplicação do banco, menos atraente fica o seu projeto.
! Se o fluxo é **ao contrário** (recebe antes e paga depois, como um empréstimo), a relação inverte.
= Taxa abaixo da TIR, VPL positivo.
@conf|Quando discordam, siga o VPL
| Projeto | Investe | VPL | TIR |
| A | 100 | 20 | 40% |
| B | 1.000 | **90** | 25% |
1. Só pode fazer um.
2. A rende mais em porcentagem; B deixa mais dinheiro.
3. Escolha **B**.
ex: Prefere ganhar 40% sobre R$ 100 ou 25% sobre R$ 1.000?
A TIR supõe reaplicar à própria TIR (40%), o que é otimista; o VPL supõe a TMA.
! Escolher pela maior TIR.
= Porcentagem não paga conta.
@pay|Payback
Tempo para o dinheiro voltar.
Investe 1.000, recebe 400 por ano:
1. 2 anos: 800.
2. Faltam 200. 200 ÷ 400 = 0,5.
3. **2,5 anos**.
Descontado a 10%:
| Ano | Hoje vale | Soma |
| 1 | 363,64 | 363,64 |
| 2 | 330,58 | 694,22 |
| 3 | 300,53 | 994,75 |
| 4 | 273,21 | 1.267,96 |
Só no 4º ano: maior que o simples.
ex: "Em quanto tempo a placa solar se paga?"
! O payback **ignora** o que vem depois: um projeto rápido pode ser pior.
= Mede pressa, não riqueza.
@mul|Várias TIR
O número de TIR pode chegar ao número de **trocas de sinal** do fluxo.
| Fluxo | Trocas | TIR |
| −, +, + | 1 | Uma |
| −, +, − | 2 | Até duas, ou nenhuma |
ex: Mina: investe, ganha, e no fim paga para recuperar o terreno. Sai, entra, sai.
Nesse caso, use o VPL ou a TIR **modificada**, que reaplica a uma taxa realista.
! Dizer que todo projeto tem uma TIR única.
= Conte quantas vezes o sinal vira.
@perp|Perpetuidade
Renda que nunca acaba: **valor = parcela ÷ taxa**.
1. 500 por mês, 0,5% ao mês.
2. 500 ÷ 0,005 = **100.000**.
3. Confere: 100.000 × 0,5% = 500.
| Pergunta | Conta |
| Quanto vale? | 500 ÷ 0,005 |
| Quanto rende? | 100.000 × 0,005 |
ex: Quanto preciso ter para viver só dos juros, sem tocar no principal?
! Usar taxa anual com parcela mensal.
= Quem vive de juro nunca gasta o bolo.
? Aluguel de 2.000 por mês, taxa de 0,8%. Quanto vale o imóvel? => 2.000 ÷ 0,008 = 250.000.
`);
  P("MAT.rendas", `
@pos|Postecipada e antecipada
| Tipo | 1ª parcela | Exemplo |
| Postecipada | Um mês **depois** | Compra hoje, paga em 30 dias |
| Antecipada | **No ato** | 1 + 2 vezes |
| Diferida | Após carência | Começa no 4º mês |
Três parcelas nas datas:
1. Postecipada: 1, 2, 3.
2. Antecipada: 0, 1, 2.
ex: Aluguel cobrado no começo do mês é antecipado; no fim, postecipado.
! Se a questão não disser, use a postecipada.
= No ato, antecipada.
@atu|Valor atual: traga cada uma
3 parcelas de 1.331, 10%:
1. 1.331 ÷ 1,1 = 1.210.
2. 1.331 ÷ 1,21 = 1.100.
3. 1.331 ÷ 1,331 = 1.000.
4. Soma: **3.310**.
| Caminho | Quando |
| Uma a uma | Poucas parcelas |
| Fator da tabela | Muitas |
Fator para 3 a 10%: 2,48685. Vezes 1.331 = 3.310.
ex: Quanto custa à vista o que estou pagando em 3 vezes.
! Somar 3 × 1.331 = 3.993.
= Preço à vista é a soma trazida para hoje.
@mon|Montante da série
Quanto terei na data da **última** parcela.
1. 1ª rende 2 meses: 1.331 × 1,21 = 1.610,51.
2. 2ª rende 1: 1.331 × 1,1 = 1.464,10.
3. 3ª não rende: 1.331.
4. Soma: **4.405,61**.
| Atalho | Conta |
| Do valor atual | 3.310 × 1,331 = 4.405,61 |
ex: Depósitos mensais para juntar a entrada da casa.
! Fazer a 1ª render 3 meses. Ela foi depositada no fim do mês 1.
= Leva o valor atual para o fim.
@ant|De postecipada a antecipada
Pagar um mês antes: **× (1 + i)**.
1. Valor atual postecipado: 3.310.
2. 3.310 × 1,1 = **3.641**.
| Quero | Conta |
| Valor atual antecipado | × (1 + i) |
| Parcela antecipada, mesma dívida | ÷ (1 + i) |
ex: Três notas recebidas mais cedo valem mais hoje.
Confere: 1.331 + 1.210 + 1.100 = 3.641.
! Dividir o valor atual.
= Mais cedo, vale mais.
@dif|Diferida: tem carência
**Divida por (1 + i) elevado à carência.**
1. 3 parcelas de 1.331, a 1ª no 3º mês (2 meses de carência).
2. Trate como normal: 3.310, um mês antes da 1ª, ou seja, no mês 2.
3. 3.310 ÷ 1,21 = **2.735,54**.
| 1ª parcela no mês | Carência |
| 1 | 0 |
| 3 | 2 |
| 4 | 3 |
ex: "Compre agora e só comece a pagar em março."
! Usar 3 quando a 1ª é no mês 3. A série normal já conta um mês.
= Acha o valor um mês antes da primeira e volta o resto.
@per|Perpétua
| Tipo | Valor hoje |
| Parcela igual | P ÷ i |
| 1ª no ato | P + P ÷ i |
| Crescente | P ÷ (i − g) |
1. 500 por mês a 1%: 50.000.
2. Com a 1ª no ato: 50.500.
3. Dividendo 5, cresce 2%, taxa 12%: 5 ÷ 0,10 = **50**.
ex: Ação que paga dividendos para sempre.
Na crescente, a taxa tem de ser **maior** que o crescimento.
! Usar i + g.
= Divide pela taxa; se cresce, tira o crescimento.
@ent|Entrada sai do preço
1. À vista: 5.000. Entrada: 1.690.
2. Financia: 5.000 − 1.690 = 3.310.
3. 3 parcelas a 10%: 3.310 ÷ 2,48685 = **1.331**.
| Valor | Paga juros? |
| Entrada | Não |
| Resto | Sim |
ex: O que você já pagou no balcão não deve juros.
! Calcular a parcela sobre os 5.000 e só depois tirar a entrada.
= Primeiro abate, depois financia.
@emb|Taxa escondida
"100 à vista ou 2 de 55, a primeira no ato."
1. Paga 55 agora. Do preço de 100, ficou devendo **45**.
2. Em um mês paga 55.
3. Juro: 10 sobre 45 = **22,2%** ao mês.
| Conta | Taxa |
| Errada: 10 ÷ 100 | 10% |
| Certa: 10 ÷ 45 | 22,2% |
ex: O juro parece pequeno porque a loja o compara com o preço todo.
! Usar o preço cheio como base.
= Juro sobre o que ficou devendo.
? 200 à vista, ou 100 no ato e 120 em um mês. Taxa? => Deve 100, paga 120: 20%.
@eqv|Trocar dívidas
Leve tudo à **mesma data** e iguale.
1. Devo 1.100 em 1 mês e 1.210 em 2, a 10%.
2. Hoje: 1.100 ÷ 1,1 = 1.000; 1.210 ÷ 1,21 = 1.000.
3. Total hoje: 2.000.
4. Pagar tudo em 2 meses: 2.000 × 1,21 = **2.420**.
| Regime | A data escolhida muda o resultado? |
| Composto | Não |
| Simples | Sim |
ex: Converter tudo para reais antes de somar dólar e euro.
! Somar 1.100 + 1.210 = 2.310, de datas diferentes.
= Só se soma dinheiro da mesma data.
`);
  P("MAT.amos", `
@par|Parâmetro e estatística
| Palavra | De quem | Exemplo |
| **P**arâmetro | **P**opulação | Erro real das 10.000 notas |
| Estatística (estimador) | Amostra | 6% de erro em 200 notas |
O parâmetro é fixo e desconhecido; a estatística muda a cada amostra.
ex: Provar uma colher (estatística) para saber se a panela (parâmetro) está salgada.
Estimador é a **regra** (a média da amostra); estimativa é o **número** que saiu.
! Chamar o resultado da amostra de parâmetro.
= P com P.
@sis|Sistemática: de tanto em tanto
1. População 10.000, amostra 200.
2. Intervalo: 10.000 ÷ 200 = 50.
3. Sorteie o início entre 1 e 50. Saiu 17.
4. 17, 67, 117, 167...
| Parte | É sorteada? |
| Início | **Sim** |
| Os seguintes | Seguem o salto |
ex: Parar um carro a cada 50 na blitz.
! Se a lista tem um ciclo igual ao salto, vicia: um a cada 7 dias pega sempre o domingo.
= Um salto fixo com partida sorteada.
@est|Estratificada
Divide em grupos **parecidos por dentro** e sorteia em **todos**.
1. 600 pequenas, 300 médias, 100 grandes. Amostra de 50.
2. Fração: 50 ÷ 1.000 = 5%.
3. **30, 15 e 5**.
| Alocação | Critério |
| Proporcional | Tamanho do grupo |
| Ótima (Neyman) | Tamanho e variação |
ex: Pesquisa com homens e mulheres separados, para não sair só um lado.
Reduz o erro quando os grupos são bem diferentes entre si.
! Sortear só alguns grupos. Isso é conglomerado.
= Um pouco de todos.
@cong|Conglomerados
Sorteia **grupos inteiros** e examina todos dentro deles.
| Ponto | Estrato | Conglomerado |
| Entra na amostra | Um pouco de todos | Alguns, inteiros |
| Por dentro | Parecidos | Variados |
| Vantagem | Precisão | Custo |
ex: Sortear 5 quadras e bater em todas as portas: anda-se menos do que visitar casas espalhadas.
Costuma ter erro **maior** que o da aleatória simples de mesmo tamanho.
! "Conglomerado: grupos homogêneos por dentro."
= Cada grupo é uma miniatura da cidade.
@nao|Sem sorteio
| Tipo | Como |
| Cotas | Completa números por perfil |
| Conveniência | Quem está à mão |
| Julgamento | O especialista escolhe |
| Bola de neve | Um indica o outro |
Sem sorteio, não há chance conhecida e **não dá** para calcular margem de erro.
ex: "Entreviste 50 mulheres e 50 homens que passarem na praça": tem número certo, mas foi quem passou.
! Confundir **cotas** com estratificada. As duas têm grupos; só a estratificada sorteia.
= Sem sorteio, sem margem.
@epm|Erro padrão da média
**σ ÷ √n.** Quanto a média da amostra costuma errar.
| n | Erro (σ = 20) |
| 100 | 2 |
| 400 | 1 |
| 1.600 | 0,5 |
1. Quer metade do erro.
2. O n está dentro da raiz.
3. Precisa de **4 vezes** a amostra.
ex: Para dobrar a nitidez da foto, é preciso quatro vezes mais pontos.
! Dobrar a amostra e esperar metade do erro. O erro cai só uns 29%.
= Metade do erro, quatro vezes a amostra.
@tam|Tamanho da amostra
| Quer estimar | Fórmula |
| Média | (z × σ ÷ E)² |
| Proporção | z² × p × (1 − p) ÷ E² |
Proporção, 95% (z ≈ 2), erro de 5%:
1. z² = 4.
2. p × (1 − p) = 0,5 × 0,5 = 0,25.
3. 4 × 0,25 = 1.
4. 1 ÷ 0,0025 = **400**.
| Quero | n |
| Mais confiança | Aumenta |
| Menos erro | Aumenta |
| População mais variada | Aumenta |
ex: Por isso pesquisas eleitorais usam de mil a duas mil pessoas para o país todo.
! Esquecer de elevar o erro ao quadrado.
= Mais certeza custa mais entrevistas.
`.replace("| Quero | n |\n| Mais", "O que muda o tamanho:\n| Quero | n |\n| Mais") + `
@cin|Por que usar p = 0,5
p × (1 − p) é **máximo** em 0,5:
| p | p × (1 − p) |
| 0,1 | 0,09 |
| 0,3 | 0,21 |
| 0,5 | **0,25** |
| 0,7 | 0,21 |
Sem saber p, use o pior caso: a amostra serve para qualquer resultado.
ex: Não sabe quantos vêm ao almoço? Cozinhe para o máximo.
! Se já existe estudo anterior com p = 0,1, pode usar 0,1 e a amostra diminui.
= Na dúvida, o meio.
@fin|População finita
Sem reposição, a variância da média é multiplicada por **(N − n) ÷ (N − 1)**.
1. N = 1.000, n = 200.
2. 800 ÷ 999 ≈ 0,80.
3. A variância cai uns 20%.
| Amostra em relação à população | Correção |
| Pequena (menos de 5%) | Quase nada |
| Grande | Importa |
| Censo (n = N) | Zero: não há erro |
ex: Se já vi 200 das 1.000 notas, sobra menos coisa desconhecida.
! Achar que população de 10 milhões exige muito mais amostra que a de 100 mil. Quase não muda.
= Quanto mais do todo eu vi, menos erro.
@ena|Erro que não cai com n
| Erro | Causa | Aumentar n resolve? |
| Amostral | Acaso do sorteio | Sim |
| Não amostral | Pergunta ruim, lista velha, gente que não responde | **Não** |
ex: Balança desregulada: pesar mil vezes só repete o erro mil vezes.
Um censo não tem erro amostral, mas pode ter erro não amostral.
! "Basta aumentar a amostra para eliminar qualquer erro."
= Acaso se dilui; defeito se repete.
`);
  P("MAT.geo", `
@pol|Ângulos do polígono
**Soma interna = (n − 2) × 180°.**
Por quê: de um canto, dá para cortar o polígono em n − 2 triângulos.
| Lados | Soma | Cada um, se regular |
| 3 | 180 | 60 |
| 4 | 360 | 90 |
| 5 | 540 | 108 |
| 6 | 720 | 120 |
ex: O favo da abelha é hexágono: três ângulos de 120 fecham 360 sem deixar buraco.
A soma dos **externos** é sempre 360. Num regular, cada externo é 360 ÷ n.
! Usar n × 180.
= Conte os triângulos: dois a menos que os lados.
? Polígono regular com ângulo externo de 40°. Quantos lados? => 360 ÷ 40 = 9.
@tra|Área do trapézio
**(base maior + base menor) × altura ÷ 2.**
1. Bases 10 e 6, altura 4.
2. 16 × 4 = 64.
3. 64 ÷ 2 = **32**.
| Pensar assim | Conta |
| Média das bases | 8 |
| Vezes a altura | 8 × 4 = 32 |
ex: Terreno mais largo no fundo que na frente: use a largura média.
! Usar o lado inclinado no lugar da altura.
= Largura média vezes altura.
@los|Área do losango
**Diagonal maior × menor ÷ 2.**
1. Diagonais 8 e 6.
2. 48 ÷ 2 = **24**.
O lado sai por Pitágoras com as metades:
1. Metades: 4 e 3.
2. Lado: 5. Perímetro: 20.
| Medida | Valor |
| Área | 24 |
| Lado | 5 |
ex: O losango ocupa metade do retângulo de 8 por 6 que o cerca: a pipa dentro da caixa.
! Esquecer de dividir por 2.
! Fazer Pitágoras com 8 e 6 inteiros.
= Metade do retângulo das diagonais.
@cir|Círculo
| Medida | Fórmula | r = 3 |
| Área | π r² | 9π |
| Volta | 2 π r | 6π |
| Setor de 90° | Um quarto da área | 9π/4 |
| Coroa (entre raios 5 e 3) | π(25 − 9) | 16π |
ex: Pizza de raio 20 tem 4 vezes a massa da pizza de raio 10, e não o dobro.
! Usar o **diâmetro** no lugar do raio.
! Trocar as fórmulas: área tem o quadrado (cm²).
= Área é quadrada, volta é reta.
@pit|Pitágoras
Só no triângulo **retângulo**: h² = a² + b², e h é o lado maior.
1. Catetos 6 e 8.
2. 36 + 64 = 100.
3. √100 = **10**.
Quer um cateto: 10² − 6² = 64, cateto 8.
| Família | Dobro |
| 3, 4, 5 | 6, 8, 10 |
| 5, 12, 13 | 10, 24, 26 |
| 8, 15, 17 | 16, 30, 34 |
ex: Escada de 5 m com o pé a 3 m da parede alcança 4 m.
! Somar os lados: 6 + 8 = 14.
= Hipotenusa sozinha de um lado.
@exi|Existe esse triângulo?
O **maior** lado tem de ser menor que a soma dos outros dois.
| Lados | Conta | Existe? |
| 3, 4, 5 | 5 menor que 7 | Sim |
| 3, 4, 8 | 8 maior que 7 | Não |
| 3, 4, 7 | 7 igual a 7 | Não: vira linha |
ex: Duas ripas de 3 e 4 presas às pontas de uma de 8 não se encontram.
Com lados 5 e 9, o terceiro fica entre 4 e 14, sem incluir os extremos.
! Aceitar o caso de igualdade.
= Teste só o maior.
@sem|Semelhança
| Se o lado ×k | Fica |
| Perímetro | × k |
| Área | × **k²** |
| Volume | × **k³** |
1. Terreno 10 × 20: 200 m².
2. Dobrou os lados: 20 × 40 = 800: 4 vezes.
Sombra: vara de 1 m faz 0,5 m. Prédio faz 10 m:
1. A altura é o dobro da sombra.
2. 10 × 2 = **20 m**.
ex: Foto ampliada ao dobro gasta 4 vezes mais papel.
! Lado +10%: área **não** sobe 20%. 1,1² = 1,21: sobe 21%.
= Área ao quadrado, volume ao cubo.
@ins|Ângulo inscrito
O vértice está **na borda** do círculo.
| Ângulo | Vértice | Vale |
| Central | No centro | Igual ao arco |
| Inscrito | Na borda | **Metade** do arco |
1. Central de 80°.
2. Inscrito que olha o mesmo arco: 40°.
3. Arco de meia volta (180°): inscrito de **90°**.
ex: Quem vê o palco da última fila vê um ângulo menor do que quem está no centro.
Por isso, triângulo com um lado no diâmetro é retângulo.
! Dizer que o inscrito é o dobro.
= Longe, metade.
@dia|Diagonais
**n × (n − 3) ÷ 2.**
1. Hexágono: de cada canto saem 6 − 3 = 3 diagonais (não conta ele mesmo nem os dois vizinhos).
2. 6 × 3 = 18.
3. Cada uma foi contada duas vezes: 18 ÷ 2 = **9**.
| Lados | Diagonais |
| 4 | 2 |
| 5 | 5 |
| 6 | 9 |
| 8 | 20 |
ex: Seis amigos em roda que ligam barbante para quem não está ao lado.
! Esquecer de dividir por 2.
= Menos três, vezes n, metade.
@uni|Unidades de área
| De | Para | Vezes |
| 1 m | cm | 100 |
| 1 m² | cm² | 100 × 100 = 10.000 |
| 1 hectare | m² | 10.000 |
| 1 km² | m² | 1.000.000 |
| 1 km² | hectares | 100 |
ex: Hectare é um quadrado de 100 m por 100 m, um pouco maior que um campo de futebol.
1. Sítio de 250 m × 400 m = 100.000 m².
2. ÷ 10.000 = **10 hectares**.
! Converter m² em cm² multiplicando por 100.
= Área converte duas vezes.
`);
})();
