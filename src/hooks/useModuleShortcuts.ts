import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useKeyboardShortcuts, matchesShortcut } from '../features/keyboard-shortcuts';
import { toast } from 'sonner@2.0.3';

export interface ModuleShortcutHandlers {
  // Core CRUD
  onAdd?: () => void;
  onModify?: () => void;
  onDelete?: () => void;
  onEscape?: () => void;
  onSave?: () => void;
  onDuplicate?: () => void;
  
  // Search & Filter
  onSearch?: () => void;
  onFilter?: () => void;
  onClearFilters?: () => void;
  
  // Actions
  onPrint?: () => void;
  onExport?: () => void;
  onRefresh?: () => void;
  onView?: () => void;
  onCancel?: () => void;
  
  // Quick Save Actions
  onQuickSave?: () => void;
  onSaveAndNew?: () => void;
  onSaveAndClose?: () => void;
  
  // Report Actions
  onGenerateReport?: () => void;
  onExportPDF?: () => void;
  onExportExcel?: () => void;
  
  // Selection
  onSelectAll?: () => void;
  onDeselectAll?: () => void;
  
  // Toggle Actions
  onToggleSidebar?: () => void;
  onToggleFullscreen?: () => void;
  
  // Help
  onHelp?: () => void;
}

export interface UseModuleShortcutsOptions {
  handlers: ModuleShortcutHandlers;
  enableAutoNavigation?: boolean;
  modulePath?: string;
  showToast?: boolean;
}

export function useModuleShortcuts({
  handlers,
  enableAutoNavigation = false,
  modulePath,
  showToast = true,
}: UseModuleShortcutsOptions) {
  const { shortcuts, enabled } = useKeyboardShortcuts();
  const navigate = useNavigate();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Don't trigger shortcuts when typing in input fields (except Escape)
      const target = event.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;

      // Escape should work everywhere
      if (matchesShortcut(event, shortcuts.escape)) {
        event.preventDefault();
        if (handlers.onEscape) {
          handlers.onEscape();
        } else if (enableAutoNavigation) {
          navigate(-1);
        }
        if (showToast) {
          toast.info('Going back...');
        }
        return;
      }

      // Skip other shortcuts in input fields
      if (isInput && event.key !== 'Escape') {
        // Allow Ctrl+shortcuts in inputs
        if (!event.ctrlKey && !event.metaKey) {
          return;
        }
      }

      // Add (F2)
      if (matchesShortcut(event, shortcuts.add)) {
        event.preventDefault();
        if (handlers.onAdd) {
          handlers.onAdd();
          if (showToast) {
            toast.success(`${shortcuts.add.label} activated`);
          }
        } else if (enableAutoNavigation && modulePath) {
          navigate(`${modulePath}/new`);
          if (showToast) {
            toast.success('Creating new entry...');
          }
        }
        return;
      }

      // Modify (F3)
      if (matchesShortcut(event, shortcuts.modify)) {
        event.preventDefault();
        if (handlers.onModify) {
          handlers.onModify();
          if (showToast) {
            toast.info(`${shortcuts.modify.label} activated`);
          }
        }
        return;
      }

      // Delete (F4)
      if (matchesShortcut(event, shortcuts.delete)) {
        event.preventDefault();
        if (handlers.onDelete) {
          handlers.onDelete();
          if (showToast) {
            toast.warning(`${shortcuts.delete.label} activated`);
          }
        }
        return;
      }

      // Save (F9)
      if (matchesShortcut(event, shortcuts.save)) {
        event.preventDefault();
        if (handlers.onSave) {
          handlers.onSave();
          if (showToast) {
            toast.success('Saving...');
          }
        }
        return;
      }

      // Search (F6)
      if (matchesShortcut(event, shortcuts.search)) {
        event.preventDefault();
        if (handlers.onSearch) {
          handlers.onSearch();
        }
        return;
      }

      // Print (Ctrl+P)
      if (matchesShortcut(event, shortcuts.print)) {
        event.preventDefault();
        if (handlers.onPrint) {
          handlers.onPrint();
          if (showToast) {
            toast.info('Opening print dialog...');
          }
        }
        return;
      }

      // Export (Ctrl+E)
      if (matchesShortcut(event, shortcuts.export)) {
        event.preventDefault();
        if (handlers.onExport) {
          handlers.onExport();
          if (showToast) {
            toast.info('Exporting data...');
          }
        }
        return;
      }

      // Refresh (F5)
      if (matchesShortcut(event, shortcuts.refresh)) {
        event.preventDefault();
        if (handlers.onRefresh) {
          handlers.onRefresh();
          if (showToast) {
            toast.info('Refreshing data...');
          }
        }
        return;
      }

      // Duplicate (F8)
      if (matchesShortcut(event, shortcuts.duplicate)) {
        event.preventDefault();
        if (handlers.onDuplicate) {
          handlers.onDuplicate();
          if (showToast) {
            toast.success('Duplicating entry...');
          }
        }
        return;
      }

      // Filter (F7)
      if (matchesShortcut(event, shortcuts.filter)) {
        event.preventDefault();
        if (handlers.onFilter) {
          handlers.onFilter();
        }
        return;
      }

      // Clear Filters (Shift+F7)
      if (matchesShortcut(event, shortcuts.clearFilters)) {
        event.preventDefault();
        if (handlers.onClearFilters) {
          handlers.onClearFilters();
          if (showToast) {
            toast.info('Filters cleared');
          }
        }
        return;
      }

      // Help (F1)
      if (matchesShortcut(event, shortcuts.help)) {
        event.preventDefault();
        if (handlers.onHelp) {
          handlers.onHelp();
        } else if (showToast) {
          toast.info('Press Ctrl+/ to view all shortcuts');
        }
        return;
      }

      // Quick Save (Ctrl+S)
      if (matchesShortcut(event, shortcuts.quickSave)) {
        event.preventDefault();
        if (handlers.onQuickSave) {
          handlers.onQuickSave();
        } else if (handlers.onSave) {
          handlers.onSave();
        }
        return;
      }

      // Save and New (Ctrl+Shift+S)
      if (matchesShortcut(event, shortcuts.saveAndNew)) {
        event.preventDefault();
        if (handlers.onSaveAndNew) {
          handlers.onSaveAndNew();
          if (showToast) {
            toast.success('Saved! Creating new entry...');
          }
        }
        return;
      }

      // Save and Close (Ctrl+Enter)
      if (matchesShortcut(event, shortcuts.saveAndClose)) {
        event.preventDefault();
        if (handlers.onSaveAndClose) {
          handlers.onSaveAndClose();
          if (showToast) {
            toast.success('Saving and closing...');
          }
        }
        return;
      }

      // Cancel (Ctrl+W)
      if (matchesShortcut(event, shortcuts.cancel)) {
        event.preventDefault();
        if (handlers.onCancel) {
          handlers.onCancel();
        } else if (handlers.onEscape) {
          handlers.onEscape();
        }
        return;
      }

      // View (Ctrl+V - but only if not in input field)
      if (!isInput && matchesShortcut(event, shortcuts.view)) {
        event.preventDefault();
        if (handlers.onView) {
          handlers.onView();
        }
        return;
      }

      // Select All (Ctrl+A - only in tables/lists)
      if (matchesShortcut(event, shortcuts.selectAll)) {
        const inTable = target.closest('table') || target.closest('[role="grid"]');
        if (inTable) {
          event.preventDefault();
          if (handlers.onSelectAll) {
            handlers.onSelectAll();
          }
        }
        return;
      }

      // Deselect All (Ctrl+D)
      if (matchesShortcut(event, shortcuts.deselectAll)) {
        event.preventDefault();
        if (handlers.onDeselectAll) {
          handlers.onDeselectAll();
        }
        return;
      }

      // Generate Report (Ctrl+G)
      if (matchesShortcut(event, shortcuts.generateReport)) {
        event.preventDefault();
        if (handlers.onGenerateReport) {
          handlers.onGenerateReport();
          if (showToast) {
            toast.info('Generating report...');
          }
        }
        return;
      }

      // Export PDF (Ctrl+Shift+P)
      if (matchesShortcut(event, shortcuts.exportPDF)) {
        event.preventDefault();
        if (handlers.onExportPDF) {
          handlers.onExportPDF();
          if (showToast) {
            toast.info('Exporting as PDF...');
          }
        }
        return;
      }

      // Export Excel (Ctrl+Shift+E)
      if (matchesShortcut(event, shortcuts.exportExcel)) {
        event.preventDefault();
        if (handlers.onExportExcel) {
          handlers.onExportExcel();
          if (showToast) {
            toast.info('Exporting as Excel...');
          }
        }
        return;
      }

      // Toggle Sidebar (Ctrl+B)
      if (matchesShortcut(event, shortcuts.toggleSidebar)) {
        event.preventDefault();
        if (handlers.onToggleSidebar) {
          handlers.onToggleSidebar();
        }
        return;
      }

      // Toggle Fullscreen (F11)
      if (matchesShortcut(event, shortcuts.toggleFullscreen)) {
        event.preventDefault();
        if (handlers.onToggleFullscreen) {
          handlers.onToggleFullscreen();
        } else {
          // Default fullscreen behavior
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
          } else {
            document.exitFullscreen();
          }
        }
        return;
      }

      // Navigation shortcuts (Alt + Number)
      if (event.altKey && !event.ctrlKey && !event.shiftKey) {
        const numKey = event.key;
        const routes: Record<string, string> = {
          '1': '/',
          '2': '/invoices',
          '3': '/purchases',
          '4': '/customers',
          '5': '/products',
          '6': '/vouchers',
          '7': '/reports',
          '8': '/settings',
          '9': '/petty-cash',
        };
        
        if (routes[numKey]) {
          event.preventDefault();
          navigate(routes[numKey]);
          if (showToast) {
            const labels: Record<string, string> = {
              '1': 'Dashboard',
              '2': 'Sales Invoices',
              '3': 'Purchases',
              '4': 'Customers',
              '5': 'Products',
              '6': 'Vouchers',
              '7': 'Reports',
              '8': 'Settings',
              '9': 'Petty Cash',
            };
            toast.info(`Navigating to ${labels[numKey]}...`);
          }
          return;
        }
      }
    },
    [
      enabled,
      shortcuts,
      handlers,
      navigate,
      enableAutoNavigation,
      modulePath,
      showToast,
    ]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return { shortcuts, enabled };
}

// Hook for form field navigation with Enter key
export function useFormNavigation(formRef: React.RefObject<HTMLFormElement>) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        const target = event.target as HTMLElement;
        
        // Don't navigate on textarea or when in a select/combobox
        if (
          target.tagName === 'TEXTAREA' ||
          target.getAttribute('role') === 'combobox' ||
          target.closest('[role="combobox"]')
        ) {
          return;
        }

        event.preventDefault();

        if (!formRef.current) return;

        const formElements = Array.from(
          formRef.current.querySelectorAll<HTMLElement>(
            'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])'
          )
        );

        const currentIndex = formElements.indexOf(target);
        const nextElement = formElements[currentIndex + 1];

        if (nextElement) {
          nextElement.focus();
          // If it's an input, select the text
          if (nextElement instanceof HTMLInputElement) {
            nextElement.select();
          }
        }
      }
    };

    const form = formRef.current;
    if (form) {
      form.addEventListener('keydown', handleKeyDown);
      return () => {
        form.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [formRef]);
}
