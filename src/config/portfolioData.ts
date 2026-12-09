import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  FreelanceData,
  ProfileData,
  ProjectItem,
  ResearchData,
  SkillCategory,
} from '../types/portfolio';

/**
 * Centralized Portfolio Configuration for Ch. Sai Prakash.
 *
 * Edit this file to update personal links, portrait image, verified project
 * URLs, custom freelancing offerings, academic details, or resume PDF path.
 */
export const PORTFOLIO_CONFIG: {
  profile: ProfileData;
  experience: ExperienceItem[];
  skillCategories: SkillCategory[];
  freelancing: FreelanceData;
  projects: ProjectItem[];
  research: ResearchData;
  education: EducationItem[];
  certifications: CertificationItem[];
  suggestedAssistantQuestions: string[];
} = {
  profile: {
    fullName: 'Ch. Sai Prakash',
    shortName: 'Sai Prakash',
    monogram: 'SP',
    roleTitle: 'System Engineer | Java Backend Engineer | Custom Freelancer',
    organization: 'Tata Consultancy Services (TCS)',
    educationHeadline: 'M.Tech in Computer Science and Engineering (Pursuing)',
    tagline: 'Engineering Intelligence. Building Impact.',
    animatedInterests: [
      'Java Backend Engineer',
      'Custom Freelance Developer',
      'AI/ML Enthusiast',
      'Generative AI Learner',
      'Researcher',
    ],
    technicalInterests: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Agentic AI',
      'Backend Engineering',
      'Custom Freelance Software Solutions',
    ],
    // Set your own verified portrait path here (e.g., '/assets/sai_prakash_portrait.jpg')
    portraitImage: null,
    portraitAlt: 'Profile portrait of Ch. Sai Prakash',
    portraitNote: 'Add your personal portrait image path in src/config/portfolioData.ts',
    summary:
      'System Engineer and Java Backend Engineer at Tata Consultancy Services (TCS), pursuing an M.Tech in Computer Science and Engineering, and available for custom freelancing projects. Focused on reliable backend architectures, full-stack web builds, applied AI/ML, Generative AI, and adversarial robustness.',
    aboutLead:
      'Bridging disciplined enterprise Java engineering, custom freelance software delivery, and rigorous machine learning research.',
    philosophy:
      'Sound software architecture and trustworthy artificial intelligence share the same foundation: clear problem formulation, measurable reliability under edge cases, and clean, maintainable system boundaries.',
    learningJourney:
      'Alongside production Java backend engineering at TCS and bespoke freelance builds, I am deepening my foundations through M.Tech coursework and hands-on experimentation in Large Language Models, Retrieval-Augmented Generation (RAG), Agentic AI architectures, and adversarial evaluation of medical imaging models.',
    careerGoals:
      'Design scalable intelligent systems—both in enterprise engineering and through custom freelance engagements—combining resilient backend infrastructure with verified machine learning and generative AI workflows.',
    links: {
      // Configure verified URLs and email address when publishing to production.
      linkedin: null,
      github: null,
      email: null,
      // Place your PDF at /public/resume/Ch_Sai_Prakash_Resume.pdf and set the path below to enable direct PDF download.
      resumePdfUrl: null,
    },
  },

  experience: [
    {
      id: 'tcs-system-engineer',
      role: 'System Engineer — Java Backend Engineer',
      organization: 'Tata Consultancy Services (TCS)',
      employmentType: 'Enterprise Software Engineering',
      timeframeLabel: 'Current Role',
      summary:
        'Contributing to enterprise Java backend applications, database-backed services, structured XML data integrations, and production reliability within collaborative CI/CD workflows.',
      confidentialityNote:
        'Client identities, proprietary architectures, and internal operational metrics are intentionally omitted to respect employer confidentiality.',
      responsibilities: [
        {
          id: 'java-backend',
          area: 'Java Backend & Enterprise Application Development',
          summary:
            'Design, maintain, and enhance server-side business logic across enterprise Java and Java EE modules.',
          details:
            'Implement modular service components, maintain clean separation of concerns across application layers, and ensure backward compatibility for enterprise workflows.',
          technologies: ['Java', 'Java EE', 'REST APIs'],
        },
        {
          id: 'oracle-xml-apis',
          area: 'Oracle SQL, XML Integrations & REST Services',
          summary:
            'Develop relational queries and reliable service interfaces across downstream and upstream enterprise systems.',
          details:
            'Author and refine Oracle SQL queries for data integrity, handle structured XML payload parsing and transformation, and expose/consume RESTful interfaces.',
          technologies: ['Oracle SQL', 'XML', 'REST APIs'],
        },
        {
          id: 'rca-defects',
          area: 'Defect Resolution & Root Cause Analysis',
          summary:
            'Investigate production and QA defects systematically from log traces through code-level remediation.',
          details:
            'Isolate failure modes across backend layers, validate fixes against edge cases, and document root causes to prevent recurring regressions.',
          technologies: ['Root Cause Analysis', 'Debugging', 'Java'],
        },
        {
          id: 'cicd-performance',
          area: 'Jenkins CI/CD & Performance Optimization',
          summary:
            'Support automated build pipelines and optimize query and service execution efficiency.',
          details:
            'Work within Jenkins-based continuous integration pipelines for repeatable deployments and profile backend operations and database queries to improve responsiveness.',
          technologies: ['Jenkins', 'CI/CD', 'Performance Optimization', 'Git'],
        },
      ],
    },
  ],

  skillCategories: [
    {
      id: 'backend',
      name: 'Backend Engineering',
      subtitle: 'Enterprise services, APIs, and server-side architecture',
      accent: 'violet',
      skills: [
        {
          name: 'Java',
          status: 'demonstrated',
          context: 'Core enterprise backend development at TCS',
        },
        {
          name: 'Python',
          status: 'demonstrated',
          context: 'AI/ML experimentation, data pipelines, and FastAPI services',
        },
        {
          name: 'Java EE',
          status: 'demonstrated',
          context: 'Enterprise application architecture and server-side modules',
        },
        {
          name: 'REST APIs',
          status: 'demonstrated',
          context: 'Service integration, payload validation, and backend endpoints',
        },
        {
          name: 'SQL',
          status: 'demonstrated',
          context: 'Relational querying, schema navigation, and query refinement',
        },
      ],
    },
    {
      id: 'ai',
      name: 'Artificial Intelligence',
      subtitle: 'Applied ML, deep learning, and modern generative architectures',
      accent: 'cyan',
      skills: [
        {
          name: 'Machine Learning',
          status: 'demonstrated',
          context: 'Supervised classification, feature engineering, and evaluation',
        },
        {
          name: 'Deep Learning',
          status: 'demonstrated',
          context: 'CNN and Vision Transformer experimentation in M.Tech research',
        },
        {
          name: 'Generative AI',
          status: 'learning',
          context: 'Active exploration of grounded generation and LLM workflows',
        },
        {
          name: 'Large Language Models',
          status: 'learning',
          context: 'Prompt grounding, structured outputs, and safety boundaries',
        },
        {
          name: 'RAG',
          status: 'learning',
          context: 'Applied in Clinical Guidelines Q&A Assistant architecture',
        },
        {
          name: 'Agentic AI',
          status: 'learning',
          context: 'Studying tool-augmented reasoning and multi-step orchestration',
        },
      ],
    },
    {
      id: 'databases',
      name: 'Databases',
      subtitle: 'Relational persistence and structured enterprise data',
      accent: 'rose',
      skills: [
        {
          name: 'Oracle SQL',
          status: 'demonstrated',
          context: 'Enterprise relational queries and data troubleshooting',
        },
        {
          name: 'PostgreSQL',
          status: 'learning',
          context: 'Relational persistence for modern Python/FastAPI backends',
        },
        {
          name: 'MySQL',
          status: 'demonstrated',
          context: 'Relational database fundamentals and academic projects',
        },
      ],
    },
    {
      id: 'frontend',
      name: 'Frontend Development',
      subtitle: 'Interactive interfaces and web fundamentals',
      accent: 'cyan',
      skills: [
        {
          name: 'HTML',
          status: 'demonstrated',
          context: 'Semantic document structure and accessibility',
        },
        {
          name: 'CSS',
          status: 'demonstrated',
          context: 'Responsive layout systems and visual styling',
        },
        {
          name: 'JavaScript',
          status: 'demonstrated',
          context: 'Client-side interactivity and web application logic',
        },
        {
          name: 'React',
          status: 'learning',
          context: 'Component-driven UI development for AI and freelance web apps',
        },
      ],
    },
    {
      id: 'devtools',
      name: 'Development Tools',
      subtitle: 'Version control, automation, and delivery tooling',
      accent: 'violet',
      skills: [
        {
          name: 'Git',
          status: 'demonstrated',
          context: 'Branching, version tracking, and collaborative workflows',
        },
        {
          name: 'GitHub',
          status: 'demonstrated',
          context: 'Source hosting, code review, and CI automation',
        },
        {
          name: 'Jenkins',
          status: 'demonstrated',
          context: 'Enterprise build automation and continuous integration',
        },
        {
          name: 'CI/CD',
          status: 'demonstrated',
          context: 'Automated build, validation, and release workflows',
        },
        {
          name: 'Docker',
          status: 'learning',
          context: 'Containerizing backend services for reproducible deployments',
        },
      ],
    },
  ],

  freelancing: {
    headline: 'Custom Freelancing & Tailored Software Builds',
    subtitle:
      'Available for selective custom freelance projects—from clean backend APIs and modern interactive websites to bespoke AI/RAG prototypes tailored to your exact requirements.',
    availabilityNote:
      'Every freelance engagement is scoped transparently around clear deliverables, clean source code ownership, and zero conflict with full-time employer confidentiality.',
    services: [
      {
        id: 'freelance-backend-apis',
        title: 'Custom Backend & REST API Systems',
        accent: 'violet',
        description:
          'Clean, well-structured backend services, database schemas, and third-party API integrations built for reliability and maintainability.',
        deliverables: [
          'RESTful API architecture (Java or Python FastAPI)',
          'Relational database design & query optimization',
          'Structured validation, logging & deployment documentation',
        ],
        technologies: ['Java', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL'],
      },
      {
        id: 'freelance-ai-rag',
        title: 'Custom AI, RAG & Automation Prototypes',
        accent: 'cyan',
        description:
          'Domain-grounded Q&A assistants, document retrieval workflows, and intelligent automation prototypes powered by modern LLMs.',
        deliverables: [
          'Retrieval-Augmented Generation (RAG) knowledge assistants',
          'Prompt-grounded chat interfaces with safety guardrails',
          'Custom ML/NLP classification & evaluation scripts',
        ],
        technologies: ['Python', 'RAG', 'LLMs', 'Gemini API', 'Machine Learning'],
      },
      {
        id: 'freelance-web-apps',
        title: 'Modern Websites & Custom Web Interfaces',
        accent: 'pink',
        description:
          'Responsive, high-craft websites, developer portfolios, and interactive web applications built with React, TypeScript, and Tailwind CSS.',
        deliverables: [
          'Responsive multi-device UI/UX implementation',
          'Interactive animations, dark/light theming & SEO setup',
          'Clean modular codebase ready for long-term updates',
        ],
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML/CSS', 'SEO'],
      },
      {
        id: 'freelance-ml-research',
        title: 'ML Prototyping & Academic Implementation Support',
        accent: 'violet',
        description:
          'Reproducible Python data pipelines, feature engineering notebooks, and structured experimental evaluation harnesses for ML workflows.',
        deliverables: [
          'Clean preprocessing & model comparison pipelines',
          'Structured metrics reporting & visualization scripts',
          'Containerized reproducible Python environments',
        ],
        technologies: ['Python', 'Deep Learning', 'Scikit-learn', 'Docker'],
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Discovery & Scope',
        detail: 'Clarify goals, technical constraints, timeline, and exact deliverables.',
      },
      {
        step: '02',
        title: 'Architecture & Plan',
        detail: 'Define clean data models, API contracts, and UI structure before coding.',
      },
      {
        step: '03',
        title: 'Iterative Build',
        detail: 'Deliver working milestones with transparent progress and testing.',
      },
      {
        step: '04',
        title: 'Handover & Docs',
        detail: 'Provide clean repository handover, environment templates, and setup guide.',
      },
    ],
  },

  projects: [
    {
      id: 'clinical-guidelines-rag',
      title: 'Clinical Guidelines Q&A Assistant using RAG',
      categories: ['Artificial Intelligence', 'Backend Engineering'],
      status: 'Academic / Applied Project',
      shortDescription:
        'A retrieval-augmented question-answering system designed to ground responses strictly in structured clinical guideline documents.',
      problemStatement:
        'General-purpose language models can hallucinate or cite outdated clinical guidance when queried directly, making ungrounded generation unsuitable for reference-heavy medical guideline lookup.',
      proposedSolution:
        'Architect a Retrieval-Augmented Generation (RAG) pipeline that chunks and indexes approved clinical guideline documents, retrieves high-relevance passages per query, and constrains synthesis strictly to retrieved context with source traceability.',
      techStack: ['Python', 'RAG Architecture', 'Vector Retrieval', 'LLMs', 'FastAPI'],
      contribution:
        'Designed the document ingestion and chunking workflow, retrieval-grounded prompting structure, and modular Q&A backend pipeline.',
      verifiedResults: null,
      githubUrl: null,
      liveDemoUrl: null,
      coverImage: '/src/assets/images/project_clinical_rag_1796605857523.jpg',
      visualType: 'image',
      featuredSpan: 'wide',
      architectureStages: [
        { label: 'Guideline Ingestion', detail: 'Structured PDF & section chunking' },
        { label: 'Dense Indexing', detail: 'Embedding vector store construction' },
        { label: 'Semantic Retrieval', detail: 'Top-k context passage ranking' },
        { label: 'Grounded Synthesis', detail: 'Citation-constrained LLM response' },
      ],
    },
    {
      id: 'encrypted-network-traffic',
      title: 'Encrypted Network Traffic Classification',
      categories: ['Machine Learning', 'Research'],
      status: 'Completed Academic Project',
      shortDescription:
        'Machine learning classification of encrypted network traffic flows using statistical flow metadata without inspecting decrypted payloads.',
      problemStatement:
        'Widespread transport-layer encryption protects user privacy but limits traditional deep packet inspection methods used for network quality-of-service and anomaly monitoring.',
      proposedSolution:
        'Extract non-intrusive flow-level statistical features (packet timing, directionality, and size distributions) and train supervised machine learning classifiers to categorize encrypted traffic patterns reliably.',
      techStack: ['Python', 'Machine Learning', 'Feature Engineering', 'Scikit-learn'],
      contribution:
        'Implemented flow feature preprocessing, dataset preparation, model training comparisons, and evaluation workflow.',
      verifiedResults: null,
      githubUrl: null,
      liveDemoUrl: null,
      coverImage: '/src/assets/images/project_network_traffic_1796605858688.jpg',
      visualType: 'image',
      featuredSpan: 'standard',
      architectureStages: [
        { label: 'Encrypted Flow Capture', detail: 'Metadata-only packet stream' },
        { label: 'Statistical Features', detail: 'Timing, burst & length vectors' },
        { label: 'Classifier Pipeline', detail: 'Supervised ML model training' },
        { label: 'Traffic Categorization', detail: 'Flow class prediction & metrics' },
      ],
    },
    {
      id: 'keystroke-dynamics-auth',
      title: 'Keystroke Dynamics Authentication',
      categories: ['Machine Learning', 'Backend Engineering'],
      status: 'Academic Project',
      shortDescription:
        'Behavioral biometric authentication exploring typing cadence features such as hold time and inter-key flight latency.',
      problemStatement:
        'Static password credentials remain vulnerable to credential theft and replay; continuous behavioral signals can add an unobtrusive verification layer.',
      proposedSolution:
        'Model user typing rhythm using dwell time and digraph flight intervals, training classification and anomaly-detection models to distinguish legitimate typing signatures from impostor attempts.',
      techStack: ['Python', 'Machine Learning', 'Behavioral Biometrics', 'Statistical Modeling'],
      contribution:
        'Built timing feature extraction routines, normalization steps, and verification model experiments.',
      verifiedResults: null,
      githubUrl: null,
      liveDemoUrl: null,
      coverImage: null,
      visualType: 'keystroke-svg',
      featuredSpan: 'standard',
      architectureStages: [
        { label: 'Key Event Stream', detail: 'Key-down & key-up timestamps' },
        { label: 'Cadence Vectors', detail: 'Hold time & digraph flight latencies' },
        { label: 'Biometric Model', detail: 'User signature profile comparison' },
        { label: 'Auth Decision', detail: 'Confidence-threshold verification' },
      ],
    },
    {
      id: 'toxic-comments-detection',
      title: 'Toxic Comments Detection',
      categories: ['Artificial Intelligence', 'Machine Learning', 'Web Development'],
      status: 'Academic Project',
      shortDescription:
        'Natural language processing classification pipeline designed to identify and flag abusive or toxic user-generated text.',
      problemStatement:
        'Manual moderation of high-volume online discussions does not scale, while naive keyword filters miss contextual hostility and generate excessive false positives.',
      proposedSolution:
        'Construct an NLP text preprocessing and multi-label classification pipeline capable of scoring textual toxicity signals and surfacing flagged content for moderation workflows.',
      techStack: ['Python', 'NLP', 'Machine Learning', 'Deep Learning'],
      contribution:
        'Developed text cleaning, tokenization/vectorization pipeline, classification experiments, and evaluation checks.',
      verifiedResults: null,
      githubUrl: null,
      liveDemoUrl: null,
      coverImage: null,
      visualType: 'nlp-svg',
      featuredSpan: 'standard',
      architectureStages: [
        { label: 'Text Preprocessing', detail: 'Normalization & tokenization' },
        { label: 'Representation', detail: 'Contextual & lexical feature encoding' },
        { label: 'Toxicity Classifier', detail: 'Multi-category scoring model' },
        { label: 'Moderation Output', detail: 'Flagged review queue signals' },
      ],
    },
    {
      id: 'brain-tumor-adversarial-robustness',
      title: 'Brain Tumor Classification & Adversarial Robustness Research',
      categories: ['Research', 'Artificial Intelligence', 'Machine Learning'],
      status: 'Ongoing M.Tech Research',
      shortDescription:
        'Ongoing M.Tech thesis investigating the robustness of Hybrid CNN-Transformer architectures for MRI brain tumor classification under multi-attack adversarial perturbations.',
      problemStatement:
        'Deep neural networks in medical imaging can achieve strong clean-set accuracy yet remain susceptible to imperceptible adversarial perturbations, creating safety risks in clinical decision support.',
      proposedSolution:
        'Design and benchmark a Hybrid CNN-Transformer classification pipeline that combines local spatial inductive bias with global self-attention, systematically quantifying robustness across multiple adversarial attack families.',
      techStack: ['Python', 'Deep Learning', 'Hybrid CNN-Transformer', 'Adversarial Robustness', 'Medical Imaging'],
      contribution:
        'Sole M.Tech researcher formulating the research design, hybrid architecture evaluation protocol, and multi-attack robustness benchmark.',
      verifiedResults: null,
      githubUrl: null,
      liveDemoUrl: null,
      coverImage: '/src/assets/images/research_brain_mri_hybrid_1796605858812.jpg',
      visualType: 'image',
      featuredSpan: 'wide',
      architectureStages: [
        { label: 'MRI Preprocessing', detail: 'Standardized slice normalization' },
        { label: 'CNN Local Stem', detail: 'Spatial texture & edge feature maps' },
        { label: 'Transformer Encoder', detail: 'Global self-attention context modeling' },
        { label: 'Multi-Attack Audit', detail: 'Perturbation sensitivity quantification' },
      ],
    },
  ],

  research: {
    title:
      'Quantifying Adversarial Robustness of Hybrid CNN-Transformer Models for Brain Tumor Classification — A Multi-Attack Evaluation',
    program: 'M.Tech in Computer Science and Engineering',
    status: 'Ongoing Research — Active Experimental Phase',
    publicationStatus: 'Unpublished / Work in Progress (No publication claimed)',
    coverImage: '/src/assets/images/research_brain_mri_hybrid_1796605858812.jpg',
    objective:
      'Systematically measure how Hybrid CNN-Transformer architectures respond to diverse adversarial perturbation regimes in MRI-based brain tumor classification, comparing robustness trade-offs against pure convolutional and transformer baselines.',
    problem:
      'High clean accuracy alone does not guarantee clinical trustworthiness. Small, visually imperceptible input perturbations can flip diagnostic predictions in medical imaging classifiers. Understanding how architectural hybridization influences vulnerability across attack types is essential for building safer medical AI.',
    methodology: [
      'Establish standardized MRI brain tumor preprocessing and reproducible train/validation/test splits without patient leakage.',
      'Construct Hybrid CNN-Transformer models pairing local convolutional feature extraction with global multi-head self-attention blocks.',
      'Evaluate both clean classification behavior and robustness degradation across multiple gradient-based and optimization-based adversarial attack regimes.',
      'Analyze perturbation budgets, failure modes, and class-wise sensitivity to inform defense and architectural hardening strategies.',
    ],
    architectureDescription:
      'The hybrid pipeline processes MRI inputs through an early convolutional stem to capture fine-grained localized boundaries and textures, followed by patch/token projection into Transformer encoder blocks that model long-range anatomical context prior to tumor classification.',
    datasetInformation:
      'Utilizes publicly available academic brain tumor MRI classification benchmarks (standardized multi-class tumor categories). Specific dataset splits and verified quantitative metrics will be reported only upon completion and validation of final thesis experiments.',
    progressMilestones: [
      {
        phase: 'Literature Review & Problem Formulation',
        state: 'Completed',
        description:
          'Surveyed CNN, Vision Transformer, and hybrid medical imaging architectures alongside adversarial threat models.',
      },
      {
        phase: 'Hybrid CNN-Transformer Pipeline Design',
        state: 'In Progress',
        description:
          'Implementing reproducible baseline and hybrid model training workflows for controlled comparison.',
      },
      {
        phase: 'Multi-Attack Robustness Benchmarking',
        state: 'In Progress',
        description:
          'Designing perturbation-budget sweeps across white-box and transfer adversarial attack families.',
      },
      {
        phase: 'Final Evaluation & Thesis Documentation',
        state: 'Planned',
        description:
          'Compiling verified experimental findings, robustness analysis, and manuscript preparation.',
      },
    ],
    adversarialEvaluations: [
      {
        name: 'Single-Step Gradient Perturbations',
        category: 'e.g., FGSM',
        purpose: 'Measure baseline linear sensitivity under bounded L-infinity pixel perturbations.',
      },
      {
        name: 'Iterative Projected Perturbations',
        category: 'e.g., PGD',
        purpose: 'Stress-test decision boundaries under stronger multi-step constrained attacks.',
      },
      {
        name: 'Optimization-Based Attacks',
        category: 'e.g., C&W / DeepFool',
        purpose: 'Estimate minimal perturbation norms required to induce misclassification.',
      },
      {
        name: 'Cross-Architecture Transferability',
        category: 'CNN ↔ Hybrid ↔ ViT',
        purpose: 'Evaluate whether perturbations crafted on one architecture transfer to hybrid models.',
      },
    ],
  },

  education: [
    {
      id: 'mtech-cse',
      degree: 'M.Tech in Computer Science and Engineering',
      field: 'Computer Science and Engineering',
      status: 'Pursuing',
      institutionNote: 'Postgraduate Research Track — Editable institution details in portfolio config',
      focusAreas: [
        'Artificial Intelligence & Machine Learning',
        'Deep Learning & Computer Vision',
        'Adversarial Robustness in Medical Imaging',
        'Software Systems & Architecture',
      ],
    },
    {
      id: 'previous-degree',
      degree: 'Undergraduate Degree in Engineering / Computer Science',
      field: 'Editable Academic Record',
      status: 'Details configurable in src/config/portfolioData.ts',
      institutionNote:
        'Add your verified undergraduate institution, graduation year, and specialization here without fabricating unverified records.',
      focusAreas: [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Object-Oriented Programming & Software Engineering',
      ],
      isConfigurablePlaceholder: true,
    },
  ],

  certifications: [
    {
      id: 'cisco-python',
      title: 'Python Programming',
      issuer: 'Cisco Networking Academy',
      status: 'Verified Certification',
      credentialSummary:
        'Completed structured training covering core Python syntax, data structures, algorithmic problem solving, object-oriented programming, and scripting fundamentals.',
      skillsCovered: ['Python', 'Data Structures', 'OOP', 'Problem Solving'],
      verificationUrl: null,
      certificateNote:
        'Attach your verified credential ID or certificate preview URL in src/config/portfolioData.ts.',
    },
  ],

  suggestedAssistantQuestions: [
    'Do you offer custom freelancing services?',
    "What are Sai Prakash's technical skills?",
    'Explain his AI projects.',
    'What is his professional experience?',
    'What research is he working on?',
  ],
};
