import { LoginForm } from '../components';
import { useDocumentTitle } from '../hooks';
import { AuthLayout } from '../layouts';

/**
 * CareerTrack Pro sign-in page.
 */
export function LoginPage() {
  useDocumentTitle('Sign In');

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your job applications, interviews, and pipeline analytics."
    >
      <LoginForm />
    </AuthLayout>
  );
}

