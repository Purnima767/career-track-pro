import { MOCK_APPLICATIONS } from '../data/mockData';
import type {
  ApplicationStatus,
  InterviewItem,
  JobApplication,
  JobApplicationPayload,
} from '../types';
import { apiClient } from './apiClient';

export interface ApplicationPageResponse {
  content: JobApplication[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

/**
 * Toggle to switch between Phase 4 mock service operations and Spring Boot REST endpoints.
 */
const USE_MOCK_SERVICE = true;

let mockApplicationStore: JobApplication[] = [...MOCK_APPLICATIONS];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizePayload(payload: JobApplicationPayload): JobApplicationPayload {
  return {
    company: payload.company.trim(),
    role: payload.role.trim(),
    location: payload.location.trim() || 'Remote',
    jobType: payload.jobType ?? 'Full-time',
    workMode: payload.workMode ?? 'Hybrid',
    status: payload.status,
    appliedDate: payload.appliedDate,
    jobUrl: payload.jobUrl?.trim() || undefined,
    salaryRange: payload.salaryRange?.trim() || undefined,
    notes: payload.notes?.trim() || undefined,
  };
}

/**
 * Service layer encapsulating job application & interview operations.
 * Isolates mock behavior so live Spring Boot Axios calls can replace it cleanly.
 */
export const careerService = {
  async listApplications(): Promise<JobApplication[]> {
    if (USE_MOCK_SERVICE) {
      await wait(120);
      return [...mockApplicationStore];
    }

    const response = await apiClient.get<ApplicationPageResponse>(
      '/api/v1/applications',
      { params: { page: 0, size: 100 } },
    );
    return response.data.content;
  },

  async createApplication(
    payload: JobApplicationPayload,
  ): Promise<JobApplication> {
    const clean = normalizePayload(payload);

    if (USE_MOCK_SERVICE) {
      await wait(150);
      const nextId =
        mockApplicationStore.reduce((max, item) => Math.max(max, item.id), 0) +
        1;
      const created: JobApplication = {
        id: nextId,
        ...clean,
        createdAt: new Date().toISOString(),
      };
      mockApplicationStore = [created, ...mockApplicationStore];
      return created;
    }

    const response = await apiClient.post<JobApplication>(
      '/api/v1/applications',
      clean,
    );
    return response.data;
  },

  async updateApplication(
    id: number,
    payload: JobApplicationPayload,
  ): Promise<JobApplication> {
    const clean = normalizePayload(payload);

    if (USE_MOCK_SERVICE) {
      await wait(150);
      const existing = mockApplicationStore.find((item) => item.id === id);
      if (!existing) {
        throw new Error(`Application #${id} was not found.`);
      }
      const updated: JobApplication = {
        ...existing,
        ...clean,
      };
      mockApplicationStore = mockApplicationStore.map((item) =>
        item.id === id ? updated : item,
      );
      return updated;
    }

    const response = await apiClient.put<JobApplication>(
      `/api/v1/applications/${id}`,
      clean,
    );
    return response.data;
  },

  async deleteApplication(id: number): Promise<void> {
    if (USE_MOCK_SERVICE) {
      await wait(150);
      const exists = mockApplicationStore.some((item) => item.id === id);
      if (!exists) {
        throw new Error(`Application #${id} was not found.`);
      }
      mockApplicationStore = mockApplicationStore.filter(
        (item) => item.id !== id,
      );
      return;
    }

    await apiClient.delete(`/api/v1/applications/${id}`);
  },

  async fetchApplications(params?: {
    page?: number;
    size?: number;
    status?: ApplicationStatus;
    company?: string;
  }): Promise<ApplicationPageResponse> {
    const response = await apiClient.get<ApplicationPageResponse>(
      '/api/v1/applications',
      { params },
    );
    return response.data;
  },

  async fetchSummary(): Promise<Record<ApplicationStatus, number>> {
    const response = await apiClient.get<Record<ApplicationStatus, number>>(
      '/api/v1/applications/summary',
    );
    return response.data;
  },

  async fetchInterviews(): Promise<InterviewItem[]> {
    const response = await apiClient.get<InterviewItem[]>('/api/v1/interviews');
    return response.data;
  },
};
