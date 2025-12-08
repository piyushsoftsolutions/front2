export interface ModulePermission {
  moduleId: string;
  moduleName: string;
  canAdd: boolean;
  canModify: boolean;
  canDelete: boolean;
  canPrint: boolean;
}

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  fullName?: string;
  role: string;
  phone?: string;
  department?: string;
  isActive: boolean;
  companies: string[];
  divisions: string[];
  permissions: ModulePermission[];
  securityQuestion: string;
  lastLogin?: string;
  passwordLastChanged?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserFormData {
  username: string;
  email: string;
  name: string;
  fullName?: string;
  role: string;
  phone?: string;
  department?: string;
  password?: string;
  confirmPassword?: string;
  isActive: boolean;
  companies: string[];
  divisions: string[];
  securityQuestion: string;
  permissions: ModulePermission[];
}
