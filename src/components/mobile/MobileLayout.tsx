import React, { useState } from 'react';
import { Menu, Bell, Search, X } from 'lucide-react';
import { MobileNavigation } from './MobileNavigation';
import { MobileSidebar } from './MobileSidebar';
import { MobileView } from '../../MobileApp';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '../ui/sheet';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface MobileLayoutProps {
  children: React.ReactNode;
  currentView: MobileView;
  onNavigate: (view: MobileView) => void;
}

export function MobileLayout({ children, currentView, onNavigate }: MobileLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left: Menu Button */}
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[280px]">
              <MobileSidebar onNavigate={(view) => {
                onNavigate(view);
                setSidebarOpen(false);
              }} />
            </SheetContent>
          </Sheet>

          {/* Center: Logo & Company */}
          <div className="flex-1 text-center">
            <div className="text-white">
              <div className="text-lg tracking-wide" style={{ fontFamily: 'serif' }}>
                🕉️ <span className="font-semibold">ERP System</span>
              </div>
              <div className="text-xs opacity-90">Acme Corporation</div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {!searchOpen && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20"
                  onClick={() => setSearchOpen(true)}
                >
                  <Search className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    3
                  </span>
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Search Bar (Expandable) */}
        {searchOpen && (
          <div className="px-4 pb-3 animate-in slide-in-from-top">
            <div className="flex items-center gap-2">
              <Input
                type="search"
                placeholder="Search vouchers, invoices..."
                className="bg-white/95 border-0"
                autoFocus
              />
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => setSearchOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <MobileNavigation currentView={currentView} onNavigate={onNavigate} />
    </div>
  );
}