import {
  Briefcase,
  Calendar,
  Clock,
  DollarSign,
  ExternalLink,
  MapPin,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import type { JobApplication } from '../types';
import { APPLICATION_STATUS_META, formatShortDate } from '../utils/formatters';

interface ApplicationDetailModalProps {
  application: JobApplication | null;
  onClose: () => void;
  onEdit: (app: JobApplication) => void;
  onDelete: (app: JobApplication) => void;
}

/**
 * Read-only application inspection dialog with Edit and Delete actions.
 */
export function ApplicationDetailModal({
  application,
  onClose,
  onEdit,
  onDelete,
}: ApplicationDetailModalProps) {
  if (!application) return null;

  const statusMeta = APPLICATION_STATUS_META[application.status];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
          <div className="min-w-0 pr-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`} />
              {statusMeta.label}
            </span>
            <h3
              id="detail-modal-title"
              className="mt-2 text-lg font-semibold text-slate-900"
            >
              {application.role}
            </h3>
            <p className="text-sm font-medium text-slate-600">
              {application.company}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close detail modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5 text-sm">
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="truncate">{application.location}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{formatShortDate(application.appliedDate)}</span>
            </div>
            {application.jobType ? (
              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                <span>{application.jobType}</span>
              </div>
            ) : null}
            {application.workMode ? (
              <div className="flex items-center gap-2 text-slate-600">
                <Briefcase className="h-4 w-4 shrink-0 text-slate-400" />
                <span>{application.workMode}</span>
              </div>
            ) : null}
            {application.salaryRange ? (
              <div className="col-span-2 flex items-center gap-2 text-slate-600">
                <DollarSign className="h-4 w-4 shrink-0 text-slate-400" />
                <span>{application.salaryRange}</span>
              </div>
            ) : null}
          </div>

          {application.jobUrl ? (
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Job Posting
              </p>
              <a
                href={application.jobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex max-w-full items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{application.jobUrl}</span>
              </a>
            </div>
          ) : null}

          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Job Description / Notes
            </p>
            <p className="mt-1.5 leading-relaxed text-slate-700">
              {application.notes || 'No notes recorded yet for this role.'}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDelete(application);
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(application);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs hover:bg-indigo-700"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
