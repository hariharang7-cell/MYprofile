import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { LANGUAGES, PERSONAL_INFO, SOFT_SKILLS } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 border-t border-[#E3DFD6] dark:border-[#2A2A2D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          indexNumber="01"
          eyebrow="About"
          title="Background & Direction"
          subtitle="Combining academic computer applications rigor with hands-on software and frontend engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Large Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#141414] dark:text-[#F4F2ED]">
              Pursuing MCA with a focus on{' '}
              <span className="text-[#0057FF] dark:text-[#3B82F6]">
                thoughtful interfaces
              </span>{' '}
              and dependable code.
            </h3>

            <div className="editorial-card rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-sm pb-3 border-b border-[#E3DFD6] dark:border-[#2A2A2D]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                  Institution
                </span>
                <span className="font-medium text-right text-[#141414] dark:text-[#F4F2ED]">
                  KAHE, Coimbatore
                </span>
              </div>
              <div className="flex items-center justify-between text-sm pb-3 border-b border-[#E3DFD6] dark:border-[#2A2A2D]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                  Location
                </span>
                <span className="font-medium text-right text-[#141414] dark:text-[#F4F2ED]">
                  {PERSONAL_INFO.location}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-mono text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                  Languages
                </span>
                <span className="font-medium text-right text-[#141414] dark:text-[#F4F2ED]">
                  {LANGUAGES.map((l) => l.name).join(' · ')}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Introduction & Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-5 text-base sm:text-lg text-[#3D3A36] dark:text-[#D4D4D8] leading-[1.75]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-[#E3DFD6] dark:border-[#2A2A2D]">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#57534E] dark:text-[#A1A1AA] mb-3.5">
                Core Personal Strengths
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium editorial-card text-[#141414] dark:text-[#F4F2ED]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
