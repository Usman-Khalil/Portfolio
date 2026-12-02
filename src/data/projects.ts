export interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  oneLineImpact: string;
  tags: string[];
  link: string;
  liveLink: string;
  heroImage?: string;
  problemStatement?: {
    text: string;
    stats: string[];
  };
  motivation?: string[];
  architecture?: {
    modules: { name: string; description: string }[];
  };
  aiEngineering?: {
    models: { name: string; purpose: string; optimization: string }[];
    mentions: string[];
  };
  datasetEngineering?: {
    description: string;
    stats: string[];
    visuals: string[];
  };
  metrics?: { name: string; result: string }[];
  innovations?: string[];
  uiuxScreens?: { name: string; image?: string; layout?: 'mobile' | 'desktop' }[];
  research?: {
    title: string;
    details: string[];
    abstract: string;
  };
  skills: string[];
  challenges?: string[];
  futureImprovements?: string[];
}

export const projects: Project[] = [
  {
    id: 'plants-vs-zombies',
    title: 'Plants Vs Zombies',
    type: 'Windows Tower-Defense Game',
    oneLineImpact: 'A modular C++ desktop game with SFML, real-time gameplay systems, and a complete Visual Studio build pipeline.',
    description: 'Developed a Plants vs. Zombies-style Windows tower-defense game in modern C++ using SFML. Implemented the game loop, asset loading, modular managers, spawning, collision detection, projectile physics, resource management, HUD, menus, and runtime asset packaging.',
    tags: ['C++', 'SFML', 'MSVC', 'Windows', 'OOP', 'Git', 'GitHub'],
    link: 'https://github.com/Usman-Khalil/PlantsVsZombies',
    liveLink: '#',
    heroImage: '/projects/plants-vs-zombies/interface.png',
    problemStatement: {
      text: 'Build a responsive desktop tower-defense game with maintainable systems for plants, zombies, projectiles, sun resources, waves, and the user interface.',
      stats: [
        'Modern C++ modular architecture',
        'SFML sprite rendering and asset loading',
        'Packaged DLL and runtime asset workflow'
      ]
    },
    motivation: [
      'Practice object-oriented system design.',
      'Build a complete real-time game loop.',
      'Integrate rendering, physics, audio, menus, and resource management.',
      'Create a maintainable MSVC and SFML project.'
    ],
    architecture: {
      modules: [
        { name: 'PlantManager', description: 'Controls plant spawning and plant state.' },
        { name: 'ZombieManager', description: 'Handles zombie spawning, AI, and movement.' },
        { name: 'BulletManager', description: 'Manages projectile physics and collisions.' },
        { name: 'SunManager', description: 'Coordinates resource collection and HUD updates.' }
      ]
    },
    metrics: [
      { name: 'Rendering', result: 'SFML Sprites' },
      { name: 'Language', result: 'Modern C++' },
      { name: 'Platform', result: 'Windows' },
      { name: 'Architecture', result: 'Modular OOP' }
    ],
    innovations: [
      'Separate managers for plants, zombies, bullets, and sun resources.',
      'Packaged SFML DLLs and runtime assets for easy execution.',
      'Responsive gameplay loop with menus, waves, and HUD integration.',
      'Maintained a Visual Studio build pipeline.'
    ],
    uiuxScreens: [
      { name: 'Main Menu', image: '/projects/plants-vs-zombies/main_menu.png', layout: 'desktop' },
      { name: 'Gameplay Interface', image: '/projects/plants-vs-zombies/interface.png', layout: 'desktop' },
      { name: 'Active Fight', image: '/projects/plants-vs-zombies/fight.png', layout: 'desktop' },
      { name: 'Player Defeat', image: '/projects/plants-vs-zombies/playerDead.png', layout: 'desktop' },
      { name: 'Game Over', image: '/projects/plants-vs-zombies/gameOver.png', layout: 'desktop' }
    ],
    skills: ['C++', 'SFML', 'MSVC', 'OOP', 'Collision Detection', 'Asset Management', 'Git'],
    challenges: [
      'Coordinate multiple gameplay managers while keeping game state synchronized.',
      'Package SFML dependencies and runtime assets for reliable Windows execution.',
      'Tune spawning, movement, projectile physics, and collision behavior.'
    ],
    futureImprovements: [
      'Additional plant and zombie variants.',
      'Improved balancing and wave configuration.',
      'Settings menu and persistent high scores.',
      'Expanded sound and visual effects.'
    ]
  },
  {
    id: 'masm-debugger',
    title: 'MASM Debugger Clone',
    type: 'C++ Virtual Machine & Debugger',
    oneLineImpact: 'A MASM-style virtual machine and command-driven debugger for stepwise assembly execution and low-level analysis.',
    description: 'Developed a MASM-style virtual machine and interactive debugger in C++. It emulates CPU registers, flags, and memory with hex-dump and editable memory views, plus assembler input, file-backed instruction persistence, execution tracing, and command-driven debugging.',
    tags: ['C++', 'MSVC', 'Assembler', 'Debugger', 'Memory', 'Git', 'GitHub'],
    link: 'https://github.com/Usman-Khalil',
    liveLink: '#',
    problemStatement: {
      text: 'Provide a practical environment for stepping through low-level instructions, inspecting memory, editing values, and understanding register and flag changes.',
      stats: [
        'Command-driven debugger shell',
        'Register and flag emulation',
        'Hex-dump and editable memory views'
      ]
    },
    motivation: [
      'Understand CPU execution at a low level.',
      'Build an interactive debugger and assembler workflow.',
      'Visualize register, flag, and memory changes.'
    ],
    architecture: {
      modules: [
        { name: 'Registers', description: 'Emulates CPU registers and state updates.' },
        { name: 'Memory', description: 'Provides memory storage, hex dumps, and editing.' },
        { name: 'Debugger', description: 'Processes commands and controls execution.' },
        { name: 'Instructions', description: 'Implements assembly input and instruction handling.' }
      ]
    },
    innovations: [
      'Interactive commands including dump, enter, fill, move, search, assemble, unassemble, and trace.',
      'Step-by-step execution with real-time register updates.',
      'File-backed instruction persistence through memory.txt.'
    ],
    uiuxScreens: [],
    skills: ['C++', 'MSVC', 'Assembler', 'CPU Registers', 'Memory Models', 'Debugging', 'Git'],
    challenges: [
      'Keep register, flag, memory, and instruction state synchronized.',
      'Translate debugger commands into predictable execution behavior.',
      'Persist instructions and execution state for repeated analysis.'
    ],
    futureImprovements: [
      'More complete instruction set coverage.',
      'Breakpoints and watch expressions.',
      'Improved command history and terminal interface.'
    ]
  }
];
