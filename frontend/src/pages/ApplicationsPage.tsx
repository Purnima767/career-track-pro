import { Plus, RefreshCw } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  DashboardHeader,
  RecentApplicationsTable,
  type StatusFilterValue,
} from '../components';
import { useCareerData } from '../context';
import { useDocumentTitle } from '../hooks';
import type { ApplicationStatus } from '../types';
import { APPLICATION_STATUS_META } from '../utils/formatters';

const PIPELINE_STAGES: ApplicationStatus[] = [
  'SAVED',
  'APPLIED',
  'ONLINE_ASSESSMENT',
  'INTERVIEW',
  'OFFER',
];

/**
 * Dedicated full-table applications workspace route with interactive stage filtering.
 */
export function ApplicationsPage() {
  useDocumentTitle('My Applications');
  const {
    applications,
    isLoadingApplications,
    refreshApplications,
    openAddModal,
  } = useCareerData();

  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>('ALL');

  const stageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const app of applications) {
      counts[app.status] = (counts[app.status] ?? 0) + 1;
    }
    return counts;
  }, [applications]);

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="My Applications"
        subtitle="Search, sort, and maintain every opportunity across your job search."
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isLoadingApplications}
              onClick={() => void refreshApplications()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 disabled:opacity-60"
              aria-label="Refresh applications"
            >
              <RefreshCw
                className={`h-4 w-4 ${isLoadingApplications ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Application</span>
            </button>
          </div>
        }
      />

      {/* Interactive Pipeline Stage Pills */}
      <section
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        aria-label="Filter by pipeline stage"
      >
        {PIPELINE_STAGES.map((status) => {
          const meta = APPLICATION_STATUS_META[status];
          const isSelected = statusFilter === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(isSelected ? 'ALL' : status)}
              aria-pressed={isSelected}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left shadow-2xs transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20'
                  : 'border-slate-200/90 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${meta.dotClass}`} />
                <span className="text-xs font-medium text-slate-600">
                  {meta.label}
                </span>
              </div>
              <span className="text-base font-semibold text-slate-900 tabular-nums">
                {stageCounts[status] ?? 0}
              </span>
            </button>
          );
        })}
      </section>

      <RecentApplicationsTable
        title="All Applications"
        subtitle="Full pipeline directory with status filters, sorting, and pagination"
        defaultPageSize={8}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
    </div>
  );
}
