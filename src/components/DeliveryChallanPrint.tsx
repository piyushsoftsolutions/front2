import { useEffect } from "react";
import { Button } from "./ui/button";
import { Printer, X } from "lucide-react";

interface DeliveryChallanPrintProps {
  challan: any;
  company?: any;
  onClose: () => void;
}

export function DeliveryChallanPrint({ challan, company, onClose }: DeliveryChallanPrintProps) {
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

  const challanType = challan.challanType || challan.type || 'delivery';

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      {/* Print Controls */}
      <div className="print:hidden sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg z-10 p-4 flex items-center justify-between">
        <h2 className="text-white font-medium">Delivery Challan Print Preview</h2>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-white text-purple-600 hover:bg-purple-50">
            <Printer className="h-4 w-4 mr-2" />
            Print Challan
          </Button>
          <Button onClick={onClose} variant="outline" className="bg-white hover:bg-purple-50">
            <X className="h-4 w-4 mr-2" />
            Close
          </Button>
        </div>
      </div>

      {/* Print Content */}
      <div className="max-w-[210mm] mx-auto bg-white p-8 print:p-0">
        <div className="border-4 border-purple-600 print:border-2">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 text-center print:bg-purple-600">
            <h1 className="text-3xl font-bold mb-2">{companyInfo.name}</h1>
            <p className="text-sm">{companyInfo.address}</p>
            <div className="flex justify-center gap-6 mt-2 text-sm">
              <span>Phone: {companyInfo.phone}</span>
              <span>Email: {companyInfo.email}</span>
            </div>
            <div className="mt-1 text-sm">
              <span>GSTIN: {companyInfo.gstin}</span>
            </div>
          </div>

          {/* Document Type */}
          <div className="bg-purple-100 text-center py-3 border-t-2 border-b-2 border-purple-300">
            <h2 className="text-xl font-bold text-purple-800">
              {challanType === 'job-work' ? 'JOB WORK DELIVERY CHALLAN' : 'DELIVERY CHALLAN'}
            </h2>
            <p className="text-xs text-purple-700 mt-1">
              {challanType === 'job-work' ? '(Under Section 143 of CGST Act)' : '(Without Tax Invoice)'}
            </p>
          </div>

          {/* Challan Details */}
          <div className="grid grid-cols-2 border-b-2 border-purple-200">
            <div className="p-4 border-r-2 border-purple-200">
              <div className="space-y-2">
                <div className="flex">
                  <span className="font-semibold w-32">Challan No:</span>
                  <span>{challan.challanNumber || challan.number || challan.id || 'DC-001'}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-32">Date:</span>
                  <span>{formatDate(challan.challanDate || challan.date || new Date())}</span>
                </div>
                {challan.invoiceNumber && (
                  <div className="flex">
                    <span className="font-semibold w-32">Invoice Ref:</span>
                    <span>{challan.invoiceNumber}</span>
                  </div>
                )}
                {challan.orderNumber && (
                  <div className="flex">
                    <span className="font-semibold w-32">Order No:</span>
                    <span>{challan.orderNumber}</span>
                  </div>
                )}
                <div className="flex">
                  <span className="font-semibold w-32">Purpose:</span>
                  <span className="uppercase text-purple-700 font-medium">
                    {challanType === 'job-work' ? 'Job Work' : 
                     challanType === 'sample' ? 'Sample' :
                     challanType === 'return' ? 'Sales Return' : 'Delivery'}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-bold text-purple-700 mb-2">Consignee Details:</h3>
              <div className="space-y-1">
                <p className="font-semibold">{challan.customer?.name || challan.customerName || challan.consigneeName || 'Customer Name'}</p>
                {challan.deliveryAddress && <p className="text-sm">{challan.deliveryAddress}</p>}
                {(challan.customer?.address && !challan.deliveryAddress) && <p className="text-sm">{challan.customer.address}</p>}
                {challan.customer?.phone && <p className="text-sm">Phone: {challan.customer.phone}</p>}
                {challan.customer?.gstin && <p className="text-sm">GSTIN: {challan.customer.gstin}</p>}
              </div>
            </div>
          </div>

          {/* Transport Details */}
          {(challan.transporterName || challan.vehicleNumber || challan.lrNumber) && (
            <div className="grid grid-cols-3 p-4 bg-purple-50 border-b-2 border-purple-200">
              {challan.transporterName && (
                <div>
                  <span className="text-sm font-semibold">Transporter:</span>
                  <p className="text-sm">{challan.transporterName}</p>
                </div>
              )}
              {challan.vehicleNumber && (
                <div>
                  <span className="text-sm font-semibold">Vehicle No:</span>
                  <p className="text-sm">{challan.vehicleNumber}</p>
                </div>
              )}
              {challan.lrNumber && (
                <div>
                  <span className="text-sm font-semibold">LR/CN No:</span>
                  <p className="text-sm">{challan.lrNumber}</p>
                </div>
              )}
            </div>
          )}

          {/* Line Items */}
          <div className="p-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-purple-100 border-2 border-purple-300">
                  <th className="border border-purple-300 p-2 text-left w-12">#</th>
                  <th className="border border-purple-300 p-2 text-left">Description</th>
                  <th className="border border-purple-300 p-2 text-left w-24">HSN Code</th>
                  <th className="border border-purple-300 p-2 text-center w-20">Quantity</th>
                  <th className="border border-purple-300 p-2 text-left w-20">Unit</th>
                  <th className="border border-purple-300 p-2 text-right w-24">Rate</th>
                  <th className="border border-purple-300 p-2 text-right w-28">Value</th>
                </tr>
              </thead>
              <tbody>
                {challan.lineItems?.map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="border border-purple-200 p-2 text-center">{index + 1}</td>
                    <td className="border border-purple-200 p-2">
                      {item.description || item.product?.name}
                    </td>
                    <td className="border border-purple-200 p-2">
                      {item.hsnCode || '-'}
                    </td>
                    <td className="border border-purple-200 p-2 text-center font-medium">
                      {item.quantity}
                    </td>
                    <td className="border border-purple-200 p-2">
                      {item.unit || 'pcs'}
                    </td>
                    <td className="border border-purple-200 p-2 text-right">
                      ₹{(item.rate || 0).toFixed(2)}
                    </td>
                    <td className="border border-purple-200 p-2 text-right font-medium">
                      ₹{(item.amount || 0).toFixed(2)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-purple-50">
                  <td colSpan={6} className="border border-purple-300 p-2 text-right font-semibold">
                    Total Value:
                  </td>
                  <td className="border border-purple-300 p-2 text-right font-bold">
                    ₹{challan.lineItems?.reduce((sum: number, item: any) => sum + (item.amount || 0), 0).toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Notes */}
          {challan.notes && (
            <div className="p-4 border-t-2 border-purple-200">
              <h4 className="font-semibold mb-1">Notes:</h4>
              <p className="text-sm">{challan.notes}</p>
            </div>
          )}

          {/* Important Notice */}
          <div className="p-4 bg-yellow-50 border-t-2 border-purple-200">
            <p className="text-sm font-semibold text-yellow-800">Important:</p>
            <ul className="text-xs text-yellow-700 list-disc ml-5 mt-1 space-y-1">
              <li>Goods sent on {challanType === 'job-work' ? 'job work basis' : 'delivery/sale basis'}</li>
              <li>This is not a tax invoice. Tax invoice will follow separately</li>
              <li>Please verify quantity and quality upon receipt</li>
              <li>Goods once delivered will not be taken back</li>
            </ul>
          </div>

          {/* Footer */}
          <div className="bg-purple-50 p-4 border-t-2 border-purple-200">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="font-semibold mb-2">Prepared By:</p>
                <div className="border-t-2 border-gray-400 mt-8 pt-1 text-center text-sm">
                  Name & Signature
                </div>
              </div>
              <div>
                <p className="font-semibold mb-2">Receiver's Signature:</p>
                <div className="border-t-2 border-gray-400 mt-8 pt-1 text-center text-sm">
                  Name, Signature & Date
                </div>
              </div>
            </div>
            <p className="text-xs text-center mt-4">Goods received in good condition</p>
          </div>
        </div>
      </div>
    </div>
  );
}
