import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Link2, Music2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';

const MOOD_PRESETS = [
  {
    name: 'Calm',
    note: 'Soft ambient tones & relaxed listening flow',
  },
  {
    name: 'Energetic',
    note: 'Upbeat tempo curation for active sessions',
  },
  {
    name: 'Focus',
    note: 'Distraction-free mood selections for deep work',
  },
  {
    name: 'Happy',
    note: 'Bright, uplifting selections tailored to user mood',
  },
];

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState(MOOD_PRESETS[0]);

  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center px-5 pt-28 text-center">
        <h1 className="font-display text-2xl font-bold text-[#141414] dark:text-[#F4F2ED] mb-3">
          Project Not Found
        </h1>
        <p className="text-[#57534E] dark:text-[#A1A1AA] mb-6">
          The requested project overview could not be found.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#141414] text-[#F7F5F0] dark:bg-[#F4F2ED] dark:text-[#111111]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  return (
    <main className="pt-28 pb-20 px-5 sm:px-8 max-w-4xl mx-auto">
      <button
        type="button"
        onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA] hover:text-[#0057FF] dark:hover:text-[#3B82F6] mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Projects</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="editorial-card rounded-2xl p-6 sm:p-10 space-y-8"
      >
        <div className="space-y-4">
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

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED]">
            {project.title}
          </h1>
        </div>

        <div className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#57534E] dark:text-[#A1A1AA]">
            Project Overview
          </h2>
          <p className="text-base sm:text-lg text-[#3D3A36] dark:text-[#D4D4D8] leading-[1.75]">
            {project.description}
          </p>
        </div>

        {/* Interactive Mood Selector Concept */}
        <div className="rounded-xl p-6 bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-display text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
              Interactive Mood Selection Preview
            </h3>
            <span className="font-mono text-xs text-[#57534E] dark:text-[#A1A1AA]">
              UI Concept
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {MOOD_PRESETS.map((mood) => {
              const active = selectedMood.name === mood.name;
              return (
                <button
                  key={mood.name}
                  type="button"
                  onClick={() => setSelectedMood(mood)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0057FF] text-white border-[#0057FF] dark:bg-[#3B82F6] dark:border-[#3B82F6]'
                      : 'bg-white dark:bg-[#18181A] border-[#E3DFD6] dark:border-[#2A2A2D] text-[#57534E] dark:text-[#A1A1AA] hover:border-[#0057FF]'
                  }`}
                >
                  {mood.name}
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#18181A] border border-[#E3DFD6] dark:border-[#2A2A2D]">
            <p className="font-display text-sm font-bold text-[#141414] dark:text-[#F4F2ED]">
              Selected Mood: {selectedMood.name}
            </p>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] mt-1">
              {selectedMood.note}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E3DFD6] dark:border-[#2A2A2D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 text-sm text-[#57534E] dark:text-[#A1A1AA]">
            <Link2 className="w-4 h-4 text-[#0057FF] dark:text-[#3B82F6] shrink-0" />
            <span>
              External repository and live deployment URL will be linked once published.
            </span>
          </div>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="px-4 py-2.5 rounded-lg font-mono text-xs bg-[#F1EEE7] dark:bg-[#222226] text-[#57534E] dark:text-[#A1A1AA] cursor-not-allowed shrink-0"
          >
            URL Pending
          </button>
        </div>
      </motion.div>
    </main>
  );
}
