// All the text on the site lives in this file. Edit it, push to main, and the
// site rebuilds. Components only display what is here.
//
// Screenshots: put originals in a folder per project and run
//   npm run images -- <folder>
// which writes WebP files to public/images/projects/<slug>/ and records their
// sizes in content/images.json. Then list them under the project's `images`
// below by file name without extension (e.g. 'one').

export interface Link {
  label: string
  href: string
}

export interface Experience {
  company: string
  role: string
  location: string
  start: string
  end: string
  summary: string
  tags: string[]
}

export interface ProjectImage {
  /** File name without extension, inside public/images/projects/<slug>/ */
  file: string
  alt: string
}

export interface Project {
  slug: string
  title: string
  /** Shown on the card */
  summary: string
  tags: string[]
  /** "Personal project", a company name, … */
  context?: string
  link?: Link
  /** When present, the project gets its own page at /projects/<slug> */
  detail?: {
    description: string
    highlights: string[]
    images: ProjectImage[]
  }
  /** Smaller card in the "More projects" list */
  secondary?: boolean
}

export interface SkillGroup {
  title: string
  items: string[]
}

export const portfolio = {
  siteUrl: 'https://hishamooo.github.io',
  cvPath: '/Hisham-Al-Hafez-CV.pdf',

  person: {
    name: 'Hisham Al Hafez',
    title: 'Full-Stack Software Engineer | Vue.js · Nuxt · TypeScript · AI/LLM features',
    jobTitle: 'Full-Stack Software Engineer',
    location: 'Madrid, Spain',
    email: 'hisham.hafez96@outlook.com',
    linkedin: 'https://www.linkedin.com/in/hisham-al-hafez/',
    github: 'https://github.com/Hishamooo',
  },

  seo: {
    title: 'Hisham Al Hafez — Full-Stack Software Engineer',
    description:
      'Full-Stack Software Engineer in Madrid building production web products with Vue 3, Nuxt and TypeScript, including LLM and RAG features.',
  },

  about:
    'Full-Stack Software Engineer in Madrid with 7+ years of experience building production web and mobile products for international, English-speaking teams. At SEDIDOC I work on SEDIWORK, a healthcare SaaS platform for hospital workforce and rotation planning used by hospitals. I co-developed its LLM-powered planning assistant using retrieval-augmented generation (RAG) and structured application context, and I deliver complex scheduling features end-to-end across Vue 3, Nuxt, TypeScript, Pinia, Directus and PostgreSQL. I care about quality: Cypress and Vitest coverage, fixing CI failures and race conditions, and daily code review across frontend and backend.',

  education: 'BSc in Computer Science, Damascus University (2014 – 2018)',
  languages: 'English (full professional proficiency), Turkish (B1)',

  experience: [
    {
      company: 'SEDIDOC GmbH',
      role: 'Software Developer (Full-Stack)',
      location: 'Germany, Remote',
      start: 'Jun 2022',
      end: 'Present',
      summary:
        'Work on SEDIWORK, a healthcare SaaS platform for hospital workforce and rotation planning. Co-developed its LLM-powered planning assistant (RAG with structured application context) and deliver complex scheduling features end-to-end.',
      tags: ['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Directus', 'PostgreSQL', 'Cypress', 'Vitest', 'Docker'],
    },
    {
      company: 'AdviseCampus',
      role: 'Full-Stack Developer (Part-Time)',
      location: 'Istanbul, Turkey',
      start: 'Sep 2023',
      end: 'Jan 2025',
      summary:
        'Built an international education platform with Stripe payments, a student-loan application flow and an automated English test with result emails and certificates.',
      tags: ['Angular', 'Directus', 'Laravel', 'Stripe'],
    },
    {
      company: 'MIDADTEK',
      role: 'Software Engineer',
      location: 'Istanbul, Turkey',
      start: 'Mar 2019',
      end: 'May 2022',
      summary:
        'Built web and mobile applications for healthcare, education and service platforms, integrating Firebase and Stripe and Iyzico payments.',
      tags: ['Angular', 'Ionic', 'TypeScript', 'Firebase', 'Stripe', 'Iyzico'],
    },
    {
      company: 'Loxiy',
      role: 'Software Engineer (Part-Time)',
      location: 'Istanbul, Turkey, Remote',
      start: 'Sep 2020',
      end: 'Oct 2021',
      summary: 'Built and launched the company website and worked on its web and mobile applications.',
      tags: ['Angular', 'Ionic', 'Firebase'],
    },
  ] satisfies Experience[],

  projects: [
    {
      slug: 'sediwork',
      title: 'SEDIWORK',
      context: 'SEDIDOC GmbH',
      summary:
        'Healthcare workforce and rotation-planning SaaS used by hospitals. Complex scheduling (assignments, substitutions, validation, conflict handling, plan publication) and an integrated LLM/RAG planning assistant.',
      tags: ['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Directus', 'PostgreSQL', 'LLM / RAG'],
    },
    {
      slug: 'dishify',
      title: 'DISHIFY',
      context: 'Personal project',
      summary:
        'AI-powered meal-planning and recipe mobile app built with Flutter, Firebase and AI services, including onboarding, animated mobile UX and subscription payments (Stripe, in-app purchases).',
      tags: ['Flutter', 'Firebase', 'AI services', 'Stripe', 'In-app purchases'],
      link: {
        label: 'App Store',
        href: 'https://apps.apple.com/no/app/dishify-ai-recipe-generator/id6739636734?platform=iphone',
      },
      detail: {
        description:
          'AI-powered meal-planning and recipe mobile app built with Flutter, Firebase and AI services, including onboarding, animated mobile UX and subscription payments (Stripe, in-app purchases).',
        highlights: [
          'Flutter mobile app for AI-powered meal planning and recipes, with a strong focus on onboarding, animation and responsive mobile UX',
          'Integrated AI services, Firebase authentication, real-time data and REST APIs for personalised content',
          'Subscription and payment workflows with Stripe and in-app purchases',
        ],
        images: [
          { file: 'one', alt: 'DISHIFY meal planning home screen' },
          { file: 'two', alt: 'DISHIFY AI recipe suggestions' },
          { file: 'three', alt: 'DISHIFY recipe detail view' },
          { file: 'four', alt: 'DISHIFY weekly meal planner' },
          { file: 'five', alt: 'DISHIFY subscription and premium features' },
          { file: 'six', alt: 'DISHIFY onboarding screen' },
        ],
      },
    },
    {
      slug: 'advisecampus',
      title: 'AdviseCampus',
      context: 'AdviseCampus',
      summary:
        'International education platform (Angular, Directus, Laravel) with Stripe payments, a student-loan application flow and an automated English test with result emails and certificates.',
      tags: ['Angular', 'Directus', 'Laravel', 'PHP', 'Stripe'],
      link: { label: 'Website', href: 'https://www.advisecampus.com' },
      detail: {
        description:
          'International education platform supporting students seeking consultation and admission guidance for higher education abroad.',
        highlights: [
          'Built Angular interfaces with pagination, search, filtering and frontend/backend form validation to improve navigation and submission accuracy',
          'Structured and connected Directus data with frontend features and Laravel services, including transactional email and notification workflows',
          'Integrated Stripe payments and delivered end-to-end features such as a student-loan application flow and an English test with scoring, result emails and personalised certificates',
          'Guided and collaborated with a junior frontend developer, supporting implementation decisions, task delivery and code quality',
        ],
        images: [
          { file: 'one', alt: 'AdviseCampus student portal homepage' },
          { file: 'two', alt: 'AdviseCampus university search interface' },
          { file: 'three', alt: 'AdviseCampus application tracking dashboard' },
          { file: 'four', alt: 'AdviseCampus consultation booking' },
          { file: 'five', alt: 'AdviseCampus student profile' },
          { file: 'six', alt: 'AdviseCampus payment workflow' },
          { file: 'seven', alt: 'AdviseCampus English test interface' },
          { file: 'eight', alt: 'AdviseCampus loan application form' },
          { file: 'nine', alt: 'AdviseCampus advisor dashboard' },
        ],
      },
    },
    {
      slug: 'asepha',
      title: 'ASEPHA',
      summary: 'Healthcare app with appointment booking, prescription management, shipment tracking and card payments.',
      tags: ['Flutter', 'Directus', 'Stripe', 'DHL tracking'],
      link: { label: 'Website', href: 'https://www.asepha.com/' },
      detail: {
        description:
          'A digital healthcare application that helps patients manage their healthcare journey: booking appointments, accessing prescriptions, tracking shipments and managing payment cards.',
        highlights: [
          'Appointment reservation, letting patients choose their preferred doctor, date and time',
          'Prescription management so patients can view medications, dosages and doctor instructions after visits',
          'DHL shipment tracking so patients can follow medication delivery',
          'Card management and payment workflows for medical services and invoice settlement',
        ],
        images: [],
      },
    },
    {
      slug: 'leadersinhealth',
      title: 'Leaders in Health',
      secondary: true,
      summary: 'Non-profit network platform for diversity in German healthcare, with a members area and an academy of events and courses.',
      tags: ['Vue', 'Nuxt', 'Vuetify', 'Vuex', 'Directus'],
      link: { label: 'Website', href: 'https://www.leadersinhealth.de/' },
      detail: {
        description:
          'Leaders in Health is a non-profit network for diversity in German healthcare. The platform supports digital events, podcasts, leadership circles, workshops and a doctoral programme for healthcare professionals.',
        highlights: [
          'User registration and a members area with secure login, profile management and access to exclusive content',
          'The Akademie page presenting events, courses and educational content',
          'Profile update workflows so members can maintain their details',
          'Structured the Directus backend and connected it to the frontend',
        ],
        images: [
          { file: 'one', alt: 'Leaders in Health homepage' },
          { file: 'two', alt: 'Leaders in Health members area' },
          { file: 'three', alt: 'Leaders in Health academy page' },
          { file: 'four', alt: 'Leaders in Health events listing' },
          { file: 'five', alt: 'Leaders in Health profile page' },
        ],
      },
    },
    {
      slug: 'usta',
      title: 'USTA',
      secondary: true,
      summary: 'Service directory app for the Arab community in Turkey, with an Angular admin panel and push notifications.',
      tags: ['Ionic', 'Angular', 'Firebase', 'CoreUI'],
      link: { label: 'App listing', href: 'https://apkpure.com/tr/usta/com.midadtek.usta' },
      detail: {
        description:
          'A service directory app for the Arab community in Turkey, with information on professionals, companies, restaurants and Arabic services across Turkey’s provinces.',
        highlights: [
          'Built the cross-platform mobile app with Ionic',
          'Developed a CoreUI Angular admin panel with CRUD operations backed by Firebase',
          'Designed the Firebase NoSQL data structure',
          'Role-based permissions for the admin panel, usage reporting and push notifications',
        ],
        images: [{ file: 'one', alt: 'USTA service directory app screens' }],
      },
    },
    {
      slug: 'tasks-management',
      title: 'Tasks Management App',
      context: 'Personal project',
      secondary: true,
      summary: 'Kanban board built with the Vue 3 Composition API and Pinia, with drag-and-drop, filtering and progress tracking.',
      tags: ['Vue 3', 'Vuetify', 'Pinia', 'Vue Draggable'],
      link: { label: 'Live demo', href: 'https://tasks.avtech-sys.com/board' },
      detail: {
        description:
          'A Kanban task manager for tasks with due dates, cover images and comments, drag-and-drop reordering and filtering.',
        highlights: [
          'Composition API components and a Pinia store with persistence',
          'Drag-and-drop task reordering with Vue Draggable',
          'Filtering and sorting by due date and other criteria',
          'A progress bar showing the share of completed tasks',
        ],
        images: [
          { file: 'one', alt: 'Kanban board with task columns' },
          { file: 'two', alt: 'Task detail view' },
          { file: 'three', alt: 'Task filtering and progress bar' },
        ],
      },
    },
  ] satisfies Project[] as Project[],

  /** Old project URLs that now redirect to the projects section. */
  retiredProjectSlugs: ['sediwork', 'sediwork-v1'],

  skills: [
    { title: 'Frontend', items: ['Vue 3', 'Nuxt', 'TypeScript', 'JavaScript', 'Pinia', 'Vuetify', 'Angular', 'Tailwind CSS', 'SCSS'] },
    {
      title: 'Backend & data',
      items: ['Node.js', 'Directus', 'REST APIs', 'PostgreSQL', 'MySQL', 'Firebase', 'PHP', 'Laravel'],
    },
    { title: 'AI', items: ['LLM integration', 'RAG', 'Prompt and context engineering'] },
    { title: 'Testing & delivery', items: ['Cypress', 'Vitest', 'Docker', 'CI/CD', 'Git'] },
    { title: 'Mobile & payments', items: ['Flutter', 'Ionic', 'Stripe', 'In-app purchases'] },
  ] satisfies SkillGroup[],
}
