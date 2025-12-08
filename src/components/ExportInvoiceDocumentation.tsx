import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { 
  FileText, 
  Download, 
  Ship, 
  Globe, 
  CreditCard,
  Shield,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react";

interface ExportInvoiceDocumentationProps {
  onClose?: () => void;
}

export function ExportInvoiceDocumentation({ onClose }: ExportInvoiceDocumentationProps) {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
            <Globe className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Export Invoice Documentation</h1>
            <p className="text-muted-foreground">
              Comprehensive guide for creating export invoices in compliance with Indian regulations
            </p>
          </div>
        </div>
        {onClose && (
          <Button variant="outline" onClick={onClose}>
            Close Guide
          </Button>
        )}
      </div>

      {/* Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Info className="h-5 w-5 text-blue-600" />
            <span>Export Invoice Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Export invoices are specialized commercial invoices for goods or services being shipped 
            outside India. They serve multiple purposes including customs clearance, foreign exchange 
            transactions, and compliance with export regulations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle className="h-5 w-5 text-green-600 mb-2" />
              <h4 className="font-medium text-green-800">Zero GST/Tax</h4>
              <p className="text-sm text-green-700">Export goods/services are zero-rated under GST</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <CreditCard className="h-5 w-5 text-blue-600 mb-2" />
              <h4 className="font-medium text-blue-800">Foreign Currency</h4>
              <p className="text-sm text-blue-700">Transactions in foreign currency with exchange rates</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
              <Shield className="h-5 w-5 text-orange-600 mb-2" />
              <h4 className="font-medium text-orange-800">Compliance</h4>
              <p className="text-sm text-orange-700">Requires specific documentation and declarations</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Required Fields */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-primary" />
            <span>Required Fields for Export Invoice</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-primary">Basic Invoice Information</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Invoice Type:</span>
                  <Badge variant="outline">Export Invoice</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Invoice Number:</span>
                  <span className="text-sm font-mono">EXP-INV-001</span>
                </div>
                <div className="flex justify-between">
                  <span>Currency:</span>
                  <span className="text-sm">USD, EUR, GBP, etc.</span>
                </div>
                <div className="flex justify-between">
                  <span>Exchange Rate:</span>
                  <span className="text-sm">As on invoice date</span>
                </div>
              </div>
            </div>

            {/* Shipping Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-primary">Shipping & Export Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Country of Destination:</span>
                  <span className="text-sm">Buyer's country</span>
                </div>
                <div className="flex justify-between">
                  <span>Port of Loading:</span>
                  <span className="text-sm">Indian port</span>
                </div>
                <div className="flex justify-between">
                  <span>Port of Discharge:</span>
                  <span className="text-sm">Destination port</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Terms:</span>
                  <span className="text-sm">FOB, CIF, CFR, etc.</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shipping Terms Explanation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Ship className="h-5 w-5 text-blue-600" />
            <span>Shipping Terms (Incoterms)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="p-3 border rounded-lg">
                <h5 className="font-medium">FOB (Free on Board)</h5>
                <p className="text-sm text-muted-foreground">
                  Seller delivers goods on board the vessel. Buyer pays for shipping and insurance.
                </p>
              </div>
              <div className="p-3 border rounded-lg">
                <h5 className="font-medium">CIF (Cost, Insurance & Freight)</h5>
                <p className="text-sm text-muted-foreground">
                  Seller pays for shipping and insurance until goods reach destination port.
                </p>
              </div>
              <div className="p-3 border rounded-lg">
                <h5 className="font-medium">CFR (Cost & Freight)</h5>
                <p className="text-sm text-muted-foreground">
                  Seller pays for shipping but buyer arranges insurance.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 border rounded-lg">
                <h5 className="font-medium">EXW (Ex Works)</h5>
                <p className="text-sm text-muted-foreground">
                  Buyer collects goods from seller's premises. Buyer handles all shipping.
                </p>
              </div>
              <div className="p-3 border rounded-lg">
                <h5 className="font-medium">DDP (Delivered Duty Paid)</h5>
                <p className="text-sm text-muted-foreground">
                  Seller delivers goods to buyer's location, paying all duties and taxes.
                </p>
              </div>
              <div className="p-3 border rounded-lg">
                <h5 className="font-medium">DAP (Delivered at Place)</h5>
                <p className="text-sm text-muted-foreground">
                  Seller delivers to named place but buyer pays import duties.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documentation Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-green-600" />
            <span>Export Documentation & Compliance</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <h4 className="font-medium">Required Documents:</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                <div>
                  <span className="font-medium">Export Invoice</span>
                  <p className="text-sm text-muted-foreground">Commercial invoice with all export details</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                <div>
                  <span className="font-medium">Packing List</span>
                  <p className="text-sm text-muted-foreground">Detailed list of goods being exported</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                <div>
                  <span className="font-medium">Shipping Bill</span>
                  <p className="text-sm text-muted-foreground">Customs declaration for export goods</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                <div>
                  <span className="font-medium">Bill of Lading</span>
                  <p className="text-sm text-muted-foreground">Transport document issued by carrier</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                <div>
                  <span className="font-medium">Certificate of Origin</span>
                  <p className="text-sm text-muted-foreground">Certifies the country of manufacture</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                <div>
                  <span className="font-medium">Export License</span>
                  <p className="text-sm text-muted-foreground">If required for specific goods</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* GST & Tax Implications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5 text-orange-600" />
            <span>GST & Tax Implications</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              <span className="font-medium text-orange-800">Zero-Rated Supply</span>
            </div>
            <p className="text-sm text-orange-700">
              Export of goods and services is zero-rated under GST, meaning 0% tax rate but with 
              eligibility for input tax credit refund.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h5 className="font-medium">Benefits:</h5>
              <ul className="text-sm space-y-1">
                <li>• No GST on export goods</li>
                <li>• Input tax credit refund available</li>
                <li>• Deemed export benefits</li>
                <li>• Letter of Undertaking (LUT) facility</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h5 className="font-medium">Requirements:</h5>
              <ul className="text-sm space-y-1">
                <li>• Valid export documents</li>
                <li>• Receipt of export proceeds</li>
                <li>• Compliance with export regulations</li>
                <li>• Proper documentation maintenance</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Terms */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5 text-purple-600" />
            <span>Payment Terms & Banking</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium">Payment Methods:</h5>
              <div className="space-y-2">
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Letter of Credit (LC)</span>
                  <p className="text-xs text-muted-foreground">Bank guarantee for payment</p>
                </div>
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Wire Transfer (T/T)</span>
                  <p className="text-xs text-muted-foreground">Direct bank transfer</p>
                </div>
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Documentary Collection</span>
                  <p className="text-xs text-muted-foreground">Payment against documents</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h5 className="font-medium">FEMA Compliance:</h5>
              <div className="text-sm space-y-1">
                <p>• Export proceeds realization within 9 months</p>
                <p>• Foreign Exchange Declaration (GR/SDF)</p>
                <p>• Bank Certificate for export proceeds</p>
                <p>• RBI compliance for delayed receipts</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          <strong>Note:</strong> This documentation is for guidance purposes. Always consult with your 
          chartered accountant, customs broker, or export consultant for specific requirements and 
          current regulations. Export procedures may vary based on the type of goods, destination 
          country, and applicable trade agreements.
        </p>
      </div>
    </div>
  );
}