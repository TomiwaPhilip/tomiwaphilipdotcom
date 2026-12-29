import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { site } from "@/lib/site";
import { aiProofPillars, aiBenchmarks, careerCatalogue } from "@/lib/catalogue";
import { getAllWriting } from "@/lib/writing";
import { getGalleryPhotos } from "@/lib/gallery";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "AI Engineering, Systems & Benchmarks",
  description:
    "Verified AI engineering track record of Tomiwa Philip: from-scratch PyTorch Transformers (Bard), Rust agent-native databases (FireDB), Reinforcement Learning (RL-Last-Mile, RL-RecSys), multi-agent LangGraph (Auramax Brain), CounselAI, and CI-gated production LLM systems.",
  alternates: { canonical: `${site.url}/ai` },
  openGraph: {
    type: "profile",
    url: `${site.url}/ai`,
    title: `AI Engineering, Systems & Benchmarks · ${site.name}`,
    description:
      "Production AI depth beyond API wrappers: Transformers from scratch, Reinforcement Learning, Rust agent databases, and CI-gated LLM evaluation harnesses.",
    images: ["/opengraph-image"],
  },
};

const operatingPrinciples = [
  {
    num: "01",
    title: "Measure before shipping — CI-gated evals, not vibes",
    detail:
      "Every prompt, retrieval config, or model upgrade runs against a stratified golden set across retrieval quality, faithfulness, coverage, and freshness. Regressions block deploys automatically.",
  },
  {
    num: "02",
    title: "Deterministic context assembly over runaway agent loops",
    detail:
      "Use fast, testable code (or a purpose-built engine like FireDB) to assemble clean, non-redundant context inside a strict token budget instead of paying an agent to wander around guessing.",
  },
  {
    num: "03",
    title: "Route aggressively and price by outcome, not tokens",
    detail:
      "In production at Vouchify, a cheap fast router kept 95% of transactions off expensive models — spending ~$180/day in inference to catch ~$22,000/day in fraud missed by classical ML.",
  },
  {
    num: "04",
    title: "Own the fundamentals down to the matrix multiplications",
    detail:
      "Building Bard from scratch (RoPE, GQA, SwiGLU, custom BPE, LoRA, GRPO RL) and FireDB in Rust (WAL, HNSW, BM25+RRF) means debugging production failures from first principles instead of StackOverflow guesses.",
  },
  {
    num: "05",
    title: "Hard factual guardrails on generated business outputs",
    detail:
      "In VeriTalent and CounselAI, generated reports and plans require verifiable citations — any output citing figures absent from confirmed evidence is automatically rejected.",
  },
];

const aiFaqs = [
  {
    q: "What distinguishes Tomiwa Philip's AI engineering experience from standard API wrapper work?",
    a: "Tomiwa engineers across the entire AI stack: from writing Llama/Qwen-class Transformers, LoRA adapters, and GRPO RL from scratch in PyTorch (Bard), to building an agent-native embedded Rust database with HNSW vector search, BM25+RRF, and bi-temporal knowledge graphs (FireDB), to shipping routed LLM fraud detection across 100,000+ daily transactions at Vouchify.",
  },
  {
    q: "Has Tomiwa Philip built production Reinforcement Learning and Operations Research systems?",
    a: "Yes. In RL-Last-Mile, he built a Hybrid Spatial-Temporal Value RL + Exact Hungarian Operations Research dispatch engine delivering +34% shift profit ($462.93 vs $345.46 greedy) and 93.4% on-time SLA at 1.88 ms FastAPI latency. In RL-RecSys, he implemented LinUCB, Neural Thompson Sampling, Session-GRU PPO, Offline Twin-Q CQL, and Doubly Robust OPE — generating 2.4x–38x more long-term business value than click-supervised baselines.",
  },
  {
    q: "What enterprise and multi-agent AI platforms has he architected?",
    a: "He has architected CounselAI (Groundforth — FastAPI, pgvector, Microsoft Foundry, Yjs collaborative docs, PPTX/DOCX exports on Azure), Auramax Brain (LangGraph multi-agent Second Brain streaming over WebSockets/SSE), VeriTalent (evidence-gated multi-provider AI talent intelligence), SoJo AI (Nigeria Health Watch), and local-agent-context (an open-source MCP persistent memory server for AI coding agents).",
  },
  {
    q: "How can engineering teams work with Tomiwa Philip on AI?",
    a: "Tomiwa is available for Principal/Staff AI Systems Engineering leadership, Fractional CTO advisory, and end-to-end production AI builds through Shakes Labs. Reach out directly at tomiwa@shakeslabs.com.",
  },
];

export default async function AIPage() {
  const { albums } = await getGalleryPhotos();
  const aiSpeakingAlbums = albums.filter((a) =>
    [
      "build-with-ai-2026",
      "build-with-ai-2025-agentic",
      "build-with-ai-2025-fireside",
      "google-io-extended-abuja",
    ].includes(a.id),
  );
  const aiWorks = careerCatalogue.filter(
    (c) => c.category === "ai" || c.id === "firedb" || c.id === "local-agent-context" || c.id === "vouchify",
  );
  const aiEssays = getAllWriting().filter(
    (w) => w.kind === "essay" && (w.tag === "ai" || w.tag === "engineering"),
  );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: aiFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `AI Engineering & Research Track Record — ${site.fullName}`,
    url: `${site.url}/ai`,
    mainEntity: {
      "@type": "Person",
      name: site.fullName,
      url: site.url,
      jobTitle: "AI Systems Engineer & CTO",
      knowsAbout: [
        "Transformers",
        "PyTorch",
        "LoRA Fine-Tuning",
        "GRPO Reinforcement Learning",
        "PPO & Offline CQL",
        "Operations Research",
        "Rust Vector Databases",
        "HNSW & BM25+RRF",
        "Model Context Protocol (MCP)",
        "LangGraph Multi-Agent Systems",
        "RAG Evaluation Harnesses",
      ],
    },
  };

  return (
    <>
      <Nav />
      <main id="main" className="relative px-[var(--gutter)] pt-32 md:pt-40 pb-24">
        <div className="max-w-[var(--max)] mx-auto">
          {/* Header */}
          <header className="mb-16 grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-[var(--accent)] mb-4">
                AI Engineering · Systems · Verified Benchmarks
              </p>
              <h1 className="h-display text-4xl sm:text-6xl md:text-7xl leading-[0.94] mb-6">
                Built for the era where{" "}
                <span className="font-serif-italic text-[var(--accent)]">
                  AI depth decides who ships
                </span>
                .
              </h1>
              <p className="text-[var(--fg-dim)] text-base md:text-xl leading-relaxed max-w-2xl prose-copy">
                Knowing programming languages is table stakes. What separates real AI
                engineers today is first-principles command of model internals, agent
                memory infrastructure, reinforcement learning, rigorous evaluation
                harnesses, and production unit economics. Here is the verifiable work.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <MagneticButton href="/#contact" variant="accent">
                Discuss an AI role or build
              </MagneticButton>
              <Link
                href="/work"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--line-strong)] text-xs font-mono-tight uppercase tracking-[0.14em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Full catalogue →
              </Link>
            </div>
          </header>

          {/* Four Proof Pillars */}
          <section aria-labelledby="ai-pillars-heading" className="mb-20">
            <div className="mb-8">
              <p className="eyebrow mb-2">Core AI Disciplines</p>
              <h2 id="ai-pillars-heading" className="h-display text-3xl md:text-5xl">
                Four layers of verified AI engineering.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {aiProofPillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] backdrop-blur-md p-6 md:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <span className="font-mono-tight text-xs text-[var(--muted)]">
                        {pillar.index}
                      </span>
                      <div className="text-right">
                        <div className="font-display text-2xl md:text-3xl text-[var(--accent)] leading-none">
                          {pillar.metric}
                        </div>
                        <div className="font-mono-tight text-xs text-[var(--muted)] mt-1">
                          {pillar.metricLabel}
                        </div>
                      </div>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl text-[var(--fg)] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-mono-tight text-xs text-[var(--fg-dim)] mb-4">
                      {pillar.subtitle}
                    </p>
                    <p className="text-[var(--fg-dim)] text-base leading-relaxed prose-copy mb-6">
                      {pillar.proof}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.systems.map((sys) => (
                        <span
                          key={sys}
                          className="font-mono-tight text-xs px-2.5 py-0.5 rounded-full border border-[var(--line-strong)] text-[var(--fg-dim)]"
                        >
                          {sys}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={pillar.href}
                      className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      Inspect system →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Measured Benchmarks Table (Desktop table + Mobile stacked cards) */}
          <section aria-labelledby="benchmarks-heading" className="mb-20">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-[var(--accent)] mb-2">Measured Results</p>
                <h2 id="benchmarks-heading" className="h-display text-3xl md:text-5xl">
                  Numbers from real code &amp; production logs.
                </h2>
              </div>
              <p className="text-sm text-[var(--fg-dim)] max-w-md prose-copy">
                Every figure below is reproducible from open repositories or measured
                production telemetry.
              </p>
            </div>

            {/* Desktop table */}
            <div className="hidden lg:block rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgba(18,18,20,0.92)] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--line)] text-xs font-mono-tight uppercase tracking-[0.14em] text-[var(--muted)]">
                    <th scope="col" className="py-4 px-5">System</th>
                    <th scope="col" className="py-4 px-5">Task</th>
                    <th scope="col" className="py-4 px-5">Baseline</th>
                    <th scope="col" className="py-4 px-5">Architecture</th>
                    <th scope="col" className="py-4 px-5">Measured Result</th>
                    <th scope="col" className="py-4 px-5 text-right">Speed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)] text-sm">
                  {aiBenchmarks.map((row) => (
                    <tr key={row.system} className="hover:bg-[var(--bg-2)] transition-colors">
                      <th scope="row" className="py-4 px-5 font-display text-lg text-[var(--fg)] font-normal whitespace-nowrap">
                        <Link href={row.href} className="hover:text-[var(--accent)] transition-colors">
                          {row.system}
                        </Link>
                      </th>
                      <td className="py-4 px-5 text-[var(--fg-dim)]">{row.task}</td>
                      <td className="py-4 px-5 text-[var(--muted)] font-mono-tight text-xs">{row.baseline}</td>
                      <td className="py-4 px-5 text-[var(--fg-dim)]">{row.approach}</td>
                      <td className="py-4 px-5 text-[var(--accent)] font-mono-tight text-xs font-medium">{row.result}</td>
                      <td className="py-4 px-5 text-right font-mono-tight text-xs text-[var(--fg)] whitespace-nowrap">{row.latency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked benchmark cards */}
            <div className="lg:hidden space-y-3">
              {aiBenchmarks.map((row) => (
                <article
                  key={row.system}
                  className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.92)] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={row.href}
                      className="font-display text-2xl text-[var(--fg)] hover:text-[var(--accent)]"
                    >
                      {row.system}
                    </Link>
                    <span className="font-mono-tight text-xs px-2.5 py-1 rounded-full border border-[var(--line-strong)] text-[var(--fg)]">
                      {row.latency}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--fg-dim)]">{row.task}</p>
                  <div className="text-xs font-mono-tight space-y-1.5 pt-2 border-t border-[var(--line)]">
                    <div className="text-[var(--muted)]">Baseline: {row.baseline}</div>
                    <div className="text-[var(--fg-dim)]">Approach: {row.approach}</div>
                    <div className="text-[var(--accent)] font-medium">Result: {row.result}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* AI Systems Catalogue Slice */}
          <section aria-labelledby="ai-systems-heading" className="mb-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-2">Shipped AI Portfolio</p>
                <h2 id="ai-systems-heading" className="h-display text-3xl md:text-5xl">
                  {aiWorks.length} AI &amp; agent systems in the catalogue.
                </h2>
              </div>
              <Link
                href="/work"
                className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4"
              >
                Explore all {careerCatalogue.length} works →
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {aiWorks.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tight text-[var(--muted)] mb-3">
                      <span>{item.org}</span>
                      <span>{item.period}</span>
                    </div>
                    <h3 className="font-display text-xl text-[var(--fg)] mb-2">
                      {item.caseStudySlug ? (
                        <Link
                          href={`/work/${item.caseStudySlug}`}
                          className="hover:text-[var(--accent)] transition-colors"
                        >
                          {item.title}
                        </Link>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="text-sm text-[var(--fg-dim)] leading-relaxed prose-copy mb-4">
                      {item.highlight}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono-tight">
                    <span className="text-[var(--muted)]">{item.stack.slice(0, 3).join(" · ")}</span>
                    {item.caseStudySlug ? (
                      <Link href={`/work/${item.caseStudySlug}`} className="text-[var(--accent)] hover:underline">
                        Read →
                      </Link>
                    ) : item.repoUrl ? (
                      <a href={item.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--fg-dim)] hover:text-[var(--fg)]">
                        GitHub ↗
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Operating Principles */}
          <section aria-labelledby="principles-heading" className="mb-20">
            <div className="mb-8">
              <p className="eyebrow mb-2">How I Ship AI</p>
              <h2 id="principles-heading" className="h-display text-3xl md:text-5xl">
                Five rules for production intelligence.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {operatingPrinciples.map((p) => (
                <div
                  key={p.num}
                  className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] p-6"
                >
                  <span className="font-mono-tight text-xs text-[var(--accent)]">
                    {p.num}
                  </span>
                  <h3 className="font-display text-xl text-[var(--fg)] mt-3 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[var(--fg-dim)] leading-relaxed prose-copy">
                    {p.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* On Stage Speaking on AI — real photos + Google Images SEO */}
          {aiSpeakingAlbums.length > 0 && (
            <section aria-labelledby="ai-stage-heading" className="mb-20">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[var(--accent)] mb-2">
                    AI Community &amp; Stages
                  </p>
                  <h2 id="ai-stage-heading" className="h-display text-3xl md:text-5xl">
                    Speaking on production AI.
                  </h2>
                </div>
                <Link
                  href="/gallery"
                  className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4"
                >
                  Open full photo gallery →
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {aiSpeakingAlbums.map((album) => (
                  <Link
                    key={album.id}
                    href="/gallery"
                    className="group rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] overflow-hidden hover:border-[var(--accent)] transition-colors"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg)]">
                      {album.coverSrc && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={album.coverSrc}
                          alt={`Tomiwa Philip speaking at ${album.title}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <p className="font-mono-tight text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                        {album.date}
                      </p>
                      <h3 className="font-display text-lg text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors mt-1 leading-snug">
                        {album.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Published AI Field Reports */}
          {aiEssays.length > 0 && (
          <section aria-labelledby="ai-essays-heading" className="mb-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-2">Field Reports</p>
                <h2 id="ai-essays-heading" className="h-display text-3xl md:text-5xl">
                  Writing on production AI.
                </h2>
              </div>
              <Link
                href="/writing"
                className="font-mono-tight text-xs uppercase tracking-[0.16em] text-[var(--accent)] hover:underline underline-offset-4"
              >
                All writing →
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {aiEssays.map((post) => (
                <Link
                  key={post.slug}
                  href={`/writing/${post.slug}`}
                  className="group rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.88)] p-6 hover:border-[var(--line-strong)] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--muted)] mb-3">
                      {post.date} · {post.read}
                    </div>
                    <h3 className="font-display text-xl text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors mb-3">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--fg-dim)] leading-relaxed prose-copy">
                      {post.blurb}
                    </p>
                  </div>
                  <span className="mt-5 inline-block font-mono-tight text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                    Read essay →
                  </span>
                </Link>
              ))}
            </div>
          </section>
          )}

          {/* GEO / AEO FAQ Section */}
          <section aria-labelledby="ai-faq-heading" className="mb-16">
            <div className="mb-8">
              <p className="eyebrow mb-2">Questions &amp; Answers</p>
              <h2 id="ai-faq-heading" className="h-display text-3xl md:text-5xl">
                Frequently asked by engineering teams.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {aiFaqs.map((item) => (
                <div
                  key={item.q}
                  className="rounded-[var(--radius)] border border-[var(--line)] bg-[rgba(18,18,20,0.9)] p-6"
                >
                  <h3 className="font-display text-xl text-[var(--fg)] mb-3">
                    {item.q}
                  </h3>
                  <p className="text-sm md:text-base text-[var(--fg-dim)] leading-relaxed prose-copy">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <Script
        id="ld-ai-profile"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <Script
        id="ld-ai-faq"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
