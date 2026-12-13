export type ApplicationStatus =
  | 'SAVED'
  | 'APPLIED'
  | 'ONLINE_ASSESSMENT'
  | 'INTERVIEW'
  | 'OFFER'
  | 'REJECTED'
  | 'WITHDRAWN';

export type JobType = 'Full-time' | 'Part-time' | 'Internship' | 'Contract';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type InterviewStatus =
  | 'SCHEDULED'
  | 'CONFIRMED'
  | 'COMPLETED'
  | 'RESCHEDULED';

export interface JobApplication {
  id: number;
  company: string;
  role: string;
  location: string;
  jobType?: JobType;
  workMode?: WorkMode;
  status: ApplicationStatus;
  appliedDate: string; // ISO YYYY-MM-DD
  jobUrl?: string;
  notes?: string;
  salaryRange?: string;
  createdAt: string;
}

export interface JobApplicationPayload {
  company: string;
  role: string;
  location: string;
  jobType?: JobType;
  workMode?: WorkMode;
  status: ApplicationStatus;
  appliedDate: string;
  jobUrl?: string;
  salaryRange?: string;
  notes?: string;
}

export interface InterviewItem {
  id: number;
  applicationId: number;
  company: string;
  role: string;
  scheduledAt: string; // ISO YYYY-MM-DDTHH:mm:ss
  interviewType: string;
  status: InterviewStatus;
  interviewer?: string;
  meetingLink?: string;
  notes?: string;
}

export interface MonthlyActivityPoint {
  month: string;
  applications: number;
  interviews: number;
  offers: number;
}

export interface ConversionStage {
  stage: string;
  count: number;
  rate: number;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  read: boolean;
  type: 'interview' | 'application' | 'system';
}

export interface CandidateProfile {
  fullName: string;
  headline: string;
  email: string;
  location: string;
  targetRoles: string[];
  preferredWorkMode: WorkMode;
  weeklyApplicationGoal: number;
}

export type SortField = 'company' | 'role' | 'appliedDate' | 'status';
export type SortDirection = 'asc' | 'desc';
