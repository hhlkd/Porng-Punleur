'use client'
import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'
import { aboutMe } from '../data/aboutme'
import useScrollReveal from '../hooks/useScrollReveal'
export default function About() {
  const { ref: headerRef, isInView: headerInView } = useScrollReveal()
  const { ref: leftRef, isInView: leftInView } = useScrollReveal()
  const { ref: rightRef, isInView: rightInView } = useScrollReveal()

  return (
    <section id="about" className="relative overflow-hidden border-y border-slate-200/70 bg-[#f8f9fc] px-6 py-24 dark:border-white/10 dark:bg-[#0c0c14] md:px-16">
      <div className="pointer-events-none absolute left-0 top-0 h-1 w-40 bg-gradient-to-r from-violet-600 to-sky-400" />
      <div className="mx-auto max-w-6xl">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-300">
            About me / 01
          </p>
          <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white md:text-5xl">
            {aboutMe.heading}
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-20">
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -30 }}
            animate={leftInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="border-l-2 border-violet-500/70 pl-6 md:pl-8"
          >
            <div className="space-y-6">
              {aboutMe.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {aboutMe.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            ref={rightRef}
            initial={{ opacity: 0, x: 30 }}
            animate={rightInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,0.09)] dark:border-white/10 dark:bg-slate-900/80 md:p-8"
          >
            <div className="mb-8 flex items-start justify-between gap-4 border-b border-slate-100 pb-6 dark:border-slate-800">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-500">Profile</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {aboutMe.profileTitle.map((role) => (
                    <span key={role} className="rounded-lg bg-violet-50 px-3 py-1.5 text-sm font-bold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-3xl font-black text-slate-100 dark:text-slate-800">01</span>
            </div>

            <div className="space-y-3">
              {aboutMe.stats.map((item, index) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <span className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-xs text-violet-500">0{index + 1}</span>
                    {item.label}
                  </span>
                  <span className="text-right text-sm font-bold text-slate-900 dark:text-white">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-4 text-sm text-white dark:bg-violet-600">
              <span className="text-slate-300 dark:text-violet-100">Based in</span>
              <span className="font-semibold">{portfolioData.location}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
