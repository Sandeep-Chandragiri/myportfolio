export type ProjectVisualType =
  | "docgenius"
  | "ai-tutor"
  | "vision"
  | "library"
  | "placement";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: "ai-ml" | "web";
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
  iconName: "code" | "brain" | "server" | "database" | "cpu" | "wrench";
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  grade: string;
  date: string;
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
    title: "AI / Software Development Intern",
    tagline:
      "Building reliable AI-powered search, RAG workflows, and Python/Java backend systems.",
    university: "KL University",
    specialization:
      "Bachelor of Technology – Artificial Intelligence and Data Science",
    expectedGraduation: "2029",
    cgpa: "9.68 / 10",
    experience: "AI / Software Dev Intern",
    email: "chandragirisandeep01@gmail.com",
    phone: "+91 7036361456",
    linkedinUrl: "https://www.linkedin.com/in/chandragirisandeep",
    githubUrl: "https://github.com/Sandeep-Chandragiri",
    codechefUrl: "https://www.codechef.com/users/kl_2500080219",
    resume: {
      path: "/resume.pdf",
      downloadFilename: "Chandragiri_Sandeep_Resume.pdf",
    },
    availability: {
      enabled: true,
      label: "Open to AI & Software Development Internships",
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
      "Building reliable AI-powered search, RAG workflows, and backend systems.",
    supportingText:
      "B.Tech AI & Data Science student at KL University (Class of 2029, First-Year CGPA 9.68/10) with hands-on experience in LLM applications, semantic retrieval, Python/Java backends, and database-backed web systems.",
    primaryCta: "Explore My Work",
    secondaryCta: "Download Resume",
    tertiaryCta: "Let's Connect",
    focusAreas: [
      "LLMs & RAG",
      "Semantic Search",
      "FastAPI & Spring Boot",
      "Full-Stack & Databases",
    ],
  },
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "I am an AI and software development student pursuing a Bachelor of Technology in Artificial Intelligence and Data Science at KL University (expected 2029, First-Year CGPA: 9.68 / 10). My hands-on experience centers on building LLM-powered applications, Retrieval-Augmented Generation (RAG) workflows, embeddings, semantic retrieval, and Python/Java backend services.",
      "I have developed document question-answering tools, database-backed search systems, and machine-learning web applications using LangChain, FAISS, FastAPI, Flask, Spring Boot, and relational and NoSQL databases—with a focus on reliable AI-powered search and backend engineering.",
    ],
    highlights: [
      { label: "University", value: "KL University" },
      { label: "Expected Graduation", value: "2029" },
      { label: "First-Year CGPA", value: "9.68 / 10" },
      { label: "Role Focus", value: "AI & Backend Dev" },
    ],
  },
  skillGroups: [
    {
      id: "programming",
      title: "Programming",
      iconName: "code",
      skills: ["Python", "Java", "SQL", "JavaScript"],
    },
    {
      id: "ai-llms",
      title: "AI & LLMs",
      iconName: "brain",
      skills: [
        "Large Language Models (LLMs)",
        "RAG",
        "Embeddings",
        "Semantic Search",
        "Prompt Engineering",
      ],
    },
    {
      id: "backend-apis",
      title: "Backend & APIs",
      iconName: "server",
      skills: ["FastAPI", "Flask", "Spring Boot", "REST APIs"],
    },
    {
      id: "databases",
      title: "Databases",
      iconName: "database",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
    },
    {
      id: "ml-rag-libs",
      title: "RAG & ML Libraries",
      iconName: "cpu",
      skills: ["LangChain", "FAISS", "Scikit-learn", "Pandas", "NumPy"],
    },
    {
      id: "tools-vision",
      title: "Frontend, Vision & Tools",
      iconName: "wrench",
      skills: [
        "React",
        "Streamlit",
        "YOLOv8",
        "ONNX",
        "TensorRT",
        "CUDA",
        "Git",
        "GitHub",
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: "docgenius",
      title: "DocGenius – AI-Powered PDF Learning Assistant",
      category: "Generative AI & RAG",
      filterGroup: "ai-ml",
      description:
        "A conversational PDF question-answering and study workspace built with Python, LangChain, FAISS vector search, and Streamlit.",
      problem:
        "Extracting answers and active study material from dense textbooks and technical PDFs manually is slow and lacks verifiable source grounding.",
      solution:
        "Implemented vector-based semantic retrieval over document chunks with FAISS and LangChain to power context-grounded Q&A, summarization, quizzes, and flashcards.",
      features: [
        "Conversational PDF question-answering with context-grounded retrieval",
        "Vector-based semantic search over chunked PDF content via FAISS",
        "Automated document summarization, quiz generation, and flashcards",
      ],
      technologies: [
        "Python",
        "LLMs",
        "RAG",
        "LangChain",
        "FAISS",
        "Streamlit",
      ],
      visualType: "docgenius",
      image: null,
      githubUrl: "https://github.com/Sandeep-Chandragiri/DocGenius",
      liveUrl: null,
    },
    {
      id: "visionport",
      title: "VisionPort – Computer Vision & Model Benchmarking",
      category: "Computer Vision & Inference",
      filterGroup: "ai-ml",
      description:
        "A traffic-object detection and model-inference benchmarking project exploring ONNX export, TensorRT inference, and GPU/CUDA execution.",
      problem:
        "Evaluating deep learning object detectors on GPU hardware requires measuring how export formats and precision affect inference latency and outputs.",
      solution:
        "Built YOLOv8 traffic object detection workflows alongside ONNX export and TensorRT inference experiments on CUDA-enabled hardware.",
      features: [
        "Traffic-object detection workflows built with Ultralytics YOLOv8",
        "Model export to ONNX and TensorRT inference engine benchmarking",
        "GPU/CUDA experimentation comparing runtime behavior and speed",
      ],
      technologies: ["Python", "YOLOv8", "ONNX", "TensorRT", "CUDA"],
      visualType: "vision",
      image: null,
      githubUrl: "https://github.com/Sandeep-Chandragiri/VisionPort",
      liveUrl: null,
    },
    {
      id: "digital-library",
      title: "Digital Library Management System",
      category: "Full-Stack & Vector Search",
      filterGroup: "web",
      description:
        "A full-stack library application using Java, Spring Boot, React, PostgreSQL, and MongoDB with semantic book search via MongoDB Vector Search.",
      problem:
        "Traditional catalog keyword lookups miss intent-based book queries, while borrowing workflows need reliable relational data integrity.",
      solution:
        "Designed Spring Boot backend services backed by PostgreSQL and MongoDB, combining user authentication and borrowing records with MongoDB Vector Search.",
      features: [
        "Book management, user authentication, and borrowing workflows",
        "Semantic book search powered by MongoDB Vector Search",
        "Structured backend services and schemas across PostgreSQL & MongoDB",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "PostgreSQL",
        "MongoDB",
      ],
      visualType: "library",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "smartplacement",
      title: "SmartPlacement – Placement Prediction System",
      category: "Machine Learning & Web",
      filterGroup: "ai-ml",
      description:
        "A machine-learning web application predicting student placement outcomes through a preprocessing, model-training, and Flask serving pipeline.",
      problem:
        "Turning raw student placement data into interactive predictions requires a reproducible preprocessing pipeline and lightweight web serving.",
      solution:
        "Created a Scikit-learn, Pandas, and NumPy training and preprocessing pipeline and integrated saved models into a Flask web app.",
      features: [
        "End-to-end data preprocessing and ML model-training pipeline",
        "Saved Scikit-learn models integrated into a Flask backend",
        "Interactive dashboard and student placement prediction pages",
      ],
      technologies: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy"],
      visualType: "placement",
      image: null,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "ai-tutor",
      title: "AI-Tutor (In Progress)",
      category: "LLM Application · Ongoing",
      filterGroup: "ai-ml",
      description:
        "An LLM-powered tutoring application for students currently under active development.",
      problem:
        "Students need interactive, accessible AI tutoring tailored to technical learning workflows and guided study.",
      solution:
        "Developing an LLM-powered tutoring backend and application architecture with ongoing feature implementation.",
      features: [
        "LLM-powered tutoring architecture designed for students",
        "FastAPI backend service foundation with Gemini integration",
        "Active, ongoing implementation and iterative expansion",
      ],
      technologies: ["Python", "LLMs", "FastAPI", "Generative AI"],
      visualType: "ai-tutor",
      image: null,
      githubUrl: "https://github.com/Sandeep-Chandragiri/AI-Tutor-80219",
      liveUrl: null,
    },
  ] satisfies ProjectItem[],
  education: {
    institution: "KL University",
    program:
      "Bachelor of Technology – Artificial Intelligence and Data Science",
    expectedGraduation: "2029 (Expected)",
    cgpa: "9.68 / 10",
    cgpaLabel: "First-Year CGPA",
  },
  certifications: [
    {
      id: "os-power-user",
      title: "Operating Systems and You: Becoming a Power User",
      issuer: "Coursera",
      grade: "94.16%",
      date: "Sep 2026",
    },
    {
      id: "os-bits-pilani",
      title: "Operating Systems",
      issuer: "BITS Pilani, through Coursera",
      grade: "96%",
      date: "Sep 2026",
    },
  ] satisfies CertificationItem[],
  activities: [
    {
      id: "sih-2026",
      title: "Smart India Hackathon (SIH) 2026",
      period: "2026",
      description:
        "Participated in Smart India Hackathon (SIH) 2026, collaborating on practical problem-solving under hackathon timelines.",
    },
    {
      id: "workshops-dsa",
      title: "Technical Workshops & DSA Practice",
      description:
        "Attended technical workshops and actively learning Data Structures and Algorithms alongside competitive programming on CodeChef.",
    },
  ] satisfies ActivityItem[],
  contact: {
    heading: "Let's Build Something Meaningful",
    description:
      "I'm open to AI and Software Development internship opportunities, especially building reliable LLM/RAG search tools and Python or Java backend systems.",
    ctaLabel: "Send Me an Email",
  },
} as const;
