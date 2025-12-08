import * as React from "react";
import { format, parse, isValid } from "date-fns";
import { Calendar as CalendarIcon, X } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { Input } from "./input";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { useFinancialYearDates } from "../../hooks/useFinancialYearDates";

export interface DatePickerProps {
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?: string;
  // Financial year restriction - defaults to true
  restrictToFinancialYear?: boolean;
  // Override financial year restrictions with custom min/max
  minDate?: Date;
  maxDate?: Date;
  // Allow keyboard input - defaults to true
  allowKeyboardInput?: boolean;
}

export const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(({
  date,
  onDateChange,
  value,
  onChange,
  placeholder = "DD/MM/YYYY",
  disabled = false,
  className,
  error,
  restrictToFinancialYear = true,
  minDate,
  maxDate,
  allowKeyboardInput = true,
}, ref) => {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [inputError, setInputError] = React.useState<string | undefined>(undefined);
  const financialYear = useFinancialYearDates();
  
  // Support both prop naming conventions
  const selectedDate = date || value;
  const handleChange = onDateChange || onChange || (() => {});

  // Update input value when selected date changes
  React.useEffect(() => {
    if (selectedDate) {
      setInputValue(format(selectedDate, "dd/MM/yyyy"));
      setInputError(undefined);
    } else {
      setInputValue("");
    }
  }, [selectedDate]);

  // Determine the actual min/max dates
  const effectiveMinDate = minDate || (restrictToFinancialYear ? financialYear.fromDate : undefined);
  const effectiveMaxDate = maxDate || (restrictToFinancialYear ? financialYear.toDate : undefined);

  // Disable dates outside the financial year
  const disabledDates = React.useCallback((date: Date) => {
    if (effectiveMinDate && date < effectiveMinDate) return true;
    if (effectiveMaxDate && date > effectiveMaxDate) return true;
    return false;
  }, [effectiveMinDate, effectiveMaxDate]);

  const onSelect = (newDate: Date | undefined) => {
    handleChange(newDate);
    setOpen(false); // Close the popover after selection
  };

  // Parse date from various formats
  const parseInputDate = (input: string): Date | null => {
    if (!input) return null;
    
    // Remove extra spaces
    const cleanInput = input.trim();
    
    // Try various date formats
    const formats = [
      "dd/MM/yyyy",  // 15/01/2024
      "dd-MM-yyyy",  // 15-01-2024
      "dd.MM.yyyy",  // 15.01.2024
      "ddMMyyyy",    // 15012024
      "dd/MM/yy",    // 15/01/24
      "dd-MM-yy",    // 15-01-24
    ];
    
    for (const formatStr of formats) {
      try {
        const parsedDate = parse(cleanInput, formatStr, new Date());
        if (isValid(parsedDate)) {
          return parsedDate;
        }
      } catch (e) {
        // Continue to next format
      }
    }
    
    return null;
  };

  // Validate and update date from keyboard input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (!value) {
      handleChange(undefined);
      setInputError(undefined);
      return;
    }
    
    // Try to parse the date
    const parsedDate = parseInputDate(value);
    
    if (!parsedDate) {
      setInputError("Invalid date format. Use DD/MM/YYYY");
      return;
    }
    
    // Check if date is within financial year restrictions
    if (disabledDates(parsedDate)) {
      const fyMsg = restrictToFinancialYear 
        ? `Date must be within FY ${financialYear.financialYear}`
        : "Date is outside allowed range";
      setInputError(fyMsg);
      return;
    }
    
    // Valid date
    setInputError(undefined);
    handleChange(parsedDate);
  };

  // Handle blur - format the date nicely
  const handleInputBlur = () => {
    if (selectedDate) {
      setInputValue(format(selectedDate, "dd/MM/yyyy"));
      setInputError(undefined);
    }
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Ctrl+T or Ctrl+D for today
    if ((e.ctrlKey || e.metaKey) && (e.key === 't' || e.key === 'T' || e.key === 'd' || e.key === 'D')) {
      e.preventDefault();
      const today = new Date();
      if (!disabledDates(today)) {
        handleChange(today);
        setInputError(undefined);
      } else {
        setInputError("Today is outside allowed date range");
      }
      return;
    }
    
    // Escape to clear
    if (e.key === 'Escape') {
      handleChange(undefined);
      setInputValue("");
      setInputError(undefined);
      return;
    }
    
    // Enter key - validate and let useEnterAsTab handle navigation
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent form submission
      
      // Store reference to current target before async operations
      const currentTarget = e.currentTarget;
      
      // If there's an input value, try to parse and validate it
      if (inputValue) {
        const parsedDate = parseInputDate(inputValue);
        
        if (!parsedDate) {
          setInputError("Invalid date format. Use DD/MM/YYYY");
          return; // Don't move to next field if invalid
        }
        
        if (disabledDates(parsedDate)) {
          const fyMsg = restrictToFinancialYear 
            ? `Date must be within FY ${financialYear.financialYear}`
            : "Date is outside allowed range";
          setInputError(fyMsg);
          return; // Don't move to next field if invalid
        }
        
        // Valid date - format it and let focus move
        setInputError(undefined);
        handleChange(parsedDate);
      }
      
      // Trigger blur to format the date
      if (currentTarget) {
        currentTarget.blur();
      }
      
      // Small delay to allow blur to complete, then manually trigger focus to next element
      setTimeout(() => {
        if (!currentTarget) return;
        
        // Find next focusable element
        const form = currentTarget.closest('form') || document.body;
        const focusableElements = form.querySelectorAll<HTMLElement>(
          'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), ' +
          'select:not([disabled]):not([tabindex="-1"]), ' +
          'textarea:not([disabled]):not([tabindex="-1"]), ' +
          'button:not([disabled]):not([tabindex="-1"]):not([type="submit"])'
        );
        
        const focusableArray = Array.from(focusableElements);
        const currentIndex = focusableArray.indexOf(currentTarget);
        
        if (currentIndex !== -1 && currentIndex + 1 < focusableArray.length) {
          const nextElement = focusableArray[currentIndex + 1];
          nextElement.focus();
          
          // If it's an input, select all text
          if (nextElement instanceof HTMLInputElement && 
              nextElement.type !== 'checkbox' && 
              nextElement.type !== 'radio') {
            nextElement.select();
          }
        }
      }, 50);
    }
  };

  const handleClear = () => {
    handleChange(undefined);
    setInputValue("");
    setInputError(undefined);
  };

  return (
    <div className="space-y-1">
      <div className="flex gap-2">
        {allowKeyboardInput ? (
          <>
            {/* Text Input for keyboard entry */}
            <div className="relative flex-1">
              <Input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={disabled}
                className={cn(
                  "pr-8",
                  (error || inputError) && "border-red-500",
                  className
                )}
                ref={ref}
              />
              {selectedDate && !disabled && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-2 hover:bg-transparent"
                  onClick={handleClear}
                >
                  <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </Button>
              )}
            </div>
            
            {/* Calendar Button */}
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  disabled={disabled}
                  className="px-3"
                >
                  <CalendarIcon className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={onSelect}
                  disabled={disabledDates}
                  initialFocus
                  fromDate={effectiveMinDate}
                  toDate={effectiveMaxDate}
                />
                {restrictToFinancialYear && (
                  <div className="px-3 py-2 text-xs text-muted-foreground border-t">
                    Financial Year: {financialYear.financialYear}
                  </div>
                )}
              </PopoverContent>
            </Popover>
          </>
        ) : (
          // Original button-only mode (no keyboard input)
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                disabled={disabled}
                className={cn(
                  "w-full justify-start text-left",
                  !selectedDate && "text-muted-foreground",
                  error && "border-red-500",
                  className
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, "dd MMM yyyy") : <span>{placeholder}</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={onSelect}
                disabled={disabledDates}
                initialFocus
                fromDate={effectiveMinDate}
                toDate={effectiveMaxDate}
              />
              {restrictToFinancialYear && (
                <div className="px-3 py-2 text-xs text-muted-foreground border-t">
                  Financial Year: {financialYear.financialYear}
                </div>
              )}
            </PopoverContent>
          </Popover>
        )}
      </div>
      
      {/* Error messages */}
      {(error || inputError) && (
        <p className="text-xs text-red-500">{error || inputError}</p>
      )}
      
      {/* Hint text */}
      {allowKeyboardInput && !error && !inputError && (
        <p className="text-xs text-muted-foreground">
          Type date or click calendar • Shortcuts: Ctrl+T (Today), Esc (Clear)
        </p>
      )}
    </div>
  );
});

DatePicker.displayName = "DatePicker";