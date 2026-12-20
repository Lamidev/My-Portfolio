"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio-data";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const visibleTech = project.technologies.slice(0, 4);
  const extraCount = project.technologies.length - visibleTech.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      className="editorial-card group flex flex-col h-full overflow-hidden"
    >
      {/* Centered Uncropped Screenshot on Cool Zinc Gallery Stage */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-[#f4f4f5] p-2.5 sm:p-3"
      >
        <div className="bg-white rounded-xl aspect-[16/10] w-full flex items-center justify-center overflow-hidden shadow-[0_2px_10px_rgba(17,17,19,0.05)]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-contain object-center"
          />
        </div>
      </a>

      {/* Compact Card Body */}
      <div className="p-5 flex flex-col flex-grow justify-between gap-4 min-w-0">
        <div className="space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a] truncate min-w-0">
              {project.category.replace(" // ", " · ")}
            </span>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title}`}
              className="w-7 h-7 rounded-full bg-[#f4f4f5] group-hover:bg-[#09090b] group-hover:text-white text-[#09090b] flex items-center justify-center transition-colors shrink-0"
            >
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#09090b] leading-snug break-words">
              {project.title}
            </h3>
            <p className="text-xs text-[#71717a] mt-0.5 line-clamp-1">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm text-[#52525b] leading-relaxed line-clamp-3 break-words">
            {project.description}
          </p>
        </div>

        {/* Footer Tech Pills & Link */}
        <div className="pt-3 border-t border-black/6 space-y-3 mt-auto min-w-0">
          <div className="flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full font-mono text-[10px] text-[#52525b] bg-[#f4f4f5] max-w-full truncate"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="px-2 py-0.5 rounded-full font-mono text-[10px] text-[#71717a] bg-[#f4f4f5]">
                +{extraCount}
              </span>
            )}
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 max-w-full text-xs font-medium text-[#09090b] hover:text-[#52525b] transition-colors"
          >
            <span className="truncate">{project.displayUrl}</span>
            <ArrowUpRight size={13} className="shrink-0" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
