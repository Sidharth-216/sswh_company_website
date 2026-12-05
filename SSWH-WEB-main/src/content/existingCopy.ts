export const existingCopy = {
  hero: {
    brand: 'SSWH-Smart Sustainable Water Harvesting',
    tagline: 'Save Water Today, Live Life Tomorrow.',
    description:
      'A smart monitoring HUB and intelligent water-management system measuring water usage, water quality, rainwater harvesting, underground extraction, and municipal supply in real time.',
    getStarted: 'GET STARTED',
    explorePlatform: 'EXPLORE PLATFORM',
    discoverArchitecture: 'DISCOVER ARCHITECTURE',
    node: 'SSWH-PROTOTYPE-01',
    mode: 'SYSTEM SIMULATION',
    telemetryBus: 'DEVELOPMENT DEMO',
  },
  architecture: {
    heading: 'Engineered for zero-waste hydrological sovereignty.',
    description:
      'SSWH unifies physical hydraulics and SCADA automation into a single cohesive control framework. Every drop captured from precipitation, industrial effluent, or greywater is accounted for, treated, and directed to purposeful reuse.',
    subsystems: [
      {
        title: 'Sensor Matrix & Telemetry',
        category: 'MODBUS RTU / MQTT PROTOCOL',
        description:
          'Continuous industrial-grade monitoring of pH, Turbidity, Dissolved Oxygen, Total Dissolved Solids, and high-precision fluid velocity across all capture nodes.',
      },
      {
        title: 'Reservoirs & Catchment Manifolds',
        category: 'HYDROLOGICAL CAPACITANCE',
        description:
          'Multi-chamber atmospheric rainwater storage infrastructure with automated motorized valves, sediment settlement separators, and intelligent level balancing.',
      },
      {
        title: 'Closed-Loop Treatment & Potability',
        category: 'MULTI-BARRIER PURIFICATION',
        description:
          'Multi-stage filtration including sediment interception, activated carbon absorption, inline ultraviolet (UV) sterilization, and water quality parameter tracking.',
      },
      {
        title: 'Subterranean Aquifer Recharge',
        category: 'ECOLOGICAL GROUNDWATER INJECTION',
        description:
          'Gravity-assisted deep percolation wells and permeable bioremediation trenches designed to restore depleted regional water tables with purified excess rainwater.',
      },
      {
        title: 'AI Anomaly Detection & Insights',
        category: 'NEURAL PRECIPITATION MODELING',
        description:
          'Acoustic leak pinpointing and predictive rainfall catchment forecasting utilizing local meteorological radar data and hydrological machine learning inference.',
      },
    ],
    commandCenter: {
      title: 'Command Center SCADA',
      description:
        'Direct access to the operational dashboard featuring water flow diagrams, active alert mitigation, tank volume tracking, and compliance logs.',
    },
  },
  capabilities: {
    heading:
      'Solving critical inefficiencies across the complete water cycle.',
    description:
      'Traditional water harvesting systems collect water but offer minimal real-time visibility. SSWH bridges hardware and software to provide end-to-end monitoring, automated distribution, and leak prevention.',
    waterSources: [
      {
        title: 'Rainwater Capture',
        description:
          'Atmospheric precipitation collection, roof runoff filtration, and settlement tank monitoring.',
        status: 'PROTOTYPE SIMULATED',
      },
      {
        title: 'Underground Aquifer',
        description:
          'Subterranean well depth tracking, static water table measurements, and controlled abstraction.',
        status: 'PLANNED INTEGRATION',
      },
      {
        title: 'Municipal Supply',
        description:
          'City grid inlet metering, pressure stabilization, and emergency mains intake balancing.',
        status: 'DESIGNED FEATURE',
      },
    ],
    items: [
      {
        title: 'Real-Time Operational Telemetry',
        description:
          'Continuous multi-point data acquisition across flow meters, pressure sensors, and level transducers.',
        status: 'PROTOTYPE DEMO',
      },
      {
        title: 'Leakage & Overflow Detection',
        description:
          'Differential pressure anomaly analysis and automated valve shut-off triggers to mitigate wastage.',
        status: 'DESIGNED CAPABILITY',
      },
      {
        title: 'Smart Flow & Pressure Management',
        description:
          'Variable speed pump modulation and zone pressure regulation to optimize energy and fluid velocity.',
        status: 'UNDER DEVELOPMENT',
      },
      {
        title: 'Water Quality Telemetry',
        description:
          'In-line sensor monitoring for pH, Turbidity, TDS, and Dissolved Oxygen before distribution.',
        status: 'PROTOTYPE SIMULATED',
      },
      {
        title: 'Predictive Neural Analytics',
        description:
          'Machine learning models trained to anticipate demand surges based on weather forecasts and usage history.',
        status: 'FUTURE ROADMAP',
      },
      {
        title: 'Centralized Visibility Hub',
        description:
          'Unified dashboard interface bringing storage capacity, usage analytics, and alert histories into one pane.',
        status: 'OPERATIONAL UI',
      },
    ],
  },
  mentors: {
    heading: 'Guided by experience. Driven by purpose.',
    description:
      'Visionary leadership and technical guidance steering SSWH toward intelligent water infrastructure.',
    profiles: [
      {
        name: 'Ranjit Patnaik',
        role: 'Director',
        description:
          "An exceptional mentor who invests in the growth of his mentees. Ranjit Patnaik's guidance, encouragement, and leadership have supported the SSWH project team. His contribution reflects the value of experienced guidance in developing intelligent water infrastructure.",
        expertise:
          'Leadership, technical guidance, project development, and support for intelligent water infrastructure.',
        experience:
          'Director-level guidance and project oversight for the SSWH Smart Sustainable Water Harvesting initiative.',
      },
      {
        name: 'Raghavendra Kumar',
        role: 'Mentor',
        description:
          'A valued mentor whose guidance and technical oversight support the project team. His contribution helps the team work toward practical, reliable, and sustainable water management solutions through the SSWH project.',
        expertise:
          'Technical guidance, systems planning, engineering coordination, and sustainable water management.',
        experience:
          'Mentorship and technical advisory support for the SSWH project team.',
      },
    ],
  },
  team: {
    heading:
      'Built by the team engineering the next generation of water intelligence.',
    description:
      'A multidisciplinary team combining software, IoT, engineering, research and intelligent water-management systems.',
    members: [
      {
        name: 'Biswajit Das',
        role: 'IoT & Hardware Engineer',
        contribution:
          'Designed and deployed the physical hardware infrastructure, integrating IoT sensors to monitor water levels, flow rates, and soil moisture in real-time. Programmed the microcontroller units and solenoid valves to automate physical water routing and harvesting mechanisms.',
        badge: 'HARDWARE & IOT',
        tags: ['IoT', 'Microcontrollers', 'Solenoid Automation'],
      },
      {
        name: 'Sidharth Patnaik',
        role: 'ML Developer',
        contribution:
          'Developed predictive machine learning models to forecast water demand and rainfall patterns using historical weather data. Integrated optimization tools (like Google OR-Tools) to compute the most efficient distribution schedules, minimizing wastage and ensuring resource availability.',
        badge: 'ML & INTELLIGENCE',
        tags: ['Machine Learning', 'OR-Tools', 'Predictive Modeling'],
      },
      {
        name: 'Satwik Raj Panda',
        role: 'App Developer',
        contribution:
          'Architected and developed the cross-platform mobile application, providing users with real-time analytics, automated alerts, and manual overrides for the harvesting hardware. Implemented responsive UI components to display real-time sensor updates and predictive water metrics.',
        badge: 'MOBILE SYSTEMS',
        tags: ['Cross-Platform', 'Real-Time UI', 'Hardware Control'],
      },
      {
        name: 'Sandeep Padhan',
        role: 'Web Developer',
        contribution:
          'Built and maintained the central web dashboard, ensuring seamless integration between database endpoints and the front-end user interface. Structured the administrative console to handle system telemetry, monitor device uptimes, and generate project performance analytics.',
        badge: 'WEB ARCHITECTURE',
        tags: ['Web Dashboard', 'SCADA Console', 'Telemetry UI'],
      },
      {
        name: 'Anushka Poddar',
        role: 'Data Analyst & Web Development',
        contribution:
          'Cleaned, structured, and analyzed multi-source environmental datasets using Pandas and NumPy to uncover water consumption trends. Contributed to the development of web APIs and integrated geospatial mapping features to visualize regional harvesting efficiency.',
        badge: 'DATA & ANALYTICS',
        tags: ['Pandas / NumPy', 'Geospatial GIS', 'Web APIs'],
      },
      {
        name: 'M.Santoshi',
        role: 'Research and Development & App Development',
        contribution:
          'Conducted extensive domain research on water conservation algorithms, statutory metrics, and optimization prerequisites to ground the project logically. Collaborated on the mobile interface execution, aligning features with researched UI/UX benchmarks for optimal utility.',
        badge: 'R&D & UX',
        tags: ['Hydrological R&D', 'Conservation Logic', 'UI/UX'],
      },
      {
        name: 'Pratik Tripathy',
        role: 'Research and Development & Web Development',
        contribution:
          'Conducted extensive domain research on water conservation algorithms, statutory metrics, and optimization prerequisites to ground the project logically. Collaborated on the mobile interface execution, aligning features with researched UI/UX benchmarks for optimal utility.',
        badge: 'R&D & Web-Development',
        tags: ['Hydrological R&D', 'Conservation Logic', 'Web Development'],
      },
      {
        name: 'Saswatika Das',
        role: 'Research and Development & Web Development',
        contribution:
          'Conducted extensive domain research on water conservation algorithms, statutory metrics, and optimization prerequisites to ground the project logically. Collaborated on the mobile interface execution, aligning features with researched UI/UX benchmarks for optimal utility.',
        badge: 'R&D & Web-Development',
        tags: ['Hydrological R&D', 'Conservation Logic', 'Web Development'],
      },
      {
        name: 'Swagatika Pradhan',
        role: 'Web Development',
        contribution:
          'Conducted extensive domain research on water conservation algorithms, statutory metrics, and optimization prerequisites to ground the project logically. Collaborated on the mobile interface execution, aligning features with researched UI/UX benchmarks for optimal utility.',
        badge: 'Web Development',
        tags: ['Hydrological R&D', 'Conservation Logic', 'Web Development'],
      },
      {
        name: 'Sneha Jain',
        role: 'IoT Engineer',
        contribution:
          'Conducted extensive domain research on water conservation algorithms, statutory metrics, and optimization prerequisites to ground the project logically. Collaborated on the mobile interface execution, aligning features with researched UI/UX benchmarks for optimal utility.',
        badge: 'IoT Engineer',
        tags: ['Hydrological R&D', 'Conservation Logic', 'Web Development'],
      },
      {
        name: 'Ashish Palo',
        role: 'Hardware Engineer',
        contribution:
          'Conducted extensive domain research on water conservation algorithms, statutory metrics, and optimization prerequisites to ground the project logically. Collaborated on the mobile interface execution, aligning features with researched UI/UX benchmarks for optimal utility.',
        badge: 'Hardware Engineer',
        tags: ['Hydrological R&D', 'Conservation Logic', 'Web Development'],
      },
      {
        name: 'Soumya Ranjan Padhi',
        role: 'Hardware Engineer',
        contribution:
          'Conducted extensive domain research on water conservation algorithms, statutory metrics, and optimization prerequisites to ground the project logically. Collaborated on the mobile interface execution, aligning features with researched UI/UX benchmarks for optimal utility.',
        badge: 'Hardware Engineer',
        tags: ['Hydrological R&D', 'Conservation Logic', 'Web Development'],
      },
    ],
  },
  business: {
    heading: 'From water harvesting to intelligent water operations.',
    description:
      'Conventional water harvesting focuses mainly on physical collection and storage. SSWH evolves water harvesting into an intelligent, data-driven operational platform with complete lifecycle management.',
    targetGroups: [
      {
        category: 'RESIDENTIAL',
        description:
          'Single-family homes, housing complexes, and residential gated communities.',
        items: ['Households', 'Residential societies', 'Apartment complexes'],
      },
      {
        category: 'INSTITUTIONAL',
        description:
          'Educational campuses, healthcare facilities, and public student housing.',
        items: [
          'Universities',
          'College hostels',
          'Hospitals',
          'Educational institutions',
        ],
      },
      {
        category: 'INDUSTRIAL & PUBLIC',
        description:
          'Manufacturing plants, commercial hubs, municipal bodies, and state facilities.',
        items: [
          'Industries & factories',
          'Municipalities',
          'Government organizations',
        ],
      },
    ],
    serviceModel: {
      title: 'Water-as-a-Service (WaaS) Framework',
      description:
        'SSWH is designed around a modular model adaptable for varying scales of water infrastructure—from single buildings to district-wide networks.',
      status:
        'Commercial pricing models, SLA terms, and tier structures are undergoing validation and system testing.',
      services: [
        'Hardware deployment & IoT sensor gateways',
        'Cloud monitoring & SCADA platform access',
        'SaaS data analytics & predictive AI models',
        'Scheduled preventive system maintenance',
        'Custom enterprise & municipal dashboards',
        'Water quality compliance & auditing services',
      ],
    },
  },
  futureImpact: {
    heading: 'The roadmap to full-scale autonomous water infrastructure.',
    description:
      'SSWH is engineered as a scalable technology stack. Here is the technical progression from current software prototype to full physical hardware implementation.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Software SCADA & Telemetry Prototype',
        status: 'IMPLEMENTED',
        points: [
          'Full web-based SCADA interface',
          'Simulated real-time sensor streams',
          'Tank capacity & quality monitoring views',
          'Multi-role access control structure',
        ],
      },
      {
        phase: 'PHASE 02',
        title: 'Physical IoT Hardware Interfacing',
        status: 'UNDER DEVELOPMENT',
        points: [
          'Microcontroller (ESP32/STM32) integration',
          'Industrial RS485 Modbus & MQTT gateways',
          'Physical flow, level, and pH sensor calibration',
          'Hardware actuated valve control loops',
        ],
      },
      {
        phase: 'PHASE 03',
        title: 'Autonomous Neural Operations',
        status: 'PLANNED ROADMAP',
        points: [
          'Local meteorological radar AI integration',
          'Acoustic leak pinpointing algorithms',
          'District-scale grid water balancing',
          'Carbon footprint & energy optimization',
        ],
      },
    ],
    impact: [
      {
        title: 'Water Security & Resilience',
        description:
          'Decreasing vulnerability to drought and municipal supply disruptions through localized multi-source harvesting.',
      },
      {
        title: 'Zero-Waste Cycle Efficiency',
        description:
          'Eliminating avoidable storage overflows and undetected leaks through real-time telemetry and automated valves.',
      },
      {
        title: 'Aquifer Restoration',
        description:
          'Returning purified excess rainwater directly to groundwater tables via controlled subterranean injection.',
      },
      {
        title: 'Data Transparency',
        description:
          'Providing audit-ready water quality and volume telemetry to residents, facility managers, and environmental panels.',
      },
    ],
  },
  lifecycle:
    'Collection → Treatment → Storage → Consumption → Wastewater → Reclamation → Reuse',
  finalCta: {
    heading: 'Empowering facilities with intelligent water sovereignty.',
    description:
      'Access the live SCADA command center, review sensor telemetry, track reservoir capacities, and balance purification loops instantly.',
    button: 'GET STARTED',
  },
  footer: {
    brand:
      'SSWH-Smart Sustainable Water Harvesting designed for continuous industrial, commercial, and municipal hydrological resilience.',
    building: 'BUILDING ALPHA-1 SCADA FACILITY',
    copyright:
      '© 2026 SSWH-SMART SUSTAINABLE WATER HARVESTING. ALL RIGHTS RESERVED.',
  },
} as const
