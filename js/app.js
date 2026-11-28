(() => {
  let engine = null;
  let selectedZone = 'scene';
  let lastFrame = performance.now();
  let quizList = [...QUESTIONS];
  let quizIndex = 0;
  let lastCrewSignature = '';
  let lastLogCount = 0;

  const screens = {
    menu: document.getElementById('screen-menu'),
    sim: document.getElementById('screen-sim'),
    debrief: document.getElementById('screen-debrief'),
    quiz: document.getElementById('screen-quiz')
  };

  function showScreen(name) {
    Object.values(screens).forEach(el => el.classList.remove('active'));
    screens[name].classList.add('active');
  }

  function showToast(msg) {
    const toast = document.getElementById('alert-toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.add('hidden'), 2800);
  }

  function renderMenu() {
    const list = document.getElementById('scenario-list');
    list.innerHTML = '';

    SCENARIOS.forEach(sc => {
      const card = document.createElement('div');
      card.className = 'scenario-card';
      card.innerHTML = `
        <div>
          <span class="badge">${sc.level}</span>
          <h3>${sc.title}</h3>
          <p>${sc.summary}</p>
        </div>
        <button type="button" class="btn btn-primary">Iniciar Ocorrência</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        SoundFX.click();
        startScenario(sc.id);
      });
      list.appendChild(card);
    });
  }

  function openScenarioModal() {
    const modal = document.getElementById('modal-scenarios');
    const list = document.getElementById('modal-scenario-list');
    list.innerHTML = '';

    SCENARIOS.forEach(sc => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'action-btn';
      btn.innerHTML = `<strong>${sc.title}</strong><small>${sc.level}</small>`;
      btn.addEventListener('click', () => {
        modal.classList.add('hidden');
        startScenario(sc.id);
      });
      list.appendChild(btn);
    });

    modal.classList.remove('hidden');
  }

  function startScenario(id) {
    const sc = SCENARIOS.find(s => s.id === id) || SCENARIOS[0];
    engine = new SimulationEngine(sc);
    selectedZone = 'scene';
    lastCrewSignature = '';
    lastLogCount = 0;
    document.getElementById('sim-scenario-title').textContent = sc.title;
    document.getElementById('btn-speed').textContent = '1x';
    showScreen('sim');
    selectZone('scene');
    renderCrew(true);
    renderLiveFeed(true);
    renderSim();
  }

  function selectZone(zone) {
    selectedZone = zone;

    document.querySelectorAll('.zone-target').forEach(el => {
      el.classList.toggle('selected', el.dataset.zone === zone);
    });

    document.querySelectorAll('.zone-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.zone === zone);
    });

    const labels = {
      scene: 'Cena, Cones e Riscos',
      chassis: 'Estabilização e Base',
      hood: 'Capô e Sistemas de Energia',
      glass: 'Gerenciamento de Vidros',
      structure: 'Estrutura, Colunas e Teto',
      victim: 'APH e Extração da Vítima'
    };

    document.getElementById('drawer-title').textContent = labels[zone] || 'Área';
    document.getElementById('drawer-status').textContent = engine.flags.sizeupDone
      ? engine.scenario.revealedNotes[zone]
      : 'Riscos detalhados ocultos — realize o Dimensionamento 360° ou aja sob sua avaliação.';

    const container = document.getElementById('drawer-actions');
    container.innerHTML = '';

    const actions = engine.scenario.actionsByZone[zone] || [];
    actions.forEach(act => {
      const done = engine.completedIds.has(act.id);
      const activeMember = engine.crew.find(m => m.task && m.task.action.id === act.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `action-btn ${done ? 'done' : ''} ${activeMember ? 'active-task' : ''}`;
      btn.innerHTML = `
        <strong>${done ? '✓ ' : activeMember ? '⏳ ' : ''}${act.label}</strong>
        <small>${act.role} • ${act.time}s${activeMember ? ` (${activeMember.name})` : ''}</small>
      `;
      btn.addEventListener('click', () => {
        SoundFX.click();
        const res = engine.assignAction(act);
        if (!res.ok) {
          showToast(res.message);
        } else {
          showToast(`${res.member.name}: ${act.label} (${act.time}s)`);
          selectZone(selectedZone);
          renderCrew(true);
          renderLiveFeed(true);
        }
      });
      container.appendChild(btn);
    });
  }

  function renderCrew(force = false) {
    const signature = engine.crew
      .map(m => `${m.id}:${m.task ? `${m.task.action.id}-${Math.ceil(m.task.duration - m.task.elapsed)}-${Math.round((m.task.elapsed / m.task.duration) * 20)}` : 'free'}`)
      .join('|');

    if (!force && signature === lastCrewSignature) return;
    lastCrewSignature = signature;

    const bar = document.getElementById('crew-bar');
    bar.innerHTML = '';

    engine.crew.forEach(m => {
      const div = document.createElement('div');
      div.className = `crew-item ${m.task ? 'busy' : ''}`;
      div.title = m.task ? 'Clique para cancelar esta tarefa' : 'Militar disponível';

      const pct = m.task ? Math.min(100, (m.task.elapsed / m.task.duration) * 100) : 0;
      const statusText = m.task
        ? `${m.task.action.label} (${Math.max(1, Math.ceil(m.task.duration - m.task.elapsed))}s)`
        : 'Disponível';

      div.innerHTML = `
        <strong>${m.name}</strong>
        <small>${statusText}</small>
        ${m.task ? `<div class="crew-progress" style="width:${pct}%"></div>` : ''}
      `;

      div.addEventListener('click', () => {
        if (engine.cancelMemberTask(m.id)) {
          SoundFX.click();
          showToast(`Tarefa de ${m.name} cancelada.`);
          selectZone(selectedZone);
          renderCrew(true);
          renderLiveFeed(true);
        }
      });

      bar.appendChild(div);
    });
  }

  function renderLiveFeed(force = false) {
    if (!force && engine.logs.length === lastLogCount) return;
    lastLogCount = engine.logs.length;

    const feedList = document.getElementById('live-feed-list');
    const recent = engine.logs.slice(-6).reverse();
    feedList.innerHTML = recent
      .map(l => `<li><strong>[${l.time}]</strong> ${l.text}</li>`)
      .join('');
  }

  function drawCone(x, y) {
    return `
      <g transform="translate(${x}, ${y})">
        <rect x="-8" y="4" width="16" height="4" rx="1.5" fill="#0f172a" />
        <polygon points="0,-10 -6,5 6,5" fill="#f97316" stroke="#fed7aa" stroke-width="0.9" />
        <line x1="-3.5" y1="-1" x2="3.5" y2="-1" stroke="#fff" stroke-width="1.6" />
      </g>
    `;
  }

  function renderVehiclePose() {
    const vehGroup = document.getElementById('vehicle-root');
    const roofEl = document.getElementById('veh-roof');
    const windshieldEl = document.getElementById('veh-windshield');
    const wheelsEl = document.getElementById('veh-wheels');

    if (engine.scenario.position === 'tombado_90') {
      vehGroup.setAttribute('transform', 'translate(355, 112) rotate(-18 172 100)');
      wheelsEl.setAttribute('opacity', '0.45');
    } else if (engine.scenario.id === 'hibrido_400v') {
      vehGroup.setAttribute('transform', 'translate(355, 115) rotate(6 172 100)');
      wheelsEl.setAttribute('opacity', '1');
    } else {
      vehGroup.setAttribute('transform', 'translate(355, 118)');
      wheelsEl.setAttribute('opacity', '1');
    }

    roofEl.setAttribute('fill', engine.flags.roofFlapped ? '#0f172a' : '#1e293b');
    roofEl.setAttribute('stroke', engine.flags.roofFlapped ? '#38bdf8' : '#64748b');
    windshieldEl.setAttribute('opacity', engine.flags.glassManaged ? '0.22' : '1');
  }

  function renderEffects() {
    renderVehiclePose();
    const layer = document.getElementById('effects-layer');
    const items = [];

    // Giroflex animado na viatura
    const paused = engine.speed === 0 || engine.finished;
    const blinkClass = paused ? '' : 'beacon-blink';
    items.push(`<circle cx="128" cy="158" r="14" fill="#ef4444" fill-opacity="0.22" class="${blinkClass}" />`);
    items.push(`<circle cx="118" cy="202" r="14" fill="#38bdf8" fill-opacity="0.22" class="${blinkClass}" />`);

    // Cones de sinalização na via
    if (engine.flags.sceneSecured) {
      const coneCoords = [
        [210, 62], [275, 62], [340, 62], [405, 62],
        [210, 378], [275, 378], [340, 378], [405, 378]
      ];
      coneCoords.forEach(([cx, cy]) => items.push(drawCone(cx, cy)));
      items.push('<rect x="204" y="54" width="620" height="332" rx="14" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="10 6" />');
    }

    // Vazamento de combustível e manta de espuma
    if (engine.scenario.hasFuelHazard && !engine.flags.foamDone) {
      items.push('<ellipse cx="670" cy="220" rx="44" ry="26" fill="#f59e0b" fill-opacity="0.34" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 3" />');
      items.push('<text x="670" y="224" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="800">COMBUSTÍVEL</text>');
    }
    if (engine.scenario.hasFuelHazard && engine.flags.foamDone) {
      items.push('<ellipse cx="670" cy="220" rx="50" ry="30" fill="#f8fafc" fill-opacity="0.45" stroke="#e2e8f0" stroke-width="1.5" />');
      items.push('<text x="670" y="224" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="800">ESPUMA LGE</text>');
    }

    // Indicador de isolamento 400V
    if (engine.scenario.hasHighVoltage) {
      const hvColor = engine.flags.hvIsolated ? '#22c55e' : '#f97316';
      items.push(`<rect x="615" y="92" width="108" height="20" rx="6" fill="#0f172a" stroke="${hvColor}" stroke-width="1.8" />`);
      items.push(`<text x="669" y="105" text-anchor="middle" fill="${hvColor}" font-size="9" font-weight="800">${engine.flags.hvIsolated ? 'HV 400V ISOLADO' : 'RISCO HV 400V'}</text>`);
    }

    // Calços / Escoras estruturais
    if (engine.flags.stabilized) {
      items.push('<rect x="405" y="104" width="24" height="10" rx="2" fill="#22c55e" />');
      items.push('<rect x="405" y="324" width="24" height="10" rx="2" fill="#22c55e" />');
    }
    if (engine.flags.strutsInstalled) {
      items.push('<line x1="430" y1="92" x2="485" y2="145" stroke="#38bdf8" stroke-width="4" />');
      items.push('<line x1="590" y1="92" x2="540" y2="145" stroke="#38bdf8" stroke-width="4" />');
    }

    // Manta de proteção sobre vítima
    if (engine.flags.victimProtected) {
      items.push('<rect x="482" y="152" width="60" height="116" rx="10" fill="#38bdf8" fill-opacity="0.16" stroke="#38bdf8" stroke-width="2" />');
    }

    layer.innerHTML = items.join('');
  }

  function renderSim() {
    if (!engine) return;

    const mins = String(Math.floor(engine.elapsed / 60)).padStart(2, '0');
    const secs = String(Math.floor(engine.elapsed % 60)).padStart(2, '0');
    document.getElementById('sim-clock').textContent = `${mins}:${secs}`;

    const phaseEl = document.getElementById('sim-phase-tag');
    const safeZone = engine.flags.sceneSecured && engine.flags.foamDone && engine.flags.hvIsolated;
    phaseEl.textContent = safeZone ? 'ZONA CONTROLADA' : 'ZONA QUENTE ATIVA';
    phaseEl.classList.toggle('safe', safeZone);

    const hp = Math.round(engine.victimHealth);
    const fill = document.getElementById('sim-vital-fill');
    fill.style.width = `${hp}%`;
    fill.style.background = hp > 60 ? '#22c55e' : hp > 35 ? '#f59e0b' : '#ef4444';
    document.getElementById('sim-vital-text').textContent = `${hp}%`;

    renderCrew(false);
    renderLiveFeed(false);
    renderEffects();

    if (engine.finished) {
      openDebrief();
    }
  }

  function openDebrief() {
    const report = engine.getReport();
    document.getElementById('debrief-score').textContent = `${report.total} / 1000 pts`;
    document.getElementById('debrief-rank').textContent = report.rank;

    const pillarsEl = document.getElementById('debrief-pillars');
    pillarsEl.innerHTML = `
      <div class="pillar-box"><small>Segurança</small><strong>${report.pillars.safety}/250</strong></div>
      <div class="pillar-box"><small>Técnica</small><strong>${report.pillars.tech}/250</strong></div>
      <div class="pillar-box"><small>APH / Vítima</small><strong>${report.pillars.aph}/250</strong></div>
      <div class="pillar-box"><small>Eficiência</small><strong>${report.pillars.efficiency}/250</strong></div>
    `;

    const omBox = document.getElementById('debrief-omissions-box');
    const omList = document.getElementById('debrief-omissions');
    if (report.omissions.length > 0) {
      omBox.classList.remove('hidden');
      omList.innerHTML = report.omissions.map(o => `<li>${o}</li>`).join('');
    } else {
      omBox.classList.add('hidden');
    }

    const logEl = document.getElementById('debrief-log');
    logEl.innerHTML = report.logs
      .map(l => `<li><strong>[${l.time}] ${l.tag}:</strong> ${l.text}${l.penalty ? ` (-${l.penalty} pts)` : ''}</li>`)
      .join('');

    showScreen('debrief');
  }

  function applyQuizFilter(level) {
    quizList = level === 'Todos' ? [...QUESTIONS] : QUESTIONS.filter(q => q.level === level);
    quizIndex = 0;

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.level === level);
    });

    renderQuiz();
  }

  function renderQuiz() {
    const item = quizList[quizIndex];
    document.getElementById('quiz-progress').textContent = `${quizIndex + 1} / ${quizList.length}`;

    const container = document.getElementById('quiz-container');
    container.innerHTML = `
      <span class="badge">NÍVEL: ${item.level.toUpperCase()}</span>
      <h3>${item.q}</h3>
      <div class="quiz-options"></div>
      <div id="quiz-feedback" class="feedback-box hidden"></div>
      <button id="btn-next-q" type="button" class="btn btn-primary hidden">Próxima Questão</button>
    `;

    const optsBox = container.querySelector('.quiz-options');
    item.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        container.querySelectorAll('.quiz-option').forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add('correct');
          else if (i === idx) b.classList.add('wrong');
        });

        if (idx === item.answer) SoundFX.ok();
        else SoundFX.alert();

        const fb = document.getElementById('quiz-feedback');
        fb.textContent = item.explain;
        fb.classList.remove('hidden');

        const nextBtn = document.getElementById('btn-next-q');
        nextBtn.textContent = quizIndex < quizList.length - 1 ? 'Próxima Questão' : 'Reiniciar Bloco';
        nextBtn.classList.remove('hidden');
      });
      optsBox.appendChild(btn);
    });

    document.getElementById('btn-next-q').addEventListener('click', () => {
      quizIndex = (quizIndex + 1) % quizList.length;
      renderQuiz();
    });
  }

  function bindEvents() {
    document.querySelectorAll('.zone-target, .zone-pill').forEach(el => {
      el.addEventListener('click', () => {
        if (engine) {
          SoundFX.click();
          selectZone(el.dataset.zone);
        }
      });
    });

    document.getElementById('btn-sound').addEventListener('click', e => {
      const on = SoundFX.toggle();
      e.currentTarget.textContent = on ? 'Som: ON' : 'Som: OFF';
    });

    document.getElementById('btn-speed').addEventListener('click', e => {
      if (!engine) return;
      const order = [1, 2, 0];
      const next = order[(order.indexOf(engine.speed) + 1) % order.length];
      engine.speed = next;
      e.currentTarget.textContent = next === 0 ? 'Pausa' : `${next}x`;
    });

    document.getElementById('btn-switch-scenario').addEventListener('click', openScenarioModal);
    document.getElementById('btn-close-modal').addEventListener('click', () => {
      document.getElementById('modal-scenarios').classList.add('hidden');
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
      if (engine) startScenario(engine.scenario.id);
    });

    document.getElementById('btn-exit').addEventListener('click', () => {
      engine = null;
      showScreen('menu');
    });

    document.getElementById('btn-retry').addEventListener('click', () => {
      if (engine) startScenario(engine.scenario.id);
    });

    document.getElementById('btn-back-menu').addEventListener('click', () => {
      engine = null;
      showScreen('menu');
    });

    document.getElementById('btn-open-quiz').addEventListener('click', () => {
      applyQuizFilter('Todos');
      showScreen('quiz');
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => applyQuizFilter(btn.dataset.level));
    });

    document.getElementById('btn-quiz-back').addEventListener('click', () => {
      showScreen(engine ? 'sim' : 'menu');
    });
  }

  function loop(now) {
    const dt = Math.min(0.25, (now - lastFrame) / 1000);
    lastFrame = now;

    if (engine && screens.sim.classList.contains('active')) {
      const result = engine.tick(dt);
      if (result === 'incident') {
        SoundFX.alert();
        const svg = document.getElementById('scene-svg');
        svg.classList.remove('shake');
        void svg.offsetWidth;
        svg.classList.add('shake');
        const lastLog = engine.logs[engine.logs.length - 1];
        if (lastLog) showToast(`${lastLog.tag}: ${lastLog.text}`);
        selectZone(selectedZone);
        renderCrew(true);
        renderLiveFeed(true);
      } else if (result === 'ok') {
        SoundFX.ok();
        selectZone(selectedZone);
        renderCrew(true);
        renderLiveFeed(true);
      }
      renderSim();
    }

    requestAnimationFrame(loop);
  }

  renderMenu();
  bindEvents();
  requestAnimationFrame(loop);
})();
