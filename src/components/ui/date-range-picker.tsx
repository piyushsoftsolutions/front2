import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";
import { cn } from "./utils";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { useFinancialYearDates } from "../../hooks/useFinancialYearDates";
import { getCurrentMonth, getLastMonth } from "../../utils/dateUtils";

export interface DateRangePickerProps {
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  // Financial year restriction - defaults to true
  restrictToFinancialYear?: boolean;
  // Override financial year restrictions with custom min/max
  minDate?: Date;
  maxDate?: Date;
}

const presets = [
  {
    label: "Today",
    getValue: () => ({
      from: new Date(),
      to: new Date(),
    }),
  },
  {
    label: "Yesterday",
    getValue: () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      return {
        from: yesterday,
        to: yesterday,
      };
    },
  },
  {
    label: "Last 7 days",
    getValue: () => {
      const from = new Date();
      from.setDate(from.getDate() - 6);
      return {
        from,
        to: new Date(),
      };
    },
  },
  {
    label: "Last 30 days",
    getValue: () => {
      const from = new Date();
      from.setDate(from.getDate() - 29);
      return {
        from,
        to: new Date(),
      };
    },
  },
  {
    label: "This Month",
    getValue: () => getCurrentMonth(),
  },
  {
    label: "Last Month",
    getValue: () => getLastMonth(),
  },
  {
    label: "This FY",
    getValue: () => null, // Will be calculated dynamically
  },
];

export function DateRangePicker({
  value,
  onChange,
  placeholder = "Pick a date range",
  disabled = false,
  restrictToFinancialYear = true,
  minDate,
  maxDate,
}: DateRangePickerProps) {
  const financialYear = useFinancialYearDates();

  // Determine the actual min/max dates
  const effectiveMinDate = minDate || (restrictToFinancialYear ? financialYear.fromDate : undefined);
  const effectiveMaxDate = maxDate || (restrictToFinancialYear ? financialYear.toDate : undefined);

  // Disable dates outside the financial year
  const disabledDates = React.useCallback((date: Date) => {
    if (effectiveMinDate && date < effectiveMinDate) return true;
    if (effectiveMaxDate && date > effectiveMaxDate) return true;
    return false;
  }, [effectiveMinDate, effectiveMaxDate]);

  // Get preset value, with special handling for "This FY"
  const getPresetValue = (preset: typeof presets[number]) => {
    if (preset.label === "This FY") {
      return {
        from: financialYear.fromDate,
        to: financialYear.toDate,
      };
    }
    return preset.getValue();
  };

  // Filter presets based on financial year restrictions
  const availablePresets = React.useMemo(() => {
    if (!restrictToFinancialYear) return presets;
    
    return presets.filter((preset) => {
      const range = getPresetValue(preset);
      if (!range) return false;
      
      // Check if preset range is within financial year
      const isFromValid = !effectiveMinDate || range.from >= effectiveMinDate;
      const isToValid = !effectiveMaxDate || range.to <= effectiveMaxDate;
      
      return isFromValid && isToValid;
    });
  }, [restrictToFinancialYear, effectiveMinDate, effectiveMaxDate, financialYear]);

  return (
    <div className="grid gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-start text-left",
              !value && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {value?.from ? (
              value.to ? (
                <>
                  {format(value.from, "LLL dd, y")} -{" "}
                  {format(value.to, "LLL dd, y")}
                </>
              ) : (
                format(value.from, "LLL dd, y")
              )
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <div className="flex">
            <div className="border-r p-2 space-y-1">
              <div className="text-sm font-medium mb-2 px-2">Presets</div>
              {availablePresets.map((preset) => (
                <Button
                  key={preset.label}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => onChange(getPresetValue(preset))}
                >
                  {preset.label}
                </Button>
              ))}
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-destructive"
                onClick={() => onChange(undefined)}
              >
                Reset
              </Button>
            </div>
            <div className="p-3">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={value?.from}
                selected={value}
                onSelect={onChange}
                numberOfMonths={1}
                disabled={disabledDates}
                fromDate={effectiveMinDate}
                toDate={effectiveMaxDate}
              />
              {restrictToFinancialYear && (
                <div className="mt-2 text-xs text-muted-foreground border-t pt-2">
                  Financial Year: {financialYear.financialYear}
                </div>
              )}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}