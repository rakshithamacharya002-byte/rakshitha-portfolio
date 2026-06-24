"use client";
import { useEffect, useRef } from "react";

const tickerItems = [
  "Python",
  "SQL",
  "Power BI",
  "Tableau",
  "Pandas",
  "NumPy",
  "MySQL",
  "EDA",
  "Data Cleaning",
  "KPI Dashboards",
  "Business Intelligence",
  "Statistical Analysis",
  "Data Visualization",
  "Feature Engineering",
  "Excel",
];

function ChartSVG() {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full opacity-30"
    >
      {/* Grid lines */}
      {[0, 50, 100, 150, 200].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="400"
          y2={y}
          stroke="rgba(34,211,238,0.15)"
          strokeWidth="0.5"
        />
      ))}
      {[0, 80, 160, 240, 320, 400].map((x) => (
        <line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="200"
          stroke="rgba(34,211,238,0.15)"
          strokeWidth="0.5"
        />
      ))}
      {/* Main chart line */}
      <polyline
        points="0,160 60,140 120,120 160,90 200,70 240,50 280,40 320,30 360,20 400,15"
        stroke="#22d3ee"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
        className="chart-line"
      />
      {/* Area fill */}
      <polygon
        points="0,160 60,140 120,120 160,90 200,70 240,50 280,40 320,30 360,20 400,15 400,200 0,200"
        fill="url(#areaGradient)"
        opacity="0.3"
      />
      {/* Data points */}
      {[
        [60, 140],
        [120, 120],
        [200, 70],
        [280, 40],
        [360, 20],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="4"
          fill="#22d3ee"
          className="dot-pulse"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
      <defs>
        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Hero() {
  const taglineRef = useRef(null);

  useEffect(() => {
    const el = taglineRef.current;
    if (!el) return;
    const words = el.querySelectorAll(".word");
    words.forEach((w, i) => {
      w.style.animationDelay = `${0.1 + i * 0.08}s`;
    });
  }, []);

  const tickerDouble = [...tickerItems, ...tickerItems];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden graph-bg">
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-cyan-400 dot-pulse" />
              <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
                Available for opportunities
              </span>
            </div>

            {/* Name */}
            <h1
              className="font-display font-bold text-5xl md:text-6xl leading-tight mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span className="text-white">Rakshitha</span>
              <br />
              <span className="gradient-text glow-text">M.</span>
            </h1>

            {/* Tagline */}
            <div ref={taglineRef} className="mb-6">
              <p
                className="text-lg md:text-xl text-slate-300 leading-relaxed"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {[
                  "I",
                  "turn",
                  "messy",
                  "data",
                  "into",
                  "decisions",
                  "that",
                  "move",
                  "the",
                  "needle.",
                ].map((w, i) => (
                  <span
                    key={i}
                    className="word inline-block mr-[0.3em] opacity-0 animate-fade-up"
                    style={{ animationFillMode: "forwards" }}
                  >
                    {w}
                  </span>
                ))}
              </p>
              <p className="text-slate-400 mt-3 text-sm leading-relaxed max-w-md">
                Data Analyst with expertise in Python, SQL, Power BI & Tableau.
                From 71,000-row fraud datasets to 200,000+ customer interactions
                — I build insights that drive action.
              </p>
            </div>

            {/* Stats row */}
            <div className="flex gap-8 mb-8">
              {[
                { value: "3+", label: "Projects" },
                { value: "5+", label: "Months exp." },
                { value: "8.2", label: "CGPA" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="text-2xl font-bold text-cyan-400 font-display"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-6 py-2.5 rounded bg-cyan-400 text-navy-950 font-semibold text-sm hover:bg-cyan-300 transition-all duration-200 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                style={{ color: "#020818", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-2.5 rounded border border-cyan-400/40 text-cyan-400 text-sm font-medium hover:bg-cyan-400/10 transition-all duration-200"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Get in touch →
              </a>
            </div>
          </div>

          {/* Right: Chart visual */}
          <div className="hidden md:block">
            <div className="relative rounded-2xl border border-cyan-400/15 bg-navy-900/40 p-6 backdrop-blur-sm">
              {/* Window bar */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-3 font-mono text-xs text-slate-500">
                  fraud_analysis.ipynb
                </span>
              </div>

              <ChartSVG />

              {/* Mini stat cards */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { label: "Fraud rate detected", value: "2.7%", up: false },
                  { label: "Transactions analyzed", value: "71K+", up: true },
                  { label: "Model accuracy", value: "94.2%", up: true },
                  { label: "Anomalies flagged", value: "1,903", up: false },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-navy-800/60 rounded-lg p-3 border border-cyan-400/10"
                  >
                    <div className="text-xs text-slate-500 mb-1">{s.label}</div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-mono font-semibold text-sm">
                        {s.value}
                      </span>
                      <span
                        className={`text-xs ${s.up ? "text-green-400" : "text-red-400"}`}
                      >
                        {s.up ? "↑" : "↓"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="border-t border-b border-cyan-400/10 py-3 ticker-wrap">
        <div className="ticker-content">
          {tickerDouble.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4 mr-8">
              <span className="text-cyan-400/40 font-mono text-xs">◆</span>
              <span className="text-slate-500 text-xs font-mono tracking-wider uppercase">
                {item}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
