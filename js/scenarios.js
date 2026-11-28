const SCENARIOS = [
  {
    id: 'frontal_rodas',
    level: 'NÍVEL 1 • BÁSICO / INTERMEDIÁRIO',
    title: '1. Colisão Frontal — Sobre Rodas',
    summary: 'Veículo sobre rodas após impacto frontal, vazamento de combustível sob o cofre e vítima presa pelo painel.',
    position: 'sobre_rodas',
    hasFuelHazard: true,
    hasHighVoltage: false,
    victimCritical: false,
    initialVictimHealth: 86,
    revealedNotes: {
      scene: 'Vazamento ativo de combustível próximo ao eixo dianteiro e tráfego lateral.',
      chassis: 'Veículo apoiado sobre os 4 pneus; suspensão oscilando ao toque.',
      hood: 'Bateria 12V acessível no compartimento frontal esquerdo.',
      glass: 'Para-brisa laminado trincado e vidros laterais temperados íntegros.',
      structure: 'Porta do motorista travada; coluna A com deformação moderada.',
      victim: 'Vítima consciente, estável, retida nos membros inferiores pelo painel.'
    },
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', role: 'Comandante', time: 3 },
        { id: 'cones', label: 'Sinalizar & Isolar Perímetro', role: 'Segurança', time: 4 },
        { id: 'foam', label: 'Aplicar Manta de Espuma LGE', role: 'Segurança', time: 4 }
      ],
      chassis: [
        { id: 'chock', label: 'Calçar Rodas (Calços Degrau)', role: 'Op. Ferramentas', time: 5 }
      ],
      hood: [
        { id: 'battery_12v', label: 'Desconectar Bateria 12V', role: 'Op. Ferramentas', time: 4 }
      ],
      glass: [
        { id: 'glass_mgmt', label: 'Gerenciar Vidros (Punção/Fita)', role: 'Op. Ferramentas', time: 4 }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek nas Colunas', role: 'Op. Ferramentas', time: 4 },
        { id: 'open_door', label: 'Alargar / Forçar Porta', role: 'Op. Ferramentas', time: 6 },
        { id: 'dash_lift', label: 'Elevação de Painel (Ram)', role: 'Op. Ferramentas', time: 7 }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Manta Protetora)', role: 'Socorrista', time: 3 },
        { id: 'aph_cervical', label: 'Acesso APH + Colar Cervical', role: 'Socorrista', time: 5 },
        { id: 'extract_controlled', label: 'Extração Controlada (Prancha)', role: 'Socorrista', time: 6, finishes: true },
        { id: 'extract_rapid', label: 'Extração Rápida (Chave Rautek)', role: 'Socorrista', time: 4, finishes: true }
      ]
    }
  },
  {
    id: 'tombamento_90',
    level: 'NÍVEL 2 • INTERMEDIÁRIO / AVANÇADO',
    title: '2. Tombamento Lateral — 90 Graus',
    summary: 'SUV tombado lateralmente (90°) com alta instabilidade estrutural e vítima suspensa pelo cinto em estado crítico.',
    position: 'tombado_90',
    hasFuelHazard: false,
    hasHighVoltage: false,
    victimCritical: true,
    initialVictimHealth: 72,
    revealedNotes: {
      scene: 'Rodovia de pista simples com risco de colisão secundária.',
      chassis: 'Veículo tombado a 90° em equilíbrio precário — calços simples NÃO bastam.',
      hood: 'Sistema 12V com acesso lateral restrito.',
      glass: 'Para-brisa laminado intacto ideal para via de acesso após corte.',
      structure: 'Teto íntegro; rebatimento de teto cria corredor amplo para extração.',
      victim: 'Vítima instável (choque compensado) — exige agilidade e extração rápida.'
    },
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', role: 'Comandante', time: 3 },
        { id: 'cones', label: 'Sinalizar & Isolar Perímetro', role: 'Segurança', time: 4 }
      ],
      chassis: [
        { id: 'chock', label: 'Apenas Calços Simples', role: 'Op. Ferramentas', time: 4 },
        { id: 'struts_belts', label: 'Escoras Telescópicas + Cintas', role: 'Op. Ferramentas', time: 6 }
      ],
      hood: [
        { id: 'battery_12v', label: 'Desconectar Bateria 12V', role: 'Op. Ferramentas', time: 4 }
      ],
      glass: [
        { id: 'glass_mgmt', label: 'Remover Para-brisa (Serra Sabre)', role: 'Op. Ferramentas', time: 5 }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek nas Colunas', role: 'Op. Ferramentas', time: 4 },
        { id: 'roof_flap', label: 'Rebatimento de Teto', role: 'Op. Ferramentas', time: 7 }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Manta Protetora)', role: 'Socorrista', time: 3 },
        { id: 'aph_cervical', label: 'Estabilização Cervical + APH', role: 'Socorrista', time: 4 },
        { id: 'extract_controlled', label: 'Extração Controlada (Prancha)', role: 'Socorrista', time: 7, finishes: true },
        { id: 'extract_rapid', label: 'Extração Rápida (Vítima Crítica)', role: 'Socorrista', time: 4, finishes: true }
      ]
    }
  },
  {
    id: 'hibrido_400v',
    level: 'NÍVEL 3 • AVANÇADO / ESPECIALISTA',
    title: '3. Colisão Lateral — Híbrido 400V',
    summary: 'Veículo híbrido com cabos laranjas de 400V, cilindro de airbag de cortina na coluna B e vítima encarcerada.',
    position: 'sobre_rodas',
    hasFuelHazard: false,
    hasHighVoltage: true,
    victimCritical: false,
    initialVictimHealth: 78,
    revealedNotes: {
      scene: 'Identificação externa HYBRID; risco de energização em caso de corte indevido.',
      chassis: 'Veículo sobre rodas com deformação lateral acentuada.',
      hood: 'Plugue de serviço e desconexão HV 400V + chave presencial a afastar > 5m.',
      glass: 'Vidros laterais laminados acústicos — exigem serra sabre.',
      structure: 'Cilindro pirotécnico de airbag de cortina oculto na coluna B.',
      victim: 'Vítima estável, encarcerada lateralmente pela coluna B e porta.'
    },
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', role: 'Comandante', time: 3 },
        { id: 'cones', label: 'Sinalizar & Isolar Perímetro', role: 'Segurança', time: 4 }
      ],
      chassis: [
        { id: 'chock', label: 'Calçar Rodas e Estabilizar', role: 'Op. Ferramentas', time: 5 }
      ],
      hood: [
        { id: 'hv_isolate', label: 'Desenergizar Alta Tensão 400V', role: 'Op. Ferramentas', time: 5 },
        { id: 'battery_12v', label: 'Desconectar Bateria 12V', role: 'Op. Ferramentas', time: 4 }
      ],
      glass: [
        { id: 'glass_mgmt', label: 'Gerenciar Vidros Laminados', role: 'Op. Ferramentas', time: 5 }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek (Inspeção Airbag)', role: 'Op. Ferramentas', time: 4 },
        { id: 'cut_column', label: 'Corte Coluna B + Rebater Porta', role: 'Op. Ferramentas', time: 7 }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Manta Protetora)', role: 'Socorrista', time: 3 },
        { id: 'aph_cervical', label: 'Acesso APH + Colar Cervical', role: 'Socorrista', time: 5 },
        { id: 'extract_controlled', label: 'Extração Controlada (Ângulo Zero)', role: 'Socorrista', time: 6, finishes: true },
        { id: 'extract_rapid', label: 'Extração Rápida (Chave Rautek)', role: 'Socorrista', time: 4, finishes: true }
      ]
    }
  }
];
