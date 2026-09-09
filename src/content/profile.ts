export interface Profile {
  name: string;
  location: string;
  role: string;
  headline: string;
  summary: string;
  email: string;
  github?: string;
  linkedin?: string;
}

export const profile: Profile = {
  name: "Yash Kamble",
  location: "Sangamner, Maharashtra, India",
  role: "AI and Data Science Student",
  headline: "Building practical intelligent systems from compilers to AI learning tools.",
  summary: "AI and Data Science student with strong software engineering fundamentals and hands-on experience building compilers, AI applications, and scalable software systems.",
  email: "yash140805@gmail.com",
  github: "https://github.com/YashK2511",
  linkedin: "https://www.linkedin.com/in/yashkamble8/",
};

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  coursework: string[];
}

export const education: Education = {
  degree: "B.E. Artificial Intelligence & Data Science",
  institution: "Amrutvahini College of Engineering",
  location: "Sangamner",
  duration: "August 2023 - August 2027",
  cgpa: "9.32/10",
  coursework: [
    "Data Structures",
    "Machine Learning",
    "Computer Vision",
    "Database Management Systems",
    "Software Engineering",
  ],
};

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "Java", "C/C++"],
  },
  {
    category: "Web",
    skills: ["HTML", "CSS", "JavaScript", "React", "Wix Studio"],
  },
  {
    category: "AI/ML",
    skills: ["TensorFlow", "OpenCV", "Pandas", "scikit-learn", "Hugging Face Transformers"],
  },
  {
    category: "Exploring",
    skills: ["LangChain", "RAG pipelines", "LLM fine-tuning"],
  },
  {
    category: "Backend",
    skills: ["REST APIs", "Spring Boot"],
  },
  {
    category: "Data",
    skills: ["MySQL", "MongoDB", "Firebase"],
  },
  {
    category: "Tools",
    skills: ["Git", "AI tools"],
  },
  {
    category: "Foundations",
    skills: ["Object-oriented programming", "Data Structures & Algorithms (learning)"],
  },
];

export interface Metric {
  value: string;
  label: string;
}

export const proofMetrics: Metric[] = [
  {
    value: "9.32/10",
    label: "CGPA",
  },
  {
    value: "50+",
    label: "Test programs executed",
  },
  {
    value: "75%",
    label: "Recognition accuracy",
  },
  {
    value: "3 hrs/week",
    label: "Manual effort saved",
  },
];
