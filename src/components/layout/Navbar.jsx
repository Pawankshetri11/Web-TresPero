import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  ArrowDownToLine,
  BarChart3,
  BookOpen,
  History,
  Menu,
  Moon,
  PlayCircle,
  Sun,
  X,
} from 'lucide-react'
import { ROUTES } from '../../routes/paths'

const navLinks = [
  { label: 'Features', to: ROUTES.FEATURES, icon: BarChart3 },
  { label: 'Download', to: ROUTES.DOWNLOAD, icon: ArrowDownToLine },
  { label: 'Tutorials', to: ROUTES.TUTORIALS, icon: PlayCircle },
  { label: 'Docs', to: ROUTES.DOCS, icon: BookOpen },
  { label: 'Changelog', to: ROUTES.CHANGELOG, icon: History },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('trespero-theme')
    const shouldUseDark = savedTheme === 'dark'
    setDarkMode(shouldUseDark)
    document.documentElement.classList.toggle('dark', shouldUseDark)
    document.documentElement.classList.toggle('theme-dark', shouldUseDark)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const toggleTheme = () => {
    const nextTheme = !darkMode
    setDarkMode(nextTheme)
    document.documentElement.classList.toggle('dark', nextTheme)
    document.documentElement.classList.toggle('theme-dark', nextTheme)
    localStorage.setItem('trespero-theme', nextTheme ? 'dark' : 'light')
  }

  const navLinkClass = ({ isActive }) =>
    [
      'relative rounded-full px-1.5 py-2 text-[14px] font-normal transition-all duration-300',
      'after:absolute after:inset-x-1.5 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:rounded-full after:bg-brand-600 after:transition-transform after:duration-300',
      'hover:-translate-y-px hover:text-brand-600 hover:after:scale-x-100',
      isActive
        ? darkMode ? 'text-sky-300 after:scale-x-100' : 'text-brand-600 after:scale-x-100'
        : darkMode ? 'text-slate-400' : 'text-slate-500',
    ].join(' ')

  const headerClass = [
    'sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300',
    darkMode
      ? 'border-slate-800 bg-slate-950/95'
      : 'border-slate-200/80 bg-white/90',
  ].join(' ')

  const logoTextClass = [
    'text-[18px] font-medium tracking-normal transition-colors',
    darkMode ? 'text-white' : 'text-slate-950',
  ].join(' ')

  const iconButtonClass = [
    'grid h-9 w-9 place-items-center rounded-full border transition duration-300 hover:-translate-y-px',
    darkMode
      ? 'border-slate-800 text-slate-300 hover:border-sky-500 hover:text-sky-300'
      : 'border-slate-200 text-slate-500 hover:border-brand-600 hover:text-brand-600',
  ].join(' ')

  return (
    <header className={headerClass}>
      <nav className="container-x flex h-[68px] items-center justify-between gap-5">
        <Link to={ROUTES.HOME} className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <img
            src="/brand/trespero-logo.svg"
            alt="TresPero"
            className="h-9 w-9 rounded-xl shadow-[0_12px_28px_rgba(2,132,199,0.18)] transition duration-300 group-hover:-translate-y-px group-hover:shadow-[0_16px_34px_rgba(2,132,199,0.28)]"
          />
          <span className={logoTextClass}>
            TresPero
          </span>
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className={[
              'grid h-9 w-9 place-items-center rounded-full border transition duration-300 hover:-translate-y-px',
              darkMode
                ? 'border-slate-800 bg-slate-900 text-sky-300 hover:border-sky-500'
                : 'border-slate-200 bg-white text-brand-600 hover:border-brand-600',
            ].join(' ')}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? (
              <Sun className="h-[16px] w-[16px]" strokeWidth={1.8} />
            ) : (
              <Moon className="h-[16px] w-[16px]" strokeWidth={1.8} />
            )}
          </button>

          <Link
            to={ROUTES.DOWNLOAD}
            className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg bg-green-600 px-4 text-[14px] font-medium text-white transition duration-300 hover:-translate-y-px hover:bg-green-500 hover:shadow-[0_12px_26px_rgba(22,163,74,0.22)] md:inline-flex"
          >
            <ArrowDownToLine className="h-[15px] w-[15px]" strokeWidth={1.8} />
            Download Free
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${iconButtonClass} lg:hidden`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-[16px] w-[16px]" strokeWidth={1.8} /> : <Menu className="h-[16px] w-[16px]" strokeWidth={1.8} />}
          </button>
        </div>
      </nav>

      <div
        className={[
          'fixed inset-0 z-50 transition duration-300 lg:hidden',
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation menu"
        />

        <aside
          className={[
            'absolute right-0 top-0 flex h-dvh w-[318px] max-w-[88vw] flex-col border-l p-4 shadow-2xl transition-transform duration-300',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
            darkMode ? 'border-slate-800 bg-slate-950 text-white' : 'border-slate-200 bg-white text-slate-950',
          ].join(' ')}
        >
          <div className="flex items-center justify-between rounded-2xl">
            <Link to={ROUTES.HOME} className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
              <img
                src="/brand/trespero-logo.svg"
                alt="TresPero"
                className="h-9 w-9 rounded-xl"
              />
              <span className="text-[17px] font-medium">TresPero</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className={[
                'grid h-9 w-9 place-items-center rounded-full border transition',
                darkMode ? 'border-slate-800 text-slate-300' : 'border-slate-200 text-slate-600',
              ].join(' ')}
              aria-label="Close navigation menu"
            >
              <X className="h-[16px] w-[16px]" strokeWidth={1.8} />
            </button>
          </div>

          <div className={`mt-5 h-px ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

          <nav className="mt-5 grid gap-1.5">
            {navLinks.map(({ icon: Icon, ...link }) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  [
                    'group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-[14px] font-normal transition duration-300',
                    isActive
                      ? darkMode ? 'bg-sky-500/10 text-sky-300 shadow-[inset_3px_0_0_rgba(56,189,248,0.9)]' : 'bg-sky-50 text-brand-600 shadow-[inset_3px_0_0_rgba(2,132,199,0.9)]'
                      : darkMode ? 'text-slate-400 hover:bg-slate-900 hover:text-sky-300' : 'text-slate-600 hover:bg-slate-50 hover:text-brand-600',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={[
                        'grid h-9 w-9 place-items-center rounded-lg border transition duration-300',
                        isActive
                          ? darkMode ? 'border-sky-500/20 bg-sky-500/10 text-sky-300' : 'border-sky-100 bg-white text-brand-600'
                          : darkMode ? 'border-slate-800 bg-slate-900 text-slate-400 group-hover:text-sky-300' : 'border-slate-200 bg-white text-slate-500 group-hover:text-brand-600',
                      ].join(' ')}
                    >
                      <Icon className="h-[16px] w-[16px]" strokeWidth={1.8} />
                    </span>
                    <span>{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className={`mt-auto grid gap-3 border-t pt-5 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <Link
                to={ROUTES.DOWNLOAD}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-green-600 px-5 py-3 text-[14px] font-medium text-white transition hover:bg-green-500"
              >
                <ArrowDownToLine className="h-[15px] w-[15px]" strokeWidth={1.8} />
                Download Free
              </Link>
          </div>
        </aside>
      </div>
    </header>
  )
}
