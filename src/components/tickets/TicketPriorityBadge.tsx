import React from 'react';
import { ArrowUp, ArrowDown, Minus, AlertTriangle } from 'lucide-react';
import { TicketPriority } from '../../types/ticket';

interface TicketPriorityBadgeProps {
  priority: TicketPriority;
  showLabel?: boolean;
}

const priorityConfig: Record<TicketPriority, { 
  label: string; 
  labelHi: string; 
  labelTa: string; 
  className: string;
  icon: React.ElementType;
}> = {
  low: {
    label: 'Low',
    labelHi: 'कम',
    labelTa: 'குறைவு',
    className: 'bg-gray-100 text-gray-600 border-gray-300',
    icon: ArrowDown,
  },
  medium: {
    label: 'Medium',
    labelHi: 'मध्यम',
    labelTa: 'நடுத்தர',
    className: 'bg-blue-100 text-blue-700 border-blue-300',
    icon: Minus,
  },
  high: {
    label: 'High',
    labelHi: 'उच्च',
    labelTa: 'அதிக',
    className: 'bg-orange-100 text-orange-700 border-orange-300',
    icon: ArrowUp,
  },
  critical: {
    label: 'Critical',
    labelHi: 'गंभीर',
    labelTa: 'முக்கியமான',
    className: 'bg-red-100 text-red-700 border-red-300',
    icon: AlertTriangle,
  },
};

export function TicketPriorityBadge({ priority, showLabel = true }: TicketPriorityBadgeProps) {
  const config = priorityConfig[priority];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border ${config.className}`}
    >
      <Icon className="w-3 h-3 mr-1" />
      {showLabel && <span className="text-xs">{config.label}</span>}
    </span>
  );
}
