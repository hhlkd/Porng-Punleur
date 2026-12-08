'use client'
import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { projects } from '../data/projects'

const categoryMap = {
  web: ['Web Application'],
  app: ['Mobile Application', 'Desktop Application'],
}

const projectTypes = {
  web: 'Web Projects',
  app: 'App Projects',
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('web')

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => categoryMap[activeTab].includes(project.type))
  }, [activeTab])

  const handleViewProject = (project) => {
    if (project.live && project.live !== '#') {
      window.open(project.live, '_blank', 'noopener,noreferrer')
      return
    }

    alert(`${project.title} is currently not available yet.`)
  }

  const handleGitHub = (project, event) => {
    event.stopPropagation()

    if (project.github && project.github !== '#') {
      window.open(project.github, '_blank', 'noopener,noreferrer')
      return
    }

    alert('GitHub repository is not available for this project yet.')
  }

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#0c0c14] dark:text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.14),transparent_25%),radial-gradient(circle_at_right,_rgba(59,130,246,0.08),transparent_30%)] dark:bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.12),transparent_25%),radial-gradient(circle_at_right,_rgba(59,130,246,0.08),transparent_30%)]" />
      <div
        className="absolute inset-0 opacity-20 dark:opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-[4rem] dark:text-white">
            Featured Projects
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600 sm:text-2xl dark:text-slate-300">
            Check out some of my best work and personal projects
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12 flex justify-center"
        >
          <div className="inline-flex rounded-xl border border-slate-200 bg-white/80 p-1.5 shadow-xl shadow-slate-200/50 backdrop-blur-sm dark:border-white/10 dark:bg-slate-800/80 dark:shadow-black/20">
            {Object.entries(projectTypes).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`rounded-lg px-6 py-3 text-base font-semibold transition-all duration-300 ${
                  activeTab === key
                    ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/20'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isLive = project.live && project.live !== '#'

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.01 }}
                onClick={() => handleViewProject(project)}
                className="group cursor-pointer overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-violet-400/40 hover:shadow-[0_25px_70px_rgba(139,92,246,0.18)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
              >
                <div className="relative overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    onError={(event) => {
                      event.currentTarget.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22 viewBox=%220 0 300 200%22%3E%3Crect width=%22300%22 height=%22200%22 fill=%22%23333%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22white%22 font-size=%2220%22 font-family=%22Arial%22%3ENo Image%3C/text%3E%3C/svg%3E'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                  <span
                    className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
                      isLive ? 'bg-emerald-500/90 text-white' : 'bg-yellow-400/90 text-slate-900'
                    }`}
                  >
                    {isLive ? 'Live' : 'Coming Soon'}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="mb-3 text-[2rem] font-bold leading-tight text-slate-900 dark:text-white">{project.title}</h2>
                  <p className="mb-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        handleViewProject(project)
                      }}
                      className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                        isLive
                          ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:brightness-110'
                          : 'cursor-not-allowed bg-slate-200 text-slate-700 dark:bg-slate-600/80 dark:text-slate-200'
                      }`}
                    >
                      {isLive ? 'View Live' : 'Coming Soon'}
                    </button>

                    {project.github && project.github !== '#' && (
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={(event) => handleGitHub(project, event)}
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 transition-all duration-300 hover:border-violet-400 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-white"
                        aria-label={`Open ${project.title} GitHub`}
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                          <path d="M12 2C6.477 2 2 6.582 2 12.267c0 4.5 2.865 8.314 6.839 9.669.5.092.682-.218.682-.484 0-.237-.009-.866-.014-1.697-2.782.606-3.369-1.342-3.369-1.342-.455-1.156-1.111-1.464-1.111-1.464-.908-.621.069-.608.069-.608 1.004.071 1.532 1.032 1.532 1.032.892 1.529 2.341 1.088 2.91.832.091-.646.349-1.088.635-1.338-2.22-.254-4.555-1.11-4.555-4.943 0-1.092.39-1.985 1.03-2.682-.103-.254-.447-1.275.098-2.658 0 0 .84-.27 2.75 1.025A9.34 9.34 0 0 1 12 7.64c.851 0 1.707.115 2.507.337 1.908-1.295 2.747-1.025 2.747-1.025.547 1.383.203 2.404.1 2.658.64.697 1.028 1.59 1.028 2.682 0 3.84-2.338 4.686-4.567 4.936.359.31.679.921.679 1.857 0 1.341-.012 2.422-.012 2.752 0 .269.18.581.689.482A10.274 10.274 0 0 0 22 12.267C22 6.582 17.523 2 12 2Z" />
                        </svg>
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}
