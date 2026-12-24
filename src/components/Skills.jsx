import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  FlaskConical,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

const ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  testing: FlaskConical,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-[#F4F1EC]/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9BC91]">
              04 — Technical Skills
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#F4F1EC]">
              Full-stack foundation, shaped by{' '}
              <span className="font-serif italic font-normal text-[#D9BC91]">UI craft.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="text-[15px] leading-[1.7] text-[#9C978E] lg:col-span-5"
          >
            Hands-on experience across frontend, backend APIs, and databases helps me build working
            products end to end—while keeping my focus sharp on clean interfaces, clarity, and
            thoughtful user experience.
          </motion.p>
        </div>

        {/* Asymmetric Bento Skill Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[group.id] || Code2;
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.05 * idx, ease: EASE }}
                className={`glass-panel glass-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-7 ${group.span}`}
              >
                {/* Top animated champagne hairline on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#D9BC91]/90 via-[#E7D3B3]/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />

                {/* Subtle ambient corner glow for Frontend card */}
                {group.highlight && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#D9BC91]/[0.08] blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
                  />
                )}

                <div className="relative">
                  {/* Card Meta Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#D9BC91]/85">
                        {group.index}
                      </span>
                      <h3 className="mt-2 font-display text-[21px] font-medium tracking-[-0.02em] text-[#F4F1EC] sm:text-[22px]">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#9C978E]">
                        {group.subtitle}
                      </p>
                    </div>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4F1EC]/10 bg-[#F4F1EC]/[0.03] text-[#D9BC91] transition-all duration-300 group-hover:border-[#D9BC91]/40 group-hover:bg-[#D9BC91]/[0.08]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                  </div>

                  {/* Primary Skill Pills */}
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center rounded-full border border-[#F4F1EC]/12 bg-[#141418]/90 px-4 py-2 font-display text-[13.5px] font-medium tracking-[-0.01em] text-[#F4F1EC]/92 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9BC91]/55 hover:bg-[#D9BC91]/[0.1] hover:text-[#F4F1EC]">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Optional Secondary Row (for AI Developer Tools) */}
                  {group.secondaryItems && (
                    <div className="mt-5 border-t border-[#F4F1EC]/[0.08] pt-5">
                      <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6760]">
                        <Sparkles className="h-3 w-3 text-[#D9BC91]/80" />
                        <span>{group.secondaryLabel}</span>
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {group.secondaryItems.map((tool) => (
                          <li key={tool}>
                            <span className="inline-flex items-center rounded-full border border-[#D9BC91]/20 bg-[#D9BC91]/[0.05] px-3.5 py-1.5 font-mono text-[12px] tracking-[0.01em] text-[#E7D3B3] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9BC91]/55 hover:bg-[#D9BC91]/[0.12] hover:text-[#F4F1EC]">
                              {tool}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Subtle UI/UX Bridge Callout on Frontend Card */}
                {group.highlight && (
                  <div className="relative mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#F4F1EC]/[0.08] pt-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D9BC91]" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#9C978E]">
                      Where engineering meets my interest in UI/UX design
                    </span>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
