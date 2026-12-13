import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  MOCK_CONVERSION_FUNNEL,
  MOCK_INTERVIEWS,
  MOCK_MONTHLY_ACTIVITY,
  MOCK_NOTIFICATIONS,
  MOCK_PROFILE,
} from '../data/mockData';
import { careerService } from '../services';
import type {
  AppNotification,
  CandidateProfile,
  ConversionStage,
  InterviewItem,
  JobApplication,
  JobApplicationPayload,
  MonthlyActivityPoint,
} from '../types';

export type NewApplicationInput = JobApplicationPayload;

export interface NewInterviewInput {
  applicationId: number;
  scheduledAt: string;
  interviewType: string;
  interviewer?: string;
  notes?: string;
}

interface CareerDataContextValue {
  applications: JobApplication[];
  isLoadingApplications: boolean;
  applicationsError: string | null;
  isMutatingApplication: boolean;
  refreshApplications: () => Promise<void>;
  clearApplicationsError: () => void;
  interviews: InterviewItem[];
  monthlyActivity: MonthlyActivityPoint[];
  conversionFunnel: ConversionStage[];
  notifications: AppNotification[];
  profile: CandidateProfile;
  globalSearch: string;
  setGlobalSearch: (value: string) => void;
  isAddModalOpen: boolean;
  openAddModal: () => void;
  closeAddModal: () => void;
  editingApplication: JobApplication | null;
  openEditModal: (app: JobApplication) => void;
  closeEditModal: () => void;
  viewingApplication: JobApplication | null;
  openViewModal: (app: JobApplication) => void;
  closeViewModal: () => void;
  deletingApplication: JobApplication | null;
  openDeleteModal: (app: JobApplication) => void;
  closeDeleteModal: () => void;
  isInterviewModalOpen: boolean;
  openInterviewModal: () => void;
  closeInterviewModal: () => void;
  addApplication: (input: NewApplicationInput) => Promise<void>;
  updateApplication: (id: number, input: NewApplicationInput) => Promise<void>;
  confirmDeleteApplication: () => Promise<void>;
  scheduleInterview: (input: NewInterviewInput) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (updated: CandidateProfile) => void;
}

const CareerDataContext = createContext<CareerDataContextValue | undefined>(
  undefined,
);

/**
 * Coordinates interactive application & interview state through careerService.
 */
export function CareerDataProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [isLoadingApplications, setIsLoadingApplications] = useState(true);
  const [applicationsError, setApplicationsError] = useState<string | null>(
    null,
  );
  const [isMutatingApplication, setIsMutatingApplication] = useState(false);

  const [interviews, setInterviews] =
    useState<InterviewItem[]>(MOCK_INTERVIEWS);
  const [notifications, setNotifications] =
    useState<AppNotification[]>(MOCK_NOTIFICATIONS);
  const [profile, setProfile] = useState<CandidateProfile>(MOCK_PROFILE);
  const [globalSearch, setGlobalSearch] = useState('');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] =
    useState<JobApplication | null>(null);
  const [viewingApplication, setViewingApplication] =
    useState<JobApplication | null>(null);
  const [deletingApplication, setDeletingApplication] =
    useState<JobApplication | null>(null);
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);

  const refreshApplications = useCallback(async () => {
    setIsLoadingApplications(true);
    setApplicationsError(null);
    try {
      const items = await careerService.listApplications();
      setApplications(items);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to load job applications. Please try again.';
      setApplicationsError(message);
    } finally {
      setIsLoadingApplications(false);
    }
  }, []);

  useEffect(() => {
    void refreshApplications();
  }, [refreshApplications]);

  const clearApplicationsError = useCallback(
    () => setApplicationsError(null),
    [],
  );

  const openAddModal = useCallback(() => setIsAddModalOpen(true), []);
  const closeAddModal = useCallback(() => setIsAddModalOpen(false), []);

  const openEditModal = useCallback(
    (app: JobApplication) => setEditingApplication(app),
    [],
  );
  const closeEditModal = useCallback(() => setEditingApplication(null), []);

  const openViewModal = useCallback(
    (app: JobApplication) => setViewingApplication(app),
    [],
  );
  const closeViewModal = useCallback(() => setViewingApplication(null), []);

  const openDeleteModal = useCallback(
    (app: JobApplication) => setDeletingApplication(app),
    [],
  );
  const closeDeleteModal = useCallback(() => setDeletingApplication(null), []);

  const openInterviewModal = useCallback(
    () => setIsInterviewModalOpen(true),
    [],
  );
  const closeInterviewModal = useCallback(
    () => setIsInterviewModalOpen(false),
    [],
  );

  const addApplication = useCallback(async (input: NewApplicationInput) => {
    setIsMutatingApplication(true);
    setApplicationsError(null);
    try {
      const created = await careerService.createApplication(input);
      setApplications((prev) => [created, ...prev]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to create job application.';
      setApplicationsError(message);
      throw err;
    } finally {
      setIsMutatingApplication(false);
    }
  }, []);

  const updateApplication = useCallback(
    async (id: number, input: NewApplicationInput) => {
      setIsMutatingApplication(true);
      setApplicationsError(null);
      try {
        const updated = await careerService.updateApplication(id, input);
        setApplications((prev) =>
          prev.map((item) => (item.id === id ? updated : item)),
        );
        setViewingApplication((prev) => (prev?.id === id ? updated : prev));
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to update job application.';
        setApplicationsError(message);
        throw err;
      } finally {
        setIsMutatingApplication(false);
      }
    },
    [],
  );

  const confirmDeleteApplication = useCallback(async () => {
    if (!deletingApplication) return;
    const targetId = deletingApplication.id;

    setIsMutatingApplication(true);
    setApplicationsError(null);
    try {
      await careerService.deleteApplication(targetId);
      setApplications((prev) => prev.filter((item) => item.id !== targetId));
      setInterviews((prev) =>
        prev.filter((item) => item.applicationId !== targetId),
      );
      setViewingApplication((prev) => (prev?.id === targetId ? null : prev));
      setDeletingApplication(null);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to delete job application.';
      setApplicationsError(message);
    } finally {
      setIsMutatingApplication(false);
    }
  }, [deletingApplication]);

  const scheduleInterview = useCallback(
    (input: NewInterviewInput) => {
      const targetApp = applications.find(
        (app) => app.id === input.applicationId,
      );
      if (!targetApp) return;

      setInterviews((prev) => {
        const nextId =
          prev.reduce((max, item) => Math.max(max, item.id), 100) + 1;
        const created: InterviewItem = {
          id: nextId,
          applicationId: targetApp.id,
          company: targetApp.company,
          role: targetApp.role,
          scheduledAt: input.scheduledAt,
          interviewType: input.interviewType.trim(),
          status: 'SCHEDULED',
          interviewer: input.interviewer?.trim() || undefined,
          notes: input.notes?.trim() || undefined,
        };
        return [created, ...prev].sort((a, b) =>
          a.scheduledAt.localeCompare(b.scheduledAt),
        );
      });
    },
    [applications],
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  const updateProfile = useCallback((updated: CandidateProfile) => {
    setProfile(updated);
  }, []);

  const value = useMemo<CareerDataContextValue>(
    () => ({
      applications,
      isLoadingApplications,
      applicationsError,
      isMutatingApplication,
      refreshApplications,
      clearApplicationsError,
      interviews,
      monthlyActivity: MOCK_MONTHLY_ACTIVITY,
      conversionFunnel: MOCK_CONVERSION_FUNNEL,
      notifications,
      profile,
      globalSearch,
      setGlobalSearch,
      isAddModalOpen,
      openAddModal,
      closeAddModal,
      editingApplication,
      openEditModal,
      closeEditModal,
      viewingApplication,
      openViewModal,
      closeViewModal,
      deletingApplication,
      openDeleteModal,
      closeDeleteModal,
      isInterviewModalOpen,
      openInterviewModal,
      closeInterviewModal,
      addApplication,
      updateApplication,
      confirmDeleteApplication,
      scheduleInterview,
      markAllNotificationsRead,
      updateProfile,
    }),
    [
      applications,
      isLoadingApplications,
      applicationsError,
      isMutatingApplication,
      refreshApplications,
      clearApplicationsError,
      interviews,
      notifications,
      profile,
      globalSearch,
      isAddModalOpen,
      openAddModal,
      closeAddModal,
      editingApplication,
      openEditModal,
      closeEditModal,
      viewingApplication,
      openViewModal,
      closeViewModal,
      deletingApplication,
      openDeleteModal,
      closeDeleteModal,
      isInterviewModalOpen,
      openInterviewModal,
      closeInterviewModal,
      addApplication,
      updateApplication,
      confirmDeleteApplication,
      scheduleInterview,
      markAllNotificationsRead,
      updateProfile,
    ],
  );

  return (
    <CareerDataContext.Provider value={value}>
      {children}
    </CareerDataContext.Provider>
  );
}

export function useCareerData(): CareerDataContextValue {
  const context = useContext(CareerDataContext);
  if (!context) {
    throw new Error('useCareerData must be used within a CareerDataProvider');
  }
  return context;
}
