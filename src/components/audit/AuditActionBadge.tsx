import React from 'react';
import {
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  Printer,
  Download,
  CheckCircle,
  XCircle,
  Ban,
  LogIn,
  LogOut,
} from 'lucide-react';
import { AuditAction } from '../../types/audit';

interface AuditActionBadgeProps {
  action: AuditAction;
  showLabel?: boolean;
}

const actionConfig: Record<AuditAction, {
  label: string;
  labelHi: string;
  labelTa: string;
  className: string;
  icon: React.ElementType;
}> = {
  create: {
    label: 'Create',
    labelHi: 'बनाया',
    labelTa: 'உருவாக்கு',
    className: 'bg-green-100 text-green-700 border-green-300',
    icon: PlusCircle,
  },
  update: {
    label: 'Update',
    labelHi: 'अपडेट',
    labelTa: 'புதுப்பி',
    className: 'bg-blue-100 text-blue-700 border-blue-300',
    icon: Edit,
  },
  delete: {
    label: 'Delete',
    labelHi: 'हटाया',
    labelTa: 'நீக்கு',
    className: 'bg-red-100 text-red-700 border-red-300',
    icon: Trash2,
  },
  view: {
    label: 'View',
    labelHi: 'देखा',
    labelTa: 'பார்',
    className: 'bg-gray-100 text-gray-700 border-gray-300',
    icon: Eye,
  },
  print: {
    label: 'Print',
    labelHi: 'प्रिंट',
    labelTa: 'அச்சு',
    className: 'bg-purple-100 text-purple-700 border-purple-300',
    icon: Printer,
  },
  export: {
    label: 'Export',
    labelHi: 'निर्यात',
    labelTa: 'ஏற்றுமதி',
    className: 'bg-indigo-100 text-indigo-700 border-indigo-300',
    icon: Download,
  },
  approve: {
    label: 'Approve',
    labelHi: 'स्वीकृत',
    labelTa: 'அங்கீகரி',
    className: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    icon: CheckCircle,
  },
  reject: {
    label: 'Reject',
    labelHi: 'अस्वीकार',
    labelTa: 'நிராகரி',
    className: 'bg-rose-100 text-rose-700 border-rose-300',
    icon: XCircle,
  },
  cancel: {
    label: 'Cancel',
    labelHi: 'रद्द',
    labelTa: 'ரத்து',
    className: 'bg-orange-100 text-orange-700 border-orange-300',
    icon: Ban,
  },
  login: {
    label: 'Login',
    labelHi: 'लॉगिन',
    labelTa: 'உள்நுழை',
    className: 'bg-teal-100 text-teal-700 border-teal-300',
    icon: LogIn,
  },
  logout: {
    label: 'Logout',
    labelHi: 'लॉगआउट',
    labelTa: 'வெளியேறு',
    className: 'bg-slate-100 text-slate-700 border-slate-300',
    icon: LogOut,
  },
};

export function AuditActionBadge({ action, showLabel = true }: AuditActionBadgeProps) {
  const config = actionConfig[action];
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
