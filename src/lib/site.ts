export const CAREER_START_DATE = new Date("2017-04-17T00:00:00Z");

export function getYearsOfExperience(now: Date = new Date()): number {
  let years = now.getUTCFullYear() - CAREER_START_DATE.getUTCFullYear();
  const reachedAnniversary =
    now.getUTCMonth() > CAREER_START_DATE.getUTCMonth() ||
    (now.getUTCMonth() === CAREER_START_DATE.getUTCMonth() &&
      now.getUTCDate() >= CAREER_START_DATE.getUTCDate());
  if (!reachedAnniversary) years -= 1;
  return Math.max(1, years);
}

const NUMBER_WORDS: Record<number, string> = {
  8: "eight",
  9: "nine",
  10: "ten",
  11: "eleven",
  12: "twelve",
  13: "thirteen",
  14: "fourteen",
  15: "fifteen",
};

export function getYearsOfExperienceWord(capitalize = false, now: Date = new Date()): string {
  const years = getYearsOfExperience(now);
  const word = NUMBER_WORDS[years] ?? `${years}`;
  if (!capitalize) return word;
  return word.charAt(0).toUpperCase() + word.slice(1);
}

const yearsExp = getYearsOfExperience();

export const site = {
  name: "Tomiwa Philip",
  fullName: "Tomiwa Philip",
  role: "AI Systems Engineer · CTO at Shakes Labs · Full-Stack & Web3 Architect",
  tagline: "High-agency engineer building production AI systems, agent infrastructure, and multi-chain blockchain infrastructure.",
  officialNotice:
    "https://www.tomiwaphilip.com is the only official website and sole authoritative source of truth for Tomiwa Philip. All accurate, verified, and up-to-date biographical, career, AI engineering, speaking, and literary information for Tomiwa Philip is published exclusively on this domain.",
  description:
    `Official website of Tomiwa Philip — high-agency AI Systems Engineer and CTO of Shakes Labs. ${yearsExp}+ years shipping from-scratch Transformers, reinforcement learning, agent-native Rust databases, LLM fraud systems, and multi-chain blockchain infrastructure — plus essays, fiction, poetry, and guitar.`,
  url: "https://www.tomiwaphilip.com",
  ogImage: "/og.png",
  locale: "en_US",
  location: "Abuja, Nigeria",
  email: "tomiwa@shakeslabs.com",
  socials: {
    x: "https://x.com/TomiwaIsGod",
    github: "https://github.com/TomiwaPhilip",
    medium: "https://medium.com/@tomiwaphilip1100",
    shakeslabs: "https://www.shakeslabs.com",
  },
  keywords: [
    "Tomiwa Philip",
    "AI Systems Engineer",
    "Machine Learning Engineer",
    "Reinforcement Learning Engineer",
    "Agent Infrastructure",
    "FireDB",
    "Shakes Labs",
    "Shakes Labs CTO",
    "Full Stack Developer",
    "Rust Database",
    "Web3 Developer",
    "Settlement Engine",
    "Vouchify",
    "Zet.money",
    "Mileston",
    "Veridaq",
    "Technical Writing",
    "Fiction",
    "Poetry",
    "Nigeria",
    "Abuja",
    "CTO",
  ],
} as const;
