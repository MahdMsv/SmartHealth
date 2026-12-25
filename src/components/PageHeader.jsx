// Page title block used by the private pages.
export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">{title}</h1>
        {subtitle && (
          <p className="mt-1.5 max-w-2xl text-sm text-muted sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
