export interface KeyboardShortcut {
  id: string;
  key: string;
  label: string;
  description: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
}

export interface KeyboardShortcuts {
  // Core CRUD Operations
  add: KeyboardShortcut;
  modify: KeyboardShortcut;
  delete: KeyboardShortcut;
  escape: KeyboardShortcut;
  save: KeyboardShortcut;
  duplicate: KeyboardShortcut;
  
  // Search and Filter
  search: KeyboardShortcut;
  filter: KeyboardShortcut;
  clearFilters: KeyboardShortcut;
  
  // Actions
  print: KeyboardShortcut;
  export: KeyboardShortcut;
  refresh: KeyboardShortcut;
  
  // Navigation - Quick Access to Modules
  dashboard: KeyboardShortcut;
  invoices: KeyboardShortcut;
  purchases: KeyboardShortcut;
  customers: KeyboardShortcut;
  products: KeyboardShortcut;
  vouchers: KeyboardShortcut;
  reports: KeyboardShortcut;
  settings: KeyboardShortcut;
  pettyCash: KeyboardShortcut;
  
  // System Shortcuts
  help: KeyboardShortcut;
  commandPalette: KeyboardShortcut;
  settingsMenu: KeyboardShortcut;
  
  // Table/List Navigation
  selectAll: KeyboardShortcut;
  deselectAll: KeyboardShortcut;
  nextItem: KeyboardShortcut;
  prevItem: KeyboardShortcut;
  
  // Form Navigation
  nextField: KeyboardShortcut;
  prevField: KeyboardShortcut;
  
  // Quick Actions
  quickSave: KeyboardShortcut;
  saveAndNew: KeyboardShortcut;
  saveAndClose: KeyboardShortcut;
  
  // Additional Actions
  cancel: KeyboardShortcut;
  view: KeyboardShortcut;
  openInNewTab: KeyboardShortcut;
  
  // Report Shortcuts
  generateReport: KeyboardShortcut;
  exportPDF: KeyboardShortcut;
  exportExcel: KeyboardShortcut;
  
  // Toggle Actions
  toggleSidebar: KeyboardShortcut;
  toggleFullscreen: KeyboardShortcut;
}

export interface KeyboardShortcutsState {
  shortcuts: KeyboardShortcuts;
  enabled: boolean;
}
