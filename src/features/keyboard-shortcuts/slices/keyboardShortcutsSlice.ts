import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { KeyboardShortcut, KeyboardShortcuts, KeyboardShortcutsState } from '../types/keyboardShortcutTypes';

export const DEFAULT_SHORTCUTS: KeyboardShortcuts = {
  // Core CRUD Operations
  add: {
    id: 'add',
    key: 'F2',
    label: 'Add New',
    description: 'Create a new entry',
  },
  modify: {
    id: 'modify',
    key: 'F3',
    label: 'Modify/Edit',
    description: 'Edit selected entry',
  },
  delete: {
    id: 'delete',
    key: 'F4',
    label: 'Delete',
    description: 'Delete selected entry',
  },
  escape: {
    id: 'escape',
    key: 'Escape',
    label: 'Go Back',
    description: 'Return to previous screen',
  },
  save: {
    id: 'save',
    key: 'F9',
    label: 'Save',
    description: 'Save current entry',
  },
  
  // Search and Filter
  search: {
    id: 'search',
    key: 'F6',
    label: 'Search',
    description: 'Focus search field',
    ctrlKey: false,
  },
  filter: {
    id: 'filter',
    key: 'F7',
    label: 'Toggle Filters',
    description: 'Show/Hide filter panel',
  },
  clearFilters: {
    id: 'clearFilters',
    key: 'F7',
    label: 'Clear Filters',
    description: 'Clear all applied filters',
    shiftKey: true,
  },
  
  // Actions
  print: {
    id: 'print',
    key: 'p',
    label: 'Print',
    description: 'Print current document',
    ctrlKey: true,
  },
  export: {
    id: 'export',
    key: 'e',
    label: 'Export',
    description: 'Export data',
    ctrlKey: true,
  },
  refresh: {
    id: 'refresh',
    key: 'F5',
    label: 'Refresh',
    description: 'Reload data',
  },
  duplicate: {
    id: 'duplicate',
    key: 'F8',
    label: 'Duplicate',
    description: 'Duplicate selected entry',
  },
  
  // Navigation - Quick Access to Modules (Alt + Number)
  dashboard: {
    id: 'dashboard',
    key: '1',
    label: 'Dashboard',
    description: 'Go to Dashboard',
    altKey: true,
  },
  invoices: {
    id: 'invoices',
    key: '2',
    label: 'Sales Invoices',
    description: 'Go to Sales Invoices',
    altKey: true,
  },
  purchases: {
    id: 'purchases',
    key: '3',
    label: 'Purchases',
    description: 'Go to Purchases',
    altKey: true,
  },
  customers: {
    id: 'customers',
    key: '4',
    label: 'Customers',
    description: 'Go to Customers',
    altKey: true,
  },
  products: {
    id: 'products',
    key: '5',
    label: 'Products',
    description: 'Go to Products',
    altKey: true,
  },
  vouchers: {
    id: 'vouchers',
    key: '6',
    label: 'Vouchers',
    description: 'Go to Vouchers',
    altKey: true,
  },
  reports: {
    id: 'reports',
    key: '7',
    label: 'Reports',
    description: 'Go to Reports',
    altKey: true,
  },
  settings: {
    id: 'settings',
    key: '8',
    label: 'Settings',
    description: 'Go to Settings',
    altKey: true,
  },
  pettyCash: {
    id: 'pettyCash',
    key: '9',
    label: 'Petty Cash',
    description: 'Go to Petty Cash Book',
    altKey: true,
  },
  
  // System Shortcuts
  help: {
    id: 'help',
    key: 'F1',
    label: 'Help',
    description: 'Show keyboard shortcuts reference',
  },
  commandPalette: {
    id: 'commandPalette',
    key: 'k',
    label: 'Command Palette',
    description: 'Open quick command palette',
    ctrlKey: true,
  },
  settingsMenu: {
    id: 'settingsMenu',
    key: ',',
    label: 'Settings Menu',
    description: 'Open settings menu',
    ctrlKey: true,
  },
  
  // Table/List Navigation
  selectAll: {
    id: 'selectAll',
    key: 'a',
    label: 'Select All',
    description: 'Select all items in list',
    ctrlKey: true,
  },
  deselectAll: {
    id: 'deselectAll',
    key: 'd',
    label: 'Deselect All',
    description: 'Deselect all items',
    ctrlKey: true,
  },
  nextItem: {
    id: 'nextItem',
    key: 'ArrowDown',
    label: 'Next Item',
    description: 'Move to next item in list',
  },
  prevItem: {
    id: 'prevItem',
    key: 'ArrowUp',
    label: 'Previous Item',
    description: 'Move to previous item in list',
  },
  
  // Form Navigation
  nextField: {
    id: 'nextField',
    key: 'Enter',
    label: 'Next Field',
    description: 'Move to next form field',
  },
  prevField: {
    id: 'prevField',
    key: 'Enter',
    label: 'Previous Field',
    description: 'Move to previous form field',
    shiftKey: true,
  },
  
  // Quick Actions (Ctrl + Shift combinations)
  quickSave: {
    id: 'quickSave',
    key: 's',
    label: 'Quick Save',
    description: 'Save and continue editing',
    ctrlKey: true,
  },
  saveAndNew: {
    id: 'saveAndNew',
    key: 's',
    label: 'Save & New',
    description: 'Save and create new entry',
    ctrlKey: true,
    shiftKey: true,
  },
  saveAndClose: {
    id: 'saveAndClose',
    key: 'Enter',
    label: 'Save & Close',
    description: 'Save and close form',
    ctrlKey: true,
  },
  
  // Additional Actions
  cancel: {
    id: 'cancel',
    key: 'w',
    label: 'Cancel',
    description: 'Cancel current operation',
    ctrlKey: true,
  },
  view: {
    id: 'view',
    key: 'v',
    label: 'View',
    description: 'View selected item details',
    ctrlKey: true,
  },
  openInNewTab: {
    id: 'openInNewTab',
    key: 'n',
    label: 'New Window',
    description: 'Open in new window',
    ctrlKey: true,
    shiftKey: true,
  },
  
  // Report Shortcuts
  generateReport: {
    id: 'generateReport',
    key: 'g',
    label: 'Generate Report',
    description: 'Generate current report',
    ctrlKey: true,
  },
  exportPDF: {
    id: 'exportPDF',
    key: 'p',
    label: 'Export PDF',
    description: 'Export report as PDF',
    ctrlKey: true,
    shiftKey: true,
  },
  exportExcel: {
    id: 'exportExcel',
    key: 'e',
    label: 'Export Excel',
    description: 'Export report as Excel',
    ctrlKey: true,
    shiftKey: true,
  },
  
  // Toggle Actions
  toggleSidebar: {
    id: 'toggleSidebar',
    key: 'b',
    label: 'Toggle Sidebar',
    description: 'Show/hide sidebar navigation',
    ctrlKey: true,
  },
  toggleFullscreen: {
    id: 'toggleFullscreen',
    key: 'F11',
    label: 'Fullscreen',
    description: 'Toggle fullscreen mode',
  },
};

const STORAGE_KEY = 'erp_keyboard_shortcuts';
const ENABLED_KEY = 'erp_shortcuts_enabled';

// Load from localStorage
const loadShortcuts = (): KeyboardShortcuts => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_SHORTCUTS;
  } catch {
    return DEFAULT_SHORTCUTS;
  }
};

const loadEnabled = (): boolean => {
  try {
    const stored = localStorage.getItem(ENABLED_KEY);
    return stored !== null ? stored === 'true' : true;
  } catch {
    return true;
  }
};

const initialState: KeyboardShortcutsState = {
  shortcuts: loadShortcuts(),
  enabled: loadEnabled(),
};

const keyboardShortcutsSlice = createSlice({
  name: 'keyboardShortcuts',
  initialState,
  reducers: {
    updateShortcut: (
      state,
      action: PayloadAction<{ id: string; update: Partial<KeyboardShortcut> }>
    ) => {
      const { id, update } = action.payload;
      if (state.shortcuts[id as keyof KeyboardShortcuts]) {
        state.shortcuts[id as keyof KeyboardShortcuts] = {
          ...state.shortcuts[id as keyof KeyboardShortcuts],
          ...update,
        };
        // Save to localStorage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.shortcuts));
      }
    },
    resetShortcuts: (state) => {
      state.shortcuts = DEFAULT_SHORTCUTS;
      localStorage.removeItem(STORAGE_KEY);
    },
    setEnabled: (state, action: PayloadAction<boolean>) => {
      state.enabled = action.payload;
      localStorage.setItem(ENABLED_KEY, String(action.payload));
    },
    toggleEnabled: (state) => {
      state.enabled = !state.enabled;
      localStorage.setItem(ENABLED_KEY, String(state.enabled));
    },
  },
});

export const { updateShortcut, resetShortcuts, setEnabled, toggleEnabled } =
  keyboardShortcutsSlice.actions;

export default keyboardShortcutsSlice.reducer;
