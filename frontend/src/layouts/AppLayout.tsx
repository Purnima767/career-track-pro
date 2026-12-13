import {
  BarChart3,
  Briefcase,
  Calendar,
  CalendarClock,
  LayoutDashboard,
  Settings,
  User,
} from 'lucide-react';
import { Outlet } from 'react-router-dom';
import {
  ApplicationDetailModal,
  ApplicationModal,
  ConfirmDeleteModal,
  InterviewModal,
  Sidebar,
  Topbar,
} from '../components';
import { useCareerData } from '../context';
import type { NavItem } from '../types';

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'My Applications', to: '/applications', icon: Briefcase },
  { label: 'Interviews', to: '/interviews', icon: CalendarClock },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'Calendar', to: '/calendar', icon: Calendar },
];

const SECONDARY_NAV_ITEMS: NavItem[] = [
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
];

/**
 * Reusable SaaS shell layout with dark navy sidebar, sticky topbar,
 * routed main workspace, and shared interactive dialogs.
 */
export function AppLayout() {
  const {
    applications,
    isMutatingApplication,
    isAddModalOpen,
    closeAddModal,
    editingApplication,
    openEditModal,
    closeEditModal,
    viewingApplication,
    closeViewModal,
    deletingApplication,
    openDeleteModal,
    closeDeleteModal,
    isInterviewModalOpen,
    closeInterviewModal,
    addApplication,
    updateApplication,
    confirmDeleteApplication,
    scheduleInterview,
  } = useCareerData();

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900">
      <Sidebar
        primaryItems={PRIMARY_NAV_ITEMS}
        secondaryItems={SECONDARY_NAV_ITEMS}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>

      {/* Add Application Modal */}
      <ApplicationModal
        isOpen={isAddModalOpen}
        isSubmitting={isMutatingApplication}
        onClose={closeAddModal}
        onSubmit={addApplication}
      />

      {/* Edit Application Modal */}
      <ApplicationModal
        isOpen={Boolean(editingApplication)}
        initialData={editingApplication}
        isSubmitting={isMutatingApplication}
        onClose={closeEditModal}
        onSubmit={async (input) => {
          if (editingApplication) {
            await updateApplication(editingApplication.id, input);
          }
        }}
      />

      {/* View Application Details Modal */}
      <ApplicationDetailModal
        application={viewingApplication}
        onClose={closeViewModal}
        onEdit={openEditModal}
        onDelete={openDeleteModal}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        application={deletingApplication}
        isDeleting={isMutatingApplication}
        onClose={closeDeleteModal}
        onConfirm={confirmDeleteApplication}
      />

      {/* Schedule Interview Modal */}
      <InterviewModal
        isOpen={isInterviewModalOpen}
        applications={applications}
        onClose={closeInterviewModal}
        onSubmit={scheduleInterview}
      />
    </div>
  );
}
