'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import emailjs from 'emailjs-com'
import { portfolioData } from '../data/portfolio'
import useScrollReveal from '../hooks/useScrollReveal'

const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const recipientEmail = import.meta.env.VITE_TO_EMAIL || portfolioData.email

if (emailJsPublicKey) {
  emailjs.init(emailJsPublicKey)
}

export default function Contact() {
  const { ref: contactRef, isInView: contactInView } = useScrollReveal()
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const sendToTelegram = async (data) => {
    try {
      const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
      const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID
      
      if (!botToken || !chatId) return // Skip if not configured
      
      const message = `
📨 *New Contact Form Submission*

👤 *Name:* ${data.name}
📧 *Email:* ${data.email}
💬 *Message:* ${data.message}
      `
      
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'Markdown',
        }),
      })
    } catch (err) {
      console.error('Telegram error:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      if (!emailJsPublicKey || !emailJsServiceId || !emailJsTemplateId) {
        throw new Error('EmailJS is not configured')
      }

      await emailjs.send(
        emailJsServiceId,
        emailJsTemplateId,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          message: form.message,
          to_email: recipientEmail,
        }
      )
      
      // Send Telegram notification
      await sendToTelegram(form)
      
      setSent(true)
      setTimeout(() => setSent(false), 3000)
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setError(err.message === 'EmailJS is not configured'
        ? 'Email service is not configured yet. Please add the EmailJS values to .env.local.'
        : 'Failed to send message. Please try again.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" ref={contactRef}
      className="bg-white px-4 py-16 sm:px-6 md:px-12 lg:px-16 dark:bg-[#0c0c14]">

      {/* Section header */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={contactInView ? { opacity: 1, y: 0 } : {}}
        className="flex items-center gap-4 mb-12 max-w-5xl mx-auto">
        <span className="font-display font-bold text-xs tracking-widest text-violet-500 uppercase">04</span>
        <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight text-gray-900 dark:text-white">
          Get In Touch
        </h2>
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
      </motion.div>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">

        {/* Left: CTA box */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={contactInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="relative rounded-2xl p-8 bg-gradient-to-br from-violet-600 to-sky-500
            text-white overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/5" />

          <div className="relative z-10">
            <h3 className="font-display font-black text-2xl mb-3">Let's build something great together</h3>
            <p className="text-violet-100 text-sm leading-relaxed mb-6">
              Open for freelance projects and full-time opportunities in Cambodia and remote. I usually reply within 24 hours.
            </p>

            <div className="space-y-3">
              {[
                { icon: 'bi-envelope-fill', text: portfolioData.email },
                { icon: 'bi-geo-alt', text: 'Phnom Penh, Cambodia' },
                { icon: 'bi-briefcase-fill', text: 'Available for freelance' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-violet-100">
                  <i className={`bi ${icon} text-base`} aria-hidden="true" />
                  {text}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: 'bi-github', href: 'https://github.com/hhlkd' },
                { icon: 'bi-linkedin', href: 'https://www.linkedin.com/in/PorngPunleu' },
                { icon: 'bi-telegram', href: 'https://t.me/punleu0611' },
                { icon: 'bi-facebook', href: 'https://www.facebook.com/punleur.ptk.9' },
              ].map(({ icon, href }) => (
                <a key={icon} href={href}
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25
                    flex items-center justify-center text-gray-900 dark:text-white
                    transition-colors duration-200">
                  <i className={`bi ${icon} text-base`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Contact form */}
        <motion.form initial={{ opacity: 0, x: 30 }} animate={contactInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4">

          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">Your Name</label>
            <input type="text" required value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-lg text-sm border border-gray-200 dark:border-gray-700
                bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent
                placeholder-gray-400 transition-all" />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">Email Address</label>
            <input type="email" required value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="john@email.com"
              className="w-full px-4 py-3 rounded-lg text-sm border border-gray-200 dark:border-gray-700
                bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent
                placeholder-gray-400 transition-all" />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">Message</label>
            <textarea required rows={5} value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              placeholder="Hi! I'd like to work with you on..."
              className="w-full px-4 py-3 rounded-lg text-sm border border-gray-200 dark:border-gray-700
                bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent
                placeholder-gray-400 resize-none transition-all" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-lg text-sm font-medium text-white
              bg-gradient-to-r from-violet-600 to-sky-500
              hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/25
              active:translate-y-0 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? '⏳ Sending...' : sent ? '✓ Message Sent!' : 'Send Message →'}
          </button>
          
          {error && (
            <p className="text-sm text-red-500 font-medium">{error}</p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
