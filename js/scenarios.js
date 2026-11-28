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
      scene: 'Vazamento ativo de combustível sob o eixo dianteiro; tráfego lateral próximo.',
      chassis: 'Veículo sobre os 4 pneus com oscilação moderada na suspensão.',
      hood: 'Bateria 12V e chave de ignição acessíveis no compartimento dianteiro.',
      glass: 'Para-brisa laminado trincado; vidros laterais temperados íntegros.',
      structure: 'Porta do motorista travada; coluna A com deformação e painel pressionando membros.',
      victim: 'Vítima consciente, estável, retida em membros inferiores pelo painel.'
    },
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', role: 'Comandante', time: 3 },
        { id: 'cones', label: 'Posicionar Cones & Isolar Via', role: 'Segurança', time: 4 },
        { id: 'foam', label: 'Aplicar Manta de Espuma LGE', role: 'Segurança', time: 4 },
        { id: 'traffic_control', label: 'Controlar Fluxo / Canalizar Tráfego', role: 'Segurança', time: 3 }
      ],
      chassis: [
        { id: 'chock', label: 'Calçar Rodas (Calços Degrau)', role: 'Op. Ferramentas', time: 4 }
      ],
      hood: [
        { id: 'battery_12v', label: 'Desconectar Bateria 12V & Ignição', role: 'Op. Ferramentas', time: 4 }
      ],
      glass: [
        { id: 'glass_mgmt', label: 'Gerenciar Vidros (Punção / Serra)', role: 'Op. Ferramentas', time: 4 }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek nas Colunas', role: 'Op. Ferramentas', time: 4 },
        { id: 'open_door', label: 'Alargar / Forçar Porta', role: 'Op. Ferramentas', time: 5 },
        { id: 'dash_lift', label: 'Elevação de Painel (Ram)', role: 'Op. Ferramentas', time: 6 }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Manta Protetora)', role: 'Socorrista', time: 3 },
        { id: 'aph_cervical', label: 'Acesso APH + Colar Cervical', role: 'Socorrista', time: 4 },
        { id: 'reassess_victim', label: 'Reavaliar Vítima (ABCDE / Sinais)', role: 'Socorrista', time: 2 },
        { id: 'extract_controlled', label: 'Extração Controlada (Prancha)', role: 'Socorrista', time: 5, finishes: true },
        { id: 'extract_rapid', label: 'Extração Rápida (Chave Rautek)', role: 'Socorrista', time: 3, finishes: true }
      ]
    }
  },
  {
    id: 'tombamento_90',
    level: 'NÍVEL 2 • INTERMEDIÁRIO / AVANÇADO',
    title: '2. Tombamento Lateral — 90 Graus',
    summary: 'SUV tombado lateralmente (90°) com alta instabilidade estrutural e vítima suspensa em estado crítico.',
    position: 'tombado_90',
    hasFuelHazard: false,
    hasHighVoltage: false,
    victimCritical: true,
    initialVictimHealth: 74,
    revealedNotes: {
      scene: 'Rodovia de pista simples; risco de colisão secundária e piora rápida da vítima.',
      chassis: 'Veículo tombado a 90° em equilíbrio instável — calços simples NÃO sustentam.',
      hood: 'Bateria 12V com acesso lateral; desligar ignição imediatamente.',
      glass: 'Para-brisa laminado íntegro aproveitável para saída/acesso.',
      structure: 'Teto íntegro; rebatimento de teto amplia espaço para extração.',
      victim: 'Vítima crítica — exige agilidade e extração rápida.'
    },
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', role: 'Comandante', time: 3 },
        { id: 'cones', label: 'Posicionar Cones & Isolar Via', role: 'Segurança', time: 4 },
        { id: 'traffic_control', label: 'Controlar Fluxo / Canalizar Tráfego', role: 'Segurança', time: 3 }
      ],
      chassis: [
        { id: 'chock', label: 'Apenas Calços Simples', role: 'Op. Ferramentas', time: 4 },
        { id: 'struts_belts', label: 'Escoras Telescópicas + Cintas', role: 'Op. Ferramentas', time: 6 }
      ],
      hood: [
        { id: 'battery_12v', label: 'Desconectar Bateria 12V & Ignição', role: 'Op. Ferramentas', time: 4 }
      ],
      glass: [
        { id: 'glass_mgmt', label: 'Remover Para-brisa (Serra Sabre)', role: 'Op. Ferramentas', time: 4 }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek nas Colunas', role: 'Op. Ferramentas', time: 4 },
        { id: 'roof_flap', label: 'Rebatimento de Teto', role: 'Op. Ferramentas', time: 6 }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Manta Protetora)', role: 'Socorrista', time: 3 },
        { id: 'aph_cervical', label: 'Estabilização Cervical + APH', role: 'Socorrista', time: 4 },
        { id: 'reassess_victim', label: 'Reavaliar Vítima (ABCDE / Sinais)', role: 'Socorrista', time: 2 },
        { id: 'extract_controlled', label: 'Extração Controlada (Prancha)', role: 'Socorrista', time: 6, finishes: true },
        { id: 'extract_rapid', label: 'Extração Rápida (Vítima Crítica)', role: 'Socorrista', time: 3, finishes: true }
      ]
    }
  },
  {
    id: 'hibrido_400v',
    level: 'NÍVEL 3 • AVANÇADO / ESPECIALISTA',
    title: '3. Colisão Lateral — Híbrido 400V',
    summary: 'Veículo híbrido com cabos laranjas de 400V, airbag de cortina na coluna B e vítima encarcerada.',
    position: 'sobre_rodas',
    hasFuelHazard: false,
    hasHighVoltage: true,
    victimCritical: false,
    initialVictimHealth: 80,
    revealedNotes: {
      scene: 'Identificação externa HYBRID; risco de arco elétrico em cortes não isolados.',
      chassis: 'Veículo sobre rodas com deformação lateral na coluna B.',
      hood: 'Isolar HV 400V, desconectar 12V e afastar chave presencial (> 5m).',
      glass: 'Vidros laterais laminados acústicos — usar proteção e serra/corte adequado.',
      structure: 'Airbag de cortina na coluna B — executar Peel & Peek antes de cortar.',
      victim: 'Vítima estável, retida lateralmente; extração controlada em ângulo zero.'
    },
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', role: 'Comandante', time: 3 },
        { id: 'cones', label: 'Posicionar Cones & Isolar Via', role: 'Segurança', time: 4 },
        { id: 'traffic_control', label: 'Controlar Fluxo / Canalizar Tráfego', role: 'Segurança', time: 3 }
      ],
      chassis: [
        { id: 'chock', label: 'Calçar Rodas (Calços Degrau)', role: 'Op. Ferramentas', time: 4 }
      ],
      hood: [
        { id: 'hv_isolate', label: 'Isolar Alta Tensão 400V + Chave >5m', role: 'Op. Ferramentas', time: 5 },
        { id: 'battery_12v', label: 'Desconectar Bateria 12V & Ignição', role: 'Op. Ferramentas', time: 4 }
      ],
      glass: [
        { id: 'glass_mgmt', label: 'Gerenciar Vidros Laminados', role: 'Op. Ferramentas', time: 4 }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek (Inspeção Airbag)', role: 'Op. Ferramentas', time: 4 },
        { id: 'cut_column', label: 'Corte Coluna B + Rebater Porta', role: 'Op. Ferramentas', time: 6 }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Manta Protetora)', role: 'Socorrista', time: 3 },
        { id: 'aph_cervical', label: 'Acesso APH + Colar Cervical', role: 'Socorrista', time: 4 },
        { id: 'reassess_victim', label: 'Reavaliar Vítima (ABCDE / Sinais)', role: 'Socorrista', time: 2 },
        { id: 'extract_controlled', label: 'Extração Controlada (Ângulo Zero)', role: 'Socorrista', time: 5, finishes: true },
        { id: 'extract_rapid', label: 'Extração Rápida (Chave Rautek)', role: 'Socorrista', time: 3, finishes: true }
      ]
    }
  }
];
