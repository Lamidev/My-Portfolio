"use client";

import type { RefObject } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Instagram,
  Download,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

interface HeroSectionProps {
  scrollToSection: (ref: RefObject<HTMLDivElement | null>) => void;
  projectsRef: RefObject<HTMLDivElement | null>;
  contactRef: RefObject<HTMLDivElement | null>;
}

export default function HeroSection({
  scrollToSection,
  projectsRef,
  contactRef,
}: HeroSectionProps) {
  const highlights = [
    { label: "Engineering Stack", value: "Next.js · TypeScript · Node · PostgreSQL" },
    { label: "Motion & AI Video", value: "Motion Studio · Google Veo 3.1 · Blender" },
    { label: "Location", value: "Lagos, Nigeria — Remote" },
  ];

  return (
    <section
      id="about"
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden bg-white"
    >
      {/* Subtle Cool Zinc Radial Wash */}
      <div
        className="absolute right-0 top-0 w-[340px] h-[340px] sm:w-[560px] sm:h-[560px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(244, 244, 245, 0.9) 0%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 relative z-10">
        {/* Responsive Editorial Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Main Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 min-w-0">
            {/* Mobile Compact Profile Header (visible below lg) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex lg:hidden items-center gap-4"
            >
              <div className="relative shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#f4f4f5] ring-2 ring-[#e4e4e7] ring-offset-2 ring-offset-white shadow-sm">
                  <img
                    src="/images/lamidev-portrait.jpg"
                    alt="Akinyemi Oluwatosin"
                    className="w-full h-full object-cover object-center saturate-[0.94] contrast-[1.03]"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              </div>

              <div className="min-w-0">
                <p className="font-display text-base sm:text-lg font-bold text-[#09090b] leading-tight break-words">
                  Akinyemi Oluwatosin
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#71717a] mt-0.5 leading-snug break-words">
                  Full-Stack Engineer &amp; AI Video Director
                </p>
              </div>
            </motion.div>

            {/* Desktop Clean Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="hidden lg:inline-flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#71717a]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span>Akinyemi Oluwatosin · Full-Stack Engineer &amp; AI Video Director</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="heading-textured font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-[2.1rem] sm:text-5xl lg:text-[3.35rem] xl:text-[3.9rem]"
            >
              <span className="block text-ink-silk">Software that scales.</span>
              <span className="block text-graphite-silk">Visuals that sell.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-lg text-[#4a4a52] leading-relaxed max-w-xl"
            >
              Full-Stack TypeScript Developer &amp; AI Video Director with 2+
              years of experience shipping production fintech, SaaS, and
              e-commerce platforms with{" "}
              <span className="text-[#111113] font-medium">
                Next.js, Node.js, PostgreSQL &amp; MongoDB
              </span>{" "}
              — plus high-converting motion graphics &amp; AI commercials
              created with{" "}
              <span className="text-[#111113] font-medium">
                Motion Studio &amp; Google Veo 3.1
              </span>
              .
            </motion.p>

            {/* Responsive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollToSection(projectsRef)}
                className="btn-mono-primary group"
              >
                <span>View Selected Work</span>
                <ArrowDownRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>

              <a
                href="/cv/Akinyemi_Oluwatosin_FullStack_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-mono-soft group"
              >
                <span>Download CV</span>
                <Download
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={() => scrollToSection(contactRef)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-[#52525b] hover:text-[#111113] transition-colors cursor-pointer"
              >
                Start a Project
                <ArrowUpRight size={15} />
              </button>
            </motion.div>

            {/* Clean Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1"
            >
              {[
                {
                  label: "GitHub",
                  icon: <Github size={16} />,
                  href: "https://github.com/Lamidev",
                },
                {
                  label: "LinkedIn",
                  icon: <Linkedin size={16} />,
                  href: "https://www.linkedin.com/in/akinyemi-oluwatosin-95519130b/",
                },
                {
                  label: "Instagram",
                  icon: <Instagram size={16} />,
                  href: "https://www.instagram.com/thisslami/",
                },
                {
                  label: "TikTok",
                  icon: <TikTokIcon size={16} />,
                  href: "https://www.tiktok.com/@thisslami?_r=1&_t=ZS-9COeAYJmSuY",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#6e6b64] hover:text-[#111113] transition-colors"
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Editorial Portrait Composition (Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="relative max-w-[380px] ml-auto">
              {/* Cool Zinc Offset Backdrop Layer */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 w-full h-full rounded-[2rem] bg-[#f4f4f5]"
              />

              {/* Main Cropped Editorial Portrait */}
              <div className="relative rounded-[2rem] overflow-hidden aspect-square bg-[#e4e4e7] shadow-[0_24px_60px_-24px_rgba(9,9,11,0.22)] group">
                <img
                  src="/images/lamidev-portrait.jpg"
                  alt="Akinyemi Oluwatosin working on his laptop"
                  className="w-full h-full object-cover object-center saturate-[0.92] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle Vignette for Text Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/55 via-transparent to-transparent pointer-events-none" />

                {/* Floating Glass Caption Pill */}
                <div className="absolute bottom-4 left-4 right-4 px-3.5 py-2.5 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-between gap-2 shadow-sm">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#09090b] leading-tight truncate">
                      Akinyemi Oluwatosin
                    </p>
                    <p className="font-mono text-[10px] text-[#71717a] truncate">
                      Lagos, NG · Remote
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f4f4f5] font-mono text-[10px] text-[#27272a]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Open
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Cool Zinc Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 p-5 sm:p-6 rounded-2xl bg-[#f4f4f5]"
        >
          {highlights.map((item) => (
            <div key={item.label} className="space-y-1 min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-[#09090b] break-words">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
