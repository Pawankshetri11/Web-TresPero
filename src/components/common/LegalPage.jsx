import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Download, Shield, Search, ArrowUp, Calendar, Clock } from 'lucide-react'
import { ROUTES } from '../../routes/paths'
import Section from './Section'
import Container from './Container'

export default function LegalPage({ title, lastUpdated, sections }) {
  const [activeHash, setActiveHash] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const sectionRefs = useRef({})

  // Compute total reading time
  const wordCount = sections.reduce((acc, s) => {
    const bodyText = typeof s.body === 'string' ? s.body : ''
    return acc + s.heading.split(' ').length + bodyText.split(' ').length
  }, 0)
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  // Scroll Progress and Scroll-to-Top triggers
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100)
      }
      setShowScrollTop(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll spy using IntersectionObserver to auto-update document index as user scrolls
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // focused viewport zone
      threshold: 0,
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveHash(entry.target.getAttribute('data-heading'))
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    // Copy refs to local variable for cleanup block
    const currentRefs = sectionRefs.current
    Object.values(currentRefs).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      Object.values(currentRefs).forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [sections])

  const handlePrint = () => {
    window.print()
  }

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Filter sections by search query
  const filteredSections = sections.filter((s) => {
    const query = searchQuery.toLowerCase()
    const headingMatch = s.heading.toLowerCase().includes(query)
    const bodyMatch = typeof s.body === 'string' && s.body.toLowerCase().includes(query)
    return headingMatch || bodyMatch
  })

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-[#070a13] dark:text-slate-200 relative pb-20">
      
      {/* Scroll indicator bar */}
      <div 
        className="fixed top-[68px] left-0 h-0.5 bg-brand-500 z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Premium Hero Header */}
      <header className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-900 dark:bg-slate-950 py-16 md:py-24">
        {/* Background ambient light */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 w-[600px] h-[300px] -translate-x-1/2 bg-gradient-to-r from-sky-500/10 to-emerald-500/5 rounded-full blur-[100px] dark:from-sky-500/5 dark:to-emerald-500/2" />
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>

        <div className="container-x text-center">
          {/* Floating shield badge with animated glow */}
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-md border border-slate-200 text-brand-600 dark:bg-slate-900 dark:border-slate-800 dark:text-sky-400 mb-6 ring-8 ring-brand-500/5 dark:ring-sky-500/5 animate-pulse">
            <Shield className="h-5 w-5" strokeWidth={1.8} />
          </div>
          
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-slate-950 dark:text-white leading-tight">
            {title}
          </h1>
          
          {/* Clean meta info pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 dark:border-slate-850 dark:bg-slate-900/60">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Last Updated: <span className="font-semibold text-slate-700 dark:text-slate-200">{lastUpdated}</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 dark:border-slate-850 dark:bg-slate-900/60">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              Read Time: <span className="font-semibold text-slate-700 dark:text-slate-200">{readingTime} min</span>
            </span>
          </div>
        </div>
      </header>

      <Section className="py-12 md:py-16">
        <Container className="max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12">
            
            {/* Left Sidebar: Table of Contents & Utilities */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-6">
              
              {/* Index & Search */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-850 dark:bg-slate-900/60 shadow-sm">
                
                {/* Custom Search Box */}
                <div className="relative mb-5">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search policy terms..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-450 mb-3 block">
                  Document Index
                </h3>
                
                {filteredSections.length > 0 ? (
                  <nav className="space-y-1">
                    {filteredSections.map((s, idx) => {
                      const cleanId = `sec-${idx}`
                      const isActive = activeHash === s.heading
                      return (
                        <a
                          key={cleanId}
                          href={`#${cleanId}`}
                          className={[
                            'block text-xs py-2 px-3 rounded-lg transition-all duration-200 border-l-2 relative overflow-hidden',
                            isActive
                              ? 'bg-sky-50/60 text-brand-600 border-brand-500 font-medium dark:bg-sky-950/15 dark:text-sky-300 dark:border-sky-500'
                              : 'text-slate-500 border-transparent hover:text-slate-850 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-white/[0.01]'
                          ].join(' ')}
                        >
                          <span className="truncate block">{s.heading}</span>
                        </a>
                      )
                    })}
                  </nav>
                ) : (
                  <p className="text-xs text-slate-400 dark:text-slate-500 italic py-2">
                    No matching topics found.
                  </p>
                )}

                {/* Download button */}
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <Link
                    to={ROUTES.DOWNLOAD}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-green-500 hover:shadow-lg"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Free App
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right: Unified Policy Document Sheet (No separate card blocks) */}
            <main className="lg:col-span-8 rounded-xl border border-slate-200/80 bg-white p-8 md:p-12 shadow-sm dark:border-slate-850 dark:bg-slate-900/40 space-y-10 divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredSections.map((s, idx) => {
                const cleanId = `sec-${idx}`
                return (
                  <div 
                    key={cleanId} 
                    id={cleanId} 
                    data-heading={s.heading}
                    ref={(el) => (sectionRefs.current[cleanId] = el)}
                    className={['scroll-mt-24', idx === 0 ? '' : 'pt-10'].join(' ')}
                  >
                    <h2 className="text-base font-medium text-slate-955 dark:text-white mb-4 flex items-center gap-2">
                      <FileText className="h-4.5 w-4.5 text-sky-500 shrink-0" strokeWidth={1.8} />
                      {s.heading}
                    </h2>
                    
                    {typeof s.body === 'string' ? (
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-light whitespace-pre-line">
                        {s.body}
                      </p>
                    ) : (
                      <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-light space-y-3">
                        {s.body}
                      </div>
                    )}
                  </div>
                )
              })}
            </main>

          </div>
        </Container>
      </Section>

      {/* Floating Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-brand-600 text-white shadow-lg transition duration-300 hover:bg-brand-500 hover:-translate-y-1 hover:shadow-brand-500/20 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
        </button>
      )}

    </div>
  )
}
