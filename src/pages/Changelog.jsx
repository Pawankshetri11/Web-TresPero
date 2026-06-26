import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Section from '../components/common/Section'
import Container from '../components/common/Container'

const releases = [
  {
    version: '1.2.0',
    date: 'Jun 22, 2026',
    badge: 'Latest Update',
    badgeColor: 'text-sky-600 bg-sky-500/10 border-sky-500/20',
    changes: [
      'Integrated high-frequency Tiingo API websocket endpoints for direct chart replays.',
      'Added randomized Monte Carlo simulator plots alongside standard equity curves.',
      'Optimized Canvas graphics rendering to support 15+ interactive timeframe options.'
    ]
  },
  {
    version: '1.1.0',
    date: 'Jun 08, 2026',
    badge: 'Feature Update',
    badgeColor: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20 dark:text-emerald-400',
    changes: [
      'Implemented native HTML and CSV report parser for MetaTrader 4/5 account histories.',
      'Refined Kelly formula equations inside the lot sizing simulator to support custom deposit levels.',
      'Fixed timezone conversion offsets during universal date imports.'
    ]
  },
  {
    version: '1.0.0',
    date: 'May 25, 2026',
    badge: 'Beta Launch',
    badgeColor: 'text-purple-600 bg-purple-500/10 border-purple-500/20 dark:text-purple-400',
    changes: [
      'First public client beta release for Windows 10/11 platforms.',
      'Introduced local-first offline JSON isolation layers to safeguard trading data.',
      'Created structured timeline and calendar layout panels for visual journaling.'
    ]
  }
]

export default function Changelog() {
  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-[#030712] dark:text-slate-200 pb-20 overflow-hidden font-sans">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#0ea5e90a_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90a_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/5 rounded-full blur-[120px] -translate-y-1/2 -z-10 pointer-events-none" />

      <PageHeader 
        eyebrow="Updates" 
        title="Product Changelog" 
        subtitle="Stay updated on the latest workstation engine improvements, calculations updates, and parser versions." 
      />

      <Section className="py-16 relative z-10">
        <Container className="max-w-3xl">
          
          <div className="relative border-l border-slate-200 dark:border-slate-850 pl-6 sm:pl-8 space-y-12">
            
            {releases.map((release, rIdx) => (
              <motion.div 
                key={release.version}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: rIdx * 0.15 }}
                className="relative"
              >
                {/* Timeline node */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 bg-slate-50 dark:bg-[#030712] p-1 rounded-full border border-slate-200 dark:border-slate-800 z-10">
                  <div className="h-3 w-3 rounded-full bg-sky-500" />
                </div>

                <div className="space-y-4">
                  {/* Title & Badge */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-lg font-bold text-slate-900 dark:text-white font-mono">
                      v{release.version}
                    </span>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold tracking-wide uppercase ${release.badgeColor}`}>
                      {release.badge}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-slate-450 dark:text-slate-455 ml-auto font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {release.date}
                    </span>
                  </div>

                  {/* Changes List */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/10">
                    <ul className="space-y-3">
                      {release.changes.map((change, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-3 text-xs text-slate-655 dark:text-slate-350 leading-relaxed font-light">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0 mt-2" />
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>

        </Container>
      </Section>
    </div>
  )
}
