/* Resposta direta, conceitos e exemplo de cada questão de Auditoria, parte 1. Formato em ajuda.js (S.porque). */
(function () {
  "use strict";
  var W = window.SEFAZ.porque;
  W("AUD.normas", `
~razo | Segurança razoável | é um nível alto de confiança, mas não a certeza, porque o auditor testa amostras e usa julgamento | 80 notas examinadas de 5.000
~relev | Distorção relevante | erro ou fraude que pode mudar a decisão de quem lê o balanço, pelo valor ou pela natureza | esconder dívida de R$ 1 milhão
~indep | Independência | o auditor não pode ter interesse nem ligação com o cliente; verifica-se antes de começar | esposa do diretor não entra na equipe
~autor | Ameaça de autorrevisão | é auditar o próprio trabalho | a firma fez a contabilidade e depois a audita
~famil | Ameaça de familiaridade | é a proximidade que deixa o auditor simpático demais ao cliente | dez anos na mesma empresa
~raud | Risco de auditoria | é a chance de dar opinião errada; igual ao risco de distorção vezes o de detecção | 50% × 10% = 5%
~rine | Risco inerente | vem da própria natureza da conta | estoque de joias
~rctr | Risco de controle | é o de os controles da empresa não evitarem o erro | ninguém confere as notas
~rdet | Risco de detecção | é o de os testes do auditor não acharem o erro; só este depende dele | examinou só 5 notas
~tipos | Opiniões modificadas | ressalva: problema relevante e restrito. Adversa: comprovado e generalizado. Abstenção: falta evidência e o efeito pode ser generalizado | incêndio queimou tudo: abstenção
~enfase | Parágrafo de ênfase | destaca algo já bem explicado nas notas, sem mudar a opinião | processo de R$ 80 milhões na nota 12
~primar | Responsabilidade primária | prevenir e descobrir fraude cabe à administração e à governança | separar quem recebe de quem confere
~sufic | Suficiência | é a quantidade de evidência | 60 notas em vez de 6
~aprop | Apropriação | é a qualidade: evidência relevante e confiável | carta vinda direto do banco
~limit | Limitação de alcance | o cliente impede um teste; pede-se a liberação, avisa-se a governança e tentam-se outros testes | não deixa escrever aos clientes
~intenc | Fraude e erro | a diferença é a intenção, e não o valor | esquecer é erro; esconder é fraude
~viab | Limite da opinião | ela trata das demonstrações, e não garante o futuro da empresa nem a boa gestão | opinião limpa e falência um ano depois
~recusa | Recusa em corrigir | o auditor entende o motivo e avalia o efeito na opinião | cliente não baixa estoque estragado
~cetic | Ceticismo profissional | é questionar e conferir, sem acusar | pedir o original de documento rasurado
~guarda | Guarda dos papéis | no mínimo cinco anos do relatório; arquivo montado em até 60 dias | relatório de 31/3/2027: até 31/3/2032
aut1/1 razo,sufic | Errado: a auditoria dá segurança razoável, e nunca absoluta. | =
aut1/2 autor,famil | Errado: conferir o próprio trabalho é autorrevisão. | =
aut1/3 raud,rdet | Certo: se um fator sobe, o outro precisa descer para o produto não mudar. | =
aut1/4 rine,rctr,rdet | Certo: os dois já existem na empresa; o auditor só os avalia. | =
aut1/5 tipos | Errado: há evidência e o erro é generalizado, então a opinião é adversa. | =
aut1/6 enfase,tipos | Errado: a ênfase só chama a atenção; a opinião continua limpa. | =
aut1/7 primar,razo | Certo: quem administra cria os controles e responde primeiro. | =
aut1b/1 aprop,sufic | Errado: quantidade é suficiência; apropriação é qualidade. | =
aut1b/2 limit,tipos | Errado: antes de se abster, ele pede a liberação e tenta outros testes. | =
aut1b/3 intenc | Certo: a intenção é o que separa as duas. | =
seec2020/81 indep | Certo: a verificação vem antes do trabalho e alcança toda a equipe. | =
seec2020/88 relev,razo | Errado: o auditor busca só o que é relevante para o conjunto. | =
seec2020/92 razo,relev | Certo: é o objetivo da auditoria, venha o problema de fraude ou de erro. | =
seec2020/93 relev | Certo: valor e natureza contam, conforme o caso. | =
seec2020/94 viab | Errado: a opinião não promete o futuro nem elogia a gestão. | =
sefazce2021/88 recusa,relev | Certo: a razão da recusa pode até revelar tentativa de enfeitar o resultado. | =
mais1/1 cetic | Certo: é questionar sem presumir culpa. | =
mais1/2 guarda | Errado: o mínimo é cinco anos, e não dois. | =
mais1/3 tipos | Certo: sem provas e com possível efeito em tudo, ele não opina. | =
mais1/4 tipos,relev | Errado: problema restrito a uma conta leva a ressalva. | =
mais1/5 enfase | Certo: o assunto já está explicado, e o auditor só aponta para ele. | A nota 12 conta um processo de R$ 80 milhões. O auditor escreve um parágrafo pedindo atenção à nota 12 e mantém a opinião limpa.
mais1/6 rdet,rctr | Errado: isso é risco de controle; o de detecção é falha dos testes do auditor. | =
mais1/7 autor | Certo: ela tende a não apontar o próprio erro. | O escritório lançou R$ 40 mil na conta errada em 2025. Contratado para auditar 2025, terá de apontar a própria falha: ameaça de autorrevisão.
mais1/8 aprop,sufic | Errado: juntar prova ruim não a torna boa. | =
`);
  W("AUD.testes", `
~tcon | Teste de controle | verifica se a regra da empresa é cumprida; também se chama teste de observância | há visto em cada pagamento?
~tsub | Teste substantivo | verifica se o valor está certo e se a operação existe | recalcular o pagamento
~minsub | Sempre há teste substantivo | todo saldo relevante precisa de algum, mesmo com controle ótimo | testa 30 notas em vez de 100
~reex | Reexecução | é refazer um procedimento ou controle da empresa | refazer a conciliação do banco
~recal | Recálculo | é refazer só a conta | R$ 60 mil ÷ 10 anos
~insp | Inspeção | é examinar documento ou bem | abrir a caixa e contar as peças
~obs | Observação | é ver outra pessoa fazer o trabalho | assistir à contagem
~inda | Indagação | é perguntar | conversar com o gerente
~cpos | Confirmação positiva | pede resposta em qualquer caso; é mais forte | “confirme ou corrija R$ 5 mil”
~cneg | Confirmação negativa | só responde quem discorda; o silêncio prova pouco | a carta pode ter ido para o lixo
~exist | Existência | parte do registro e busca o documento, para achar venda falsa | lançamento sem nota
~integ | Integridade | parte do documento e busca o registro, para achar o que falta | canhoto sem lançamento
~pocul | Passivo oculto | dívida que não está no balanço; aparece em pagamentos do início do ano seguinte | luz de dezembro paga em janeiro
~corte | Teste de corte | vê se a operação foi lançada no período certo | últimas notas de dezembro e primeiras de janeiro
~pana | Procedimento analítico | compara relações esperadas entre dados; obrigatório no planejamento e na conclusão | 100 quartos × R$ 200 × 60%
~estoq | Acompanhar o estoque | só se dispensa se for impraticável, e não por custo ou demora | área tóxica
~sub1 | Evento que ajusta | mostra problema que já existia na data do balanço | cliente já quebrado em dezembro
~sub2 | Evento que só se divulga | nasce depois do balanço | incêndio em fevereiro
~carta | Representação formal | carta em que a administração confirma o que disse; necessária, mas não basta | “não há processos”
aut2/1 tcon,tsub | Errado: conferir a aprovação testa a regra, e não o valor. | =
aut2/2 minsub | Errado: controle bom reduz os testes, mas não os elimina. | =
aut2/3 reex,recal | Certo: ele refez um controle da própria empresa. | =
aut2/4 obs,insp | Errado: ver os outros contando é observação. | =
aut2/5 cneg,cpos | Certo: o silêncio pode ser concordância ou carta perdida. | =
aut2/6 exist,integ | Errado: a venda falsa está no registro, então é dele que se parte. | =
aut2/7 pocul | Certo: o pagamento de janeiro denuncia a dívida de dezembro. | =
aut2/8 corte | Certo: o teste compara a data da entrega com a do registro. | =
aut2/9 pana | Errado: são obrigatórios no começo e no fim; no meio são opcionais. | =
aut2/10 estoq | Errado: demora e custo não são motivos aceitos. | =
aut2/11 sub1,sub2 | Certo: o problema já existia em 31 de dezembro. | =
aut2/12 carta | Errado: quem assina é a parte interessada, e por isso é preciso outra prova. | =
seec2020/82 pana | Certo: é a comparação entre dados que deveriam combinar. | =
seec2020/84 tcon | Certo: a pergunta é se a regra é seguida de verdade. | =
seec2020/85 tcon,tsub,exist | Errado: isso é papel dos testes substantivos. | =
sefazce2021/87 minsub | Certo: consertar o que se achou não prova que o resto está certo. | =
mais1/1 tcon,tsub | Certo: se o controle não protege, o auditor precisa testar mais. | =
mais1/2 cpos,cneg | Errado: responder só ao discordar é a negativa. | =
mais1/3 recal,reex | Certo: foi refeita só a conta. | =
mais1/4 integ,exist | Errado: o que não foi registrado não aparece no registro; parta do documento. | Dez canhotos de entrega de dezembro. O auditor procura cada um no livro e só acha nove. A venda que falta apareceu pelo canhoto.
mais1/5 insp,obs,inda | Certo: examinar papel é inspeção. | =
mais1/6 sub2,sub1 | Errado: o incêndio é fato novo; só se divulga em nota. | =
mais1/7 pocul | Certo: a dívida nasceu em dezembro e faltou no balanço. | =
mais1/8 corte,recal | Errado: conferir contas é recálculo; corte confere o período. | A mercadoria saiu em 2 de janeiro, e a venda foi lançada em 30 de dezembro. O teste de corte acha isso. A conta da nota pode estar perfeita.
`);
  W("AUD.interna", `
~papel | Auditoria interna | avalia processos e controles e recomenda melhorias; não executa nem mantém os controles | sugere separar compra de pagamento
~impl | Quem implanta controle | é a administração | o diretor muda as funções
~irreg | Aviso de irregularidade | é por escrito e reservado | três notas com o mesmo número
~obsi | Teste de observância | vê se o controle funciona | há visto nos 50 pagamentos?
~subi | Teste substantivo | vê se o dado é suficiente, exato e válido | 10 horas × R$ 30 = R$ 300
~infad | Informação adequada | é confiável, a melhor que se pode obter com boa técnica | extrato enviado pelo banco
~infsu | Informação suficiente | é factual e convence outra pessoa a chegar à mesma conclusão | 10 notas que mostram o mesmo erro
~infre | Informação relevante | apoia as conclusões do trabalho | nota ligada ao achado
~conf | Relatório confidencial | vai a quem pediu o trabalho ou a quem este autorizar | diretoria recebe; investidor não
~parci | Relatório parcial | adianta o que é urgente, sem dispensar o final | desvio em andamento
~auton | Autonomia | mesmo empregado, ele conclui sem pressão | mantém o achado que o gerente quer apagar
~linhas | Três linhas | 1ª: quem executa. 2ª: riscos e conformidade. 3ª: auditoria interna, independente da gestão | caixa, setor de riscos, auditoria
~coop | Cooperação com o externo | pode entregar cópias, se pedirem e a administração autorizar | testes de estoque de junho
~risin | Risco da auditoria interna | é o de não atingir o objetivo do trabalho | sem acesso ao sistema de compras
aut3/1 papel,impl | Errado: ela avalia; quem implanta é a administração. | =
aut3/2 irreg | Certo: escrito, para provar o aviso, e reservado, para não expor ninguém. | O auditor acha três notas com o mesmo número. Entrega um relatório reservado à diretoria, sem comentar com o setor suspeito.
aut3/3 obsi,subi | Errado: essa é a finalidade dos substantivos. | =
aut3/4 infad,infsu | Certo: adequada se liga a ser confiável. | =
aut3/5 conf | Errado: é um documento de uso interno; público é o do auditor independente. | =
aut3/6 parci | Errado: o parcial só adianta; o final continua obrigatório. | =
aut3/7 auton | Certo: o salário vem da empresa, mas a conclusão é dele. | =
aut3/8 linhas | Errado: ela é a terceira linha; riscos é a segunda. | =
aut3/9 coop | Certo: os papéis têm dados da empresa, e por isso ela autoriza. | =
mais3/1 papel | Certo: examina e assessora a administração. | A auditora vê que a mesma pessoa compra e paga. Recomenda separar as tarefas. Quem decide e muda é a diretoria.
mais3/2 obsi,subi | Errado: conferir autorização é teste de observância. | O auditor procura o visto em 50 pagamentos e acha 47. Ele testou o controle. Não disse nada sobre o valor estar certo.
mais3/3 subi | Certo: o alvo é o valor pago. | =
mais3/4 risin | Errado: é o risco de o trabalho não alcançar seu objetivo. | =
mais3/5 parci | Certo: a urgência permite adiantar o achado. | A auditora vê hoje um desvio de R$ 2 mil por dia. Avisa hoje mesmo, em relatório parcial, e entrega o final no fim do mês.
mais3/6 conf | Certo: só recebe quem pediu ou quem este autorizar. | O diretor pediu o exame de compras. O relatório vai para ele. O gerente de compras só o recebe se o diretor autorizar.
mais3/7 infsu,infre | Errado: essa é a informação suficiente. | =
mais3/8 linhas | Errado: ela é a terceira linha e responde ao órgão de governança. | O caixa confere o troco (1ª). O setor de riscos fixa limites (2ª). A auditoria testa os dois (3ª), sem receber ordens deles.
`);
  W("AUD.amostra", `
~amost | Amostragem | testa menos de 100%, e todos os itens têm chance de ser escolhidos, para concluir sobre o conjunto | 100 de 5.000 notas
~espec | Seleção de itens específicos | escolhe por critério e só vale para os escolhidos | todas acima de R$ 50 mil
~estat | Amostragem estatística | exige seleção aleatória e avaliação por probabilidade; o tamanho não conta | 60 sorteadas e medidas
~reta | Erro de eficácia | achar que está bom quando não está; leva a opinião errada | 100 notas boas por sorte
~refi | Erro de eficiência | achar que está ruim quando está bom; só dá mais trabalho | testa 300 e vê que era caso isolado
~toler | Distorção tolerável | erro máximo aceito; maior tolerância, amostra menor | R$ 80 mil: 60 itens
~esper | Distorção esperada | erro que se imagina encontrar; maior expectativa, amostra maior | empresa com histórico de erros
~extra | Item extraviado | sem teste alternativo, conta como desvio | nota sumida
~proj | Projeção | aplica-se ao total a taxa de erro da amostra | 3% de R$ 2 milhões = R$ 60 mil
~anom | Anomalia | desvio que comprovadamente não se repete; é raro e exige prova | pane de um único dia
~ramo | Risco de amostragem | a conclusão da amostra ser diferente da do conjunto; some se examinar tudo | sortear só notas boas
~rnao | Risco não resultante da amostragem | vem de falha humana ou teste errado, mesmo com 100% | não percebeu notas falsas
~siste | Seleção sistemática | pega um item a cada intervalo, que é população ÷ amostra | 2.000 ÷ 50 = 40
~acaso | Seleção ao acaso | sem técnica, mas sem escolha tendenciosa; não serve à estatística | pastas de várias gavetas
~taxae | Taxa esperada de desvio | estima-se por conhecimento ou por poucos itens antes | 1 em 10 sem visto: 10%
~outros | Outros testes | quanto mais segurança eles dão, menor a amostra | saldo confirmado pelo banco
~estra | Estratificação | separa a população em grupos parecidos, por valor ou outro critério | por dias de atraso
aut3/1 espec,amost | Errado: as notas menores não tinham chance de sair, então não é amostragem. | =
aut3/2 estat | Errado: a diferença está no sorteio e na probabilidade, e não no tamanho. | =
aut3/3 reta,refi | Certo: ele para cedo demais e assina uma opinião errada. | =
aut3/4 toler | Certo: quem aceita mais erro precisa de menos itens. | =
aut3/5 extra | Errado: o sumiço pode esconder algo e conta como desvio. | =
aut3/6 proj | Certo: 3 ÷ 100 = 3%, e 3% de R$ 2 milhões são R$ 60 mil. | =
aut3/7 rnao,ramo | Errado: examinar tudo só elimina o risco de amostragem. | =
aut3/8 siste | Certo: 2.000 ÷ 50 = 40. | A população tem 2.000 notas e a amostra, 50. Sorteou-se o número 12. Saem as notas 12, 52, 92, 132 e assim por diante.
aut3/9 anom,proj | Errado: anomalia é rara e precisa de prova de que não se repete. | =
seec2020/83 ramo,anom | Errado: a descrição é de anomalia. | =
sefazce2021/81 taxae | Certo: uma pequena amostra prévia serve para estimar. | =
sefazce2021/82 outros | Errado: a relação é inversa; mais confiança em outros testes pede amostra menor. | =
sefazce2021/83 proj,anom | Errado: a soma estima a distorção total, e não a anomalia. | =
sefazce2021/84 taxae | Certo: muitos desvios mostram que o controle falha. | O auditor esperava 2% de pagamentos sem visto e achou 15%. Passa a ver mais risco de erro na conta e examina mais valores.
sefazce2021/85 estra | Errado: “sempre” derruba; pode ser por valor ou por outra característica. | =
mais4/1 amost | Certo: sem chance para todos, não dá para concluir sobre o conjunto. | =
mais4/2 refi,reta | Errado: esse erro só custa tempo; o que ameaça a opinião é o contrário. | =
mais4/3 acaso | Certo: não há sorteio formal, mas também não pode haver preferência. | O auditor pega 30 pastas de gavetas variadas. Se fugisse das pastas grossas por preguiça, a escolha ficaria tendenciosa.
mais4/4 estat | Errado: faltou avaliar por probabilidade. | =
mais4/5 proj | Certo: 4 ÷ 200 = 2%, e 2% de R$ 5 milhões são R$ 100 mil. | =
mais4/6 esper,toler | Errado: esperar mais erro pede amostra maior. | =
mais4/7 siste | Certo: se o padrão coincide com o intervalo, a amostra fica torta. | =
`);
  W("AUD.planej", `
~estrg | Estratégia global | define alcance, época e direção da auditoria | focar em estoques
~plano | Plano de auditoria | detalha os procedimentos, com natureza, época e extensão | contar 60 itens em 30/12
~conti | Planejamento contínuo | muda quando surgem fatos novos, com registro do motivo | achou fraude: amplia os testes
~mater | Materialidade | valor a partir do qual o erro influencia quem lê; é julgamento do auditor | 5% de R$ 2 milhões = R$ 100 mil
~mexec | Materialidade para execução | é menor que a geral e cria folga para a soma de erros pequenos | geral R$ 100 mil; execução R$ 75 mil
~natz | Relevância pela natureza | valor pequeno pode importar pelo que causa | R$ 3 mil transformam prejuízo em lucro
~rform | Fórmula do risco | auditoria = distorção relevante × detecção | 40% × 10% = 4%
~rdist | Risco de distorção relevante | é o inerente vezes o de controle; pertence à empresa | 80% × 50% = 40%
~rdetp | Risco de detecção | é o único que o auditor reduz, testando mais e melhor | amostra maior
~contr | Limite dos controles | mesmo os bons podem falhar; todo saldo relevante exige teste substantivo | conluio de dois empregados
~abert | Saldos de abertura | na primeira auditoria é preciso testá-los, porque afetam o ano | estoque inicial inflado em R$ 50 mil
aut4/1 estrg,plano | Errado: quem detalha é o plano. | =
aut4/2 conti | Errado: mudar o plano diante de fato novo é dever do auditor. | =
aut4/3 mexec,mater | Certo: o valor menor deixa folga para erros somados ou não achados. | =
aut4/4 natz,mater | Errado: um valor pequeno pode ser relevante pela sua natureza. | =
aut4/5 rform,rdetp | Errado: a relação é inversa. | =
aut4/6 rform | Certo: 4% ÷ 40% = 10%. | =
aut4/7 rdetp,rdist | Errado: a amostra maior reduz o risco de detecção; o inerente é da conta. | =
aut4/8 contr | Errado: controle bom permite reduzir o teste, e não eliminar. | A empresa controla bem as vendas. Em vez de examinar 100 notas, o auditor examina 30. Zero ele não pode.
aut4/9 abert | Certo: o saldo final do ano passado é o inicial deste ano. | =
mais2/1 estrg,plano | Certo: a estratégia é a visão geral que orienta o plano. | =
mais2/2 conti | Errado: ele continua até o fim do trabalho. | No meio dos testes, a auditora acha notas falsas em compras. Volta ao plano, aumenta a amostra de 40 para 120 e registra por quê.
mais2/3 mater | Certo: é um julgamento, e a norma não fixa percentual. | =
mais2/4 mexec | Errado: ela é menor, para dar folga. | O limite geral é R$ 100 mil. O auditor trabalha com R$ 70 mil. Assim, vários erros pequenos somados dificilmente passam do limite.
mais2/5 natz | Certo: o valor é pequeno, mas o efeito é grande. | =
mais2/6 rform,rdist | Certo: multiplica-se um pelo outro. | =
mais2/7 rdist,rdetp | Errado: esse risco é da empresa; o auditor só reduz o de detecção. | =
mais2/8 abert | Errado: ele precisa testar esses saldos. | =
`);
})();
