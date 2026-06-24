"use client";
import { useEffect, useRef } from "react";

const projects = [
  {
    number: "01",
    title: "Credit Card Fraud & Spending Analytics",
    subtitle: "Anomaly detection · Risk Intelligence · Tableau",
    description:
      "Processed 71,000+ credit card transactions to uncover fraud patterns, spending anomalies, and geographic risk clusters. Built a full analytics pipeline from raw ingestion to interactive fraud dashboards used for business risk reporting.",
    outcomes: [
      "Detected 1,903+ anomalous transactions via IQR/Z-Score methods",
      "Built Tableau KPI dashboards covering 6 fraud dimensions",
      "Engineered currency-normalized features for cross-region comparison",
    ],
    tools: ["Python", "SQL", "Tableau", "Pandas", "NumPy"],
    scale: "71,000+ rows",
    badge: "Featured",
    accent: "#22d3ee",
    chartType: "bar",
  },
  {
    number: "02",
    title: "E-Commerce Customer Behaviour Intelligence",
    subtitle: "Funnel Analysis · Segmentation · Power BI",
    description:
      "Analyzed 200,000+ customer interaction records to surface purchasing patterns, conversion bottlenecks, and churn signals. Engineered business KPIs through funnel modeling and delivered an interactive Power BI dashboard for strategic decision-making.",
    outcomes: [
      "Identified 3 key conversion drop-off points through funnel analysis",
      "Engineered repeat-purchase and cart-abandonment KPIs from raw events",
      "Built segmentation dashboards covering 5 traffic source dimensions",
    ],
    tools: ["Python", "Power BI", "Pandas", "EDA", "Feature Engineering"],
    scale: "200,000+ rows",
    badge: "Featured",
    accent: "#818cf8",
    chartType: "line",
  },
  {
    number: "03",
    title: "Zomato Restaurant Market Intelligence",
    subtitle: "Market Analysis · SQL · Excel",
    description:
      "Conducted an end-to-end market study on 16,000+ restaurant records to identify expansion opportunities, cuisine demand clusters, and delivery-first segments. Paired SQL-based geographic analysis with Excel dashboards for non-technical stakeholders.",
    outcomes: [
      "Cleaned and normalized multi-cuisine entries across 16K+ records",
      "Identified top-5 high-demand cuisine-location combinations",
      "Produced strategic segmentation for delivery-focused business expansion",
    ],
    tools: ["Excel", "MySQL", "Power Query", "Data Cleaning"],
    scale: "16,000+ records",
    badge: null,
    accent: "#34d399",
    chartType: "pie",
  },
];

function MiniChart({ type, accent }) {
  if (type === "bar") {
    const heights = [40, 65, 50, 80, 60, 90, 75];
    return (
      <svg viewBox="0 0 100 60" className="w-20 h-12 opacity-60">
        {heights.map((h, i) => (
          <rect
            key={i}
            x={i * 14 + 2}
            y={60 - h}
            width="10"
            height={h}
            rx="2"
            fill={accent}
            opacity={0.4 + i * 0.08}
          />
        ))}
      </svg>
    );
  }
  if (type === "line") {
    return (
      <svg viewBox="0 0 100 60" className="w-20 h-12 opacity-60">
        <polyline
          points="0,50 20,40 35,25 50,30 65,15 80,20 100,8"
          fill="none"
          stroke={accent}
          strokeWidth="2"
        />
        <polygon
          points="0,50 20,40 35,25 50,30 65,15 80,20 100,8 100,60 0,60"
          fill={accent}
          opacity="0.15"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 60" className="w-12 h-12 opacity-60">
      <circle cx="30" cy="30" r="28" fill="none" stroke={accent} strokeWidth="8" strokeOpacity="0.2" />
      <path d="M30,2 A28,28 0 0,1 55,42" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" />
      <path d="M55,42 A28,28 0 0,1 10,48" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" strokeOpacity="0.6" />
    </svg>
  );
}

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const cards = ref.current?.querySelectorAll(".project-card");
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 relative">
      {/* subtle glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/2 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-cyan-400/60 tracking-widest uppercase">
            02 — Projects
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/20 to-transparent" />
        </div>
        <div className="mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Work that speaks in{" "}
            <span className="gradient-text">numbers.</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl">
            Real-world datasets, real questions, real outputs. Every project
            runs end-to-end: from raw ingestion to stakeholder-ready dashboards.
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((p, i) => (
            <div
              key={p.number}
              className="project-card reveal card-hover rounded-2xl border bg-navy-900/40 backdrop-blur-sm overflow-hidden"
              style={{
                borderColor: `${p.accent}18`,
                transitionDelay: `${i * 0.1}s`,
              }}
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <span
                      className="font-mono text-4xl font-bold opacity-20"
                      style={{ color: p.accent }}
                    >
                      {p.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3
                          className="text-white font-bold text-lg"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {p.title}
                        </h3>
                        {p.badge && (
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-mono"
                            style={{
                              color: p.accent,
                              background: `${p.accent}15`,
                              border: `1px solid ${p.accent}30`,
                            }}
                          >
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-slate-500 text-xs">{p.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MiniChart type={p.chartType} accent={p.accent} />
                    <span
                      className="font-mono text-xs px-3 py-1 rounded border"
                      style={{
                        color: p.accent,
                        borderColor: `${p.accent}30`,
                        background: `${p.accent}08`,
                      }}
                    >
                      {p.scale}
                    </span>
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-3xl">
                  {p.description}
                </p>

                {/* Outcomes */}
                <div className="mb-6">
                  <div className="text-xs text-slate-500 font-mono mb-3">
                    KEY OUTCOMES
                  </div>
                  <div className="space-y-2">
                    {p.outcomes.map((o) => (
                      <div key={o} className="flex items-start gap-2">
                        <span style={{ color: p.accent }} className="text-xs mt-0.5">
                          →
                        </span>
                        <span className="text-slate-300 text-xs">{o}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tools */}
                <div className="flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded font-mono"
                      style={{
                        color: `${p.accent}cc`,
                        background: `${p.accent}10`,
                        border: `1px solid ${p.accent}20`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom bar */}
              <div
                className="h-0.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${p.accent}40 0%, transparent 100%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
