import { Check, Eye, EyeOff, Lock } from 'lucide-react';
import { useState, type InputHTMLAttributes } from 'react';
import { evaluatePasswordStrength } from '../utils/authValidation';

interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
  label: string;
  value: string;
  error?: string;
  showStrengthIndicator?: boolean;
}

/**
 * Password field with visibility toggle and optional live strength meter.
 */
export function PasswordInput({
  id,
  label,
  value,
  error,
  showStrengthIndicator = false,
  className = '',
  ...props
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);
  const errorId = `${id}-error`;
  const strength = showStrengthIndicator
    ? evaluatePasswordStrength(value)
    : null;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        <Lock
          className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 transition-colors ${
            error ? 'text-rose-500' : 'text-slate-400'
          }`}
          aria-hidden="true"
        />

        <input
          id={id}
          type={isVisible ? 'text' : 'password'}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-10 w-full rounded-xl border bg-white pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none ${
            error
              ? 'border-rose-400 focus:border-rose-500 focus:ring-3 focus:ring-rose-500/15'
              : 'border-slate-200 hover:border-slate-300 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15'
          } ${className}`}
          {...props}
        />

        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
          className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          aria-label={isVisible ? 'Hide password' : 'Show password'}
        >
          {isVisible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : null}

      {showStrengthIndicator && strength && value.length > 0 ? (
        <div className="mt-2.5 space-y-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">
              Password strength
            </span>
            <span className={`font-semibold ${strength.textColorClass}`}>
              {strength.label}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4].map((segment) => (
              <span
                key={segment}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  strength.score >= segment
                    ? strength.barColorClass
                    : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          <ul className="grid grid-cols-2 gap-1.5 pt-0.5 text-[11px] text-slate-500">
            {[
              { met: strength.checks.minLength, text: '8+ characters' },
              { met: strength.checks.hasUppercase, text: 'Upper & lowercase' },
              { met: strength.checks.hasNumber, text: 'At least 1 number' },
              { met: strength.checks.hasSpecial, text: 'Special character' },
            ].map((rule) => (
              <li
                key={rule.text}
                className={`flex items-center gap-1.5 transition-colors ${
                  rule.met ? 'font-medium text-emerald-700' : 'text-slate-500'
                }`}
              >
                <Check
                  className={`h-3 w-3 shrink-0 ${
                    rule.met ? 'text-emerald-600' : 'text-slate-300'
                  }`}
                  aria-hidden="true"
                />
                <span>{rule.text}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

