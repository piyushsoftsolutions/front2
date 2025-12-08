import { useEffect } from "react";
import { Button } from "./ui/button";
import { Printer, X } from "lucide-react";

interface SalesOrderPrintProps {
  order: any;
  company?: any;
  onClose: () => void;
}

export function SalesOrderPrint({ order, company, onClose }: SalesOrderPrintProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const companyInfo = company || {
    name: "Your Company Name",
    address: "123 Business Street, City, State - 400001",
    phone: "+91 98765 43210",
    email: "info@yourcompany.com",
    gstin: "27XXXXX1234X1ZX",
    pan: "XXXXX1234X",
  };

  const formatDate = (date: string | Date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const calculateSubtotal = () => {
    if (!order.lineItems || order.lineItems.length === 0) return 0;
    return order.lineItems.reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
  };

  const calculateTotalTax = () => {
    if (!order.lineItems || order.lineItems.length === 0) return 0;
    return order.lineItems.reduce((sum: number, item: any) => sum + (item.taxAmount || 0), 0);
  };

  const subtotal = calculateSubtotal();
  const totalTax = calculateTotalTax();
  const total = subtotal + totalTax;

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      {/* Print Controls */}
      <div className="print:hidden sticky top-0 bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg z-10 p-4 flex items-center justify-between">
        <h2 className="text-white font-medium">Sales Order Print Preview</h2>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-white text-orange-600 hover:bg-orange-50">
            <Printer className="h-4 w-4 mr-2" />
            Print Order
          </Button>
          <Button onClick={onClose} variant="outline" className="bg-white hover:bg-orange-50">
            <X className="h-4 w-4 mr-2" />
            Close
          </Button>
        </div>
      </div>

      {/* Print Content */}
      <div className="max-w-[210mm] mx-auto bg-white p-8 print:p-0">
        <div className="border-4 border-orange-600 print:border-2">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-6 text-center print:bg-orange-600">
            <h1 className="text-3xl font-bold mb-2">{companyInfo.name}</h1>
            <p className="text-sm">{companyInfo.address}</p>
            <div className="flex justify-center gap-6 mt-2 text-sm">
              <span>Phone: {companyInfo.phone}</span>
              <span>Email: {companyInfo.email}</span>
            </div>
            <div className="flex justify-center gap-6 mt-1 text-sm">
              <span>GSTIN: {companyInfo.gstin}</span>
              <span>PAN: {companyInfo.pan}</span>
            </div>
          </div>

          {/* Document Type */}
          <div className="bg-orange-100 text-center py-3 border-t-2 border-b-2 border-orange-300">
            <h2 className="text-xl font-bold text-orange-800">SALES ORDER</h2>
          </div>

          {/* Order Details */}
          <div className="grid grid-cols-2 border-b-2 border-orange-200">
            <div className="p-4 border-r-2 border-orange-200">
              <div className="space-y-2">
                <div className="flex">
                  <span className="font-semibold w-32">Order No:</span>
                  <span>{order.orderNumber || order.id || 'SO-001'}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-32">Order Date:</span>
                  <span>{formatDate(order.orderDate || order.date || new Date())}</span>
                </div>
                {order.deliveryDate && (
                  <div className="flex">
                    <span className="font-semibold w-32">Delivery Date:</span>
                    <span>{formatDate(order.deliveryDate)}</span>
                  </div>
                )}
                {order.poNumber && (
                  <div className="flex">
                    <span className="font-semibold w-32">PO Number:</span>
                    <span>{order.poNumber}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-bold text-orange-700 mb-2">Customer Details:</h3>
              <div className="space-y-1">
                <p className="font-semibold">{order.customer?.name || order.customerName || 'Customer Name'}</p>
                {order.customer?.address && <p className="text-sm">{order.customer.address}</p>}
                {order.customer?.phone && <p className="text-sm">Phone: {order.customer.phone}</p>}
                {order.customer?.gstin && <p className="text-sm">GSTIN: {order.customer.gstin}</p>}
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="p-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-orange-100 border-2 border-orange-300">
                  <th className="border border-orange-300 p-2 text-left w-12">#</th>
                  <th className="border border-orange-300 p-2 text-left">Description</th>
                  <th className="border border-orange-300 p-2 text-right w-20">Qty</th>
                  <th className="border border-orange-300 p-2 text-right w-24">Rate</th>
                  <th className="border border-orange-300 p-2 text-right w-24">Tax</th>
                  <th className="border border-orange-300 p-2 text-right w-28">Amount</th>
                </tr>
              </thead>
              <tbody>
                {order.lineItems?.map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="border border-orange-200 p-2 text-center">{index + 1}</td>
                    <td className="border border-orange-200 p-2">
                      <div>{item.description || item.product?.name}</div>
                      {item.hsnCode && <div className="text-xs text-gray-600">HSN: {item.hsnCode}</div>}
                    </td>
                    <td className="border border-orange-200 p-2 text-right">
                      {item.quantity} {item.unit}
                    </td>
                    <td className="border border-orange-200 p-2 text-right">
                      ₹{(item.rate || 0).toFixed(2)}
                    </td>
                    <td className="border border-orange-200 p-2 text-right">
                      ₹{(item.taxAmount || 0).toFixed(2)}
                    </td>
                    <td className="border border-orange-200 p-2 text-right font-medium">
                      ₹{(item.amount || 0).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="grid grid-cols-2 border-t-2 border-orange-200">
            <div className="p-4">
              {order.notes && (
                <div>
                  <h4 className="font-semibold mb-1">Notes:</h4>
                  <p className="text-sm">{order.notes}</p>
                </div>
              )}
            </div>
            <div className="p-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-medium">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span className="font-medium">₹{totalTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t-2 border-orange-300">
                <span className="font-bold text-lg">Total:</span>
                <span className="font-bold text-lg">₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-orange-50 p-4 border-t-2 border-orange-200 text-center text-sm">
            <p className="font-semibold">Terms & Conditions Apply</p>
            <p className="text-xs mt-1">This is a computer-generated sales order and does not require a signature</p>
          </div>
        </div>
      </div>
    </div>
  );
}
