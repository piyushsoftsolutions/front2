import { Keyboard, Printer } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useKeyboardShortcuts, formatShortcut } from '../features/keyboard-shortcuts';

export function KeyboardShortcutsQuickReference() {
  const { shortcuts } = useKeyboardShortcuts();

  const handlePrint = () => {
    window.print();
  };

  const shortcutCategories = [
    {
      name: 'Navigation',
      shortcuts: ['escape'],
    },
    {
      name: 'CRUD Operations',
      shortcuts: ['add', 'modify', 'delete', 'duplicate'],
    },
    {
      name: 'Actions',
      shortcuts: ['save', 'search', 'print', 'export', 'refresh'],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div>
          <h2 className="text-2xl font-semibold flex items-center">
            <Keyboard className="h-6 w-6 mr-2 text-primary" />
            Keyboard Shortcuts Quick Reference
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Print this page for a handy reference guide
          </p>
        </div>
        <Button onClick={handlePrint} variant="outline">
          <Printer className="h-4 w-4 mr-2" />
          Print Reference Card
        </Button>
      </div>

      {/* Print Header */}
      <div className="hidden print:block mb-6">
        <h1 className="text-3xl font-bold text-center">Accounting ERP</h1>
        <h2 className="text-xl text-center mt-2">Keyboard Shortcuts Reference</h2>
      </div>

      {/* Shortcuts by Category */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:grid-cols-3">
        {shortcutCategories.map((category) => (
          <Card key={category.name} className="p-4 print:break-inside-avoid">
            <h3 className="font-semibold mb-3 text-lg">{category.name}</h3>
            <div className="space-y-2">
              {category.shortcuts.map((shortcutId) => {
                const shortcut = shortcuts[shortcutId as keyof typeof shortcuts];
                if (!shortcut) return null;
                
                return (
                  <div
                    key={shortcutId}
                    className="flex items-center justify-between py-1.5 border-b border-border/30 last:border-0"
                  >
                    <span className="text-sm">{shortcut.label}</span>
                    <Badge variant="secondary" className="font-mono text-xs print:border print:border-black">
                      {formatShortcut(shortcut)}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      {/* All Shortcuts Table */}
      <Card className="p-6 print:break-before-page">
        <h3 className="font-semibold mb-4 text-lg">Complete Shortcuts List</h3>
        <div className="space-y-2">
          {Object.entries(shortcuts).map(([id, shortcut]) => (
            <div
              key={id}
              className="grid grid-cols-3 gap-4 py-2 border-b border-border/30 last:border-0 print:text-sm"
            >
              <div className="font-medium">{shortcut.label}</div>
              <div className="text-sm text-muted-foreground print:text-black">
                {shortcut.description}
              </div>
              <div className="text-right">
                <Badge variant="secondary" className="font-mono print:border print:border-black">
                  {formatShortcut(shortcut)}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Usage Tips */}
      <Card className="p-6 bg-muted/30 print:break-inside-avoid">
        <h3 className="font-semibold mb-3">Usage Tips</h3>
        <div className="space-y-2 text-sm text-muted-foreground print:text-black">
          <p>• Shortcuts work in most screens except when typing in text fields</p>
          <p>• <strong>Escape</strong> always works to go back, even in input fields</p>
          <p>• Press <strong>Enter</strong> to move to the next field when filling forms</p>
          <p>• Some shortcuts require selecting an item first (Edit, Delete, Print)</p>
          <p>• Customize shortcuts in Settings → Shortcuts</p>
          <p>• Click the "Shortcuts" button in any module to see available shortcuts</p>
        </div>
      </Card>

      {/* Print Footer */}
      <div className="hidden print:block mt-8 pt-4 border-t text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Accounting ERP - Keyboard Shortcuts Reference</p>
        <p className="mt-1">Generated on {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
