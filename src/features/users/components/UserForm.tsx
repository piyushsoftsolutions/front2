import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Switch } from "../../../components/ui/switch";
import { Textarea } from "../../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../components/ui/tabs";
import { Checkbox } from "../../../components/ui/checkbox";
import {
  Alert,
  AlertDescription,
} from "../../../components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import {
  Save,
  User,
  Shield,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  X,
  ArrowLeft,
} from "lucide-react";
import { Badge } from "../../../components/ui/badge";

interface ModulePermission {
  moduleId: string;
  moduleName: string;
  canAdd: boolean;
  canModify: boolean;
  canDelete: boolean;
  canPrint: boolean;
}

interface UserFormData {
  username: string;
  email: string;
  fullName: string;
  name: string;
  role: string;
  phone?: string;
  department?: string;
  isActive: boolean;
  companies: string[];
  divisions: string[];
  securityQuestion: string;
  password?: string;
  confirmPassword?: string;
  permissions: ModulePermission[];
}

interface UserFormProps {
  user?: any;
  onSave: (data: any) => void;
  onCancel: () => void;
}

// Define all available modules
const ALL_MODULES: Array<{
  id: string;
  name: string;
  category: string;
}> = [
  { id: "dashboard", name: "Dashboard", category: "General" },
  
  // Sales & Invoicing
  { id: "invoices", name: "Invoices", category: "Sales" },
  { id: "sales-orders", name: "Sales Orders", category: "Sales" },
  { id: "sales-returns", name: "Sales Returns", category: "Sales" },
  { id: "outward-challan", name: "Outward Challan", category: "Sales" },
  
  // Purchase
  { id: "vehicle-in", name: "Vehicle In Entry", category: "Purchase" },
  { id: "purchase-orders", name: "Purchase Orders", category: "Purchase" },
  { id: "purchase-entry", name: "Purchase Entry", category: "Purchase" },
  { id: "purchase-returns", name: "Purchase Returns", category: "Purchase" },
  { id: "mrn", name: "Material Receipt Note", category: "Purchase" },
  { id: "qc-inspection", name: "QC Inspection", category: "Purchase" },
  
  // Production & Finance
  { id: "production", name: "Production", category: "Operations" },
  { id: "vouchers", name: "Vouchers", category: "Finance" },
  { id: "petty-cash", name: "Petty Cash Book", category: "Finance" },
  { id: "bank-reconciliation", name: "Bank Reconciliation", category: "Finance" },
  { id: "debit-credit-notes", name: "Debit/Credit Notes", category: "Finance" },
  
  // Masters
  { id: "products", name: "Products Master", category: "Masters" },
  { id: "customers", name: "Customers Master", category: "Masters" },
  { id: "suppliers", name: "Suppliers Master", category: "Masters" },
  { id: "cities", name: "Cities Master", category: "Masters" },
  { id: "salespersons", name: "Salesperson Master", category: "Masters" },
  { id: "brokers", name: "Broker Master", category: "Masters" },
  { id: "trucks", name: "Truck Master", category: "Masters" },
  { id: "transports", name: "Transport Master", category: "Masters" },
  { id: "accounts", name: "Accounts Master", category: "Masters" },
  { id: "groups", name: "Account Groups", category: "Masters" },
  { id: "categories", name: "Item Categories", category: "Masters" },
  { id: "tds", name: "TDS Master", category: "Masters" },
  { id: "gst", name: "GST Master", category: "Masters" },
  
  // Administration
  { id: "companies", name: "Companies", category: "Administration" },
  { id: "divisions", name: "Divisions", category: "Administration" },
  { id: "users", name: "User Management", category: "Administration" },
  
  // Reports & Others
  { id: "reports", name: "Reports", category: "Reports" },
  { id: "custom-reports", name: "Custom Reports", category: "Reports" },
  { id: "help", name: "Help Center", category: "Support" },
  { id: "video-help", name: "Video Tutorials", category: "Support" },
  { id: "settings", name: "Settings", category: "Configuration" },
];

const ROLE_OPTIONS = [
  { value: "admin", label: "Administrator" },
  { value: "manager", label: "Manager" },
  { value: "accountant", label: "Accountant" },
  { value: "sales", label: "Sales Executive" },
  { value: "purchase", label: "Purchase Officer" },
  { value: "dataentry", label: "Data Entry Operator" },
  { value: "auditor", label: "Auditor" },
  { value: "custom", label: "Custom" },
];

const DEPARTMENTS = [
  "Accounts",
  "Sales",
  "Purchase",
  "Inventory",
  "Admin",
  "IT",
  "HR",
  "Operations",
];

const SECURITY_QUESTIONS = [
  "What is your mother's maiden name?",
  "What was the name of your first pet?",
  "What city were you born in?",
  "What is your favorite book?",
  "What was your first car?",
];

// Mock companies and divisions
const COMPANIES = [
  { id: "COMP-001", displayName: "ABC Industries Ltd" },
  { id: "COMP-002", displayName: "XYZ Trading Company" },
  { id: "COMP-003", displayName: "PQR Manufacturing Pvt Ltd" },
];

const DIVISIONS = [
  { id: "DIV-001", displayName: "Head Office" },
  { id: "DIV-002", displayName: "Branch Office 1" },
  { id: "DIV-003", displayName: "Branch Office 2" },
  { id: "DIV-004", displayName: "Warehouse" },
];

export function UserForm({
  user,
  onSave,
  onCancel,
}: UserFormProps) {
  const isEdit = Boolean(user);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [permissions, setPermissions] = useState<
    ModulePermission[]
  >([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({
    defaultValues: user || {
      username: "",
      email: "",
      fullName: "",
      name: "",
      role: "user",
      phone: "",
      department: "",
      isActive: true,
      companies: [],
      divisions: [],
      securityQuestion: "",
      password: "",
      confirmPassword: "",
      permissions: [],
    },
  });

  const isActive = watch("isActive");
  const role = watch("role");
  const selectedCompanies = watch("companies") || [];
  const selectedDivisions = watch("divisions") || [];
  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  // Initialize permissions
  useEffect(() => {
    if (user && user.permissions) {
      setPermissions(user.permissions);
    } else {
      const initialPermissions = ALL_MODULES.map((module) => ({
        moduleId: module.id,
        moduleName: module.name,
        canAdd: false,
        canModify: false,
        canDelete: false,
        canPrint: false,
      }));
      setPermissions(initialPermissions);
    }
  }, [user]);

  // Apply role-based default permissions
  const applyRoleDefaults = (selectedRole: string) => {
    let defaultPermissions = [...permissions];

    switch (selectedRole) {
      case "admin":
        defaultPermissions = defaultPermissions.map((p) => ({
          ...p,
          canAdd: true,
          canModify: true,
          canDelete: true,
          canPrint: true,
        }));
        break;

      case "accountant":
        defaultPermissions = defaultPermissions.map((p) => {
          const module = ALL_MODULES.find(
            (m) => m.id === p.moduleId,
          );
          const isAdmin = module?.category === "Administration";
          const isMaster = module?.category === "Masters";
          return {
            ...p,
            canAdd: !isAdmin,
            canModify: !isAdmin,
            canDelete: !isAdmin && !isMaster,
            canPrint: true,
          };
        });
        break;

      case "manager":
        defaultPermissions = defaultPermissions.map((p) => {
          const module = ALL_MODULES.find(
            (m) => m.id === p.moduleId,
          );
          const isAdmin = module?.category === "Administration";
          return {
            ...p,
            canAdd: !isAdmin,
            canModify: !isAdmin,
            canDelete: false,
            canPrint: true,
          };
        });
        break;

      case "sales":
        defaultPermissions = defaultPermissions.map((p) => {
          const module = ALL_MODULES.find(
            (m) => m.id === p.moduleId,
          );
          const isSales = module?.category === "Sales";
          return {
            ...p,
            canAdd: isSales || p.moduleId === "customers",
            canModify: isSales || p.moduleId === "customers",
            canDelete: false,
            canPrint: isSales || p.moduleId === "dashboard",
          };
        });
        break;

      case "purchase":
        defaultPermissions = defaultPermissions.map((p) => {
          const module = ALL_MODULES.find(
            (m) => m.id === p.moduleId,
          );
          const isPurchase = module?.category === "Purchase";
          return {
            ...p,
            canAdd: isPurchase || p.moduleId === "suppliers",
            canModify: isPurchase || p.moduleId === "suppliers",
            canDelete: false,
            canPrint: isPurchase || p.moduleId === "dashboard",
          };
        });
        break;

      case "dataentry":
        defaultPermissions = defaultPermissions.map((p) => ({
          ...p,
          canAdd:
            p.moduleId !== "settings" && p.moduleId !== "users",
          canModify:
            p.moduleId !== "settings" && p.moduleId !== "users",
          canDelete: false,
          canPrint: p.moduleId === "dashboard",
        }));
        break;

      case "auditor":
        defaultPermissions = defaultPermissions.map((p) => ({
          ...p,
          canAdd: false,
          canModify: false,
          canDelete: false,
          canPrint: true,
        }));
        break;

      default:
        // Custom - keep existing permissions
        break;
    }

    setPermissions(defaultPermissions);
  };

  const togglePermission = (
    moduleId: string,
    permission: keyof Omit<
      ModulePermission,
      "moduleId" | "moduleName"
    >,
  ) => {
    setPermissions((prev) =>
      prev.map((p) =>
        p.moduleId === moduleId
          ? { ...p, [permission]: !p[permission] }
          : p,
      ),
    );
  };

  const toggleAllForModule = (
    moduleId: string,
    value: boolean,
  ) => {
    setPermissions((prev) =>
      prev.map((p) =>
        p.moduleId === moduleId
          ? {
              ...p,
              canAdd: value,
              canModify: value,
              canDelete: value,
              canPrint: value,
            }
          : p,
      ),
    );
  };

  const toggleAllModules = (
    permission: keyof Omit<
      ModulePermission,
      "moduleId" | "moduleName"
    >,
    value: boolean,
  ) => {
    setPermissions((prev) =>
      prev.map((p) => ({ ...p, [permission]: value })),
    );
  };

  const handleFormSubmit = (data: UserFormData) => {
    // Validation
    if (!isEdit && password !== confirmPassword) {
      return;
    }

    if (!isEdit && (!password || password.length < 8)) {
      return;
    }

    if (selectedCompanies.length === 0) {
      return;
    }

    if (selectedDivisions.length === 0) {
      return;
    }

    onSave({
      ...data,
      name: data.fullName || data.name,
      permissions,
    });
  };

  const toggleCompany = (companyId: string) => {
    const current = selectedCompanies || [];
    if (current.includes(companyId)) {
      setValue(
        "companies",
        current.filter((id) => id !== companyId),
      );
    } else {
      setValue("companies", [...current, companyId]);
    }
  };

  const toggleDivision = (divisionId: string) => {
    const current = selectedDivisions || [];
    if (current.includes(divisionId)) {
      setValue(
        "divisions",
        current.filter((id) => id !== divisionId),
      );
    } else {
      setValue("divisions", [...current, divisionId]);
    }
  };

  // Group permissions by category
  const groupedPermissions = ALL_MODULES.reduce(
    (acc, module) => {
      if (!acc[module.category]) {
        acc[module.category] = [];
      }
      const permission = permissions.find(
        (p) => p.moduleId === module.id,
      );
      if (permission) {
        acc[module.category].push(permission);
      }
      return acc;
    },
    {} as Record<string, ModulePermission[]>,
  );

  const getRoleBadge = (userRole: string) => {
    const roleConfig: Record<
      string,
      { variant: any; label: string }
    > = {
      admin: { variant: "destructive", label: "Administrator" },
      manager: { variant: "default", label: "Manager" },
      accountant: { variant: "default", label: "Accountant" },
      sales: { variant: "secondary", label: "Sales" },
      purchase: { variant: "secondary", label: "Purchase" },
      dataentry: { variant: "secondary", label: "Data Entry" },
      auditor: { variant: "outline", label: "Auditor" },
      custom: { variant: "outline", label: "Custom" },
    };
    const config = roleConfig[userRole] || roleConfig["custom"];
    return (
      <Badge variant={config.variant}>{config.label}</Badge>
    );
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-6"
    >
      {/* Header with Back Navigation and Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button type="button" variant="ghost" size="icon" onClick={onCancel}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1>{isEdit ? "Edit User" : "Create New User"}</h1>
            <p className="text-sm text-muted-foreground">
              {isEdit ? "Update user details and permissions" : "Add a new user to the system"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {getRoleBadge(role)}
          {isActive ? (
            <Badge variant="default" className="bg-green-600">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Active
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-gray-500 text-white">
              <XCircle className="h-3 w-3 mr-1" />
              Inactive
            </Badge>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting
              ? "Saving..."
              : isEdit
                ? "Update User"
                : "Create User"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">
            Basic Information
          </TabsTrigger>
          <TabsTrigger value="access">
            Access Control
          </TabsTrigger>
          <TabsTrigger value="permissions">
            Module Permissions
          </TabsTrigger>
        </TabsList>

        {/* Basic Information Tab */}
        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                User Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    {...register("fullName", {
                      required: "Full name is required",
                    })}
                    placeholder="Enter full name"
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username">Username *</Label>
                  <Input
                    id="username"
                    {...register("username", {
                      required: "Username is required",
                    })}
                    placeholder="Enter username"
                    disabled={isEdit}
                  />
                  {errors.username && (
                    <p className="text-sm text-destructive">
                      {errors.username.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value:
                          /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    placeholder="user@example.com"
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    {...register("phone")}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Role & Department</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">User Role *</Label>
                  <Controller
                    control={control}
                    name="role"
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={(value) => {
                          field.onChange(value);
                          if (value !== "custom") {
                            applyRoleDefaults(value);
                          }
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ROLE_OPTIONS.map((r) => (
                            <SelectItem
                              key={r.value}
                              value={r.value}
                            >
                              {r.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {role && role !== "custom" && (
                    <Alert>
                      <AlertDescription className="text-xs">
                        Default permissions have been applied
                        for this role. You can customize them in
                        the Permissions tab.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Controller
                    control={control}
                    name="department"
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {DEPARTMENTS.map((dept) => (
                            <SelectItem key={dept} value={dept}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">
                    {isEdit
                      ? "New Password (leave blank to keep current)"
                      : "Password *"}
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      {...register("password", {
                        required: !isEdit
                          ? "Password is required"
                          : false,
                        minLength: {
                          value: 8,
                          message:
                            "Password must be at least 8 characters",
                        },
                      })}
                      placeholder="Enter password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-destructive">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      {...register("confirmPassword")}
                      placeholder="Confirm password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword,
                        )
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  {password &&
                    confirmPassword &&
                    password !== confirmPassword && (
                      <p className="text-sm text-destructive">
                        Passwords do not match
                      </p>
                    )}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="securityQuestion">
                    Security Question *
                  </Label>
                  <Controller
                    control={control}
                    name="securityQuestion"
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a security question" />
                        </SelectTrigger>
                        <SelectContent>
                          {SECURITY_QUESTIONS.map(
                            (question) => (
                              <SelectItem
                                key={question}
                                value={question}
                              >
                                {question}
                              </SelectItem>
                            ),
                          )}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <Label
                    htmlFor="isActive"
                    className="cursor-pointer"
                  >
                    Account Status
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {isActive
                      ? "User can login and access the system"
                      : "User account is disabled"}
                  </p>
                </div>
                <Switch
                  id="isActive"
                  checked={isActive}
                  onCheckedChange={(checked) =>
                    setValue("isActive", checked)
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Access Control Tab */}
        <TabsContent value="access" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Company Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Select which companies this user can access
              </p>

              <div className="space-y-2">
                {COMPANIES.map((company) => (
                  <div
                    key={company.id}
                    className="flex items-center space-x-2"
                  >
                    <Checkbox
                      id={`company-${company.id}`}
                      checked={selectedCompanies.includes(
                        company.id,
                      )}
                      onCheckedChange={() =>
                        toggleCompany(company.id)
                      }
                    />
                    <Label
                      htmlFor={`company-${company.id}`}
                      className="cursor-pointer"
                    >
                      {company.displayName}
                    </Label>
                  </div>
                ))}
              </div>
              {selectedCompanies.length === 0 && (
                <p className="text-sm text-destructive">
                  Please select at least one company
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Division Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Select which divisions this user can access
              </p>

              <div className="space-y-2">
                {DIVISIONS.map((division) => (
                  <div
                    key={division.id}
                    className="flex items-center space-x-2"
                  >
                    <Checkbox
                      id={`division-${division.id}`}
                      checked={selectedDivisions.includes(
                        division.id,
                      )}
                      onCheckedChange={() =>
                        toggleDivision(division.id)
                      }
                    />
                    <Label
                      htmlFor={`division-${division.id}`}
                      className="cursor-pointer"
                    >
                      {division.displayName}
                    </Label>
                  </div>
                ))}
              </div>
              {selectedDivisions.length === 0 && (
                <p className="text-sm text-destructive">
                  Please select at least one division
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Module Permissions Tab */}
        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Module Permissions</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Configure granular permissions for each
                    module
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toggleAllModules("canAdd", true)
                    }
                  >
                    Allow All Add
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toggleAllModules("canModify", true)
                    }
                  >
                    Allow All Modify
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toggleAllModules("canDelete", true)
                    }
                  >
                    Allow All Delete
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toggleAllModules("canPrint", true)
                    }
                  >
                    Allow All Print
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {Object.entries(groupedPermissions).map(
                ([category, categoryPermissions]) => (
                  <div key={category} className="space-y-3">
                    <h4 className="font-medium text-sm text-primary border-b pb-2">
                      {category}
                    </h4>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Module</TableHead>
                            <TableHead className="text-center">
                              Add
                            </TableHead>
                            <TableHead className="text-center">
                              Modify
                            </TableHead>
                            <TableHead className="text-center">
                              Delete
                            </TableHead>
                            <TableHead className="text-center">
                              Print
                            </TableHead>
                            <TableHead className="text-center">
                              All
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {categoryPermissions.map(
                            (permission) => (
                              <TableRow
                                key={permission.moduleId}
                              >
                                <TableCell className="font-medium">
                                  {permission.moduleName}
                                </TableCell>
                                <TableCell className="text-center">
                                  <Checkbox
                                    checked={permission.canAdd}
                                    onCheckedChange={() =>
                                      togglePermission(
                                        permission.moduleId,
                                        "canAdd",
                                      )
                                    }
                                  />
                                </TableCell>
                                <TableCell className="text-center">
                                  <Checkbox
                                    checked={
                                      permission.canModify
                                    }
                                    onCheckedChange={() =>
                                      togglePermission(
                                        permission.moduleId,
                                        "canModify",
                                      )
                                    }
                                  />
                                </TableCell>
                                <TableCell className="text-center">
                                  <Checkbox
                                    checked={
                                      permission.canDelete
                                    }
                                    onCheckedChange={() =>
                                      togglePermission(
                                        permission.moduleId,
                                        "canDelete",
                                      )
                                    }
                                  />
                                </TableCell>
                                <TableCell className="text-center">
                                  <Checkbox
                                    checked={
                                      permission.canPrint
                                    }
                                    onCheckedChange={() =>
                                      togglePermission(
                                        permission.moduleId,
                                        "canPrint",
                                      )
                                    }
                                  />
                                </TableCell>
                                <TableCell className="text-center">
                                  <Checkbox
                                    checked={
                                      permission.canAdd &&
                                      permission.canModify &&
                                      permission.canDelete &&
                                      permission.canPrint
                                    }
                                    onCheckedChange={(
                                      checked,
                                    ) =>
                                      toggleAllForModule(
                                        permission.moduleId,
                                        !!checked,
                                      )
                                    }
                                  />
                                </TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                ),
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </form>
  );
}