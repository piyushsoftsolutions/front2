# Send Documents Feature

## Overview
The Send Documents feature allows users to send invoices, vouchers, and orders directly to customers and suppliers via Email or WhatsApp with professional templates.

## Features

### ✉️ Email Integration
- Professional email templates
- Customizable subject and body
- PDF attachment support (coming soon)
- Copy message functionality

### 💬 WhatsApp Integration
- Formatted WhatsApp messages
- Direct integration with WhatsApp Web/App
- Pre-filled messages
- Emoji support for better engagement

### 📄 Supported Documents
- Sales Invoice
- Purchase Invoice
- Payment Voucher
- Receipt Voucher
- Sales Order
- Purchase Order

## Usage

### Basic Integration

```tsx
import { SendDocumentButton } from '../components/SendDocumentButton';

// In your component
<SendDocumentButton
  documentType="Sales Invoice"
  documentNumber="INV/2025/001"
  documentData={{
    customerName: 'ABC Traders',
    email: 'customer@example.com',
    phone: '+91 98765 43210',
    amount: 125000,
    date: new Date().toISOString(),
    items: [
      { name: 'Product A', quantity: 10, rate: 5000, amount: 50000 }
    ]
  }}
/>
```

### Using the Hook

```tsx
import { SendDocumentDialog } from '../components/SendDocumentDialog';
import { useSendDocument } from '../hooks/useSendDocument';

function MyComponent() {
  const { isOpen, documentType, documentNumber, documentData, 
          openSendDialog, closeSendDialog } = useSendDocument();

  const handleSend = () => {
    openSendDialog(
      'Sales Invoice',
      'INV/2025/001',
      {
        customerName: 'ABC Traders',
        email: 'customer@example.com',
        phone: '+91 98765 43210',
        amount: 125000,
        date: new Date().toISOString()
      }
    );
  };

  return (
    <>
      <button onClick={handleSend}>Send Invoice</button>
      
      <SendDocumentDialog
        open={isOpen}
        onClose={closeSendDialog}
        documentType={documentType}
        documentNumber={documentNumber}
        documentData={documentData}
      />
    </>
  );
}
```

### Button Variants

```tsx
// Default button
<SendDocumentButton
  documentType="Sales Invoice"
  documentNumber="INV/2025/001"
  documentData={data}
/>

// Dropdown button with method selection
<SendDocumentButton
  documentType="Sales Invoice"
  documentNumber="INV/2025/001"
  documentData={data}
  variant="dropdown"
/>

// Icon-only button
<SendDocumentButton
  documentType="Sales Invoice"
  documentNumber="INV/2025/001"
  documentData={data}
  variant="icon"
/>
```

## Document Data Structure

```typescript
interface DocumentData {
  // Party Information
  customerName?: string;
  supplierName?: string;
  partyName?: string;
  email?: string;
  phone?: string;
  
  // Document Details
  amount: number;
  date: string;
  totalAmount?: number;
  balance?: number;
  
  // Line Items (optional)
  items?: Array<{
    name: string;
    quantity: number;
    rate: number;
    amount: number;
  }>;
}
```

## Email Template

The system generates professional email templates based on document type:

### Sales Invoice Example
```
Dear ABC Traders,

Thank you for your business. Please find the details of your invoice below:

📄 Invoice Number: INV/2025/001
📅 Date: 29/11/2025
💰 Total Amount: ₹1,25,000.00

Items:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Product A
   Qty: 10 × ₹5000.00 = ₹50000.00
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Please make the payment at your earliest convenience.

Best regards,
SmartKhata Team
```

## WhatsApp Template

WhatsApp messages are formatted with emojis and markdown:

### Sales Invoice Example
```
*SmartKhata* 📊

Dear *ABC Traders*,

Thank you for your business! 🙏

📄 *Invoice Details*
━━━━━━━━━━━━━━━━━
Invoice No: *INV/2025/001*
Date: 29/11/2025
Amount: *₹1,25,000.00*

📦 *Items:*
1. Product A
   10 × ₹5000.00 = ₹50000.00

Please make the payment at your earliest convenience.

Thank you! 🙏
_SmartKhata Accounting System_
```

## Phone Number Format

For WhatsApp, phone numbers should include country code:
- India: `+91 98765 43210`
- International format: `+[country code] [number]`

The system automatically adds +91 if no country code is provided.

## Demo

Access the demo page at: `/send-documents`

This shows all document types and how to integrate the feature.

## Integration Examples

### In Invoice List Page
```tsx
// Add to action column
{
  id: "actions",
  header: "Actions",
  cell: (row: Invoice) => (
    <div className="flex gap-2">
      <Button onClick={() => handleEdit(row)}>Edit</Button>
      <SendDocumentButton
        documentType="Sales Invoice"
        documentNumber={row.invoiceNumber}
        documentData={{
          customerName: row.customerName,
          email: row.customerEmail,
          phone: row.customerPhone,
          amount: row.totalAmount,
          date: row.date,
          items: row.items
        }}
        variant="icon"
      />
    </div>
  )
}
```

### In Invoice Detail Page
```tsx
<div className="flex gap-3">
  <Button onClick={handlePrint}>
    <Printer className="w-4 h-4 mr-2" />
    Print
  </Button>
  
  <SendDocumentButton
    documentType="Sales Invoice"
    documentNumber={invoice.invoiceNumber}
    documentData={{
      customerName: invoice.customerName,
      email: invoice.customerEmail,
      phone: invoice.customerPhone,
      amount: invoice.totalAmount,
      date: invoice.date,
      items: invoice.items
    }}
    variant="dropdown"
  />
</div>
```

### In Voucher Pages
```tsx
<SendDocumentButton
  documentType="Payment Voucher"
  documentNumber={voucher.voucherNumber}
  documentData={{
    supplierName: voucher.partyName,
    email: voucher.email,
    phone: voucher.phone,
    amount: voucher.amount,
    balance: voucher.balance,
    date: voucher.date
  }}
/>
```

## Future Enhancements

- [ ] PDF generation and attachment for emails
- [ ] Email delivery tracking
- [ ] WhatsApp message read receipts
- [ ] Bulk sending support
- [ ] SMS integration
- [ ] Custom template editor
- [ ] Email/WhatsApp history tracking
- [ ] Scheduled sending
- [ ] Multiple recipient support
- [ ] Attachment support (purchase orders, terms & conditions)

## Notes

- Email sending requires backend API integration (currently simulated)
- WhatsApp uses `wa.me` link which opens WhatsApp Web or App
- PDF generation will be implemented in future updates
- Copy functionality works on all modern browsers
- Templates are customizable through the dialog
