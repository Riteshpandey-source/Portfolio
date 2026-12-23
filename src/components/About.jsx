import { motion } from 'framer-motion';
import { GraduationCap, Layers, MapPin, Compass } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FACTS = [
  {
    icon: GraduationCap,
    label: 'Degree',
    value: 'B.Tech Information Technology',
    sub: PROFILE.college,
  },
  {
    icon: Compass,
    label: 'Graduation',
    value: `Class of ${PROFILE.graduationYear}`,
    sub: 'Seeking UI/UX & Frontend roles',
  },
  {
    icon: Layers,
    label: 'Interest Areas',
    value: 'UI Layout & Usability',
    sub: 'Visual hierarchy & responsive web',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Jaipur, Rajasthan',
    sub: 'India · Open to relocation/hybrid',
  },
];

const MARQUEE_WORDS = [
  'Visual Hierarchy',
  'Responsive Layouts',
  'Usability First',
  'Component Consistency',
  'Clean Typography',
  'Accessible Interfaces',
  'Frontend Craft',
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      {/* Subtle full-width editorial divider marquee */}
      <div className="mb-20 overflow-hidden border-y border-[#F4F1EC]/[0.08] bg-[#111114]/60 py-4 sm:mb-28">
        <div className="marquee-track">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <div key={idx} className="flex items-center">
              <span className="px-7 font-display text-[13px] uppercase tracking-[0.22em] text-[#9C978E]">
                {word}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9BC91]/70" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Label Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9BC91]">
              01 — About Me
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl">
              Curious about how{' '}
              <span className="font-serif italic font-normal text-[#D9BC91]">interfaces</span>{' '}
              think and feel.
            </h2>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <p className="font-display text-[clamp(1.35rem,2.4vw,1.95rem)] font-normal leading-[1.42] tracking-[-0.02em] text-[#F4F1EC]/95">
              I&apos;m a B.Tech IT student at JECRC Foundation, Jaipur, learning and building at the
              intersection of <span className="text-[#D9BC91]">UI design</span> and{' '}
              <span className="text-[#D9BC91]">frontend development</span>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 text-[15.5px] leading-[1.75] text-[#9C978E] sm:grid-cols-2">
              <p>
                What draws me most to digital product work is clarity—how thoughtful typography,
                balanced spacing, and logical navigation can make a portal, brand site, or
                interactive web experience feel calm and intuitive to use.
              </p>
              <p>
                Rather than separating design from code, I learn by building live projects directly
                in the browser—observing how layouts behave across screen sizes, sharpening visual
                hierarchy, and iterating on usability details as a growing designer and developer.
              </p>
            </div>

            {/* Structured Fact Cards */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FACTS.map((fact, idx) => {
                const Icon = fact.icon;
                return (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.06 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="glass-panel glass-panel-hover group rounded-2xl p-5"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6B6760]">
                        {fact.label}
                      </span>
                      <Icon className="h-4 w-4 text-[#D9BC91]/80 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <p className="mt-3 font-display text-[17px] font-medium tracking-[-0.015em] text-[#F4F1EC]">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-[13px] text-[#9C978E]">{fact.sub}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
