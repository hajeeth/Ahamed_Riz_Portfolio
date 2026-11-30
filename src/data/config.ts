const config = {
  title: "Hajeeth Ahamed (Ahamed Riz) | Full-Stack Developer & UI/UX Designer",
  description: {
    long: "Explore the portfolio of Hajeeth Ahamed (Ahamed Riz), a passionate Full-Stack Web Developer, UI/UX Designer, and Cybersecurity enthusiast specializing in interactive 3D web experiences, modern web applications, and intuitive interfaces. Discover projects like THANOS, RIZ-HUB, Happy Helper, BB'Z Crew, and Fit-Bot.",
    short:
      "Explore the portfolio of Hajeeth Ahamed (Ahamed Riz), a Full-Stack Developer creating interactive 3D web experiences, AI apps, and clean UI/UX.",
  },
  keywords: [
    "Hajeeth Ahamed",
    "Ahamed Riz",
    "Riz-Man",
    "portfolio",
    "full-stack developer",
    "UI/UX designer",
    "3D web development",
    "Three.js",
    "Next.js",
    "React",
    "THANOS",
    "RIZ-HUB",
    "Happy Helper",
    "BB'Z CREW",
    "Fit-Bot",
    "cybersecurity",
    "penetration testing",
  ],
  author: "Hajeeth Ahamed",
  alias: "Ahamed Riz",
  email: "hajeethahamed5642@mail.com",
  site: "https://hajeeth.github.io/Ahamed_Riz_Portfolio",

  // for github stars / repos
  githubUsername: "hajeeth",
  githubRepo: "Ahamed_Riz_Portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com",
    linkedin: "https://www.linkedin.com/in/hajeeth-ahamed-man001/",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    github: "https://github.com/hajeeth",
  },
};
export { config };
