import { Activity } from 'lucide-react';
import { Card, CardBody, CardHeader } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import { useAsyncState } from '../hooks/useAsyncState';
import { commandCenterService } from '../services/commandCenterService';

export function ActivityLogsPage() {
  const { data, isLoading, isError, error, retry } = useAsyncState(
    () => commandCenterService.getActivityLogs(),
    []
  );

  const logs = data?.items || [];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="Activity History"
          subtitle="Immutable audit trail of owner actions, availability toggles, and security checks."
          action={<StatusBadge label="Audit Stream Pending" variant="not_configured" />}
        />

        {isLoading ? (
          <LoadingState label="Loading activity logs..." />
        ) : isError ? (
          <ErrorState message={error} onRetry={retry} />
        ) : logs.length === 0 ? (
          <>
            {/* Column Headers for Audit Layout */}
            <div className="hidden border-b border-white/[0.06] bg-white/[0.015] px-5 py-3 text-[11px] font-medium uppercase tracking-wider text-zinc-500 sm:grid sm:grid-cols-12 sm:gap-4">
              <div className="col-span-4">Action</div>
              <div className="col-span-3">Project</div>
              <div className="col-span-3">Timestamp</div>
              <div className="col-span-2 text-right">Result</div>
            </div>

            <EmptyState
              icon={Activity}
              title="No audit activity recorded"
              description="This activity log will remain empty until real audit data from the Node.js backend is connected."
            />
          </>
        ) : (
          <CardBody>
            {/* Future populated audit rows */}
          </CardBody>
        )}
      </Card>
    </div>
  );
}
