// Generic white rounded card with optional title, icon and action area.
export default function HealthCard({ title, icon: Icon, action, children, className = '', hoverable = false }) {
  return (
    <section className={`rounded-2xl border border-slate-100 bg-white p-6 shadow-soft ${hoverable ? 'transition duration-200 hover:-translate-y-0.5 hover:shadow-lift' : ''} ${className}`}>
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
            {Icon && <Icon className="h-5 w-5 text-primary" aria-hidden="true" />}
            {title}
          </h2>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
