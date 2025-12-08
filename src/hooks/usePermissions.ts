import { useMemo } from 'react';
import { useAppSelector } from '../app/hooks';

/**
 * User role types
 */
export type UserRole = 
  | 'super_admin'     // Full system access
  | 'admin'           // Company-wide access
  | 'manager'         // Division-level access with most permissions
  | 'accountant'      // Accounting operations
  | 'sales_manager'   // Sales module access
  | 'purchase_manager'// Purchase module access
  | 'data_entry'      // Basic data entry
  | 'viewer';         // Read-only access

/**
 * Module/Feature names in the system
 */
export type ModuleName =
  // Master Data
  | 'companies'
  | 'divisions'
  | 'accounts'
  | 'customers'
  | 'suppliers'
  | 'products'
  | 'categories'
  | 'groups'
  | 'brokers'
  | 'salespersons'
  | 'transport'
  | 'trucks'
  | 'users'
  
  // Transactions
  | 'invoices'
  | 'purchases'
  | 'expenses'
  | 'vouchers'
  | 'sales_orders'
  | 'purchase_orders'
  | 'delivery_challans'
  | 'receipt_notes'
  | 'debit_notes'
  | 'credit_notes'
  | 'payments'
  | 'receipts'
  
  // Operations
  | 'qc_inspection'
  | 'vehicle_in'
  | 'stock_transfer'
  
  // Reports
  | 'reports'
  | 'dashboard'
  
  // Settings
  | 'settings'
  | 'numbering_series'
  | 'tds_master'
  | 'keyboard_shortcuts';

/**
 * Permission actions
 */
export type PermissionAction = 
  | 'view'    // Can view/read records
  | 'create'  // Can create new records
  | 'edit'    // Can modify existing records
  | 'delete'  // Can delete records
  | 'export'  // Can export data
  | 'print'   // Can print documents
  | 'approve' // Can approve transactions
  | 'cancel'; // Can cancel/void transactions

/**
 * Permission object for a module
 */
export interface ModulePermissions {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
  export: boolean;
  print: boolean;
  approve: boolean;
  cancel: boolean;
}

/**
 * Complete permission map for all modules
 */
export type PermissionsMap = Partial<Record<ModuleName, Partial<ModulePermissions>>>;

/**
 * Default permissions by role
 * Follows principle of least privilege
 */
const DEFAULT_ROLE_PERMISSIONS: Record<UserRole, PermissionsMap> = {
  // Super Admin - Full access to everything
  super_admin: {
    // All modules have full permissions (dynamically granted)
  },
  
  // Admin - Company-wide access with most permissions
  admin: {
    companies: { view: true, edit: true },
    divisions: { view: true, create: true, edit: true, delete: true },
    accounts: { view: true, create: true, edit: true, delete: true, export: true },
    customers: { view: true, create: true, edit: true, delete: true, export: true },
    suppliers: { view: true, create: true, edit: true, delete: true, export: true },
    products: { view: true, create: true, edit: true, delete: true, export: true },
    categories: { view: true, create: true, edit: true, delete: true },
    groups: { view: true, create: true, edit: true, delete: true },
    brokers: { view: true, create: true, edit: true, delete: true },
    salespersons: { view: true, create: true, edit: true, delete: true },
    transport: { view: true, create: true, edit: true, delete: true },
    trucks: { view: true, create: true, edit: true, delete: true },
    users: { view: true, create: true, edit: true, delete: true },
    invoices: { view: true, create: true, edit: true, delete: true, export: true, print: true, approve: true, cancel: true },
    purchases: { view: true, create: true, edit: true, delete: true, export: true, print: true, approve: true, cancel: true },
    expenses: { view: true, create: true, edit: true, delete: true, export: true, approve: true },
    vouchers: { view: true, create: true, edit: true, delete: true, export: true, print: true, approve: true, cancel: true },
    sales_orders: { view: true, create: true, edit: true, delete: true, export: true, print: true },
    purchase_orders: { view: true, create: true, edit: true, delete: true, export: true, print: true },
    reports: { view: true, export: true, print: true },
    dashboard: { view: true },
    settings: { view: true, edit: true },
    numbering_series: { view: true, create: true, edit: true },
  },
  
  // Manager - Division-level access with most permissions
  manager: {
    divisions: { view: true },
    accounts: { view: true, create: true, edit: true, export: true },
    customers: { view: true, create: true, edit: true, export: true },
    suppliers: { view: true, create: true, edit: true, export: true },
    products: { view: true, create: true, edit: true, export: true },
    categories: { view: true, create: true, edit: true },
    groups: { view: true },
    brokers: { view: true, create: true, edit: true },
    salespersons: { view: true, create: true, edit: true },
    transport: { view: true, create: true, edit: true },
    trucks: { view: true, create: true, edit: true },
    invoices: { view: true, create: true, edit: true, export: true, print: true, approve: true },
    purchases: { view: true, create: true, edit: true, export: true, print: true, approve: true },
    expenses: { view: true, create: true, edit: true, export: true, approve: true },
    vouchers: { view: true, create: true, edit: true, export: true, print: true, approve: true },
    sales_orders: { view: true, create: true, edit: true, export: true, print: true },
    purchase_orders: { view: true, create: true, edit: true, export: true, print: true },
    reports: { view: true, export: true, print: true },
    dashboard: { view: true },
    settings: { view: true },
  },
  
  // Accountant - Accounting and financial operations
  accountant: {
    accounts: { view: true, create: true, edit: true, export: true },
    customers: { view: true, create: true, edit: true },
    suppliers: { view: true, create: true, edit: true },
    invoices: { view: true, create: true, edit: true, export: true, print: true },
    purchases: { view: true, create: true, edit: true, export: true, print: true },
    expenses: { view: true, create: true, edit: true, export: true },
    vouchers: { view: true, create: true, edit: true, export: true, print: true },
    payments: { view: true, create: true, edit: true, print: true },
    receipts: { view: true, create: true, edit: true, print: true },
    debit_notes: { view: true, create: true, edit: true, print: true },
    credit_notes: { view: true, create: true, edit: true, print: true },
    reports: { view: true, export: true, print: true },
    dashboard: { view: true },
  },
  
  // Sales Manager - Sales module access
  sales_manager: {
    customers: { view: true, create: true, edit: true, export: true },
    products: { view: true },
    brokers: { view: true },
    salespersons: { view: true, create: true, edit: true },
    invoices: { view: true, create: true, edit: true, export: true, print: true },
    sales_orders: { view: true, create: true, edit: true, export: true, print: true },
    delivery_challans: { view: true, create: true, edit: true, print: true },
    debit_notes: { view: true, create: true, edit: true, print: true },
    credit_notes: { view: true, create: true, edit: true, print: true },
    reports: { view: true, export: true, print: true },
    dashboard: { view: true },
  },
  
  // Purchase Manager - Purchase module access
  purchase_manager: {
    suppliers: { view: true, create: true, edit: true, export: true },
    products: { view: true, create: true, edit: true },
    transport: { view: true, create: true, edit: true },
    trucks: { view: true },
    purchases: { view: true, create: true, edit: true, export: true, print: true },
    purchase_orders: { view: true, create: true, edit: true, export: true, print: true },
    receipt_notes: { view: true, create: true, edit: true, print: true },
    qc_inspection: { view: true, create: true, edit: true },
    vehicle_in: { view: true, create: true, edit: true },
    reports: { view: true, export: true, print: true },
    dashboard: { view: true },
  },
  
  // Data Entry - Basic data entry permissions
  data_entry: {
    customers: { view: true, create: true, edit: true },
    suppliers: { view: true, create: true, edit: true },
    products: { view: true, create: true, edit: true },
    invoices: { view: true, create: true, edit: true },
    purchases: { view: true, create: true, edit: true },
    expenses: { view: true, create: true, edit: true },
    sales_orders: { view: true, create: true, edit: true },
    purchase_orders: { view: true, create: true, edit: true },
    dashboard: { view: true },
  },
  
  // Viewer - Read-only access
  viewer: {
    accounts: { view: true },
    customers: { view: true },
    suppliers: { view: true },
    products: { view: true },
    invoices: { view: true },
    purchases: { view: true },
    expenses: { view: true },
    vouchers: { view: true },
    sales_orders: { view: true },
    purchase_orders: { view: true },
    reports: { view: true, print: true },
    dashboard: { view: true },
  },
};

/**
 * Hook for managing role-based permissions
 * Provides granular access control for modules and actions
 * 
 * @example
 * ```tsx
 * const { hasPermission, hasAnyPermission, hasAllPermissions, can } = usePermissions();
 * 
 * // Check single permission
 * if (hasPermission('customers', 'create')) {
 *   // Show create button
 * }
 * 
 * // Check multiple permissions (any)
 * if (hasAnyPermission('invoices', ['edit', 'delete'])) {
 *   // Show action menu
 * }
 * 
 * // Alternative syntax
 * if (can('edit', 'invoices')) {
 *   // Allow editing
 * }
 * ```
 */
export function usePermissions() {
  // Get current user from auth state
  const user = useAppSelector((state) => state.auth?.user);
  const userRole = (user?.role as UserRole) || 'viewer';
  const customPermissions = user?.permissions as PermissionsMap | undefined;

  /**
   * Get effective permissions for current user
   * Merges default role permissions with custom user permissions
   */
  const effectivePermissions = useMemo((): PermissionsMap => {
    // Super admin gets all permissions for all modules
    if (userRole === 'super_admin') {
      const allModules: ModuleName[] = [
        'companies', 'divisions', 'accounts', 'customers', 'suppliers', 'products',
        'categories', 'groups', 'brokers', 'salespersons', 'transport', 'trucks', 'users',
        'invoices', 'purchases', 'expenses', 'vouchers', 'sales_orders', 'purchase_orders',
        'delivery_challans', 'receipt_notes', 'debit_notes', 'credit_notes',
        'payments', 'receipts', 'qc_inspection', 'vehicle_in', 'stock_transfer',
        'reports', 'dashboard', 'settings', 'numbering_series', 'tds_master', 'keyboard_shortcuts'
      ];
      
      const superAdminPermissions: PermissionsMap = {};
      allModules.forEach(module => {
        superAdminPermissions[module] = {
          view: true,
          create: true,
          edit: true,
          delete: true,
          export: true,
          print: true,
          approve: true,
          cancel: true,
        };
      });
      
      return superAdminPermissions;
    }

    // Get default permissions for the role
    const rolePermissions = DEFAULT_ROLE_PERMISSIONS[userRole] || {};

    // Merge with custom user permissions (custom permissions take precedence)
    if (customPermissions) {
      const merged: PermissionsMap = { ...rolePermissions };
      
      Object.keys(customPermissions).forEach((module) => {
        const moduleName = module as ModuleName;
        merged[moduleName] = {
          ...rolePermissions[moduleName],
          ...customPermissions[moduleName],
        };
      });
      
      return merged;
    }

    return rolePermissions;
  }, [userRole, customPermissions]);

  /**
   * Check if user has a specific permission for a module
   */
  const hasPermission = (
    module: ModuleName,
    action: PermissionAction
  ): boolean => {
    const modulePermissions = effectivePermissions[module];
    if (!modulePermissions) return false;
    return modulePermissions[action] === true;
  };

  /**
   * Check if user has any of the specified permissions for a module
   */
  const hasAnyPermission = (
    module: ModuleName,
    actions: PermissionAction[]
  ): boolean => {
    return actions.some(action => hasPermission(module, action));
  };

  /**
   * Check if user has all of the specified permissions for a module
   */
  const hasAllPermissions = (
    module: ModuleName,
    actions: PermissionAction[]
  ): boolean => {
    return actions.every(action => hasPermission(module, action));
  };

  /**
   * Alternative syntax: can(action, module)
   * More readable for single permission checks
   */
  const can = (
    action: PermissionAction,
    module: ModuleName
  ): boolean => {
    return hasPermission(module, action);
  };

  /**
   * Check if user can access a module at all (has view permission)
   */
  const canAccessModule = (module: ModuleName): boolean => {
    return hasPermission(module, 'view');
  };

  /**
   * Get all permissions for a specific module
   */
  const getModulePermissions = (module: ModuleName): ModulePermissions => {
    const modulePerms = effectivePermissions[module] || {};
    return {
      view: modulePerms.view || false,
      create: modulePerms.create || false,
      edit: modulePerms.edit || false,
      delete: modulePerms.delete || false,
      export: modulePerms.export || false,
      print: modulePerms.print || false,
      approve: modulePerms.approve || false,
      cancel: modulePerms.cancel || false,
    };
  };

  /**
   * Get list of all modules the user can access
   */
  const accessibleModules = useMemo((): ModuleName[] => {
    return (Object.keys(effectivePermissions) as ModuleName[]).filter(
      module => effectivePermissions[module]?.view === true
    );
  }, [effectivePermissions]);

  /**
   * Check if user is admin or super admin
   */
  const isAdmin = userRole === 'admin' || userRole === 'super_admin';
  const isSuperAdmin = userRole === 'super_admin';

  /**
   * Check if user has elevated privileges (manager or above)
   */
  const hasElevatedPrivileges = ['super_admin', 'admin', 'manager'].includes(userRole);

  return {
    /** Current user role */
    userRole,
    
    /** Check single permission */
    hasPermission,
    
    /** Check if has any of multiple permissions */
    hasAnyPermission,
    
    /** Check if has all of multiple permissions */
    hasAllPermissions,
    
    /** Alternative syntax for single permission check */
    can,
    
    /** Check if user can access module (has view permission) */
    canAccessModule,
    
    /** Get all permissions for a module */
    getModulePermissions,
    
    /** List of modules user can access */
    accessibleModules,
    
    /** Full permissions map */
    permissions: effectivePermissions,
    
    /** Role checks */
    isAdmin,
    isSuperAdmin,
    hasElevatedPrivileges,
  };
}

/**
 * Helper function to check permissions outside of React components
 * Note: This requires user object to be passed in
 */
export function checkPermission(
  user: any,
  module: ModuleName,
  action: PermissionAction
): boolean {
  const userRole = (user?.role as UserRole) || 'viewer';
  const customPermissions = user?.permissions as PermissionsMap | undefined;
  
  // Super admin has all permissions
  if (userRole === 'super_admin') return true;
  
  // Check default role permissions
  const rolePermissions = DEFAULT_ROLE_PERMISSIONS[userRole] || {};
  const defaultPermission = rolePermissions[module]?.[action] || false;
  
  // Check custom permissions (they override defaults)
  if (customPermissions && customPermissions[module]) {
    const customPermission = customPermissions[module]![action];
    if (customPermission !== undefined) return customPermission;
  }
  
  return defaultPermission;
}

/**
 * Permission guard component props
 */
export interface PermissionGuardProps {
  module: ModuleName;
  action: PermissionAction;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Component to conditionally render based on permissions
 * 
 * @example
 * ```tsx
 * <PermissionGuard module="customers" action="create">
 *   <Button>Create Customer</Button>
 * </PermissionGuard>
 * ```
 */
export function PermissionGuard({
  module,
  action,
  children,
  fallback = null,
}: PermissionGuardProps) {
  const { hasPermission } = usePermissions();
  
  if (!hasPermission(module, action)) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}

/**
 * Multi-permission guard component props
 */
export interface MultiPermissionGuardProps {
  module: ModuleName;
  actions: PermissionAction[];
  requireAll?: boolean; // If true, requires all permissions; if false, requires any
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Component to conditionally render based on multiple permissions
 * 
 * @example
 * ```tsx
 * <MultiPermissionGuard module="invoices" actions={['edit', 'delete']} requireAll={false}>
 *   <ActionMenu />
 * </MultiPermissionGuard>
 * ```
 */
export function MultiPermissionGuard({
  module,
  actions,
  requireAll = false,
  children,
  fallback = null,
}: MultiPermissionGuardProps) {
  const { hasAllPermissions, hasAnyPermission } = usePermissions();
  
  const hasAccess = requireAll
    ? hasAllPermissions(module, actions)
    : hasAnyPermission(module, actions);
  
  if (!hasAccess) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}
