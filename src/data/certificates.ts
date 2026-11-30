export interface CertificateItem {
  id: number;
  title: string;
  issuer: string;
  description: string;
  file: string;
  date: string;
}

export const certificatesData: CertificateItem[] = [
  {
    id: 1,
    title: "Dynamic Programming Camp",
    issuer: "AlgoUniversity",
    description: "Hands-on mastery of advanced dynamic programming, matrix exponentiation, and complex algorithmic optimization for technical interviews and competitive problem solving.",
    file: "/certificates/krishnakanth-m.png",
    date: "Certified",
  },
  {
    id: 2,
    title: "Linguaskill Business English",
    issuer: "Cambridge English",
    description: "Internationally recognized assessment of professional business communication across listening, reading, speaking, and technical report writing.",
    file: "/certificates/LinguaSkillCertificate.pdf",
    date: "Certified",
  },
  {
    id: 3,
    title: "Design Thinking – A Primer",
    issuer: "NPTEL, IIT Madras",
    description: "Human-centered design methodology — user empathy research, problem formulation, rapid prototyping, and iterative usability testing.",
    file: "/certificates/Design_Thinking.pdf",
    date: "Certified",
  },
  {
    id: 4,
    title: "Generative AI Mastermind",
    issuer: "INTOPZ",
    description: "Applied generative AI models, prompt engineering patterns, automated agent workflows, and LLM application development for real-world business challenges.",
    file: "/certificates/Krishnakanth_M_.pdf",
    date: "Certified",
  },
];
