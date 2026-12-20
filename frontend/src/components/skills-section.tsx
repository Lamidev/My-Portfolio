"use client";

import { motion } from "framer-motion";
import {
  Layout,
  Server,
  CreditCard,
  Terminal,
  Film,
  Award,
  Briefcase,
} from "lucide-react";
import { SKILL_CATEGORIES, EXPERIENCE } from "@/data/portfolio-data";

const CATEGORY_ICONS = [
  <Layout key="layout" size={18} className="text-[#09090b]" />,
  <Server key="server" size={18} className="text-[#09090b]" />,
  <CreditCard key="payments" size={18} className="text-[#09090b]" />,
  <Terminal key="terminal" size={18} className="text-[#09090b]" />,
  <Film key="film" size={18} className="text-[#09090b]" />,
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24 bg-[#f4f4f5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12"
        >
          <div className="space-y-2">
            <span className="mono-label">Capabilities &amp; Experience</span>
            <h2 className="heading-textured font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-silk">
              Technical Mastery
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#52525b] max-w-md leading-relaxed">
            Full-stack TypeScript engineering across modern web interfaces,
            payment integrations, and optimized databases.
          </p>
        </motion.div>

        {/* Clean Soft-Rounded 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`bg-white rounded-2xl p-5 sm:p-7 min-w-0 shadow-[0_2px_12px_rgba(17,17,19,0.03)] ${
                idx === SKILL_CATEGORIES.length - 1 &&
                SKILL_CATEGORIES.length % 2 === 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3.5 mb-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#f4f4f5] flex items-center justify-center shrink-0">
                  {CATEGORY_ICONS[idx]}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#09090b] break-words min-w-0">
                  {cat.title}
                </h3>
              </div>

              <p className="text-sm text-[#52525b] leading-relaxed mb-5 break-words">
                {cat.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full font-mono text-[11px] text-[#27272a] bg-[#f4f4f5] hover:bg-[#09090b] hover:text-white transition-colors max-w-full break-words"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Work Experience & Certification */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717a]">
              <Briefcase size={14} />
              <span>Track Record</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#09090b]">
              Work Experience
            </h3>
            <p className="text-sm text-[#52525b] leading-relaxed">
              Proven impact improving load speeds by up to 40% and checkout
              conversion by 30% across live production platforms.
            </p>

            {/* Certification Card */}
            <div className="p-4 rounded-2xl bg-white flex items-start gap-3 shadow-[0_2px_10px_rgba(9,9,11,0.03)] min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#f4f4f5] flex items-center justify-center shrink-0">
                <Award size={17} className="text-[#09090b]" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                  Certification · 2025
                </p>
                <p className="text-sm font-semibold text-[#09090b] mt-0.5 break-words">
                  Full-Stack Web Development
                </p>
                <p className="text-xs text-[#52525b]">GoMyCode Nigeria</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4 min-w-0">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.company}-${item.role}`}
                className="p-5 sm:p-7 rounded-2xl bg-white space-y-4 min-w-0 shadow-[0_2px_12px_rgba(9,9,11,0.03)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0">
                  <div className="min-w-0">
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#09090b] break-words">
                      {item.role}
                    </h4>
                    <p className="text-xs font-mono text-[#71717a] mt-0.5 break-words">
                      {item.company}
                    </p>
                  </div>
                  <span className="self-start sm:self-auto shrink-0 font-mono text-[11px] px-3 py-1 rounded-full bg-[#f4f4f5] text-[#27272a]">
                    {item.period}
                  </span>
                </div>

                <ul className="space-y-2 text-sm text-[#4a4a52] leading-relaxed">
                  {item.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 min-w-0">
                      <span className="text-[#a1a1aa] mt-1 shrink-0">•</span>
                      <span className="min-w-0 break-words">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
