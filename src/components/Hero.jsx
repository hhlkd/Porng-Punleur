'use client'
import { motion } from 'framer-motion'
import useTypewriter from '../hooks/useTypewriter'
import { ROLES } from '../utils/roles'
import { portfolioData } from '../data/portfolio'
import useScrollReveal from '../hooks/useScrollReveal'
// import Avartar from '../assets/Avatar.jpg'

export default function Hero() {
  const text = useTypewriter(ROLES)
  const { ref: heroRef, isInView: heroInView } = useScrollReveal()

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center px-8 md:px-16 py-20 overflow-hidden
      bg-white dark:bg-[#0c0c14]">

      {/* Background orbs with scroll animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={heroInView ? { opacity: 0.2, scale: 1 } : {}}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full opacity-20
        bg-gradient-radial from-violet-400 to-transparent blur-3xl pointer-events-none
        animate-[float1_10s_ease-in-out_infinite]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={heroInView ? { opacity: 0.1, scale: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
        className="absolute left-0 bottom-0 w-[300px] h-[300px] rounded-full opacity-10
        bg-gradient-radial from-sky-400 to-transparent blur-2xl pointer-events-none
        animate-[float2_7s_ease-in-out_infinite]" />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 w-full max-w-6xl mx-auto">

        {/* LEFT — Text content */}
        <div className="flex-1">
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400
              border border-gray-200 dark:border-gray-700 rounded-full px-3 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            open to work — Cambodia
          </motion.div>

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-gray-500 dark:text-gray-400 text-lg md:text-4xl mb-1 font-light">
            Hello, I am
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="font-display font-black text-5xl md:text-6xl tracking-tight mb-3
              text-gray-900 dark:text-white">
            Porng Punleu
          </motion.h1>

          {/* Typewriter role */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={heroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="font-display font-bold text-3xl md:text-4xl mb-6">
            <span className="grad-text text-sky-700">{text}</span>
            <span className="text-violet-500 animate-[blink_0.8s_step-end_infinite]">|</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
            className="text-gray-500 dark:text-gray-400 text-base leading-relaxed max-w-md mb-8 font-light">
            A passionate web front-end developer based in Cambodia. I build clean, fast,
            and beautiful digital experiences that users love to interact with.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
            className="flex gap-3 flex-wrap mb-8">
            <button onClick={() => scrollTo('projects')}
              className="px-6 py-3 rounded-lg text-sm font-medium text-white
                bg-gradient-to-r from-violet-600 to-sky-500
                hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/25
                transition-all duration-200">
              View My Work
            </button>
            <button onClick={() => scrollTo('contact')}
              className="px-6 py-3 rounded-lg text-sm font-medium
                border border-gray-200 dark:border-gray-700
                text-gray-600 dark:text-gray-300
                hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400
                hover:bg-violet-50 dark:hover:bg-violet-950/30
                transition-all duration-200">
              Hire Me
            </button>
            <a href="/Porng%20Punlue%20_CV.pdf" download
              className="px-6 py-3 rounded-lg text-sm font-medium
                border border-gray-200 dark:border-gray-700
                text-gray-600 dark:text-gray-300
                hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400
                hover:bg-violet-50 dark:hover:bg-violet-950/30
                transition-all duration-200 inline-block">
              Download CV
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
            className="flex gap-3">
            {[
              { icon: 'bi-facebook', href: portfolioData.social.FaceBook || '#', key: 'facebook' },
              { icon: 'bi-telegram', href: portfolioData.social.telegram || '#', key: 'telegram' },
              { icon: 'bi-instagram', href: portfolioData.social.instagram || '#', key: 'instagram' },
              { icon: 'bi-github', href: portfolioData.social.github || '#', key: 'github' },
            ].map(({ icon, href, key }) => (
              <a key={key} href={href} target={href !== '#' ? '_blank' : undefined} rel={href !== '#' ? 'noopener noreferrer' : undefined}
                className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700
                  flex items-center justify-center text-gray-500 dark:text-gray-400
                  hover:-translate-y-1 hover:bg-gradient-to-br hover:from-violet-600 hover:to-sky-400
                  hover:text-white hover:border-transparent
                  transition-all duration-200">
                <i className={`bi ${icon} text-lg`} aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Avatar with enhanced animations */}
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={heroInView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
          whileHover={{ scale: 1.05 }}
          className="relative flex-shrink-0">

          {/* Spinning dashed ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={heroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute -top-4 -right-4 w-16 h-16 rounded-full
            border-2 border-dashed border-violet-300/40 hidden md:flex
            animate-spin [animation-duration:12s]" />

          {/* Avatar frame with gradient border */}
          <div className="relative w-56 h-72 md:w-64 md:h-80 rounded-2xl p-[3px]
            bg-gradient-to-br from-violet-600 to-sky-400
            shadow-2xl shadow-violet-500/20 hidden md:flex
            animate-[avatarFloat_4s_ease-in-out_infinite]">
            <div className="w-full h-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img src='https://res.cloudinary.com/dlfbpzhic/image/upload/v1796715865/ME_cv_fh5m0r.jpg' alt="avatar" className="w-full h-full object-cover" />
              </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute -bottom-3 -right-4 bg-white dark:bg-gray-900
            border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2 hidden md:flex
             items-center gap-2 shadow-lg">
            <span className="text-lg">
              <i className="bi bi-laptop" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Web Developer</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={heroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="absolute -top-6 -left-8 bg-white dark:bg-gray-900
            border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2 hidden md:flex
             items-center gap-2 shadow-lg">
            <span className="text-lg">
              <i className="bi bi-phone" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Flutter Developer</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={heroInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-gray-400 tracking-widest uppercase">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-violet-500 to-transparent animate-[scrollLine_1.5s_ease-in-out_infinite]" />
      </motion.div>
    </section>
  )
}
