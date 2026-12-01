
export interface SiteConfig {
  name: string;
  handle: string;
  role: string;
  bioSnippet: string;
  bioRoles?: string[];
  headline: string;
  aboutDetails: {
    intro: string;
    interests: string;
  };
  location: string;
  timezone: string;
  timezoneLabel: string;
  status: {
    state: "available" | "busy" | "focused";
    label: string;
    subtext: string;
  };
  email: string;
  socials: {
    github: string;
    twitter: string;
    linkedin: string;
    telegram?: string;
    discord?: string;
    chess?: string;
  };
  githubUsername: string;
  chessUsername?: string;
  calCom?: {
    namespace: string;
    enabled: boolean;
  };
  quote: {
    text: string;
    author: string;
  };
  url: string;
  ogImage?: string;
  resumeUrl?: string;
}

export const siteConfig: SiteConfig = {
  name: "Onkar Tulshigar",
  handle: "@oNk2r",
  role: "Full-Stack Engineer",
  bioSnippet: "21 • Full-Stack Engineer",
  bioRoles: [
    "Full-Stack Engineer",
    "Freelancer",
    "Real-Time & AI Builder",
    "Developer Tools Crafter",
    "Open Source Tinkerer",
  ],

  headline: "Building at the intersection of web, AI, and real-time technology.",

  aboutDetails: {
    intro:
      "Full-stack engineer and Electronics & Computer Engineering student at Walchand Institute of Technology.",
    interests:
      "Crafting fast real-time applications, developer tools, and scalable web architectures with React, Next.js, Node.js, and TypeScript.",
  },

  // Location & Timezone  
  location: "India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",

  // Availability
  status: {
    state: "available",
    label: "Available for opportunities",
    subtext: "Open to internships, collaborations & interesting projects.",
  },

  // Contact & Socials
  email: "onkartulshigar10@gmail.com",
  socials: {
    github: "https://github.com/oNk2r",
    twitter: "https://x.com/oNk2r",
    linkedin: "https://www.linkedin.com/in/onkar-tulshigar",
    telegram: "https://t.me/oNk2r",
    discord: "https://discord.com/users/oskarr.exe",
    chess: "https://www.chess.com/member/onk2rx",
  },

  // GitHub & Chess Profiles
  githubUsername: "oNk2r",
  chessUsername: "onk2rx",


  // Inspirational Quote
  quote: {
    text: "I am Jack's complete lack of surprise.",
    author: "Jack (Fight Club 1999)",
  },

  // SEO & OpenGraph
  url: "https://onk2r.vercel.app",
  // Add an OG image and uncomment below when ready:
  // ogImage: "/og-image.png",
  // Add public/resume.pdf and uncomment below when ready:
  // resumeUrl: "/resume.pdf",
};

export default siteConfig;
