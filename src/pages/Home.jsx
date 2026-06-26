import { useState, useEffect } from 'react'
import {
  TrendingUp,
  Sliders,
  ShieldAlert,
  Check,
  Info,
  DollarSign,
  Percent,
  Monitor,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  Award,
  ChevronRight,
  FileText
} from 'lucide-react'

const INITIAL_TRADES = [
  {
    id: 'TRADE01',
    symbol: 'EURUSD',
    type: 'BUY',
    lots: 1.25,
    openPrice: 1.0820,
    closePrice: 1.0894,
    profit: 925.00,
    logic: 'Trade triggered on 4H candlestick rejection at support. Kelly calculator recommended 1.25 lots matching 1.0% account risk. Targets reached under 18 hours.',
    status: 'WIN',
    pipValue: 10.00
  },
  {
    id: 'TRADE02',
    symbol: 'XAUUSD',
    type: 'SELL',
    lots: 0.50,
    openPrice: 2355.00,
    closePrice: 2342.80,
    profit: 610.00,
    logic: 'Double top rejection on daily charts. Drawdown risk minimized by trailing stop loss order values at break-even after TP1.',
    status: 'WIN',
    pipValue: 10.00
  },
  {
    id: 'TRADE03',
    symbol: 'GBPJPY',
    type: 'BUY',
    lots: 0.80,
    openPrice: 201.80,
    closePrice: 202.45,
    profit: 480.00,
    logic: 'Structure breakout on 15M timeframe. Fast execution check verified no slippage during high-volatility window.',
    status: 'WIN',
    pipValue: 6.45
  },
  {
    id: 'TRADE04',
    symbol: 'BTCUSD',
    type: 'BUY',
    lots: 0.10,
    openPrice: 63500.00,
    closePrice: 64250.00,
    profit: 75.00,
    logic: 'Consolidation breakout above key range high. Volume profiles indicate heavy buyer absorption at $63k.',
    status: 'WIN',
    pipValue: 1.00
  }
]

const CALC_ASSETS = [
  { id: 'EURUSD', name: 'EUR / USD', pipValue: 10.00 },
  { id: 'GBPJPY', name: 'GBP / JPY', pipValue: 6.45 },
  { id: 'XAUUSD', name: 'Gold (XAU / USD)', pipValue: 10.00 },
  { id: 'BTCUSD', name: 'Bitcoin (BTC / USD)', pipValue: 1.00 }
]

export default function Home() {
  // Trades State
  const [trades, setTrades] = useState(INITIAL_TRADES)
  const [selectedTradeId, setSelectedTradeId] = useState('TRADE01')
  
  // Position Calculator State
  const [calcBalance, setCalcBalance] = useState(10000)
  const [calcRisk, setCalcRisk] = useState(1)
  const [calcSL, setCalcSL] = useState(25)
  const [calcAssetId, setCalcAssetId] = useState('EURUSD')

  // Live simulation update (re-calculates mock values)
  useEffect(() => {
    const interval = setInterval(() => {
      setTrades((prevTrades) =>
        prevTrades.map((trade) => {
          const isCrypto = trade.symbol === 'BTCUSD'
          const isGold = trade.symbol === 'XAUUSD'
          const isJpy = trade.symbol === 'GBPJPY'
          
          let delta = 0
          if (isCrypto) {
            delta = (Math.random() - 0.5) * 5
          } else if (isGold) {
            delta = (Math.random() - 0.5) * 0.15
          } else if (isJpy) {
            delta = (Math.random() - 0.5) * 0.02
          } else {
            delta = (Math.random() - 0.5) * 0.0001
          }

          const newClosePrice = Number((trade.closePrice + delta).toFixed(isCrypto ? 2 : isGold ? 2 : isJpy ? 2 : 4))
          const profitDelta = (newClosePrice - trade.openPrice) * trade.lots * (isCrypto ? 1 : isGold ? 100 : isJpy ? 100 : 10000)
          const newProfit = Number((trade.type === 'BUY' ? profitDelta : -profitDelta).toFixed(2))

          return {
            ...trade,
            closePrice: newClosePrice,
            profit: newProfit,
          }
        })
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  // Sizing calculation: Risk Amount / (SL * Pip Value)
  const selectedCalcAsset = CALC_ASSETS.find((a) => a.id === calcAssetId) || CALC_ASSETS[0]
  const riskAmount = Number((calcBalance * (calcRisk / 100)).toFixed(2))
  const standardLots = Number((riskAmount / (calcSL * selectedCalcAsset.pipValue)).toFixed(2))
  const miniLots = Number((standardLots * 10).toFixed(1))
  const microLots = Number((standardLots * 100).toFixed(0))

  const selectedTrade = trades.find((t) => t.id === selectedTradeId) || trades[0]

  return (
    <div className="overflow-hidden bg-slate-50 transition-colors duration-300 dark:bg-slate-950">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-20 dark:border-slate-900 dark:bg-[#070a13] lg:py-28">
        {/* Glow Effects */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#0ea5e908_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e908_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute top-10 left-1/3 w-[380px] h-[380px] bg-brand-500/5 dark:bg-brand-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8 relative z-10">
          
          {/* Left Column: Copy & Actions */}
          <div className="text-center lg:col-span-7 lg:text-left space-y-6">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 dark:border-sky-950/60 bg-sky-50/40 dark:bg-sky-950/20 px-3.5 py-1.5 text-xs font-semibold text-brand-600 dark:text-sky-350 transition-all">
              <Sparkles className="h-3.5 w-3.5 text-sky-500" />
              <span>Offline-First Analytics Workstation</span>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.85rem] font-light tracking-tight text-slate-900 dark:text-white leading-tight">
              Analyze Trade Logs with <br />
              <span className="font-semibold bg-gradient-to-r from-sky-500 via-brand-500 to-emerald-500 bg-clip-text text-transparent">
                Complete Data Privacy.
              </span>
            </h1>
            
            {/* Subtitle Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Trespero is an offline-first trading analytics workstation. Ingest MetaTrader statement logs, replay tick-by-tick candlestick histories, and evaluate risk sizing math securely on your local disk.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 border-t border-slate-100 dark:border-slate-900 pt-8 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">100%</p>
                <p className="text-[10px] uppercase font-medium text-slate-400 dark:text-slate-500 tracking-wider mt-1">Data Isolation</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">1-Click</p>
                <p className="text-[10px] uppercase font-medium text-slate-400 dark:text-slate-500 tracking-wider mt-1">MT4/MT5 Parser</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">15+</p>
                <p className="text-[10px] uppercase font-medium text-slate-400 dark:text-slate-500 tracking-wider mt-1">Replay Speeds</p>
              </div>
            </div>
          </div>

          {/* Right Column: High-Fidelity Desktop Mockup Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[480px] lg:max-w-none">
              {/* Outer soft shadow glow */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-sky-500/20 to-emerald-500/20 opacity-40 blur-xl dark:opacity-55 pointer-events-none" />
              
              {/* App frame container */}
              <div className="relative rounded-2xl border border-slate-200/80 bg-white shadow-2xl overflow-hidden dark:border-slate-800/80 dark:bg-slate-950 transition duration-500 hover:scale-[1.01]">
                {/* Title Bar mock */}
                <div className="flex h-10 items-center justify-between border-b border-slate-100 bg-slate-50 dark:border-slate-900 dark:bg-slate-950 px-4">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase font-mono">Trespero Workstation Client</span>
                  <Monitor className="h-3.5 w-3.5 text-slate-400 dark:text-slate-600" />
                </div>
                
                {/* App graphic display */}
                <div className="aspect-video w-full bg-slate-950 relative">
                  <img 
                    src="/images/features_hero_dashboard.png" 
                    alt="Trespero Workspace Terminal Mockup" 
                    className="w-full h-full object-cover opacity-95 dark:opacity-90"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Pillars Section */}
      <section id="features-section" className="py-20 md:py-24 bg-slate-50/50 dark:bg-[#090d18]/40 border-b border-slate-200 dark:border-slate-900">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-sky-350">Secure Architecture</span>
            <h2 className="text-3xl font-light text-slate-900 dark:text-white sm:text-4xl tracking-tight leading-relaxed">
              Workstation Tools Built for <span className="font-semibold bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent">Secure Backtesting</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-light max-w-2xl mx-auto">
              No remote database tracking. Trespero parses detailed reports offline using local configurations and runs Kelly risk sizing coefficient formulas.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldAlert,
                title: 'Non-Custodial Data Isolation',
                desc: 'Your credentials, API keys, and trade history databases stay strictly local in AppData directories. 100% private.',
                color: 'text-red-500 bg-red-50 dark:bg-red-950/20'
              },
              {
                icon: FileText,
                title: 'MT4/MT5 History Ingest',
                desc: 'Import MetaTrader reports or spreadsheet logs. Automatically parse lots, execution prices, and trade outcomes.',
                color: 'text-sky-500 bg-sky-50 dark:bg-sky-950/20'
              },
              {
                icon: Sliders,
                title: 'Multi-Timeframe Chart Replay',
                desc: 'Stream candlesticks and practice executions offline. Backtest custom trading strategies across 15+ timeframes.',
                color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20'
              },
              {
                icon: Info,
                title: 'Kelly Position Calculator',
                desc: 'Calculate recommended lot sizing coefficients instantly based on stop-loss pips and account margin boundaries.',
                color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/20'
              },
              {
                icon: CheckCircle2,
                title: 'Drawdown Risk Protection',
                desc: 'Protect trading capital with exact risk-to-reward metrics visual guides to keep track of performance limits.',
                color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20'
              },
              {
                icon: Award,
                title: '100% Free Workstation Client',
                desc: 'Download the offline desktop client to access all calculators and parsers. Free from subscriptions or paywalls.',
                color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/20'
              }
            ].map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="group relative rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800/80 dark:bg-slate-900/25 dark:hover:bg-slate-900/40 overflow-hidden"
              >
                {/* Visual top hover border glow strip */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className={`inline-grid h-11 w-11 place-items-center rounded-2xl ${color} mb-5 border border-slate-100 dark:border-slate-800/60`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2 tracking-wide">{title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Redesigned Performance Stats Dashboard */}
      <section className="bg-white py-20 border-y border-slate-200 dark:bg-slate-950 dark:border-slate-900">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            
            {/* Left Section: Parsed Trade Logs Table */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-sky-350">Local Database Ingested Logs</span>
                  <h3 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mt-1">
                    Performance <span className="font-semibold bg-gradient-to-r from-sky-500 to-brand-600 bg-clip-text text-transparent">Analytics</span>
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-50 dark:bg-slate-900/60 px-3 py-1.5 rounded-full border border-slate-100 dark:border-slate-800 self-start sm:self-center">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-sky-500" />
                  <span>Auto-updating cached data</span>
                </div>
              </div>

              {/* Grid/Table of ingested trades */}
              <div className="space-y-3">
                {trades.map((trade) => {
                  const isSelected = selectedTradeId === trade.id
                  return (
                    <button
                      key={trade.id}
                      onClick={() => setSelectedTradeId(trade.id)}
                      className={[
                        'w-full flex flex-col sm:flex-row sm:items-center justify-between p-4.5 rounded-2xl border transition-all duration-300 text-left font-sans',
                        isSelected
                          ? 'border-brand-500 bg-sky-50/10 shadow-md scale-[1.005] dark:border-sky-500 dark:bg-sky-950/10'
                          : 'border-slate-200 bg-white hover:border-slate-350 dark:border-slate-800 dark:bg-slate-900/30 dark:hover:border-slate-700 hover:shadow-sm'
                      ].join(' ')}
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-500/10 dark:bg-sky-500/5 font-mono text-xs font-semibold text-brand-600 shrink-0">
                          {trade.symbol.slice(0, 3)}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                             <p className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">{trade.symbol}</p>
                             <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${trade.type === 'BUY' ? 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400'}`}>
                              {trade.type}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-450 uppercase">Lots: {trade.lots.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="mt-3 sm:mt-0 flex items-center justify-between sm:justify-end gap-8">
                        <div className="font-mono text-xs">
                          <p className="text-slate-400">Entry: {trade.openPrice.toFixed(2)}</p>
                          <p className="text-slate-550">Close: {trade.closePrice.toFixed(2)}</p>
                        </div>
                        
                        <div className="text-right shrink-0">
                          <span className="text-[10px] text-slate-455 uppercase block font-semibold">Net Profit</span>
                           <span className="font-mono text-sm font-semibold text-green-500 mt-0.5 block">
                            +${trade.profit.toFixed(2)}
                          </span>
                        </div>

                        <ChevronRight className="hidden sm:block h-5 w-5 text-slate-450" />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right Section: Ingested Trade analytical breakdown */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/85 dark:bg-slate-900/30 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white">Trade {selectedTrade.id} Breakdown</h4>
                    <span className="text-[10px] text-slate-500 font-mono">Ingested Record</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold font-mono">
                    {selectedTrade.status}
                  </span>
                </div>

                {/* Database levels */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 dark:bg-slate-950 dark:border-slate-850 shadow-sm">
                    <span className="text-[9px] uppercase text-slate-400 font-semibold tracking-wider block">Total Volume</span>
                    <p className="font-mono text-base font-semibold text-slate-900 dark:text-white mt-1">{selectedTrade.lots.toFixed(2)} Lots</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 dark:bg-slate-950 dark:border-slate-850 shadow-sm">
                    <span className="text-[9px] uppercase text-slate-400 font-semibold tracking-wider block">Net Return</span>
                    <p className="font-mono text-base font-semibold text-green-500 mt-1">+${selectedTrade.profit.toFixed(2)}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 dark:bg-slate-950 dark:border-slate-850 shadow-sm">
                    <span className="text-[9px] uppercase text-slate-400 font-semibold tracking-wider block">Execution Entry</span>
                    <p className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-350 mt-1">{selectedTrade.openPrice.toFixed(2)}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border border-slate-100 dark:bg-slate-950 dark:border-slate-850 shadow-sm">
                    <span className="text-[9px] uppercase text-slate-400 font-semibold tracking-wider block">Execution Close</span>
                    <p className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-350 mt-1">{selectedTrade.closePrice.toFixed(2)}</p>
                  </div>
                </div>

                {/* Analytical comments */}
                <div className="mt-6 space-y-2">
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                    <Info className="h-4 w-4 text-sky-500" />
                    Ingested Record Analytics
                  </span>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 font-light">
                    {selectedTrade.logic}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Position and Risk Calculator Section */}
      <section className="py-20 md:py-24 bg-slate-50/50 dark:bg-[#090d18]/40 border-b border-slate-200 dark:border-slate-900">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
            
            <div className="lg:col-span-5 text-center lg:text-left space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">Position calculation tool</span>
              <h2 className="text-3xl font-light text-slate-900 dark:text-white sm:text-4xl mt-2 tracking-tight leading-relaxed">
                Evaluate Risk Ratios. <br />
                <span className="font-semibold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">Never Guess Your Lots.</span>
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 font-light max-w-xl mx-auto lg:mx-0">
                Position sizing is the key to trading consistency. Calculate correct sizing based on currency pip values, stops, and equity targets inside the local workspace.
              </p>
              
              <div className="mt-8 space-y-3.5 text-left inline-block lg:block">
                {[
                  'Computes pip values for Forex, Gold, and Crypto indices.',
                  'Protects trade balances from leverage risks.',
                  'Outputs standard, mini, and micro lots side-by-side.'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light">
                    <div className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-450 border border-emerald-500/25">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl dark:border-slate-800/80 dark:bg-slate-900/30">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-4 flex items-center gap-2">
                  <Sliders className="h-4.5 w-4.5 text-brand-500" />
                  Workstation Risk Calculator Simulator
                </h3>
                
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Account Balance */}
                  <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
                      <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                      Account Balance ($)
                    </label>
                    <input 
                      type="number" 
                      value={calcBalance}
                      onChange={(e) => setCalcBalance(Number(e.target.value))}
                      className="w-full rounded-2xl border border-slate-250 bg-slate-50 px-4 py-3 font-mono text-sm font-semibold text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white focus:ring-1 focus:ring-brand-500/20"
                    />
                    <input 
                      type="range"
                      min="1000"
                      max="100000"
                      step="1000"
                      value={calcBalance}
                      onChange={(e) => setCalcBalance(Number(e.target.value))}
                      className="w-full mt-3.5 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
                    />
                  </div>

                  {/* Risk Percentage */}
                  <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
                      <Percent className="h-3.5 w-3.5 text-brand-500" />
                      Risk Percentage (%)
                    </label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={calcRisk}
                      onChange={(e) => setCalcRisk(Number(e.target.value))}
                      className="w-full rounded-2xl border border-slate-250 bg-slate-50 px-4 py-3 font-mono text-sm font-semibold text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white focus:ring-1 focus:ring-brand-500/20"
                    />
                    <input 
                      type="range"
                      min="0.25"
                      max="5"
                      step="0.25"
                      value={calcRisk}
                      onChange={(e) => setCalcRisk(Number(e.target.value))}
                      className="w-full mt-3.5 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
                    />
                  </div>

                  {/* Stop Loss in Pips */}
                  <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
                      <AlertTriangle className="h-3.5 w-3.5 text-yellow-500" />
                      Stop Loss (Pips)
                    </label>
                    <input 
                      type="number" 
                      value={calcSL}
                      onChange={(e) => setCalcSL(Number(e.target.value))}
                      className="w-full rounded-2xl border border-slate-250 bg-slate-50 px-4 py-3 font-mono text-sm font-semibold text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white focus:ring-1 focus:ring-brand-500/20"
                    />
                    <input 
                      type="range"
                      min="5"
                      max="150"
                      step="1"
                      value={calcSL}
                      onChange={(e) => setCalcSL(Number(e.target.value))}
                      className="w-full mt-3.5 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
                    />
                  </div>

                  {/* Asset Selection */}
                  <div>
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
                      <TrendingUp className="h-3.5 w-3.5 text-sky-500" />
                      Asset Class
                    </label>
                    <select
                      value={calcAssetId}
                      onChange={(e) => setCalcAssetId(e.target.value)}
                      className="w-full rounded-2xl border border-slate-250 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-955 focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-955 dark:text-slate-200"
                    >
                      {CALC_ASSETS.map((asset) => (
                        <option key={asset.id} value={asset.id}>
                          {asset.name} ({asset.id === 'BTCUSD' ? 'Crypto' : 'Pip value $' + asset.pipValue})
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-slate-400 mt-3 font-medium">
                      Est. Pip Value of 1 Standard Lot: ${selectedCalcAsset.pipValue.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Outputs Panel */}
                <div className="mt-8 rounded-2xl bg-slate-950 p-5 border border-slate-850">
                  <div className="flex justify-between items-center text-sm border-b border-slate-850 pb-4">
                    <span className="text-slate-400">Total Capital Risked:</span>
                    <span className="font-mono text-base font-semibold text-emerald-400">${riskAmount.toFixed(2)}</span>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850/50">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Standard Lots</span>
                      <span className="font-mono text-base font-semibold text-white block mt-1">
                        {standardLots > 0 ? standardLots : '0.01 min'}
                      </span>
                    </div>
                    <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850/50">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Mini Lots</span>
                      <span className="font-mono text-base font-semibold text-sky-450 block mt-1">
                        {miniLots > 0 ? miniLots : '0.1'}
                      </span>
                    </div>
                    <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850/50">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Micro Lots</span>
                      <span className="font-mono text-base font-semibold text-indigo-400 block mt-1">
                        {microLots > 0 ? microLots : '1'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. User Testimonials Grid */}
      <section className="bg-white py-20 border-t border-slate-200 dark:bg-slate-950 dark:border-slate-900">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-sky-350">Trader Feedback</span>
            <h2 className="text-3xl font-light text-slate-900 dark:text-white tracking-tight">
              Loved by <span className="font-semibold bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent">Retail Traders</span> Worldwide
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: 'Alex Rivera',
                handle: '@ariverafx',
                avatar: 'AR',
                content: 'TresPero has completely eliminated my habit of taking impulsive trades. The layout is extremely clean and the risk sizing tool literally saves me time on every entry.'
              },
              {
                name: 'Kenji Sato',
                handle: '@kenjitrade',
                avatar: 'KS',
                content: 'The offline data isolation is exactly what I wanted. I parse my MT5 HTML detailed reports on my local workstation client and get instant stats checks. No remote databases.'
              },
              {
                name: 'Sarah Jenkins',
                handle: '@sarah_trades',
                avatar: 'SJ',
                content: 'Finally, an application that understands what trading log ingestion means! The simulator lets me backtest trade logs in seconds without opening spreadsheets.'
              }
            ].map(({ name, handle, avatar, content }) => (
              <div 
                key={name}
                className="rounded-3xl border border-slate-200 bg-slate-50/50 p-7 transition duration-300 dark:border-slate-800/80 dark:bg-slate-900/25 hover:shadow-md"
              >
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-455 italic font-light">
                  "{content}"
                </p>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-800/60">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-tr from-sky-500 to-emerald-500 text-white font-semibold text-xs shadow-sm">
                    {avatar}
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900 dark:text-white text-sm">{name}</h5>
                    <span className="text-xs text-slate-450 dark:text-slate-500">{handle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
