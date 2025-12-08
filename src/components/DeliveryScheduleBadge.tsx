import { Calendar, CalendarCheck, CalendarClock, AlertTriangle } from 'lucide-react';
import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import type { EnhancedLineItem } from './EnhancedLineItems';
import { 
  hasDeliverySchedules, 
  getTotalScheduleCount, 
  getScheduleStats,
  hasOverdueDeliveries,
  getNextDeliveryDate 
} from '../utils/deliveryScheduleHelpers';

interface DeliveryScheduleBadgeProps {
  items: EnhancedLineItem[];
  variant?: 'default' | 'compact' | 'icon-only';
}

export function DeliveryScheduleBadge({ items, variant = 'default' }: DeliveryScheduleBadgeProps) {
  if (!hasDeliverySchedules(items)) {
    return null;
  }

  const stats = getScheduleStats(items);
  const count = getTotalScheduleCount(items);
  const isOverdue = hasOverdueDeliveries(items);
  const nextDelivery = getNextDeliveryDate(items);

  const tooltipContent = (
    <div className="space-y-1 text-xs">
      <div className="font-medium">Delivery Schedules</div>
      <div className="text-muted-foreground">
        <div>Total: {stats.total}</div>
        {stats.pending > 0 && <div className="text-blue-400">Pending: {stats.pending}</div>}
        {stats.partial > 0 && <div className="text-yellow-400">Partial: {stats.partial}</div>}
        {stats.delivered > 0 && <div className="text-green-400">Delivered: {stats.delivered}</div>}
        {nextDelivery && (
          <div className="mt-1 pt-1 border-t border-gray-600">
            Next: {nextDelivery.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
          </div>
        )}
      </div>
    </div>
  );

  if (variant === 'icon-only') {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="inline-flex">
              {isOverdue ? (
                <AlertTriangle className="h-4 w-4 text-red-500" />
              ) : stats.delivered === stats.total ? (
                <CalendarCheck className="h-4 w-4 text-green-500" />
              ) : (
                <CalendarClock className="h-4 w-4 text-blue-500" />
              )}
            </div>
          </TooltipTrigger>
          <TooltipContent side="top">
            {tooltipContent}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  if (variant === 'compact') {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge 
              variant="outline" 
              className={`text-xs ${
                isOverdue ? 'border-red-300 bg-red-50 text-red-700' :
                stats.delivered === stats.total ? 'border-green-300 bg-green-50 text-green-700' :
                'border-blue-300 bg-blue-50 text-blue-700'
              }`}
            >
              <Calendar className="h-3 w-3 mr-1" />
              {count}
            </Badge>
          </TooltipTrigger>
          <TooltipContent side="top">
            {tooltipContent}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge 
            variant="outline" 
            className={`${
              isOverdue ? 'border-red-300 bg-red-50 text-red-700' :
              stats.delivered === stats.total ? 'border-green-300 bg-green-50 text-green-700' :
              'border-blue-300 bg-blue-50 text-blue-700'
            }`}
          >
            <Calendar className="h-3 w-3 mr-1" />
            {count} Schedule{count > 1 ? 's' : ''}
            {isOverdue && <AlertTriangle className="h-3 w-3 ml-1" />}
          </Badge>
        </TooltipTrigger>
        <TooltipContent side="top">
          {tooltipContent}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
