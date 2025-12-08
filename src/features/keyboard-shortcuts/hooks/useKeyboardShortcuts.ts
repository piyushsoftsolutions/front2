import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { updateShortcut, resetShortcuts, setEnabled, toggleEnabled } from '../slices/keyboardShortcutsSlice';
import type { KeyboardShortcut } from '../types/keyboardShortcutTypes';

export function useKeyboardShortcuts() {
  const dispatch = useAppDispatch();
  const { shortcuts, enabled } = useAppSelector((state) => state.keyboardShortcuts);

  return {
    shortcuts,
    enabled,
    updateShortcut: (id: string, update: Partial<KeyboardShortcut>) =>
      dispatch(updateShortcut({ id, update })),
    resetShortcuts: () => dispatch(resetShortcuts()),
    setEnabled: (value: boolean) => dispatch(setEnabled(value)),
    toggleEnabled: () => dispatch(toggleEnabled()),
  };
}

// Helper to check if a key event matches a shortcut
export function matchesShortcut(
  event: KeyboardEvent,
  shortcut: KeyboardShortcut
): boolean {
  const key = event.key;
  
  // Add null/undefined checks
  if (!key || !shortcut || !shortcut.key) {
    return false;
  }
  
  const ctrlMatch = shortcut.ctrlKey ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
  const altMatch = shortcut.altKey ? event.altKey : !event.altKey;
  const shiftMatch = shortcut.shiftKey ? event.shiftKey : !event.shiftKey;

  return (
    key.toLowerCase() === shortcut.key.toLowerCase() &&
    ctrlMatch &&
    altMatch &&
    shiftMatch
  );
}

// Helper to format shortcut display
export function formatShortcut(shortcut: KeyboardShortcut): string {
  const parts: string[] = [];
  if (shortcut.ctrlKey) parts.push('Ctrl');
  if (shortcut.altKey) parts.push('Alt');
  if (shortcut.shiftKey) parts.push('Shift');
  parts.push(shortcut.key);
  return parts.join(' + ');
}