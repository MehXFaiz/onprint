const VARIANT_STYLES = {
  neutral: 'border-zinc-700/70 bg-zinc-800/60 text-zinc-300',
  pending: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
  not_configured: 'border-zinc-700/80 bg-zinc-900/90 text-zinc-400',
  active: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
  suspended: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
  info: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-300',
};

const DOT_STYLES = {
  neutral: 'bg-zinc-400',
  pending: 'bg-amber-400',
  not_configured: 'bg-zinc-500',
  active: 'bg-emerald-400',
  suspended: 'bg-rose-400',
  info: 'bg-indigo-400',
};

export function StatusBadge({ label, variant = 'neutral', showDot = true }) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.neutral;
  const dot = DOT_STYLES[variant] || DOT_STYLES.neutral;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${style}`}
    >
      {showDot && <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />}
      {label}
    </span>
  );
}
