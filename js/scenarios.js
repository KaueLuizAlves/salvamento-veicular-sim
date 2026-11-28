const SCENARIOS = [
  {
    id: 'frontal_rodas',
    level: 'CENÁRIO 1 • POP-SAR-3201.1 • SOBRE AS 4 RODAS',
    title: '1. Colisão Frontal — Encarceramento Mecânico / Tipo I',
    summary: 'Veículo leve sobre as quatro rodas após colisão frontal, vazamento de combustível no cofre e vítima consciente retida pelo painel.',
    position: 'sobre_rodas',
    hasFuelHazard: true,
    hasHighVoltage: false,
    victimCritical: false,
    initialVictimHealth: 88,
    revealedNotes: {
      phase1: '1ª Fase: Vazamento de combustível no cofre; definir Zona Quente (5m), Zona Morna (10m) e Palco de Materiais.',
      phase2: '2ª Fase: Veículo sobre os 4 pneus; exige estabilização primária (calços/cunhas) antes do acesso e secundária antes do corte.',
      phase3: '3ª Fase: Acessar pelo ponto mais distante da vítima, desligar chave, puxar freio de mão, protetor de airbag e desconectar bateria.',
      phase4: '4ª Fase: Vítima não crítica (estável) — Reunião Tripartite define Plano Emergencial + Plano Principal (extração em ângulo zero).',
      phase5: '5ª Fase: Proteção flexível e rígida na vítima, Peel & Peek nas colunas, Terceira Porta e Rebatimento de Painel.',
      phase6: '6ª Fase: Passar comando da extração ao Socorrista 1, retirar luvas de salvamento e extrair em prancha longa.'
    },
    idealSequence: [
      '1ª Fase: Verificação 360° (Chefe de Socorro) + Sinalizar via com cones, definir Zonas Quente/Morna/Palco de Materiais e linha de combate/espuma (Condutor ABTR).',
      '2ª Fase: Estabilização Primária com calços escalonados e cunhas antes da entrada do socorrista.',
      '3ª Fase: Abertura de Acesso pelo ponto mais distante da vítima, gerenciamento de vidros, desligar ignição, protetor de airbag e desconectar bateria.',
      '4ª Fase: Chefe autoriza entrada do Socorrista 1 -> Avaliação APH + Reunião Tripartite (Plano Emergencial + Plano Principal).',
      '5ª Fase: Proteção flexível e rígida da vítima + Peel & Peek nas colunas + Estabilização Secundária + Terceira Porta / Rebatimento de Painel.',
      '6ª Fase: Passagem de comando ao Socorrista 1, retirada das luvas de salvamento e Extração Controlada (Plano Principal) em ângulo zero.'
    ],
    actionsByZone: {
      phase1: [
        { id: 'sizeup_360', label: 'Verificação 360° (Interna e Externa)', role: 'Chefe de Socorro', time: 3 },
        { id: 'cones_zones', label: 'Sinalizar Via (Cones) & Zonas Quente/Morna', role: 'Condutor ABTR', time: 4 },
        { id: 'fire_foam', label: 'Linha de Combate / Espuma LGE', role: 'Condutor ABTR', time: 4 }
      ],
      phase2: [
        { id: 'stab_primary', label: 'Estabilização Primária (Calços e Cunhas)', role: 'Resgatista', time: 4 },
        { id: 'stab_secondary', label: 'Estabilização Secundária (Reforço Pré-Corte)', role: 'Resgatista', time: 4 }
      ],
      phase3: [
        { id: 'glass_mgmt', label: 'Gerenciamento de Vidros (Lona + Punção)', role: 'Resgatista', time: 4 },
        { id: 'access_panel_bat', label: 'Acesso Distante, Protetor Airbag & Bateria', role: 'Resgatista', time: 4 }
      ],
      phase4: [
        { id: 'aph_access', label: 'Acesso Socorrista 1 + Colar Cervical / O₂', role: 'Socorrista', time: 4 },
        { id: 'tripartite', label: 'Reunião Tripartite (Planos Emerg. e Principal)', role: 'Chefe de Socorro', time: 3 }
      ],
      phase5: [
        { id: 'victim_shield', label: 'Proteção Flexível + Proteção Rígida na Vítima', role: 'Socorrista', time: 3 },
        { id: 'peel_peek', label: 'Peel & Peek nas Colunas (Descascar e Olhar)', role: 'Resgatista', time: 4 },
        { id: 'third_door', label: 'Criação da Terceira Porta (CONASV)', role: 'Resgatista', time: 5 },
        { id: 'dash_lift', label: 'Rebatimento / Elevação de Painel', role: 'Resgatista', time: 5 }
      ],
      phase6: [
        { id: 'extract_principal', label: 'Extração Controlada — Plano Principal (Ângulo Zero)', role: 'Socorrista', time: 5, finishes: true },
        { id: 'extract_unico', label: 'Extração Rápida — Plano Único / Emergencial', role: 'Socorrista', time: 3, finishes: true }
      ]
    }
  },
  {
    id: 'tombamento_90',
    level: 'CENÁRIO 2 • POP-SAR-3201.1 • TOMBAMENTO LATERAL 90°',
    title: '2. Tombamento Lateral 90° — Vítima Crítica (Plano Único)',
    summary: 'Veículo tombado lateralmente (90°) em rodovia com alta instabilidade e vítima em choque compensado exigindo extração rápida.',
    position: 'tombado_90',
    hasFuelHazard: false,
    hasHighVoltage: false,
    victimCritical: true,
    initialVictimHealth: 74,
    revealedNotes: {
      phase1: '1ª Fase: Rodovia de fluxo rápido; sinalizar via com cones, estabelecer Zonas Quente/Morna e linha preventiva.',
      phase2: '2ª Fase: Tombamento a 90° exige Estabilizador de Tração + Cintas Catracas (calços simples falham).',
      phase3: '3ª Fase: Acesso pelo para-brisa ou porta superior; gerenciar vidros e desconectar bateria.',
      phase4: '4ª Fase: Vítima CRÍTICA (comprometimento circulatório) — Reunião Tripartite define PLANO ÚNICO (extração rápida).',
      phase5: '5ª Fase: Proteção rígida/flexível, Peel & Peek e Rebatimento Lateral de Teto (CONASV).',
      phase6: '6ª Fase: Extração Rápida (Plano Único) sob comando do Socorrista 1 para transporte imediato.'
    },
    idealSequence: [
      '1ª Fase: Verificação 360° (Chefe de Socorro) + Sinalizar via com cones e definir Zonas Quente/Morna (Condutor ABTR).',
      '2ª Fase: Estabilização Primária com Estabilizador de Tração e Cintas Catracas (nunca apenas calços simples).',
      '3ª Fase: Gerenciamento de vidros com proteção + Acesso distante, protetor de airbag e desconexão da bateria.',
      '4ª Fase: Acesso do Socorrista 1 + Reunião Tripartite definindo PLANO ÚNICO por tratar-se de vítima crítica.',
      '5ª Fase: Proteção flexível e rígida da vítima + Peel & Peek + Rebatimento Lateral de Teto (técnica CONASV para tombados).',
      '6ª Fase: Extração Rápida (Plano Único) coordenada pelo Socorrista 1.'
    ],
    actionsByZone: {
      phase1: [
        { id: 'sizeup_360', label: 'Verificação 360° (Interna e Externa)', role: 'Chefe de Socorro', time: 3 },
        { id: 'cones_zones', label: 'Sinalizar Via (Cones) & Zonas Quente/Morna', role: 'Condutor ABTR', time: 4 }
      ],
      phase2: [
        { id: 'stab_simple_wrong', label: 'Apenas Calços Simples sob o Pneu', role: 'Resgatista', time: 3 },
        { id: 'stab_primary', label: 'Estabilizador de Tração + Cintas Catracas', role: 'Resgatista', time: 5 },
        { id: 'stab_secondary', label: 'Estabilização Secundária (Tensionar Cintas)', role: 'Resgatista', time: 3 }
      ],
      phase3: [
        { id: 'glass_mgmt', label: 'Remover Para-brisa (Serra Sabre + Proteção)', role: 'Resgatista', time: 4 },
        { id: 'access_panel_bat', label: 'Acesso Superior, Protetor Airbag & Bateria', role: 'Resgatista', time: 4 }
      ],
      phase4: [
        { id: 'aph_access', label: 'Acesso Socorrista 1 + Colar Cervical / O₂', role: 'Socorrista', time: 4 },
        { id: 'tripartite', label: 'Reunião Tripartite (Definir Plano Único)', role: 'Chefe de Socorro', time: 3 }
      ],
      phase5: [
        { id: 'victim_shield', label: 'Proteção Flexível + Proteção Rígida na Vítima', role: 'Socorrista', time: 3 },
        { id: 'peel_peek', label: 'Peel & Peek nas Colunas', role: 'Resgatista', time: 3 },
        { id: 'roof_lateral', label: 'Rebatimento Lateral de Teto (CONASV)', role: 'Resgatista', time: 5 }
      ],
      phase6: [
        { id: 'extract_principal', label: 'Extração Controlada — Plano Principal (Demorada)', role: 'Socorrista', time: 6, finishes: true },
        { id: 'extract_unico', label: 'Extração Rápida — Plano Único (Vítima Crítica)', role: 'Socorrista', time: 3, finishes: true }
      ]
    }
  },
  {
    id: 'capotado_180',
    level: 'CENÁRIO 3 • POP-SAR-3201.1 • CAPOTADO 180°',
    title: '3. Veículo Capotado 180° — Técnica "Ostra" em Ângulo Zero',
    summary: 'Automóvel capotado com as rodas para cima (180°), vãos sob capô/porta-malas e vítima estável retida no interior.',
    position: 'capotado_180',
    hasFuelHazard: true,
    hasHighVoltage: false,
    victimCritical: false,
    initialVictimHealth: 85,
    revealedNotes: {
      phase1: '1ª Fase: Vazamento de fluidos no teto/motor invertido; isolar via com cones e manter linha de combate.',
      phase2: '2ª Fase: Preencher vãos entre teto/capô/porta-malas e solo com calços escalonados e cunhas para evitar gangorra.',
      phase3: '3ª Fase: Acesso pelo porta-malas ou janela traseira (ponto distante), desligar bateria.',
      phase4: '4ª Fase: Vítima estável — Reunião Tripartite define Plano Principal com extração em ângulo zero.',
      phase5: '5ª Fase: Proteção rígida/flexível, Peel & Peek e Técnica "Ostra" (abertura em concha pela traseira/lateral).',
      phase6: '6ª Fase: Extração Controlada em ângulo zero pela traseira/ostra sob comando do Socorrista 1.'
    },
    idealSequence: [
      '1ª Fase: Verificação 360° + Cones / Zonas Quente e Morna + Linha de combate / espuma preventiva.',
      '2ª Fase: Estabilização Primária preenchendo vãos com calços escalonados e cunhas (evitar efeito gangorra).',
      '3ª Fase: Gerenciamento de vidros + Acesso distante e desconexão da bateria.',
      '4ª Fase: Acesso do Socorrista 1 + Reunião Tripartite (Plano Principal em ângulo zero).',
      '5ª Fase: Proteção flexível/rígida + Peel & Peek + Estabilização Secundária + Técnica "Ostra" (CONASV).',
      '6ª Fase: Extração Controlada (Plano Principal) deslizando a vítima em ângulo zero.'
    ],
    actionsByZone: {
      phase1: [
        { id: 'sizeup_360', label: 'Verificação 360° (Interna e Externa)', role: 'Chefe de Socorro', time: 3 },
        { id: 'cones_zones', label: 'Sinalizar Via (Cones) & Zonas Quente/Morna', role: 'Condutor ABTR', time: 4 },
        { id: 'fire_foam', label: 'Linha de Combate / Espuma LGE', role: 'Condutor ABTR', time: 4 }
      ],
      phase2: [
        { id: 'stab_primary', label: 'Estabilização Primária (Calços Escalonados nos Vãos)', role: 'Resgatista', time: 5 },
        { id: 'stab_secondary', label: 'Estabilização Secundária (Cunhas de Ajuste)', role: 'Resgatista', time: 3 }
      ],
      phase3: [
        { id: 'glass_mgmt', label: 'Gerenciamento de Vidros (Lona + Punção)', role: 'Resgatista', time: 4 },
        { id: 'access_panel_bat', label: 'Acesso Distante, Protetor Airbag & Bateria', role: 'Resgatista', time: 4 }
      ],
      phase4: [
        { id: 'aph_access', label: 'Acesso Socorrista 1 + Colar Cervical / O₂', role: 'Socorrista', time: 4 },
        { id: 'tripartite', label: 'Reunião Tripartite (Plano Principal Ângulo Zero)', role: 'Chefe de Socorro', time: 3 }
      ],
      phase5: [
        { id: 'victim_shield', label: 'Proteção Flexível + Proteção Rígida na Vítima', role: 'Socorrista', time: 3 },
        { id: 'peel_peek', label: 'Peel & Peek nas Colunas Traseiras/Centrais', role: 'Resgatista', time: 4 },
        { id: 'ostra_tech', label: 'Técnica "Ostra" (Abertura em Concha - CONASV)', role: 'Resgatista', time: 5 }
      ],
      phase6: [
        { id: 'extract_principal', label: 'Extração Controlada — Plano Principal (Ângulo Zero)', role: 'Socorrista', time: 5, finishes: true },
        { id: 'extract_unico', label: 'Extração Rápida — Plano Único', role: 'Socorrista', time: 3, finishes: true }
      ]
    }
  },
  {
    id: 'hibrido_400v',
    level: 'CENÁRIO 4 • POP-SAR-3201.1 • HÍBRIDO 400V / GRANDE PORTA',
    title: '4. Colisão Lateral — Híbrido 400V e Remoção Total Lateral',
    summary: 'Veículo híbrido sobre rodas com cabos de alta tensão 400V, airbag de cortina na coluna B e vítima encarcerada lateralmente.',
    position: 'sobre_rodas',
    hasFuelHazard: false,
    hasHighVoltage: true,
    victimCritical: false,
    initialVictimHealth: 82,
    revealedNotes: {
      phase1: '1ª Fase: Identificação HYBRID — risco de alta tensão 400V; isolar via com cones e demarcar Zonas Quente/Morna.',
      phase2: '2ª Fase: Calçar rodas com calços escalonados e preparar estabilização secundária.',
      phase3: '3ª Fase: Desenergizar Alta Tensão 400V, afastar chave presencial (> 5m), desconectar 12V e gerenciar vidros.',
      phase4: '4ª Fase: Vítima estável — Reunião Tripartite define Plano Principal com Remoção Total Lateral (Grande Porta).',
      phase5: '5ª Fase: Proteção rígida/flexível, Peel & Peek obrigatório na coluna B (airbag cortina) e Grande Porta.',
      phase6: '6ª Fase: Extração Controlada em ângulo zero sob comando do Socorrista 1.'
    },
    idealSequence: [
      '1ª Fase: Verificação 360° + Sinalizar via com cones e definir Zonas Quente/Morna.',
      '2ª Fase: Estabilização Primária com calços escalonados e cunhas.',
      '3ª Fase: Desenergizar Alta Tensão 400V + Afastar chave > 5m + Desconectar 12V + Gerenciar vidros.',
      '4ª Fase: Acesso do Socorrista 1 + Reunião Tripartite (Plano Principal).',
      '5ª Fase: Proteção flexível/rígida + Peel & Peek (airbag cortina) + Estabilização Secundária + Grande Porta (CONASV).',
      '6ª Fase: Extração Controlada (Plano Principal) sob comando do Socorrista 1.'
    ],
    actionsByZone: {
      phase1: [
        { id: 'sizeup_360', label: 'Verificação 360° (Identificar Sistema Híbrido)', role: 'Chefe de Socorro', time: 3 },
        { id: 'cones_zones', label: 'Sinalizar Via (Cones) & Zonas Quente/Morna', role: 'Condutor ABTR', time: 4 }
      ],
      phase2: [
        { id: 'stab_primary', label: 'Estabilização Primária (Calços Escalonados)', role: 'Resgatista', time: 4 },
        { id: 'stab_secondary', label: 'Estabilização Secundária (Reforço Pré-Corte)', role: 'Resgatista', time: 3 }
      ],
      phase3: [
        { id: 'hv_isolate', label: 'Desenergizar Alta Tensão 400V + Chave > 5m', role: 'Resgatista', time: 5 },
        { id: 'glass_mgmt', label: 'Gerenciar Vidros Laminados (Serra Sabre)', role: 'Resgatista', time: 4 },
        { id: 'access_panel_bat', label: 'Acesso Distante, Protetor Airbag & Bateria 12V', role: 'Resgatista', time: 4 }
      ],
      phase4: [
        { id: 'aph_access', label: 'Acesso Socorrista 1 + Colar Cervical / O₂', role: 'Socorrista', time: 4 },
        { id: 'tripartite', label: 'Reunião Tripartite (Plano Principal)', role: 'Chefe de Socorro', time: 3 }
      ],
      phase5: [
        { id: 'victim_shield', label: 'Proteção Flexível + Proteção Rígida na Vítima', role: 'Socorrista', time: 3 },
        { id: 'peel_peek', label: 'Peel & Peek Coluna B (Inspeção Airbag Cortina)', role: 'Resgatista', time: 4 },
        { id: 'grande_porta', label: 'Remoção Total Lateral / Grande Porta (CONASV)', role: 'Resgatista', time: 5 }
      ],
      phase6: [
        { id: 'extract_principal', label: 'Extração Controlada — Plano Principal (Ângulo Zero)', role: 'Socorrista', time: 5, finishes: true },
        { id: 'extract_unico', label: 'Extração Rápida — Plano Único', role: 'Socorrista', time: 3, finishes: true }
      ]
    }
  }
];
