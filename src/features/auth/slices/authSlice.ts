import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User, Company, Division } from '../../../app/types';

type AuthStateType = 'login' | 'company' | 'division' | 'authenticated';

interface AuthState {
  user: User | null;
  token: string | null;
  company: Company | null;
  division: Division | null;
  isAuthenticated: boolean;
  authState: AuthStateType;
}

// Load token from localStorage on init
const storedToken = typeof window !== 'undefined' 
  ? localStorage.getItem('erpToken') 
  : null;

const initialState: AuthState = {
  user: null,
  token: storedToken,
  company: null,
  division: null,
  isAuthenticated: false,
  authState: 'login',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.authState = 'company';
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      // Also store in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('erpToken', action.payload);
      }
    },
    setCompany: (state, action: PayloadAction<Company>) => {
      state.company = action.payload;
      state.authState = 'division';
    },
    setDivision: (state, action: PayloadAction<Division>) => {
      state.division = action.payload;
      state.authState = 'authenticated';
    },
    clearCompany: (state) => {
      state.company = null;
      state.division = null;
      state.authState = 'company';
    },
    logout: (state) => {
      state.user = null;
			state.token = null;
			state.company = null;
			state.division = null;
			state.isAuthenticated = false;
			state.authState = "login";
			localStorage.removeItem("accessToken");
			localStorage.removeItem("userDetail");
			localStorage.removeItem("companyDetail");
			localStorage.removeItem("divisionDetail");
			localStorage.removeItem("erpToken");
			localStorage.removeItem("erpSession");
    },
  },
});

export const { setUser, setToken, setCompany, setDivision, clearCompany, logout } = authSlice.actions;
export default authSlice.reducer;