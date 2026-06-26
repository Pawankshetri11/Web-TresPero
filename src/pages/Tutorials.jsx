import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Clock, X, Youtube, Monitor, Volume2, Maximize2, Settings, ArrowRight } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Section from '../components/common/Section'
import Container from '../components/common/Container'

// 16:9 Aspect Video Preview Graphics for YouTube Mockups

const ReplayPreview = () => (
  <div className="relative w-full h-full bg-slate-955 dark:bg-slate-950/70 overflow-hidden flex flex-col justify-between p-3.5 font-mono select-none">
    {/* Grid Lines */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:12px_12px]" />
    {/* Mini Candlesticks */}
    <div className="relative flex items-end gap-3.5 h-16 w-full justify-center opacity-65">
      <div className="flex flex-col items-center">
        <div className="w-[1px] h-3 bg-emerald-500" />
        <div className="w-2.5 h-8 bg-emerald-500/80 rounded-[1px] border border-emerald-400" />
        <div className="w-[1px] h-4 bg-emerald-500" />
      </div>
      <div className="flex flex-col items-center">
        <div className="w-[1px] h-4 bg-rose-500" />
        <div className="w-2.5 h-10 bg-rose-500/80 rounded-[1px] border border-rose-400" />
        <div className="w-[1px] h-2 bg-rose-500" />
      </div>
      <div className="flex flex-col items-center">
        <div className="w-[1px] h-2 bg-emerald-500" />
        <div className="w-2.5 h-6 bg-emerald-500/80 rounded-[1px] border border-emerald-400" />
        <div className="w-[1px] h-3 bg-emerald-500" />
      </div>
    </div>
    {/* Status Bar */}
    <div className="relative z-10 flex items-center justify-between border-t border-slate-100 dark:border-white/[0.05] pt-1.5 text-[9px] text-slate-400 dark:text-slate-500">
      <span>Timeframe: 15M</span>
      <span>Replay Terminal</span>
    </div>
  </div>
)

const IngestPreview = () => (
  <div className="relative w-full h-full bg-slate-955 dark:bg-slate-950/70 overflow-hidden flex items-center justify-center p-4 font-mono select-none">
    {/* Grid Lines */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:12px_12px]" />
    {/* Schematic Layout */}
    <div className="relative z-10 flex items-center gap-5 opacity-65">
      <div className="h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-550 dark:text-sky-400 text-xs font-semibold">
        CSV
      </div>
      <div className="w-10 h-[1.5px] bg-slate-250 dark:bg-slate-800" />
      <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center text-emerald-600 dark:text-emerald-400 text-[9px] font-semibold">
        <span>DESKTOP</span>
        <span className="font-bold">CLIENT</span>
      </div>
    </div>
  </div>
)

const MathPreview = () => (
  <div className="relative w-full h-full bg-slate-955 dark:bg-slate-950/70 overflow-hidden flex flex-col justify-between p-3.5 font-mono select-none">
    {/* Grid Lines */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:12px_12px]" />
    {/* Math Panel */}
    <div className="relative z-10 grid grid-cols-2 gap-2 mt-1 opacity-65">
      <div className="bg-slate-50/50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.04] p-1.5 rounded-lg">
        <span className="text-[7px] uppercase tracking-wider text-slate-400 dark:text-slate-500 block leading-none">RISK LIMIT</span>
        <span className="text-xs font-bold text-red-500 dark:text-red-400 mt-1 block">1.00%</span>
      </div>
      <div className="bg-slate-50/50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.04] p-1.5 rounded-lg">
        <span className="text-[7px] uppercase tracking-wider text-slate-400 dark:text-slate-500 block leading-none">LOT SIZE</span>
        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1 block">0.50 Lot</span>
      </div>
    </div>
    <div className="relative z-10 flex items-center justify-between border-t border-slate-100 dark:border-white/[0.05] pt-1.5 text-[9px] text-slate-400 dark:text-slate-500">
      <span>Cap: $10,000</span>
      <span>Kelly Calculations</span>
    </div>
  </div>
)

const tutorials = [
  {
    title: 'Trespero Desktop Workstation Walkthrough & Setup',
    desc: 'Learn how to install the offline client, ingest MetaTrader history reports, and sync local settings in under 5 minutes.',
    duration: '8:45',
    youtubeId: 'setup-walkthrough',
    renderPreview: () => <IngestPreview />
  },
  {
    title: 'Automating Kelly Sizing & Position Sizing Simulator',
    desc: 'Master our built-in simulator tool to configure stop-loss pips, decimal values, and capital risk ratios without spreadsheets.',
    duration: '5:30',
    youtubeId: 'kelly-sizing',
    renderPreview: () => <MathPreview />
  },
  {
    title: 'Interactive Chart Replay & Strategy Backtesting',
    desc: 'How to stream historical candlesticks, manage 15+ timeframes, and practice manual execution in the replay terminal.',
    duration: '12:15',
    youtubeId: 'chart-replay',
    renderPreview: () => <ReplayPreview />
  }
]

export default function Tutorials() {
  const [selectedVideo, setSelectedVideo] = useState(null)

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-[#030712] dark:text-slate-200 pb-20 overflow-hidden font-sans">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#0ea5e90a_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90a_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-sky-500/5 dark:bg-sky-500/5 rounded-full blur-[140px] translate-y-1/3 -z-10 pointer-events-none" />

      <PageHeader 
        eyebrow="Tutorials" 
        title="Video Guides & Workstation Demos" 
        subtitle="Learn how to import trade history, set up replays, and automate risk calculations through quick walkthrough videos." 
      />

      <Section className="py-16 relative z-10">
        <Container className="max-w-7xl">
          {/* Grid Layout */}
          <div className="grid gap-8 md:grid-cols-3">
            {tutorials.map((video, idx) => (
              <motion.div 
                key={video.youtubeId} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onClick={() => setSelectedVideo(video)}
                className="group cursor-pointer flex flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-350 hover:-translate-y-1.5 hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900/10 dark:hover:bg-slate-900/20 overflow-hidden"
              >
                <div>
                  {/* Decorative Banner/Graphic Widget with Play Overlay */}
                  <div className="relative overflow-hidden aspect-video border-b border-slate-200/60 dark:border-slate-800/60">
                    {video.renderPreview()}
                    
                    {/* Dark Glass Play Overlay */}
                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/30 flex items-center justify-center transition-colors duration-300">
                      <div className="h-12 w-12 rounded-full bg-white/90 shadow-md flex items-center justify-center text-rose-600 transition-transform duration-300 group-hover:scale-110 dark:bg-slate-900/90 dark:text-rose-500">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-slate-900/90 text-white font-mono text-[9px] font-semibold tracking-wider z-20">
                      {video.duration}
                    </div>
                  </div>

                  <div className="p-5">
                    {/* Meta tag */}
                    <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-wider mb-2.5">
                      <span className="flex items-center gap-1 text-rose-600 dark:text-rose-500 font-bold">
                        <Youtube className="w-3.5 h-3.5 fill-current" />
                        YouTube
                      </span>
                      <span className="h-1 w-1 rounded-full bg-slate-350 dark:bg-slate-700" />
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-sky-500" />
                        {video.duration}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors duration-300 leading-snug">
                      {video.title}
                    </h3>
                    
                    <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-light mt-2.5">
                      {video.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-4 border-t border-slate-100 dark:border-slate-850/60 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 group-hover:text-sky-500 dark:text-sky-400 dark:group-hover:text-sky-300 transition-colors">
                    Watch Video
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Interactive Video Player Modal Overlay */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl rounded-2xl border border-slate-200 bg-slate-900 shadow-2xl dark:border-slate-800 overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex h-12 items-center justify-between border-b border-slate-800 bg-slate-950 px-4">
                <span className="text-xs font-medium text-slate-300 truncate max-w-md">
                  Watching: {selectedVideo.title}
                </span>
                <button 
                  onClick={() => setSelectedVideo(null)}
                  className="h-7 w-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-850 transition duration-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Mock YouTube Video Player Viewport */}
              <div className="relative aspect-video bg-slate-950 w-full flex flex-col justify-between">
                
                {/* Overlay Poster */}
                <div className="absolute inset-0 z-10 flex flex-col justify-between p-6">
                  {/* Watermark logo */}
                  <div className="flex items-center gap-2 self-start bg-slate-950/60 backdrop-blur px-3 py-1.5 rounded-full border border-white/5">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-white tracking-wider uppercase font-mono">Trespero Demo Playback</span>
                  </div>

                  {/* Play trigger button */}
                  <div className="self-center flex flex-col items-center gap-3">
                    <div className="h-16 w-16 rounded-full bg-red-600/90 shadow-[0_0_30px_rgba(220,38,38,0.4)] flex items-center justify-center text-white scale-100 hover:scale-105 transition-transform duration-300">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </div>
                    <span className="text-xs font-bold text-white font-mono tracking-wide bg-slate-950/75 px-3 py-1 rounded">
                      Demo Video Placeholder ({selectedVideo.duration})
                    </span>
                  </div>

                  {/* Player controls bar */}
                  <div className="w-full bg-gradient-to-t from-slate-950/90 to-transparent p-4 absolute bottom-0 left-0 right-0 flex items-center justify-between text-slate-400 font-mono text-[10px]">
                    <div className="flex items-center gap-4">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <Volume2 className="w-3.5 h-3.5 text-slate-350" />
                      <span>0:00 / {selectedVideo.duration}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Settings className="w-3.5 h-3.5" />
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                </div>

                {/* Player Grid Mesh Background */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

              </div>
              
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
