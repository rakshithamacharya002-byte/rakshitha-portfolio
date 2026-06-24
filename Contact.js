"use client";
import { useEffect, useRef } from "react";

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const links = [
    {
      label: "Email",
      value: "rakshithamacharya2@gmail.com",
      href: "mailto:rakshithamacharya2@gmail.com",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: "Phone",
      value: "+91 87920 86513",
      href: "tel:+918792086513",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      value: "Rakshitha Acharya",
      href: "https://linkedin.com/in/rakshitha-acharya",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cyan-400/60 tracking-widest uppercase">
            05 — Contact
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/20 to-transparent" />
        </div>

        <div ref={ref} className="reveal">
          <div className="max-w-2xl">
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Let&apos;s build something
              <br />
              <span className="gradient-text">data-driven.</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-10 max-w-lg">
              I&apos;m actively seeking full-time Data Analyst roles and internships
              where I can contribute from day one. If you have a dataset that
              needs answers, I&apos;d love to talk.
            </p>

            {/* Contact cards */}
            <div className="space-y-3 mb-10">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === "LinkedIn" ? "_blank" : undefined}
                  rel={link.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl border border-cyan-400/10 bg-navy-900/40 hover:border-cyan-400/30 hover:bg-navy-900/70 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400/20 transition-colors">
                    {link.icon}
                  </div>
                  <div>
                    <div className="text-slate-500 text-xs font-mono">{link.label}</div>
                    <div className="text-white text-sm font-medium group-hover:text-cyan-400 transition-colors">
                      {link.value}
                    </div>
                  </div>
                  <div className="ml-auto text-slate-600 group-hover:text-cyan-400 transition-colors">
                    →
                  </div>
                </a>
              ))}
            </div>

            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-400/20 bg-green-400/5">
              <div className="w-2 h-2 rounded-full bg-green-400 dot-pulse" />
              <span className="text-green-400 text-xs font-mono">
                Open to full-time & internship opportunities
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative max-w-6xl mx-auto px-6 mt-20 pt-8 border-t border-cyan-400/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs text-slate-600">
            <span className="text-cyan-400/40">{"// "}</span>Rakshitha M · Data Analyst
          </span>
          <span className="text-slate-700 text-xs font-mono">
            Built with Next.js & Tailwind CSS
          </span>
        </div>
      </div>
    </section>
  );
}
