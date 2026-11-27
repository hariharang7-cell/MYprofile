import { motion } from 'framer-motion';

export default function SectionHeading({ indexNumber, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-12 md:mb-14 pb-8 border-b border-[#E3DFD6] dark:border-[#2A2A2D] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end"
    >
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3 mb-3">
          {indexNumber && (
            <span className="font-mono text-xs font-medium text-[#0057FF] dark:text-[#3B82F6]">
              {indexNumber}
            </span>
          )}
          <span className="h-px w-6 bg-[#D6D1C6] dark:bg-[#3A3A3F]" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#57534E] dark:text-[#A1A1AA]">
            {eyebrow}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#141414] dark:text-[#F4F2ED]">
          {title}
        </h2>
      </div>

      {subtitle && (
        <p className="lg:col-span-5 text-sm sm:text-base text-[#57534E] dark:text-[#A1A1AA] leading-relaxed lg:text-right">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
