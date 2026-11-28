class SimulationEngine {
  constructor(scenario) {
    this.scenario = scenario;
    this.elapsed = 0;
    this.speed = 1;
    this.finished = false;
    this.victimHealth = scenario.initialVictimHealth;

    this.flags = {
      sizeupDone: false,
      sceneSecured: false,
      foamDone: !scenario.hasFuelHazard,
      hvIsolated: !scenario.hasHighVoltage,
      stabilized: false,
      peelPeekDone: false,
      victimProtected: false,
      accessOpened: false
    };

    this.pillars = {
      safety: 250,
      tech: 250,
      aph: 250,
      efficiency: 250
    };

    this.crew = [
      { id: 1, name: 'Comandante', task: null },
      { id: 2, name: 'Op. Ferramentas', task: null },
      { id: 3, name: 'Socorrista', task: null },
      { id: 4, name: 'Segurança', task: null }
    ];

    this.logs = [];
  }

  addLog(tag, text, penalty = 0, pillar = null) {
    const mins = String(Math.floor(this.elapsed / 60)).padStart(2, '0');
    const secs = String(Math.floor(this.elapsed % 60)).padStart(2, '0');
    this.logs.push({ time: `${mins}:${secs}`, tag, text, penalty });

    if (penalty > 0 && pillar) {
      this.pillars[pillar] = Math.max(0, this.pillars[pillar] - penalty);
    }
  }

  assignAction(action) {
    if (this.finished) return { ok: false, message: 'Ocorrência encerrada.' };

    const freeMember = this.crew.find(m => !m.task);
    if (!freeMember) {
      this.addLog('SOBRECARGA', 'Tentativa de acionar manobra sem militar livre.', 25, 'efficiency');
      return { ok: false, message: 'Todos os militares estão ocupados no momento.' };
    }

    freeMember.task = {
      action,
      elapsed: 0,
      duration: action.time
    };

    return { ok: true, member: freeMember };
  }

  completeAction(action) {
    // Modo livre: não bloqueia, mas aplica consequências rigorosas se etapas críticas foram ignoradas
    if (action.id === 'sizeup') {
      this.flags.sizeupDone = true;
      this.addLog('OK', 'Dimensionamento 360° concluído.');
    }

    if (action.id === 'cones') {
      this.flags.sceneSecured = true;
      if (!this.flags.sizeupDone) {
        this.addLog('DESVIO', 'Sinalizou cena sem dimensionamento prévio.', 60, 'safety');
      } else {
        this.addLog('OK', 'Cena sinalizada e perímetro controlado.');
      }
    }

    if (action.id === 'foam') {
      this.flags.foamDone = true;
      this.addLog('OK', 'Prevenção contra ignição / combustível aplicada.');
    }

    if (action.id === 'hv_isolate') {
      this.flags.hvIsolated = true;
      this.addLog('OK', 'Sistema de alta tensão isolado com segurança.');
    }

    if (action.id === 'battery_cut') {
      this.addLog('OK', 'Desconexão elétrica auxiliar executada.');
    }

    if (action.id === 'chock') {
      this.flags.stabilized = true;
      if (!this.flags.sceneSecured) {
        this.addLog('RISCO', 'Estabilizou veículo sem isolar o tráfego.', 80, 'safety');
      } else {
        this.addLog('OK', 'Veículo calçado e estabilizado.');
      }
    }

    if (action.id === 'peel_peek') {
      this.flags.peelPeekDone = true;
      this.addLog('OK', 'Peel & Peek executado para inspeção interna.');
    }

    if (action.id === 'protect_victim') {
      this.flags.victimProtected = true;
      this.addLog('OK', 'Proteção física aplicada sobre a vítima.');
    }

    if (action.id === 'open_door' || action.id === 'cut_column') {
      if (!this.flags.stabilized) {
        this.victimHealth = Math.max(10, this.victimHealth - 15);
        this.addLog('FALHA CRÍTICA', 'Interveio na estrutura sem estabilizar o veículo.', 140, 'tech');
      }
      if (!this.flags.foamDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 15);
        this.addLog('FALHA CRÍTICA', 'Ferramenta operada com risco de combustível ativo.', 140, 'safety');
      }
      if (!this.flags.hvIsolated) {
        this.victimHealth = Math.max(10, this.victimHealth - 20);
        this.addLog('FALHA CRÍTICA', 'Intervenção estrutural com alta tensão ativa.', 160, 'safety');
      }
      if (action.id === 'cut_column' && !this.flags.peelPeekDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 12);
        this.addLog('DESVIO', 'Corte estrutural sem Peel & Peek prévio.', 110, 'tech');
      }
      if (!this.flags.victimProtected) {
        this.victimHealth = Math.max(10, this.victimHealth - 10);
        this.addLog('DESVIO', 'Trabalho estrutural sem proteção sobre a vítima.', 100, 'aph');
      }

      this.flags.accessOpened = true;
      this.addLog('TÉCNICA', `${action.label} concluído.`);
    }

    if (action.finishes) {
      if (!this.flags.stabilized) {
        this.addLog('FALHA CRÍTICA', 'Extração realizada sem estabilização prévia.', 150, 'aph');
      }
      if (!this.flags.accessOpened) {
        this.addLog('DESVIO', 'Extração sem criação de espaço/acesso adequado.', 110, 'aph');
      }
      if (this.elapsed > 140) {
        this.addLog('TEMPO', 'Tempo total acima da janela ideal da ocorrência.', 70, 'efficiency');
      }

      this.finished = true;
      this.addLog('CONCLUSÃO', `Vítima extraída com ${Math.round(this.victimHealth)}% de estabilidade.`);
    }
  }

  tick(realDelta) {
    if (this.finished || this.speed === 0) return;

    const dt = realDelta * this.speed;
    this.elapsed += dt;

    // Degradação gradual se riscos críticos continuarem abertos
    const unmitigatedHazard = !this.flags.sceneSecured || !this.flags.foamDone || !this.flags.hvIsolated;
    if (unmitigatedHazard) {
      this.victimHealth = Math.max(5, this.victimHealth - dt * 0.25);
    }

    for (const member of this.crew) {
      if (!member.task) continue;
      member.task.elapsed += dt;
      if (member.task.elapsed >= member.task.duration) {
        const finishedAction = member.task.action;
        member.task = null;
        this.completeAction(finishedAction);
      }
    }
  }

  getReport() {
    const total = Math.round(
      this.pillars.safety + this.pillars.tech + this.pillars.aph + this.pillars.efficiency
    );

    let rank = 'C — Abaixo do Padrão Operacional';
    if (total >= 900) rank = 'S — Excelência Operacional';
    else if (total >= 750) rank = 'A — Execução Segura';
    else if (total >= 550) rank = 'B — Aceitável com Ressalvas';

    return { total, rank, pillars: this.pillars, logs: this.logs };
  }
}
