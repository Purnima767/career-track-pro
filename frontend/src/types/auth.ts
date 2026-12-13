export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface AuthUserSummary {
  fullName: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: AuthUserSummary;
}

export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4;

export interface PasswordStrengthResult {
  score: PasswordStrengthLevel;
  label: 'Too weak' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  barColorClass: string;
  textColorClass: string;
  checks: {
    minLength: boolean;
    hasUppercase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
  };
}

