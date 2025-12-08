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
  Info,
  Calculator
} from "lucide-react";

interface ImportPurchaseDocumentationProps {
  onClose?: () => void;
}

export function ImportPurchaseDocumentation({ onClose }: ImportPurchaseDocumentationProps) {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
            <Ship className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Import Purchase Documentation</h1>
            <p className="text-muted-foreground">
              Comprehensive guide for importing goods and creating purchase entries in India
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
            <Info className="h-5 w-5 text-purple-600" />
            <span>Import Purchase Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Import purchases involve procuring goods or services from foreign suppliers. These 
            transactions require specific documentation for customs clearance, duty payment, and 
            GST compliance under the Indian import regulations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
              <CreditCard className="h-5 w-5 text-purple-600 mb-2" />
              <h4 className="font-medium text-purple-800">IGST Applicable</h4>
              <p className="text-sm text-purple-700">Integrated GST on imported goods and services</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
              <Calculator className="h-5 w-5 text-orange-600 mb-2" />
              <h4 className="font-medium text-orange-800">Customs Duty</h4>
              <p className="text-sm text-orange-700">Various duties based on goods classification</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Shield className="h-5 w-5 text-blue-600 mb-2" />
              <h4 className="font-medium text-blue-800">Documentation</h4>
              <p className="text-sm text-blue-700">Extensive paperwork for customs clearance</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Required Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-primary" />
            <span>Essential Import Documents</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pre-Shipment Documents */}
            <div className="space-y-4">
              <h4 className="font-medium text-primary">Pre-Shipment Documents</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                  <div>
                    <span className="font-medium">Purchase Order</span>
                    <p className="text-sm text-muted-foreground">Contract with foreign supplier</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                  <div>
                    <span className="font-medium">Proforma Invoice</span>
                    <p className="text-sm text-muted-foreground">Quotation from supplier</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                  <div>
                    <span className="font-medium">Import License</span>
                    <p className="text-sm text-muted-foreground">If required for specific goods</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Post-Shipment Documents */}
            <div className="space-y-4">
              <h4 className="font-medium text-primary">Post-Shipment Documents</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                  <div>
                    <span className="font-medium">Commercial Invoice</span>
                    <p className="text-sm text-muted-foreground">Final invoice from supplier</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                  <div>
                    <span className="font-medium">Bill of Lading/AWB</span>
                    <p className="text-sm text-muted-foreground">Transport document</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                  <div>
                    <span className="font-medium">Packing List</span>
                    <p className="text-sm text-muted-foreground">Details of packed goods</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customs Clearance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-orange-600" />
            <span>Customs Clearance Process</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium">Key Documents:</h5>
              <div className="space-y-2">
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Bill of Entry</span>
                  <p className="text-xs text-muted-foreground">Customs declaration document</p>
                </div>
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Certificate of Origin</span>
                  <p className="text-xs text-muted-foreground">Country of manufacture certificate</p>
                </div>
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Import Declaration</span>
                  <p className="text-xs text-muted-foreground">ICEGATE filing</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h5 className="font-medium">Process Steps:</h5>
              <div className="text-sm space-y-1">
                <p>1. File Bill of Entry online (ICEGATE)</p>
                <p>2. Submit documents to customs</p>
                <p>3. Customs examination (if required)</p>
                <p>4. Duty assessment and payment</p>
                <p>5. Out of Charge (OOC) order</p>
                <p>6. Goods clearance from port/airport</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Duty Structure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            <span>Import Duty Structure</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium">Types of Duties:</h5>
              <div className="space-y-2">
                <div className="p-3 border rounded-lg">
                  <h6 className="font-medium">Basic Customs Duty (BCD)</h6>
                  <p className="text-sm text-muted-foreground">
                    Primary duty on imported goods (varies by HSN code)
                  </p>
                </div>
                <div className="p-3 border rounded-lg">
                  <h6 className="font-medium">Social Welfare Surcharge</h6>
                  <p className="text-sm text-muted-foreground">
                    10% on aggregate of all duties except IGST
                  </p>
                </div>
                <div className="p-3 border rounded-lg">
                  <h6 className="font-medium">IGST (Integrated GST)</h6>
                  <p className="text-sm text-muted-foreground">
                    GST on imported goods (18% or applicable rate)
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h5 className="font-medium">Calculation Example:</h5>
              <div className="p-3 bg-gray-50 rounded-lg text-sm">
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>CIF Value:</span>
                    <span>$1,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>BCD (10%):</span>
                    <span>₹832 (on ₹8,320)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SWS (10%):</span>
                    <span>₹83.20</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Assessable Value:</span>
                    <span>₹9,235.20</span>
                  </div>
                  <div className="flex justify-between">
                    <span>IGST (18%):</span>
                    <span>₹1,662.34</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Duty:</span>
                    <span>₹2,577.54</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* GST on Imports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5 text-green-600" />
            <span>GST on Imports</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-800">IGST Input Credit</span>
            </div>
            <p className="text-sm text-green-700">
              IGST paid on imports can be claimed as input tax credit, provided the imported 
              goods are used for business purposes and proper documentation is maintained.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h5 className="font-medium">Benefits:</h5>
              <ul className="text-sm space-y-1">
                <li>• Full IGST input credit available</li>
                <li>• No dual taxation (central + state)</li>
                <li>• Seamless credit chain</li>
                <li>• Electronic credit in GSTR-3B</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h5 className="font-medium">Documentation:</h5>
              <ul className="text-sm space-y-1">
                <li>• Bill of Entry with IGST details</li>
                <li>• Bank payment receipts</li>
                <li>• ICEGATE transaction status</li>
                <li>• Customs clearance documents</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="h-5 w-5 text-purple-600" />
            <span>Import Payment Methods</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium">Popular Methods:</h5>
              <div className="space-y-2">
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Letter of Credit (LC)</span>
                  <p className="text-xs text-muted-foreground">Bank-backed payment guarantee</p>
                </div>
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Documents Against Payment</span>
                  <p className="text-xs text-muted-foreground">Payment on document presentation</p>
                </div>
                <div className="p-2 border rounded">
                  <span className="font-medium text-sm">Advance Payment</span>
                  <p className="text-xs text-muted-foreground">Payment before goods shipment</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h5 className="font-medium">FEMA Compliance:</h5>
              <div className="text-sm space-y-1">
                <p>• Import payments within prescribed limits</p>
                <p>• Bank reporting for transactions &gt; $10,000</p>
                <p>• Advance payment restrictions</p>
                <p>• Trade credit regulations</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Common Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <span>Common Import Issues & Solutions</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium text-red-700">Common Problems:</h5>
              <div className="space-y-2 text-sm">
                <p>• Incorrect HSN classification</p>
                <p>• Missing or incorrect documents</p>
                <p>• Valuation disputes</p>
                <p>• Detention by customs</p>
                <p>• FSSAI/BIS approvals missing</p>
              </div>
            </div>
            <div className="space-y-3">
              <h5 className="font-medium text-green-700">Solutions:</h5>
              <div className="space-y-2 text-sm">
                <p>• Verify HSN codes beforehand</p>
                <p>• Complete documentation checklist</p>
                <p>• Use experienced customs broker</p>
                <p>• Maintain proper records</p>
                <p>• Obtain required certifications</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          <strong>Note:</strong> Import regulations and procedures are subject to frequent changes. 
          Always consult with licensed customs brokers, chartered accountants, or trade consultants 
          for current requirements. Duty rates and classifications may vary based on trade agreements, 
          country of origin, and specific product categories.
        </p>
      </div>
    </div>
  );
}