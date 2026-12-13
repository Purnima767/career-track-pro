import { RegisterForm } from '../components';
import { useDocumentTitle } from '../hooks';
import { AuthLayout } from '../layouts';

/**
 * CareerTrack Pro account registration page.
 */
export function RegisterPage() {
  useDocumentTitle('Create Account');

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start tracking your applications, interview rounds, and offers in minutes."
    >
      <RegisterForm />
    </AuthLayout>
  );
}

