/**
 * Complete career work catalogue, AI proof pillars, and measured benchmarks.
 * To add a new project to /work, append an entry to `careerCatalogue`.
 */

export type WorkCategory = "ai" | "systems" | "web3" | "product" | "education";

export interface CatalogueItem {
  id: string;
  title: string;
  year: string;
  period: string;
  org: string;
  role: string;
  category: WorkCategory;
  status: "active" | "shipped" | "open-source" | "archived";
  summary: string;
  highlight: string;
  stack: string[];
  caseStudySlug?: string;
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export const categoryMeta: Record<
  WorkCategory,
  { label: string; shortLabel: string; description: string }
> = {
  ai: {
    label: "AI & ML",
    shortLabel: "AI & ML",
    description:
      "From-scratch Transformers, reinforcement learning, agent memory engines, LLM fraud stacks, and eval harnesses.",
  },
  systems: {
    label: "Systems & Infra",
    shortLabel: "Systems",
    description:
      "Rust databases, MCP developer tooling, high-throughput APIs, and distributed backend infrastructure.",
  },
  web3: {
    label: "Web3 & Fintech",
    shortLabel: "Web3 & Fintech",
    description:
      "Multi-chain blockchain infrastructure, wallet platforms, Uniswap v4 hooks, and DeFi protocols.",
  },
  product: {
    label: "Product & Civic",
    shortLabel: "Product",
    description:
      "Venture builds, education platforms, civic mobile apps, and commercial client products.",
  },
  education: {
    label: "Education & Foundations",
    shortLabel: "Foundations",
    description:
      "Developer mentorship, engineering education, and foundational client work across early career stages.",
  },
};

export const careerCatalogue: CatalogueItem[] = [
  // ── 2026: Peak AI Systems, Rust & Studio Leadership ─────────────────────
  {
    id: "shakes-labs",
    title: "Shakes Labs",
    year: "2026",
    period: "2026 — Present",
    org: "Shakes Labs",
    role: "CTO",
    category: "product",
    status: "active",
    featured: true,
    summary:
      "Long-term technology partnership studio shipping production AI, Web3, mobile, and web systems for compounding ventures.",
    highlight: "20+ production products delivered across AI, Web3, web, and mobile",
    stack: ["TypeScript", "Python", "Rust", "Solidity", "Next.js", "React Native", "AWS"],
    caseStudySlug: "shakes-labs",
    liveUrl: "https://www.shakeslabs.com",
  },
  {
    id: "firedb",
    title: "FireDB & FireAgent",
    year: "2026",
    period: "2026",
    org: "Open Source / Research",
    role: "Creator & Systems Architect",
    category: "systems",
    status: "open-source",
    featured: true,
    summary:
      "Agent-native embedded Rust database unifying CRC32 WAL, HNSW vector search, BM25+RRF, multi-tenant bi-temporal knowledge graphs, cognitive recall, and graph-aware semantic caching.",
    highlight: "Zero external DB engines · strict 0% cross-tenant leakage · Rust from scratch",
    stack: ["Rust", "HNSW", "BM25 + RRF", "Knowledge Graphs", "WAL", "TypeScript"],
    caseStudySlug: "firedb",
    repoUrl: "https://github.com/TomiwaPhilip/firedb",
  },
  {
    id: "rl-last-mile",
    title: "RL-Last-Mile Dispatch Engine",
    year: "2026",
    period: "2026",
    org: "Open Source / Research",
    role: "Creator & ML Engineer",
    category: "ai",
    status: "open-source",
    featured: true,
    summary:
      "Last-mile delivery and fleet dispatch engine progressing from heuristics to Exact Hungarian OR, Multi-Driver PPO, and Hybrid Spatial-Temporal Value RL + Hungarian global matching.",
    highlight: "+34% shift profit ($462.93 vs $345.46 greedy) · 93.4% SLA · 1.88 ms FastAPI latency",
    stack: ["Python", "PyTorch", "NumPy", "PPO", "Operations Research", "FastAPI"],
    caseStudySlug: "rl-last-mile",
    repoUrl: "https://github.com/TomiwaPhilip/rl-last-mile",
  },
  {
    id: "rl-recsys",
    title: "RL-RecSys",
    year: "2026",
    period: "2026",
    org: "Open Source / Research",
    role: "Creator & ML Engineer",
    category: "ai",
    status: "open-source",
    featured: true,
    summary:
      "End-to-end RL recommendation framework spanning RecSim (Feed & E-commerce), LinUCB, Neural Thompson Sampling, Session-GRU PPO, Offline Twin-Q CQL, and Doubly Robust OPE.",
    highlight: "2.4x–38x higher long-term value than supervised CTR · 0.0%–0.3% trap rate · 0.33 ms",
    stack: ["Python", "PyTorch", "LinUCB", "PPO", "Offline CQL", "FastAPI", "SQLite"],
    caseStudySlug: "rl-recsys",
    repoUrl: "https://github.com/TomiwaPhilip/rl-recsys",
  },
  {
    id: "bard",
    title: "Bard — Local Poetry & Drama Transformer",
    year: "2026",
    period: "2026",
    org: "Open Source / Research",
    role: "Creator & Deep Learning Engineer",
    category: "ai",
    status: "open-source",
    featured: true,
    summary:
      "From-scratch Llama/Qwen-class Transformer in PyTorch with custom 4,096 BPE, RMSNorm, RoPE, GQA, SwiGLU, Multi-Adapter LoRA (`poet` & `playwright`), Literary Judge, and GRPO RL.",
    highlight: "1,600 tok/s CPU generation · pure-PyTorch LoRA + GRPO with Schulman KL penalty",
    stack: ["Python", "PyTorch", "Transformers", "LoRA", "GRPO RL", "BPE"],
    caseStudySlug: "bard",
    repoUrl: "https://github.com/TomiwaPhilip/bard",
  },
  {
    id: "local-agent-context",
    title: "local-agent-context (MCP Server)",
    year: "2026",
    period: "2026",
    org: "Open Source",
    role: "Creator",
    category: "systems",
    status: "open-source",
    featured: true,
    summary:
      "Local Model Context Protocol server providing persistent SQLite memory, architectural decision logs, and session context for VS Code Copilot, Cursor, and Claude agents.",
    highlight: "Zero-cloud persistent agent memory · 13+ MCP tools · instant npx setup",
    stack: ["TypeScript", "MCP", "SQLite", "Node.js"],
    caseStudySlug: "local-agent-context",
    repoUrl: "https://github.com/TomiwaPhilip/local-agent-context",
  },
  {
    id: "counselai",
    title: "CounselAI — AI Project Execution Workspace",
    year: "2026",
    period: "2026",
    org: "Groundforth",
    role: "AI Systems & Full-Stack Architect",
    category: "ai",
    status: "active",
    featured: true,
    summary:
      "Enterprise AI workspace turning Google Workspace, Outlook threads, and org knowledge into source-cited plans, real-time collaborative Tiptap/Yjs documents, and branded PPTX/DOCX/PDF decks.",
    highlight: "FastAPI + pgvector + Microsoft Foundry + Yjs/Hocuspocus live docs + Azure Bicep IaC",
    stack: ["Python", "FastAPI", "TypeScript", "Next.js", "Yjs", "pgvector", "Microsoft Foundry", "Azure"],
    caseStudySlug: "counselai",
  },
  {
    id: "auramax-brain",
    title: "Auramax Brain — Multi-Agent Second Brain",
    year: "2026",
    period: "2026",
    org: "Mileston-co",
    role: "AI Systems Architect",
    category: "ai",
    status: "active",
    featured: true,
    summary:
      "Proactive Python 3.12 + LangGraph multi-agent system (Strategist, Analyst, Content Engine, GTM & Growth) unifying Notion, docs, and external signals over WebSockets/SSE into a live dashboard.",
    highlight: "4 specialist LangGraph agents · real-time WS/SSE streaming · shared connector memory",
    stack: ["Python", "FastAPI", "LangGraph", "WebSockets", "TypeScript", "Next.js"],
    caseStudySlug: "auramax-brain",
  },
  {
    id: "veritalent",
    title: "VeriTalent — Verified Work Log & AI Talent Intelligence",
    year: "2026",
    period: "2026",
    org: "VeriTalent Organization",
    role: "Principal Full-Stack & AI Engineer",
    category: "ai",
    status: "shipped",
    featured: true,
    summary:
      "Proof-of-work verification platform with zero-account WhatsApp/email confirmation loops, 3-tier graded trust, device/velocity anti-fraud, QR profiles, and evidence-gated multi-provider AI reports.",
    highlight: "Zero-account verifier loops · 3-tier anti-fraud trust · strict fact-checked AI reports",
    stack: ["TypeScript", "Python", "Next.js", "Anthropic", "OpenAI", "Gemini"],
    caseStudySlug: "veritalent",
  },
  {
    id: "nigeria-health-watch",
    title: "Nigeria Health Watch — SoJo AI & Nigeria Health Intelligence",
    year: "2026",
    period: "2025 — 2026",
    org: "Nigeria Health Watch",
    role: "Full-Stack & AI Platform Engineer",
    category: "ai",
    status: "shipped",
    featured: true,
    summary:
      "Built across 10+ public-health platforms including SoJo AI (Solutions Journalism Insights), Nigeria Health Intelligence (Django 6 + Lit 3 SPA), Health Lens Naija, Future of Health Conference & Hackathon, and internal event management.",
    highlight: "10+ national public-health, AI journalism, and conference platforms shipped",
    stack: ["TypeScript", "Python", "Django", "NestJS", "Next.js", "Lit 3", "OpenAPI"],
    caseStudySlug: "nigeria-health-watch",
    liveUrl: "https://nigeriahealthintelligence.org/",
  },
  {
    id: "nuclyex",
    title: "Nuclyex — Digital Dollar (USDC) Mobile Wallet",
    year: "2026",
    period: "2026",
    org: "Nuclyex",
    role: "Full-Stack & Mobile Web3 Engineer",
    category: "web3",
    status: "shipped",
    featured: true,
    summary:
      "Open-source Expo React Native wallet, backend API, and admin portal bringing USDC/USDT savings, mobile-money on/off-ramps (M-Pesa, MTN, Airtel, Orange, Vodacom), swaps, and DeFi yield across 6 African countries.",
    highlight: "6 African markets · 5+ mobile money rails · Base, Ethereum & Solana USDC",
    stack: ["TypeScript", "React Native (Expo)", "Node.js", "Base", "Solana", "Firebase"],
    caseStudySlug: "nuclyex",
  },
  {
    id: "handynexus",
    title: "HandyNexus — Nationwide Artisan Marketplace",
    year: "2026",
    period: "2026",
    org: "HandyNexus",
    role: "Full-Stack & Mobile Architect",
    category: "product",
    status: "shipped",
    summary:
      "Four-surface Nigerian artisan network (Expo mobile app, Python FastAPI marketplace backend, staff operations admin, landing) with free diagnosis workflows, atomic supplier basket sourcing, Flutterwave settlement, and tax/recovery accounting.",
    highlight: "Expo mobile + Python FastAPI + atomic basket settlement + staff ops console",
    stack: ["Python", "FastAPI", "TypeScript", "React Native (Expo)", "Next.js", "Flutterwave"],
  },
  {
    id: "sessions-media",
    title: "Sessions Media Tech",
    year: "2026",
    period: "2026",
    org: "Sessions Media Tech",
    role: "Full-Stack & Smart Contract Engineer",
    category: "web3",
    status: "shipped",
    summary:
      "Full media-tech product ecosystem spanning React Native mobile app, TypeScript backend, admin operations panel, marketing site, and Solidity mainnet smart contracts.",
    highlight: "Mobile app + backend + admin + Solidity mainnet smart contracts",
    stack: ["TypeScript", "Solidity", "React Native", "Node.js", "Hardhat"],
  },
  {
    id: "melon-eggroll",
    title: "Melon & Eggroll",
    year: "2026",
    period: "2026",
    org: "Melon-co",
    role: "Full-Stack Engineer",
    category: "product",
    status: "shipped",
    summary:
      "End-to-end frontend and backend product engineering across Melon and Eggroll web platforms.",
    highlight: "Full-stack TypeScript web products built from ground up",
    stack: ["TypeScript", "Next.js", "Node.js"],
  },
  {
    id: "x-mentor",
    title: "X-Mentor — AI Gamified Coding Mentorship",
    year: "2024",
    period: "2023 — 2024",
    org: "Xperienced-Tekie",
    role: "Full-Stack & AI Contributor",
    category: "education",
    status: "open-source",
    summary:
      "Open-source AI-powered gamified coding mentorship platform connecting learners to real-world engineering simulations and senior developer review (NestJS backend + TypeScript frontend).",
    highlight: "Open-source AI mentorship platform built for practical developer readiness",
    stack: ["TypeScript", "NestJS", "Next.js", "AI Mentorship"],
  },
  {
    id: "abuja-onchain-ftld",
    title: "Abuja Onchain Builders & FTLD Abuja",
    year: "2026",
    period: "2025 — 2026",
    org: "Abuja Onchain Builders / FTLDAbuja",
    role: "Core Contributor & Mentor",
    category: "education",
    status: "active",
    summary:
      "Built the Abuja Onchain Builder's Registry (Solidity smart contracts, TypeScript backend & frontend apps) and mentored builders through FTLD Abuja Cohort 1 smart contract projects.",
    highlight: "Regional Web3 builder registry + Cohort 1 smart contract mentorship",
    stack: ["Solidity", "TypeScript", "Next.js", "Community Leadership"],
  },
  {
    id: "simulearn",
    title: "SimuLearn Practicum",
    year: "2026",
    period: "2026",
    org: "SimuLearn",
    role: "Lead Architect",
    category: "product",
    status: "shipped",
    summary:
      "Entrepreneurship practicum platform uniting a stateful business simulation engine, API, interactive student app, and marketing site.",
    highlight: "Full simulation engine + cohort web client + Neon Postgres deployment",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Neon", "Vercel"],
    caseStudySlug: "simulearn",
    repoUrl: "https://github.com/TomiwaPhilip/simulearn",
  },
  {
    id: "afrikstable",
    title: "Afrikstable Platform",
    year: "2026",
    period: "2026",
    org: "Afrikstable",
    role: "Fullstack Engineer",
    category: "web3",
    status: "shipped",
    summary:
      "Multi-surface African stablecoin platform comprising the consumer web application, internal operations admin portal, and public marketing site.",
    highlight: "End-to-end consumer app, operations admin dashboard, and landing funnel",
    stack: ["TypeScript", "Next.js", "Stablecoin Rails", "Tailwind CSS"],
    repoUrl: "https://github.com/TomiwaPhilip/afrikstabel-web-app",
  },
  {
    id: "sdg-nigeria",
    title: "SDG Nigeria Mobile, Backend & Forum",
    year: "2026",
    period: "2026",
    org: "SDG Nigeria",
    role: "Lead Full-Stack & Mobile Engineer",
    category: "product",
    status: "shipped",
    summary:
      "Three-part civic platform built for Sustainable Development Goals engagement in Nigeria: cross-platform mobile app, backend API, and community discussion forum.",
    highlight: "Mobile app + API backend + civic discussion forum shipped as unified suite",
    stack: ["TypeScript", "React Native", "Node.js", "Next.js", "PostgreSQL"],
    repoUrl: "https://github.com/TomiwaPhilip/sdg-nigeria-app",
  },
  {
    id: "tellibuzz",
    title: "Tellibuzz E-Learning",
    year: "2026",
    period: "2025 — 2026",
    org: "Tellibuzz",
    role: "Full-Stack Engineer",
    category: "product",
    status: "shipped",
    summary:
      "School-focused digital learning platform and accompanying marketing site designed for structured classroom delivery and student engagement.",
    highlight: "Full school e-learning web platform and public enrollment funnel",
    stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
    repoUrl: "https://github.com/TomiwaPhilip/tellibuzz",
  },
  {
    id: "taskforge",
    title: "TaskForge (Go API + Web Client)",
    year: "2026",
    period: "2026",
    org: "Open Source",
    role: "Creator",
    category: "systems",
    status: "open-source",
    summary:
      "High-performance Go backend service paired with a clean TypeScript web client for structured task orchestration and API benchmarking.",
    highlight: "Polyglot Go + TypeScript architecture with clean REST contract",
    stack: ["Go", "TypeScript", "React", "REST API"],
    repoUrl: "https://github.com/TomiwaPhilip/taskforge-api",
  },
  {
    id: "azure-live-models",
    title: "Azure Live Models Workbench",
    year: "2026",
    period: "2026",
    org: "Internal Tooling",
    role: "AI Engineer",
    category: "ai",
    status: "shipped",
    summary:
      "Interactive model evaluation and live testing harness built against Azure-hosted foundation models for latency, output structure, and prompt regression checks.",
    highlight: "Side-by-side live Azure AI endpoint evaluation harness",
    stack: ["TypeScript", "Azure AI", "Next.js"],
    repoUrl: "https://github.com/TomiwaPhilip/azure-live-models",
  },
  {
    id: "auramax-seo",
    title: "Auramax SEO",
    year: "2026",
    period: "2026",
    org: "Shakes Labs Venture",
    role: "Architect",
    category: "product",
    status: "shipped",
    summary:
      "Search visibility and automated technical SEO platform designed to audit, structure, and compound organic acquisition for modern web products.",
    highlight: "Automated search audit and structured content workflow",
    stack: ["TypeScript", "Next.js", "SEO Architecture"],
    repoUrl: "https://github.com/TomiwaPhilip/auramax-seo",
  },
  {
    id: "commercial-studio-builds",
    title: "Shakes Labs Client Suite (GoSafe NG, Veriwig, Onliner, Monaliza, MAS)",
    year: "2026",
    period: "2025 — 2026",
    org: "Shakes Labs",
    role: "CTO / Lead Engineer",
    category: "product",
    status: "shipped",
    summary:
      "Production web applications and commercial platforms delivered across safety mobility (GoSafe Nigeria), e-commerce (Veriwig, Monaliza Pizza), emergency medical services (Mofe Ambulance), and SaaS.",
    highlight: "Multi-industry production deliveries shipped on tight turnaround schedules",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Node.js"],
    repoUrl: "https://github.com/TomiwaPhilip/gosafeng",
  },

  // ── 2024–2026: Flagship Fintech, AI Fraud & Web3 Settlement ──────────────
  {
    id: "vouchify",
    title: "Vouchify — Multi-Chain Voucher, Membership & TaaS Engine",
    year: "2025",
    period: "2024 — 2026",
    org: "Vouchify",
    role: "Fullstack Software Engineer",
    category: "web3",
    status: "shipped",
    featured: true,
    summary:
      "8-repository platform: 24-module NestJS 11 backend (CyberSource, PawaPay mobile money, Apple/Google Wallet Pass, memberships/auto-renewals), EVM Foundry contracts, Rust Stellar Soroban contracts, TRON migration, 4 Next.js apps, and routed LLM fraud detection.",
    highlight: "8 production repos · EVM + Stellar Soroban + TRON · 100k+ tx/day · 45% fraud loss cut",
    stack: ["TypeScript", "NestJS", "Next.js", "Solidity", "Rust (Soroban)", "TRON", "LLM Ops"],
    caseStudySlug: "vouchify",
  },
  {
    id: "zet-money",
    title: "Zet.money — Chainless Wallet & Payment Gateway",
    year: "2025",
    period: "2025 — 2026",
    org: "Zet.money",
    role: "Fullstack Software Engineer",
    category: "web3",
    status: "shipped",
    featured: true,
    summary:
      "7-repository crypto-native OPay ecosystem: Chainless Crypto Wallet, mobile app, backend APIs, cross-chain swap Solidity contracts, cNGN/USDC faucet, admin portal, and MDX docs for Nigerian retail.",
    highlight: "<6s transaction finality · 40% remittance overhead reduction · 26M+ addressable retail users",
    stack: ["TypeScript", "Solidity", "React Native", "Node.js", "Next.js", "PostgreSQL", "GCP"],
    caseStudySlug: "zet-money",
    repoUrl: "https://github.com/TomiwaPhilip/zet-protocol",
  },
  {
    id: "mileston",
    title: "Mileston Business — Multi-Chain Payment & Wallet Suite",
    year: "2025",
    period: "2024 — 2025",
    org: "Mileston-co",
    role: "Fullstack Software Engineer",
    category: "web3",
    status: "shipped",
    featured: true,
    summary:
      "15+ microservice enterprise payment platform (wallet, checkout, recurring subscriptions, invoicing, developer webhooks), Anchor Rust Solana programs, Solidity auto-charge contracts, and JS/TS SDK serving 1,000+ businesses.",
    highlight: "1,000+ businesses served · shipped v1 in 7 days · Anchor Rust + Solidity + TS SDK",
    stack: ["TypeScript", "Solidity", "Rust (Anchor)", "Node.js", "Foundry", "Docker"],
    caseStudySlug: "mileston",
  },
  {
    id: "fundrepublic",
    title: "FundRepublic Protocol",
    year: "2025",
    period: "2025",
    org: "Web3 Protocol",
    role: "Smart Contract Engineer",
    category: "web3",
    status: "open-source",
    summary:
      "Onchain public-goods funding protocol routing value from everyday DeFi activity — swapping, liquidity provision, trading, and lending — directly into public goods.",
    highlight: "Programmable public-goods funding baked into core DeFi flows",
    stack: ["Solidity", "Foundry", "DeFi", "Smart Contracts"],
    repoUrl: "https://github.com/TomiwaPhilip/fundrepublic",
  },
  {
    id: "white-dao",
    title: "White DAO",
    year: "2025",
    period: "2025",
    org: "Web3 Protocol",
    role: "Full-Stack Web3 Engineer",
    category: "web3",
    status: "open-source",
    summary:
      "Collective capital governance protocol pairing Solidity onchain DAO smart contracts with a dedicated TypeScript member governance interface.",
    highlight: "End-to-end onchain treasury governance contracts + frontend dApp",
    stack: ["Solidity", "TypeScript", "Next.js", "Foundry"],
    repoUrl: "https://github.com/TomiwaPhilip/white-dao",
  },
  {
    id: "tomni-uniswap-hooks",
    title: "Tomni Protocol & Uniswap v4 Hooks",
    year: "2025",
    period: "2025",
    org: "DeFi R&D",
    role: "Protocol Engineer",
    category: "web3",
    status: "open-source",
    summary:
      "Cross-chain DeFi protocol work spanning a Solana Rust implementation, Uniswap v4 custom hooks (dynamic gas-price fees, CSMM hooks, composable hooks), and Sigma deposit/redemption UI.",
    highlight: "Solana Rust + Uniswap v4 dynamic fee hooks + redemption UI",
    stack: ["Solidity", "Rust", "Solana", "Uniswap v4", "TypeScript"],
    repoUrl: "https://github.com/TomiwaPhilip/gas-price-dynamic-fees",
  },
  {
    id: "fluxx-app",
    title: "Fluxx Automated P2P Crypto Trading",
    year: "2025",
    period: "2025",
    org: "Fluxx",
    role: "Full-Stack Engineer",
    category: "web3",
    status: "shipped",
    summary:
      "Three-tier automated P2P cryptocurrency trading suite with trader web app, dedicated backend execution server, and administrative risk dashboard.",
    highlight: "Full automated P2P trading app, execution server, and admin portal",
    stack: ["TypeScript", "Node.js", "Next.js", "PostgreSQL"],
    repoUrl: "https://github.com/TomiwaPhilip/fluxx-app",
  },
  {
    id: "brens-and-invoicing",
    title: "Brens Protocol & Stablecoin Invoicing dApp",
    year: "2025",
    period: "2025",
    org: "Web3 Products",
    role: "Full-Stack Web3 Engineer",
    category: "web3",
    status: "open-source",
    summary:
      "Smart-contract suite and frontend for Brens Protocol alongside a DeFi invoicing application enabling global freelancers to issue and settle invoices in stablecoins.",
    highlight: "Practical stablecoin billing and smart-contract interaction UX",
    stack: ["Solidity", "TypeScript", "DeFi", "Stablecoins"],
    repoUrl: "https://github.com/TomiwaPhilip/invoicing-dapp",
  },

  // ── 2023–2024: AI Tech Leadership & Applied AI Products ──────────────────
  {
    id: "veridaq",
    title: "Veridaq Platform & AI Engineering Org",
    year: "2024",
    period: "2023 — 2024",
    org: "Veridaq",
    role: "Fullstack Software Engineer · Tech Lead",
    category: "ai",
    status: "shipped",
    featured: true,
    summary:
      "Led technical strategy and multi-portal verifiable credential architecture (organizations, individuals, admins, Python credential generator) while scaling the team and shipping 5+ production AI features.",
    highlight: "Scaled team to 8 engineers · 3 products launched · 5+ AI features in production",
    stack: ["Python", "TypeScript", "PyTorch", "Hugging Face", "PostgreSQL", "AWS"],
    caseStudySlug: "veridaq",
  },
  {
    id: "sumffy-akccept-ai",
    title: "Sumffy.ai & Akccept.ai",
    year: "2024",
    period: "2024",
    org: "Independent AI Ventures",
    role: "Founder & AI Engineer",
    category: "ai",
    status: "shipped",
    summary:
      "Consumer AI applications built to test personalization and behavioral matching: Sumffy.ai (personalized AI ideation & brainstorming studio) and Akccept.ai (intelligent accountability partner matching).",
    highlight: "Rapid end-to-end consumer AI product loops from ideation to deployed apps",
    stack: ["TypeScript", "Next.js", "LLMs", "Python"],
    repoUrl: "https://github.com/TomiwaPhilip/sumffy.ai",
  },

  // ── 2022–2023: ML Foundations & Research Engineering ─────────────────────
  {
    id: "ivy-ml",
    title: "Ivy — LLM Orchestration & RAG Evals",
    year: "2023",
    period: "2022 — 2023",
    org: "Ivy",
    role: "Machine Learning Engineer (Intern)",
    category: "ai",
    status: "shipped",
    summary:
      "Built LLM orchestration layers, automated supervised fine-tuning (SFT) and open-source model deployment scripts, and retrieval-augmented evaluation frameworks.",
    highlight: "25% domain query accuracy lift via systematic RAG evaluation harnesses",
    stack: ["Python", "PyTorch", "Hugging Face", "RAG", "LLM Fine-Tuning"],
  },
  {
    id: "ml-foundations-suite",
    title: "Applied Deep Learning & Classical ML Suite",
    year: "2023",
    period: "2023",
    org: "Research & Open Source",
    role: "ML Engineer",
    category: "ai",
    status: "open-source",
    summary:
      "Hands-on ML implementations spanning CNN food image classification, GPT-style chatbots, document summarization, Twitter NLP sentiment analysis, Bitcoin time-series forecasting, and clinical/industrial tabular modeling.",
    highlight: "End-to-end mastery across CV, NLP, time-series, and tabular ML fundamentals",
    stack: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "CNN", "NLP"],
    repoUrl: "https://github.com/TomiwaPhilip/Food-vision-model",
  },

  // ── 2017–2022: Mentorship, Agency & Full-Stack Foundations ───────────────
  {
    id: "tomiverse",
    title: "Tomiverse Technologies & Developer Academy",
    year: "2022",
    period: "2019 — 2022",
    org: "Tomiverse Technologies",
    role: "Full-Stack Developer · Educator",
    category: "education",
    status: "shipped",
    summary:
      "Built and delivered 15+ production web applications for clients while designing curricula and mentoring hundreds of aspiring Nigerian software engineers into industry roles.",
    highlight: "15+ client apps shipped · 400+ developers mentored · 70% junior role placement",
    stack: ["JavaScript", "TypeScript", "React", "Node.js", "Python", "Mentorship"],
  },
  {
    id: "elite-computer-tech",
    title: "Elite Computer Technologies — Frontend Modernization",
    year: "2019",
    period: "2017 — 2019",
    org: "Elite Computer Technologies",
    role: "Frontend Developer",
    category: "education",
    status: "archived",
    summary:
      "Agency frontend engineering turning legacy web codebases into clean, modular component architectures and shipping responsive client websites at high velocity.",
    highlight: "Where the engineering craft began (April 2017) — modularized legacy codebases across agency clients",
    stack: ["HTML", "CSS", "JavaScript", "React"],
  },
];

// ── AI Reputation & Engineering Proof Data (used on Home & /ai) ────────────

export interface AIProofPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  proof: string;
  metric: string;
  metricLabel: string;
  systems: string[];
  href: string;
}

export const aiProofPillars: AIProofPillar[] = [
  {
    id: "model-internals",
    index: "01",
    title: "From-Scratch Transformers & Post-Training",
    subtitle: "Beyond API wrappers — every weight, mask, and loss term understood",
    proof:
      "Built Bard from scratch in pure PyTorch: custom 4,096 byte-level BPE tokenizer, RMSNorm, RoPE, Causal GQA, SwiGLU, pure-PyTorch multi-adapter LoRA, and online GRPO reinforcement learning with Schulman KL regularization.",
    metric: "1,600 tok/s",
    metricLabel: "deterministic local generation",
    systems: ["Bard", "PyTorch", "LoRA", "GRPO RL"],
    href: "/work/bard",
  },
  {
    id: "agent-infra",
    index: "02",
    title: "Agent-Native Databases & Memory Infrastructure",
    subtitle: "Solving the storage, retrieval, and contradiction gaps that break agents",
    proof:
      "Architected FireDB in Rust from zero external DB engines (CRC32 WAL, HNSW vector search, BM25+RRF, bi-temporal knowledge graphs, graph-aware semantic cache) and shipped local-agent-context, an open-source SQLite MCP memory server.",
    metric: "0% leakage",
    metricLabel: "strict multi-tenant graph isolation",
    systems: ["FireDB", "local-agent-context", "Rust", "MCP"],
    href: "/work/firedb",
  },
  {
    id: "rl-decision",
    index: "03",
    title: "Reinforcement Learning & Operations Research",
    subtitle: "Sequential decision optimization where greedy supervised models fail",
    proof:
      "Engineered Hybrid Spatial-Temporal Value RL + Exact Hungarian OR for last-mile fleet dispatch (+34% shift profit at 1.88 ms) and RecSys RL (LinUCB, Neural TS, Session-GRU PPO, Offline Twin-Q CQL) beating click-supervised baselines by 2.4x–38x.",
    metric: "+34%",
    metricLabel: "fleet shift profit over greedy dispatch",
    systems: ["RL-Last-Mile", "RL-RecSys", "PPO", "Offline CQL"],
    href: "/work/rl-last-mile",
  },
  {
    id: "production-evals",
    index: "04",
    title: "Production LLM Systems & CI-Gated Eval Harnesses",
    subtitle: "Cost-per-outcome discipline, deterministic context assembly, zero guesswork",
    proof:
      "Shipped routed multi-agent LLM anomaly detection at Vouchify across 100k+ daily transactions ($180/day inference catching ~$22k/day missed fraud, cutting fraud losses 45%), plus 4-dimension RAG eval harnesses (retrieval, faithfulness, coverage, freshness).",
    metric: "122x ROI",
    metricLabel: "$22k/day fraud caught on $180/day LLM spend",
    systems: ["Vouchify", "Ivy", "Veridaq", "Eval Harnesses"],
    href: "/writing/llm-anomaly-detection",
  },
];

export interface BenchmarkRow {
  system: string;
  task: string;
  baseline: string;
  approach: string;
  result: string;
  latency: string;
  href: string;
}

export const aiBenchmarks: BenchmarkRow[] = [
  {
    system: "RL-Last-Mile",
    task: "Last-mile fleet dispatch (80 shifts, 6 couriers)",
    baseline: "Greedy Nearest ($345.46 / shift, 63.2% SLA)",
    approach: "Hybrid Value RL V(x,y,t) + Exact Hungarian OR",
    result: "$462.93 / shift (+34%) · 93.4% SLA",
    latency: "1.88 ms",
    href: "/work/rl-last-mile",
  },
  {
    system: "RL-RecSys (Feed)",
    task: "Content feed ranking (200 held-out sessions)",
    baseline: "Supervised CTR (8.34 return, 36.3% traps)",
    approach: "Session-GRU PPO / LinUCB / Offline Twin-Q CQL",
    result: "19.69 return (2.4x) · 0.0%–0.3% traps",
    latency: "0.33 ms",
    href: "/work/rl-recsys",
  },
  {
    system: "RL-RecSys (E-com)",
    task: "Marketplace reranking (200 held-out sessions)",
    baseline: "Supervised CTR ($5.54 profit, 43.6% traps)",
    approach: "Contextual Bandit & Offline RL Reranker",
    result: "$14.91 profit (2.7x) · 0.2% traps",
    latency: "0.22 ms",
    href: "/work/rl-recsys",
  },
  {
    system: "Vouchify Fraud Stack",
    task: "Real-time transaction monitoring (100k+ tx/day)",
    baseline: "Classical GBDT on ~150 features",
    approach: "Haiku Router (5% gate) → Specialist Agents → Adjudicator",
    result: "45% fraud loss drop · ~$22k/day caught on $180/day spend",
    latency: "Real-time routed",
    href: "/writing/llm-anomaly-detection",
  },
  {
    system: "Bard Transformer",
    task: "Local poetry & drama generation (Intel x86_64)",
    baseline: "AMD Metal MPS (50.68s / 60 tok, NaN drift)",
    approach: "Custom 4,096 BPE + RoPE/GQA/SwiGLU + pinned CPU",
    result: "20x faster (2.45s / 60 tok) · 0% NaN corruption",
    latency: "1,600 tok/s",
    href: "/work/bard",
  },
];
