/**
 * Reusable elevated surface card with subtle 1px hairline border.
 */
export function Card({ children, className = '', interactive = false }) {
  return (
    <div
      className={`rounded-xl border border-white/[0.07] bg-[#101218]/90 backdrop-blur-sm transition-all duration-200 ${
        interactive
          ? 'hover:border-white/[0.14] hover:bg-[#13161e]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className = '' }) {
  return (
    <div
      className={`flex flex-col gap-2 border-b border-white/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div>
        <h2 className="text-sm font-semibold tracking-tight text-zinc-100">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-zinc-400">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}
