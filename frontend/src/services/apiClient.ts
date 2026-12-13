import axios, { type AxiosError, type AxiosInstance } from 'axios';
import type { ApiErrorResponse } from '../types';

const DEFAULT_API_BASE_URL = 'http://localhost:8080';

export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;

/**
 * Shared Axios instance configured for the CareerTrack Pro Spring Boot REST API.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    return Promise.reject(error);
  },
);

