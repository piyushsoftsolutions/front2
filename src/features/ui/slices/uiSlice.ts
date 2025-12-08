import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
  loading: boolean;
  error: string | null;
  currentView: string;
  editingId?: string;
}

const initialState: UiState = {
  sidebarCollapsed: false,
  theme: 'light',
  loading: false,
  error: null,
  currentView: 'dashboard',
  editingId: undefined,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    navigate: (state, action: PayloadAction<{ view: string; id?: string }>) => {
      state.currentView = action.payload.view;
      state.editingId = action.payload.id;
    },
  },
});

export const { toggleSidebar, setSidebarCollapsed, setTheme, setLoading, setError, navigate } = uiSlice.actions;
export default uiSlice.reducer;
