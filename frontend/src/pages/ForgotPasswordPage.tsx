import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthInput } from '../components';
import { useDocumentTitle } from '../hooks';
import { AuthLayout } from '../layouts';
import { authService } from '../services';
import { validateEmail } from '../utils/authValidation';

/**
 * Password recovery request page with validation, success, and error states.
 */
export function ForgotPasswordPage() {
  useDocumentTitle('Reset Password');

  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState<string | undefined>(undefined);
  const [requestError, setRequestError] = useState<string | undefined>(
    undefined,
  );
  const [successMessage, setSuccessMessage] = useState<string | undefined>(
    undefined,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const emailErr = validateEmail(email);
    if (emailErr) {
      setFieldError(emailErr);
      setRequestError(undefined);
      return;
    }

    setFieldError(undefined);
    setRequestError(undefined);
    setIsSubmitting(true);
    try {
      const response = await authService.requestPasswordReset({ email });
      setSuccessMessage(response.message);
    } catch (err) {
      setSuccessMessage(undefined);
      setRequestError(
        err instanceof Error
          ? err.message
          : 'Unable to send reset instructions right now. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter the email associated with your account and we will send recovery instructions."
    >
      {successMessage ? (
        <div className="space-y-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-emerald-950">
                Check your inbox
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                {successMessage}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setSuccessMessage(undefined)}
              className="text-left text-xs font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              Try a different email
            </button>

            <Link
              to="/login"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#0b1224] px-4 text-xs font-medium text-white transition-colors hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to login</span>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {requestError ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-700"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{requestError}</span>
            </div>
          ) : null}

          <AuthInput
            id="forgot-email"
            type="email"
            label="Email address"
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldError) setFieldError(undefined);
              if (requestError) setRequestError(undefined);
            }}
            placeholder="you@company.com"
            autoComplete="email"
            error={fieldError}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#0b1224] px-4 text-sm font-medium text-white shadow-xs transition-all hover:bg-slate-800 focus:ring-3 focus:ring-blue-600/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending reset link...</span>
              </>
            ) : (
              <span>Send reset instructions</span>
            )}
          </button>

          <div className="pt-2 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to login</span>
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}

