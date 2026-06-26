import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageSquare, Clock, ArrowRight, CheckCircle2, ChevronDown, Lock, Cpu } from 'lucide-react'
import Container from '../components/common/Container'
import Section from '../components/common/Section'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Technical Support',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-850 transition-colors duration-300 dark:bg-[#070a13] dark:text-slate-200 relative pb-20">
      
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-500/5 dark:bg-sky-500/10 rounded-full blur-[120px] -translate-y-1/2 -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px] translate-y-1/3 -z-10 pointer-events-none" />

      {/* Hero Header */}
      <header className="relative border-b border-slate-200 bg-white/70 backdrop-blur-md dark:border-white/[0.04] dark:bg-white/[0.01]">
        <div className="container-x py-16 md:py-20 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-emerald-400"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed"
          >
            Connect with <span className="font-medium text-brand-600 dark:text-sky-400">TresPero</span> Team
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto font-light text-sm md:text-base leading-relaxed"
          >
            Have questions about our signals, lot calculators, or broker sync? Reach out directly.
          </motion.p>
        </div>
      </header>

      <Section className="py-12 md:py-16">
        <Container className="max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            
            {/* Left Column: Digital-first details - No outer wrapper card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-5 space-y-6"
            >
              <div>
                <h2 className="text-xl font-medium text-slate-950 dark:text-white">
                  Digital Support Tickers
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-light mt-1.5 leading-relaxed">
                  TresPero is built on remote-first architecture. Our core engineers review inquiries dynamically throughout standard trading sessions.
                </p>
              </div>

              {/* Touchpoints list - 3 permanent cards */}
              <div className="space-y-4">
                
                {/* Mail Contact */}
                <div className="group flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900/60 transition duration-300 hover:-translate-y-px hover:shadow-md hover:border-slate-350 dark:hover:border-slate-700">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-50 text-brand-600 border border-sky-100/60 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-950">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">Email Desk</h4>
                    <p className="text-[10px] text-slate-400">Direct inquiries & support</p>
                    <a href="mailto:support@trespero.com" className="text-xs font-medium text-brand-600 dark:text-sky-400 hover:underline block mt-1.5">
                      support@trespero.com
                    </a>
                  </div>
                </div>

                {/* Response Rate */}
                <div className="group flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900/60 transition duration-300 hover:-translate-y-px hover:shadow-md hover:border-slate-350 dark:hover:border-slate-700">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600 border border-green-100/60 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">Response Latency</h4>
                    <p className="text-[10px] text-slate-400">Expected response window</p>
                    <p className="text-xs text-slate-650 dark:text-slate-355 font-medium mt-1.5 leading-relaxed">
                      Under 2 hours during London & New York market hours
                    </p>
                  </div>
                </div>

                {/* Telegram Community */}
                <div className="group flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900/60 transition duration-300 hover:-translate-y-px hover:shadow-md hover:border-slate-350 dark:hover:border-slate-700">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-purple-50 text-purple-600 border border-purple-100/60 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-955">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">Community Chat</h4>
                    <p className="text-[10px] text-slate-400">Join our channel</p>
                    <a href="https://t.me/trespero" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-purple-600 dark:text-purple-400 hover:underline mt-1.5">
                      t.me/trespero
                      <ArrowRight className="w-3 h-3 transition duration-200 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Bottom stats and notices */}
              <div className="pt-4 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  <Cpu className="w-3.5 h-3.5 text-brand-500" />
                  <span>Coverage: 24/5 London & NY Sessions</span>
                </div>
                <p className="text-[10px] text-slate-450 dark:text-slate-550 font-light leading-relaxed">
                  No physical storefront operations setup is maintained. Customer support records are managed electronically in compliance with standard CCPA/GDPR encryption audits.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Contact Form Panel card - Fits content tightly */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm dark:border-slate-850 dark:bg-slate-900/40"
            >
              {sent ? (
                <div className="text-center py-16">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-950/40 dark:text-green-400 mb-4">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white">Message Transmitted</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-light mt-2 max-w-sm mx-auto">
                    Thank you for contacting us! A member of the TresPero core team will connect back shortly.
                  </p>
                  <button 
                    onClick={() => setSent(false)}
                    className="mt-6 inline-flex justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 transition dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350 dark:hover:bg-slate-850"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Name input */}
                      <div>
                        <label className="text-[10px] font-semibold text-slate-550 dark:text-slate-400 block mb-2">
                          Your Name
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950/20 transition-all duration-200"
                        />
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="text-[10px] font-semibold text-slate-550 dark:text-slate-400 block mb-2">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. john@domain.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950/20 transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Subject selection */}
                    <div>
                      <label className="text-[10px] font-semibold text-slate-550 dark:text-slate-400 block mb-2">
                        Inquiry Category
                      </label>
                      <div className="relative">
                        <select
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 appearance-none focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:focus:bg-slate-950/20 transition-all duration-200"
                        >
                          <option>Technical Support</option>
                          <option>Signal Logic Inquiry</option>
                          <option>Broker Sync Partnership</option>
                          <option>Feedback & Requests</option>
                          <option>Other Queries</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* Message body */}
                    <div>
                      <label className="text-[10px] font-semibold text-slate-550 dark:text-slate-400 block mb-2">
                        Message Content
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Write details of your support query..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950/20 transition-all duration-200 leading-relaxed"
                      />
                    </div>

                    {/* Submit button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center rounded-xl bg-green-600 px-5 py-3.5 text-xs font-semibold text-white transition duration-300 hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/10 active:translate-y-0"
                      >
                        Transmit Message
                      </button>
                    </div>
                  </form>

                  {/* Safety compliance footer */}
                  <div className="mt-8 border-t border-slate-100 pt-5 dark:border-slate-800/65 flex items-start gap-2.5 text-[10px] text-slate-400 leading-relaxed">
                    <Lock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>End-to-End Encrypted Data Transmission:</strong> Your message and email metadata are transmitted through secure TLS tunnels. We process records only to assist with support issues, matching CCPA compliance.
                    </span>
                  </div>
                </div>
              )}
            </motion.div>

          </div>
        </Container>
      </Section>

    </div>
  )
}
