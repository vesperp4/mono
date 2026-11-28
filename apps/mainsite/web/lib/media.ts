// Centralized media configuration — update paths here to swap assets globally

export const MEDIA = {
  logo: "/logo.webp",
  stars: "/stars.png",
  images: {
    ai: "/Fondo de AI eliminado.png",
    cyber: "/cyber.png",
    nationalAffairs: "/nationalaFFairs.png",
    engineering: "/engi.png",
  },
  videos: {
    ai: "/artificialintelligence.mp4",
    cyber: "/cybersecurity.mp4",
    nationalAffairs: "/nationalsecurityandaffair.mp4",
    engineering: "/engipillar.mp4",
  },
  founderPhotos: {
    ai: "/founder-ai.webp",
    cyber: "/founder-cyber.webp",
    nationalAffairs: "/founder-national.webp",
    engineering: "/founder-engineering.webp",
  },
};

export const PILLARS = [
  {
    id: "ai",
    name: "Artificial Intelligence",
    star: "Azure Star",
    accentColor: "#60A5FA",
    description:
      "Computational intelligence, data systems, automation, and emerging cognition.",
    video: MEDIA.videos.ai,
    image: MEDIA.images.ai,
  },
  {
    id: "cyber",
    name: "Cybersecurity",
    star: "Crimson Star",
    accentColor: "#F87171",
    description:
      "Threat detection, active defense, secure systems, and digital resilience.",
    video: MEDIA.videos.cyber,
    image: MEDIA.images.cyber,
  },
  {
    id: "national",
    name: "National Security & Affairs",
    star: "Jade Star",
    accentColor: "#34D399",
    description:
      "Strategic awareness, policy, intelligence thinking, and defense of critical interests.",
    video: MEDIA.videos.nationalAffairs,
    image: MEDIA.images.nationalAffairs,
  },
  {
    id: "engineering",
    name: "Engineering",
    star: "Amethyst Star",
    accentColor: "#A78BFA",
    description:
      "Cloud infrastructure, electrical systems, applied innovation, and technical foundations.",
    video: MEDIA.videos.engineering,
    image: MEDIA.images.engineering,
  },
];

export const FOUNDERS = [
  {
    name: "Jesiel J. Carro Luna",
    pillar: "Artificial Intelligence",
    star: "Azure Star",
    accentColor: "#60A5FA",
    image: MEDIA.founderPhotos.ai,
    meaning: "Guidance through computation. The Azure Star illuminates the path of emerging intelligence.",
    role: "Public Relations",
  },
  {
    name: "Axel G. Rivera Cruz",
    pillar: "Cybersecurity",
    star: "Crimson Star",
    accentColor: "#F87171",
    image: MEDIA.founderPhotos.cyber,
    meaning: "Vigilance in the digital frontier. The Crimson Star guards the edge of every system.",
    role: "President",
  },
  {
    name: "David Palacios López",
    pillar: "National Affairs & Security",
    star: "Jade Star",
    accentColor: "#34D399",
    image: MEDIA.founderPhotos.nationalAffairs,
    meaning: "Strategic clarity in complex times. The Jade Star anchors policy and purpose.",
    role: "Vice President",
  },
  {
    name: "Ramon L. Collazo Irizarry",
    pillar: "Engineering",
    star: "Amethyst Star",
    accentColor: "#A78BFA",
    image: MEDIA.founderPhotos.engineering,
    meaning: "Building the foundations of tomorrow. The Amethyst Star powers innovation.",
    role: "CTO",
  },
];

export const LEADERSHIP = [
  { role: "President", name: "Axel G. Rivera Cruz" },
  { role: "Vice President", name: "David Palacios López" },
  { role: "Treasurer", name: "Gabriel Colón López" },
  { role: "Secretary", name: "Carolyn M. Colón Lebrón" },
  { role: "Public Relations", name: "Jesiel J. Carro Luna" },
  { role: "Mentor", name: "Prof. Wence López" },
];

// The chapter's story for /about, oldest first. Website dates come from the
// repo history (first deploy, portal custom domain).
export const HISTORY = {
  intro:
    "VESPER P4 was founded by four graduate students in PUPR's ECECS Department who saw that the department only had clubs for single disciplines. They set out to build one association where cybersecurity, artificial intelligence, engineering, and national security meet.",
  milestones: [
    {
      date: "November 2025",
      title: "The idea",
      text: "Four graduate students, one for each pillar, start shaping an association that brings their disciplines together.",
    },
    {
      date: "March 2026",
      title: "Recognized by the university",
      text: "Polytechnic University of Puerto Rico recognizes VESPER P4 as a student association within the ECECS Department.",
    },
    {
      date: "April 2026",
      title: "Recognized as a 501(c)(3) nonprofit",
      text: "The IRS recognizes VESPER P4 as a tax-exempt 501(c)(3) organization under EIN 66-1127917.",
    },
    {
      date: "April 2026",
      title: "vesperp4.com goes online",
      text: "The chapter's website launches, built and run by chapter members.",
    },
    {
      date: "June 2026",
      title: "Member portal opens",
      text: "portal.vesperp4.com launches so students can apply for membership online.",
    },
  ],
};

export const OBJECTIVES = [
  "Promote applied learning and technical excellence across the four pillars.",
  "Encourage interdisciplinary thinking and real-world problem solving.",
  "Prioritize disciplined engineering over empty theory.",
  "Build a strong, socially engaged technical community.",
  "Support career development through exposure to industry practices, research topics, and emerging technological trends.",
  "Create an inclusive space balancing academic rigor with social interaction.",
];
