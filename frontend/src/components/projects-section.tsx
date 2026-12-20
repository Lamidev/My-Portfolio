"use client";

import { motion } from "framer-motion";
import ProjectCard from "./project-card";
import { PROJECTS } from "@/data/portfolio-data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Clean Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12"
        >
          <div className="space-y-2">
            <span className="mono-label">Selected Work</span>
            <h2 className="heading-textured font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-silk">
              Featured Projects
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#52525b] max-w-md leading-relaxed">
            Production fintech, SaaS, e-commerce, and educational platforms
            shipped with Next.js, TypeScript, and Node.js.
          </p>
        </motion.div>

        {/* Compact Responsive 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
