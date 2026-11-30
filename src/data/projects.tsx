import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"}>
            GitHub Repository
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

export const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  git: brand("Git & GitHub", "git-mono.svg"),
  three: brand("Three.js", "three-mono.svg"),
  figma: {
    title: "Figma",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Fg</span>,
  },
  ai: {
    title: "AI & AGI",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">AI</span>,
  },
  security: {
    title: "Pen-Testing",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Sec</span>,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "thanos",
    category: "AI / AGI & HealthTech",
    title: "THANOS - AI Physical Well-Being",
    src: "/img/portfolio/thanoss.jpg",
    screenshots: ["/img/portfolio/thanoss.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.ai, PROJECT_SKILLS.node],
    },
    live: "https://github.com/hajeeth/THANOS",
    github: "https://github.com/hajeeth/THANOS",
    content: (
      <div>
        <TypographyH3>Overview</TypographyH3>
        <TypographyP>
          THANOS is an AI/AGI powered web platform designed to analyze, track, and elevate physical well-being.
          By combining tailored fitness diagnostics with real-time feedback algorithms, it guides individuals toward sustainable wellness goals.
        </TypographyP>
        <ProjectsLinks live="https://github.com/hajeeth/THANOS" repo="https://github.com/hajeeth/THANOS" />
        <TypographyH3>Key Features</TypographyH3>
        <ul className="list-disc ml-6 space-y-1 my-3 text-muted-foreground">
          <li>Automated physical health evaluation powered by custom AI logic.</li>
          <li>Dynamic workout progression plans adapting to individual stamina and metrics.</li>
          <li>Intuitive responsive dashboard built with React and Tailwind CSS.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "riz-hub",
    category: "Web Application & Streaming",
    title: "RIZ-HUB - Anime Streaming Engine",
    src: "/img/portfolio/rizz-hub.jpg",
    screenshots: ["/img/portfolio/rizz-hub.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.react],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express],
    },
    live: "https://hajeeth.github.io/RIZ-HUB/",
    github: "https://github.com/hajeeth/RIZ-HUB",
    content: (
      <div>
        <TypographyH3>Overview</TypographyH3>
        <TypographyP>
          RIZ-HUB is a streaming web application engineered for high-speed anime discovery and playback.
          Interfacing seamlessly with animerulz API services, it offers zero-lag browsing, instant episode streaming, and responsive media controls.
        </TypographyP>
        <ProjectsLinks live="https://hajeeth.github.io/RIZ-HUB/" repo="https://github.com/hajeeth/RIZ-HUB" />
        <TypographyH3>Key Highlights</TypographyH3>
        <ul className="list-disc ml-6 space-y-1 my-3 text-muted-foreground">
          <li>Real-time API search and filtering across extensive media catalogues.</li>
          <li>Optimized video player integration with custom controls and resolution selectors.</li>
          <li>Sleek dark theme UI built for immersive late-night viewing sessions.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "happy-helper",
    category: "Mental Health & Wellness",
    title: "Happy Helper - Mental Wellness Hub",
    src: "/img/portfolio/happyhelper.jpg",
    screenshots: ["/img/portfolio/happyhelper.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.mongo],
    },
    live: "https://github.com/hajeeth/Happy_Helper",
    github: "https://github.com/hajeeth/Happy_Helper",
    content: (
      <div>
        <TypographyH3>Overview</TypographyH3>
        <TypographyP>
          Happy Helper is a compassionate digital sanctuary developed to combat stress and anxiety.
          It provides users with guided mindfulness routines, mood tracking logs, and a calm, judgment-free interface to reflect and decompress.
        </TypographyP>
        <ProjectsLinks live="https://github.com/hajeeth/Happy_Helper" repo="https://github.com/hajeeth/Happy_Helper" />
        <TypographyH3>Core Functionalities</TypographyH3>
        <ul className="list-disc ml-6 space-y-1 my-3 text-muted-foreground">
          <li>Interactive mood journal with visual trend graphs over time.</li>
          <li>Guided breathing exercises and calming ambient audioscapes.</li>
          <li>Direct access to supportive mental health resources and coping tactics.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "bbz-crew",
    category: "Enterprise Startup Web",
    title: "BB'Z CREW - Startup Brand Website",
    src: "/img/portfolio/bb'z crew.jpg",
    screenshots: ["/img/portfolio/bb'z crew.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.git],
    },
    live: "https://hajeeth.github.io/BB-z-CREW/",
    github: "https://github.com/hajeeth/BB-z-CREW",
    content: (
      <div>
        <TypographyH3>Overview</TypographyH3>
        <TypographyP>
          A website built for BB&apos;Z CREW, an ambitious budding startup.
          Focusing on brand conversion, rapid performance, and distinctive design, the site acts as a complete portal for product offerings and customer acquisition.
        </TypographyP>
        <ProjectsLinks live="https://hajeeth.github.io/BB-z-CREW/" repo="https://github.com/hajeeth/BB-z-CREW" />
        <TypographyH3>Architecture</TypographyH3>
        <ul className="list-disc ml-6 space-y-1 my-3 text-muted-foreground">
          <li>Fluid mobile-first responsive layout with fast render speeds.</li>
          <li>Interactive hero elements and animated feature showcases.</li>
          <li>Streamlined contact and lead generation pipelines.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "sarpatta",
    category: "UI/UX & Product Design",
    title: "Sarpatta Boxing Club Design",
    src: "/img/portfolio/sarpatta.png",
    screenshots: ["/img/portfolio/sarpatta.png"],
    skills: {
      frontend: [PROJECT_SKILLS.figma, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.git],
    },
    live: "#",
    github: "#",
    content: (
      <div>
        <TypographyH3>Overview</TypographyH3>
        <TypographyP>
          My debut flagship UI/UX product design in Figma, inspired by vintage boxing heritage and modern athletic clubs.
          Engineered around aggressive visual hierarchy, high-contrast typography, and intuitive member onboarding flows.
        </TypographyP>
        <TypographyH3>Design System</TypographyH3>
        <ul className="list-disc ml-6 space-y-1 my-3 text-muted-foreground">
          <li>Complete atomic component library including match schedules, tier passes, and trainer cards.</li>
          <li>High-energy color palette conveying discipline and grit.</li>
          <li>Fully prototyped micro-interactions and transitions.</li>
        </ul>
      </div>
    ),
  },
  {
    id: "fit-bot",
    category: "AI & Conversational Bot",
    title: "Fit-Bot - AGI Fitness Assistant",
    src: "/img/portfolio/Chatbot.png",
    screenshots: ["/img/portfolio/Chatbot.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.ai, PROJECT_SKILLS.node],
    },
    live: "https://github.com/hajeeth",
    github: "https://github.com/hajeeth",
    content: (
      <div>
        <TypographyH3>Overview</TypographyH3>
        <TypographyP>
          Fit-Bot is an AI assistant crafted specifically for gym rats, athletes, and fitness enthusiasts.
          It answers complex queries regarding training splits, macronutrient calculations, recovery science, and form correction.
        </TypographyP>
        <ProjectsLinks live="https://github.com/hajeeth" repo="https://github.com/hajeeth" />
        <TypographyH3>Features</TypographyH3>
        <ul className="list-disc ml-6 space-y-1 my-3 text-muted-foreground">
          <li>Instant contextual answers for workout routines and macro splits.</li>
          <li>Form verification checks and muscle-group isolation breakdowns.</li>
          <li>Seamless conversation flow with persistent session memories.</li>
        </ul>
      </div>
    ),
  },
];

export default projects;
