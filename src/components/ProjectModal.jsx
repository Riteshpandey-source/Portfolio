import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    setActiveImgIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const activeImage = project?.images[activeImgIndex] || project?.images[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[980px] flex-col overflow-hidden rounded-[26px] border border-[#F4F1EC]/14 bg-[#0F0F13] shadow-[0_40px_100px_-25px_rgba(0,0,0,0.95)]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-[#F4F1EC]/10 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9BC91]">
                  {project.index} / {project.categoryLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F1EC]/15 text-[#9C978E] transition-colors hover:border-[#D9BC91]/60 hover:text-[#F4F1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <div>
                <h2
                  id="case-study-title"
                  className="font-display text-3xl font-medium tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 font-serif italic text-xl text-[#D9BC91]">
                  {project.subtitle}
                </p>
              </div>

              {/* Screenshot Viewer */}
              {activeImage && (
                <div className="mt-6">
                  <div className="overflow-hidden rounded-2xl border border-[#F4F1EC]/12 bg-[#09090B]">
                    <div className="flex items-center justify-between border-b border-[#F4F1EC]/[0.08] bg-[#151519] px-4 py-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EC]/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EC]/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EC]/15" />
                      </div>
                      <span className="font-mono text-[10.5px] text-[#9C978E]">
                        {project.displayUrl}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D9BC91]">
                        Screenshot {activeImgIndex + 1}/{project.images.length}
                      </span>
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={activeImage.src}
                        alt={activeImage.alt}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[12.5px] text-[#9C978E]">{activeImage.caption}</p>
                    {project.images.length > 1 && (
                      <div className="flex items-center gap-2">
                        {project.images.map((img, i) => (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() => setActiveImgIndex(i)}
                            className={`rounded-full px-3 py-1 font-mono text-[10.5px] transition-colors ${
                              i === activeImgIndex
                                ? 'bg-[#D9BC91] text-[#09090B] font-medium'
                                : 'border border-[#F4F1EC]/14 text-[#9C978E] hover:text-[#F4F1EC]'
                            }`}
                          >
                            View {i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Overview & Verified Details */}
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="space-y-5 md:col-span-7">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6760]">
                      Verified Overview
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.75] text-[#F4F1EC]/90">
                      {project.detailedOverview}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6760]">
                      Observed Interface Highlights
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {project.verifiedHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#9C978E]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BC91]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6 md:col-span-5">
                  <div className="rounded-2xl border border-[#F4F1EC]/10 bg-[#F4F1EC]/[0.025] p-5">
                    <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6B6760]">
                      Verified Contribution
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#F4F1EC]/85">
                      {project.contribution}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6B6760]">
                      Verified Technologies
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#F4F1EC]/12 bg-[#141418] px-3 py-1 font-mono text-[11px] text-[#F4F1EC]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F4F1EC]/10 bg-[#121216] px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="text-[13px] font-medium text-[#9C978E] transition-colors hover:text-[#F4F1EC]"
              >
                Close Preview
              </button>

              <div className="flex flex-wrap items-center gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EC]/16 px-4 py-2 text-[13px] font-medium text-[#F4F1EC] transition-colors hover:border-[#D9BC91]/60"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Repo</span>
                  </a>
                )}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F4F1EC] px-5 py-2 text-[13px] font-semibold text-[#09090B] transition-colors hover:bg-[#D9BC91]"
                >
                  <span>Open Live Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
