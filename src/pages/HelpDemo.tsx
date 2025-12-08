import { useState } from "react";
import { HelpCenter } from "../components/HelpCenter";
import { ContextualHelp } from "../components/ContextualHelp";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";
import {
  HelpCircle,
  ArrowLeft,
  Save,
  FileText,
  ShoppingCart,
  Package,
  Receipt,
  Settings,
  BarChart,
} from "lucide-react";

export function HelpDemo() {
  const [showFullHelp, setShowFullHelp] = useState(false);

  if (showFullHelp) {
    return (
      <div>
        <Button
          variant="outline"
          onClick={() => setShowFullHelp(false)}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Demo
        </Button>
        <HelpCenter />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Help System Demo 🎉</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Click the help icons (?) to see contextual help, or view the full Help Center
        </p>
      </div>

      {/* Full Help Center */}
      <Card className="border-orange-300 bg-gradient-to-r from-orange-50 to-amber-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <HelpCircle className="h-6 w-6 text-orange-600" />
            <span>Full Help Center</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            The complete help center with search, FAQs, troubleshooting, workflows, glossary, and feature descriptions.
          </p>
          <div className="flex gap-2">
            <Button onClick={() => setShowFullHelp(true)} className="bg-orange-600 hover:bg-orange-700">
              <HelpCircle className="mr-2 h-4 w-4" />
              Open Help Center
            </Button>
            <Badge variant="outline" className="px-3 flex items-center">
              Press F1 anytime
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Contextual Help Examples */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Contextual Help in Action</h2>
        <p className="text-muted-foreground mb-6">
          Each module has its own contextual help with quick tips, common issues, and relevant workflows.
          Click the [?] icon in any card below to see module-specific help.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Invoice Form Demo */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span>Create Invoice</span>
                </CardTitle>
                <ContextualHelp module="invoice" variant="icon" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Customer</Label>
                <Input placeholder="Select customer..." disabled />
              </div>
              <div>
                <Label>Invoice Date</Label>
                <Input type="date" disabled />
              </div>
              <div>
                <Label>Invoice Number</Label>
                <Input placeholder="INV-001" disabled />
              </div>
              <Button disabled className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Save Invoice
              </Button>
              <div className="text-sm text-muted-foreground">
                👆 Click the [?] icon in the header to see Invoice help
              </div>
            </CardContent>
          </Card>

          {/* Purchase Form Demo */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-green-600" />
                  <span>Record Purchase</span>
                </CardTitle>
                <ContextualHelp module="purchase" variant="icon" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Supplier</Label>
                <Input placeholder="Select supplier..." disabled />
              </div>
              <div>
                <Label>Bill Number</Label>
                <Input placeholder="SUPP-001" disabled />
              </div>
              <div>
                <Label>Bill Date</Label>
                <Input type="date" disabled />
              </div>
              <Button disabled className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Save Purchase
              </Button>
              <div className="text-sm text-muted-foreground">
                👆 Click the [?] icon to see Purchase help
              </div>
            </CardContent>
          </Card>

          {/* Voucher Form Demo */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Receipt className="h-5 w-5 text-purple-600" />
                  <span>Payment Voucher</span>
                </CardTitle>
                <ContextualHelp module="voucher" variant="icon" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Voucher Date</Label>
                <Input type="date" disabled />
              </div>
              <div>
                <Label>Credit Account</Label>
                <Input placeholder="Bank Account" disabled />
              </div>
              <div>
                <Label>Debit Account</Label>
                <Input placeholder="Expense Account" disabled />
              </div>
              <Button disabled className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Save Voucher
              </Button>
              <div className="text-sm text-muted-foreground">
                👆 Click the [?] icon to see Voucher help
              </div>
            </CardContent>
          </Card>

          {/* Sales Order Demo */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-orange-600" />
                  <span>Sales Order</span>
                </CardTitle>
                <ContextualHelp module="salesOrder" variant="icon" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Customer</Label>
                <Input placeholder="Select customer..." disabled />
              </div>
              <div>
                <Label>Order Date</Label>
                <Input type="date" disabled />
              </div>
              <div>
                <Label>Expected Delivery</Label>
                <Input type="date" disabled />
              </div>
              <Button disabled className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Save Order
              </Button>
              <div className="text-sm text-muted-foreground">
                👆 Click the [?] icon to see Sales Order help
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator />

      {/* Other Modules */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Other Module Help</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">Product Master</h3>
                <ContextualHelp module="products" variant="icon" />
              </div>
              <p className="text-sm text-muted-foreground">
                Help with creating and managing products, HSN codes, GST rates, and inventory settings.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">Customer Master</h3>
                <ContextualHelp module="customers" variant="icon" />
              </div>
              <p className="text-sm text-muted-foreground">
                Help with customer information, credit limits, GST numbers, and payment terms.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium flex items-center space-x-2">
                  <BarChart className="h-4 w-4" />
                  <span>Reports</span>
                </h3>
                <ContextualHelp module="reports" variant="icon" />
              </div>
              <p className="text-sm text-muted-foreground">
                Help with Trial Balance, P&L, Balance Sheet, and outstanding reports.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium flex items-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </h3>
                <ContextualHelp module="settings" variant="icon" />
              </div>
              <p className="text-sm text-muted-foreground">
                Help with auto-numbering, financial year, line items configuration, and permissions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator />

      {/* Instructions */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle>How to Use the Help System</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium">1. Full Help Center</h4>
            <p className="text-sm text-muted-foreground">
              Click the "Open Help Center" button above or press <kbd className="px-2 py-1 bg-white border rounded">F1</kbd> anytime to access the complete help system.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">2. Search Anything</h4>
            <p className="text-sm text-muted-foreground">
              In the Help Center, type any question or keyword to search across FAQs, troubleshooting, workflows, glossary, and features.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">3. Contextual Help</h4>
            <p className="text-sm text-muted-foreground">
              Click the [?] icon in any form or module to see quick tips, common issues, and relevant workflows specific to that module.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">4. Browse by Category</h4>
            <p className="text-sm text-muted-foreground">
              Use the tabs in Help Center to browse FAQs, Troubleshooting, Workflows, Glossary, or Feature Descriptions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
            <Badge variant="outline" className="justify-center py-2">📘 65+ FAQs</Badge>
            <Badge variant="outline" className="justify-center py-2">🔧 30+ Error Fixes</Badge>
            <Badge variant="outline" className="justify-center py-2">📋 24 Workflows</Badge>
            <Badge variant="outline" className="justify-center py-2">📖 200+ Terms</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Integration Code */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Code</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Add to your forms:</p>
            <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
{`import { ContextualHelp } from "../components/ContextualHelp";

// In your form header:
<ContextualHelp module="invoice" variant="icon" />

// Available modules:
// "invoice" | "purchase" | "voucher" | "salesOrder"
// "products" | "customers" | "reports" | "settings"`}
            </pre>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">Add to your routing:</p>
            <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
{`import { HelpCenter } from "./components/HelpCenter";

<Route path="/help" element={<HelpCenter />} />`}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* Final CTA */}
      <div className="text-center space-y-4 py-8">
        <h2 className="text-2xl font-semibold">Ready to Explore?</h2>
        <p className="text-muted-foreground">
          Open the full Help Center to see search, FAQs, troubleshooting guides, workflows, and more!
        </p>
        <Button onClick={() => setShowFullHelp(true)} size="lg" className="bg-orange-600 hover:bg-orange-700">
          <HelpCircle className="mr-2 h-5 w-5" />
          Open Full Help Center
        </Button>
      </div>
    </div>
  );
}
