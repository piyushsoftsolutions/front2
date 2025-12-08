import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { logout as logoutAction } from '../slices/authSlice';
import { useLoginMutation, useLogoutMutation } from '../api/authApi';

export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, token, company, division, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  const [login, { isLoading: isLoggingIn }] = useLoginMutation();
  const [logoutMutation, { isLoading: isLoggingOut }] = useLogoutMutation();

  const logout = async () => {
    await logoutMutation();
    dispatch(logoutAction());
  };

  return {
    user,
    token,
    company,
    division,
    isAuthenticated,
    login,
    logout,
    isLoggingIn,
    isLoggingOut,
  };
}
