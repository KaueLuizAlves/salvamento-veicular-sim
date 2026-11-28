class SimulationEngine {
  constructor(scenario) {
    this.scenario = scenario;
    this.elapsed = 0;
    this.speed = 1;
    this.finished = false;
    this.victimHealth = scenario.initialVictimHealth;
    this.completedIds = new Set();

    this.flags = {
      sizeupDone: false,
      sceneSecured: false,
      foamDone: !scenario.hasFuelHazard,
      hvIsolated: !scenario.hasHighVoltage,
      stabPrimary: false,
      stabSecondary: false,
      strutsInstalled: false,
      glassManaged: false,
      accessBatDone: false,
      aphDone: false,
      tripartiteDone: false,
      victimProtected: false,
      peelPeekDone: false,
      spaceCreated: false,
      roofOpened: false
    };

    this.pillars = {
      safety: 250,
      tech: 250,
      aph: 250,
      efficiency: 250
    };

    // Guarnição conforme POP-SAR-3201.1 (item 3.1)
    this.crew = [
      { id: 1, name: 'Chefe de Socorro', role: 'Chefe de Socorro', task: null },
      { id: 2, name: 'Condutor ABTR', role: 'Condutor ABTR', task: null },
      { id: 3, name: 'Resgatista', role: 'Resgatista', task: null },
      { id: 4, name: 'Socorrista', role: 'Socorrista', task: null }
    ];

    this.logs = [];
    this.deductions = []; // Guarda o gabarito de cada perda de ponto
    this.addLog('CHEGADA', `ABTR-04 estacionada em posição de sacrifício — ${scenario.title}.`);
  }

  recordDeduction(title, reason, correction, ref, penalty, pillar) {
    this.pillars[pillar] = Math.max(0, this.pillars[pillar] - penalty);
    this.deductions.push({ title, reason, correction, ref, penalty });
  }

  addLog(tag, text, penalty = 0) {
    const mins = String(Math.floor(this.elapsed / 60)).padStart(2, '0');
    const secs = String(Math.floor(this.elapsed % 60)).padStart(2, '0');
    this.logs.push({ time: `${mins}:${secs}`, tag, text, penalty });
  }

  assignAction(action) {
    if (this.finished) return { ok: false, message: 'Ocorrência encerrada.' };

    if (this.completedIds.has(action.id) && !action.finishes) {
      this.recordDeduction(
        `Repetição desnecessária: ${action.label}`,
        'Você acionou novamente uma etapa já concluída, desperdiçando tempo operacional.',
        'Execute cada etapa uma única vez seguindo o fluxo das 6 fases do POP-SAR-3201.1.',
        'POP-SAR-3201.1 • Item 1 (Gestão de recursos e período de ouro)',
        25,
        'efficiency'
      );
      this.addLog('REDUNDÂNCIA', `Repetição desnecessária: ${action.label}.`, 25);
      return { ok: false, message: 'Manobra já executada (-25 pts eficiência).' };
    }

    let member = this.crew.find(m => m.role === action.role && !m.task);
    if (!member) member = this.crew.find(m => !m.task);

    if (!member) {
      this.recordDeduction(
        'Sobrecarga da guarnição',
        'Tentativa de despachar tarefa sem nenhum militar disponível.',
        'Aguarde a conclusão de uma tarefa ou toque no card de um militar para cancelar.',
        'POP-SAR-3201.1 • Item 3.1 (Distribuição das funções)',
        15,
        'efficiency'
      );
      this.addLog('SOBRECARGA', 'Todos os militares ocupados.', 15);
      return { ok: false, message: 'Todos os 4 militares estão ocupados.' };
    }

    member.task = { action, elapsed: 0, duration: action.time };
    this.addLog('DESPACHO', `${member.name} iniciou: ${action.label}.`);
    return { ok: true, member };
  }

  cancelMemberTask(memberId) {
    const member = this.crew.find(m => m.id === memberId);
    if (member && member.task) {
      const canceledName = member.task.action.label;
      member.task = null;
      this.recordDeduction(
        `Interrupção de tarefa: ${canceledName}`,
        'A tarefa foi cancelada antes de ser concluída.',
        'Planeje a sequência antes de despachar o operador para evitar retrabalho.',
        'POP-SAR-3201.1 • Item 3.3 (Fases do Socorro)',
        10,
        'efficiency'
      );
      this.addLog('CANCELADO', `Tarefa interrompida: ${canceledName}.`, 10);
      return true;
    }
    return false;
  }

  completeAction(action) {
    this.completedIds.add(action.id);
    let hadIncident = false;

    if (action.id === 'sizeup_360') {
      this.flags.sizeupDone = true;
      this.addLog('1ª FASE', 'Verificação 360° (interna e externa) concluída — riscos mapeados na cena.');
    }

    if (action.id === 'cones_zones') {
      this.flags.sceneSecured = true;
      if (!this.flags.sizeupDone) {
        this.recordDeduction(
          'Isolamento sem Verificação 360° prévia',
          'As zonas foram demarcadas antes do reconhecimento 360° do Chefe de Socorro.',
          'Realize a Verificação 360° na 1ª Fase para dimensionar corretamente Zona Quente (5m) e Zona Morna (10m).',
          'POP-SAR-3201.1 • Item 3.3.1 (1ª Fase - Chefe de Socorro)',
          45,
          'safety'
        );
        this.addLog('DESVIO', 'Cones posicionados sem Verificação 360° prévia.', 45);
        hadIncident = true;
      } else {
        this.addLog('1ª FASE', 'Via sinalizada com cones e Zonas Quente (5m) e Morna (10m) estabelecidas.');
      }
    }

    if (action.id === 'fire_foam') {
      this.flags.foamDone = true;
      this.addLog('1ª FASE', 'Linha de combate e manta de espuma LGE estabelecidas pelo Condutor ABTR.');
    }

    if (action.id === 'stab_simple_wrong') {
      this.victimHealth = Math.max(10, this.victimHealth - 12);
      this.recordDeduction(
        'Estabilização inadequada para veículo tombado a 90°',
        'Apenas calços simples sob o pneu não impedem o tombamento lateral.',
        'Utilize Estabilizador de Tração e Cintas Catracas formando triângulo de sustentação.',
        'POP-SAR-3201.1 • Item 2.2.1 e 3.3.2 (Estabilização)',
        130,
        'tech'
      );
      this.addLog('FALHA CRÍTICA', 'Calços simples não sustentam veículo tombado a 90°!', 130);
      hadIncident = true;
    }

    if (action.id === 'stab_primary') {
      this.flags.stabPrimary = true;
      if (this.scenario.position === 'tombado_90') this.flags.strutsInstalled = true;
      if (!this.flags.sceneSecured) {
        this.recordDeduction(
          'Estabilização antes da sinalização/isolamento da via',
          'Os resgatistas atuaram no veículo antes do isolamento da cena com cones.',
          'Garanta a sinalização da via e definição das zonas de trabalho na 1ª Fase antes da 2ª Fase.',
          'POP-SAR-3201.1 • Item 3.3.1 e 8 (Fluxograma SAVER)',
          60,
          'safety'
        );
        this.addLog('DESVIO', 'Estabilização iniciada antes de sinalizar a via.', 60);
        hadIncident = true;
      } else {
        this.addLog('2ª FASE', 'Estabilização Primária concluída — acesso seguro garantido.');
      }
    }

    if (action.id === 'stab_secondary') {
      if (!this.flags.stabPrimary) {
        this.recordDeduction(
          'Estabilização Secundária sem Primária',
          'Tentativa de reforço secundário sem ter executado a estabilização primária.',
          'Execute primeiro a Estabilização Primária (2ª Fase) e depois a Secundária antes dos cortes.',
          'POP-SAR-3201.1 • Item 6 (Glossário: Estabilização Primária e Secundária)',
          50,
          'tech'
        );
        this.addLog('DESVIO', 'Estabilização Secundária executada sem Primária.', 50);
        hadIncident = true;
      } else {
        this.flags.stabSecondary = true;
        this.addLog('2ª/3ª FASE', 'Estabilização Secundária concluída — veículo rígido para cortes.');
      }
    }

    if (action.id === 'glass_mgmt') {
      this.flags.glassManaged = true;
      this.addLog('3ª FASE', 'Gerenciamento de vidros executado com lona de controle e proteção.');
    }

    if (action.id === 'hv_isolate') {
      this.flags.hvIsolated = true;
      this.addLog('3ª FASE', 'Sistema de Alta Tensão 400V desenergizado e chave presencial afastada > 5m.');
    }

    if (action.id === 'access_panel_bat') {
      this.flags.accessBatDone = true;
      this.addLog('3ª FASE', 'Acesso pelo ponto mais distante, protetor de airbag colocado e bateria desconectada.');
    }

    if (action.id === 'aph_access') {
      if (!this.flags.stabPrimary) {
        this.victimHealth = Math.max(10, this.victimHealth - 10);
        this.recordDeduction(
          'Entrada no veículo sem Estabilização Primária',
          'O Socorrista 1 acessou a vítima com o veículo ainda instável.',
          'Conclua a Estabilização Primária (2ª Fase) e aguarde autorização do Chefe de Socorro.',
          'POP-SAR-3201.1 • Item 3.3.2 e 3.3.3 (Socorrista 1)',
          110,
          'safety'
        );
        this.addLog('FALHA CRÍTICA', 'Socorrista entrou no veículo antes da Estabilização Primária!', 110);
        hadIncident = true;
      } else {
        this.addLog('4ª FASE', 'Acesso do Socorrista 1 autorizado — restrição cervical, O₂ e avaliação primária.');
      }
      this.flags.aphDone = true;
    }

    if (action.id === 'tripartite') {
      this.flags.tripartiteDone = true;
      this.addLog('4ª FASE', 'Reunião Tripartite realizada (Chefe, Resgatistas e Socorrista) — Planos definidos.');
    }

    if (action.id === 'victim_shield') {
      this.flags.victimProtected = true;
      this.addLog('5ª FASE', 'Proteção flexível e proteção rígida interpostas entre ferramentas e vítima.');
    }

    if (action.id === 'peel_peek') {
      this.flags.peelPeekDone = true;
      this.addLog('5ª FASE', 'Peel & Peek executado — acabamentos removidos e cilindros/reforços sinalizados.');
    }

    if (['third_door', 'dash_lift', 'roof_lateral', 'ostra_tech', 'grande_porta'].includes(action.id)) {
      if (!this.flags.stabPrimary) {
        this.victimHealth = Math.max(10, this.victimHealth - 15);
        this.recordDeduction(
          'Corte/expansão com veículo instável',
          'Ferramentas hidráulicas operadas sem estabilização veicular.',
          'Realize Estabilização Primária e Secundária antes de operar o conjunto hidráulico.',
          'POP-SAR-3201.1 • Item 3.3.2 e 3.3.5',
          140,
          'tech'
        );
        this.addLog('FALHA CRÍTICA', 'Ferramenta hidráulica operada com veículo instável!', 140);
        hadIncident = true;
      }
      if (!this.flags.foamDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 16);
        this.recordDeduction(
          'Criação de espaço sem prevenção contra incêndio',
          'Vazamento de combustível não neutralizado com linha de combate / espuma LGE.',
          'Estabeleça linha de combate/espuma na 1ª Fase antes de cortar ferragens.',
          'POP-SAR-3201.1 • Item 3.3.1 (Condutor ABTR)',
          140,
          'safety'
        );
        this.addLog('FALHA CRÍTICA', 'Risco de ignição: corte com combustível ativo!', 140);
        hadIncident = true;
      }
      if (!this.flags.hvIsolated) {
        this.victimHealth = Math.max(10, this.victimHealth - 20);
        this.recordDeduction(
          'Corte estrutural em veículo híbrido energizado (400V)',
          'O sistema de alta tensão não foi desenergizado antes da criação de espaço.',
          'Desenergize o sistema 400V e afaste a chave presencial (> 5m) na 3ª Fase.',
          'POP-SAR-3201.1 • Item 3.3.1 (Risco elétrico)',
          160,
          'safety'
        );
        this.addLog('FALHA CRÍTICA', 'Risco elétrico: corte com sistema HV 400V energizado!', 160);
        hadIncident = true;
      }
      if (!this.flags.peelPeekDone) {
        this.victimHealth = Math.max(10, this.victimHealth - 12);
        this.recordDeduction(
          'Corte/expansão sem Peel & Peek prévio',
          'Os acabamentos internos não foram retirados para inspecionar cilindros de airbag e pré-tensionadores.',
          'Execute o Peel & Peek antes de qualquer corte ou alargamento estrutural.',
          'POP-SAR-3201.1 • Item 3.3.5 (Resgatista 2 - Preparação de superfícies)',
          115,
          'tech'
        );
        this.addLog('FALHA CRÍTICA', 'Corte realizado sem Peel & Peek prévio!', 115);
        hadIncident = true;
      }
      if (!this.flags.victimProtected) {
        this.victimHealth = Math.max(10, this.victimHealth - 10);
        this.recordDeduction(
          'Manobra hidráulica sem proteção rígida/flexível na vítima',
          'A vítima ficou exposta durante a movimentação das ferragens.',
          'Aplique proteção flexível e proteção rígida entre a ferramenta e a vítima.',
          'POP-SAR-3201.1 • Item 3.3.5 (Chefe de Socorro / Socorrista 2)',
          95,
          'aph'
        );
        this.addLog('DESVIO', 'Criação de espaço sem proteção rígida/flexível na vítima.', 95);
        hadIncident = true;
      }

      this.flags.spaceCreated = true;
      if (['roof_lateral', 'ostra_tech'].includes(action.id)) this.flags.roofOpened = true;
      this.addLog('5ª FASE', `${action.label} concluída.`);
    }

    if (action.finishes) {
      if (!this.flags.stabPrimary) {
        this.recordDeduction(
          'Extração sem estabilização do veículo',
          'A vítima foi retirada sem estabilização veicular.',
          'Garanta estabilização primária e secundária antes da extração.',
          'POP-SAR-3201.1 • Item 3.3.2',
          140,
          'aph'
        );
        hadIncident = true;
      }
      if (!this.flags.spaceCreated) {
        this.recordDeduction(
          'Extração sem criação de espaço estrutural',
          'Não foi aberto espaço suficiente na 5ª Fase antes da retirada da vítima.',
          'Execute as técnicas de criação de espaço (Terceira Porta, Painel, Teto ou Ostra) antes de extrair.',
          'POP-SAR-3201.1 • Item 3.3.5 (5ª Fase - Criação de Espaço)',
          110,
          'aph'
        );
        hadIncident = true;
      }
      if (!this.flags.aphDone) {
        this.recordDeduction(
          'Extração sem APH / restrição cervical prévia',
          'A vítima não recebeu avaliação primária nem estabilização cervical antes da extração.',
          'Realize o atendimento pré-hospitalar na 4ª Fase antes de iniciar a 6ª Fase.',
          'POP-SAR-3201.1 • Item 3.3.4 (4ª Fase - Atendimento à Vítima)',
          90,
          'aph'
        );
        hadIncident = true;
      }
      if (!this.flags.tripartiteDone) {
        this.recordDeduction(
          'Ausência da Reunião Tripartite',
          'A equipe não alinhou o Plano Emergencial e o Plano Principal antes do corte.',
          'Convoque a Reunião Tripartite na 4ª Fase entre Chefe de Socorro, Resgatistas e Socorrista.',
          'POP-SAR-3201.1 • Item 3.3.4 e 6 (Reunião Tripartite)',
          60,
          'tech'
        );
        hadIncident = true;
      }
      if (this.scenario.victimCritical && action.id === 'extract_principal') {
        this.recordDeduction(
          'Plano inadequado para vítima crítica',
          'A vítima estava em estado crítico e foi submetida a uma extração controlada demorada.',
          'Para vítima crítica na avaliação inicial, adote o PLANO ÚNICO (extração rápida/imediata).',
          'POP-SAR-3201.1 • Item 6 (Glossário: Plano Único)',
          80,
          'aph'
        );
        hadIncident = true;
      }
      if (!this.scenario.victimCritical && action.id === 'extract_unico') {
        this.recordDeduction(
          'Extração rápida desnecessária em vítima estável',
          'A vítima não apresentava risco iminente e foi retirada sem priorizar o ângulo zero.',
          'Para vítima não crítica, execute o PLANO PRINCIPAL priorizando extração em ângulo zero.',
          'POP-SAR-3201.1 • Item 6 (Glossário: Plano Principal)',
          70,
          'aph'
        );
        hadIncident = true;
      }
      if (this.elapsed > 150) {
        this.recordDeduction(
          'Tempo operacional acima da meta',
          'O tempo total da ocorrência comprometeu a janela ideal do Período de Ouro.',
          'Otimize ações simultâneas entre Condutor, Resgatista e Socorrista.',
          'POP-SAR-3201.1 • Item 1 e 6 (Período de Ouro)',
          65,
          'efficiency'
        );
      }

      this.finished = true;
      this.addLog('6ª FASE', `Comando passado ao Socorrista 1 — vítima extraída em prancha longa com ${Math.round(this.victimHealth)}% de estabilidade.`);
    }

    return hadIncident;
  }

  tick(realDelta) {
    if (this.finished || this.speed === 0) return null;

    const dt = realDelta * this.speed;
    this.elapsed += dt;

    const unmitigatedHazard = !this.flags.sceneSecured || !this.flags.foamDone || !this.flags.hvIsolated;
    const criticalDecay = this.scenario.victimCritical ? 0.32 : 0.10;
    if (unmitigatedHazard || this.scenario.victimCritical) {
      this.victimHealth = Math.max(5, this.victimHealth - dt * (unmitigatedHazard ? 0.28 : criticalDecay));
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
    if (!this.flags.sizeupDone) {
      this.recordDeduction(
        'Omissão: Verificação 360° da cena',
        'O Chefe de Socorro não realizou o reconhecimento 360° interno e externo.',
        'Inicie sempre pela Verificação 360° na 1ª Fase.',
        'POP-SAR-3201.1 • Item 3.3.1 (1ª Fase)',
        75,
        'safety'
      );
    }
    if (!this.flags.sceneSecured) {
      this.recordDeduction(
        'Omissão: Sinalização com cones e definição de zonas',
        'A via não foi sinalizada com cones nem delimitadas as Zonas Quente e Morna.',
        'Sinalize a via e delimite as zonas de trabalho logo na chegada.',
        'POP-SAR-3201.1 • Item 3.3.1 e 4 (Possibilidades de Erros)',
        75,
        'safety'
      );
    }
    if (!this.flags.accessBatDone) {
      this.recordDeduction(
        'Omissão: Gestão de painel, protetor de airbag e bateria',
        'Não foi realizado o desligamento da bateria/ignição nem proteção de airbag na 3ª Fase.',
        'Desconecte a bateria e instale protetor de airbag durante a Abertura de Acesso.',
        'POP-SAR-3201.1 • Item 3.3.3 (3ª Fase - Abertura de Acesso)',
        55,
        'safety'
      );
    }
    if (!this.flags.glassManaged) {
      this.recordDeduction(
        'Omissão: Gerenciamento preventivo de vidros',
        'Os vidros não foram gerenciados com lona de controle antes das manobras estruturais.',
        'Gerencie os vidros na 3ª Fase para evitar estilhaços descontrolados.',
        'POP-SAR-3201.1 • Item 2.2.4 e 3.3.3',
        45,
        'tech'
      );
    }
    if (!this.flags.stabSecondary) {
      this.recordDeduction(
        'Omissão: Estabilização Secundária',
        'A estabilização secundária antes dos cortes pesados não foi confirmada.',
        'Reforce a estabilização antes de iniciar a 5ª Fase (Criação de Espaço).',
        'POP-SAR-3201.1 • Item 3.3.3 e 3.3.4',
        45,
        'tech'
      );
    }

    const total = Math.round(
      this.pillars.safety + this.pillars.tech + this.pillars.aph + this.pillars.efficiency
    );

    let rank = 'C — Reprovado na Auditoria Doutrinária';
    if (total >= 950) rank = 'S — Padrão Instrutor CBMPR / Excelência Operacional';
    else if (total >= 800) rank = 'A — Operação Segura e Conforme POP-SAR-3201.1';
    else if (total >= 600) rank = 'B — Aprovado com Ressalvas Técnicas';

    return {
      total,
      rank,
      pillars: this.pillars,
      deductions: this.deductions,
      idealSequence: this.scenario.idealSequence,
      logs: this.logs
    };
  }
}
