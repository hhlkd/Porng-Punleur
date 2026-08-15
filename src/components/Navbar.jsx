'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('theme') === 'dark'
  })
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    ['home', null],
    ['skills', 'skills'],
    ['experience', 'experience'],
    ['projects', 'projects'],
    ['contact', 'contact'],
  ]

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gray-100 bg-white/80 shadow-sm backdrop-blur-md dark:border-gray-800 dark:bg-[#0c0c14]/80'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <span
          className="cursor-pointer text-xl font-black tracking-tight text-gray-900 grad-text dark:text-violet-800"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          PP.
        </span>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(([label, id]) => (
            <button
              key={label}
              onClick={() => (id ? scrollTo(id) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
              className="relative pb-0.5 text-lg capitalize text-gray-500 transition-colors duration-300 hover:text-gray-900 dark:text-gray-400 dark:hover:text-purple-500 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-violet-600 after:to-sky-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {label}
            </button>
          ))}

          <button
            onClick={toggleDark}
            className="relative h-6 w-12 rounded-full bg-gradient-to-r from-violet-600 to-sky-400 transition-all focus:outline-none"
            aria-label="Toggle dark mode"
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-300 ${
                dark ? 'left-7' : 'left-1'
              }`}
            />
            <span className={`absolute top-0.5 text-xs transition-all duration-300 ${dark ? 'left-1.5' : 'left-7'}`}>
              <i className={`bi ${dark ? 'bi-moon-stars-fill' : 'bi-sun-fill'} text-[10px]`} aria-hidden="true" />
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleDark}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            aria-label="Toggle dark mode"
          >
            <i className={`bi ${dark ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} aria-hidden="true" />
          </button>

          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            aria-label="Open menu"
          >
            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} text-lg`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-md dark:border-gray-800 dark:bg-[#0c0c14]/95 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map(([label, id]) => (
              <button
                key={label}
                onClick={() => (id ? scrollTo(id) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
                className="rounded-lg px-3 py-2 text-left text-base capitalize text-gray-700 transition-colors hover:bg-slate-100 dark:text-gray-200 dark:hover:bg-slate-800"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
