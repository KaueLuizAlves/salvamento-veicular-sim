(() => {
  let engine = null;
  let selectedZone = 'scene';
  let lastFrame = performance.now();
  let quizIndex = 0;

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
    showToast._t = setTimeout(() => toast.classList.add('hidden'), 2400);
  }

  function renderMenu() {
    const list = document.getElementById('scenario-list');
    list.innerHTML = '';

    SCENARIOS.forEach(sc => {
      const card = document.createElement('div');
      card.className = 'scenario-card';
      card.innerHTML = `
        <div>
          <h3>${sc.title}</h3>
          <p>${sc.summary}</p>
        </div>
        <button type="button" class="btn btn-primary">Iniciar Cenário</button>
      `;
      card.querySelector('button').addEventListener('click', () => startScenario(sc.id));
      list.appendChild(card);
    });
  }

  function startScenario(id) {
    const sc = SCENARIOS.find(s => s.id === id) || SCENARIOS[0];
    engine = new SimulationEngine(sc);
    selectedZone = 'scene';
    document.getElementById('sim-scenario-title').textContent = sc.title;
    showScreen('sim');
    selectZone('scene');
    renderAll();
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
      scene: 'Cena e Perímetro',
      chassis: 'Estabilização e Base',
      hood: 'Capô e Sistemas de Energia',
      structure: 'Portas, Colunas e Acesso',
      victim: 'Vítima e Extração'
    };

    document.getElementById('drawer-title').textContent = labels[zone] || 'Área';
    document.getElementById('drawer-status').textContent = engine.flags.sizeupDone
      ? 'Size-up concluído • Escolha a próxima manobra'
      : 'Riscos podem estar ocultos até o dimensionamento';

    const container = document.getElementById('drawer-actions');
    container.innerHTML = '';

    const actions = engine.scenario.actionsByZone[zone] || [];
    actions.forEach(act => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'action-btn';
      btn.innerHTML = `<strong>${act.label}</strong><small>Tempo estimado: ${act.time}s</small>`;
      btn.addEventListener('click', () => {
        const res = engine.assignAction(act);
        if (!res.ok) showToast(res.message);
        renderAll();
      });
      container.appendChild(btn);
    });
  }

  function renderCrew() {
    const bar = document.getElementById('crew-bar');
    bar.innerHTML = '';

    engine.crew.forEach(m => {
      const div = document.createElement('div');
      div.className = 'crew-item';
      const statusText = m.task
        ? `${m.task.action.label} (${Math.ceil(m.task.duration - m.task.elapsed)}s)`
        : 'Disponível';
      div.innerHTML = `<strong>${m.name}</strong><small>${statusText}</small>`;
      bar.appendChild(div);
    });
  }

  function renderEffects() {
    const layer = document.getElementById('effects-layer');
    const items = [];

    if (engine.flags.sceneSecured) {
      items.push('<rect x="44" y="44" width="712" height="332" rx="14" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="10 6" />');
    }
    if (engine.flags.foamDone && engine.scenario.hasFuelHazard) {
      items.push('<ellipse cx="520" cy="210" rx="44" ry="26" fill="#e2e8f0" fill-opacity="0.35" />');
    }
    if (engine.flags.stabilized) {
      items.push('<rect x="268" y="106" width="24" height="12" fill="#22c55e" />');
      items.push('<rect x="268" y="302" width="24" height="12" fill="#22c55e" />');
    }
    if (engine.flags.victimProtected) {
      items.push('<circle cx="395" cy="210" r="30" fill="none" stroke="#38bdf8" stroke-width="3" />');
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

    renderCrew();
    renderEffects();

    if (engine.finished) {
      openDebrief();
    }
  }

  function renderAll() {
    renderSim();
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

    const logEl = document.getElementById('debrief-log');
    logEl.innerHTML = report.logs
      .map(l => `<li><strong>[${l.time}] ${l.tag}:</strong> ${l.text}${l.penalty ? ` (-${l.penalty} pts)` : ''}</li>`)
      .join('');

    showScreen('debrief');
  }

  function renderQuiz() {
    const item = QUESTIONS[quizIndex];
    document.getElementById('quiz-progress').textContent = `${quizIndex + 1} / ${QUESTIONS.length}`;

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
        const fb = document.getElementById('quiz-feedback');
        fb.textContent = item.explain;
        fb.classList.remove('hidden');

        const nextBtn = document.getElementById('btn-next-q');
        nextBtn.textContent = quizIndex < QUESTIONS.length - 1 ? 'Próxima Questão' : 'Reiniciar Trilha';
        nextBtn.classList.remove('hidden');
      });
      optsBox.appendChild(btn);
    });

    document.getElementById('btn-next-q').addEventListener('click', () => {
      quizIndex = (quizIndex + 1) % QUESTIONS.length;
      renderQuiz();
    });
  }

  function bindEvents() {
    document.querySelectorAll('.zone-target, .zone-pill').forEach(el => {
      el.addEventListener('click', () => {
        if (engine) selectZone(el.dataset.zone);
      });
    });

    document.getElementById('btn-speed').addEventListener('click', e => {
      if (!engine) return;
      const order = [1, 2, 0];
      const next = order[(order.indexOf(engine.speed) + 1) % order.length];
      engine.speed = next;
      e.currentTarget.textContent = next === 0 ? 'Pausa' : `${next}x`;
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
      quizIndex = 0;
      renderQuiz();
      showScreen('quiz');
    });

    document.getElementById('btn-quiz-back').addEventListener('click', () => {
      showScreen(engine ? 'sim' : 'menu');
    });
  }

  function loop(now) {
    const dt = Math.min(0.25, (now - lastFrame) / 1000);
    lastFrame = now;
    if (engine && screens.sim.classList.contains('active')) {
      engine.tick(dt);
      renderSim();
    }
    requestAnimationFrame(loop);
  }

  renderMenu();
  bindEvents();
  requestAnimationFrame(loop);
})();
