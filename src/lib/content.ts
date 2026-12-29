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

export const writing: Writing[] = [
  {
    slug: "trust-as-a-service",
    title: "Trust-as-a-Service: how stablecoins quietly replaced correspondent banking for African fintech",
    date: "2026-05",
    read: "10 min",
    blurb:
      "SWIFT takes three days. USDC takes fifteen seconds. But moving the money is the easy part — the hard part is trust. Here's what a decentralized settlement layer looks like in production, and why every African fintech is now building on stablecoin rails.",
    tag: "web3",
    keywords: [
      "stablecoins Africa",
      "USDC cross-border payments",
      "correspondent banking alternative",
      "stablecoin infrastructure Nigeria",
      "cross-border payments Africa",
      "remittance stablecoins",
      "on-ramp off-ramp Nigeria",
      "USDT Naira",
      "fintech Africa 2026",
      "settlement engine",
    ],
    body: [
      { type: "p", text: "In 2024, sending USD 10,000 from Lagos to Nairobi still meant a wire transfer, two correspondent banks, a compliance hold, and a settlement window measured in business days. In mid-2026, the same payment settles in under a minute over USDC on Base or Solana, with a fee under a dollar. The rails changed. The trust model did not." },
      { type: "p", text: "This piece is about the gap between those two sentences — and why every serious African fintech I've worked with in the last eighteen months has quietly rebuilt their settlement layer on stablecoins while their public messaging still says \"we partner with licensed banking providers.\"" },

      { type: "h2", text: "Why correspondent banking couldn't be patched" },
      { type: "p", text: "Correspondent banking is a network of bilateral trust: your local bank has an account at a US or EU bank, which has an account at a receiving bank, which has an account at the destination bank. Every hop is a manual reconciliation, a compliance check, and a fee. It works — sort of — for large, infrequent transfers between two well-connected jurisdictions. It falls apart for the actual pattern of modern African commerce: many small transfers, frequent, across ten currencies, with the receiver's KYC state changing weekly." },
      { type: "p", text: "The last decade of fintech tried to patch this with API abstractions on top. Flutterwave, Wise, and every remittance startup essentially became better UX for the same underlying rails. That works until de-risking hits — and de-risking has been hitting African corridors since 2015. The correspondent banks retreated. The rails degraded. The APIs got slower and more expensive to run." },
      { type: "quote", text: "The failure mode of correspondent banking isn't slowness. It's that the network can decide, unilaterally and without appeal, that your entire country is no longer eligible." },

      { type: "h2", text: "What stablecoin rails actually replaced" },
      { type: "p", text: "The stablecoin thesis for cross-border payments is now boring, which is the highest compliment you can pay a piece of infrastructure. USDC and USDT (and, increasingly, PYUSD and regulated bank-issued alternatives) do three things correspondent banking never could:" },
      { type: "ul", items: [
        "Final settlement in seconds, not days — a Solana or Base transfer confirms in under a minute and cannot be reversed by a downstream compliance decision.",
        "Programmable escrow — funds can be held, released, split, or refunded by contract logic, not by a human at a downstream bank.",
        "Currency-agnostic settlement — the receiver decides when and how to off-ramp into local currency, and can even choose to hold USD-denominated value without needing a US bank account.",
      ]},
      { type: "p", text: "For a Nigerian merchant receiving payment from a UK customer, the flow used to be: card network → UK acquirer → international scheme → Nigerian acquirer → Naira settlement (3–5 days, 4–8% total fees, chargeback risk for 180 days). The new flow is: customer pays in USDC → escrow contract holds until delivery → merchant off-ramps to Naira via a local liquidity provider (15 seconds, ~1.5% total, no chargeback surface)." },

      { type: "h2", text: "The trust primitive is still missing" },
      { type: "p", text: "Here's the part the crypto-native discourse consistently gets wrong: moving the money is the easy part. Stablecoins solved the transport layer. They did not solve the question of whether the counterparty on the other end is who they say they are, has done what they said they'd do, or has the standing to make the claim they're making." },
      { type: "p", text: "In traditional finance, that question is answered — badly, expensively, but answered — by the correspondent banking chain itself. Every hop is also a trust attestation. When you strip the hops out, you strip the attestations out with them. The stablecoin transfer settles instantly, but nobody knows if the merchant actually shipped the goods, or if the freelancer actually delivered the work, or if the invoice is legitimate." },
      { type: "p", text: "This is what we started calling Trust-as-a-Service at Vouchify, and what I'm now productising through Shakes Labs: a portable, cryptographically-verifiable layer of attestations that travels with the payment." },

      { type: "h2", text: "What Trust-as-a-Service looks like in production" },
      { type: "p", text: "The architecture is deliberately unsexy. There are four pieces:" },
      { type: "ol", items: [
        "Identity attestations — verified once, portable everywhere. A merchant KYCs with one provider; that verification becomes a signed credential the merchant controls and can present to any counterparty. No re-verification per transaction.",
        "Delivery attestations — signed receipts from oracles, logistics providers, or the customer themselves, cryptographically bound to a specific payment. This is what unlocks conditional escrow that isn't just \"buyer released the funds.\"",
        "Reputation graphs — on-chain history of completed transactions, disputes, and resolutions, scoped per counterparty so a bad actor in one context doesn't necessarily tank their standing elsewhere.",
        "Programmable dispute resolution — smart-contract escrow with clearly-defined arbitration paths, so \"the merchant disappeared\" is a solved case, not a support ticket.",
      ]},
      { type: "p", text: "None of these are novel individually. The novelty is packaging them as a single primitive that a fintech founder in Lagos, Nairobi, or Accra can drop into their product in a week — rather than spending a year building it from scratch." },

      { type: "h2", text: "What this means for African fintech in 2026" },
      { type: "p", text: "Three concrete shifts:" },
      { type: "ul", items: [
        "New fintechs will not build on correspondent banking. It's not that they've decided against it — it's that the unit economics don't work and the reliability isn't there. Stablecoin-first is now the default architecture, with fiat rails treated as an off-ramp integration.",
        "The moat moves up the stack. If everyone has access to sub-second, sub-dollar cross-border settlement, the differentiator is the trust layer on top: how quickly can you verify the counterparty, how portable is that verification, how fair is your dispute resolution.",
        "Regulatory clarity accelerates, not slows, adoption. The 2025 stablecoin regulations in the EU, US, and now Nigeria don't threaten the model — they legitimise it. Banks are integrating, not resisting.",
      ]},

      { type: "h2", text: "The uncomfortable part" },
      { type: "p", text: "The uncomfortable part, if you work in traditional banking, is that this is not a story where the incumbents catch up. Correspondent banking is not going to be modernised. It's going to be routed around. The banks that survive the transition are the ones who accept that their role is off-ramp liquidity and local-currency custody — high-margin, low-volume utility roles — not settlement primary." },
      { type: "p", text: "If you're building in African fintech and you haven't yet rewritten your settlement layer around stablecoins with a portable trust primitive on top, you're operating on infrastructure that is quietly being deprecated around you." },
      { type: "p", text: "If you want to talk about how this looks in your specific product, that's what Shakes Labs exists for. Get in touch." },
    ],
  },
  {
    slug: "speed-to-market",
    title: "How we shipped enterprise wallet infrastructure in 7 days (with 3 people and AI agents)",
    date: "2026-06",
    read: "8 min",
    blurb:
      "The scope cuts, architecture bets, AI-agent workflow, and team rituals that compressed a year of work into a week. A field report on shipping an MVP with Claude Code, Cursor, and one very brave client.",
    tag: "engineering",
    keywords: [
      "MVP development",
      "how to ship an MVP fast",
      "AI-augmented development",
      "Claude Code workflow",
      "Cursor for teams",
      "vibe coding production",
      "small team engineering",
      "startup engineering velocity",
      "AI pair programming",
      "MVP in one week",
    ],
    body: [
      { type: "p", text: "Late 2025, a client came to us needing enterprise wallet infrastructure — custody, multi-sig approvals, treasury reporting, the works — for a product launch that was already announced. The original vendor had dropped out. The launch was in eight days. They asked if it was possible." },
      { type: "p", text: "We shipped in seven. Team of three. This is exactly how, including the parts that were embarrassing and the parts I'd only do again if the client understood the trade." },

      { type: "h2", text: "The 7-day constraint" },
      { type: "p", text: "The scope, as originally quoted by the departed vendor, was ten weeks. Team of six. What we agreed to deliver in seven days:" },
      { type: "ul", items: [
        "Custody wallets (hot + warm, no cold storage in v1)",
        "Multi-signature approval flow with role-based policy",
        "Treasury dashboard: balance, transaction history, export",
        "Webhook integration with the client's existing back-office",
        "Basic reconciliation reports",
      ]},
      { type: "p", text: "What we cut and deferred to v2:" },
      { type: "ul", items: [
        "Cold storage integration (delivered week 3, off the critical path)",
        "Custom RBAC beyond three roles (client accepted three roles for launch)",
        "The reporting suite with configurable dashboards (they got CSV export instead)",
        "Every branded UI polish item that wasn't blocking usability",
      ]},

      { type: "h2", text: "Team composition" },
      { type: "p", text: "Three people, each with a very defined lane:" },
      { type: "ul", items: [
        "One senior full-stack (me) — architecture, integration boundaries, unblocking",
        "One backend specialist — smart contracts, custody logic, the parts where getting it wrong costs real money",
        "One frontend + product engineer — dashboard, approval UX, the client-facing polish",
      ]},
      { type: "p", text: "No PM. No designer. No QA function. The client had a technical founder who acted as product owner in a shared Slack. The reason a team of three worked is not that we're superhuman — it's that we had zero coordination overhead. Every decision had one owner. Every disagreement was resolved in the shared channel within an hour or escalated to me." },

      { type: "h2", text: "The AI-agent workflow (this is the part that changed everything)" },
      { type: "p", text: "This project is the reason I now believe the \"single senior engineer + AI agents\" pattern is a structurally different mode of software delivery, not a marginal productivity boost. Concretely:" },
      { type: "ul", items: [
        "Claude Code ran as a background agent on scaffolding, boilerplate, tests, and refactors. Every morning I'd queue up 10–15 well-scoped tasks; by lunchtime most were done and reviewed.",
        "Cursor was the primary editor for anything requiring active human judgement — smart contract logic, custody flows, policy engine. Chat + inline suggestions, no full agent mode.",
        "GitHub Copilot handled the last-mile completions in files we'd already touched.",
        "For architecture decisions, we used Claude in a Projects context loaded with our design docs, and treated it as a fourth voice in every design review.",
      ]},
      { type: "p", text: "The workflow that worked was aggressive scoping into small, verifiable units. \"Add a policy engine\" is a bad task. \"Add a policy engine that evaluates the following four rules against a transaction and returns approve/reject/escalate, with these five unit tests\" is a great task. Well-scoped tasks with clear acceptance criteria are what turns AI-augmented development from marketing copy into actual throughput." },

      { type: "h2", text: "Architecture bets that paid off" },
      { type: "p", text: "Three bets we made on day one that we'd have questioned if we had more time:" },
      { type: "ol", items: [
        "Boring stack. Postgres, TypeScript, Next.js, one Solidity contract, viem for chain interaction. Nothing where we'd hit a bug that couldn't be Googled or Claude'd in five minutes.",
        "Event-sourced ledger, no live balance table. Every transaction wrote an event; balances were derived. Simpler code, and it made reconciliation trivial — the reconciliation report was literally a SQL query over the events.",
        "Multi-sig as policy-first, not signature-first. We didn't build a generic multi-sig contract; we built a policy engine off-chain that decided when a transaction needed multiple signatures, then requested them. Much easier to change policy than to redeploy contracts.",
      ]},

      { type: "h2", text: "Rituals" },
      { type: "p", text: "The rituals were minimal but non-negotiable:" },
      { type: "ul", items: [
        "10-minute daily kickoff at 9am. One sentence: what am I shipping today, what's blocking me.",
        "Live demo to the client at 6pm every day. This is the single most important ritual. If it doesn't demo, it's not shipped.",
        "End-of-day merge to main. No long-lived branches. Everything went behind a feature flag if it wasn't ready to be seen.",
        "Weekend was a real weekend. We shipped Sunday night for the Monday launch; nobody worked Saturday. Burnout was not a productivity gain we could afford.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "Two things went wrong that are worth being honest about." },
      { type: "p", text: "First, we shipped a subtle bug in the approval policy on day 5 that would have let a single admin approve their own transaction under a specific edge case. Caught in the day-6 client demo. Fixed in an hour. It shipped because I had reviewed the PR at 11pm and skimmed. Lesson: no PR reviews after 10pm, ever." },
      { type: "p", text: "Second, we underestimated the ops work. The code was ready by end of day 6. Getting it into the client's production environment — VPN access, secrets management, their existing observability stack — took most of day 7. If I did this again I would allocate a full day to \"landing\" from the start." },

      { type: "h2", text: "When you should do this" },
      { type: "p", text: "Not always. Compressing a year of work into a week has real costs:" },
      { type: "ul", items: [
        "The client has to accept a stripped scope and trust you on cuts. If they don't, you'll re-litigate every deferred item and lose the week.",
        "The team has to be genuinely senior. This is not a mode where you can bring junior engineers along; there's no time to teach.",
        "You need to be willing to ship boring. Anything ambitious is an on-fire risk when the timeline is measured in days.",
      ]},
      { type: "p", text: "But when it fits, it's the highest-leverage mode of engineering I've ever worked in. The client got their product launched on time. We got a case study, a long-term retainer, and a template we've now used on four other engagements. And every time, the AI-agent workflow makes it a little more possible for a team of three to do what used to require a team of ten." },
    ],
  },
  {
    slug: "llm-anomaly-detection",
    title: "LLMs as anomaly detectors: catching fraud at 100k tx/day with AI agents in production",
    date: "2026-03",
    read: "12 min",
    blurb:
      "What worked, what burned tokens for nothing, and the eval harness we built to keep it honest. A field report on running LLM-based anomaly detection at real fintech scale — with real cost numbers, real failure modes, and the agent architecture that finally shipped.",
    tag: "ai",
    keywords: [
      "AI fraud detection",
      "LLM anomaly detection",
      "agentic AI production",
      "AI agents fintech",
      "LLM in production",
      "transaction monitoring AI",
      "LLM cost optimization",
      "AI observability",
      "LLM eval framework",
      "structured outputs LLM",
    ],
    body: [
      { type: "p", text: "For most of 2024, if you asked me whether LLMs had a role in real-time fraud detection at scale, I would have said no. Latency was wrong, cost per inference was wrong, hallucination rate was wrong. In 2025 we tried anyway. In 2026 it's a core part of our fraud stack, catching things our classical models miss and doing it cheaply enough to run on every transaction. This is what changed my mind, and what I'd tell anyone thinking about doing the same." },

      { type: "h2", text: "Why classical ML wasn't enough" },
      { type: "p", text: "Our baseline was a well-tuned gradient-boosted model on ~150 hand-engineered features. It caught the obvious patterns — velocity anomalies, geo-mismatches, known-bad device fingerprints — with reasonable precision. It failed at three specific things:" },
      { type: "ul", items: [
        "Narrative fraud — where the transactions were individually normal but the sequence, in the context of the account's history, told a story a human would immediately recognise as fraud.",
        "Novel patterns — anything a fraudster invented after our last training run was invisible to us for weeks.",
        "Contextual thin-signal — small accounts where we didn't have enough behavioural history to make the ML confident, but where a plain-English summary of the account state would trip any human analyst's instincts.",
      ]},
      { type: "p", text: "These are exactly the failure modes where LLMs, in theory, should shine. The theory turned out to be right. The engineering was harder than the theory." },

      { type: "h2", text: "The agent architecture we shipped" },
      { type: "p", text: "The naive version — send every transaction to GPT-4 or Claude with a big prompt, get back a fraud score — does not work. It's too slow, too expensive, and the models are terrible at outputting well-calibrated numerical scores. What works is a routed architecture with specialist agents:" },
      { type: "ol", items: [
        "Router (small, cheap model). Every transaction hits a fast Haiku-class router that decides whether the LLM stack sees it at all. Roughly 5% of traffic passes this gate; the rest goes straight to the ML model. This alone drops cost by 95%.",
        "Context assembler (deterministic code, not LLM). Given a transaction that passes the gate, this pulls the account history, recent related transactions, device state, and known risk signals into a structured summary. This is not an agent — it's a boring SQL + serialisation function. Getting this right is where most of the engineering work lives.",
        "Specialist agents (mid-tier model, structured output). Depending on the router's classification, one of three specialist agents runs: account-takeover, merchant-collusion, or synthetic-identity. Each is a dedicated prompt with dedicated eval data.",
        "Adjudicator (larger model, only when disagreement). If two specialists disagree, or if the specialist disagrees with the classical model with high confidence, an adjudicator agent gets both perspectives and outputs a final decision with reasoning. This runs on ~0.3% of traffic.",
      ]},
      { type: "p", text: "The point of this shape is that most transactions are cheap, only the ambiguous ones get expensive scrutiny, and every decision has a paper trail." },

      { type: "h2", text: "What burned tokens for nothing" },
      { type: "p", text: "The mistakes were expensive and instructive:" },
      { type: "ul", items: [
        "Chain-of-thought without token limits. Early on, the specialist agents were allowed to \"think\" freely before answering. Some transactions cost 40x the median. We capped reasoning at 500 tokens and quality did not measurably drop.",
        "Free-form output. We started with \"explain your reasoning and give a score.\" Parsing the score reliably was a permanent bug source. Switching to structured outputs (JSON schema with an enum for decision, a bounded float for confidence, and a bounded text for rationale) killed an entire class of failures.",
        "Sending the raw ledger. The context assembler initially dumped 5,000 tokens of transaction history. Most of it was noise. Summarising the last 30 days into a 300-token narrative — deterministically, with code, not an LLM call — cut cost and improved accuracy.",
        "Retries on \"I don't know.\" Not retrying is the right answer. \"I don't know\" is signal; escalate to the adjudicator.",
      ]},

      { type: "h2", text: "The eval harness" },
      { type: "p", text: "The single thing that made this system safe to ship was an eval harness we ran on every prompt change, model change, and quarterly baseline. The core loop:" },
      { type: "ul", items: [
        "A golden set of ~4,000 transactions with human-labelled ground truth, curated over months and continuously updated.",
        "Automated metrics: precision, recall, false-positive rate at fixed thresholds, cost per detected fraud dollar, latency p50/p95/p99.",
        "Regression gates: any prompt change that drops recall by more than 2% or increases cost per detection by more than 15% blocks the deploy automatically.",
        "Shadow mode for every change: two weeks running in parallel with the old version before promotion, with per-decision comparison logged.",
      ]},
      { type: "p", text: "This is boring MLOps applied to LLM prompts. It is also the difference between an LLM system you can operate and an LLM system that operates you." },

      { type: "h2", text: "Real cost numbers" },
      { type: "p", text: "At 100k transactions per day, our LLM stack costs approximately $180/day in inference. Compared to the fraud dollars it catches that our classical model missed — averaging around $22,000/day — this is not a close call. Two things made the economics work:" },
      { type: "ul", items: [
        "The router keeps 95% of traffic out of the LLM path entirely.",
        "Model pricing dropped ~4x between mid-2024 and mid-2026. What was uneconomic 18 months ago is now boring infrastructure.",
      ]},

      { type: "h2", text: "Lessons for anyone building this" },
      { type: "ol", items: [
        "Route aggressively. Do not send every request to a big model. Cheap gates in front of expensive models are how you make the economics work.",
        "Deterministic context assembly beats agentic context gathering. The temptation to have the agent \"figure out what data it needs\" is huge and expensive. Resist it. Give the agent the same 15 well-chosen fields every time.",
        "Structured outputs are non-negotiable. If your production system depends on parsing free-form model output, you have a latent bug waiting to break at scale.",
        "Eval before you ship, always. If you don't have an eval harness that gates deploys, you don't have a production LLM system — you have a proof of concept running in prod.",
        "Cost per outcome, not cost per token. \"$180/day sounds expensive\" is meaningless without \"and it catches $22k/day of fraud.\" Frame the ROI in the units the business cares about.",
      ]},
      { type: "p", text: "The bigger point is that LLMs in production aren't magic — they're a new component in the same engineering discipline you already do. Ship boring architectures, measure everything, and stop believing the demos." },
    ],
  },
  {
    slug: "rag-eval-harness",
    title: "Building a RAG eval harness that catches regressions before your users do (2026 update)",
    date: "2026-06",
    read: "10 min",
    blurb:
      "Hit-rate lies. Recall@k lies harder. Here's how we measure the things that actually matter in retrieval-augmented systems — faithfulness, coverage, freshness — and why the arrival of agentic retrieval and MCP made the eval problem harder, not easier.",
    tag: "ai",
    keywords: [
      "RAG evaluation",
      "RAG in production 2026",
      "RAGAS",
      "LLM eval framework",
      "retrieval evaluation",
      "LLM regression testing",
      "LlamaIndex eval",
      "LangChain eval",
      "MCP retrieval",
      "agentic RAG",
      "faithfulness metric",
      "RAG golden set",
    ],
    body: [
      { type: "p", text: "Every team I've worked with that ships a RAG system in production eventually has the same conversation. The retrieval metrics look great — hit-rate is 89%, recall@5 is 94%, the offline eval smiles at you — and then a user asks a question that should be trivial, and the system confidently gives back an answer stitched together from three unrelated documents. What went wrong? Nothing your eval was measuring." },
      { type: "p", text: "This is a piece about how we build eval harnesses for RAG systems that actually catch the regressions users care about. It's grown a lot in 2026 as agentic retrieval and MCP have moved from experiment to default — so consider this the current-year update to the argument, not a static best-practice list." },

      { type: "h2", text: "Why hit-rate lies" },
      { type: "p", text: "Hit-rate — did we retrieve at least one relevant document in the top-k — is the metric everyone starts with because it's easy to compute and looks like recall. It is a comforting lie. The system can hit every relevant document and still produce a wrong answer, because:" },
      { type: "ul", items: [
        "The relevant document was ranked 5th, and the generator over-weighted the noisier documents at ranks 1–4.",
        "The relevant document was retrieved but was contradicted by a stale, more prominently-cited document also in the context.",
        "The relevant document was there but the LLM ignored it in favour of its parametric memory.",
        "The query was ambiguous and \"relevant\" was defined too loosely in your golden set.",
      ]},
      { type: "p", text: "Hit-rate optimises retrieval as if the generator is a passive component. It is not." },

      { type: "h2", text: "The regression that shipped and taught us this" },
      { type: "p", text: "In mid-2025 we shipped a documentation assistant for an enterprise client. Retrieval quality by every offline metric was better than the previous version. Support tickets went up 30% in the first week. On investigation, the new embedding model was pulling in more \"loosely relevant\" chunks — architecturally related but factually stale — and the generator was faithfully synthesising them into confident wrong answers. Our hit-rate was up. Our faithfulness was down. Our eval didn't measure faithfulness." },
      { type: "p", text: "That was the last time I trusted a retrieval-only evaluation." },

      { type: "h2", text: "The four dimensions that matter" },
      { type: "p", text: "We now score every RAG deploy on four independent dimensions, each with its own golden set and its own regression gate:" },
      { type: "ol", items: [
        "Retrieval quality — did the right documents make it into context? Measured via recall@k and mean reciprocal rank against a curated golden set, per query type.",
        "Faithfulness — is the generated answer supported by the retrieved documents, or did the model invent, extrapolate, or contradict? Scored by a stronger LLM judge with explicit rubric, or by span-alignment when we can afford it.",
        "Coverage — did the answer address the full question, or only the parts the retrieval surfaced? Especially important for multi-hop queries.",
        "Freshness — for time-sensitive queries, is the answer citing current information or 18-month-old cached snapshots? This one blows up in production the fastest.",
      ]},
      { type: "p", text: "Each dimension can regress independently. A retrieval improvement can drop faithfulness. A prompt change can improve coverage but hurt freshness. If you only track one metric, you'll ship one of these regressions eventually." },

      { type: "h2", text: "Golden set construction, in practice" },
      { type: "p", text: "The single highest-leverage investment in a RAG eval is the golden set. Everything else is downstream of it. What has worked for us:" },
      { type: "ul", items: [
        "Start from real user queries, not synthetic ones. Synthetic queries have a distinctive shape that lets your system cheat.",
        "Stratify by intent — factual lookup, reasoning, multi-hop, comparative, temporal. Report per-stratum, not just aggregate. Aggregate hides which slice is regressing.",
        "Include known-hard cases — the queries that broke you in the past. This is your regression suite. It only grows.",
        "Have a real human label the ground truth. LLM-generated labels are fine for scaling, but the seed set should be human-authored or your judges will be measuring their own biases.",
        "Refresh 10% of the set quarterly. Users' questions change. If your golden set is frozen from Q1 2025 and it's now Q3 2026, your eval is measuring irrelevant behaviour.",
      ]},

      { type: "h2", text: "Automated in CI, not as a Jupyter ritual" },
      { type: "p", text: "The eval is a gate on the deploy pipeline, not a notebook run when someone remembers. Concretely:" },
      { type: "ul", items: [
        "Every PR that touches prompts, retrieval config, or model versions runs a subset (~200 queries) of the golden set against the current and proposed configs. Report a diff.",
        "Every merge to main runs the full golden set (~3,000 queries) and blocks deploy if any dimension regresses beyond the gate.",
        "Weekly, we run a larger shadow eval against production traffic samples, to catch drift the golden set misses.",
        "Every gate failure files a ticket with the specific query, the specific regression, and both answers side by side. The person who caused the regression fixes it or the change is reverted. No exceptions.",
      ]},

      { type: "h2", text: "The 2026 wrinkle: agentic retrieval and MCP" },
      { type: "p", text: "Through 2025, RAG was a single-step pipeline: query → embed → retrieve → generate. Evaluation was tractable because the shape was fixed. In 2026, the norm is agentic retrieval — the agent decides what to retrieve, from which source, when to re-query, when to stop — and the arrival of MCP has made \"which source\" mean \"any tool the agent has access to.\" This is much more powerful. It is also much harder to evaluate." },
      { type: "p", text: "The eval framework has to expand to cover:" },
      { type: "ul", items: [
        "Tool-selection accuracy — did the agent pick the right MCP tool for the query, or did it query the CRM when it should have queried the docs?",
        "Retrieval trajectory efficiency — how many tool calls did it take to get to the answer? Regressions here show up as latency and cost blowups before they show up as quality issues.",
        "Cross-tool consistency — when two tools return conflicting information, does the agent resolve it or does it silently pick one?",
        "Stop-condition correctness — did the agent stop retrieving when it had enough, or did it over-retrieve (expensive) or under-retrieve (wrong answer)?",
      ]},
      { type: "p", text: "We do this by logging every tool call in the trajectory and evaluating the trajectory as a whole, not just the final answer. It's more work. It's also the only way to catch the class of bugs where the answer is right but the path was expensive, or the answer is wrong but individual retrieval steps looked fine." },

      { type: "h2", text: "The dashboard we wish existed" },
      { type: "p", text: "There's an obvious product opportunity here — a RAG eval platform that treats faithfulness, coverage, freshness, and trajectory as first-class dimensions and integrates cleanly into CI. RAGAS, LangSmith, Braintrust, and the newer entrants are all moving in this direction but none of them is complete. If you're building in this space, ping me — happy to compare notes." },

      { type: "h2", text: "The short version" },
      { type: "p", text: "If you take one thing from this: an eval harness is not a nice-to-have you add after your RAG system is in production. It is the mechanism that makes the RAG system safe to change. Without it, every improvement is a coin flip. With it, you can move fast because you know when you've broken something." },
      { type: "p", text: "The teams that ship reliably in this space are not the ones with the fanciest retrieval — they're the ones with the tightest feedback loop between change and measurement. Build the loop first. The system quality follows." },
    ],
  },
];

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
