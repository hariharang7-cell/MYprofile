import { motion } from 'framer-motion';
import { Code2, ShieldCheck, Palette, Globe } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { AREAS_OF_INTEREST } from '../data/portfolioData';

const INTEREST_ICONS = {
  'software-dev': Code2,
  'cyber-security': ShieldCheck,
  'ui-ux': Palette,
  'web-dev': Globe,
};

export default function Interests() {
  return (
    <section
      id="interests"
      className="py-16 sm:py-24 border-t border-[#E3DFD6] dark:border-[#2A2A2D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          indexNumber="06"
          eyebrow="Areas of Interest"
          title="Focus & Exploration"
          subtitle="Disciplines where I continue learning, experimenting, and building practical understanding."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {AREAS_OF_INTEREST.map((interest, idx) => {
            const Icon = INTEREST_ICONS[interest.id] || Code2;
            return (
              <motion.div
                key={interest.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#0057FF]/60 dark:hover:border-[#3B82F6]/60 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-11 h-11 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] flex items-center justify-center text-[#0057FF] dark:text-[#3B82F6]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs text-[#57534E] dark:text-[#A1A1AA]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#141414] dark:text-[#F4F2ED]">
                    {interest.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    {interest.summary}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
