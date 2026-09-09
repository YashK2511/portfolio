export interface TimelineEntry {
  id: string;
  type: "hackathon" | "internship";
  title: string;
  organization: string;
  location?: string;
  date: string;
  duration?: string;
  role?: string;
  contributions: string[];
  outcome?: string;
  technologies?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "agentic-ai-day",
    type: "hackathon",
    title: "Agentic AI Day",
    organization: "Google Cloud and Hack2Skill",
    date: "September 2025",
    contributions: [
      "Built an AI-powered crowd-management system using Vertex AI and Firebase",
      "Designed backend logic for real-time data handling and decision-making",
      "Demonstrated an approach for large-scale event monitoring",
    ],
    technologies: ["Vertex AI", "Firebase", "AI", "Backend Development"],
  },
  {
    id: "build-bharat",
    type: "hackathon",
    title: "Build-Bharat Through AI",
    organization: "Andhra University",
    date: "April 2025",
    contributions: [
      "Led a five-member team building an AI-based disaster-response system using facial recognition",
      "Implemented an image-processing and recognition pipeline with 75% accuracy",
    ],
    outcome: "Achieved second place for solution effectiveness and innovation",
    technologies: ["AI", "Facial Recognition", "Image Processing", "Team Leadership"],
  },
  {
    id: "mahendra-technosoft",
    type: "internship",
    title: "Web Development Internship",
    organization: "Mahendra Technosoft Pvt. Ltd.",
    date: "2024",
    duration: "3 months",
    contributions: [
      "Designed and managed websites using Wix Studio and modern AI-assisted tools",
      "Automated content generation and SEO workflows using ChatGPT and Midjourney",
      "Reduced manual effort by 3 hours per week across four client sites",
    ],
    technologies: ["Wix Studio", "ChatGPT", "Midjourney", "SEO", "Web Design"],
  },
  {
    id: "code-alpha",
    type: "internship",
    title: "Artificial Intelligence Virtual Internship",
    organization: "Code Alpha Pvt. Ltd.",
    date: "2024",
    contributions: [
      "Implemented introductory AI/ML workflows with Python and data processing",
    ],
    technologies: ["Python", "AI/ML", "Data Processing"],
  },
];
