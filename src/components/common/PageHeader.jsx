export default function PageHeader({ title, subtitle, eyebrow }) {
  return (
    <section className="relative border-b border-slate-200 bg-white/40 backdrop-blur-md dark:border-white/[0.03] dark:bg-white/[0.01] py-16 md:py-20 overflow-hidden">
      {/* Decorative background grid and glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#0ea5e90a_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e90a_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
      <div className="absolute top-0 left-1/2 w-[400px] h-[400px] bg-sky-500/5 dark:bg-sky-500/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none" />

      <div className="container-x relative z-10 text-center space-y-4">
        {eyebrow && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <span>{eyebrow}</span>
          </div>
        )}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-slate-900 dark:text-white leading-relaxed">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-light text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
