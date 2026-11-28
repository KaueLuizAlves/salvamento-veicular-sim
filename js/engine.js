class SimulationEngine {
  constructor(scenario) {
    this.scenario = scenario;
    this.elapsed = 0;
    this.speed = 1;
    this.finished = false;
    this.victimHealth = scenario.initialVictimHealth;
    this.completedIds = new Set();
    this.dynamicEventTriggered = false;

    this.flags = {
      sizeupDone: false,
      sceneSecured: false,
      trafficControlled: false,
      foamDone: !scenario.hasFuelHazard,
      hvIsolated: !scenario.hasHighVoltage,
      battery12Done: false,
      stabilized: false,
      strutsInstalled: false,
      glassManaged: false,
      peelPeekDone: false,
      victimProtected: false,
      aphDone: false,
      accessOpened: false,
      roofFlapped: false,
      doorOpened: false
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
    this.addLog('INÍCIO', `ABTR-04 em posição defensiva — ${scenario.title}.`);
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
      return { ok: false, message: 'Manobra já executada (-30 pts eficiência).' };
    }

    let member = this.crew.find(m => m.role === action.role && !m.task);
    if (!member) member = this.crew.find(m => !m.task);

    if (!member) {
      this.addLog('SOBRECARGA', 'Sem militar livre — toque em um card para cancelar tarefa.', 20, 'efficiency');
      return { ok: false, message: 'Todos os 4 militares estão ocupados. Toque em um card acima para cancelar.' };
    }

    member.task = {
      action,
      elapsed: 0,
      duration: action.time
    };

    this.addLog('DESPACHO', `${member.name} iniciou: ${action.label}.`);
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
      this.addLog('CONFORME', 'Dimensionamento 360° concluído — riscos e pontos críticos identificados.');
    }

    if (action.id === 'cones') {
      this.flags.sceneSecured = true;
      if (!this.flags.sizeupDone) {
        this.addLog('DESVIO', 'Cones posicionados sem Dimensionamento 360° prévio.', 50, 'safety');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Cones posicionados e perímetro da zona quente isolado.');
      }
    }

    if (action.id === 'traffic_control') {
      this.flags.trafficControlled = true;
      this.pillars.safety = Math.min(250, this.pillars.safety + 10);
      this.addLog('CONFORME', 'Fluxo viário canalizado com segurança (+10 pts segurança).');
    }

    if (action.id === 'foam') {
      this.flags.foamDone = true;
      this.addLog('CONFORME', 'Manta de espuma LGE aplicada sobre vazamento de combustível.');
    }

    if (action.id === 'hv_isolate') {
      this.flags.hvIsolated = true;
      this.addLog('CONFORME', 'Sistema HV 400V isolado e chave presencial afastada > 5m.');
    }

    if (action.id === 'battery_12v') {
      this.flags.battery12Done = true;
      this.addLog('CONFORME', 'Bateria 12V desconectada e ignição cortada.');
    }

    if (action.id === 'chock') {
      if (this.scenario.position === 'tombado_90') {
        this.victimHealth = Math.max(10, this.victimHealth - 12);
        this.addLog('FALHA CRÍTICA', 'Calços simples não sustentam veículo tombado a 90°!', 130, 'tech');
        hadIncident = true;
      } else {
        this.flags.stabilized = true;
        if (!this.flags.sceneSecured) {
          this.addLog('DESVIO', 'Calços colocados sem isolamento prévio da via.', 60, 'safety');
          hadIncident = true;
        } else {
          this.addLog('CONFORME', 'Veículo calçado e estabilizado sobre rodas.');
        }
      }
    }

    if (action.id === 'struts_belts') {
      this.flags.stabilized = true;
      this.flags.strutsInstalled = true;
      if (!this.flags.sceneSecured) {
        this.addLog('DESVIO', 'Escoramento feito sem isolamento prévio da via.', 60, 'safety');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Escoras telescópicas e cintas tensionadas instaladas no tombamento.');
      }
    }

    if (action.id === 'glass_mgmt') {
      if (!this.flags.victimProtected) {
        this.victimHealth = Math.max(10, this.victimHealth - 8);
        this.addLog('DESVIO', 'Vidros gerenciados sem proteção física prévia sobre a vítima.', 85, 'aph');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Vidros gerenciados com segurança para vítima e equipe.');
      }
      this.flags.glassManaged = true;
    }

    if (action.id === 'peel_peek') {
      this.flags.peelPeekDone = true;
      this.addLog('CONFORME', 'Peel & Peek concluído — cilindros de airbag e reforços mapeados.');
    }

    if (action.id === 'protect_victim') {
      this.flags.victimProtected = true;
      this.addLog('CONFORME', 'Vítima coberta com manta protetora contra estilhaços e ferramentas.');
    }

    if (action.id === 'aph_cervical') {
      if (!this.flags.stabilized) {
        this.victimHealth = Math.max(10, this.victimHealth - 10);
        this.addLog('FALHA CRÍTICA', 'Acesso interno realizado antes da estabilização do veículo!', 120, 'safety');
        hadIncident = true;
      } else {
        this.addLog('CONFORME', 'Restrição cervical e avaliação primária iniciadas.');
      }
      this.flags.aphDone = true;
    }

    if (action.id === 'reassess_victim') {
      this.victimHealth = Math.min(100, this.victimHealth + 4);
      this.addLog('APH', 'Reavaliação contínua da vítima executada (+4% estabilidade).');
    }

    if (action.id === 'open_door' || action.id === 'cut_column' || action.id === 'roof_flap' || action.id === 'dash_lift') {
      if (!this.flags.stabilized) {
        this.victimHealth = Math.max(10, this.victimHealth - 16);
        this.addLog('FALHA CRÍTICA', 'Ferramenta hidráulica operada com veículo instável!', 150, 'tech');
        hadIncident = true;
      }
      if (!this.flags.foamDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 18);
        this.addLog('FALHA CRÍTICA', 'Risco de ignição: operação com combustível exposto!', 150, 'safety');
        hadIncident = true;
      }
      if (!this.flags.hvIsolated) {
        this.victimHealth = Math.max(10, this.victimHealth - 22);
        this.addLog('FALHA CRÍTICA', 'Risco elétrico: intervenção estrutural com 400V ativo!', 170, 'safety');
        hadIncident = true;
      }
      if (!this.flags.peelPeekDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 14);
        this.addLog('FALHA CRÍTICA', 'Corte/expansão sem Peel & Peek prévio!', 125, 'tech');
        hadIncident = true;
      }
      if (!this.flags.victimProtected) {
        this.victimHealth = Math.max(10, this.victimHealth - 10);
        this.addLog('DESVIO', 'Manobra estrutural sem manta protetora sobre a vítima.', 95, 'aph');
        hadIncident = true;
      }

      this.flags.accessOpened = true;
      if (action.id === 'roof_flap') this.flags.roofFlapped = true;
      if (action.id === 'open_door' || action.id === 'cut_column') this.flags.doorOpened = true;
      this.addLog('TÉCNICA', `${action.label} concluída.`);
    }

    if (action.finishes) {
      if (!this.flags.stabilized) {
        this.addLog('FALHA CRÍTICA', 'Extração realizada sem estabilização do veículo.', 150, 'aph');
        hadIncident = true;
      }
      if (!this.flags.accessOpened) {
        this.addLog('DESVIO', 'Extração sem abertura de espaço estrutural adequado.', 110, 'aph');
        hadIncident = true;
      }
      if (!this.flags.aphDone) {
        this.addLog('DESVIO', 'Extração sem restrição cervical / APH prévio.', 90, 'aph');
        hadIncident = true;
      }
      if (this.scenario.victimCritical && action.id === 'extract_controlled') {
        this.addLog('DESVIO', 'Vítima crítica exigia Extração Rápida.', 75, 'aph');
        hadIncident = true;
      }
      if (!this.scenario.victimCritical && action.id === 'extract_rapid') {
        this.addLog('DESVIO', 'Vítima estável exigia Extração Controlada.', 65, 'aph');
        hadIncident = true;
      }
      if (this.elapsed > 140) {
        this.addLog('TEMPO', 'Tempo operacional acima da janela ideal.', 70, 'efficiency');
      }

      this.finished = true;
      this.addLog('CONCLUSÃO', `Vítima extraída e entregue com ${Math.round(this.victimHealth)}% de estabilidade.`);
    }

    return hadIncident;
  }

  tick(realDelta) {
    if (this.finished || this.speed === 0) return null;

    const dt = realDelta * this.speed;
    this.elapsed += dt;

    let eventResult = null;

    // Intercorrência dinâmica única por ocorrência após ~14s caso haja risco aberto
    if (!this.dynamicEventTriggered && this.elapsed >= 14) {
      this.dynamicEventTriggered = true;
      if (!this.flags.trafficControlled) {
        this.addLog('INTERCORRÊNCIA', 'Veículo aproxima-se rápido na faixa adjacente — atenção ao perímetro!', 25, 'safety');
        eventResult = 'incident';
      } else if (this.scenario.victimCritical && !this.flags.aphDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 6);
        this.addLog('INTERCORRÊNCIA', 'Queda de saturação/pressão da vítima crítica — priorize acesso e APH!', 25, 'aph');
        eventResult = 'incident';
      }
    }

    const unmitigatedHazard = !this.flags.sceneSecured || !this.flags.foamDone || !this.flags.hvIsolated;
    const criticalDecay = this.scenario.victimCritical ? 0.34 : 0.10;
    if (unmitigatedHazard || this.scenario.victimCritical) {
      this.victimHealth = Math.max(5, this.victimHealth - dt * (unmitigatedHazard ? 0.30 : criticalDecay));
    }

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
      omissions.push('Posicionamento de cones / isolamento omitidos (-80 pts)');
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
