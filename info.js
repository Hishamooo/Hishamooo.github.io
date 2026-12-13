let info = {
  name: "Hisham Al Hafez",
  logo_name: "Hisham",
  flat_picture: require("./src/assets/profile.jpg"),
  config: {
    use_cookies: true,
    navbar: {
      blur: false
    }
  },

  // Hero section
  hero: {
    eyebrow: "Madrid, Spain",
    heading: "Hisham Al Hafez",
    description: "Full-Stack Software Engineer | Vue.js · Nuxt · TypeScript · AI/LLM features",
    cv: { label: "Download CV", href: "/Hisham-Al-Hafez-CV.pdf" }
  },

  links: {
    linkedin: "https://www.linkedin.com/in/hisham-al-hafez/",
    github: "https://github.com/Hishamooo"
  },

  contact: {
    email: "hisham.hafez96@outlook.com",
    location: "Madrid, Spain"
  },

  about: {
    text: "Full-Stack Software Engineer in Madrid with 7+ years of experience building production web and mobile products for international, English-speaking teams. At SEDIDOC I work on SEDIWORK, a healthcare SaaS platform for hospital workforce and rotation planning used by hospitals. I co-developed its LLM-powered planning assistant using retrieval-augmented generation (RAG) and structured application context, and I deliver complex scheduling features end-to-end across Vue 3, Nuxt, TypeScript, Pinia, Directus and PostgreSQL. I care about quality: Cypress and Vitest coverage, fixing CI failures and race conditions, and daily code review across frontend and backend.",
    facts: [
      "Based in Madrid, Spain",
      "7+ years of professional experience",
      "International remote-team experience",
      "Full-stack engineer building AI-enabled products",
      "Daily AI-assisted workflow with Claude Code and Cursor"
    ]
  },

  education: [
    {
      name: "Damascus University",
      place: "Damascus, Syria",
      date: "2014 – 2018",
      degree: "Bachelor of Science in Computer Science",
      description: ""
    }
  ],

  certifications: [
    {
      name: "Android Developer Track",
      org: "Professional Development",
      date: "August 2018",
      description: "Verified Certificate of Completion"
    }
  ],

  languages: [
    { name: "English", level: "Full professional proficiency" },
    { name: "Turkish", level: "Intermediate, B1" }
  ],

  experience: [
    {
      name: "SEDIDOC GmbH",
      place: "Germany, Remote",
      date: "Jun 2022 – Present",
      position: "Software Developer (Full-Stack)",
      description:
        "Work on SEDIWORK, a healthcare SaaS platform for hospital workforce and rotation planning used by hospitals. Co-developed its LLM-powered planning assistant (RAG with structured application context) and deliver complex scheduling features end-to-end.",
      bullets: [],
      skills: ["Vue 3", "Nuxt", "TypeScript", "Pinia", "Directus", "PostgreSQL", "Cypress", "Vitest", "Docker"]
    },
    {
      name: "AdviseCampus",
      place: "Istanbul, Turkey",
      date: "Sep 2023 – Jan 2025",
      position: "Full-Stack Developer (Part-Time)",
      description:
        "Built an international education platform with Stripe payments, a student-loan application flow and an automated English test with result emails and certificates.",
      bullets: [],
      skills: ["Angular", "Directus", "Laravel", "Stripe"]
    },
    {
      name: "MIDADTEK",
      place: "Istanbul, Turkey",
      date: "Mar 2019 – May 2022",
      position: "Software Engineer",
      description:
        "Built web and mobile applications for healthcare, education and service platforms, integrating Firebase and the Stripe and Iyzico payment services.",
      bullets: [],
      skills: ["Angular", "Ionic", "TypeScript", "Firebase", "Stripe", "Iyzico"]
    },
    {
      name: "Loxiy",
      place: "Istanbul, Turkey, Remote",
      date: "Sep 2020 – Oct 2021",
      position: "Software Engineer (Part-Time)",
      description: "Built and launched the company website and worked on its web and mobile applications.",
      bullets: [],
      skills: []
    }
  ],

  skills: [
    {
      title: "Frontend",
      info: ["Vue 3", "Nuxt", "TypeScript", "JavaScript", "Pinia", "Vuetify", "Angular", "Tailwind CSS", "SCSS"],
      icon: "fas fa-laptop-code"
    },
    {
      title: "Backend & data",
      info: ["Node.js", "Directus", "REST APIs", "PostgreSQL", "MySQL", "Firebase", "PHP", "Laravel"],
      icon: "fas fa-server"
    },
    {
      title: "AI",
      info: ["LLM integration", "RAG", "Prompt and context engineering"],
      icon: "fas fa-brain"
    },
    {
      title: "Testing & delivery",
      info: ["Cypress", "Vitest", "Docker", "CI/CD", "Git"],
      icon: "fas fa-shield-alt"
    },
    {
      title: "Mobile & payments",
      info: ["Flutter", "Ionic", "Stripe", "In-app purchases"],
      icon: "fas fa-mobile-alt"
    }
  ],

  // Featured projects (displayed prominently).
  // caseStudy: false hides the "View case study" button and the /projects/<slug> page.
  featuredProjects: [
    {
      slug: "sediwork",
      name: "SEDIWORK",
      tagline: "Healthcare workforce and rotation-planning SaaS used by hospitals",
      description: "Healthcare workforce and rotation-planning SaaS used by hospitals. Complex scheduling (assignments, substitutions, validation, conflict handling, plan publication) and an integrated LLM/RAG planning assistant.",
      role: "Company product · SEDIDOC GmbH",
      company: "SEDIDOC GmbH",
      technologies: ["Vue 3", "Nuxt", "TypeScript", "Pinia", "Directus", "PostgreSQL", "LLM / RAG"],
      contributions: [],
      visit: "",
      caseStudy: false,
      pictures: []
    },
    {
      slug: "dishify",
      name: "DISHIFY",
      tagline: "AI-powered meal-planning and recipe mobile app",
      description: "AI-powered meal-planning and recipe mobile app built with Flutter, Firebase and AI services, including onboarding, animated mobile UX and subscription payments (Stripe, in-app purchases).",
      role: "Personal project",
      technologies: ["Flutter", "Firebase", "AI services", "Stripe", "In-app purchases"],
      contributions: [
        "Developed a Flutter mobile application for AI-powered meal planning and recipe experiences, with a strong focus on onboarding, animation and responsive mobile UX",
        "Integrated the app with AI services, Firebase authentication, real-time data and REST APIs to deliver personalised and dynamic content",
        "Implemented and maintained subscription and payment workflows using Stripe and mobile in-app purchases",
        "Worked across application architecture, UI development and third-party service integrations to deliver production-ready mobile features"
      ],
      visit: "https://apps.apple.com/no/app/dishify-ai-recipe-generator/id6739636734?platform=iphone",
      ctaLabel: "View case study",
      pictures: [
        { img: require("./src/assets/portfolio/dishify/one.png"), alt: "Dishify meal planning home screen" },
        { img: require("./src/assets/portfolio/dishify/two.png"), alt: "Dishify AI recipe suggestions" },
        { img: require("./src/assets/portfolio/dishify/three.png"), alt: "Dishify recipe detail view" },
        { img: require("./src/assets/portfolio/dishify/four.png"), alt: "Dishify weekly meal planner" },
        { img: require("./src/assets/portfolio/dishify/five.png"), alt: "Dishify subscription and premium features" },
        { img: require("./src/assets/portfolio/dishify/six.png"), alt: "Dishify onboarding screen" }
      ]
    },
    {
      slug: "advisecampus",
      name: "AdviseCampus",
      tagline: "International education platform for higher education consultation and admissions",
      description: "International education platform (Angular, Directus, Laravel) with Stripe payments, a student-loan application flow and an automated English test with result emails and certificates.",
      role: "Full-Stack Developer · Part-Time",
      company: "AdviseCampus",
      date: "September 2023 – January 2025",
      technologies: ["Angular", "Directus", "Laravel", "PHP", "Stripe"],
      contributions: [
        "Built Angular interfaces with pagination, search, filtering and frontend/backend form validation to improve navigation and submission accuracy",
        "Structured and connected Directus data with frontend features and Laravel services, including transactional email and notification workflows",
        "Integrated Stripe payments and delivered end-to-end features such as a student-loan application flow and an English test with scoring, result emails and personalised certificates",
        "Guided and collaborated with a junior frontend developer, supporting implementation decisions, task delivery and code quality"
      ],
      visit: "https://www.advisecampus.com",
      ctaLabel: "View case study",
      pictures: [
        { img: require("./src/assets/portfolio/advisecampus/one.png"), alt: "AdviseCampus student portal homepage" },
        { img: require("./src/assets/portfolio/advisecampus/two.png"), alt: "AdviseCampus university search interface" },
        { img: require("./src/assets/portfolio/advisecampus/three.png"), alt: "AdviseCampus application tracking dashboard" },
        { img: require("./src/assets/portfolio/advisecampus/four.png"), alt: "AdviseCampus consultation booking" },
        { img: require("./src/assets/portfolio/advisecampus/five.png"), alt: "AdviseCampus student profile" },
        { img: require("./src/assets/portfolio/advisecampus/six.png"), alt: "AdviseCampus payment workflow" },
        { img: require("./src/assets/portfolio/advisecampus/seven.png"), alt: "AdviseCampus English test interface" },
        { img: require("./src/assets/portfolio/advisecampus/eight.png"), alt: "AdviseCampus loan application form" },
        { img: require("./src/assets/portfolio/advisecampus/nine.png"), alt: "AdviseCampus advisor dashboard" }
      ]
    },
    {
      slug: "asepha",
      name: "ASEPHA",
      tagline: "Healthcare app with appointment booking, prescription management and shipment tracking",
      description: "Healthcare app with appointment booking, prescription management, shipment tracking and card payments.",
      role: "Software Engineer",
      date: "2022",
      technologies: ["Flutter", "Directus", "DHL", "Stripe"],
      contributions: [
        "Built appointment reservation functionality allowing patients to select preferred doctors, dates and times",
        "Implemented prescription management so patients can view medications, dosages and doctor instructions after visits",
        "Integrated DHL shipment tracking so patients can monitor medication delivery in real time",
        "Developed secure bank card management and payment workflows for medical services and invoice settlement"
      ],
      contributions: [
        "Built appointment reservation functionality allowing patients to select preferred doctors, dates and times",
        "Implemented prescription management so patients can view medications, dosages and doctor instructions after visits",
        "Integrated DHL shipment tracking so patients can monitor medication delivery in real time",
        "Developed secure bank card management and payment workflows for medical services and invoice settlement"
      ],
      visit: "https://www.asepha.com/",
      ctaLabel: "View case study",
      pictures: [
        { img: require("./src/assets/portfolio/asepha/one.png"), alt: "ASEPHA healthcare app appointment booking" },
        { img: require("./src/assets/portfolio/asepha/two.png"), alt: "ASEPHA prescription management" },
        { img: require("./src/assets/portfolio/asepha/three.png"), alt: "ASEPHA shipment tracking" },
        { img: require("./src/assets/portfolio/asepha/four.png"), alt: "ASEPHA payment card management" },
        { img: require("./src/assets/portfolio/asepha/five.png"), alt: "ASEPHA patient dashboard" },
        { img: require("./src/assets/portfolio/asepha/six.png"), alt: "ASEPHA doctor selection" },
        { img: require("./src/assets/portfolio/asepha/seven.png"), alt: "ASEPHA appointment confirmation" },
        { img: require("./src/assets/portfolio/asepha/eight.png"), alt: "ASEPHA medication details" },
        { img: require("./src/assets/portfolio/asepha/nine.png"), alt: "ASEPHA profile settings" },
        { img: require("./src/assets/portfolio/asepha/ten.png"), alt: "ASEPHA invoice and payment" }
      ]
    }
  ],

  // Additional projects (compact grid)
  additionalProjects: [
    {
      slug: "leadersinhealth",
      name: "LEADERS IN HEALTH",
      tagline: "Non-profit network platform for diversity in Germany's healthcare system.",
      description:
        "Leaders in Health is the leading non-profit network for diversity in German healthcare. The platform supports digital events, podcasts, leadership circles, workshops and a doctoral programme for healthcare professionals.",
      role: "Full-Stack Developer",
      company: "SEDIDOC GmbH",
      date: "2022",
      technologies: ["Vue", "Nuxt.js", "Vuetify", "Vuex", "Directus"],
      contributions: [
        "Implemented user registration and members area with secure login, profile management and access to exclusive content",
        "Built the Akademi page presenting events, courses and educational content with structured data organisation",
        "Developed profile information update workflows allowing members to maintain their details",
        "Structured and connected the Directus backend to the frontend for seamless data retrieval and display"
      ],
      visit: "https://www.leadersinhealth.de/",
      ctaLabel: "Visit website",
      pictures: [
        { img: require("./src/assets/portfolio/lih/one.png"), alt: "Leaders in Health network platform homepage" },
        { img: require("./src/assets/portfolio/lih/two.png"), alt: "Leaders in Health members area" },
        { img: require("./src/assets/portfolio/lih/three.png"), alt: "Leaders in Health Akademi page" },
        { img: require("./src/assets/portfolio/lih/four.png"), alt: "Leaders in Health events listing" },
        { img: require("./src/assets/portfolio/lih/five.png"), alt: "Leaders in Health profile page" }
      ]
    },
    {
      slug: "usta",
      name: "USTA",
      tagline: "Service directory app for the Arab community in Turkey, covering multiple provinces.",
      description:
        "USTA is a comprehensive service directory app for the Arab community in Turkey, providing information on professionals, companies, restaurants and Arabic services across Turkey's provinces. The first communication platform of its kind covering a wide range of service fields.",
      role: "Software Engineer",
      company: "MIDADTEK",
      date: "2019 – 2020",
      technologies: ["Ionic", "Angular", "Firebase", "CoreUI"],
      contributions: [
        "Built the mobile application frontend using the Ionic framework for a cross-platform, responsive user experience",
        "Developed a CoreUI Angular admin panel with CRUD operations and Firebase database connectivity",
        "Designed and implemented the Firebase NoSQL database structure for efficient data storage and synchronisation",
        "Implemented a role-based permission system for secure admin panel access control",
        "Built reporting functionality for usage analytics and key performance monitoring",
        "Integrated push notifications to keep users informed of updates and announcements"
      ],
      visit: "https://apkpure.com/tr/usta/com.midadtek.usta",
      ctaLabel: "View project",
      pictures: [
        { img: require("./src/assets/portfolio/usta/one.jpg"), alt: "USTA service directory app" }
      ]
    },
    {
      slug: "tasks-management",
      name: "Tasks Management App",
      tagline: "Kanban board built with Vue 3 Composition API, Pinia and drag-and-drop task management.",
      description:
        "A task management application built with Vue.js leveraging the Composition API. The app provides an intuitive Kanban experience for managing tasks with due dates, cover images, comments, drag-and-drop reordering and advanced filtering.",
      role: "Frontend Developer",
      company: "Personal project",
      date: "2023",
      technologies: ["Vue 3", "Vuetify", "Pinia", "Vue Draggable"],
      contributions: [
        "Leveraged the Vue 3 Composition API for structured, maintainable and readable component code",
        "Implemented a Pinia store for centralised state management with data persistence strategies",
        "Integrated Vue Draggable for intuitive task reordering and Kanban board customisation",
        "Built advanced filtering options allowing users to sort and search tasks by due date and other criteria",
        "Designed and implemented a dynamic progress bar showing completed task percentage at a glance"
      ],
      visit: "https://tasks.avtech-sys.com/board",
      ctaLabel: "View project",
      pictures: [
        { img: require("./src/assets/portfolio/tasksmanagement/one.png"), alt: "Tasks management Kanban board" },
        { img: require("./src/assets/portfolio/tasksmanagement/two.png"), alt: "Tasks management task detail view" },
        { img: require("./src/assets/portfolio/tasksmanagement/three.png"), alt: "Tasks management filtering and progress" }
      ]
    }
  ],

  // Legacy web/mobile arrays kept for compatibility
  web: [],
  mobile: []
};

export default info;
