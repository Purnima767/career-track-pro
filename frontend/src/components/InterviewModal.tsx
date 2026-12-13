import { X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { NewInterviewInput } from '../context';
import type { JobApplication } from '../types';

interface InterviewModalProps {
  isOpen: boolean;
  applications: JobApplication[];
  onClose: () => void;
  onSubmit: (input: NewInterviewInput) => void;
}

const INTERVIEW_TYPES = [
  'Recruiter Screen',
  'Technical Screen',
  'System Design',
  'Behavioral & Values',
  'Final Panel',
];

/**
 * Modal form to schedule a new interview attached to an existing application.
 */
export function InterviewModal({
  isOpen,
  applications,
  onClose,
  onSubmit,
}: InterviewModalProps) {
  const [applicationId, setApplicationId] = useState<number>(
    applications[0]?.id ?? 1,
  );
  const [scheduledAt, setScheduledAt] = useState('2026-12-14T11:00');
  const [interviewType, setInterviewType] = useState(INTERVIEW_TYPES[1]);
  const [interviewer, setInterviewer] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen && applications.length > 0) {
      setApplicationId(applications[0].id);
      setScheduledAt('2026-12-14T11:00');
      setInterviewType(INTERVIEW_TYPES[1]);
      setInterviewer('');
      setNotes('');
    }
  }, [applications, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!applicationId || !scheduledAt) return;
    onSubmit({
      applicationId,
      scheduledAt: scheduledAt.length === 16 ? `${scheduledAt}:00` : scheduledAt,
      interviewType,
      interviewer,
      notes,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interview-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h3
              id="interview-modal-title"
              className="text-base font-semibold text-slate-900"
            >
              Schedule Interview
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Add an upcoming interview round to your calendar and tracker.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Application *
            </label>
            <select
              value={applicationId}
              onChange={(e) => setApplicationId(Number(e.target.value))}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
            >
              {applications.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.company} — {app.role}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Date &amp; Time *
              </label>
              <input
                type="datetime-local"
                required
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Interview Type
              </label>
              <select
                value={interviewType}
                onChange={(e) => setInterviewType(e.target.value)}
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              >
                {INTERVIEW_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Interviewer (optional)
            </label>
            <input
              type="text"
              value={interviewer}
              onChange={(e) => setInterviewer(e.target.value)}
              placeholder="e.g. Alex Rivera (Staff Engineer)"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Prep Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Topics to review, format expectations..."
              className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs hover:bg-indigo-700"
            >
              Schedule Interview
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

