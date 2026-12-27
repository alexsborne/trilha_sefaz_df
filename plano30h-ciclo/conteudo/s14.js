/* Semana de 24/3/2027. Texto próprio. Formato em ajuda.js (S.assunto). */
(function () {
  "use strict";
  var S = window.SEFAZ, H = S.H, p = H.p, ex = H.ex, dica = H.dica, t = H.t, n = function (id, o) { S.assunto("aut14", id, o); };

  n("CEP.lindb", {
    secoes: [["LINDB: vigência, aplicação e interpretação",
      p("<b>LINDB</b> (Decreto-Lei 4.657/1942): lei <b>sobre as leis</b>. Vale para todos os ramos, não só o Civil.") +
      t(["Quando a lei começa", "Regra"], [["No Brasil, sem data marcada", "<b>45 dias</b> após a publicação"], ["No exterior", "<b>3 meses</b>"], ["Contagem", "<b>Inclui</b> o dia da publicação e o último; vale no dia <b>seguinte</b>"], ["Corrigida <b>antes</b> de valer", "O prazo <b>recomeça</b> para a parte corrigida"], ["Corrigida <b>depois</b> de valer", "A correção é <b>lei nova</b>"]]) + ex("publicada em 1º/3, sem data: conta 1º/3 como dia 1; o 45º é 14/4; vale em <b>15/4</b>.") + p("<b>Vacância</b> (vacatio legis): tempo entre publicar e valer. Nesse período, a lei existe, mas não obriga.") +
      t(["Quando a lei acaba", "Regra"], [["Princípio da <b>continuidade</b>", "Vale até outra modificar ou revogar, salvo se for temporária"], ["Revogação <b>expressa</b>", "A nova diz"], ["Revogação <b>tácita</b>", "É incompatível ou regula <b>toda</b> a matéria"], ["Total e parcial", "<b>Ab-rogação</b> e <b>derrogação</b>"], ["Nova regra geral ou especial “a par” das que existem", "<b>Não</b> revoga"], ["<b>Repristinação</b>", "Lei antiga <b>não</b> volta quando a que a revogou cai, salvo se <b>disser</b>"]]) + ex("B revoga A; C revoga B. A não volta, a não ser que C diga. Diferente: se o STF anula B por inconstitucional, A volta, em regra, porque B nunca valeu.") +
      p("<b>Ninguém se escusa</b> de cumprir a lei dizendo que não conhece (art. 3º). <b>Falta de lei</b> (art. 4º): o juiz decide por <b>analogia, costumes e princípios gerais</b>, nessa ordem. <b>Equidade</b> só quando a lei autoriza.") + dica("<b>A-C-P</b>: analogia, costume, princípio.") + p("O juiz olha os <b>fins sociais</b> e o <b>bem comum</b> (art. 5º).") +
      t(["Lei nova respeita (art. 6º)", "O que é"], [["<b>Ato jurídico perfeito</b>", "Já <b>consumado</b> pela lei da época"], ["<b>Direito adquirido</b>", "Já pode ser exercido, ou só espera prazo ou condição que ninguém muda"], ["<b>Coisa julgada</b>", "Decisão sem recurso"]]) + p("Lei nova tem efeito <b>imediato e geral</b>. Expectativa não é direito adquirido.")],
      ["Conflito entre países e decisões públicas",
      t(["Assunto", "Que lei vale"], [["Nome, capacidade, personalidade, família", "Do <b>domicílio</b> da pessoa"], ["Bens", "De <b>onde estão</b>"], ["Obrigações", "De onde <b>se constituíram</b>; entre ausentes, da residência do <b>proponente</b>"], ["Herança", "Do último <b>domicílio do falecido</b>; bens no Brasil: lei brasileira protege cônjuge e filhos brasileiros, se a de fora não for melhor"], ["Imóvel no Brasil", "Só o <b>juiz brasileiro</b> julga"]]) + p("Sentença estrangeira: quem homologa é o <b>STJ</b>. Não vale no Brasil o que ofende a <b>ordem pública</b>.") +
      t(["Arts. 20 a 30 (Lei 13.655/2018): decisões públicas", "Regra"], [["20", "Não decidir só com valores <b>abstratos</b>: considerar as <b>consequências práticas</b>"], ["21", "Ao anular, indicar as consequências"], ["22", "Considerar os <b>obstáculos reais</b> do gestor"], ["23", "Interpretação nova que cria dever: <b>regra de transição</b>"], ["24", "Rever ato conforme a orientação <b>da época</b>"], ["26", "Permite <b>compromisso</b> com o interessado"], ["28", "Agente responde pessoalmente por <b>dolo ou erro grosseiro</b>"], ["30", "Autoridades devem aumentar a segurança jurídica: súmulas, consultas"]]) + ex("em 2020 o Fisco dizia “não precisa de licença”. Em 2026 muda de ideia: não anula o ato de 2020 com a leitura nova.")]],
    pontos: [
      ["vac", "Lei sem data vale quando?", "45 dias; 3 meses fora do país.", "1º/3 → 15/4."],
      ["cor", "Correção depois de valer?", "É lei nova.", "Antes: prazo recomeça."],
      ["rep", "Lei revogada volta?", "Só se a nova disser.", "A, B, C."],
      ["esp", "Lei especial a par da geral revoga?", "Não.", "Convivem."],
      ["lac", "Falta lei: o que usa?", "Analogia, costumes, princípios.", "A-C-P."],
      ["adq", "Ato jurídico perfeito?", "Já consumado pela lei da época.", "Contrato assinado."],
      ["dom", "Capacidade: que lei?", "Do domicílio.", "Não da nacionalidade."],
      ["obr", "Contrato entre ausentes?", "Residência de quem propôs.", "Proponente."],
      ["con", "Art. 20?", "Pesar consequências práticas.", "Não só valor abstrato."],
      ["err", "Quando o agente responde?", "Dolo ou erro grosseiro.", "Art. 28."]
    ],
    mapa: ["LINDB", [["Vigência", [["45 dias"], ["3 meses fora"], ["Correção"]]], ["Fim", [["Expressa ou tácita"], ["Não ressuscita"]]], ["Países", [["Pessoa: domicílio"], ["Bens: lugar"], ["Contrato: onde nasceu"]]], ["Decisão pública", [["Consequências"], ["Transição"], ["Erro grosseiro"]]]]],
    itens: [
      ["C", "vac", "Salvo disposição contrária, a lei começa a vigorar em todo o país 45 dias depois de oficialmente publicada.", "1) Art. 1º. 2) No exterior, 3 meses. 3) A maioria das leis traz “na data da publicação”.", "1º/3 → 15/4.", "Trocar por 30 dias.", "Produto novo com data de lançamento.", "45 aqui, 3 meses lá."],
      ["E", "rep", "Revogada a lei revogadora, a lei anterior restaura-se automaticamente.", "1) Repristinação não é automática. 2) Precisa vir <b>escrita</b>. 3) Declarar inconstitucional é outra coisa: a antiga volta.", "C revoga B; A continua morta.", "Confundir com controle de constitucionalidade.", "Demitir o substituto não recontrata o antigo.", "Só volta se disser."],
      ["E", "dom", "A capacidade da pessoa é regida pela lei do país de sua nacionalidade.", "1) É a do <b>domicílio</b>. 2) Vale para nome, personalidade e família. 3) Nacionalidade era o critério antigo.", "Italiano que mora em Brasília: lei brasileira.", "O passaporte engana.", "Regras da casa onde mora.", "Pessoa: domicílio."],
      ["C", "err", "O agente público responde pessoalmente por suas decisões ou opiniões técnicas em caso de dolo ou erro grosseiro.", "1) Art. 28. 2) Erro simples não basta. 3) Improbidade exige sempre dolo.", "Parecer que ignora lei clara.", "Exigir só dolo.", "Tropeço x atravessar no vermelho.", "Dolo ou grosseiro."],
      ["C", "lac", "Na omissão da lei, o juiz decidirá conforme a analogia, os costumes e os princípios gerais de direito.", "1) Art. 4º. 2) O juiz não pode deixar de julgar. 3) Equidade só com autorização.", "Regra do carro aplicada a patinete.", "Pôr equidade na lista.", "Receita sem um ingrediente: use parecido.", "A-C-P."],
      ["C", "con", "Nas esferas administrativa, controladora e judicial, não se decidirá com base em valores jurídicos abstratos sem que sejam consideradas as consequências práticas da decisão.", "1) Art. 20. 2) Vale para o <b>controlador</b> também. 3) A motivação mostra necessidade e adequação.", "Anular contrato de merenda: e as crianças?", "Achar que proíbe usar princípios.", "Antes de fechar a ponte, ver o desvio.", "Princípio + consequência."]
    ]
  });

  n("TI.hw", {
    secoes: [["Hardware",
      p("<b>Hardware</b>: a parte física. <b>Software</b>: os programas. <b>Firmware</b>: programa gravado no aparelho, como a <b>UEFI</b> (sucessora da BIOS), que liga e testa o computador.") +
      t(["Processador (CPU)", "Faz"], [["<b>Unidade de controle</b>", "Comanda"], ["<b>Unidade lógica e aritmética</b>", "Calcula e compara"], ["<b>Registradores</b>", "Memória minúscula e a mais rápida"], ["<b>Clock</b> (GHz)", "Ciclos por segundo"], ["<b>Núcleos</b>", "Tarefas ao mesmo tempo"]]) + dica("mais GHz não garante mais rapidez entre processadores de projetos diferentes.") +
      t(["Memória, da mais rápida à mais lenta", "Apaga sem energia?"], [["<b>Registrador</b>", "Sim"], ["<b>Cache</b> L1, L2, L3 (SRAM)", "Sim"], ["<b>RAM</b> (DRAM, DDR4, DDR5)", "<b>Sim</b>: volátil"], ["<b>SSD</b>", "Não"], ["<b>HD</b>", "Não"], ["Fita", "Não: cópia de segurança"]]) + dica("quanto mais rápida, mais cara e <b>menor</b>.") +
      t(["ROM: tipos", "Muda?"], [["ROM", "Não"], ["PROM", "Grava uma vez"], ["EPROM", "Apaga com luz ultravioleta"], ["EEPROM e <b>Flash</b>", "Apaga com eletricidade"]]) +
      t(["", "HD", "SSD"], [["Como", "Disco e braço", "Chips flash, sem parte móvel"], ["Velocidade", "Menor", "Maior"], ["Choque e ruído", "Sensível", "Resiste"], ["Preço por GB", "Menor", "Maior"], ["Ligação", "<b>SATA</b>", "SATA ou <b>NVMe</b> pelo PCIe, mais rápido"]]) + ex("desfragmentar ajuda o HD; no SSD não ajuda e gasta. O SSD usa o TRIM.") +
      p("<b>Memória virtual</b>: usa parte do disco como se fosse RAM. Evita travar, mas é <b>lenta</b>.") + ex("4 GB de RAM e muitos programas: o disco trabalha sem parar. Remédio: mais RAM.") +
      t(["Aparelho", "Entrada ou saída"], [["Teclado, mouse, scanner, microfone, webcam", "<b>Entrada</b>"], ["Impressora, monitor comum, caixa de som", "<b>Saída</b>"], ["Tela de toque, multifuncional, pen drive, placa de rede", "<b>Os dois</b>"]]) +
      t(["Conexão", "Uso"], [["<b>USB</b>", "Tudo; tipo C encaixa dos dois lados"], ["<b>HDMI, DisplayPort</b>", "Imagem e som digitais"], ["<b>VGA</b>", "Imagem analógica"], ["<b>RJ-45</b>", "Rede"], ["PCI Express", "Placas internas"]]) +
      p("<b>Medidas</b>: 1 byte = 8 bits. KB, MB, GB, TB: sobe de 1.024 em 1.024 (ou de 1.000, no rótulo do fabricante).") + ex("internet de 80 <b>megabits</b> por segundo baixa 10 <b>megabytes</b> por segundo.") +
      p("<b>RAID</b>: 0 divide e acelera, <b>sem</b> proteção; 1 espelha; 5 usa paridade e aguenta 1 falha; 6 aguenta 2; 10 espelha e divide.") + ex("4 discos de 1 TB: RAID 0 = 4 TB; 5 = 3; 6 = 2; 10 = 2.") + p("<b>RAID não é backup</b>: apagou o arquivo, apaga em todos.")]],
    pontos: [
      ["vol", "RAM ou SSD perde tudo sem energia?", "RAM.", "Volátil."],
      ["hie", "Ordem de velocidade?", "Registrador, cache, RAM, SSD, HD.", "Rápida é menor."],
      ["cac", "Para que serve a cache?", "Guardar o que o processador usa muito.", "Entre CPU e RAM."],
      ["ssd", "Vantagem do SSD?", "Rápido, sem parte móvel.", "NVMe é mais rápido que SATA."],
      ["vir", "Memória virtual?", "Disco fazendo papel de RAM.", "Lenta."],
      ["io", "Tela de toque?", "Entrada e saída.", "Mostra e recebe."],
      ["bit", "80 megabits são quantos megabytes?", "10.", "Divide por 8."],
      ["rai", "RAID sem proteção?", "0.", "1 espelha."],
      ["bio", "O que é firmware?", "Programa gravado no aparelho.", "UEFI."],
      ["ula", "Quem calcula na CPU?", "Unidade lógica e aritmética.", "Controle comanda."]
    ],
    mapa: ["Hardware", [["Processador", [["Controle"], ["Cálculo"], ["Registradores"]]], ["Memória", [["Cache"], ["RAM: volátil"], ["Virtual"]]], ["Discos", [["HD"], ["SSD"], ["RAID"]]], ["Periféricos", [["Entrada"], ["Saída"], ["Os dois"]]]]],
    itens: [
      ["C", "cac", "A memória cache armazena dados usados com frequência, reduzindo o tempo de acesso do processador.", "1) Fica entre CPU e RAM. 2) Menor e mais rápida. 3) L1 é a mais próxima.", "Conta repetida já está ali.", "Confundir com cache do navegador, que é em disco.", "Temperos na bancada, não na despensa.", "Perto e pequena."],
      ["E", "vir", "A memória virtual amplia fisicamente a RAM e tem a mesma velocidade dela.", "1) Usa o <b>disco</b>. 2) É muito mais lenta. 3) Só evita falta de espaço.", "Notebook lento com muitas abas.", "O nome engana.", "Guardar coisas no carro porque a casa lotou.", "Disco disfarçado."],
      ["C", "bit", "Uma conexão de 80 megabits por segundo permite, em tese, baixar 10 megabytes por segundo.", "1) 1 byte = 8 bits. 2) 80/8 = 10. 3) b minúsculo x B maiúsculo.", "Arquivo de 600 MB: 1 minuto.", "Tratar Mb e MB como iguais.", "Dúzias e unidades.", "Divida por 8."],
      ["E", "rai", "O RAID 0 oferece redundância e tolera a falha de um disco.", "1) Só <b>divide</b> os dados. 2) Um disco falha, perde tudo. 3) RAID 1 e 5 toleram uma falha.", "Usado para velocidade.", "Achar que todo RAID protege.", "Livro rasgado em duas metades, uma em cada mochila.", "Zero proteção."],
      ["C", "ssd", "SSDs não têm partes mecânicas móveis e, por isso, resistem melhor a impactos que os HDs.", "1) Chips flash. 2) Sem disco nem braço. 3) Também são mais rápidos.", "Notebook que cai.", "Achar que nunca se desgastam.", "Livro x vitrola.", "Sem peça móvel."],
      ["E", "vol", "A memória RAM conserva os dados com o computador desligado.", "1) É <b>volátil</b>. 2) Quem conserva: SSD, HD, ROM. 3) Por isso é preciso salvar.", "Faltou luz, perdeu o texto.", "Trocar RAM e ROM.", "Lousa x caderno.", "RAM: apagou, perdeu."]
    ]
  });

  n("MAT.geo", {
    secoes: [["Geometria plana",
      t(["Ângulo", "Regra"], [["Complementares e suplementares", "Somam <b>90°</b>; somam <b>180°</b>"], ["Opostos pelo vértice", "Iguais"], ["Triângulo", "Soma <b>180°</b>; ângulo externo = soma dos dois internos distantes"], ["Polígono de n lados", "Soma interna: <b>(n − 2) × 180°</b>; externa: 360°"]]) + ex("hexágono: 4 × 180 = 720; regular: 120° cada.") +
      t(["Figura", "Área", "Exemplo"], [["Retângulo", "base × altura", "8 × 5 = 40"], ["Quadrado", "lado²", "6² = 36; diagonal 6√2"], ["<b>Triângulo</b>", "base × altura ÷ 2", "8 × 5/2 = 20"], ["Triângulo equilátero", "lado²√3/4", "lado 4: 4√3"], ["<b>Trapézio</b>", "(B + b) × h ÷ 2", "(10 + 6) × 4/2 = 32"], ["<b>Losango</b>", "D × d ÷ 2", "8 × 6/2 = 24"], ["<b>Círculo</b>", "πr²; volta 2πr", "r = 3: 9π e 6π"], ["Setor", "fração do ângulo × πr²", "90° de r = 4: 4π"]]) +
      p("<b>Triângulo retângulo</b>: hipotenusa² = cateto² + cateto² (<b>Pitágoras</b>).") + ex("6 e 8: 36 + 64 = 100, hipotenusa 10. Famílias: 3-4-5, 5-12-13, 8-15-17.") +
      t(["Trigonometria", "É", "30°", "45°", "60°"], [["<b>Seno</b>", "oposto/hipotenusa", "1/2", "√2/2", "√3/2"], ["<b>Cosseno</b>", "adjacente/hipotenusa", "√3/2", "√2/2", "1/2"], ["<b>Tangente</b>", "oposto/adjacente", "√3/3", "1", "√3"]]) +
      p("<b>Existe triângulo</b>? Cada lado tem de ser <b>menor</b> que a soma dos outros.") + ex("3, 4 e 8: não, 3 + 4 = 7.") +
      p("<b>Semelhança</b>: mesmos ângulos, lados na mesma razão. <b>Lado × k: área × k²</b>; volume × k³.") + ex("terreno com lados dobrados: área 4 vezes. Sombra: vareta de 1 m faz 0,5; prédio faz 10: mede 20.") + p("<b>Tales</b>: paralelas cortam outras retas em partes proporcionais.") +
      dica("aumentar o lado de um quadrado em 10% aumenta a área em <b>21%</b> (1,1²).") +
      p("<b>Ângulo na circunferência</b>: o <b>inscrito</b> é metade do <b>central</b>. Triângulo inscrito com o diâmetro como lado é retângulo.") + p("<b>Diagonais</b> de polígono: n(n − 3)/2.") + ex("hexágono: 9.") + p("<b>Unidades</b>: 1 m² = 10.000 cm²; 1 hectare = 10.000 m²; 1 km² = 100 ha.")]],
    pontos: [
      ["pol", "Soma dos ângulos internos?", "(n − 2) × 180°.", "Hexágono 720°."],
      ["tra", "Área do trapézio?", "(B + b)h/2.", "32."],
      ["los", "Área do losango?", "D × d/2.", "24."],
      ["cir", "Área e volta do círculo?", "πr² e 2πr.", "9π e 6π."],
      ["pit", "Pitágoras?", "h² = a² + b².", "6, 8, 10."],
      ["exi", "Quando existe triângulo?", "Cada lado menor que a soma dos outros.", "3, 4, 8 não."],
      ["sem", "Lado dobra, área?", "Quadruplica.", "k²."],
      ["ins", "Ângulo inscrito?", "Metade do central.", "80° → 40°."],
      ["dia", "Quantas diagonais?", "n(n − 3)/2.", "Hexágono 9."],
      ["uni", "1 hectare?", "10.000 m².", "100 m × 100 m."]
    ],
    mapa: ["Geometria", [["Ângulos", [["180° no triângulo"], ["(n−2)×180"]]], ["Áreas", [["Triângulo /2"], ["Trapézio"], ["πr²"]]], ["Retângulo", [["Pitágoras"], ["Seno, cosseno"]]], ["Escala", [["Lado k"], ["Área k²"], ["Volume k³"]]]]],
    itens: [
      ["E", "sem", "Se os lados de um terreno retangular dobram, sua área também dobra.", "1) (2b)(2h) = <b>4bh</b>. 2) Área cresce com k². 3) Perímetro dobra.", "10 × 20 = 200; 20 × 40 = 800.", "Usar a mesma razão.", "Pizza de dobro do diâmetro: 4 vezes.", "k ao quadrado."],
      ["C", "pit", "Um terreno retangular de 60 m por 80 m tem diagonal de 100 m.", "1) 3.600 + 6.400 = 10.000. 2) Raiz: 100. 3) É 3-4-5 vezes 20.", "Atalho pela diagonal: 100 em vez de 140.", "Somar 60 + 80.", "Cortar caminho no gramado.", "3-4-5."],
      ["C", "pol", "Cada ângulo interno de um hexágono regular mede 120°.", "1) (6 − 2) × 180 = 720. 2) 720/6 = 120. 3) Externo: 60.", "Colmeia.", "Usar 6 × 180.", "Três hexágonos fecham 360°.", "n menos 2."],
      ["E", "exi", "É possível construir um triângulo com lados de 3 cm, 4 cm e 8 cm.", "1) 3 + 4 = 7. 2) 7 < 8: não fecha. 3) Com 6: fecha.", "Palitos que não se encontram.", "Conferir só o menor lado.", "Braços curtos para abraçar.", "Maior < soma."],
      ["C", "sem", "O aumento de 10% no lado de um quadrado eleva sua área em 21%.", "1) 1,1² = 1,21. 2) Não é 20%. 3) Reduzir 10%: área cai 19%.", "Lado 10: 100 → 121.", "Dobrar 10%.", "Aumento sobre aumento.", "1,1 ao quadrado."],
      ["C", "cir", "Um setor de 90° em círculo de raio 4 cm tem área de 4π cm².", "1) Círculo: 16π. 2) 90/360 = 1/4. 3) 4π.", "Fatia de pizza.", "Usar 2πr.", "Um quarto da pizza.", "Fração do todo."]
    ]
  });

  n("DC.conc", {
    secoes: [["Constituição: conceito, supremacia e classificação",
      t(["Sentido", "Autor", "A Constituição é"], [["<b>Sociológico</b>", "<b>Lassalle</b>", "A soma dos <b>fatores reais de poder</b>; o texto que não os reflete é “folha de papel”"], ["<b>Político</b>", "<b>Schmitt</b>", "A <b>decisão</b> fundamental; o resto é lei constitucional"], ["<b>Jurídico</b>", "<b>Kelsen</b>", "Norma suprema, do <b>dever ser</b>"], ["Força normativa", "<b>Hesse</b>", "O texto também <b>muda</b> a realidade"], ["Cultural", "Meirelles Teixeira", "Fruto da cultura e que a modela"]]) + dica("<b>S</b>ocio<b>L</b>ógico: La<b>S</b>sa<b>LL</b>e. Pol<b>ITI</b>co: Schm<b>ITT</b>. <b>J</b>urídico: <b>K</b>elsen, vizinhos no alfabeto.") +
      p("<b>Supremacia</b>: tudo abaixo precisa respeitar a Constituição. A supremacia <b>formal</b> existe porque ela é mais <b>difícil de mudar</b> (rígida); daí vem o controle de constitucionalidade.") +
      t(["Critério", "Opções", "A de 1988"], [["<b>Origem</b>", "<b>Promulgada</b> (povo), <b>outorgada</b> (imposta), cesarista (imposta e votada), pactuada", "<b>Promulgada</b>"], ["<b>Forma</b>", "Escrita ou costumeira", "Escrita"], ["<b>Extensão</b>", "Sintética ou <b>analítica</b>", "Analítica"], ["<b>Conteúdo</b>", "Material ou <b>formal</b>", "Formal"], ["<b>Elaboração</b>", "<b>Dogmática</b> ou histórica", "Dogmática"], ["<b>Mudança</b>", "Imutável, <b>rígida</b>, flexível, semirrígida", "Rígida (há quem diga super-rígida)"], ["<b>Finalidade</b>", "Garantia, balanço, <b>dirigente</b>", "Dirigente"], ["<b>Realidade</b> (Loewenstein)", "<b>Normativa</b>, nominal, semântica", "Normativa ou nominal: há divergência"]]) + dica("a de 1988 é <b>PEDRA F</b>: <b>P</b>romulgada, <b>E</b>scrita, <b>D</b>ogmática, <b>R</b>ígida, <b>A</b>nalítica, <b>F</b>ormal.") +
      ex("Loewenstein: roupa que <b>serve</b> (normativa), roupa <b>grande</b> para crescer (nominal), <b>fantasia</b> (semântica, para manter quem manda).") +
      t(["Constituições do Brasil", ""], [["<b>Outorgadas</b>", "1824, 1937 (e 1967, para muitos imposta; 1969 por emenda)"], ["<b>Promulgadas</b>", "1891, 1934, 1946, 1988"], ["Semirrígida", "1824"]]) +
      p("<b>Norma material</b>: trata de poder, Estado e direitos. <b>Norma formal</b>: está no texto, qualquer que seja o tema. Todas têm a <b>mesma hierarquia</b>.") + ex("Colégio Pedro II na órbita federal (art. 242, §2º): só formal.") +
      t(["Elementos (José Afonso da Silva)", "Exemplo"], [["Orgânicos", "Organização dos Poderes"], ["<b>Limitativos</b>", "Direitos individuais"], ["Socioideológicos", "Ordem social"], ["De <b>estabilização</b>", "Intervenção, emenda"], ["Formais de aplicação", "Preâmbulo, ADCT"]]) +
      p("<b>Preâmbulo</b>: para o STF, <b>não</b> é norma, não limita os Estados. <b>ADCT</b>: <b>é</b> norma, com a mesma força.") +
      t(["Poder constituinte", "Traço"], [["<b>Originário</b>", "Inicial, <b>ilimitado</b> juridicamente, incondicionado"], ["<b>Derivado reformador</b>", "Emenda: 3/5, em 2 turnos, nas 2 Casas"], ["<b>Decorrente</b>", "Estados e DF"], ["<b>Difuso</b>", "Muda o sentido sem mudar o texto: <b>mutação</b>"]]) +
      t(["Constituição nova", "Efeito"], [["Lei antiga compatível", "<b>Recepção</b>"], ["Lei antiga incompatível", "Não recebida: revogada"], ["Constituição antiga", "Revogada por inteiro"]]) + ex("o Código Tributário, lei ordinária de 1966, foi recebido como complementar: só o <b>conteúdo</b> precisa combinar.") + p("<b>Cláusulas que emenda não pode abolir</b>: federação; voto direto, secreto, universal e periódico; separação dos Poderes; direitos individuais.")]],
    pontos: [
      ["aut", "Lassalle, Schmitt e Kelsen?", "Poder real; decisão; norma.", "Sociológico, político, jurídico."],
      ["cla", "A de 1988 é?", "Promulgada, escrita, dogmática, rígida, analítica, formal.", "PEDRA F."],
      ["rig", "De onde vem a supremacia formal?", "Da rigidez.", "Mudar é mais difícil."],
      ["loe", "Loewenstein?", "Normativa, nominal, semântica.", "Roupa."],
      ["pre", "Preâmbulo é norma?", "Não, para o STF.", "ADCT é."],
      ["mat", "Norma só formal vale menos?", "Não.", "Mesma hierarquia."],
      ["rec", "Recepção exige a mesma forma?", "Não: olha o conteúdo.", "Código Tributário."],
      ["ori", "Constituinte originário?", "Inicial e ilimitado.", "Derivado tem limites."],
      ["mut", "Mutação?", "Muda o sentido, não o texto.", "Família."],
      ["out", "Outorgadas do Brasil?", "1824, 1937; 1967 é discutida.", "1988: promulgada."]
    ],
    mapa: ["Constituição", [["Sentidos", [["Lassalle"], ["Schmitt"], ["Kelsen"]]], ["1988", [["PEDRA F"], ["Dirigente"]]], ["Constituinte", [["Originário"], ["Reformador"], ["Decorrente"], ["Difuso"]]], ["Lei antiga", [["Compatível: recebida"], ["Incompatível: revogada"]]]]],
    itens: [
      ["E", "aut", "Para Carl Schmitt, a Constituição é a soma dos fatores reais de poder.", "1) Isso é <b>Lassalle</b>. 2) Schmitt: <b>decisão política</b>. 3) Kelsen: norma pura.", "Lassalle: banqueiros, rei, povo.", "Trocar autores.", "Quem manda x o que se decidiu.", "SchmITT, polITIco."],
      ["C", "cla", "A Constituição de 1988 classifica-se como promulgada, escrita, analítica, dogmática, rígida e formal.", "1) PEDRA F. 2) Analítica: detalha. 3) Rígida: 3/5 em dois turnos.", "Tem até regra de férias.", "Trocar por sintética.", "Manual grosso.", "PEDRA F."],
      ["E", "pre", "O preâmbulo da Constituição é norma de reprodução obrigatória pelas constituições estaduais.", "1) STF: não tem força normativa. 2) Estado pode omitir “proteção de Deus”. 3) ADCT, sim, é norma.", "Caso do Acre.", "Igualar preâmbulo e ADCT.", "Prefácio não é capítulo.", "Preâmbulo inspira."],
      ["C", "rec", "Lei anterior à Constituição pode ser recepcionada com hierarquia diversa da original.", "1) Importa o <b>conteúdo</b>. 2) Forma antiga não atrapalha. 3) Exemplo: Código Tributário.", "Ordinária que vira complementar.", "Exigir a forma nova.", "Diploma antigo aceito no cargo novo.", "Conteúdo passa."],
      ["C", "loe", "Na classificação de Loewenstein, a Constituição semântica serve para legitimar o grupo que já detém o poder.", "1) Fantasia. 2) Nominal: ainda não se cumpre. 3) Normativa: cumpre-se.", "Ditadura com texto bonito.", "Trocar nominal e semântica.", "Placa de “aberto” em loja fechada.", "Semântica: só fachada."],
      ["E", "mat", "Normas apenas formalmente constitucionais têm hierarquia inferior às materialmente constitucionais.", "1) Tudo no texto tem <b>igual</b> hierarquia. 2) Todas pedem emenda para mudar. 3) Não há norma originária inconstitucional.", "Colégio Pedro II.", "Pensar pela importância do tema.", "Todos os cômodos são da casa.", "No texto, no topo."]
    ]
  });

  n("PT.orto", {
    secoes: [["Ortografia e acentuação",
      t(["Tipo", "Acentua quando termina em", "Exemplo"], [["<b>Oxítona</b> (última)", "<b>a, e, o, em, ens</b>", "Pará, você, avó, também, parabéns"], ["<b>Paroxítona</b> (penúltima)", "O <b>contrário</b>: l, n, r, x, ps, ã, um, i, us, <b>ditongo</b>", "fácil, hífen, tórax, bíceps, órfã, álbum, júri, bônus, série"], ["<b>Proparoxítona</b>", "<b>Todas</b>", "tributário não é; <b>crédito</b> é"], ["<b>Monossílabo tônico</b>", "a, e, o", "pá, fé, dó"]]) + dica("“hífen” tem; “<b>hifens</b>” não. “Item” e “itens” não têm.") +
      t(["Regra", "Exemplo"], [["<b>Hiato</b>: i ou u tônico, sozinho ou com s", "saída, saúde, país; não antes de nh: rainha"], ["Ditongo aberto <b>éi, ói, éu</b>: só em oxítona", "papéis, herói, chapéu; <b>ideia, joia</b> perderam"], ["<b>oo, ee</b> sem acento", "voo, leem, veem"], ["i, u depois de ditongo, em paroxítona", "feiura, sem acento"], ["Trema", "Acabou: linguiça; só em nome estrangeiro"], ["Continuam: <b>pôr, pôde</b>, têm, vêm, mantêm", "Ele tem, eles têm; ele mantém, eles mantêm"]]) +
      t(["<b>Porquês</b>", "Uso", "Exemplo"], [["<b>Por que</b>", "Pergunta; “por qual razão”; “pelo qual”", "Não sei por que saiu"], ["<b>Por quê</b>", "Antes de <b>ponto</b>", "Saiu por quê?"], ["<b>Porque</b>", "Resposta, causa", "Saiu porque choveu"], ["<b>Porquê</b>", "Substantivo: <b>o</b> porquê", "Não sei o porquê"]]) +
      t(["Hífen com prefixo", "Exemplo"], [["Letras <b>iguais</b>: com", "micro-ondas, anti-inflamatório"], ["Letras <b>diferentes</b>: sem", "autoescola, infraestrutura"], ["Vogal + <b>r ou s</b>: dobra", "antissocial, contrarrazões"], ["Antes de <b>h</b>: com", "anti-higiênico"], ["<b>Ex, vice, pré, pós, pró, recém, além, sem</b>: com", "vice-diretor, pós-graduação"], ["<b>Co, re</b>: sem", "coobrigado, reeleição"]]) +
      t(["Parecidas", "Sentido"], [["<b>Mas</b> / mais", "Porém / quantidade"], ["<b>Mal</b> / mau", "Contrário de bem / de bom"], ["<b>Há</b> / a", "Passado / futuro: há dois dias; daqui a dois dias"], ["<b>Onde</b> / aonde", "Lugar parado / movimento"], ["<b>Senão</b> / se não", "Caso contrário / caso não"], ["<b>Ao encontro de</b> / de encontro a", "A favor / contra"], ["<b>Seção</b>, sessão, cessão", "Parte, reunião, ato de ceder"], ["<b>Retificar</b> / ratificar", "Corrigir / confirmar"], ["<b>Descriminar</b> / discriminar", "Tirar o crime / separar"], ["<b>Eminente</b> / iminente", "Ilustre / prestes a ocorrer"], ["<b>Infringir</b> / infligir", "Violar / aplicar pena"], ["<b>Mandado</b> / mandato", "Ordem / período no cargo"], ["<b>Tachar</b> / taxar", "Chamar de / cobrar"]]) +
      p("<b>S ou z</b>: -<b>ês/-esa</b> origem e título (português, duquesa); -<b>ez/-eza</b> qualidade (rapidez, beleza). -<b>isar</b> se a palavra já tem s (análise, analisar); senão -<b>izar</b> (fiscal, fiscalizar).")]],
    pontos: [
      ["oxi", "Que oxítona leva acento?", "Em a, e, o, em, ens.", "Também."],
      ["par", "“Hifens” tem acento?", "Não; hífen tem.", "Item também não."],
      ["dit", "Ideia e papéis?", "Paroxítona perdeu; oxítona manteve.", "Herói."],
      ["ter", "Eles tem ou têm?", "Têm.", "Mantém, mantêm."],
      ["por", "Por quê com acento?", "Junto do ponto.", "Saiu por quê?"],
      ["pqs", "Porquê?", "Substantivo.", "O porquê."],
      ["hif", "Anti + social?", "Antissocial.", "Dobra r e s."],
      ["enc", "Ao encontro de?", "A favor.", "De encontro a: contra."],
      ["ret", "Retificar e ratificar?", "Corrigir; confirmar.", "Reto x ratificado."],
      ["iza", "Analisar, fiscalizar: por quê?", "Análise tem s; fiscal não.", "Regra da raiz."]
    ],
    mapa: ["Ortografia", [["Acento", [["Oxítona"], ["Paroxítona"], ["Todas as proparoxítonas"]]], ["Mudou", [["Ideia, voo"], ["Trema"]]], ["Hífen", [["Iguais separam"], ["Diferentes juntam"], ["R e S dobram"]]], ["Confusões", [["Porquês"], ["Há x a"], ["Ao encontro"]]]]],
    itens: [
      ["C", "oxi", "As palavras “também” e “você” são acentuadas pela mesma regra.", "1) As duas são <b>oxítonas</b>. 2) Terminam em em e e. 3) A lista é uma regra só: a, e, o, em, ens.", "Parabéns, avó.", "Ver finais diferentes e negar.", "Mesma família, nomes diferentes.", "Oxítona: A-E-O-EM."],
      ["E", "enc", "Em “A decisão veio de encontro aos interesses do contribuinte, que a comemorou”, a expressão está adequada.", "1) “<b>De</b> encontro a” = contra. 2) Quem comemora recebeu a favor. 3) Certo: “<b>ao</b> encontro dos”.", "O carro foi de encontro ao poste.", "Soam iguais.", "Abraço x batida.", "De: dói."],
      ["C", "por", "Está correta a grafia em “O fiscal não explicou por que autuou a empresa”.", "1) = por qual razão. 2) Pergunta indireta: separado. 3) No fim: “por quê”.", "“Autuou porque houve fraude”: junto.", "Escrever junto por não ter “?”.", "Cabe “razão”? Separe.", "Por que razão."],
      ["E", "hif", "A palavra “anti-social” está grafada conforme as regras vigentes.", "1) Prefixo em vogal + s: <b>dobra</b>. 2) Antissocial. 3) Vogais iguais: anti-inflamatório.", "Contrarrazões, minissaia.", "Regra antiga.", "O s se abraça em dobro.", "R e S dobram."],
      ["C", "ter", "Em “Os contribuintes têm prazo”, o acento marca o plural do verbo.", "1) Ele tem, eles <b>têm</b>. 2) Mantém, <b>mantêm</b>. 3) “Veem” e “leem” perderam o acento.", "Eles vêm.", "Achar que o Acordo tirou.", "Chapéu do plural.", "Plural de chapéu."],
      ["E", "ret", "“Retificar a declaração” significa confirmá-la.", "1) <b>Retificar</b> = corrigir. 2) <b>Ratificar</b> = confirmar. 3) Declaração retificadora corrige.", "Retificou o valor de 100 para 120.", "Uma letra muda.", "Deixar reto.", "rEto: consErta."]
    ]
  });

  n("ECO.custos", {
    secoes: [["Custos de produção",
      t(["Tipo", "O que é", "Exemplo"], [["<b>Contábil</b> (explícito)", "Dinheiro pago", "Salário, aluguel"], ["<b>Implícito</b>", "O que se deixou de ganhar", "Usar loja própria"], ["<b>Econômico</b>", "Os dois juntos", ""], ["<b>Irrecuperável</b> (afundado)", "Já gasto e sem volta: <b>ignore</b> na decisão", "Propaganda feita"]]) + ex("receita 100, gastos 70, e o dono ganharia 40 como empregado. Lucro contábil 30; econômico <b>−10</b>.") + dica("<b>lucro econômico zero</b> é bom: paga tudo, inclusive o que se ganharia fora. É o <b>lucro normal</b>.") +
      p("<b>Curto prazo</b>: algum fator fixo. <b>Longo prazo</b>: tudo varia, <b>não há custo fixo</b>.") +
      t(["Custo", "Conta", "Com CT = 100 + 2q² e q = 10"], [["<b>Total</b>", "fixo + variável", "300"], ["<b>Fixo médio</b>", "CF/q: sempre <b>cai</b>", "10"], ["<b>Variável médio</b>", "CV/q", "20"], ["<b>Médio</b>", "CT/q", "30"], ["<b>Marginal</b>", "Da próxima unidade: derivada", "4q = 40"]]) +
      p("<b>Marginal e médio</b>: marginal abaixo <b>puxa</b> o médio para baixo; acima, para cima. Por isso o marginal corta o médio e o variável médio no <b>mínimo</b> deles.") + ex("nota nova menor que sua média derruba a média.") + p("O <b>fixo não afeta</b> o marginal.") + ex("mínimo do custo médio: 100/q + 2q; 100/q² = 2; q = 7,07. Ali, médio = marginal = 28,3.") +
      p("As curvas em <b>U</b> vêm dos <b>rendimentos decrescentes</b>: quando o produto marginal cai, o custo marginal sobe. Custo marginal = salário ÷ produto marginal.") + ex("salário 100; o próximo empregado faz 20: cada unidade custa 5; se faz 10, custa 10.") +
      t(["Decisão em concorrência", "Regra"], [["Quanto produzir", "<b>Preço = custo marginal</b>, na parte que sobe"], ["Curto prazo: fechar", "Se o preço for menor que o <b>variável médio</b> mínimo"], ["Entre variável médio e médio", "<b>Produz com prejuízo</b>: ainda paga parte do fixo"], ["Longo prazo: sair", "Preço menor que o <b>custo médio</b>"]]) + ex("variável médio 20, médio 30, preço 25: aberta perde 5 por unidade; fechada perde 10. Fica aberta.") +
      t(["Longo prazo", "Custo médio ao crescer"], [["<b>Economia de escala</b>", "Cai"], ["Retorno constante", "Igual"], ["<b>Deseconomia</b>", "Sobe: difícil de coordenar"]]) + p("A curva de longo prazo <b>envolve</b> por baixo as de curto prazo. <b>Economia de escopo</b>: produzir juntos custa menos que separados.") + ex("banco que vende seguro no mesmo balcão.")]],
    pontos: [
      ["eco", "Custo econômico?", "Pago + o que deixou de ganhar.", "Loja própria."],
      ["zero", "Lucro econômico zero é ruim?", "Não: é o lucro normal.", "Paga todas as alternativas."],
      ["fix", "Fixo médio?", "Sempre cai.", "100/q."],
      ["mar", "Onde o marginal corta o médio?", "No mínimo do médio.", "Nota na média."],
      ["fma", "Fixo muda o marginal?", "Não.", "Derivada some."],
      ["fec", "Quando fechar no curto prazo?", "Preço < variável médio.", "25 > 20: abre."],
      ["sai", "E sair no longo prazo?", "Preço < custo médio.", "25 < 30."],
      ["esc", "Escala x escopo?", "Mais do mesmo; produtos juntos.", "Banco com seguro."],
      ["afu", "Custo afundado?", "Ignore ao decidir.", "Ingresso já pago."]
    ],
    mapa: ["Custos", [["Tipos", [["Contábil"], ["Oportunidade"], ["Afundado"]]], ["Curvas", [["Fixo médio cai"], ["Marginal no mínimo"]]], ["Decidir", [["P = marginal"], ["Fechar: P < variável"], ["Sair: P < médio"]]], ["Longo prazo", [["Escala"], ["Escopo"]]]]],
    itens: [
      ["C", "mar", "A curva de custo marginal intercepta a de custo médio em seu ponto mínimo.", "1) Marginal menor puxa para baixo. 2) Maior puxa para cima. 3) Vira onde são iguais.", "Média 7: nota 6 baixa, 8 sobe.", "Dizer que o médio corta o mínimo do marginal.", "Nota nova e boletim.", "Igual no fundo."],
      ["E", "fec", "No curto prazo, a firma competitiva deve fechar sempre que o preço for inferior ao custo total médio.", "1) Compare com o <b>variável médio</b>. 2) Aberta, paga parte do fixo. 3) Longo prazo: aí sim, sai.", "25 entre 20 e 30: fica.", "Prejuízo parece motivo bastante.", "Hotel na baixa estação.", "Cobriu o variável, abre."],
      ["E", "zero", "Lucro econômico nulo indica que a empresa não remunera o capital do dono.", "1) O custo já inclui o que o dono ganharia fora. 2) Zero = lucro <b>normal</b>. 3) Contábil é positivo.", "Contábil 40, alternativa 40.", "Ler zero como contábil.", "Empatar com o melhor outro emprego.", "Zero econômico, dono pago."],
      ["C", "fma", "Um aumento do aluguel fixo não altera o custo marginal da firma.", "1) Aluguel não depende de q. 2) Marginal vem do variável. 3) O médio sobe.", "CT 100 + 2q² → 150 + 2q²: marginal 4q.", "Subir todas as curvas.", "Mensalidade da academia não muda o esforço do treino.", "Fixo fora do marginal."],
      ["C", "eco", "Quem usa imóvel próprio no negócio incorre em custo de oportunidade.", "1) Podia alugar. 2) Não aparece no caixa. 3) Entra no custo econômico.", "Aluguel de 3 mil perdido.", "“É meu, é grátis.”", "Sofá ocupado por você não hospeda ninguém.", "O que deixei de ganhar."],
      ["E", "esc", "Economia de escopo é a queda do custo médio com o aumento da produção de um mesmo bem.", "1) Isso é <b>escala</b>. 2) Escopo: <b>vários</b> produtos juntos. 3) Compara produzir junto e separado.", "Padaria que faz pão e bolo.", "Nomes parecidos.", "Forno já quente.", "Escopo: variedade."]
    ]
  });
})();
