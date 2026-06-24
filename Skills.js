"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Languages & Querying",
    icon: "⌨️",
    color: "#22d3ee",
    skills: [
      { name: "Python", level: 85 },
      { name: "SQL / MySQL", level: 90 },
      { name: "Pandas", level: 85 },
      { name: "NumPy", level: 80 },
    ],
  },
  {
    category: "BI & Visualization",
    icon: "📊",
    color: "#818cf8",
    skills: [
      { name: "Power BI", level: 85 },
      { name: "Tableau", level: 80 },
      { name: "Excel Dashboards", level: 90 },
      { name: "Matplotlib / Seaborn", level: 75 },
    ],
  },
  {
    category: "Analytics & Methods",
    icon: "🧮",
    color: "#34d399",
    skills: [
      { name: "Exploratory Data Analysis", level: 88 },
      { name: "Data Cleaning", level: 92 },
      { name: "Statistical Analysis", level: 80 },
      { name: "Feature Engineering", level: 78 },
    ],
  },
  {
    category: "Tools & Workflow",
    icon: "🛠️",
    color: "#f59e0b",
    skills: [
      { name: "Microsoft Excel", level: 90 },
      { name: "Power Query", level: 82 },
      { name: "KPI Reporting", level: 85 },
      { name: "Business Intelligence", level: 80 },
    ],
  },
];

const allBadges = [
  "Data Wrangling",
  "Anomaly Detection",
  "IQR / Z-Score",
  "Pivot Tables",
  "VLOOKUP / XLOOKUP",
  "Dashboard Development",
  "Trend Analysis",
  "Market Segmentation",
  "Funnel Analysis",
  "Data Storytelling",
  "Data Modelling",
  "Business Context",
];

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            // Animate bars
            e.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
              const target = bar.dataset.level;
              setTimeout(() => {
                bar.style.width = `${target}%`;
              }, 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 graph-bg opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cyan-400/60 tracking-widest uppercase">
            04 — Skills
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/20 to-transparent" />
        </div>

        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          The analyst&apos;s <span className="gradient-text">toolkit.</span>
        </h2>
        <p className="text-slate-400 text-sm mb-12 max-w-lg">
          Every skill below has been applied on real datasets — not just listed.
        </p>

        {/* Skill grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className="reveal card-hover rounded-xl border border-cyan-400/10 bg-navy-900/40 p-6"
              style={{ transitionDelay: `${gi * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xl">{group.icon}</span>
                <h3
                  className="text-white font-semibold text-sm"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {group.category}
                </h3>
              </div>

              <div className="space-y-3.5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400 text-xs">{skill.name}</span>
                      <span
                        className="text-xs font-mono"
                        style={{ color: group.color }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-navy-800 rounded-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full rounded-full transition-all duration-1000 ease-out"
                        data-level={skill.level}
                        style={{
                          width: "0%",
                          background: `linear-gradient(90deg, ${group.color} 0%, ${group.color}80 100%)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional skills badges */}
        <div className="reveal rounded-xl border border-cyan-400/10 bg-navy-900/40 p-6">
          <div className="text-xs text-slate-500 font-mono mb-4 uppercase tracking-wider">
            Additional Competencies
          </div>
          <div className="flex flex-wrap gap-2">
            {allBadges.map((badge) => (
              <span key={badge} className="skill-badge text-xs px-3 py-1.5 rounded-lg text-slate-300 font-mono cursor-default">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
