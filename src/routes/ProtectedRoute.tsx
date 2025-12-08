import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation();
  const { isAuthenticated, authState, user, company, division } = useAppSelector((state) => state.auth);

  // Not logged in at all
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User logged in but no company selected
  if (authState === 'company' && !company && location.pathname !== '/select-company') {
    return <Navigate to="/select-company" replace />;
  }

  // Company selected but no division selected
  if (authState === 'division' && !division && location.pathname !== '/select-division') {
    return <Navigate to="/select-division" replace />;
  }

  // Fully authenticated - redirect from auth pages to dashboard
  if (authState === 'authenticated') {
    if (location.pathname === '/select-company' || location.pathname === '/select-division') {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <>{children}</>;
}
