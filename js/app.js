(() => {
  let engine = null;
  let selectedZone = 'scene';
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
    selectedZone = 'scene';
    lastCrewSignature = '';
    document.getElementById('sim-scenario-title').textContent = sc.title;
    document.getElementById('btn-speed').textContent = '1x';
    showScreen('sim');
    selectZone('scene');
    renderCrew(true);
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
      scene: 'Cena, Perímetro e Prevenção',
      chassis: 'Estabilização e Base',
      hood: 'Capô e Sistemas de Energia',
      glass: 'Gerenciamento de Vidros',
      structure: 'Estrutura, Portas, Colunas e Teto',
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
      const inProgress = engine.crew.some(m => m.task && m.task.action.id === act.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `action-btn ${done ? 'done' : ''}`;
      btn.innerHTML = `
        <strong>${done ? '✓ ' : inProgress ? '⏳ ' : ''}${act.label}</strong>
        <small>${act.role} • ${act.time}s${inProgress ? ' (Em andamento)' : ''}</small>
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
        ? `${m.task.action.label} (${Math.ceil(m.task.duration - m.task.elapsed)}s)`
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

  function renderEffects() {
    const layer = document.getElementById('effects-layer');
    const items = [];

    if (engine.flags.sceneSecured) {
      items.push('<rect x="204" y="40" width="578" height="350" rx="14" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="10 6" />');
    }
    if (engine.scenario.hasFuelHazard && !engine.flags.foamDone) {
      items.push('<ellipse cx="600" cy="215" rx="42" ry="26" fill="#f59e0b" fill-opacity="0.32" />');
    }
    if (engine.scenario.hasFuelHazard && engine.flags.foamDone) {
      items.push('<ellipse cx="600" cy="215" rx="48" ry="30" fill="#f8fafc" fill-opacity="0.45" />');
    }
    if (engine.flags.stabilized) {
      items.push('<rect x="348" y="100" width="28" height="12" rx="3" fill="#22c55e" />');
      items.push('<rect x="348" y="318" width="28" height="12" rx="3" fill="#22c55e" />');
    }
    if (engine.flags.victimProtected) {
      items.push('<circle cx="480" cy="215" r="34" fill="none" stroke="#38bdf8" stroke-width="3" />');
    }

    layer.innerHTML = items.join('');
  }

  function renderSim() {
    if (!engine) return;

    const mins = String(Math.floor(engine.elapsed / 60)).padStart(2, '0');
    const secs = String(Math.floor(engine.elapsed % 60)).padStart(2, '0');
    document.getElementById('sim-clock').textContent = `${mins}:${secs}`;

    const hp = Math.round(engine.victimHealth);
    const fill = document.getElementById('sim-vital-fill');
    fill.style.width = `${hp}%`;
    fill.style.background = hp > 60 ? '#22c55e' : hp > 35 ? '#f59e0b' : '#ef4444';
    document.getElementById('sim-vital-text').textContent = `${hp}%`;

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
