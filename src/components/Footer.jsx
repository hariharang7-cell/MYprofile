import { useLocation, useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (sectionId) => {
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
    <footer className="border-t border-[#E3DFD6] dark:border-[#2A2A2D] bg-[#F7F5F0] dark:bg-[#111111]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-base tracking-[0.08em] uppercase text-[#141414] dark:text-[#F4F2ED]">
              HARIHARAN G<span className="text-[#0057FF] dark:text-[#3B82F6]">.</span>
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA]">
              {PERSONAL_INFO.title}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="text-sm font-medium text-[#57534E] dark:text-[#A1A1AA] hover:text-[#0057FF] dark:hover:text-[#3B82F6] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-lg editorial-card text-[#141414] dark:text-[#F4F2ED] hover:border-[#0057FF] hover:text-[#0057FF] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-lg editorial-card text-[#141414] dark:text-[#F4F2ED] hover:border-[#0057FF] hover:text-[#0057FF] transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="p-2.5 rounded-lg editorial-card text-[#141414] dark:text-[#F4F2ED] hover:border-[#0057FF] hover:text-[#0057FF] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E3DFD6] dark:border-[#2A2A2D] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#57534E] dark:text-[#A1A1AA]">
          <p>&copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p>Designed &amp; Developed by {PERSONAL_INFO.name}</p>
        </div>
      </div>
    </footer>
  );
}
