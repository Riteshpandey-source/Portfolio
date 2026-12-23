import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import { PROJECTS, PROJECT_FILTERS } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function SelectedWork({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Filters */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F4F1EC]/10 pb-10 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9BC91]">
              02 — Selected Work
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#F4F1EC]">
              Real projects, live on the{' '}
              <span className="font-serif italic font-normal text-[#D9BC91]">web.</span>
            </h2>
            <p className="mt-4 max-w-[560px] text-[15px] leading-[1.7] text-[#9C978E]">
              Every preview below is captured directly from the live deployed website. Each entry
              reflects only verified features, visible interface details, and confirmed repository
              technologies.
            </p>
          </motion.div>

          {/* Discipline Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#F4F1EC]/10 bg-[#111114]/90 p-1.5 self-start lg:self-end"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91] ${
                    isActive ? 'text-[#09090B]' : 'text-[#9C978E] hover:text-[#F4F1EC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F4F1EC]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Case Study Stack */}
        <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="glass-panel group relative overflow-hidden rounded-[28px] p-5 sm:p-7 lg:p-9 transition-colors duration-500 hover:border-[#D9BC91]/28"
                >
                  {/* Soft ambient project tint behind card */}
                  <div
                    className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: project.surfaceTint }}
                    aria-hidden="true"
                  />

                  <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Screenshot Showcase Frame */}
                    <div
                      className={`lg:col-span-7 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect ${project.title} case study details`}
                        className="group/shot relative block w-full overflow-hidden rounded-2xl border border-[#F4F1EC]/12 bg-[#0D0D10] text-left shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
                      >
                        {/* Minimal Browser Chrome Bar */}
                        <div className="flex items-center justify-between border-b border-[#F4F1EC]/[0.08] bg-[#141418] px-4 py-2.5">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EC]/15" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EC]/15" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EC]/15" />
                          </div>
                          <span className="truncate px-3 font-mono text-[10.5px] tracking-[0.04em] text-[#9C978E]">
                            {project.displayUrl}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6760]">
                            Live
                          </span>
                        </div>

                        {/* Actual Live Screenshot */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0D10]">
                          <img
                            src={project.images[0].src}
                            alt={project.images[0].alt}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.035]"
                          />
                          {/* Hover overlay badge */}
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#09090B]/35 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover/shot:opacity-100">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EC]/25 bg-[#09090B]/85 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F1EC] shadow-2xl">
                              <Eye className="h-3.5 w-3.5 text-[#D9BC91]" />
                              Inspect Case Study
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>

                    {/* Details Column */}
                    <div
                      className={`flex flex-col justify-between lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        {/* Meta Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9BC91]">
                            <span>{project.index}</span>
                            <span className="h-px w-5 bg-[#D9BC91]/40" aria-hidden="true" />
                            <span>{project.categoryLabel}</span>
                          </span>
                          <span className="rounded-full border border-[#F4F1EC]/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9C978E]">
                            {project.year}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#F4F1EC]">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 font-serif italic text-[20px] text-[#D9BC91]/90">
                          {project.subtitle}
                        </p>

                        {/* Description */}
                        <p className="mt-5 text-[15px] leading-[1.7] text-[#9C978E]">
                          {project.summary}
                        </p>

                        {/* Verified Contribution */}
                        <div className="mt-5 rounded-xl border border-[#F4F1EC]/[0.08] bg-[#F4F1EC]/[0.02] p-3.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#6B6760]">
                            Verified Contribution
                          </p>
                          <p className="mt-1 text-[13px] leading-[1.6] text-[#F4F1EC]/85">
                            {project.contribution}
                          </p>
                        </div>

                        {/* Verified Technologies */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#F4F1EC]/10 bg-[#111114]/90 px-3 py-1 font-mono text-[10.5px] tracking-[0.04em] text-[#F4F1EC]/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-2 rounded-full bg-[#F4F1EC] px-5 py-2.5 text-[13.5px] font-semibold text-[#09090B] transition-colors duration-300 hover:bg-[#D9BC91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
                        >
                          <span>View Live Project</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EC]/16 bg-[#F4F1EC]/[0.03] px-5 py-2.5 text-[13.5px] font-medium text-[#F4F1EC] transition-colors duration-300 hover:border-[#D9BC91]/55 hover:bg-[#F4F1EC]/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
                        >
                          <span>Details</span>
                        </button>

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EC]/14 text-[#9C978E] transition-colors duration-300 hover:border-[#D9BC91]/60 hover:text-[#F4F1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
