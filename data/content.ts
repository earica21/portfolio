export type Category = "Medical Imaging" | "RAG & AI" | "Mobile" | "Web" | "Game" | "Systems";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: Category;
  tags: string[];
  course?: string;
  featured?: boolean;
  /** what you personally built */
  role?: string;
  /** result or what you learned */
  outcome?: string;
  /** true = placeholder text, replace with real report details */
  draft?: boolean;
  link?: string;
}

const allProjects: Project[] = [
  {
    slug: "medical-image-analysis",
    title: "Medical Image Analysis",
    summary:
      "Course project on image processing for medical images. Placeholder: describe the dataset, the methods you used (e.g. segmentation, filtering, deep learning) and the result.",
    category: "Medical Imaging",
    tags: ["Python", "Image Processing"],
    course: "Medical Image Analysis · Koç University",
    featured: true,
    draft: true,
  },
  {
    slug: "rag-project",
    title: "Retrieval-Augmented Generation Project",
    summary:
      "Placeholder: what documents it answers questions about, how retrieval works (embeddings, vector store), which model you used and how you evaluated answers.",
    category: "RAG & AI",
    tags: ["Python", "RAG", "LLM"],
    featured: true,
    draft: true,
  },
  {
    slug: "health-monitoring-app",
    title: "Health Monitoring App",
    summary:
      "Cross-platform Flutter app for real-time health monitoring with Firebase Realtime Database and push notifications, built in a 4-person agile team.",
    category: "Mobile",
    tags: ["Flutter", "Dart", "Firebase"],
    featured: true,
  },
  {
    slug: "unity-obstacle-course",
    title: "Unity Obstacle Course",
    summary:
      "Shooting and ball-throwing obstacle course made in Unity at ARGEM High School for a TÜBİTAK 4006 exhibition.",
    category: "Game",
    tags: ["Unity", "C#"],
    featured: true,
  },
  {
    slug: "java-team-game",
    title: "Java Team Game",
    summary:
      "Placeholder: team game project at Koç University. Describe the game, your role in the team and the design patterns you applied.",
    category: "Game",
    tags: ["Java", "OOP"],
    course: "Koç University",
    draft: true,
  },
  {
    slug: "library-app",
    title: "Library Management App",
    summary:
      "Placeholder: C# library application and the database course project. Describe features and the schema.",
    category: "Systems",
    tags: ["C#", "SQL"],
    course: "Koç University",
    draft: true,
  },
];

/** Drafts (placeholder text) stay hidden until the real report details are filled in. */
export const projects: Project[] = allProjects.filter((p) => !p.draft);

export interface Role {
  org: string;
  title: string;
  date: string;
  points: string[];
}

export const experience: Role[] = [
  {
    org: "KoçDigital",
    title: "Software Engineer & Business Analyst (Part-Time)",
    date: "Nov 2025 – Oct 2026",
    points: [
      "Worked on a production MES used across Koç Group subsidiaries in multiple sectors; shipped features from backend services to real-time dashboards.",
      "Ran kick-off and feedback meetings with customers, detailed their requests and handed them to developers as specifications and user stories.",
    ],
  },
  {
    org: "ING Bank",
    title: "iOS App Developer Intern",
    date: "Aug 2025 – Sep 2025",
    points: [
      "Built Swift debounce and throttle utilities to improve search and scroll performance in a high-traffic banking app.",
      "Created reusable UIKit components following SOLID principles.",
    ],
  },
  {
    org: "KoçDigital",
    title: "Software Engineer Intern",
    date: "Jun 2025 – Aug 2025",
    points: [
      "Set up a microservice architecture with Docker and Rancher.",
      "Built Vue.js/TypeScript dashboard features with ECharts and a rules engine for telemetry data.",
    ],
  },
  {
    org: "Barikat Cyber Security",
    title: "Penetration Testing Intern",
    date: "Aug 2024 – Sep 2024",
    points: ["Supervised penetration testing with Kali Linux, Metasploit and Nmap; wrote vulnerability reports."],
  },
  {
    org: "Electrosalus",
    title: "Android App Developer Intern",
    date: "Jul 2024 – Aug 2024",
    points: ["Delivered a Flutter health monitoring app with Firebase Realtime Database and push notifications."],
  },
  {
    org: "LOCTAPS",
    title: "Android App Developer (Part-Time)",
    date: "Sep 2023 – Mar 2024",
    points: ["Built real-time chat and live location sharing in a startup Flutter app with Firebase and REST APIs."],
  },
  {
    org: "ASELSAN",
    title: "Information Technologies Intern",
    date: "Jul 2019 – Sep 2019",
    points: ["Supported embedded software research in radio communication systems."],
  },
  {
    org: "TUSAŞ",
    title: "Software Engineering Intern",
    date: "Jul 2018 – Sep 2018",
    points: ["Simulated flight parameters in MATLAB for an aircraft model."],
  },
];

export const volunteering: Role[] = [
  {
    org: "Marmara University E-Book Project",
    title: "Volunteer",
    date: "Sep 2021 – Jul 2026",
    points: ["Converted academic books into audio format for visually impaired students."],
  },
  {
    org: "Koç University Economics Club",
    title: "Board Member",
    date: "Sep 2023 – Jun 2026",
    points: [
      "Arranged guest speakers and sponsorships through the Corporate Relations Committee.",
      "Created promotional material and supported PR in the External Relations Committee.",
    ],
  },
];

export const education = [
  { school: "Koç University", degree: "BS, Computer Science and Engineering", date: "2021 – 2026", note: "GPA 3.03 / 4.00 · 100% merit scholarship" },
  { school: "Koç University", degree: "BA, Business Administration (double major)", date: "2023 – 2027", note: "100% merit scholarship" },
  { school: "ARGEM High School", degree: "Gifted Program Diploma", date: "2017 – 2021", note: "98.59 / 100" },
];

export const links = {
  email: "emsallinur.arica@gmail.com",
  github: "https://github.com/earica21",
  linkedin: "https://linkedin.com/in/emsallinurarica",
};

export const skills: { label: string; items: string }[] = [
  { label: "Languages", items: "Java, TypeScript, C#, Python, SQL, Dart, Swift" },
  { label: "AI & LLMs", items: "Retrieval-Augmented Generation, LLM-based applications, AI track coursework, AI-assisted development" },
  { label: "Web & Mobile", items: "React, Vue.js, Flutter, UIKit, Firebase" },
  { label: "Backend & Tools", items: "REST APIs, Microservices, Docker, Git, Linux, Azure DevOps" },
  { label: "Spoken", items: "Turkish (native), English (fluent)" },
];
