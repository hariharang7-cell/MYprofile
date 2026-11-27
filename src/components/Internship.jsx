import { motion } from 'framer-motion';
import { Building2, Calendar, Clock, Terminal } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { INTERNSHIP_DATA } from '../data/portfolioData';

export default function Internship() {
  return (
    <section
      id="internship"
      className="py-16 sm:py-24 border-t border-[#E3DFD6] dark:border-[#2A2A2D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          indexNumber="04"
          eyebrow="Experience"
          title="Internship"
          subtitle="Practical foundation in Python programming, debugging, and structured problem solving."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="editorial-card rounded-2xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Meta */}
            <div className="lg:col-span-4 space-y-4 lg:pr-6 lg:border-r border-[#E3DFD6] dark:border-[#2A2A2D]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0057FF]/10 text-[#0057FF] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6] font-mono text-xs font-medium">
                <Terminal className="w-3.5 h-3.5" />
                <span>Python Internship</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141414] dark:text-[#F4F2ED]">
                {INTERNSHIP_DATA.title}
              </h3>

              <div className="space-y-2.5 text-sm text-[#57534E] dark:text-[#A1A1AA]">
                <p className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-[#0057FF] dark:text-[#3B82F6] mt-0.5 shrink-0" />
                  <span>{INTERNSHIP_DATA.organization}</span>
                </p>
                <p className="flex items-center gap-2 font-mono text-xs">
                  <Calendar className="w-4 h-4 text-[#0057FF] dark:text-[#3B82F6] shrink-0" />
                  <span>{INTERNSHIP_DATA.date}</span>
                </p>
                <p className="flex items-center gap-2 font-mono text-xs">
                  <Clock className="w-4 h-4 text-[#0057FF] dark:text-[#3B82F6] shrink-0" />
                  <span>Duration: {INTERNSHIP_DATA.duration}</span>
                </p>
              </div>
            </div>

            {/* Right Description */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-4 text-base sm:text-lg text-[#3D3A36] dark:text-[#D4D4D8] leading-[1.75]">
                {INTERNSHIP_DATA.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-[#E3DFD6] dark:border-[#2A2A2D]">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#57534E] dark:text-[#A1A1AA] mb-3">
                  Key Concepts Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {INTERNSHIP_DATA.concepts.map((concept) => (
                    <span
                      key={concept}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] text-[#141414] dark:text-[#F4F2ED]"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
