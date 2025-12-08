import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Printer, X, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface ExportInvoicePrintProps {
  invoice: any;
  company?: any;
  onClose: () => void;
}

export function ExportInvoicePrint({ invoice, company, onClose }: ExportInvoicePrintProps) {
  const [activeDocument, setActiveDocument] = useState<string>("invoice");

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
    address: "123 Business Street, City, State - 400001, India",
    phone: "+91 98765 43210",
    email: "export@yourcompany.com",
    gstin: "27XXXXX1234X1ZX",
    pan: "XXXXX1234X",
    iec: "IECCODE1234567890",
    cin: "U12345MH2020PTC123456",
    bankName: "State Bank of India",
    bankBranch: "Main Branch",
    accountNumber: "1234567890",
    ifscCode: "SBIN0001234",
    swiftCode: "SBININBB123"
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

  const subtotal = calculateSubtotal();
  const totalDiscount = calculateTotalDiscount();
  const totalTax = calculateTotalTax();
  const grandTotal = calculateGrandTotal();

  const currency = invoice.currency || "USD";
  const exchangeRate = invoice.exchangeRate || 1;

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
      if (n < 1000000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 !== 0 ? ' ' + convert(n % 1000) : '');
      return convert(Math.floor(n / 1000000)) + ' Million' + (n % 1000000 !== 0 ? ' ' + convert(n % 1000000) : '');
    };
    
    const wholePart = Math.floor(num);
    const decimalPart = Math.round((num - wholePart) * 100);
    
    let words = convert(wholePart) + ' ' + (currency === 'USD' ? 'Dollars' : currency);
    if (decimalPart > 0) {
      words += ' and ' + convert(decimalPart) + ' Cents';
    }
    return words + ' Only';
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      {/* Print Controls */}
      <div className="print:hidden sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg z-10 p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-medium">Export Invoice & Documentation</h2>
          <div className="flex gap-2">
            <Button onClick={handlePrint} className="bg-white text-blue-600 hover:bg-blue-50">
              <Printer className="h-4 w-4 mr-2" />
              Print Document
            </Button>
            <Button onClick={onClose} variant="outline" className="bg-white hover:bg-blue-50">
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
          </div>
        </div>

        <Tabs value={activeDocument} onValueChange={setActiveDocument} className="w-full">
          <TabsList className="bg-blue-700">
            <TabsTrigger value="invoice" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
              Commercial Invoice
            </TabsTrigger>
            <TabsTrigger value="packing" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
              Packing List
            </TabsTrigger>
            <TabsTrigger value="shippingBill" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
              Shipping Bill
            </TabsTrigger>
            <TabsTrigger value="certificate" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
              Certificate of Origin
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Print Content */}
      <div className="max-w-[210mm] mx-auto bg-white p-8 print:p-0">
        {/* Commercial Invoice */}
        {activeDocument === "invoice" && (
          <CommercialInvoice 
            invoice={invoice}
            companyInfo={companyInfo}
            subtotal={subtotal}
            totalDiscount={totalDiscount}
            totalTax={totalTax}
            grandTotal={grandTotal}
            currency={currency}
            exchangeRate={exchangeRate}
            formatDate={formatDate}
            numberToWords={numberToWords}
          />
        )}

        {/* Packing List */}
        {activeDocument === "packing" && (
          <PackingList
            invoice={invoice}
            companyInfo={companyInfo}
            formatDate={formatDate}
          />
        )}

        {/* Shipping Bill */}
        {activeDocument === "shippingBill" && (
          <ShippingBill
            invoice={invoice}
            companyInfo={companyInfo}
            grandTotal={grandTotal}
            currency={currency}
            formatDate={formatDate}
          />
        )}

        {/* Certificate of Origin */}
        {activeDocument === "certificate" && (
          <CertificateOfOrigin
            invoice={invoice}
            companyInfo={companyInfo}
            formatDate={formatDate}
          />
        )}
      </div>

      <style>
        {`
          @media print {
            @page {
              size: A4;
              margin: 10mm;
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
          }
        `}
      </style>
    </div>
  );
}

// Commercial Invoice Component
function CommercialInvoice({ invoice, companyInfo, subtotal, totalDiscount, totalTax, grandTotal, currency, exchangeRate, formatDate, numberToWords }: any) {
  return (
    <div className="border-2 border-blue-600">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 text-center print:bg-blue-600">
        <h1 className="text-3xl font-bold mb-2">{companyInfo.name}</h1>
        <p className="text-sm">{companyInfo.address}</p>
        <div className="flex justify-center gap-6 mt-2 text-sm">
          <span>Phone: {companyInfo.phone}</span>
          <span>Email: {companyInfo.email}</span>
        </div>
        <div className="flex justify-center gap-6 mt-1 text-sm">
          <span>IEC: {companyInfo.iec}</span>
          <span>GSTIN: {companyInfo.gstin}</span>
        </div>
      </div>

      {/* Document Type */}
      <div className="bg-blue-100 text-center py-3 border-t-2 border-b-2 border-blue-300">
        <h2 className="text-xl font-bold text-blue-800">COMMERCIAL INVOICE (EXPORT)</h2>
      </div>

      {/* Invoice and Customer Details */}
      <div className="grid grid-cols-2 border-b-2 border-blue-200">
        <div className="p-4 border-r-2 border-blue-200">
          <div className="space-y-2 text-sm">
            <div className="flex">
              <span className="font-semibold w-36">Invoice No:</span>
              <span>{invoice.number || invoice.id}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-36">Invoice Date:</span>
              <span>{formatDate(invoice.date || new Date())}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-36">Exporter Ref:</span>
              <span>{invoice.exporterRef || '-'}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-36">Buyer's Order No:</span>
              <span>{invoice.poNumber || '-'}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-36">Currency:</span>
              <span>{currency}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-36">Exchange Rate:</span>
              <span>1 {currency} = ₹{exchangeRate}</span>
            </div>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-bold text-blue-700 mb-2">Consignee (Bill To):</h3>
          <div className="space-y-1 text-sm">
            <p className="font-semibold">{invoice.customer?.name || 'Customer Name'}</p>
            {invoice.customer?.address && <p>{invoice.customer.address}</p>}
            {invoice.customer?.city && invoice.customer?.country && (
              <p>{invoice.customer.city}, {invoice.customer.country}</p>
            )}
            {invoice.customer?.phone && <p>Phone: {invoice.customer.phone}</p>}
            {invoice.customer?.email && <p>Email: {invoice.customer.email}</p>}
          </div>
        </div>
      </div>

      {/* Shipping Details */}
      <div className="grid grid-cols-3 border-b-2 border-blue-200 text-sm">
        <div className="p-3 border-r border-blue-200">
          <p className="font-semibold text-blue-700">Port of Loading:</p>
          <p>{invoice.portOfLoading || 'Mumbai (INNSA)'}</p>
        </div>
        <div className="p-3 border-r border-blue-200">
          <p className="font-semibold text-blue-700">Port of Discharge:</p>
          <p>{invoice.portOfDischarge || '-'}</p>
        </div>
        <div className="p-3">
          <p className="font-semibold text-blue-700">Final Destination:</p>
          <p>{invoice.finalDestination || invoice.customer?.country || '-'}</p>
        </div>
      </div>

      {/* Line Items */}
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-blue-200 text-blue-900">
            <th className="border border-blue-300 p-2 text-left w-10">S.No</th>
            <th className="border border-blue-300 p-2 text-left">Description of Goods</th>
            <th className="border border-blue-300 p-2 text-center w-20">HSN</th>
            <th className="border border-blue-300 p-2 text-center w-16">Qty</th>
            <th className="border border-blue-300 p-2 text-center w-16">Unit</th>
            <th className="border border-blue-300 p-2 text-right w-24">Unit Price</th>
            <th className="border border-blue-300 p-2 text-right w-28">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems && invoice.lineItems.map((item: any, index: number) => (
            <tr key={item.id || index}>
              <td className="border border-blue-200 p-2 text-center">{index + 1}</td>
              <td className="border border-blue-200 p-2">
                {item.description}
                {item.productCode && <div className="text-xs text-gray-600">Code: {item.productCode}</div>}
              </td>
              <td className="border border-blue-200 p-2 text-center">{item.hsnCode || '-'}</td>
              <td className="border border-blue-200 p-2 text-center">{item.quantity}</td>
              <td className="border border-blue-200 p-2 text-center">{item.unit}</td>
              <td className="border border-blue-200 p-2 text-right">{currency} {item.rate.toFixed(2)}</td>
              <td className="border border-blue-200 p-2 text-right font-semibold">
                {currency} {item.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="grid grid-cols-2">
        <div className="p-4 border-r-2 border-blue-200">
          <p className="font-semibold text-blue-800 mb-2">Amount in Words:</p>
          <p className="text-sm italic">{numberToWords(grandTotal)}</p>
        </div>
        <div className="p-4">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>{currency} {subtotal.toFixed(2)}</span>
            </div>
            {totalDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount:</span>
                <span>- {currency} {totalDiscount.toFixed(2)}</span>
              </div>
            )}
            {totalTax > 0 && (
              <div className="flex justify-between">
                <span>Tax (IGST):</span>
                <span>{currency} {totalTax.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-base border-t-2 border-blue-300 pt-2 mt-2">
              <span>Grand Total:</span>
              <span>{currency} {grandTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-600 pt-1">
              <span>INR Equivalent:</span>
              <span>₹{(grandTotal * exchangeRate).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bank Details */}
      <div className="border-t-2 border-blue-200 p-4 bg-blue-50">
        <h3 className="font-bold text-blue-800 mb-2">Bank Details for Remittance:</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p><span className="font-semibold">Bank Name:</span> {companyInfo.bankName}</p>
            <p><span className="font-semibold">Branch:</span> {companyInfo.bankBranch}</p>
            <p><span className="font-semibold">Account No:</span> {companyInfo.accountNumber}</p>
          </div>
          <div>
            <p><span className="font-semibold">IFSC Code:</span> {companyInfo.ifscCode}</p>
            <p><span className="font-semibold">SWIFT Code:</span> {companyInfo.swiftCode}</p>
          </div>
        </div>
      </div>

      {/* Declaration */}
      <div className="border-t-2 border-blue-200 p-4">
        <h3 className="font-bold text-blue-800 mb-2">Declaration:</h3>
        <p className="text-sm">
          We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.
          The goods are of Indian Origin and are being exported under LUT without payment of IGST.
        </p>
      </div>

      {/* Signature */}
      <div className="border-t-2 border-blue-200 p-4">
        <div className="text-right">
          <p className="font-semibold mb-16">For {companyInfo.name}</p>
          <p className="text-sm">Authorized Signatory</p>
        </div>
      </div>
    </div>
  );
}

// Packing List Component
function PackingList({ invoice, companyInfo, formatDate }: any) {
  const calculateTotalQuantity = () => {
    if (!invoice.lineItems) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => sum + item.quantity, 0);
  };

  const calculateTotalWeight = () => {
    if (!invoice.lineItems) return 0;
    return invoice.lineItems.reduce((sum: number, item: any) => {
      const weight = item.weight || 0;
      return sum + (weight * item.quantity);
    }, 0);
  };

  return (
    <div className="border-2 border-green-600">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 text-center">
        <h1 className="text-3xl font-bold mb-2">{companyInfo.name}</h1>
        <p className="text-sm">{companyInfo.address}</p>
      </div>

      <div className="bg-green-100 text-center py-3 border-t-2 border-b-2 border-green-300">
        <h2 className="text-xl font-bold text-green-800">PACKING LIST</h2>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 border-b-2 border-green-200 p-4 gap-4">
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="font-semibold w-32">Invoice No:</span>
            <span>{invoice.number || invoice.id}</span>
          </div>
          <div className="flex">
            <span className="font-semibold w-32">Date:</span>
            <span>{formatDate(invoice.date || new Date())}</span>
          </div>
          <div className="flex">
            <span className="font-semibold w-32">Exporter:</span>
            <span>{companyInfo.name}</span>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="font-semibold w-32">Consignee:</span>
            <span>{invoice.customer?.name || 'Customer Name'}</span>
          </div>
          <div className="flex">
            <span className="font-semibold w-32">Destination:</span>
            <span>{invoice.customer?.country || '-'}</span>
          </div>
          <div className="flex">
            <span className="font-semibold w-32">Port of Discharge:</span>
            <span>{invoice.portOfDischarge || '-'}</span>
          </div>
        </div>
      </div>

      {/* Packing Details Table */}
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-green-200 text-green-900">
            <th className="border border-green-300 p-2 text-left w-12">S.No</th>
            <th className="border border-green-300 p-2 text-left">Description</th>
            <th className="border border-green-300 p-2 text-center w-20">Qty</th>
            <th className="border border-green-300 p-2 text-center w-20">Unit</th>
            <th className="border border-green-300 p-2 text-center w-28">Packing</th>
            <th className="border border-green-300 p-2 text-right w-28">Net Weight</th>
            <th className="border border-green-300 p-2 text-right w-28">Gross Weight</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems && invoice.lineItems.map((item: any, index: number) => {
            const netWeight = (item.weight || 0) * item.quantity;
            const grossWeight = netWeight * 1.1; // Assuming 10% additional for packaging
            return (
              <tr key={item.id || index}>
                <td className="border border-green-200 p-2 text-center">{index + 1}</td>
                <td className="border border-green-200 p-2">{item.description}</td>
                <td className="border border-green-200 p-2 text-center">{item.quantity}</td>
                <td className="border border-green-200 p-2 text-center">{item.unit}</td>
                <td className="border border-green-200 p-2 text-center">{item.packing || 'Standard'}</td>
                <td className="border border-green-200 p-2 text-right">
                  {netWeight.toFixed(2)} {item.weightUnit || 'kg'}
                </td>
                <td className="border border-green-200 p-2 text-right">
                  {grossWeight.toFixed(2)} {item.weightUnit || 'kg'}
                </td>
              </tr>
            );
          })}
          <tr className="bg-green-100 font-semibold">
            <td colSpan={2} className="border border-green-300 p-2 text-right">Total:</td>
            <td className="border border-green-300 p-2 text-center">{calculateTotalQuantity()}</td>
            <td colSpan={2} className="border border-green-300 p-2"></td>
            <td className="border border-green-300 p-2 text-right">
              {calculateTotalWeight().toFixed(2)} kg
            </td>
            <td className="border border-green-300 p-2 text-right">
              {(calculateTotalWeight() * 1.1).toFixed(2)} kg
            </td>
          </tr>
        </tbody>
      </table>

      {/* Footer */}
      <div className="border-t-2 border-green-200 p-4">
        <div className="text-right">
          <p className="font-semibold mb-16">For {companyInfo.name}</p>
          <p className="text-sm">Authorized Signatory</p>
        </div>
      </div>
    </div>
  );
}

// Shipping Bill Component
function ShippingBill({ invoice, companyInfo, grandTotal, currency, formatDate }: any) {
  return (
    <div className="border-2 border-purple-600">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 text-center">
        <h1 className="text-2xl font-bold">SHIPPING BILL</h1>
        <p className="text-sm mt-2">For Export of Goods Under LUT/Bond</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2 text-sm">
            <h3 className="font-bold text-purple-700 mb-3">Exporter Details:</h3>
            <div className="flex">
              <span className="font-semibold w-32">Name:</span>
              <span>{companyInfo.name}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-32">Address:</span>
              <span>{companyInfo.address}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-32">IEC Code:</span>
              <span>{companyInfo.iec}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-32">GSTIN:</span>
              <span>{companyInfo.gstin}</span>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <h3 className="font-bold text-purple-700 mb-3">Shipment Details:</h3>
            <div className="flex">
              <span className="font-semibold w-32">SB No:</span>
              <span>{invoice.shippingBillNo || 'SB-' + (invoice.number || invoice.id)}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-32">SB Date:</span>
              <span>{formatDate(invoice.date || new Date())}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-32">Port Code:</span>
              <span>{invoice.portCode || 'INNSA1'}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-32">Invoice Value:</span>
              <span>{currency} {grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-purple-200 pt-4">
          <h3 className="font-bold text-purple-700 mb-3">Goods Details:</h3>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-purple-200">
                <th className="border border-purple-300 p-2 text-left">Description</th>
                <th className="border border-purple-300 p-2 text-center">HSN Code</th>
                <th className="border border-purple-300 p-2 text-center">Quantity</th>
                <th className="border border-purple-300 p-2 text-right">FOB Value</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lineItems && invoice.lineItems.map((item: any, index: number) => (
                <tr key={index}>
                  <td className="border border-purple-200 p-2">{item.description}</td>
                  <td className="border border-purple-200 p-2 text-center">{item.hsnCode}</td>
                  <td className="border border-purple-200 p-2 text-center">{item.quantity} {item.unit}</td>
                  <td className="border border-purple-200 p-2 text-right">{currency} {item.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t-2 border-purple-200 pt-4">
          <p className="text-sm italic">
            This shipping bill is being filed under LUT (Letter of Undertaking) for export without payment of IGST.
          </p>
        </div>

        <div className="border-t-2 border-purple-200 pt-4">
          <div className="text-right">
            <p className="font-semibold mb-16">For {companyInfo.name}</p>
            <p className="text-sm">Authorized Signatory</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Certificate of Origin Component
function CertificateOfOrigin({ invoice, companyInfo, formatDate }: any) {
  return (
    <div className="border-4 border-amber-600">
      <div className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white p-6 text-center">
        <h1 className="text-3xl font-bold mb-2">CERTIFICATE OF ORIGIN</h1>
        <p className="text-sm">Issued by Chamber of Commerce</p>
      </div>

      <div className="p-8 space-y-6">
        <div className="text-center mb-6">
          <p className="text-sm">This is to certify that the goods described below are of Indian Origin</p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-bold text-amber-700 mb-2">Exporter:</h3>
            <p className="font-semibold">{companyInfo.name}</p>
            <p>{companyInfo.address}</p>
          </div>

          <div>
            <h3 className="font-bold text-amber-700 mb-2">Consignee:</h3>
            <p className="font-semibold">{invoice.customer?.name}</p>
            <p>{invoice.customer?.address}</p>
            <p>{invoice.customer?.country}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <p><span className="font-semibold">Invoice No:</span> {invoice.number || invoice.id}</p>
            <p><span className="font-semibold">Invoice Date:</span> {formatDate(invoice.date || new Date())}</p>
          </div>
          <div>
            <p><span className="font-semibold">Port of Loading:</span> {invoice.portOfLoading || 'Mumbai'}</p>
            <p><span className="font-semibold">Final Destination:</span> {invoice.customer?.country}</p>
          </div>
        </div>

        <div className="border-2 border-amber-300 p-4">
          <h3 className="font-bold text-amber-700 mb-3">Description of Goods:</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-amber-300">
                <th className="text-left p-2">Description</th>
                <th className="text-center p-2">Quantity</th>
                <th className="text-center p-2">Origin</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lineItems && invoice.lineItems.map((item: any, index: number) => (
                <tr key={index} className="border-b border-amber-200">
                  <td className="p-2">{item.description}</td>
                  <td className="text-center p-2">{item.quantity} {item.unit}</td>
                  <td className="text-center p-2">India</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-2 border-amber-300 p-4 bg-amber-50">
          <p className="text-sm font-semibold mb-2">Declaration:</p>
          <p className="text-sm">
            We hereby certify that the goods described above originated in India and comply with the origin requirements 
            specified for those goods. This certificate is issued in good faith based on the information available to us.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-8">
          <div>
            <p className="text-sm font-semibold mb-16">Exporter's Signature</p>
            <p className="text-sm">Date: {formatDate(new Date())}</p>
          </div>
          <div>
            <p className="text-sm font-semibold mb-16">Chamber of Commerce Seal & Signature</p>
            <p className="text-sm">Date: {formatDate(new Date())}</p>
          </div>
        </div>
      </div>

      <div className="bg-amber-100 p-3 text-center text-xs border-t-2 border-amber-300">
        <p>This certificate is issued electronically and is valid without signature</p>
      </div>
    </div>
  );
}
