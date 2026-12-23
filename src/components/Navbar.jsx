import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jaipurTime, setJaipurTime] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setJaipurTime(formatted.toUpperCase());
      } catch {
        setJaipurTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#D9BC91] origin-left z-50 pointer-events-none"
      />

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between rounded-full transition-all duration-500 ${
              scrolled
                ? 'border border-[#F4F1EC]/14 bg-[#0B0B0E]/88 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.95)]'
                : 'px-1 py-1'
            }`}
          >
            {/* Brand mark */}
            <a
              href="#top"
              className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91] rounded-full pr-2"
              aria-label="Ritesh Pandey home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F1EC]/18 bg-[#F4F1EC]/[0.05] font-serif italic text-[17px] tracking-tight text-[#F4F1EC] transition-colors duration-300 group-hover:border-[#D9BC91]/60 group-hover:text-[#D9BC91]">
                {PROFILE.monogram}
              </span>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-display text-[13px] font-medium tracking-[-0.01em] text-[#F4F1EC]">
                  {PROFILE.name}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9C978E]">
                  Jaipur · {jaipurTime || 'IST'}
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-1 rounded-full border border-[#F4F1EC]/[0.08] bg-[#F4F1EC]/[0.025] p-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-full px-4 py-1.5 text-[12.5px] font-medium tracking-[0.01em] text-[#9C978E] transition-colors duration-200 hover:bg-[#F4F1EC]/[0.08] hover:text-[#F4F1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EC] px-4 py-2 text-[12.5px] font-semibold text-[#09090B] transition-colors duration-300 hover:bg-[#D9BC91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BC91]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EC]/15 bg-[#F4F1EC]/[0.04] text-[#F4F1EC] transition-colors hover:border-[#D9BC91]/50"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#09090B]/98 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline justify-between border-b border-[#F4F1EC]/10 py-4"
                >
                  <span className="font-display text-4xl font-medium tracking-[-0.03em] text-[#F4F1EC] transition-colors group-hover:text-[#D9BC91]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#6B6760]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9C978E]">
                {PROFILE.college} · Class of {PROFILE.graduationYear}
              </p>
              <div className="flex gap-4">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#F4F1EC] underline decoration-[#D9BC91]/60 underline-offset-4"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#F4F1EC] underline decoration-[#D9BC91]/60 underline-offset-4"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
