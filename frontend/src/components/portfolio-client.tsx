"use client";

import { useRef, type RefObject } from "react";
import NavBar from "./navbar";
import HeroSection from "./hero-section";
import ProjectsSection from "./projects-section";
import MotionSection from "./motion-section";
import SkillsSection from "./skills-section";
import ContactSection from "./contact-section";
import Footer from "./footer";

export default function PortfolioClient() {
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const projectsRef = useRef<HTMLDivElement | null>(null);
  const motionRef = useRef<HTMLDivElement | null>(null);
  const skillsRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (ref: RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-white text-[#09090b] relative overflow-x-clip">
      {/* Subtle Paper / Film-Grain Surface Texture */}
      <div className="film-grain-overlay" aria-hidden="true" />

      <NavBar
        scrollToSection={scrollToSection}
        aboutRef={aboutRef}
        projectsRef={projectsRef}
        motionRef={motionRef}
        skillsRef={skillsRef}
        contactRef={contactRef}
      />

      <main>
        <div ref={aboutRef}>
          <HeroSection
            scrollToSection={scrollToSection}
            projectsRef={projectsRef}
            contactRef={contactRef}
          />
        </div>

        <div ref={projectsRef}>
          <ProjectsSection />
        </div>

        <div ref={motionRef}>
          <MotionSection />
        </div>

        <div ref={skillsRef}>
          <SkillsSection />
        </div>

        <div ref={contactRef}>
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
