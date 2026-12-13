import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCareerData } from '../context';
import type {
  ApplicationStatus,
  JobApplication,
  SortDirection,
  SortField,
} from '../types';
import { APPLICATION_STATUS_META, formatShortDate } from '../utils/formatters';

export type StatusFilterValue = 'ALL' | ApplicationStatus;

interface RecentApplicationsTableProps {
  title?: string;
  subtitle?: string;
  defaultPageSize?: number;
  statusFilter?: StatusFilterValue;
  onStatusFilterChange?: (status: StatusFilterValue) => void;
}

const FILTER_OPTIONS: Array<{ value: StatusFilterValue; label: string }> = [
  { value: 'ALL', label: 'All Statuses' },
  { value: 'APPLIED', label: 'Applied' },
  { value: 'ONLINE_ASSESSMENT', label: 'Assessment' },
  { value: 'INTERVIEW', label: 'Interview' },
  { value: 'OFFER', label: 'Offer' },
  { value: 'SAVED', label: 'Saved' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'WITHDRAWN', label: 'Withdrawn' },
];

const PAGE_SIZE_OPTIONS = [5, 8, 10];

/**
 * Interactive applications table with search, status filtering, sorting,
 * pagination, loading/error/empty states, and View/Edit/Delete actions.
 */
export function RecentApplicationsTable({
  title = 'Recent Applications',
  subtitle = 'Filter, sort, and inspect active job applications',
  defaultPageSize = 5,
  statusFilter: controlledStatusFilter,
  onStatusFilterChange,
}: RecentApplicationsTableProps) {
  const {
    applications,
    isLoadingApplications,
    applicationsError,
    refreshApplications,
    globalSearch,
    setGlobalSearch,
    openAddModal,
    openViewModal,
    openEditModal,
    openDeleteModal,
  } = useCareerData();

  const [internalStatusFilter, setInternalStatusFilter] =
    useState<StatusFilterValue>('ALL');
  const statusFilter = controlledStatusFilter ?? internalStatusFilter;
  const setStatusFilter = onStatusFilterChange ?? setInternalStatusFilter;

  const [sortField, setSortField] = useState<SortField>('appliedDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredAndSorted = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();

    const filtered = applications.filter((app) => {
      const matchesStatus =
        statusFilter === 'ALL' || app.status === statusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;

      return (
        app.company.toLowerCase().includes(query) ||
        app.role.toLowerCase().includes(query) ||
        app.location.toLowerCase().includes(query) ||
        (app.jobType?.toLowerCase().includes(query) ?? false)
      );
    });

    return [...filtered].sort((a, b) => {
      const factor = sortDirection === 'asc' ? 1 : -1;
      const valA = a[sortField];
      const valB = b[sortField];
      return valA.localeCompare(valB) * factor;
    });
  }, [applications, globalSearch, statusFilter, sortField, sortDirection]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / pageSize),
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [globalSearch, statusFilter, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, currentPage, pageSize]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection(field === 'appliedDate' ? 'desc' : 'asc');
    }
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-indigo-600" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-indigo-600" />
    );
  };

  const renderActionButtons = (app: JobApplication) => (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={() => openViewModal(app)}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-indigo-600"
        title={`View ${app.company}`}
        aria-label={`View ${app.company} ${app.role}`}
      >
        <Eye className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => openEditModal(app)}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-indigo-600"
        title={`Edit ${app.company}`}
        aria-label={`Edit ${app.company} ${app.role}`}
      >
        <Pencil className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => openDeleteModal(app)}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        title={`Delete ${app.company}`}
        aria-label={`Delete ${app.company} ${app.role}`}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );

  const hasActiveFilters = Boolean(
    globalSearch.trim() || statusFilter !== 'ALL',
  );

  const clearFilters = () => {
    setGlobalSearch('');
    setStatusFilter('ALL');
  };

  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <Briefcase className="h-5 w-5" aria-hidden="true" />
      </span>
      <h4 className="mt-3 text-sm font-semibold text-slate-900">
        {applications.length === 0
          ? 'No applications tracked yet'
          : 'No matching applications found'}
      </h4>
      <p className="mt-1 max-w-sm text-xs text-slate-500">
        {applications.length === 0
          ? 'Start building your pipeline by adding your first job application.'
          : 'Try adjusting your search query or clearing the active status filter.'}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="h-8 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear Filters
          </button>
        ) : null}
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 text-xs font-medium text-white shadow-2xs hover:bg-indigo-700"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Application</span>
        </button>
      </div>
    </div>
  );

  const renderLoadingState = () => (
    <div className="divide-y divide-slate-100 p-5" aria-busy="true">
      {Array.from({ length: Math.min(pageSize, 5) }, (_, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-200" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-28 animate-pulse rounded bg-slate-200" />
              <div className="h-3 w-40 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="hidden h-5 w-20 animate-pulse rounded-full bg-slate-100 sm:block" />
          <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-100" />
        </div>
      ))}
    </div>
  );

  const startIndex =
    filteredAndSorted.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, filteredAndSorted.length);

  return (
    <section className="rounded-xl border border-slate-200/90 bg-white shadow-2xs">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Filter table..."
              aria-label="Filter applications table"
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:outline-none sm:w-48"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as StatusFilterValue)
            }
            aria-label="Filter by application status"
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
          >
            {FILTER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error State Banner */}
      {applicationsError ? (
        <div
          role="alert"
          className="flex flex-col items-start justify-between gap-3 border-b border-rose-200 bg-rose-50 px-5 py-3.5 text-xs text-rose-800 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
            <span>{applicationsError}</span>
          </div>
          <button
            type="button"
            onClick={() => void refreshApplications()}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-rose-300 bg-white px-2.5 font-medium text-rose-700 hover:bg-rose-50"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Retry</span>
          </button>
        </div>
      ) : null}

      {/* Body: Loading / Empty / Mobile Cards + Desktop Table */}
      {isLoadingApplications ? (
        renderLoadingState()
      ) : paginatedRows.length === 0 ? (
        renderEmptyState()
      ) : (
        <>
          {/* Mobile Card List (< md) */}
          <div className="divide-y divide-slate-100 md:hidden">
            {paginatedRows.map((app) => {
              const statusMeta = APPLICATION_STATUS_META[app.status];
              return (
                <div key={app.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-700">
                        {app.company.slice(0, 2).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {app.company}
                        </p>
                        <p className="truncate text-xs text-slate-600">
                          {app.role}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                      />
                      {statusMeta.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="min-w-0 space-y-0.5">
                      <p className="flex items-center gap-1 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span className="truncate">{app.location}</span>
                        {app.jobType ? (
                          <span className="text-slate-400">
                            · {app.jobType}
                          </span>
                        ) : null}
                      </p>
                      <p className="tabular-nums">
                        Applied {formatShortDate(app.appliedDate)}
                      </p>
                    </div>
                    {renderActionButtons(app)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop & Tablet Table (>= md) */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold tracking-wide whitespace-nowrap text-slate-500 uppercase">
                  <th className="py-3 pr-3 pl-5">
                    <button
                      type="button"
                      onClick={() => handleSort('company')}
                      className="inline-flex items-center gap-1 hover:text-slate-800"
                    >
                      <span>Company</span>
                      {renderSortIcon('company')}
                    </button>
                  </th>
                  <th className="px-3 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort('role')}
                      className="inline-flex items-center gap-1 hover:text-slate-800"
                    >
                      <span>Job Title</span>
                      {renderSortIcon('role')}
                    </button>
                  </th>
                  <th className="px-3 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort('appliedDate')}
                      className="inline-flex items-center gap-1 hover:text-slate-800"
                    >
                      <span>Applied Date</span>
                      {renderSortIcon('appliedDate')}
                    </button>
                  </th>
                  <th className="px-3 py-3">
                    <button
                      type="button"
                      onClick={() => handleSort('status')}
                      className="inline-flex items-center gap-1 hover:text-slate-800"
                    >
                      <span>Status</span>
                      {renderSortIcon('status')}
                    </button>
                  </th>
                  <th className="px-3 py-3">Location</th>
                  <th className="py-3 pr-5 pl-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRows.map((app) => {
                  const statusMeta = APPLICATION_STATUS_META[app.status];
                  return (
                    <tr
                      key={app.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="py-3.5 pr-3 pl-5 font-medium whitespace-nowrap text-slate-900">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-700">
                            {app.company.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="truncate">{app.company}</span>
                        </div>
                      </td>
                      <td className="max-w-[190px] px-3 py-3.5 text-slate-700">
                        <div className="flex items-center gap-1.5">
                          <span className="line-clamp-1" title={app.role}>
                            {app.role}
                          </span>
                          {app.jobUrl ? (
                            <a
                              href={app.jobUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open job posting"
                              aria-label={`Open ${app.company} job posting`}
                              className="shrink-0 text-slate-400 hover:text-indigo-600"
                            >
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : null}
                        </div>
                        {app.jobType ? (
                          <span className="block text-[11px] text-slate-400">
                            {app.jobType}
                          </span>
                        ) : null}
                      </td>
                      <td className="px-3 py-3.5 whitespace-nowrap text-xs text-slate-600 tabular-nums">
                        {formatShortDate(app.appliedDate)}
                      </td>
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                          />
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="max-w-[145px] px-3 py-3.5 text-xs text-slate-600">
                        <span
                          className="flex items-center gap-1"
                          title={app.location}
                        >
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          <span className="truncate">{app.location}</span>
                        </span>
                      </td>
                      <td className="py-3.5 pr-5 pl-3 whitespace-nowrap">
                        {renderActionButtons(app)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5 text-xs text-slate-500 sm:flex-row">
        <div className="flex items-center gap-3">
          <p>
            Showing{' '}
            <span className="font-semibold text-slate-800">{startIndex}</span>–
            <span className="font-semibold text-slate-800">{endIndex}</span> of{' '}
            <span className="font-semibold text-slate-800">
              {filteredAndSorted.length}
            </span>{' '}
            applications
          </p>

          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            aria-label="Rows per page"
            className="h-7 rounded-md border border-slate-200 bg-white px-2 text-xs text-slate-600 focus:border-indigo-500 focus:outline-none"
          >
            {PAGE_SIZE_OPTIONS.map((sizeOption) => (
              <option key={sizeOption} value={sizeOption}>
                {sizeOption} / page
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`h-8 min-w-8 rounded-lg px-2 font-medium transition-colors ${
                  pageNum === currentPage
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {pageNum}
              </button>
            ),
          )}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() =>
              setCurrentPage((prev) => Math.min(totalPages, prev + 1))
            }
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
