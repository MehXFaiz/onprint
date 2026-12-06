import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  FolderKanban,
  Globe,
  PauseCircle,
  PlugZap,
  ShieldAlert,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import { useAsyncState } from '../hooks/useAsyncState';
import { commandCenterService } from '../services/commandCenterService';

export function OverviewPage() {
  const { data, isLoading, isError, error, retry } = useAsyncState(
    () => commandCenterService.getOverviewSummary(),
    []
  );

  if (isLoading) {
    return <LoadingState label="Checking command center readiness..." />;
  }

  if (isError) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  const metrics = [
    {
      label: 'Total Projects',
      value: data?.totalProjects ?? '—',
      emptyNote: 'No backend data connected',
      icon: FolderKanban,
      badge: 'Awaiting API',
      badgeVariant: 'not_configured',
    },
    {
      label: 'Active Websites',
      value: data?.activeWebsites ?? '—',
      emptyNote: 'Live monitoring pending',
      icon: Globe,
      badge: 'Awaiting API',
      badgeVariant: 'not_configured',
    },
    {
      label: 'Suspended Websites',
      value: data?.suspendedWebsites ?? '—',
      emptyNote: 'Suspension engine pending',
      icon: PauseCircle,
      badge: 'Awaiting API',
      badgeVariant: 'not_configured',
    },
    {
      label: 'Integration Health',
      value: data?.integrationHealth ?? 'Not configured',
      emptyNote: 'Node.js API not connected',
      icon: PlugZap,
      badge: 'Phase 1',
      badgeVariant: 'pending',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Status Strip */}
      <div className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-[#0d0f14] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-zinc-100">
              Command Center Status
            </h2>
            <StatusBadge label="Phase 1 · UI Shell" variant="pending" />
          </div>
          <p className="text-xs text-zinc-400">
            No live client websites, databases, or authentication providers are
            connected at this stage.
          </p>
        </div>
        <Link
          to="/security-center"
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.07] sm:self-center"
        >
          <ShieldAlert className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>Review Security Posture</span>
        </Link>
      </div>

      {/* Primary KPI Grid — Empty States instead of Fake Stats */}
      <section aria-label="Overview metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} interactive>
              <CardBody className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <StatusBadge
                    label={metric.badge}
                    variant={metric.badgeVariant}
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-zinc-200">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    {metric.emptyNote}
                  </p>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </section>

      {/* Secondary Grid: Empty Activity & Readiness */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Portfolio & Website Telemetry"
            subtitle="Live availability and project inventory will appear here once connected."
            action={
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
              >
                <span>Open Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />
          <EmptyState
            icon={FolderKanban}
            title="No projects connected yet"
            description="Project metrics and website status indicators remain empty until your Node.js backend and project registry are integrated."
            action={
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.08]"
              >
                <span>Inspect Projects Layout</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />
        </Card>

        <Card>
          <CardHeader
            title="Recent Audit Activity"
            subtitle="Owner actions & system checks"
            action={
              <Link
                to="/activity-logs"
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
              >
                <span>View Logs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />
          <EmptyState
            compact
            icon={Activity}
            title="No audit events recorded"
            description="Activity logs will populate once backend audit logging is enabled."
          />
        </Card>
      </div>
    </div>
  );
}
