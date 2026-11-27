export type ProjectVisualType =
  | "vision"
  | "ai-tutor"
  | "library"
  | "placement"
  | "campus-nav";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  visualType: ProjectVisualType;
  /** Optional local screenshot path placed under public/ (e.g., "/projects/visionport.png"). */
  image?: string | null;
  /** Add the live GitHub repository URL when available; leave null to hide the button. */
  githubUrl: string | null;
  /** Add the deployed demo URL when available; leave null to hide the button. */
  liveUrl: string | null;
}

export interface SkillGroup {
  id: string;
  title: string;
  iconName: "code" | "globe" | "brain" | "cpu" | "wrench" | "palette";
  skills: string[];
}

export interface ActivityItem {
  id: string;
  title: string;
  period?: string;
  description: string;
}

export const portfolioData = {
  profile: {
    fullName: "Chandragiri Sandeep",
    wordmark: "Sandeep.",
    monogram: "CS",
    title: "Aspiring Full-Stack Developer | Software Developer | AI/ML Enthusiast",
    tagline:
      "Building practical web applications and exploring intelligent AI systems.",
    university: "KL University",
    specialization:
      "Honours and Specialization in Artificial Intelligence & Data Science",
    expectedGraduation: "2029",
    cgpa: "9.7/10",
    experience: "Fresher",
    email: "chandragirisandeep01@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/chandragirisandeep",
    githubUrl: "https://github.com/Sandeep-Chandragiri",
    resume: {
      path: "/resume.pdf",
      downloadFilename: "Chandragiri_Sandeep_Resume.pdf",
    },
    availability: {
      enabled: true,
      label: "Open to Internship Opportunities",
    },
  },
  navLinks: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
  hero: {
    eyebrow: "HELLO, I'M",
    heading: "Chandragiri Sandeep",
    headline: "I build web experiences and explore intelligent AI solutions.",
    supportingText:
      "I'm a Computer Science student at KL University, passionate about full-stack development, software engineering, and artificial intelligence. I enjoy turning ideas into practical, user-focused applications.",
    primaryCta: "Explore My Work",
    secondaryCta: "Download Resume",
    tertiaryCta: "Let's Connect",
  },
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "I am currently studying at KL University with an expected graduation in 2029, pursuing Honours and Specialization in Artificial Intelligence and Data Science. As a fresher in software engineering, I focus on building a strong foundation across core programming, modern web technologies, and applied machine learning.",
      "My interests span full-stack development, AI/ML, computer vision, and user-centered interface design. I enjoy learning new technologies by building practical projects that turn technical concepts into clean, usable applications.",
    ],
    highlights: [
      { label: "University", value: "KL University" },
      { label: "Expected Graduation", value: "2029" },
      { label: "CGPA", value: "9.7/10" },
      { label: "Current Experience", value: "Fresher" },
    ],
  },
  skillGroups: [
    {
      id: "programming",
      title: "Programming Languages",
      iconName: "code",
      skills: ["Python", "Java", "JavaScript"],
    },
    {
      id: "web",
      title: "Web Development",
      iconName: "globe",
      skills: ["React", "Frontend Development", "Full-Stack Development"],
    },
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      iconName: "brain",
      skills: [
        "Machine Learning",
        "Computer Vision",
        "Generative AI",
        "LLM Architecture",
      ],
    },
    {
      id: "dl-inference",
      title: "Deep Learning & Inference",
      iconName: "cpu",
      skills: ["YOLOv8", "PyTorch", "ONNX", "CUDA", "TensorRT"],
    },
    {
      id: "tools",
      title: "Tools & Frameworks",
      iconName: "wrench",
      skills: ["Git", "GitHub", "FastAPI"],
    },
    {
      id: "ui-ux",
      title: "UI/UX",
      iconName: "palette",
      skills: ["User Interface Design", "User Experience Design"],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: "visionport",
      title: "VisionPort — Traffic Object Detection",
      category: "Computer Vision & Inference",
      description:
        "A computer vision project focused on traffic object detection and model inference benchmarking.",
      technologies: [
        "Python",
        "YOLOv8",
        "PyTorch",
        "ONNX",
        "CUDA",
        "TensorRT",
      ],
      visualType: "vision",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "ai-tutor",
      title: "AI Tutor — Generative AI Application",
      category: "Generative AI & Full-Stack",
      description:
        "An AI-powered tutoring application exploring generative AI and full-stack development.",
      technologies: ["Generative AI", "Full-Stack Development"],
      visualType: "ai-tutor",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "online-library",
      title: "Online Library Management System",
      category: "Web Application",
      description:
        "A web application developed for online library management.",
      technologies: ["React", "JavaScript"],
      visualType: "library",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "placement-prediction",
      title: "Placement Prediction",
      category: "Machine Learning",
      description:
        "A machine learning project focused on student placement prediction.",
      technologies: ["Machine Learning"],
      visualType: "placement",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "intelligent-campus-navigation",
      title: "Intelligent Campus Navigation",
      category: "Python Application",
      description:
        "A Python-based project focused on intelligent campus navigation.",
      technologies: ["Python"],
      visualType: "campus-nav",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
  ] satisfies ProjectItem[],
  education: {
    institution: "KL University",
    program:
      "Honours and Specialization in Artificial Intelligence & Data Science",
    expectedGraduation: "2029",
    cgpa: "9.7/10",
  },
  activities: [
    {
      id: "coding-club",
      title: "Tech University Coding Club",
      description:
        "Dedicated member involved in hackathons and skill-building coding workshops.",
    },
    {
      id: "fullstack-bootcamp",
      title: "Full-Stack Development Bootcamp",
      period: "September 2025 – December 2025",
      description:
        "Completed a full-stack development bootcamp from September 2025 to December 2025.",
    },
  ] satisfies ActivityItem[],
  contact: {
    heading: "Have a Project in Mind?",
    description:
      "I'm always interested in connecting with people who enjoy technology, software development, and innovative ideas. Feel free to reach out.",
    ctaLabel: "Send Me an Email",
  },
} as const;
