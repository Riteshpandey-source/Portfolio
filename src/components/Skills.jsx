import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-[#F4F1EC]/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9BC91]">
              04 — Skills &amp; Tools
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F4F1EC]">
              Honest toolkit, built through{' '}
              <span className="font-serif italic font-normal text-[#D9BC91]">shipping.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#9C978E]">
              A focused set of frontend and visual layout fundamentals that I actively use to turn
              ideas into responsive, maintainable web interfaces.
            </p>
          </motion.div>

          {/* Right Grouped Rows */}
          <div className="space-y-4 lg:col-span-8">
            {SKILL_GROUPS.map((group, gIdx) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.06 * gIdx, ease: EASE }}
                className="glass-panel rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F4F1EC]/[0.08] pb-4">
                  <h3 className="font-display text-[19px] font-medium tracking-[-0.015em] text-[#F4F1EC]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6B6760]">
                    {group.label}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group rounded-xl border border-[#F4F1EC]/[0.08] bg-[#F4F1EC]/[0.02] p-4 transition-all duration-300 hover:border-[#D9BC91]/35 hover:bg-[#F4F1EC]/[0.04]"
                    >
                      <p className="font-display text-[15.5px] font-medium text-[#F4F1EC] transition-colors group-hover:text-[#E7D3B3]">
                        {skill.name}
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#9C978E]">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
