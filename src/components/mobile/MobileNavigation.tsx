import React from 'react';
import { Home, ShoppingCart, DollarSign, FileText, BarChart3, Settings } from 'lucide-react';
import { MobileView } from '../../MobileApp';

interface MobileNavigationProps {
  currentView: MobileView;
  onNavigate: (view: MobileView) => void;
}

export function MobileNavigation({ currentView, onNavigate }: MobileNavigationProps) {
  const navItems = [
    { id: 'dashboard' as MobileView, icon: Home, label: 'Home' },
    { id: 'sales' as MobileView, icon: ShoppingCart, label: 'Sales' },
    { id: 'purchases' as MobileView, icon: DollarSign, label: 'Purchase' },
    { id: 'vouchers' as MobileView, icon: FileText, label: 'Vouchers' },
    { id: 'reports' as MobileView, icon: BarChart3, label: 'Reports' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-orange-200 shadow-lg z-50">
      <div className="grid grid-cols-5 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 transition-all ${
                isActive
                  ? 'text-orange-600'
                  : 'text-gray-500'
              }`}
            >
              <div className={`relative ${isActive ? 'transform scale-110' : ''}`}>
                <Icon className={`h-6 w-6 ${isActive ? 'stroke-[2.5]' : ''}`} />
                {isActive && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full" />
                )}
              </div>
              <span className={`text-xs ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
