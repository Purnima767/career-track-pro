import type { PasswordStrengthLevel, PasswordStrengthResult } from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateRequired(value: string, fieldLabel: string): string | undefined {
  if (!value.trim()) {
    return `${fieldLabel} is required.`;
  }
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return undefined;
}

export function validatePassword(password: string, minLength = 8): string | undefined {
  if (!password) {
    return 'Password is required.';
  }
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return undefined;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
): string | undefined {
  if (!confirmPassword) {
    return 'Please confirm your password.';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.';
  }
  return undefined;
}

/**
 * Evaluates password strength across length, casing, digits, and symbols.
 */
export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const checks = {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password) && /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  const passedCount = Object.values(checks).filter(Boolean).length;
  const score = (password.length === 0 ? 0 : Math.min(4, passedCount)) as PasswordStrengthLevel;

  const metaByScore: Record<
    PasswordStrengthLevel,
    Pick<PasswordStrengthResult, 'label' | 'barColorClass' | 'textColorClass'>
  > = {
    0: {
      label: 'Too weak',
      barColorClass: 'bg-slate-200',
      textColorClass: 'text-slate-500',
    },
    1: {
      label: 'Weak',
      barColorClass: 'bg-rose-500',
      textColorClass: 'text-rose-600',
    },
    2: {
      label: 'Fair',
      barColorClass: 'bg-amber-500',
      textColorClass: 'text-amber-600',
    },
    3: {
      label: 'Good',
      barColorClass: 'bg-blue-500',
      textColorClass: 'text-blue-600',
    },
    4: {
      label: 'Strong',
      barColorClass: 'bg-emerald-500',
      textColorClass: 'text-emerald-600',
    },
  };

  return {
    score,
    checks,
    ...metaByScore[score],
  };
}

