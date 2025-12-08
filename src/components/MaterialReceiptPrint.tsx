import { useEffect } from "react";
import { Button } from "./ui/button";
import { Printer, X } from "lucide-react";

interface MaterialReceiptPrintProps {
  receipt: any;
  company?: any;
  onClose: () => void;
}

export function MaterialReceiptPrint({ receipt, company, onClose }: MaterialReceiptPrintProps) {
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
  };

  const formatDate = (date: string | Date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      {/* Print Controls */}
      <div className="print:hidden sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg z-10 p-4 flex items-center justify-between">
        <h2 className="text-white font-medium">Material Receipt Print Preview</h2>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-white text-green-600 hover:bg-green-50">
            <Printer className="h-4 w-4 mr-2" />
            Print Receipt
          </Button>
          <Button onClick={onClose} variant="outline" className="bg-white hover:bg-green-50">
            <X className="h-4 w-4 mr-2" />
            Close
          </Button>
        </div>
      </div>

      {/* Print Content */}
      <div className="max-w-[210mm] mx-auto bg-white p-8 print:p-0">
        <div className="border-4 border-green-600 print:border-2">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 text-center print:bg-green-600">
            <h1 className="text-3xl font-bold mb-2">{companyInfo.name}</h1>
            <p className="text-sm">{companyInfo.address}</p>
            <div className="flex justify-center gap-6 mt-2 text-sm">
              <span>Phone: {companyInfo.phone}</span>
              <span>Email: {companyInfo.email}</span>
            </div>
          </div>

          {/* Document Type */}
          <div className="bg-green-100 text-center py-3 border-t-2 border-b-2 border-green-300">
            <h2 className="text-xl font-bold text-green-800">GOODS RECEIPT NOTE (GRN)</h2>
          </div>

          {/* Receipt Details */}
          <div className="grid grid-cols-2 border-b-2 border-green-200">
            <div className="p-4 border-r-2 border-green-200">
              <div className="space-y-2">
                <div className="flex">
                  <span className="font-semibold w-32">GRN No:</span>
                  <span>{receipt.grnNumber || receipt.receiptNumber || receipt.id || 'GRN-001'}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-32">Receipt Date:</span>
                  <span>{formatDate(receipt.receiptDate || receipt.date || new Date())}</span>
                </div>
                {receipt.poNumber && (
                  <div className="flex">
                    <span className="font-semibold w-32">PO Number:</span>
                    <span>{receipt.poNumber}</span>
                  </div>
                )}
                {receipt.invoiceNumber && (
                  <div className="flex">
                    <span className="font-semibold w-32">Invoice No:</span>
                    <span>{receipt.invoiceNumber}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-bold text-green-700 mb-2">Supplier Details:</h3>
              <div className="space-y-1">
                <p className="font-semibold">{receipt.supplier?.name || receipt.supplierName || 'Supplier Name'}</p>
                {receipt.supplier?.address && <p className="text-sm">{receipt.supplier.address}</p>}
                {receipt.supplier?.gstin && <p className="text-sm">GSTIN: {receipt.supplier.gstin}</p>}
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="p-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-green-100 border-2 border-green-300">
                  <th className="border border-green-300 p-2 text-left w-12">#</th>
                  <th className="border border-green-300 p-2 text-left">Item Description</th>
                  <th className="border border-green-300 p-2 text-center w-24">Ordered</th>
                  <th className="border border-green-300 p-2 text-center w-24">Received</th>
                  <th className="border border-green-300 p-2 text-left w-24">Unit</th>
                  <th className="border border-green-300 p-2 text-left">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {receipt.lineItems?.map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="border border-green-200 p-2 text-center">{index + 1}</td>
                    <td className="border border-green-200 p-2">
                      <div>{item.description || item.product?.name}</div>
                      {item.hsnCode && <div className="text-xs text-gray-600">HSN: {item.hsnCode}</div>}
                    </td>
                    <td className="border border-green-200 p-2 text-center">
                      {item.orderedQuantity || item.quantity || '-'}
                    </td>
                    <td className="border border-green-200 p-2 text-center font-medium">
                      {item.receivedQuantity || item.quantity || 0}
                    </td>
                    <td className="border border-green-200 p-2">
                      {item.unit || 'pcs'}
                    </td>
                    <td className="border border-green-200 p-2 text-sm">
                      {item.remarks || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quality Check */}
          <div className="p-4 border-t-2 border-green-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Quality Inspection:</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4" />
                      <span>Quantity Verified</span>
                    </label>
                  </div>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4" />
                      <span>Quality Checked</span>
                    </label>
                  </div>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4" />
                      <span>Packaging Condition OK</span>
                    </label>
                  </div>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4" />
                      <span>Documents Verified</span>
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Remarks:</h4>
                <div className="border border-gray-300 p-2 min-h-[80px] text-sm">
                  {receipt.remarks || receipt.notes || ''}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-green-50 p-4 border-t-2 border-green-200">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <p className="font-semibold mb-2">Received By:</p>
                <div className="border-t-2 border-gray-400 mt-8 pt-1 text-center text-sm">
                  Name & Signature
                </div>
              </div>
              <div>
                <p className="font-semibold mb-2">Inspected By:</p>
                <div className="border-t-2 border-gray-400 mt-8 pt-1 text-center text-sm">
                  Name & Signature
                </div>
              </div>
              <div>
                <p className="font-semibold mb-2">Approved By:</p>
                <div className="border-t-2 border-gray-400 mt-8 pt-1 text-center text-sm">
                  Name & Signature
                </div>
              </div>
            </div>
            <p className="text-xs text-center mt-4">Materials received in good condition and accepted into inventory</p>
          </div>
        </div>
      </div>
    </div>
  );
}
