const SCENARIOS = [
  {
    id: 'frontal_rodas',
    title: '1. Colisão Frontal — Sobre Rodas',
    summary: 'Veículo a combustão sobre rodas, vazamento de combustível e vítima encarcerada.',
    requiresStabilization: true,
    hasFuelHazard: true,
    hasHighVoltage: false,
    initialVictimHealth: 85,
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', time: 3, pillar: 'safety' },
        { id: 'cones', label: 'Sinalizar & Isolar Cena', time: 4, pillar: 'safety' },
        { id: 'foam', label: 'Aplicar Espuma / Prevenção', time: 4, pillar: 'safety' }
      ],
      chassis: [
        { id: 'chock', label: 'Calçar Rodas e Estabilizar', time: 5, pillar: 'tech' }
      ],
      hood: [
        { id: 'battery_cut', label: 'Desconectar Bateria 12V', time: 4, pillar: 'safety' }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek (Colunas)', time: 4, pillar: 'tech' },
        { id: 'open_door', label: 'Forçar / Abrir Porta', time: 6, pillar: 'tech' },
        { id: 'cut_column', label: 'Corte Hidráulico / Expansão', time: 7, pillar: 'tech' }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Proteção)', time: 3, pillar: 'aph' },
        { id: 'extract_victim', label: 'Extração com Segurança', time: 6, pillar: 'aph', finishes: true }
      ]
    }
  },
  {
    id: 'hibrido_hv',
    title: '2. Colisão Lateral — Híbrido Alta Tensão',
    summary: 'SUV híbrido com risco de alta tensão, airbag lateral e vítima com trauma moderado.',
    requiresStabilization: true,
    hasFuelHazard: false,
    hasHighVoltage: true,
    initialVictimHealth: 78,
    actionsByZone: {
      scene: [
        { id: 'sizeup', label: 'Dimensionamento 360°', time: 3, pillar: 'safety' },
        { id: 'cones', label: 'Sinalizar & Isolar Cena', time: 4, pillar: 'safety' }
      ],
      chassis: [
        { id: 'chock', label: 'Estabilizar Chassi', time: 5, pillar: 'tech' }
      ],
      hood: [
        { id: 'hv_isolate', label: 'Isolar Alta Tensão (HV)', time: 5, pillar: 'safety' },
        { id: 'battery_cut', label: 'Desconectar Bateria 12V', time: 4, pillar: 'safety' }
      ],
      structure: [
        { id: 'peel_peek', label: 'Peel & Peek (Colunas)', time: 4, pillar: 'tech' },
        { id: 'cut_column', label: 'Corte Hidráulico / Expansão', time: 7, pillar: 'tech' }
      ],
      victim: [
        { id: 'protect_victim', label: 'Cobrir Vítima (Proteção)', time: 3, pillar: 'aph' },
        { id: 'extract_victim', label: 'Extração com Segurança', time: 6, pillar: 'aph', finishes: true }
      ]
    }
  }
];
