import { BarChart3, CalendarPlus, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCareerData } from '../context';

/**
 * Interactive Quick Actions bar for common workflow tasks.
 */
export function QuickActions() {
  const navigate = useNavigate();
  const { openAddModal, openInterviewModal } = useCareerData();

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={openAddModal}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-indigo-700"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Add Application</span>
      </button>

      <button
        type="button"
        onClick={openInterviewModal}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900"
      >
        <CalendarPlus className="h-4 w-4 text-indigo-600" aria-hidden="true" />
        <span>Schedule Interview</span>
      </button>

      <button
        type="button"
        onClick={() => navigate('/analytics')}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900"
      >
        <BarChart3 className="h-4 w-4 text-slate-500" aria-hidden="true" />
        <span>View Analytics</span>
      </button>
    </div>
  );
}

