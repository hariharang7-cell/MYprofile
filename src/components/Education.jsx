import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { EDUCATION_ITEMS } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-t border-[#E3DFD6] dark:border-[#2A2A2D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          indexNumber="02"
          eyebrow="Education"
          title="Academic Timeline"
          subtitle="Structured progression from secondary schooling to postgraduate computer applications."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Thin Swiss Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-[#D6D1C6] dark:bg-[#2E2E32]"
          />

          <div className="space-y-6">
            {EDUCATION_ITEMS.map((item, idx) => {
              const isPursuing = item.status === 'Pursuing';
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="relative"
                >
                  {/* Node */}
                  <span
                    className={`absolute -left-6 sm:-left-10 top-7 w-[15px] h-[15px] sm:w-[23px] sm:h-[23px] rounded-full border flex items-center justify-center ${
                      isPursuing
                        ? 'bg-[#0057FF] border-[#0057FF] dark:bg-[#3B82F6] dark:border-[#3B82F6]'
                        : 'bg-[#F7F5F0] dark:bg-[#111111] border-[#B8B2A6] dark:border-[#3F3F46]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isPursuing ? 'bg-white' : 'bg-[#57534E] dark:bg-[#A1A1AA]'
                      }`}
                    />
                  </span>

                  <div className="editorial-card rounded-2xl p-6 sm:p-7 hover:border-[#0057FF]/60 dark:hover:border-[#3B82F6]/60 transition-colors">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-3 flex flex-wrap md:flex-col items-start gap-2">
                        <span className="font-mono text-xs sm:text-sm font-medium text-[#141414] dark:text-[#F4F2ED]">
                          {item.duration}
                        </span>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                            isPursuing
                              ? 'bg-[#0057FF]/10 text-[#0057FF] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6]'
                              : 'bg-[#F1EEE7] dark:bg-[#222226] text-[#57534E] dark:text-[#A1A1AA]'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <div className="md:col-span-6">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#141414] dark:text-[#F4F2ED]">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA]">
                          {item.institution}
                        </p>
                      </div>

                      <div className="md:col-span-3 md:text-right">
                        <span className="inline-block px-3.5 py-2 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] font-mono text-xs sm:text-sm font-medium text-[#141414] dark:text-[#F4F2ED]">
                          {item.scoreLabel}: {item.scoreValue}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
