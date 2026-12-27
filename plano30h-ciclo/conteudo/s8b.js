/* Semana de 10/2/2027, parte 2: TI, Custos, Matemática Financeira, Constitucional, Contabilidade, Português, Tributário e Economia. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut8", id, o); };

  n("TI.so", {
    secoes: [["Windows e Linux",
      p("<b>Sistema operacional</b>: gerencia hardware e programas. <b>Kernel</b> (núcleo): fala com o hardware. <b>Shell</b>: recebe os comandos.") + ex("você digita no shell; o kernel lê o disco.") +
      t(["Tarefa do sistema", "Ideia", "Exemplo"], [["<b>Processos</b>", "Programa em execução; estados: pronto, executando, bloqueado", "Navegador aberto"], ["<b>Thread</b>", "Linha dentro do processo; divide a memória dele", "Aba baixando e tocando"], ["<b>Memória virtual</b>", "Usa o disco como extensão da RAM", "Páginas"], ["Arquivos", "Nomes, pastas, permissões", ""], ["Entrada e saída", "Drivers", "Impressora"]]) +
      p("<b>Deadlock</b>: processos esperam um pelo outro. Precisa de <b>4</b> condições juntas: exclusão mútua, posse e espera, não preempção, <b>espera circular</b>.") + ex("dois carros em rua estreita.") +
      t(["", "Windows", "Linux"], [["Licença", "Proprietária", "<b>Livre</b>, código aberto (GPL)"], ["Maiúsculas", "Em geral <b>não</b> diferencia", "<b>Diferencia</b>: Nota ≠ nota"], ["Raiz", "C:\\", "/"], ["Separador", "\\", "/"], ["Arquivos", "<b>NTFS</b>, FAT32 (até 4 GB por arquivo), exFAT", "<b>ext4</b>, XFS, Btrfs"], ["Administrador", "Administrador", "<b>root</b>"]]) +
      t(["Atalho no Windows", "Faz"], [["Windows + <b>E</b>", "Explorador"], ["Windows + <b>L</b>", "Bloqueia"], ["Windows + <b>D</b>", "Área de trabalho"], ["Alt + Tab", "Troca janela"], ["Ctrl + Shift + Esc", "Gerenciador de Tarefas"], ["Shift + Delete", "Apaga <b>sem</b> Lixeira"], ["Windows + V", "Histórico da área de transferência"]]) +
      p("<b>Arrastar</b>: mesma unidade <b>move</b>; unidade diferente <b>copia</b>. Ctrl força copiar; Shift, mover; Alt, atalho.") + ex("do C: para o pen drive: cópia.") + p("Nome de arquivo no Windows não aceita: \\ / : * ? \" &lt; &gt; |. A Lixeira não guarda, em regra, o que sai do pen drive ou da rede.") +
      t(["Comando no Linux", "Faz"], [["<b>ls</b> / cd / pwd", "Lista / muda / mostra a pasta"], ["cp / <b>mv</b> / rm", "Copia / <b>move ou renomeia</b> / apaga"], ["mkdir / cat", "Cria pasta / mostra arquivo"], ["<b>grep</b> / find", "Busca texto <b>dentro</b> / busca arquivo"], ["<b>chmod</b> / chown", "Permissão / dono"], ["ps, top / kill", "Processos / encerra"], ["sudo", "Executa como administrador"], ["<b>|</b>, >, >>", "Passa saída ao próximo; grava por cima; acrescenta"]]) +
      t(["Pasta", "Guarda"], [["/etc", "<b>Configurações</b>"], ["/home", "Usuários"], ["/root", "Casa do root"], ["/var", "Logs"], ["/dev", "Dispositivos"], ["/bin", "Comandos"], ["/tmp", "Temporários"]]) +
      p("<b>Permissões</b>: r = <b>4</b>, w = <b>2</b>, x = <b>1</b>. Ordem: dono, grupo, outros.") + ex("chmod 754: dono 7 (rwx), grupo 5 (r-x), outros 4 (r--).")]],
    pontos: [
      ["ker", "Kernel e shell?", "Núcleo que fala com o hardware; interpretador de comandos.", "Bash é shell."],
      ["thr", "Processo e thread?", "Programa em execução; linha dentro dele que divide memória.", "Abas."],
      ["mv", "O que é memória virtual?", "Uso do disco como extensão da RAM.", "Mais lenta."],
      ["dead", "Condições do deadlock?", "Exclusão mútua, posse e espera, não preempção e espera circular.", "As quatro juntas."],
      ["case", "O Linux diferencia maiúsculas?", "Sim.", "Nota ≠ nota."],
      ["arr", "Arrastar entre unidades faz o quê?", "Copia. Na mesma unidade, move.", "C: ao pen drive."],
      ["mvc", "O que faz o comando mv?", "Move ou renomeia.", "mv a b."],
      ["grep", "grep e find?", "Texto dentro do arquivo; arquivo pelo nome.", "grep ICMS lei.txt."],
      ["chm", "O que é chmod 754?", "rwx, r-x, r--.", "4 + 2 + 1."],
      ["etc", "Onde ficam as configurações?", "/etc.", "Logs: /var."]
    ],
    mapa: ["Sistemas operacionais", [["Núcleo", [["Kernel"], ["Shell"], ["Memória virtual"]]], ["Windows", [["NTFS"], ["Outra unidade: copia"], ["Shift+Del"]]], ["Linux", [["Livre"], ["/etc, /home, /var"], ["ls, mv, grep"]]], ["Permissão", [["4 lê"], ["2 grava"], ["1 executa"]]]]],
    itens: [
      ["C", "chm", "No Linux, o comando chmod 754 concede ao grupo permissão de leitura e execução.", "1) 7 dono, <b>5 grupo</b>, 4 outros. 2) 5 = 4 + 1. 3) Leitura e execução. 4) Sem gravação.", "754 = rwxr-xr--.", "Trocar a ordem dono e grupo.", "Moedas de 4, 2 e 1.", "Dono, grupo, outros."],
      ["E", "arr", "No Windows, arrastar um arquivo do disco C: para um pen drive move o arquivo, removendo-o da origem.", "1) Unidades <b>diferentes</b>: copia. 2) Mesma unidade: move. 3) Shift ao arrastar: move.", "O arquivo fica nos dois.", "Dentro do C: ele move, e isso confunde.", "Outra casa: leva cópia da chave.", "Mudou de disco, copiou."],
      ["E", "case", "No Linux, os arquivos Relatorio.txt e relatorio.txt não podem coexistir na mesma pasta.", "1) O Linux <b>diferencia</b> maiúsculas. 2) São dois nomes. 3) No Windows, em regra, não coexistem.", "ls mostra os dois.", "Hábito do Windows.", "Ana e ana são dois crachás.", "Linux enxerga maiúscula."],
      ["C", "grep", "O comando grep busca padrão de texto no conteúdo de arquivos.", "1) grep: <b>dentro</b>. 2) find: nome, data, tamanho. 3) Pode vir depois de |.", "ps aux | grep firefox.", "Trocar com find.", "Procurar palavra no livro x livro na estante.", "grep lê."],
      ["E", "mv", "A memória virtual aumenta a velocidade do computador, por usar o disco.", "1) Dá mais <b>espaço</b>. 2) Disco é <b>mais lento</b>. 3) Muita troca trava a máquina (thrashing).", "RAM de 4 GB com 20 abas.", "Mais memória parece mais velocidade.", "Guardar papel no porão libera a mesa, mas demora buscar.", "Espaço sim, velocidade não."],
      ["C", "dead", "Eliminar a espera circular é suficiente para impedir o deadlock.", "1) São 4 condições <b>necessárias juntas</b>. 2) Falhou uma, não há. 3) Um jeito: pedir recursos sempre na mesma ordem.", "Todos pegam primeiro a impressora e depois o scanner.", "Achar que precisa eliminar as quatro.", "Tirar um pé derruba a mesa de quatro.", "Quebre uma."]
    ]
  });

  n("CC.abc", {
    secoes: [["Custeio baseado em atividades (ABC)",
      p("No <b>ABC</b>, os recursos são consumidos pelas <b>atividades</b>, e as atividades pelos <b>produtos</b>. Surgiu porque os custos <b>indiretos</b> cresceram e ratear tudo por horas distorce.") + ex("inspecionar 1 lote pequeno custa quase o mesmo que 1 grande.") +
      t(["Passo", "Usa", "Exemplo"], [["1. Listar atividades", "", "Comprar, inspecionar"], ["2. Recursos → atividades", "<b>Direcionador de recursos</b> (1º estágio)", "Salário por tempo gasto"], ["3. Atividades → produtos", "<b>Direcionador de atividades</b> (2º estágio)", "Nº de inspeções"]]) +
      p("Atribuição, em ordem de preferência: <b>direta</b>, <b>rastreamento</b> por direcionador, <b>rateio</b>. O ABC reduz o rateio, mas não o elimina sempre.") +
      t(["Inspeção: R$ 9.000", "A", "B"], [["Unidades", "1.000", "100"], ["Nº de inspeções", "10", "20"], ["<b>Rateio por unidade</b>", "8.182 (8,18 cada)", "818 (8,18 cada)"], ["<b>ABC</b>: 9.000 ÷ 30 = 300", "3.000 (<b>3,00</b> cada)", "6.000 (<b>60,00</b> cada)"]]) +
      dica("o ABC costuma mostrar que produto de <b>baixo volume e complexo</b> era <b>subavaliado</b>, e o de alto volume, superavaliado.") +
      t(["Nível da atividade", "Exemplo"], [["Unidade", "Furar peça"], ["Lote", "Preparar máquina"], ["Produto", "Projeto"], ["Fábrica", "Vigilância"]]) +
      t(["Atividade", "Critério", "Fazer"], [["Agrega valor", "O cliente pagaria", "Melhorar"], ["<b>Não</b> agrega", "Refazer, transportar, esperar", "Reduzir ou eliminar"]]) + ex("esperar 3 dias na fila não melhora o produto.") +
      p("<b>Gestão</b> baseada em atividades (ABM): usa os dados para melhorar <b>processos</b>. O ABC inclui também <b>despesas</b>, por isso, nessa forma completa, não serve para o balanço.") +
      t(["Vantagem", "Desvantagem"], [["Menos arbitrário; vê processos; útil para serviço e setor público", "<b>Caro</b>, muitos dados, atualização"]]) +
      p("ABC de custos <b>não</b> é a curva ABC de estoque, que classifica itens por valor (Pareto).") + ex("20% dos itens com 80% do valor: classe A.")]],
    pontos: [
      ["log", "Qual a lógica do ABC?", "Produto consome atividade; atividade consome recurso.", "Inspeção."],
      ["dir", "Quais os dois direcionadores?", "De recursos (1º estágio) e de atividades (2º).", "Tempo; nº de inspeções."],
      ["ind", "Que custos ele trata melhor?", "Os indiretos.", "Diretos já são claros."],
      ["vol", "Que produto costumava ser subavaliado?", "O de baixo volume e complexo.", "8,18 x 60."],
      ["val", "O que é atividade que não agrega?", "A que o cliente não pagaria.", "Espera."],
      ["des", "Qual a principal desvantagem?", "Custo e volume de dados.", "Manter atualizado."],
      ["cur", "É a curva ABC?", "Não: a curva classifica estoque.", "Pareto."],
      ["abm", "O que é ABM?", "Gestão que usa o ABC para melhorar processos.", "Reduzir retrabalho."]
    ],
    mapa: ["ABC", [["Lógica", [["Recurso → atividade"], ["Atividade → produto"]]], ["Direcionador", [["1º: recursos"], ["2º: atividades"]]], ["Revela", [["Pequeno e complexo é caro"], ["O que não agrega"]]], ["Limites", [["Caro"], ["Não é curva ABC"]]]]],
    itens: [
      ["C", "vol", "Inspeção de R$ 9.000, com 10 inspeções para 1.000 unidades de A e 20 para 100 de B, atribui a B, pelo ABC, R$ 60 por unidade.", "1) 9.000 ÷ 30 = 300 por inspeção. 2) B: 20 × 300 = 6.000. 3) 6.000 ÷ 100 = <b>60</b>. 4) A: 3.", "Por unidade seria 8,18.", "Dividir pelas unidades logo no início.", "Quem pede dez pratos especiais ocupa a cozinha.", "Primeiro a atividade."],
      ["E", "ind", "O ABC foi criado para melhorar a alocação dos custos diretos.", "1) Direto já se sabe de quem é. 2) O problema é o <b>indireto</b>. 3) Pode ser usado com diretos, mas não muda nada.", "Tecido da camisa: direto.", "Troca só o prefixo.", "O dono do prato é fácil; o da louça, não.", "ABC: indiretos."],
      ["E", "dir", "O direcionador de recursos leva o custo das atividades aos produtos.", "1) Recursos → <b>atividades</b>. 2) Atividades → produtos: direcionador de <b>atividades</b>.", "Tempo do salário na inspeção: 1º.", "Nomes parecidos.", "Primeiro ônibus, depois metrô.", "O nome diz o que sai."],
      ["C", "val", "No ABC, a movimentação interna de materiais tende a ser classificada como atividade que não agrega valor.", "1) O cliente não paga por isso. 2) Pode ser necessária. 3) Meta: reduzir.", "Peça anda 500 m entre setores.", "Confundir necessário com valioso.", "Ninguém paga mais porque o prato passeou.", "Cliente pagaria?"],
      ["C", "des", "O custo de implantação e a quantidade de informações exigidas são desvantagens do ABC.", "1) Mapear atividades. 2) Medir direcionadores. 3) Atualizar. 4) Avaliar custo e benefício.", "Fábrica com 300 atividades.", "Achar que é sempre o melhor.", "Balança de laboratório para pesar batata.", "Preciso e caro."],
      ["E", "cur", "O custeio ABC classifica os itens de estoque em classes conforme o valor.", "1) Isso é <b>curva ABC</b>. 2) Custeio: Activity-Based Costing. 3) Só a sigla coincide.", "Classe A: 20% dos itens, 80% do valor.", "Mesma sigla.", "Manga fruta e manga de camisa.", "A de atividade."]
    ]
  });

  n("MAT.amort", {
    secoes: [["SAC, Price e outros sistemas",
      p("<b>Prestação = amortização + juros</b>. Juros incidem sobre o <b>saldo devedor</b> anterior. Só a amortização diminui a dívida.") + ex("deve 1.000 a 2%: juros 20. Paga 270: amortiza 250, deve 750.") +
      t(["", "<b>SAC</b>", "<b>Price</b> (francês)"], [["Constante", "<b>Amortização</b>", "<b>Prestação</b>"], ["Prestação", "Cai em linha reta", "Igual"], ["Juros", "Caem em linha reta", "Caem, cada vez mais rápido"], ["Amortização", "D ÷ n", "Cresce ×(1+i)"], ["1ª prestação", "Maior", "Menor"], ["Total de juros", "<b>Menor</b>", "<b>Maior</b>"]]) +
      p("<b>SAC</b>: R$ 1.000, 4 meses, 2%. Amortização 250.") +
      t(["Mês", "Juros", "Prestação", "Saldo"], [["1", "20", "270", "750"], ["2", "15", "265", "500"], ["3", "10", "260", "250"], ["4", "5", "255", "0"]]) + ex("total de juros 50 = i × D × (n+1)/2 = 0,02 × 1.000 × 2,5.") +
      p("Atalho do SAC: saldo depois de k = D − k×A; juros do mês k = i × (saldo depois de k−1). A prestação cai <b>i × A</b> por mês: 0,02 × 250 = 5.") +
      p("<b>Price</b>: prestação = D × i ÷ [1 − (1+i)<sup>−n</sup>].") +
      t(["Mês", "Prestação", "Juros", "Amortização", "Saldo"], [["1", "262,62", "20,00", "242,62", "757,38"], ["2", "262,62", "15,15", "247,48", "509,90"], ["3", "262,62", "10,20", "252,43", "257,47"], ["4", "262,62", "5,15", "257,47", "0"]]) + ex("juros totais: 50,50. Mais que os 50 do SAC.") +
      dica("no Price, o saldo é o <b>valor presente das prestações que faltam</b>. Metade do prazo <b>não</b> é metade da dívida: deve-se mais.") +
      p("<b>Taxa</b>: “12% ao ano, capitalização mensal” é <b>nominal</b>: use 1% ao mês. Efetiva anual: 1,01<sup>12</sup> − 1 = 12,68%.") +
      t(["Outro sistema", "Como"], [["<b>Misto</b> (SAM)", "Média de SAC e Price: (270 + 262,62)/2 = 266,31"], ["<b>Americano</b>", "Só juros; o principal no <b>fim</b>: 20, 20, 20, 1.020"], ["Pagamento único", "Tudo no fim: 1.000 × 1,02<sup>4</sup>"]]) +
      p("<b>Carência</b>: se os juros não são pagos, somam-se ao saldo. <b>Entrada</b>: tire antes.") + ex("1.000 com 2 meses sem pagar nada: 1.040,40.")]],
    pontos: [
      ["pre", "O que forma a prestação?", "Amortização + juros.", "250 + 20."],
      ["jur", "Sobre o que incidem os juros?", "Saldo devedor anterior.", "750 × 2% = 15."],
      ["sac", "O que é constante no SAC?", "A amortização.", "D ÷ n."],
      ["pri", "O que é constante no Price?", "A prestação.", "262,62."],
      ["tot", "Em qual se paga mais juros?", "Price.", "50,50 x 50."],
      ["cai", "Quanto cai a prestação no SAC?", "i × A por período.", "5."],
      ["amo", "Como cresce a amortização no Price?", "×(1 + i).", "242,62 → 247,48."],
      ["ame", "O que é o americano?", "Só juros e principal no fim.", "1.020 no último."],
      ["mis", "O que é o misto?", "Média de SAC e Price.", "266,31."],
      ["sal", "Metade do prazo no Price é metade da dívida?", "Não, deve-se mais.", "509,90 de 1.000."]
    ],
    mapa: ["Amortização", [["Base", [["Prestação = A + J"], ["Juros sobre o saldo"]]], ["SAC", [["A igual"], ["Prestação cai i × A"], ["Menos juros"]]], ["Price", [["Prestação igual"], ["A cresce 1 + i"]]], ["Outros", [["Misto: média"], ["Americano: fim"]]]]],
    itens: [
      ["C", "sac", "Em dívida de R$ 1.000 pelo SAC, em 4 meses a 2% ao mês, a terceira prestação é de R$ 260.", "1) A = 250. 2) Após 2 pagas: 500. 3) Juros: 10. 4) 250 + 10 = <b>260</b>.", "Ou 270 − 2 × 5.", "Usar o saldo após 3.", "Escada de degraus iguais.", "Saldo antes de pagar."],
      ["E", "pri", "No sistema Price, as amortizações são constantes e as prestações, decrescentes.", "1) Isso é <b>SAC</b>. 2) Price: prestação igual, amortização <b>crescente</b>.", "242,62; 247,48; 252,43.", "Troca de nomes.", "P de Price, P de prestação.", "Price: prestação parada."],
      ["E", "sal", "Paga metade das prestações pelo Price, resta metade do saldo devedor.", "1) No começo paga mais juros. 2) Amortizou menos. 3) Resta <b>mais</b> da metade. 4) No SAC, sim, é metade.", "509,90 de 1.000.", "Parcelas iguais sugerem divisão igual.", "Metade da estrada, menos da metade da serra.", "Price amortiza tarde."],
      ["C", "tot", "Mantidos o valor, o prazo e a taxa, o total de juros no Price é superior ao do SAC.", "1) SAC reduz o saldo mais cedo. 2) Menos saldo, menos juros. 3) 50 x 50,50.", "Em 30 anos a diferença é enorme.", "Olhar só a 1ª prestação.", "Quem devolve antes paga menos aluguel.", "SAC custa menos."],
      ["C", "ame", "No sistema americano sem fundo, os juros são pagos periodicamente e o principal, ao final.", "1) Saldo não muda. 2) Juros iguais. 3) Última = juros + principal.", "20, 20, 20, 1.020.", "Achar que nada se paga antes.", "Aluga o dinheiro e devolve inteiro.", "Fim: principal."],
      ["E", "amo", "No Price a 2% ao mês, se a primeira amortização é de R$ 242,62, a segunda é também de R$ 242,62.", "1) Cresce ×1,02. 2) 242,62 × 1,02 = <b>247,48</b>. 3) Os juros caem no mesmo valor.", "Terceira: 252,43.", "A prestação é que é igual.", "Fatia de juros diminui, a outra cresce.", "Soma fixa, partes mudam."]
    ]
  });

  n("DC.ctrl", {
    secoes: [["Controle de constitucionalidade",
      p("Verifica se a lei respeita a Constituição. Pressupostos: Constituição <b>rígida</b> e <b>supremacia</b>.") +
      t(["Vício", "Onde", "Exemplo"], [["<b>Formal</b>", "No caminho: quem propôs, quórum, competência", "Deputado propõe aumento a servidor"], ["<b>Material</b>", "No conteúdo", "Imposto com confisco"], ["Por <b>omissão</b>", "Falta a lei", "Direito sem norma"]]) +
      t(["Momento", "Quem", "Exemplo"], [["<b>Preventivo</b>", "Comissões, <b>veto jurídico</b>; no STF, mandado de segurança de <b>parlamentar</b>", "Antes de virar lei"], ["<b>Repressivo</b>", "Judiciário, em regra; Legislativo pode sustar ato que exorbita e rejeitar medida provisória", "Depois"]]) +
      t(["", "<b>Difuso</b> (caso concreto)", "<b>Concentrado</b> (em tese)"], [["Quem julga", "Qualquer juiz ou tribunal", "STF (Constituição federal); TJ (estadual, LODF)"], ["Objeto", "Questão no meio do caso", "A própria lei"], ["Efeito", "Entre as partes; em <b>repercussão geral</b>, o STF dá efeito amplo", "<b>Todos</b> e vinculante"], ["Data", "Desde o início", "Desde o início, com <b>modulação</b> por <b>2/3</b>"]]) +
      p("<b>Reserva de plenário</b> (art. 97; SV 10): tribunal só declara por <b>maioria absoluta</b> do pleno ou órgão especial. Afastar a lei sem declarar também viola. Dispensa se já há decisão do STF ou do próprio pleno. Juiz de 1º grau não segue isso.") + ex("turma deixa de aplicar lei “por justiça”: nulo.") +
      t(["Ação", "Para quê", "Objeto"], [["<b>ADI</b>", "Declarar inconstitucional", "Lei ou ato <b>federal ou estadual</b>, <b>depois</b> da Constituição"], ["<b>ADC</b>", "Confirmar", "Só <b>federal</b>, com controvérsia judicial relevante"], ["<b>ADO</b>", "Omissão", "Dá ciência; órgão administrativo: 30 dias"], ["<b>ADPF</b>", "Preceito fundamental; <b>subsidiária</b>", "Também <b>municipal</b> e <b>anterior a 1988</b>"], ["ADI interventiva", "Princípios sensíveis", "Só o Procurador-Geral da República"]]) +
      dica("lei do <b>DF</b>: cabe ADI no STF se tratou de matéria <b>estadual</b>; se <b>municipal</b> (IPTU), não (Súmula 642). Resta ADPF ou ação no TJDFT.") +
      p("<b>Legitimados</b> (art. 103): Presidente; Mesas do Senado, Câmara, assembleias e <b>Câmara Legislativa</b>; <b>governador</b>; PGR; Conselho Federal da OAB; <b>partido com representação no Congresso</b>; confederação sindical ou entidade de classe nacional.") +
      t(["Precisam de <b>pertinência temática</b>", "Precisam de advogado"], [["Governador, Mesas estaduais e do DF, confederação e entidade", "Só partido, confederação e entidade"]]) + ex("governador do DF contra lei de Goiás: mostra o prejuízo ao DF.") +
      p("Não se desiste da ação. O <b>PGR</b> opina; o <b>AGU</b> defende a lei. <b>Amicus curiae</b>: terceiro que ajuda. Maioria: <b>6</b> votos, com <b>8</b> presentes. ADI e ADC têm efeito <b>dúplice</b>: improcedente uma, equivale à outra. Efeito vinculante alcança Judiciário e Administração, <b>não</b> o Legislativo ao legislar.") +
      p("<b>Repristinação</b>: derrubada a lei, volta a que ela revogou, em regra. Lei anterior a 1988 incompatível: <b>não recepcionada</b>, não inconstitucional. <b>Senado</b> pode suspender lei julgada no difuso (art. 52, X); o STF já trata como publicidade.")]],
    pontos: [
      ["vic", "Vício formal e material?", "No processo; no conteúdo.", "Iniciativa x confisco."],
      ["dif", "Difuso e concentrado?", "Qualquer juiz no caso; STF ou TJ em tese.", "Partes x todos."],
      ["res", "O que é reserva de plenário?", "Maioria absoluta do tribunal.", "SV 10."],
      ["adi", "Objeto da ADI?", "Lei federal ou estadual pós-1988.", "Municipal não."],
      ["adc", "Objeto da ADC?", "Só lei federal.", "Com controvérsia."],
      ["adpf", "Quando usar ADPF?", "Sem outro meio eficaz; municipal e pré-1988.", "Subsidiária."],
      ["df", "Lei do DF vai ao STF por ADI?", "Só em matéria estadual.", "ICMS sim, IPTU não."],
      ["leg", "Quem precisa de pertinência?", "Governador, Mesas locais, confederação e entidade.", "Partido não."],
      ["mod", "Quórum da modulação?", "Dois terços: 8.", "Segurança jurídica."],
      ["prev", "Quem faz controle preventivo no Judiciário?", "STF, em ação de parlamentar.", "Processo legislativo."]
    ],
    mapa: ["Controle", [["Vício", [["Formal"], ["Material"], ["Omissão"]]], ["Difuso", [["Qualquer juiz"], ["Reserva de plenário"]]], ["Concentrado", [["ADI: federal e estadual"], ["ADC: federal"], ["ADPF: o resto"]]], ["Regras", [["6 votos"], ["Modula: 8"], ["Não vincula legislador"]]]]],
    itens: [
      ["C", "df", "Não cabe ação direta no STF contra lei do DF editada no exercício de competência municipal.", "1) Súmula 642. 2) O DF soma as duas. 3) IPTU, ISS: municipal. 4) Cabe ADPF ou ação no TJDFT frente à LODF.", "Lei de ICMS do DF: ADI cabe.", "Toda lei distrital parece estadual.", "Mesmo crachá, dois setores.", "Pergunte: estado ou município?"],
      ["E", "adc", "A ação declaratória de constitucionalidade pode ter por objeto lei estadual.", "1) Só <b>federal</b>. 2) ADI: federal e estadual. 3) Exige controvérsia judicial relevante.", "Lei estadual com dúvida: ADI ou ADPF.", "São ações gêmeas, menos nisso.", "Porta mais estreita.", "ADC: federal."],
      ["E", "res", "O juiz de primeiro grau deve observar a reserva de plenário para afastar lei inconstitucional.", "1) Vale para <b>tribunais</b>. 2) Juiz decide só. 3) Turma e câmara precisam enviar ao pleno.", "Juiz de Brasília afasta a lei no caso.", "Parece garantia geral.", "Quem mora sozinho não faz assembleia.", "Tribunal: pleno."],
      ["C", "mod", "O STF pode, por maioria de dois terços, restringir os efeitos da declaração de inconstitucionalidade.", "1) Lei 9.868, art. 27. 2) Segurança jurídica ou excepcional interesse social. 3) 8 de 11. 4) Regra: desde o início.", "Vale só a partir de 2024.", "Usar maioria absoluta.", "Dar prazo para mudar de casa.", "Declara 6, modula 8."],
      ["E", "leg", "Partido político sem representante no Congresso pode propor ADI, desde que tenha registro nacional.", "1) Exige <b>representação no Congresso</b>. 2) Basta 1 parlamentar em uma das Casas. 3) Perder depois não extingue a ação.", "1 deputado federal: pode.", "Registro parece bastar.", "Só fala quem tem assento.", "Um assento basta, zero não."],
      ["C", "adpf", "Lei anterior à Constituição de 1988 pode ser objeto de ADPF.", "1) ADI não aceita. 2) Lei 9.882 prevê. 3) O resultado: recepcionada ou não. 4) É subsidiária.", "ADPF 357, sobre ordem entre União e estados.", "Aplicar a regra da ADI.", "Ferramenta para casa antiga.", "Velha: ADPF."],
      ["E", "dif", "A decisão em ADI vincula o Poder Legislativo, que não pode editar nova lei com o mesmo conteúdo.", "1) Vincula <b>Judiciário e Administração</b>. 2) O legislador pode tentar de novo. 3) Evita congelar o Direito. 4) A nova lei pode cair também.", "Congresso reage com outra lei.", "“Contra todos” parece incluir.", "O juiz apita, mas não escreve a regra.", "Legislar segue livre."]
    ]
  });

  n("CG.regime", {
    secoes: [["Competência e caixa",
      t(["", "<b>Competência</b>", "<b>Caixa</b>"], [["Receita", "Quando <b>ganha</b> (entrega)", "Quando <b>recebe</b>"], ["Despesa", "Quando <b>incorre</b>", "Quando <b>paga</b>"], ["Uso", "Obrigatório na contabilidade", "DFC, controles, certos tributos"]]) + ex("vendeu em dezembro, recebeu em março: dezembro na competência, março no caixa.") +
      p("<b>Confronto</b>: a despesa ligada à receita entra <b>junto</b> dela.") + ex("comissão entra no mês da venda.") +
      t(["Situação", "Dinheiro", "Conta", "Exemplo"], [["Pagou <b>antes</b> de usar", "Já saiu", "<b>Ativo</b>: despesa antecipada", "Seguro anual"], ["Usou antes de <b>pagar</b>", "Vai sair", "<b>Passivo</b>: salários a pagar", "Folha de dezembro"], ["Recebeu <b>antes</b> de entregar", "Já entrou", "<b>Passivo</b>: adiantamento ou receita diferida", "Curso vendido"], ["Entregou antes de <b>receber</b>", "Vai entrar", "<b>Ativo</b>: clientes", "Venda a prazo"]]) +
      p("<b>Exemplo de dezembro</b> (R$):") +
      t(["Fato", "Competência", "Caixa"], [["Vendeu 1.000, recebeu 600", "+1.000", "+600"], ["Salário de 300, paga em janeiro", "−300", "0"], ["Seguro de 12 meses: pagou 1.200 em 1º/12", "−100", "−1.200"], ["Recebeu 200 de venda de novembro", "0", "+200"], ["Adiantamento de 500 para janeiro", "0", "+500"], ["Depreciação 50", "−50", "0"], ["<b>Resultado</b>", "<b>+550</b>", "<b>+100</b>"]]) +
      dica("lucro não é dinheiro. A depreciação reduz o lucro e nunca sai do caixa no mês.") +
      p("<b>Ajuste mês a mês</b>: divida pelo período e conte os meses usados.") + ex("seguro de 2.400 por 12 meses, pago em 1º/9: até 31/12 usou 4 × 200 = 800; restam 1.600 no ativo.") +
      p("<b>Receita</b> (CPC 47): quando transfere o <b>controle</b> ao cliente, de uma vez ou ao longo do tempo.") + ex("assinatura anual: 1/12 por mês.") +
      t(["Setor público", "Regime"], [["Orçamentário", "Receita: caixa; despesa: empenho"], ["Patrimonial", "Competência"]])]],
    pontos: [
      ["comp", "O que é competência?", "Registrar no período do fato.", "Venda de dezembro."],
      ["cx", "O que é caixa?", "Registrar quando o dinheiro anda.", "Recebimento em março."],
      ["conf", "O que é confronto?", "Despesa junto da receita que gerou.", "Comissão."],
      ["ant", "Despesa paga antes é o quê?", "Ativo.", "Seguro."],
      ["dif", "Receita recebida antes é o quê?", "Passivo.", "Curso vendido."],
      ["dep", "Depreciação no caixa?", "Não aparece.", "Sem saída."],
      ["mes", "Como ratear o seguro?", "Valor ÷ meses × meses usados.", "800 de 2.400."],
      ["dfc", "Que demonstração usa caixa?", "DFC.", "As outras: competência."]
    ],
    mapa: ["Regimes", [["Competência", [["Fato"], ["Obrigatório"], ["Confronto"]]], ["Caixa", [["Dinheiro"], ["DFC"]]], ["Antes", [["Pagou antes: ativo"], ["Recebeu antes: passivo"]]], ["Depois", [["Deve: passivo"], ["A receber: ativo"]]]]],
    itens: [
      ["C", "mes", "Seguro anual de R$ 2.400 contratado e pago em 1º de setembro gera, até 31 de dezembro, despesa de R$ 800.", "1) 2.400 ÷ 12 = 200. 2) Setembro a dezembro: 4. 3) <b>800</b>. 4) Ativo: 1.600.", "No caixa: 2.400.", "Contar 3 meses.", "Pizza de 12 fatias, comeu 4.", "Mês usado, mês gasto."],
      ["E", "dif", "O valor recebido por serviço a ser prestado no ano seguinte é receita do ano do recebimento, pela competência.", "1) Nada foi entregue. 2) É <b>passivo</b>. 3) Vira receita na prestação. 4) No caixa, entraria já.", "Recebeu 500 em dezembro, aula em janeiro.", "O dinheiro está na conta.", "Pagaram o bolo que você não assou.", "Recebeu antes, deve."],
      ["E", "dep", "Pelo regime de caixa, a depreciação do período reduz o resultado.", "1) Não há <b>saída</b>. 2) Caixa ignora. 3) Só aparece na compra do bem. 4) Competência: reduz.", "Carro 50 mil: caixa −50 na compra.", "É despesa conhecida.", "O carro envelhece sem você abrir a carteira.", "Sem saída, sem caixa."],
      ["C", "comp", "Vendas de R$ 1.000 com recebimento de R$ 600 e salários de R$ 300 a pagar resultam em R$ 700 pela competência e R$ 600 pelo caixa.", "1) Competência: 1.000 − 300 = 700. 2) Caixa: 600 − 0. 3) Diferenças viram 400 a receber e 300 a pagar.", "400 − 300 = 100, a diferença.", "Misturar os dois.", "Quanto ganhei x quanto tenho.", "Fato x dinheiro."],
      ["C", "conf", "A comissão sobre vendas deve ser reconhecida no mesmo período da receita correspondente, ainda que paga depois.", "1) Confronto. 2) Dezembro: receita e comissão. 3) Passivo até pagar.", "Venda 1.000, comissão 50 em janeiro.", "Esperar o pagamento.", "Prato e louça na mesma conta.", "Andam juntas."],
      ["E", "dfc", "Todas as demonstrações contábeis obrigatórias são elaboradas pela competência.", "1) CPC 26: exceto informações de <b>fluxo de caixa</b>. 2) A DFC usa caixa. 3) “Todas” derruba.", "Balanço, DRE, DMPL e DVA: competência.", "A regra é quase geral.", "Uma ovelha diferente.", "Menos a DFC."]
    ]
  });

  n("PT.morf", {
    secoes: [["Classes de palavras",
      p("São <b>10</b>. A classe depende do <b>uso na frase</b>, não só da palavra.") +
      t(["Variáveis", "Papel", "Exemplo"], [["<b>Substantivo</b>", "Nomeia", "imposto"], ["<b>Adjetivo</b>", "Qualifica o nome", "alto"], ["<b>Artigo</b>", "o, um", "o fiscal"], ["<b>Pronome</b>", "Substitui ou acompanha", "ele, este"], ["<b>Numeral</b>", "Quantidade, ordem", "dois"], ["<b>Verbo</b>", "Ação, estado, fenômeno", "pagar"]]) +
      t(["Invariáveis", "Papel", "Exemplo"], [["<b>Advérbio</b>", "Modifica verbo, adjetivo ou advérbio", "muito alto"], ["<b>Preposição</b>", "Liga termos", "de, com"], ["<b>Conjunção</b>", "Liga orações ou iguais", "mas, que"], ["<b>Interjeição</b>", "Emoção", "Ah!"]]) +
      t(["Palavra", "Classe A", "Classe B"], [["<b>alto</b>", "Prédio alto: adjetivo", "Falou alto: advérbio"], ["<b>muito</b>", "Muitos livros: pronome (varia)", "Muito bons: advérbio (não varia)"], ["<b>bastante</b>", "Bastantes provas (= muitas)", "Bastante difíceis (= muito)"], ["<b>meio</b>", "Meia maçã: numeral", "Meio cansada: advérbio"], ["<b>jantar</b>", "Vou jantar: verbo", "O jantar: substantivo"], ["<b>a</b>", "A lei: artigo; vi-a: pronome", "Fui a Goiás: preposição"], ["<b>só</b>", "Está só (sozinho): adjetivo", "Só ele (somente): advérbio"]]) +
      dica("teste: troque por feminino ou plural. Mudou? Adjetivo ou pronome. Não mudou? Advérbio.") +
      t(["A palavra <b>que</b>", "Teste", "Exemplo"], [["<b>Pronome relativo</b>", "= o qual", "A lei que li"], ["<b>Conjunção integrante</b>", "Oração = isso", "Quero que venha"], ["Conjunção consecutiva", "Após tão, tanto", "Tão alto que caiu"], ["Advérbio", "= quão", "Que lindo!"], ["Preposição", "= de", "Tenho que ir"]]) +
      t(["A palavra <b>se</b>", "Teste", "Exemplo"], [["<b>Condição</b>", "= caso", "Se chover"], ["<b>Integrante</b>", "= isso", "Não sei se vem"], ["<b>Apassivadora</b>", "Vira passiva", "Vendem-se casas = casas são vendidas"], ["<b>Indeterminadora</b>", "Não vira; verbo no singular", "Precisa-se de fiscais"], ["Reflexivo", "= a si mesmo", "Cortou-se"]]) +
      t(["Verbo", "Valor"], [["Pretérito <b>perfeito</b>", "Acabou: paguei"], ["<b>Imperfeito</b>", "Durava: pagava"], ["Mais-que-perfeito", "Antes de outro passado: pagara = tinha pagado"], ["Futuro do <b>pretérito</b>", "Hipótese: pagaria"], ["Subjuntivo", "Dúvida, desejo: que pague"]]) +
      p("<b>Flexão que cai</b>: cidadãos, capitães, guardiões; guarda-<b>chuvas</b>, guardas-civis; segundas-feiras; altos-relevos; abaixo-assinados.") + ex("verbo + nome: só o nome varia. Dois nomes variáveis: os dois.") +
      p("<b>Grau</b>: diminutivo pode ser carinho ou desprezo.") + ex("“leizinha”: ironia.")]],
    pontos: [
      ["uso", "O que define a classe?", "O uso na frase.", "O jantar x vou jantar."],
      ["adv", "Adjetivo ou advérbio?", "Adjetivo varia e qualifica nome; advérbio não varia.", "Alta voz x falou alto."],
      ["bas", "Bastante ou bastantes?", "Troque por muito ou muitos.", "Bastantes provas."],
      ["mei", "Meio ou meia?", "Metade varia; um pouco não.", "Meio cansada."],
      ["que", "Que relativo ou integrante?", "= o qual; oração = isso.", "Lei que li x quero que venha."],
      ["se", "Se apassivador ou indeterminador?", "Vira passiva ou não.", "Vendem-se casas; precisa-se de."],
      ["tem", "Perfeito e imperfeito?", "Acabou; durava.", "Paguei x pagava."],
      ["plu", "Plural de guarda-chuva e guarda-civil?", "Guarda-chuvas; guardas-civis.", "Verbo x substantivo."],
      ["a", "Quais classes tem o a?", "Artigo, pronome e preposição.", "A lei; vi-a; fui a."]
    ],
    mapa: ["Classes", [["Variam", [["Nome"], ["Adjetivo"], ["Pronome"], ["Verbo"]]], ["Não variam", [["Advérbio"], ["Preposição"], ["Conjunção"]]], ["Que", [["O qual"], ["Isso"]]], ["Se", [["Caso"], ["Passiva"], ["Indetermina"]]]]],
    itens: [
      ["E", "adv", "Em “Os preços subiram rápido”, o vocábulo “rápido” é adjetivo que qualifica “preços”.", "1) Como subiram? Rápido. 2) Modifica o <b>verbo</b>. 3) É <b>advérbio</b>, por isso não foi ao plural.", "“Preços rápidos” mudaria tudo.", "A forma é de adjetivo.", "O jeito de andar não é a roupa.", "Não variou: advérbio."],
      ["C", "que", "Em “O auditor disse que a nota era falsa”, o “que” é conjunção integrante.", "1) Disse <b>isso</b>. 2) A oração completa o verbo. 3) Não dá para trocar por “o qual”.", "“A nota que vi”: relativo.", "O relativo é muito comum.", "Caixa trocada por isso.", "Isso: integrante."],
      ["E", "se", "Em “Precisa-se de auditores”, o verbo deveria estar no plural, em concordância com “auditores”.", "1) Há <b>preposição</b>: de. 2) Não vira passiva. 3) Sujeito indeterminado: <b>singular</b>.", "“Contratam-se auditores”: plural.", "Vendem-se casas serve de armadilha.", "Preposição tranca o verbo.", "Com de: singular."],
      ["C", "bas", "Está correta a frase “Há bastantes razões para recorrer”.", "1) Muitas razões. 2) Varia: <b>bastantes</b>. 3) “Bastante boas”: muito boas, não varia.", "Bastantes provas, bastante claras.", "Soa estranho.", "Teste do muito.", "Muitas: bastantes."],
      ["C", "tem", "Em “Quando cheguei, ele pagara a conta”, a forma “pagara” equivale a “tinha pagado”.", "1) Dois passados. 2) O mais antigo: <b>mais-que-perfeito</b>. 3) Simples = composto.", "Primeiro pagou, depois cheguei.", "Confundir com futuro (pagará).", "O passado do passado.", "-ra sem acento: antes."],
      ["E", "mei", "A frase “A diretora ficou meia preocupada” atende à norma-padrão.", "1) Um pouco: advérbio. 2) Não varia: <b>meio</b>. 3) “Meia” só metade: meia hora.", "Meio-dia e meia (hora).", "Muito ouvido na rua.", "Não se corta a diretora ao meio.", "Um pouco: meio."]
    ]
  });

  n("DT.mun", {
    secoes: [["Impostos municipais: IPTU, ITBI e ISS (no DF, do próprio DF)",
      t(["", "IPTU", "ITBI", "ISS"], [["Fato", "Propriedade, domínio útil ou posse urbana", "Transmissão <b>onerosa entre vivos</b> de imóvel e direitos reais, menos garantia", "Serviço da <b>lista</b> da LC 116/2003"], ["Base", "Valor venal", "Valor de mercado da transmissão", "<b>Preço</b> do serviço"], ["Lançamento", "Ofício", "Declaração, em geral", "Homologação"], ["Alíquota", "Progressiva por valor; diferente por local e uso", "Proporcional (Súmula 656)", "<b>2% a 5%</b>"], ["90 dias", "Alíquota sim; <b>base não</b>", "Sim", "Sim"]]) +
      p("<b>IPTU</b>: também pode ser progressivo <b>no tempo</b>, como sanção (Estatuto da Cidade): notifica, 1 ano para projeto e 2 para obra; alíquota sobe até <b>dobrar</b> por ano, máximo <b>15%</b>, por 5 anos; depois, desapropria com títulos.") + ex("terreno vazio de 1% para 2%, 4%...") +
      t(["Progressão", "Objetivo"], [["Valor do imóvel", "Arrecadar conforme a riqueza"], ["No tempo", "Forçar o uso (extrafiscal)"]]) +
      p("<b>ITBI</b>: município do <b>imóvel</b>. Não incide na hipoteca e na usucapião. Imunidade: capital e reorganização de empresas.") +
      p("<b>ISS</b>: onde está o <b>estabelecimento do prestador</b>; exceções da LC 116, art. 3º: onde é <b>executado</b>, como construção, limpeza, vigilância, eventos, transporte municipal.") + ex("firma de Goiânia limpa prédio em Brasília: ISS ao DF. Contador de Goiânia: ISS a Goiânia.") +
      t(["ISS não incide", "Exemplo"], [["<b>Exportação</b>, se o resultado é fora", ""], ["Trabalho com vínculo de emprego, avulso, diretor", ""], ["Juros e valores do mercado financeiro", ""], ["Locação de bem móvel (SV 31)", "Aluguel de máquina sem operador"]]) + dica("exportar serviço com resultado <b>no Brasil</b>, ainda que pago de fora, tem ISS.") +
      p("<b>Mínimo de 2%</b>: benefício que reduz abaixo é nulo e pode ser improbidade. Exceções: construção civil e transporte coletivo municipal.") +
      p("<b>Lei complementar</b> fixa máximas e mínimas, exclui exportação e regula isenções do ISS (Constituição, art. 156, §3º).") +
      t(["Mercadoria + serviço", "Paga"], [["Serviço na lista, sem ressalva", "Só ISS sobre tudo"], ["Na lista, <b>com ressalva</b>", "ISS no serviço, ICMS na peça"], ["Fora da lista", "Só ICMS sobre tudo"]]) + ex("oficina: peça com ICMS. Restaurante: ICMS em tudo.") +
      p("O <b>DF</b> cobra os três (Constituição, art. 147). O ISS diminui de 2029 a 2032 e termina em 2033.")]],
    pontos: [
      ["tres", "Quais os impostos municipais?", "IPTU, ITBI e ISS.", "DF cobra também."],
      ["prog", "Quais progressões do IPTU?", "Por valor e no tempo.", "Fiscal e extrafiscal."],
      ["tempo", "Limite do progressivo no tempo?", "15%, por 5 anos, no máximo dobrando por ano.", "Terreno vazio."],
      ["itbi", "De quem é o ITBI?", "Do município do imóvel.", "Contrato em outra cidade não importa."],
      ["loc", "Onde se paga o ISS?", "Estabelecimento do prestador, com exceções no local da execução.", "Limpeza: local."],
      ["aliq", "Faixa do ISS?", "2% a 5%.", "LC 116."],
      ["exp", "Serviço exportado paga ISS?", "Não, se o resultado é fora.", "Resultado aqui: paga."],
      ["mix", "Serviço com peça?", "Lista: ISS; ressalva: separa; fora da lista: ICMS.", "Oficina."],
      ["noven", "Base do IPTU espera 90 dias?", "Não. A alíquota espera.", "Só o ano."]
    ],
    mapa: ["Municipais", [["IPTU", [["Valor"], ["Tempo: até 15%"], ["Base sem 90 dias"]]], ["ITBI", [["Oneroso"], ["Local do imóvel"], ["Capital imune"]]], ["ISS", [["Lista"], ["2 a 5%"], ["Prestador ou local"]]], ["DF", [["Cobra os três"], ["ISS acaba em 2033"]]]]],
    itens: [
      ["C", "loc", "O ISS da limpeza de prédio situado no DF, executada por empresa sediada em Goiânia, cabe ao DF.", "1) Regra: prestador. 2) Limpeza é <b>exceção</b>: local da execução. 3) O tomador costuma reter.", "Consultoria: ficaria em Goiânia.", "Aplicar a regra geral.", "Varreu aqui, paga aqui.", "Mão na massa: local."],
      ["E", "aliq", "Lei do DF pode reduzir o ISS de clínicas a 1%, para atrair investimento.", "1) Mínimo <b>2%</b>. 2) Vale também para redução de base que dê o mesmo efeito. 3) Exceções: construção e transporte coletivo.", "Clínica: 2% no mínimo.", "Isenção por lei própria parece livre.", "Piso do elevador.", "2 é o chão."],
      ["E", "exp", "Serviço prestado no DF a empresa estrangeira, com resultado verificado no DF, é isento de ISS por ser exportação.", "1) Resultado <b>aqui</b>: não é exportação. 2) Mesmo pago em dólar. 3) LC 116, art. 2º, parágrafo único.", "Consultoria paga em dólar e usada pela filial de Brasília: tem ISS.", "Pagamento de fora engana.", "Jantou aqui, conta daqui.", "Veja o resultado, não o dinheiro."],
      ["C", "noven", "A fixação da base de cálculo do IPTU não se submete à anterioridade nonagesimal.", "1) Art. 150, §1º. 2) Também a do IPVA. 3) Espera o ano. 4) Alíquota espera os dois.", "Lei de 20/12 com nova planta: vale 1º/1.", "Estender à alíquota.", "Tabela de preço nova no ano novo.", "Base não espera 90."],
      ["E", "prog", "O IPTU progressivo no tempo visa tributar mais quem tem imóvel de maior valor.", "1) Isso é progressão pelo <b>valor</b>. 2) No tempo: punir terreno <b>sem uso</b>. 3) Pode incidir em imóvel barato.", "Lote vazio de 50 mil.", "Mesma palavra, dois fins.", "Multa que cresce x imposto de rico.", "Tempo cobra uso."],
      ["C", "mix", "No fornecimento de mercadoria com serviço não incluído na lista da LC 116/2003, incide ICMS sobre o valor total.", "1) Fora da lista: ISS não alcança. 2) ICMS sobre tudo. 3) É o caso do restaurante.", "Almoço de 50 com serviço: ICMS sobre 50.", "Separar comida e atendimento.", "Fora do cardápio do ISS.", "Fora da lista, tudo ICMS."]
    ]
  });

  n("ECO.dem", {
    secoes: [["Conceitos básicos, demanda e oferta",
      p("<b>Economia</b>: escolhas com recursos <b>escassos</b>. <b>Custo de oportunidade</b>: a melhor alternativa deixada.") + ex("estudar 5 h custa o que você ganharia trabalhando.") +
      p("<b>Fronteira de possibilidades</b>: sobre a curva, eficiente; dentro, sobra recurso; fora, impossível. É <b>côncava</b> porque o custo de oportunidade cresce.") +
      t(["Muda a <b>quantidade</b> (anda na curva)", "Muda a <b>curva</b> (desloca)"], [["Só o <b>preço do próprio bem</b>", "Todo o resto"]]) + dica("“aumentou a demanda” = curva. “Aumentou a quantidade demandada” = preço caiu.") +
      t(["Desloca a demanda", "Direção", "Exemplo"], [["Renda sobe, bem <b>normal</b>", "→", "Cinema"], ["Renda sobe, bem <b>inferior</b>", "←", "Ônibus"], ["Preço do <b>substituto</b> sobe", "→", "Café sobe: chá"], ["Preço do <b>complementar</b> sobe", "←", "Gasolina sobe: carro"], ["Gosto, população, expectativa", "", "Vai subir amanhã: compra hoje"]]) +
      t(["Desloca a oferta", "Direção"], [["Insumo mais caro; <b>imposto</b>", "←"], ["Tecnologia; subsídio", "→"], ["Mais produtores", "→"]]) +
      t(["Choque", "Preço", "Quantidade"], [["Demanda →", "↑", "↑"], ["Demanda ←", "↓", "↓"], ["Oferta →", "↓", "↑"], ["Oferta ←", "↑", "↓"], ["Demanda → e oferta →", "?", "↑"], ["Demanda → e oferta ←", "↑", "?"]]) + ex("geada no café: oferta ←, preço ↑.") +
      p("<b>Equilíbrio</b>: Qd = Qs. Qd = 100 − 2P; Qs = 10 + P: 100 − 2P = 10 + P; <b>P = 30, Q = 40</b>.") +
      t(["Controle", "Só faz efeito se", "Resultado"], [["Preço <b>máximo</b>", "<b>Abaixo</b> do equilíbrio", "<b>Falta</b>"], ["Preço <b>mínimo</b>", "<b>Acima</b> do equilíbrio", "<b>Sobra</b>"]]) + ex("máximo de 20: demanda 60, oferta 30: faltam 30.") +
      p("<b>Imposto por unidade</b>: não importa quem recolhe; pesa mais em quem é <b>menos sensível</b> ao preço.") + ex("imposto de 9: oferta 10 + (P − 9) = 1 + P; 100 − 2P = 1 + P; P = 33. Comprador paga 3 a mais; vendedor recebe 24, 6 a menos.") +
      t(["Bem", "Demanda e preço"], [["<b>Giffen</b>", "Preço sobe, compra <b>mais</b>; inferior, com efeito renda muito forte"], ["<b>Veblen</b>", "Luxo: preço alto atrai"]]) +
      p("<b>Efeito substituição</b>: troca pelo mais barato. <b>Efeito renda</b>: fica mais rico ou pobre. <b>Excedente do consumidor</b>: pagaria − pagou.") + ex("pagaria 50, pagou 30: 20.") +
      p("<b>Micro</b>: mercados e famílias. <b>Macro</b>: país. <b>Positiva</b>: o que é. <b>Normativa</b>: o que deveria ser.")]],
    pontos: [
      ["op", "O que é custo de oportunidade?", "Valor da melhor alternativa deixada.", "Estudar x trabalhar."],
      ["mov", "O que faz andar na curva?", "Só o preço do próprio bem.", "O resto desloca."],
      ["inf", "O que é bem inferior?", "Renda sobe, consumo cai.", "Ônibus."],
      ["sub", "Substituto e complementar?", "Sobe o preço de um: do outro compra mais; compra menos.", "Café e chá; carro e gasolina."],
      ["eq", "Como achar o equilíbrio?", "Iguale demanda e oferta.", "P = 30."],
      ["max", "Preço máximo eficaz causa o quê?", "Falta.", "Abaixo do equilíbrio."],
      ["min", "Preço mínimo eficaz causa o quê?", "Sobra.", "Acima do equilíbrio."],
      ["imp", "Quem suporta o imposto?", "O lado menos sensível ao preço.", "Remédio: comprador."],
      ["gif", "O que é bem de Giffen?", "Sobe o preço, compra mais; é inferior.", "Todo Giffen é inferior."],
      ["fpp", "O que mostra a fronteira?", "Máximo possível com os recursos.", "Dentro: ociosidade."]
    ],
    mapa: ["Demanda e oferta", [["Anda", [["Preço do bem"]]], ["Desloca demanda", [["Renda"], ["Outros bens"], ["Gosto"]]], ["Desloca oferta", [["Custo"], ["Imposto"], ["Tecnologia"]]], ["Governo", [["Máximo: falta"], ["Mínimo: sobra"], ["Imposto divide"]]]]],
    itens: [
      ["E", "mov", "A queda do preço do café desloca para a direita a sua curva de demanda.", "1) Preço <b>do próprio</b> bem: anda na curva. 2) Aumenta a <b>quantidade demandada</b>. 3) Deslocar: renda, gosto, preço do chá.", "Café mais barato: compra 5 em vez de 3, mesma curva.", "O consumo aumentou de fato.", "Descer a escada não muda a escada.", "Preço próprio: na curva."],
      ["C", "eq", "Com Qd = 100 − 2P e Qs = 10 + P, o preço de equilíbrio é 30 e a quantidade, 40.", "1) 100 − 2P = 10 + P. 2) 90 = 3P. 3) P = <b>30</b>. 4) Q = 10 + 30 = 40; confere: 100 − 60.", "A 20: faltam 30.", "Errar o sinal.", "Ponto em que comprador e vendedor concordam.", "Iguale."],
      ["E", "max", "A fixação de preço máximo acima do preço de equilíbrio provoca escassez.", "1) Acima, o mercado já cobra <b>menos</b>. 2) Não tem efeito. 3) Só abaixo há falta.", "Equilíbrio 30, teto 40: nada.", "Teto lembra sempre falta.", "Teto alto não bate na cabeça.", "Teto só aperta embaixo."],
      ["C", "gif", "Todo bem de Giffen é inferior, mas nem todo bem inferior é de Giffen.", "1) Preço sobe: a pessoa empobrece e, por ser inferior, compra mais. 2) Precisa superar a substituição. 3) É raro.", "Pão básico em família muito pobre. Ônibus é só inferior.", "Inverter a relação.", "Todo auditor é servidor; nem todo servidor é auditor.", "Giffen está dentro."],
      ["C", "imp", "Quanto menos sensível ao preço for a demanda em relação à oferta, maior a parcela do imposto suportada pelo comprador.", "1) Quem não pode fugir paga. 2) Não depende de quem recolhe. 3) Remédio: comprador.", "No exemplo: comprador 3, vendedor 6, porque a demanda reage mais.", "Olhar só o nome na guia.", "Chuva molha quem não tem para onde correr.", "Preso paga."],
      ["E", "sub", "Se o preço da gasolina subir, a demanda por carros a gasolina aumentará, tudo o mais constante.", "1) São <b>complementares</b>. 2) Usar carro ficou caro. 3) Demanda por carro <b>cai</b>.", "Substituto seria o elétrico: aumenta.", "Pensar em substitutos.", "Pão caro, menos manteiga.", "Juntos caem juntos."]
    ]
  });
})();
