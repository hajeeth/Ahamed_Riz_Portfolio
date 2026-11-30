export interface EventItem {
  id: number;
  title: string;
  tagline: string;
  description: string;
  image: string;
  location: string;
  badge: string;
}

export const eventsData: EventItem[] = [
  {
    id: 1,
    title: "AIC-RAISE Innovation Council",
    tagline: "Startup Investor Bridge",
    description: "An incubator platform bridging emerging tech innovators and venture investors, focused on scaling deep-tech prototypes and early-stage startup concepts.",
    image: "/img/event/aic-raise.jpeg",
    location: "Coimbatore, India",
    badge: "Incubation",
  },
  {
    id: 2,
    title: "RYLA Leadership Awards",
    tagline: "Rotary Youth Leadership",
    description: "Intensive multi-day youth leadership and executive collaboration summit hosted by Rotary Club, building cross-functional team skills and network expansion.",
    image: "/img/event/ryla.jpg",
    location: "Kodaikanal, India",
    badge: "Leadership",
  },
  {
    id: 3,
    title: "PSG-STEP Science & Tech Incubation",
    tagline: "Venture Ideation & Mentorship",
    description: "Hands-on venture acceleration and entrepreneurial mentorship at PSG Science & Technology Entrepreneurial Park, validating product-market fit.",
    image: "/img/event/PSG-STEP.jpeg",
    location: "Coimbatore, India",
    badge: "Acceleration",
  },
  {
    id: 4,
    title: "STARTUP-KEX Product Showcase",
    tagline: "Live Product Exhibition",
    description: "Flagship public exhibition and live product demonstration held in tandem with AIC-RAISE, presenting tech solutions directly to stakeholders and founders.",
    image: "/img/event/aic-raise1.jpg",
    location: "Coimbatore, India",
    badge: "Exhibition",
  },
  {
    id: 5,
    title: "TECHIE Developer Journey",
    tagline: "Full-Stack Internship Experience",
    description: "Engaging frontend and backend engineering internship, contributing production features, testing responsive layouts, and modernizing component architecture.",
    image: "/img/event/psg.jpg",
    location: "Tamil Nadu, India",
    badge: "Experience",
  },
  {
    id: 6,
    title: "TECHSOL-22 National Symposium",
    tagline: "Student Motivation & Tech Events",
    description: "Organized and hosted a high-energy national academic symposium designed to inspire budding computer science engineers and showcase student technical talent.",
    image: "/img/event/symposium.jpg",
    location: "Online / Regional",
    badge: "Organized",
  },
];
