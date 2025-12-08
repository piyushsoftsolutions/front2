import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

interface AuditStatusBadgeProps {
  status: 'success' | 'failed' | 'warning';
  showLabel?: boolean;
}

const statusConfig = {
  success: {
    label: 'Success',
    labelHi: 'सफल',
    labelTa: 'வெற்றி',
    className: 'bg-green-100 text-green-800 border-green-300',
    icon: CheckCircle2,
  },
  failed: {
    label: 'Failed',
    labelHi: 'विफल',
    labelTa: 'தோல்வி',
    className: 'bg-red-100 text-red-800 border-red-300',
    icon: XCircle,
  },
  warning: {
    label: 'Warning',
    labelHi: 'चेतावनी',
    labelTa: 'எச்சரிக்கை',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    icon: AlertTriangle,
  },
};

export function AuditStatusBadge({ status, showLabel = true }: AuditStatusBadgeProps) {
  const config = statusConfig[status];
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
