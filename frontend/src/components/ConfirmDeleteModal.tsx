import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';
import type { JobApplication } from '../types';

interface ConfirmDeleteModalProps {
  application: JobApplication | null;
  isDeleting?: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
}

/**
 * Confirmation dialog before permanently removing a job application.
 */
export function ConfirmDeleteModal({
  application,
  isDeleting = false,
  onClose,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!application) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3
                id="delete-modal-title"
                className="text-base font-semibold text-slate-900"
              >
                Delete Application
              </h3>
              <p className="text-xs text-slate-500">
                This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
            aria-label="Close delete confirmation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div id="delete-modal-description" className="px-6 py-5 text-sm">
          <p className="leading-relaxed text-slate-600">
            Are you sure you want to remove{' '}
            <span className="font-semibold text-slate-900">
              {application.role}
            </span>{' '}
            at{' '}
            <span className="font-semibold text-slate-900">
              {application.company}
            </span>
            ? Any linked interview entries in your tracker will also be removed.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-6 py-4">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="h-9 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => void onConfirm()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-rose-600 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isDeleting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Delete Application</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

