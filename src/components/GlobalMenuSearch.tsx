import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from './ui/command';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import {
  LayoutDashboard,
  FileText,
  Receipt,
  Users,
  BarChart3,
  Settings,
  Building2,
  ShoppingCart,
  Package,
  Truck,
  ClipboardList,
  PackageOpen,
  Calculator,
  Boxes,
  FileStack,
  ShieldCheck,
  RotateCcw,
  Factory,
  Wallet,
  FolderTree,
  Building,
  UserCircle,
  CreditCard,
  Tag,
  Search,
  Banknote,
  MapPin,
} from 'lucide-react';
import { Badge } from './ui/badge';

interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon: any;
  category: string;
  keywords?: string[];
  description?: string;
}

interface GlobalMenuSearchProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function GlobalMenuSearch({ open: controlledOpen, onOpenChange }: GlobalMenuSearchProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const navigate = useNavigate();

  // Use controlled or internal state
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;

  // All menu items with their routes
  const menuItems: MenuItem[] = useMemo(() => [
    // Dashboard
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      category: 'Main',
      description: 'Overview and analytics',
      keywords: ['home', 'overview', 'analytics', 'stats'],
    },
    
    // Sales & Invoicing
    {
      id: 'invoices',
      label: 'Invoices',
      path: '/invoices',
      icon: FileText,
      category: 'Sales & Invoicing',
      description: 'Sales invoices',
      keywords: ['sales', 'bill', 'invoice'],
    },
    {
      id: 'sales-orders',
      label: 'Sales Orders',
      path: '/sales-orders',
      icon: ClipboardList,
      category: 'Sales & Invoicing',
      description: 'Customer orders',
      keywords: ['order', 'so'],
    },
    {
      id: 'sales-order-to-invoice',
      label: 'Sales Order → Invoice',
      path: '/sales-orders/to-invoice',
      icon: FileText,
      category: 'Sales & Invoicing',
      description: 'Convert orders to invoices',
      keywords: ['convert', 'pending', 'billing', 'so to invoice'],
    },
    {
      id: 'sales-returns',
      label: 'Sales Returns',
      path: '/sales-returns',
      icon: RotateCcw,
      category: 'Sales & Invoicing',
      description: 'Return from customers',
      keywords: ['return', 'credit note'],
    },
    {
      id: 'outward-challan',
      label: 'Outward Challan',
      path: '/outward-challan',
      icon: Truck,
      category: 'Sales & Invoicing',
      description: 'Delivery challans',
      keywords: ['delivery', 'dispatch', 'dc'],
    },
    
    // Purchase
    {
      id: 'vehicle-in',
      label: 'Vehicle In Entry',
      path: '/vehicle-in',
      icon: Truck,
      category: 'Purchase',
      description: 'Vehicle arrival registration',
      keywords: ['truck', 'arrival', 'gate entry'],
    },
    {
      id: 'purchase-orders',
      label: 'Purchase Orders',
      path: '/purchase-orders',
      icon: ShoppingCart,
      category: 'Purchase',
      description: 'Supplier orders',
      keywords: ['po', 'order'],
    },
    {
      id: 'purchase-entry',
      label: 'Purchase Entry',
      path: '/purchases',
      icon: Package,
      category: 'Purchase',
      description: 'Purchase bills',
      keywords: ['bill', 'purchase bill'],
    },
    {
      id: 'purchase-returns',
      label: 'Purchase Returns',
      path: '/purchase-returns',
      icon: RotateCcw,
      category: 'Purchase',
      description: 'Return to suppliers',
      keywords: ['return', 'debit note'],
    },
    {
      id: 'mrn',
      label: 'Material Receipt Note',
      path: '/material-receipt',
      icon: PackageOpen,
      category: 'Purchase',
      description: 'Goods received note',
      keywords: ['grn', 'receipt', 'mrn'],
    },
    {
      id: 'qc-inspection',
      label: 'QC Inspection',
      path: '/qc-inspection',
      icon: ShieldCheck,
      category: 'Purchase',
      description: 'Quality control',
      keywords: ['quality', 'inspection', 'qc'],
    },
    
    // Production
    {
      id: 'production',
      label: 'Production',
      path: '/production',
      icon: Factory,
      category: 'Production',
      description: 'Manufacturing orders',
      keywords: ['manufacturing', 'work order', 'bom'],
    },
    
    // Finance & Accounting
    {
      id: 'vouchers',
      label: 'Vouchers',
      path: '/vouchers',
      icon: Receipt,
      category: 'Finance & Accounting',
      description: 'Journal entries',
      keywords: ['journal', 'payment', 'receipt', 'contra'],
    },
    {
      id: 'petty-cash',
      label: 'Petty Cash Book',
      path: '/petty-cash',
      icon: Wallet,
      category: 'Finance & Accounting',
      description: 'Petty cash management',
      keywords: ['cash', 'petty', 'expenses'],
    },
    {
      id: 'bank-reconciliation',
      label: 'Bank Reconciliation',
      path: '/bank-reconciliation',
      icon: Calculator,
      category: 'Finance & Accounting',
      description: 'Match bank statements',
      keywords: ['bank', 'reconciliation', 'matching'],
    },
    {
      id: 'debit-credit-notes',
      label: 'Debit/Credit Notes',
      path: '/debit-credit-notes',
      icon: FileText,
      category: 'Finance & Accounting',
      description: 'Adjustment notes',
      keywords: ['debit', 'credit', 'note'],
    },
    
    // Projects
    {
      id: 'projects',
      label: 'Projects',
      path: '/projects',
      icon: FolderTree,
      category: 'Projects',
      description: 'Project management',
      keywords: ['project', 'job'],
    },
    
    // Reports
    {
      id: 'reports',
      label: 'Reports',
      path: '/reports',
      icon: BarChart3,
      category: 'Reports',
      description: 'Financial reports',
      keywords: ['report', 'analysis', 'statement'],
    },
    {
      id: 'custom-reports',
      label: 'Custom Reports',
      path: '/custom-reports',
      icon: BarChart3,
      category: 'Reports',
      description: 'Build custom reports',
      keywords: ['custom', 'report', 'builder', 'query', 'template'],
    },
    
    // Masters
    {
      id: 'customers',
      label: 'Customers',
      path: '/customers',
      icon: Users,
      category: 'Masters',
      description: 'Customer master',
      keywords: ['customer', 'party', 'debtor'],
    },
    {
      id: 'suppliers',
      label: 'Suppliers',
      path: '/masters/suppliers',
      icon: Building,
      category: 'Masters',
      description: 'Supplier master',
      keywords: ['supplier', 'vendor', 'creditor'],
    },
    {
      id: 'cities',
      label: 'Cities',
      path: '/masters/cities',
      icon: MapPin,
      category: 'Masters',
      description: 'City master',
      keywords: ['city', 'location', 'place', 'state'],
    },
    {
      id: 'products',
      label: 'Products',
      path: '/products',
      icon: Package,
      category: 'Masters',
      description: 'Product/Item master',
      keywords: ['product', 'item', 'inventory', 'stock'],
    },
    {
      id: 'accounts',
      label: 'Accounts',
      path: '/masters/accounts',
      icon: Banknote,
      category: 'Masters',
      description: 'Chart of accounts',
      keywords: ['ledger', 'account', 'gl'],
    },
    {
      id: 'brokers',
      label: 'Brokers',
      path: '/masters/brokers',
      icon: UserCircle,
      category: 'Masters',
      description: 'Broker master',
      keywords: ['broker', 'agent'],
    },
    {
      id: 'salespersons',
      label: 'Salespersons',
      path: '/masters/salespersons',
      icon: Users,
      category: 'Masters',
      description: 'Sales team',
      keywords: ['sales', 'executive'],
    },
    {
      id: 'transport',
      label: 'Transport',
      path: '/masters/transport',
      icon: Truck,
      category: 'Masters',
      description: 'Transporter master',
      keywords: ['transport', 'carrier', 'logistics'],
    },
    {
      id: 'groups',
      label: 'Groups',
      path: '/masters/groups',
      icon: FolderTree,
      category: 'Masters',
      description: 'Account groups',
      keywords: ['group', 'category'],
    },
    {
      id: 'categories',
      label: 'Categories',
      path: '/masters/categories',
      icon: Tag,
      category: 'Masters',
      description: 'Product categories',
      keywords: ['category', 'classification'],
    },
    {
      id: 'trucks',
      label: 'Trucks',
      path: '/masters/trucks',
      icon: Truck,
      category: 'Masters',
      description: 'Vehicle master',
      keywords: ['truck', 'vehicle'],
    },
    {
      id: 'tds',
      label: 'TDS Master',
      path: '/masters/tds',
      icon: CreditCard,
      category: 'Masters',
      description: 'TDS rates and sections',
      keywords: ['tds', 'tax'],
    },
    {
      id: 'companies',
      label: 'Companies',
      path: '/masters/companies',
      icon: Building2,
      category: 'Masters',
      description: 'Company master',
      keywords: ['company', 'organization'],
    },
    {
      id: 'divisions',
      label: 'Divisions',
      path: '/masters/divisions',
      icon: Building,
      category: 'Masters',
      description: 'Division/Branch master',
      keywords: ['division', 'branch', 'location'],
    },
    {
      id: 'users',
      label: 'Users',
      path: '/masters/users',
      icon: Users,
      category: 'Masters',
      description: 'User management',
      keywords: ['user', 'access', 'permissions'],
    },
    
    // Settings
    {
      id: 'settings',
      label: 'Settings',
      path: '/settings',
      icon: Settings,
      category: 'Settings',
      description: 'System settings',
      keywords: ['settings', 'configuration', 'preferences'],
    },
  ], []);

  // Group menu items by category
  const groupedItems = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {};
    menuItems.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }, [menuItems]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [setOpen]);

  const handleSelect = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              className="relative h-9 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-40 lg:w-64"
              onClick={() => setOpen(true)}
            >
              <Search className="mr-2 h-4 w-4" />
              <span className="hidden lg:inline-flex">Search menu...</span>
              <span className="inline-flex lg:hidden">Search...</span>
              <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-xs">
            <p className="font-medium">Quick Menu Search</p>
            <p className="text-xs text-muted-foreground mt-1">
              Press Ctrl+K (⌘K on Mac) to quickly navigate to any module
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type to search menu items..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <CommandGroup heading={category}>
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <CommandItem
                      key={item.id}
                      value={`${item.label} ${item.description || ''} ${item.keywords?.join(' ') || ''}`}
                      onSelect={() => handleSelect(item.path)}
                      className="flex items-center gap-2 px-4 py-3"
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      <div className="flex-1">
                        <div className="font-medium">{item.label}</div>
                        {item.description && (
                          <div className="text-xs text-muted-foreground">{item.description}</div>
                        )}
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
              <CommandSeparator />
            </div>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}