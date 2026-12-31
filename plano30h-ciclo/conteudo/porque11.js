/* Resposta direta, conceitos e exemplo de cada questão de Língua Portuguesa. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("PT.interp", `
~infer | Inferência | conclusão que o texto obriga a tirar | “passou a abrir”: antes não abria
~extra | Extrapolação | afirmar algo provável, mas que o texto não diz | nota melhor por causa da sala nova
~press | Pressuposto | informação escondida em uma palavra | “voltou a”: já fez antes
~gener | Generalização | trocar parte por tudo | “em geral” não é “sempre”
~porqu | Porquanto e conquanto | porquanto é porque; conquanto é embora, com verbo no subjuntivo | ficou, porquanto chovia
~anafo | Anáfora | palavra que retoma algo já dito | li o relatório e o arquivei
~figur | Sentido figurado | palavra fora do sentido literal | mergulhar nos papéis
~tese | Tese e argumento | tese é a opinião; argumento é o motivo | chegue cedo, pois há fila
~contra | Contradição | o item diz o contrário do texto | gera valor e impede valor
~fonte | Troca de fonte | o dado existe, mas vem de outro lugar do texto | pesquisa A e pesquisa B
~pois | Pois | antes do verbo, explica; depois do verbo, conclui | não virá, pois
~ambig | Ambiguidade | palavra que pode se referir a mais de um termo | “seu prazo”
~restr | Palavra que limita | “apenas”, “boa parte” e “só” deixam gente de fora | 30 de 50 servidores
aut1/1 extra,infer | Errado: o texto fala do sábado, e não de notas dos alunos. | =
aut1/2 press | Certo: só se deixa de fazer o que antes se fazia. | =
aut1/3 porqu | Errado: uma indica causa e a outra, obstáculo; além disso, o verbo teria de mudar. | =
aut1/4 gener | Errado: “em geral” aceita exceção, e “sempre” não. | =
aut1/5 anafo | Certo: devolveu o quê? O processo. | =
aut1b/1 gener | Errado: “praticamente” quer dizer quase. | =
aut1b/2 figur | Certo: ninguém entra em papéis; quer dizer que se dedicou. | A comissão passou três semanas lendo tudo. “Mergulhou” é modo de dizer. Em “mergulhou na piscina”, o sentido seria o literal.
aut1b/3 tese | Certo: é um dos motivos dados para manter o teletrabalho. | =
seec2020/1 contra | Errado: quase todos dizem uma coisa, e só um terço faz. | =
seec2020/2 infer | Certo: um setor cumpriu quase tudo e o outro, pouco. | =
seec2020/3 fonte | Errado: esse dado vem de outra pesquisa citada no texto. | =
seec2020/4 contra | Errado: o texto diz o oposto, que ela gera valor no longo prazo. | =
mais1/1 restr | Errado: “apenas” limita aos que concluíram o curso. | Dos 50 servidores, 30 concluíram o curso. Os 30 receberam certificado, e os outros 20, não. “Todos” contraria o texto.
mais1/2 press | Certo: “voltou a” supõe que já tinha acontecido. | =
mais1/3 pois | Errado: depois do termo e entre vírgulas, ele conclui, como “portanto”. | =
mais1/4 porqu | Certo: conquanto e embora têm o mesmo sentido e o mesmo tipo de verbo. | “Conquanto tenha sido notificada” e “embora tenha sido notificada” dizem a mesma coisa: recebeu o aviso e, apesar disso, não respondeu.
mais1/5 ambig | Errado: pode ser o prazo do auditor ou o do gerente. | =
mais1/6 press | Certo: “ainda não” mostra que a situação antiga continua. | O prédio não tinha rampa. Fizeram a reforma, e ele ainda não tem. Se “ainda” não tem, é porque antes também não tinha.
mais1/7 restr | Errado: boa parte não é tudo; pode haver outras causas. | =
mais1/8 figur | Certo: quer dizer que os projetos foram adiados. | Ninguém guardou os projetos num móvel. Faltou dinheiro, e eles pararam. Já “guardou a carta na gaveta” é sentido literal.
`);
  W("PT.reesc", `
~virg | Vírgula na oração com “que” | com vírgulas, fala de todos; sem, só de alguns | 10 ou 4 promovidos
~passi | Voz passiva | o objeto vira sujeito, e o verbo “ser” mantém o tempo | analisará: serão analisados
~porqu | Porquanto e conquanto | porque e embora | visto que cumpriu a meta
~haver | Haver e existir | haver, no sentido de existir, fica no singular; existir concorda | havia falhas; existiam falhas
~sepas | “Se” apassivador | verbo sem preposição concorda com o que vem depois | vendem-se casas
~medid | À medida que e na medida em que | a primeira indica proporção; a segunda, causa | o rio sobe à medida que chove
~conce | Embora e apesar de | mesmo sentido; embora pede subjuntivo e apesar de, infinitivo | embora estivesse; apesar de estar
~so | Posição de “só” | limita o termo que vem ao lado | só Ana dançou; Ana só dançou
~mqp | Mais-que-perfeito | passado anterior a outro; lavrara = tinha lavrado | saíra antes de eu chegar
aut4/1 virg | Errado: com vírgulas, todos fizeram o curso; sem elas, só alguns. | =
aut4/2 passi | Certo: mesmo tempo, mesma ação e concordância correta. | A comissão vai analisar 20 recursos. “Os recursos serão analisados pela comissão” diz o mesmo. “Foram analisados” mudaria o tempo.
aut4/3 porqu | Errado: o motivo do elogio viraria um obstáculo. | “Foi elogiado porque cumpriu a meta” faz sentido. “Foi elogiado embora cumprisse a meta” diz quase o contrário.
aut4/4 haver | Certo: um fica no singular e o outro concorda com “inconsistências”. | =
aut4/5 sepas | Errado: o certo é “encontraram-se falhas”. | “Falhas foram encontradas” tem verbo no plural. Por isso, “encontraram-se falhas”. Do mesmo jeito: “vendem-se casas”.
aut4/6 medid | Errado: uma mostra dois fatos crescendo juntos; a outra, causa. | =
aut4/7 conce | Certo: o sentido é igual, e o verbo foi ajustado. | Estava cansado e, mesmo assim, terminou. As duas frases dizem isso. O erro seria escrever “apesar de estivesse cansado”.
aut4/8 so | Errado: na primeira, ninguém mais apresentou; na segunda, ele não fez outra coisa. | Três pessoas foram chamadas. “Só João levou documentos”: os outros dois não levaram. “João só levou documentos”: não levou testemunha.
aut4/9 mqp | Certo: a forma simples e a composta têm o mesmo valor. | O auto foi feito às 9h, e o gerente chegou às 10h. “Lavrara” e “tinha lavrado” mostram que o auto veio primeiro.
seec2020/9 sepas,passi | Certo: “foram ouvidos 900 dirigentes” e “ouviram-se” dizem o mesmo. | =
`);
  W("PT.coes", `
~anaf | Anáfora e catáfora | anáfora retoma o que já veio; catáfora anuncia o que virá | este: a aprovação
~conce | Mas e embora | as duas opõem ideias; embora fica na parte que não impediu, com subjuntivo | embora tenha estudado
~cujo | Cujo | indica posse, concorda com o que vem depois e não aceita artigo | cujos sócios
~onde | Onde | só para lugar; para tempo e situação, use em que | época em que
~este | Este e aquele | este é o último citado; aquele, o primeiro | ouro e prata: esta é a prata
~medid | À medida que e na medida em que | proporção e causa | não são trocáveis
~coer | Coesão e coerência | coesão liga as partes; coerência dá lógica | está calor, portanto vou de casaco
~pois | Pois | depois do verbo, conclui; antes, explica | é, pois, tarde
~deix | Dêixis | palavra que aponta para a situação de fala | hoje, aqui, eu
aut6/1 anaf | Errado: ele anuncia o que vem depois, então é catáfora. | =
aut6/2 conce | Certo: a oposição continua, e o verbo está no subjuntivo. | Ele estudou e, mesmo assim, errou. As duas frases dizem isso. Errado seria “embora estudou”, porque falta o subjuntivo.
aut6/3 cujo | Errado: não se usa artigo depois de “cujo”; o certo é “cujo livro”. | “A professora cujos livros foram premiados” está certo: “cujos” combina com “livros” e não traz artigo. “Cujos os livros” seria erro.
aut6/4 onde | Errado: época é tempo, e pede “em que”. | “A cidade onde nasci” está certo, porque cidade é lugar. “A época onde nasci” está errado: diga “a época em que nasci”.
aut6/5 este | Certo: “esta” aponta para o termo mais próximo, prata. | O ouro subiu 8% e a prata, 5%. “Esta” é a última citada, a prata. “Aquele” é o primeiro citado, o ouro. O gênero confirma.
aut6/6 medid | Errado: uma indica proporção e a outra, causa. | =
aut6/7 coer | Certo: a ligação pode estar certa, e a ideia, sem lógica. | “Está calor, portanto vou de casaco.” O “portanto” está bem usado como palavra de ligação, mas a conclusão não combina com o motivo.
aut6/8 pois | Certo: vale como “portanto”. | “O prazo acabou; o recurso é, portanto, intempestivo.” A troca funciona. Em “corra, pois o prazo acabou”, ele explica.
mais6/1 anaf | Certo: publicou o quê? As leis. | =
mais6/2 deix,anaf | Errado: “hoje” aponta para o dia da fala, e não para uma palavra do texto. | =
mais6/3 cujo | Certo: indica os sócios da empresa e concorda com “sócios”. | A empresa tem três sócios autuados. “A empresa cujos sócios foram autuados” está certo. “Cujos os sócios” e “que os sócios” estão errados.
mais6/4 onde | Certo: sala é lugar, e os dois servem. | =
`);
  W("PT.pont", `
~sujv | Sujeito e verbo | nunca se separam por uma vírgula, mesmo com sujeito longo | os aprovados tomaram posse
~adjet | Oração com “que” | com vírgulas, vale para todos; sem, restringe | só quem pagou em dia
~adju | Adjunto no início | curto: vírgula opcional; longo: recomendada | ontem, o prazo acabou
~apos | Aposto | explicação isolada por vírgulas, travessões ou parênteses, sempre em par | DF, sede da União,
~elip | Vírgula do verbo omitido | marca o verbo que não se repetiu | o município, ISS
~doisp | Dois-pontos | podem anunciar uma explicação e equivaler a “, pois” | não houve multa: pagou no prazo
~voca | Vocativo | o chamamento vem sempre com vírgula | senhor diretor, solicito
~pvirg | Ponto e vírgula | separa itens que já têm vírgulas | Ana, de Goiânia; Beto, do Gama
aut7/1 sujv | Errado: a vírgula separou o sujeito do verbo. | Troque o sujeito longo por “eles”: “Eles tomaram posse ontem”. Ninguém escreveria “Eles, tomaram posse”. Com o sujeito longo, é igual.
aut7/2 adjet | Certo: com vírgulas, todos os contribuintes teriam desconto. | São 100 contribuintes, e 60 pagaram em dia. Sem vírgulas, 60 ganham desconto. Com vírgulas, a frase diz que os 100 pagaram em dia.
aut7/3 adju | Certo: “ontem” é curto, e a vírgula é opcional. | “Ontem, o prazo acabou” e “Ontem o prazo acabou” estão certas. Em “No último dia do mês de março, o prazo acabou”, convém usar.
aut7/4 apos | Certo: os três sinais isolam a explicação. | “O DF – sede da União – arrecada ICMS” está certo. Abrir com vírgula e fechar com travessão estaria errado.
aut7/5 elip,sujv | Errado: o verbo “paga” está escrito; a vírgula só separa mal o sujeito. | “O fisco cobra ICMS; o município, ISS.” Aqui falta o verbo “cobra” na segunda parte, e a vírgula marca essa falta.
aut7/6 doisp | Certo: a segunda parte explica a primeira. | “Não houve multa, pois o pagamento foi feito no prazo” diz o mesmo. Trocar por “portanto” inverteria causa e efeito.
mais6/1 voca | Errado: falta a vírgula depois de “Senhor diretor”. | =
mais6/2 adjet | Certo: sem as vírgulas, só parte deles folga. | =
mais6/3 pvirg | Certo: ele mostra onde um item termina e o outro começa. | =
mais6/4 adju | Errado: ali ela é recomendada, porque o trecho é longo. | =
`);
  W("PT.morf", `
~advad | Advérbio e adjetivo | advérbio acompanha o verbo e não varia; adjetivo acompanha o nome e varia | subiram rápido
~que | O “que” | integrante: troca-se a oração por “isso”. Relativo: troca-se por “o qual” | disse que; a nota que vi
~se | “Se” com preposição | verbo com preposição fica no singular; sem, concorda | precisa-se de; contratam-se
~bast | Bastante | no lugar de “muitos”, varia; no de “muito”, não | bastantes provas
~meio | Meio | “um pouco” não varia; “metade” varia | meio cansada; meia hora
~mqp | Mais-que-perfeito | passado antes de outro; pagara = tinha pagado | pagou, e depois cheguei
~plur | Plural do composto | nome e adjetivo variam; verbo não | guardas-civis; guarda-chuvas
~oa | O “a” | artigo antes do nome, pronome no lugar dele, preposição antes de “a quem” | a auditora entregou-a a um colega
~subst | Substantivação | o artigo transforma outra palavra em nome | o pagar
aut8/1 advad | Errado: diz como subiram, então é advérbio. | “As taxas subiram rápido”: a palavra continua igual, mesmo com “taxas” no feminino plural. Se fosse adjetivo, mudaria: “taxas rápidas”.
aut8/2 que | Certo: “disse isso”; o “que” só liga as duas partes. | “O auditor disse isso” funciona. Já em “a nota que vi”, troca-se por “a nota a qual vi”: aí é pronome relativo.
aut8/3 se | Errado: com “de”, o verbo fica no singular. | “Precisa-se de auditores” tem “de”: singular. “Contratam-se auditores” não tem preposição: plural, porque auditores são contratados.
aut8/4 bast | Certo: “há muitas razões”, então “bastantes razões”. | =
aut8/5 mqp | Certo: as duas formas indicam um passado mais antigo. | Ele pagou às 12h, e eu cheguei às 13h. O pagamento veio antes: “pagara” ou “tinha pagado”. As duas dizem o mesmo.
aut8/6 meio | Errado: quer dizer “um pouco”, e fica “meio preocupada”. | A diretora ficou um pouco preocupada: “meio”. Ela esperou metade de uma hora: “meia hora”.
mais6/1 plur | Errado: “guarda” aqui é a pessoa, então vai ao plural: guardas-civis. | =
mais6/2 oa | Certo: artigo, pronome e preposição, nessa ordem. | “A auditora” (a mulher), “entregou-a” (entregou a nota), “a um colega” (para quem). Cada “a” faz um papel.
mais6/3 subst | Certo: o “o” transformou o verbo em nome. | “O pagar em dia evita multa” equivale a “o pagamento em dia evita multa”. Em “vou pagar amanhã”, a mesma palavra é verbo.
mais6/4 meio | Errado: metade varia; o certo é “meia hora”. | A prova dura uma hora, e já passou metade. Falta “meia hora”. A candidata está “meio nervosa”: aí é um pouco.
`);
  W("PT.sint", `
~impes | Verbo sem sujeito | haver (existir) e fazer (tempo) ficam no singular | havia dúvidas; faz cinco anos
~cnad | Complemento nominal e adjunto | se o termo sofre a ação, é complemento; se pratica ou possui, é adjunto | cobrança do imposto; do fiscal
~inde | “Se” que indetermina | verbo com preposição, no singular | trata-se de casos
~sujin | Sujeito indeterminado | verbo na 3ª do plural sem dizer quem | telefonaram para você
~predi | Predicativo do sujeito | estado do sujeito naquele momento | o contribuinte, preocupado, procurou
~oioi | Objeto direto e indireto | direto sem preposição; indireto com preposição pedida pelo verbo | entregou o relatório ao chefe
~agen | Agente da passiva | quem faz a ação na voz passiva | conferidas pelo auditor
~apos | Aposto | explica um nome e não tem verbo | Brasília, capital do país
aut9/1 impes | Errado: “haver” no sentido de existir não tem sujeito. | “Havia muitas dúvidas”: ninguém “havia”; dúvidas é objeto. “Existiam muitas dúvidas”: aí dúvidas é sujeito, e o verbo vai ao plural.
aut9/2 cnad | Certo: o imposto é cobrado, ou seja, sofre a ação. | =
aut9/3 inde | Errado: há preposição, então o “se” só indetermina o sujeito. | =
aut9/4 sujin | Certo: a frase não diz quem telefonou. | Você chega, e alguém avisa: “Telefonaram para você”. Não se sabe quem. Se dissessem “seus irmãos telefonaram”, haveria sujeito.
aut9/5 predi | Certo: é como ele estava, separado por vírgulas. | “Preocupado, o contribuinte procurou a agência” diz o mesmo. É um estado do momento. Sem vírgulas, seria característica do nome.
aut9/6 oioi | Errado: “ao chefe” é objeto indireto. | =
mais6/1 agen | Certo: na voz ativa, ele seria o sujeito. | =
mais6/2 impes | Errado: “fazer” indicando tempo fica no singular. | “Faz cinco anos” e “vai fazer dez anos” estão certas. “Fazem cinco anos” é erro comum na fala e cobrado na prova.
mais6/3 apos | Certo: explica Brasília e não tem verbo. | =
mais6/4 oioi | Errado: “obedecer” pede “a”, então é objeto indireto. | =
`);
  W("PT.reg", `
~impl | Implicar | no sentido de causar, não leva “em” | o atraso implica multa
~crase | Crase | junção da preposição “a” com o artigo “a”; teste: troque por palavra masculina e veja se vira “ao” | à diretora; ao diretor
~poss | Crase antes de “sua” | é opcional | a sua proposta ou à sua
~plur | “a” antes de plural | “a” sozinho não leva crase | a pessoas; às pessoas
~relat | Preposição antes do “que” | o verbo que pede preposição a leva para antes do “que” | o cargo a que aspira
~assis | Assistir | ajudar: sem preposição; ver: com “a” | assiste os contribuintes
~visar | Visar | com “a”, pretender; sem, dar visto ou mirar | visou o cheque
~cida | Crase e cidade | “volto de”: sem crase; “volto da”: com crase | a Goiânia; à Bahia
~verb | Antes de verbo | nunca há crase | a partir de; começou a chover
~aonde | Aonde | só com verbo de movimento, como ir | aonde vai; onde investe
~pref | Preferir | prefere-se isto a aquilo, sem “do que” | café a chá
~ha | Há e a | há para tempo passado; a para futuro e distância | há dois anos; daqui a dois anos
aut10/1 impl | Errado: na norma tradicional, o certo é “implica multa”. | Entregar com atraso gera multa: “o atraso implica multa”. O “em” é comum na fala, mas a prova cobra a forma sem ele.
aut10/2 poss,crase | Certo: antes de “sua”, no singular, o artigo é opcional. | “Refiro-me a sua proposta” e “à sua proposta” estão certas. Já “refiro-me à proposta” precisa do acento.
aut10/3 plur | Errado: só há a preposição; com artigo seria “às pessoas”. | “Concedido a pessoas” está certo, e “concedido às pessoas” também. O que não existe é “à pessoas”.
aut10/4 relat | Certo: quem aspira, aspira a algo. | Ele aspira ao cargo. Na junção, o “a” vai para antes do “que”: “o cargo a que ele aspira”. Sem esse “a”, há erro.
aut10/5 assis | Certo: sem preposição, quer dizer ajudar. | “O médico assiste o doente”: cuida dele. “O médico assiste ao filme”: vê o filme. O “a” muda o sentido.
aut10/6 cida | Certo: volto de Brasília, sem artigo; então não há crase. | Volto de Brasília: “viajou a Brasília”. Volto da Bahia: “viajou à Bahia”. O “da” mostra que existe artigo.
seec2020/8 verb | Errado: antes do verbo “ser” a crase é proibida, e não opcional. | =
seec2020/10 aonde | Certo: investe-se em algo; “aonde” só serve para movimento. | =
mais4/1 pref | Certo: prefere-se uma coisa a outra. | =
mais4/2 ha | Errado: tempo passado pede “há”. | O processo foi aberto em 2024, e estamos em 2026: “há dois anos”. O julgamento será em 2028: “daqui a dois anos”.
mais4/3 crase | Certo: vira “ao diretor”, então há crase. | =
mais4/4 visar | Errado: com “a”, quer dizer pretender. | A medida quer reduzir custos: “visa à redução”. O gerente assinou o cheque: “visou o cheque”. A preposição muda tudo.
mais4/5 relat | Certo: quem precisa, precisa de algo. | Preciso de um assunto: “o assunto de que preciso”. Confio em um colega: “o colega em que confio”. A preposição sobe junto.
mais4/6 verb | Certo: “partir” é verbo, e antes de verbo não há crase. | “A partir das nove” não tem crase, porque “partir” é verbo. “Começa às nove” tem, porque é hora determinada.
mais4/7 cida | Errado: volto de Goiânia, sem artigo; o certo é “a Goiânia”. | Volto de Goiânia: “foi a Goiânia”. Volto da França: “foi à França”. Só o segundo nome aceita artigo.
`);
  W("PT.conc", `
~haver | Haver e o auxiliar | haver, no sentido de existir, fica no singular, e o auxiliar também | deve haver recursos
~part | A maioria de | o verbo pode concordar com “maioria” ou com o nome plural | pagou ou pagaram
~sepas | “Se” sem preposição | o verbo concorda com o sujeito que vem depois | publicaram-se os editais
~nucl | Núcleo do sujeito | o verbo concorda com o núcleo, e não com o vizinho | o aumento prejudicou
~anexo | Anexo | é adjetivo e concorda; “em anexo” não varia | anexas as certidões
~meio | Meio e bastante | “um pouco” e “muito” não variam; “metade” e “muitos” variam | meio preocupada; bastantes candidatos
~manter | Mantém e mantêm | acento agudo no singular e circunflexo no plural | mantêm-se dúvidas; eles têm
~seinde | “Se” com preposição | verbo sempre no singular | precisa-se de auditores
~proib | É proibido | com artigo, concorda; sem artigo, não varia | é proibida a entrada
~quem | Que e quem | com “que”, concorda com quem veio antes; com “quem”, vai à 3ª pessoa | fui eu que fiz; fui eu quem fez
aut11/1 haver | Errado: o auxiliar acompanha “haver” e fica no singular: “deve haver”. | “Pode haver falhas” e “deve haver recursos” ficam no singular. Com “existir”, muda: “podem existir falhas” e “devem existir recursos”.
aut11/2 part | Certo: as duas concordâncias são aceitas. | “Metade dos autos foi anulada” combina com “metade”. “Metade dos autos foram anulados” combina com “autos”. As duas estão certas.
aut11/3 sepas | Certo: os editais foram publicados, então o verbo vai ao plural. | “Os editais foram publicados ontem” tem plural, então “publicaram-se os editais”. Já “trata-se de editais” tem “de” e fica no singular.
aut11/4 nucl | Errado: o núcleo é “aumento”; o certo é “prejudicou”. | Tire o miolo: “O aumento prejudicou o setor”. As palavras “alíquotas” e “impostos” estão no meio só para confundir.
aut11/5 anexo | Certo: concorda com “certidões”, feminino plural. | “Segue anexo o recibo”, “seguem anexas as certidões”: a palavra muda com o nome. “Seguem em anexo as certidões” não muda.
aut11/6 meio | Certo: ali quer dizer “um pouco” e não varia. | A servidora estava um pouco preocupada: “meio”. Ela comeu metade da maçã: “meia maçã”.
seec2020/6 manter | Errado: o plural pede “mantêm-se”, com circunflexo. | =
seec2020/7 part | Certo: pode concordar com “maioria”, no singular. | =
mais4/1 haver | Certo: o sentido é o mesmo, e “há” fica no singular. | “Existem três dúvidas” e “há três dúvidas” estão certas. No passado: “existiam três dúvidas” e “havia três dúvidas”.
mais4/2 seinde | Errado: com “de”, o verbo fica no singular. | “Precisa-se de auditores”, porque há “de”. “Contratam-se auditores”, sem preposição: auditores são contratados.
mais4/3 manter | Certo: ele tem, eles têm. | =
mais4/4 proib | Errado: com o artigo “a”, o certo é “é proibida a entrada”. | =
mais4/5 quem | Certo: as duas formas são aceitas. | “Fui eu que fiz”: o verbo combina com “eu”. “Fui eu quem fez”: combina com “quem”, como “ele”.
mais4/6 nucl | Errado: o núcleo é “análise”; o certo é “revelou”. | Tire o que está no meio: “A análise revelou falhas”. “Documentos fiscais” não é quem revela.
mais4/7 meio | Certo: “muitos candidatos” e “metade da hora” variam. | Vieram muitos candidatos: “bastantes”. Eram 12h30: “meio-dia e meia”. Se “estudaram muito”, aí seria “bastante”.
`);
  W("PT.tipo", `
~tipos | Tipos de texto | narrar, descrever, expor, argumentar e orientar | receita orienta
~gener | Gênero | forma concreta do texto | notícia, carta, receita, manual
~argu | Argumentativo | defende uma tese, mesmo contando um caso | “isso prova que”
~expo | Expositivo | informa, sem tentar convencer | verbete, dados de pesquisa
~injun | Injuntivo | orienta ações, com imperativo ou infinitivo | aperte o botão
~narr | Narração | ações que avançam no tempo, com personagens | chegou, abriu a carta e saiu
~desc | Descrição | características ao mesmo tempo, sem avanço | a sala era fria
~edit | Editorial | opinião do jornal, sem assinatura; artigo de opinião é assinado | “o jornal entende”
~indi | Discurso indireto | o narrador conta a fala; “pagarei amanhã” vira “pagaria no dia seguinte” | disse que pagaria
~livre | Indireto livre | o pensamento da personagem entra na narração sem aviso | como chegaria a tempo?
~meta | Metalinguagem | a língua explica a própria língua | dicionário
aut12/1 argu,narr | Certo: a história é só o meio; o fim é convencer. | O autor conta que uma loja fechou por burocracia e conclui: “por isso, a lei deve mudar”. O caso serve à opinião.
aut12/2 edit | Errado: é a posição do jornal, e não leva assinatura. | O jornal publica, sem assinatura, “este jornal defende a reforma”: editorial. Na página ao lado, o texto assinado por Lia é artigo de opinião.
aut12/3 indi | Certo: o tempo do verbo e a palavra “amanhã” foram ajustados. | =
aut12/4 gener,tipos | Errado: são gêneros; tipos são narrar, descrever, expor, argumentar e orientar. | A receita de bolo é um gênero. O tipo que predomina nela é o injuntivo: “misture”, “asse por 40 minutos”.
aut12/5 meta | Certo: usa palavras para explicar palavras. | O dicionário diz: “tributo: substantivo masculino, valor pago ao Estado”. A língua está falando dela mesma.
aut12/6 desc,narr | Certo: é como um retrato, e não um filme. | =
seec2020/5 narr,expo | Errado: há dados e conclusões, e não personagens agindo. | =
mais5/1 injun,gener | Certo: ele diz o que fazer, passo a passo. | O manual da impressora diz: “abra a tampa, coloque o papel, aperte o botão”. São ordens em sequência: tipo injuntivo.
mais5/2 expo,argu | Errado: ele informa, sem defender opinião. | =
mais5/3 livre | Certo: a pergunta é dela, mas aparece na voz do narrador. | Direto: Ana pensou: “Como chegarei a tempo?”. Indireto: Ana se perguntou como chegaria. Livre: E agora, como chegaria a tempo?
mais5/4 desc,narr | Errado: isso define a descrição; narrar é contar ações no tempo. | “A casa era azul e pequena” descreve. “Ana entrou, viu a carta e saiu correndo” narra, porque algo acontece.
`);
  W("PT.coloc", `
~prox | Pronome antes do verbo | obrigatório com palavra que atrai: não, nunca, ninguém, que, quando | não se admite
~encl | Pronome depois do verbo | é o normal no começo da frase | admite-se recurso
~meso | Pronome no meio | futuro no começo da frase, sem palavra que atraia | realizar-se-á
~suje | Depois do sujeito | sem palavra que atraia, os dois lugares servem | o contribuinte se retirou ou retirou-se
~parti | Particípio | não se põe pronome depois dele | havia-o notificado
~virg | Vírgula corta a atração | advérbio seguido de vírgula não puxa mais | aqui, paga-se
~inic | Início de frase | não se começa com me, te, se, o, a na escrita formal | informaram-me
~lo | Formas lo e no | verbo em r, s ou z perde a letra e usa “lo”; som nasal usa “no” | analisá-lo; pagam-no
aut13/1 prox | Errado: “não” atrai o pronome para antes do verbo. | “Admite-se recurso” está certo sem a negação. Com “não”, o pronome vem para antes: “não se admite recurso”.
aut13/2 meso | Certo: é futuro e está no começo da frase, sem palavra que atraia. | “Se realizará” não pode abrir a frase, e “realizará-se” não existe. Sobra “realizar-se-á”. Com “não”: “não se realizará”.
aut13/3 suje | Certo: depois do sujeito, os dois lugares são aceitos. | “O contribuinte se retirou” e “o contribuinte retirou-se” valem. Com “ninguém”, só uma vale: “ninguém se retirou”.
aut13/4 parti | Errado: o certo é “havia-o notificado” ou “o havia notificado”. | “Havia-o notificado” está certo. “Havia notificado-o” está errado. Com gerúndio pode: “estava notificando-o”.
aut13/5 virg | Certo: a vírgula tira a força do advérbio. | “Aqui se paga imposto”, sem vírgula, tem pronome antes. “Aqui, paga-se imposto”, com vírgula, tem pronome depois. As duas estão certas.
aut13/6 prox | Certo: o “que” atrai o pronome. | “Os tributos que se pagam” está certo. “Os tributos que pagam-se” está errado. O mesmo vale para “quando se paga”.
mais8/1 inic | Errado: não se abre frase com “me”; escreva “informaram-me”. | Na conversa, dizemos “me informaram o prazo”. No texto formal e na prova, escreve-se “informaram-me o prazo”.
mais8/2 lo | Certo: cai o “r” e entra o “l”. | “Vamos analisar o processo” vira “vamos analisá-lo”. “Pagam o imposto” vira “pagam-no”, por causa do som nasal.
mais8/3 prox | Certo: “nunca” é negativa e puxa o pronome. | “Nunca se viu” está certo, e “nunca viu-se” está errado. O mesmo com outra negativa: “ninguém me avisou”.
mais8/4 prox,meso | Errado: o “não” obriga a dizer “não se realizará”. | =
`);
  W("PT.orto", `
~oxit | Oxítonas | levam acento as terminadas em a, e, o, em, ens | você, também, parabéns
~parox | Paroxítona em -em | não leva acento | item, itens, jovem
~encon | Encontro | ao encontro de: a favor; de encontro a: contra | foi de encontro ao poste
~porq | Por que e porque | separado: por qual razão; junto: resposta; junto com acento: o motivo | o porquê da multa
~hifen | Prefixo | vogal antes de s ou r: dobra a letra e não usa hífen | antissocial, contrarrazões
~tem | Tem e têm | circunflexo marca o plural | eles têm, eles mantêm
~retif | Retificar e ratificar | retificar é corrigir; ratificar é confirmar | de 100 para 120
~dito | Ditongo ei e oi | na paroxítona perdeu o acento; na oxítona, manteve | ideia; herói
~isar | -isar e -izar | palavra com “s” na origem mantém o “s” | análise, analisar; fiscal, fiscalizar
aut14/1 oxit | Certo: as duas são oxítonas, e a regra é uma só. | A última sílaba é a forte: tam-BÉM e vo-CÊ. Terminam em “em” e “e”, que estão na mesma lista da regra.
aut14/2 encon | Errado: comemorou, então foi a favor: “ao encontro dos interesses”. | O carro foi de encontro ao poste: bateu. A mãe foi ao encontro do filho: aproximou-se. Decisão comemorada vai ao encontro.
aut14/3 porq | Certo: quer dizer “por qual razão”. | “Não explicou por que autuou”: por qual razão. “Autuou porque havia fraude”: aí é resposta, e se escreve junto.
aut14/4 hifen | Errado: escreve-se “antissocial”, com dois “s” e sem hífen. | “Anti” termina em vogal e “social” começa com “s”: antissocial. Do mesmo jeito, “minissaia” e “contrarrazões”.
aut14/5 tem | Certo: ele tem, eles têm. | O contribuinte tem prazo, no singular. Os contribuintes têm prazo, no plural. Também: ele vem, eles vêm.
aut14/6 retif | Errado: retificar é corrigir. | A empresa declarou R$ 100 e percebeu que eram R$ 120. Entrega a retificadora com o valor certo. Se ratificasse, manteria os R$ 100.
mais8/1 porq | Certo: com “o”, virou nome e quer dizer “o motivo”. | =
mais8/2 dito | Errado: “ideia” perdeu, mas “herói” é oxítona e manteve. | “Heroico” não tem acento, porque a sílaba forte é a penúltima. “Herói” tem, porque a forte é a última.
mais8/3 isar | Certo: “análise” tem “s”, e a palavra nova o conserva. | De “aviso” sai “avisar”, com “s”. De “fiscal”, que não tem “s” no fim, sai “fiscalizar”, com “z”.
mais8/4 parox | Errado: não levam acento, porque terminam em -em e -ens. | “Item” tem a penúltima sílaba forte e termina em “em”: sem acento. “Também” tem a última forte: com acento.
`);
})();
