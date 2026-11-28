const QUESTIONS = [
  // BÁSICO (1-8)
  {
    level: 'Básico',
    q: '1. Segundo o POP-SAR-3201.1 do CBMPR, qual é o tempo máximo ideal compreendido pelo "Período de Ouro" desde o acidente até o tratamento hospitalar definitivo?',
    options: [
      '30 minutos',
      '1 hora (60 minutos)',
      '2 horas'
    ],
    answer: 1,
    explain: 'POP-SAR-3201.1 (Glossário): O Período de Ouro tem tempo máximo ideal de 1 hora desde o momento do trauma até o atendimento médico/cirúrgico definitivo.'
  },
  {
    level: 'Básico',
    q: '2. Qual a composição padrão da guarnição de Salvamento Veicular prevista no item 3.1 do POP-SAR-3201.1?',
    options: [
      'ABTR (Condutor, Chefe de Socorro, Resgatista 1, Resgatista 2) + AA (Socorrista 1, Socorrista 2)',
      'Apenas 2 socorristas em uma ambulância básica',
      'Apenas o Condutor e o Chefe de Socorro sem equipe de APH'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.1): O escalão padrão envolve o ABTR com 4 militares e a viatura de APH (AA) com 2 socorristas.'
  },
  {
    level: 'Básico',
    q: '3. Qual diferença específica de EPI o POP-SAR-3201.1 estabelece para o Socorrista em relação ao Resgatista?',
    options: [
      'O Socorrista não precisa usar capacete nem óculos de proteção',
      'Usar roupa mínimo nível D com manga comprida sempre abaixada, ao menos dois pares de luvas de procedimento sob a luva de salvamento e lanterna de cabeça',
      'O Socorrista deve usar apenas luvas de procedimento sem luva de salvamento durante toda a ocorrência'
    ],
    answer: 1,
    explain: 'POP-SAR-3201.1 (Item 2.1.2): O Socorrista utiliza no mínimo roupa nível D com manga abaixada, pelo menos 2 pares de luvas de procedimento sob a luva de salvamento e lanterna de cabeça.'
  },
  {
    level: 'Básico',
    q: '4. Qual é o raio aproximado da Zona Quente (área de atuação) em torno dos veículos envolvidos segundo o POP-SAR-3201.1?',
    options: [
      '5 metros em torno dos veículos envolvidos',
      '15 metros em torno dos veículos',
      '50 metros em torno dos veículos'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Glossário): A Zona Quente é um círculo imaginário com distância de 5 metros em torno dos veículos envolvidos, restrita aos operadores diretos.'
  },
  {
    level: 'Básico',
    q: '5. Onde deve ser mantido o Palco de Materiais (FEAs) durante a operação de salvamento veicular?',
    options: [
      'Colado na porta do veículo acidentado dentro da Zona Quente',
      'Na Zona Morna (aproximadamente 10 metros após a Zona Quente), delimitando o círculo interior',
      'Dentro da cabine do caminhão ABTR'
    ],
    answer: 1,
    explain: 'POP-SAR-3201.1 (Glossário - Zona Morna): O Palco de Materiais deve ser mantido na Zona Morna, delimitando o círculo interior.'
  },
  {
    level: 'Básico',
    q: '6. Como deve ser estacionada a viatura ABTR ao chegar na cena de um acidente em rodovia?',
    options: [
      'Em Posição de Sacrifício (ângulo defensivo), protegendo a equipe e a cena contra o fluxo de tráfego',
      'À frente do veículo acidentado, deixando a traseira do acidente desprotegida',
      'No acostamento oposto sem sinalização luminosa'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.1): O Condutor ABTR estaciona a viatura de maneira segura e adequada em Posição de Sacrifício.'
  },
  {
    level: 'Básico',
    q: '7. Em acidentes automobilísticos em vias de trânsito rápido e rodovias, mesmo sem confirmação inicial de vítima presa na triagem do COBOM, qual escalão deve ser acionado?',
    options: [
      'Apenas uma viatura administrativa',
      'O escalão de socorro completo (ABTR + AA), devido ao risco de acidentes secundários e gerenciamento de riscos',
      'Nenhuma viatura até que um policial confirme no local'
    ],
    answer: 1,
    explain: 'POP-SAR-3201.1 (Item 3.2.g): Em vias de trânsito rápido e rodovias, o escalão completo deve ser acionado mesmo sem elementos iniciais de encarceramento.'
  },
  {
    level: 'Básico',
    q: '8. Qual é a sequência correta das 6 fases do Salvamento Veicular (Método SAVER) no POP-SAR-3201.1?',
    options: [
      '1ª Reconhecimento/Riscos -> 2ª Estabilização -> 3ª Abertura de Acesso -> 4ª Atendimento à Vítima -> 5ª Criação de Espaço -> 6ª Extração',
      '1ª Extração -> 2ª Corte -> 3ª Estabilização -> 4ª Reconhecimento -> 5ª APH -> 6ª Acesso',
      '1ª Abertura de Acesso -> 2ª Reconhecimento -> 3ª Extração -> 4ª Estabilização'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3 e 8): As 6 fases seguem rigorosamente a ordem SAVER: Riscos, Estabilização, Acesso, Atendimento à Vítima, Criação de Espaço e Extração.'
  },

  // INTERMEDIÁRIO (9-16)
  {
    level: 'Intermediário',
    q: '9. Como o POP-SAR-3201.1 diferencia Encarceramento Mecânico de Encarceramento Físico Tipo I e Tipo II?',
    options: [
      'Mecânico: deformidade impede saída sem lesão direta; Físico I: lesões impedem saída autônoma; Físico II: estrutura em contato direto ou penetrando o corpo da vítima',
      'Não existe diferença entre Tipo I e Tipo II',
      'Mecânico ocorre apenas em caminhões e Físico apenas em motocicletas'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Glossário): Define claramente Encarceramento Mecânico, Físico Tipo I (pelas lesões) e Físico Tipo II (contato/penetração estrutural).'
  },
  {
    level: 'Intermediário',
    q: '10. Na 1ª Fase, qual deve ser a postura do Socorrista 1 após realizar sua avaliação 360° e contato verbal com a vítima?',
    options: [
      'Entrar imediatamente no carro por qualquer janela quebrada',
      'Não tocar no veículo e aguardar a autorização expressa do Chefe de Socorro após a estabilização e abertura de acesso',
      'Operar o alargador hidráulico para abrir a porta'
    ],
    answer: 1,
    explain: 'POP-SAR-3201.1 (Item 3.3.1 e 3.3.3): O Socorrista 1 não toca no veículo até liberação pelo Chefe de Socorro após garantida a estabilização e o acesso.'
  },
  {
    level: 'Intermediário',
    q: '11. Qual a diferença doutrinária entre Estabilização Primária e Estabilização Secundária?',
    options: [
      'Primária garante o acesso seguro inicial do socorrista; Secundária completa a primária garantindo imobilidade total durante os cortes pesados',
      'Primária é feita com ferramentas hidráulicas e Secundária com cones',
      'Secundária só é feita após a ambulância deixar o local'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 6 - Glossário): Estabilização Primária viabiliza o acesso inicial; Secundária garante rigidez durante o desencarceramento.'
  },
  {
    level: 'Intermediário',
    q: '12. Por qual ponto do veículo deve ser iniciada prioritariamente a 3ª Fase (Abertura de Acesso)?',
    options: [
      'Pelo ponto mais distante da vítima, reduzindo riscos durante a abertura e desligamento interno',
      'Sempre pela janela encostada no rosto da vítima',
      'Pelo teto solar exclusivamente'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 8 - Fluxograma): A Abertura de Acesso deve ocorrer pelo ponto mais distante da vítima.'
  },
  {
    level: 'Intermediário',
    q: '13. Quais ações internas no painel devem ser feitas na 3ª Fase (pelo Resgatista 2 externamente ou Socorrista 1 internamente)?',
    options: [
      'Ligar o rádio, acionar o limpador de para-brisa e buzinar',
      'Colocar protetor de airbag (se necessário), puxar o freio de mão, destravar portas, abaixar vidros, abrir porta-malas/capô e remover a chave da ignição',
      'Retirar os bancos traseiros antes de estabilizar'
    ],
    answer: 1,
    explain: 'POP-SAR-3201.1 (Item 3.3.3): Lista exatamente essas 7 ações de segurança veicular no painel/acesso.'
  },
  {
    level: 'Intermediário',
    q: '14. Na padronização CONASV/ESB, em que consiste a técnica da "Terceira Porta"?',
    options: [
      'Abrir o porta-malas com pé de cabra',
      'Em veículos de 2 portas, criar uma abertura ampla na lateral oposta ou estendida cortando/rebatendo a lateral traseira para acesso em ângulo zero',
      'Arrancar a porta do motorista com cabo de aço'
    ],
    answer: 1,
    explain: 'Padronização CONASV (Item 8): A Terceira Porta cria um corredor lateral amplo em veículos de duas portas sem coluna B tradicional.'
  },
  {
    level: 'Intermediário',
    q: '15. Qual função assume o Condutor do ABTR a partir da 2ª Fase (Estabilização) até o encerramento?',
    options: [
      'Assume a função de logística junto ao Palco de Materiais (Zona Morna), link com o COBOM e operação da motobomba hidráulica',
      'Assume o comando médico dentro da ambulância',
      'Permanece dentro da cabine do caminhão até o fim'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.2 a 3.3.5): O Condutor ABTR gerencia a logística na Zona Morna, comunicação e motobomba.'
  },
  {
    level: 'Intermediário',
    q: '16. Quais são as duas formas de proteção que devem ser aplicadas à vítima e ao Socorrista 1 na 5ª Fase (Criação de Espaço)?',
    options: [
      'Proteção flexível (lona/manta sobre vítima e socorrista) e Proteção rígida (escudo rígido interposto entre a ferramenta e a vítima)',
      'Apenas óculos escuros e protetor auricular',
      'Apenas papelão molhado sobre o capô'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.5): O Socorrista 2 aplica proteção flexível e o Resgatista 2 posiciona proteção rígida entre a ferramenta e a vítima.'
  },

  // AVANÇADO (17-24)
  {
    level: 'Avançado',
    q: '17. Quem participa da Reunião Tripartite na 4ª Fase e qual é o seu objetivo?',
    options: [
      'Chefe de Socorro, Resgatistas e Socorristas/Médico — para definir a melhor estratégia, o Plano Emergencial e o Plano Principal',
      'Apenas policiais rodoviários e imprensa',
      'Somente os dois condutores das viaturas'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.4 e Glossário): A Reunião Tripartite integra comando, resgate e APH para definir os planos táticos.'
  },
  {
    level: 'Avançado',
    q: '18. Qual é a diferença entre Plano Principal, Plano Emergencial e Plano Único no POP-SAR-3201.1?',
    options: [
      'Principal: extração controlada/ângulo zero (até 20 min); Emergencial: via rápida caso vítima estável piore (até 10 min, preparado antes do Principal); Único: extração imediata para vítima crítica ou risco iminente',
      'Plano Único é usado apenas quando não há ferramentas hidráulicas',
      'Plano Principal deve ser executado sempre antes de preparar o Emergencial'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.5 e 6): A via do Plano Emergencial deve ser garantida antes do Plano Principal; o Plano Único aplica-se a vítimas críticas ou risco iminente.'
  },
  {
    level: 'Avançado',
    q: '19. Na 5ª Fase, antes de realizar qualquer corte em colunas veiculares, o que o Resgatista 2 deve executar?',
    options: [
      'Retirar os acabamentos internos das colunas (Peel & Peek), identificar reforços, cilindros de airbag e pré-tensionadores e sinalizar com marcadores',
      'Cortar diretamente no meio da coluna sem olhar por dentro',
      'Jogar óleo lubrificante nas lâminas do cortador'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.5 - Resgatista 2): Preparar superfícies, remover acabamentos e sinalizar riscos ocultos com marcadores.'
  },
  {
    level: 'Avançado',
    q: '20. Na 6ª Fase (Extração), para quem o Chefe de Socorro passa o comando da operação e qual ajuste de EPI deve ser observado?',
    options: [
      'Passa o comando da extração ao Socorrista 1 e observa que a equipe retire as luvas de salvamento (ficando com as luvas de procedimento)',
      'Passa o comando ao Condutor ABTR e manda retirar os capacetes',
      'Mantém o comando com o Resgatista 1 sem retirar nenhuma luva'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.6): O Chefe passa o comando da extração ao Socorrista 1 e fiscaliza a retirada das luvas de salvamento contaminadas.'
  },
  {
    level: 'Avançado',
    q: '21. De acordo com a tabela CONASV para veículos capotados, o que é a Técnica da "Ostra" (pela traseira ou lateral)?',
    options: [
      'Abertura em concha (elevação/rebatimento do assoalho ou lateral traseira) criando corredor amplo para extração em ângulo zero',
      'Virar o carro de volta sobre as 4 rodas com a vítima dentro',
      'Cortar apenas o para-choque dianteiro'
    ],
    answer: 0,
    explain: 'Padronização CONASV (Itens 16 e 17): A técnica da Ostra realiza abertura em concha pela traseira ou lateral em veículos capotados.'
  },
  {
    level: 'Avançado',
    q: '22. Na padronização CONASV para veículos tombados lateralmente, qual técnica promove a abertura ampla do teto?',
    options: [
      'Rebatimento Lateral de Teto (rebater o teto lateralmente em direção ao solo)',
      'Elevação de volante',
      'Afastamento de pedal'
    ],
    answer: 0,
    explain: 'Padronização CONASV (Item 22): O Rebatimento Lateral dobra o teto lateralmente no veículo tombado, criando ampla área de trabalho.'
  },
  {
    level: 'Avançado',
    q: '23. Quando o Socorrista 2 pode emitir o comando de "PARAR" durante a 5ª Fase (Criação de Espaço)?',
    options: [
      'A qualquer momento em que avaliar risco imediato à vítima ou à equipe durante os procedimentos de corte/expansão',
      'Nunca, apenas o Condutor ABTR pode falar durante o corte',
      'Apenas depois que a vítima já estiver na ambulância'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.5 - Socorrista 2): O Socorrista 2 monitora continuamente os riscos internos e emite o comando de PARAR se necessário.'
  },
  {
    level: 'Avançado',
    q: '24. Qual é a diferença técnica entre "Tenda" (Elevação/Expansão de Teto) e "Retirada Total de Teto" na nomenclatura CONASV?',
    options: [
      'Tenda eleva/expande o teto sem removê-lo completamente; Retirada Total corta todas as colunas e remove o teto para a área de descarte',
      'Ambas significam cortar apenas o para-brisa',
      'Tenda é usada apenas para cobrir o palco de materiais'
    ],
    answer: 0,
    explain: 'Padronização CONASV (Itens 1 e 11): Tenda promove elevação/expansão vertical do teto; Retirada Total remove completamente a estrutura do teto.'
  },

  // ESPECIALISTA (25-32)
  {
    level: 'Especialista',
    q: '25. Como identificar e neutralizar o risco elétrico em veículos híbridos e elétricos durante o salvamento?',
    options: [
      'Identificar cabos laranjas de alta tensão (nunca cortá-los), desconectar o plugue/sistema HV, desligar 12V e afastar a chave presencial (> 5m)',
      'Cortar os cabos laranjas com cortador hidráulico isolado',
      'Jogar água diretamente no inversor aberto'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.1 - Risco elétrico) + Doutrina Veículos Elétricos: Cabos laranjas não são cortados; isola-se o sistema HV e afasta-se a chave presencial.'
  },
  {
    level: 'Especialista',
    q: '26. Na técnica de "Rebatimento/Elevação de Painel" (CONASV), qual sequência estrutural evita o colapso do apoio?',
    options: [
      'Garantir base sólida (apoio/calço sob a coluna B), realizar corte de alívio na base da coluna A e expandir com cilindro extensor (Ram)',
      'Apoiar o cilindro extensor diretamente sobre o banco de espuma sem base',
      'Cortar a coluna B antes de apoiar o extensor'
    ],
    answer: 0,
    explain: 'Doutrina SAVER / CONASV (Itens 6 e 7): Exige base sólida na coluna B e corte de alívio na coluna A inferior antes de acionar o extensor.'
  },
  {
    level: 'Especialista',
    q: '27. O que significa "Remoção Total Lateral / Grande Porta" na padronização CONASV?',
    options: [
      'Remoção completa das portas dianteira e traseira juntamente com a coluna B, criando uma abertura lateral contínua',
      'Abrir apenas a janela traseira com punção',
      'Rebater o teto para frente (ICET)'
    ],
    answer: 0,
    explain: 'Padronização CONASV (Itens 14 e 15): Grande Porta / Remoção Total Lateral remove portas e coluna B para acesso lateral irrestrito.'
  },
  {
    level: 'Especialista',
    q: '28. Na técnica "Rebatimento Invertido de Teto" (ICET / Rebater por trás - CONASV), onde é feita a dobradiça do teto?',
    options: [
      'Na parte frontal (base das colunas A / para-brisa), cortando colunas B e C para dobrar o teto para frente',
      'No porta-malas',
      'No assoalho'
    ],
    answer: 0,
    explain: 'Padronização CONASV (Item 4): No rebatimento para frente (ICET), cortam-se colunas B e C e dobra-se o teto sobre a frente do veículo.'
  },
  {
    level: 'Especialista',
    q: '29. Qual técnica CONASV permite extrair uma vítima capotada quando não é viável abrir pelas portas nem pela traseira?',
    options: [
      'Acesso / Corte e Abertura do Assoalho ou Rebatimento Invertido de Assoalho ("Escorpión")',
      'Afastamento de volante',
      'Terceira porta simples'
    ],
    answer: 0,
    explain: 'Padronização CONASV (Itens 18, 20 e 21): Preveem Acesso pelo Assoalho, Corte/Abertura do Assoalho e Rebatimento de Assoalho (Escorpión).'
  },
  {
    level: 'Especialista',
    q: '30. Segundo o POP-SAR-3201.1, qual procedimento pós-operação é obrigatório para evitar falhas futuras e consolidar o aprendizado da guarnição?',
    options: [
      'Inspeção final, avaliação/feedback da operação no local e no quartel, e manutenção/limpeza correta das FEAs',
      'Guardar as ferramentas sujas e pressurizadas imediatamente',
      'Dispensar o registro de bens da vítima'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Itens 3.3.f/g e 4): Preveem inspeção final, feedback da equipe, repasse dos bens da vítima e manutenção adequada das ferramentas.'
  },
  {
    level: 'Especialista',
    q: '31. Qual é o objetivo técnico da técnica "Trilho" na padronização CONASV?',
    options: [
      'Deslocamento linear controlado de estruturas/bancos ou criação de guia estrutural para liberar membros inferiores',
      'Transportar o carro sobre trilhos ferroviários',
      'Cortar o teto em tiras finas'
    ],
    answer: 0,
    explain: 'Padronização CONASV (Item 12): A técnica Trilho promove deslocamento estrutural controlado para liberação de espaço.'
  },
  {
    level: 'Especialista',
    q: '32. Durante a 5ª Fase, por que o Resgatista 1 deve sempre avisar verbalmente antes de acionar qualquer ferramenta hidráulica?',
    options: [
      'Para que o Socorrista 1 interno, o Socorrista 2 e o Chefe de Socorro confirmem a proteção rígida/flexível e a imobilidade da vítima antes do movimento metálico',
      'Apenas para cumprir formalidade sem efeito prático',
      'Para que o Condutor desligue a motobomba durante o corte'
    ],
    answer: 0,
    explain: 'POP-SAR-3201.1 (Item 3.3.5 - Resgatista 1): Confirmar proteção da vítima, avaliar segurança e avisar antes de cada procedimento.'
  }
];
