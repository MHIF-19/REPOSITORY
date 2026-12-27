export const siteConfig = {
  name: "Muhammad Hammad",
  firstName: "Muhammad",
  lastName: "Hammad",
  role: "AI & Data Science Engineer",
  tagline:
    "Building AI-driven solutions through data, algorithms, and continuous learning.",
  email: "hammadimran426@gmail.com",
  avatar: "/REPOSITORY/images/muhammad-hammad.png",
  resume: "/REPOSITORY/public/Resume_Muhammad_Hammad.pdf",
  socials: {
    github: "https://github.com/MHIF-19",
    linkedin: "https://www.linkedin.com/in/muhammad-hammad-imran-11a243350/",
  },
  about: [
    "I'm a Computer Science undergraduate focused on data science, machine learning, and deep learning. I enjoy turning complex problems and raw data into practical, intelligent solutions.",
    "My work includes predictive modeling, data analysis, neural networks, and computer vision. I keep learning by building, testing, and improving models with real-world use in mind.",
  ],
  workProcess: [
    { step: "01", title: "Define the problem" },
    { step: "02", title: "Explore the data" },
    { step: "03", title: "Build a model" },
    { step: "04", title: "Evaluate results" },
    { step: "05", title: "Share insights" },
  ],
};

export const skills = {
  languages: ["Python", "C++", "HTML", "CSS", "JavaScript"],
  dataScience: [
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Matplotlib",
    "Seaborn",
  ],
  machineLearning: [
    "TensorFlow",
    "Keras",
    "PyTorch",
    "Deep Learning",
    "Computer Vision",
  ],
  tools: ["Streamlit"],
};

export const marqueeSkills = [
  "Python",
  "Machine Learning",
  "Data Science",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "TensorFlow",
  "Keras",
  "PyTorch",
  "Deep Learning",
  "Computer Vision",
  "Streamlit",
];

export const timeline = [
  {
    title: "Computer Science",
    org: "Undergraduate studies",
    period: "Ongoing",
    status: "current",
    description:
      "Studying for a BS in Computer Science while building a foundation in programming, algorithms, and intelligent systems.",
    links: [],
  },
  {
    title: "Machine Learning & Data Analysis",
    org: "Projects",
    period: "2025 — Present",
    status: "current",
    description:
      "Developed predictive models and analytical systems with structured and unstructured data, applying model tuning, cross-validation, and performance optimization.",
    links: [],
  },
  {
    title: "Deep Learning & Computer Vision",
    org: "Ongoing exploration",
    period: "Ongoing",
    status: "current",
    description:
      "Exploring neural-network architectures, computer-vision systems, model optimization, and practical deployment approaches.",
    links: [],
  },
];

export type Project = {
  index: string;
  title: string;
  year: string;
  stack: string[];
  description: string;
  link: string;
  repo: string;
  image: string;
  accent: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Machine Learning & Data Analysis",
    year: "Ongoing",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    description:
      "Predictive modeling and data analysis across structured and unstructured datasets, with an emphasis on careful validation and model performance.",
    link: "",
    repo: "",
    image: "/REPOSITORY/public/images/projects/machine-learning.svg",
    accent: "#e0a36b",
  },
  {
    index: "02",
    title: "Deep Learning & Computer Vision",
    year: "Ongoing",
    stack: ["TensorFlow", "Keras", "PyTorch", "Computer Vision"],
    description:
      "Exploring neural networks and computer-vision techniques, from model experimentation and optimization to real-world application.",
    link: "",
    repo: "",
    image: "/REPOSITORY/public/images/projects/machine-learning.svg",
    accent: "#c77a55",
  },
];

export type ArchiveProject = {
  title: string;
  year: string;
  stack: string[];
  link?: string;
  repo?: string;
  image?: string;
  caseStudy?: string;
};

export const moreProjects: ArchiveProject[] = [];
