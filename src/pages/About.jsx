import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Download,
  FileSpreadsheet,
  LineChart,
  BookOpen,
  Sliders,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Award,
  AlertTriangle,
  History,
  Activity,
  Lock,
  Layers,
  Sparkles,
  PieChart,
  FolderInput,
  ShieldCheck,
  Zap,
  Check,
  X
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../routes/paths'
import Container from '../components/common/Container'
import Section from '../components/common/Section'

export default function About() {
  const contributors = [
    {
      name: 'Marcus Vance',
      role: 'Lead Developer (Analytics Systems)',
      desc: 'Designs the local history calculations, expectancy models, and randomized Monte Carlo trade calculators.',
      initials: 'MV'
    },
    {
      name: 'Elena Rostova',
      role: 'Systems Architect (Data & Privacy)',
      desc: 'Builds the local file structures, MetaTrader report parser libraries, and secure system sandbox isolations.',
      initials: 'ER'
    },
    {
      name: 'Devon Keats',
      role: 'UI Engine Director (Replay Core)',
      desc: 'Focuses on the high-speed Tiingo chart rendering systems, drawing controls, and timeline layouts.',
      initials: 'DK'
    }
  ]

  const comparison = [
    {
      title: 'Manual Spreadsheets',
      desc: 'Traditional journal logging',
      pnl: 'Free & Local',
      pnlColor: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
      items: [
        { label: 'No chart replay terminal', isCheck: false },
        { label: 'Manual math inputs & formulas', isCheck: false },
        { label: 'Prone to entry typos & errors', isCheck: false },
        { label: 'Stored locally on disk', isCheck: true }
      ]
    },
    {
      title: 'Cloud Journal Services',
      desc: 'Subscription based logging tools',
      pnl: 'Paid & Cloud',
      pnlColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      items: [
        { label: 'API tokens uploaded to servers', isCheck: false },
        { label: 'Recurring monthly subscriptions', isCheck: false },
        { label: 'Trading history loaded remotely', isCheck: false },
        { label: 'Automated expectancy ratios', isCheck: true }
      ]
    },
    {
      title: 'Trespero Workstation',
      desc: 'Local-first review workspace',
      pnl: 'Free Beta (Local)',
      pnlColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      items: [
        { label: 'Built-in chart replay terminal', isCheck: true },
        { label: '100% offline trade data isolation', isCheck: true },
        { label: 'Automated history imports (MT4/5)', isCheck: true },
        { label: 'Randomized Monte Carlo simulation', isCheck: true }
      ]
    }
  ]

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-[#030712] dark:text-slate-200 pb-20 overflow-hidden font-sans">
      
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#0ea5e90a_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90a_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-500/5 dark:bg-sky-500/10 rounded-full blur-[120px] -translate-y-1/2 -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 dark:bg-emerald-500/5 rounded-full blur-[140px] translate-y-1/3 -z-10 pointer-events-none" />

      {/* SECTION 1: Workstation Hero Header */}
      <header className="relative border-b border-slate-200/60 bg-white/40 backdrop-blur-md dark:border-white/[0.03] dark:bg-white/[0.01] py-16 md:py-20">
        <Container className="max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Left copy column */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Trespero Workstation</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed"
              >
                A local-first trading workstation for <span className="font-semibold bg-gradient-to-r from-sky-500 via-sky-400 to-emerald-500 bg-clip-text text-transparent block sm:inline">review, replay, and journaling.</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-slate-600 dark:text-slate-400 font-light text-sm md:text-base leading-relaxed max-w-xl"
              >
                Import trade history, replay charts, practice execution, and review performance ratios—all inside a local-first workstation. The desktop client is fully free during the beta tester phase.
              </motion.p>

              {/* Call to action triggers */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-2 flex flex-col sm:flex-row gap-4 justify-start items-stretch sm:items-center"
              >
                <Link
                  to={ROUTES.DOWNLOAD}
                  className="inline-flex w-full sm:w-auto h-12 items-center justify-center gap-2 rounded-xl border border-transparent bg-green-600 px-6 text-sm font-semibold text-white shadow-lg transition duration-300 hover:bg-green-500 hover:-translate-y-0.5"
                >
                  <Download className="h-4.5 w-4.5" />
                  Download for Windows
                </Link>
                <Link
                  to={ROUTES.FEATURES}
                  className="inline-flex w-full sm:w-auto h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-850 transition duration-350"
                >
                  Read Features Guide
                  <ArrowRight className="h-4 w-4 text-slate-450" />
                </Link>
              </motion.div>
            </div>

            {/* Right graphic column: Abstract Pipeline Flow diagram */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative group">
                {/* Glow */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-sky-500/10 via-brand-500/10 to-emerald-500/10 opacity-30 blur-lg" />
                
                {/* Blueprint Card */}
                <div className="relative rounded-2xl border border-slate-200 bg-white/90 dark:border-slate-800/80 dark:bg-slate-950/80 p-6 backdrop-blur-md overflow-hidden shadow-xl">
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-900 pb-2 mb-4 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-sky-500 animate-pulse" />
                    Workstation pipeline flow
                  </h4>

                  {/* Nodes layout */}
                  <div className="space-y-5 relative">
                    
                    {/* Connector lines (vertical) */}
                    <div className="absolute left-[17px] top-6 bottom-6 w-[2px] bg-slate-100 dark:bg-slate-900 z-0" />
                    
                    {/* Node 1: Import */}
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="h-9 w-9 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-500 grid place-items-center shadow-sm">
                        <FolderInput className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block leading-none">Step 1: Ingest</span>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">MT4/5, CSV, Excel History</p>
                      </div>
                    </div>

                    {/* Node 2: Analyze */}
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 grid place-items-center shadow-sm">
                        <Sliders className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block leading-none">Step 2: Analyze</span>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">Expectancy & Drawdowns</p>
                      </div>
                    </div>

                    {/* Node 3: Replay & Log */}
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="h-9 w-9 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-500 grid place-items-center shadow-sm">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block leading-none">Step 3: Journal</span>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">Chart Replays & Review timeline</p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </Container>
      </header>

      {/* SECTION 2: Core Workflows Segment */}
      <Section className="py-16 md:py-20 border-b border-slate-200/50 dark:border-white/[0.02]">
        <Container className="max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3">
            
            {/* Workflow 1: Imports */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/60 dark:bg-slate-900/10 dark:border-slate-800/40 flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-sky-500/10 text-sky-500 grid place-items-center">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Imports</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                  MT4/MT5 accounts reports, CSV logs, and universal Excel templates.
                </p>
              </div>
            </div>

            {/* Workflow 2: Terminal */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/60 dark:bg-slate-900/10 dark:border-slate-800/40 flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-emerald-500/10 text-emerald-500 grid place-items-center">
                <LineChart className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Terminal</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                  15 timeframes selection plus high-speed bar replay mock tests.
                </p>
              </div>
            </div>

            {/* Workflow 3: Journal */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/60 dark:bg-slate-900/10 dark:border-slate-800/40 flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-purple-500/10 text-purple-500 grid place-items-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Journal</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                  Unified history timeline, calendar setups, and behavior heatmaps.
                </p>
              </div>
            </div>

          </div>
        </Container>
      </Section>

      {/* SECTION 3: Why Local-First Workstation Comparison Table */}
      <Section className="py-20 md:py-24">
        <Container className="max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Comparison</span>
            <h3 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mt-2">
              Why use a local-first workstation?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light">
              How Trespero compares to traditional spreadsheets and cloud journaling databases.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {comparison.map((panel) => {
              const isTrespero = panel.title.includes('Trespero')
              return (
                <div 
                  key={panel.title}
                  className={[
                    'relative rounded-3xl p-8 shadow-md border transition-all duration-300 flex flex-col justify-between min-h-[350px]',
                    isTrespero 
                      ? 'border-brand-500/80 bg-sky-500/5 dark:bg-sky-950/20 shadow-sky-500/5 ring-1 ring-sky-500/20' 
                      : 'border-slate-200 bg-white dark:border-slate-800/40 dark:bg-slate-900/10'
                  ].join(' ')}
                >
                  <div className="space-y-5">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-base font-semibold text-slate-900 dark:text-white">{panel.title}</h4>
                        <span className="text-[10px] text-slate-455 dark:text-slate-400 font-medium block mt-0.5">{panel.desc}</span>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded border font-mono font-semibold ${panel.pnlColor}`}>
                        {panel.pnl}
                      </span>
                    </div>

                    <ul className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-850/60">
                      {panel.items.map((item) => (
                        <li key={item.label} className="flex items-start gap-2.5 text-xs">
                          {item.isCheck ? (
                            <Check className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <X className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
                          )}
                          <span className="text-slate-600 dark:text-slate-350 leading-relaxed font-light">{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isTrespero && (
                    <div className="pt-6 shrink-0">
                      <Link
                        to={ROUTES.DOWNLOAD}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-sky-500 transition duration-300"
                      >
                        Download Client Beta
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* SECTION 4: Active Desktop Features Grid */}
      <Section className="py-16 border-t border-slate-200/50 dark:border-white/[0.03] bg-white/40 dark:bg-slate-950/10">
        <Container className="max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Desktop Features</span>
            <h2 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mt-2">
              Built around the core screens you use every day
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light">
              Every section below maps directly to an active feature inside the current desktop build.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FolderInput,
                title: 'Desktop History Import',
                desc: 'Import MetaTrader reports, Excel spreadsheets, and universal CSV account reports directly from the Dashboard before review.'
              },
              {
                icon: PieChart,
                title: 'Trade Analyzer metrics',
                desc: 'Inspect key parameters like profit factor, expectancy, drawdown limits, win/loss stats, Sharpe/Sortino ratios, streaks, and equity.'
              },
              {
                icon: Sliders,
                title: 'Monte Carlo simulations',
                desc: 'Run randomized order sequences alongside real trade sequences from account histories to analyze ruin parameters.'
              },
              {
                icon: LineChart,
                title: 'Trading Terminal replay',
                desc: 'Use Tiingo-backed charting models equipped with technical indicators, drawing controls, bar replay, and paper trading tools.'
              },
              {
                icon: BookOpen,
                title: 'Structured Trade Journal',
                desc: 'Log strategy categories, checklists, emotional flags, commissions, mistakes, notes, and attach chart screenshot URLs.'
              },
              {
                icon: ShieldCheck,
                title: 'Risk Insights profiles',
                desc: 'Evaluate Kelly trade sizing calculations, Risk of Ruin, time-of-day heatmaps, tilt patterns, and overtrading behavior.'
              }
            ].map(({ icon: Icon, title, desc }) => (
              <div 
                key={title}
                className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md dark:hover:bg-slate-900/50"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-sky-500/0 via-brand-500/0 to-emerald-500/0 opacity-0 group-hover:from-sky-500/5 group-hover:to-emerald-500/5 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-sky-500/10 text-sky-500 transition-colors">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">{title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* SECTION 5: Contributors Matrix */}
      <Section className="py-16 border-t border-slate-200/50 dark:border-white/[0.03] bg-white/40 dark:bg-slate-950/10">
        <Container className="max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Contributors</span>
            <h3 className="text-2xl font-light text-slate-950 dark:text-white mt-2">
              The builders behind the workstation
            </h3>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {contributors.map((member) => (
              <div 
                key={member.name}
                className="group relative rounded-2xl border border-slate-255 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md dark:hover:bg-slate-900/50"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-sky-500/0 via-brand-500/0 to-emerald-500/0 opacity-0 group-hover:from-sky-500/5 group-hover:to-emerald-500/5 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative shrink-0">
                      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-sky-400 to-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity duration-300 blur-[1px]" />
                      <div className="relative h-12 w-12 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-850 dark:to-slate-900 border-2 border-white dark:border-slate-950 flex items-center justify-center font-bold text-sm text-slate-700 dark:text-sky-400">
                        {member.initials}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">{member.name}</h5>
                      <span className="text-[10px] text-slate-450 dark:text-slate-400 block mt-0.5">{member.role}</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                    {member.desc}
                  </p>

                  <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-850/60 pt-4 mt-5">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </a>
                    <a href="https://x.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                      <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </a>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 ml-auto flex items-center gap-1 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active Core
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

    </div>
  )
}
