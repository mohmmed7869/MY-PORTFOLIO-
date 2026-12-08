import {
  CertificateItem,
  DeveloperProfile,
  ProjectItem,
} from '../types/portfolio';

export const DEFAULT_PORTRAIT_URL =
  '/src/assets/images/developer_portrait_1796765153517.jpg';

export const CV_PDF_URL = '/assets/aistudio/1Mohmmed_Musrea_597003ca.pdf';

export const INITIAL_PROFILE: DeveloperProfile = {
  name: 'محمد مسرع',
  englishName: 'MOHMMED MUSREA',
  role: 'خريج الذكاء الاصطناعي والابتكار الرقمي · مطور ويب متكامل',
  roleEn: 'AI & Digital Innovation Graduate · Full-Stack Developer',
  headline: 'أبني منصات ذكية وتطبيقات ويب متكاملة من الفكرة إلى الإنتاج',
  headlineEn: 'Engineering Intelligent Platforms & Scalable Full-Stack Web Applications',
  bio: 'خريج تقنية المعلومات من جامعة الرازي (2026) متخصص في الذكاء الاصطناعي، الابتكار الرقمي، وتطوير الويب المتكامل. أمتلك خبرة عملية في بناء الأنظمة القابلة للتوسع، دمج نماذج اللغة الكبيرة، وتطوير منصات التواصل الفوري باستخدام React وTypeScript وNode.js وMongoDB.',
  bioEn: 'Forward-thinking Information Technology Graduate from Al-Razi University (2026) specializing in Artificial Intelligence, Digital Innovation, and Full-Stack Web Development. Experienced in building scalable digital platforms, integrating OpenAI LLMs, and engineering real-time systems with React, TypeScript, Node.js, and MongoDB.',
  location: 'صنعاء، اليمن',
  locationEn: "Sana'a, Yemen",
  phone: '+967 783 332 292',
  email: 'mohom77393@gmail.com',
  githubUrl: 'https://github.com/mohmmed7869',
  linkedinUrl: 'https://www.linkedin.com/in/mohammed-al-sdeah-6a2b7125b',
  cvUrl: CV_PDF_URL,
  cvFileName: 'Mohammed_Musrea_CV.pdf',
  educationTitle: 'بكالوريوس تقنية المعلومات (Bachelor of Information Technology)',
  educationTitleEn: 'Bachelor of Information Technology',
  educationPlace: 'جامعة الرازي · دفعة 2026',
  educationPlaceEn: 'Al-Razi University · Class of 2026',
  experienceYears: '2026',
  systemsDelivered: '10+',
  avatarUrl: DEFAULT_PORTRAIT_URL,
  skills: [
    {
      group: 'الواجهات الأمامية',
      groupEn: 'Frontend',
      items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    {
      group: 'الأنظمة الخلفية وقواعد البيانات',
      groupEn: 'Backend & Databases',
      items: ['Node.js', 'Express.js', 'RESTful APIs', 'MongoDB', 'Data Modeling'],
    },
    {
      group: 'الذكاء الاصطناعي',
      groupEn: 'AI & Intelligent Systems',
      items: ['OpenAI API', 'AI Candidate Matching', 'NLP', 'Prompt Engineering', 'Decision Systems'],
    },
    {
      group: 'التواصل الفوري والسحابة',
      groupEn: 'Real-Time & Cloud',
      items: ['Socket.IO', 'WebRTC', 'PeerJS', 'Cloudinary', 'Firebase FCM'],
    },
    {
      group: 'الأدوات والمنهجيات',
      groupEn: 'Tools & Methods',
      items: ['Git', 'GitHub', 'Postman', 'Figma', 'UML', 'SDLC'],
    },
  ],
  languages: ['العربية (اللغة الأم)', 'الإنجليزية (إجادة مهنية · TOEFL)'],
  languagesEn: ['Arabic (Native)', 'English (Professional Proficiency · TOEFL)'],
  softSkills: [
    'التفكير التحليلي',
    'حل المشكلات المعقدة',
    'العمل الجماعي (Agile)',
    'القيادة وتنسيق المشاريع',
    'البحث التقني وتصميم الأنظمة',
  ],
  softSkillsEn: [
    'Analytical Thinking',
    'Complex Problem Solving',
    'Agile Collaboration',
    'Leadership & Coordination',
    'Technical Research & System Design',
  ],
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-jobify-ai',
    title: 'Jobify — منصة التوظيف الذكية بالذكاء الاصطناعي',
    titleEn: 'Jobify — AI-Powered Recruitment Platform',
    categoryKey: 'ai',
    year: '2026',
    summary:
      'مشروع التخرج: منصة توظيف متكاملة تجمع بين مطابقة المرشحين للوظائف دلالياً باستخدام OpenAI LLMs ومقابلات الفيديو المباشرة والمراسلة الفورية.',
    summaryEn:
      'Graduation Project: A comprehensive human-centered recruitment platform combining semantic candidate-to-job matching via OpenAI LLMs, NLP routines, live video interviews, and real-time messaging.',
    architectureNotes:
      'بُنيت المنصة بمعمارية متكاملة تضم مصادقة متعددة الصلاحيات، محرك مطابقة دلالي عبر OpenAI API وNLP، غرف مقابلات فيديو فورية عبر WebRTC وPeerJS، رسائل لحظية بـ Socket.IO، وإدارة الوسائط عبر Cloudinary مع إشعارات Firebase FCM.',
    architectureNotesEn:
      'Engineered with role-based authentication, semantic LLM matching via OpenAI API, peer-to-peer live video interview rooms using WebRTC & PeerJS, low-latency Socket.IO messaging, Cloudinary asset routing, and Firebase FCM push alerts.',
    impactMetric:
      'أتمتة فرز ومطابقة المرشحين مع إجراء مقابلات فيديو مباشرة داخل المتصفح',
    impactMetricEn:
      'Automated semantic candidate matching paired with in-browser live video interviews',
    techStack: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'OpenAI API',
      'Socket.IO',
      'WebRTC',
      'Firebase FCM',
    ],
    imageUrl: '/src/assets/images/project_cloud_platform_1796765154225.jpg',
    liveUrl: 'https://jobify-steel-omega.vercel.app/',
    repoUrl: 'https://github.com/mohmmed7869',
    featured: true,
  },
  {
    id: 'proj-saudi-yemeni-center',
    title: 'المركز السعودي اليمني — بوابة مؤسسية وخدمية متكاملة',
    titleEn: 'Saudi Yemeni Center — Institutional Web Platform',
    categoryKey: 'web',
    year: '2025',
    summary:
      'منصة ويب رسمية حديثة تعرض خدمات المركز ومبادراته بتجربة تصفح متجاوبة وسريعة تدعم مختلف الأجهزة والشاشات.',
    summaryEn:
      'A modern production web portal presenting institutional services and initiatives with responsive UI design, fast load speeds, and cross-browser consistency.',
    architectureNotes:
      'تم تصميم الواجهة مع مراعاة معايير الوصول وسرعة التحميل، وهيكلة المحتوى بشكل منظم يسهّل على الزوار الوصول للخدمات والمعلومات والتواصل المباشر.',
    architectureNotesEn:
      'Built with clean component architecture, structured content hierarchy, responsive layouts across mobile and desktop, and streamlined navigation to core services.',
    impactMetric:
      'تجربة تصفح فورية منشورة في الإنتاج ومتوافقة بالكامل مع الهواتف والحواسيب',
    impactMetricEn:
      'Live production deployment optimized for fast accessibility across desktop and mobile',
    techStack: ['React.js', 'Tailwind CSS', 'JavaScript', 'Responsive UI', 'Netlify'],
    imageUrl: '/src/assets/images/project_dev_workbench_1796765154640.jpg',
    liveUrl: 'https://saudi-yemeni-center.netlify.app/',
    repoUrl: 'https://github.com/mohmmed7869',
    featured: true,
  },
  {
    id: 'proj-realtime-webrtc-hub',
    title: 'منظومة المقابلات الفورية والتنبيهات اللحظية',
    titleEn: 'Real-Time Video & Messaging Hub',
    categoryKey: 'realtime',
    year: '2025',
    summary:
      'وحدة اتصال منخفضة الكمون للمحادثات النصية ومكالمات الفيديو نظير-لنظير مع إشعارات سحابية فورية.',
    summaryEn:
      'Low-latency real-time messaging and peer-to-peer live video rooms backed by instant cloud push notifications.',
    architectureNotes:
      'اعتماد غرف WebRTC وPeerJS لنقل الصوت والصورة مباشرة بين الطرفين مع قنوات Socket.IO لتبادل الإشارات وحالة الاتصال وربطها بتنبيهات Firebase Cloud Messaging.',
    architectureNotesEn:
      'Implemented WebRTC and PeerJS media signaling over Socket.IO channels paired with automated Firebase Cloud Messaging push notification pipelines.',
    impactMetric:
      'نقل فوري للمحادثات والإشعارات مع استقرار عالٍ لجلسات المقابلات المباشرة',
    impactMetricEn:
      'Sub-second signaling delivery and resilient peer-to-peer video sessions',
    techStack: ['Socket.IO', 'WebRTC', 'PeerJS', 'Firebase FCM', 'Node.js'],
    imageUrl: '/src/assets/images/project_fintech_app_1796765154864.jpg',
    repoUrl: 'https://github.com/mohmmed7869',
    featured: false,
  },
  {
    id: 'proj-scalable-rest-apis',
    title: 'هندسة واجهات برمجية (RESTful APIs) وأنظمة قواعد البيانات',
    titleEn: 'Scalable RESTful APIs & Data Modeling Architecture',
    categoryKey: 'backend',
    year: '2024',
    summary:
      'تطوير حزمة خدمات خلفية آمنة لإدارة جلسات المستخدمين، التحقق من الصلاحيات، وهيكلة بيانات MongoDB وتوزيع الوسائط.',
    summaryEn:
      'Decoupled backend routing, normalized MongoDB schemas, secure session authentication, and cloud media pipelines.',
    architectureNotes:
      'تطبيق مبادئ هندسة البرمجيات ونماذج UML لضمان فصل الطبقات، تحسين مسارات التوجيه، وربط التخزين السحابي عبر Cloudinary.',
    architectureNotesEn:
      'Applied UML structural modeling and SDLC rigor to build clean, decoupled Express.js REST endpoints with Cloudinary media asset routing.',
    impactMetric:
      'بنية خلفية منظمة وقابلة للتوسع مع تحكم دقيق في الجلسات والأمان',
    impactMetricEn:
      'Modular, scalable backend foundation with strict role-based security',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'UML'],
    repoUrl: 'https://github.com/mohmmed7869',
    featured: false,
  },
];

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-toefl',
    title: 'TOEFL Certificate — شهادة إجادة اللغة الإنجليزية الأكاديمية',
    titleEn: 'TOEFL Certificate',
    issuer: 'ETS TOEFL',
    issuerEn: 'ETS TOEFL',
    issueDate: '2025',
    credentialId: 'TOEFL-CERT-ENG',
    category: 'اللغات والاعتماد الدولي',
    categoryEn: 'Languages & International Proficiency',
    summary:
      'اعتماد دولي يوثق الكفاءة المهنية والأكاديمية في قراءة وكتابة وفهم اللغة الإنجليزية في بيئات العمل التقنية.',
    summaryEn:
      'Internationally recognized certification validating professional and academic English proficiency for global engineering teams.',
  },
  {
    id: 'cert-ai-training',
    title: 'Artificial Intelligence Training — برنامج تدريبي في الذكاء الاصطناعي',
    titleEn: 'Artificial Intelligence Training',
    issuer: 'برنامج تدريبي متخصص',
    issuerEn: 'Specialized AI Training Program',
    issueDate: '2025',
    credentialId: 'AI-TRN-2025',
    category: 'الذكاء الاصطناعي',
    categoryEn: 'Artificial Intelligence',
    summary:
      'تدريب عملي مكثف على تطبيقات الذكاء الاصطناعي، معالجة اللغات الطبيعية (NLP)، وبناء الأنظمة المدعومة بنماذج اللغة الكبيرة.',
    summaryEn:
      'Intensive practical training in Artificial Intelligence workflows, Natural Language Processing (NLP), and LLM-assisted systems.',
  },
  {
    id: 'cert-adv-software',
    title: 'Advanced Software Courses — دورات متقدمة في هندسة البرمجيات',
    titleEn: 'Advanced Software Courses',
    issuer: 'برامج تطوير البرمجيات المتقدمة',
    issuerEn: 'Software Engineering Track',
    issueDate: '2025',
    credentialId: 'SW-ADV-2025',
    category: 'هندسة البرمجيات',
    categoryEn: 'Software Engineering',
    summary:
      'تعمق في معمارية الويب المتكاملة، تطوير واجهات البرمجة RESTful APIs، وإدارة دورة حياة البرمجيات (SDLC).',
    summaryEn:
      'Advanced coursework covering full-stack web architecture, RESTful API design, and Software Development Life Cycle (SDLC).',
  },
  {
    id: 'cert-business-english',
    title: 'Diploma in Business English — دبلوم اللغة الإنجليزية للأعمال',
    titleEn: 'Diploma in Business English',
    issuer: 'برنامج دبلوم مهني',
    issuerEn: 'Professional Diploma Program',
    issueDate: '2024',
    credentialId: 'DIP-BUS-ENG',
    category: 'التواصل المهني',
    categoryEn: 'Business Communication',
    summary:
      'تأهيل متخصص في مهارات التواصل المؤسسي، كتابة الوثائق التقنية، والعروض المهنية باللغة الإنجليزية.',
    summaryEn:
      'Professional qualification in corporate communication, technical documentation, and business presentations in English.',
  },
  {
    id: 'cert-graphic-design',
    title: 'Diploma in Graphic Design — دبلوم التصميم الجرافيكي',
    titleEn: 'Diploma in Graphic Design',
    issuer: 'برنامج دبلوم التصميم',
    issuerEn: 'Design Diploma Program',
    issueDate: '2024',
    credentialId: 'DIP-GFX-DES',
    category: 'التصميم وتجربة المستخدم',
    categoryEn: 'Design & Visual UI',
    summary:
      'إتقان أسس التصميم البصري، التكوين، الألوان، والتوازن الطباعي مما ينعكس مباشرة على جودة واجهات المستخدم (UI).',
    summaryEn:
      'Comprehensive training in visual hierarchy, typography, composition, and color theory applied directly to modern UI design.',
  },
];
