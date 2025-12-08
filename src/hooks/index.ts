/**
 * Common hooks for the ERP application
 * Centralized exports for all custom hooks
 */

export { useDebounce } from './useDebounce';
export { useLocalStorage } from './useLocalStorage';
export { usePagination } from './usePagination';
export { useFilter } from './useFilter';
export { useSort } from './useSort';
export { useFormPersist } from './useFormPersist';
export { useDisclosure } from './useDisclosure';
export { useConfirmation } from './useConfirmation';
export { useModuleShortcuts } from './useModuleShortcuts';
export { useExport } from './useExport';
export { usePrint } from './usePrint';
export { usePermissions, PermissionGuard, MultiPermissionGuard, checkPermission } from './usePermissions';
export { useFinancialYearDates } from './useFinancialYearDates';

// Re-export types for convenience
export type { ExportFormat, ExportOptions } from './useExport';
export type { PrintDocumentType, PrintOptions, PrintDocumentData, LineItem } from './usePrint';
export type { 
  UserRole, 
  ModuleName, 
  PermissionAction, 
  ModulePermissions, 
  PermissionsMap,
  PermissionGuardProps,
  MultiPermissionGuardProps
} from './usePermissions';