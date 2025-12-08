/**
 * TimePicker Component
 * A shadcn-style time picker for selecting hours and minutes
 * Integrates with React Hook Form
 */

import * as React from "react";
import { Input } from "./input";
import { Label } from "./label";
import { Button } from "./button";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Clock } from "lucide-react";
import { cn } from "./utils";

interface TimePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  disabled?: boolean;
  placeholder?: string;
  format?: "12" | "24";
  className?: string;
}

export function TimePicker({
  value,
  onChange,
  disabled = false,
  placeholder = "Select time",
  format = "12",
  className,
}: TimePickerProps) {
  const [hours, setHours] = React.useState<string>("");
  const [minutes, setMinutes] = React.useState<string>("");
  const [period, setPeriod] = React.useState<"AM" | "PM">("AM");
  const [isOpen, setIsOpen] = React.useState(false);

  // Initialize from value
  React.useEffect(() => {
    if (value) {
      const h = value.getHours();
      const m = value.getMinutes();
      
      if (format === "12") {
        const period = h >= 12 ? "PM" : "AM";
        const hours12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
        setHours(String(hours12).padStart(2, "0"));
        setPeriod(period);
      } else {
        setHours(String(h).padStart(2, "0"));
      }
      setMinutes(String(m).padStart(2, "0"));
    }
  }, [value, format]);

  const handleApply = () => {
    if (!hours || !minutes) return;

    let h = parseInt(hours);
    const m = parseInt(minutes);

    // Validate
    if (format === "12") {
      if (h < 1 || h > 12 || m < 0 || m > 59) return;
      // Convert to 24-hour format
      if (period === "PM" && h !== 12) h += 12;
      if (period === "AM" && h === 12) h = 0;
    } else {
      if (h < 0 || h > 23 || m < 0 || m > 59) return;
    }

    const newDate = value ? new Date(value) : new Date();
    newDate.setHours(h, m, 0, 0);
    onChange?.(newDate);
    setIsOpen(false);
  };

  const handleClear = () => {
    setHours("");
    setMinutes("");
    setPeriod("AM");
    onChange?.(new Date());
  };

  const formatDisplayTime = () => {
    if (!hours || !minutes) return placeholder;
    if (format === "12") {
      return `${hours}:${minutes} ${period}`;
    }
    return `${hours}:${minutes}`;
  };

  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "");
    if (val.length <= 2) {
      const num = parseInt(val);
      if (format === "12") {
        if (num >= 0 && num <= 12) setHours(val);
      } else {
        if (num >= 0 && num <= 23) setHours(val);
      }
    }
  };

  const handleMinutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "");
    if (val.length <= 2) {
      const num = parseInt(val);
      if (num >= 0 && num <= 59) setMinutes(val);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            "w-full justify-start text-left font-normal",
            !hours && !minutes && "text-muted-foreground",
            className
          )}
        >
          <Clock className="mr-2 h-4 w-4" />
          {formatDisplayTime()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-4" align="start">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex-1 space-y-1">
              <Label htmlFor="hours" className="text-xs">
                {format === "12" ? "Hours (1-12)" : "Hours (0-23)"}
              </Label>
              <Input
                id="hours"
                type="text"
                inputMode="numeric"
                placeholder={format === "12" ? "12" : "00"}
                value={hours}
                onChange={handleHoursChange}
                className="text-center"
                maxLength={2}
              />
            </div>
            <span className="pt-6">:</span>
            <div className="flex-1 space-y-1">
              <Label htmlFor="minutes" className="text-xs">
                Minutes (0-59)
              </Label>
              <Input
                id="minutes"
                type="text"
                inputMode="numeric"
                placeholder="00"
                value={minutes}
                onChange={handleMinutesChange}
                className="text-center"
                maxLength={2}
              />
            </div>
            {format === "12" && (
              <div className="flex-1 space-y-1">
                <Label className="text-xs">Period</Label>
                <div className="flex gap-1">
                  <Button
                    type="button"
                    size="sm"
                    variant={period === "AM" ? "default" : "outline"}
                    onClick={() => setPeriod("AM")}
                    className="flex-1"
                  >
                    AM
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={period === "PM" ? "default" : "outline"}
                    onClick={() => setPeriod("PM")}
                    className="flex-1"
                  >
                    PM
                  </Button>
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleClear}
              className="flex-1"
            >
              Clear
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleApply}
              className="flex-1"
              disabled={!hours || !minutes}
            >
              Apply
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/**
 * TimePickerInput - For use with React Hook Form
 */
interface TimePickerInputProps extends Omit<TimePickerProps, "value" | "onChange"> {
  value?: Date;
  onChange?: (date: Date) => void;
  name?: string;
}

export function TimePickerInput({ value, onChange, ...props }: TimePickerInputProps) {
  return <TimePicker value={value} onChange={onChange} {...props} />;
}
