const SCENARIOS = [
  {
    id: 'frontal_rodas',
    title: '1. Colisão Frontal — Encarceramento Tipo I',
    shortTag: 'SOBRE RODAS · LGE',
    posture: 'sobre_rodas',
    postureLabel: 'Sobre Rodas · Deformação Frontal',
    hasFuelLeak: true,
    hasHighVoltage: false,
    victimCritical: false,
    planLabel: 'Plano Principal (até 20 min · Ângulo Zero)',
    techniqueLabel: 'Terceira Porta + Rebatimento/Elevação de Painel',
    brief: 'Veículo sobre rodas com deformação frontal, vazamento de combustível/espuma LGE e vítima estável com encarceramento mecânico de membros inferiores.',
    partsInfo: {
      front: 'Frente deformada com risco de ignição/vazamento LGE: exija 360°, linha de combate/espuma e gerenciamento de riscos antes de cortes próximos.',
      cabin: 'Habitáculo sobre rodas com vítima estável (Plano Principal até 20 min, ângulo zero): priorize acesso pelo lado oposto e proteção da vítima.',
      side: 'Laterais e colunas: avalie remoção/abertura lateral (Terceira Porta) e alívio/rebatimento ou elevação de painel para liberar membros.',
      zones: 'Zona Quente (5 m), Zona Morna (10 m) e Palco de Materiais/FEAs organizam o fluxo sem interferência de curiosos.'
    },
    idealSequence: [
      { id: 'sizeup_360', label: '1ª Fase — Reconhecimento 360° e leitura de riscos' },
      { id: 'zones_cones_line', label: '1ª Fase — Cones, Zonas (5m/10m) e Linha de Combate / LGE' },
      { id: 'stabilize_primary', label: '2ª Fase — Estabilização primária (calços base)' },
      { id: 'stabilize_secondary', label: '2ª Fase — Estabilização secundária (calços de carga/apoio)' },
      { id: 'access_far_side', label: '3ª Fase — Acesso inicial pelo ponto mais distante da vítima' },
      { id: 'tripartite_main_plan', label: '4ª Fase — Reunião Tripartite e Plano Principal (até 20 min)' },
      { id: 'peel_peek_dash', label: '5ª Fase — Peel & Peek, proteção e Rebatimento/Elevação de Painel' },
      { id: 'third_door_space', label: '5ª Fase — Terceira Porta / ampliação de espaço' },
      { id: 'handoff_and_extract', label: '6ª Fase — Passagem ao Socorrista 1 e extração em tábua longa' }
    ],
    actionsByZone: {
      phase1: [
        {
          id: 'sizeup_360',
          title: 'Executar Reconhecimento 360° (Interno/Externo)',
          desc: 'Avalia postura, vazamentos, energia, acessos e condição inicial da vítima.',
          role: 'Chefe de Socorro',
          duration: 6,
          pillar: 'safety',
          points: 110,
          setsFlag: 'sizeupDone'
        },
        {
          id: 'zones_cones_line',
          title: 'Isolar Zonas (5m/10m), Cones e Linha de Combate/LGE',
          desc: 'Estabelece perímetros quente/morna, palco FEAs e proteção contra incêndio/vazamento.',
          role: 'Condutor ABTR',
          duration: 7,
          pillar: 'safety',
          requiresFlag: 'sizeupDone',
          setsFlag: 'zonesSecured'
        }
      ],
      phase2: [
        {
          id: 'stabilize_primary',
          title: 'Estabilização Primária (Calços de Contenção)',
          desc: 'Elimina oscilação/deslocamento bruto do veículo sobre rodas.',
          role: 'Resgatista 1',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'zonesSecured',
          setsFlag: 'stabPrimary'
        },
        {
          id: 'stabilize_secondary',
          title: 'Estabilização Secundária (Calços Estruturais)',
          desc: 'Consolida pontos de apoio sob chassi/longarinas contra forças hidráulicas.',
          role: 'Resgatista 2',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'stabPrimary',
          setsFlag: 'stabSecondary'
        }
      ],
      phase3: [
        {
          id: 'access_far_side',
          title: 'Abertura de Acesso — Ponto Mais Distante da Vítima',
          desc: 'Gerencia vidros e cria acesso inicial seguro longe da vítima.',
          role: 'Resgatista 1',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'stabSecondary',
          setsFlag: 'accessOpened'
        }
      ],
      phase4: [
        {
          id: 'tripartite_main_plan',
          title: 'Reunião Tripartite · Adotar Plano Principal (20 min)',
          desc: 'Alinha ABTR, AA e vítima estável em ângulo zero para extração planejada.',
          role: 'Chefe de Socorro',
          duration: 5,
          pillar: 'aph',
          requiresFlag: 'accessOpened',
          setsFlag: 'victimPlanSet'
        }
      ],
      phase5: [
        {
          id: 'peel_peek_dash',
          title: 'Peel & Peek + Rebatimento/Elevação de Painel',
          desc: 'Expõe airbags/pré-tensionadores, protege vítima e alivia/eleva painel.',
          role: 'Resgatista 1',
          duration: 8,
          pillar: 'tech',
          requiresFlag: 'victimPlanSet',
          setsFlag: 'dashCleared'
        },
        {
          id: 'third_door_space',
          title: 'Executar Terceira Porta (Ampliação Lateral)',
          desc: 'Amplia abertura lateral com comando PARAR ativo durante cortes.',
          role: 'Resgatista 2',
          duration: 7,
          pillar: 'tech',
          requiresFlag: 'dashCleared',
          setsFlag: 'spaceCreated'
        }
      ],
      phase6: [
        {
          id: 'handoff_and_extract',
          title: 'Passagem ao Socorrista 1 e Extração em Tábua Longa',
          desc: 'Retira luvas de salvamento conforme protocolo e extrai no Período de Ouro (1h).',
          role: 'Resgatista 2',
          duration: 6,
          pillar: 'aph',
          requiresFlag: 'spaceCreated',
          setsFlag: 'extracted',
          completesScenario: true
        }
      ]
    }
  },
  {
    id: 'tombamento_90',
    title: '2. Tombamento Lateral 90° — Vítima Crítica',
    shortTag: 'TOMBADO 90° · PLANO ÚNICO',
    posture: 'tombado_90',
    postureLabel: 'Tombado 90° · Apoio Lateral',
    hasFuelLeak: false,
    hasHighVoltage: false,
    victimCritical: true,
    planLabel: 'Plano Único (Vítima Crítica / Urgência)',
    techniqueLabel: 'Estabilizador de Tração + Cintas/Catracas + Rebatimento Lateral de Teto',
    brief: 'Veículo tombado lateralmente em 90° com vítima crítica. Exige estabilização lateral firme, Plano Único e Rebatimento Lateral de Teto.',
    partsInfo: {
      front: 'Área frontal e eixo: verifique riscos residuais e estabilidade longitudinal antes de aplicar cargas.',
      cabin: 'Habitáculo tombado 90° com vítima crítica: Plano Único prioriza agilidade segura e proteção contínua durante toda a manobra.',
      side: 'Lateral apoiada no solo e teto elevado: utilize estabilizador de tração + cintas/catracas e prepare Rebatimento Lateral de Teto.',
      zones: 'Perímetro 5m/10m e palco FEAs mantêm o entorno livre de vibrações e tráfego.'
    },
    idealSequence: [
      { id: 'sizeup_360', label: '1ª Fase — Reconhecimento 360° em tombamento 90°' },
      { id: 'zones_cones_line', label: '1ª Fase — Cones, Zonas (5m/10m) e Palco FEAs' },
      { id: 'stabilize_primary', label: '2ª Fase — Estabilizador de tração + Cintas/Catracas' },
      { id: 'stabilize_secondary', label: '2ª Fase — Estabilização secundária nos pontos de apoio' },
      { id: 'access_far_side', label: '3ª Fase — Acesso inicial controlado longe da vítima' },
      { id: 'tripartite_unique_plan', label: '4ª Fase — Reunião Tripartite e Plano Único (Vítima Crítica)' },
      { id: 'roof_lateral_fold', label: '5ª Fase — Peel & Peek e Rebatimento Lateral de Teto' },
      { id: 'handoff_and_extract', label: '6ª Fase — Passagem ao Socorrista 1 e extração em tábua longa' }
    ],
    actionsByZone: {
      phase1: [
        {
          id: 'sizeup_360',
          title: 'Executar Reconhecimento 360° (Tombamento 90°)',
          desc: 'Identifica inclinação de 90°, pontos de apoio e gravidade crítica da vítima.',
          role: 'Chefe de Socorro',
          duration: 6,
          pillar: 'safety',
          setsFlag: 'sizeupDone'
        },
        {
          id: 'zones_cones_line',
          title: 'Isolar Zonas (5m/10m), Cones e Palco FEAs',
          desc: 'Delimita áreas operacionais e evita trepidação próxima ao veículo inclinado.',
          role: 'Condutor ABTR',
          duration: 6,
          pillar: 'safety',
          requiresFlag: 'sizeupDone',
          setsFlag: 'zonesSecured'
        }
      ],
      phase2: [
        {
          id: 'stabilize_primary',
          title: 'Estabilizador de Tração + Cintas/Catracas',
          desc: 'Trava contra tombamento adicional e alivia tensão lateral.',
          role: 'Resgatista 1',
          duration: 7,
          pillar: 'tech',
          requiresFlag: 'zonesSecured',
          setsFlag: 'stabPrimary'
        },
        {
          id: 'stabilize_secondary',
          title: 'Estabilização Secundária (Calços e Escoras)',
          desc: 'Reforça pontos críticos da estrutura antes de cortes no teto.',
          role: 'Resgatista 2',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'stabPrimary',
          setsFlag: 'stabSecondary'
        }
      ],
      phase3: [
        {
          id: 'access_far_side',
          title: 'Abertura de Acesso — Ponto Mais Distante da Vítima',
          desc: 'Cria abertura inicial segura evitando queda de estilhaços na vítima.',
          role: 'Resgatista 1',
          duration: 5,
          pillar: 'tech',
          requiresFlag: 'stabSecondary',
          setsFlag: 'accessOpened'
        }
      ],
      phase4: [
        {
          id: 'tripartite_unique_plan',
          title: 'Reunião Tripartite · Adotar Plano Único (Crítica)',
          desc: 'Coordena execução rápida e segura com AA para vítima crítica.',
          role: 'Chefe de Socorro',
          duration: 4,
          pillar: 'aph',
          requiresFlag: 'accessOpened',
          setsFlag: 'victimPlanSet'
        }
      ],
      phase5: [
        {
          id: 'roof_lateral_fold',
          title: 'Peel & Peek + Rebatimento Lateral de Teto',
          desc: 'Verifica colunas/airbags e rebate lateralmente o teto para saída ampla.',
          role: 'Resgatista 1',
          duration: 7,
          pillar: 'tech',
          requiresFlag: 'victimPlanSet',
          setsFlag: 'spaceCreated'
        }
      ],
      phase6: [
        {
          id: 'handoff_and_extract',
          title: 'Passagem ao Socorrista 1 e Extração em Tábua Longa',
          desc: 'Conduz vítima crítica em tábua longa dentro do Período de Ouro (1h).',
          role: 'Resgatista 2',
          duration: 5,
          pillar: 'aph',
          requiresFlag: 'spaceCreated',
          setsFlag: 'extracted',
          completesScenario: true
        }
      ]
    }
  },
  {
    id: 'capotado_180',
    title: '3. Veículo Capotado 180° — Técnica "Ostra"',
    shortTag: 'CAPOTADO 180° · OSTRA',
    posture: 'capotado_180',
    postureLabel: 'Capotado 180° · Invertido',
    hasFuelLeak: false,
    hasHighVoltage: false,
    victimCritical: false,
    planLabel: 'Plano Principal / Emergencial (Ângulo Zero)',
    techniqueLabel: 'Calços Escalonados nos Vãos + Técnica "Ostra"',
    brief: 'Veículo capotado 180° com teto voltado para o solo. Use calços escalonados nos vãos para evitar efeito gangorra e aplique a Técnica "Ostra".',
    partsInfo: {
      front: 'Parte frontal invertida: observe deformação do teto/colunas e pontos de apoio no solo.',
      cabin: 'Habitáculo invertido: proteja a vítima contra quedas/fragmentos e avalie espaço vertical.',
      side: 'Vãos laterais e calços escalonados: evite efeito gangorra calçando de forma escalonada antes da Técnica "Ostra".',
      zones: 'Zonas 5m/10m e palco de ferramentas garantem operação limpa ao redor do veículo invertido.'
    },
    idealSequence: [
      { id: 'sizeup_360', label: '1ª Fase — Reconhecimento 360° em veículo capotado 180°' },
      { id: 'zones_cones_line', label: '1ª Fase — Cones, Zonas (5m/10m) e Palco FEAs' },
      { id: 'stabilize_primary', label: '2ª Fase — Calços escalonados nos vãos (sem efeito gangorra)' },
      { id: 'stabilize_secondary', label: '2ª Fase — Estabilização secundária de contenção' },
      { id: 'access_far_side', label: '3ª Fase — Acesso inicial seguro pelo ponto mais distante' },
      { id: 'tripartite_oyster_plan', label: '4ª Fase — Reunião Tripartite e definição do plano' },
      { id: 'oyster_technique', label: '5ª Fase — Peel & Peek e execução da Técnica "Ostra"' },
      { id: 'handoff_and_extract', label: '6ª Fase — Passagem ao Socorrista 1 e extração em tábua longa' }
    ],
    actionsByZone: {
      phase1: [
        {
          id: 'sizeup_360',
          title: 'Executar Reconhecimento 360° (Capotado 180°)',
          desc: 'Inspeciona inversão de 180°, vãos no solo, fluidos e condição da vítima.',
          role: 'Chefe de Socorro',
          duration: 6,
          pillar: 'safety',
          setsFlag: 'sizeupDone'
        },
        {
          id: 'zones_cones_line',
          title: 'Isolar Zonas (5m/10m), Cones e Palco FEAs',
          desc: 'Organiza perímetros e equipamentos para acesso invertido.',
          role: 'Condutor ABTR',
          duration: 6,
          pillar: 'safety',
          requiresFlag: 'sizeupDone',
          setsFlag: 'zonesSecured'
        }
      ],
      phase2: [
        {
          id: 'stabilize_primary',
          title: 'Calços Escalonados nos Vãos (Evitar Efeito Gangorra)',
          desc: 'Apoia vãos com calços escalonados para impedir basculamento/efeito gangorra.',
          role: 'Resgatista 1',
          duration: 7,
          pillar: 'tech',
          requiresFlag: 'zonesSecured',
          setsFlag: 'stabPrimary'
        },
        {
          id: 'stabilize_secondary',
          title: 'Estabilização Secundária de Contenção',
          desc: 'Consolida pontos de estabilidade antes de abrir espaço na estrutura.',
          role: 'Resgatista 2',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'stabPrimary',
          setsFlag: 'stabSecondary'
        }
      ],
      phase3: [
        {
          id: 'access_far_side',
          title: 'Abertura de Acesso — Ponto Mais Distante da Vítima',
          desc: 'Garante contato inicial seguro com a vítima no habitáculo invertido.',
          role: 'Resgatista 1',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'stabSecondary',
          setsFlag: 'accessOpened'
        }
      ],
      phase4: [
        {
          id: 'tripartite_oyster_plan',
          title: 'Reunião Tripartite · Definir Plano de Extração',
          desc: 'Alinha conduta clínica e mecânica com a equipe AA.',
          role: 'Chefe de Socorro',
          duration: 5,
          pillar: 'aph',
          requiresFlag: 'accessOpened',
          setsFlag: 'victimPlanSet'
        }
      ],
      phase5: [
        {
          id: 'oyster_technique',
          title: 'Peel & Peek + Executar Técnica "Ostra"',
          desc: 'Verifica elementos internos e abre acesso controlado pela Técnica "Ostra".',
          role: 'Resgatista 1',
          duration: 8,
          pillar: 'tech',
          requiresFlag: 'victimPlanSet',
          setsFlag: 'spaceCreated'
        }
      ],
      phase6: [
        {
          id: 'handoff_and_extract',
          title: 'Passagem ao Socorrista 1 e Extração em Tábua Longa',
          desc: 'Transfere comando ao Socorrista 1 e retira em tábua longa dentro de 1h.',
          role: 'Resgatista 2',
          duration: 6,
          pillar: 'aph',
          requiresFlag: 'spaceCreated',
          setsFlag: 'extracted',
          completesScenario: true
        }
      ]
    }
  },
  {
    id: 'hibrido_400v',
    title: '4. Colisão Lateral — Híbrido 400V / Grande Porta',
    shortTag: 'HÍBRIDO 400V · GRANDE PORTA',
    posture: 'hibrido_400v',
    postureLabel: 'Híbrido 400V · Impacto Lateral',
    hasFuelLeak: false,
    hasHighVoltage: true,
    victimCritical: false,
    planLabel: 'Plano Principal / Emergencial (Segurança HV)',
    techniqueLabel: 'Chave > 5m + Desenergização 400V + Peel & Peek + Grande Porta',
    brief: 'Colisão lateral em veículo híbrido 400V. Exige controle de alta tensão, chave presencial a mais de 5m, Peel & Peek em cortina e Remoção Total Lateral (Grande Porta).',
    partsInfo: {
      front: 'Sistema HV/400V e chave presencial: mantenha chave afastada (> 5m) e execute desenergização/segurança antes de intervir.',
      cabin: 'Habitáculo lateral afetado: proteja contra airbags de cortina e projeções antes da remoção lateral.',
      side: 'Lateral de intervenção: aplique Peel & Peek para identificar airbags de cortina e execute Grande Porta.',
      zones: 'Zonas 5m/10m e isolamento elétrico previnem arco ou energização acidental.'
    },
    idealSequence: [
      { id: 'sizeup_360', label: '1ª Fase — Reconhecimento 360° e identificação 400V' },
      { id: 'zones_cones_line', label: '1ª Fase — Zonas (5m/10m), Cones e Chave Presencial > 5m' },
      { id: 'stabilize_primary', label: '2ª Fase — Estabilização primária e desenergização 400V' },
      { id: 'stabilize_secondary', label: '2ª Fase — Estabilização secundária estrutural' },
      { id: 'access_far_side', label: '3ª Fase — Acesso inicial pelo ponto mais distante da vítima' },
      { id: 'tripartite_hv_plan', label: '4ª Fase — Reunião Tripartite e definição do plano' },
      { id: 'large_door_peel_peek', label: '5ª Fase — Peel & Peek (airbag cortina) + Grande Porta' },
      { id: 'handoff_and_extract', label: '6ª Fase — Passagem ao Socorrista 1 e extração em tábua longa' }
    ],
    actionsByZone: {
      phase1: [
        {
          id: 'sizeup_360',
          title: 'Executar Reconhecimento 360° (Identificar 400V)',
          desc: 'Reconhece propulsão híbrida 400V, danos laterais e condições da vítima.',
          role: 'Chefe de Socorro',
          duration: 6,
          pillar: 'safety',
          setsFlag: 'sizeupDone'
        },
        {
          id: 'zones_cones_line',
          title: 'Isolar Zonas (5m/10m), Cones e Chave > 5m',
          desc: 'Delimita zonas e afasta chave presencial a mais de 5 metros do veículo.',
          role: 'Condutor ABTR',
          duration: 7,
          pillar: 'safety',
          requiresFlag: 'sizeupDone',
          setsFlag: 'zonesSecured'
        }
      ],
      phase2: [
        {
          id: 'stabilize_primary',
          title: 'Estabilização Primária + Desenergização 400V',
          desc: 'Estabiliza o veículo e executa procedimento seguro de desenergização 400V.',
          role: 'Resgatista 1',
          duration: 7,
          pillar: 'tech',
          requiresFlag: 'zonesSecured',
          setsFlag: 'stabPrimary'
        },
        {
          id: 'stabilize_secondary',
          title: 'Estabilização Secundária Estrutural',
          desc: 'Garante apoio firme nas áreas de carga para cortes laterais.',
          role: 'Resgatista 2',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'stabPrimary',
          setsFlag: 'stabSecondary'
        }
      ],
      phase3: [
        {
          id: 'access_far_side',
          title: 'Abertura de Acesso — Ponto Mais Distante da Vítima',
          desc: 'Realiza abertura inicial segura pelo lado oposto ao impacto principal.',
          role: 'Resgatista 1',
          duration: 6,
          pillar: 'tech',
          requiresFlag: 'stabSecondary',
          setsFlag: 'accessOpened'
        }
      ],
      phase4: [
        {
          id: 'tripartite_hv_plan',
          title: 'Reunião Tripartite · Definir Plano de Extração',
          desc: 'Alinha conduta com Socorrista 1 / AA para retirada segura.',
          role: 'Chefe de Socorro',
          duration: 5,
          pillar: 'aph',
          requiresFlag: 'accessOpened',
          setsFlag: 'victimPlanSet'
        }
      ],
      phase5: [
        {
          id: 'large_door_peel_peek',
          title: 'Peel & Peek (Airbag Cortina) + Grande Porta',
          desc: 'Inspeciona airbag de cortina antes do corte e executa Remoção Total Lateral.',
          role: 'Resgatista 1',
          duration: 8,
          pillar: 'tech',
          requiresFlag: 'victimPlanSet',
          setsFlag: 'spaceCreated'
        }
      ],
      phase6: [
        {
          id: 'handoff_and_extract',
          title: 'Passagem ao Socorrista 1 e Extração em Tábua Longa',
          desc: 'Passa comando ao Socorrista 1 e extrai em tábua longa dentro de 1h.',
          role: 'Resgatista 2',
          duration: 6,
          pillar: 'aph',
          requiresFlag: 'spaceCreated',
          setsFlag: 'extracted',
          completesScenario: true
        }
      ]
    }
  }
];
