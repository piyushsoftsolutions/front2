import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Separator } from '../../../components/ui/separator';
import { Badge } from '../../../components/ui/badge';
import { Textarea } from '../../../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../../components/ui/dialog';
import {
  Printer,
  FileText,
  Eye,
  Save,
  Upload,
  Download,
  Copy,
  Settings,
  Image as ImageIcon,
  Edit2,
  Layout,
  Check,
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface PrintTemplate {
  id: string;
  name: string;
  documentType: string;
  template: 'classic' | 'modern' | 'minimal' | 'detailed' | 'custom';
  headerHeight: number;
  footerHeight: number;
  showLogo: boolean;
  showCompanyDetails: boolean;
  showTermsConditions: boolean;
  showBankDetails: boolean;
  showSignature: boolean;
  showQRCode: boolean;
  paperSize: 'A4' | 'A5' | 'Letter' | 'Legal';
  orientation: 'portrait' | 'landscape';
  marginTop: number;
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: 'Arial' | 'Times' | 'Calibri' | 'Helvetica';
  colorScheme: 'blue' | 'green' | 'orange' | 'gray' | 'purple';
  customCSS?: string;
  customHeader?: string;
  customFooter?: string;
}

const documentTypes = [
  { id: 'sales-invoice', name: 'Sales Invoice', icon: FileText },
  { id: 'export-invoice', name: 'Export Invoice', icon: FileText },
  { id: 'purchase-order', name: 'Purchase Order', icon: FileText },
  { id: 'purchase-invoice', name: 'Purchase Invoice', icon: FileText },
  { id: 'quotation', name: 'Quotation', icon: FileText },
  { id: 'delivery-challan', name: 'Delivery Challan', icon: FileText },
  { id: 'receipt-voucher', name: 'Receipt Voucher', icon: FileText },
  { id: 'payment-voucher', name: 'Payment Voucher', icon: FileText },
  { id: 'credit-note', name: 'Credit Note', icon: FileText },
  { id: 'debit-note', name: 'Debit Note', icon: FileText },
];

const templateStyles = [
  { id: 'classic', name: 'Classic', description: 'Traditional business format with borders' },
  { id: 'modern', name: 'Modern', description: 'Clean contemporary with gradients' },
  { id: 'minimal', name: 'Minimal', description: 'Simple elegant no-frills design' },
  { id: 'detailed', name: 'Detailed', description: 'Comprehensive with all information' },
  { id: 'custom', name: 'Custom', description: 'Fully customizable template' },
];

const defaultTemplate: PrintTemplate = {
  id: '',
  name: '',
  documentType: 'sales-invoice',
  template: 'modern',
  headerHeight: 120,
  footerHeight: 80,
  showLogo: true,
  showCompanyDetails: true,
  showTermsConditions: true,
  showBankDetails: true,
  showSignature: true,
  showQRCode: false,
  paperSize: 'A4',
  orientation: 'portrait',
  marginTop: 10,
  marginBottom: 10,
  marginLeft: 10,
  marginRight: 10,
  fontSize: 'medium',
  fontFamily: 'Arial',
  colorScheme: 'blue',
};

export function PrintTemplateSettings() {
  const [selectedDocType, setSelectedDocType] = useState('sales-invoice');
  const [currentTemplate, setCurrentTemplate] = useState<PrintTemplate>(defaultTemplate);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleTemplateChange = (field: keyof PrintTemplate, value: any) => {
    setCurrentTemplate(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveTemplate = () => {
    setIsSaving(true);
    const key = `print-template-${selectedDocType}`;
    localStorage.setItem(key, JSON.stringify(currentTemplate));
    
    setTimeout(() => {
      setIsSaving(false);
      toast.success(`Template saved for ${documentTypes.find(d => d.id === selectedDocType)?.name}`);
    }, 500);
  };

  const handleLoadTemplate = (docType: string) => {
    setSelectedDocType(docType);
    const key = `print-template-${docType}`;
    const saved = localStorage.getItem(key);
    
    if (saved) {
      setCurrentTemplate(JSON.parse(saved));
    } else {
      setCurrentTemplate({ ...defaultTemplate, documentType: docType });
    }
  };

  const handleExportTemplate = () => {
    const data = JSON.stringify(currentTemplate, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedDocType}-template.json`;
    a.click();
    toast.success('Template exported successfully');
  };

  const handleImportTemplate = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const template = JSON.parse(e.target?.result as string);
          setCurrentTemplate(template);
          toast.success('Template imported successfully');
        } catch (error) {
          toast.error('Invalid template file');
        }
      };
      reader.readAsText(file);
    }
  };

  const getColorValue = (scheme: string) => {
    const colors: Record<string, string> = {
      blue: '#3b82f6',
      green: '#10b981',
      orange: '#f97316',
      gray: '#6b7280',
      purple: '#9333ea',
    };
    return colors[scheme] || colors.blue;
  };

  const renderTemplatePreview = () => {
    const color = getColorValue(currentTemplate.colorScheme);
    const docName = documentTypes.find(d => d.id === selectedDocType)?.name || 'Document';

    // CLASSIC TEMPLATE - Traditional with borders
    if (currentTemplate.template === 'classic') {
      return (
        <div className="bg-white p-8 border-4 border-gray-800" style={{ fontFamily: currentTemplate.fontFamily }}>
          {/* Ornate Header Border */}
          <div className="border-4 border-double border-gray-800 p-6 mb-6">
            {currentTemplate.showLogo && (
              <div className="flex items-start justify-between mb-4">
                <div className="w-24 h-24 border-2 border-gray-800 flex items-center justify-center">
                  <ImageIcon className="h-16 w-16 text-gray-400" />
                </div>
                {currentTemplate.showCompanyDetails && (
                  <div className="text-right">
                    <h2 className="text-2xl font-bold border-b-2 border-gray-800 pb-2" style={{ fontFamily: 'Times' }}>
                      YOUR COMPANY NAME
                    </h2>
                    <p className="text-sm mt-2">123 Business Street, Suite 100</p>
                    <p className="text-sm">City, State - 123456</p>
                    <p className="text-sm">Tel: +91 1234567890</p>
                    <p className="text-sm">Email: info@company.com</p>
                    <p className="text-sm font-bold mt-1">GSTIN: 29ABCDE1234F1Z5</p>
                  </div>
                )}
              </div>
            )}

            <div className="text-center border-2 border-gray-800 py-3 bg-gray-100">
              <h1 className="text-3xl font-bold tracking-wider" style={{ fontFamily: 'Times' }}>
                {docName.toUpperCase()}
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div>
                <p><strong>Invoice No:</strong> INV-2025-0001</p>
                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p><strong>Due Date:</strong> {new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString()}</p>
                <p><strong>PO Number:</strong> PO-2025-001</p>
              </div>
            </div>
          </div>

          {/* Bill To / Ship To in Bordered Boxes */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="border-2 border-gray-800 p-4">
              <h3 className="font-bold text-lg mb-2 border-b border-gray-800">BILL TO:</h3>
              <p className="font-bold">Customer Name Pvt Ltd</p>
              <p className="text-sm">Customer Address Line 1</p>
              <p className="text-sm">Customer Address Line 2</p>
              <p className="text-sm">City, State - 123456</p>
              <p className="text-sm mt-1"><strong>GSTIN:</strong> 29XYZAB1234C1Z9</p>
            </div>
            <div className="border-2 border-gray-800 p-4">
              <h3 className="font-bold text-lg mb-2 border-b border-gray-800">SHIP TO:</h3>
              <p className="font-bold">Delivery Location</p>
              <p className="text-sm">Shipping Address Line 1</p>
              <p className="text-sm">Shipping Address Line 2</p>
              <p className="text-sm">City, State - 123456</p>
            </div>
          </div>

          {/* Classic Table with Heavy Borders */}
          <table className="w-full mb-6 border-2 border-gray-800" style={{ fontSize: currentTemplate.fontSize === 'small' ? '9pt' : currentTemplate.fontSize === 'large' ? '13pt' : '11pt' }}>
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="border-2 border-gray-800 p-2 text-left">S.No</th>
                <th className="border-2 border-gray-800 p-2 text-left">Description of Goods</th>
                <th className="border-2 border-gray-800 p-2 text-center">HSN/SAC</th>
                <th className="border-2 border-gray-800 p-2 text-right">Qty</th>
                <th className="border-2 border-gray-800 p-2 text-right">Rate</th>
                <th className="border-2 border-gray-800 p-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-2 border-gray-800 p-2">1</td>
                <td className="border-2 border-gray-800 p-2">Premium Cotton Fabric - Blue</td>
                <td className="border-2 border-gray-800 p-2 text-center">5208</td>
                <td className="border-2 border-gray-800 p-2 text-right">100.00 Mtrs</td>
                <td className="border-2 border-gray-800 p-2 text-right">₹1,000.00</td>
                <td className="border-2 border-gray-800 p-2 text-right">₹1,00,000.00</td>
              </tr>
              <tr>
                <td className="border-2 border-gray-800 p-2">2</td>
                <td className="border-2 border-gray-800 p-2">Polyester Thread Spool - White</td>
                <td className="border-2 border-gray-800 p-2 text-center">5401</td>
                <td className="border-2 border-gray-800 p-2 text-right">50.00 Pcs</td>
                <td className="border-2 border-gray-800 p-2 text-right">₹200.00</td>
                <td className="border-2 border-gray-800 p-2 text-right">₹10,000.00</td>
              </tr>
              <tr>
                <td colSpan={5} className="border-2 border-gray-800 p-2 text-right font-bold">Subtotal</td>
                <td className="border-2 border-gray-800 p-2 text-right font-bold">₹1,10,000.00</td>
              </tr>
              <tr>
                <td colSpan={5} className="border-2 border-gray-800 p-2 text-right">CGST @ 9%</td>
                <td className="border-2 border-gray-800 p-2 text-right">₹9,900.00</td>
              </tr>
              <tr>
                <td colSpan={5} className="border-2 border-gray-800 p-2 text-right">SGST @ 9%</td>
                <td className="border-2 border-gray-800 p-2 text-right">₹9,900.00</td>
              </tr>
              <tr className="bg-gray-800 text-white font-bold text-lg">
                <td colSpan={5} className="border-2 border-gray-800 p-2 text-right">GRAND TOTAL</td>
                <td className="border-2 border-gray-800 p-2 text-right">₹1,29,800.00</td>
              </tr>
            </tbody>
          </table>

          <div className="border-2 border-gray-800 p-3 mb-4 bg-gray-50">
            <p className="font-bold">Amount in Words:</p>
            <p className="italic">One Lakh Twenty Nine Thousand Eight Hundred Rupees Only</p>
          </div>

          {/* Bank Details and Signature */}
          {currentTemplate.showBankDetails && (
            <div className="border-2 border-gray-800 p-4 mb-4">
              <h3 className="font-bold mb-2 border-b border-gray-800">BANK DETAILS</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div><strong>Bank Name:</strong> State Bank of India</div>
                <div><strong>Account No:</strong> 1234567890</div>
                <div><strong>IFSC Code:</strong> SBIN0001234</div>
                <div><strong>Branch:</strong> Main Branch</div>
              </div>
            </div>
          )}

          {currentTemplate.showTermsConditions && (
            <div className="border-2 border-gray-800 p-4 mb-4 text-sm">
              <h4 className="font-bold mb-2">Terms & Conditions:</h4>
              <ul className="list-decimal list-inside space-y-1">
                <li>Payment due within 30 days of invoice date</li>
                <li>Please include invoice number with payment</li>
                <li>Late payments subject to 1.5% monthly interest</li>
                <li>Goods once sold will not be taken back</li>
              </ul>
            </div>
          )}

          {currentTemplate.showSignature && (
            <div className="flex justify-between items-end mt-8">
              <div className="text-sm">
                <p className="mb-1">Received in good condition</p>
                <div className="w-48 border-t-2 border-gray-800 mt-12 pt-1">
                  <p className="text-center font-bold">Customer Signature</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold mb-1">For YOUR COMPANY NAME</p>
                <div className="w-48 border-2 border-gray-800 h-16 mb-2"></div>
                <div className="w-48 border-t-2 border-gray-800 pt-1">
                  <p className="text-center font-bold">Authorized Signatory</p>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    // MODERN TEMPLATE - Clean with gradients
    if (currentTemplate.template === 'modern') {
      return (
        <div className="bg-white" style={{ fontFamily: currentTemplate.fontFamily }}>
          {/* Modern Header with Gradient */}
          <div className="p-8" style={{ 
            background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
            color: 'white'
          }}>
            {currentTemplate.showLogo && (
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center shadow-lg">
                    <ImageIcon className="h-12 w-12" style={{ color }} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">SmartKhata</h2>
                    <p className="text-sm opacity-90">Smart Business Solutions</p>
                  </div>
                </div>
                {currentTemplate.showQRCode && (
                  <div className="w-24 h-24 bg-white rounded-lg shadow-lg"></div>
                )}
              </div>
            )}

            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-4xl font-bold mb-2">{docName}</h1>
                <div className="flex space-x-6 text-sm">
                  <div>
                    <p className="opacity-75">Invoice Number</p>
                    <p className="font-bold text-lg">INV-2025-0001</p>
                  </div>
                  <div>
                    <p className="opacity-75">Date</p>
                    <p className="font-bold text-lg">{new Date().toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
              {currentTemplate.showCompanyDetails && (
                <div className="text-right text-sm">
                  <p>123 Business Street, Suite 100</p>
                  <p>New Delhi - 110001, India</p>
                  <p>+91 98765 43210 | info@smartkhata.com</p>
                  <p className="font-bold mt-1">GSTIN: 07ABCDE1234F1Z5</p>
                </div>
              )}
            </div>
          </div>

          <div className="p-8">
            {/* Customer Details Cards */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-6 border-l-4" style={{ borderColor: color }}>
                <h3 className="font-bold text-lg mb-3" style={{ color }}>Bill To</h3>
                <p className="font-bold text-gray-900">ABC Enterprises Pvt Ltd</p>
                <p className="text-sm text-gray-600 mt-1">456 Customer Road, Building B</p>
                <p className="text-sm text-gray-600">Mumbai - 400001, Maharashtra</p>
                <p className="text-sm text-gray-700 mt-2"><strong>GSTIN:</strong> 27XYZAB5678C1Z9</p>
                <p className="text-sm text-gray-700"><strong>Phone:</strong> +91 98765 00000</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 border-l-4" style={{ borderColor: color }}>
                <h3 className="font-bold text-lg mb-3" style={{ color }}>Ship To</h3>
                <p className="font-bold text-gray-900">Warehouse Location</p>
                <p className="text-sm text-gray-600 mt-1">789 Delivery Lane, Plot 5</p>
                <p className="text-sm text-gray-600">Pune - 411001, Maharashtra</p>
                <p className="text-sm text-gray-700 mt-2"><strong>Contact:</strong> Warehouse Manager</p>
                <p className="text-sm text-gray-700"><strong>Phone:</strong> +91 98765 11111</p>
              </div>
            </div>

            {/* Modern Table with Subtle Lines */}
            <div className="overflow-hidden rounded-lg border border-gray-200 mb-8">
              <table className="w-full" style={{ fontSize: currentTemplate.fontSize === 'small' ? '9pt' : currentTemplate.fontSize === 'large' ? '13pt' : '11pt' }}>
                <thead>
                  <tr style={{ backgroundColor: `${color}15` }}>
                    <th className="p-4 text-left" style={{ color }}>Item</th>
                    <th className="p-4 text-left" style={{ color }}>Description</th>
                    <th className="p-4 text-center" style={{ color }}>HSN</th>
                    <th className="p-4 text-right" style={{ color }}>Qty</th>
                    <th className="p-4 text-right" style={{ color }}>Rate</th>
                    <th className="p-4 text-right" style={{ color }}>Tax</th>
                    <th className="p-4 text-right" style={{ color }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="p-4">1</td>
                    <td className="p-4">
                      <p className="font-medium">Premium Cotton Fabric</p>
                      <p className="text-xs text-gray-500">Color: Royal Blue, Width: 60"</p>
                    </td>
                    <td className="p-4 text-center text-gray-600">5208</td>
                    <td className="p-4 text-right">100.00 Mtrs</td>
                    <td className="p-4 text-right">₹1,000.00</td>
                    <td className="p-4 text-right">18%</td>
                    <td className="p-4 text-right font-medium">₹1,00,000.00</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-4">2</td>
                    <td className="p-4">
                      <p className="font-medium">Polyester Thread Spool</p>
                      <p className="text-xs text-gray-500">Color: White, Count: 40s</p>
                    </td>
                    <td className="p-4 text-center text-gray-600">5401</td>
                    <td className="p-4 text-right">50.00 Pcs</td>
                    <td className="p-4 text-right">₹200.00</td>
                    <td className="p-4 text-right">12%</td>
                    <td className="p-4 text-right font-medium">₹10,000.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Modern Totals */}
            <div className="flex justify-end mb-8">
              <div className="w-96 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₹1,10,000.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">CGST (9%)</span>
                  <span className="font-medium">₹9,900.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">SGST (9%)</span>
                  <span className="font-medium">₹9,900.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Round Off</span>
                  <span className="font-medium">₹0.00</span>
                </div>
                <div className="h-px bg-gray-300"></div>
                <div className="flex justify-between text-lg font-bold p-4 rounded-lg" style={{ backgroundColor: `${color}15`, color }}>
                  <span>Total Amount</span>
                  <span>₹1,29,800.00</span>
                </div>
                <p className="text-xs text-gray-600 italic">Amount in Words: One Lakh Twenty Nine Thousand Eight Hundred Rupees Only</p>
              </div>
            </div>

            {/* Modern Bank Details */}
            {currentTemplate.showBankDetails && (
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 mb-6">
                <h3 className="font-bold mb-4 flex items-center" style={{ color }}>
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  Bank Details
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bank Name:</span>
                    <span className="font-medium">HDFC Bank</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account Number:</span>
                    <span className="font-medium">50200012345678</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">IFSC Code:</span>
                    <span className="font-medium">HDFC0001234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Branch:</span>
                    <span className="font-medium">Connaught Place</span>
                  </div>
                </div>
              </div>
            )}

            {/* Modern Footer */}
            <div className="grid grid-cols-2 gap-8 mt-8">
              {currentTemplate.showTermsConditions && (
                <div>
                  <h4 className="font-bold mb-3" style={{ color }}>Terms & Conditions</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Payment due within 30 days from invoice date</li>
                    <li>• Please quote invoice number while making payment</li>
                    <li>• Subject to Delhi jurisdiction only</li>
                  </ul>
                </div>
              )}
              {currentTemplate.showSignature && (
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-12">For SmartKhata</p>
                  <div className="inline-block">
                    <div className="w-48 border-b-2 border-gray-300 mb-2"></div>
                    <p className="text-sm font-medium">Authorized Signatory</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Modern Footer Bar */}
          <div className="text-center text-xs text-gray-500 p-4 border-t">
            <p>Thank you for your business! | Visit us at www.smartkhata.com</p>
          </div>
        </div>
      );
    }

    // MINIMAL TEMPLATE - Clean and simple
    if (currentTemplate.template === 'minimal') {
      return (
        <div className="bg-white p-12" style={{ fontFamily: currentTemplate.fontFamily, fontSize: currentTemplate.fontSize === 'small' ? '9pt' : currentTemplate.fontSize === 'large' ? '13pt' : '11pt' }}>
          {/* Minimal Header */}
          <div className="mb-12">
            <div className="flex justify-between items-start mb-8">
              {currentTemplate.showLogo && (
                <div>
                  <h2 className="text-2xl font-light tracking-wide text-gray-800">SMARTKHATA</h2>
                  <p className="text-xs text-gray-500 mt-1">Business Solutions</p>
                </div>
              )}
              <div className="text-right text-xs text-gray-600">
                {currentTemplate.showCompanyDetails && (
                  <>
                    <p>123 Business Street</p>
                    <p>New Delhi 110001</p>
                    <p>+91 98765 43210</p>
                  </>
                )}
              </div>
            </div>

            <div className="h-px bg-gray-300 mb-8"></div>

            <div className="flex justify-between items-baseline">
              <h1 className="text-3xl font-light tracking-wider text-gray-800">{docName}</h1>
              <div className="text-right text-sm">
                <p className="text-gray-500">No. <span className="text-gray-800 font-medium">INV-2025-0001</span></p>
                <p className="text-gray-500">Date <span className="text-gray-800 font-medium">{new Date().toLocaleDateString()}</span></p>
              </div>
            </div>
          </div>

          {/* Minimal Customer Info */}
          <div className="mb-12">
            <p className="text-xs text-gray-500 mb-2">BILL TO</p>
            <p className="font-medium text-gray-800">ABC Enterprises Pvt Ltd</p>
            <p className="text-sm text-gray-600">456 Customer Road, Mumbai 400001</p>
            <p className="text-sm text-gray-600 mt-1">GSTIN: 27XYZAB5678C1Z9</p>
          </div>

          {/* Minimal Table */}
          <table className="w-full mb-12">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                <th className="py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                <th className="py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                <th className="py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-gray-100">
                <td className="py-4">
                  <p className="font-medium text-gray-800">Premium Cotton Fabric</p>
                  <p className="text-xs text-gray-500 mt-1">Royal Blue, 60" width</p>
                </td>
                <td className="py-4 text-right text-gray-600">100.00 Mtrs</td>
                <td className="py-4 text-right text-gray-600">₹1,000.00</td>
                <td className="py-4 text-right text-gray-800">₹1,00,000.00</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-4">
                  <p className="font-medium text-gray-800">Polyester Thread Spool</p>
                  <p className="text-xs text-gray-500 mt-1">White, 40s count</p>
                </td>
                <td className="py-4 text-right text-gray-600">50.00 Pcs</td>
                <td className="py-4 text-right text-gray-600">₹200.00</td>
                <td className="py-4 text-right text-gray-800">₹10,000.00</td>
              </tr>
            </tbody>
          </table>

          {/* Minimal Totals */}
          <div className="flex justify-end mb-12">
            <div className="w-80 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-gray-800">₹1,10,000.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax (18%)</span>
                <span className="text-gray-800">₹19,800.00</span>
              </div>
              <div className="h-px bg-gray-300 my-3"></div>
              <div className="flex justify-between text-lg">
                <span className="font-medium text-gray-800">Total</span>
                <span className="font-medium text-gray-800">₹1,29,800.00</span>
              </div>
            </div>
          </div>

          {/* Minimal Bank Details */}
          {currentTemplate.showBankDetails && (
            <div className="mb-12 pb-8 border-b border-gray-200">
              <p className="text-xs text-gray-500 mb-3">PAYMENT INFORMATION</p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs">
                <div className="flex">
                  <span className="text-gray-500 w-32">Bank</span>
                  <span className="text-gray-800">HDFC Bank</span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-32">Account</span>
                  <span className="text-gray-800">50200012345678</span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-32">IFSC</span>
                  <span className="text-gray-800">HDFC0001234</span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-32">Branch</span>
                  <span className="text-gray-800">Connaught Place</span>
                </div>
              </div>
            </div>
          )}

          {/* Minimal Signature */}
          {currentTemplate.showSignature && (
            <div className="text-right mt-16">
              <div className="inline-block">
                <div className="w-48 h-px bg-gray-300 mb-2"></div>
                <p className="text-xs text-gray-500">Authorized Signature</p>
              </div>
            </div>
          )}

          {/* Minimal Footer */}
          <div className="text-center text-xs text-gray-400 mt-16">
            <p>Thank you for your business</p>
          </div>
        </div>
      );
    }

    // DETAILED TEMPLATE - Comprehensive with all info
    if (currentTemplate.template === 'detailed') {
      return (
        <div className="bg-white" style={{ fontFamily: currentTemplate.fontFamily }}>
          {/* Detailed Header with Full Info */}
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-6 border-b-4" style={{ borderColor: color }}>
            <div className="flex justify-between items-start">
              {currentTemplate.showLogo && (
                <div className="flex items-center space-x-4">
                  <div className="w-24 h-24 border-2 rounded-lg flex items-center justify-center bg-white" style={{ borderColor: color }}>
                    <ImageIcon className="h-16 w-16" style={{ color }} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold" style={{ color }}>SMARTKHATA SOLUTIONS PVT LTD</h2>
                    <p className="text-xs mt-1">Regd Office: 123 Business Street, Suite 100, New Delhi - 110001</p>
                    <p className="text-xs">Corporate Office: 456 Corporate Tower, Connaught Place, New Delhi - 110001</p>
                  </div>
                </div>
              )}
              {currentTemplate.showQRCode && (
                <div className="w-28 h-28 border-2 rounded-lg bg-white" style={{ borderColor: color }}></div>
              )}
            </div>
            {currentTemplate.showCompanyDetails && (
              <div className="mt-4 grid grid-cols-3 gap-4 text-xs bg-white p-4 rounded-lg">
                <div>
                  <p className="font-bold" style={{ color }}>Contact Information</p>
                  <p className="mt-1">Phone: +91 11 2345 6789</p>
                  <p>Mobile: +91 98765 43210</p>
                  <p>Email: info@smartkhata.com</p>
                  <p>Website: www.smartkhata.com</p>
                </div>
                <div>
                  <p className="font-bold" style={{ color }}>Tax Information</p>
                  <p className="mt-1">GSTIN: 07ABCDE1234F1Z5</p>
                  <p>PAN: ABCDE1234F</p>
                  <p>TAN: DELE12345F</p>
                  <p>CIN: U74999DL2020PTC123456</p>
                </div>
                <div>
                  <p className="font-bold" style={{ color }}>Certification</p>
                  <p className="mt-1">ISO 9001:2015 Certified</p>
                  <p>Make in India Partner</p>
                  <p>MSME Registered</p>
                  <p>Udyam Reg: UDYAM-DL-01-0123456</p>
                </div>
              </div>
            )}
          </div>

          {/* Detailed Document Info */}
          <div className="p-6 bg-white border-b">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold mb-2" style={{ color }}>{docName}</h1>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs">Invoice Number</p>
                    <p className="font-bold">INV-2025-0001</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Invoice Date</p>
                    <p className="font-bold">{new Date().toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Due Date</p>
                    <p className="font-bold">{new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
              <div className="text-right text-sm">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  <p className="text-gray-500">PO Number:</p>
                  <p className="font-medium">PO-2025-001</p>
                  <p className="text-gray-500">PO Date:</p>
                  <p className="font-medium">{new Date(Date.now() - 5*24*60*60*1000).toLocaleDateString()}</p>
                  <p className="text-gray-500">Delivery Note:</p>
                  <p className="font-medium">DN-2025-001</p>
                  <p className="text-gray-500">Transport:</p>
                  <p className="font-medium">Road - ABC Logistics</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Detailed Customer Info */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="border-2 rounded-lg p-4" style={{ borderColor: `${color}40` }}>
                <h3 className="font-bold text-sm mb-3 flex items-center" style={{ color }}>
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  BILL TO
                </h3>
                <p className="font-bold">ABC ENTERPRISES PVT LTD</p>
                <p className="text-sm text-gray-600 mt-2">456 Customer Road, Building B, Floor 3</p>
                <p className="text-sm text-gray-600">Andheri East, Mumbai - 400069</p>
                <p className="text-sm text-gray-600">Maharashtra, India</p>
                <div className="mt-3 text-sm grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-gray-500 text-xs">GSTIN</p>
                    <p className="font-medium">27XYZAB5678C1Z9</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">PAN</p>
                    <p className="font-medium">XYZAB5678C</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Contact Person</p>
                    <p className="font-medium">Mr. Rajesh Kumar</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Phone</p>
                    <p className="font-medium">+91 98765 00000</p>
                  </div>
                </div>
              </div>

              <div className="border-2 rounded-lg p-4" style={{ borderColor: `${color}40` }}>
                <h3 className="font-bold text-sm mb-3 flex items-center" style={{ color }}>
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  SHIP TO
                </h3>
                <p className="font-bold">WAREHOUSE - CENTRAL MUMBAI</p>
                <p className="text-sm text-gray-600 mt-2">789 Delivery Lane, Plot 5, Sector 12</p>
                <p className="text-sm text-gray-600">Vashi, Navi Mumbai - 400703</p>
                <p className="text-sm text-gray-600">Maharashtra, India</p>
                <div className="mt-3 text-sm grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-gray-500 text-xs">Warehouse Code</p>
                    <p className="font-medium">WH-MUM-001</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">State Code</p>
                    <p className="font-medium">27</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Contact Person</p>
                    <p className="font-medium">Mr. Suresh Patil</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Phone</p>
                    <p className="font-medium">+91 98765 11111</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Table */}
            <div className="border-2 rounded-lg overflow-hidden mb-6" style={{ borderColor: `${color}40` }}>
              <table className="w-full" style={{ fontSize: currentTemplate.fontSize === 'small' ? '8pt' : currentTemplate.fontSize === 'large' ? '12pt' : '10pt' }}>
                <thead>
                  <tr style={{ backgroundColor: color, color: 'white' }}>
                    <th className="p-3 text-left" style={{ width: '40px' }}>S.No</th>
                    <th className="p-3 text-left">Product Code</th>
                    <th className="p-3 text-left">Description</th>
                    <th className="p-3 text-center">HSN/SAC</th>
                    <th className="p-3 text-right">Qty</th>
                    <th className="p-3 text-center">Unit</th>
                    <th className="p-3 text-right">Rate</th>
                    <th className="p-3 text-right">Disc%</th>
                    <th className="p-3 text-right">Taxable</th>
                    <th className="p-3 text-center">Tax%</th>
                    <th className="p-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b" style={{ backgroundColor: `${color}05` }}>
                    <td className="p-3">1</td>
                    <td className="p-3 font-medium">PROD-001</td>
                    <td className="p-3">
                      <p className="font-medium">Premium Cotton Fabric</p>
                      <p className="text-xs text-gray-500">Color: Royal Blue | Width: 60" | Quality: A Grade</p>
                    </td>
                    <td className="p-3 text-center">5208</td>
                    <td className="p-3 text-right">100.00</td>
                    <td className="p-3 text-center">Mtrs</td>
                    <td className="p-3 text-right">₹1,000.00</td>
                    <td className="p-3 text-right">0%</td>
                    <td className="p-3 text-right">₹1,00,000.00</td>
                    <td className="p-3 text-center">18%</td>
                    <td className="p-3 text-right font-medium">₹1,18,000.00</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">2</td>
                    <td className="p-3 font-medium">PROD-002</td>
                    <td className="p-3">
                      <p className="font-medium">Polyester Thread Spool</p>
                      <p className="text-xs text-gray-500">Color: White | Count: 40s | Brand: Premium</p>
                    </td>
                    <td className="p-3 text-center">5401</td>
                    <td className="p-3 text-right">50.00</td>
                    <td className="p-3 text-center">Pcs</td>
                    <td className="p-3 text-right">₹200.00</td>
                    <td className="p-3 text-right">5%</td>
                    <td className="p-3 text-right">₹9,500.00</td>
                    <td className="p-3 text-center">12%</td>
                    <td className="p-3 text-right font-medium">₹10,640.00</td>
                  </tr>
                  <tr style={{ backgroundColor: `${color}10` }}>
                    <td colSpan={8} className="p-3 text-right font-bold">Subtotal (Before Tax)</td>
                    <td className="p-3 text-right font-bold">₹1,09,500.00</td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Detailed Tax Breakdown */}
            <div className="grid grid-cols-3 gap-6 mb-6">
              <div className="col-span-2">
                <div className="border-2 rounded-lg p-4" style={{ borderColor: `${color}40` }}>
                  <h4 className="font-bold text-sm mb-3" style={{ color }}>Tax Breakdown</h4>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">HSN/SAC</th>
                        <th className="text-right p-2">Taxable Value</th>
                        <th className="text-center p-2">CGST%</th>
                        <th className="text-right p-2">CGST Amt</th>
                        <th className="text-center p-2">SGST%</th>
                        <th className="text-right p-2">SGST Amt</th>
                        <th className="text-right p-2">Total Tax</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="p-2">5208</td>
                        <td className="text-right p-2">₹1,00,000.00</td>
                        <td className="text-center p-2">9%</td>
                        <td className="text-right p-2">₹9,000.00</td>
                        <td className="text-center p-2">9%</td>
                        <td className="text-right p-2">₹9,000.00</td>
                        <td className="text-right p-2 font-medium">₹18,000.00</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-2">5401</td>
                        <td className="text-right p-2">₹9,500.00</td>
                        <td className="text-center p-2">6%</td>
                        <td className="text-right p-2">₹570.00</td>
                        <td className="text-center p-2">6%</td>
                        <td className="text-right p-2">₹570.00</td>
                        <td className="text-right p-2 font-medium">₹1,140.00</td>
                      </tr>
                      <tr className="font-bold" style={{ backgroundColor: `${color}10` }}>
                        <td className="p-2">Total</td>
                        <td className="text-right p-2">₹1,09,500.00</td>
                        <td></td>
                        <td className="text-right p-2">₹9,570.00</td>
                        <td></td>
                        <td className="text-right p-2">₹9,570.00</td>
                        <td className="text-right p-2">₹19,140.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <div className="border-2 rounded-lg p-4" style={{ borderColor: `${color}40` }}>
                  <h4 className="font-bold text-sm mb-3" style={{ color }}>Amount Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gross Amount</span>
                      <span>₹1,10,000.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Discount</span>
                      <span className="text-red-600">- ₹500.00</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span className="text-gray-600">Taxable Amount</span>
                      <span>₹1,09,500.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CGST</span>
                      <span>₹9,570.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">SGST</span>
                      <span>₹9,570.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Other Charges</span>
                      <span>₹160.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Round Off</span>
                      <span>₹0.00</span>
                    </div>
                    <div className="h-px bg-gray-300 my-2"></div>
                    <div className="flex justify-between text-lg font-bold p-2 rounded" style={{ backgroundColor: `${color}20`, color }}>
                      <span>Net Payable</span>
                      <span>₹1,28,800.00</span>
                    </div>
                    <div className="text-xs text-gray-600 italic mt-2 p-2 bg-gray-50 rounded">
                      Amount in Words:<br/>
                      <span className="font-medium">One Lakh Twenty Eight Thousand Eight Hundred Rupees Only</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Bank & Terms */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {currentTemplate.showBankDetails && (
                <div className="border-2 rounded-lg p-4" style={{ borderColor: `${color}40` }}>
                  <h4 className="font-bold text-sm mb-3 flex items-center" style={{ color }}>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    Bank Details for Payment
                  </h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bank Name:</span>
                      <span className="font-medium">HDFC Bank Limited</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account Number:</span>
                      <span className="font-medium">50200012345678</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">IFSC Code:</span>
                      <span className="font-medium">HDFC0001234</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Branch:</span>
                      <span className="font-medium">Connaught Place, New Delhi</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account Type:</span>
                      <span className="font-medium">Current Account</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">MICR Code:</span>
                      <span className="font-medium">110240123</span>
                    </div>
                  </div>
                </div>
              )}

              {currentTemplate.showTermsConditions && (
                <div className="border-2 rounded-lg p-4" style={{ borderColor: `${color}40` }}>
                  <h4 className="font-bold text-sm mb-3" style={{ color }}>Terms & Conditions</h4>
                  <ul className="text-xs space-y-1 text-gray-700">
                    <li>1. Payment is due within 30 days from the invoice date</li>
                    <li>2. Please quote invoice number with all payments</li>
                    <li>3. Interest @ 18% p.a. will be charged on delayed payments</li>
                    <li>4. Goods once sold will not be taken back or exchanged</li>
                    <li>5. All disputes subject to Delhi jurisdiction only</li>
                    <li>6. Delivery as per agreed schedule and terms</li>
                    <li>7. Title of goods passes upon full payment</li>
                    <li>8. E. & O.E. (Errors and Omissions Excepted)</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Detailed Footer with Signatures */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t-2" style={{ borderColor: `${color}40` }}>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-12">Customer Seal & Signature</p>
                <div className="border-t-2 border-gray-400 pt-2">
                  <p className="text-xs font-medium">Received By</p>
                </div>
              </div>

              {currentTemplate.showSignature && (
                <>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-12">For SmartKhata Solutions Pvt Ltd</p>
                    <div className="border-t-2 border-gray-400 pt-2">
                      <p className="text-xs font-medium">Prepared By</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">For SmartKhata Solutions Pvt Ltd</p>
                    <div className="w-32 h-20 border-2 mx-auto mb-2" style={{ borderColor: color }}></div>
                    <div className="border-t-2 border-gray-400 pt-2">
                      <p className="text-xs font-medium">Authorized Signatory</p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Page Footer */}
            <div className="text-center text-xs text-gray-500 mt-8 pt-4 border-t">
              <p>This is a computer generated invoice and does not require physical signature</p>
              <p className="mt-1">Subject to Delhi Jurisdiction | Page 1 of 1</p>
            </div>
          </div>
        </div>
      );
    }

    // CUSTOM TEMPLATE - Placeholder for user customization
    if (currentTemplate.template === 'custom') {
      return (
        <div className="bg-white p-8" style={{ fontFamily: currentTemplate.fontFamily }}>
          <div className="border-4 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <div className="max-w-2xl mx-auto">
              <Edit2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">Custom Template</h3>
              <p className="text-gray-500 mb-6">
                Create your own custom template using HTML/CSS. This template allows full customization of the layout, styling, and content.
              </p>
              
              <div className="bg-gray-50 rounded-lg p-6 text-left mb-6">
                <h4 className="font-bold mb-3 text-gray-700">Available Variables:</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 font-mono">
                  <div>{'{{companyName}}'}</div>
                  <div>{'{{invoiceNumber}}'}</div>
                  <div>{'{{invoiceDate}}'}</div>
                  <div>{'{{customerName}}'}</div>
                  <div>{'{{items}}'}</div>
                  <div>{'{{totalAmount}}'}</div>
                  <div>{'{{taxAmount}}'}</div>
                  <div>{'{{grandTotal}}'}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-left block mb-2">Custom Header HTML</Label>
                  <Textarea
                    placeholder="Enter custom HTML for header..."
                    className="font-mono text-xs"
                    rows={4}
                    value={currentTemplate.customHeader || ''}
                    onChange={(e) => handleTemplateChange('customHeader', e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-left block mb-2">Custom Footer HTML</Label>
                  <Textarea
                    placeholder="Enter custom HTML for footer..."
                    className="font-mono text-xs"
                    rows={4}
                    value={currentTemplate.customFooter || ''}
                    onChange={(e) => handleTemplateChange('customFooter', e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-left block mb-2">Custom CSS Styles</Label>
                  <Textarea
                    placeholder="Enter custom CSS styles..."
                    className="font-mono text-xs"
                    rows={6}
                    value={currentTemplate.customCSS || ''}
                    onChange={(e) => handleTemplateChange('customCSS', e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Pro Tip:</strong> Use the other templates as a starting point, then customize the HTML and CSS to match your brand identity perfectly.
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-indigo-500 flex items-center justify-center shadow-md">
              <Printer className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Print & Document Templates</h3>
              <p className="text-sm text-gray-600 mt-0.5">
                Customize the format and layout of printed documents
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsPreviewOpen(true)}
              className="border-indigo-300 text-indigo-600 hover:bg-indigo-50"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button
              size="sm"
              onClick={handleSaveTemplate}
              disabled={isSaving}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Template'}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Document Type Selector */}
        <Card className="lg:col-span-1 p-4 border-l-4 border-l-indigo-500">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="h-4 w-4 text-indigo-600" />
            Document Types
          </h4>
          <div className="space-y-2">
            {documentTypes.map((doc) => {
              const Icon = doc.icon;
              const isActive = selectedDocType === doc.id;
              return (
                <button
                  key={doc.id}
                  onClick={() => handleLoadTemplate(doc.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    isActive
                      ? 'bg-indigo-50 border-indigo-300 shadow-sm'
                      : 'bg-white border-gray-200 hover:border-indigo-200 hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
                  <span className={`text-sm ${isActive ? 'font-semibold text-indigo-900' : 'text-gray-700'}`}>
                    {doc.name}
                  </span>
                  {isActive && <Check className="h-4 w-4 text-indigo-600 ml-auto" />}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Template Configuration */}
        <Card className="lg:col-span-3 p-6 border-l-4 border-l-purple-500">
          <div className="space-y-6">
            {/* Template Style Selection */}
            <div>
              <Label className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Layout className="h-5 w-5 text-purple-600" />
                Template Style
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {templateStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => handleTemplateChange('template', style.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      currentTemplate.template === style.id
                        ? 'border-purple-500 bg-purple-50 shadow-md'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {currentTemplate.template === style.id && (
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      )}
                      <p className={`font-semibold text-sm ${
                        currentTemplate.template === style.id ? 'text-purple-900' : 'text-gray-900'
                      }`}>
                        {style.name}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500">{style.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <Separator className="bg-purple-100" />

            {/* Page Setup */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Page Setup
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">Paper Size</Label>
                  <Select
                    value={currentTemplate.paperSize}
                    onValueChange={(value: any) => handleTemplateChange('paperSize', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A4">A4 (210 × 297 mm)</SelectItem>
                      <SelectItem value="A5">A5 (148 × 210 mm)</SelectItem>
                      <SelectItem value="Letter">Letter (8.5 × 11 in)</SelectItem>
                      <SelectItem value="Legal">Legal (8.5 × 14 in)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm">Orientation</Label>
                  <Select
                    value={currentTemplate.orientation}
                    onValueChange={(value: any) => handleTemplateChange('orientation', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="portrait">Portrait</SelectItem>
                      <SelectItem value="landscape">Landscape</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm">Font Family</Label>
                  <Select
                    value={currentTemplate.fontFamily}
                    onValueChange={(value: any) => handleTemplateChange('fontFamily', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Arial">Arial</SelectItem>
                      <SelectItem value="Times">Times New Roman</SelectItem>
                      <SelectItem value="Calibri">Calibri</SelectItem>
                      <SelectItem value="Helvetica">Helvetica</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm">Font Size</Label>
                  <Select
                    value={currentTemplate.fontSize}
                    onValueChange={(value: any) => handleTemplateChange('fontSize', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (9pt)</SelectItem>
                      <SelectItem value="medium">Medium (11pt)</SelectItem>
                      <SelectItem value="large">Large (13pt)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator className="bg-purple-100" />

            {/* Margins */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Page Margins (mm)</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">Top</Label>
                  <Input
                    type="number"
                    value={currentTemplate.marginTop}
                    onChange={(e) => handleTemplateChange('marginTop', parseInt(e.target.value))}
                    className="border-gray-300"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Bottom</Label>
                  <Input
                    type="number"
                    value={currentTemplate.marginBottom}
                    onChange={(e) => handleTemplateChange('marginBottom', parseInt(e.target.value))}
                    className="border-gray-300"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Left</Label>
                  <Input
                    type="number"
                    value={currentTemplate.marginLeft}
                    onChange={(e) => handleTemplateChange('marginLeft', parseInt(e.target.value))}
                    className="border-gray-300"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Right</Label>
                  <Input
                    type="number"
                    value={currentTemplate.marginRight}
                    onChange={(e) => handleTemplateChange('marginRight', parseInt(e.target.value))}
                    className="border-gray-300"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-purple-100" />

            {/* Display Options */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Eye className="h-5 w-5 text-purple-600" />
                Display Options
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="font-medium">Show Company Logo</Label>
                      <p className="text-xs text-gray-500">Display logo in header</p>
                    </div>
                    <Switch
                      checked={currentTemplate.showLogo}
                      onCheckedChange={(checked) => handleTemplateChange('showLogo', checked)}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="font-medium">Show Company Details</Label>
                      <p className="text-xs text-gray-500">Address, contact info</p>
                    </div>
                    <Switch
                      checked={currentTemplate.showCompanyDetails}
                      onCheckedChange={(checked) => handleTemplateChange('showCompanyDetails', checked)}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="font-medium">Show Terms & Conditions</Label>
                      <p className="text-xs text-gray-500">In footer section</p>
                    </div>
                    <Switch
                      checked={currentTemplate.showTermsConditions}
                      onCheckedChange={(checked) => handleTemplateChange('showTermsConditions', checked)}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="font-medium">Show Bank Details</Label>
                      <p className="text-xs text-gray-500">For payment reference</p>
                    </div>
                    <Switch
                      checked={currentTemplate.showBankDetails}
                      onCheckedChange={(checked) => handleTemplateChange('showBankDetails', checked)}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="font-medium">Show Signature</Label>
                      <p className="text-xs text-gray-500">Authorized signatory</p>
                    </div>
                    <Switch
                      checked={currentTemplate.showSignature}
                      onCheckedChange={(checked) => handleTemplateChange('showSignature', checked)}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="font-medium">Show QR Code</Label>
                      <p className="text-xs text-gray-500">For digital verification</p>
                    </div>
                    <Switch
                      checked={currentTemplate.showQRCode}
                      onCheckedChange={(checked) => handleTemplateChange('showQRCode', checked)}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <Separator className="bg-purple-100" />

            {/* Color Scheme */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Color Scheme</h4>
              <div className="flex gap-3">
                {['blue', 'green', 'orange', 'gray', 'purple'].map((color) => (
                  <button
                    key={color}
                    onClick={() => handleTemplateChange('colorScheme', color)}
                    className={`w-12 h-12 rounded-lg border-2 transition-all ${
                      currentTemplate.colorScheme === color
                        ? 'border-gray-900 ring-2 ring-offset-2 ring-gray-300'
                        : 'border-gray-200'
                    }`}
                    style={{
                      background:
                        color === 'blue'
                          ? '#3b82f6'
                          : color === 'green'
                          ? '#10b981'
                          : color === 'orange'
                          ? '#f97316'
                          : color === 'gray'
                          ? '#6b7280'
                          : '#9333ea',
                    }}
                    title={color.charAt(0).toUpperCase() + color.slice(1)}
                  />
                ))}
              </div>
            </div>

            <Separator className="bg-purple-100" />

            {/* Import/Export */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Import / Export Template</h4>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleExportTemplate}
                  className="border-purple-300 text-purple-600 hover:bg-purple-50"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Template
                </Button>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('import-template')?.click()}
                  className="border-purple-300 text-purple-600 hover:bg-purple-50"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Import Template
                </Button>
                <input
                  id="import-template"
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={handleImportTemplate}
                />
                <Button
                  variant="outline"
                  onClick={() => {
                    setCurrentTemplate({ ...defaultTemplate, documentType: selectedDocType });
                    toast.success('Template reset to defaults');
                  }}
                  className="border-gray-300 text-gray-600 hover:bg-gray-50"
                >
                  Reset to Default
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] overflow-hidden p-0">
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Template Preview - {documentTypes.find(d => d.id === selectedDocType)?.name}
            </DialogTitle>
            <DialogDescription>
              {currentTemplate.template === 'classic' && 'Traditional business format with borders and formal styling'}
              {currentTemplate.template === 'modern' && 'Clean contemporary design with gradients and modern aesthetics'}
              {currentTemplate.template === 'minimal' && 'Simple elegant design with minimal elements'}
              {currentTemplate.template === 'detailed' && 'Comprehensive format with complete information and tax breakdown'}
              {currentTemplate.template === 'custom' && 'Fully customizable template with HTML/CSS editing'}
            </DialogDescription>
          </DialogHeader>

          <div className="bg-gray-100 p-6 overflow-y-auto max-h-[calc(95vh-180px)]">
            <div
              className="bg-white shadow-2xl mx-auto"
              style={{
                width: currentTemplate.paperSize === 'A4' ? '210mm' : currentTemplate.paperSize === 'A5' ? '148mm' : '8.5in',
              }}
            >
              {renderTemplatePreview()}
            </div>
          </div>

          <DialogFooter className="p-6 pt-4">
            <Button variant="outline" onClick={() => setIsPreviewOpen(false)}>
              Close
            </Button>
            <Button onClick={() => window.print()} className="bg-gradient-to-r from-indigo-500 to-purple-600">
              <Printer className="h-4 w-4 mr-2" />
              Print Preview
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
