'use client'
import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'
import useScrollReveal from '../hooks/useScrollReveal'
export default function About() {
  const stats = [
    { label: 'Focus', value: 'Web & Mobile UI' },
    { label: 'Stack', value: 'React,Vue / Flutter,.Net' },
    { label: 'Approach', value: 'Clean + user-first' },
  ]
  
  // 1. Add the refs for your two animated sections
  const { ref: headerRef, isInView: headerInView } = useScrollReveal()
  const { ref: leftRef, isInView: leftInView } = useScrollReveal()
  const { ref: rightRef, isInView: rightInView } = useScrollReveal()

  return (
    <section id="about" className="relative py-20 px-8 md:px-16 bg-slate-50 dark:bg-[#0c0c14]">
      <div className="mx-auto max-w-6xl">
        
        {/* --- HEADER ANIMATION --- */}
        <motion.div
          ref={headerRef} // <--- ADD THIS
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}} // <--- CHANGE THIS
          transition={{ duration: 0.6 }}
          className="mb-12 md:text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300">
            About Me
          </span>
          <h2 className="text-xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white lg:text-4xl">
            Building experiences that feel smooth, modern, and meaningful
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          
          {/* --- LEFT COLUMN ANIMATION --- */}
          <motion.div
            ref={leftRef} // <--- ADD THIS
            initial={{ opacity: 0, x: -30 }}
            animate={leftInView ? { opacity: 1, x: 0 } : {}} // <--- CHANGE THIS
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              I’m {portfolioData.name}, a front-end developer focused on creating stylish, responsive,
              and user-friendly web and mobile experiences. I enjoy turning ideas into interfaces that
              are both visually clean and practical for real users.
            </p>

            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              My work blends design thinking with modern development, especially with React, Tailwind,
              and Flutter-based UI work. I care about detail, performance, and making every interaction
              feel intuitive.
            </p>

            <div className="flex flex-wrap gap-3">
              {['Responsive Design', 'UI/UX Focus', 'Performance', 'Clean Code'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* --- RIGHT COLUMN ANIMATION --- */}
          <motion.div
            ref={rightRef} // <--- ADD THIS
            initial={{ opacity: 0, x: 30 }}
            animate={rightInView ? { opacity: 1, x: 0 } : {}} // <--- CHANGE THIS
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_25px_60px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-slate-900/70"
          >
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-500">Profile</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{portfolioData.title}</h3>
            </div>

            <div className="space-y-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/80"
                >
                  <span className="text-sm text-slate-500 dark:text-slate-400">{item.label}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-r from-violet-600 to-sky-500 p-[1px]">
              <div className="rounded-[1rem] bg-white px-4 py-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <span className="font-semibold">Location:</span> {portfolioData.location}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
