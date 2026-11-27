import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Disc3, Headphones, Music2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROJECTS_DATA } from '../data/portfolioData';

function EditorialMusicPreview() {
  const bars = [28, 52, 38, 68, 46, 76, 56, 36, 64, 44, 72, 40];

  return (
    <div className="relative h-full min-h-[290px] rounded-2xl bg-[#141414] text-[#F7F5F0] p-6 sm:p-8 flex flex-col justify-between overflow-hidden border border-[#2A2A2D]">
      {/* Subtle architectural grid lines inside preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(247,245,240,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,245,240,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 font-mono text-[11px] uppercase tracking-wider text-[#F7F5F0]">
          <Headphones className="w-3.5 h-3.5 text-[#3B82F6]" />
          <span>Mood Player UI</span>
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="text-[#3B82F6]"
        >
          <Disc3 className="w-6 h-6" />
        </motion.div>
      </div>

      {/* Equalizer Spectrum */}
      <div className="relative z-10 my-8 flex items-end justify-center gap-2 h-28">
        {bars.map((height, i) => (
          <motion.span
            key={i}
            animate={{
              height: [
                `${Math.max(22, height * 0.45)}%`,
                `${height}%`,
                `${Math.max(24, height * 0.55)}%`,
              ],
            }}
            transition={{
              duration: 1.35 + (i % 4) * 0.25,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
              delay: i * 0.08,
            }}
            className={`w-2.5 sm:w-3 rounded-sm ${
              i % 3 === 0 ? 'bg-[#0057FF]' : 'bg-[#F7F5F0]/85'
            }`}
          />
        ))}
      </div>

      {/* Mood Chips */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/10">
        <div className="flex flex-wrap gap-1.5">
          {['Calm', 'Focus', 'Energetic', 'Happy'].map((mood, idx) => (
            <span
              key={mood}
              className={`px-2.5 py-1 rounded-md font-mono text-[11px] ${
                idx === 0
                  ? 'bg-[#0057FF] text-white'
                  : 'bg-white/10 text-[#D4D4D8]'
              }`}
            >
              {mood}
            </span>
          ))}
        </div>
        <span className="font-mono text-[11px] text-[#A1A1AA]">47 Days</span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-[#E3DFD6] dark:border-[#2A2A2D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          indexNumber="05"
          eyebrow="Selected Work"
          title="Projects"
          subtitle="Applied web development focused on clean interaction and user-centered customization."
        />

        <div className="space-y-8">
          {PROJECTS_DATA.map((project) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="group editorial-card rounded-2xl p-6 sm:p-8 lg:p-10 hover:border-[#0057FF]/60 dark:hover:border-[#3B82F6]/60 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Visual Image / UI Preview */}
                <div className="lg:col-span-6">
                  <EditorialMusicPreview />
                </div>

                {/* Editorial Details */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0057FF]/10 text-[#0057FF] dark:bg-[#3B82F6]/15 dark:text-[#3B82F6] font-mono text-xs font-medium">
                      <Music2 className="w-3.5 h-3.5" />
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] font-mono text-xs text-[#57534E] dark:text-[#A1A1AA]">
                      <Clock className="w-3.5 h-3.5" />
                      Duration: {project.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED]">
                    {project.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#3D3A36] dark:text-[#D4D4D8] leading-[1.75]">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.verifiedAttributes.map((attr) => (
                      <span
                        key={attr}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] text-[#141414] dark:text-[#F4F2ED]"
                      >
                        {attr}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-[#141414] text-[#F7F5F0] dark:bg-[#F4F2ED] dark:text-[#111111] hover:bg-[#0057FF] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors"
                    >
                      <span>View Project Overview</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <span className="font-mono text-xs text-[#57534E] dark:text-[#A1A1AA]">
                      Live URL pending publication
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
