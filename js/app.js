(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const state = {
    selectedScenarioId: SCENARIOS[0].id,
    activePhaseTab: 'phase1',
    viewMode: 'full',
    inspectionTopic: null,
    quizLevel: 'Todas',
    quizAnswers: {}
  };

  let engine = new SimulationEngine(SCENARIOS[0]);
  let lastFrameTime = performance.now();
  let lastUiSync = 0;

  // Telas e cena SVG
  const screens = {
    menu: document.getElementById('screen-menu'),
    sim: document.getElementById('screen-sim'),
    debrief: document.getElementById('screen-debrief'),
    quiz: document.getElementById('screen-quiz')
  };

  const sceneStage = document.getElementById('scene-stage');
  const layers = {
    zones: document.getElementById('zones-layer'),
    effects: document.getElementById('effects-layer'),
    vehicle: document.getElementById('vehicle-layer'),
    modifications: document.getElementById('modifications-layer'),
    hazards: document.getElementById('hazards-layer'),
    hotspots: document.getElementById('hotspots-layer')
  };

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove('active'));
    if (screens[name]) {
      screens[name].classList.add('active');
    }
    if (name === 'sim') {
      renderAllSim();
    } else if (name === 'quiz') {
      renderQuiz();
    }
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function startScenario(scenarioId) {
    const sc = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];
    state.selectedScenarioId = sc.id;
    state.activePhaseTab = 'phase1';
    state.inspectionTopic = null;
    engine = new SimulationEngine(sc);
    document.getElementById('inspection-card').hidden = true;
    showScreen('sim');
    renderAllSim();
    SoundFX.click();
  }

  // Lista de cenários (Menu e Modal)
  function renderScenarioList(container, onSelect) {
    container.innerHTML = '';
    SCENARIOS.forEach((sc) => {
      const card = document.createElement('div');
      card.className = `scenario-item ${sc.id === state.selectedScenarioId ? 'selected' : ''}`;
      card.innerHTML = `
        <div class="scenario-item-top">
          <strong>${sc.title}</strong>
          <span class="badge badge-blue">${sc.shortTag}</span>
        </div>
        <p>${sc.brief}</p>
      `;
      card.addEventListener('click', () => {
        state.selectedScenarioId = sc.id;
        renderScenarioList(container, onSelect);
        SoundFX.click();
        if (onSelect) onSelect(sc);
      });
      container.appendChild(card);
    });
  }

  // Inspeção rápida ao tocar/clicar no veículo ou zonas
  function openInspection(topicKey) {
    const sc = engine.scenario;
    const card = document.getElementById('inspection-card');
    const titleEl = document.getElementById('inspection-title');
    const descEl = document.getElementById('inspection-desc');

    const map = {
      front: {
        title: sc.hasHighVoltage ? 'Frente / Sistema Híbrido 400V' : 'Frente / Área de Impacto',
        text: sc.partsInfo.front
      },
      cabin: {
        title: `Habitáculo e Vítima (${sc.victimCritical ? 'Crítica' : 'Estável / Monitorada'})`,
        text: sc.partsInfo.cabin
      },
      side: {
        title: 'Laterais, Portas, Colunas e Teto',
        text: sc.partsInfo.side
      },
      zones: {
        title: 'Zonas Operacionais (5m / 10m) e Cena',
        text: sc.partsInfo.zones
      }
    };

    const info = map[topicKey] || map.cabin;
    state.inspectionTopic = topicKey;
    titleEl.textContent = info.title;
    descEl.textContent = info.text;
    card.hidden = false;
    SoundFX.click();
  }

  // Camada 1: Zonas, Cones, Palco FEAs e Linha de Combate / Chave HV
  function renderZones() {
    layers.zones.innerHTML = '';
    const showZones =
      state.viewMode !== 'structure' &&
      (engine.flags.zonesSecured || state.viewMode === 'hazards');
    if (!showZones) return;

    el('ellipse', {
      cx: 450,
      cy: 252,
      rx: 270,
      ry: 158,
      fill: '#fef08a',
      'fill-opacity': '0.16',
      stroke: '#eab308',
      'stroke-width': '2',
      'stroke-dasharray': '10 6'
    }, layers.zones);

    el('ellipse', {
      cx: 450,
      cy: 252,
      rx: 195,
      ry: 118,
      fill: '#fed7aa',
      'fill-opacity': '0.22',
      stroke: '#ea580c',
      'stroke-width': '2.5'
    }, layers.zones);

    const tMorna = el('text', {
      x: 205,
      y: 112,
      fill: '#fef08a',
      'font-size': '11',
      'font-weight': '700'
    }, layers.zones);
    tMorna.textContent = 'ZONA MORNA (10m)';

    const tQuente = el('text', {
      x: 268,
      y: 152,
      fill: '#fdba74',
      'font-size': '11',
      'font-weight': '700'
    }, layers.zones);
    tQuente.textContent = 'ZONA QUENTE (5m)';

    el('rect', {
      x: 685,
      y: 56,
      width: 175,
      height: 54,
      rx: 8,
      fill: '#ffffff',
      'fill-opacity': '0.92',
      stroke: '#0284c7',
      'stroke-width': '2'
    }, layers.zones);

    const tFea = el('text', {
      x: 696,
      y: 78,
      fill: '#0369a1',
      'font-size': '11',
      'font-weight': '700'
    }, layers.zones);
    tFea.textContent = 'PALCO FEAs / FERRAMENTAS';

    const tFea2 = el('text', {
      x: 696,
      y: 96,
      fill: '#334155',
      'font-size': '10',
      'font-weight': '600'
    }, layers.zones);
    tFea2.textContent = 'ABTR · Área Organizada';

    const coneCoords = [
      [180, 145], [275, 86], [625, 86], [720, 145],
      [720, 358], [625, 416], [275, 416], [180, 358]
    ];
    coneCoords.forEach(([cx, cy]) => {
      el('polygon', {
        points: `${cx},${cy - 9} ${cx - 7},${cy + 6} ${cx + 7},${cy + 6}`,
        fill: '#ea580c',
        stroke: '#ffffff',
        'stroke-width': '1.5'
      }, layers.zones);
    });

    if (engine.scenario.hasFuelLeak) {
      el('line', {
        x1: 110,
        y1: 375,
        x2: 285,
        y2: 295,
        stroke: '#dc2626',
        'stroke-width': '5',
        'stroke-linecap': 'round'
      }, layers.zones);

      const tLine = el('text', {
        x: 92,
        y: 396,
        fill: '#ffffff',
        'font-size': '11',
        'font-weight': '700'
      }, layers.zones);
      tLine.textContent = 'LINHA DE COMBATE / LGE';
    }

    if (engine.scenario.hasHighVoltage) {
      el('circle', {
        cx: 135,
        cy: 110,
        r: 12,
        fill: '#fef08a',
        stroke: '#ca8a04',
        'stroke-width': '2'
      }, layers.zones);

      const tKey = el('text', {
        x: 78,
        y: 136,
        fill: '#fef08a',
        'font-size': '11',
        'font-weight': '700'
      }, layers.zones);
      tKey.textContent = 'CHAVE PRESENCIAL > 5m';
    }
  }

  // Camada 2: Efeitos no Solo (Vazamento / Cobertura LGE)
  function renderEffects() {
    layers.effects.innerHTML = '';
    if (!engine.scenario.hasFuelLeak) return;

    const mitigated = engine.flags.zonesSecured;
    el('ellipse', {
      cx: 625,
      cy: 250,
      rx: 56,
      ry: 34,
      fill: mitigated ? '#f8fafc' : '#dc2626',
      'fill-opacity': mitigated ? '0.65' : '0.35',
      stroke: mitigated ? '#cbd5e1' : '#dc2626',
      'stroke-width': '2',
      'stroke-dasharray': mitigated ? '4 4' : 'none'
    }, layers.effects);

    const lbl = el('text', {
      x: 582,
      y: 254,
      fill: mitigated ? '#0f172a' : '#fee2e2',
      'font-size': '10',
      'font-weight': '700'
    }, layers.effects);
    lbl.textContent = mitigated ? 'COBERTURA LGE' : 'VAZAMENTO COMBUSTÍVEL';
  }

  // Camada 3: Anatomia Completa e Postura Real do Veículo
  function renderVehicle() {
    layers.vehicle.innerHTML = '';
    const sc = engine.scenario;
    const posture = sc.posture;

    const g = el('g', {
      transform: 'translate(450, 250)',
      filter: 'url(#soft-shadow)'
    }, layers.vehicle);

    const carBody = posture === 'tombado_90'
      ? el('g', { transform: 'rotate(90)' }, g)
      : posture === 'capotado_180'
        ? el('g', { transform: 'scale(1, -1)' }, g)
        : el('g', {}, g);

    // 4 Rodas
    const wheelPositions = [
      [-118, -74], [118, -74],
      [-118, 74], [118, 74]
    ];
    wheelPositions.forEach(([wx, wy], idx) => {
      const frontDeformed = sc.id === 'frontal_rodas' && idx >= 2;
      el('rect', {
        x: wx - 24,
        y: wy - 10,
        width: 48,
        height: 20,
        rx: 5,
        fill: '#1e293b',
        stroke: '#0f172a',
        'stroke-width': '2',
        transform: frontDeformed ? `rotate(${idx === 2 ? -10 : 10} ${wx} ${wy})` : ''
      }, carBody);
    });

    // Carroceria principal
    const noseOffsetX = sc.id === 'frontal_rodas' ? -14 : 0;
    el('path', {
      d: `M -165,-62 Q -172,-62 -172,-50 L -172,50 Q -172,62 -165,62 L ${156 + noseOffsetX},62 Q ${176 + noseOffsetX},56 ${180 + noseOffsetX},34 L ${180 + noseOffsetX},-34 Q ${176 + noseOffsetX},-56 ${156 + noseOffsetX},-62 Z`,
      fill: 'url(#body-paint)',
      stroke: '#334155',
      'stroke-width': '3'
    }, carBody);

    // Deformação frontal
    if (sc.id === 'frontal_rodas') {
      el('path', {
        d: 'M 142,-58 L 166,-36 L 154,-12 L 168,14 L 154,38 L 142,58',
        fill: 'none',
        stroke: '#dc2626',
        'stroke-width': '2.5',
        'stroke-dasharray': '5 3'
      }, carBody);
    }

    // Identificação Híbrido 400V
    if (sc.hasHighVoltage) {
      el('rect', {
        x: -150,
        y: -58,
        width: 310,
        height: 8,
        rx: 3,
        fill: '#ea580c'
      }, carBody);
      el('rect', {
        x: -150,
        y: 50,
        width: 310,
        height: 8,
        rx: 3,
        fill: '#ea580c'
      }, carBody);
    }

    // Vidros dianteiro e traseiro
    el('polygon', {
      points: '48,-48 92,-38 92,38 48,48',
      fill: 'url(#glass-grad)',
      stroke: '#475569',
      'stroke-width': '2'
    }, carBody);

    el('polygon', {
      points: '-118,-44 -82,-38 -82,38 -118,44',
      fill: 'url(#glass-grad)',
      stroke: '#475569',
      'stroke-width': '2'
    }, carBody);

    // Vidros laterais (reagem à 3ª Fase - Abertura de Acesso)
    const glassBroken = engine.flags.accessOpened;
    el('rect', {
      x: -76,
      y: -54,
      width: 118,
      height: 12,
      rx: 3,
      fill: glassBroken ? '#e2e8f0' : 'url(#glass-grad)',
      stroke: '#475569',
      'stroke-width': '1.5'
    }, carBody);

    el('rect', {
      x: -76,
      y: 42,
      width: 118,
      height: 12,
      rx: 3,
      fill: glassBroken ? '#e2e8f0' : 'url(#glass-grad)',
      stroke: '#475569',
      'stroke-width': '1.5'
    }, carBody);

    // Teto e Coluna B (reagem à 5ª Fase - Criação de Espaço)
    const roofOpened = engine.flags.spaceCreated && (
      sc.id === 'tombamento_90' ||
      sc.id === 'capotado_180' ||
      sc.id === 'hibrido_400v'
    );

    if (!roofOpened) {
      el('rect', {
        x: -82,
        y: -38,
        width: 174,
        height: 76,
        rx: 8,
        fill: '#f1f5f9',
        stroke: '#334155',
        'stroke-width': '2.5'
      }, carBody);

      el('line', {
        x1: -14,
        y1: -56,
        x2: -14,
        y2: 56,
        stroke: '#1e293b',
        'stroke-width': '5'
      }, carBody);
    } else {
      el('rect', {
        x: -82,
        y: -38,
        width: 174,
        height: 76,
        rx: 8,
        fill: '#ecfdf5',
        stroke: '#16a34a',
        'stroke-width': '2',
        'stroke-dasharray': '7 4'
      }, carBody);
    }

    // Vítima no habitáculo
    const victimColor = engine.flags.extracted
      ? '#16a34a'
      : sc.victimCritical
        ? '#dc2626'
        : '#0284c7';

    el('circle', {
      cx: 16,
      cy: 0,
      r: 12,
      fill: victimColor,
      stroke: '#ffffff',
      'stroke-width': '2.5'
    }, carBody);

    const vLabel = el('text', {
      x: 16,
      y: 4,
      'text-anchor': 'middle',
      fill: '#ffffff',
      'font-size': '10',
      'font-weight': '700'
    }, carBody);
    vLabel.textContent = engine.flags.extracted ? 'OK' : 'V';

    // Etiqueta de postura no canto superior esquerdo da cena
    el('rect', {
      x: 16,
      y: 54,
      width: 245,
      height: 26,
      rx: 6,
      fill: '#ffffff',
      'fill-opacity': '0.92',
      stroke: '#94a3b8',
      'stroke-width': '1.5'
    }, layers.vehicle);

    const badgeTxt = el('text', {
      x: 26,
      y: 71,
      fill: '#0f172a',
      'font-size': '11',
      'font-weight': '700'
    }, layers.vehicle);
    badgeTxt.textContent = sc.postureLabel;
  }

  // Camada 4: Estabilização, Cortes / Espaço e Extração
  function renderModifications() {
    layers.modifications.innerHTML = '';

    if (engine.flags.stabPrimary) {
      const stabPoints = [
        [332, 166], [568, 166],
        [332, 334], [568, 334]
      ];
      stabPoints.forEach(([x, y]) => {
        el('rect', {
          x: x - 12,
          y: y - 7,
          width: 24,
          height: 14,
          rx: 3,
          fill: '#16a34a',
          stroke: '#ffffff',
          'stroke-width': '1.5'
        }, layers.modifications);
      });
    }

    if (engine.flags.stabSecondary) {
      el('rect', {
        x: 375,
        y: 178,
        width: 150,
        height: 6,
        rx: 2,
        fill: '#0284c7'
      }, layers.modifications);
      el('rect', {
        x: 375,
        y: 316,
        width: 150,
        height: 6,
        rx: 2,
        fill: '#0284c7'
      }, layers.modifications);
    }

    if (engine.flags.spaceCreated) {
      el('rect', {
        x: 364,
        y: 208,
        width: 176,
        height: 84,
        rx: 8,
        fill: 'none',
        stroke: '#16a34a',
        'stroke-width': '2.5',
        'stroke-dasharray': '6 4'
      }, layers.modifications);
    }

    if (engine.flags.extracted) {
      el('rect', {
        x: 425,
        y: 242,
        width: 96,
        height: 16,
        rx: 3,
        fill: '#0284c7',
        stroke: '#ffffff',
        'stroke-width': '1.5'
      }, layers.modifications);
    }
  }

  // Camada 5: Marcadores de Risco do 360° (surgem após sizeup_360 e somem ao mitigar)
  function renderHazards() {
    layers.hazards.innerHTML = '';
    if (!engine.flags.sizeupDone) return;
    if (state.viewMode === 'structure') return;

    const activeHazards = [];
    if (!engine.flags.zonesSecured) {
      activeHazards.push({ x: 255, y: 185, label: 'SEM ZONAS / CONES' });
    }
    if (engine.scenario.hasFuelLeak && !engine.flags.zonesSecured) {
      activeHazards.push({ x: 625, y: 215, label: 'VAZAMENTO / RISCO LGE' });
    }
    if (engine.scenario.hasHighVoltage && !engine.flags.stabPrimary) {
      activeHazards.push({ x: 585, y: 155, label: 'ALTA TENSÃO 400V' });
    }
    if (!engine.flags.stabPrimary || !engine.flags.stabSecondary) {
      activeHazards.push({ x: 310, y: 315, label: 'INSTÁVEL' });
    }
    if (!engine.flags.extracted) {
      activeHazards.push({ x: 466, y: 212, label: 'VÍTIMA RETIDA' });
    }

    activeHazards.forEach((hz) => {
      const hg = el('g', { class: 'hazard-pulse' }, layers.hazards);
      el('rect', {
        x: hz.x - 58,
        y: hz.y - 12,
        width: 116,
        height: 22,
        rx: 5,
        fill: '#dc2626',
        stroke: '#ffffff',
        'stroke-width': '1.5'
      }, hg);

      const txt = el('text', {
        x: hz.x,
        y: hz.y + 3,
        'text-anchor': 'middle',
        fill: '#ffffff',
        'font-size': '9.5',
        'font-weight': '700'
      }, hg);
      txt.textContent = hz.label;
    });
  }

  // Camada 6: Hotspots interativos
  function renderHotspots() {
    layers.hotspots.innerHTML = '';
    const zones = [
      { id: 'front', x: 585, y: 225, w: 60, h: 50 },
      { id: 'cabin', x: 425, y: 220, w: 70, h: 60 },
      { id: 'side', x: 365, y: 175, w: 170, h: 28 },
      { id: 'zones', x: 185, y: 120, w: 72, h: 28 }
    ];

    zones.forEach((z) => {
      const grp = el('g', { class: 'hotspot-hit' }, layers.hotspots);
      el('rect', {
        x: z.x,
        y: z.y,
        width: z.w,
        height: z.h,
        rx: 5,
        fill: '#ffffff',
        'fill-opacity': '0.02',
        stroke: '#0284c7',
        'stroke-width': '1.2',
        'stroke-dasharray': '4 3'
      }, grp);
      grp.addEventListener('click', () => openInspection(z.id));
    });
  }

  // Barra da Guarnição
  function renderCrew() {
    const bar = document.getElementById('crew-bar');
    bar.innerHTML = '';

    engine.crew.forEach((member) => {
      const card = document.createElement('div');
      card.className = 'crew-card';

      if (!member.task) {
        card.innerHTML = `
          <div class="crew-card-head">
            <span class="crew-role">${member.role}</span>
            <span class="crew-status free">Livre</span>
          </div>
          <div class="crew-task-label">Aguardando atribuição</div>
          <div class="progress-track"><div class="progress-fill" style="width:0%"></div></div>
        `;
      } else {
        const pct = Math.min(100, Math.round((member.task.progress / member.task.duration) * 100));
        card.innerHTML = `
          <div class="crew-card-head">
            <span class="crew-role">${member.role}</span>
            <span class="crew-status busy">Em ação</span>
          </div>
          <div class="crew-task-label" title="${member.task.title}">${member.task.title}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <button class="btn btn-chip btn-cancel-task" data-cancel-member="${member.id}">Cancelar</button>
        `;
      }

      bar.appendChild(card);
    });

    bar.querySelectorAll('[data-cancel-member]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cancel-member');
        engine.cancelMemberTask(id);
        SoundFX.click();
        renderAllSim();
      });
    });
  }

  // Abas das 6 Fases e Ações
  function renderPhaseTabsAndActions() {
    const phaseMeta = [
      { key: 'phase1', label: '1ª Riscos', flag: 'zonesSecured' },
      { key: 'phase2', label: '2ª Estab.', flag: 'stabSecondary' },
      { key: 'phase3', label: '3ª Acesso', flag: 'accessOpened' },
      { key: 'phase4', label: '4ª Vítima', flag: 'victimPlanSet' },
      { key: 'phase5', label: '5ª Espaço', flag: 'spaceCreated' },
      { key: 'phase6', label: '6ª Extração', flag: 'extracted' }
    ];

    const tabsEl = document.getElementById('phase-tabs');
    tabsEl.innerHTML = '';

    phaseMeta.forEach((p) => {
      const btn = document.createElement('button');
      const isDone = Boolean(engine.flags[p.flag]);
      btn.className = `phase-tab ${state.activePhaseTab === p.key ? 'active' : ''} ${isDone ? 'done-phase' : ''}`;
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        state.activePhaseTab = p.key;
        SoundFX.click();
        renderPhaseTabsAndActions();
      });
      tabsEl.appendChild(btn);
    });

    const banner = document.getElementById('phase-context-banner');
    const sc = engine.scenario;
    banner.innerHTML = `<strong>${sc.planLabel}</strong> · ${sc.techniqueLabel}`;

    const listEl = document.getElementById('actions-list');
    listEl.innerHTML = '';

    const actions = sc.actionsByZone[state.activePhaseTab] || [];
    actions.forEach((act) => {
      const isDone = engine.completedIds.has(act.id);
      const isRunning = engine.crew.some((m) => m.task && m.task.actionId === act.id);

      const card = document.createElement('div');
      card.className = `action-card ${isDone ? 'completed' : ''}`;
      card.innerHTML = `
        <div class="action-card-top">
          <strong>${act.title}</strong>
          <span class="action-meta">${act.duration}s</span>
        </div>
        <p class="action-desc">${act.desc}</p>
        <div class="action-card-footer">
          <span class="action-role-hint">Função: <strong>${act.role}</strong></span>
          <button class="btn btn-primary btn-chip" data-action-id="${act.id}" ${isDone || isRunning || engine.finished ? 'disabled' : ''}>
            ${isDone ? 'Concluída' : isRunning ? 'Executando...' : 'Acionar'}
          </button>
        </div>
      `;
      listEl.appendChild(card);
    });

    listEl.querySelectorAll('[data-action-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const actionId = btn.getAttribute('data-action-id');
        const res = engine.assignAction(actionId);
        if (res.type === 'ok') {
          SoundFX.ok();
        } else if (res.type === 'error') {
          SoundFX.alert();
          sceneStage.classList.remove('shake');
          void sceneStage.offsetWidth;
          sceneStage.classList.add('shake');
        } else {
          SoundFX.click();
        }
        renderAllSim();
      });
    });
  }

  function renderHudAndTicker() {
    document.getElementById('hud-scenario-title').textContent = engine.scenario.title;
    document.getElementById('hud-phase-pill').textContent = `${engine.getCurrentPhaseNumber()}ª Fase`;

    const streakPill = document.getElementById('hud-streak-pill');
    if (engine.streak >= 2) {
      streakPill.textContent = `Ritmo x${engine.streak}`;
      streakPill.classList.add('active-combo');
    } else {
      streakPill.textContent = 'Ritmo x1';
      streakPill.classList.remove('active-combo');
    }

    document.getElementById('hud-clock').textContent = formatClock(engine.elapsed);

    const hp = Math.round(engine.victimHealth);
    const hpEl = document.getElementById('hud-victim-hp');
    hpEl.textContent = `${hp}%`;
    hpEl.className = `mono ${hp >= 70 ? 'hp-high' : hp >= 40 ? 'hp-mid' : 'hp-low'}`;

    document.getElementById('hud-score').textContent = String(engine.getScore());
    document.getElementById('scenario-brief-text').textContent = engine.scenario.brief;
    document.getElementById('vehicle-state-readout').textContent =
      `Postura: ${engine.scenario.postureLabel} · Vitalidade: ${hp}%`;

    const lastLog = engine.logs[engine.logs.length - 1];
    document.getElementById('event-ticker').textContent = lastLog
      ? `[${formatClock(lastLog.time)}] ${lastLog.text}`
      : 'Pronto.';
  }

  function renderAllSim() {
    renderHudAndTicker();
    renderZones();
    renderEffects();
    renderVehicle();
    renderModifications();
    renderHazards();
    renderHotspots();
    renderCrew();
    renderPhaseTabsAndActions();
  }

  // Tela de Debrief e Gabarito Explicativo
  function openDebrief() {
    engine.finished = true;
    const report = engine.getReport();

    document.getElementById('debrief-title').textContent = report.scenario.title;
    document.getElementById('debrief-subtitle').textContent =
      `Tempo total: ${formatClock(report.elapsed)} · Vitalidade final da vítima: ${report.victimHealth}%`;
    document.getElementById('debrief-total-score').textContent = `${report.total} / 1000`;
    document.getElementById('debrief-grade-badge').textContent = report.grade;

    const pillarsEl = document.getElementById('debrief-pillars');
    const pillarLabels = [
      { key: 'safety', name: 'Segurança' },
      { key: 'tech', name: 'Técnica' },
      { key: 'aph', name: 'APH / Vítima' },
      { key: 'efficiency', name: 'Eficiência' }
    ];
    pillarsEl.innerHTML = pillarLabels.map((p) => `
      <div class="pillar-card">
        <span>${p.name}</span>
        <strong class="mono">${report.pillars[p.key]} / 250</strong>
      </div>
    `).join('');

    const gabaritoBox = document.getElementById('debrief-gabarito-box');
    if (report.total < 1000 && report.deductions.length > 0) {
      gabaritoBox.className = 'gabarito-box';
      gabaritoBox.innerHTML = `
        <h3>Gabarito Explicativo — Perdas de Pontuação e Conduta Doutrinária</h3>
        ${report.deductions.map((d) => `
          <div class="gabarito-item">
            <div class="gabarito-item-top">
              <strong>[${formatClock(d.time)}] ${d.title}</strong>
              <span class="penalty-tag">-${d.penalty} pts</span>
            </div>
            <p><strong>O que ocorreu:</strong> ${d.reason}</p>
            <p><strong>Conduta correta:</strong> ${d.correction}</p>
            <p class="muted"><strong>Referência:</strong> ${d.ref}</p>
          </div>
        `).join('')}
      `;
    } else {
      gabaritoBox.className = 'gabarito-box perfect-score';
      gabaritoBox.innerHTML = `
        <h3>Gabarito — Execução Completa (1000 / 1000 pts)</h3>
        <p>Todas as etapas críticas e pilares doutrinários foram atendidos sem penalidades.</p>
      `;
    }

    const idealBox = document.getElementById('debrief-ideal-box');
    idealBox.innerHTML = `
      <h3>Sequência Ideal do Cenário</h3>
      <ol class="ideal-list">
        ${report.scenario.idealSequence.map((step) => {
          const done = report.completedIds.includes(step.id);
          return `<li class="${done ? 'ideal-done' : 'ideal-missed'}">${step.label} ${done ? '✓' : '— Pendente'}</li>`;
        }).join('')}
      </ol>
    `;

    const timelineEl = document.getElementById('debrief-timeline');
    timelineEl.innerHTML = report.logs.map((entry) => `
      <div class="timeline-row"><strong class="mono">[${formatClock(entry.time)}]</strong> ${entry.text}</div>
    `).join('');

    showScreen('debrief');
  }

  // Banco de Questões
  function renderQuiz() {
    const levels = ['Todas', 'Básico', 'Intermediário', 'Avançado', 'Especialista'];
    const filtersEl = document.getElementById('quiz-level-filters');
    filtersEl.innerHTML = '';

    levels.forEach((lvl) => {
      const btn = document.createElement('button');
      btn.className = `btn btn-chip quiz-filter-btn ${state.quizLevel === lvl ? 'active' : ''}`;
      btn.textContent = lvl;
      btn.addEventListener('click', () => {
        state.quizLevel = lvl;
        SoundFX.click();
        renderQuiz();
      });
      filtersEl.appendChild(btn);
    });

    const filtered = state.quizLevel === 'Todas'
      ? QUESTIONS
      : QUESTIONS.filter((q) => q.level === state.quizLevel);

    const answeredCount = Object.keys(state.quizAnswers).length;
    const correctCount = Object.entries(state.quizAnswers).filter(([idx, opt]) => {
      const qObj = QUESTIONS[Number(idx)];
      return qObj && qObj.answer === opt;
    }).length;

    document.getElementById('quiz-score-badge').textContent = `Acertos: ${correctCount} / ${answeredCount} (Total: ${QUESTIONS.length})`;

    const container = document.getElementById('quiz-container');
    container.innerHTML = '';

    filtered.forEach((item) => {
      const realIndex = QUESTIONS.indexOf(item);
      const chosen = state.quizAnswers[realIndex];
      const hasAnswered = typeof chosen === 'number';

      const card = document.createElement('div');
      card.className = 'question-card';
      card.innerHTML = `
        <div class="question-meta">
          <span class="badge badge-blue">${item.level}</span>
          <span class="mono">Questão ${realIndex + 1} de ${QUESTIONS.length}</span>
        </div>
        <h3 class="question-title">${item.q}</h3>
        <div class="options-grid">
          ${item.options.map((optText, oIdx) => {
            let cls = 'option-btn';
            if (hasAnswered) {
              if (oIdx === item.answer) cls += ' correct';
              else if (oIdx === chosen) cls += ' wrong';
            }
            return `<button class="${cls}" data-q-idx="${realIndex}" data-opt-idx="${oIdx}" ${hasAnswered ? 'disabled' : ''}>${optText}</button>`;
          }).join('')}
        </div>
        ${hasAnswered ? `<div class="question-explain"><strong>Gabarito e Justificativa:</strong> ${item.explain}</div>` : ''}
      `;
      container.appendChild(card);
    });

    container.querySelectorAll('[data-q-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.getAttribute('data-q-idx'));
        const optIdx = Number(btn.getAttribute('data-opt-idx'));
        state.quizAnswers[qIdx] = optIdx;
        if (QUESTIONS[qIdx].answer === optIdx) SoundFX.ok();
        else SoundFX.alert();
        renderQuiz();
      });
    });
  }

  // Controles de Navegação e Simulação
  document.getElementById('btn-start-sim').addEventListener('click', () => {
    startScenario(state.selectedScenarioId);
  });

  document.getElementById('btn-open-quiz').addEventListener('click', () => {
    SoundFX.click();
    showScreen('quiz');
  });

  document.getElementById('btn-quiz-back-menu').addEventListener('click', () => {
    SoundFX.click();
    showScreen('menu');
  });

  document.getElementById('btn-speed').addEventListener('click', () => {
    engine.speed = engine.speed === 1 ? 2 : 1;
    document.getElementById('btn-speed').textContent = `${engine.speed}x`;
    SoundFX.click();
  });

  document.getElementById('btn-pause').addEventListener('click', () => {
    engine.paused = !engine.paused;
    document.getElementById('btn-pause').textContent = engine.paused ? 'Retomar' : 'Pausar';
    SoundFX.click();
  });

  document.getElementById('btn-sound').addEventListener('click', () => {
    const on = SoundFX.toggle();
    document.getElementById('btn-sound').textContent = `Som: ${on ? 'ON' : 'OFF'}`;
  });

  document.getElementById('btn-restart').addEventListener('click', () => {
    startScenario(engine.scenario.id);
  });

  document.getElementById('btn-finish-now').addEventListener('click', () => {
    SoundFX.click();
    openDebrief();
  });

  document.getElementById('btn-exit-menu').addEventListener('click', () => {
    SoundFX.click();
    showScreen('menu');
  });

  const modal = document.getElementById('modal-scenarios');
  document.getElementById('btn-switch-scenario').addEventListener('click', () => {
    SoundFX.click();
    renderScenarioList(document.getElementById('modal-scenarios-list'), (sc) => {
      modal.hidden = true;
      startScenario(sc.id);
    });
    modal.hidden = false;
  });

  document.getElementById('btn-close-modal').addEventListener('click', () => {
    SoundFX.click();
    modal.hidden = true;
  });

  document.getElementById('btn-close-inspection').addEventListener('click', () => {
    document.getElementById('inspection-card').hidden = true;
  });

  document.querySelectorAll('.view-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.viewMode = btn.getAttribute('data-view');
      SoundFX.click();
      renderAllSim();
    });
  });

  document.getElementById('btn-debrief-retry').addEventListener('click', () => {
    startScenario(engine.scenario.id);
  });

  document.getElementById('btn-debrief-scenarios').addEventListener('click', () => {
    SoundFX.click();
    showScreen('menu');
  });

  document.getElementById('btn-debrief-quiz').addEventListener('click', () => {
    SoundFX.click();
    showScreen('quiz');
  });

  document.getElementById('btn-debrief-menu').addEventListener('click', () => {
    SoundFX.click();
    showScreen('menu');
  });

  // Loop de atualização
  function loop(now) {
    const dt = Math.min(0.5, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    if (screens.sim.classList.contains('active')) {
      const wasFinished = engine.finished;
      engine.tick(dt);

      if (!wasFinished && engine.finished) {
        openDebrief();
      } else if (now - lastUiSync >= 100) {
        lastUiSync = now;
        renderAllSim();
      }
    }

    requestAnimationFrame(loop);
  }

  renderScenarioList(document.getElementById('menu-scenarios-list'));
  requestAnimationFrame(loop);
})();
