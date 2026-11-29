const QUESTIONS = [
  // BÁSICO (1-8)
  {
    level: 'Básico',
    q: 'No POP-SAR-3201.1 (CBMPR), qual é a composição padrão da guarnição no ABTR e no AA?',
    options: [
      'ABTR: Chefe de Socorro, Condutor ABTR, Resgatista 1 e Resgatista 2; AA: Socorrista 1 e Socorrista 2.',
      'ABTR: Chefe de Socorro, Socorrista 1 e Socorrista 2; AA: Condutor ABTR, Resgatista 1 e Resgatista 2.',
      'ABTR: apenas Condutor ABTR e Resgatista 1; AA: Chefe de Socorro e Resgatista 2.',
      'ABTR: Chefe de Socorro e Resgatista 1; AA: Condutor ABTR, Resgatista 2 e Socorristas.'
    ],
    answer: 0,
    explain: 'A guarnição padrão compreende o ABTR (Chefe de Socorro, Condutor ABTR, Resgatista 1 e Resgatista 2) atuando de forma integrada ao AA (Socorrista 1 e Socorrista 2).'
  },
  {
    level: 'Básico',
    q: 'Quais são as distâncias de referência para Zona Quente e Zona Morna na 1ª Fase do Método SAVER?',
    options: [
      'Zona Quente: 10 m; Zona Morna: 20 m.',
      'Zona Quente: 5 m; Zona Morna: 10 m.',
      'Zona Quente: 3 m; Zona Morna: 6 m.',
      'Zona Quente: 15 m; Zona Morna: 30 m.'
    ],
    answer: 1,
    explain: 'Na organização perimetral da cena, consideram-se Zona Quente (5 m), Zona Morna (10 m) e Zona Fria externa.'
  },
  {
    level: 'Básico',
    q: 'Qual é a sequência correta das 6 fases do Método SAVER?',
    options: [
      'Estabilização -> Reconhecimento -> Acesso -> Atendimento -> Criação de Espaço -> Extração.',
      'Reconhecimento e Gerenciamento de Riscos -> Estabilização -> Abertura de Acesso -> Atendimento à Vítima -> Criação de Espaço -> Extração.',
      'Reconhecimento -> Acesso -> Estabilização -> Criação de Espaço -> Atendimento -> Extração.',
      'Estabilização -> Acesso -> Reconhecimento -> Atendimento -> Extração -> Criação de Espaço.'
    ],
    answer: 1,
    explain: 'A sequência doutrinária do SAVER inicia em Reconhecimento e Gerenciamento de Riscos, segue para Estabilização, Abertura de Acesso, Atendimento à Vítima, Criação de Espaço e encerra na Extração.'
  },
  {
    level: 'Básico',
    q: 'Na 3ª Fase (Abertura de Acesso), por onde deve ocorrer preferencialmente o acesso inicial para primeiro contato com a vítima?',
    options: [
      'Pelo ponto mais distante da vítima, reduzindo riscos e estilhaços sobre ela.',
      'Sempre cortando o teto antes de qualquer verificação.',
      'Pelo ponto mais próximo ao impacto principal, sem avaliar vidros.',
      'Pela abertura do porta-malas em qualquer colisão frontal.'
    ],
    answer: 0,
    explain: 'O acesso inicial prioriza o ponto mais distante da vítima para reduzir o risco de estilhaços ou agravamento durante a entrada.'
  },
  {
    level: 'Básico',
    q: 'O que define o "Período de Ouro" (Golden Hour) na atenção ao trauma veicular?',
    options: [
      'Janela de referência de 1 hora a partir do trauma para atendimento e condução hospitalar oportuna.',
      'Tempo máximo de 10 minutos para desligar o giroflex.',
      'Intervalo exclusivo para o Condutor ABTR estacionar o caminhão.',
      'Período em que a vítima não precisa de imobilização.'
    ],
    answer: 0,
    explain: 'O Período de Ouro de 1 hora reforça a importância de coordenação, ritmo e agilidade segura entre salvamento e APH.'
  },
  {
    level: 'Básico',
    q: 'Qual é a função do comando "PARAR" durante uma operação de salvamento veicular?',
    options: [
      'Interromper imediatamente a ação em curso diante de risco, necessidade de ajuste ou proteção da guarnição/vítima.',
      'Encerrar o relatório final no quartel.',
      'Substituir o uso de calços na estabilização.',
      'Liberar a entrada de populares na zona morna.'
    ],
    answer: 0,
    explain: 'O comando "PARAR" é uma barreira crítica de segurança para cessar imediatamente a movimentação ou corte quando necessário.'
  },
  {
    level: 'Básico',
    q: 'O que é o palco de materiais / FEAs na organização da cena?',
    options: [
      'Área organizada para dispor ferramentas e equipamentos de forma acessível e segura, fora do caminho crítico de risco.',
      'Local destinado ao estacionamento de veículos civis.',
      'Ponto de descarte de vidros dentro da zona quente.',
      'Área de descanso fora do quartel.'
    ],
    answer: 0,
    explain: 'Manter ferramentas e equipamentos organizados no palco de materiais evita tropeços, contaminação e perda de tempo.'
  },
  {
    level: 'Básico',
    q: 'Na 6ª Fase (Extração), a quem ocorre a passagem de comando para condução da vítima?',
    options: [
      'Ao Socorrista 1.',
      'Ao motorista de outro veículo envolvido.',
      'Ao responsável pelo guincho.',
      'Apenas após a chegada ao hospital.'
    ],
    answer: 0,
    explain: 'Concluída a criação de espaço e preparada a retirada, o comando da condução da vítima passa ao Socorrista 1 com uso de tábua longa.'
  },

  // INTERMEDIÁRIO (9-16)
  {
    level: 'Intermediário',
    q: 'Qual é a diferença entre estabilização primária e estabilização secundária na 2ª Fase?',
    options: [
      'Estabilização primária elimina o movimento bruto/oscilação; secundária consolida pontos de carga/apoio para resistir às forças de trabalho.',
      'Estabilização primária usa apenas cones; secundária usa apenas água.',
      'Estabilização secundária ocorre antes do reconhecimento 360°.',
      'Não há diferença prática entre elas.'
    ],
    answer: 0,
    explain: 'Primeiro se contém o movimento bruto do veículo; em seguida se consolida o apoio estrutural para cortes, afastamentos e trações.'
  },
  {
    level: 'Intermediário',
    q: 'Em um veículo capotado 180°, qual problema ocorre se calços forem posicionados sem critério nos vãos e na estrutura invertida?',
    options: [
      'Risco de "efeito gangorra" ou deslocamento súbito da carroceria durante a operação.',
      'Redução automática do peso do veículo pela metade.',
      'Travamento definitivo das portas traseiras.',
      'Desnecessidade de avaliar a vítima.'
    ],
    answer: 0,
    explain: 'A geometria invertida exige calços escalonados nos vãos adequados para evitar efeito gangorra ou basculamento inesperado.'
  },
  {
    level: 'Intermediário',
    q: 'Na 4ª Fase (Atendimento à Vítima), o que caracteriza o Plano Principal?',
    options: [
      'Planejamento voltado a vítima não crítica/estável, buscando extração em até 20 minutos em ângulo zero.',
      'Extração em menos de 2 minutos sem imobilização.',
      'Uso exclusivo em veículos submersos.',
      'Dispensa da participação do Socorrista 1.'
    ],
    answer: 0,
    explain: 'O Plano Principal aplica-se quando a condição clínica permite abordagem estruturada em ângulo zero, com meta de referência de até 20 minutos.'
  },
  {
    level: 'Intermediário',
    q: 'Quando se adota o Plano Único na 4ª Fase?',
    options: [
      'Diante de vítima crítica ou risco imediato que exige priorização máxima de tempo e extração segura.',
      'Apenas quando não há ferramentas hidráulicas.',
      'Somente em colisões leves sem encarceramento.',
      'Quando o veículo já foi guinchado.'
    ],
    answer: 0,
    explain: 'O Plano Único é indicado em situações críticas ou de risco imediato, alinhando conduta rápida e segura entre salvamento e APH.'
  },
  {
    level: 'Intermediário',
    q: 'Na nomenclatura CONASV / SAVER, o que é a "Terceira Porta"?',
    options: [
      'Ampliação da abertura lateral unindo/ampliando o vão entre portas para facilitar o acesso e a extração.',
      'Uma porta extra de fábrica em picapes.',
      'A abertura do capô pela grade frontal.',
      'O corte do assoalho sob o banco traseiro.'
    ],
    answer: 0,
    explain: 'A Terceira Porta amplia o espaço lateral disponível para manuseio e retirada da vítima com maior ergonomia e segurança.'
  },
  {
    level: 'Intermediário',
    q: 'Qual é o objetivo da Reunião Tripartite na 4ª Fase?',
    options: [
      'Alinhar o plano de extração e as ações de resgate e atendimento à vítima entre as equipes envolvidas.',
      'Definir a rota de retorno do caminhão ao quartel.',
      'Substituir o gerenciamento de riscos da 1ª Fase.',
      'Registrar o número de placas da via.'
    ],
    answer: 0,
    explain: 'A Reunião Tripartite integra a visão técnica da extração com a condição clínica da vítima para escolher o plano mais adequado.'
  },
  {
    level: 'Intermediário',
    q: 'Em um cenário com vazamento de combustível/risco de incêndio na 1ª Fase, qual medida é essencial?',
    options: [
      'Manter linha de combate armada/posicionada (e espuma/LGE quando indicado) junto ao isolamento de zonas.',
      'Utilizar ferramentas que gerem faísca sobre o vazamento sem controle.',
      'Ignorar o risco se o motor estiver desligado.',
      'Retirar a vítima antes de isolar a zona quente.'
    ],
    answer: 0,
    explain: 'A linha de combate e a aplicação de LGE/espuma quando cabível controlam o risco de ignição e protegem a operação.'
  },
  {
    level: 'Intermediário',
    q: 'Por que a verificação 360° deve ser interna e externa?',
    options: [
      'Para identificar riscos, pontos de acesso, deformações, energias e a condição da vítima em toda a volta e no interior.',
      'Apenas para contar o número de pneus.',
      'Porque a visão lateral basta para o interior.',
      'Para dispensar a estabilização.'
    ],
    answer: 0,
    explain: 'O reconhecimento 360° interno e externo fornece o diagnóstico completo da cena antes das decisões de estabilização e acesso.'
  },

  // AVANÇADO (17-24)
  {
    level: 'Avançado',
    q: 'O que consiste a técnica "Peel & Peek" na 5ª Fase (Criação de Espaço)?',
    options: [
      'Remover/afastar revestimentos ("peel") e inspecionar ("peek") colunas, airbags, pré-tensionadores e reforços antes de cortar.',
      'Cortar rapidamente a coluna B sem olhar o interior.',
      'Aplicar espuma LGE dentro da cabine.',
      'Rebater o teto antes de estabilizar.'
    ],
    answer: 0,
    explain: 'O "Peel & Peek" expõe componentes ocultos (como airbags e pré-tensionadores) para evitar cortes em áreas críticas ou acionamentos inesperados.'
  },
  {
    level: 'Avançado',
    q: 'Em tombamento lateral de 90° com vítima crítica, qual técnica de teto costuma ser empregada após estabilização adequada?',
    options: [
      'Rebatimento Lateral de Teto.',
      'Abertura apenas pelo porta-malas sem corte.',
      'Remoção do para-choque traseiro.',
      'Elevação do veículo por um único calço central.'
    ],
    answer: 0,
    explain: 'Em tombamento lateral (90°), o Rebatimento Lateral de Teto amplia a abertura do habitáculo de forma controlada.'
  },
  {
    level: 'Avançado',
    q: 'Qual técnica da nomenclatura CONASV / SAVER é classicamente associada a veículos capotados (180°)?',
    options: [
      'Técnica "Ostra".',
      'Terceira Porta padrão.',
      'Apenas rebatimento frontal de capô.',
      'Remoção de roda estepe.'
    ],
    answer: 0,
    explain: 'A Técnica "Ostra" é utilizada em situações de veículo capotado (180°) para criar acesso seguro ao interior invertido.'
  },
  {
    level: 'Avançado',
    q: 'Em colisão lateral com veículo híbrido 400V, qual cuidado com a chave presencial é recomendado?',
    options: [
      'Manter a chave presencial afastada do veículo (ex.: a mais de 5 m) para evitar ativação/partida acidental.',
      'Deixar a chave presencial dentro do porta-luvas.',
      'Encostar a chave presencial na bateria de 12V.',
      'Não há relação entre chave presencial e sistema híbrido.'
    ],
    answer: 0,
    explain: 'Afastar a chave presencial (> 5 m) reduz o risco de o sistema reconhecer a chave e energizar ou movimentar o veículo.'
  },
  {
    level: 'Avançado',
    q: 'Ao executar Rebatimento ou Elevação de Painel em encarceramento de membros inferiores, o que deve ser observado?',
    options: [
      'Alívios estruturais necessários, proteção da vítima, integridade dos equipamentos e reação do painel durante o movimento.',
      'Aplicar força máxima sem observar a vítima.',
      'Cortar o teto inteiro antes de verificar o painel.',
      'Dispensa de comunicação entre os operadores.'
    ],
    answer: 0,
    explain: 'O rebatimento ou elevação de painel exige alívios corretos, proteção rígida/flexível e monitoramento constante.'
  },
  {
    level: 'Avançado',
    q: 'O que caracteriza a "Grande Porta" (Remoção Total Lateral)?',
    options: [
      'Remoção/abertura ampla da lateral (portas e coluna central quando aplicável) para criar grande vão de acesso e extração.',
      'Apenas abrir o vidro do motorista.',
      'Cortar o assoalho na altura do banco traseiro.',
      'Instalar trilho sem remover portas.'
    ],
    answer: 0,
    explain: 'A Grande Porta (Remoção Total Lateral) cria ampla abertura lateral quando o cenário e a condição da vítima demandam maior espaço.'
  },
  {
    level: 'Avançado',
    q: 'Qual é o papel da proteção flexível e rígida junto à vítima durante a 5ª Fase?',
    options: [
      'Proteger a vítima contra estilhaços, bordas cortantes, ferramentas e deslocamentos durante cortes e afastamentos.',
      'Aumentar a velocidade do compressor hidráulico.',
      'Substituir a imobilização em tábua longa.',
      'Marcar o limite da zona morna.'
    ],
    answer: 0,
    explain: 'Barreiras flexíveis e rígidas protegem fisicamente a vítima contra estilhaços, metal cortado e forças da ferramenta.'
  },
  {
    level: 'Avançado',
    q: 'Na 6ª Fase (Extração), por que se deve atentar ao uso/retirada das luvas de salvamento antes do manuseio clínico da vítima?',
    options: [
      'Para evitar contaminação e garantir manuseio adequado e seguro da vítima na transição para o APH/tábua longa.',
      'Porque luvas de salvamento não protegem contra calor.',
      'Apenas por estética na foto da ocorrência.',
      'Para deixar a vítima sem apoio.'
    ],
    answer: 0,
    explain: 'A transição para a extração e o manuseio clínico exige cuidados de higiene/EPI e coordenação com o Socorrista 1.'
  },

  // ESPECIALISTA (25-32)
  {
    level: 'Especialista',
    q: 'Em uma colisão frontal com encarceramento mecânico de membros inferiores e vazamento de combustível, qual ordem de prioridades é doutrinariamente correta?',
    options: [
      'Reconhecimento 360° e controle de risco/linha de combate/LGE -> Estabilização (primária/secundária) -> Acesso -> Tripartite/Plano -> Criação de Espaço -> Extração.',
      'Criação de espaço -> Estabilização -> Reconhecimento 360° -> Extração.',
      'Extração imediata -> Estabilização -> Reconhecimento 360°.',
      'Abertura de painel -> Reconhecimento 360° -> Isolamento.'
    ],
    answer: 0,
    explain: 'A segurança da cena e do risco de incêndio/vazamento antecede a estabilização e a criação de espaço para a extração.'
  },
  {
    level: 'Especialista',
    q: 'Por que o estabilizador de tração associado a cintas e catracas é valioso em tombamento lateral de 90°?',
    options: [
      'Porque contém a tendência de tombamento/oscilação lateral e oferece ancoragem controlada antes de alterar a rigidez estrutural.',
      'Porque substitui a necessidade de avaliação clínica da vítima.',
      'Porque elimina a necessidade de trabalhar na 5ª Fase.',
      'Porque serve apenas para rebocar o caminhão ABTR.'
    ],
    answer: 0,
    explain: 'Em tombamentos laterais, o controle da inclinação e a ancoragem evitam que o veículo tombe ou oscile durante cortes.'
  },
  {
    level: 'Especialista',
    q: 'Qual é a relação entre "ICET" e "Trilho" / "Tenda" na logística e organização de salvamento veicular?',
    options: [
      'São recursos/estruturas operacionais de apoio (como controle/organização de incidente, movimentação/apoio e proteção ambiental/operacional) conforme a doutrina.',
      'São nomes de peças internas do motor de combustão.',
      'São tipos de vidro laminado.',
      'São apenas siglas de trânsito urbano.'
    ],
    answer: 0,
    explain: 'Conhecer a nomenclatura operacional (como ICET, Trilho, Tenda e cortes específicos) padroniza a comunicação da guarnição.'
  },
  {
    level: 'Especialista',
    q: 'Quando o "Acesso / Corte de Assoalho" pode ser considerado na doutrina de salvamento veicular?',
    options: [
      'Em situações específicas em que acessos superiores/laterais são inviáveis ou restritos e o assoalho oferece via alternativa avaliada com segurança.',
      'Como primeira opção em qualquer colisão sem avaliar riscos.',
      'Apenas quando a vítima já saiu do veículo.',
      'Sem necessidade de estabilização prévia.'
    ],
    answer: 0,
    explain: 'O acesso/corte de assoalho é uma alternativa técnica específica avaliada conforme a geometria do impacto, riscos e posição da vítima.'
  },
  {
    level: 'Especialista',
    q: 'Em veículo híbrido 400V, qual erro compromete gravemente a segurança durante a 5ª Fase?',
    options: [
      'Cortar ou afastar estruturas próximas a cabos/componentes de alta tensão ou airbags de cortina sem identificação prévia (Peel & Peek) e segurança elétrica.',
      'Manter a chave presencial longe do veículo.',
      'Confirmar a estabilização antes do corte.',
      'Comunicar cada etapa em voz clara.'
    ],
    answer: 0,
    explain: 'Sistemas de alta tensão (400V) e airbags de cortina exigem reconhecimento prévio e respeito estrito às medidas de segurança.'
  },
  {
    level: 'Especialista',
    q: 'Na avaliação por pilares (Segurança, Técnica, APH / Vítima e Eficiência), qual postura reflete maturidade doutrinária?',
    options: [
      'Manter ritmo e clareza sem sacrificar segurança, avaliação da vítima ou sequência técnica.',
      'Ignorar a segurança para ganhar segundos.',
      'Executar cortes sem alinhar com a equipe de atendimento.',
      'Deixar a estabilização para o final.'
    ],
    answer: 0,
    explain: 'Eficiência real no salvamento veicular une ritmo, comunicação e técnica correta sem comprometer segurança nem a vítima.'
  },
  {
    level: 'Especialista',
    q: 'Qual é o impacto de pular a estabilização secundária antes de realizar cortes estruturais pesados?',
    options: [
      'A estrutura pode ceder, deslocar ou transmitir esforços indesejados ao habitáculo e à vítima.',
      'A ferramenta hidráulica funciona sem fluido.',
      'A vítima dispensa imobilização.',
      'A zona morna passa a ter 100 metros.'
    ],
    answer: 0,
    explain: 'A estabilização secundária garante apoio firme quando a remoção de colunas, portas ou teto altera a rigidez do veículo.'
  },
  {
    level: 'Especialista',
    q: 'Por que o gabarito pós-tentativa deve relacionar o erro à referência doutrinária e à correção prática?',
    options: [
      'Para transformar cada falha em aprendizado operacional objetivo, conectando conduta, consequência e doutrina.',
      'Apenas para mostrar números sem explicação.',
      'Para dificultar a leitura do relatório.',
      'Para alterar as regras do SAVER.'
    ],
    answer: 0,
    explain: 'Vincular falha, consequência, correção e doutrina consolida o raciocínio tático para ocorrências reais e avaliações.'
  }
];
