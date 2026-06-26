import { useState } from 'react'
import { 
  Monitor, 
  Globe, 
  Download as DownloadIcon, 
  ShieldCheck, 
  Cpu, 
  HardDrive, 
  Terminal, 
  HelpCircle, 
  ChevronDown, 
  Lock, 
  CheckCircle 
} from 'lucide-react'
import Section from '../components/common/Section'
import Container from '../components/common/Container'

export default function Download() {
  const [activeFaq, setActiveFaq] = useState(null)

  const faqs = [
    {
      question: 'Is TresPero completely free to use?',
      answer: 'Yes, the TresPero desktop application and core charting indicators are currently 100% free with no monthly subscription. Our goal is to provide raw signal clarity to individual retail traders.'
    },
    {
      question: 'How do I establish a connection to my broker?',
      answer: 'TresPero utilizes a non-custodial API sync system. You can connect your Vantage or MetaTrader (MT4/MT5) credentials directly inside the app settings under the Secure Sync tab. We never store or manage your capital.'
    },
    {
      question: 'Are there version requirements for Windows?',
      answer: 'Yes, the native desktop application requires Windows 10 or Windows 11 (64-bit systems). We recommend at least 4GB of RAM for real-time websocket rendering of multiple asset classes.'
    }
  ]

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#070a13] dark:text-slate-100 relative overflow-hidden pb-20">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-500/5 dark:bg-sky-500/10 rounded-full blur-[120px] -translate-y-1/2 -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px] translate-y-1/3 -z-10 pointer-events-none" />

      {/* Hero Header */}
      <header className="relative border-b border-slate-200 bg-white/70 backdrop-blur-md dark:border-white/[0.04] dark:bg-white/[0.01]">
        <div className="container-x py-16 md:py-24 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-emerald-400">
            Engine Distribution
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed">
            Download <span className="font-medium text-brand-600 dark:text-sky-400">TresPero</span> Client
          </h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto font-light text-base md:text-lg">
            Access direct, low-latency market signals via our native Windows engine, or prepare for cloud web access.
          </p>
        </div>
      </header>

      {/* Main Download Options */}
      <Section className="relative z-10 py-16 pb-8">
        <Container className="max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2">
            
            {/* Windows Desktop App */}
            <div className="relative group flex flex-col justify-between p-8 rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:scale-[1.01] hover:border-emerald-500/30 hover:shadow-[0_24px_60px_rgba(16,185,129,0.08)] dark:border-white/[0.06] dark:bg-gradient-to-b dark:from-white/[0.03] dark:to-white/[0.01] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              {/* Top border highlight glow */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-3xl" />
              
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-green-50 text-green-600 border border-green-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20">
                    <Monitor className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="rounded-full bg-green-50 border border-green-100 px-3 py-1 text-[11px] font-medium tracking-wide text-green-600 uppercase dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400">
                    Live Build
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white tracking-wide">Windows Desktop App</h3>
                <p className="text-xs text-slate-500 mt-1.5 font-light">Version 1.2.0 • 84 MB • Installer (.exe)</p>
                
                <p className="text-slate-650 mt-5 text-sm leading-relaxed font-light dark:text-slate-400">
                  Full desktop client featuring low-level CPU optimization, instant WebSocket connections, and customizable risk size calculators.
                </p>

                {/* Specs list */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 dark:border-slate-800/60 text-xs text-slate-500 dark:text-slate-450">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-slate-400" />
                    <span>64-bit Architecture</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-3.5 h-3.5 text-slate-400" />
                    <span>120 MB Storage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-slate-400" />
                    <span>Vantage API Ready</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Secure Sandboxed</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <button className="relative w-full overflow-hidden inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4 text-sm font-medium text-white shadow-lg shadow-emerald-500/10 transition duration-300 hover:from-emerald-600 hover:to-teal-700 hover:shadow-emerald-500/20 hover:-translate-y-0.5 active:translate-y-0 dark:shadow-emerald-950/20">
                  <DownloadIcon className="w-4 h-4" />
                  Download for Windows
                </button>
              </div>
            </div>

            {/* Web Application */}
            <div className="relative group flex flex-col justify-between p-8 rounded-3xl border border-slate-200 bg-white/60 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:scale-[1.01] hover:border-sky-500/20 dark:border-white/[0.03] dark:bg-white/[0.01]">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-brand-600 border border-sky-100 dark:bg-sky-500/10 dark:text-sky-400 dark:border-sky-500/20">
                    <Globe className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="rounded-full bg-sky-50/50 border border-sky-100/50 px-3 py-1 text-[11px] font-medium tracking-wide text-brand-600 uppercase dark:bg-white/[0.04] dark:border-white/[0.06] dark:text-slate-400">
                    Coming Soon
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-250 tracking-wide">Cloud Web App</h3>
                <p className="text-xs text-slate-500 mt-1.5 font-light dark:text-slate-500">Universal browser access • Zero local installation</p>
                
                <p className="text-slate-650 mt-5 text-sm leading-relaxed font-light dark:text-slate-400">
                  Access your position simulators, broker metrics, and signal feeds directly in any browser on macOS, Linux, iOS, or Android devices.
                </p>

                {/* Specs list */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 dark:border-slate-800/60 text-xs text-slate-500 dark:text-slate-550">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>No install required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>Mobile browser responsive</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>Cloud db data syncing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>Edge CDN caching</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <button 
                  disabled
                  className="w-full inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 px-6 py-4 text-sm font-medium text-slate-400 dark:border-white/[0.04] dark:bg-white/[0.01] dark:text-slate-600"
                >
                  Launch Web Client
                </button>
              </div>
            </div>

          </div>
        </Container>
      </Section>

      {/* Security Check Section */}
      <section className="py-6 border-b border-slate-200/50 dark:border-white/[0.03]">
        <Container className="max-w-5xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 px-6 py-3 rounded-2xl bg-white/40 border border-slate-200/60 dark:bg-white/[0.01] dark:border-white/[0.03] text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              SHA-256 Integrity Verified
            </span>
            <span className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
            <span>Code Signed Certificate</span>
            <span className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
            <span>Antivirus Clean (0 alerts)</span>
          </div>
        </Container>
      </section>

      {/* Clean FAQ section */}
      <section className="py-16">
        <Container className="max-w-3xl">
          <div className="text-center mb-10">
            <HelpCircle className="w-8 h-8 text-brand-500 mx-auto mb-3" />
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Download & Install FAQs</h2>
            <p className="text-sm text-slate-500 mt-2">Answers to common setup and credential questions.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index
              return (
                <div 
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white/80 dark:border-white/[0.04] dark:bg-white/[0.01] overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm font-medium text-slate-900 dark:text-white hover:bg-slate-50/50 dark:hover:bg-white/[0.02]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={['w-4 h-4 text-slate-400 transition-transform duration-350', isOpen ? 'rotate-180' : ''].join(' ')} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-550 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-white/[0.02]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Container>
      </section>

    </div>
  )
}
