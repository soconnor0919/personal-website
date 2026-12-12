import { Mail, School, GraduationCap } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { LinkedInIcon } from "~/components/BrandIcons";

const Github = SiGithub;
const Linkedin = LinkedInIcon;

// TypeScript interfaces
export interface Project {
  title: string;
  id?: string;
  description: string;
  longDescription?: string;
  tags: string[];
  link?: string; // For internal links (like /projects/accessibility)
  caseStudyLink?: string;
  gitLink?: string; // For GitHub repository links
  websiteLink?: string; // For deployed website links
  image?: string;
  imageAlt?: string;
  demoImage?: { src: string; alt: string };
  slidesUrl?: string;
  featured: boolean;
}

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: "conference" | "journal" | "workshop" | "thesis";
  abstract?: string;
  paperUrl?: string;
  doi?: string;
  address?: string;
  notes?: string;
}

export interface Experience {
  title: string;
  organization: string;
  location?: string;
  period: string;
  description: string[];
  type: "research" | "teaching" | "professional" | "leadership";
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  expectedGraduation: string;
  graduated?: boolean;
  gpa: string;
  engineeringGpa?: string;
  deansListSemesters: string[];
}

export interface Award {
  title: string;
  organization?: string;
  year: number;
  description?: string;
}

export const name = [
  {
    first: "Sean",
    last: "O'Connor",
    suffix: "B.S. Computer Science and Engineering, Honors",
  },
];

export const description =
  "Sean O’Connor is a software engineer at Kibu and founder of Hadlock Technologies. Explore his projects, writing, travel photos, and robotics research.";

export const researchInterests =
  "My research focuses on the intersection of human-robot interaction and research infrastructure. At Bucknell, I developed HRIStudio—a web-based platform that addresses the accessibility and reproducibility challenges endemic to Wizard-of-Oz HRI studies—resulting in two first-author publications at IEEE RO-MAN and a completed honors thesis. Continuing at Boston University, I'm interested in how principled software architecture and rigorous experimental methodology can accelerate our understanding of human-robot trust, collaboration, and the design of social robots that work reliably outside the lab.";

export const education: Education = {
  institution: "Boston University",
  location: "Boston, MA",
  degree: "Master of Science in Computer Engineering",
  expectedGraduation: "May 2027",
  gpa: "TBD",
  deansListSemesters: [],
};

export const educationList = [
  {
    institution: "Boston University",
    location: "Boston, MA",
    degree: "Master of Science in Computer Engineering",
    expectedGraduation: "May 2027",
    gpa: "TBD",
    deansListSemesters: [],
  },
  {
    institution: "Bucknell University",
    location: "Lewisburg, PA",
    degree: "Bachelor of Science in Computer Science and Engineering, Honors",
    expectedGraduation: "May 2026",
    graduated: true,
    gpa: "3.71",
    engineeringGpa: "3.92",
    deansListSemesters: [
      "Fall 2022",
      "Fall 2023",
      "Spring 2024",
      "Fall 2024",
      "Spring 2025",
      "Fall 2025",
      "Spring 2026",
    ],
  },
];

export const location = [
  {
    icon: School,
    label: "Boston University",
    href: "https://bu.edu",
  },
  {
    label: "Computer Engineering",
  },
];

export const contact = [
  {
    icon: Mail,
    label: "Personal Email",
    href: "mailto:sean@soconnor.dev",
  },
  {
    icon: Mail,
    label: "BU Email",
    href: "mailto:ssoc@bu.edu",
  },

  {
    icon: GraduationCap,
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?hl=en&user=OCgINDcAAAAJ",
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/bu-soconnor",
    external: true,
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/soconnor0919",
    external: true,
  },
];

export const articles = [
  {
    title: "Positively Innovative: Robotics for Good",
    link: "https://magazine.bucknell.edu/issue/bucknell/fall-2024/robotics-for-good#p14",
    author: "Kate Willard",
    description:
      "Sean O'Connor '26 is using his interest in robotics to fuel forward-thinking research and lead important conversations about the impact robots can have on society.",
    source: "Bucknell Magazine (Fall 2024)",
  },
  {
    title: "Student Story: Sean O'Connor '26, Computer Science and Engineering",
    link: "https://www.bucknell.edu/meet-bucknell/bucknell-stories/student-stories/sean-oconnor-26-computer-science-engineering",
    author: "Sarah Downey",
    description:
      "At Bucknell, Sean O'Connor '26 is conducting research to improve the ways robots assist, collaborate and coexist with humans.",
    source: "Bucknell Student Stories",
  },
  {
    title: "Shaping the Future: Exploring the Social Impact of Robots",
    link: "https://publications.bucknell.edu/issue/bucknellpublications/engineering-report-2024/distinctive-by-design?cs=redirect#p10",
    author: "Bucknell Publications",
    description:
      "RoboLab provides an environment for scholarly and creative conversations.",
    source: "the Bucknell College of Engineering Report 2024",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Engineer",
    organization: "Kibu",
    period: "Dec 1, 2026 – Present",
    description: [],
    type: "professional",
  },
  {
    title: "Founder & Software Engineer",
    organization: "Hadlock Technologies LLC",
    location: "Long Island, NY / Boston, MA",
    period: "Jul 2026 – Present",
    description: [
      "Founded Hadlock to design, build, and operate technology for businesses, from networking and hosting to customer-facing software.",
      "Built Racetix, a multi-tenant ticketing platform with Stripe Connect payments, mobile wallet tickets, and QR admission scanning.",
      "Develop beenvoice to bring client management, time tracking, invoicing, and payment tracking into one workflow.",
    ],
    type: "professional",
  },
  {
    title: "Senior Honors Thesis - Extending HRIStudio to Social Robotics",
    organization: "Human-Robot Interaction Research, Bucknell University",
    location: "Lewisburg, PA",
    period: "Sep 2025 – May 2026",
    description: [
      "Honors thesis for Bachelor of Science in Computer Science and Engineering with Honors",
      "Extended two published IEEE RO-MAN papers into comprehensive research for degree honors",
      "Advisor: Prof. L. Felipe Perrone",
    ],
    type: "research",
  },
  {
    title: "Lead Researcher - HRIStudio Platform Development",
    organization: "Human-Robot Interaction Research, Bucknell University",
    location: "Lewisburg, PA",
    period: "Jan 2023 – May 2026",
    description: [
      "Developed HRIStudio, a novel web-based platform addressing reproducibility challenges in Wizard-of-Oz HRI studies, with two first-author publications at IEEE RO-MAN 2024 and 2025",
      "Designed modular architecture enabling cross-platform robot control without specialized programming knowledge, lowering technical barriers for HRI researchers across disciplines",
      "Implemented comprehensive data logging and playback capabilities for experimental analysis, supporting rigorous scientific methodology in human-robot interaction studies",
    ],
    type: "research",
  },
  {
    title:
      "Computer Science Research Assistant - Chemical Engineering Department",
    organization:
      "Interdisciplinary Research Collaboration, Bucknell University",
    location: "Lewisburg, PA",
    period: "Aug 2023 – May 2025",
    description: [
      "Developed automated data collection and analysis tools for environmental research, processing real-time sensor data streams for atmospheric and water quality monitoring",
      "Built custom Python pipelines integrating multiple data sources, enabling researchers to identify patterns in environmental data that informed conference presentations",
      "Bridged computer science expertise with domain-specific research needs, demonstrating ability to collaborate across disciplines",
    ],
    type: "research",
  },
  {
    title: "Founding Member and Research Participant",
    organization: "RoboLab@Bucknell",
    location: "Lewisburg, PA",
    period: "Sep 2023 - May 2026",
    description: [
      "Participated in weekly research seminars exploring human-robot trust, automation bias, and ethical implications of autonomous systems",
      "Contributed to discussions on experimental design for HRI studies, bringing technical perspective to psychological research questions",
    ],
    type: "research",
  },
  {
    title: "Teaching Assistant - Software Engineering & Design",
    organization: "Computer Science Department, Bucknell University",
    location: "Lewisburg, PA",
    period: "Jan 2024 - May 2026",
    description: [
      "Mentored 150+ students in software engineering principles, design patterns, and collaborative development practices",
      "Developed automated testing frameworks with personalized feedback, improving learning outcomes while streamlining assessment processes",
      "Created supplementary materials connecting theoretical concepts to real-world applications, drawing from industry experience",
      "Held regular office hours and code review sessions, fostering deep understanding of software architecture principles",
    ],
    type: "teaching",
  },
  {
    title: "Computer Science Tutor",
    organization: "Engineering Study Spot, Bucknell University",
    location: "Lewisburg, PA",
    period: "Aug 2024 - Dec 2024",
    description: [
      "Provided one-on-one tutoring across the entire computer science curriculum, from introductory programming to advanced algorithms",
      "Developed personalized learning strategies for students with diverse backgrounds and learning styles",
    ],
    type: "teaching",
  },
  {
    title: "Teaching Assistant - Engineering Design Experience",
    organization: "Engineering Department, Bucknell University",
    location: "Lewisburg, PA",
    period: "Aug 2023 - Dec 2023",
    description: [
      "Guided 40+ engineering students through Arduino programming and breadboard circuit design",
      "Supervised hands-on laboratory sessions involving microcontroller programming and sensor integration",
      "Facilitated discussions on engineering ethics and the societal implications of embedded system design",
    ],
    type: "teaching",
  },
  {
    title: "Teaching Assistant - Experimental Physics Laboratory",
    organization: "Physics Department, Bucknell University",
    location: "Lewisburg, PA",
    period: "Aug 2023 - May 2024",
    description: [
      "Instructed 100+ students in experimental design, data analysis, and scientific writing",
      "Emphasized connection between theoretical physics principles and experimental validation",
      "Guided students through error analysis and uncertainty quantification in experimental measurements",
    ],
    type: "teaching",
  },
  {
    title: "Software Developer",
    organization: "Riverhead Raceway",
    location: "Riverhead, NY",
    period: "Oct 2020 – May 2026",
    description: [
      "Architected and deployed production systems handling 250k+ monthly users and $100,000+ in payment processing",
      "Led digital transformation initiative, replacing legacy paper-based systems with modern web applications",
      "Implemented CI/CD pipelines, containerization, and infrastructure as code using Docker and GitHub Actions",
      "Developed RESTful APIs and microservices architecture for scalable, maintainable systems",
    ],
    type: "professional",
  },
  {
    title: "IT Administrator",
    organization: "Riverhead Raceway",
    location: "Riverhead, NY",
    period: "Oct 2020 - Apr 2024",
    description: [
      "Modernized IT infrastructure from consumer to enterprise-grade systems, improving uptime to 99.9%",
      "Implemented comprehensive backup and disaster recovery protocols protecting critical business data",
      "Automated system administration tasks using PowerShell and Bash scripting",
    ],
    type: "professional",
  },
  {
    title: "Information Technology Intern",
    organization: "Miller Place School District",
    location: "Miller Place, NY",
    period: "Sep 2020 - May 2022",
    description: [
      "Supported 1000+ students and faculty during COVID-19 transition to remote learning",
      "Deployed and maintained educational technology platforms and troubleshot hardware/software issues",
    ],
    type: "professional",
  },
  {
    title: "President, Electrical/Mechanical Team Lead",
    organization: "AIChE Chem-E-Car Competition Team, Bucknell University",
    location: "Lewisburg, PA",
    period: "Jan 2023 – May 2026",
    description: [
      "Led 15-member interdisciplinary team in designing autonomous chemical-powered vehicles for national competition",
      "Introduced agile development methodologies and version control practices to hardware development process",
      "Mentored junior members in embedded systems programming and control theory",
    ],
    type: "leadership",
  },
  {
    title: "Co-Founder and Treasurer",
    organization: "Bucknell Coffee Society",
    location: "Lewisburg, PA",
    period: "Oct 2023 – May 2026",
    description: [
      "Co-established campus organization promoting coffee education and community building",
      "Managed $5,000+ annual budget, coordinated events, and maintained vendor relationships",
      "Organized educational workshops on coffee science, brewing techniques, and sustainability",
    ],
    type: "leadership",
  },
];

export const awards: Award[] = [
  {
    title: "James M. Pommersheim Research and Innovation in Engineering Award",
    organization: "Bucknell University College of Engineering",
    year: 2026,
    description:
      "Awarded to the engineering student who has achieved through creative effort outstanding work of scholarship or invention",
  },
  {
    title: "Dean's List (7 semesters)",
    organization: "Bucknell University",
    year: 2026,
    description:
      "Fall 2022, Fall 2023, Spring 2024, Fall 2024, Spring 2025, Fall 2025, Spring 2026",
  },
  {
    title: "AIChE Mid-Atlantic Chem-E-Car Competition",
    organization: "AIChE",
    year: 2024,
    description: "2nd Place",
  },
];

export const conferences = [
  {
    title: "IEEE RO-MAN 2025",
    location: "Eindhoven, The Netherlands",
    date: "Aug 2025",
    presentation:
      "A Web-Based Wizard-of-Oz Platform for Collaborative and Reproducible Human-Robot Interaction Research",
    youtubeUrl: "https://youtu.be/relGUrO8YVo?si=LZKIeiAbu-GE6XCS&t=5333",
  },
  {
    title: "IEEE RO-MAN 2024",
    location: "Pasadena, CA",
    date: "Aug 2024",
    presentation:
      "HRIStudio: A Framework for Wizard-of-Oz Experiments in HRI Studies (Late Breaking Report)",
  },
  {
    title: "AIChE Annual Student Conference",
    location: "San Diego, CA",
    date: "Oct 2024",
    presentation:
      "Chem-E-Car Performance Competition with autonomous hydrogen fuel cell vehicle",
  },
  {
    title: "AIChE Mid-Atlantic Regional Conference",
    location: "UMBC, Baltimore, MD",
    date: "Apr 2024",
    presentation: "Chem-E-Car Performance Competition - 2nd Place overall",
  },
];

export const technicalSkills = {
  "Programming Languages": [
    "Python",
    "C/C++",
    "JavaScript/TypeScript",
    "Java",
    "MATLAB",
    "SQL",
    "Bash",
    "LaTeX",
  ],
  "Robotics & HRI": [
    "ROS/ROS2",
    "Gazebo",
    "NAO/Pepper SDK",
    "WebSockets",
    "Robot Operating System (ROS)",
  ],
  "Machine Learning & AI": [
    "PyTorch",
    "TensorFlow",
    "scikit-learn",
    "LightGBM",
    "XGBoost",
    "OpenCV",
    "pandas",
    "numpy",
    "Jupyter",
  ],
  "Research Tools": [
    "Git/GitHub",
    "Docker",
    "Statistical Analysis (R)",
    "Experimental Design",
    "Data Visualization",
  ],
  "Web & Systems": [
    "React",
    "Node.js",
    "Next.js",
    "REST APIs",
    "PostgreSQL",
    "Linux",
    "Cloud Computing",
    "Distributed Systems",
  ],
  "Hardware/Embedded": [
    "Arduino",
    "Raspberry Pi",
    "I2C/SPI",
    "Sensor Integration",
    "Real-time Systems",
  ],
};

export const relevantCoursework = [
  "Artificial Intelligence & Data Science: Data Mining, Algorithm Design & Analysis",
  "Systems & Software Engineering: Software Engineering & Design, Computer Systems, Operating Systems Design, Programming Language Design",
  "Research & Analysis: Research Methods in Computer Science, Probability & Statistics, Experimental Design",
  "Mathematics & Theory: Linear Algebra, Discrete Mathematics",
  "Networks & Security: Computer Networks & Security",
];

export const racetixTicketSelection = {
  src: "/portfolio/racetix/web-ticket-selection.webp",
  alt: "Racetix web ticket page for the 10th Annual Islip 300 at Riverhead Raceway",
} as const;

export const racetixCaseStudyScreens = {
  ticket: {
    src: "/portfolio/racetix/ipad-demo-ticket.png",
    alt: "A demo ticket with its gate QR code and an Add to Apple Wallet button",
  },
  scannerReady: {
    src: "/portfolio/racetix/iphone-gate-scanner-nov08.png",
    alt: "The Racetix gate scanner ready for the next ticket",
  },
} as const;

export const portfolioDemos = {
  racetix: {
    src: "/portfolio/racetix/iphone-gate-admit-nov08.png",
    width: 1320,
    height: 2868,
    alt: "Racetix gate scanner confirming one valid demo ticket",
  },
  applicationHub: {
    src: "/portfolio/current-2026-11/application-hub-demo-nov08.png",
    width: 1156,
    height: 805,
    alt: "Application Hub demo with six fictional applications and a linked conversation",
  },
  beenvoice: {
    src: "/portfolio/current-2026-11/beenvoice-iphone-demo-nov08.png",
    width: 1206,
    height: 2622,
    alt: "beenvoice native iPhone dashboard labeled Demo workspace, with fictional invoice totals",
  },
} as const;

export const projects: Project[] = [
  {
    title: "Application Hub",
    id: "application-hub",
    description:
      "A private workspace for job applications, interviews, and documents.",
    longDescription:
      "Built to keep a growing job search organized across people and agents. Tracks companies, interests, contacts, outreach, interview preparation, and application milestones. Immutable document snapshots preserve files and answers with revision numbers and hashes. A remote HTTP MCP server lets agents work within per-connection permissions and expiry, with an activity trail for changes and tool calls. Built as a multi-user Bun and Turborepo application with Next.js, tRPC, Better Auth, and libSQL.",
    tags: ["Next.js", "TypeScript", "MCP", "libSQL", "tRPC", "Better Auth"],
    websiteLink: "https://application-hub.coolify.soconnor.dev",
    image: portfolioDemos.applicationHub.src,
    imageAlt: portfolioDemos.applicationHub.alt,
    featured: true,
  },
  {
    title: "Manyangles",
    description:
      "Shared event photo albums, from guest uploads to a moderated gallery.",
    longDescription:
      "Guests contribute photos through a shared link, and hosts review submissions before publishing them to the gallery. Direct-to-storage uploads, background image processing, and HEIC support handle the media pipeline; display copies strip location metadata while original files are retained.",
    tags: ["Next.js", "TypeScript", "S3", "Image processing"],
    image: "/portfolio/manyangles.svg",
    imageAlt: "Manyangles shared albums",
    featured: true,
  },
  {
    title: "hadlockCMS",
    id: "hadlockcms",
    description:
      "A publishing platform for multiple sites, with one shared codebase.",
    longDescription:
      "Visual page editing, revisions, draft previews, scheduled publishing, and custom domains in a multi-tenant platform. Includes a media library, themes, forms, and roles, with atomic publishing for changes that need to go live together.",
    tags: ["Multi-tenant", "Next.js", "TypeScript", "Drizzle", "Publishing"],
    featured: false,
  },
  {
    title: "Racetix",
    description: "Multi-tenant ticketing, from online checkout to the gate.",
    longDescription:
      "Built so cash-only Riverhead Raceway could sell tickets in advance for a monster truck show. Each track has its own catalog, with Stripe Connect payments and refunds, Apple and Google Wallet tickets, and QR admission scanning.",
    tags: ["Multi-tenant", "Stripe Connect", "Mobile ticketing"],
    caseStudyLink: "/projects/racetix",
    websiteLink: "https://racetix.us",
    image: racetixTicketSelection.src,
    imageAlt: racetixTicketSelection.alt,
    demoImage: portfolioDemos.racetix,
    featured: true,
  },

  {
    title: "Puter",
    description:
      "A macOS system monitor with live process controls and performance diagnostics.",
    longDescription:
      "Built in SwiftUI, Puter combines process management with live CPU, memory, disk, network, GPU, battery, thermal, and fan telemetry. It includes sortable and resizable process tables, application grouping, startup and service management, per-app history, dependency inspection, diagnostic sampling, and native JSON exports—all in a macOS interface with persistent preferences, light and dark modes, and accessibility support.",
    tags: [
      "Swift",
      "SwiftUI",
      "macOS",
      "Systems Programming",
      "Hardware Telemetry",
    ],
    gitLink: "https://git.soconnor.dev/soconnor/Puter",
    image: "/portfolio/puter/01-processes-light.png",
    imageAlt:
      "Puter's macOS process manager with live CPU, memory, disk, and network activity",
    featured: true,
  },
  {
    title: "LLM Fine-tuning & On-Device Inference Pipeline",
    description:
      "A fine-tuning and quantization pipeline for running small language models on-device.",
    longDescription:
      "End-to-end pipeline for fine-tuning a small LLM on structured JSON extraction tasks, then deploying the result on-device. Used LoRA adapters on Llama 3.2 3B via MLX (Apple Silicon) and evaluated across four artifacts: generic F16, generic Q4_K_M, fine-tuned F16, and fine-tuned Q4_K_M. The deployable artifact — fine-tuned Q4_K_M GGUF — achieved 0.961 recall and 100% JSON validity at 2.91s average latency on llama.cpp, compared to 0.780 recall and 6.65s for the generic F16 baseline. Quantization after fine-tuning cost only 0.011 recall while cutting latency in half. Evaluation ran on a 106-case held-out set with automated recall, JSON validity, and schema validity scoring.",
    tags: ["Python", "PyTorch", "LoRA", "llama.cpp", "GGUF", "MLX", "Jupyter"],
    featured: true,
  },
  {
    title: "F1 Halo Removal via Video Inpainting",
    description:
      "A comparison of two ways to remove the Halo from onboard F1 footage.",
    longDescription:
      "The Halo is a mandatory titanium arch on all F1 cars. It saves lives but cuts through the most interesting part of onboard footage. This project removes it cleanly from visor-cam video using two stages. Stage one: classical CV mask detection — Sobel-Y gradient detection for the arch edge, a robust probe-and-fit keel detector with outlier rejection and temporal jump guards, and explicit geometry construction to avoid over-masking. Stage two: two inpainting methods compared side by side — LaMa (Fast Fourier Convolution network, per-frame spatial inpainting) and RAFT optical flow with backward warp and distance-transform blending for temporal coherence across 300 frames at 60fps.",
    tags: [
      "Python",
      "OpenCV",
      "Computer Vision",
      "LaMa",
      "RAFT",
      "Jupyter",
      "Inpainting",
    ],
    gitLink: "https://github.com/soconnor0919/f1-halo-removal",
    image: "/images/f1-halo-removal.webp",
    imageAlt:
      "Side-by-side comparison of original F1 footage, LaMa spatial inpainting, and RAFT temporal inpainting across three frames",
    slidesUrl: "/publications/f1-halo-removal.pdf",
    featured: true,
  },
  {
    title: "Nand2Tetris Implementation (ECEG 431)",
    description:
      "A complete implementation of a general-purpose computer system, from NAND gates to a high-level object-oriented compiler.",
    longDescription:
      "Built a complete computer system from the ground up as part of the Nand2Tetris course (ECEG 431). Starting with a single NAND gate, I designed and simulated all hardware components including logic gates, ALU, RAM, and the CPU. On the software side, I developed an assembler, a virtual machine translator, and a compiler for a high-level object-oriented language, culminating in a fully functional Operating System. This project provided a deep, demystified understanding of how computers actually work under the hood.",
    tags: ["Simulation", "Compilers", "Python", "Assembly", "VM", "OS"],
    link: "/blog/eceg431",
    gitLink: "https://github.com/soconnor0919/eceg431",
    image: "/images/nand2tetris.webp",
    imageAlt: "Diagram of the Hack Computer architecture",
    featured: true,
  },
  {
    title: "Coffee Map",
    description: "A curated coffee map for Lewisburg and the BU/Fenway area.",
    longDescription:
      "An interactive guide to coffee stops in Lewisburg and around Boston University's campus, with city switching, search, saved places, and directions.",
    tags: ["Coffee", "Lewisburg", "Boston", "Maps"],
    websiteLink: "/coffee",
    gitLink: "https://github.com/soconnor0919/lewisburg-coffee",
    image: "/images/lewisburg-coffee.webp",
    imageAlt: "Screenshot of the Lewisburg, PA Coffee Map website",
    featured: true,
  },
  {
    title: "PDF2MD",
    description: "A web application that converts PDFs to Markdown files.",
    longDescription:
      "Uses OCR and PDF parsing to extract text and convert it to Markdown, for easy editing and formatting.",
    tags: ["PDF", "Markdown", "OCR"],
    websiteLink: "https://pdf2md.coolify.soconnor.dev",
    gitLink: "https://github.com/soconnor0919/pdf2md",
    image: "/images/pdf2md.webp",
    imageAlt: "Screenshot of the PDF2MD website",
    featured: true,
  },
  {
    title: "HRIStudio",
    description:
      "A tool for running and recording human–robot interaction experiments.",
    longDescription:
      "Architected full-stack web application for managing HRI experiments with real-time robot control interfaces. Implemented WebSocket-based bidirectional communication protocols for low-latency robot teleoperation. Designed RESTful API leveraging Robot Operating System with JSON-defined plugins for extensibility across multiple robot platforms. Created comprehensive logging system capturing interaction data, timestamps, and experimental conditions for reproducibility. Technologies: Next.js, React, TypeScript, Node.js, WebSockets, PostgreSQL, Docker.",
    tags: [
      "ROS2",
      "React",
      "TypeScript",
      "C++",
      "Python",
      "WebSockets",
      "Next.js",
      "PostgreSQL",
      "Docker",
    ],
    gitLink: "https://github.com/soconnor0919/hristudio",
    image: "/portfolio/hristudio-execution-view.png",
    imageAlt:
      "HRIStudio trial execution screen with the current step, available actions, and live video",
    featured: true,
  },
  {
    title: "Autonomous Vehicle Control System - Chem-E-Car Competition",
    description:
      "A microcontroller that regulates a hydrogen fuel cell and monitors reactions.",
    longDescription:
      "Designed embedded control system for autonomous hydrogen fuel cell-powered vehicle using finite state machine architecture. Implemented real-time sensor fusion combining spectrometer readings and power monitoring with calculated stopping algorithms. Developed PlatformIO-based build system with hardware abstraction layer for testing and simulation. Achieved precise distance control (±10cm) through chemical reaction timing at AIChE National Competition. Technologies: C++, Arduino, PlatformIO, I2C/SPI protocols, finite state machines.",
    tags: [
      "C++",
      "Embedded Systems",
      "Hardware Design",
      "Arduino",
      "PlatformIO",
      "I2C/SPI",
    ],
    gitLink: "https://github.com/soconnor0919/national_fa24",
    image: "/car.webp",
    imageAlt:
      "Photo of the Chem-E-Car with custom control system hardware visible, showing the microcontroller and sensor connections",
    featured: true,
  },
  {
    title: "Formula One Performance Prediction Using Machine Learning",
    description:
      "A model that predicts F1 lap times from weather and track data.",
    longDescription:
      "Developed ensemble machine learning models (LightGBM, XGBoost, Random Forest) to predict F1 lap times with high accuracy. Engineered features from weather data, track characteristics, and historical performance using domain knowledge. Implemented cross-validation and hyperparameter optimization for model evaluation across multiple racing circuits. Analyzed feature importance to understand factors influencing racing performance. Technologies: Python, LightGBM, XGBoost, Random Forest, pandas, scikit-learn, FastF1 API.",
    tags: [
      "Python",
      "Machine Learning",
      "Data Science",
      "LightGBM",
      "XGBoost",
      "Random Forest",
      "FastF1",
      "Jupyter",
    ],
    gitLink: "https://github.com/soconnor0919/f1-race-prediction",
    featured: true,
  },
  {
    title: "Real-time Racing Statistics Platform",
    description:
      "Live race results and event information for Riverhead Raceway.",
    longDescription:
      "Built production system serving 1500+ concurrent users and 250k+ monthly visitors. Implemented WebSocket-based real-time data streaming with automatic reconnection and state synchronization. Designed responsive UI with accessibility features meeting WCAG 2.1 AA standards. Optimized database queries reducing page load times by 60% through intelligent caching and indexing. Technologies: Next.js, TypeScript, PostgreSQL, Docker, DigitalOcean.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Auth.js",
      "Tailwind CSS",
      "WebSockets",
      "Docker",
    ],
    websiteLink: "https://riverheadraceway.com",
    image: "/images/racehub.webp",
    imageAlt: "Screenshot of the RaceHub Next platform",
    featured: true,
  },
  {
    title: "beenvoice",
    description:
      "Invoicing and time tracking for independent work, on web and mobile.",
    longDescription:
      "Manage clients, track time, send recurring invoices, and follow payments across a web app and mobile companion. The Expo app includes iOS widgets, while shared domain logic and a background job worker support the product across platforms.",
    tags: [
      "Next.js",
      "Expo",
      "TypeScript",
      "PostgreSQL",
      "Drizzle",
      "iOS widgets",
    ],
    gitLink: "https://github.com/soconnor0919/beenvoice",
    websiteLink: "https://beenvoice.app",
    image: "/portfolio/current-2026-11/beenvoice-web-dashboard.webp",
    imageAlt:
      "Beenvoice web dashboard with sample invoices, activity, and revenue",
    demoImage: portfolioDemos.beenvoice,
    featured: true,
  },
  {
    title: "Personal Website",
    description:
      "My homepage for projects, research, writing, and travel photography.",
    longDescription:
      "Built with Next.js, React, TypeScript, and Tailwind CSS. Includes system-aware light and dark themes, a project archive, research publications, writing, and direct résumé and CV PDF links.",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "React"],
    gitLink: "https://github.com/soconnor0919/personal-website",
    websiteLink: "https://soconnor.dev",
    image: "/images/personal-website.webp",
    imageAlt: "Screenshot of Personal Website",
    featured: true,
  },
  {
    title: "Accessibility Features",
    description: "A guide to the accessibility features on this site.",
    longDescription:
      "This page details the importance of web accessibility and the specific features implemented on this website to ensure an inclusive experience for all users, including those with disabilities. It documents the accessibility practices, standards compliance, and testing methodologies used.",
    tags: ["Accessibility", "WCAG", "Inclusive Design", "Web Standards"],
    link: "/blog/accessibility",
    featured: true,
  },
  {
    title: "LaTeX Introduction Tutorial",
    description:
      "A 5-minute introduction to LaTeX document preparation system for academic and technical writing.",
    longDescription:
      "Created an accessible tutorial video explaining LaTeX, a typesetting system commonly used for technical and scientific documents in academia. The video covers how to set up Overleaf as an editor, explains key LaTeX tags and formatting, demonstrates both inline and display math equations, and provides a complete walkthrough of creating your first document with proper formatting.",
    tags: ["LaTeX", "Tutorial", "Accessibility", "Education", "Overleaf"],
    link: "/blog/latex-intro",
    image: "/latex-thumbnail.jpg",
    imageAlt:
      "Decorative thumbnail showing the project title 'Getting Started with LaTeX'",
    featured: true,
  },
];

export const travel = [
  {
    id: "asc2024",
    title: "AIChE Annual Student Conference 2024",
    description:
      "With the funding of Bucknell's chemical engineering department, and an amazing team, I was able to attend the 2024 AIChE Annual Student Conference and compete in the national Chem-E-Car competition.",
    images: [
      "/trips/asc2024/IMG_2641.webp",
      "/trips/asc2024/IMG_2631.webp",
      "/trips/asc2024/IMG_7987.webp",
    ],
    alts: [
      "A photo of the Chem-E-Car team holding their trophies, dressed in their lab coats.",
      "A selfie of the Chem-E-Car team at their workstation.",
      "Sean discussing the components of the Chem-E-Car with a judge.",
    ],
    tags: ["Chem-E-Car", "AIChE", "Conference", "Competition"],
  },
  {
    id: "roman2024",
    title: "IEEE RO-MAN 2024",
    description:
      "I got to attend the IEEE RO-MAN 2024 conference in Pasadena, California. It was a great opportunity to present my work on my project HRIStudio, and to network with other researchers and industry professionals.",
    images: [
      "/trips/roman2024/IMG_3951.webp",
      "/trips/roman2024/IMG_3978.webp",
      "/trips/roman2024/IMG_3946.webp",
    ],
    alts: [
      "A photo of Sean presenting his poster at RO-MAN 2024.",
      "A photo Felipe and Sean at dinner.",
      "A photo of Sean discussing his poster with a group of attendees.",
    ],
    tags: ["RO-MAN", "IEEE", "Conference", "Presentation"],
  },
  {
    id: "engr290",
    title: "ENGR 290: Following da Vinci's Footsteps",
    description:
      "During the summer of 2024, I went on a study abroad program with about thirty of my peers. We explored Italy and France, following the footsteps of Leonardo da Vinci- evaluating the world through his lenses.",
    images: [
      "/trips/engr290/insta290.jpg",
      "/trips/engr290/P1013747.webp",
      "/trips/engr290/_1024461.webp",
    ],
    alts: [
      "A photo of the group taken during the final dinner of the trip.",
      "A photo of Florence, taken from the top of a distant hill.",
      "A photo of the River Seine in Paris, taken from the top of the Eiffel Tower.",
    ],
    tags: ["Study Abroad", "Italy", "France", "da Vinci"],
  },
  {
    id: "sca2024",
    title: "SCA Specialty Coffee Expo 2024",
    description:
      "As a member of the executive board of the Bucknell Coffee Society, I was able to attend the Specialty Coffee Association's Specialty Coffee Expo in early 2024, traveling to Chicago, IL.",
    images: [
      "/trips/sca2024/group.webp",
      "/trips/sca2024/bean.webp",
      "/trips/sca2024/plane.webp",
    ],
    alts: [
      "A photo of the group at the SCA Specialty Coffee Expo in Chicago.",
      "A photo of the Chicago Bean.",
      "A photo of Chicago's coastline, taken through the window of the plane.",
    ],
    tags: ["Coffee Society", "Chicago", "SCA", "Coffee"],
  },
  {
    id: "imola2024",
    title: "Formula 1 Gran Premio dell'Emilia Romagna 2024",
    description:
      "While studying abroad with Bucknell Engineering, we were lucky enough to be within a few hours of the Imola Grand Prix! A group of students went to see the race, and it was an amazing experience.",
    images: [
      "/trips/imola2024/IMG_2093.webp",
      "/trips/imola2024/IMG_2050.webp",
      "/trips/imola2024/IMG_2066.webp",
    ],
    alts: [
      "A photo of the group at the Imola Circuit.",
      "A photo of flags on a fence, in honor of the late Ayrton Senna.",
      "A photo Lando Norris driving through the Imola Circuit, taken through a fence.",
    ],
    tags: ["Racing", "Formula One", "Italy"],
  },
  {
    id: "silverstone",
    title: "Formula 1 British Grand Prix 2024",
    description:
      "As a semi-recent Formula One fan, I was very excited to have the opportunity to attend the British Grand Prix weekend in 2024. I was able to see every event- marking one of my favorite weekends, probably ever.",
    images: [
      "/trips/silverstone/_1035852.webp",
      "/trips/silverstone/P1025274.webp",
      "/trips/silverstone/_1035764.webp",
    ],
    alts: [
      "Sean and his professor sitting on a sign with the text #BritishGP.",
      "A close-up photo of the rear of the McLaren MCL38.",
      "A photo of Oscar Piastri taking a turn at Silverstone Circuit.",
    ],
    tags: ["Racing", "Formula One", "Great Britain", "Silverstone"],
  },
];
