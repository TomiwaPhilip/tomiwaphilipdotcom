/**
 * Single source of truth for case studies, experience, skills, writing.
 * Keep this typed so OG image generation + JSON-LD stay in sync.
 */

export interface Mission {
  slug: string;
  company: string;
  role: string;
  period: string;
  status: "active" | "shipped" | "archived";
  axis: "ai" | "web3" | "both";
  oneLiner: string;
  metrics: { label: string; value: string; suffix?: string }[];
  problem: string;
  approach: string;
  impact: string;
  architecture?: string[];
  stack: string[];
  link?: string;
  repoUrl?: string;
  featuredOnHome?: boolean;
}

export const missions: Mission[] = [
  {
    slug: "shakes-labs",
    company: "Shakes Labs",
    role: "CTO",
    period: "2026 — Present",
    status: "active",
    axis: "both",
    oneLiner:
      "Long-term technology partnership studio shipping AI, Web3, mobile, and web for ventures that compound.",
    metrics: [
      { label: "products delivered", value: "20", suffix: "+" },
      { label: "discipline", value: "AI · WEB3", suffix: "" },
      { label: "engagement model", value: "long-term", suffix: "" },
    ],
    problem:
      "Ambitious teams need engineering partners who can ship across AI, Web3, mobile, and core product without juggling four vendors. Most studios optimize for billable hours, not compounding outcomes.",
    approach:
      "Founded Shakes Labs as a long-horizon partnership studio: ride-along CTO services, product + infra co-design, and a shared bench across AI, Web3, mobile, and web. Each engagement starts from a thesis, not a backlog — we earn the right to stay by making the next sprint cheaper than the last.",
    impact:
      "20+ production products delivered. Several clients now run their entire technical roadmap through Shakes Labs. The studio is the umbrella for everything I'm building — ventures, advisory, and the lab.",
    stack: ["TypeScript", "Python", "Rust", "Solidity", "Next.js", "React Native", "PostgreSQL", "AWS"],
    link: "https://www.shakeslabs.com",
  },
  {
    slug: "vouchify",
    company: "Vouchify",
    role: "Fullstack Software Engineer",
    period: "2024 — 2026",
    status: "shipped",
    axis: "both",
    featuredOnHome: true,
    oneLiner:
      "Multi-chain voucher, membership, and Trust-as-a-Service settlement platform spanning EVM, Stellar Soroban, TRON, fiat rails, and real-time LLM fraud detection.",
    metrics: [
      { label: "production repos", value: "8", suffix: "" },
      { label: "chains & rails", value: "5", suffix: "+" },
      { label: "fraud loss reduction", value: "45", suffix: "%" },
    ],
    problem:
      "Digital vouchers, merchant memberships, and cross-border crypto-to-fiat settlements break down when merchants need deterministic custody, instant redemption, recurring renewals, local mobile money, and real-time fraud protection across multiple blockchains and payment rails.",
    approach:
      "Engineered the complete 8-repository platform: a 24-module NestJS 11 backend (`vouchers`, `memberships` with auto-renewal, `cybersource` card acquiring, `pawapay` African mobile money, Apple/Google `wallet-pass`, `soroban`, `crypto`, `merchant-billing`, `delegators`, `encryption`), Foundry EVM contracts (`VouchifyEscrow`, `VouchifyVoucher`, `VouchifyMembership`, deterministic per-payment `VouchifyPaymentWallet` clones, `VouchifyMerchantRegistry`), a Rust Stellar Soroban workspace (`voucher-manager`, `membership-manager`, `payment-registry`), a TronBox TRON migration auditing `tx.origin` and clone behavior, four Next.js web applications (User App, Merchant Dashboard, Admin Dashboard, Landing), and a routed multi-agent LLM anomaly detection layer.",
    impact:
      "Unified voucher gifting, merchant memberships, card/mobile-money checkout, and multi-chain crypto settlement into one reliable platform — cutting fraud-related losses by 45% with 99.99% uptime across 100,000+ daily transactions.",
    architecture: [
      "NestJS 11 core API with 24 domain modules: vouchers, memberships & auto-renewals, CyberSource, PawaPay mobile money, Apple/Google Wallet Pass, encryption, and merchant billing",
      "EVM Solidity + Foundry suite: VouchifyEscrow, VouchifyVoucher, VouchifyMembership, VouchifyMerchantRegistry, and deterministic per-payment VouchifyPaymentWallet clones",
      "Rust Stellar Soroban workspace (soroban-sdk v25) + TRON TronBox migration preserving backend parity for sharing, renewals, and payment intake",
      "Four dedicated web surfaces: Consumer User App, Merchant Operations Dashboard, Executive Admin Dashboard, and Marketing Site",
      "Routed LLM anomaly detection stack (fast router gate → specialist fraud agents → adjudicator) monitoring high-volume settlement traffic",
    ],
    stack: ["TypeScript", "NestJS", "Next.js", "Solidity", "Foundry", "Rust (Soroban)", "TRON", "MongoDB", "CyberSource", "PawaPay", "LLM Ops"],
  },
  {
    slug: "zet-money",
    company: "Zet.money",
    role: "Fullstack Software Engineer",
    period: "2025 — 2026",
    status: "shipped",
    axis: "web3",
    oneLiner:
      "Crypto-native OPay — a chainless crypto wallet and stablecoin-rails payment gateway for the Nigerian retail market.",
    metrics: [
      { label: "transaction finality", value: "<6", suffix: "s" },
      { label: "remittance overhead cut", value: "40", suffix: "%" },
      { label: "addressable users", value: "26M", suffix: "+" },
    ],
    problem:
      "Nigerian retail crypto users want everyday utility — bill payments, virtual cards, P2P, and chainless UX — not seed phrases or fragmented bridges disconnected from local banking.",
    approach:
      "Engineered the end-to-end Zet ecosystem across 7 repositories: the Chainless Crypto Wallet (`zet-wallet`), mobile app (`zet-mobile-app`), backend APIs (`zet-backend`, `zet-wallet-backend`), Solidity cross-chain swap & wallet protocol (`cross-chain-swap`, `zet-protocol`), cNGN/USDC/ETH faucet, executive admin dashboard, and developer MDX docs.",
    impact:
      "Sub-6-second finality and a 40% reduction in cross-border remittance overhead, positioned for 26M+ retail users across Nigeria.",
    architecture: [
      "Chainless Crypto Wallet + React Native mobile app abstracting gas and multi-chain complexity",
      "Solidity cross-chain swap and wallet protocol contracts with cNGN, USDC, and ETH settlement rails",
      "Dedicated backend APIs, operations admin dashboard, and MDX developer documentation portal",
    ],
    stack: ["TypeScript", "Solidity", "React Native", "Node.js", "Next.js", "PostgreSQL", "GCP"],
  },
  {
    slug: "mileston",
    company: "Mileston",
    role: "Fullstack Software Engineer",
    period: "2024 — 2025",
    status: "shipped",
    axis: "web3",
    oneLiner:
      "Enterprise multi-chain payment and wallet microservice suite — plus the Auramax multi-agent AI brain — serving 1,000+ businesses.",
    metrics: [
      { label: "businesses served", value: "1,000", suffix: "+" },
      { label: "time to v1", value: "7", suffix: " days" },
      { label: "microservices & SDKs", value: "15", suffix: "+" },
    ],
    problem:
      "Businesses adopting crypto payments need programmable wallets, hosted checkouts, recurring subscriptions, invoicing, webhooks, and affiliate payouts without building blockchain custody from scratch.",
    approach:
      "Built the initial enterprise wallet platform in 7 days and expanded it into a modular microservices ecosystem: dedicated services for wallets, payments, hosted checkout, recurring subscriptions, invoicing, verification, developers/webhooks, and email; Anchor Rust Solana programs and Solidity auto-charging subscription contracts; plus the `mileston-payments` TypeScript SDK and executive/affiliate dashboards.",
    impact:
      "1,000+ businesses running on Mileston Business rails across Base, Avalanche, Ethereum, and Solana — with a clean developer SDK and status-monitored microservice footprint.",
    architecture: [
      "Microservices suite: mb-wallet-service, mb-payment-service, mb-checkout-service, mb-recurring-service, mb-invoice-service, mb-developers-service, mb-user-service",
      "Onchain smart contracts in both Anchor Rust (Solana accounts & transactions) and Solidity (recurring subscription auto-charging)",
      "Published JS/TS developer SDK (`mileston-payments`), hosted checkout UI, business dashboard, affiliate portal, and executive admin",
    ],
    stack: ["TypeScript", "Solidity", "Rust (Anchor)", "Node.js", "Next.js", "Foundry", "Docker"],
  },
  {
    slug: "veridaq",
    company: "Veridaq",
    role: "Fullstack Software Engineer · Tech Lead",
    period: "2023 — 2024",
    status: "shipped",
    axis: "ai",
    oneLiner:
      "Led product engineering — shipping AI/ML features and building the engineering culture from scratch.",
    metrics: [
      { label: "products launched", value: "3", suffix: "" },
      { label: "team scaled to", value: "8", suffix: " engineers" },
      { label: "AI features in prod", value: "5", suffix: "+" },
    ],
    problem:
      "Build an engineering org that can move fast on AI/ML while keeping production reliable and the codebase humane.",
    approach:
      "Drove the technical strategy, hired and grew a high-performing team, and shipped multiple AI-powered products. Oversaw design, implementation, and deployment of scalable services.",
    impact:
      "Engineering culture and product velocity that outlived my tenure. Foundational AI features still in production.",
    stack: ["Python", "TypeScript", "PyTorch", "Hugging Face", "PostgreSQL", "AWS"],
  },
  {
    slug: "firedb",
    company: "FireDB",
    role: "Creator · Systems & AI Architect",
    period: "2026",
    status: "active",
    axis: "ai",
    featuredOnHome: true,
    oneLiner:
      "An agent-native embedded database written from scratch in Rust — unifying vector search, BM25, bi-temporal knowledge graphs, and semantic caching.",
    metrics: [
      { label: "external DB engines needed", value: "0", suffix: "" },
      { label: "cross-tenant leakage", value: "0", suffix: "%" },
      { label: "unified subsystems", value: "7", suffix: "" },
    ],
    problem:
      "Personal AI agents break flat vector databases: they lose user relationships across documents and sessions, hallucinate on contradicted facts, miss exact error codes, serve stale cached answers after document updates, and ignore strict LLM token budgets.",
    approach:
      "Engineered FireDB top-to-bottom in Rust with zero black-box vector or graph libraries: an append-only CRC32 binary Write-Ahead Log, HNSW vector indexing, BM25 lexical search fused with Reciprocal Rank Fusion, multi-tenant bi-temporal knowledge graphs, cognitive recall with token-budget packing, and graph-aware semantic cache invalidation — paired with FireAgent (Web App, REST API, and CLI).",
    impact:
      "Demonstrates what agent memory looks like when treated as a database-internals problem rather than prompt glue. Strict per-user isolation, contradiction-aware recall, and instant cache invalidation on document mutation.",
    architecture: [
      "Append-only CRC32 Binary Write-Ahead Log (WAL) for crash-safe persistence",
      "From-scratch HNSW Vector Index + BM25 Lexical Index fused via Reciprocal Rank Fusion (RRF)",
      "Multi-tenant Bi-Temporal Knowledge Graph tracking both event time and ingestion time",
      "Graph-Aware Semantic Cache that auto-invalidates entries when linked user documents mutate",
      "Token-budget Cognitive Recall packing non-redundant context directly for LLM windows",
    ],
    stack: ["Rust", "HNSW", "BM25 + RRF", "Knowledge Graphs", "WAL", "REST API", "TypeScript"],
    repoUrl: "https://github.com/TomiwaPhilip/firedb",
  },
  {
    slug: "rl-last-mile",
    company: "RL-Last-Mile",
    role: "Creator · ML & Operations Research Engineer",
    period: "2026",
    status: "shipped",
    axis: "ai",
    featuredOnHome: true,
    oneLiner:
      "Hybrid Spatial-Temporal Value RL + Exact Hungarian Operations Research dispatch engine beating greedy routing by +34% shift profit at 1.88 ms latency.",
    metrics: [
      { label: "shift profit vs greedy", value: "+34", suffix: "%" },
      { label: "on-time SLA", value: "93.4", suffix: "%" },
      { label: "dispatch latency", value: "1.88", suffix: " ms" },
    ],
    problem:
      "Pure Operations Research (Hungarian bipartite matching) hits high SLA but never proactively repositions idle couriers before demand waves shift, letting orders expire. Pure PPO RL discovers repositioning but struggles with simultaneous global driver-order assignment.",
    approach:
      "Built a 2D city last-mile simulator and progressed step-by-step from heuristics to Exact Hungarian OR, Multi-Driver PPO, and finally a Hybrid Spatial-Temporal Value Function V(x,y,t) paired with global Hungarian bipartite matching — exposed through a sub-2 ms FastAPI dispatch microservice.",
    impact:
      "Across 80 held-out city shifts, Hybrid RL + OR delivered $462.93 average shift profit (+$117.47 over greedy nearest, +$102.42 over pure Hungarian OR, and +$49.32 over pure PPO), slashing deadhead pickup distance to 3.08 km at 93.4% SLA.",
    architecture: [
      "Stochastic 2D Manhattan-distance city simulator with moving morning, lunch, and evening demand waves",
      "Exact Hungarian Bipartite Matching solver for optimal global driver-to-order assignment",
      "Multi-Driver Proximal Policy Optimization (PPO) learning proactive idle-driver repositioning",
      "Hybrid Spatial-Temporal Value Function V_phi(x, y, t) integrated directly into the Hungarian edge weights",
      "Production FastAPI dispatch microservice sustaining 1.88 ms inference latency",
    ],
    stack: ["Python", "PyTorch", "NumPy", "PPO", "Operations Research", "FastAPI"],
    repoUrl: "https://github.com/TomiwaPhilip/rl-last-mile",
  },
  {
    slug: "rl-recsys",
    company: "RL-RecSys",
    role: "Creator · ML Engineer",
    period: "2026",
    status: "shipped",
    axis: "ai",
    oneLiner:
      "Full-stack Reinforcement Learning recommendation engine (LinUCB, Neural Thompson Sampling, Session-GRU PPO, Offline Twin-Q CQL) generating 2.4x–38x more long-term value than click-supervised baselines.",
    metrics: [
      { label: "feed session return", value: "19.7", suffix: "" },
      { label: "clickbait trap rate", value: "0.0", suffix: "%" },
      { label: "serving latency", value: "0.33", suffix: " ms" },
    ],
    problem:
      "Click-optimized supervised recommenders and popularity heuristics achieve high CTR by feeding users clickbait and low-margin traps — causing session fatigue, rapid churn, and collapsing real business profit.",
    approach:
      "Engineered a complete RecSim suite for both Content Feeds and E-commerce Marketplaces, implementing Contextual Bandits (LinUCB, Neural Thompson Sampling), Online Session RL (GRU + PPO), Offline RL (Twin-Q Conservative Q-Learning trained solely on static logs), Doubly Robust Off-Policy Evaluation (OPE), and a Two-Stage FastAPI Reranker over messy SQLite ETL.",
    impact:
      "Proved quantitatively across 200 held-out sessions per domain that RL beats supervised CTR by 2.4x on feed session return (19.7 vs 8.34) and 2.7x on e-commerce profit ($14.91 vs $5.54) while cutting clickbait trap exposure from 36.3% down to 0.0%–0.3%.",
    architecture: [
      "Dual commercial RecSim environments modeling fatigue, novelty, clickbait traps, margin, and cold-start SKUs",
      "Contextual Bandits: LinUCB (0.22–0.33 ms serving) and Neural Thompson Sampling",
      "Session-aware Online RL (GRU state encoder + PPO) and Offline Twin-Q CQL from static logs",
      "Doubly Robust Off-Policy Evaluation (OPE) for safe offline policy verification",
      "Two-stage FastAPI Reranker with messy SQLite event-log ETL pipeline",
    ],
    stack: ["Python", "PyTorch", "NumPy", "PPO", "Offline CQL", "LinUCB", "FastAPI", "SQLite"],
    repoUrl: "https://github.com/TomiwaPhilip/rl-recsys",
  },
  {
    slug: "bard",
    company: "Bard",
    role: "Creator · Deep Learning Engineer & Writer",
    period: "2026",
    status: "shipped",
    axis: "ai",
    featuredOnHome: true,
    oneLiner:
      "A local poetry and short drama Transformer built from scratch in PyTorch — custom BPE, RMSNorm, RoPE, GQA, SwiGLU, Multi-Adapter LoRA, Literary Judge, and GRPO RL alignment.",
    metrics: [
      { label: "custom BPE vocab", value: "4,096", suffix: "" },
      { label: "CPU throughput", value: "1,600", suffix: " tok/s" },
      { label: "training phases", value: "3", suffix: "" },
    ],
    problem:
      "Most engineers treat LLMs as black-box API endpoints. I wanted to understand every matrix multiplication from corpus curation and tokenization through RL alignment — applied to a craft I genuinely love: poetry and dramatic verse.",
    approach:
      "Built Bard from the ground up in pure PyTorch with zero trainer wrappers: custom 4,096-token byte-level BPE preserving poetic line breaks, Llama/Qwen-style Transformer blocks (RMSNorm, RoPE, Causal GQA, SwiGLU), CMUdict poetic reranking for rhyme and meter, pure-PyTorch Multi-Adapter LoRA (`poet` & `playwright` specialists), and Phase-3 Literary Judge + online GRPO RL with Schulman's KL penalty.",
    impact:
      "Bridges deep model-internals mastery with literary craft. Empirically benchmarked Intel CPU vs AMD Metal MPS stability, achieving ~1,300–1,600 tok/s deterministic generation with zero NaN gradient corruption.",
    architecture: [
      "Structural control tokens (<|type:poem|>, <|form:sonnet|>, <|rhyme:rhymed|>, <|type:drama|>)",
      "Custom 4,096-token Byte-Level BPE tokenizer saving ~17M embedding params over GPT-2 vocab",
      "From-scratch Llama/Qwen-class Transformer: RMSNorm, real-valued RoPE, Causal GQA, SwiGLU, tied weights",
      "Pure-PyTorch Multi-Adapter LoRA with prompt-masked ChatML SFT for specialist poet & playwright modes",
      "Composite Literary Judge + online GRPO Reinforcement Learning with Schulman KL regularization",
    ],
    stack: ["Python", "PyTorch", "Transformers", "LoRA", "GRPO RL", "BPE Tokenizer", "CMUdict"],
    repoUrl: "https://github.com/TomiwaPhilip/bard",
  },
  {
    slug: "local-agent-context",
    company: "local-agent-context",
    role: "Creator · AI Tooling Engineer",
    period: "2026",
    status: "active",
    axis: "ai",
    oneLiner:
      "Open-source Model Context Protocol (MCP) server giving AI coding agents persistent, searchable SQLite memory across VS Code, Cursor, and Claude sessions.",
    metrics: [
      { label: "external cloud deps", value: "0", suffix: "" },
      { label: "MCP tools shipped", value: "13", suffix: "+" },
      { label: "setup commands", value: "1", suffix: "" },
    ],
    problem:
      "Every new AI coding session starts with amnesia — forgetting architectural decisions, project conventions, recurring gotchas, and half-finished tasks.",
    approach:
      "Built a lightweight, zero-cloud stdio MCP server backed by local SQLite, exposing session lifecycle tools (`start_session`, `end_session`), structured decision logs (`log_decision`), lessons learned (`add_lesson`), and scoped workspace/global recall across VS Code Copilot, Cursor, and Claude.",
    impact:
      "Eliminates repetitive prompt re-briefing across multi-week builds and powers daily agentic workflows across Shakes Labs repositories.",
    architecture: [
      "Standard MCP stdio transport compatible with VS Code Copilot, Cursor, and Claude Desktop",
      "Local SQLite storage with typed memory schemas (project, convention, decision, lesson, research, task)",
      "Workspace-scoped and global cross-project memory isolation with importance weighting",
    ],
    stack: ["TypeScript", "Model Context Protocol (MCP)", "SQLite", "Node.js"],
    repoUrl: "https://github.com/TomiwaPhilip/local-agent-context",
  },
  {
    slug: "simulearn",
    company: "SimuLearn",
    role: "Lead Architect · Full-Stack Engineer",
    period: "2026",
    status: "shipped",
    axis: "both",
    oneLiner:
      "Interactive entrepreneurship practicum pairing a stateful business simulation engine, API, web application, and marketing platform.",
    metrics: [
      { label: "core surfaces", value: "4", suffix: "" },
      { label: "architecture", value: "monorepo", suffix: "" },
      { label: "deployment", value: "multi-app", suffix: "" },
    ],
    problem:
      "Business and entrepreneurship education relies on static case PDFs rather than letting students experience compounding decisions, cash-flow pressure, and market feedback loops.",
    approach:
      "Architected a decoupled simulation engine, REST API, interactive practicum web client backed by Neon Postgres, and a dedicated static landing experience inside a unified repository with strict typechecking and automated checks.",
    impact:
      "Turns abstract startup decision-making into repeatable, measurable cohort simulations ready for classroom and accelerator deployment.",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Neon", "Vercel"],
    repoUrl: "https://github.com/TomiwaPhilip/simulearn",
  },
  {
    slug: "counselai",
    company: "CounselAI (Groundforth)",
    role: "AI Systems & Full-Stack Architect",
    period: "2026",
    status: "active",
    axis: "ai",
    featuredOnHome: true,
    oneLiner:
      "Enterprise AI project execution workspace turning Google Workspace, Outlook threads, and org knowledge into grounded plans, live collaborative docs, and branded decks.",
    metrics: [
      { label: "target org scale", value: "500", suffix: " seats" },
      { label: "export formats", value: "3", suffix: " (DOCX/PPTX/PDF)" },
      { label: "cloud stack", value: "Azure", suffix: "" },
    ],
    problem:
      "20–500 person organizations waste hours gathering context scattered across Google Drive, Gmail, and Outlook only to spend more time fixing generic, ungrounded AI drafts without citations or brand fidelity.",
    approach:
      "Architected a multi-process monorepo combining a Next.js + TanStack Query workspace, real-time collaborative Tiptap/ProseMirror editing over Yjs + Hocuspocus, a FastAPI + SQLAlchemy + Alembic API and Python worker tier, Azure PostgreSQL with `pgvector` retrieval (`text-embedding-3-small`), provider-neutral model gateway over Microsoft Foundry / OpenAI / Azure OpenAI, structured slide JSON to PptxGenJS deck generation, and Azure Bicep infrastructure (Service Bus, Key Vault, Container Apps).",
    impact:
      "Delivers source-cited execution plans, simultaneous collaborative document editing with comments and history, and native Drive/DOCX/PPTX/PDF exports under strict tenant isolation.",
    architecture: [
      "Next.js + Tailwind + TanStack Query web workspace paired with real-time Tiptap/ProseMirror + Yjs + Hocuspocus collaboration service",
      "FastAPI + Pydantic + SQLAlchemy + Alembic backend API with async Python ingestion/generation workers on Azure Service Bus",
      "Shared retrieval index on Azure Database for PostgreSQL + pgvector with Azure OpenAI text-embedding-3-small and strict org isolation",
      "Provider-neutral AI model gateway supporting Microsoft Foundry and customer-managed OpenAI/Azure OpenAI credentials",
      "Structured presentation JSON renderer exporting branded PPTX (PptxGenJS), DOCX, PDF, and Google Drive uploads; Bicep IaC",
    ],
    stack: ["Python", "FastAPI", "TypeScript", "Next.js", "Yjs / Hocuspocus", "pgvector", "Microsoft Foundry", "Azure Bicep"],
  },
  {
    slug: "auramax-brain",
    company: "Auramax Brain",
    role: "AI Systems Architect (Mileston-co)",
    period: "2026",
    status: "active",
    axis: "ai",
    oneLiner:
      "Proactive multi-agent Second Brain service orchestrating Strategist, Analyst, Content Engine, and GTM agents via LangGraph over shared organizational memory.",
    metrics: [
      { label: "specialist agents", value: "4", suffix: "" },
      { label: "transport", value: "WS / SSE", suffix: "" },
      { label: "orchestration", value: "LangGraph", suffix: "" },
    ],
    problem:
      "Founders and operators juggle Notion docs, chat threads, and external market signals across disconnected tools — forcing them to re-prompt generic chatbots instead of working with a proactive team of context-aware specialists.",
    approach:
      "Designed a decoupled Python 3.12 + FastAPI + LangGraph agent brain unifying connectors (Notion, docs, communications, external intelligence) into a shared memory layer, streaming real-time proactive insights over WebSockets and SSE into the signed-in Auramax Next.js dashboard.",
    impact:
      "Turns passive documentation into an active multi-agent intelligence surface that continuously synthesizes strategy, analytics, content, and GTM moves.",
    architecture: [
      "Python 3.12 + FastAPI + Uvicorn async runtime streaming live agent reasoning over WebSockets and Server-Sent Events",
      "LangGraph multi-agent graph coordinating Strategist, Analyst, Content Engine, and GTM & Growth agents",
      "Unified connector & memory layer synchronizing Notion, documents, and external intelligence with the Auramax App dashboard",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "WebSockets", "SSE", "TypeScript", "Next.js"],
  },
  {
    slug: "veritalent",
    company: "VeriTalent",
    role: "Principal Full-Stack & AI Engineer",
    period: "2026",
    status: "shipped",
    axis: "ai",
    oneLiner:
      "Evidence-verified work log and anti-fraud Talent Intelligence platform with zero-account WhatsApp/email confirmation loops and strictly grounded AI reporting.",
    metrics: [
      { label: "trust tiers", value: "3", suffix: "" },
      { label: "AI providers", value: "3", suffix: "+" },
      { label: "unverified claims", value: "0", suffix: "%" },
    ],
    problem:
      "Resumes are self-reported fiction. Graduates, professionals, and hiring organizations in emerging markets lack a low-friction, fraud-resistant way to verify real work without forcing busy managers to create accounts.",
    approach:
      "Architected VeriTalent v1.0 end-to-end: a universal 5-type Work Log with mobile photo compression, zero-account WhatsApp/email verifier links (Confirm / Confirm with Correction / Cannot Confirm), a 3-tier Graded Trust engine, device and velocity anti-fraud flagging, shareable QR profiles, and a provider-agnostic AI Talent Intelligence Report (Anthropic, OpenAI, Gemini) with hard factual guardrails that automatically discard any paragraph citing figures not present in verified evidence.",
    impact:
      "Gives students, freelancers, and employers a verifiable proof-of-work credential layer where AI summarizes only confirmed facts — never hallucinated inflation.",
    architecture: [
      "Universal Work Log (Role, Project, Achievement, Learning, Volunteering) with client-side evidence compression",
      "Zero-account verifier confirmation loop over WhatsApp and email with correction reconciliation",
      "3-tier Graded Trust + anti-fraud detection (self-verification blocks, device clustering, instant-answer flags, admin review)",
      "Multi-provider AI Talent Intelligence Report (Anthropic / OpenAI / Gemini) with deterministic fact-verification rejection guardrails",
    ],
    stack: ["TypeScript", "Python", "Next.js", "PostgreSQL", "Anthropic / OpenAI / Gemini"],
  },
  {
    slug: "nigeria-health-watch",
    company: "Nigeria Health Watch",
    role: "Full-Stack & AI Platform Engineer",
    period: "2025 — 2026",
    status: "shipped",
    axis: "ai",
    oneLiner:
      "Public health AI and national data infrastructure — SoJo AI for Solutions Journalism Insights, Nigeria Health Intelligence, Health Lens Naija, and Future of Health Conference.",
    metrics: [
      { label: "platforms shipped", value: "10", suffix: "+" },
      { label: "core AI product", value: "SoJo AI", suffix: "" },
      { label: "national portal", value: "NHI", suffix: "" },
    ],
    problem:
      "Public health communicators, journalists, and policymakers in Nigeria needed modern AI insight tools, accessible geographic health intelligence, and reliable conference/community infrastructure at national scale.",
    approach:
      "Contributed across the Nigeria Health Watch digital ecosystem: built SoJo AI (Solutions Journalism Insights backend, frontend, and admin dashboards), contributed to Nigeria Health Intelligence (`nigeriahealthintelligence.org` — Django 6 clean-architecture API + Lit 3 TypeScript SPA + OpenAPI codegen), Health Lens Naija, the Future of Health Conference platform & hackathon experience, internal event management (`nhwevents`), and fellowship/summit portals (SPCF, HIDIM, SoJo Africa Summit).",
    impact:
      "Modernized health journalism workflows with AI insights and delivered durable public-interest web infrastructure serving national conferences, health researchers, and media partners.",
    architecture: [
      "SoJo AI Platform: NestJS backend, Next.js frontend, and executive admin dashboards for Solutions Journalism insights",
      "Nigeria Health Intelligence: Django 6 clean-architecture REST API with DI, Lit 3 TypeScript SPA, OpenAPI generated types, Dokku deployment",
      "Future of Health Conference (FHC) web platform, hackathon portal, CMS, and internal event management system",
    ],
    stack: ["TypeScript", "Python", "Django", "NestJS", "Next.js", "Lit 3", "OpenAPI"],
    link: "https://nigeriahealthintelligence.org/",
  },
  {
    slug: "nuclyex",
    company: "Nuclyex",
    role: "Full-Stack & Mobile Web3 Engineer",
    period: "2026",
    status: "shipped",
    axis: "web3",
    oneLiner:
      "Open-source digital dollar (USDC) mobile wallet and DeFi earn platform serving 6 African markets with mobile-money on/off-ramps.",
    metrics: [
      { label: "African markets", value: "6", suffix: "" },
      { label: "mobile money rails", value: "5", suffix: "+" },
      { label: "chains supported", value: "3", suffix: "+" },
    ],
    problem:
      "People in volatile African economies need a fast, low-cost way to hold, send, and earn on US Digital Dollars (USDC) connected directly to local mobile money — not complex exchange orderbooks.",
    approach:
      "Built across the Nuclyex React Native Expo mobile app, backend API, and executive admin dashboard: multi-currency wallets (USD, CDF, KES, TZS, ZMW, ZAR), M-Pesa/MTN/Vodacom/Airtel/Orange on/off-ramps, USDC/USDT across Base, Ethereum, and Solana, QR/link payments, swaps, DeFi yield earn, KYC compliance, and Firebase push notifications.",
    impact:
      "Delivers near-zero-cost stablecoin savings, cross-border payments, and yield access across DRC, Kenya, Tanzania, Zambia, and South Africa.",
    stack: ["TypeScript", "React Native (Expo)", "Node.js", "Base", "Ethereum", "Solana", "Firebase"],
  },
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  blurb: string;
  axis: "ai" | "web3" | "both" | "general";
}

export const experience: Experience[] = [
  {
    company: "Shakes Labs",
    role: "CTO",
    period: "2026 — Present",
    blurb: "Founded a long-term technology partnership studio — mobile, web, AI, Web3. 20+ products delivered for ventures that compound.",
    axis: "both",
  },
  {
    company: "Vouchify",
    role: "Fullstack Software Engineer",
    period: "2024 — 2026",
    blurb: "Architected the settlement engine + Trust-as-a-Service protocol on stablecoin rails. 100k+ tx/day, 99.99% uptime.",
    axis: "both",
  },
  {
    company: "Zet.money",
    role: "Fullstack Software Engineer",
    period: "2025 — 2026",
    blurb: "Crypto-native payment gateway with sub-6s finality for the Nigerian retail market.",
    axis: "web3",
  },
  {
    company: "Mileston",
    role: "Fullstack Software Engineer",
    period: "2024 — 2025",
    blurb: "Enterprise wallet infrastructure across Base, Avalanche, Ethereum, Solana.",
    axis: "web3",
  },
  {
    company: "Veridaq",
    role: "Fullstack Software Engineer · Tech Lead",
    period: "2023 — 2024",
    blurb: "Led tech strategy, scaled an engineering team, shipped AI-powered products.",
    axis: "ai",
  },
  {
    company: "Ivy",
    role: "Machine Learning Engineer (Intern)",
    period: "2022 — 2023",
    blurb: "LLM orchestration, RAG eval frameworks, automated fine-tuning + deployment.",
    axis: "ai",
  },
  {
    company: "Tomiverse Technologies",
    role: "Full-Stack Developer · Educator",
    period: "2019 — 2022",
    blurb: "Shipped 15+ client apps. Mentored 400+ developers — 70% placement into junior roles.",
    axis: "general",
  },
  {
    company: "Elite Computer Technologies",
    role: "Frontend Developer",
    period: "2017 — 2019",
    blurb: "Agency frontend work — modularized legacy code, mastered modern frameworks fast.",
    axis: "general",
  },
];

export interface SkillGroup {
  group: string;
  axis: "ai" | "web3" | "platform";
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    group: "AI, RL & Model Internals",
    axis: "ai",
    items: [
      "PyTorch",
      "Transformers (RoPE · GQA · SwiGLU)",
      "LoRA & Post-Training",
      "GRPO / PPO / Offline CQL",
      "Contextual Bandits",
      "LLM Eval Harnesses",
      "Agentic RAG & MCP",
      "HNSW & BM25+RRF",
      "Hugging Face",
      "Operations Research",
    ],
  },
  {
    group: "Systems & Languages",
    axis: "platform",
    items: ["Rust", "Python", "TypeScript", "Go", "Solidity", "Java", "SQL"],
  },
  {
    group: "Web3 & Settlement",
    axis: "web3",
    items: [
      "Solidity",
      "Foundry",
      "Uniswap v4 Hooks",
      "Solana Rust",
      "Ethereum",
      "Base",
      "Avalanche",
      "Stablecoin Rails",
      "Multi-Sig Custody",
      "Wallet Infra",
    ],
  },
  {
    group: "Full-Stack & Cloud",
    axis: "platform",
    items: [
      "Next.js",
      "React",
      "React Native",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "SQLite",
      "Redis",
      "Docker",
      "AWS · GCP · Azure",
    ],
  },
];

export type WritingBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "code"; lang?: string; code: string };

export interface Writing {
  slug: string;
  title: string;
  date: string;
  read: string;
  blurb: string;
  tag: "ai" | "web3" | "engineering" | "essay";
  href?: string;
  keywords?: string[];
  body?: WritingBlock[];
}

export const writing: Writing[] = [];

export interface NowItem {
  kind: "building" | "reading" | "thinking" | "shipping";
  label: string;
  detail?: string;
  href?: string;
}

export const now: NowItem[] = [
  {
    kind: "building",
    label: "Shakes Labs",
    detail: "CTO. Long-term technology partnership studio — mobile, web, AI, Web3. 20+ delivered, more in flight.",
    href: "https://www.shakeslabs.com",
  },
  {
    kind: "shipping",
    label: "Sessions App & HandyNexus",
    detail: "Working with Sessions Media Tech on the Sessions App, and shipping alongside the HandyNexus team.",
  },
  {
    kind: "thinking",
    label: "History, arts, and the future of humanity",
    detail: "Tracing how technology, culture, and craft shape what lasts across centuries.",
  },
  {
    kind: "reading",
    label: "History, fantasy series, non-fiction — and playing guitar",
    detail: "Alternating between deep historical non-fiction, immersive fantasy worlds, and guitar sessions off the keyboard.",
  },
];
