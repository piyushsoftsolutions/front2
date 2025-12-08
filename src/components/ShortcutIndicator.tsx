import { useState } from 'react';
import { Keyboard, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useKeyboardShortcuts, formatShortcut } from '../features/keyboard-shortcuts';

interface ShortcutIndicatorProps {
  activeShortcuts?: string[]; // IDs of shortcuts to show
}

export function ShortcutIndicator({ activeShortcuts }: ShortcutIndicatorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { shortcuts, enabled } = useKeyboardShortcuts();

  if (!enabled) return null;

  const shortcutsToShow = activeShortcuts
    ? Object.entries(shortcuts).filter(([id]) => activeShortcuts.includes(id))
    : Object.entries(shortcuts);

  return (
    <>
      {/* Toggle Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 shadow-lg"
        title="Keyboard Shortcuts"
      >
        <Keyboard className="h-4 w-4 mr-2" />
        Shortcuts
      </Button>

      {/* Shortcuts Panel */}
      {isOpen && (
        <Card className="fixed bottom-16 right-4 z-50 p-4 shadow-xl w-80 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold flex items-center">
              <Keyboard className="h-4 w-4 mr-2 text-primary" />
              Keyboard Shortcuts
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2">
            {shortcutsToShow.map(([id, shortcut]) => (
              <div
                key={id}
                className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{shortcut.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {shortcut.description}
                  </p>
                </div>
                <Badge variant="secondary" className="ml-2 font-mono text-xs">
                  {formatShortcut(shortcut)}
                </Badge>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground mt-3 pt-3 border-t">
            Configure shortcuts in Settings
          </p>
        </Card>
      )}
    </>
  );
}

// Inline shortcut hint component
interface ShortcutHintProps {
  shortcutId?: string;
  keys?: string[]; // Direct keys to display
  className?: string;
}

export function ShortcutHint({ shortcutId, keys, className = '' }: ShortcutHintProps) {
  const { shortcuts, enabled } = useKeyboardShortcuts();
  
  if (!enabled) return null;

  // If keys are provided directly, show them
  if (keys && keys.length > 0) {
    return (
      <Badge variant="outline" className={`font-mono text-xs ml-2 ${className}`}>
        {keys.join('+')}
      </Badge>
    );
  }

  // Otherwise, look up the shortcut by ID
  const shortcut = shortcuts[shortcutId as keyof typeof shortcuts];
  if (!shortcut) return null;

  return (
    <Badge variant="outline" className={`font-mono text-xs ml-2 ${className}`}>
      {formatShortcut(shortcut)}
    </Badge>
  );
}