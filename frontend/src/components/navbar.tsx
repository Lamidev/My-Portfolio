"use client";

import { useState, useEffect, type RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavBarProps {
  scrollToSection: (ref: RefObject<HTMLDivElement | null>) => void;
  aboutRef: RefObject<HTMLDivElement | null>;
  projectsRef: RefObject<HTMLDivElement | null>;
  motionRef: RefObject<HTMLDivElement | null>;
  skillsRef: RefObject<HTMLDivElement | null>;
  contactRef: RefObject<HTMLDivElement | null>;
}

export default function NavBar({
  scrollToSection,
  aboutRef,
  projectsRef,
  motionRef,
  skillsRef,
  contactRef,
}: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("about");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = [
        { id: "about", ref: aboutRef },
        { id: "projects", ref: projectsRef },
        { id: "motion", ref: motionRef },
        { id: "skills", ref: skillsRef },
        { id: "contact", ref: contactRef },
      ];

      const current = sections.find((section) => {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });

      if (current) setActiveLink(current.id);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [aboutRef, projectsRef, motionRef, skillsRef, contactRef]);

  const navLinks = [
    { name: "About", id: "about", ref: aboutRef },
    { name: "Work", id: "projects", ref: projectsRef },
    { name: "Motion", id: "motion", ref: motionRef },
    { name: "Skills", id: "skills", ref: skillsRef },
    { name: "Contact", id: "contact", ref: contactRef },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(17,17,19,0.06)]"
          : "bg-white/75 backdrop-blur-md"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Clean Brand Wordmark */}
        <button
          type="button"
          onClick={() => scrollToSection(aboutRef)}
          className="flex items-center gap-2.5 cursor-pointer text-left group"
        >
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#09090b]">
            Lamidev<span className="text-[#71717a]">.</span>
          </span>
        </button>

        {/* Airy Borderless Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeLink === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.ref)}
                className={`relative py-1 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#09090b]"
                    : "text-[#71717a] hover:text-[#09090b]"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-[#09090b]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Pill CTA & Clean Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSection(contactRef)}
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full bg-[#111113] text-white hover:bg-[#27272a] transition-colors cursor-pointer"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            className="md:hidden p-2 -mr-2 text-[#09090b] hover:text-[#52525b] transition-colors cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-white border-b border-black/8 overflow-hidden shadow-lg"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      scrollToSection(link.ref);
                      setIsOpen(false);
                    }}
                    className={`py-3 px-3 rounded-xl text-left text-base font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#f4f4f5] text-[#09090b]"
                        : "text-[#52525b] hover:bg-[#fafafa] hover:text-[#09090b]"
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  scrollToSection(contactRef);
                  setIsOpen(false);
                }}
                className="mt-3 btn-mono-primary w-full justify-center"
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
