import type {PortfolioData} from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  hero: {
    name: 'Jonnakuti Lakshmanudu',
    professionalTitle: 'AI Developer | Innovator | Aspiring Entrepreneur',
    founderIdentity: 'Founder of AqzoraX',
    headline: 'Building Technology. Creating Impact. Shaping Tomorrow.',
    intro:
      'B.Sc. Honours in Artificial Intelligence student at Central Tribal University of Andhra Pradesh (CTUAP), India. Focused on building practical AI systems, real-world innovation projects like KrishiGreen and MediGuard AI, and growing the AqzoraX digital ecosystem.',
    brandEcosystem: 'AqzoraX — AI-powered digital ecosystem',
    heroImage: '/src/assets/images/hero_ai_neural_v2_1795841910574.jpg',
  },
  about: {
    headline: 'Bridging Artificial Intelligence theory with practical, human-centered innovation.',
    paragraphs: [
      'I am pursuing a B.Sc. Honours in Artificial Intelligence at the Central Tribal University of Andhra Pradesh (CTUAP), India. My academic and self-directed work centers on applying machine learning, generative AI, and software engineering to practical challenges across healthcare, agriculture, education, and sustainability.',
      'Beyond classroom study, I build prototypes, submit innovation projects such as KrishiGreen and MediGuard AI, present collaborative work like Doctor Patient One at national university platforms, and engage with industry leaders. Through AqzoraX, I am building a foundation for practical, impact-driven technology products.',
    ],
    illustrationUrl: '/src/assets/images/about_ai_innovation_1795841910779.jpg',
    photoUrl: '',
    focusAreas: [
      {
        id: 'focus-ai',
        title: 'Artificial Intelligence & Machine Learning',
        description:
          'Developing applied AI workflows, generative AI tools, and Google Cloud machine learning labs.',
      },
      {
        id: 'focus-dev',
        title: 'Product Innovation & Ecosystem Building',
        description:
          'Building AqzoraX AI Studio alongside healthcare and agritech solutions submitted to innovation challenges.',
      },
      {
        id: 'focus-entrepreneur',
        title: 'Entrepreneurship & Social Impact',
        description:
          'Translating validated concepts into practical systems designed for real-world community needs.',
      },
    ],
  },
  achievements: [
    {
      id: 'ach-sdg-bengaluru',
      title: 'SDG Innovation Achievement — First Place',
      category: 'Innovation & Sustainability',
      tier: 'first',
      eventName: 'SDG Innovation Initiative',
      location: 'Bengaluru, India',
      year: 'Around 2024 (Approximate)',
      highlight: 'First Place · ₹50,000 Prize · Certificates · Bengaluru, India',
      description:
        'Secured first place in Bengaluru, India and received ₹50,000 prize money along with official certificates through an SDG-related innovation initiative.',
      additionalExperience:
        'Approached and interacted with multiple CEOs and industry professionals during the initiative.',
      photoUrl: '',
      illustrationUrl: '/src/assets/images/achievement_sdg_trophy_1795841911462.jpg',
      certificateUrl: '',
    },
    {
      id: 'ach-ideathon-centurion',
      title: 'Second Place – Ideathon',
      category: 'Innovation & Problem-Solving',
      tier: 'second',
      eventName: 'Centurion University Ideathon',
      location: 'Vizianagaram, Andhra Pradesh',
      year: '2025 (Approximate — Unverified)',
      highlight: 'Second Place · Centurion University, Vizianagaram',
      description:
        'Participated in an Ideathon at Centurion University, Vizianagaram, and secured second place, demonstrating innovation, teamwork, and problem-solving skills.',
      photoUrl: '',
      illustrationUrl: '/src/assets/images/achievement_ideathon_medal_1795841912818.jpg',
      certificateUrl: '',
    },
    {
      id: 'ach-jaipur-dpo',
      title: 'Doctor Patient One Presentation — Jaipur',
      category: 'Academic & Project Showcase',
      tier: 'standard',
      eventName: 'Jagannath University Project Presentation',
      location: 'Jaipur, India',
      year: 'Date Unspecified',
      highlight: 'Jagannath University, Jaipur',
      description:
        'Collaborated with a friend to build and present the Doctor Patient One healthcare-focused project at Jagannath University, Jaipur.',
      photoUrl: '',
      illustrationUrl: '/src/assets/images/achievement_stage_network_1795841913167.jpg',
      certificateUrl: '',
    },
    {
      id: 'ach-industry-networking',
      title: 'Industry Networking with CEOs & Leaders',
      category: 'Leadership & Entrepreneurship',
      tier: 'standard',
      eventName: 'Industry & Leadership Interactions',
      location: '',
      year: 'Date Unspecified',
      highlight: 'CEO & Industry Interactions',
      description:
        'Proactively approached and interacted with multiple CEOs and industry professionals to gain perspective on product building, technology leadership, and entrepreneurship.',
      photoUrl: '',
      illustrationUrl: '/src/assets/images/achievement_stage_network_1795841913167.jpg',
      certificateUrl: '',
    },
    {
      id: 'ach-state-football',
      title: 'State-Level Football Player',
      category: 'Athletics & Teamwork',
      tier: 'standard',
      eventName: 'State-Level Football Competition',
      location: '',
      year: 'Date Unspecified',
      highlight: 'State-Level Representation',
      description:
        'Represented at state-level football competitions, cultivating discipline, team coordination, and resilience under competitive pressure.',
      photoUrl: '',
      illustrationUrl: '/src/assets/images/achievement_sports_athletics_1795841912829.jpg',
      certificateUrl: '',
    },
    {
      id: 'ach-cbse-athletics',
      title: 'CBSE Cluster Athletics Participant',
      category: 'Athletics & Endurance',
      tier: 'standard',
      eventName: 'CBSE Cluster Athletics',
      location: '',
      year: 'Date Unspecified',
      highlight: 'CBSE Cluster Athletics',
      description:
        'Participated in CBSE Cluster Athletics competitions, demonstrating consistency, focus, and sportsmanship alongside academic growth.',
      photoUrl: '',
      illustrationUrl: '/src/assets/images/achievement_sports_athletics_1795841912829.jpg',
      certificateUrl: '',
    },
  ],
  skillCategories: [
    {
      id: 'cat-programming',
      title: 'Programming',
      subtitle: 'Core languages and structured query foundations',
      skills: [
        {id: 'sk-python', name: 'Python'},
        {id: 'sk-c', name: 'C'},
        {id: 'sk-java', name: 'Java'},
        {id: 'sk-sql', name: 'SQL'},
      ],
    },
    {
      id: 'cat-aiml',
      title: 'AI & ML',
      subtitle: 'Core domain focus in intelligent systems',
      skills: [
        {id: 'sk-ai', name: 'Artificial Intelligence'},
        {id: 'sk-ml', name: 'Machine Learning'},
        {id: 'sk-genai', name: 'Generative AI'},
      ],
    },
    {
      id: 'cat-dev',
      title: 'Development',
      subtitle: 'Building connected user-facing applications',
      skills: [
        {id: 'sk-web', name: 'Web Development'},
        {id: 'sk-api', name: 'API Integration'},
      ],
    },
    {
      id: 'cat-tools',
      title: 'Tools & Cloud',
      subtitle: 'Cloud platforms, AI prototyping, and version control',
      skills: [
        {id: 'sk-github', name: 'GitHub'},
        {id: 'sk-aistudio', name: 'Google AI Studio'},
        {id: 'sk-gcloud', name: 'Google Cloud'},
      ],
    },
  ],
  projects: [
    {
      id: 'proj-aqzorax-studio',
      title: 'AqzoraX AI Studio',
      category: 'AI Digital Ecosystem & Product Venture',
      domains: ['AI', 'Education'],
      stage: 'Developing',
      eventOrSubmission: 'AqzoraX Venture',
      summary:
        'My AI-powered digital ecosystem and product venture unifying intelligent tools, student utilities, and practical web workflows.',
      details:
        'AqzoraX AI Studio is an actively evolving product venture and personal digital ecosystem designed to bring together practical AI utilities, document and productivity tools, and student-focused workflows under one platform.',
      technologies: ['Artificial Intelligence', 'Generative AI', 'Web Development', 'API Integration', 'Google AI Studio'],
      imageUrl: '/src/assets/images/live_aqzorax.jpg',
      githubUrl: '',
      demoUrl: 'https://aqzorax.online/',
      docsUrl: '',
      featured: true,
    },
    {
      id: 'proj-krishigreen',
      title: 'KrishiGreen',
      category: 'Agriculture, Sustainability & Social Innovation',
      domains: ['Agriculture', 'Sustainability'],
      stage: 'Submitted Project',
      eventOrSubmission: 'Seva Innovation',
      summary:
        'A food-waste-to-farmer-wealth and sustainability-focused innovation project submitted for Seva Innovation.',
      details:
        'Submitted under Seva Innovation, KrishiGreen focuses on connecting food waste management with farmer benefits and sustainable agricultural practices.',
      technologies: [],
      imageUrl: '/src/assets/images/live_krishigreen.jpg',
      githubUrl: '',
      demoUrl: 'https://krishi-green.vercel.app/',
      docsUrl: '',
      featured: true,
    },
    {
      id: 'proj-mediguard-ai',
      title: 'MediGuard AI',
      category: 'Healthcare & Artificial Intelligence',
      domains: ['AI', 'Healthcare'],
      stage: 'Submitted Project',
      eventOrSubmission: 'DevSummit 2026',
      summary:
        'An AI and healthcare-focused project submitted for DevSummit 2026.',
      details:
        'Submitted for DevSummit 2026, MediGuard AI is an Artificial Intelligence and healthcare-focused project available online via its live deployment.',
      technologies: ['Artificial Intelligence'],
      imageUrl: '/src/assets/images/live_mediguard.jpg',
      githubUrl: '',
      demoUrl: 'https://healthwealth.vercel.app/',
      docsUrl: '',
      featured: true,
    },
    {
      id: 'proj-doctor-patient-one',
      title: 'Doctor Patient One',
      category: 'Healthcare Innovation',
      domains: ['Healthcare'],
      stage: 'Completed',
      eventOrSubmission: 'Jagannath University, Jaipur',
      summary:
        'A healthcare-focused project developed collaboratively with a friend and presented at Jagannath University, Jaipur.',
      details:
        'Developed collaboratively with a friend as a complete healthcare-focused student project and presented at Jagannath University, Jaipur.',
      technologies: [],
      imageUrl: '/src/assets/images/project_doctor_patient_one_1795840825029.jpg',
      githubUrl: '',
      demoUrl: '',
      docsUrl: '',
      featured: false,
    },
    {
      id: 'proj-seva-farmer',
      title: 'Seva Innovation – Farmer Innovation',
      category: 'Agritech & Social Impact',
      domains: ['Agriculture', 'Sustainability'],
      stage: 'Developing',
      eventOrSubmission: 'Seva Innovation Track',
      summary:
        'An agricultural innovation initiative exploring practical technology solutions for everyday challenges faced by farmers.',
      details:
        'Explores accessible digital tools and agricultural support workflows tailored for farmers to simplify resource awareness and field problem-solving.',
      technologies: ['Artificial Intelligence', 'Web Development'],
      imageUrl: '/src/assets/images/project_seva_farmer_1795840825139.jpg',
      githubUrl: '',
      demoUrl: '',
      docsUrl: '',
      featured: false,
    },
    {
      id: 'proj-gcloud-labs',
      title: 'Google Cloud AI & Machine Learning Labs',
      category: 'Cloud & ML Practice',
      domains: ['AI', 'Education'],
      stage: 'Completed',
      eventOrSubmission: 'Google Cloud Skills Arcade',
      summary:
        'Hands-on cloud laboratory implementations covering machine learning workflows, generative AI tooling, and Google Cloud services.',
      details:
        'A completed set of practical labs from my Google Cloud Skills Arcade learning journey reinforcing cloud fundamentals, prompting, and applied ML workflows.',
      technologies: ['Google Cloud', 'Machine Learning', 'Generative AI', 'Python'],
      imageUrl: '/src/assets/images/project_cloud_ml_labs_1795840146313.jpg',
      githubUrl: '',
      demoUrl: '',
      docsUrl: '',
      featured: false,
    },
    {
      id: 'proj-personal-dev',
      title: 'Personal Development Projects',
      category: 'Software & Prototyping',
      domains: ['AI', 'Education'],
      stage: 'Developing',
      eventOrSubmission: 'Ongoing Practice',
      summary:
        'Ongoing academic and independent software builds spanning Python utilities, SQL exercises, and responsive web interfaces.',
      details:
        'Continuous hands-on programming and software prototyping across Python, Java, C, SQL, and web development.',
      technologies: ['Python', 'Java', 'SQL', 'Web Development', 'GitHub'],
      imageUrl: '/src/assets/images/project_dev_workspace_1795840147439.jpg',
      githubUrl: '',
      demoUrl: '',
      docsUrl: '',
      featured: false,
    },
  ],
  futureConcepts: [
    {
      id: 'concept-aqzorax-ai-one',
      title: 'AqzoraX AI One',
      category: 'Planned Concept · Portable AI Assistant',
      imageUrl: '/src/assets/images/project_aqzorax_one_1795840146359.jpg',
      problem:
        'Students and builders frequently switch across fragmented tools when looking for fast, focused study or workflow support.',
      proposedSolution:
        'A planned portable AI assistant concept within the AqzoraX ecosystem focused on lightweight, low-friction daily assistance.',
      futureVision:
        'Evolve into an accessible personal companion connected to the AqzoraX AI Studio ecosystem.',
    },
    {
      id: 'concept-ai-education-helpline',
      title: 'AI Education Helpline',
      category: 'Planned Concept · Accessible EdTech',
      imageUrl: '/src/assets/images/project_ai_education_helpline_1795840825104.jpg',
      problem:
        'Students in under-connected regions often lack consistent smartphone or high-speed internet access to use online AI study tools.',
      proposedSolution:
        'A voice and SMS AI educational assistance concept where students can dial a helpline, ask academic questions, and receive concise study guidance.',
      futureVision:
        'Make AI-assisted learning accessible over basic telephony networks regardless of internet bandwidth.',
    },
    {
      id: 'concept-organic-pen',
      title: 'Banana Leaf Organic Pen',
      category: 'Planned Concept · Sustainable Product Innovation',
      imageUrl: '/src/assets/images/project_organic_pen_1795840825189.jpg',
      problem:
        'Single-use disposable plastic pens create persistent non-biodegradable waste across schools, offices, and communities.',
      proposedSolution:
        'A sustainable product innovation concept exploring treated banana leaves and biodegradable materials to replace conventional plastic pen bodies.',
      futureVision:
        'Connect agricultural byproducts with practical everyday stationery to reduce single-use plastic waste.',
    },
  ],
  vision: {
    headline: 'Beyond Code — My Entrepreneurial Vision',
    lead: 'Technology achieves its purpose when it moves beyond prototypes and solves meaningful problems for people. My goal is to grow from an AI developer into a founder building practical, enduring technology ventures.',
    ambitionStatement:
      'Through AqzoraX and future initiatives, I aim to combine Artificial Intelligence, thoughtful engineering, and social empathy—clearly turning validated student research and ideas into sustainable products.',
    principles: [
      'Building technology that addresses real problems rather than chasing hype.',
      'Distinguishing early prototypes and concepts clearly from finished commercial products.',
      'Creating measurable social value across education, healthcare, agriculture, and sustainability.',
      'Establishing innovative, sustainable technology ventures over the long term.',
    ],
    pillars: [
      {
        id: 'vis-ai-edu',
        title: 'AI & Accessible Education',
        domain: 'EdTech & Voice AI',
        description:
          'Expanding reach through AqzoraX AI Studio and planned voice-first concepts such as the AI Education Helpline.',
      },
      {
        id: 'vis-health',
        title: 'Connected Healthcare',
        domain: 'HealthTech',
        description:
          'Building on healthcare experience from Doctor Patient One and MediGuard AI to explore practical patient-centered systems.',
      },
      {
        id: 'vis-agri',
        title: 'Agricultural Innovation',
        domain: 'AgriTech',
        description:
          'Advancing sustainability and farmer-focused concepts through KrishiGreen and Seva Innovation initiatives.',
      },
      {
        id: 'vis-sustain',
        title: 'Circular & Green Innovation',
        domain: 'Sustainability',
        description:
          'Applying SDG-aligned problem solving to concepts like biodegradable stationery made from agricultural byproducts.',
      },
    ],
  },
  experiences: [
    {
      id: 'exp-tech-initiatives',
      title: 'Student Technology Initiatives',
      organization: 'Central Tribal University of Andhra Pradesh (CTUAP)',
      timeframe: 'Ongoing',
      category: 'Student Initiative',
      description:
        'Collaborating with fellow students to explore Artificial Intelligence tools, software development practices, and practical project building.',
    },
    {
      id: 'exp-campus-events',
      title: 'Campus Event Organization & Technical Community Activities',
      organization: 'CTUAP Campus & Student Tech Community',
      timeframe: 'Date Unspecified',
      category: 'Community & Events',
      description:
        'Participating in and supporting campus technical events, peer workshops, and collaborative technology activities.',
    },
    {
      id: 'exp-ambassador',
      title: 'Student Ambassador Selections & Programs',
      organization: 'Student Ambassador & Campus Programs',
      timeframe: 'Date Unspecified',
      category: 'Leadership Program',
      description:
        'Engaging in student ambassador opportunities aimed at sharing cloud, AI, and modern developer resources with peers.',
    },
    {
      id: 'exp-arcade',
      title: 'Google Cloud Skills Arcade Learning Journey',
      organization: 'Google Cloud',
      timeframe: 'Date Unspecified',
      category: 'Cloud Learning',
      description:
        'Building hands-on familiarity with cloud computing, machine learning labs, and generative AI fundamentals through structured Arcade challenges.',
    },
  ],
  education: [
    {
      id: 'edu-class10',
      degree: 'Class 10 (Secondary School)',
      institution: 'CBSE Secondary Education',
      board: 'CBSE',
      score: '76%',
      status: 'Completed',
      location: 'India',
      timeframe: 'Date Unspecified',
      highlights:
        'Completed Central Board of Secondary Education (CBSE) Class 10 examination with 76%, building foundational discipline in mathematics, science, and athletics.',
      marksheetUrl: '',
      certificateUrl: '',
    },
    {
      id: 'edu-class12',
      degree: 'Class 12 / Intermediate (Senior Secondary)',
      institution: 'CBSE Senior Secondary Education',
      board: 'CBSE',
      score: '68%',
      status: 'Completed',
      location: 'India',
      timeframe: 'Date Unspecified',
      highlights:
        'Completed Central Board of Secondary Education (CBSE) Class 12 / Intermediate examination with 68%, preparing for specialized undergraduate study in Artificial Intelligence.',
      marksheetUrl: '',
      certificateUrl: '',
    },
    {
      id: 'edu-ctuap',
      degree: 'B.Sc. Honours in Artificial Intelligence',
      institution: 'Central Tribal University of Andhra Pradesh (CTUAP)',
      board: 'Undergraduate Honours',
      score: 'Ongoing',
      status: 'Current Education',
      location: 'Andhra Pradesh, India',
      timeframe: 'Ongoing',
      highlights:
        'Undergraduate honors curriculum focused on Artificial Intelligence, Machine Learning, Programming in Python/C/Java, and Database Management (SQL).',
      marksheetUrl: '',
      certificateUrl: '',
    },
  ],
  certifications: [
    {
      id: 'cert-sdg-bengaluru',
      title: 'SDG Innovation Achievement — First Place Certificate',
      issuer: 'SDG Innovation Initiative (Bengaluru)',
      category: 'Achievements',
      timeframe: 'Around 2024 (Approximate)',
      status: 'Private archive',
      credentialUrl: '',
      imageUrl: '',
    },
    {
      id: 'cert-ideathon-centurion',
      title: 'Second Place – Ideathon Certificate',
      issuer: 'Centurion University, Vizianagaram',
      category: 'Competitions',
      timeframe: '2025 (Approximate — Unverified)',
      status: 'Private archive',
      credentialUrl: '',
      imageUrl: '',
    },
    {
      id: 'cert-gcloud-arcade',
      title: 'Google Cloud Skills Arcade — AI & Cloud Labs',
      issuer: 'Google Cloud',
      category: 'Technical Certifications',
      timeframe: 'Date Unspecified',
      status: 'Private archive',
      credentialUrl: '',
      imageUrl: '',
    },
    {
      id: 'cert-sports-football',
      title: 'State-Level Football & CBSE Cluster Athletics',
      issuer: 'State Sports & CBSE Cluster',
      category: 'Sports',
      timeframe: 'Date Unspecified',
      status: 'Private archive',
      credentialUrl: '',
      imageUrl: '',
    },
  ],
  contact: {
    email: 'jlakshmanuduedu@gmail.com',
    phone: '+91 7386954519',
    linkedin: 'https://www.linkedin.com/in/jonnakuti-lakshmanudu/',
    github: '',
    whatsapp: 'https://wa.me/917386954519',
    location: 'Andhra Pradesh, India',
    availabilityNote:
      'Open to AI/ML internships, hackathons, startup collaborations, and innovation challenges.',
  },
  footer: {
    tagline: 'Building Technology. Creating Impact. Shaping Tomorrow.',
    copyrightName: 'Jonnakuti Lakshmanudu',
    year: '2026',
  },
  customResumeName: '',
  customResumeDataUrl: '',
};
