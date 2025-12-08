import { useEffect } from "react";
import { Button } from "./ui/button";
import { Printer, X } from "lucide-react";

interface InvoicePrintProps {
  invoice: any;
  company?: any;
  onClose: () => void;
}

export function InvoicePrint({ invoice, company, onClose }: InvoicePrintProps) {
  useEffect(() => {
    // Prevent body scroll when print view is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  // Default company info if not provided
  const companyInfo = company || {
    name: "Your Company Name",
    address: "123 Business Street, City, State - 400001",
    phone: "+91 98765 43210",
    email: "info@yourcompany.com",
    gstin: "27XXXXX1234X1ZX",
    pan: "XXXXX1234X",
    cin: "U12345MH2020PTC123456"
  };

  // Calculate totals
  const calculateSubtotal = () => {
    if (!invoice.lineItems || invoice.lineItems.length === 0) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => {
      const baseAmount = item.quantity * item.rate;
      return sum + (baseAmount - (item.discountAmount || 0));
    }, 0);
  };

  const calculateTotalTax = () => {
    if (!invoice.lineItems || invoice.lineItems.length === 0) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => sum + (item.taxAmount || 0), 0);
  };

  const calculateTotalDiscount = () => {
    if (!invoice.lineItems || invoice.lineItems.length === 0) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => sum + (item.discountAmount || 0), 0);
  };

  const calculateGrandTotal = () => {
    if (!invoice.lineItems || invoice.lineItems.length === 0) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => sum + (item.amount || 0), 0);
  };

  const calculateCGST = () => {
    if (!invoice.lineItems || invoice.lineItems.length === 0) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => {
      if (item.taxType && item.taxType.startsWith('gst_')) {
        return sum + (item.taxAmount / 2 || 0);
      }
      return sum;
    }, 0);
  };

  const calculateSGST = () => {
    return calculateCGST(); // SGST = CGST for intra-state
  };

  const calculateIGST = () => {
    if (!invoice.lineItems || invoice.lineItems.length === 0) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => {
      if (item.taxType && item.taxType.startsWith('igst_')) {
        return sum + (item.taxAmount || 0);
      }
      return sum;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const totalDiscount = calculateTotalDiscount();
  const cgst = calculateCGST();
  const sgst = calculateSGST();
  const igst = calculateIGST();
  const grandTotal = calculateGrandTotal();

  const formatDate = (date: string | Date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const numberToWords = (num: number): string => {
    const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    
    if (num === 0) return 'Zero';
    
    const convert = (n: number): string => {
      if (n < 10) return units[n];
      if (n < 20) return teens[n - 10];
      if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + units[n % 10] : '');
      if (n < 1000) return units[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' ' + convert(n % 100) : '');
      if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 !== 0 ? ' ' + convert(n % 1000) : '');
      if (n < 10000000) return convert(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 !== 0 ? ' ' + convert(n % 100000) : '');
      return convert(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 !== 0 ? ' ' + convert(n % 10000000) : '');
    };
    
    const rupees = Math.floor(num);
    const paise = Math.round((num - rupees) * 100);
    
    let words = convert(rupees) + ' Rupees';
    if (paise > 0) {
      words += ' and ' + convert(paise) + ' Paise';
    }
    return words + ' Only';
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      {/* Print Controls - Hidden when printing */}
      <div className="print:hidden sticky top-0 bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg z-10 p-4 flex items-center justify-between">
        <h2 className="text-white font-medium">Invoice Print Preview</h2>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-white text-orange-600 hover:bg-orange-50">
            <Printer className="h-4 w-4 mr-2" />
            Print Invoice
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

          {/* Invoice Type */}
          <div className="bg-orange-100 text-center py-3 border-t-2 border-b-2 border-orange-300">
            <h2 className="text-xl font-bold text-orange-800">TAX INVOICE</h2>
          </div>

          {/* Invoice Details and Customer Info */}
          <div className="grid grid-cols-2 border-b-2 border-orange-200">
            {/* Left Side - Invoice Details */}
            <div className="p-4 border-r-2 border-orange-200">
              <div className="space-y-2">
                <div className="flex">
                  <span className="font-semibold w-32">Invoice No:</span>
                  <span>{invoice.number || invoice.id || 'INV-001'}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-32">Invoice Date:</span>
                  <span>{formatDate(invoice.date || invoice.createdAt || new Date())}</span>
                </div>
                {invoice.dueDate && (
                  <div className="flex">
                    <span className="font-semibold w-32">Due Date:</span>
                    <span>{formatDate(invoice.dueDate)}</span>
                  </div>
                )}
                {invoice.poNumber && (
                  <div className="flex">
                    <span className="font-semibold w-32">PO Number:</span>
                    <span>{invoice.poNumber}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Customer Details */}
            <div className="p-4">
              <h3 className="font-bold text-orange-700 mb-2">Bill To:</h3>
              <div className="space-y-1">
                <p className="font-semibold">{invoice.customer?.name || invoice.customerName || 'Customer Name'}</p>
                {invoice.customer?.address && <p className="text-sm">{invoice.customer.address}</p>}
                {invoice.customer?.phone && <p className="text-sm">Phone: {invoice.customer.phone}</p>}
                {invoice.customer?.email && <p className="text-sm">Email: {invoice.customer.email}</p>}
                {invoice.customer?.gstin && <p className="text-sm">GSTIN: {invoice.customer.gstin}</p>}
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-orange-200 text-orange-900">
                <th className="border border-orange-300 p-2 text-left w-12">S.No</th>
                <th className="border border-orange-300 p-2 text-left">Description of Goods</th>
                <th className="border border-orange-300 p-2 text-center w-20">HSN</th>
                <th className="border border-orange-300 p-2 text-center w-16">Qty</th>
                <th className="border border-orange-300 p-2 text-center w-16">Unit</th>
                <th className="border border-orange-300 p-2 text-right w-24">Rate</th>
                <th className="border border-orange-300 p-2 text-right w-24">Disc.</th>
                <th className="border border-orange-300 p-2 text-right w-24">Taxable</th>
                <th className="border border-orange-300 p-2 text-center w-16">Tax%</th>
                <th className="border border-orange-300 p-2 text-right w-28">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lineItems && invoice.lineItems.length > 0 ? (
                invoice.lineItems.map((item: any, index: number) => {
                  const baseAmount = item.quantity * item.rate;
                  const taxableAmount = baseAmount - (item.discountAmount || 0);
                  return (
                    <tr key={item.id || index}>
                      <td className="border border-orange-200 p-2 text-center">{index + 1}</td>
                      <td className="border border-orange-200 p-2">
                        {item.description}
                        {item.productCode && <div className="text-xs text-gray-600">Code: {item.productCode}</div>}
                      </td>
                      <td className="border border-orange-200 p-2 text-center text-sm">{item.hsnCode || '-'}</td>
                      <td className="border border-orange-200 p-2 text-center">{item.quantity}</td>
                      <td className="border border-orange-200 p-2 text-center text-sm">{item.unit}</td>
                      <td className="border border-orange-200 p-2 text-right">₹{item.rate.toFixed(2)}</td>
                      <td className="border border-orange-200 p-2 text-right">
                        {item.discountAmount > 0 ? `₹${item.discountAmount.toFixed(2)}` : '-'}
                      </td>
                      <td className="border border-orange-200 p-2 text-right">₹{taxableAmount.toFixed(2)}</td>
                      <td className="border border-orange-200 p-2 text-center">{item.taxRate}%</td>
                      <td className="border border-orange-200 p-2 text-right font-semibold">₹{item.amount.toFixed(2)}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={10} className="border border-orange-200 p-4 text-center text-gray-500">
                    No items
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Totals Section */}
          <div className="grid grid-cols-2">
            {/* Left Side - Amount in Words */}
            <div className="p-4 border-r-2 border-orange-200">
              <div className="font-semibold text-orange-800 mb-2">Amount in Words:</div>
              <div className="text-sm italic">{numberToWords(grandTotal)}</div>
              
              {invoice.notes && (
                <div className="mt-4">
                  <div className="font-semibold text-orange-800 mb-1">Notes:</div>
                  <div className="text-sm">{invoice.notes}</div>
                </div>
              )}
            </div>

            {/* Right Side - Calculations */}
            <div className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Total Discount:</span>
                    <span>- ₹{totalDiscount.toFixed(2)}</span>
                  </div>
                )}
                {cgst > 0 && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span>CGST:</span>
                      <span>₹{cgst.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>SGST:</span>
                      <span>₹{sgst.toFixed(2)}</span>
                    </div>
                  </>
                )}
                {igst > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>IGST:</span>
                    <span>₹{igst.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-lg border-t-2 border-orange-300 pt-2 mt-2">
                  <span>Grand Total:</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="border-t-2 border-orange-200 p-4">
            <h3 className="font-bold text-orange-800 mb-2">Terms & Conditions:</h3>
            <div className="text-sm space-y-1">
              {invoice.terms ? (
                <p>{invoice.terms}</p>
              ) : (
                <>
                  <p>1. Payment is due within 30 days from the invoice date.</p>
                  <p>2. Please make cheques payable to {companyInfo.name}</p>
                  <p>3. Goods once sold will not be taken back or exchanged.</p>
                  <p>4. Interest @ 18% p.a. will be charged on delayed payments.</p>
                </>
              )}
            </div>
          </div>

          {/* Signature Section */}
          <div className="grid grid-cols-2 border-t-2 border-orange-200">
            <div className="p-4 border-r-2 border-orange-200">
              <p className="text-sm font-semibold mb-2">Customer's Signature</p>
              <div className="h-16"></div>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold mb-2 text-right">For {companyInfo.name}</p>
              <div className="h-16"></div>
              <p className="text-sm text-right mt-2">Authorized Signatory</p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-orange-100 text-center py-2 text-sm border-t-2 border-orange-300">
            <p className="text-orange-800">This is a computer generated invoice and does not require a signature</p>
          </div>
        </div>
      </div>

      <style>
        {`
          @media print {
            @page {
              size: A4;
              margin: 0;
            }
            body {
              margin: 0;
              padding: 0;
            }
            .print\\:hidden {
              display: none !important;
            }
            .print\\:p-0 {
              padding: 0 !important;
            }
            .print\\:border-2 {
              border-width: 2px !important;
            }
            .print\\:bg-orange-600 {
              background-color: rgb(234, 88, 12) !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
        `}
      </style>
    </div>
  );
}
