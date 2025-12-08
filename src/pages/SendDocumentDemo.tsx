import React from 'react';
import { Mail, MessageCircle, FileText, Receipt, ShoppingCart, Package } from 'lucide-react';
import { SendDocumentDialog } from '../components/SendDocumentDialog';
import { useSendDocument } from '../hooks/useSendDocument';

export default function SendDocumentDemo() {
  const { isOpen, documentType, documentNumber, documentData, openSendDialog, closeSendDialog } =
    useSendDocument();

  // Sample data for demonstration
  const sampleInvoice = {
    documentNumber: 'INV/2025/001',
    customerName: 'ABC Traders Pvt Ltd',
    email: 'accounts@abctraders.com',
    phone: '+91 98765 43210',
    amount: 125000,
    date: new Date().toISOString(),
    items: [
      { name: 'Product A', quantity: 10, rate: 5000, amount: 50000 },
      { name: 'Product B', quantity: 15, rate: 3000, amount: 45000 },
      { name: 'Product C', quantity: 20, rate: 1500, amount: 30000 },
    ],
    totalAmount: 125000,
  };

  const samplePaymentVoucher = {
    documentNumber: 'PAY/2025/045',
    partyName: 'XYZ Suppliers',
    email: 'payments@xyzsuppliers.com',
    phone: '+91 87654 32109',
    amount: 75000,
    balance: 25000,
    date: new Date().toISOString(),
  };

  const sampleReceiptVoucher = {
    documentNumber: 'REC/2025/092',
    customerName: 'Premium Textiles Ltd',
    email: 'finance@premiumtextiles.com',
    phone: '+91 99887 76655',
    amount: 150000,
    balance: 0,
    date: new Date().toISOString(),
  };

  const sampleSalesOrder = {
    documentNumber: 'SO/2025/156',
    customerName: 'Modern Fashions',
    email: 'orders@modernfashions.com',
    phone: '+91 98123 45678',
    amount: 250000,
    date: new Date().toISOString(),
    items: [
      { name: 'Denim Jeans - 32', quantity: 100, rate: 800, amount: 80000 },
      { name: 'Cotton Shirts - M', quantity: 150, rate: 600, amount: 90000 },
      { name: 'T-Shirts - L', quantity: 200, rate: 400, amount: 80000 },
    ],
  };

  const documents = [
    {
      icon: FileText,
      title: 'Sales Invoice',
      description: 'Send sales invoice via email or WhatsApp',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      onClick: () =>
        openSendDialog('Sales Invoice', sampleInvoice.documentNumber, {
          customerName: sampleInvoice.customerName,
          email: sampleInvoice.email,
          phone: sampleInvoice.phone,
          amount: sampleInvoice.amount,
          date: sampleInvoice.date,
          items: sampleInvoice.items,
          totalAmount: sampleInvoice.totalAmount,
        }),
    },
    {
      icon: Receipt,
      title: 'Payment Voucher',
      description: 'Send payment confirmation to supplier',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
      onClick: () =>
        openSendDialog('Payment Voucher', samplePaymentVoucher.documentNumber, {
          partyName: samplePaymentVoucher.partyName,
          email: samplePaymentVoucher.email,
          phone: samplePaymentVoucher.phone,
          amount: samplePaymentVoucher.amount,
          balance: samplePaymentVoucher.balance,
          date: samplePaymentVoucher.date,
        }),
    },
    {
      icon: Receipt,
      title: 'Receipt Voucher',
      description: 'Send payment receipt to customer',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      onClick: () =>
        openSendDialog('Receipt Voucher', sampleReceiptVoucher.documentNumber, {
          customerName: sampleReceiptVoucher.customerName,
          email: sampleReceiptVoucher.email,
          phone: sampleReceiptVoucher.phone,
          amount: sampleReceiptVoucher.amount,
          balance: sampleReceiptVoucher.balance,
          date: sampleReceiptVoucher.date,
        }),
    },
    {
      icon: ShoppingCart,
      title: 'Sales Order',
      description: 'Send order confirmation to customer',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      onClick: () =>
        openSendDialog('Sales Order', sampleSalesOrder.documentNumber, {
          customerName: sampleSalesOrder.customerName,
          email: sampleSalesOrder.email,
          phone: sampleSalesOrder.phone,
          amount: sampleSalesOrder.amount,
          date: sampleSalesOrder.date,
          items: sampleSalesOrder.items,
        }),
    },
    {
      icon: Package,
      title: 'Purchase Order',
      description: 'Send PO to supplier via email/WhatsApp',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      onClick: () =>
        openSendDialog('Purchase Order', 'PO/2025/089', {
          supplierName: 'Global Fabrics Inc',
          email: 'orders@globalfabrics.com',
          phone: '+91 98765 12345',
          amount: 180000,
          date: new Date().toISOString(),
          items: [
            { name: 'Cotton Fabric - White', quantity: 500, rate: 200, amount: 100000 },
            { name: 'Polyester Fabric - Black', quantity: 400, rate: 200, amount: 80000 },
          ],
        }),
    },
    {
      icon: FileText,
      title: 'Purchase Invoice',
      description: 'Send purchase invoice acknowledgment',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      onClick: () =>
        openSendDialog('Purchase Invoice', 'PI/2025/067', {
          supplierName: 'Quality Materials Ltd',
          email: 'billing@qualitymaterials.com',
          phone: '+91 87654 32101',
          amount: 95000,
          date: new Date().toISOString(),
        }),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl mb-2">Send Documents</h1>
          <p className="text-blue-100">
            Email or WhatsApp invoices, vouchers, and orders directly to customers and suppliers
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Feature Highlights */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <Mail className="w-10 h-10 text-blue-600 mb-3" />
            <h3 className="text-lg mb-2 text-gray-900">Email Integration</h3>
            <p className="text-sm text-gray-600">
              Professional email templates with PDF attachments
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <MessageCircle className="w-10 h-10 text-green-600 mb-3" />
            <h3 className="text-lg mb-2 text-gray-900">WhatsApp Messages</h3>
            <p className="text-sm text-gray-600">
              Instant delivery with formatted messages
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <FileText className="w-10 h-10 text-purple-600 mb-3" />
            <h3 className="text-lg mb-2 text-gray-900">All Documents</h3>
            <p className="text-sm text-gray-600">
              Invoices, vouchers, orders - all in one place
            </p>
          </div>
        </div>

        {/* Document Cards */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl mb-6 text-gray-900">Select Document Type to Send</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc, index) => {
              const Icon = doc.icon;
              return (
                <div
                  key={index}
                  onClick={doc.onClick}
                  className="bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 transition-all cursor-pointer overflow-hidden group hover:shadow-lg"
                >
                  <div className={`h-2 bg-gradient-to-r ${doc.color}`}></div>
                  <div className="p-6">
                    <div className={`${doc.bgColor} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className={`w-7 h-7 ${doc.textColor}`} />
                    </div>
                    <h3 className="text-lg mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{doc.description}</p>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        <span>Email</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Usage Guide */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
          <h3 className="text-lg mb-4 text-gray-900">How to Use</h3>
          <div className="grid grid-cols-3 gap-6">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                1
              </div>
              <div>
                <h4 className="text-sm mb-1 text-gray-900">Select Document</h4>
                <p className="text-xs text-gray-600">Choose the type of document you want to send</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                2
              </div>
              <div>
                <h4 className="text-sm mb-1 text-gray-900">Choose Method</h4>
                <p className="text-xs text-gray-600">Select Email or WhatsApp as your delivery method</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                3
              </div>
              <div>
                <h4 className="text-sm mb-1 text-gray-900">Send</h4>
                <p className="text-xs text-gray-600">Review and send the document instantly</p>
              </div>
            </div>
          </div>
        </div>

        {/* Integration Code Example */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg mb-4 text-gray-900">Integration Example</h3>
          <div className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm">
              <code>{`// Import the hook and dialog
import { SendDocumentDialog } from '../components/SendDocumentDialog';
import { useSendDocument } from '../hooks/useSendDocument';

// In your component
const { isOpen, documentType, documentNumber, documentData, 
        openSendDialog, closeSendDialog } = useSendDocument();

// Trigger send dialog
<Button onClick={() => openSendDialog(
  'Sales Invoice',
  'INV/2025/001',
  {
    customerName: 'ABC Traders',
    email: 'customer@example.com',
    phone: '+91 98765 43210',
    amount: 125000,
    date: new Date().toISOString(),
    items: [...] // optional
  }
)}>
  Send Invoice
</Button>

// Add the dialog component
<SendDocumentDialog
  open={isOpen}
  onClose={closeSendDialog}
  documentType={documentType}
  documentNumber={documentNumber}
  documentData={documentData}
/>`}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Send Dialog */}
      <SendDocumentDialog
        open={isOpen}
        onClose={closeSendDialog}
        documentType={documentType}
        documentNumber={documentNumber}
        documentData={documentData}
      />
    </div>
  );
}
