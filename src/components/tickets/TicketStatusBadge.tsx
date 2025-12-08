import React from 'react';
import { TicketStatus } from '../../types/ticket';

interface TicketStatusBadgeProps {
  status: TicketStatus;
  showLabel?: boolean;
}

const statusConfig: Record<TicketStatus, { label: string; labelHi: string; labelTa: string; className: string }> = {
  open: {
    label: 'Open',
    labelHi: 'खुला',
    labelTa: 'திறந்த',
    className: 'bg-blue-100 text-blue-800 border-blue-300',
  },
  'in-progress': {
    label: 'In Progress',
    labelHi: 'प्रगति में',
    labelTa: 'முன்னேற்றத்தில்',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  },
  resolved: {
    label: 'Resolved',
    labelHi: 'हल हो गया',
    labelTa: 'தீர்க்கப்பட்டது',
    className: 'bg-green-100 text-green-800 border-green-300',
  },
  closed: {
    label: 'Closed',
    labelHi: 'बंद',
    labelTa: 'மூடப்பட்டது',
    className: 'bg-gray-100 text-gray-800 border-gray-300',
  },
  'on-hold': {
    label: 'On Hold',
    labelHi: 'रोक पर',
    labelTa: 'நிறுத்தி வைக்கப்பட்டது',
    className: 'bg-orange-100 text-orange-800 border-orange-300',
  },
};

export function TicketStatusBadge({ status, showLabel = true }: TicketStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border ${config.className}`}
    >
      <span className="w-2 h-2 rounded-full bg-current mr-1.5"></span>
      {showLabel && <span className="text-xs">{config.label}</span>}
    </span>
  );
}
