import { useState } from 'react'
import Section from '../components/common/Section'
import Container from '../components/common/Container'
import { 
  FileText, 
  PlayCircle, 
  Cpu, 
  BarChart3, 
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles
} from 'lucide-react'

// FAQ Data
const FAQS = [
  {
    q: "Is my trading data completely private?",
    a: "Yes. Trespero is a fully offline workstation. All imported logs, trade histories, strategies, and notes are saved directly onto your local machine. We collect zero telemetry, tracking data, or remote statistics."
  },
  {
    q: "Which brokers and platforms does the ingestion engine support?",
    a: "We support direct 1-click ingestion of MetaTrader 4 (MT4) and MetaTrader 5 (MT5) detailed HTML/CSV reports. You can also import any standard trading spreadsheets by mapping symbol, type (buy/sell), lots, entry/exit prices, and time columns."
  },
  {
    q: "How does the offline Chart Replay system work?",
    a: "The chart replay system reads candle ticks cached locally in your SQLite database. You can download historical candlestick data (M1, M5, M15, H1, H4, D1) directly from our documentation links or use your own custom CSV imports to replay and backtest trading setups."
  }
]

export default function Features() {
  // Accordion active index
  const [activeFaq, setActiveFaq] = useState(null)



  return (
    <div className="bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-200 min-h-screen">
      
      {/* 1. Custom High-Fidelity Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-slate-950 pt-16 pb-20 border-b border-slate-200 dark:border-slate-900">
        {/* Background Grid Pattern & Glowing Dots */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c705_1px,transparent_1px),linear-gradient(to_bottom,#0284c705_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#0284c70a_1px,transparent_1px),linear-gradient(to_bottom,#0284c70a_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
        
        {/* Colorful Blurred Gradients */}
        <div className="absolute top-12 left-1/4 w-[350px] h-[350px] bg-brand-500/10 dark:bg-brand-500/15 rounded-full blur-[120px] -translate-y-1/2 -z-10 pointer-events-none animate-pulse" />
        <div className="absolute top-24 right-1/4 w-[300px] h-[300px] bg-brand-700/10 dark:bg-brand-700/10 rounded-full blur-[100px] -translate-y-1/2 -z-10 pointer-events-none animate-pulse" />

        <Container className="max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading and Description */}
            <div className="lg:col-span-6 space-y-6 text-left">
              {/* Version Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 dark:border-brand-900/50 bg-brand-50/50 dark:bg-brand-900/10 px-3.5 py-1 text-xs font-semibold text-brand-600 dark:text-brand-350">
                <Sparkles className="w-3 h-3 text-brand-500" />
                <span>Version 2.4 Product Suite</span>
              </div>
              
              {/* Hero Main Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5.5xl font-light tracking-tight text-slate-900 dark:text-white leading-tight">
                A Premium Desktop Workstation. <br />
                <span className="font-semibold bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
                  Engineered For Private Analytics.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-slate-605 dark:text-slate-400 font-light leading-relaxed">
                Experience institutional-grade statement parsing, tick-by-tick candlestick chart replay, and mathematical Kelly position sizing models. 
                <span className="font-normal text-slate-900 dark:text-slate-200"> Sandboxed on your local disk. Zero cloud database latency.</span>
              </p>

            </div>

            {/* Right Column: High-Fidelity Mockup Container */}
            <div className="lg:col-span-6 relative w-full flex items-center justify-center pt-8 lg:pt-0">
              
              {/* Decorative background glow behind the mockup */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-brand-500/10 to-brand-700/10 opacity-30 blur-2xl rounded-full" />
              
              {/* Flat Mockup Image with 16:9 Aspect Ratio */}
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200/60 dark:border-slate-800/80 hover:scale-[1.01] transition-transform duration-300 bg-slate-900 aspect-video">
                <img 
                  src="/images/features_hero_dashboard.png" 
                  alt="Trespero Workstation Terminal" 
                  className="w-full h-full object-cover opacity-90 dark:opacity-95"
                />
              </div>

            </div>
            
          </div>
        </Container>
      </section>


      {/* 3. Section 2: MT4/MT5 History Ingest */}
      <Section id="mt-ingest" className="py-16">
        <Container className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 md:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
              <FileText className="w-3.5 h-3.5" />
              <span>One-Click File Parser</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed">
              Parse Detailed <span className="font-semibold bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">MetaTrader Records</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-light">
              Manually typing spreadsheet logs is tedious. Trespero provides an automated drag-and-drop parser for MetaTrader 4 and MetaTrader 5 detailed statement files.
            </p>
            <ul className="space-y-3">
              {[
                "Parses open/close times, commission costs, swap adjustments, and net profits.",
                "Autolink transaction rows to standard FX, metal, and equity symbol indexes.",
                "Instantly normalizes partial closings, multi-lot step-ins, and stop-loss triggers."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-650 dark:text-slate-350">
                  <CheckCircle2 className="w-4.5 h-4.5 text-brand-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-6 md:order-1">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/10 p-2 backdrop-blur-xl shadow-xl overflow-hidden">
              <img 
                src="/images/journal_dashboard.png" 
                alt="MetaTrader Ingestion Journal Dashboard" 
                className="rounded-xl w-full object-cover shadow-md border border-slate-200 dark:border-slate-800"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Section 3: Chart Replay Terminal */}
      <Section id="chart-replay" className="py-16 border-t border-slate-200 dark:border-slate-900 bg-slate-100/50 dark:bg-slate-900/5">
        <Container className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-650 dark:text-emerald-400 border border-emerald-500/20">
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Offline Replay Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed">
              Backtest Real Candlesticks <span className="font-semibold text-emerald-500">Tick-by-Tick</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-light">
              Static screenshots do not train your execution muscle memory. Trespero features an offline candle streaming player that replays market dynamics under variable speeds.
            </p>
            <ul className="space-y-3">
              {[
                "Replay multi-timeframe candlestick histories concurrently.",
                "Custom replay speeds from slow 0.5s ticks to fast 1-minute updates.",
                "Place test paper trades on replay charts to verify trade setup confirmations."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-650 dark:text-slate-350">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/10 p-2 backdrop-blur-xl shadow-xl overflow-hidden">
              <img 
                src="/images/chart_replay_terminal.png" 
                alt="Interactive Chart Replay Terminal Mockup" 
                className="rounded-xl w-full object-cover shadow-md border border-slate-200 dark:border-slate-800"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. Section 4: Mathematical Position Sizing */}
      <Section id="risk-sizing" className="py-16">
        <Container className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 md:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-650 dark:text-purple-400 border border-purple-500/20">
              <Cpu className="w-3.5 h-3.5" />
              <span>Automated Math Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed">
              Kelly & Risk <span className="font-semibold text-purple-500">Position Sizing Automation</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-light">
              Stop guessing lot sizes or blowing accounts due to faulty conversion math. Trespero computes recommended lots instantly, incorporating custom asset pip conversions and Kelly fractional allocation bounds.
            </p>
            <ul className="space-y-3">
              {[
                "Calculate lot allocations mapping currency pairs, indices, and crypto.",
                "Integrates risk limits based on active relative drawdowns.",
                "Dynamic Kelly fractions to maximize compounding growth rates mathematically."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-650 dark:text-slate-350">
                  <CheckCircle2 className="w-4.5 h-4.5 text-purple-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-6 md:order-1">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/10 p-2 backdrop-blur-xl shadow-xl overflow-hidden">
              <img 
                src="/images/position_risk_calculator.png" 
                alt="Automated Sizing Calculator UI Mockup" 
                className="rounded-xl w-full object-cover shadow-md border border-slate-200 dark:border-slate-800"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. Section 5: Analytical Dashboard */}
      <Section id="analytics-dash" className="py-16 border-t border-slate-200 dark:border-slate-900 bg-slate-100/50 dark:bg-slate-900/5">
        <Container className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Advanced Analytics</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed">
              High-Fidelity <span className="font-semibold text-amber-500">Performance Metrics</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-light">
              Win rate is just a fraction of the story. Trespero unlocks comprehensive performance cards to audit your edge with maximum analytical clarity.
            </p>
            <ul className="space-y-3">
              {[
                "Calculate profit factors, profit-to-drawdown factor, and Sortino ratios.",
                "Breakdown distributions by weekdays, trading sessions, and asset classes.",
                "Review cumulative maximum drawdowns to monitor account leverage safety bounds."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-650 dark:text-slate-350">
                  <CheckCircle2 className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/10 p-2 backdrop-blur-xl shadow-xl overflow-hidden">
              <img 
                src="/images/metrics_breakdown.png" 
                alt="Account Ingestion Performance Analytics Mockup" 
                className="rounded-xl w-full object-cover shadow-md border border-slate-200 dark:border-slate-800"
              />
            </div>
          </div>
        </Container>
      </Section>


      {/* 9. Section 8: FAQ Accordion */}
      <Section className="py-20">
        <Container className="max-w-4xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed">
              Workstation FAQ
            </h2>
            <p className="text-slate-655 dark:text-slate-400 max-w-xl mx-auto font-light text-sm">
              Answering questions regarding privacy, logs compatibility, configurations, and offline integrations.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map(({ q, a }, idx) => {
              const isOpen = activeFaq === idx
              return (
                <div 
                  key={idx} 
                  className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900/30 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-slate-900 dark:text-white transition-colors duration-300"
                  >
                    <span>{q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-550 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-slate-655 dark:text-slate-400 leading-relaxed font-light border-t border-slate-100 dark:border-slate-850/50 pt-4">
                      {a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Container>
      </Section>


    </div>
  )
}
