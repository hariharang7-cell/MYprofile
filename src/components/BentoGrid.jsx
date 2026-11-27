import { motion } from 'framer-motion';
import { Award, Calendar, Code2, ShieldCheck } from 'lucide-react';
import { BENTO_CARDS } from '../data/portfolioData';

const BENTO_ICONS = {
  cgpa: Award,
  timeline: Calendar,
  'tech-focus': Code2,
  interests: ShieldCheck,
};

export default function BentoGrid() {
  return (
    <section aria-label="Key Highlights Bento Grid" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#57534E] dark:text-[#A1A1AA]">
            00 / Snapshot
          </span>
          <span className="font-mono text-xs text-[#57534E] dark:text-[#A1A1AA]">
            Academic &amp; Technical Overview
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {BENTO_CARDS.map((card, idx) => {
            const Icon = BENTO_ICONS[card.id] || Code2;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`${card.span} rounded-2xl p-6 sm:p-7 transition-all duration-200 ${
                  card.accent
                    ? 'bg-[#0057FF] text-white border border-[#0046CC] shadow-sm'
                    : 'editorial-card hover:border-[#0057FF]/60 dark:hover:border-[#3B82F6]/60'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                      card.accent ? 'text-white/80' : 'text-[#57534E] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {card.label}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                      card.accent
                        ? 'bg-white/15 border-white/25 text-white'
                        : 'bg-[#F7F5F0] dark:bg-[#111111] border-[#E3DFD6] dark:border-[#2A2A2D] text-[#0057FF] dark:text-[#3B82F6]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>

                <div
                  className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mb-2 ${
                    card.accent ? 'text-white' : 'text-[#141414] dark:text-[#F4F2ED]'
                  }`}
                >
                  {card.headline}
                </div>

                <h3
                  className={`text-sm sm:text-base font-semibold mb-1.5 ${
                    card.accent ? 'text-white' : 'text-[#141414] dark:text-[#F4F2ED]'
                  }`}
                >
                  {card.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed ${
                    card.accent ? 'text-white/85' : 'text-[#57534E] dark:text-[#A1A1AA]'
                  }`}
                >
                  {card.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
