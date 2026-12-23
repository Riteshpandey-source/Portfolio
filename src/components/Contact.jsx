import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#F4F1EC]/[0.08] bg-[#0B0B0E] pt-24 pb-10 sm:pt-32"
    >
      {/* Subtle bottom warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[#D9BC91]/[0.09] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9BC91]">
            05 — Get In Touch
          </p>
          <h2 className="mx-auto mt-5 max-w-[820px] font-display text-[clamp(2.3rem,5.6vw,4.9rem)] font-medium leading-[1.0] tracking-[-0.04em] text-[#F4F1EC]">
            Let&apos;s build something{' '}
            <span className="font-serif italic font-normal text-[#D9BC91]">thoughtful</span>{' '}
            together.
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[15.5px] leading-[1.7] text-[#9C978E]">
            Thank you for reviewing my portfolio for the placement opportunity at{' '}
            <span className="text-[#F4F1EC]">{PROFILE.targetCompany}</span>. I&apos;d love to
            connect, share more about my projects, and learn with your team.
          </p>
        </motion.div>

        {/* Contact Action Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="mx-auto mt-14 grid max-w-[960px] grid-cols-1 gap-4 md:grid-cols-3"
        >
          {/* LinkedIn */}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
          >
            <div className="flex items-center justify-between">
              <Linkedin className="h-5 w-5 text-[#D9BC91]" />
              <ArrowUpRight className="h-4 w-4 text-[#6B6760] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F1EC]" />
            </div>
            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6760]">
                Connect
              </p>
              <p className="mt-1 font-display text-[18px] font-medium text-[#F4F1EC]">LinkedIn</p>
              <p className="mt-1 truncate text-[12.5px] text-[#9C978E]">ritesh-pandey-038879295</p>
            </div>
          </a>

          {/* GitHub */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
          >
            <div className="flex items-center justify-between">
              <Github className="h-5 w-5 text-[#D9BC91]" />
              <ArrowUpRight className="h-4 w-4 text-[#6B6760] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F1EC]" />
            </div>
            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6760]">
                Explore Code
              </p>
              <p className="mt-1 font-display text-[18px] font-medium text-[#F4F1EC]">GitHub</p>
              <p className="mt-1 truncate text-[12.5px] text-[#9C978E]">@Riteshpandey-source</p>
            </div>
          </a>

          {/* Direct Email */}
          <div className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6 text-left">
            <div className="flex w-full items-center justify-between">
              <Mail className="h-5 w-5 text-[#D9BC91]" />
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F4F1EC]/12 bg-[#F4F1EC]/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9C978E] transition-colors hover:border-[#D9BC91]/55 hover:text-[#F4F1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#D9BC91]" />
                    <span className="text-[#D9BC91]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-8 block w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6760]">
                Direct Email
              </p>
              <p className="mt-1 inline-flex items-center gap-1 font-display text-[18px] font-medium text-[#F4F1EC] transition-colors group-hover:text-[#E7D3B3]">
                <span>Email Me</span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6760] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F1EC]" />
              </p>
              <p className="mt-1 truncate font-mono text-[11.5px] text-[#9C978E]">
                {PROFILE.email}
              </p>
            </a>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#F4F1EC]/[0.08] pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[13px] text-[#9C978E]">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.college}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6760]">
            Designed &amp; Built in {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
