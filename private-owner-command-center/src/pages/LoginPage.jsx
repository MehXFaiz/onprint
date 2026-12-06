import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Info, Lock, ShieldCheck } from 'lucide-react';
import { GoogleMark } from '../assets/GoogleMark';
import { StatusBadge } from '../components/StatusBadge';

export function LoginPage() {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);
  const navigate = useNavigate();

  const handleGooglePlaceholder = () => {
    setShowPlaceholderNotice(true);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#08090c] px-4 py-12 text-zinc-100">
      {/* Subtle radial ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Top Security Classification Tag */}
        <div className="mb-6 flex items-center justify-center gap-2">
          <StatusBadge label="Phase 1 · Authentication Pending" variant="pending" />
        </div>

        {/* Main Vault Card */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0e1016]/95 p-7 shadow-2xl shadow-black/70 backdrop-blur-md sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
              Private Owner Command Center
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
              Personal infrastructure administration console.
            </p>
          </div>

          {/* Private Access Notice */}
          <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-medium text-zinc-200">
                  Private Access Only
                </p>
                <p className="text-[11px] leading-relaxed text-zinc-400">
                  Access is restricted to a single authorized Google owner
                  account. Public registration, client accounts, and password
                  login are permanently disabled.
                </p>
              </div>
            </div>
          </div>

          {/* Google Sign-In UI Placeholder */}
          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={handleGooglePlaceholder}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/[0.2] hover:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <GoogleMark className="h-4.5 w-4.5" />
              <span>Continue with Google</span>
              <span className="ml-auto rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                UI Placeholder
              </span>
            </button>

            {showPlaceholderNotice && (
              <div
                role="status"
                className="rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-3.5 text-left"
              >
                <div className="flex items-start gap-2.5">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-indigo-200">
                      Google OAuth Not Configured Yet
                    </p>
                    <p className="text-[11px] leading-relaxed text-indigo-200/80">
                      This button is a Phase 1 UI placeholder. Single-owner
                      Google Sign-In will be connected in a later phase.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Phase 1 UI Shell Preview Link */}
          <div className="mt-6 border-t border-white/[0.06] pt-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-transparent px-3 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/[0.04] hover:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            >
              <span>Enter Phase 1 Dashboard Shell</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-6 text-center font-mono text-[11px] text-zinc-600">
          NO PUBLIC ACCESS · NO LOCAL PERSISTENCE · PHASE 1
        </p>
      </div>
    </div>
  );
}
