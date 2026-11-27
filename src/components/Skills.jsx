import { motion } from 'framer-motion';
import { Coffee, Atom, Layout, Database, Server, Monitor } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILL_ITEMS } from '../data/portfolioData';

const SKILL_ICONS = {
  java: Coffee,
  react: Atom,
  frontend: Layout,
  mysql: Database,
  mongodb: Server,
  windows: Monitor,
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-[#E3DFD6] dark:border-[#2A2A2D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          indexNumber="03"
          eyebrow="Capabilities"
          title="Technical Skills"
          subtitle="Core languages, frontend frameworks, databases, and tools in my development workflow."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SKILL_ITEMS.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] || Layout;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#0057FF]/60 dark:hover:border-[#3B82F6]/60 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-11 h-11 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] flex items-center justify-center text-[#0057FF] dark:text-[#3B82F6]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E] dark:text-[#A1A1AA]">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#141414] dark:text-[#F4F2ED]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    {skill.description}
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
