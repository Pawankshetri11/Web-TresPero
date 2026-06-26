import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Lightbulb, 
  Menu, 
  X, 
  Terminal, 
  ChevronRight,
  ClipboardCheck,
  Copy
} from 'lucide-react'

const TOP_TABS = [
  { id: 'guides', label: 'Guides' },
  { id: 'api', label: 'API References' },
  { id: 'coding-plan', label: 'Installation' },
  { id: 'release-notes', label: 'Released Notes' }
]

const CATEGORIES_BY_TAB = {
  'coding-plan': [
    {
      id: 'workstation-setup',
      title: 'Trespero Workstation Setup',
      items: [
        { id: 'install-windows', title: 'Windows Setup (.exe)' },
        { id: 'install-cli', title: 'Terminal CLI Tool' },
        { id: 'local-sandbox', title: 'AppData Sandbox Folder' }
      ]
    },
    {
      id: 'api-config',
      title: 'API Configuration',
      items: [
        { id: 'tiingo-api', title: 'Tiingo API Key' },
        { id: 'mt-integration', title: 'MetaTrader Integration' }
      ]
    },
    {
      id: 'risk-setup',
      title: 'Risk Calculator Setup',
      items: [
        { id: 'kelly-sizing', title: 'Kelly Calculator Setup' }
      ]
    }
  ],
  'guides': [
    {
      id: 'getting-started',
      title: 'Getting Started',
      items: [
        { id: 'intro', title: 'Introduction to Trespero' },
        { id: 'core-features', title: 'Core Workstation Features' }
      ]
    }
  ],
  'api': [
    {
      id: 'reference',
      title: 'REST API & Commands Reference',
      items: [
        { id: 'ingestion-api', title: 'Ingestion REST API' },
        { id: 'simulator-cli', title: 'Simulator CLI runner' }
      ]
    }
  ],
  'release-notes': [
    {
      id: 'changelog',
      title: 'Changelog History',
      items: [
        { id: 'v120', title: 'Version 1.2.0 (Latest)' },
        { id: 'v110', title: 'Version 1.1.0' }
      ]
    }
  ]
}

const DOCUMENTS = {
  // coding-plan (Installation) documents
  'install-windows': {
    title: 'Installing Trespero Desktop on Windows',
    description: 'Trespero runs as a native 64-bit desktop workstation application. Follow this guide to download the installer, run the setup wizard, and verify the offline directory.',
    notice: 'Always download setup installers directly from the official downloads page.',
    sections: [
      {
        title: 'Step 1: Run the Desktop Setup Wizard',
        tabs: [
          {
            id: 'installer-exe',
            label: 'Recommended Desktop Installer',
            content: (
              <div className="space-y-4">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mt-2">Prerequisites:</p>
                <ul className="space-y-3.5 text-slate-655 dark:text-slate-350 text-[14.5px] leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>Double-click the downloaded <code className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-1.5 py-0.5 rounded font-mono text-emerald-600 dark:text-emerald-400 text-[13px]">Trespero-Setup.exe</code> file.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>The setup wizard installs all offline charting databases, local backtesting profiles, and simulation UI variables into your local user workspace.</span>
                  </li>
                </ul>
              </div>
            )
          },
          {
            id: 'manual-zip',
            label: 'Manual Extract Method',
            content: (
              <div className="space-y-4">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mt-2">Steps:</p>
                <ul className="space-y-3.5 text-slate-655 dark:text-slate-350 text-[14.5px] leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>Extract the ZIP folder contents to your preferred local directory.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>Launch the binary executable file directly to start the offline trading interface.</span>
                  </li>
                </ul>
              </div>
            )
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Security Notice' },
      { id: 'step-1', label: 'Step 1: Setup Wizard' }
    ]
  },
  'install-cli': {
    title: 'Installing the Trespero Terminal CLI Tool',
    description: 'For automated backtesting scripts, risk metrics logging, and headless strategy simulator execution, you can install the CLI helper package.',
    notice: 'Node.js 18 or newer is required to execute commands in your terminal console.',
    sections: [
      {
        title: 'CLI Installation Commands',
        tabs: [
          {
            id: 'npm-install',
            label: 'Recommended NPM Command',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Open your development terminal and run the global package setup:</p>
              </div>
            ),
            code: 'npm install -g @trespero/cli'
          },
          {
            id: 'npx-run',
            label: 'NPX Headless Run',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Run calculations or trigger simulations instantly without persistent installation:</p>
              </div>
            ),
            code: 'npx @trespero/cli --run-sim'
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'npm-install', label: 'NPM Install' },
      { id: 'npx-run', label: 'NPX Execution' }
    ]
  },
  'local-sandbox': {
    title: 'Local AppData Sandbox Folder Directory',
    description: 'Trespero stores all transaction histories, trade configuration profiles, and charting telemetry variables strictly in isolated user directories.',
    notice: 'Directories are private. Uninstalling the client program does not delete your database logs.',
    sections: [
      {
        title: 'Local Sandboxed Directory Paths',
        tabs: [
          {
            id: 'win-path',
            label: 'Windows Path',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Local SQLite transaction databases and configuration parameters are cached at:</p>
              </div>
            ),
            code: '%USERPROFILE%\\AppData\\Local\\Trespero\\'
          },
          {
            id: 'mac-path',
            label: 'macOS / Linux Path',
            content: (
              <div className="space-y-4">
                <p className="text-slate-655 dark:text-slate-350 text-[14.5px]">Config profiles and local databases are saved under your user home profile folder:</p>
              </div>
            ),
            code: '~/.trespero/'
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'win-path', label: 'Windows Sandbox' },
      { id: 'mac-path', label: 'Unix Sandbox' }
    ]
  },
  'tiingo-api': {
    title: 'Configuring Tiingo API Keys for Chart Replays',
    description: 'Set up external price feeds in your client to stream historical candlesticks, support 15+ timeframes, and practice execution routines.',
    notice: 'Tiingo developer access keys are completely free and can be created on their portal.',
    sections: [
      {
        title: 'Registering and Storing API Tokens',
        tabs: [
          {
            id: 'tiingo-var',
            label: 'Environment Key Setup',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Generate a key at Tiingo.com, navigate to Settings in the Trespero dashboard and paste it, or define it in your shell profile variables:</p>
              </div>
            ),
            code: 'export TRESPERO_TIINGO_KEY="your_api_token_here"'
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Important Notice' },
      { id: 'tiingo-var', label: 'Key Setup' }
    ]
  },
  'mt-integration': {
    title: 'MetaTrader Terminal Directory Integrations',
    description: 'Link active MetaTrader 4 or MetaTrader 5 directories to instantly load transaction records and sync open trades.',
    notice: 'Read-only access permission parameters must be configured on target folder logs.',
    sections: [
      {
        title: 'Mapping MT4/MT5 History Folders',
        tabs: [
          {
            id: 'mt-mapping',
            label: 'Directory Mapping Settings',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Open your MetaTrader terminal, click File &rarr; Open Data Folder, copy the absolute path, and paste it into the Trespero workstation client settings window.</p>
              </div>
            )
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Important Notice' },
      { id: 'mt-mapping', label: 'Directory Integration' }
    ]
  },
  'kelly-sizing': {
    title: 'Kelly Criterion Position Sizing Simulator Setup',
    description: 'Configure capital stop-loss ratios, decimal assets categories precision values, and lot sizing coefficients automatically.',
    notice: 'Calculations run in memory inside the client without sharing parameters to external systems.',
    sections: [
      {
        title: 'Mathematical Parameter Keys',
        tabs: [
          {
            id: 'sim-params',
            label: 'Command Line Runner Sizing',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Input parameters directly into the workstation CLI script to verify target coefficient positions:</p>
              </div>
            ),
            code: 'trespero-sim --balance 10000 --risk 1.0 --stop-loss 30'
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Security Notice' },
      { id: 'sim-params', label: 'CLI Calculator Setup' }
    ]
  },

  // Fallbacks for other tabs
  'intro': {
    title: 'Introduction to Trespero',
    description: 'Welcome to Trespero, the offline-first desktop workstation for strategy simulation, performance backtesting, and automation.',
    notice: 'No signups required. Install and run sandbox directories isolated.',
    sections: [
      {
        title: 'Offline Philosophy',
        tabs: [
          {
            id: 'about',
            label: 'Why Offline-First?',
            content: (
              <div className="space-y-4">
                <p className="text-slate-655 dark:text-slate-350 text-[14.5px] leading-relaxed">Your transaction logs and broker configuration scripts are private. Absolutely zero telemetry rows get stored on cloud databases. All databases stay strictly inside local files.</p>
              </div>
            )
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'about', label: 'Why Offline?' }
    ]
  },
  'core-features': {
    title: 'Core Features Catalog',
    description: 'Overview of standard simulator modules, terminal overlays, and position sizes config parameters.',
    notice: 'Read tutorials for comprehensive walkthrough videos.',
    sections: [
      {
        title: 'Workstation Modules',
        tabs: [
          {
            id: 'catalog',
            label: 'Featured Modules',
            content: (
              <ul className="space-y-3.5 text-slate-655 dark:text-slate-350 text-[14.5px] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <span><strong>Replay Terminal:</strong> Playback historical ticks and simulate executions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <span><strong>Kelly Calculator:</strong> Position sizing mathematical models.</span>
                </li>
              </ul>
            )
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'catalog', label: 'Featured Catalog' }
    ]
  },
  'ingestion-api': {
    title: 'Ingestion REST API Reference',
    description: 'Integrate custom broker webhooks to push historical trade events directly into the database container.',
    notice: 'Default port: localhost:18451. Configure in settings.json.',
    sections: [
      {
        title: 'POST /api/trades/ingest',
        tabs: [
          {
            id: 'api-req',
            label: 'Request Payload Schema',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Provide your trades payload list as an array of JSON objects:</p>
                <div className="mt-4 bg-slate-900 dark:bg-slate-950 p-4 rounded-xl font-mono text-xs text-slate-200 border border-slate-800">
                  <pre className="overflow-x-auto">{`{
  "symbol": "GBPUSD",
  "type": "SELL",
  "lots": 1.25,
  "profit": 350.20
}`}</pre>
                </div>
              </div>
            )
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'api-req', label: 'REST Endpoint Schema' }
    ]
  },
  'simulator-cli': {
    title: 'Workstation Simulator CLI Reference',
    description: 'Control and evaluate strategy rules on terminal run loops via prompt scripts.',
    notice: 'Verify executing access permissions on binary paths.',
    sections: [
      {
        title: 'Console Scenarios API',
        tabs: [
          {
            id: 'sim-cli',
            label: 'Command line usage',
            content: (
              <div className="space-y-4">
                <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Execute a local strategy run check using raw account values:</p>
              </div>
            ),
            code: 'trespero-sim --balance 25000 --drawdown 1.5'
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'sim-cli', label: 'CLI Usage' }
    ]
  },
  'v120': {
    title: 'Version 1.2.0 Release Notes',
    description: 'Introducing support for local chart widget displays, database caching updates, and sub-navbar improvements.',
    notice: 'Updates require application window restart to sync configuration variables.',
    sections: [
      {
        title: 'Changelog Features',
        tabs: [
          {
            id: 'v120-changes',
            label: 'Key Changelog Items',
            content: (
              <ul className="space-y-3.5 text-slate-655 dark:text-slate-350 text-[14.5px] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <span>Redesigned documentation layout structure and sidebar styling.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <span>Fixed ReferenceError regarding ArrowRight icon in Tutorials page.</span>
                </li>
              </ul>
            )
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'v120-changes', label: 'Changelog' }
    ]
  },
  'v110': {
    title: 'Version 1.1.0 Release Notes',
    description: 'Initial beta launch containing offline files reader, MetaTrader detailed HTML formats parser, and lot size calculations helper.',
    notice: 'Submit bug issues to the GitHub feedback page.',
    sections: [
      {
        title: 'Initial Modules',
        tabs: [
          {
            id: 'v110-changes',
            label: 'Initial beta catalog',
            content: (
              <p className="text-slate-605 dark:text-slate-350 text-[14.5px]">Added support for CSV formats parsing and position risk logs compilation.</p>
            )
          }
        ]
      }
    ],
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'notice', label: 'Notice' },
      { id: 'v110-changes', label: 'Release Modules' }
    ]
  }
}

export default function Docs() {
  const [activeTab, setActiveTab] = useState('coding-plan') // coding-plan is Installation
  const [activeItem, setActiveItem] = useState('install-windows')
  const [copiedCode, setCopiedCode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Left sidebar category structure based on top tab selection
  const sidebarCategories = CATEGORIES_BY_TAB[activeTab] || []
  
  // Active document data matching selected sidebar item
  const doc = DOCUMENTS[activeItem] || DOCUMENTS['install-windows']
  
  // Track sub-tabs active state inside sections
  // Using an object mapping section index to active tab ID
  const [activeSubTabs, setActiveSubTabs] = useState({})

  const handleCopyCode = (codeText) => {
    navigator.clipboard.writeText(codeText)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    setMobileMenuOpen(false)
    // Select first item of new tab's categories
    const categories = CATEGORIES_BY_TAB[tabId]
    if (categories && categories.length > 0 && categories[0].items.length > 0) {
      setActiveItem(categories[0].items[0].id)
    }
    setActiveSubTabs({})
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 transition-colors duration-300 dark:bg-[#030712] dark:text-slate-200 pb-20 font-sans">
      {/* Top Navbar Section for documentation tabs */}
      <div className="border-b border-slate-150 bg-white dark:bg-[#030712] sticky top-[68px] z-40 dark:border-slate-850">
        <div className="max-w-[1440px] mx-auto px-6 md:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex h-full items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar scroll-smooth">
              {TOP_TABS.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`relative h-full text-[13.5px] font-medium transition-colors hover:text-slate-900 dark:hover:text-white px-1 whitespace-nowrap shrink-0 ${
                      isActive 
                        ? 'text-slate-950 dark:text-white font-semibold' 
                        : 'text-slate-450 dark:text-slate-500'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900 dark:bg-white" 
                      />
                    )}
                  </button>
                )
              })}
            </div>
            
            {/* Mobile menu trigger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Mobile Navigation Dropdown Panel */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="lg:hidden col-span-1 bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4"
              >
                {sidebarCategories.map((category) => (
                  <div key={category.id} className="space-y-2">
                    <h4 className="text-[11px] font-bold text-slate-855 dark:text-slate-350 tracking-wider uppercase">
                      {category.title}
                    </h4>
                    <ul className="space-y-1.5">
                      {category.items.map((item) => {
                        const isItemActive = activeItem === item.id
                        return (
                          <li key={item.id}>
                            <button
                              onClick={() => {
                                setActiveItem(item.id)
                                setMobileMenuOpen(false)
                                window.scrollTo({ top: 0, behavior: 'smooth' })
                              }}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                                isItemActive
                                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-950 dark:text-white font-medium'
                                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50'
                              }`}
                            >
                              <span>{item.title}</span>
                              {isItemActive && <ChevronRight className="w-3.5 h-3.5 text-slate-950 dark:text-white shrink-0" />}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Left Sidebar Navigation (Desktop) */}
          <aside className="lg:col-span-3 h-[calc(100vh-180px)] sticky top-[148px] overflow-y-auto pr-4 scrollbar-thin border-r border-slate-150/60 dark:border-slate-850/60 lg:block hidden select-none">
            <div className="space-y-6">
              {sidebarCategories.map((category) => (
                <div key={category.id} className="space-y-2">
                  <h4 className="text-[11.5px] font-bold text-slate-850 dark:text-slate-350 tracking-wider uppercase">
                    {category.title}
                  </h4>
                  <ul className="space-y-1">
                    {category.items.map((item) => {
                      const isItemActive = activeItem === item.id
                      return (
                        <li key={item.id}>
                          <button
                            onClick={() => {
                              setActiveItem(item.id)
                              window.scrollTo({ top: 0, behavior: 'smooth' })
                            }}
                            className={`w-full text-left px-3 py-1.5 rounded-lg text-[13.5px] transition-colors leading-snug flex items-center justify-between ${
                              isItemActive
                                ? 'bg-slate-100 dark:bg-slate-900 text-slate-950 dark:text-white font-medium'
                                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-200'
                            }`}
                          >
                            <span>{item.title}</span>
                            {isItemActive && <ChevronRight className="w-3.5 h-3.5 text-slate-950 dark:text-white shrink-0 ml-1.5" />}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-6 space-y-8 min-h-[500px]">
            
            {/* Breadcrumb row */}
            <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-slate-450 dark:text-slate-500">
              <span className="capitalize">{TOP_TABS.find(tab => tab.id === activeTab)?.label}</span>
              <ChevronRight className="w-3 h-3" />
              <span>{sidebarCategories.find(cat => cat.items.some(i => i.id === activeItem))?.title}</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-slate-700 dark:text-slate-300 font-semibold">{doc.title}</span>
            </div>

            <article className="space-y-6">
              
              {/* Document Header */}
              <div className="space-y-3">
                <h1 className="text-2xl md:text-3.5xl font-semibold tracking-tight text-slate-900 dark:text-white leading-tight">
                  {doc.title}
                </h1>
                <p className="text-[14.5px] text-slate-655 dark:text-slate-350 leading-relaxed font-light">
                  {doc.description}
                </p>
              </div>

              {/* Alert Callout Box */}
              {doc.notice && (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 flex gap-3 text-emerald-800 dark:border-emerald-500/10 dark:bg-emerald-500/[0.02] dark:text-emerald-300">
                  <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-[13.5px] font-medium leading-relaxed">
                    {doc.notice}
                  </div>
                </div>
              )}

              {/* Document Sections */}
              {doc.sections && doc.sections.map((section, sIdx) => (
                <div key={sIdx} className="space-y-5 pt-4">
                  <h2 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
                    {section.title}
                  </h2>
                  
                  {section.tabs && section.tabs.length > 0 && (
                    <div className="space-y-4">
                      
                      {/* Sub-tab headers selector */}
                      <div className="flex border-b border-slate-150 dark:border-slate-850 gap-6 text-[13.5px]">
                        {section.tabs.map((tab) => {
                          const activeSubTabId = activeSubTabs[sIdx] || section.tabs[0].id
                          const isSubTabActive = activeSubTabId === tab.id
                          return (
                            <button
                              key={tab.id}
                              onClick={() => setActiveSubTabs({
                                ...activeSubTabs,
                                [sIdx]: tab.id
                              })}
                              className={`py-2 px-1 relative transition-colors font-medium hover:text-slate-900 dark:hover:text-white ${
                                isSubTabActive
                                  ? 'text-slate-950 dark:text-white font-semibold'
                                  : 'text-slate-450 dark:text-slate-500'
                              }`}
                            >
                              {tab.label}
                              {isSubTabActive && (
                                <motion.div 
                                  layoutId={`subTabUnderline_${sIdx}`}
                                  className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-slate-900 dark:bg-white" 
                                />
                              )}
                            </button>
                          )
                        })}
                      </div>

                      {/* Sub-tab content */}
                      <div className="pt-2">
                        {section.tabs.map((tab) => {
                          const activeSubTabId = activeSubTabs[sIdx] || section.tabs[0].id
                          if (tab.id !== activeSubTabId) return null
                          
                          return (
                            <div key={tab.id} className="space-y-4 animate-fadeIn">
                              {tab.content}
                              
                              {/* Code block if present */}
                              {tab.code && (
                                <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-slate-950/60 overflow-hidden">
                                  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-950/80 text-[11px] font-mono text-slate-400">
                                    <div className="flex items-center gap-1.5">
                                      <Terminal className="w-3.5 h-3.5 text-slate-500" />
                                      <span>bash</span>
                                    </div>
                                    <button 
                                      onClick={() => handleCopyCode(tab.code)}
                                      className="flex items-center gap-1 hover:text-white transition-colors"
                                    >
                                      {copiedCode ? (
                                        <>
                                          <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" />
                                          <span className="text-emerald-400">Copied!</span>
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3.5 h-3.5" />
                                          <span>Copy</span>
                                        </>
                                      )}
                                    </button>
                                  </div>
                                  <div className="p-4 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed select-all">
                                    <span className="text-slate-500 mr-2.5">$</span>
                                    {tab.code}
                                  </div>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>

                    </div>
                  )}

                </div>
              ))}

            </article>

            {/* Pagination links at bottom */}
            <div className="pt-8 mt-12 border-t border-slate-150/60 dark:border-slate-850/60 flex items-center justify-between text-sm font-medium">
              <button className="text-slate-450 hover:text-slate-950 dark:text-slate-500 dark:hover:text-white flex items-center gap-1.5 transition-colors">
                ← Prev Article
              </button>
              <button className="text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 flex items-center gap-1.5 transition-colors">
                Next Article →
              </button>
            </div>

          </main>

          {/* Right Sidebar Table of Contents */}
          <aside className="lg:col-span-3 h-[calc(100vh-180px)] sticky top-[148px] overflow-y-auto pl-4 border-l border-slate-150/60 dark:border-slate-850/60 lg:block hidden select-none">
            <div className="space-y-4">
              <h4 className="text-[11.5px] font-bold text-slate-855 dark:text-slate-350 tracking-wider uppercase">
                On this page
              </h4>
              <ul className="space-y-2 text-[12.5px] font-medium">
                {doc.toc.map((tocItem) => (
                  <li key={tocItem.id}>
                    <a
                      href={`#${tocItem.id}`}
                      className="text-slate-450 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors block py-0.5 leading-snug"
                    >
                      {tocItem.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

        </div>
      </div>
    </div>
  )
}
