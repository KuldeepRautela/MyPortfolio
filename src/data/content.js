export const personal = {
  name: 'Kanchan Singh Rautela',
  firstName: 'Kanchan',
  lastName: 'Singh Rautela',
  title: 'Android Developer',
  tagline:
    'Designing and shipping high-quality, user-focused mobile apps with Kotlin, Jetpack Compose, and modern Android architecture.',
  experienceYears: '5',
  email: 'Kuldeeprautela999@gmail.com',
  phone: '9582948885',
  location: 'Bangalore, India',
  github: 'https://github.com/KuldeepRautela',
  linkedin: 'https://www.linkedin.com/in/kanchan-singh-rautela-96395316b',
  available: true,
  availabilityText: "I'm currently open to new opportunities. Let's build something great together.",
}

export const resume = {
  path: '/Kanchan_Singh_Rautela_Resume.pdf',
  fileName: 'Kanchan_Singh_Rautela_Resume.pdf',
  label: 'Download Resume',
}

export const about = {
  intro:
    'Hey there! I started building Android apps in 2021 and haven\'t stopped since. From crypto exchanges to apps with 10M+ downloads — want to see how the journey unfolded?',
  paragraphs: [
    'Results-driven Android Developer with 5 years of experience in designing, developing, and maintaining high-quality mobile applications. Proficient in Kotlin, Java, XML, and Jetpack Compose, with strong expertise in modern Android architecture components, clean code principles, and scalable app design.',
    'Skilled in building intuitive UIs, integrating RESTful APIs, and optimizing performance for production-ready apps. Passionate about crafting user-focused solutions across ed-tech, insurance, retail, crypto, and sports coaching.',
  ],
  highlights: [
    '5 Years Android Development',
    'Kotlin · Java · Jetpack Compose',
    'Apps with 10M+ Play Store downloads',
    'MVVM · Clean Architecture · Hilt',
  ],
}

export const journey = [
  {
    year: '2021',
    chapter: 1,
    chapterTitle: 'Where It All Began',
    story:
      'First full-time Android role. Real users, real money, real-time data — I was hooked on shipping production mobile apps.',
    role: 'Android Developer',
    company: 'Oodles Technologies Pvt Ltd',
    project: 'WethioX',
    period: 'Feb 2021 — Jul 2022',
    location: 'Gurgaon,Haryana,India',
    appLink:
      'https://play.google.com/store/apps/details?id=com.exchange.wethio.io&hl=en-US',
    learned:
      'WebSockets, MVVM with Coroutines, session management, and building trading UIs that stay responsive under load.',
    tech: ['Kotlin', 'MVVM', 'Retrofit', 'Coroutines', 'WebSockets'],
    highlights: [
      'Cryptocurrency exchange app for trading, wallet management, and secure digital asset storage.',
      'Real-time market updates via WebSockets for instant price sync across the app.',
      'Interactive UIs with robust error handling and session management.',
    ],
    achievements: [
      {
        title: 'Real-Time Market Engine',
        problem:
          'Traders needed live price updates without manual refresh — stale data meant missed opportunities.',
        solution:
          'Implemented WebSocket pipelines for instant price changes and live data synchronization across screens.',
        tags: ['WebSockets', 'Coroutines', 'MVVM'],
      },
    ],
    marquee: 'The Beginning • 2021 • Crypto • WebSockets • MVVM • Android • The Beginning • 2021 •',
  },
  {
    year: '2022',
    chapter: 2,
    chapterTitle: 'Scaling to Millions',
    story:
      'Ed-tech at scale. Ten million downloads taught me that onboarding, monetization, and analytics are as important as clean UI code.',
    role: 'Android Developer',
    company: 'Antino Labs Pvt Ltd',
    project: 'StudyIQ IAS (10M+ downloads)',
    period: 'Jul 2022 — Oct 2023',
    location: 'Gurgaon (Hybrid),Haryana,India',
    appLink:
      'https://play.google.com/store/apps/details?id=com.studyiq.android&hl=en-US',
    learned:
      'SDK integrations at scale, Compose for conversion flows, AdMob customization, and analytics that actually inform product decisions.',
    tech: ['Kotlin', 'Jetpack Compose', 'Truecaller SDK', 'AdMob', 'Trackier', 'MVVM'],
    highlights: [
      'Learning platform for UPSC, SSC, Banking with courses, video lectures, quizzes, and study material.',
      'Truecaller SDK for OTP-free login — 25% onboarding conversion boost.',
      'Compose upselling module — 15% premium conversion lift.',
      'Custom AdMob UI and Trackier SDK for analytics and marketing.',
    ],
    achievements: [
      {
        title: 'OTP-Free Onboarding',
        problem:
          'SMS OTP friction was dropping sign-ups on a high-traffic learning app.',
        solution:
          'Integrated Truecaller SDK for seamless login, boosting onboarding conversion by 25%.',
        tags: ['Truecaller', '25% conversion', 'SDK'],
      },
      {
        title: 'Premium Upsell Module',
        problem:
          'Premium subscriptions needed a modern, persuasive flow without slowing the app.',
        solution:
          'Built upselling module with Jetpack Compose, improving premium conversions by 15%.',
        tags: ['Jetpack Compose', '15% lift', 'MVVM'],
      },
    ],
    marquee: '10M+ Downloads • 2022 • EdTech • Compose • Antino • StudyIQ • 10M+ •',
  },
  {
    year: '2024',
    chapter: 3,
    chapterTitle: 'Retail & Compose',
    story:
      'Streetwear and sneakers at 1M+ users. Migrating to Compose showed me how much UI performance and maintainability can improve.',
    role: 'Android Developer',
    company: 'Heady Technologies',
    project: 'Hibbett | City Gear (1M+ downloads)',
    period: 'Feb 2024 — Jul 2024',
    location: 'Mumbai (Hybrid),Maharashtra,India',
    appLink:
      'https://play.google.com/store/apps/details?id=com.hibbett.android&hl=en-US',
    learned:
      'Incremental Compose migration, retail UX patterns, and raising quality through testing and code reviews.',
    tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Retail'],
    highlights: [
      'Retail app for Nike, adidas, Jordan releases and streetwear collections.',
      'Migrated a module to Jetpack Compose — better UI performance and maintainability.',
      'Testing, design implementation, bug fixes, and code reviews for stability.',
    ],
    achievements: [
      {
        title: 'Compose Migration',
        problem:
          'Legacy XML modules were harder to maintain and slower to iterate on for new retail features.',
        solution:
          'Migrated key module to Jetpack Compose, improving UI performance and developer velocity.',
        tags: ['Jetpack Compose', '1M+ users', 'Retail'],
      },
    ],
    marquee: 'Retail • 2024 • Compose • Hibbett • 1M+ • Sneakers • Retail • 2024 •',
  },
  {
    year: '2024',
    chapter: 4,
    chapterTitle: 'Enterprise & Security',
    story:
      'Insurance at national scale. Payments, SSL pinning, and Compose modules that had to be secure and fast.',
    role: 'Android Consultant',
    company: 'Prime Opportunity',
    project: 'OICL — Oriental Insurance Company Limited',
    period: 'Dec 2024 — Jul 2025',
    location: 'Delhi,India',
    appLink: 'https://play.google.com/store/apps/details?id=com.oicl.app',
    learned:
      'BillDesk payments, SSL pinning, Hilt + Flow architecture, and shipping regulated fintech features 40% faster.',
    tech: ['Jetpack Compose', 'MVVM', 'Hilt', 'Coroutines', 'Flow', 'BillDesk', 'SSL Pinning'],
    highlights: [
      'Buy, renew, and manage insurance policies with claims tracking and digital documents.',
      'Insurance modules with Compose, MVVM, Hilt — 40% faster feature delivery.',
      'BillDesk integration and SSL Pinning for payments and API security.',
    ],
    achievements: [
      {
        title: 'Insurance Buy & Renew',
        problem:
          'Policy purchase flows needed to be secure, fast, and easy to extend for new insurance products.',
        solution:
          'Built modules with Jetpack Compose, MVVM, Hilt, Flows & Coroutines — 40% faster feature delivery.',
        tags: ['Compose', 'Hilt', '40% faster'],
      },
      {
        title: 'Secure Payments',
        problem:
          'Payment failures and API vulnerabilities were unacceptable for a national insurance app.',
        solution:
          'Integrated BillDesk for seamless payments and SSL Pinning to protect user data and transactions.',
        tags: ['BillDesk', 'SSL Pinning', 'Security'],
      },
    ],
    marquee: 'Insurance • 2024 • OICL • BillDesk • SSL • Compose • Insurance •',
  },
  {
    year: '2025',
    chapter: 5,
    chapterTitle: 'Leveling Up',
    story:
      'Freelance and coaching tech. Building a video analysis app from scratch — annotations, skeletal overlays, and performance analytics.',
    role: 'Freelance Android Developer',
    company: 'Freelance',
    project: 'Coachable Analysis',
    period: 'Aug 2025 — Feb 2026',
    location: 'Remote',
    appLink: 'https://play.google.com/store/apps/details?id=com.able.app.coachable.videoanalysis',
    learned:
      'Custom Canvas rendering, video pipelines, frame-by-frame analytics, and complex editor state (undo, redo, shapes).',
    tech: ['Kotlin', 'Canvas', 'Video Processing', 'MVVM', 'Custom Analytics'],
    highlights: [
      'Video editor for coaching: screen recording, annotations, side-by-side comparison.',
      'Real-time skeletal overlay on athlete videos with frame-by-frame coordinates.',
      'Joint-based analytics — angle, velocity, acceleration on tap.',
    ],
    achievements: [
      {
        title: 'Skeletal Overlay Engine',
        problem:
          'Coaches needed precise body mechanics visualized on video — frame-accurate, not approximate.',
        solution:
          'Implemented real-time skeletal overlay rendering using frame-by-frame coordinate data on athlete footage.',
        tags: ['Canvas', 'Video', 'Analytics'],
      },
      {
        title: 'Video Editor Toolkit',
        problem:
          'Analysis workflows needed circles, arrows, freehand marks, and undo/redo without losing sync.',
        solution:
          'Built annotation tools with undo, redo, delete, and shape movement for precise coaching control.',
        tags: ['Custom UI', 'Editor', 'Sports'],
      },
    ],
    marquee: 'The Present • 2025 • Coaching • Video • Canvas • Freelance • 2025 •',
    isCurrent: true,
  },
]

export const journeyMilestones = journey.map((j) => ({
  year: j.year,
  title: j.chapterTitle,
  id: `chapter-${j.chapter}`,
}))

export const skillCategories = [
  {
    title: 'Android Development',
    items: [
      'Java',
      'Kotlin',
      'XML',
      'Jetpack Compose',
      'Compose Navigation',
      'Google Maps',
      'AdMob',
      'Kotlin Flow',
      'Coroutines',
      'Canvas',
      'ViewModel',
      'Room',
      'SQLite',
      'Data Binding',
      'LiveData',
    ],
  },
  {
    title: 'Architecture & Patterns',
    items: [
      'Clean Architecture',
      'MVVM',
      'MVI',
      'MVP',
      'MVC',
      'Multi-Module Architecture',
    ],
  },
  {
    title: 'Networking & Security',
    items: ['Retrofit', 'Ktor', 'OkHttp', 'GraphQL', 'Volley', 'SSL Pinning', 'Android Keystore'],
  },
  {
    title: 'Libraries & Services',
    items: [
      'Firebase (Auth, Crashlytics, FCM)',
      'BillDesk',
      'MoEngage',
      'Truecaller SDK',
      'Trackier SDK',
    ],
  },
  {
    title: 'Dependency Injection & Testing',
    items: ['Hilt', 'Dagger', 'JUnit 5', 'MockK'],
  },
  {
    title: 'Tools & Platforms',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Bitbucket',
      'CI/CD',
      'Android Studio',
      'Postman',
      'Jenkins',
    ],
  },
]

export const projects = [
  {
    title: 'StudyIQ IAS',
    category: 'EdTech',
    badge: '10M+ downloads',
    description:
      'StudyIQ is a learning app offering courses, video lectures, and study material for competitive exams like UPSC, SSC, and Banking — with quizzes, practice tests, and expert guidance.',
    tech: ['Kotlin', 'Jetpack Compose', 'Truecaller SDK', 'AdMob', 'Trackier', 'MVVM'],
    highlights: [
      'OTP-free login via Truecaller — 25% onboarding boost',
      'Compose upselling module — 15% premium conversion lift',
      'Custom AdMob UI for higher revenue without UX trade-offs',
    ],
    playStore:
      'https://play.google.com/store/apps/details?id=com.studyiq.android&hl=en-US',
  },
  {
    title: 'Coachable Analysis',
    category: 'Sports Tech',
    badge: 'Video Analysis',
    description:
      'Feature-rich video editor for coaching and performance analysis with screen recording, annotations, side-by-side comparison, and real-time skeletal overlays on athlete footage.',
    tech: ['Kotlin', 'Canvas', 'Video Processing', 'MVVM', 'Custom Analytics'],
    highlights: [
      'Annotations: circle, arrow, freehand with undo/redo',
      'Frame-by-frame skeletal overlay on videos',
      'Joint tap analytics: angle, velocity, acceleration',
    ],
    playStore:
      'https://play.google.com/store/apps/details?id=com.able.app.coachable.videoanalysis',
  },
  {
    title: 'OICL',
    category: 'FinTech / Insurance',
    badge: 'Enterprise',
    description:
      'The Oriental Insurance Company Limited app to purchase, renew, and manage insurance policies — track claims, access documents, and pay digitally with a secure experience.',
    tech: ['Jetpack Compose', 'MVVM', 'Hilt', 'Coroutines', 'Flow', 'BillDesk', 'SSL Pinning'],
    highlights: [
      'Buy/renew modules — 40% faster feature delivery',
      'BillDesk payment integration',
      'SSL Pinning for API security',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.oicl.app',
  },
  {
    title: 'Hibbett | City Gear',
    category: 'Retail',
    badge: '1M+ downloads',
    description:
      'Retail app for the latest sneaker releases and streetwear from top brands like Nike, adidas, and Jordan.',
    tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Retail'],
    highlights: [
      'Module migration to Jetpack Compose',
      'UI performance and maintainability improvements',
      'Testing, bug fixes, and code reviews',
    ],
    playStore:
      'https://play.google.com/store/apps/details?id=com.hibbett.android&hl=en-US',
  },
  {
    title: 'WethioX',
    category: 'Crypto',
    badge: 'Blockchain',
    description:
      'Cryptocurrency exchange and blockchain platform to trade, manage, and store digital assets with fast transactions, wallet integration, and a decentralized ecosystem.',
    tech: ['Kotlin', 'MVVM', 'Retrofit', 'Coroutines', 'WebSockets'],
    highlights: [
      'Real-time market updates via WebSockets',
      'Secure wallet and session management',
      'Interactive trading UIs with robust error handling',
    ],
    playStore:
      'https://play.google.com/store/apps/details?id=com.exchange.wethio.io&hl=en-US',
  },
]

export const education = [
  {
    degree: 'Bachelor of Computer Applications',
    institution: 'Indira Gandhi National Open University',
    period: '2016 — 2020',
  },
  {
    degree: 'GNIIT Digital Program (Diploma)',
    institution: 'NIIT Delhi',
    period: 'Nov 2016 — Apr 2019',
  },
]

export const faq = [
  {
    question: 'What do you specialize in?',
    answer:
      'Android development with Kotlin and Jetpack Compose. I build production apps with MVVM, Clean Architecture, REST APIs, Room, Coroutines, and secure integrations — from ed-tech and insurance to retail and sports coaching.',
  },
  {
    question: 'Tell me about your experience',
    answer:
      '5 years across Oodles Technologies, Antino Labs (StudyIQ 10M+ downloads), Heady Technologies (Hibbett 1M+), Prime Opportunity (OICL insurance), and freelance work on Coachable Analysis. I\'ve shipped multiple Play Store apps end to end.',
  },
  {
    question: 'Are you available for new opportunities?',
    answer:
      'Yes! I\'m open to full-time, contract, and freelance Android roles. I work well in remote and hybrid teams and enjoy shipping user-focused apps with measurable impact.',
  },
  {
    question: 'What\'s your approach to Android architecture?',
    answer:
      'MVVM with clear separation: UI in Compose/XML, business logic in ViewModels, data in repositories. I use Hilt for DI, Coroutines and Flow for async work, and pick Room or Retrofit based on the feature. Security (SSL pinning, keystore) and performance are planned early, not patched later.',
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export const sectionNav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const heroQuickLinks = [
  { id: 'journey', label: 'My Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
