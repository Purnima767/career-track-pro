import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface PlaceholderPanelProps {
  icon: LucideIcon;
  title: string;
  description: string;
  endpointHint?: string;
  footer?: ReactNode;
}

/**
 * Reusable empty-state panel used in Phase 1 before API integration is wired.
 */
export function PlaceholderPanel({
  icon: Icon,
  title,
  description,
  endpointHint,
  footer,
}: PlaceholderPanelProps) {
  return (
    <section className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-xs">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-base font-semibold text-slate-900">{title}</h2>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
        {description}
      </p>
      {endpointHint ? (
        <p className="mt-4 inline-flex items-center rounded-md bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700">
          {endpointHint}
        </p>
      ) : null}
      {footer ? <div className="mt-5 flex justify-center">{footer}</div> : null}
    </section>
  );
}

