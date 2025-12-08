import { useState } from 'react';
import { Keyboard, RotateCcw, Save, AlertCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import {
  useKeyboardShortcuts,
  formatShortcut,
} from '../features/keyboard-shortcuts';
import type { KeyboardShortcut } from '../features/keyboard-shortcuts';
import { toast } from 'sonner@2.0.3';

export function KeyboardShortcutSettings() {
  const { shortcuts, updateShortcut, resetShortcuts, enabled, setEnabled } =
    useKeyboardShortcuts();
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [capturedKey, setCapturedKey] = useState<Partial<KeyboardShortcut> | null>(null);

  const handleKeyCapture = (event: React.KeyboardEvent, shortcutId: string) => {
    event.preventDefault();
    
    // Ignore modifier keys alone
    if (['Control', 'Alt', 'Shift', 'Meta'].includes(event.key)) {
      return;
    }

    const newShortcut: Partial<KeyboardShortcut> = {
      key: event.key,
      ctrlKey: event.ctrlKey || event.metaKey,
      altKey: event.altKey,
      shiftKey: event.shiftKey,
    };

    setCapturedKey(newShortcut);
  };

  const saveShortcut = (shortcutId: string) => {
    if (capturedKey) {
      updateShortcut(shortcutId, capturedKey);
      toast.success('Keyboard shortcut updated');
      setEditingKey(null);
      setCapturedKey(null);
    }
  };

  const cancelEdit = () => {
    setEditingKey(null);
    setCapturedKey(null);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all keyboard shortcuts to default?')) {
      resetShortcuts();
      toast.success('Keyboard shortcuts reset to default');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center">
            <Keyboard className="h-6 w-6 mr-2 text-primary" />
            Keyboard Shortcuts
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Customize keyboard shortcuts for faster navigation and actions
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleReset}
          className="flex items-center"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset to Default
        </Button>
      </div>

      {/* Enable/Disable Shortcuts */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label htmlFor="shortcuts-enabled" className="text-base font-medium">
              Enable Keyboard Shortcuts
            </Label>
            <p className="text-sm text-muted-foreground">
              Turn keyboard shortcuts on or off globally
            </p>
          </div>
          <Switch
            id="shortcuts-enabled"
            checked={enabled}
            onCheckedChange={setEnabled}
          />
        </div>
      </Card>

      {/* Info Alert */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Click on a shortcut key to edit it. Press the desired key combination, then click Save.
          Most shortcuts won't work while typing in input fields (except Escape).
        </AlertDescription>
      </Alert>

      {/* Shortcuts List */}
      <div className="grid gap-3">
        {Object.entries(shortcuts).map(([id, shortcut]) => (
          <Card key={id} className="p-4">
            <div className="flex items-start justify-between gap-4">
              {/* Shortcut Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Label className="text-base font-medium">{shortcut.label}</Label>
                  {editingKey === id && (
                    <Badge variant="default" className="text-xs">
                      Editing
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {shortcut.description}
                </p>
              </div>

              {/* Key Display/Editor */}
              <div className="flex items-center gap-2">
                {editingKey === id ? (
                  <>
                    <Input
                      className="w-40 font-mono text-center"
                      placeholder="Press a key..."
                      value={
                        capturedKey
                          ? formatShortcut({ ...shortcut, ...capturedKey })
                          : ''
                      }
                      onKeyDown={(e) => handleKeyCapture(e, id)}
                      autoFocus
                      readOnly
                    />
                    <Button
                      size="sm"
                      onClick={() => saveShortcut(id)}
                      disabled={!capturedKey}
                    >
                      <Save className="h-3.5 w-3.5 mr-1" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Badge
                      variant="secondary"
                      className="font-mono text-sm px-3 py-1.5 cursor-pointer hover:bg-secondary/80"
                      onClick={() => setEditingKey(id)}
                    >
                      {formatShortcut(shortcut)}
                    </Badge>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setEditingKey(id)}
                    >
                      Edit
                    </Button>
                  </>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Usage Guide */}
      <Card className="p-4 bg-muted/30">
        <h3 className="font-semibold mb-2">Quick Guide</h3>
        <div className="space-y-1 text-sm text-muted-foreground">
          <p>• <strong>F2</strong> - Quickly create a new entry in any module</p>
          <p>• <strong>F3</strong> - Edit the selected item (requires selection)</p>
          <p>• <strong>F4</strong> - Delete the selected item (requires confirmation)</p>
          <p>• <strong>Escape</strong> - Go back to the previous screen</p>
          <p>• <strong>F9</strong> - Save current form/entry</p>
          <p>• <strong>Enter</strong> - Navigate to the next input field in forms</p>
          <p>• <strong>Ctrl+P</strong> - Print current document</p>
          <p>• <strong>Ctrl+E</strong> - Export data</p>
        </div>
      </Card>
    </div>
  );
}
