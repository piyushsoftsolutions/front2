import React from 'react';
import {
  Users, Package, Truck, Building2, FileText, CreditCard, Settings,
  UserCircle, LogOut, ChevronRight, ShoppingBag, Briefcase, ShoppingCart,
  BarChart3
} from 'lucide-react';
import { MobileView } from '../../MobileApp';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { SheetHeader, SheetTitle, SheetDescription } from '../ui/sheet';

interface MobileSidebarProps {
  onNavigate: (view: MobileView) => void;
}

export function MobileSidebar({ onNavigate }: MobileSidebarProps) {
  const menuSections = [
    {
      title: 'Transactions',
      items: [
        { icon: ShoppingBag, label: 'Sales & Invoices', view: 'sales' as MobileView },
        { icon: ShoppingCart, label: 'Purchases', view: 'purchases' as MobileView },
        { icon: FileText, label: 'Vouchers', view: 'vouchers' as MobileView },
        { icon: CreditCard, label: 'Petty Cash Book', view: 'pettycash' as MobileView },
      ],
    },
    {
      title: 'Masters',
      items: [
        { icon: Users, label: 'All Masters', view: 'masters' as MobileView },
      ],
    },
    {
      title: 'Reports',
      items: [
        { icon: BarChart3, label: 'Reports', view: 'reports' as MobileView },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Accessibility Header - Hidden visually but present for screen readers */}
      <SheetHeader className="sr-only">
        <SheetTitle>Navigation Menu</SheetTitle>
        <SheetDescription>Access all modules and settings</SheetDescription>
      </SheetHeader>

      {/* Profile Section */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 rounded-full bg-white/20 flex items-center justify-center">
            <UserCircle className="h-10 w-10" />
          </div>
          <div>
            <div className="font-semibold">Admin User</div>
            <div className="text-sm opacity-90">admin@acme.com</div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/20">
          <div className="text-sm opacity-90">Division: Main Branch</div>
        </div>
      </div>

      {/* Menu Items */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {menuSections.map((section, idx) => (
            <div key={idx}>
              <div className="text-xs text-gray-500 px-3 mb-2">{section.title}</div>
              <div className="space-y-1">
                {section.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={itemIdx}
                      onClick={() => onNavigate(item.view)}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-orange-100 transition-colors group"
                    >
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center group-hover:from-orange-200 group-hover:to-amber-200 transition-colors">
                        <Icon className="h-5 w-5 text-orange-600" />
                      </div>
                      <span className="flex-1 text-left text-gray-700">{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <Separator className="my-4" />

          {/* Quick Links */}
          <div>
            <div className="text-xs text-gray-500 px-3 mb-2">Account</div>
            <div className="space-y-1">
              <button
                onClick={() => onNavigate('profile')}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-orange-100 transition-colors group"
              >
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <Settings className="h-5 w-5 text-blue-600" />
                </div>
                <span className="flex-1 text-left text-gray-700">Settings</span>
                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-red-50 transition-colors group">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                  <LogOut className="h-5 w-5 text-red-600" />
                </div>
                <span className="flex-1 text-left text-gray-700">Logout</span>
                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </ScrollArea>

      {/* Version Info */}
      <div className="p-4 border-t border-orange-200 text-center text-xs text-gray-500">
        ERP Mobile v1.0.0
      </div>
    </div>
  );
}