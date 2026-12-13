import type {
  AuthResponse,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
} from '../types';
import { apiClient } from './apiClient';

/**
 * Toggle to switch between Phase 3 UI simulation and live Spring Security endpoints.
 */
const USE_MOCK_AUTH = true;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Authentication service prepared for future Spring Boot JWT endpoints.
 */
export const authService = {
  async login(payload: LoginRequest): Promise<AuthResponse> {
    if (USE_MOCK_AUTH) {
      await wait(450);
      return {
        success: true,
        message: 'Signed in successfully.',
        user: {
          fullName: 'Purnima Sharma',
          email: payload.email.trim(),
        },
      };
    }

    const response = await apiClient.post<AuthResponse>(
      '/api/v1/auth/login',
      payload,
    );
    return response.data;
  },

  async register(payload: RegisterRequest): Promise<AuthResponse> {
    if (USE_MOCK_AUTH) {
      await wait(550);
      return {
        success: true,
        message: 'Account created successfully.',
        user: {
          fullName: payload.fullName.trim(),
          email: payload.email.trim(),
        },
      };
    }

    const response = await apiClient.post<AuthResponse>(
      '/api/v1/auth/register',
      payload,
    );
    return response.data;
  },

  async requestPasswordReset(
    payload: ForgotPasswordRequest,
  ): Promise<AuthResponse> {
    if (USE_MOCK_AUTH) {
      await wait(450);
      if (payload.email.trim().toLowerCase() === 'unknown@example.com') {
        throw new Error('No CareerTrack Pro account was found for that email.');
      }
      return {
        success: true,
        message: `Password reset instructions sent to ${payload.email.trim()}.`,
      };
    }

    const response = await apiClient.post<AuthResponse>(
      '/api/v1/auth/forgot-password',
      payload,
    );
    return response.data;
  },
};

