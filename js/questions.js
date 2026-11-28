const QUESTIONS = [
  // BÁSICO (1-6)
  {
    level: 'Básico',
    q: '1. Qual deve ser o posicionamento inicial da viatura ABTR ao chegar em uma ocorrência em rodovia?',
    options: [
      'Parar imediatamente ao lado da porta do motorista do veículo acidentado',
      'Estacionar em ângulo defensivo (efeito escudo) antes da cena, protegendo a guarnição do fluxo de tráfego',
      'Estacionar 200 metros à frente do acidente sem giroflex'
    ],
    answer: 1,
    explain: 'O posicionamento defensivo (efeito escudo) cria uma barreira física entre o tráfego e a zona de trabalho.'
  },
  {
    level: 'Básico',
    q: '2. O que define a Zona Quente em uma operação de salvamento veicular?',
    options: [
      'Local onde ficam curiosos e imprensa',
      'Área imediata ao redor do veículo acidentado onde ocorrem as manobras de estabilização, desencarceramento e APH',
      'Área exclusiva para estacionamento de viaturas de apoio'
    ],
    answer: 1,
    explain: 'Na Zona Quente permanecem apenas os militares estritamente necessários à operação e devidamente equipados.'
  },
  {
    level: 'Básico',
    q: '3. Qual é o principal objetivo do Dimensionamento 360° (Size-up) logo na chegada?',
    options: [
      'Identificar riscos ativos/ocultos, número de vítimas, posição do veículo e definir o plano tático antes de agir',
      'Escolher qual ferramenta hidráulica é mais pesada',
      'Preencher o relatório administrativo antes de socorrer'
    ],
    answer: 0,
    explain: 'O giro 360° revela vazamentos, fiação caída, vítimas ejetadas e deformações estruturais que mudam a tática.'
  },
  {
    level: 'Básico',
    q: '4. Qual conjunto de EPI é indispensável para os operadores na Zona Quente?',
    options: [
      'Apenas farda operacional comum e boné',
      'Capacete com viseira/óculos, balaclava, roupa de proteção adequada, luvas de resgate e botas com biqueira/palmilha',
      'Apenas luvas de procedimento látex'
    ],
    answer: 1,
    explain: 'Estilhaços de vidro, bordas cortantes e fluidos exigem proteção completa de cabeça, olhos, tronco, mãos e pés.'
  },
  {
    level: 'Básico',
    q: '5. Ao identificar vazamento de combustível sob o veículo, qual medida preventiva deve ser adotada?',
    options: [
      'Ignorar e iniciar imediatamente o corte com ferramentas',
      'Estabelecer linha de proteção pressurizada / aplicar manta de espuma LGE e eliminar fontes de ignição',
      'Jogar areia seca apenas dentro do porta-malas'
    ],
    answer: 1,
    explain: 'A espuma forma filme aquoso que suprime vapores inflamáveis, reduzindo drasticamente o risco de ignição.'
  },
  {
    level: 'Básico',
    q: '6. O que significa o termo "desencarcerar" na doutrina de salvamento veicular?',
    options: [
      'Puxar a vítima à força pelo braço sem mexer na lataria',
      'Remover ou afastar as ferragens ao redor da vítima, criando espaço seguro para a extração',
      'Rebocar o carro inteiro com a vítima ainda dentro'
    ],
    answer: 1,
    explain: 'A doutrina moderna busca tirar o carro de cima da vítima (criar espaço), e não forçar a vítima através de ferragens.'
  },

  // INTERMEDIÁRIO (7-12)
  {
    level: 'Intermediário',
    q: '7. Qual a diferença entre Estabilização Primária e Estabilização Secundária?',
    options: [
      'Primária impede movimentos imediatos para o acesso inicial; Secundária garante rigidez total antes de cortes pesados',
      'Não existe diferença entre elas',
      'Primária é feita apenas após a saída da vítima'
    ],
    answer: 0,
    explain: 'A estabilização evolui conforme a operação: primeiro trava oscilações para o socorrista entrar; depois reforça para cortes e expansões.'
  },
  {
    level: 'Intermediário',
    q: '8. Qual é o sistema indicado para estabilizar um veículo tombado lateralmente a 90 graus?',
    options: [
      'Apenas dois calços pequenos sob o pneu superior',
      'Escoras telescópicas/mecânicas associadas a cintas com catraca formando triângulo de sustentação',
      'Apoiar o carro apenas com o peso de dois militares'
    ],
    answer: 1,
    explain: 'Em tombamentos laterais (90°), o centro de gravidade é elevado e exige escoramento estrutural triangulado com cintas.'
  },
  {
    level: 'Intermediário',
    q: '9. Como se comportam os vidros temperados (laterais/traseiro) em comparação ao para-brisa laminado?',
    options: [
      'Temperados fragmentam-se em pequenos grânulos; laminados possuem película interna e exigem corte (serra sabre)',
      'Ambos quebram em pedaços grandes e pontiagudos',
      'O para-brisa estoura com um simples toque de punção'
    ],
    answer: 0,
    explain: 'Identificar o tipo de vidro define a ferramenta: punção no canto inferior para temperados; fita/corte para laminados.'
  },
  {
    level: 'Intermediário',
    q: '10. Qual cuidado é obrigatório antes de quebrar ou cortar qualquer vidro próximo à vítima?',
    options: [
      'Pedir para a vítima fechar apenas um olho',
      'Interpor manta/cobertor protetor rígido ou flexível entre o vidro e a vítima (e o socorrista interno)',
      'Acelerar o motor do veículo'
    ],
    answer: 1,
    explain: 'A proteção física evita lesões oculares, cortes faciais e aspiração de micropartículas de vidro.'
  },
  {
    level: 'Intermediário',
    q: '11. Por que desconectar a bateria 12V não elimina imediatamente o risco de disparo dos airbags?',
    options: [
      'Porque os módulos possuem capacitores que mantêm carga residual por alguns minutos após o corte',
      'Porque airbags funcionam a ar comprimido externo',
      'Porque o cabo positivo nunca conduz energia'
    ],
    answer: 0,
    explain: 'Mesmo sem bateria 12V, respeita-se o tempo de descarga dos capacitores e evita-se a zona de deflagração frontal/lateral.'
  },
  {
    level: 'Intermediário',
    q: '12. Em um veículo capotado (180°, rodas para cima), onde costumam ser posicionados os calços escalonados?',
    options: [
      'Apenas sobre os pneus voltados para o céu',
      'Nos vazios entre o teto/colunas e o solo, preenchendo o espaço sob o capô/porta-malas para evitar gangorra',
      'Dentro do escapamento'
    ],
    answer: 1,
    explain: 'Preencher os vãos estruturais impede que o veículo bascule quando o peso se desloca durante o corte.'
  },

  // AVANÇADO (13-18)
  {
    level: 'Avançado',
    q: '13. Quando se deve optar pela Extração Rápida em vez da Extração Controlada?',
    options: [
      'Sempre que a equipe quiser terminar o turno mais cedo',
      'Quando há risco iminente na cena (fogo/colapso) ou vítima instável/crítica que necessita transporte imediato',
      'Apenas quando o veículo não sofreu nenhum dano'
    ],
    answer: 1,
    explain: 'Vítima crítica ou ameaça imediata à vida prioriza velocidade com restrição manual da coluna sobre manobras demoradas.'
  },
  {
    level: 'Avançado',
    q: '14. O que consiste a técnica "Peel & Peek" (descascar e olhar)?',
    options: [
      'Remover o acabamento plástico interno das colunas antes de cortar para localizar cilindros de airbag e pré-tensionadores',
      'Lavar a pintura do carro com água pressurizada',
      'Retirar os pneus antes de estabilizar'
    ],
    answer: 0,
    explain: 'Cortar diretamente um cilindro de gás de airbag de cortina pode provocar explosão e projeção de estilhaços metálicos.'
  },
  {
    level: 'Avançado',
    q: '15. Qual a técnica mais eficiente para abrir uma porta travada por impacto frontal?',
    options: [
      'Bater com marreta no meio da lataria',
      'Criar ponto de apoio e atacar pelo lado das dobradiças ou pelo pino da fechadura (conforme deformação) com alargador',
      'Puxar a maçaneta plástica com corda'
    ],
    answer: 1,
    explain: 'Atacar as dobradiças ou a fechadura explora os pontos estruturais de fixação da porta com máxima eficiência.'
  },
  {
    level: 'Avançado',
    q: '16. Para que serve a manobra de Elevação de Painel (Dash Lift) com cilindro extensor (Ram)?',
    options: [
      'Abrir o porta-malas emperrado',
      'Afastar o painel frontal que comprime pelve, fêmur ou pés da vítima após cortes de alívio na base da coluna A',
      'Levantar o veículo inteiro do chão'
    ],
    answer: 1,
    explain: 'Com base sólida na coluna B e corte de alívio na coluna A inferior, o cilindro empurra o painel para frente e para cima.'
  },
  {
    level: 'Avançado',
    q: '17. Durante o uso do cortador hidráulico, o que o operador deve observar nas lâminas?',
    options: [
      'Manter o corte perpendicular (90°) à coluna e interromper imediatamente se as lâminas começarem a torcer/abrir demais',
      'Forçar o giro da ferramenta com o corpo enquanto corta',
      'Posicionar as mãos entre as lâminas para guiar'
    ],
    answer: 0,
    explain: 'Torção excessiva pode romper as lâminas sob alta pressão hidráulica, gerando projeção perigosa.'
  },
  {
    level: 'Avançado',
    q: '18. Em que consiste o Rebatimento Total de Teto (Roof Flap)?',
    options: [
      'Cortar colunas A, B e C de ambos os lados e remover completamente o teto da cena',
      'Cortar colunas de um lado e fazer corte de alívio no teto do lado oposto para dobrá-lo como dobradiça',
      'Afundar o teto para dentro da cabine'
    ],
    answer: 1,
    explain: 'O rebatimento parcial cria uma dobradiça natural no próprio teto, abrindo acesso vertical amplo com menos cortes.'
  },

  // ESPECIALISTA (19-24)
  {
    level: 'Especialista',
    q: '19. Como são identificados os cabos de Alta Tensão (400V a 800V) em veículos híbridos e elétricos?',
    options: [
      'Cor laranja vibrante (e azul em sistemas intermediários), nunca devendo ser cortados',
      'Sempre pintados de verde-limão',
      'Não possuem isolamento diferenciado'
    ],
    answer: 0,
    explain: 'A norma automotiva padroniza o revestimento laranja para condutores de alta tensão.'
  },
  {
    level: 'Especialista',
    q: '20. Por que a chave presencial (keyless) de um carro elétrico/híbrido deve ser afastada a mais de 5 metros?',
    options: [
      'Para evitar que o carro ligue automaticamente ou mantenha o sistema "Ready" energizado durante o resgate',
      'Para economizar a bateria do controle remoto',
      'Para destravar o freio de estacionamento'
    ],
    answer: 0,
    explain: 'Enquanto a chave estiver no raio de detecção, o veículo pode permanecer pronto para tração silenciosa.'
  },
  {
    level: 'Especialista',
    q: '21. Qual o desafio imposto pelos aços de ultra-alta resistência (UHSS / Boro) nas colunas modernas?',
    options: [
      'São muito moles e dobram com a mão',
      'Podem exceder a capacidade de corte de ferramentas antigas, exigindo ataque nos pontos de menor seção ou técnicas alternativas',
      'Dissolvem em contato com água'
    ],
    answer: 1,
    explain: 'Reforços de Boro exigem lâminas modernas de alta capacidade e escolha estratégica do ponto de corte (próximo ao teto/base).'
  },
  {
    level: 'Especialista',
    q: '22. O que caracteriza o embalamamento térmico (Thermal Runaway) em baterias de íons de lítio?',
    options: [
      'Resfriamento rápido da bateria sem riscos',
      'Reação exotérmica em cadeia com liberação de gases tóxicos/inflamáveis, calor intenso e risco de reignição horas depois',
      'Descarga limpa sem emissão de fumaça'
    ],
    answer: 1,
    explain: 'Exige monitoramento térmico contínuo, resfriamento abundante e vigilância mesmo após a extinção aparente das chamas.'
  },
  {
    level: 'Especialista',
    q: '23. O que é a Extração em Ângulo Zero (Plano Reto)?',
    options: [
      'Girar a vítima 90° dentro do banco antes de colocá-la na prancha',
      'Retirar a vítima deslizando-a no alinhamento natural da coluna vertebral (ex.: pelo vidro traseiro ou teto rebatido), evitando torções',
      'Levantar a vítima apenas pelos ombros'
    ],
    answer: 1,
    explain: 'O ângulo zero minimiza movimentos rotacionais e laterais da coluna vertebral durante a passagem para a prancha.'
  },
  {
    level: 'Especialista',
    q: '24. Em uma colisão múltipla com várias vítimas encarceradas, qual ferramenta organiza a ordem de desencarceramento?',
    options: [
      'Atender sempre o carro mais próximo da viatura primeiro',
      'Aplicar triagem START/tática integrada ao grau de encarceramento para priorizar vítimas críticas recuperáveis',
      'Extrair primeiro quem estiver gritando mais alto'
    ],
    answer: 1,
    explain: 'Vítimas silenciosas em choque grave têm prioridade sobre vítimas barulhentas com lesões leves.'
  }
];
