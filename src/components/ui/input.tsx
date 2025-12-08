import * as React from "react";
import { cn } from "./utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        data-slot="input"
        ref={ref}
        className={cn(
          // Base styling
          "flex h-9 w-full min-w-0 rounded-md border bg-input-background px-3 py-1 text-base transition-colors outline-none",
          "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
          "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          // Border with hover + focus states
          "hover:border-gray-400 dark:hover:border-gray-500",
          "focus:border-gray-500 dark:focus:border-gray-400",
          // Validation states
          "aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus:border-destructive",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
