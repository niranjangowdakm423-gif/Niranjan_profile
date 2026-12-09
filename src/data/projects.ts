export interface Project {
  id: string;
  num: string;
  name: string;
  shortTitle: string;
  tagline: string;
  category: string;
  language: string;
  stars: number;
  forks?: number;
  repoUrl: string;
  liveUrl?: string;
  event?: string;
  description: string;
  highlights: string[];
  stack: string[];
  accentTag: string;
}

export const PROFILE = {
  name: 'NIRANJAN GOWDA',
  handle: 'niranjangowdakm423-gif',
  githubUrl: 'https://github.com/niranjangowdakm423-gif',
  avatarUrl: 'https://avatars.githubusercontent.com/u/254100923?v=4',
  publicRepos: 14,
  roles: [
    'QUANTITATIVE SYSTEMS',
    'AI AGENT SECURITY',
    'REAL-TIME KAFKA TELEMETRY',
    'PLANETARY INTELLIGENCE',
    'FULL-STACK ENGINEERING',
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'ares-nav',
    num: '1',
    name: 'ARES-NAV',
    shortTitle: 'INTERPLANETARY MARTIAN EVA NAVIGATION',
    tagline: 'NASA Space Apps — Planetary Intelligence & Survival Telemetry',
    category: 'SPACE & GIS',
    language: 'Python',
    stars: 0,
    forks: 1,
    repoUrl: 'https://github.com/niranjangowdakm423-gif/-Interplanetary-Survival-Guide-Martian-Map',
    event: 'NASA Space Apps Challenge',
    description:
      'Adaptive Route & Environment Survival Navigation platform consolidating real NASA PDS, ODE, WMTS, and NAIF SPICE datasets for Martian extra-vehicular activity (EVA) pathfinding, survival telemetry, and habitat siting.',
    highlights: [
      'Real NASA PDS / ODE / WMTS / NAIF SPICE planetary ephemeris & elevation integration',
      'Adaptive EVA hazard-aware route planning & oxygen/power survival telemetry',
      'Multimodal terrain & habitat siting analysis across Martian topography',
    ],
    stack: ['Python', 'NASA SPICE', 'WMTS / GIS', 'Telemetry', 'Pathfinding'],
    accentTag: 'NASA SPACE APPS',
  },
  {
    id: 'alphawise',
    num: '2',
    name: 'ALPHAWISE',
    shortTitle: 'QUANTITATIVE PORTFOLIO OPTIMIZATION',
    tagline: 'Institutional MPT, Spectral Risk & Stress Regime Analytics',
    category: 'QUANT FINANCE',
    language: 'Python',
    stars: 2,
    repoUrl: 'https://github.com/niranjangowdakm423-gif/Alphawise',
    liveUrl: 'https://alphawise-frontend.vercel.app',
    event: 'Live Production Deployment',
    description:
      'Institutional-grade web-based portfolio optimization and risk analytics engine built on Modern Portfolio Theory (MPT), spectral risk decomposition, and dynamic market stress regime modeling.',
    highlights: [
      'Efficient frontier & Sharpe-optimal allocation engine with real-time constraints',
      'Spectral risk decomposition and tail-risk stress regime simulation',
      'Unified monorepo separating high-speed Python quant backend from Vercel frontend',
    ],
    stack: ['Python', 'Modern Portfolio Theory', 'NumPy / SciPy', 'React', 'Vercel'],
    accentTag: 'LIVE ON VERCEL',
  },
  {
    id: 'copilotshield',
    num: '3',
    name: 'COPILOTSHIELD',
    shortTitle: 'CRYPTOGRAPHIC AGENT PROVENANCE FIREWALL',
    tagline: 'Prompt-Injection Defense & Attestation for GitHub Copilot',
    category: 'AI SECURITY',
    language: 'Python',
    stars: 2,
    repoUrl: 'https://github.com/niranjangowdakm423-gif/copilotshield',
    event: 'HackToBerFest-VVCE • Challenge-B',
    description:
      'Cryptographic agent provenance layer and real-time prompt-injection firewall engineered for GitHub Copilot workflows — verifying tool-call lineage and blocking adversarial instructions before execution.',
    highlights: [
      'Cryptographic provenance signing for autonomous coding agent actions',
      'Real-time prompt-injection detection & policy enforcement firewall',
      'Built for Track-2 AI Agents & Open-Source Development (Best Hack with Copilot)',
    ],
    stack: ['Python 3.11+', 'Cryptography', 'AI Agents', 'Security Firewall', 'GitHub Copilot'],
    accentTag: 'AI SECURITY',
  },
  {
    id: 'evovolt',
    num: '4',
    name: 'EVOVOLT',
    shortTitle: 'REAL-TIME EV BATTERY & KAFKA TELEMETRY',
    tagline: '1.5s Streaming Battery Intelligence on Apache Kafka',
    category: 'REAL-TIME IOT',
    language: 'JavaScript',
    stars: 0,
    repoUrl: 'https://github.com/niranjangowdakm423-gif/BOSCH-project',
    event: 'Configure 2026 • Bosch Track',
    description:
      'Full-stack, real-time EV battery health and charging intelligence platform streaming live 1.5-second vehicle telemetry packets through a Condense (Apache Kafka SASL_SSL) pipeline.',
    highlights: [
      'Confluent / Condense Apache Kafka (SASL_SSL) 1.5s EV telemetry simulator & consumer',
      'Live state-of-charge, thermal anomaly, and charging station load analytics',
      'Low-latency reactive dashboard built for high-frequency fleet telemetry',
    ],
    stack: ['JavaScript', 'Python', 'Apache Kafka', 'SASL_SSL', 'Streaming UI'],
    accentTag: 'BOSCH HACKATHON',
  },
  {
    id: 'nexus-compute',
    num: '5',
    name: 'NEXUS COMPUTE',
    shortTitle: 'P2P IDLE GPU & RAM MARKETPLACE',
    tagline: 'Distributed Compute Coordinator for AI Workloads',
    category: 'DISTRIBUTED',
    language: 'Python',
    stars: 0,
    repoUrl: 'https://github.com/niranjangowdakm423-gif/spartansdemo',
    event: 'Two-Node Live Demo',
    description:
      'Two-sided peer-to-peer marketplace and distributed compute coordinator enabling PC owners to lease idle GPU/RAM capacity directly to AI teams over a live multi-node network.',
    highlights: [
      'Live coordinator backend dispatching distributed workloads across LAN/Wi-Fi nodes',
      'Hardware telemetry metering for idle GPU/RAM availability and pricing',
      'End-to-end two-laptop live marketplace orchestration demo',
    ],
    stack: ['Python', 'Distributed Systems', 'P2P Networking', 'GPU Scheduling'],
    accentTag: 'DISTRIBUTED AI',
  },
  {
    id: 'code-factory',
    num: '6',
    name: 'CODE FACTORY',
    shortTitle: 'AUTOMATED CODING TASK FACTORY PIPELINE',
    tagline: 'Harbor-Spec Feature Task Synthesis on pallets/click',
    category: 'AI AGENTS',
    language: 'Python',
    stars: 0,
    repoUrl: 'https://github.com/niranjangowdakm423-gif/code-factory',
    event: 'Innodata AI Hackathon • Track 1',
    description:
      'Automated Coding Task Factory pipeline that ingests a pinned release of pallets/click (8.5.1) and synthesizes 5 distinct, verifiable feature-development task packages in strict Harbor format.',
    highlights: [
      'Automated AST/repo ingestion & deterministic Harbor benchmark package generation',
      'Produces verifiable feature specs, patch tests, and isolated grading harnesses',
      'Engineered for evaluating autonomous software engineering agents',
    ],
    stack: ['Python', 'Harbor Spec', 'pallets/click', 'Eval Pipelines', 'Automation'],
    accentTag: 'INNODATA AI',
  },
  {
    id: 'quant-suite',
    num: '7',
    name: 'QUANT PRICING SUITE',
    shortTitle: 'BLACK-SCHOLES & MONTE CARLO ENGINE',
    tagline: 'Option Pricing, Implied & Historical Volatility Suite',
    category: 'DERIVATIVES',
    language: 'Python',
    stars: 4,
    repoUrl: 'https://github.com/niranjangowdakm423-gif/option-pricing',
    event: '4 Open-Source Quant Repos',
    description:
      'A focused quantitative finance toolkit spanning Monte Carlo & Black-Scholes option pricing, Newton-Raphson implied volatility solvers, and multi-ticker historical volatility engines.',
    highlights: [
      'Dual analytical (Black-Scholes) and stochastic (Monte Carlo) European option pricer',
      'Implied volatility surface solver & rolling historical volatility estimator',
      'Combines option-pricing, Black_Scholes_Model, implied_volatility & hist-vol repos',
    ],
    stack: ['Python', 'Black-Scholes', 'Monte Carlo', 'Stochastic Calculus', 'Web UI'],
    accentTag: '4 QUANT REPOS',
  },
];

export const CAPABILITIES = [
  {
    index: '1',
    title: 'QUANTITATIVE SYSTEMS',
    desc: 'Modern Portfolio Theory, Monte Carlo stochastic simulations, Black-Scholes derivatives pricing, and spectral risk decomposition.',
    metrics: '5+ Quant Repos',
  },
  {
    index: '2',
    title: 'AI AGENTS & SECURITY',
    desc: 'Cryptographic provenance attestation, prompt-injection firewalls, and automated Harbor-spec benchmark task synthesis.',
    metrics: 'CopilotShield • Code Factory',
  },
  {
    index: '3',
    title: 'REAL-TIME TELEMETRY',
    desc: 'High-frequency Apache Kafka (SASL_SSL) streaming pipelines, EV battery health intelligence, and low-latency fleet dashboards.',
    metrics: '1.5s Streaming Pipelines',
  },
  {
    index: '4',
    title: 'SPATIAL & DISTRIBUTED',
    desc: 'NASA PDS/SPICE Martian EVA pathfinding and peer-to-peer distributed GPU/RAM compute marketplaces.',
    metrics: 'NASA Space Apps • P2P',
  },
];
