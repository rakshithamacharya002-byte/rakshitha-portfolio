"use client";
import { useEffect, useRef } from "react";

const experiences = [
  {
    role: "Data Analyst Intern",
    company: "QSpiders Global",
    period: "Feb 2026 – Present",
    duration: "5 months",
    location: "Bengaluru, Karnataka · On-site",
    type: "Internship",
    highlights: [
      "Wrote complex SQL queries — joins, aggregations, subqueries, and CTEs — to extract and manipulate structured data across production datasets.",
      "Conducted exploratory data analysis (EDA) using Python (Pandas, NumPy), including outlier detection via IQR and Z-Score methods.",
      "Built and maintained Power BI dashboards for KPI tracking, trend analysis, and stakeholder reporting, designed for regular refresh cycles.",
      "Applied advanced Excel techniques — Pivot Tables, VLOOKUP/XLOOKUP, INDEX-MATCH, Power Query — for data transformation and validation.",
      "Practiced end-to-end data workflows: ingestion → cleaning → analysis → visualization → reporting.",
      "Gained exposure to real-world data quality standards, anomaly detection protocols, and business SOP documentation.",
    ],
    tools: [
      "Python",
      "SQL (MySQL)",
      "Power BI",
      "Microsoft Excel",
      "Pandas",
      "NumPy",
      "EDA",
      "Data Cleaning",
    ],
  },
];

const certifications = [
  {
    name: "Data Analysis with Python",
    issuer: "IBM",
    date: "Oct 2025",
    color: "#60a5fa",
  },
  {
    name: "Data Analyst Essentials",
    issuer: "Cisco Networking Academy",
    date: "Aug 2025",
    color: "#22d3ee",
  },
  {
    name: "Data Analytics Program",
    issuer: "Deloitte Australia · Forage",
    date: "May 2025",
    color: "#818cf8",
  },
  {
    name: "SQL Certificate",
    issuer: "IBM · Cognitive Class",
    date: "2025",
    color: "#34d399",
  },
];

export default function Experience() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cyan-400/60 tracking-widest uppercase">
            03 — Experience & Certifications
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/20 to-transparent" />
        </div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Left: Experience */}
          <div className="md:col-span-3 reveal">
            <h2
              className="text-2xl font-bold text-white mb-8"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Where I&apos;ve worked
            </h2>

            {experiences.map((exp) => (
              <div
                key={exp.company}
                className="relative pl-6 border-l border-cyan-400/20"
              >
                {/* Timeline dot */}
                <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full border-2 border-cyan-400 bg-navy-950" />

                <div className="card-hover rounded-xl border border-cyan-400/10 bg-navy-900/40 p-6 mb-6">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3
                        className="text-white font-bold text-lg"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-cyan-400 text-sm font-medium">
                          {exp.company}
                        </span>
                        <span className="text-slate-600 text-xs">·</span>
                        <span className="text-slate-500 text-xs">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-400 text-xs font-mono">
                        {exp.period}
                      </div>
                      <div className="text-cyan-400/60 text-xs mt-0.5">
                        {exp.duration}
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-500 text-xs mb-4 flex items-center gap-1">
                    <span>📍</span> {exp.location}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400 text-xs mt-0.5 flex-shrink-0">
                          ›
                        </span>
                        <span className="text-slate-400 text-xs leading-relaxed">
                          {h}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Tools */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tools.map((t) => (
                      <span
                        key={t}
                        className="skill-badge text-xs px-2 py-0.5 rounded font-mono text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Certifications */}
          <div className="md:col-span-2 reveal" style={{ transitionDelay: "0.2s" }}>
            <h2
              className="text-2xl font-bold text-white mb-8"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Certifications
            </h2>

            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="card-hover rounded-xl border border-cyan-400/10 bg-navy-900/40 p-4 flex items-start gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-lg"
                    style={{ background: `${cert.color}18` }}
                  >
                    🏅
                  </div>
                  <div>
                    <div
                      className="text-white text-sm font-semibold"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {cert.name}
                    </div>
                    <div className="text-slate-500 text-xs mt-0.5">
                      {cert.issuer}
                    </div>
                    <div
                      className="text-xs mt-1 font-mono"
                      style={{ color: cert.color }}
                    >
                      Issued {cert.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div className="mt-6 rounded-xl border border-indigo-400/15 bg-indigo-400/5 p-5">
              <div className="text-xs text-slate-500 font-mono mb-3 uppercase tracking-wider">
                Education
              </div>
              <div className="text-white font-semibold text-sm mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                AJ Institute of Engineering & Technology
              </div>
              <div className="text-slate-400 text-xs mb-1">
                B.E — Electrical, Electronics & Communication
              </div>
              <div className="text-slate-500 text-xs mb-3">Nov 2022 – May 2026</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-navy-800 rounded-full h-1.5">
                  <div className="bg-gradient-to-r from-cyan-400 to-indigo-400 h-1.5 rounded-full" style={{ width: "82%" }} />
                </div>
                <span className="text-cyan-400 text-xs font-mono font-bold">8.2 / 10</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
