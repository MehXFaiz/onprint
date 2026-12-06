import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  FolderKanban,
  Info,
  Plus,
  Search,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '../components/Card';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import { useAsyncState } from '../hooks/useAsyncState';
import { commandCenterService } from '../services/commandCenterService';

export function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftDomain, setDraftDomain] = useState('');
  const [draftProvider, setDraftProvider] = useState('');
  const [saveAttempted, setSaveAttempted] = useState(false);

  const { data, isLoading, isError, error, retry } = useAsyncState(
    () => commandCenterService.getProjects(),
    []
  );

  const projects = data?.items || [];
  const filteredProjects = projects.filter((project) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      project.name?.toLowerCase().includes(q) ||
      project.domain?.toLowerCase().includes(q) ||
      project.hostingProvider?.toLowerCase().includes(q)
    );
  });

  const handleOpenAddModal = () => {
    setSaveAttempted(false);
    setIsAddModalOpen(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    setSaveAttempted(true);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar: Search & Add Project */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name, domain, or host..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-white/[0.08] bg-[#0e1016] py-2.5 pr-4 pl-10 text-xs text-zinc-100 placeholder:text-zinc-500 transition focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/projects/preview"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.07] hover:text-zinc-100"
          >
            <span>Preview Details Layout</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-4 py-2.5 text-xs font-medium text-indigo-200 transition hover:bg-indigo-500/25 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Project Listing Card */}
      <Card>
        <CardHeader
          title="Managed Projects"
          subtitle="Client websites and infrastructure endpoints registered to your command center."
          action={<StatusBadge label="0 Connected" variant="not_configured" />}
        />

        {isLoading ? (
          <LoadingState label="Loading project registry..." />
        ) : isError ? (
          <ErrorState message={error} onRetry={retry} />
        ) : filteredProjects.length === 0 ? (
          <>
            {/* Desktop Table Header Preview for Structural Clarity */}
            <div className="hidden border-b border-white/[0.06] bg-white/[0.015] px-5 py-3 text-[11px] font-medium uppercase tracking-wider text-zinc-500 md:grid md:grid-cols-12 md:gap-4">
              <div className="col-span-3">Project Name</div>
              <div className="col-span-3">Domain</div>
              <div className="col-span-2">Hosting Provider</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-1">Updated</div>
              <div className="col-span-1 text-right">Details</div>
            </div>

            <EmptyState
              icon={FolderKanban}
              title={
                searchQuery
                  ? `No projects matching "${searchQuery}"`
                  : 'No projects registered yet'
              }
              description="Phase 1 does not store or display hardcoded fake projects. Once your Node.js API and registry are connected, managed websites will appear in this table."
              action={
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenAddModal}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/35 bg-indigo-500/15 px-3.5 py-2 text-xs font-medium text-indigo-200 transition hover:bg-indigo-500/25"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Add Project UI</span>
                  </button>
                  <Link
                    to="/projects/preview"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.08]"
                  >
                    <span>View Project Details Template</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              }
            />
          </>
        ) : (
          <CardBody>
            {/* Future populated list rendering */}
          </CardBody>
        )}
      </Card>

      {/* Add Project Modal (UI Only — Does Not Save Yet) */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Project"
        subtitle="Phase 1 UI interface — project persistence is disabled."
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="project-name"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Project Name
            </label>
            <input
              id="project-name"
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="e.g. Client Production Portal"
              className="w-full rounded-xl border border-white/[0.1] bg-[#08090c] px-3.5 py-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="project-domain"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Website Domain
            </label>
            <input
              id="project-domain"
              type="text"
              value={draftDomain}
              onChange={(e) => setDraftDomain(e.target.value)}
              placeholder="e.g. client-domain.com"
              className="w-full rounded-xl border border-white/[0.1] bg-[#08090c] px-3.5 py-2.5 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="hosting-provider"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Hosting Provider
            </label>
            <input
              id="hosting-provider"
              type="text"
              value={draftProvider}
              onChange={(e) => setDraftProvider(e.target.value)}
              placeholder="e.g. Vercel, Cloudflare, AWS"
              className="w-full rounded-xl border border-white/[0.1] bg-[#08090c] px-3.5 py-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {saveAttempted && (
            <div
              role="status"
              className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-200"
            >
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>
                  Project data is not saved in Phase 1. Backend persistence will
                  be enabled in a later phase.
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.06] pt-4">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.07]"
            >
              Close
            </button>
            <button
              type="submit"
              className="rounded-xl border border-indigo-500/40 bg-indigo-500/20 px-4 py-2 text-xs font-medium text-indigo-200 transition hover:bg-indigo-500/30"
            >
              Save (Disabled in Phase 1)
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
