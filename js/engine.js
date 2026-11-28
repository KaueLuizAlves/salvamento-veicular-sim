class SimulationEngine {
  constructor(scenario) {
    this.scenario = scenario;
    this.elapsed = 0;
    this.speed = 1;
    this.finished = false;
    this.victimHealth = scenario.initialVictimHealth;
    this.completedIds = new Set();
    this.lastEventEffect = null;

    this.flags = {
      sizeupDone: false,
      sceneSecured: false,
      foamDone: !scenario.hasFuelHazard,
      hvIsolated: !scenario.hasHighVoltage,
      battery12Done: false,
      stabilized: false,
      glassManaged: false,
      peelPeekDone: false,
      victimProtected: false,
      aphDone: false,
      accessOpened: false
    };

    this.pillars = {
      safety: 250,
      tech: 250,
      aph: 250,
      efficiency: 250
    };

    this.crew = [
      { id: 1, name: 'Comandante', role: 'Comandante', task: null },
      { id: 2, name: 'Op. Ferramentas', role: 'Op. Ferramentas', task: null },
      { id: 3, name: 'Socorrista', role: 'Socorrista', task: null },
      { id: 4, name: 'Segurança', role: 'Segurança', task: null }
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

    if (this.completedIds.has(action.id) && !action.finishes) {
      this.addLog('REDUNDÂNCIA', `Repetição desnecessária: ${action.label}.`, 30, 'efficiency');
      return { ok: false, message: 'Manobra já executada anteriormente (-30 pts eficiência).' };
    }

    // Prioriza o especialista da função; se ocupado, usa outro militar livre
    let member = this.crew.find(m => m.role === action.role && !m.task);
    if (!member) member = this.crew.find(m => !m.task);

    if (!member) {
      this.addLog('SOBRECARGA', 'Tentativa de acionar tarefa sem militar livre.', 20, 'efficiency');
      return { ok: false, message: 'Todos os 4 militares estão ocupados. Toque em um card acima para cancelar.' };
    }

    member.task = {
      action,
      elapsed: 0,
      duration: action.time
    };

    return { ok: true, member };
  }

  cancelMemberTask(memberId) {
    const member = this.crew.find(m => m.id === memberId);
    if (member && member.task) {
      const canceledName = member.task.action.label;
      member.task = null;
      this.addLog('CANCELADO', `Tarefa interrompida: ${canceledName}.`, 10, 'efficiency');
      return true;
    }
    return false;
  }

  completeAction(action) {
    this.completedIds.add(action.id);
    let hadIncident = false;

    if (action.id === 'sizeup') {
      this.flags.sizeupDone = true;
      this.addLog('CONFORME', 'Dimensionamento 360° concluído e riscos mapeados.');
    }

    if (action.id === 'cones') {
      this.flags.sceneSecured = true;
      if (!this.flags.sizeupDone) {
        this.addLog('DESVIO', 'Isolamento iniciado sem dimensionamento 360° prévio.', 50, 'safety');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Perímetro sinalizado e tráfego controlado.');
      }
    }

    if (action.id === 'foam') {
      this.flags.foamDone = true;
      this.addLog('CONFORME', 'Manta de espuma LGE aplicada sobre vazamento de combustível.');
    }

    if (action.id === 'hv_isolate') {
      this.flags.hvIsolated = true;
      this.addLog('CONFORME', 'Sistema de alta tensão 400V desenergizado.');
    }

    if (action.id === 'battery_12v') {
      this.flags.battery12Done = true;
      this.addLog('CONFORME', 'Bateria auxiliar 12V desconectada.');
    }

    if (action.id === 'chock') {
      if (this.scenario.position === 'tombado_90') {
        this.victimHealth = Math.max(10, this.victimHealth - 12);
        this.addLog('FALHA CRÍTICA', 'Calços simples são insuficientes para veículo tombado a 90°!', 130, 'tech');
        hadIncident = true;
      } else {
        this.flags.stabilized = true;
        if (!this.flags.sceneSecured) {
          this.addLog('DESVIO', 'Veículo estabilizado sem isolamento prévio da via.', 60, 'safety');
          hadIncident = true;
        } else {
          this.addLog('CONFORME', 'Veículo sobre rodas estabilizado com calços degrau.');
        }
      }
    }

    if (action.id === 'struts_belts') {
      this.flags.stabilized = true;
      if (!this.flags.sceneSecured) {
        this.addLog('DESVIO', 'Escoramento realizado sem isolamento prévio da via.', 60, 'safety');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Escoras telescópicas e cintas tensionadas instaladas no tombamento.');
      }
    }

    if (action.id === 'glass_mgmt') {
      if (!this.flags.victimProtected) {
        this.victimHealth = Math.max(10, this.victimHealth - 8);
        this.addLog('DESVIO', 'Gerenciamento de vidros realizado sem proteger a vítima contra estilhaços.', 85, 'aph');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Vidros gerenciados com proteção interna da vítima.');
      }
      this.flags.glassManaged = true;
    }

    if (action.id === 'peel_peek') {
      this.flags.peelPeekDone = true;
      this.addLog('CONFORME', 'Peel & Peek executado — cilindros e reforços inspecionados.');
    }

    if (action.id === 'protect_victim') {
      this.flags.victimProtected = true;
      this.addLog('CONFORME', 'Vítima coberta com manta de proteção contra estilhaços e ferramentas.');
    }

    if (action.id === 'aph_cervical') {
      if (!this.flags.stabilized) {
        this.victimHealth = Math.max(10, this.victimHealth - 10);
        this.addLog('FALHA CRÍTICA', 'Socorrista entrou no veículo antes da estabilização primária.', 120, 'safety');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Acesso interno realizado, restrição cervical e avaliação primária concluídas.');
      }
      this.flags.aphDone = true;
    }

    if (action.id === 'open_door' || action.id === 'cut_column' || action.id === 'roof_flap' || action.id === 'dash_lift') {
      if (!this.flags.stabilized) {
        this.victimHealth = Math.max(10, this.victimHealth - 16);
        this.addLog('FALHA CRÍTICA', 'Ferramenta hidráulica operada com veículo instável!', 150, 'tech');
        hadIncident = true;
      }
      if (!this.flags.foamDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 18);
        this.addLog('FALHA CRÍTICA', 'Risco de ignição: corte/expansão com combustível não neutralizado!', 150, 'safety');
        hadIncident = true;
      }
      if (!this.flags.hvIsolated) {
        this.victimHealth = Math.max(10, this.victimHealth - 22);
        this.addLog('FALHA CRÍTICA', 'Arco elétrico: intervenção estrutural com alta tensão 400V ativa!', 170, 'safety');
        hadIncident = true;
      }
      if (!this.flags.peelPeekDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 14);
        this.addLog('FALHA CRÍTICA', 'Deflagração pirotécnica: corte/expansão sem Peel & Peek prévio!', 125, 'tech');
        hadIncident = true;
      }
      if (!this.flags.victimProtected) {
        this.victimHealth = Math.max(10, this.victimHealth - 10);
        this.addLog('DESVIO', 'Desencarceramento sem proteção física sobre a vítima.', 95, 'aph');
        hadIncident = true;
      }

      this.flags.accessOpened = true;
      this.addLog('TÉCNICA', `${action.label} executado.`);
    }

    if (action.finishes) {
      if (!this.flags.stabilized) {
        this.addLog('FALHA CRÍTICA', 'Extração realizada sem estabilização do veículo.', 150, 'aph');
        hadIncident = true;
      }
      if (!this.flags.accessOpened) {
        this.addLog('DESVIO', 'Extração forçada sem abertura de espaço estrutural adequado.', 110, 'aph');
        hadIncident = true;
      }
      if (!this.flags.aphDone) {
        this.addLog('DESVIO', 'Extração iniciada sem restrição cervical / APH prévio.', 90, 'aph');
        hadIncident = true;
      }
      if (this.scenario.victimCritical && action.id === 'extract_controlled') {
        this.addLog('DESVIO', 'Vítima crítica exigia Extração Rápida em vez de manobra demorada.', 75, 'aph');
        hadIncident = true;
      }
      if (!this.scenario.victimCritical && action.id === 'extract_rapid') {
        this.addLog('DESVIO', 'Vítima estável exigia Extração Controlada em ângulo zero.', 65, 'aph');
        hadIncident = true;
      }
      if (this.elapsed > 150) {
        this.addLog('TEMPO', 'Tempo operacional excedeu a meta ideal da ocorrência.', 70, 'efficiency');
      }

      this.finished = true;
      this.addLog('CONCLUSÃO', `Vítima entregue ao suporte médico com ${Math.round(this.victimHealth)}% de estabilidade.`);
    }

    this.lastEventEffect = hadIncident ? 'incident' : 'ok';
    return hadIncident;
  }

  tick(realDelta) {
    if (this.finished || this.speed === 0) return null;

    const dt = realDelta * this.speed;
    this.elapsed += dt;

    const unmitigatedHazard = !this.flags.sceneSecured || !this.flags.foamDone || !this.flags.hvIsolated;
    const criticalDecay = this.scenario.victimCritical ? 0.35 : 0.12;
    if (unmitigatedHazard || this.scenario.victimCritical) {
      this.victimHealth = Math.max(5, this.victimHealth - dt * (unmitigatedHazard ? 0.32 : criticalDecay));
    }

    let eventResult = null;
    for (const member of this.crew) {
      if (!member.task) continue;
      member.task.elapsed += dt;
      if (member.task.elapsed >= member.task.duration) {
        const finishedAction = member.task.action;
        member.task = null;
        const incident = this.completeAction(finishedAction);
        eventResult = incident ? 'incident' : 'ok';
      }
    }
    return eventResult;
  }

  getReport() {
    const omissions = [];

    if (!this.flags.sizeupDone) {
      omissions.push('Dimensionamento 360° da cena não realizado (-80 pts)');
      this.pillars.safety = Math.max(0, this.pillars.safety - 80);
    }
    if (!this.flags.sceneSecured) {
      omissions.push('Sinalização e isolamento do perímetro omitidos (-80 pts)');
      this.pillars.safety = Math.max(0, this.pillars.safety - 80);
    }
    if (!this.flags.battery12Done) {
      omissions.push('Desconexão da bateria 12V não realizada (-50 pts)');
      this.pillars.safety = Math.max(0, this.pillars.safety - 50);
    }
    if (!this.flags.glassManaged) {
      omissions.push('Gerenciamento preventivo de vidros omitido (-45 pts)');
      this.pillars.tech = Math.max(0, this.pillars.tech - 45);
    }

    const total = Math.round(
      this.pillars.safety + this.pillars.tech + this.pillars.aph + this.pillars.efficiency
    );

    let rank = 'C — Reprovado na Auditoria Doutrinária';
    if (total >= 900) rank = 'S — Padrão Instrutor / Excelência Operacional';
    else if (total >= 760) rank = 'A — Operação Segura e Eficiente';
    else if (total >= 580) rank = 'B — Aprovado com Ressalvas Técnicas';

    return { total, rank, pillars: this.pillars, omissions, logs: this.logs };
  }
}
