"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Send,
  Github,
  Linkedin,
  Instagram,
  MessageSquare,
  Loader2,
  ArrowUpRight,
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

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setStatusMessage("Message sent successfully! I'll be in touch soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatusMessage(
          data.error || "Oops! Something went wrong. Please try again."
        );
      }
    } catch (err) {
      console.error("Contact Form Error:", err);
      setStatusMessage(
        "Message failed to send. Please check your connection or email me directly."
      );
    } finally {
      setLoading(false);
    }
  };

  const isError =
    statusMessage !== null &&
    (statusMessage.includes("Oops") ||
      statusMessage.includes("Error") ||
      statusMessage.includes("failed"));

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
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
            <span className="mono-label">Get in Touch</span>
            <h2 className="heading-textured font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-silk">
              Let&apos;s Collaborate
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#52525b] max-w-md leading-relaxed">
            Have a product idea, engineering role, or collaboration in mind?
            Send a message and let&apos;s build something lasting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Cool Zinc Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 min-w-0 rounded-2xl bg-[#f4f4f5] p-5 sm:p-8 space-y-6"
          >
            <a
              href="mailto:akinyemioluwaseunjunior@gmail.com"
              className="flex items-start justify-between gap-3 group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white shrink-0 flex items-center justify-center">
                  <Mail size={17} className="text-[#09090b]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a] mb-0.5">
                    Direct Email
                  </p>
                  <p className="text-sm font-semibold text-[#09090b] break-all group-hover:text-[#52525b] transition-colors">
                    akinyemioluwaseunjunior@gmail.com
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={15}
                className="text-[#71717a] shrink-0 mt-1"
              />
            </a>

            <div className="h-px bg-black/6" />

            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white shrink-0 flex items-center justify-center">
                <Phone size={17} className="text-[#09090b]" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a] mb-0.5">
                  Telephone
                </p>
                <div className="space-y-0.5 font-mono text-sm text-[#09090b] break-words">
                  <p>+234 705 650 1913</p>
                  <p>+234 707 123 8658</p>
                </div>
              </div>
            </div>

            <div className="h-px bg-black/6" />

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                Social Channels
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    label: "LinkedIn",
                    icon: <Linkedin size={16} />,
                    href: "https://www.linkedin.com/in/akinyemi-oluwatosin-95519130b/",
                  },
                  {
                    label: "GitHub",
                    icon: <Github size={16} />,
                    href: "https://github.com/Lamidev",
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
                    label: "WhatsApp",
                    icon: <MessageSquare size={16} />,
                    href: "https://wa.me/2347056501913",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-2 rounded-xl bg-white hover:bg-[#09090b] hover:text-white text-[#27272a] flex flex-col items-center justify-center gap-1.5 transition-colors min-w-0"
                  >
                    {social.icon}
                    <span className="font-mono text-[10px] truncate max-w-full">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Clean Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="lg:col-span-7 min-w-0 rounded-2xl border border-black/8 bg-white p-5 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#52525b]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full rounded-xl bg-[#fafafa] border border-black/8 text-[#09090b] px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-[#09090b] transition-colors placeholder:text-[#a1a1aa]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#52525b]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    className="w-full rounded-xl bg-[#fafafa] border border-black/8 text-[#09090b] px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-[#09090b] transition-colors placeholder:text-[#a1a1aa]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#52525b]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry / Engineering Role"
                  required
                  className="w-full rounded-xl bg-[#fafafa] border border-black/8 text-[#09090b] px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-[#09090b] transition-colors placeholder:text-[#a1a1aa]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#52525b]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, and goals..."
                  required
                  className="w-full rounded-xl bg-[#fafafa] border border-black/8 text-[#09090b] px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-[#09090b] transition-colors placeholder:text-[#a1a1aa] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-mono-primary w-full py-3.5 justify-center"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
                  </>
                )}
              </button>
            </form>

            {statusMessage && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-5 p-3.5 rounded-xl text-center text-xs font-medium ${
                  isError
                    ? "bg-red-50 text-red-700"
                    : "bg-[#f4f4f5] text-[#09090b]"
                }`}
              >
                {statusMessage}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
