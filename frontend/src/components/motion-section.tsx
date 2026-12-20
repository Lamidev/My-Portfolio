"use client";

import { motion } from "framer-motion";
import { Play, ArrowUpRight, Download, Film } from "lucide-react";
import { MOTION_REELS } from "@/data/portfolio-data";

export default function MotionSection() {
  return (
    <section
      id="motion"
      className="py-16 sm:py-24 bg-[#09090b] text-white relative overflow-hidden"
    >
      {/* Subtle Top Radial Highlight */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 -top-40 -translate-x-1/2 w-[680px] h-[360px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(9,9,11,0) 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
              <Film size={13} />
              <span>Motion Studio · AI Cinema</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Motion &amp; AI Cinema
            </h2>
          </div>

          <div className="space-y-3 max-w-md">
            <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
              Beyond shipping software, I built{" "}
              <span className="text-white font-medium">Motion Studio</span> — a
              custom video production system paired with{" "}
              <span className="text-white font-medium">
                Google Veo 3.1, Blender, ElevenLabs &amp; Suno
              </span>{" "}
              to direct high-converting launch films and commercials.
            </p>
            <a
              href="/cv/Akinyemi_Oluwatosin_AI_Video_Director_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-white/90 hover:text-white border border-white/15 hover:border-white/35 px-3.5 py-2 rounded-full transition-colors"
            >
              <Download size={13} />
              <span>AI Video Director CV</span>
            </a>
          </div>
        </motion.div>

        {/* Motion Studio Engine Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-8 p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
        >
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
              In-House Studio
            </p>
            <p className="text-sm font-semibold text-white mt-1 break-words">
              Motion Studio (Automated Video)
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
              AI Video &amp; Audio Stack
            </p>
            <p className="text-sm font-semibold text-white mt-1 break-words">
              Google Veo 3.1 · Blender · ElevenLabs · Suno
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
              Output &amp; Turnaround
            </p>
            <p className="text-sm font-semibold text-white mt-1 break-words">
              Vertical &amp; Widescreen MP4 · 24–36h Delivery
            </p>
          </div>
        </motion.div>

        {/* Responsive Reel Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MOTION_REELS.map((reel, idx) => (
            <motion.a
              key={reel.id}
              href={reel.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group flex flex-col justify-between min-w-0 p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/25 transition-all duration-300 ${
                reel.featured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a1a1aa]">
                    {reel.category}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 font-mono text-[10px] text-white/90 shrink-0">
                    {reel.format}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white group-hover:text-white transition-colors leading-snug break-words">
                      {reel.title}
                    </h3>
                    <p className="text-xs font-mono text-[#a1a1aa] mt-0.5 break-words">
                      {reel.subtitle}
                    </p>
                  </div>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#09090b] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Play size={14} className="fill-current ml-0.5" />
                  </div>
                </div>

                <p className="text-sm text-[#a1a1aa] leading-relaxed mt-4 break-words">
                  {reel.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {reel.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-0.5 rounded-full font-mono text-[10px] text-[#d4d4d8] bg-white/[0.06]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.1em] text-white shrink-0">
                  <span>Watch</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
