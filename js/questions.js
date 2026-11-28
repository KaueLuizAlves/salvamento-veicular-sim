const QUESTIONS = [
  {
    level: 'Básico',
    q: 'Qual é a primeira preocupação da guarnição ao chegar à cena de um acidente veicular?',
    options: [
      'Retirar a vítima imediatamente pela janela',
      'Dimensionar a cena (size-up) e identificar riscos como tráfego, fogo ou energia',
      'Cortar a coluna B antes de calçar o veículo'
    ],
    answer: 1,
    explain: 'O dimensionamento e o controle de riscos protegem a guarnição e a vítima antes da intervenção física.'
  },
  {
    level: 'Intermediário',
    q: 'Por que o procedimento de Peel & Peek é relevante antes de cortes estruturais?',
    options: [
      'Para reduzir o peso do teto',
      'Para inspecionar componentes ocultos como pré-tensionadores e cilindros de airbag',
      'Para substituir o calçamento das rodas'
    ],
    answer: 1,
    explain: 'Inspecionar sob o revestimento evita cortar dispositivos pirotécnicos ou cabos críticos.'
  },
  {
    level: 'Avançado',
    q: 'Em veículos híbridos ou elétricos, qual cuidado é indispensável antes de intervir na estrutura?',
    options: [
      'Identificar e isolar o sistema de alta tensão conforme o protocolo do fabricante',
      'Basta buzinar e abrir o porta-malas',
      'Encharcar o teto com água sem avaliação'
    ],
    answer: 0,
    explain: 'Sistemas de alta tensão representam risco elétrico severo em cortes e deformações estruturais.'
  },
  {
    level: 'Especialista',
    q: 'Por que um simulador em modo livre avalia falhas de sequência em vez de apenas travar botões?',
    options: [
      'Para exigir tomada de decisão real e evidenciar o impacto de cada erro na cena',
      'Porque regras de segurança não importam na prática',
      'Para impedir que a ocorrência termine'
    ],
    answer: 0,
    explain: 'Na operação real, o erro acontece quando alguém pula etapas sob pressão — avaliar consequências reforça a doutrina.'
  }
];
