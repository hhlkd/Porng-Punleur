'use client'
import { motion } from 'framer-motion'
import { SKILLS, STATS } from '../data/skills'
import useScrollReveal from '../hooks/useScrollReveal'

function SkillBar({ name, level, index }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06 }}
      className="group">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{name}</span>
        <span className="text-xs text-gray-400">{level}%</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-sky-400"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 2,
            delay: index * 0.06 + 0.2,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const { ref: skillsRef, isInView: skillsInView } = useScrollReveal()

  return (
    <section id="skills" ref={skillsRef}
      className="border-y border-gray-100 bg-gray-50 px-4 py-16 sm:px-6 md:px-12 lg:px-16 dark:border-gray-800 dark:bg-[#0f0f1a]">

      {/* Section header */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={skillsInView ? { opacity: 1, y: 0 } : {}}
        className="flex items-center gap-4 mb-12 max-w-5xl mx-auto">
        <span className="font-display font-bold text-xs tracking-widest text-violet-500 uppercase">01</span>
        <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight text-gray-900 dark:text-white">
          My Skills
        </h2>
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
      </motion.div>

      <div className="max-w-5xl mx-auto">
        {/* Stats row */}
        <div className="mb-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map(({ num, label }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 20 }} animate={skillsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="text-center p-5 rounded-xl bg-white dark:bg-gray-900
                border border-gray-100 dark:border-violet-800">
              <div className="font-display font-black text-3xl grad-text mb-1 text-violet-600">{num}</div>
              <div className="text-xs text-gray-400">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Skill bars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((skill, i) => (
            <SkillBar key={skill.name} {...skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
