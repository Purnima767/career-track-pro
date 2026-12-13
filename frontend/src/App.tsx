import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CareerDataProvider, LayoutProvider } from './context';
import { AppLayout } from './layouts';
import {
  AnalyticsPage,
  ApplicationsPage,
  CalendarPage,
  DashboardPage,
  ForgotPasswordPage,
  InterviewsPage,
  LoginPage,
  NotFoundPage,
  ProfilePage,
  RegisterPage,
  SettingsPage,
} from './pages';

export function App() {
  return (
    <LayoutProvider>
      <CareerDataProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Authentication Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Workspace Routes */}
            <Route element={<AppLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/applications" element={<ApplicationsPage />} />
              <Route path="/interviews" element={<InterviewsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CareerDataProvider>
    </LayoutProvider>
  );
}

export default App;
