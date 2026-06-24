"use client";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: "🧹",
      title: "Data Wrangling",
      desc: "Proficient in handling missing values, duplicates, outlier detection (IQR/Z-Score), and multi-source normalization across datasets with 200K+ rows.",
    },
    {
      icon: "📊",
      title: "Visual Storytelling",
      desc: "Build stakeholder-ready dashboards in Power BI and Tableau — not just visually clean, but structured to answer the right business question for the right audience.",
    },
    {
      icon: "🧠",
      title: "Analytical Thinking",
      desc: "IBM-certified in Data Analysis with Python. Approach every problem with both technical rigor and business context — from EDA to actionable recommendations.",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="reveal">
          {/* Section label */}
          <div className="flex items-center gap-3 mb-12">
            <span className="font-mono text-xs text-cyan-400/60 tracking-widest uppercase">
              01 — About
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/20 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <h2
                className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Not just charts —
                <br />
                <span className="gradient-text">answers.</span>
              </h2>
              <div className="space-y-4 text-slate-400 text-sm leading-relaxed">
                <p>
                  I&apos;m a final-year Electrical & Electronics Engineering student
                  at AJ Institute of Engineering and Technology, Mangaluru —
                  and a data analyst who spent the last year building expertise
                  the hard way: with real datasets, real problems, and real
                  tools.
                </p>
                <p>
                  At QSpiders Global, I worked across the full data stack —
                  writing complex SQL queries, cleaning raw datasets in Python,
                  and designing Power BI dashboards for KPI tracking and
                  stakeholder reporting. I&apos;ve analyzed everything from credit
                  card fraud patterns to restaurant ordering behavior across
                  16,000 records.
                </p>
                <p>
                  I&apos;m not here to just describe data. I want to make it
                  drive decisions.
                </p>
              </div>

              {/* Cert badges */}
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "IBM Data Analysis with Python",
                  "Cisco Data Analyst Essentials",
                  "Deloitte Data Analytics",
                  "IBM SQL Certificate",
                ].map((cert) => (
                  <span
                    key={cert}
                    className="text-xs px-3 py-1 rounded-full border border-indigo-400/30 text-indigo-300 bg-indigo-400/5"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: highlight cards */}
            <div className="space-y-4">
              {highlights.map((h, i) => (
                <div
                  key={h.title}
                  className="card-hover rounded-xl border border-cyan-400/10 bg-navy-900/40 p-5 backdrop-blur-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl mt-0.5">{h.icon}</span>
                    <div>
                      <h3
                        className="text-white font-semibold mb-2 text-sm"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {h.title}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {h.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Education */}
              <div className="rounded-xl border border-cyan-400/10 bg-navy-900/40 p-5 mt-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded bg-cyan-400/10 flex items-center justify-center text-sm">
                    🎓
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">
                      AJ Institute of Engineering & Technology
                    </div>
                    <div className="text-slate-500 text-xs">
                      B.E — Electronics & Communication · 2022–2026
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex-1 bg-navy-800 rounded-full h-1.5">
                    <div
                      className="bg-cyan-400 h-1.5 rounded-full"
                      style={{ width: "82%" }}
                    />
                  </div>
                  <span className="text-cyan-400 text-xs font-mono">
                    8.2 CGPA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
