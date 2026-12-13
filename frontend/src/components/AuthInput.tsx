import type { LucideIcon } from 'lucide-react';
import type { InputHTMLAttributes } from 'react';

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  icon?: LucideIcon;
  error?: string;
}

/**
 * Reusable accessible input field for authentication forms.
 */
export function AuthInput({
  id,
  label,
  icon: Icon,
  error,
  className = '',
  ...props
}: AuthInputProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        {Icon ? (
          <Icon
            className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 transition-colors ${
              error ? 'text-rose-500' : 'text-slate-400'
            }`}
            aria-hidden="true"
          />
        ) : null}

        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-10 w-full rounded-xl border bg-white text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none ${
            Icon ? 'pr-3.5 pl-10' : 'px-3.5'
          } ${
            error
              ? 'border-rose-400 focus:border-rose-500 focus:ring-3 focus:ring-rose-500/15'
              : 'border-slate-200 hover:border-slate-300 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15'
          } ${className}`}
          {...props}
        />
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

