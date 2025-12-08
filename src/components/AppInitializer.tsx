import { useEffect, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { setUser, setToken } from '../features/auth/slices/authSlice';
import { syncService } from '../services/syncService';

/**
 * App Initializer - Sets up global services based on auth state
 * ONLY enables sync after successful login, NOT on page load
 */
export function AppInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { token, user } = useAppSelector((state) => state.auth);
  const hasStartedAutoSync = useRef(false);

  // Restore session from localStorage on mount (but DON'T trigger sync)
  useEffect(() => {
    const storedSession = localStorage.getItem('erpSession');
    const storedToken = localStorage.getItem('erpToken');
    
    if (storedSession && storedToken && !user) {
      try {
        const session = JSON.parse(storedSession);
        if (session.user && session.access_token) {
          console.log('🔄 Restoring session from localStorage (sync disabled until manual trigger)');
          dispatch(setUser(session.user));
          dispatch(setToken(session.access_token));
        }
      } catch (error) {
        console.error('Failed to restore session:', error);
        localStorage.removeItem('erpSession');
        localStorage.removeItem('erpToken');
      }
    }
  }, [dispatch, user]);

  // ONLY enable sync after fresh login
  useEffect(() => {
    if (token && user) {
      console.log('🔑 User logged in');
      syncService.setAccessToken(token);
      
      // AUTO-SYNC IS DISABLED
      // Sync is now MANUAL ONLY - user must click "Sync Now" button
      // We only set the token, but don't start any automatic sync
      console.log('✅ Sync token set (manual mode - use "Sync Now" button to sync)');
      
      /* DISABLED - No automatic sync
      if (!hasStartedAutoSync.current) {
        hasStartedAutoSync.current = true;
        console.log('✅ Starting auto-sync service (will sync every 30s if backend is online)');
        syncService.startAutoSync();
      }
      */
    } else if (!token && !user) {
      console.log('🔒 User logged out - clearing sync token');
      syncService.setAccessToken(null);
      syncService.stopAutoSync();
      hasStartedAutoSync.current = false;
    }
  }, [token, user]);

  return <>{children}</>;
}