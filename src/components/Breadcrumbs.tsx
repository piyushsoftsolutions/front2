import { ChevronRight, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
}

const routeLabels: Record<string, string> = {
  dashboard: 'Dashboard',
  invoices: 'Invoices',
  purchases: 'Purchases',
  expenses: 'Expenses',
  vouchers: 'Vouchers',
  customers: 'Customers',
  products: 'Products',
  suppliers: 'Suppliers',
  accounts: 'Accounts',
  brokers: 'Brokers',
  salespersons: 'Salespersons',
  transport: 'Transport',
  trucks: 'Trucks',
  categories: 'Categories',
  groups: 'Groups',
  companies: 'Companies',
  divisions: 'Divisions',
  users: 'Users',
  tds: 'TDS Master',
  'sales-orders': 'Sales Orders',
  'purchase-orders': 'Purchase Orders',
  'sales-returns': 'Sales Returns',
  'purchase-returns': 'Purchase Returns',
  'material-receipt': 'Material Receipt',
  'outward-challan': 'Outward Challan',
  'vehicle-in': 'Vehicle In',
  'qc-inspection': 'QC Inspection',
  'debit-credit-notes': 'Debit/Credit Notes',
  reports: 'Reports',
  settings: 'Settings',
  masters: 'Masters',
  new: 'Create New',
  edit: 'Edit',
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const location = useLocation();
  
  // If custom items provided, use them
  if (items) {
    return (
      <nav className="flex items-center space-x-2 text-sm mb-4">
        <Link
          to="/dashboard"
          className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <Home className="h-4 w-4" />
        </Link>
        {items.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {item.path ? (
              <Link
                to={item.path}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground font-medium">{item.label}</span>
            )}
          </div>
        ))}
      </nav>
    );
  }
  
  // Auto-generate from current path
  const pathSegments = location.pathname.split('/').filter(Boolean);
  
  if (pathSegments.length === 0) return null;
  
  return (
    <nav className="flex items-center space-x-2 text-sm mb-4">
      <Link
        to="/dashboard"
        className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      {pathSegments.map((segment, index) => {
        const isLast = index === pathSegments.length - 1;
        const path = '/' + pathSegments.slice(0, index + 1).join('/');
        const label = routeLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
        
        return (
          <div key={index} className="flex items-center space-x-2">
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {!isLast ? (
              <Link
                to={path}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {label}
              </Link>
            ) : (
              <span className="text-foreground font-medium">{label}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
