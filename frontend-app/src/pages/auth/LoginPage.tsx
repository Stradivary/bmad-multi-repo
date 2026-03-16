import React, { useEffect } from 'react';
import { User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { LoginFormData } from 'types/user';
import { LoginForm } from 'components/organisms/LoginForm';
import { useLogin } from 'hooks/useAuth';
import { isAuthenticatedSession, setAuthenticatedSession } from 'lib/auth-session';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { mutateAsync: login, isPending, isError, error } = useLogin();

  useEffect(() => {
    if (isAuthenticatedSession()) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      setAuthenticatedSession();
      navigate('/dashboard', { replace: true });
    } catch {
      // error handled via isError state
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <User size={28} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Sign In</h1>
        </div>
        <LoginForm onSubmit={handleSubmit} />
        {isPending && <p className="mt-4 text-center text-sm text-gray-500">Logging in...</p>}
        {isError && (
          <p className="mt-4 text-center text-sm text-red-600">
            {(error as Error)?.message || 'Login gagal, silakan coba lagi.'}
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
