import authReducer from '../features/auth/slices/authSlice';
import uiReducer from '../features/ui/slices/uiSlice';
import keyboardShortcutsReducer from '../features/keyboard-shortcuts/slices/keyboardShortcutsSlice';
import videoReducer from '../features/video/slices/videoSlice';

// Non-API reducers
export const appReducers = {
  auth: authReducer,
  ui: uiReducer,
  keyboardShortcuts: keyboardShortcutsReducer,
  video: videoReducer,
};