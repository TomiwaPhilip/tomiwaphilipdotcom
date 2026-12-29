import type { Metadata } from "next";
import Script from "next/script";
import { site, getYearsOfExperience } from "@/lib/site";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { ResumeActions } from "@/components/resume/ResumeActions";

export const metadata: Metadata = {
  title: "Resume — One-Page Executive CV",
  description:
    "ATS-compatible one-page executive resume of Tomiwa Philip — High-agency AI Systems Engineer, CTO at Shakes Labs, and Full-Stack / Multi-Chain Blockchain Architect.",
  alternates: { canonical: `${site.url}/resume` },
  openGraph: {
    type: "profile",
    url: `${site.url}/resume`,
    title: `Tomiwa Philip — One-Page Executive Resume (AI Systems Engineer & CTO)`,
    description:
      "ATS-ready one-page resume covering Shakes Labs, Vouchify, Zet.money, Mileston, CounselAI, FireDB, RL-Last-Mile, RL-RecSys, and Bard.",
    images: ["/opengraph-image"],
  },
};

const experience = [
  {
    company: "Shakes Labs",
    role: "Chief Technology Officer (CTO)",
    period: "2026 – Present",
    bullets: [
      "Founded and lead technical architecture for a venture engineering studio with 20+ production products shipped across AI, multi-chain Web3, web, and mobile.",
      "Architected CounselAI (Groundforth — FastAPI, pgvector, Microsoft Foundry, Yjs collaborative docs, Azure Bicep), VeriTalent (evidence-gated AI talent verification), SoJo AI & Nigeria Health Intelligence (Nigeria Health Watch), Nuclyex (6-market USDC mobile wallet), and HandyNexus.",
    ],
  },
  {
    company: "Vouchify",
    role: "Fullstack Software Engineer · Protocol Architect",
    period: "2024 – 2026",
    bullets: [
      "Architected an 8-repository multi-chain voucher, membership & Trust-as-a-Service settlement platform spanning a 24-module NestJS 11 API (CyberSource, PawaPay mobile money, Apple/Google Wallet Pass), Foundry EVM contracts, Rust Stellar Soroban contracts, TRON migration, and 4 Next.js apps.",
      "Scaled settlement throughput to 100,000+ daily transactions at 99.99% uptime and shipped a routed multi-agent LLM anomaly detection stack catching ~$22k/day in missed fraud on ~$180/day inference spend (45% fraud loss reduction).",
    ],
  },
  {
    company: "Zet.money",
    role: "Fullstack Software Engineer · Product & Protocol Lead",
    period: "2025 – 2026",
    bullets: [
      "Built the 7-repo crypto-fiat payment gateway and Chainless Crypto Wallet bridging stablecoin rails with Nigerian retail banking (<6s finality, 40% cross-border remittance overhead cut, positioned for 26M+ retail users).",
    ],
  },
  {
    company: "Mileston · Auramax Brain",
    role: "Fullstack Software Engineer",
    period: "2024 – 2025",
    bullets: [
      "Shipped enterprise multi-chain wallet infrastructure from zero to v1 in 7 days (now serving 1,000+ businesses across Base, Avalanche, Ethereum & Solana); expanded into 15+ microservices, Anchor Rust Solana & Solidity subscription contracts, TS SDK, and Auramax Brain (Python 3.12 + LangGraph multi-agent Second Brain).",
    ],
  },
  {
    company: "Veridaq · Ivy",
    role: "Tech Lead (Veridaq) & ML Engineer Intern (Ivy)",
    period: "2022 – 2024",
    bullets: [
      "Led Veridaq's technical strategy, scaled the engineering team to 8, and shipped 5+ production AI features; at Ivy, built LLM orchestration pipelines, automated OSS fine-tuning scripts, and RAG eval harnesses lifting domain accuracy by 25%.",
    ],
  },
  {
    company: "Tomiverse Technologies · Elite Computer Technologies",
    role: "Full-Stack Developer & Educator",
    period: "2017 – 2022",
    bullets: [
      "Delivered 20+ production client applications (90+ Lighthouse scores, 40% legacy code reduction) and mentored 400+ aspiring Nigerian developers with a 70% placement rate into software engineering roles.",
    ],
  },
];

const openSourceAI = [
  {
    name: "FireDB",
    detail:
      "Agent-native embedded Rust database from zero external engines: CRC32 WAL, HNSW vector search, BM25+RRF, bi-temporal knowledge graphs, token-budget cognitive recall, and graph-aware semantic caching.",
  },
  {
    name: "RL-Last-Mile & RL-RecSys",
    detail:
      "PyTorch RL engines: Hybrid Spatial-Temporal Value RL + Hungarian OR beating greedy dispatch by +34% profit (93.4% SLA, 1.88 ms); RecSys bandits/PPO/Offline Twin-Q CQL delivering 2.4x–38x higher session value than supervised CTR (0.33 ms).",
  },
  {
    name: "Bard & local-agent-context",
    detail:
      "From-scratch Llama/Qwen-class Poetry & Drama Transformer in PyTorch (4,096 BPE, RoPE, GQA, SwiGLU, Multi-Adapter LoRA, GRPO RL with KL penalty, 1,600 tok/s CPU); open-source SQLite MCP persistent memory server for AI coding agents.",
  },
];

export default function ResumePage() {
  const years = getYearsOfExperience();

  return (
    <>
      <div className="print-hide">
        <Nav />
      </div>

      <main
        id="main"
        className="resume-main relative px-[var(--gutter)] pt-28 md:pt-32 pb-20 print:p-0"
      >
        <div className="max-w-[860px] mx-auto print:max-w-none">
          <ResumeActions />

          {/* Single-page print-exact executive sheet */}
          <article className="resume-sheet bg-[#ffffff] text-[#111113] rounded-[16px] shadow-[0_24px_80px_rgba(0,0,0,0.55)] border border-white/10 px-7 py-6 sm:px-9 sm:py-7 print:rounded-none print:shadow-none print:border-0 print:px-0 print:py-0">
            {/* Header */}
            <header className="pb-3 mb-3 border-b-2 !border-[#111113] flex flex-col sm:flex-row print:flex-row sm:items-end print:items-end justify-between gap-3">
              <div className="min-w-0">
                <h1 className="font-display text-[26px] leading-none font-semibold tracking-[-0.03em] text-[#111113]">
                  Tomiwa Philip
                </h1>
                <p className="text-[11px] font-semibold text-[#3a3a40] mt-1.5 tracking-[0.01em]">
                  AI Systems Engineer · CTO at Shakes Labs · Full-Stack &amp; Multi-Chain Architect
                </p>
              </div>
              <div className="shrink-0 whitespace-nowrap text-[9.5px] leading-[1.45] text-[#3a3a40] sm:text-right print:text-right font-mono-tight">
                <div>Abuja, Nigeria · {years}+ Years Experience</div>
                <div>
                  <a href={`mailto:${site.email}`} className="underline decoration-[#999] underline-offset-2">
                    {site.email}
                  </a>
                  {" · "}
                  <a href={site.url} className="underline decoration-[#999] underline-offset-2">
                    www.tomiwaphilip.com
                  </a>
                </div>
                <div>github.com/TomiwaPhilip · x.com/TomiwaIsGod</div>
              </div>
            </header>

            {/* Executive Summary */}
            <section className="mb-3">
              <p className="text-[10.5px] leading-[1.44] text-[#222226]">
                High-agency engineering leader with <strong>{years}+ years</strong> shipping
                production AI systems, agent infrastructure, and multi-chain blockchain
                infrastructure across 15+ organizations. Equally comfortable writing
                from-scratch PyTorch Transformers, reinforcement learning policies, and
                embedded Rust databases as leading small senior teams to ship enterprise
                platforms in days rather than quarters.
              </p>
            </section>

            {/* Experience */}
            <section className="mb-3">
              <h2 className="text-[9.5px] font-mono-tight font-bold uppercase tracking-[0.18em] text-[#111113] border-b !border-[#d4d4d8] pb-1 mb-2">
                Experience &amp; Technical Leadership
              </h2>
              <div className="space-y-2">
                {experience.map((job) => (
                  <div key={job.company}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-[11px] font-bold text-[#111113]">
                        {job.company}{" "}
                        <span className="font-normal text-[#44444a]">
                          — {job.role}
                        </span>
                      </div>
                      <span className="font-mono-tight text-[9.5px] text-[#52525b]">
                        {job.period}
                      </span>
                    </div>
                    <ul className="mt-0.5 space-y-0.5 list-disc pl-4 text-[10px] leading-[1.36] text-[#27272a]">
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Open Source AI & Systems */}
            <section className="mb-3">
              <h2 className="text-[9.5px] font-mono-tight font-bold uppercase tracking-[0.18em] text-[#111113] border-b !border-[#d4d4d8] pb-1 mb-2">
                Selected Open-Source AI &amp; Systems Research
              </h2>
              <ul className="space-y-1 text-[10px] leading-[1.36] text-[#27272a]">
                {openSourceAI.map((proj) => (
                  <li key={proj.name}>
                    <strong className="text-[#111113]">{proj.name}:</strong>{" "}
                    {proj.detail}
                  </li>
                ))}
              </ul>
            </section>

            {/* Bottom 2-column strip: Technical Stack + Speaking & Community */}
            <div className="grid sm:grid-cols-12 print:grid-cols-12 gap-4 pt-2.5 border-t !border-[#d4d4d8]">
              <section className="sm:col-span-7 print:col-span-7">
                <h2 className="text-[9.5px] font-mono-tight font-bold uppercase tracking-[0.18em] text-[#111113] mb-1">
                  Core Technical Stack
                </h2>
                <div className="space-y-0.5 text-[9.5px] leading-[1.36] text-[#27272a]">
                  <div>
                    <strong>Languages:</strong> Rust, Python, TypeScript, Solidity, Go, Java, SQL
                  </div>
                  <div>
                    <strong>AI &amp; ML:</strong> PyTorch, Transformers (RoPE/GQA/SwiGLU), LoRA, GRPO/PPO/CQL RL, RAG Evals, LangGraph, MCP, HNSW, Operations Research
                  </div>
                  <div>
                    <strong>Blockchain &amp; Cloud:</strong> Foundry, Anchor (Solana), Soroban (Stellar), TRON, Uniswap v4, Next.js, NestJS, FastAPI, PostgreSQL/pgvector, Redis, Docker, AWS, Azure, GCP
                  </div>
                </div>
              </section>

              <section className="sm:col-span-5 print:col-span-5">
                <h2 className="text-[9.5px] font-mono-tight font-bold uppercase tracking-[0.18em] text-[#111113] mb-1">
                  Speaking &amp; Community
                </h2>
                <p className="text-[9.5px] leading-[1.38] text-[#27272a]">
                  Keynote &amp; fireside speaker at <strong>Google I/O Extended Abuja</strong>,{" "}
                  <strong>Build with AI (2024–2026)</strong>,{" "}
                  <strong>Nigeria Blockchain Week</strong>, and{" "}
                  <strong>Trust Wallet Event</strong>. Core contributor to Abuja Onchain
                  Builders &amp; FTLD Abuja; mentored 400+ engineers into tech careers.
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>

      <div className="print-hide">
        <Footer />
      </div>
      <Script
        id="ld-resume-profile"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            name: `${site.fullName} — One-Page Executive Resume`,
            url: `${site.url}/resume`,
            mainEntity: {
              "@type": "Person",
              "@id": `${site.url}/#person`,
              name: site.fullName,
              url: site.url,
              jobTitle: site.role,
              email: `mailto:${site.email}`,
            },
            associatedMedia: {
              "@type": "MediaObject",
              name: "Tomiwa Philip — One-Page Resume PDF",
              encodingFormat: "application/pdf",
              contentUrl: `${site.url}/Tomiwa-Philip-Resume.pdf`,
            },
          }),
        }}
      />
    </>
  );
}
