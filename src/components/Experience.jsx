'use client'
import { motion } from 'framer-motion'
import { experiences } from '../data/portfolio'
import useScrollReveal from '../hooks/useScrollReveal'

const EXPERIENCE_COLORS = [
  'from-violet-600 to-sky-400',
  'from-pink-500 to-orange-400',
  'from-sky-500 to-indigo-500',
  'from-emerald-500 to-teal-400',
]

const EXPERIENCES = experiences.map((exp, idx) => ({
  period: exp.duration,
  role: exp.position,
  company: exp.company,
  desc: exp.description,
  tags: exp.skills,
  color: EXPERIENCE_COLORS[idx % EXPERIENCE_COLORS.length],
}))

function ExpItem({ item, index }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="relative grid grid-cols-[48px_1fr] gap-4 sm:gap-5"
    >
      {index < EXPERIENCES.length - 1 && (
        <div className="absolute left-[23px] top-12 h-[calc(100%-10px)] w-px bg-gray-200 dark:bg-gray-800" />
      )}

      <div
        className={`relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.color} text-sm font-black text-white shadow-lg`}
      >
        {index + 1}
      </div>

      <div className="pb-8 sm:pb-10">
        <span className="mb-1 block text-[11px] uppercase tracking-wider text-gray-400 dark:text-gray-500">
          {item.period}
        </span>
        <h3 className="mb-0.5 text-lg font-bold text-gray-900 dark:text-white">{item.role}</h3>
        <p className="mb-3 text-sm font-medium text-violet-500">{item.company}</p>
        <p className="mb-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{item.desc}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-[11px] text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const { ref: experienceRef, isInView: experienceInView } = useScrollReveal()

  return (
    <section id="experience" ref={experienceRef}
      className="bg-white px-4 py-16 sm:px-6 md:px-12 lg:px-16 dark:bg-[#0c0c14]">

      {/* Section header */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={experienceInView ? { opacity: 1, y: 0 } : {}}
        className="flex items-center gap-4 mb-12 max-w-3xl mx-auto">
        <span className="font-display font-bold text-xs tracking-widest text-violet-500 uppercase">02</span>
        <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight text-gray-900 dark:text-white">
          Experience
        </h2>
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
      </motion.div>

      <div className="max-w-3xl mx-auto ">
        {EXPERIENCES.map((item, i) => (
          <ExpItem key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}
