'use client'
import { motion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Footer() {
  const { ref: footerRef, isInView: footerInView } = useScrollReveal()

  return (
    <footer ref={footerRef}
      className="border-t border-gray-100 bg-gray-50 px-4 py-8 sm:px-6 md:px-12 lg:px-16 dark:border-gray-800 dark:bg-[#0f0f1a]">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={footerInView ? { opacity: 1, y: 0 } : {}}
        className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">

        <span className="font-display font-black text-lg grad-text">
          {/* use image */}

          
        </span>

        <p className="text-xs text-gray-400">
          © 2026 Porng Punleu · Built with React + Vite & Tailwind CSS
        </p>

        <div className="flex flex-wrap justify-center gap-3 md:gap-5">
          {['home', 'skills', 'projects', 'contact'].map(link => (
            <a key={link}
              onClick={() => link === 'home'
                ? window.scrollTo({ top: 0, behavior: 'smooth' })
                : document.getElementById(link)?.scrollIntoView({ behavior: 'smooth' })}
              className="text-xs text-gray-400 hover:text-violet-500 transition-colors cursor-pointer capitalize">
              {link}
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  )
}
