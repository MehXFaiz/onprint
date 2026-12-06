import { useState } from 'react';
import { Monitor, Shield, Timer, UserCircle2 } from 'lucide-react';
import { Card, CardBody, CardHeader } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';

export function SettingsPage() {
  const [compactDensity, setCompactDensity] = useState(false);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Dashboard Appearance */}
        <Card>
          <CardHeader
            title="Dashboard Appearance"
            subtitle="Visual theme and layout density preferences."
            action={<Monitor className="h-4 w-4 text-zinc-500" aria-hidden="true" />}
          />
          <CardBody className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0b0d12] px-4 py-3">
              <div>
                <p className="text-xs font-medium text-zinc-200">Color Theme</p>
                <p className="mt-0.5 text-[11px] text-zinc-400">
                  Deep Charcoal Dark Mode (Locked for Command Center)
                </p>
              </div>
              <StatusBadge label="Dark Active" variant="info" />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0b0d12] px-4 py-3">
              <div>
                <p className="text-xs font-medium text-zinc-200">
                  Compact Table Density
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">
                  Preview UI toggle (not persisted in Phase 1)
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={compactDensity}
                onClick={() => setCompactDensity((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                  compactDensity
                    ? 'border-indigo-500/50 bg-indigo-500/30'
                    : 'border-white/10 bg-zinc-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4.5 w-4.5 translate-y-0.5 rounded-full bg-zinc-100 shadow transition-transform ${
                    compactDensity ? 'translate-x-5.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </CardBody>
        </Card>

        {/* Account Information Placeholder */}
        <Card>
          <CardHeader
            title="Account Information"
            subtitle="Single authorized Google owner account slot."
            action={<UserCircle2 className="h-4 w-4 text-zinc-500" aria-hidden="true" />}
          />
          <CardBody className="space-y-4">
            <div className="rounded-xl border border-white/[0.06] bg-[#0b0d12] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-zinc-400">Authorized Owner</span>
                <StatusBadge label="Not configured" variant="not_configured" />
              </div>
              <p className="mt-2 font-mono text-xs text-zinc-300">
                Pending Google Sign-In integration
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#0b0d12] p-4">
              <p className="text-xs text-zinc-400">Access Policy</p>
              <p className="mt-1 text-xs text-zinc-200">
                Single-owner exclusive access · Public registration disabled
              </p>
            </div>
          </CardBody>
        </Card>

        {/* Session Settings */}
        <Card>
          <CardHeader
            title="Session Settings"
            subtitle="Idle timeout and token lifecycle controls."
            action={<Timer className="h-4 w-4 text-zinc-500" aria-hidden="true" />}
          />
          <CardBody className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0b0d12] px-4 py-3">
              <div>
                <p className="text-xs font-medium text-zinc-200">
                  Idle Session Timeout
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">
                  Configured on backend once session middleware is active
                </p>
              </div>
              <StatusBadge label="Pending API" variant="pending" />
            </div>
          </CardBody>
        </Card>

        {/* Security Configuration Placeholder */}
        <Card>
          <CardHeader
            title="Security Configuration"
            subtitle="OAuth allowlist & 2FA enforcement placeholders."
            action={<Shield className="h-4 w-4 text-zinc-500" aria-hidden="true" />}
          />
          <CardBody className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0b0d12] px-4 py-3">
              <div>
                <p className="text-xs font-medium text-zinc-200">
                  Google OAuth Client Binding
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">
                  No credentials or secrets stored in frontend
                </p>
              </div>
              <StatusBadge label="Not configured" variant="not_configured" />
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
