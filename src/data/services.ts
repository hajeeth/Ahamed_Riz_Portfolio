import { Code, Layout, ShieldCheck, Palette } from "lucide-react";

export interface ServiceItem {
  id: number;
  title: string;
  tagline: string;
  description: string;
  icon: typeof Code;
  deliverables: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: 1,
    title: "Web Development",
    tagline: "High-Performance Full-Stack Systems",
    description:
      "Crafting scalable, responsive, and robust web applications with modern architectures like Next.js, React, Node.js, and TypeScript. Focused on high-speed rendering, clean clean code, and stellar user experiences.",
    icon: Code,
    deliverables: ["Full-Stack Architecture", "REST & GraphQL APIs", "Database Modeling", "SEO & Performance Optimization"],
  },
  {
    id: 2,
    title: "UI / UX Design",
    tagline: "Intuitive & Aesthetic Interfaces",
    description:
      "Transforming complex product flows into visually stunning and effortless interfaces. From low-fidelity wireframes to complete Figma design systems with interactive component states and micro-animations.",
    icon: Layout,
    deliverables: ["Figma Design Systems", "Interactive Prototyping", "Design Tokens & Accessibility", "Mobile-First UX"],
  },
  {
    id: 3,
    title: "Penetration Testing & Security",
    tagline: "Proactive Defense & Hardening",
    description:
      "Rigorous vulnerability assessment and ethical pen-testing for modern web applications. Identifying security gaps, injection flaws, and authentication risks before attackers can exploit them.",
    icon: ShieldCheck,
    deliverables: ["OWASP Top 10 Audits", "Authentication Hardening", "API Security Analysis", "Remediation Guidance"],
  },
  {
    id: 4,
    title: "Creative 3D & Brand Design",
    tagline: "Memorable Visual Identities",
    description:
      "Blending 3D visuals, interactive web canvasses, and bespoke typography to make brands stand out from the noise. Elevating standard web pages into memorable digital experiences.",
    icon: Palette,
    deliverables: ["Three.js & Canvas Visuals", "Brand Guidelines", "Custom Illustrations", "Motion Graphic Accents"],
  },
];
