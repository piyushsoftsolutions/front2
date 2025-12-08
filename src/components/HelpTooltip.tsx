/**
 * HelpTooltip - Reusable tooltip component for contextual help
 * Provides consistent styling and behavior across the application
 */

import { HelpCircle, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { cn } from './ui/utils';

interface HelpTooltipProps {
  content: string | React.ReactNode;
  icon?: 'help' | 'info';
  side?: 'top' | 'right' | 'bottom' | 'left';
  variant?: 'default' | 'warning' | 'success' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  triggerClassName?: string;
}

export function HelpTooltip({ 
  content, 
  icon = 'help',
  side = 'top',
  variant = 'default',
  size = 'sm',
  className,
  triggerClassName
}: HelpTooltipProps) {
  const Icon = icon === 'help' ? HelpCircle : Info;
  
  const sizeClasses = {
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  const variantClasses = {
    default: 'text-muted-foreground hover:text-foreground',
    warning: 'text-warm-amber hover:text-warm-amber/80',
    success: 'text-forest-green hover:text-forest-green/80',
    info: 'text-deep-blue hover:text-deep-blue/80'
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex items-center justify-center transition-colors',
            triggerClassName
          )}
          onClick={(e) => e.preventDefault()}
        >
          <Icon className={cn(
            sizeClasses[size],
            variantClasses[variant],
            'cursor-help'
          )} />
        </button>
      </TooltipTrigger>
      <TooltipContent 
        side={side} 
        className={cn(
          'max-w-xs text-xs',
          variant === 'warning' && 'bg-warm-amber text-white',
          variant === 'success' && 'bg-forest-green text-white',
          variant === 'info' && 'bg-deep-blue text-white',
          className
        )}
      >
        {content}
      </TooltipContent>
    </Tooltip>
  );
}

/**
 * FieldLabel - Label with optional tooltip
 */
interface FieldLabelProps {
  label: string;
  required?: boolean;
  helpText?: string | React.ReactNode;
  htmlFor?: string;
  className?: string;
}

export function FieldLabel({ 
  label, 
  required, 
  helpText, 
  htmlFor,
  className 
}: FieldLabelProps) {
  return (
    <label 
      htmlFor={htmlFor}
      className={cn(
        'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-1.5',
        className
      )}
    >
      {label}
      {required && <span className="text-destructive">*</span>}
      {helpText && (
        <HelpTooltip content={helpText} size="sm" />
      )}
    </label>
  );
}

/**
 * InlineHelp - Expandable help text below a field
 */
interface InlineHelpProps {
  children: React.ReactNode;
  className?: string;
}

export function InlineHelp({ children, className }: InlineHelpProps) {
  return (
    <p className={cn(
      'text-xs text-muted-foreground mt-1.5',
      className
    )}>
      {children}
    </p>
  );
}
