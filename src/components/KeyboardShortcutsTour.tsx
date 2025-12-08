import { useState, useEffect } from 'react';
import { X, ArrowRight, Keyboard, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { useKeyboardShortcuts, formatShortcut } from '../features/keyboard-shortcuts';

const TOUR_STORAGE_KEY = 'keyboard_shortcuts_tour_completed';

interface TourStep {
  title: string;
  description: string;
  shortcutIds: string[];
  tip?: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    title: 'Welcome to Keyboard Shortcuts!',
    description: 'Learn how to navigate faster using keyboard shortcuts. This tour will show you the essential shortcuts to boost your productivity.',
    shortcutIds: [],
    tip: 'You can always access this tour from Settings → Shortcuts',
  },
  {
    title: 'Create New Entries',
    description: 'Press F2 in any module to quickly create a new entry (invoice, customer, product, etc.)',
    shortcutIds: ['add'],
    tip: 'Works in all list/table screens',
  },
  {
    title: 'Edit & Delete',
    description: 'Select an item, then press F3 to edit or F4 to delete. You\'ll be asked to confirm before deleting.',
    shortcutIds: ['modify', 'delete'],
    tip: 'You must select an item first by clicking on a row',
  },
  {
    title: 'Navigate Back',
    description: 'Press Escape anytime to go back to the previous screen. This works even when you\'re typing in a form!',
    shortcutIds: ['escape'],
    tip: 'The only shortcut that works everywhere, even in text fields',
  },
  {
    title: 'Save Your Work',
    description: 'When editing or creating entries, press F9 to save instead of clicking the Save button.',
    shortcutIds: ['save'],
    tip: 'Combine with Enter key navigation for super-fast data entry',
  },
  {
    title: 'Navigate Forms with Enter',
    description: 'When filling out forms, press Enter to move to the next field. No need to use Tab or mouse!',
    shortcutIds: [],
    tip: 'Enter creates new lines in text areas, but moves to next field in regular inputs',
  },
  {
    title: 'Quick Search',
    description: 'Press F6 to focus the search field without using your mouse.',
    shortcutIds: ['search'],
    tip: 'Start typing immediately to filter your data',
  },
  {
    title: 'Advanced Actions',
    description: 'Use Ctrl+P to print, Ctrl+E to export, F5 to refresh, and F8 to duplicate selected items.',
    shortcutIds: ['print', 'export', 'refresh', 'duplicate'],
    tip: 'These shortcuts may require an item to be selected first',
  },
  {
    title: 'Customize Your Shortcuts',
    description: 'Don\'t like the default shortcuts? Go to Settings → Shortcuts to customize any shortcut to your preference!',
    shortcutIds: [],
    tip: 'Your custom shortcuts are saved and will work across all sessions',
  },
  {
    title: 'You\'re All Set!',
    description: 'Start using keyboard shortcuts to speed up your workflow. Click the "Shortcuts" button in any module to see available shortcuts.',
    shortcutIds: [],
    tip: 'Practice makes perfect - try using shortcuts instead of mouse clicks!',
  },
];

interface KeyboardShortcutsTourProps {
  onComplete?: () => void;
  onSkip?: () => void;
}

export function KeyboardShortcutsTour({ onComplete, onSkip }: KeyboardShortcutsTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const { shortcuts } = useKeyboardShortcuts();
  const step = TOUR_STEPS[currentStep];
  const progress = ((currentStep + 1) / TOUR_STEPS.length) * 100;

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    onComplete?.();
  };

  const handleSkip = () => {
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    onSkip?.();
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Keyboard className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Keyboard Shortcuts Tour</h2>
              <p className="text-sm text-muted-foreground">
                Step {currentStep + 1} of {TOUR_STEPS.length}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleSkip}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <Progress value={progress} className="h-2" />
        </div>

        {/* Content */}
        <div className="space-y-4 mb-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
            <p className="text-muted-foreground">{step.description}</p>
          </div>

          {/* Shortcuts Display */}
          {step.shortcutIds.length > 0 && (
            <div className="bg-muted/50 rounded-lg p-4 space-y-3">
              <p className="text-sm font-medium">Shortcuts to learn:</p>
              <div className="grid gap-2">
                {step.shortcutIds.map((shortcutId) => {
                  const shortcut = shortcuts[shortcutId as keyof typeof shortcuts];
                  if (!shortcut) return null;

                  return (
                    <div
                      key={shortcutId}
                      className="flex items-center justify-between bg-background rounded-md p-3 border"
                    >
                      <div>
                        <p className="font-medium">{shortcut.label}</p>
                        <p className="text-sm text-muted-foreground">
                          {shortcut.description}
                        </p>
                      </div>
                      <Badge variant="secondary" className="font-mono text-lg px-4 py-1">
                        {formatShortcut(shortcut)}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tip */}
          {step.tip && (
            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg p-4">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                <strong>💡 Tip:</strong> {step.tip}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={handleSkip}>
              Skip Tour
            </Button>
            <Button onClick={handleNext}>
              {currentStep === TOUR_STEPS.length - 1 ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Finish
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Hook to check if tour should be shown
export function useKeyboardShortcutsTour() {
  const [shouldShowTour, setShouldShowTour] = useState(false);

  useEffect(() => {
    const completed = localStorage.getItem(TOUR_STORAGE_KEY);
    if (!completed) {
      // Show tour after a short delay
      const timer = setTimeout(() => setShouldShowTour(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const resetTour = () => {
    localStorage.removeItem(TOUR_STORAGE_KEY);
    setShouldShowTour(true);
  };

  return {
    shouldShowTour,
    setShouldShowTour,
    resetTour,
  };
}
