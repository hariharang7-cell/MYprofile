import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';

export default function Hero() {
  const [resumeNote, setResumeNote] = useState('');

  const scrollToWork = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadResume = async () => {
    try {
      const response = await fetch(PERSONAL_INFO.resumePath, { method: 'HEAD' });
      if (response.ok) {
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumePath;
        link.download = 'Hariharan_G_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setResumeNote('Downloading Hariharan_G_Resume.pdf...');
      } else {
        setResumeNote('Resume PDF is not uploaded yet. Add resume.pdf to the public/ folder.');
      }
    } catch {
      setResumeNote('Unable to access resume.pdf at the moment.');
    }
    setTimeout(() => setResumeNote(''), 4000);
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 editorial-grid border-b border-[#E3DFD6] dark:border-[#2A2A2D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Swiss Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E3DFD6] dark:border-[#2A2A2D]"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#57534E] dark:text-[#A1A1AA]">
            <span className="w-2 h-2 rounded-full bg-[#0057FF] dark:bg-[#3B82F6]" />
            <span>{PERSONAL_INFO.heroNameLine}</span>
          </div>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#57534E] dark:text-[#A1A1AA]">
            <MapPin className="w-3.5 h-3.5 text-[#0057FF] dark:text-[#3B82F6]" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Oversized Typography */}
          <div className="lg:col-span-8 space-y-7">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-[-0.035em] leading-[0.98] text-[#141414] dark:text-[#F4F2ED]"
            >
              Building Digital{' '}
              <span className="text-[#0057FF] dark:text-[#3B82F6]">Experiences.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="space-y-4 max-w-2xl"
            >
              <p className="font-display text-lg sm:text-xl font-semibold text-[#141414] dark:text-[#F4F2ED]">
                {PERSONAL_INFO.title}
              </p>
              <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                {PERSONAL_INFO.heroDescription}
              </p>
            </motion.div>

            {/* Primary & Secondary Editorial Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-[#141414] text-[#F7F5F0] dark:bg-[#F4F2ED] dark:text-[#111111] hover:bg-[#0057FF] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm editorial-card text-[#141414] dark:text-[#F4F2ED] hover:border-[#0057FF] dark:hover:border-[#3B82F6] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#0057FF] dark:text-[#3B82F6]" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center gap-2 ml-0 sm:ml-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hariharan G GitHub Profile"
                  className="p-3.5 rounded-xl editorial-card text-[#141414] dark:text-[#F4F2ED] hover:border-[#0057FF] dark:hover:border-[#3B82F6] hover:text-[#0057FF] dark:hover:text-[#3B82F6] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hariharan G LinkedIn Profile"
                  className="p-3.5 rounded-xl editorial-card text-[#141414] dark:text-[#F4F2ED] hover:border-[#0057FF] dark:hover:border-[#3B82F6] hover:text-[#0057FF] dark:hover:text-[#3B82F6] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {resumeNote && (
              <p
                role="status"
                className="font-mono text-xs text-[#0057FF] dark:text-[#3B82F6]"
              >
                {resumeNote}
              </p>
            )}
          </div>

          {/* Right Column: Editorial Profile Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="lg:col-span-4"
          >
            <div className="editorial-card rounded-2xl p-4 sm:p-5">
              {/* Portrait Frame */}
              <div className="relative aspect-[4/4.4] rounded-xl bg-[#EFECE4] dark:bg-[#1E1E22] border border-[#E3DFD6] dark:border-[#2A2A2D] overflow-hidden">
                <img
                  src={profilePhoto}
                  alt="Hariharan G — MCA Student and Frontend Developer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              {/* Caption Footer */}
              <div className="pt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display font-bold text-sm text-[#141414] dark:text-[#F4F2ED]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#57534E] dark:text-[#A1A1AA]">
                    MCA Candidate · Coimbatore
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-md font-mono text-[11px] font-medium bg-[#0057FF]/10 text-[#0057FF] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6]">
                  2025–2027
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
