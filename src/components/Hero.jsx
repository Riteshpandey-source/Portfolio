import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32 lg:pt-36"
    >
      {/* Subtle animated ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-grid absolute inset-0 opacity-90" />
        <div className="aurora-a absolute -top-28 left-[12%] h-[420px] w-[420px] rounded-full bg-[#D9BC91]/[0.11] blur-[120px] sm:h-[560px] sm:w-[560px]" />
        <div className="aurora-b absolute bottom-[-10%] right-[8%] h-[380px] w-[380px] rounded-full bg-[#5B68A8]/[0.12] blur-[130px] sm:h-[500px] sm:w-[500px]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#09090B] to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
        {/* Status Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-8 flex flex-wrap items-center gap-3 sm:mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-2xl sm:rounded-full border border-[#D9BC91]/30 bg-[#D9BC91]/[0.07] px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.13em] text-[#E7D3B3]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9BC91] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D9BC91]" />
            </span>
            <span>Placement Portfolio · {PROFILE.targetCompany}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C978E]">
            <Sparkles className="h-3 w-3 text-[#D9BC91]" />
            B.Tech IT &apos;27 · JECRC Foundation
          </span>
        </motion.div>

        {/* Sculptural Editorial Headline */}
        <h1 className="max-w-[1160px] font-display text-[clamp(2.85rem,8.4vw,7.4rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#F4F1EC]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="block"
            >
              {PROFILE.headlineTop}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
              className="block"
            >
              {PROFILE.headlineMid}{' '}
              <span className="font-serif italic font-normal tracking-[-0.02em] text-[#D9BC91] sm:text-[1.06em]">
                {PROFILE.headlineAccent}
              </span>
            </motion.span>
          </span>
        </h1>

        {/* Intro + CTAs Grid */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 sm:mt-12 lg:mt-14 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: EASE }}
            className="max-w-[540px] text-[15.5px] leading-[1.7] text-[#9C978E] sm:text-[17px] lg:col-span-6"
          >
            I&apos;m <span className="font-medium text-[#F4F1EC]">{PROFILE.name}</span>, an
            aspiring <span className="text-[#F4F1EC]">UI/UX Designer &amp; Web Developer</span>{' '}
            pursuing B.Tech in Information Technology at JECRC Foundation, Jaipur. I enjoy turning
            everyday ideas into clean, responsive, and thoughtful web interfaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.44, ease: EASE }}
            className="flex flex-wrap items-center gap-3.5 lg:col-span-6 lg:justify-end"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4F1EC] px-7 py-3.5 text-[14px] font-semibold text-[#09090B] transition-all duration-300 hover:bg-[#D9BC91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#F4F1EC]/18 bg-[#F4F1EC]/[0.03] px-7 py-3.5 text-[14px] font-medium text-[#F4F1EC] backdrop-blur-md transition-all duration-300 hover:border-[#D9BC91]/55 hover:bg-[#F4F1EC]/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="h-4 w-4 text-[#D9BC91] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom editorial metadata strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="relative z-10 mx-auto mt-14 w-full max-w-[1360px] px-5 sm:mt-16 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-2 gap-4 border-t border-[#F4F1EC]/10 pt-5 sm:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6760]">
              Based In
            </p>
            <p className="mt-1 text-[13px] font-medium text-[#F4F1EC]/90">Jaipur, Rajasthan</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6760]">
              Education
            </p>
            <p className="mt-1 text-[13px] font-medium text-[#F4F1EC]/90">B.Tech IT · 2027</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6760]">
              Selected Work
            </p>
            <p className="mt-1 text-[13px] font-medium text-[#F4F1EC]/90">04 Live Projects</p>
          </div>
          <div className="flex items-end justify-start sm:justify-end">
            <a
              href="#about"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C978E] transition-colors hover:text-[#D9BC91]"
            >
              <span>Scroll to explore</span>
              <span className="inline-block h-4 w-[1px] bg-[#D9BC91]/70 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
