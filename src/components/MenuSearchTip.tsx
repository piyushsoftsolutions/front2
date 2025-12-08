import { useState, useEffect } from 'react';
import { X, Search, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function MenuSearchTip() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if user has seen the tip before
    const hasSeenTip = localStorage.getItem('menu-search-tip-seen');
    
    if (!hasSeenTip) {
      // Show tip after 2 seconds
      const timer = setTimeout(() => {
        setShow(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setShow(false);
    localStorage.setItem('menu-search-tip-seen', 'true');
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-500">
      <Card className="p-4 shadow-lg border-2 border-primary/20 max-w-sm bg-gradient-to-br from-white to-blue-50">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-sm">Quick Tip: Menu Search</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                className="h-6 w-6 p-0 -mr-2 -mt-1"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Navigate faster! Press <kbd className="px-1.5 py-0.5 bg-muted rounded border text-[10px] font-mono">Ctrl+K</kbd> to search and jump to any module instantly.
            </p>
            <div className="flex gap-2">
              <Button size="sm" onClick={handleClose} className="h-7 text-xs">
                Got it!
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  handleClose();
                  // Trigger the search dialog
                  const event = new KeyboardEvent('keydown', {
                    key: 'k',
                    ctrlKey: true,
                    bubbles: true,
                  });
                  document.dispatchEvent(event);
                }}
                className="h-7 text-xs"
              >
                <Search className="h-3 w-3 mr-1" />
                Try it now
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
