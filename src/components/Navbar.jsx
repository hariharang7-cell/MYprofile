import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

export default function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionIds = NAV_LINKS.map((item) => item.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [location.pathname]);

  const currentActiveSection = location.pathname !== '/' ? 'projects' : activeSection;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F5F0]/90 dark:bg-[#111111]/90 backdrop-blur-md border-b border-[#E3DFD6] dark:border-[#2A2A2D]'
          : 'bg-[#F7F5F0]/60 dark:bg-[#111111]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* Top Electric Blue Scroll Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#0057FF] dark:bg-[#3B82F6]"
      />

      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between"
      >
        {/* Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display font-bold text-sm sm:text-base tracking-[0.08em] uppercase text-[#141414] dark:text-[#F4F2ED] hover:opacity-80 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] rounded"
        >
          HARIHARAN G<span className="text-[#0057FF] dark:text-[#3B82F6]">.</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = currentActiveSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0057FF] dark:text-[#3B82F6]'
                    : 'text-[#57534E] hover:text-[#141414] dark:text-[#A1A1AA] dark:hover:text-[#F4F2ED]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="editorial-nav-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute left-3.5 right-3.5 bottom-1 h-[1.5px] bg-[#0057FF] dark:bg-[#3B82F6]"
                  />
                )}
              </button>
            );
          })}

          <div className="ml-3 pl-3 border-l border-[#E3DFD6] dark:border-[#2A2A2D]">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="p-2 rounded-lg border border-[#E3DFD6] dark:border-[#2A2A2D] bg-white dark:bg-[#18181A] text-[#141414] dark:text-[#F4F2ED] hover:border-[#0057FF] dark:hover:border-[#3B82F6] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="p-2 rounded-lg border border-[#E3DFD6] dark:border-[#2A2A2D] bg-white dark:bg-[#18181A] text-[#141414] dark:text-[#F4F2ED]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg border border-[#E3DFD6] dark:border-[#2A2A2D] bg-white dark:bg-[#18181A] text-[#141414] dark:text-[#F4F2ED]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#F7F5F0] dark:bg-[#111111] border-b border-[#E3DFD6] dark:border-[#2A2A2D]"
          >
            <div className="px-5 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = currentActiveSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0057FF]/10 text-[#0057FF] dark:text-[#3B82F6]'
                        : 'text-[#57534E] dark:text-[#A1A1AA] hover:text-[#141414] dark:hover:text-[#F4F2ED]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
