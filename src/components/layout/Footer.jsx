import { Link } from 'react-router-dom'
import { Instagram, Linkedin, Youtube } from 'lucide-react'
import { ROUTES } from '../../routes/paths'

const XIcon = ({ className, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    {...props}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const sections = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: ROUTES.FEATURES },
      { label: 'Download', to: ROUTES.DOWNLOAD },
      { label: 'Changelog', to: ROUTES.CHANGELOG },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Tutorials', to: ROUTES.TUTORIALS },
      { label: 'Docs', to: ROUTES.DOCS },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: ROUTES.ABOUT },
      { label: 'Contact', to: ROUTES.CONTACT },
      { label: 'DMCA', to: ROUTES.DMCA },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: ROUTES.PRIVACY },
      { label: 'Terms of Service', to: ROUTES.TERMS },
      { label: 'Billing Policy', to: ROUTES.REFUND },
      { label: 'Cookie Policy', to: ROUTES.COOKIES },
      { label: 'Data Processing', to: ROUTES.DPA },
    ],
  },
]

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/trespero', icon: Linkedin },
  { label: 'YouTube', href: 'https://www.youtube.com/@trespero', icon: Youtube },
  { label: 'Instagram', href: 'https://www.instagram.com/trespero', icon: Instagram },
  { label: 'X', href: 'https://x.com/trespero', icon: XIcon },
]

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950">
      <div className="container-x py-12 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <Link to={ROUTES.HOME} className="group inline-flex items-center gap-3">
              <img
                src="/brand/trespero-logo.svg"
                alt="TresPero"
                className="h-10 w-10 rounded-xl shadow-[0_12px_28px_rgba(2,132,199,0.16)] transition duration-300 group-hover:-translate-y-px"
              />
              <span className="text-[20px] font-medium text-slate-950 dark:text-white">
                TresPero
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-[14px] leading-6 text-slate-500 dark:text-slate-400">
              Trading SaaS downloads, market tools, and product updates built around signal clarity.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition duration-300 hover:-translate-y-px hover:border-brand-600 hover:text-brand-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-500 dark:hover:text-sky-300"
                >
                  <Icon className="h-[16px] w-[16px]" strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="mb-4 text-[13px] font-medium uppercase tracking-[0.12em] text-slate-950 dark:text-white">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[14px] font-normal text-slate-500 transition duration-300 hover:text-brand-600 dark:text-slate-400 dark:hover:text-sky-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6 text-center dark:border-slate-800">
          <p className="text-[13px] text-slate-500 dark:text-slate-400">
            Copyright {new Date().getFullYear()} TresPero. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
