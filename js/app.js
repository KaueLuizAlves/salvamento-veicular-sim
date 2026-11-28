(() => {
  let engine = null;
  let selectedZone = 'phase1';
  let lastFrame = performance.now();
  let quizList = [...QUESTIONS];
  let quizIndex = 0;
  let lastCrewSignature = '';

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
    showToast._t = setTimeout(() => toast.classList.add('hidden'), 2600);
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
    selectedZone = 'phase1';
    lastCrewSignature = '';
    document.getElementById('sim-scenario-title').textContent = sc.title;
    document.getElementById('btn-speed').textContent = '1x';
    showScreen('sim');
    selectZone('phase1');
    renderCrew(true);
    renderSim();
  }

  function selectZone(zone) {
    selectedZone = zone;

    document.querySelectorAll('.hotspot').forEach(el => {
      el.classList.toggle('selected', el.dataset.zone === zone);
    });

    document.querySelectorAll('.sector-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.zone === zone);
    });

    const labels = {
      phase1: '1ª Fase — Reconhecimento e Riscos',
      phase2: '2ª Fase — Estabilização Veicular',
      phase3: '3ª Fase — Abertura de Acesso',
      phase4: '4ª Fase — Atendimento à Vítima',
      phase5: '5ª Fase — Criação de Espaço (CONASV)',
      phase6: '6ª Fase — Extração'
    };

    document.getElementById('drawer-title').textContent = labels[zone] || 'Fase';
    document.getElementById('drawer-status').textContent = engine.flags.sizeupDone
      ? engine.scenario.revealedNotes[zone]
      : 'Riscos ocultos: realize a Verificação 360° na 1ª Fase para mapear riscos na cena.';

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
          selectZone(selectedZone);
          renderCrew(true);
        }
      });
      container.appendChild(btn);
    });
  }

  function renderCrew(force = false) {
    const signature = engine.crew
      .map(m => `${m.id}:${m.task ? `${m.task.action.id}-${Math.ceil(m.task.duration - m.task.elapsed)}` : 'free'}`)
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
        }
      });

      bar.appendChild(div);
    });
  }

  function drawCone(x, y) {
    return `
      <g transform="translate(${x}, ${y})">
        <rect x="-8" y="4" width="16" height="4" rx="1.5" fill="#1e293b" />
        <polygon points="0,-11 -6,5 6,5" fill="#f97316" stroke="#ffffff" stroke-width="1" />
        <line x1="-3.5" y1="-1" x2="3.5" y2="-1" stroke="#ffffff" stroke-width="1.8" />
      </g>
    `;
  }

  function drawHazardPin(x, y, text, color = '#dc2626') {
    return `
      <g transform="translate(${x}, ${y})" class="hazard-pulse">
        <rect x="-50" y="-12" width="100" height="22" rx="11" fill="${color}" stroke="#ffffff" stroke-width="1.8" />
        <text x="0" y="3" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="900">${text}</text>
      </g>
    `;
  }

  function renderHazards() {
    const layer = document.getElementById('hazards-layer');
    if (!engine.flags.sizeupDone) {
      layer.innerHTML = '';
      return;
    }

    const pins = [];
    if (!engine.flags.sceneSecured) {
      pins.push(drawHazardPin(315, 76, 'SEM CONES / ZONAS', '#ea580c'));
    }
    if (engine.scenario.hasFuelHazard && !engine.flags.foamDone) {
      pins.push(drawHazardPin(720, 275, 'VAZAMENTO LGE', '#dc2626'));
    }
    if (engine.scenario.hasHighVoltage && !engine.flags.hvIsolated) {
      pins.push(drawHazardPin(715, 135, 'ALTA TENSÃO 400V', '#dc2626'));
    }
    if (!engine.flags.stabPrimary) {
      pins.push(drawHazardPin(385, 365, 'INSTÁVEL', '#ea580c'));
    }
    if (!engine.flags.aphDone) {
      pins.push(drawHazardPin(530, 125, 'VÍTIMA RETIDA', '#dc2626'));
    }

    layer.innerHTML = pins.join('');
  }

  function renderEffects() {
    const vehGroup = document.getElementById('vehicle-root');
    const roofEl = document.getElementById('veh-roof');
    const windshieldEl = document.getElementById('veh-windshield');
    const wheelsEl = document.getElementById('veh-wheels');

    if (engine.scenario.position === 'tombado_90') {
      vehGroup.setAttribute('transform', 'translate(370, 142) rotate(-18 178 103)');
      wheelsEl.setAttribute('opacity', '0.45');
    } else if (engine.scenario.position === 'capotado_180') {
      vehGroup.setAttribute('transform', 'translate(370, 145) rotate(180 178 103)');
      wheelsEl.setAttribute('opacity', '0.75');
    } else if (engine.scenario.id === 'hibrido_400v') {
      vehGroup.setAttribute('transform', 'translate(370, 145) rotate(6 178 103)');
      wheelsEl.setAttribute('opacity', '1');
    } else {
      vehGroup.setAttribute('transform', 'translate(370, 145)');
      wheelsEl.setAttribute('opacity', '1');
    }

    roofEl.setAttribute('fill', engine.flags.roofOpened ? '#38bdf8' : '#e2e8f0');
    windshieldEl.setAttribute('opacity', engine.flags.glassManaged ? '0.22' : '1');

    const layer = document.getElementById('effects-layer');
    const items = [];

    if (engine.flags.sceneSecured) {
      const coneCoords = [
        [215, 72], [285, 72], [355, 72], [425, 72],
        [215, 428], [285, 428], [355, 428], [425, 428]
      ];
      coneCoords.forEach(([cx, cy]) => items.push(drawCone(cx, cy)));
      // Zona Morna (10m) e Zona Quente (5m)
      items.push('<rect x="206" y="64" width="664" height="372" rx="18" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="10 6" />');
      items.push('<rect x="330" y="108" width="445" height="284" rx="16" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="8 5" />');
      // Palco de Materiais na Zona Morna
      items.push('<rect x="236" y="330" width="76" height="44" rx="6" fill="#f97316" fill-opacity="0.85" stroke="#ffffff" stroke-width="1.5" />');
      items.push('<text x="274" y="356" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="900">PALCO FEAs</text>');
    }

    if (engine.scenario.hasFuelHazard && !engine.flags.foamDone) {
      items.push('<ellipse cx="695" cy="248" rx="44" ry="26" fill="#f97316" fill-opacity="0.45" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3" />');
    }
    if (engine.scenario.hasFuelHazard && engine.flags.foamDone) {
      items.push('<ellipse cx="695" cy="248" rx="50" ry="30" fill="#ffffff" fill-opacity="0.85" stroke="#0284c7" stroke-width="1.5" />');
    }

    if (engine.flags.stabPrimary) {
      items.push('<rect x="425" y="132" width="24" height="10" rx="2" fill="#22c55e" stroke="#ffffff" stroke-width="1.2" />');
      items.push('<rect x="425" y="354" width="24" height="10" rx="2" fill="#22c55e" stroke="#ffffff" stroke-width="1.2" />');
    }
    if (engine.flags.strutsInstalled) {
      items.push('<line x1="450" y1="115" x2="505" y2="170" stroke="#0284c7" stroke-width="4.5" />');
      items.push('<line x1="610" y1="115" x2="560" y2="170" stroke="#0284c7" stroke-width="4.5" />');
    }
    if (engine.flags.victimProtected) {
      items.push('<rect x="498" y="182" width="60" height="128" rx="10" fill="#38bdf8" fill-opacity="0.28" stroke="#ffffff" stroke-width="2" />');
    }

    layer.innerHTML = items.join('');
    renderHazards();
  }

  function renderSim() {
    if (!engine) return;

    const mins = String(Math.floor(engine.elapsed / 60)).padStart(2, '0');
    const secs = String(Math.floor(engine.elapsed % 60)).padStart(2, '0');
    document.getElementById('sim-clock').textContent = `${mins}:${secs}`;

    const hp = Math.round(engine.victimHealth);
    const fill = document.getElementById('sim-vital-fill');
    fill.style.width = `${hp}%`;
    fill.style.background = hp > 60 ? '#16a34a' : hp > 35 ? '#ea580c' : '#dc2626';
    document.getElementById('sim-vital-text').textContent = `${hp}%`;

    const lastLog = engine.logs[engine.logs.length - 1];
    if (lastLog) {
      document.getElementById('last-event-text').textContent = `[${lastLog.time}] ${lastLog.text}`;
    }

    renderCrew(false);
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

    // GABARITO EXPLICATIVO (POR QUE NÃO TIROU 1000?)
    const gabBox = document.getElementById('debrief-gabarito-box');
    const gabTitle = document.getElementById('debrief-gabarito-title');
    const gabList = document.getElementById('debrief-gabarito-list');

    if (report.deductions.length === 0) {
      gabBox.classList.add('perfect');
      gabTitle.textContent = 'Gabarito Perfeito — 1000 / 1000 pts!';
      gabList.innerHTML = '<p style="margin:0;font-size:13px;">Todas as 6 fases do POP-SAR-3201.1 foram cumpridas na sequência doutrinária correta, sem omissões ou riscos à vítima e guarnição.</p>';
    } else {
      gabBox.classList.remove('perfect');
      gabTitle.textContent = `Gabarito Explicativo — Por que você perdeu ${1000 - report.total} pontos:`;
      gabList.innerHTML = report.deductions.map((d, idx) => `
        <div class="gabarito-item">
          <strong>${idx + 1}. ${d.title} (-${d.penalty} pts)</strong>
          <div><b>O que ocorreu:</b> ${d.reason}</div>
          <div class="fix-text"><b>Conduta correta (Gabarito):</b> ${d.correction}</div>
          <span class="ref-tag">${d.ref}</span>
        </div>
      `).join('');
    }

    const idealEl = document.getElementById('debrief-ideal-steps');
    idealEl.innerHTML = report.idealSequence.map(step => `<li>${step}</li>`).join('');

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
    document.querySelectorAll('.hotspot, .sector-tab').forEach(el => {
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
      } else if (result === 'ok') {
        SoundFX.ok();
        selectZone(selectedZone);
        renderCrew(true);
      }
      renderSim();
    }

    requestAnimationFrame(loop);
  }

  renderMenu();
  bindEvents();
  requestAnimationFrame(loop);
})();
