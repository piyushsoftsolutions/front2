import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../../app/hooks';
import { Sidebar } from '../Sidebar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Bell, HelpCircle } from 'lucide-react';
import { logout } from '../../features/auth/slices/authSlice';
import { GlobalMenuSearch } from '../GlobalMenuSearch';
import { GlobalShortcutsHelper } from '../GlobalShortcutsHelper';
import { MenuSearchTip } from '../MenuSearchTip';
import { OfflineIndicator } from '../OfflineIndicator';
import { FloatingChatButton } from '../help/FloatingChatButton';
import { SyncStatusIndicator } from '../SyncStatusIndicator';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user, company, division } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleNavigate = (view: string) => {
    // Map old view names to new routes
    const routeMap: Record<string, string> = {
      'dashboard': '/dashboard',
      'customers': '/customers',
      'products': '/products',
      'invoices': '/invoices',
      'purchases': '/purchases',
      'expenses': '/expenses',
      'vouchers': '/vouchers',
      'accounts': '/masters/accounts',
      'suppliers': '/masters/suppliers',
      'cities': '/masters/cities',
      'reports': '/reports',
      'settings': '/settings',
      'help': '/help',
      'companies': '/masters/companies',
      'divisions': '/masters/divisions',
      'groups': '/masters/groups',
      'categories': '/masters/categories',
      'brokers': '/masters/brokers',
      'salespersons': '/masters/salespersons',
      'transport': '/masters/transport',
      'transports': '/masters/transport',
      'trucks': '/masters/trucks',
      'tds': '/masters/tds',
      'gst': '/masters/gst',
      'users': '/masters/users',
      // Sales & Invoicing submenu
      'sales-orders': '/sales-orders',
      'sales-returns': '/sales-returns',
      'outward-challan': '/outward-challan',
      // Purchase submenu
      'vehicle-in': '/vehicle-in',
      'purchase-orders': '/purchase-orders',
      'purchase-entry': '/purchases',
      'purchase-returns': '/purchase-returns',
      'mrn': '/material-receipt',
      'qc-inspection': '/qc-inspection',
      // Finance
      'petty-cash': '/petty-cash',
      'bank-reconciliation': '/bank-reconciliation',
      'production': '/production',
      'garment-production': '/garment-production',
      'projects': '/projects',
      // Other
      'debit-credit-notes': '/debit-credit-notes',
      'custom-reports': '/custom-reports',
      'support': '/support',
      'data-migration': '/data-migration',
      'video-help': '/video-help',
      'ticket-management': '/ticket-management',
      'audit-trail': '/audit-trail',
      'send-documents': '/send-documents',
    };

    const route = routeMap[view] || `/${view}`;
    navigate(route);
  };

  // Get current view from path
  const getCurrentView = () => {
    const path = location.pathname;
    // Main pages
    if (path === '/dashboard') return 'dashboard';
    if (path === '/customers') return 'customers';
    if (path === '/products') return 'products';
    if (path === '/invoices') return 'invoices';
    if (path === '/purchases') return 'purchases';
    if (path === '/expenses') return 'expenses';
    if (path === '/vouchers') return 'vouchers';
    if (path === '/reports') return 'reports';
    if (path === '/settings') return 'settings';
    if (path === '/help' || path === '/help-demo') return 'help';
    if (path === '/video-help') return 'video-help';
    if (path === '/support') return 'support';
    if (path === '/data-migration') return 'data-migration';
    // Sales submenu
    if (path === '/sales-orders') return 'sales-orders';
    if (path === '/sales-returns') return 'sales-returns';
    if (path === '/outward-challan') return 'outward-challan';
    // Purchase submenu
    if (path === '/vehicle-in') return 'vehicle-in';
    if (path === '/purchase-orders') return 'purchase-orders';
    if (path === '/purchase-returns') return 'purchase-returns';
    if (path === '/material-receipt') return 'mrn';
    if (path === '/qc-inspection') return 'qc-inspection';
    // Finance
    if (path === '/petty-cash') return 'petty-cash';
    if (path === '/bank-reconciliation') return 'bank-reconciliation';
    if (path === '/production') return 'production';
    if (path.startsWith('/garment-production')) return 'garment-production';
    if (path === '/projects') return 'projects';
    // Other
    if (path === '/debit-credit-notes') return 'debit-credit-notes';
    // Masters
    if (path === '/masters/companies') return 'companies';
    if (path === '/masters/divisions') return 'divisions';
    if (path === '/masters/accounts') return 'accounts';
    if (path === '/masters/suppliers') return 'suppliers';
    if (path === '/masters/cities') return 'cities';
    if (path === '/masters/groups') return 'groups';
    if (path === '/masters/categories') return 'categories';
    if (path === '/masters/brokers') return 'brokers';
    if (path === '/masters/salespersons') return 'salespersons';
    if (path === '/masters/transport') return 'transports';
    if (path === '/masters/trucks') return 'trucks';
    if (path === '/masters/tds') return 'tds';
    if (path === '/masters/gst') return 'gst';
    if (path === '/masters/users') return 'users';
    // Administration
    if (path === '/ticket-management') return 'ticket-management';
    if (path === '/audit-trail') return 'audit-trail';
    if (path === '/send-documents') return 'send-documents';
    return 'dashboard';
  };

  if (!user || !company || !division) {
    return null;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        user={user}
        company={company}
        division={division}
        onLogout={handleLogout}
        currentView={getCurrentView()}
        onNavigate={handleNavigate}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar with Search */}
        <header className="border-b bg-white px-6 py-3 flex items-center justify-between gap-4 flex-shrink-0">
          <div className="flex-1 max-w-2xl">
            <GlobalMenuSearch />
          </div>
          <div className="flex items-center gap-2">
            <SyncStatusIndicator />
            <OfflineIndicator />
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                3
              </Badge>
            </Button>
            <Button variant="ghost" size="sm">
              <HelpCircle className="h-4 w-4" />
            </Button>
          </div>
        </header>
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
      <GlobalShortcutsHelper />
      <MenuSearchTip />
      <FloatingChatButton />
    </div>
  );
}