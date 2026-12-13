import { AlertCircle, ArrowRight, Loader2, Mail, User } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCareerData } from '../context';
import { authService } from '../services';
import {
  validateConfirmPassword,
  validateEmail,
  validatePassword,
  validateRequired,
} from '../utils/authValidation';
import { AuthInput } from './AuthInput';
import { PasswordInput } from './PasswordInput';

interface RegisterErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: string;
  form?: string;
}

/**
 * Validated account registration form with password strength meter and terms check.
 */
export function RegisterForm() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useCareerData();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): RegisterErrors => {
    const nextErrors: RegisterErrors = {};
    const nameErr = validateRequired(fullName, 'Full name');
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password, 8);
    const confirmErr = validateConfirmPassword(password, confirmPassword);

    if (nameErr) nextErrors.fullName = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (passwordErr) nextErrors.password = passwordErr;
    if (confirmErr) nextErrors.confirmPassword = confirmErr;
    if (!acceptedTerms) {
      nextErrors.acceptedTerms =
        'You must accept the terms and conditions to continue.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await authService.register({
        fullName,
        email,
        password,
        confirmPassword,
        acceptedTerms,
      });
      if (result.user) {
        updateProfile({
          ...profile,
          fullName: result.user.fullName,
          email: result.user.email,
        });
      }
      navigate('/');
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to create your account right now. Please try again.';
      setErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errors.form ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errors.form}</span>
        </div>
      ) : null}

      <AuthInput
        id="register-name"
        type="text"
        label="Full name"
        icon={User}
        value={fullName}
        onChange={(e) => {
          setFullName(e.target.value);
          if (errors.fullName) {
            setErrors((prev) => ({ ...prev, fullName: undefined }));
          }
        }}
        placeholder="Purnima Sharma"
        autoComplete="name"
        error={errors.fullName}
      />

      <AuthInput
        id="register-email"
        type="email"
        label="Email address"
        icon={Mail}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
        }}
        placeholder="you@company.com"
        autoComplete="email"
        error={errors.email}
      />

      <PasswordInput
        id="register-password"
        label="Password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          if (errors.password) {
            setErrors((prev) => ({ ...prev, password: undefined }));
          }
        }}
        placeholder="Create a strong password"
        autoComplete="new-password"
        showStrengthIndicator
        error={errors.password}
      />

      <PasswordInput
        id="register-confirm-password"
        label="Confirm password"
        value={confirmPassword}
        onChange={(e) => {
          setConfirmPassword(e.target.value);
          if (errors.confirmPassword) {
            setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
          }
        }}
        placeholder="Re-enter your password"
        autoComplete="new-password"
        error={errors.confirmPassword}
      />

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600 select-none">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => {
              setAcceptedTerms(e.target.checked);
              if (errors.acceptedTerms) {
                setErrors((prev) => ({ ...prev, acceptedTerms: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.acceptedTerms)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          />
          <span>
            I agree to the{' '}
            <span className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-2">
              Terms of Service
            </span>{' '}
            and{' '}
            <span className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-2">
              Privacy Policy
            </span>
            .
          </span>
        </label>
        {errors.acceptedTerms ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.acceptedTerms}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white shadow-xs transition-all hover:bg-blue-700 focus:ring-3 focus:ring-blue-600/25 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Creating account...</span>
          </>
        ) : (
          <>
            <span>Create account</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="pt-2 text-center text-xs text-slate-600">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-blue-600 transition-colors hover:text-blue-700"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}

