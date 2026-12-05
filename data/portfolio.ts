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
  filterGroup: "ai-ml" | "web" | "python";
  description: string;
  problem: string;
  solution: string;
  features: string[];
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
    title: "Aspiring Full-Stack Developer | Software Developer | AI/ML & QA Enthusiast",
    tagline:
      "Aspiring Full-Stack Developer with proficiency in front-end and back-end technologies, eager to build innovative web solutions.",
    university: "KL University",
    specialization:
      "Honours and Specialization in Artificial Intelligence & Data Science",
    expectedGraduation: "2029",
    cgpa: "9.7/10",
    experience: "Fresher",
    internshipFocus:
      "Seeking AI Product Testing and Software QA internship opportunities.",
    areasOfInterest: [
      "Manual Testing",
      "AI Evaluation",
      "Software Quality Assurance",
      "Debugging",
    ],
    email: "chandragirisandeep01@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/chandragirisandeep",
    githubUrl: "https://github.com/Sandeep-Chandragiri",
    resume: {
      path: "/resume.pdf",
      downloadFilename: "Chandragiri_Sandeep_Resume.pdf",
    },
    availability: {
      enabled: true,
      label: "Seeking AI Product Testing & Software QA Internships",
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
    headline:
      "Building full-stack web solutions and exploring intelligent AI systems.",
    supportingText:
      "Computer Science student at KL University (Class of 2029, CGPA 9.7) specializing in Artificial Intelligence & Data Science. Focused on software engineering, full-stack development, AI/ML, and software quality assurance.",
    primaryCta: "Explore My Work",
    secondaryCta: "Download Resume",
    tertiaryCta: "Let's Connect",
    focusAreas: [
      "Full-Stack Development",
      "Computer Vision & AI",
      "AI Evaluation & QA",
      "Software Engineering",
    ],
  },
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "I am an aspiring Software Developer and Computer Science student at KL University with an expected graduation in 2029, pursuing Honours and Specialization in Artificial Intelligence & Data Science with a 9.7 CGPA.",
      "My hands-on project experience spans Python-based computer vision, generative AI applications, full-stack web development, and machine learning. Alongside building practical, user-focused applications, I am seeking AI Product Testing and Software QA internship opportunities focused on manual testing, AI evaluation, quality assurance, and debugging.",
    ],
    highlights: [
      { label: "University", value: "KL University" },
      { label: "Expected Graduation", value: "2029" },
      { label: "CGPA", value: "9.7 / 10" },
      { label: "Experience", value: "Fresher · QA & Dev" },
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
        "Large Language Model (LLM) Architecture",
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
      title: "Tools & Technologies",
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
      filterGroup: "ai-ml",
      description:
        "A computer vision and inference optimization project built around YOLOv8 traffic object detection, ONNX export, and TensorRT GPU benchmarking.",
      problem:
        "Running real-time object detection on consumer GPUs requires understanding trade-offs between model precision, runtime size, and inference latency.",
      solution:
        "Built a reproducible YOLOv8 traffic detection pipeline comparing PyTorch CPU/CUDA execution with exported ONNX and TensorRT FP32/FP16 engines.",
      features: [
        "Traffic object detection using Ultralytics YOLOv8n",
        "ONNX export and TensorRT FP32 / FP16 engine optimization",
        "Latency (avg, median, P95), throughput, and memory benchmarking",
      ],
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
      githubUrl: "https://github.com/Sandeep-Chandragiri/VisionPort",
      liveUrl: null,
    },
    {
      id: "ai-tutor",
      title: "AI Tutor — Generative AI Application",
      category: "Generative AI & Full-Stack",
      filterGroup: "ai-ml",
      description:
        "An AI-powered tutoring application combining a Python FastAPI backend with generative AI models for interactive student learning.",
      problem:
        "Students benefit from immediate, structured answers and concept breakdowns when studying technical coursework outside the classroom.",
      solution:
        "Engineered a FastAPI backend service integrated with the Google Gemini GenAI SDK and LLM tokenization workflows to power tutoring queries.",
      features: [
        "RESTful FastAPI endpoints for student Q&A and academic demos",
        "Generative AI response generation using Google Gemini",
        "Modular Python backend with tokenization experimentation",
      ],
      technologies: [
        "Generative AI",
        "Full-Stack Development",
        "Python",
        "FastAPI",
      ],
      visualType: "ai-tutor",
      image: null,
      githubUrl: "https://github.com/Sandeep-Chandragiri/AI-Tutor-80219",
      liveUrl: null,
    },
    {
      id: "online-library",
      title: "Online Library Management System",
      category: "Web Application",
      filterGroup: "web",
      description:
        "A web application developed with React and JavaScript to streamline online library catalog management and borrowing workflows.",
      problem:
        "Manual library record-keeping slows down book discovery, availability checks, and day-to-day catalog management.",
      solution:
        "Built a responsive React web interface with modular JavaScript components for organized book browsing and catalog workflows.",
      features: [
        "Interactive React UI for browsing and managing library records",
        "Structured catalog organization and availability tracking",
        "Responsive layout designed for clean usability",
      ],
      technologies: ["React", "JavaScript", "Frontend Development"],
      visualType: "library",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "placement-prediction",
      title: "Placement Prediction",
      category: "Machine Learning",
      filterGroup: "ai-ml",
      description:
        "A machine learning and exploratory data analysis project examining a 50,000-student dataset to evaluate factors behind campus placement outcomes.",
      problem:
        "Understanding which academic scores, internships, and technical indicators drive student placement outcomes across large datasets.",
      solution:
        "Executed missing-value imputation, Z-score standardization, outlier analysis, and correlation visualization on a 50k-record placement dataset.",
      features: [
        "Exploratory data analysis across 50,000 student records",
        "Mean imputation and Z-score feature standardization",
        "Correlation heatmaps and placement-rate distributions",
      ],
      technologies: ["Machine Learning", "Python", "Pandas", "Seaborn"],
      visualType: "placement",
      image: null,
      githubUrl: "https://github.com/Sandeep-Chandragiri/placement_prediction",
      liveUrl: null,
    },
    {
      id: "intelligent-campus-navigation",
      title: "Intelligent Campus Navigation",
      category: "Python Application",
      filterGroup: "python",
      description:
        "A Python-based application focused on intelligent campus navigation to help students and visitors find routes across campus buildings.",
      problem:
        "Navigating large university campuses efficiently across academic blocks and facilities is difficult for newcomers and visitors.",
      solution:
        "Developed a Python-based navigation tool modeling campus locations and route selection between key destinations.",
      features: [
        "Campus location mapping modeled in Python",
        "Path and route guidance between campus destinations",
        "Clean, extensible command-driven Python structure",
      ],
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
    note: "Demonstrated strong academic performance in computer science fundamentals.",
  },
  activities: [
    {
      id: "coding-club",
      title: "Tech University Coding Club",
      description:
        "Dedicated member orchestrating hackathons and skill-building coding workshops.",
    },
    {
      id: "fullstack-bootcamp",
      title: "Full-Stack Development Bootcamp",
      period: "Sep 2025 – Dec 2025",
      description:
        "Demonstrated commitment to professional growth by completing a comprehensive full-stack development bootcamp.",
    },
  ] satisfies ActivityItem[],
  contact: {
    heading: "Have a Project or Internship Role in Mind?",
    description:
      "I'm open to AI Product Testing, Software QA, and full-stack development opportunities, and always glad to connect with people passionate about technology.",
    ctaLabel: "Send Me an Email",
  },
} as const;
