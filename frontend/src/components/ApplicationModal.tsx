import { AlertCircle, Link as LinkIcon, Loader2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { NewApplicationInput } from '../context';
import type {
  ApplicationStatus,
  JobApplication,
  JobType,
  WorkMode,
} from '../types';
import { APPLICATION_STATUS_META } from '../utils/formatters';

interface ApplicationModalProps {
  isOpen: boolean;
  initialData?: JobApplication | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (input: NewApplicationInput) => Promise<void> | void;
}

interface FormErrors {
  company?: string;
  role?: string;
  appliedDate?: string;
  jobUrl?: string;
  submit?: string;
}

const STATUS_OPTIONS: ApplicationStatus[] = [
  'SAVED',
  'APPLIED',
  'ONLINE_ASSESSMENT',
  'INTERVIEW',
  'OFFER',
  'REJECTED',
  'WITHDRAWN',
];

const JOB_TYPE_OPTIONS: JobType[] = [
  'Full-time',
  'Part-time',
  'Internship',
  'Contract',
];

const WORK_MODE_OPTIONS: WorkMode[] = ['Remote', 'Hybrid', 'On-site'];

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Reusable modal form for creating or editing a job application.
 */
export function ApplicationModal({
  isOpen,
  initialData,
  isSubmitting = false,
  onClose,
  onSubmit,
}: ApplicationModalProps) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState<JobType>('Full-time');
  const [workMode, setWorkMode] = useState<WorkMode>('Hybrid');
  const [status, setStatus] = useState<ApplicationStatus>('APPLIED');
  const [appliedDate, setAppliedDate] = useState(getTodayIso());
  const [jobUrl, setJobUrl] = useState('');
  const [salaryRange, setSalaryRange] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    if (initialData) {
      setCompany(initialData.company);
      setRole(initialData.role);
      setLocation(initialData.location);
      setJobType(initialData.jobType ?? 'Full-time');
      setWorkMode(initialData.workMode ?? 'Hybrid');
      setStatus(initialData.status);
      setAppliedDate(initialData.appliedDate);
      setJobUrl(initialData.jobUrl ?? '');
      setSalaryRange(initialData.salaryRange ?? '');
      setNotes(initialData.notes ?? '');
    } else {
      setCompany('');
      setRole('');
      setLocation('');
      setJobType('Full-time');
      setWorkMode('Hybrid');
      setStatus('APPLIED');
      setAppliedDate(getTodayIso());
      setJobUrl('');
      setSalaryRange('');
      setNotes('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!company.trim()) next.company = 'Company name is required.';
    if (!role.trim()) next.role = 'Job title is required.';
    if (!appliedDate) next.appliedDate = 'Application date is required.';
    if (jobUrl.trim() && !isValidHttpUrl(jobUrl.trim())) {
      next.jobUrl = 'Enter a valid URL starting with http:// or https://';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    try {
      await onSubmit({
        company,
        role,
        location,
        jobType,
        workMode,
        status,
        appliedDate,
        jobUrl,
        salaryRange,
        notes,
      });
      onClose();
    } catch (err) {
      setErrors({
        submit:
          err instanceof Error
            ? err.message
            : 'Failed to save application. Please try again.',
      });
    }
  };

  const isEditing = Boolean(initialData);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
    >
      <div className="my-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h3
              id="application-modal-title"
              className="text-base font-semibold text-slate-900"
            >
              {isEditing ? 'Edit Application' : 'Add Job Application'}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {isEditing
                ? 'Update status, job type, posting link, or notes.'
                : 'Track a new opportunity in your CareerTrack Pro pipeline.'}
            </p>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-5">
          {errors.submit ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errors.submit}</span>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="app-company"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Company Name *
              </label>
              <input
                id="app-company"
                type="text"
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  if (errors.company) {
                    setErrors((prev) => ({ ...prev, company: undefined }));
                  }
                }}
                placeholder="e.g. Stripe"
                className={`h-9 w-full rounded-lg border px-3 text-sm text-slate-900 focus:outline-none ${
                  errors.company
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15'
                }`}
              />
              {errors.company ? (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.company}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="app-role"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Job Title *
              </label>
              <input
                id="app-role"
                type="text"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  if (errors.role) {
                    setErrors((prev) => ({ ...prev, role: undefined }));
                  }
                }}
                placeholder="e.g. Backend Engineer"
                className={`h-9 w-full rounded-lg border px-3 text-sm text-slate-900 focus:outline-none ${
                  errors.role
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15'
                }`}
              />
              {errors.role ? (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.role}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="app-location"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Job Location
              </label>
              <input
                id="app-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. San Francisco, CA"
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="app-date"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Application Date *
              </label>
              <input
                id="app-date"
                type="date"
                value={appliedDate}
                onChange={(e) => {
                  setAppliedDate(e.target.value);
                  if (errors.appliedDate) {
                    setErrors((prev) => ({ ...prev, appliedDate: undefined }));
                  }
                }}
                className={`h-9 w-full rounded-lg border px-3 text-sm text-slate-900 focus:outline-none ${
                  errors.appliedDate
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15'
                }`}
              />
              {errors.appliedDate ? (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.appliedDate}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="app-status"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Status
              </label>
              <select
                id="app-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {APPLICATION_STATUS_META[opt].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="app-job-type"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Job Type
              </label>
              <select
                id="app-job-type"
                value={jobType}
                onChange={(e) => setJobType(e.target.value as JobType)}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              >
                {JOB_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="app-work-mode"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Work Mode
              </label>
              <select
                id="app-work-mode"
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value as WorkMode)}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              >
                {WORK_MODE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="app-job-url"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Job Posting URL
              </label>
              <div className="relative">
                <LinkIcon
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="app-job-url"
                  type="url"
                  value={jobUrl}
                  onChange={(e) => {
                    setJobUrl(e.target.value);
                    if (errors.jobUrl) {
                      setErrors((prev) => ({ ...prev, jobUrl: undefined }));
                    }
                  }}
                  placeholder="https://company.com/jobs/role"
                  className={`h-9 w-full rounded-lg border pr-3 pl-8 text-sm text-slate-900 focus:outline-none ${
                    errors.jobUrl
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15'
                      : 'border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15'
                  }`}
                />
              </div>
              {errors.jobUrl ? (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.jobUrl}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="app-salary"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Salary Range
              </label>
              <input
                id="app-salary"
                type="text"
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
                placeholder="e.g. $150k – $180k"
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="app-notes"
              className="mb-1 block text-xs font-medium text-slate-700"
            >
              Job Description / Notes
            </label>
            <textarea
              id="app-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Role responsibilities, referral details, assessment deadlines..."
              className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="h-9 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{isEditing ? 'Saving...' : 'Creating...'}</span>
                </>
              ) : (
                <span>
                  {isEditing ? 'Save Changes' : 'Create Application'}
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
