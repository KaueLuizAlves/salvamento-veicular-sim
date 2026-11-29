class SimulationEngine {
  constructor(scenario) {
    this.reset(scenario);
  }

  reset(scenario) {
    this.scenario = scenario;
    this.elapsed = 0;
    this.speed = 1;
    this.paused = false;
    this.finished = false;
    this.victimHealth = scenario.victimCritical ? 82 : 100;
    this.streak = 0;
    this._lastEfficiencyPenaltySec = -1;
    this._audited = false;

    this.completedIds = new Set();
    this.flags = {
      sizeupDone: false,
      zonesSecured: false,
      hvSecured: false,
      stabPrimary: false,
      stabSecondary: false,
      accessOpened: false,
      victimPlanSet: false,
      dashCleared: false,
      spaceCreated: false,
      extracted: false
    };

    this.pillars = {
      safety: 250,
      tech: 250,
      aph: 250,
      efficiency: 250
    };

    this.crew = [
      { id: 'chefe', role: 'Chefe de Socorro', task: null },
      { id: 'condutor', role: 'Condutor ABTR', task: null },
      { id: 'resg1', role: 'Resgatista 1', task: null },
      { id: 'resg2', role: 'Resgatista 2', task: null }
    ];

    this.logs = [
      { time: 0, text: `Cenário iniciado: ${scenario.title}. Guarnição ABTR + AA em posição.` }
    ];
    this.deductions = [];
  }

  getScore() {
    const raw =
      this.pillars.safety +
      this.pillars.tech +
      this.pillars.aph +
      this.pillars.efficiency;
    return Math.max(0, Math.min(1000, Math.round(raw)));
  }

  getCurrentPhaseNumber() {
    if (!this.flags.sizeupDone || !this.flags.zonesSecured) return 1;
    if (!this.flags.stabPrimary || !this.flags.stabSecondary) return 2;
    if (!this.flags.accessOpened) return 3;
    if (!this.flags.victimPlanSet) return 4;
    if (!this.flags.spaceCreated) return 5;
    return 6;
  }

  addLog(text) {
    this.logs.push({
      time: Math.floor(this.elapsed),
      text
    });
  }

  recordDeduction({ title, pillar, penalty, reason, correction, ref }) {
    const applied = Math.max(0, Number(penalty) || 0);
    const currentPillar = this.pillars[pillar] ?? 0;
    const actualLoss = Math.min(currentPillar, applied);
    this.pillars[pillar] = Math.max(0, currentPillar - applied);
    this.streak = 0;

    this.deductions.push({
      time: Math.floor(this.elapsed),
      title,
      pillar,
      penalty: actualLoss || applied,
      reason,
      correction,
      ref: ref || 'POP-SAR-3201.1 · Método SAVER'
    });

    if (pillar === 'aph' || pillar === 'safety') {
      this.victimHealth = Math.max(15, this.victimHealth - Math.min(12, Math.round(applied * 0.25)));
    }
  }

  findActionById(actionId) {
    for (const phaseKey of Object.keys(this.scenario.actionsByZone)) {
      const found = this.scenario.actionsByZone[phaseKey].find((a) => a.id === actionId);
      if (found) return found;
    }
    return null;
  }

  pickMemberForAction(action) {
    const preferred = this.crew.find((m) => m.role === action.role && !m.task);
    if (preferred) return preferred;
    return this.crew.find((m) => !m.task) || null;
  }

  assignAction(actionId) {
    if (this.finished) {
      return { ok: false, type: 'info', message: 'A operação já foi encerrada.' };
    }

    const action = this.findActionById(actionId);
    if (!action) {
      return { ok: false, type: 'error', message: 'Ação não encontrada neste cenário.' };
    }

    if (this.completedIds.has(action.id)) {
      return { ok: false, type: 'info', message: `"${action.title}" já foi concluída.` };
    }

    const alreadyRunning = this.crew.some((m) => m.task && m.task.actionId === action.id);
    if (alreadyRunning) {
      return { ok: false, type: 'info', message: `"${action.title}" já está em execução pela guarnição.` };
    }

    if (action.requiresFlag && !this.flags[action.requiresFlag]) {
      const penalty = 35;
      this.recordDeduction({
        title: `Quebra de sequência em "${action.title}"`,
        pillar: action.pillar || 'tech',
        penalty,
        reason: `A manobra "${action.title}" foi iniciada antes de concluir o pré-requisito doutrinário (${action.requiresFlag}).`,
        correction: 'Siga a ordem das fases do Método SAVER (1ª Reconhecimento/Riscos -> 2ª Estabilização -> 3ª Acesso -> 4ª Atendimento -> 5ª Criação de Espaço -> 6ª Extração).',
        ref: 'POP-SAR-3201.1 · Sequência Operacional SAVER'
      });
      this.addLog(`FALHA (-${penalty} pts): Tentativa de "${action.title}" fora de ordem doutrinária.`);
      return {
        ok: false,
        type: 'error',
        message: `Pré-requisito pendente para "${action.title}" (-${penalty} pts).`
      };
    }

    const member = this.pickMemberForAction(action);
    if (!member) {
      return {
        ok: false,
        type: 'info',
        message: 'Todos os 4 militares do ABTR estão ocupados no momento.'
      };
    }

    member.task = {
      actionId: action.id,
      title: action.title,
      role: action.role,
      pillar: action.pillar || 'tech',
      setsFlag: action.setsFlag || null,
      completesScenario: Boolean(action.completesScenario),
      duration: action.duration,
      progress: 0
    };

    this.addLog(`${member.role} iniciou: ${action.title} (${action.duration}s).`);
    return {
      ok: true,
      type: 'ok',
      message: `${member.role} iniciou "${action.title}".`
    };
  }

  cancelMemberTask(memberId) {
    const member = this.crew.find((m) => m.id === memberId);
    if (!member || !member.task) return false;
    const title = member.task.title;
    member.task = null;
    this.addLog(`${member.role} cancelou a tarefa "${title}".`);
    return true;
  }

  completeAction(member) {
    const task = member.task;
    member.task = null;
    if (!task) return;

    this.completedIds.add(task.actionId);
    if (task.setsFlag && Object.prototype.hasOwnProperty.call(this.flags, task.setsFlag)) {
      this.flags[task.setsFlag] = true;
    }

    this.streak += 1;
    let comboBonusText = '';
    if (this.streak >= 3) {
      this.pillars.efficiency = Math.min(250, this.pillars.efficiency + 8);
      comboBonusText = ` · Ritmo x${this.streak} (+Eficiência)`;
    }

    this.addLog(`CONCLUÍDO: ${task.title} (${member.role})${comboBonusText}.`);

    if (task.completesScenario) {
      this.finished = true;
      this.addLog('Extração concluída dentro do fluxo operacional. Operação encerrada.');
    }
  }

  tick(dt) {
    if (this.finished || this.paused) return false;
    const step = dt * this.speed;
    this.elapsed += step;
    let stateChanged = false;

    if (!this.flags.extracted) {
      const baseRate = this.scenario.victimCritical ? 0.42 : 0.14;
      const riskModifier = !this.flags.zonesSecured ? 1.35 : 1.0;
      this.victimHealth = Math.max(10, this.victimHealth - step * baseRate * riskModifier);
    }

    const wholeSec = Math.floor(this.elapsed);
    if (this.elapsed > 120 && wholeSec % 45 === 0 && wholeSec !== this._lastEfficiencyPenaltySec) {
      this._lastEfficiencyPenaltySec = wholeSec;
      this.pillars.efficiency = Math.max(120, this.pillars.efficiency - 2);
    }

    for (const member of this.crew) {
      if (member.task) {
        member.task.progress += step;
        if (member.task.progress >= member.task.duration) {
          this.completeAction(member);
          stateChanged = true;
        }
      }
    }

    return stateChanged;
  }

  getReport() {
    if (!this._audited) {
      this._audited = true;
      const mandatoryAudit = [
        {
          flag: 'sizeupDone',
          title: 'Reconhecimento 360° não concluído',
          pillar: 'safety',
          penalty: 90,
          reason: 'A verificação 360° interna e externa não foi concluída, deixando perigos e condições da cena sem reconhecimento completo.',
          correction: 'Execute o Reconhecimento 360° logo na 1ª Fase antes de avançar para isolamento e estabilização.',
          ref: 'POP-SAR-3201.1 · 1ª Fase Reconhecimento e Gerenciamento de Riscos'
        },
        {
          flag: 'zonesSecured',
          title: 'Isolamento de zonas / barreiras iniciais incompleto',
          pillar: 'safety',
          penalty: 80,
          reason: 'As zonas quente/morna, cones e/ou proteções de risco (linha de combate/LGE ou chave > 5m) não foram concluídos.',
          correction: 'Estabeleça Zona Quente (5m), Zona Morna (10m), cones e barreiras de risco correspondentes ao cenário.',
          ref: 'POP-SAR-3201.1 · Gerenciamento de Riscos'
        },
        {
          flag: 'stabPrimary',
          title: 'Estabilização primária ausente ou incompleta',
          pillar: 'tech',
          penalty: 90,
          reason: 'O veículo não recebeu estabilização primária adequada antes de intervenções estruturais.',
          correction: 'Realize a estabilização primária (calços, calços escalonados nos vãos ou estabilizador de tração + cintas) na 2ª Fase.',
          ref: 'POP-SAR-3201.1 · 2ª Fase Estabilização'
        },
        {
          flag: 'stabSecondary',
          title: 'Estabilização secundária ausente ou incompleta',
          pillar: 'tech',
          penalty: 70,
          reason: 'A estabilização secundária não foi concluída para sustentar cargas de corte, afastamento ou tração.',
          correction: 'Complete a estabilização secundária nos pontos de apoio adequados antes da criação de espaço.',
          ref: 'POP-SAR-3201.1 · Estabilização Secundária'
        },
        {
          flag: 'accessOpened',
          title: 'Abertura de acesso inicial não concluída',
          pillar: 'tech',
          penalty: 65,
          reason: 'O acesso inicial pelo ponto mais distante da vítima não foi realizado.',
          correction: 'Abra o acesso inicial pelo ponto mais distante da vítima com gerenciamento adequado de vidros.',
          ref: 'POP-SAR-3201.1 · 3ª Fase Abertura de Acesso'
        },
        {
          flag: 'victimPlanSet',
          title: 'Reunião Tripartite / Plano da vítima não definido',
          pillar: 'aph',
          penalty: 75,
          reason: 'A definição do plano de extração (Principal, Emergencial ou Único) em alinhamento com o atendimento à vítima não foi concluída.',
          correction: 'Realize a Reunião Tripartite e defina o plano compatível com o quadro clínico da vítima.',
          ref: 'POP-SAR-3201.1 · 4ª Fase Atendimento à Vítima'
        },
        {
          flag: 'spaceCreated',
          title: 'Criação de espaço (Peel & Peek / técnica) incompleta',
          pillar: 'tech',
          penalty: 85,
          reason: 'A manobra de criação de espaço com Peel & Peek, proteções e técnica adequada ao cenário não foi concluída.',
          correction: 'Execute Peel & Peek, proteção da vítima e a técnica indicada (Rebatimento/Elevação de Painel, Rebatimento Lateral de Teto, Técnica "Ostra" ou Grande Porta).',
          ref: 'POP-SAR-3201.1 / CONASV · 5ª Fase Criação de Espaço'
        },
        {
          flag: 'extracted',
          title: 'Extração final em tábua longa não concluída',
          pillar: 'aph',
          penalty: 95,
          reason: 'A passagem de comando ao Socorrista 1 e a extração segura em tábua longa não foram finalizadas.',
          correction: 'Conclua a passagem de comando ao Socorrista 1, cuidados de luvas/EPI e extração em tábua longa no Período de Ouro (1h).',
          ref: 'POP-SAR-3201.1 · 6ª Fase Extração'
        }
      ];

      for (const item of mandatoryAudit) {
        if (!this.flags[item.flag]) {
          const alreadyRecorded = this.deductions.some((d) => d.title === item.title);
          if (!alreadyRecorded) {
            this.recordDeduction({
              title: item.title,
              pillar: item.pillar,
              penalty: item.penalty,
              reason: item.reason,
              correction: item.correction,
              ref: item.ref
            });
          }
        }
      }
    }

    const total = this.getScore();
    let grade = 'Insuficiente';
    if (total >= 950) grade = 'Excelente (Doutrina Plena)';
    else if (total >= 800) grade = 'Bom (Operacional)';
    else if (total >= 600) grade = 'Regular (Requer Ajuste)';

    return {
      scenario: this.scenario,
      elapsed: Math.floor(this.elapsed),
      victimHealth: Math.round(this.victimHealth),
      total,
      grade,
      pillars: { ...this.pillars },
      deductions: [...this.deductions],
      completedIds: Array.from(this.completedIds),
      logs: [...this.logs]
    };
  }
}
