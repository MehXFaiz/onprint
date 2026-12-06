import {
  CheckCircle2,
  KeyRound,
  Lock,
  ShieldAlert,
  Smartphone,
  Timer,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { ErrorState, LoadingState } from '../components/StateViews';
import { useAsyncState } from '../hooks/useAsyncState';
import { commandCenterService } from '../services/commandCenterService';

const RECOMMENDATIONS = [
  {
    title: 'Configure Single-Owner Google OAuth Allowlist',
    description:
      'Bind authentication exclusively to one verified Google account email and subject ID on the Node.js backend.',
  },
  {
    title: 'Enforce Two-Factor Authentication (2FA)',
    description:
      'Require hardware security key or TOTP verification on the authorized Google owner account.',
  },
  {
    title: 'Enable Short-Lived HTTP-Only Sessions',
    description:
      'Issue signed, HTTP-only, SameSite=Strict session cookies with automatic idle expiration.',
  },
  {
    title: 'Attach Audit Logging to All State Changes',
    description:
      'Record every sign-in attempt, project update, and availability toggle with IP and timestamp.',
  },
];

export function SecurityCenterPage() {
  const { data, isLoading, isError, error, retry } = useAsyncState(
    () => commandCenterService.getSecurityPosture(),
    []
  );

  if (isLoading) {
    return <LoadingState label="Inspecting security configuration..." />;
  }

  if (isError) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  const securityItems = [
    {
      title: 'Google Authentication Integration',
      status: data?.googleAuthStatus ?? 'Not configured',
      variant: 'not_configured',
      description:
        'Single-owner Google OAuth 2.0 verification is not connected in Phase 1.',
      icon: KeyRound,
    },
    {
      title: 'Two-Factor Authentication (2FA)',
      status: data?.twoFactorStatus ?? 'Not configured',
      variant: 'not_configured',
      description:
        'Owner second-factor verification policy will be enforced once authentication is wired.',
      icon: Smartphone,
    },
    {
      title: 'Session Security',
      status: data?.sessionSecurityStatus ?? 'Phase 1 UI Shell',
      variant: 'pending',
      description:
        'No active session tokens or persistent browser storage are issued in Phase 1.',
      icon: Timer,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Posture Banner */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-5 py-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-semibold text-amber-200">
              Authentication &amp; Security Enforcement Pending
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-amber-200/80">
              This console is currently running as a Phase 1 UI shell. All
              authentication and session controls accurately report as{' '}
              <span className="font-mono font-medium">Not configured</span>{' '}
              until backend security is implemented.
            </p>
          </div>
        </div>
      </div>

      {/* Security Status Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {securityItems.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardBody className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <StatusBadge label={item.status} variant={item.variant} />
                </div>

                <div>
                  <h3 className="text-sm font-medium text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      {/* Security Recommendations */}
      <Card>
        <CardHeader
          title="Security Recommendations"
          subtitle="Recommended hardening steps before connecting live client websites."
          action={<Lock className="h-4 w-4 text-zinc-500" aria-hidden="true" />}
        />
        <CardBody>
          <ul className="divide-y divide-white/[0.06]">
            {RECOMMENDATIONS.map((rec) => (
              <li
                key={rec.title}
                className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-zinc-200">
                    {rec.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    {rec.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </div>
  );
}
