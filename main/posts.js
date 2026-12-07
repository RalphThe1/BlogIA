const POSTS = [
  /* ============================================================
   REGISTO DE PROGRESSO DO PROJETO SURVIVOR-BOT
   ============================================================ */
  {
    semana: 7,
    titulo: "Depuração da IA no Mundo Real, Behavioral Checklist e Níveis de Teste Controlados",
    data: "30 de novembro a 4 de dezembro de 2026",
    objetivos: [
      { texto: "Correção da paragem prematura na borda das plantas com rotina de encaixe da pinça", feito: true },
      { texto: "Eliminação de falsos positivos nas divisórias vermelhas do tabuleiro de 31,5 cm", feito: true },
      { texto: "Resolução do loop infinito de entrada/saída na Nave-Mãe (5,5) sem planta", feito: true },
      { texto: "Definição da Behavioral Checklist e criação de 5 Níveis de Teste Controlado", feito: true },
      { texto: "Integração da camada visual de cores no simulador 6x6", feito: false }
    ],
    descricao:
      "Com o robô a deslocar-se e a rodar de forma consistente no tabuleiro de casas de 31,5 cm × 31,5 cm, os testes físicos reais revelaram três comportamentos emergentes inesperados na interação entre os sensores e o planeador A*:\n\n" +
      "1. Paragem prematura na borda da planta: Ao mover o sensor de cor para a frente com travagem imediata, o robô parava assim que tocava na margem da cartolina verde, fechando a pinça no vazio antes de alcançar a caixa LEGO. Implementámos a rotina avancar_encaixe() para avançar alguns centímetros extra até centrar a caixa na pinça antes de fechar.\n" +
      "2. Falsos positivos nas linhas da grelha: No tabuleiro maior, as linhas divisórias vermelhas disparavam alertas de colisão durante o sweep ultrassónico. Separámos a deteção de inimigos exclusivamente para o sensor ultrassónico e filtrámos a leitura de cor apenas para os objetivos no centro das casas.\n" +
      "3. Loop na Nave-Mãe (5,5) sem planta: Quando o robô não carregava nenhuma planta e o radar detetava perigo, a heurística de evasão atribuía bónus máximo à célula (5,5), gerando um ciclo infinito de entrada e saída. Bloqueámos o acesso a GOAL_POS enquanto carregando_item == False e penalizámos o regresso imediato à penúltima posição.\n\n" +
      "Para estruturar a reta final antes da defesa, definimos uma Behavioral Checklist rigorosa e criámos 5 Níveis de Teste Controlado (odometria com obstáculos fixos, circuito de cartolinas, travagem reativa por radar, combate com Taser/revista e teste anti-loop), replicando também as cores no simulador para validar cada cenário.",
    fotos: [
      {
        ficheiro: "teste_encaixe_planta.jpg",
        legenda: "Calibração do Encaixe: Ajuste do avanço extra após deteção do verde para centrar a caixa LEGO na pinça."
      },
      {
        ficheiro: "tabuleiro_31_5cm.jpg",
        legenda: "Novo Tabuleiro 6x6 (31,5 cm): Adaptação das distâncias de radar e odometria às dimensões finais da grelha."
      }
    ]
  },
  {
    semana: 6,
    titulo: "Transição para o Mundo Real: Adaptação Física ao Tabuleiro 6x6 e Hardware EV3",
    data: "23 de novembro a 27 de novembro de 2026",
    objetivos: [
      { texto: "Construção física das peças de jogo em LEGO (Plantas de 3 cm vs. Inimigos de 18 cm)", feito: true },
      { texto: "Reposicionamento do sensor de cor para a frente do chassis junto à pinça", feito: true },
      { texto: "Otimização do sweep ultrassónico nas extremidades do tabuleiro (menor ângulo de rotação)", feito: true },
      { texto: "Fixação das marcas coloridas no tabuleiro e afinação do spin-turn com giroscópio", feito: true },
      { texto: "Implementação do menu interativo de escolha de dificuldade no ecrã LCD do EV3", feito: true }
    ],
    descricao:
      "Nesta semana iniciámos a transição completa do simulador para o tabuleiro físico com o bloco EV3 a correr Pybricks MicroPython. O contacto com o mundo real obrigou a várias adaptações mecânicas e de perceção sensorial para garantir leituras fiáveis:\n\n" +
      "• Diferenciação volumétrica em LEGO: Como o sensor ultrassónico (Port.S4) mede apenas distância, construímos as Plantas como caixas baixas e leves (~3 cm de altura) sobre cartolina verde e os Robôs Anti-Vida como torres planas altas (~18 cm) sobre cartolina vermelha. Desta forma, o feixe ultrassónico passa por cima das plantas sem gerar falsos obstáculos e deteta apenas os inimigos nas casas adjacentes.\n" +
      "• Sensor de cor na frente: Inicialmente instalado na traseira, o sensor de cor (Port.S3) detetava as casas tarde demais, fazendo a pinça empurrar a planta antes de fechar. Reposicionámos o sensor na frente para leitura imediata.\n" +
      "• Estabilidade nas rotações e diagnósticos: Fixámos as cartolinas ao tabuleiro com fita de pintor para evitar derrapagem das lagartas nas viragens de 90°, otimizámos o sweep do radar para rodar apenas para direções válidas dentro da grelha e resolvemos uma falha física de ligação (OSError: EIO na Port.B).",
    fotos: [
      {
        ficheiro: "pecas_lego_planta_inimigo.jpg",
        legenda: "Peças Físicas em LEGO: Caixa baixa da Planta (3 cm) vs. Torre plana do Robô Anti-Vida (18 cm) para leitura ultrassónica."
      },
      {
        ficheiro: "sensor_cor_frente.jpg",
        legenda: "Reposicionamento de Sensores: Sensor de cor instalado na frente junto à pinça de recolha."
      },
      {
        ficheiro: "menu_lcd_ev3.jpg",
        legenda: "Interface no Bloco EV3: Menu interativo no ecrã LCD para seleção do nível de dificuldade antes do arranque."
      }
    ]
  },
  {
    semana: 5,
    titulo: "Redesign do Robô, Desafios da Garra e Otimização de Ligações",
    data: "16 de novembro a 20 de novembro de 2026",
    objetivos: [
      { texto: "Redesign estrutural do robô para otimizar o formato e agilidade", feito: true },
      { texto: "Montagem e posterior desmontagem de um protótipo de garra por incompatibilidade com as lagartas", feito: true },
      { texto: "Desenvolvimento de uma solução de recolha mais eficiente e integrada no chassis", feito: true },
      { texto: "Revisão e arrumação de toda a cablagem e do sistema de fixação do bloco EV3 (brick)", feito: true },
      { texto: "Instalação e calibração definitiva do sensor ecolocalizador (ultrassónico)", feito: true }
    ],
    descricao:
      "Esta semana foi de intensa resolução de problemas físicos e otimização mecânica. Iniciámos com um redesign geral do robô para o tornar mais compacto e adaptado ao tabuleiro. No entanto, o nosso maior desafio surgiu com o protótipo da garra: após a montagem, percebemos que o seu curso e largura batiam constantemente nas lagartas triangulares, impedindo a locomoção e comprometendo a integridade das peças.\n\n" +
      "Face a isto, tomámos a decisão de desmontar a garra original e projetar um mecanismo de recolha muito mais eficiente, totalmente alinhado com o formato do robô e sem interferência na tração. " +
      "Aproveitámos esta intervenção profunda para rever por completo as ligações dos cabos, que estavam demasiado expostas, e reforçar a forma como o bloco EV3 (brick) está preso ao chassis, garantindo que não se solta com as vibrações.\n\n" +
      "Por fim, definimos e fixámos a localização do ecolocalizador (sensor ultrassónico) na parte frontal, agora protegido mas com campo de visão desimpedidos para mapear o ambiente. Como bónus (e para manter a sanidade da equipa enquanto se reescrevia o código), contámos com a ajuda de um programador muito especial e 'crocante' no laboratório!",
    fotos: [
      { 
        ficheiro: "redesign_ajuste_chassis.jpg", 
        legenda: "O Novo Redesign: Robô mais compacto, com a cablagem revista e o ecolocalizador (sensor ultrassónico) em posição de destaque na frente."
      },
      { 
        ficheiro: "revisao_garra_e_cabos.jpg", 
        legenda: "Detalhe Frontal e Inferior: Nova estrutura de recolha integrada após a desmontagem da garra antiga, livre de interferências com as lagartas."
      },
      { 
        ficheiro: "posicionamento_lateral.jpg", 
        legenda: "Vista de Perfil: Ajustes nas lagartas e no alinhamento do chassis para acomodar o redesign."
      },
      { 
        ficheiro: "organizacao_traseira.jpg", 
        legenda: "Vista Traseira: Revisão das ligações de cabos e reforço da fixação do brick EV3."
      },
      { 
        ficheiro: "pormenor_mecanismo.jpg", 
        legenda: "Detalhe de Engrenagens: Otimização do espaço interno para evitar que os mecanismos batam nas lagartas."
      },
      { 
        ficheiro: "vista_lateral_superior.jpg", 
        legenda: "Vista Superior Lateral: Ajustes finais na estrutura para garantir estabilidade e proteção dos sensores."
      },
      { 
        ficheiro: "pormenor_mecanismo_lagartas.jpg", 
        legenda: "Detalhe das Lagartas: Vista final das lagartas após pequenos ajustes para melhor encaixe dos módulo principal."
      },
      { 
        ficheiro: "bastidores_programacao_camarao.jpg", 
        legenda: "A piada da semana: O nosso 'especialista' de apoio (um camarão de LEGO) a rever e a escrever o código no portátil enquanto nós redesenhávamos a mecânica!"
      }
    ]
  },
  {
    semana: 4,
    titulo: "Arquitetura de IA, Modelo Probabilístico (Markov), Planeamento A* e Simulador 6x6",
    data: "9 de novembro a 13 de novembro de 2026",
    objetivos: [
      { texto: "Implementação da arquitetura modular em Python (WorldModel, Planner e Simulador)", feito: true },
      { texto: "Modelação de incerteza espacial dos Robôs Anti-Vida com difusão de Markov e Radar EM", feito: true },
      { texto: "Desenvolvimento do algoritmo de pesquisa A* ponderado pelo risco e custo de rotação", feito: true },
      { texto: "Integração de comportamento adversário coordenado (Blinky + Pinky) e 4 modos de dificuldade", feito: true },
      { texto: "Validação estatística através de benchmark automatizado (400 simulações)", feito: true }
    ],
    descricao:
      "Nesta quarta semana transitámos da construção física para o desenvolvimento do núcleo de Inteligência Artificial do Survivor-Bot. " +
      "Antes de implementar a lógica no bloco EV3, construímos um simulador completo em Python da grelha 6x6 para testar e validar os algoritmos de perceção, inferência e planeamento sob incerteza.\n\n" +
      "A arquitetura foi dividida em dois módulos principais:\n" +
      "• WorldModel (Representação de Conhecimento): Mantém um mapa de crenças probabilísticas sobre a localização dos Robôs Anti-Vida. Sempre que o Radar Eletromagnético (alcance Manhattan <= 2) ou a visão ortogonal detetam ou descartam ameaças, o modelo atualiza as probabilidades e propaga o movimento esperado dos inimigos através de um filtro de Markov.\n" +
      "• Planner (Pesquisa e Decisão Tática): Utiliza uma variante do algoritmo A* onde o custo de cada célula combina a distância de Manhattan, o número de rotações de 90° (penalizando curvas desnecessárias no EV3), o histórico de visitas e o risco probabilístico de colisão. O agente decide dinamicamente entre avançar 1 ou 2 casas por turno, ativar travagem preventiva por radar, disparar o Taser cirúrgico (alcance adjacente com 100% de precisão), revistar robôs atordoados ou acionar o EMP direcional em 360°.\n\n" +
      "Para testar a robustez do agente, implementámos 4 níveis de dificuldade (Fácil, Médio, Difícil e Caos), incluindo perseguição coordenada inspirada no Pac-Man (um robô em perseguição direta e outro em emboscada 2 casas à frente da orientação do Survivor quando o alarme dispara).\n\n" +
      "Resultados do Benchmark (100 simulações por modo):\n" +
      "• Modo Fácil: 81% Vitórias | 10% Capturado | 9% Timeout | Média: 24.1 turnos | Precisão Taser: 100%\n" +
      "• Modo Médio: 53% Vitórias | 33% Capturado | 14% Timeout | Média: 22.5 turnos | Precisão Taser: 100%\n" +
      "• Modo Difícil: 12% Vitórias | 72% Capturado | 16% Timeout | Média: 23.2 turnos | Precisão Taser: 100%\n" +
      "• Modo Caos: 20% Vitórias | 79% Capturado | 1% Timeout | Média: 21.1 turnos | Precisão Taser: 100%",
    graficos: [
      {
        tipo: "diagrama_arquitetura",
        titulo: "Arquitetura de Decisão do Survivor-Bot (Ciclo por Turno)",
        legenda: "Arquitetura de Software: Ciclo de perceção, atualização de crenças (WorldModel) e planeamento A*."
      },
      {
        tipo: "mapa_astar",
        titulo: "Planeamento A* Ponderado pelo Risco e Custo de Rotação",
        legenda: "Modelo de Pesquisa A*: Contorno da zona de probabilidade de Markov (vermelho) e minimização de curvas."
      },
      {
        tipo: "barras_empilhadas",
        titulo: "Benchmark Survivor-Bot — 100 Simulações por Dificuldade",
        subtitulo: "Precisão do Taser: 100.0% em todos os modos | Tabuleiro 6x6",
        series: [
          { nome: "Vitórias (%)", cor: "#22c55e" },
          { nome: "Capturado (%)", cor: "#ef4444" },
          { nome: "Timeout (%)", cor: "#f59e0b" }
        ],
        linhas: [
          { label: "Modo Fácil",   valores: [81, 10, 9],  extra: "Média: 24.1 turnos" },
          { label: "Modo Médio",   valores: [53, 33, 14], extra: "Média: 22.5 turnos" },
          { label: "Modo Difícil", valores: [12, 72, 16], extra: "Média: 23.2 turnos" },
          { label: "Modo Caos",    valores: [20, 79, 1],  extra: "Média: 21.1 turnos" }
        ],
        legenda: "Benchmark Estatístico (400 jogos): Comparação de taxas de vitória, captura e turnos médios por dificuldade."
      }
    ],
    fotos: [
      {
        ficheiro: "simulacao_terminal_vitoria.png",
        legenda: "Simulador 6x6 em Execução: Navegação tática, uso de Taser/EMP e entrega das plantas na Nave-Mãe."
      },
      { 
        ficheiro: "simulacao_terminal_derrota.png", 
        legenda: "Simulador 6x6 em Execução: Na qual nao foi possível o Survivor-Bot escapar dos Robôs Anti-Vida e foi capturado." 
      }
    ]
  },
  {
    semana: 3,
    titulo: "Reestruturação da Base, Integração Completa do EV3 e Primeiros Testes no Tabuleiro",
    data: "2 de novembro a 6 de novembro de 2026",
    objetivos: [
      { texto: "Reformulação da base física devido a incompatibilidades de encaixe do bloco EV3", feito: true },
      { texto: "Fixação definitiva do bloco EV3 com distribuição equilibrada de peso", feito: true },
      { texto: "Conexão e cablagem de todos os motores e sensores ao EV3", feito: true },
      { texto: "Primeiros testes de locomoção e rotação em grelha 6x6 (com registo de vídeo)", feito: true },
      { texto: "Ajuste fino dos parâmetros de travagem e viragens de 90°", feito: true }
    ],
    descricao:
      "Durante esta semana enfrentámos o desafio de ter de reformular a base física do robô. " +
      "Devido a problemas de estabilidade e ao encaixe do próprio bloco (brick) EV3 na estrutura anterior, optámos por reconstruir o chassis, garantindo que o tijolo programável ficasse perfeitamente ancorado e com acesso direto às portas de ligação.\n\n" +
      "Após a conclusão da montagem, estabelecemos todas as ligações de cablagem entre os motores, sensores e o EV3. " +
      "Realizámos com sucesso os primeiros testes práticos de navegação no tabuleiro 6x6, onde se comprovou a excelente mobilidade do robô ao realizar avanços de casa em casa e rotações precisas sobre a grelha.",
    fotos: [
      { 
        ficheiro: "ev3_acoplado_frente.jpg", 
        legenda: "Estrutura Frontal Final: Bloco EV3 totalmente integrado acima do módulo de sensores." 
      },
      { 
        ficheiro: "ev3_acoplado_perfil_esquerdo.jpg", 
        legenda: "Vista de Perfil Esquerdo: Alinhamento da tração de lagartas com a passagem dos cabos de dados." 
      },
      { 
        ficheiro: "ev3_acoplado_perfil_direito.jpg", 
        legenda: "Vista de Perfil Direito: Fixação firme do brick no chassis reconstruído para evitar desequilíbrios." 
      },
      { 
        ficheiro: "ev3_acoplado_traseira.jpg", 
        legenda: "Vista Traseira/Superior: Organização da cablagem ligada às portas de motores e sensores do EV3." 
      },
      { 
        ficheiro: "ev3_acoplado_baixo.jpg", 
        legenda: "Vista Inferior: Base do robô reforçada para resistir aos esforços mecânicos." 
      },
      { 
        ficheiro: "logica_base_movimentacao.jpg", 
        legenda: "Logica de Movimentação: Diagrama usando os blocos de progamação disponiblizados pela LEGO Mindstorms EV3." 
      }
    ],
    videos: [
      { 
        ficheiro: "teste_tracao.mp4", 
        legenda: "Teste de Arranque e Movimento Retilíneo: Verificação da tração de lagartas na grelha." 
      },
      { 
        ficheiro: "teste_rotacao.mp4", 
        legenda: "Teste de Rotação em Eixo: Manobra de viragem de 90° sobre a interseção do tabuleiro." 
      },
      { 
        ficheiro: "teste_movimentacao_basica.mp4", 
        legenda: "Navegação Contínua: Teste prático de deslocação entre células do tabuleiro de jogo." 
      }
    ],
  },
  {
    semana: "2.2",
    titulo: "Integração do Suporte Superior e Instalação Definitiva do Bloco de Sensores",
    data: "26 de outubro a 30 de outubro de 2026",
    objetivos: [
      { texto: "Montagem do suporte físico superior para encaixe e fixação do bloco EV3", feito: true },
      { texto: "Instalação do módulo frontal de sensores (Ultrassónico, Giroscópico e Toque)", feito: true },
      { texto: "Alinhamento das portas de ligação e arrumação dos pontos de fiação", feito: true },
      { texto: "Conceção estética e física da cabeça do robô (WALL-E)", feito: true },
      { texto: "Definição do ecossistema de software e linguagens de programação a utilizar", feito: true }
    ],
    descricao:
      "Nesta segunda fase da Semana 2, concretizámos a montagem do suporte superior do chassis, criando uma plataforma estável e segura para acoplar o tijolo programável EV3.\n\n" +
      "Além disso, fixámos na parte frontal o módulo principal de sensores, integrando o Sensor Ultrassónico centralmente ladeado pelos Sensores de Toque e o Sensor Giroscópico. " +
      "Esta configuração garante excelente visibilidade frontal e facilidade no encaminhamento dos cabos para as respetivas portas de entrada do EV3.\n\n" +
      "Com a estrutura do corpo praticamente concluída, o próximo passo centra-se no desenho da cabeça inspirada no WALL-E e na tomada de decisão sobre a stack de software a implementar.",
    fotos: [
      { 
        ficheiro: "suporte_ev3_e_sensores_frente.jpg", 
        legenda: "Módulo Frontal de Sensores: Sensor Ultrassónico central, Sensores de Toque e Giroscópio integrados." 
      },
      { 
        ficheiro: "suporte_ev3_e_sensores_perspectiva.jpg", 
        legenda: "Perspectiva Frontal/Lateral: Estrutura do suporte superior para acoplamento do tijolo EV3." 
      },
      { 
        ficheiro: "suporte_ev3_e_sensores_tras.jpg", 
        legenda: "Vista Posterior do Suporte: Disposição das portas de ligação dos sensores e passagem de fiação." 
      },
      { 
        ficheiro: "suporte_ev3_superior.jpg", 
        legenda: "Plataforma Superior do Chassis: Base reforçada com travamentos Technic para suporte do bloco EV3." 
      },
      { 
        ficheiro: "vista_topo_estrutura_completa.jpg", 
        legenda: "Vista Superior Geral: Alinhamento das lagartas com o torso e o novo módulo de suporte." 
      },
      { 
        ficheiro: "vista_baixo_estrutura.jpg", 
        legenda: "Vista Inferior: Reforços estruturais inferiores e alinhamento dos motores de tração." 
      }
    ],
  },
  {
    semana: "2.1",
    titulo: "Construção do Torso, Fixação dos Motores e Reorganização dos Sensores",
    data: "26 de outubro a 30 de outubro de 2026",
    objetivos: [
      { texto: "Montagem do torso do robô (painéis frontal e traseiro)", feito: true },
      { texto: "Fixação definitiva dos servomotores de tração na estrutura", feito: true },
      { texto: "Ajuste e reposicionamento estratégico dos sensores na base", feito: true }
    ],
    descricao:
      "Avançámos significativamente na construção física do robô durante esta fase inicial da semana. " +
      "Concentrámo-nos no desenvolvimento do torso do WALL-E, construindo com sucesso as estruturas principal, frontal e traseira.\n\n" +
      "Os servomotores de tração já se encontram oficialmente fixos de forma sólida ao chassis. " +
      "Aproveitámos também esta fase para reavaliar a disposição do hardware e mudar a posição de alguns sensores, garantindo melhores leituras e menor interferência durante a navegação.",
    fotos: [
      { 
        ficheiro: "frente_final.jpg", 
        legenda: "Estrutura Frontal do Torso: Detalhe do chassis com motores integrados e suporte reforçado." 
      },
      { 
        ficheiro: "frente_final_angulo2.jpg", 
        legenda: "Vista Frontal Alternativa: Alinhamento das lagartas e alocação de espaço para os componentes." 
      },
      { 
        ficheiro: "tras_final.jpg", 
        legenda: "Parte Traseira Concluída: Grelha estrutural e fecho do torso para maior rigidez." 
      },
      { 
        ficheiro: "tras_final_angulo2.jpg", 
        legenda: "Perspectiva Traseira/Superior: Posicionamento dos motores e passagens para fiação." 
      },
      { 
        ficheiro: "vista_baixo_construcao.jpg", 
        legenda: "Vista Inferior do Chassis: Disposição interna dos sensores e ponto de fixação central." 
      },
      { 
        ficheiro: "vista_cima_final.jpg", 
        legenda: "Vista Superior da Base: Área reservada para a montagem futura do bloco EV3 e da cabeça." 
      }
    ],
  },
  {
    semana: "1.2",
    titulo: "Storytelling WALL-E e Montagem das Lagartas de Tração",
    data: "19 de outubro a 23 de outubro de 2026",
    objetivos: [
      { texto: "Reinterpretação da narrativa: transição para temática WALL-E, robôs patrulha e recolha de plantas", feito: true },
      { texto: "Conceção e montagem do sistema de tração por lagartas triangulares", feito: true },
      { texto: "Testes práticos de resistência e mobilidade das lagartas", feito: true }
    ],
    descricao:
      "Para dar uma identidade única ao projeto, decidimos adaptar o cenário original do enunciado para o universo do WALL-E!\n\n" +
      "Em vez da temática tradicional de zombies e peças de mota, o nosso robô assume o papel de um explorador num planeta deserto. " +
      "O objetivo passa por usar algoritmos de IA para navegar no tabuleiro 6x6, evitar robôs patrulha (antigos zombies) e recolher plantas para salvar a Terra.\n\n" +
      "Inspirados no próprio WALL-E, desenhámos e montámos um sistema de tração com lagartas em formato triangular. " +
      "Esta estrutura física já se encontra totalmente montada e testada, garantindo elevada estabilidade e aderência.",
    fotos: [
      { 
        ficheiro: "lagarta-triangular-angulo1.jpg", 
        legenda: "Estrutura de Lagartas Triangulares: Design robusto e funcional inspirado no robô WALL-E." 
      },
      { 
        ficheiro: "lagarta-triangular-perspectiva.jpg", 
        legenda: "Perspectiva de Montagem: Testes de encaixe dos eixos Technic e módulos de lagarta." 
      }
    ],
  },
  {
    semana: "1.1",
    titulo: "Análise do Enunciado, Inventário de Hardware e Início da Base Física",
    data: "19 de outubro a 23 de outubro de 2026",
    objetivos: [
      { texto: "Análise detalhada do enunciado e requisitos do projeto Survivor-Bot", feito: true },
      { texto: "Inventariação e teste dos motores e sensores recebidos no kit", feito: true },
      { texto: "Planificação da estrutura física e início da montagem da base de tração (2 motores + roda caster)", feito: true }
    ],
    descricao:
      "Arrancamos com a disciplina de Inteligência Artificial analisando o enunciado do 'Survivor-Bot'[cite: 1]. " +
      "Compreendemos as regras do jogo por turnos num tabuleiro 6x6, os papéis do Survivor-Bot, Mota e Zombies, bem como as mecânicas de alarme e cheiro[cite: 1, 2].\n\n" +
      "Paralelamente, fizemos a triagem de todo o hardware fornecido (componentes LEGO Mindstorms EV3). " +
      "Identificámos os servomotores, o sensor giroscópico, o sensor ultrassónico, o sensor de cor/luz e os botões de toque.\n\n" +
      "Iniciamos também a planificação da estrutura física do robô: desenhámos a base diferencial equipada com 2 Servomotores Grandes para a tração e 1 Roda Esférica Caster para apoio e estabilização de movimento.",
    fotos: [
      { 
        ficheiro: "motor-grande.jpg", 
        legenda: "Servomotor Grande EV3 (x2): Responsável pela tração e movimento exato das rodas." 
      },
      { 
        ficheiro: "motor-pequeno.jpg", 
        legenda: "Servomotor Pequeno EV3 (x1): Responsável por pecas que não requerem tanta potência." 
      },
      { 
        ficheiro: "roda-caster.jpg", 
        legenda: "Esfera Caster (Roda de Apoio): Dá equilíbrio à base e permite virar 360° no próprio eixo." 
      },
      { 
        ficheiro: "sensor-giroscopio.jpg", 
        legenda: "Sensor Giroscópico: Mede a rotação do robô para garantir viragens perfeitas de 90°." 
      },
      { 
        ficheiro: "sensor-ultrassons.jpg", 
        legenda: "Sensor de Ultrassons: Usado para medir distâncias e simular o reconhecimento / binóculos." 
      },
      { 
        ficheiro: "sensor-cor.jpg", 
        legenda: "Sensor de Cor: Permite detetar as linhas ou casas marcadas no chão do tabuleiro 6x6." 
      },
      { 
        ficheiro: "sensor-toque.jpg", 
        legenda: "Sensor de Toque (x2): Botão mecânico para contacto físico ou confirmação de ações." 
      }
    ],
  }
];