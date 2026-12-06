import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Globe,
  PlugZap,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '../components/Card';
import { PowerControlPlaceholder } from '../components/PowerControlPlaceholder';
import { StatusBadge } from '../components/StatusBadge';
import { ErrorState, LoadingState } from '../components/StateViews';
import { useAsyncState } from '../hooks/useAsyncState';
import { commandCenterService } from '../services/commandCenterService';

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const isPreview = projectId === 'preview';

  const { data, isLoading, isError, error, retry } = useAsyncState(
    () => commandCenterService.getProjectById(projectId),
    [projectId]
  );

  if (isLoading) {
    return <LoadingState label="Loading project details..." />;
  }

  if (isError) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  const project = data?.project;

  const infoRows = [
    {
      label: 'Project Information',
      value: project?.name ?? 'Awaiting backend project record',
      icon: ShieldCheck,
    },
    {
      label: 'Website Domain',
      value: project?.domain ?? 'Not connected',
      mono: true,
      icon: Globe,
    },
    {
      label: 'Hosting Information',
      value: project?.hostingProvider ?? 'Not configured',
      icon: Server,
    },
    {
      label: 'Current Availability',
      value: project?.availability ?? 'Unknown (Monitoring pending)',
      icon: Globe,
    },
    {
      label: 'Last Status Check',
      value: project?.lastCheckedAt ?? 'No checks executed yet',
      mono: true,
      icon: Clock,
    },
    {
      label: 'Integration Connection Status',
      value: project?.integrationStatus ?? 'Not configured',
      icon: PlugZap,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Back Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.07] hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <StatusBadge
          label={isPreview ? 'Template Preview · Phase 1' : `ID: ${projectId} · Pending API`}
          variant="pending"
        />
      </div>

      {/* Main Project Overview Card */}
      <Card>
        <CardHeader
          title={project?.name ?? 'Project Details (Integration Pending)'}
          subtitle="Structured project inspection view ready for future Node.js API binding."
          action={<StatusBadge label="Not Connected" variant="not_configured" />}
        />

        <CardBody className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {infoRows.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-[#0b0d12] p-4"
                >
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Icon className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                  <p
                    className={`mt-2 text-sm font-medium text-zinc-200 ${
                      item.mono ? 'font-mono text-xs' : ''
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Non-functional ON/OFF Control Placeholder */}
          <PowerControlPlaceholder />
        </CardBody>
      </Card>
    </div>
  );
}
