# Print Template Integration Guide

## 🔗 How Print Settings Link to Invoice Printing

This guide shows you exactly how to integrate the print templates with your invoice pages.

---

## 📁 Files Created

1. **`/utils/printTemplateService.ts`** - Template loading & utility functions
2. **`/components/PrintDocument.tsx`** - Reusable print component with all templates
3. **This Guide** - Integration instructions

---

## 🎯 Integration Steps

### **Step 1: Import the Print Component**

In any page where you want to print (e.g., Sales Invoice, Purchase Order):

```tsx
import { useRef } from 'react';
import { PrintDocument, InvoiceData } from '../components/PrintDocument';
import { printDocument } from '../utils/printTemplateService';
import { Printer } from 'lucide-react';
import { Button } from '../components/ui/button';
```

---

### **Step 2: Create Print Data from Your Invoice**

Transform your invoice/order data into the `InvoiceData` format:

```tsx
// Example in SalesInvoicePage.tsx or InvoiceViewPage.tsx

const preparePrintData = (invoice: any): InvoiceData => {
  return {
    documentType: 'sales-invoice', // or 'purchase-order', 'quotation', etc.
    documentNumber: invoice.invoiceNumber || 'INV-0001',
    documentDate: invoice.date || new Date().toISOString(),
    dueDate: invoice.dueDate,
    poNumber: invoice.poNumber,
    poDate: invoice.poDate,
    
    billTo: {
      name: invoice.customerName || 'Customer Name',
      address1: invoice.customerAddress || '',
      address2: invoice.customerAddress2 || '',
      city: invoice.customerCity || '',
      state: invoice.customerState || '',
      pincode: invoice.customerPincode || '',
      phone: invoice.customerPhone || '',
      email: invoice.customerEmail || '',
      gstin: invoice.customerGSTIN || '',
      pan: invoice.customerPAN || '',
    },
    
    shipTo: invoice.shippingAddress ? {
      name: invoice.shippingName || invoice.customerName,
      address1: invoice.shippingAddress || '',
      address2: invoice.shippingAddress2 || '',
      city: invoice.shippingCity || '',
      state: invoice.shippingState || '',
      pincode: invoice.shippingPincode || '',
    } : undefined,
    
    items: invoice.items.map((item: any) => ({
      id: item.id,
      productCode: item.productCode || item.code,
      productName: item.productName || item.name,
      description: item.description || `${item.color || ''} ${item.size || ''}`.trim(),
      hsnCode: item.hsnCode || item.hsn,
      quantity: parseFloat(item.quantity) || 0,
      unit: item.unit || 'Pcs',
      rate: parseFloat(item.rate) || 0,
      discount: parseFloat(item.discount) || 0,
      discountPercent: parseFloat(item.discountPercent) || 0,
      taxRate: parseFloat(item.taxRate) || 18,
      taxAmount: parseFloat(item.taxAmount) || 0,
      amount: parseFloat(item.amount) || 0,
    })),
    
    subtotal: parseFloat(invoice.subtotal) || 0,
    discount: parseFloat(invoice.discount) || 0,
    taxAmount: parseFloat(invoice.taxAmount) || 0,
    otherCharges: parseFloat(invoice.otherCharges) || 0,
    roundOff: parseFloat(invoice.roundOff) || 0,
    grandTotal: parseFloat(invoice.grandTotal) || 0,
    
    notes: invoice.notes || invoice.remarks || '',
  };
};
```

---

### **Step 3: Add Print Button to Your Page**

Add a print button that triggers the print:

```tsx
function SalesInvoicePage() {
  const printRef = useRef<HTMLDivElement>(null);
  const [invoice, setInvoice] = useState<any>(null);
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  const handlePrint = () => {
    setShowPrintPreview(true);
    // Delay to ensure component renders
    setTimeout(() => {
      printDocument();
    }, 100);
  };

  const handlePrintDirect = () => {
    setShowPrintPreview(true);
    setTimeout(() => {
      window.print();
      setShowPrintPreview(false);
    }, 100);
  };

  return (
    <div>
      {/* Your invoice form/view */}
      <div className="invoice-content">
        {/* ... invoice details ... */}
      </div>

      {/* Print Button */}
      <div className="flex gap-2">
        <Button onClick={handlePrint} className="flex items-center gap-2">
          <Printer className="h-4 w-4" />
          Print Invoice
        </Button>
        
        <Button 
          variant="outline" 
          onClick={handlePrintDirect}
          className="flex items-center gap-2"
        >
          <Printer className="h-4 w-4" />
          Quick Print
        </Button>
      </div>

      {/* Hidden Print Component */}
      {showPrintPreview && invoice && (
        <div className="hidden print:block">
          <PrintDocument 
            ref={printRef}
            data={preparePrintData(invoice)} 
          />
        </div>
      )}
    </div>
  );
}
```

---

### **Step 4: Add Print Styles to Your Global CSS**

Add to `/styles/globals.css`:

```css
/* Print Styles */
@media print {
  /* Hide everything except print content */
  body > *:not(.print-content) {
    display: none !important;
  }
  
  /* Hide navigation, sidebar, etc. */
  .no-print,
  nav,
  aside,
  header:not(.print-header),
  footer:not(.print-footer),
  .sidebar,
  .breadcrumb,
  button:not(.print-button) {
    display: none !important;
  }
  
  /* Show only print content */
  .print-content {
    display: block !important;
    margin: 0;
    padding: 0;
  }
  
  /* Remove shadows and borders that don't print well */
  .print-content * {
    box-shadow: none !important;
  }
  
  /* Ensure colors print */
  .print-content {
    print-color-adjust: exact !important;
    -webkit-print-color-adjust: exact !important;
    color-adjust: exact !important;
  }
}

/* Print Preview Mode */
.print-preview-mode {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #f3f4f6;
  z-index: 9999;
  overflow: auto;
  padding: 2rem;
}
```

---

## 💡 Complete Example: Sales Invoice Page

```tsx
// pages/SalesInvoice/InvoiceViewPage.tsx

import { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { PrintDocument, InvoiceData } from '../../components/PrintDocument';
import { printDocument } from '../../utils/printTemplateService';
import { Button } from '../../components/ui/button';
import { Printer, Download, Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';

export function InvoiceViewPage() {
  const { id } = useParams();
  const printRef = useRef<HTMLDivElement>(null);
  const [invoice, setInvoice] = useState<any>(null);
  const [showPrintDialog, setShowPrintDialog] = useState(false);

  // Load invoice data
  useEffect(() => {
    // Load from your data source
    const loadedInvoice = {
      invoiceNumber: 'INV-2025-0001',
      date: '2025-01-15',
      dueDate: '2025-02-14',
      customerName: 'ABC Enterprises Pvt Ltd',
      customerAddress: '456 Customer Road, Building B',
      customerCity: 'Mumbai',
      customerState: 'Maharashtra',
      customerPincode: '400001',
      customerGSTIN: '27XYZAB5678C1Z9',
      customerPhone: '+91 98765 00000',
      items: [
        {
          id: '1',
          productCode: 'PROD-001',
          productName: 'Premium Cotton Fabric',
          description: 'Royal Blue, 60" width',
          hsnCode: '5208',
          quantity: 100,
          unit: 'Mtrs',
          rate: 1000,
          taxRate: 18,
          taxAmount: 18000,
          amount: 118000,
        },
        {
          id: '2',
          productCode: 'PROD-002',
          productName: 'Polyester Thread Spool',
          description: 'White, 40s count',
          hsnCode: '5401',
          quantity: 50,
          unit: 'Pcs',
          rate: 200,
          taxRate: 12,
          taxAmount: 1200,
          amount: 11200,
        },
      ],
      subtotal: 110000,
      taxAmount: 19200,
      grandTotal: 129200,
    };
    setInvoice(loadedInvoice);
  }, [id]);

  const preparePrintData = (): InvoiceData => {
    return {
      documentType: 'sales-invoice',
      documentNumber: invoice.invoiceNumber,
      documentDate: invoice.date,
      dueDate: invoice.dueDate,
      
      billTo: {
        name: invoice.customerName,
        address1: invoice.customerAddress,
        city: invoice.customerCity,
        state: invoice.customerState,
        pincode: invoice.customerPincode,
        phone: invoice.customerPhone,
        gstin: invoice.customerGSTIN,
      },
      
      items: invoice.items,
      
      subtotal: invoice.subtotal,
      taxAmount: invoice.taxAmount,
      grandTotal: invoice.grandTotal,
    };
  };

  const handlePrint = () => {
    printDocument();
  };

  const handlePreview = () => {
    setShowPrintDialog(true);
  };

  if (!invoice) return <div>Loading...</div>;

  return (
    <div className="p-6">
      {/* Invoice Display */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Invoice #{invoice.invoiceNumber}</h1>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={handlePreview}>
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={handlePrint}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Invoice Details Display */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-sm text-gray-500">Customer</p>
            <p className="font-medium">{invoice.customerName}</p>
            <p className="text-sm">{invoice.customerAddress}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Invoice Date</p>
            <p className="font-medium">{new Date(invoice.date).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Item</th>
              <th className="text-right p-2">Qty</th>
              <th className="text-right p-2">Rate</th>
              <th className="text-right p-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item: any) => (
              <tr key={item.id} className="border-b">
                <td className="p-2">{item.productName}</td>
                <td className="text-right p-2">{item.quantity} {item.unit}</td>
                <td className="text-right p-2">₹{item.rate}</td>
                <td className="text-right p-2">₹{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end mt-4">
          <div className="w-64">
            <div className="flex justify-between py-2">
              <span>Subtotal:</span>
              <span>₹{invoice.subtotal}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Tax:</span>
              <span>₹{invoice.taxAmount}</span>
            </div>
            <div className="flex justify-between py-2 font-bold text-lg border-t">
              <span>Total:</span>
              <span>₹{invoice.grandTotal}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Print Component - Always rendered */}
      <div className="hidden print:block">
        <PrintDocument 
          ref={printRef}
          data={preparePrintData()} 
        />
      </div>

      {/* Preview Dialog */}
      <Dialog open={showPrintDialog} onOpenChange={setShowPrintDialog}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>Print Preview</DialogTitle>
          </DialogHeader>
          <div className="bg-gray-100 p-6">
            <PrintDocument data={preparePrintData()} />
          </div>
          <div className="flex justify-end gap-2 p-4">
            <Button variant="outline" onClick={() => setShowPrintDialog(false)}>
              Close
            </Button>
            <Button onClick={() => { handlePrint(); setShowPrintDialog(false); }}>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

---

## 🎨 How Template Selection Works

### **Automatic Template Loading**

When you call `PrintDocument` with `documentType: 'sales-invoice'`:

1. Component loads saved template from `localStorage` using key: `print-template-sales-invoice`
2. If template exists → Uses saved settings (template style, colors, options)
3. If no template → Uses default (Modern template with blue color)
4. Renders invoice with selected template

### **Template Settings Flow**

```
User Action → Template Storage → Print Rendering
─────────────────────────────────────────────────

1. Settings → Print tab
2. Select "Sales Invoice"
3. Choose "Classic" template
4. Enable "Show Bank Details"
5. Select "Green" color
6. Click "Save Template"
   ↓
7. Saved to: localStorage['print-template-sales-invoice']
   ↓
8. User goes to Sales Invoice page
9. Clicks "Print Invoice"
   ↓
10. PrintDocument loads template from localStorage
11. Renders invoice using Classic template
12. Green color, Bank details visible
13. Window.print() opens print dialog
```

---

## 📄 Document Type Mapping

| Document Type | Key | Usage |
|---------------|-----|-------|
| Sales Invoice | `sales-invoice` | `/sales-invoice/view/:id` |
| Export Invoice | `export-invoice` | `/export-invoice/view/:id` |
| Purchase Order | `purchase-order` | `/purchase-order/view/:id` |
| Purchase Invoice | `purchase-invoice` | `/purchase-invoice/view/:id` |
| Quotation | `quotation` | `/quotation/view/:id` |
| Delivery Challan | `delivery-challan` | `/delivery-challan/view/:id` |
| Receipt Voucher | `receipt-voucher` | `/voucher/receipt/:id` |
| Payment Voucher | `payment-voucher` | `/voucher/payment/:id` |
| Credit Note | `credit-note` | `/credit-note/view/:id` |
| Debit Note | `debit-note` | `/debit-note/view/:id` |

---

## 🔧 Advanced: Custom Company Details

Update company details in `/utils/printTemplateService.ts`:

```typescript
export function getCompanyDetails() {
  // Option 1: Hardcoded
  return {
    name: 'YOUR COMPANY NAME',
    address1: 'Your Address Line 1',
    // ... etc
  };

  // Option 2: From localStorage
  const saved = localStorage.getItem('companySettings');
  return saved ? JSON.parse(saved) : defaultCompany;

  // Option 3: From your store/context
  const company = useCompanyStore.getState().company;
  return company;
}
```

---

## 🎯 Quick Integration Checklist

- [ ] Import `PrintDocument` and `InvoiceData` types
- [ ] Create `preparePrintData()` function
- [ ] Add Print button to your page
- [ ] Add hidden print component: `<div className="hidden print:block"><PrintDocument ... /></div>`
- [ ] Add print styles to globals.css
- [ ] Test printing with different templates
- [ ] Verify template settings are being applied

---

## 🚀 You're Done!

Now when users:
1. Configure templates in **Settings → Print**
2. Save template for "Sales Invoice"
3. Go to any Sales Invoice page
4. Click "Print"

**→ The invoice prints with their chosen template!** 🎉

---

## 💡 Tips

- Always render `<PrintDocument>` with `className="hidden print:block"`
- Use `setTimeout()` before calling `window.print()` to ensure rendering
- Test with different browsers (Chrome print-to-PDF works best)
- Consider adding a "Print Preview" dialog for better UX
- Template settings are per-document-type (Sales Invoice settings don't affect Purchase Orders)

---

## 🆘 Troubleshooting

**Problem:** Template not loading
- **Solution:** Check localStorage key matches document type exactly

**Problem:** Colors not printing
- **Solution:** Ensure `print-color-adjust: exact` in CSS

**Problem:** Page breaks in wrong places
- **Solution:** Add CSS: `page-break-inside: avoid` to table rows

**Problem:** Blank page prints
- **Solution:** Check `.print-content` class is present on PrintDocument root div
