import { Lock, Power } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

/**
 * Non-functional ON/OFF control placeholder for Project Details.
 * Clearly communicates that backend integration is pending.
 */
export function PowerControlPlaceholder() {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0b0d12] p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Power className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            <span className="text-sm font-medium text-zinc-200">
              Website Availability Control (ON / OFF)
            </span>
            <StatusBadge label="Phase 1 Placeholder" variant="pending" />
          </div>
          <p className="text-xs leading-relaxed text-zinc-400">
            Remote activation and suspension controls are disabled. Backend API
            integration and owner authorization are required before state changes
            can be executed.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center">
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Disabled in Phase 1 — backend integration pending"
            className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-500 opacity-75"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>OFF / ON Locked</span>
          </button>
        </div>
      </div>
    </div>
  );
}
