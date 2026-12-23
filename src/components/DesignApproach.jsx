import { motion } from 'framer-motion';
import { DESIGN_PRINCIPLES } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function DesignApproach() {
  return (
    <section
      id="approach"
      className="relative border-t border-[#F4F1EC]/[0.08] bg-[#0D0D10] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9BC91]">
              03 — Design Approach
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#F4F1EC]">
              Principles that guide my{' '}
              <span className="font-serif italic font-normal text-[#D9BC91]">process.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="text-[15px] leading-[1.7] text-[#9C978E] lg:col-span-5"
          >
            Good interface work feels effortless because the fundamentals are respected. These six
            areas shape how I plan layouts, write components, and evaluate every screen I build.
          </motion.p>
        </div>

        {/* Hairline 2×3 Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#F4F1EC]/10 bg-[#F4F1EC]/[0.06] sm:grid-cols-2 lg:grid-cols-3 gap-[1px]">
          {DESIGN_PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.05 * idx, ease: EASE }}
              className="group relative flex flex-col justify-between bg-[#0F0F13] p-7 transition-colors duration-400 hover:bg-[#141419] sm:p-8"
            >
              {/* Subtle top gold hover hairline */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[1px] origin-left scale-x-0 bg-[#D9BC91]/70 transition-transform duration-500 group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9BC91]/85">
                  {item.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#F4F1EC]/15 transition-colors duration-300 group-hover:bg-[#D9BC91]"
                />
              </div>

              <div className="mt-10">
                <h3 className="font-display text-[21px] font-medium tracking-[-0.02em] text-[#F4F1EC]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#9C978E]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
