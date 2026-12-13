import { AlertCircle, ArrowRight, Loader2, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCareerData } from '../context';
import { authService } from '../services';
import { validateEmail, validateRequired } from '../utils/authValidation';
import { AuthInput } from './AuthInput';
import { PasswordInput } from './PasswordInput';

interface LoginErrors {
  email?: string;
  password?: string;
  form?: string;
}

/**
 * Validated login form wired to authService.
 */
export function LoginForm() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useCareerData();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): LoginErrors => {
    const nextErrors: LoginErrors = {};
    const emailErr = validateEmail(email);
    const passwordErr = validateRequired(password, 'Password');
    if (emailErr) nextErrors.email = emailErr;
    if (passwordErr) nextErrors.password = passwordErr;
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
      const result = await authService.login({ email, password, rememberMe });
      if (result.user) {
        updateProfile({
          ...profile,
          email: result.user.email,
        });
      }
      navigate('/');
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to sign in. Please check your credentials and try again.';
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
        id="login-email"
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
        id="login-password"
        label="Password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          if (errors.password) {
            setErrors((prev) => ({ ...prev, password: undefined }));
          }
        }}
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password}
      />

      <div className="flex items-center justify-between pt-0.5 text-xs">
        <label className="inline-flex cursor-pointer items-center gap-2 text-slate-600 select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          />
          <span>Remember me</span>
        </label>

        <Link
          to="/forgot-password"
          className="font-medium text-blue-600 transition-colors hover:text-blue-700"
        >
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#0b1224] px-4 text-sm font-medium text-white shadow-xs transition-all hover:bg-slate-800 focus:ring-3 focus:ring-blue-600/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>Sign in to CareerTrack Pro</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="pt-2 text-center text-xs text-slate-600">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-blue-600 transition-colors hover:text-blue-700"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}

