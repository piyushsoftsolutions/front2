import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { ThemeSelector } from "./ThemeSelector";
import { NumberingSeriesEnhanced } from "./NumberingSeriesEnhanced";
import { KeyboardShortcutSettings } from "./KeyboardShortcutSettings";
import { 
  Save, 
  Building, 
  CreditCard, 
  Bell, 
  Shield, 
  Users,
  FileText,
  Palette,
  Globe,
  Mail,
  Hash,
  List,
  ShoppingCart,
  Receipt,
  Keyboard,
  Database,
  Loader2,
  Trash2,
  Printer,
  Sparkles,
  Smartphone
  Sparkles
} from "lucide-react";
import { toast } from 'sonner@2.0.3';
import { API_BASE_URL } from '../config/api';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { getLineItemsConfig, saveLineItemsConfig, defaultLineItemsConfig, migrateOldConfig } from "../utils/lineItemsConfig";
import { LineItemConfigSection } from "./LineItemConfigSection";
import { AdjustmentTypesSettings } from "../features/settings/components/AdjustmentTypesSettings";
import { AdjustmentType, DEFAULT_ADJUSTMENT_TYPES } from "../utils/adjustmentTypesConfig";
import { PrintTemplateSettings } from "../features/settings/components/PrintTemplateSettings";
import { CompanySettings } from "../features/settings/components/CompanySettings";
import { AISettings } from "../features/settings/components/AISettings";
import { PWASettings } from "./PWASettings";
import { useGetDivisionByIdQuery, useUpdateDivisionMutation } from "../features/divisions/api/divisionsApi";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { setDivision } from "../features/auth/slices/authSlice";

export function Settings() {
  const dispatch = useAppDispatch();
  const divisionDetail = useAppSelector((state) => state.auth.division);
  // const divisionDetail = localStorage.getItem("divisionDetail");
  const divisionId = divisionDetail ? divisionDetail?._id : null; 
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [invoiceReminders, setInvoiceReminders] = useState(true);
  const [paymentAlerts, setPaymentAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoBackup, setAutoBackup] = useState(true);
  const [isThemeSelectorOpen, setIsThemeSelectorOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState("blue");
  const [isSeeding, setIsSeeding] = useState(false);
  const { data: division, isLoading: isDivisionLoading } = useGetDivisionByIdQuery(divisionId, {
    skip: !divisionId, 
  });
  
  const [updateDivision, { isLoading: isUpdating }] = useUpdateDivisionMutation();

  
  // Line Items Configuration - separate for purchase and sales
  const [purchaseLineItemsConfig, setPurchaseLineItemsConfig] = useState(defaultLineItemsConfig);
  const [salesLineItemsConfig, setSalesLineItemsConfig] = useState(defaultLineItemsConfig);
  
  // Salesperson and Broker Features
  const [enableSalesperson, setEnableSalesperson] = useState();
  const [enableBroker, setEnableBroker] = useState();

  useEffect(() => {
    if (division?.features) {
      setEnableSalesperson(division.features.enableSalespersonAndCommission);
      setEnableBroker(division.features.enableBrokerAndBrokerage);

      // ✔ localStorage update bhi kar do
      localStorage.setItem("enableSalesperson", String(division.features.enableSalespersonAndCommission));
      localStorage.setItem("enableBroker", String(division.features.enableBrokerAndBrokerage));
    }
  }, [division]);
  
  // Load config from localStorage on mount
  useEffect(() => {
    migrateOldConfig(); // Migrate old single config to separate configs
    setPurchaseLineItemsConfig(getLineItemsConfig('purchase'));
    setSalesLineItemsConfig(getLineItemsConfig('sales'));
  }, []);
  
  const handlePurchaseLineItemConfigChange = (field: string, value: boolean) => {
    setPurchaseLineItemsConfig(prev => {
      const updated = {
        ...prev,
        [field]: value
      };
      saveLineItemsConfig(updated, 'purchase');
      return updated;
    });
  };
  
  const handleSalesLineItemConfigChange = (field: string, value: boolean) => {
    setSalesLineItemsConfig(prev => {
      const updated = {
        ...prev,
        [field]: value
      };
      saveLineItemsConfig(updated, 'sales');
      return updated;
    });
  };

  
  const handleSalespersonToggle = async (checked: boolean) => {
    setEnableSalesperson(checked);
    const updated = await updateDivision({
      id: division._id,
      data: {
        features: {
          ...division.features,
          enableSalespersonAndCommission: checked,
        },
      },
    }).unwrap();

    dispatch(setDivision(updated));

    localStorage.setItem("divisionDetail", JSON.stringify(updated));
    localStorage.setItem('enableSalesperson', String(checked));
  };
  
  const handleBrokerToggle = async (checked: boolean) => {
    setEnableBroker(checked);
  
    const updated = await updateDivision({
      id: division._id,
      data: {
        features: {
          ...division.features,
          enableBrokerAndBrokerage: checked,
        },
      },
    }).unwrap();

    dispatch(setDivision(updated));
    localStorage.setItem("divisionDetail", JSON.stringify(updated));
    localStorage.setItem("enableBroker", String(checked));
  };

  const handleSeedDatabase = async () => {
    if (!confirm('Are you sure you want to seed the database with dummy data? This will add test data to all entities.')) {
      return;
    }

    setIsSeeding(true);
    try {
      const token = localStorage.getItem('erpToken');
      
      const response = await fetch(
        `${API_BASE_URL}/api/seed`,
        {
          method: 'POST',
          headers: {
            'Authorization': token ? `Bearer ${token}` : '',
            'Content-Type': 'application/json',
          },
        }
      );

      // Check content-type BEFORE parsing JSON (regardless of status code)
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Seed API endpoint not available. Backend returned HTML instead of JSON. Please check if the server is running.');
      }

      // Check if response is OK
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success('Database seeded successfully! ' + Object.entries(result.counts).map(([k, v]) => `${v} ${k}`).join(', '));
      } else {
        toast.error(result.error || 'Failed to seed database');
      }
    } catch (error: any) {
      console.error('Seed error:', error);
      console.error('[Settings.tsx v1.1] Error caught and handled properly');
      toast.error('Failed to seed database: ' + error.message);
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-medium">Settings</h2>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="company" className="space-y-6">
        <TabsList className="grid w-full grid-cols-14">
          <TabsTrigger value="company" className="flex items-center space-x-2">
            <Building className="h-4 w-4" />
            <span className="hidden sm:inline">Company</span>
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center space-x-2">
            <List className="h-4 w-4" />
            <span className="hidden sm:inline">Features</span>
          </TabsTrigger>
          <TabsTrigger value="numbering" className="flex items-center space-x-2">
            <Hash className="h-4 w-4" />
            <span className="hidden sm:inline">Numbering</span>
          </TabsTrigger>
          <TabsTrigger value="purchase-items" className="flex items-center space-x-2">
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Purchase</span>
          </TabsTrigger>
          <TabsTrigger value="sales-items" className="flex items-center space-x-2">
            <Receipt className="h-4 w-4" />
            <span className="hidden sm:inline">Sales</span>
          </TabsTrigger>
          <TabsTrigger value="billing" className="flex items-center space-x-2">
            <CreditCard className="h-4 w-4" />
            <span className="hidden sm:inline">Billing</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Users</span>
          </TabsTrigger>
          <TabsTrigger value="ai-assistant" className="flex items-center space-x-2">
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">AI</span>
          </TabsTrigger>
          <TabsTrigger value="pwa-offline" className="flex items-center space-x-2">
            <Smartphone className="h-4 w-4" />
            <span className="hidden sm:inline">PWA</span>
          </TabsTrigger>
          <TabsTrigger value="shortcuts" className="flex items-center space-x-2">
            <Keyboard className="h-4 w-4" />
            <span className="hidden sm:inline">Shortcuts</span>
          </TabsTrigger>
          <TabsTrigger value="preferences" className="flex items-center space-x-2">
            <Palette className="h-4 w-4" />
            <span className="hidden sm:inline">Preferences</span>
          </TabsTrigger>
          <TabsTrigger value="developer" className="flex items-center space-x-2">
            <Database className="h-4 w-4" />
            <span className="hidden sm:inline">Developer</span>
          </TabsTrigger>
          <TabsTrigger value="print-templates" className="flex items-center space-x-2">
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">Print</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="company" className="space-y-6">
          <CompanySettings />
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Sales & Purchase Features</h3>
                <p className="text-sm text-muted-foreground">
                  Enable or disable salesperson and broker features with commission/brokerage tracking
                </p>
              </div>

              <Separator />

              {/* Salesperson Feature */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-primary" />
                      <Label htmlFor="salesperson-toggle" className="text-base font-medium">
                        Salesperson & Commission
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Enable salesperson assignment in sales transactions (Invoices, Sales Orders) with commission calculation
                    </p>
                  </div>
                  <Switch
                    id="salesperson-toggle"
                    checked={enableSalesperson}
                    onCheckedChange={handleSalespersonToggle}
                  />
                </div>
                
                {enableSalesperson && (
                  <div className="ml-7 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <div className="mt-0.5">
                        <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-green-900">Salesperson Feature Enabled</p>
                        <p className="text-sm text-green-700">
                          You can now assign salespersons to sales transactions and calculate commissions. 
                          Go to <strong>Masters → Salesperson</strong> to manage salesperson records.
                        </p>
                        <div className="flex items-center space-x-4 mt-3 text-xs text-green-600">
                          <span>✓ Invoice Entry</span>
                          <span>✓ Sales Order Entry</span>
                          <span>✓ Commission Calculation</span>
                          <span>✓ Sales Reports</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              {/* Broker Feature */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-primary" />
                      <Label htmlFor="broker-toggle" className="text-base font-medium">
                        Broker & Brokerage
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Enable broker assignment in purchase transactions (Purchase Entry, Purchase Orders) with brokerage calculation
                    </p>
                  </div>
                  <Switch
                    id="broker-toggle"
                    checked={enableBroker}
                    onCheckedChange={handleBrokerToggle}
                  />
                </div>
                
                {enableBroker && (
                  <div className="ml-7 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <div className="mt-0.5">
                        <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-blue-900">Broker Feature Enabled</p>
                        <p className="text-sm text-blue-700">
                          You can now assign brokers to purchase transactions and calculate brokerage. 
                          Go to <strong>Masters → Broker</strong> to manage broker records.
                        </p>
                        <div className="flex items-center space-x-4 mt-3 text-xs text-blue-600">
                          <span>✓ Purchase Entry</span>
                          <span>✓ Purchase Order Entry</span>
                          <span>✓ Brokerage Calculation</span>
                          <span>✓ Purchase Reports</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              {/* Adjustment Types Configuration */}
              <div className="space-y-4">
                <AdjustmentTypesSettings 
                  onSave={(types) => {
                    // Save to localStorage
                    localStorage.setItem('adjustmentTypes', JSON.stringify(types));
                    toast.success('Adjustment types saved successfully');
                  }}
                  initialTypes={(() => {
                    const saved = localStorage.getItem('adjustmentTypes');
                    return saved ? JSON.parse(saved) : undefined;
                  })()}
                />
              </div>

              <Separator />

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <div className="mt-0.5">
                    <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-amber-900">Important Note</p>
                    <p className="text-sm text-amber-700 mt-1">
                      When you disable these features, salesperson/broker fields will be hidden from transaction forms. 
                      Existing records with salesperson/broker data will be preserved but not displayed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="numbering" className="space-y-6">
          <NumberingSeriesEnhanced />
        </TabsContent>

        {/* Purchase Line Items Configuration */}
        <TabsContent value="purchase-items" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Purchase Line Items Configuration</h3>
                <p className="text-sm text-muted-foreground">
                  Configure which fields are visible and required in purchase transaction line items (Purchase Entry, Purchase Orders, Material Receipt Note)
                </p>
              </div>

              <Separator />

              <LineItemConfigSection
                config={purchaseLineItemsConfig}
                onConfigChange={handlePurchaseLineItemConfigChange}
                prefix="purchase"
              />

              <Separator />

              <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center space-x-2 text-blue-800">
                  <ShoppingCart className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Purchase Configuration</p>
                    <p className="text-sm text-blue-700">
                      These settings apply to Purchase Entry, Purchase Orders, and Material Receipt Note
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Sales Line Items Configuration */}
        <TabsContent value="sales-items" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Sales Line Items Configuration</h3>
                <p className="text-sm text-muted-foreground">
                  Configure which fields are visible and required in sales transaction line items (Sales Invoices, Sales Orders, Outward Challan)
                </p>
              </div>

              <Separator />

              <LineItemConfigSection
                config={salesLineItemsConfig}
                onConfigChange={handleSalesLineItemConfigChange}
                prefix="sales"
              />

              <Separator />

              <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-2 text-green-800">
                  <Receipt className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Sales Configuration</p>
                    <p className="text-sm text-green-700">
                      These settings apply to Sales Invoices, Sales Orders, and Outward Challan
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Billing & Payment Settings</h3>
                <p className="text-sm text-muted-foreground">Configure payment terms and billing preferences</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="payment-terms">Default Payment Terms (days)</Label>
                  <Input id="payment-terms" type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="late-fee">Late Fee Percentage</Label>
                  <Input id="late-fee" type="number" defaultValue="1.5" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="credit-limit">Default Credit Limit</Label>
                  <Input id="credit-limit" type="number" defaultValue="50000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="discount-limit">Maximum Discount %</Label>
                  <Input id="discount-limit" type="number" defaultValue="10" />
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-4">Payment Methods</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-5 w-5" />
                      <div>
                        <p className="font-medium">Bank Transfer</p>
                        <p className="text-sm text-muted-foreground">Direct bank transfer</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-5 w-5" />
                      <div>
                        <p className="font-medium">Credit Card</p>
                        <p className="text-sm text-muted-foreground">Visa, Mastercard, American Express</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-5 w-5" />
                      <div>
                        <p className="font-medium">Cash Payments</p>
                        <p className="text-sm text-muted-foreground">Accept cash payments</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-5 w-5" />
                      <div>
                        <p className="font-medium">UPI/Digital Wallets</p>
                        <p className="text-sm text-muted-foreground">UPI, Paytm, PhonePe, Google Pay</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-4">Tax Configuration</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="default-tax">Default Tax Rate (%)</Label>
                    <Input id="default-tax" type="number" defaultValue="18" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tax-type">Tax Type</Label>
                    <Input id="tax-type" defaultValue="GST" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="flex items-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Notification Preferences</h3>
                <p className="text-sm text-muted-foreground">Choose how you want to be notified about important events</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch 
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive push notifications in your browser</p>
                  </div>
                  <Switch 
                    checked={pushNotifications}
                    onCheckedChange={setPushNotifications}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Invoice Reminders</Label>
                    <p className="text-sm text-muted-foreground">Get notified about upcoming invoice due dates</p>
                  </div>
                  <Switch 
                    checked={invoiceReminders}
                    onCheckedChange={setInvoiceReminders}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Payment Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified when payments are received</p>
                  </div>
                  <Switch 
                    checked={paymentAlerts}
                    onCheckedChange={setPaymentAlerts}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Weekly Reports</Label>
                    <p className="text-sm text-muted-foreground">Receive weekly financial summary reports</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="flex items-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Security Settings</h3>
                <p className="text-sm text-muted-foreground">Manage your account security and access controls</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Password</h4>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                    <Button variant="outline">Update Password</Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Security Options</h4>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Two-Factor Authentication</Label>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                    </div>
                    <Button variant="outline">Enable</Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Automatic Backup</Label>
                      <p className="text-sm text-muted-foreground">Automatically backup your data daily</p>
                    </div>
                    <Switch 
                      checked={autoBackup}
                      onCheckedChange={setAutoBackup}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Session Timeout</Label>
                      <p className="text-sm text-muted-foreground">Automatically log out after 30 minutes of inactivity</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="flex items-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">User Management</h3>
                  <p className="text-sm text-muted-foreground">Manage team members and their access permissions</p>
                </div>
                <Button>Invite User</Button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">
                      JD
                    </div>
                    <div>
                      <p className="font-medium">John Doe</p>
                      <p className="text-sm text-muted-foreground">john@acmebusiness.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge>Admin</Badge>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-medium">
                      JS
                    </div>
                    <div>
                      <p className="font-medium">Jane Smith</p>
                      <p className="text-sm text-muted-foreground">jane@acmebusiness.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">Accountant</Badge>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-muted text-muted-foreground flex items-center justify-center font-medium">
                      MB
                    </div>
                    <div>
                      <p className="font-medium">Mike Brown</p>
                      <p className="text-sm text-muted-foreground">mike@acmebusiness.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">Viewer</Badge>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="ai-assistant" className="space-y-6">
          <AISettings />
        </TabsContent>

        <TabsContent value="pwa-offline" className="space-y-6">
          <PWASettings />
        </TabsContent>

        <TabsContent value="shortcuts" className="space-y-6">
          <KeyboardShortcutSettings />
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Application Preferences</h3>
                <p className="text-sm text-muted-foreground">Customize your application appearance and behavior</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">Use dark theme for the application</p>
                  </div>
                  <Switch 
                    checked={darkMode}
                    onCheckedChange={setDarkMode}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Language</Label>
                  <Input defaultValue="English" />
                </div>

                <div className="space-y-2">
                  <Label>Currency</Label>
                  <Input defaultValue="USD ($)" />
                </div>

                <div className="space-y-2">
                  <Label>Date Format</Label>
                  <Input defaultValue="MM/DD/YYYY" />
                </div>

                <div className="space-y-2">
                  <Label>Time Zone</Label>
                  <Input defaultValue="Eastern Time (ET)" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Color Theme</Label>
                    <p className="text-sm text-muted-foreground">Choose your preferred color scheme</p>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsThemeSelectorOpen(true)}
                    className="flex items-center space-x-2"
                  >
                    <Palette className="h-4 w-4" />
                    <span>Choose Theme</span>
                  </Button>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Compact View</Label>
                    <p className="text-sm text-muted-foreground">Show more data in tables and lists</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Show Tutorial Tips</Label>
                    <p className="text-sm text-muted-foreground">Display helpful tips throughout the application</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="flex items-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="developer" className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Developer Tools</h3>
                <p className="text-sm text-muted-foreground">Tools for testing and development</p>
              </div>
              
              <Separator />

              <div className="space-y-4">
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <div className="mt-0.5">
                      <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-amber-900">Testing Environment Only</p>
                      <p className="text-sm text-amber-700 mt-1">
                        These tools are for development and testing purposes. Use with caution in production environments.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label className="text-base font-medium">Database Seeding</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Populate the database with comprehensive dummy data for testing all features
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg space-y-3">
                    <div className="text-sm text-muted-foreground">
                      This will create sample data for:
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      <div>✓ 5 Users</div>
                      <div>✓ 3 Companies</div>
                      <div>✓ 6 Divisions</div>
                      <div>✓ 15 Customers</div>
                      <div>✓ 10 Suppliers</div>
                      <div>✓ 20 Products</div>
                      <div>✓ 15 Accounts</div>
                      <div>✓ 8 Groups</div>
                      <div>✓ 10 Categories</div>
                      <div>✓ 5 Brokers</div>
                      <div>✓ 8 Salespersons</div>
                      <div>✓ 5 Transport</div>
                      <div>✓ 8 Trucks</div>
                      <div>✓ 5 TDS Entries</div>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Click the button below to seed the database
                      </div>
                      <Button
                        onClick={handleSeedDatabase}
                        disabled={isSeeding}
                        className="saffron-gradient"
                      >
                        {isSeeding ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Seeding...
                          </>
                        ) : (
                          <>
                            <Database className="h-4 w-4 mr-2" />
                            Seed Database
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <div>
                    <Label className="text-base font-medium">Manual Data Sync</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Manually sync data between local storage and Node.js backend server
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg space-y-3">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                      <div className="text-sm text-blue-900 space-y-2">
                        <div className="flex items-start space-x-2">
                          <Database className="h-4 w-4 mt-0.5 text-blue-600" />
                          <div>
                            <p className="font-medium">Backend URL:</p>
                            <code className="text-xs bg-blue-100 px-2 py-1 rounded">{API_BASE_URL}</code>
                          </div>
                        </div>
                        <p className="text-xs">Auto-sync is <strong>DISABLED</strong>. Click "Sync Now" to manually sync data with your backend server.</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Pushes local changes and pulls server data
                      </div>
                      <Button
                        onClick={async () => {
                          const { syncService } = await import('../services/syncService');
                          syncService.forceSyncNow();
                        }}
                        className="saffron-gradient"
                      >
                        <Database className="h-4 w-4 mr-2" />
                        Sync Now
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  <div>
                    <Label className="text-base font-medium">Guest Mode Access</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Quick access for testing without authentication
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="mt-0.5">
                        <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-blue-900">Guest Mode Available</p>
                        <p className="text-sm text-blue-700 mt-1">
                          On the login page, click "Enter Guest Mode (Full Access)" to instantly access the system with administrator privileges. No password required!
                        </p>
                        <div className="mt-2 text-xs text-blue-600">
                          Perfect for demos, testing, and exploring features without creating an account.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  <div>
                    <Label className="text-base font-medium">Sample Login Credentials</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Use these credentials to login and test different user roles (requires seeding)
                    </p>
                  </div>

                  <div className="grid gap-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">Administrator</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Email: admin@shreemangal.com | Password: admin123
                          </p>
                        </div>
                        <Badge variant="default">Full Access</Badge>
                      </div>
                    </div>

                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">Accountant</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Email: accounts@shreemangal.com | Password: accounts123
                          </p>
                        </div>
                        <Badge variant="secondary">Limited Access</Badge>
                      </div>
                    </div>

                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">Sales Manager</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Email: sales@shreemangal.com | Password: sales123
                          </p>
                        </div>
                        <Badge variant="secondary">Limited Access</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="print-templates" className="space-y-6">
          <PrintTemplateSettings />
        </TabsContent>
      </Tabs>

      {/* Theme Selector Modal */}
      <ThemeSelector
        isOpen={isThemeSelectorOpen}
        onClose={() => setIsThemeSelectorOpen(false)}
        onThemeChange={setCurrentTheme}
        currentTheme={currentTheme}
      />
    </div>
  );
}