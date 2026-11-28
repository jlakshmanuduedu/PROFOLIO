import type {LanguageCode} from '../types/portfolio';

export interface UITranslations {
  nav: {
    about: string;
    achievements: string;
    projects: string;
    vision: string;
    contact: string;
    contactCta: string;
  };
  hero: {
    viewProjects: string;
    resumeCentre: string;
    contactMe: string;
    ownerLogin: string;
    adminDashboard: string;
    editModeOn: string;
    editModeOff: string;
    languageLabel: string;
    academicTrack: string;
    university: string;
    flagshipEcosystem: string;
    direction: string;
  };
  sections: {
    aboutKicker: string;
    achievementsKicker: string;
    achievementsTitle: string;
    skillsKicker: string;
    skillsTitle: string;
    projectsKicker: string;
    projectsTitle: string;
    projectsSubtitle: string;
    searchPlaceholder: string;
    innovationLabKicker: string;
    innovationLabTitle: string;
    innovationLabSubtitle: string;
    visionKicker: string;
    experienceKicker: string;
    experienceTitle: string;
    educationKicker: string;
    educationTitle: string;
    certsKicker: string;
    certsTitle: string;
    contactKicker: string;
    contactTitle: string;
  };
  lab: {
    problem: string;
    solution: string;
    vision: string;
    futureConceptBadge: string;
  };
  contactForm: {
    heading: string;
    subheading: string;
    nameLabel: string;
    emailLabel: string;
    categoryLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendButton: string;
    sending: string;
    categories: {
      internship: string;
      collaboration: string;
      hackathon: string;
      startup: string;
      other: string;
    };
  };
  ai: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    placeholder: string;
    welcome: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: {
    nav: {
      about: 'About',
      achievements: 'Achievements',
      projects: 'Projects',
      vision: 'Vision',
      contact: 'Contact',
      contactCta: 'Contact Me',
    },
    hero: {
      viewProjects: 'View My Projects',
      resumeCentre: 'Smart Resume Centre',
      contactMe: 'Contact Me',
      ownerLogin: 'Owner Login',
      adminDashboard: 'Admin Dashboard',
      editModeOn: 'Edit Mode Active',
      editModeOff: 'Enable Edit Mode',
      languageLabel: 'Language',
      academicTrack: 'Academic Track',
      university: 'University',
      flagshipEcosystem: 'Flagship Ecosystem',
      direction: 'Direction',
    },
    sections: {
      aboutKicker: '01. About Me',
      achievementsKicker: '02. Achievements & Recognition',
      achievementsTitle: 'Milestones Across Innovation, Leadership & Athletics',
      skillsKicker: '03. Technical Skills',
      skillsTitle: 'Verified Technical Foundations',
      projectsKicker: '04. Interactive Project Explorer',
      projectsTitle: 'Submitted Systems, Active Prototypes & Live Previews',
      projectsSubtitle:
        'Search by project name, filter by domain, inspect details, or preview live project websites directly.',
      searchPlaceholder: 'Search projects by name or event...',
      innovationLabKicker: '05. Interactive Innovation Roadmap',
      innovationLabTitle: 'From Active Builds to Long-Term Venture Vision',
      innovationLabSubtitle:
        'Explore live submitted systems, active prototypes under development, future social-impact concepts, and long-term entrepreneurial direction.',
      visionKicker: '06. Beyond Code — Entrepreneurial Vision',
      experienceKicker: '07. Experience & Community',
      experienceTitle: 'Initiatives, Community & Learning Journey',
      educationKicker: '08. Academic Background',
      educationTitle: 'Educational Progression & Academic Record',
      certsKicker: '09. Certificate Gallery',
      certsTitle: 'Credentials, Competitions, Sports & Technical Training',
      contactKicker: '10. Contact & Collaboration',
      contactTitle: "Let's Collaborate & Build",
    },
    lab: {
      problem: 'Problem',
      solution: 'Proposed Solution',
      vision: 'Future Vision',
      futureConceptBadge: 'Future Concept',
    },
    contactForm: {
      heading: 'Send a Collaboration Inquiry',
      subheading: 'Select an inquiry category for internships, hackathons, projects, or startup partnerships.',
      nameLabel: 'Your Name',
      emailLabel: 'Email Address',
      categoryLabel: 'Inquiry Category',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      sendButton: 'Send Message',
      sending: 'Sending...',
      categories: {
        internship: 'Internship',
        collaboration: 'Project collaboration',
        hackathon: 'Hackathon',
        startup: 'Startup partnership',
        other: 'Other opportunities',
      },
    },
    ai: {
      buttonLabel: 'Ask Lakshmanudu AI',
      title: 'Lakshmanudu AI',
      subtitle: 'Verified Portfolio Assistant',
      placeholder: 'Ask about projects, skills, education, or achievements...',
      welcome:
        'Hello! I am Lakshmanudu AI. Ask me anything about Jonnakuti Lakshmanudu’s verified projects, skills, education, achievements, or collaboration interests.',
    },
  },
  te: {
    nav: {
      about: 'నా గురించి',
      achievements: 'విజయాలు',
      projects: 'ప్రాజెక్టులు',
      vision: 'దృక్పథం',
      contact: 'సంప్రదించండి',
      contactCta: 'సంప్రదించండి',
    },
    hero: {
      viewProjects: 'నా ప్రాజెక్టులు చూడండి',
      resumeCentre: 'స్మార్ట్ రెజ్యూమ్ సెంటర్',
      contactMe: 'సంప్రదించండి',
      ownerLogin: 'ఓనర్ లాగిన్',
      adminDashboard: 'అడ్మిన్ డ్యాష్‌బోర్డ్',
      editModeOn: 'ఎడిట్ మోడ్ ఆన్‌లో ఉంది',
      editModeOff: 'ఎడిట్ మోడ్ ఆన్ చేయండి',
      languageLabel: 'భాష',
      academicTrack: 'విద్యా కోర్సు',
      university: 'విశ్వవిద్యాలయం',
      flagshipEcosystem: 'ప్రధాన ఎకోసిస్టమ్',
      direction: 'లక్ష్యం',
    },
    sections: {
      aboutKicker: '01. నా గురించి',
      achievementsKicker: '02. విజయాలు & గుర్తింపు',
      achievementsTitle: 'ఆవిష్కరణలు, నాయకత్వం & క్రీడలలో మైలురాళ్లు',
      skillsKicker: '03. సాంకేతిక నైపుణ్యాలు',
      skillsTitle: 'ధృవీకరించబడిన సాంకేతిక పునాదులు',
      projectsKicker: '04. ఇంటరాక్టివ్ ప్రాజెక్ట్ ఎక్స్‌ప్లోరర్',
      projectsTitle: 'సమర్పించిన ప్రాజెక్టులు & లైవ్ ప్రివ్యూలు',
      projectsSubtitle:
        'ప్రాజెక్ట్ పేరు లేదా విభాగం ద్వారా వెతకండి, వివరాలు చూడండి మరియు లైవ్ వెబ్‌సైట్‌లను ప్రివ్యూ చేయండి.',
      searchPlaceholder: 'ప్రాజెక్ట్ పేరు ద్వారా వెతకండి...',
      innovationLabKicker: '05. ఇంటరాక్టివ్ ఇన్నోవేషన్ రోడ్‌మ్యాప్',
      innovationLabTitle: 'ప్రస్తుత ప్రాజెక్టులు నుండి భవిష్యత్ ఆవిష్కరణల వరకు',
      innovationLabSubtitle:
        'ప్రస్తుత ప్రాజెక్టులు, అభివృద్ధిలో ఉన్నవి, భవిష్యత్ ఆలోచనలు మరియు దీర్ఘకాలిక వ్యవస్థాపక దృక్పథాన్ని ఇక్కడ అన్వేషించండి.',
      visionKicker: '06. కోడ్‌కు మించి — వ్యవస్థాపక దృక్పథం',
      experienceKicker: '07. అనుభవం & కమ్యూనిటీ',
      experienceTitle: 'విద్యార్థి కార్యక్రమాలు & అభ్యాస ప్రయాణం',
      educationKicker: '08. విద్యా నేపథ్యం',
      educationTitle: 'విద్యా ప్రగతి & మార్కుల వివరాలు',
      certsKicker: '09. సర్టిఫికెట్ గ్యాలరీ',
      certsTitle: 'పోటీలు, క్రీడలు & సాంకేతిక ధృవపత్రాలు',
      contactKicker: '10. సంప్రదించండి & సహకారం',
      contactTitle: 'కలిసి ఆవిష్కరిద్దాం',
    },
    lab: {
      problem: 'సమస్య',
      solution: 'ప్రతిపాదిత పరిష్కారం',
      vision: 'భవిష్యత్ దృక్పథం',
      futureConceptBadge: 'భవిష్యత్ ఆలోచన',
    },
    contactForm: {
      heading: 'సహకార సందేశం పంపండి',
      subheading: 'ఇంటర్న్‌షిప్, హ్యాకథాన్, ప్రాజెక్ట్ లేదా స్టార్టప్ భాగస్వామ్యం కోసం వర్గాన్ని ఎంచుకోండి.',
      nameLabel: 'మీ పేరు',
      emailLabel: 'ఈమెయిల్ చిరునామా',
      categoryLabel: 'విభాగం',
      subjectLabel: 'విషయం',
      messageLabel: 'సందేశం',
      sendButton: 'సందేశం పంపండి',
      sending: 'పంపబడుతోంది...',
      categories: {
        internship: 'ఇంటర్న్‌షిప్ (Internship)',
        collaboration: 'ప్రాజెక్ట్ సహకారం',
        hackathon: 'హ్యాకథాన్ (Hackathon)',
        startup: 'స్టార్టప్ భాగస్వామ్యం',
        other: 'ఇతర అవకాశాలు',
      },
    },
    ai: {
      buttonLabel: 'లక్ష్మణుడు AI ని అడగండి',
      title: 'లక్ష్మణుడు AI',
      subtitle: 'ధృవీకరించబడిన పోర్ట్‌ఫోలియో సహాయకుడు',
      placeholder: 'ప్రాజెక్టులు, నైపుణ్యాలు, విద్య లేదా విజయాల గురించి అడగండి...',
      welcome:
        'నమస్కారం! నేను లక్ష్మణుడు AI. జొన్నకుటి లక్ష్మణుడు యొక్క ప్రాజెక్టులు, నైపుణ్యాలు, విద్య మరియు విజయాల గురించి నన్ను అడగవచ్చు.',
    },
  },
};
