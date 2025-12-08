import { useState, useEffect } from 'react';
import { Keyboard, X } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { useKeyboardShortcuts } from '../features/keyboard-shortcuts';

interface ShortcutGroup {
  title: string;
  shortcuts: {
    label: string;
    keys: string;
    description: string;
  }[];
}

export function GlobalShortcutsHelper() {
  const [open, setOpen] = useState(false);
  const { shortcuts, enabled } = useKeyboardShortcuts();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Show shortcuts with Ctrl+/ or F1
      if ((e.ctrlKey && e.key === '/') || e.key === 'F1') {
        e.preventDefault();
        setOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const shortcutGroups: ShortcutGroup[] = [
    {
      title: 'Core Actions',
      shortcuts: [
        { label: 'Add New Entry', keys: 'F2', description: 'Create a new entry in current module' },
        { label: 'Edit/Modify', keys: 'F3', description: 'Edit the selected entry' },
        { label: 'Delete', keys: 'F4', description: 'Delete the selected entry' },
        { label: 'Duplicate', keys: 'F8', description: 'Duplicate the selected entry' },
        { label: 'Save', keys: 'F9', description: 'Save current form' },
        { label: 'Quick Save', keys: 'Ctrl+S', description: 'Save and continue editing' },
        { label: 'Save & New', keys: 'Ctrl+Shift+S', description: 'Save and create new' },
        { label: 'Save & Close', keys: 'Ctrl+Enter', description: 'Save and close form' },
      ],
    },
    {
      title: 'Navigation',
      shortcuts: [
        { label: 'Dashboard', keys: 'Alt+1', description: 'Go to Dashboard' },
        { label: 'Sales Invoices', keys: 'Alt+2', description: 'Go to Sales Invoices' },
        { label: 'Purchases', keys: 'Alt+3', description: 'Go to Purchases' },
        { label: 'Customers', keys: 'Alt+4', description: 'Go to Customers' },
        { label: 'Products', keys: 'Alt+5', description: 'Go to Products' },
        { label: 'Vouchers', keys: 'Alt+6', description: 'Go to Vouchers' },
        { label: 'Reports', keys: 'Alt+7', description: 'Go to Reports' },
        { label: 'Settings', keys: 'Alt+8', description: 'Go to Settings' },
        { label: 'Petty Cash', keys: 'Alt+9', description: 'Go to Petty Cash Book' },
        { label: 'Go Back', keys: 'Esc', description: 'Return to previous screen' },
      ],
    },
    {
      title: 'Search & Filter',
      shortcuts: [
        { label: 'Menu Search', keys: 'Ctrl+K or ⌘+K', description: 'Open global menu search' },
        { label: 'Search', keys: 'F6', description: 'Focus search field' },
        { label: 'Toggle Filters', keys: 'F7', description: 'Show/hide filter panel' },
        { label: 'Clear Filters', keys: 'Shift+F7', description: 'Clear all applied filters' },
      ],
    },
    {
      title: 'Actions',
      shortcuts: [
        { label: 'Print', keys: 'Ctrl+P', description: 'Print current document' },
        { label: 'Export', keys: 'Ctrl+E', description: 'Export data' },
        { label: 'Export PDF', keys: 'Ctrl+Shift+P', description: 'Export as PDF' },
        { label: 'Export Excel', keys: 'Ctrl+Shift+E', description: 'Export as Excel' },
        { label: 'Refresh', keys: 'F5', description: 'Reload/refresh data' },
        { label: 'Cancel', keys: 'Ctrl+W', description: 'Cancel current operation' },
      ],
    },
    {
      title: 'Reports',
      shortcuts: [
        { label: 'Generate Report', keys: 'Ctrl+G', description: 'Generate current report' },
      ],
    },
    {
      title: 'Selection',
      shortcuts: [
        { label: 'Select All', keys: 'Ctrl+A', description: 'Select all items in list' },
        { label: 'Deselect All', keys: 'Ctrl+D', description: 'Deselect all items' },
        { label: 'Next Item', keys: '↓', description: 'Move to next item' },
        { label: 'Previous Item', keys: '↑', description: 'Move to previous item' },
      ],
    },
    {
      title: 'System',
      shortcuts: [
        { label: 'Help', keys: 'F1 or Ctrl+/', description: 'Show this shortcuts reference' },
        { label: 'Settings Menu', keys: 'Ctrl+,', description: 'Open settings menu' },
        { label: 'Toggle Sidebar', keys: 'Ctrl+B', description: 'Show/hide sidebar' },
        { label: 'Fullscreen', keys: 'F11', description: 'Toggle fullscreen mode' },
      ],
    },
    {
      title: 'Form Navigation',
      shortcuts: [
        { label: 'Next Field', keys: 'Enter', description: 'Move to next form field' },
        { label: 'Previous Field', keys: 'Shift+Enter', description: 'Move to previous field' },
      ],
    },
  ];

  return (
    <>
      {/* Floating Help Button */}
      <Button
        size="icon"
        variant="outline"
        className="fixed bottom-6 right-6 h-12 w-12 rounded-full shadow-lg z-50"
        style={{
          borderColor: 'var(--color-accent)',
          backgroundColor: 'white',
        }}
        onClick={() => setOpen(true)}
        title="Keyboard Shortcuts (F1 or Ctrl+/)"
      >
        <Keyboard className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
      </Button>

      {/* Shortcuts Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Keyboard className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
              Keyboard Shortcuts Reference
            </DialogTitle>
            <DialogDescription>
              {enabled 
                ? 'Quick access to all ERP functions using keyboard shortcuts'
                : '⚠️ Keyboard shortcuts are currently disabled. Enable them in Settings.'}
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-6">
              {shortcutGroups.map((group) => (
                <div key={group.title} className="space-y-3">
                  <h3 className="font-semibold text-sm" style={{ color: 'var(--color-primary)' }}>
                    {group.title}
                  </h3>
                  <div className="space-y-2">
                    {group.shortcuts.map((shortcut) => (
                      <div
                        key={shortcut.label}
                        className="flex items-center justify-between py-2 px-3 rounded border"
                        style={{ borderColor: 'var(--color-border)' }}
                      >
                        <div className="flex-1">
                          <div className="font-medium text-sm">{shortcut.label}</div>
                          <div className="text-xs text-gray-500">{shortcut.description}</div>
                        </div>
                        <div className="flex gap-1">
                          {shortcut.keys.split('+').map((key, idx) => (
                            <kbd
                              key={idx}
                              className="px-2 py-1 text-xs rounded border shadow-sm font-mono"
                              style={{
                                borderColor: 'var(--color-border)',
                                backgroundColor: 'var(--color-muted)',
                              }}
                            >
                              {key}
                            </kbd>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-sm text-gray-500">
              💡 Tip: Press <kbd className="px-2 py-1 text-xs rounded border">F1</kbd> or{' '}
              <kbd className="px-2 py-1 text-xs rounded border">Ctrl</kbd>+
              <kbd className="px-2 py-1 text-xs rounded border">/</kbd> anytime to view shortcuts
            </div>
            <Button onClick={() => setOpen(false)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
