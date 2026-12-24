interface Project {
  imageUrl: string;
  name: string;
  description?: string;
  buttonLabel: string;
  buttonIcon?: React.ReactNode;
  buttonHref: string;
}

export const projects: Project[] = [
  {
    imageUrl: "/projects/procura.webp",
    name: "procura",
    description:
      "Identity-aware gateway for MCP: every agent tool call is tied to the user it acts for, checked by policy, redacted and written to a tamper-evident audit log.",
    buttonLabel: "View on GitHub",
    buttonIcon: null,
    buttonHref: "https://github.com/maku85/procura",
  },
  {
    imageUrl: "/projects/packsmith.webp",
    name: "packsmith",
    description:
      "Agent skill: describe a theme to your coding agent and get a coherent low-poly 3D asset pack as .glb files, ready for Godot and other engines.",
    buttonLabel: "View site",
    buttonIcon: null,
    buttonHref: "https://maku85.github.io/packsmith/",
  },
  {
    imageUrl: "/projects/the-office.webp",
    name: "The Office",
    description:
      "A local AI office: LLM agents plan, build and review software together, drawn live as an isometric office.",
    buttonLabel: "View on GitHub",
    buttonIcon: null,
    buttonHref: "https://github.com/maku85/the-office",
  },
  {
    imageUrl: "/projects/rowseven.webp",
    name: "Row Seven",
    description:
      "Discover movies and TV series, see where to stream them and keep a watchlist.",
    buttonLabel: "View site",
    buttonIcon: null,
    buttonHref: "https://rowseven.netlify.app/",
  },
  {
    imageUrl: "/projects/mindutrition.webp",
    name: "Mindutrition",
    description: "Nutrition coaching website.",
    buttonLabel: "View site",
    buttonIcon: null,
    buttonHref: "https://www.mindutrition.li/",
  },
  {
    imageUrl: "/projects/solkai.webp",
    name: "Solkai",
    description: "Premium padel rackets web shop.",
    buttonLabel: "View site",
    buttonIcon: null,
    buttonHref: "https://www.solkaisports.com/",
  },
  {
    imageUrl: "/projects/benchyx.webp",
    name: "Benchyx",
    description:
      "Free online developer tools: JSON, JWT, regex, diff, and more.",
    buttonLabel: "View site",
    buttonIcon: null,
    buttonHref: "https://maku85.github.io/benchyx/",
  },
  {
    imageUrl: "/projects/the-card-club.webp",
    name: "The Card Club",
    description:
      "Card game rules in Italian: searchable catalog, score keeper and offline PWA.",
    buttonLabel: "View site",
    buttonIcon: null,
    buttonHref: "https://thecardclub.netlify.app/",
  },
  {
    imageUrl: "/projects/glowbeat.webp",
    name: "Glowbeat",
    description:
      "Loop-based dance music maker in the browser: drag loops onto tracks, write melodies in the piano roll and export WAV.",
    buttonLabel: "View site",
    buttonIcon: null,
    buttonHref: "https://maku85.github.io/glow-beat/",
  },
];
