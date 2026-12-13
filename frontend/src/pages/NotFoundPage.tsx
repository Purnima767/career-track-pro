import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlaceholderPanel } from '../components';
import { useDocumentTitle } from '../hooks';

/**
 * Fallback route rendered when no configured path matches.
 */
export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="py-8">
      <PlaceholderPanel
        icon={Compass}
        title="Page Not Found"
        description="The route you requested does not exist in CareerTrack Pro."
        footer={
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Dashboard</span>
          </Link>
        }
      />
    </div>
  );
}

