import {
  frontend,
  backend,
  ux,
  prototyping,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  git,
  figma,
  docker,
  postgresql,
  rubyrails,
  graphql,
  Nulo,
  Astro,
  Tank,
  Realities,
  PaintWar,
  space,
  caju,
  sainte,
  inflexsys,
  fishing,
  tsp,
} from '../assets';

export const navLinks = [
  { id: 'about', title: { fr: 'À propos', en: 'About' } },
  { id: 'projects', title: { fr: 'Projets', en: 'Projects' } },
  { id: 'work', title: { fr: 'Parcours', en: 'Journey' } },
  { id: 'contact', title: { fr: 'Contact', en: 'Contact' } },
];

const services = [
  {
    title: 'Frontend Developer',
    icon: frontend,
  },
  {
    title: 'Backend Developer',
    icon: backend,
  },
  {
    title: 'UI/UX Design',
    icon: ux,
  },
  {
    title: 'Software Prototyping',
    icon: prototyping,
  },
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Redux Toolkit',
    icon: redux,
  },
  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'Rails',
    icon: rubyrails,
  },
  {
    name: 'graphql',
    icon: graphql,
  },
  {
    name: 'postgresql',
    icon: postgresql,
  },
  {
    name: 'git',
    icon: git,
  },
  {
    name: 'figma',
    icon: figma,
  },
  {
    name: 'docker',
    icon: docker,
  },
];

const experiences = [
  {
    title: { fr: 'Classes préparatoires PCSI / PC', en: 'Classes préparatoires PCSI / PC' },
    company_name: { fr: 'Lycée Camille Jullian, Talence', en: 'Lycée Camille Jullian, Talence' },
    icon: caju,
    iconBg: 'white',
    date: { fr: 'Sept. 2019 - Août 2021', en: 'Sep 2019 - Aug 2021' },
    points: {
      fr: ['Mathématiques, physique et chimie intensives, préparation aux concours des écoles d\'ingénieurs.'],
      en: ['Intensive maths, physics and chemistry to prepare for the engineering school entrance exams.'],
    },
  },
  {
    title: {
      fr: 'Élève ingénieur ISMIN, micro-électronique et informatique',
      en: 'Engineering student (ISMIN), microelectronics & computer science',
    },
    company_name: { fr: 'Mines Saint-Étienne, Gardanne', en: 'Mines Saint-Étienne, Gardanne' },
    icon: sainte,
    iconBg: 'white',
    date: { fr: 'Sept. 2021 - Août 2023', en: 'Sep 2021 - Aug 2023' },
    points: {
      fr: [
        'Projets en C++ (POO, UML), en C (robotique collaborative, programmation système) et en Python.',
      ],
      en: [
        'Projects in C++ (OOP, UML), C (collaborative robotics, systems programming) and Python.',
      ],
    },
  },
  {
    title: { fr: 'Stage en développement web', en: 'Web developer internship' },
    company_name: { fr: 'InfleXsys, Mérignac', en: 'InfleXsys, Mérignac' },
    icon: inflexsys,
    iconBg: 'white',
    date: { fr: 'Janv. 2022 - Févr. 2022', en: 'Jan 2022 - Feb 2022' },
    points: {
      fr: ['Application interne en PHP (Laravel), HTML et JavaScript, découverte de la méthodologie Agile.'],
      en: ['Internal app in PHP (Laravel), HTML and JavaScript, first hands-on experience with Agile.'],
    },
  },
  {
    title: { fr: 'Projet industriel, développeur logiciel', en: 'Industrial project, software developer' },
    company_name: { fr: 'Mines Saint-Étienne, pour une équipe de doctorants', en: 'Mines Saint-Étienne, for PhD researchers' },
    icon: sainte,
    iconBg: 'white',
    date: { fr: 'Janv. 2023 - Juil. 2023', en: 'Jan 2023 - Jul 2023' },
    points: {
      fr: [
        'Remplacement du logiciel payant d\'un SourceMeter Keithley par une appli Python / Django et un Raspberry Pi.',
        'Suivi des mesures à distance, acquisitions plus longues et simultanées. Toujours utilisé par l\'équipe de recherche.',
      ],
      en: [
        'Replaced the paid software of a Keithley SourceMeter with a Python / Django app and a Raspberry Pi.',
        'Remote monitoring, longer and simultaneous measurements. Still used by the research team.',
      ],
    },
  },
  {
    title: { fr: '3e année, jeux vidéo et interaction', en: 'Final year, video games & interaction' },
    company_name: { fr: 'Télécom SudParis, Paris', en: 'Télécom SudParis, Paris' },
    icon: tsp,
    iconBg: 'white',
    date: { fr: 'Sept. 2023 - Févr. 2024', en: 'Sep 2023 - Feb 2024' },
    points: {
      fr: ['Projet de fin d\'études pour un client : IA utilitaire dans un jeu mobile 3D en C#. Théorie de la réalité virtuelle.'],
      en: ['Capstone project for a client: utility AI in a 3D mobile game in C#. Virtual reality theory.'],
    },
  },
  {
    title: { fr: 'Stage en développement de jeux vidéo', en: 'Game developer internship' },
    company_name: { fr: 'Fishing Cactus, Mons (Belgique)', en: 'Fishing Cactus, Mons (Belgium)' },
    icon: fishing,
    iconBg: 'white',
    date: { fr: 'Févr. 2024 - Août 2024', en: 'Feb 2024 - Aug 2024' },
    points: {
      fr: [
        'Développement de Gloomy Eyes, jeu d\'aventure narratif sorti en 2025 sur PC, PS5, Xbox Series et Switch.',
        'Mécaniques de jeu, menu principal, outils pour les game designers et package Unity de menus de paramètres.',
      ],
      en: [
        'Worked on Gloomy Eyes, a narrative adventure game released in 2025 on PC, PS5, Xbox Series and Switch.',
        'Gameplay mechanics, main menu, game designer tools and a Unity package for settings menus.',
      ],
    },
  },
  {
    title: { fr: 'Analyste développeur C# / C++ / .NET', en: 'Software developer, C# / C++ / .NET' },
    company_name: {
      fr: 'Efor, en mission chez Euro-Information (Crédit Mutuel), Strasbourg',
      en: 'Efor, on assignment at Euro-Information (Crédit Mutuel), Strasbourg',
    },
    icon: backend,
    iconBg: '#333333',
    date: { fr: 'Avril 2025 - Aujourd\'hui', en: 'Apr 2025 - Present' },
    points: {
      fr: [
        'Règles PCI DSS pour les cartes bancaires dans un environnement très sécurisé.',
        'Détection des numéros de carte optimisée : temps d\'analyse réduit de plus de 57 %.',
        'Migration cloud (OpenShift, Jenkins, CloudBees) d\'API, IHM et DLL .NET, portage de modules C vers Red Hat 9.',
      ],
      en: [
        'PCI DSS rules for payment cards in a highly secure environment.',
        'Optimised card number detection: analysis time cut by more than 57%.',
        'Cloud migration (OpenShift, Jenkins, CloudBees) of .NET APIs, UIs and DLLs, C modules ported to Red Hat 9.',
      ],
    },
  },
];

const projects = [
  {
    id: 'project-1',
    name: 'Save The Color',
    description: {
      fr: 'Un jeu créé à 7 étudiants (développeurs, game designers et artistes 3D) pour une game jam, et nous avons remporté le prix du jury 🥳 C\'est un FPS de plateforme où l\'on colore le décor pour lui donner des effets et avancer. J\'ai passé beaucoup de temps sur la physique du jeu et les effets des différents blocs.',
      en: 'A game made by 7 students (developers, game designers and 3D artists) for a game jam, and we won the jury prize 🥳 It\'s a platformer FPS where you paint the environment to give it effects and progress. I spent a lot of time on the game\'s physics and the effects of the different blocks.',
    },
    image: Nulo,
    repo: 'https://github.com/Snibaw/UniJam',
    demo: 'https://szakon.itch.io/color',
  },
  {
    id: 'project-2',
    name: 'Astro-Shift',
    description: {
      fr: 'Un endless runner en 2D pour mobile et Windows 🚀 C\'est mon premier projet avec l\'URP de Unity, alors je me suis vraiment concentré sur les graphismes pour faire beaucoup mieux que mon premier runner.',
      en: 'A 2D endless runner for mobile and Windows 🚀 It\'s my first project with Unity\'s URP, so I really focused on the graphics to make it look much better than my first runner.',
    },
    image: Astro,
    repo: 'https://github.com/Snibaw/AstroShift-URP',
    demo: 'https://snibaw.itch.io/astro-shift',
  },
  {
    id: 'project-3',
    name: 'Tank Madness',
    description: {
      fr: 'Ma version du jeu de tanks en 2D de Wii Play, mon jeu Wii préféré 🎮 J\'ai créé des IA ennemies qui vous traquent sur la carte et ajouté des aides à la visée pour la version mobile. Disponible sur le Google Play Store !',
      en: 'My own version of the 2D tank game from Wii Play, my favourite Wii game 🎮 I created enemy AIs that chase you around the map and added aiming aids for the mobile version. Available on the Google Play Store!',
    },
    image: Tank,
    repo: 'https://github.com/Snibaw/Game-Tank',
    demo: 'https://snibaw.itch.io/tank',
  },
  {
    id: 'project-4',
    name: 'Realities',
    description: {
      fr: 'Un jeu 3D créé en 24 h pour une game jam, en équipe de 3, et nous avons gagné 🥳 Le thème était « Psychedelic ». Je m\'occupais de tout le développement sur Unity, pendant que les autres membres réalisaient les modèles 3D et l\'interface.',
      en: 'A 3D game made in 24 hours for a game jam in a team of 3, and we won 🥳 The theme was "Psychedelic". I was in charge of the development on Unity, while the others made the 3D models and the UI.',
    },
    image: Realities,
    repo: 'https://github.com/Snibaw/GameJam-28-08-2023',
    demo: 'https://snibaw.itch.io/realities',
  },
  {
    id: 'project-5',
    name: 'Paint War',
    description: {
      fr: 'Une bataille de peinture multijoueur en 3D, créée à 3 pour un projet d\'école 🎨 Notre premier jeu en C++ et OpenGL ! Nous avons utilisé le ray marching pour dessiner les joueurs en blobs de peinture et simulé leur physique directement sur le GPU.',
      en: 'A 3D multiplayer paint battle made in a team of 3 for a school project 🎨 Our first game in C++ and OpenGL! We used ray marching to draw the players as paint blobs and simulated their physics directly on the GPU.',
    },
    image: PaintWar,
    repo: 'https://github.com/Snibaw/Paint-War-Project-OpenGL',
    demo: null,
  },
];

export { services, technologies, experiences, projects };
