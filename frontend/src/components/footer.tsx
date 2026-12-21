"use client";

import { Github, Linkedin, Instagram, Twitter, Mail, ArrowUp } from "lucide-react";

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

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#fafafa] border-t border-black/6 pt-12 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-black/6">
          <div className="space-y-2 max-w-sm">
            <span className="font-display text-xl font-extrabold tracking-tight text-[#09090b] block">
              Lamidev<span className="text-[#71717a]">.</span>
            </span>
            <p className="text-sm text-[#52525b] leading-relaxed">
              Full-Stack Software Engineer building scalable fintech, SaaS, and
              e-commerce products with Next.js &amp; TypeScript.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#52525b]">
            {["About", "Projects", "Motion", "Skills", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-[#111113] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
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
              {
                label: "X",
                icon: <Twitter size={16} />,
                href: "https://x.com/Lamibadboy",
              },
              {
                label: "Email",
                icon: <Mail size={16} />,
                href: "mailto:akinyemioluwaseunjunior@gmail.com",
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-white hover:bg-[#111113] hover:text-white text-[#4a4a52] flex items-center justify-center transition-colors shadow-[0_1px_4px_rgba(17,17,19,0.05)]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78756e]">
          <p>
            &copy; {new Date().getFullYear()} Akinyemi Oluwatosin (Lamidev). All
            rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-medium text-[#52525b] hover:text-[#111113] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
