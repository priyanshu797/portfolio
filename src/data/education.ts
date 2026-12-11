export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  current: boolean;
  description: string;
  relevantAreas: string[];
}

export const education: Education[] = [
  {
    id: "bca",
    degree: "Bachelor of Computer Applications",
    field: "BCA · 8.0 CGPA",
    institution: "ICFAI University",
    location: "Dehradun, India",
    period: "Aug 2023 – May 2026",
    current: true,
    description:
      "Pursuing a Bachelor of Computer Applications with a focus on software development, algorithms, and applied computing. Supplementing coursework with hands-on work in Generative AI, LLM applications, Agentic RAG, and intelligent systems — bridging academic foundations with production AI engineering.",
    relevantAreas: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Software Engineering",
      "Python Programming",
      "Web Technologies",
      "Computer Networks",
      "Machine Learning",
    ],
  },
  {
    id: "class12",
    degree: "12th Grade — Science",
    field: "CBSE Board",
    institution: "Maa Vraishno Modern Public School",
    location: "Robertsganj, India",
    period: "Apr 2022 – Mar 2023",
    current: false,
    description:
      "Completed senior secondary education under the CBSE board with a focus on science and mathematics, building the analytical foundation for engineering and computing.",
    relevantAreas: [
      "Mathematics",
      "Physics",
      "Computer Science",
    ],
  },
  {
    id: "courses",
    degree: "Professional Certifications",
    field: "Online Courses",
    institution: "UpGrad · Yhills EdTech",
    location: "Online",
    period: "2024 – Present",
    current: false,
    description:
      "Completed industry-focused courses in Generative AI and structured databases to complement hands-on project experience.",
    relevantAreas: [
      "Generative AI Fundamentals (UpGrad)",
      "Structured Query Language (Yhills EdTech)",
    ],
  },
];
