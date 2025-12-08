import React from 'react';
import { Bug, Sparkles, HelpCircle, Zap, FileText } from 'lucide-react';
import { TicketCategory } from '../../types/ticket';

interface TicketCategoryBadgeProps {
  category: TicketCategory;
  showLabel?: boolean;
}

const categoryConfig: Record<TicketCategory, { 
  label: string; 
  labelHi: string; 
  labelTa: string; 
  className: string;
  icon: React.ElementType;
}> = {
  bug: {
    label: 'Bug',
    labelHi: 'बग',
    labelTa: 'பிழை',
    className: 'bg-red-50 text-red-700 border-red-200',
    icon: Bug,
  },
  feature: {
    label: 'Feature',
    labelHi: 'सुविधा',
    labelTa: 'அம்சம்',
    className: 'bg-purple-50 text-purple-700 border-purple-200',
    icon: Sparkles,
  },
  support: {
    label: 'Support',
    labelHi: 'समर्थन',
    labelTa: 'ஆதரவு',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: HelpCircle,
  },
  enhancement: {
    label: 'Enhancement',
    labelHi: 'संवर्धन',
    labelTa: 'மேம்பாடு',
    className: 'bg-green-50 text-green-700 border-green-200',
    icon: Zap,
  },
  documentation: {
    label: 'Documentation',
    labelHi: 'प्रलेखन',
    labelTa: 'ஆவணம்',
    className: 'bg-gray-50 text-gray-700 border-gray-200',
    icon: FileText,
  },
};

export function TicketCategoryBadge({ category, showLabel = true }: TicketCategoryBadgeProps) {
  const config = categoryConfig[category];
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
