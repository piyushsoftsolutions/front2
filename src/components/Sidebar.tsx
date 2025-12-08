import { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  FileText, 
  Receipt, 
  Users, 
  BarChart3, 
  Settings,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Building,
  FolderTree,
  ShoppingCart,
  Package,
  Truck,
  ClipboardList,
  PackageOpen,
  LogOut,
  User,
  MapPin,
  Calculator,
  Boxes,
  FileStack,
  ShieldCheck,
  RotateCcw,
  MinusCircle,
  PlusCircle,
  Tags,
  Factory,
  Wallet,
  HelpCircle,
  Video,
  CheckCircle2,
  UserCheck,
  FileCheck,
  Headphones,
  ArrowLeftRight,
  MessageSquare,
  Shield,
  Ship,
  CreditCard,
  Send,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../features/auth/slices/authSlice";
import logoImage from "figma:asset/f5574c4704f7a572bc71ba596a6c635a2e450296.png";

interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
}

interface Company {
  id: string;
  code: string;
  displayName: string;
  type: string;
}

interface Division {
  id: string;
  code: string;
  displayName: string;
  type: string;
}

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string, id?: string) => void;
  user: User;
  company: Company;
  division: Division;
  onLogout: () => void;
}

export function Sidebar({ currentView, onNavigate, user, company, division, onLogout }: SidebarProps) {
  // Load collapsed state from localStorage
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebar-collapsed');
    return saved ? JSON.parse(saved) : false;
  });
  
  // Load expanded menus from localStorage
  const [expandedMenus, setExpandedMenus] = useState<string[]>(() => {
    const saved = localStorage.getItem('sidebar-expanded-menus');
    return saved ? JSON.parse(saved) : ['sales', 'purchase', 'masters'];
  });

  // Persist collapsed state
  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', JSON.stringify(collapsed));
  }, [collapsed]);

  // Persist expanded menus
  useEffect(() => {
    localStorage.setItem('sidebar-expanded-menus', JSON.stringify(expandedMenus));
  }, [expandedMenus]);

  const toggleSubmenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const navigation = [
    { 
      id: "dashboard", 
      label: "Dashboard", 
      icon: LayoutDashboard,
      type: "single" as const
    },
    {
      id: "sales",
      label: "Sales & Invoicing",
      icon: FileStack,
      type: "group" as const,
      items: [
        { id: "invoices", label: "Invoices", icon: FileText },
        { id: "sales-orders", label: "Sales Orders", icon: ClipboardList },
        { id: "sales-returns", label: "Sales Returns", icon: RotateCcw },
        { id: "outward-challan", label: "Outward Challan", icon: Truck },
      ]
    },
    {
      id: "purchase",
      label: "Purchase",
      icon: ShoppingCart,
      type: "group" as const,
      items: [
        { id: "vehicle-in", label: "Vehicle In Entry", icon: Truck },
        { id: "purchase-orders", label: "Purchase Orders", icon: ShoppingCart },
        { id: "purchase-entry", label: "Purchase Entry", icon: Package },
        { id: "purchase-returns", label: "Purchase Returns", icon: RotateCcw },
        { id: "mrn", label: "Material Receipt", icon: PackageOpen },
        { id: "qc-inspection", label: "QC Inspection", icon: ShieldCheck },
      ]
    },
    { 
      id: "production", 
      label: "Production", 
      icon: Factory,
      type: "single" as const
    },
    { 
      id: "garment-production", 
      label: "Garment Production", 
      icon: Factory,
      type: "single" as const
    },
    { 
      id: "vouchers", 
      label: "Vouchers", 
      icon: Receipt,
      type: "single" as const
    },
    { 
      id: "petty-cash", 
      label: "Petty Cash Book", 
      icon: Wallet,
      type: "single" as const
    },
    { 
      id: "bank-reconciliation", 
      label: "Bank Reconciliation", 
      icon: Calculator,
      type: "single" as const
    },
    { 
      id: "debit-credit-notes", 
      label: "Debit/Credit Notes", 
      icon: FileText,
      type: "single" as const
    },
    { 
      id: "custom-reports", 
      label: "Custom Reports", 
      icon: BarChart3,
      type: "single" as const
    },
    {
      id: "masters",
      label: "Masters",
      icon: Boxes,
      type: "group" as const,
      items: [
        { id: "products", label: "Products", icon: Package },
        { id: "customers", label: "Customers", icon: Users },
        { id: "suppliers", label: "Suppliers", icon: Package },
        { id: "cities", label: "Cities", icon: MapPin },
        { id: "salespersons", label: "Salesperson", icon: Users },
        { id: "brokers", label: "Broker", icon: Users },
        { id: "trucks", label: "Truck Master", icon: Truck },
        { id: "transports", label: "Transport Master", icon: Building2 },
        { id: "accounts", label: "Accounts", icon: Building },
        { id: "groups", label: "Account Groups", icon: FolderTree },
        { id: "categories", label: "Item Categories", icon: Tags },
        { id: "tds", label: "TDS Master", icon: Calculator },
        { id: "gst", label: "GST Master", icon: FileText },
      ]
    },
    {
      id: "admin",
      label: "Administration",
      icon: ShieldCheck,
      type: "group" as const,
      items: [
        { id: "companies", label: "Companies", icon: Building2 },
        { id: "divisions", label: "Divisions", icon: MapPin },
        { id: "users", label: "User Management", icon: User },
        { id: "ticket-management", label: "Ticket Management", icon: MessageSquare },
        { id: "audit-trail", label: "Audit Trail", icon: Shield },
      ]
    },
    {
      id: "authorization",
      label: "Maker-Checker",
      icon: UserCheck,
      type: "group" as const,
      items: [
        { id: "authorization-demo", label: "Overview", icon: FileCheck },
        { id: "maker", label: "Maker Entry", icon: FileText },
        { id: "checker", label: "Checker Dashboard", icon: CheckCircle2 },
      ]
    },
    { 
      id: "reports", 
      label: "Reports", 
      icon: BarChart3,
      type: "single" as const
    },
    {
      id: "compliance",
      label: "Compliance",
      icon: Shield,
      type: "group" as const,
      items: [
        { id: "tds-management", label: "TDS Management", icon: Calculator },
        { id: "gst-management", label: "GST Management", icon: FileText },
        { id: "income-tax-management", label: "Income Tax Management", icon: Calculator },
        { id: "import-export-compliance", label: "Import/Export", icon: Ship },
        { id: "lc-management", label: "LC Management", icon: CreditCard },
        { id: "bank-limit-compliance", label: "Bank Limit & Stock", icon: Building2 },
        { id: "compliance-reports", label: "Compliance Reports", icon: BarChart3 },
      ]
    },
    { 
      id: "help", 
      label: "Help Center", 
      icon: HelpCircle,
      type: "group" as const,
      items: [
        { id: "help", label: "Help Center", icon: HelpCircle },
        { id: "video-help", label: "Video Tutorials", icon: Video },
      ]
    },
    { 
      id: "support", 
      label: "Support Tickets", 
      icon: Headphones,
      type: "single" as const
    },
    { 
      id: "data-migration", 
      label: "Import/Export", 
      icon: ArrowLeftRight,
      type: "single" as const
    },
    { 
      id: "send-documents", 
      label: "Send Documents", 
      icon: Send,
      type: "single" as const
    },
    { 
      id: "settings", 
      label: "Settings", 
      icon: Settings,
      type: "single" as const
    },
  ];

  return (
    <div className={`cream-gradient border-r border-sidebar-border shadow-lg transition-all duration-300 relative h-screen flex flex-col ${collapsed ? 'w-16' : 'w-64'}`}>
      <div className="p-4 border-b border-sidebar-border traditional-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <img 
                src={logoImage} 
                alt="SmartKhata Logo" 
                className="h-10 w-auto object-contain"
              />
            </div>
          )}
          {collapsed && (
            <div className="flex justify-center mx-auto">
              <img 
                src={logoImage} 
                alt="SmartKhata Logo" 
                className="h-8 w-auto object-contain"
              />
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed(!collapsed)}
            className="h-8 w-8 p-0 hover:bg-sidebar-accent text-sidebar-foreground"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      
      <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
        {navigation.map((item) => {
          const Icon = item.icon;
          
          if (item.type === 'single') {
            const isActive = currentView === item.id;
            return (
              <Button
                key={item.id}
                variant="ghost"
                className={`w-full justify-start transition-all duration-200 ${
                  collapsed ? 'px-2' : 'px-4'
                } ${
                  isActive 
                    ? 'saffron-gradient text-white shadow-md hover:shadow-lg' 
                    : 'hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground'
                }`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-primary'}`} />
                {!collapsed && (
                  <span className={`ml-3 ${isActive ? 'text-white font-medium' : ''}`}>
                    {item.label}
                  </span>
                )}
              </Button>
            );
          }
          
          // Submenu group
          if (item.type === 'group') {
            const isExpanded = expandedMenus.includes(item.id);
            const hasActiveChild = item.items?.some(child => child.id === currentView);
            
            return (
              <div key={item.id} className="space-y-1">
                <Button
                  variant="ghost"
                  className={`w-full justify-start transition-all duration-200 ${
                    collapsed ? 'px-2' : 'px-3'
                  } ${
                    hasActiveChild
                      ? 'bg-sidebar-accent/50 text-sidebar-accent-foreground'
                      : 'hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground'
                  }`}
                  onClick={() => {
                    if (collapsed) {
                      setCollapsed(false);
                      if (!isExpanded) toggleSubmenu(item.id);
                    } else {
                      toggleSubmenu(item.id);
                    }
                  }}
                >
                  <Icon className={`h-4 w-4 ${hasActiveChild ? 'text-primary' : 'text-muted-foreground'}`} />
                  {!collapsed && (
                    <>
                      <span className={`ml-3 flex-1 text-left text-sm ${hasActiveChild ? 'font-medium' : ''}`}>
                        {item.label}
                      </span>
                      <ChevronDown className={`h-3 w-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </>
                  )}
                </Button>
                
                {/* Submenu items */}
                {!collapsed && isExpanded && item.items && (
                  <div className="ml-4 space-y-1 border-l-2 border-sidebar-border/50 pl-2">
                    {item.items.map((subItem) => {
                      const SubIcon = subItem.icon;
                      const isActive = currentView === subItem.id;
                      return (
                        <Button
                          key={subItem.id}
                          variant="ghost"
                          size="sm"
                          className={`w-full justify-start transition-all duration-200 ${
                            isActive 
                              ? 'saffron-gradient text-white shadow-sm' 
                              : 'hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground'
                          }`}
                          onClick={() => onNavigate(subItem.id)}
                        >
                          <SubIcon className={`h-3 w-3 ${isActive ? 'text-white' : 'text-primary/70'}`} />
                          <span className={`ml-2 text-xs ${isActive ? 'text-white font-medium' : ''}`}>
                            {subItem.label}
                          </span>
                        </Button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }
          
          return null;
        })}
      </nav>
      
      {/* User Information Section */}
      {user && company && division && (
        <div className="flex-shrink-0 p-4 border-t border-sidebar-border bg-gradient-to-t from-sidebar-accent/20 to-transparent">
          {!collapsed ? (
            <div className="space-y-3">
              {/* Company & Division Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Building2 className="h-3 w-3 text-primary" />
                  <span className="text-xs font-medium text-sidebar-foreground truncate">
                    {company.displayName}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-3 w-3 text-primary" />
                  <span className="text-xs text-muted-foreground truncate">
                    {division.displayName}
                  </span>
                </div>
              </div>
              
              <Separator className="bg-sidebar-border/50" />
              
              {/* User Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 min-w-0 flex-1">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center space-x-1">
                      <p className="text-xs font-medium text-sidebar-foreground truncate">
                        {user.name}
                      </p>
                      {user.id === 'guest-user' && (
                        <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">
                          Guest
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {user.role}
                    </p>
                  </div>
                </div>
                
                {onLogout && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onLogout}
                    className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {/* Collapsed view */}
              <div className="flex justify-center">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-primary" />
                </div>
              </div>
              {onLogout && (
                <div className="flex justify-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onLogout}
                    className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
      
      {/* Traditional decorative element */}
      {(!user || !company || !division) && (
        <div className="flex-shrink-0 p-4 flex items-center justify-center">
          <div className="w-12 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
        </div>
      )}
    </div>
  );
}