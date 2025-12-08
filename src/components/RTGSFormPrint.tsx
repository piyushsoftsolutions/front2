import { useEffect } from "react";
import { Button } from "./ui/button";
import { Printer, X } from "lucide-react";

interface RTGSFormPrintProps {
  payment: any;
  company?: any;
  onClose: () => void;
}

export function RTGSFormPrint({ payment, company, onClose }: RTGSFormPrintProps) {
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
  };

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

  const paymentMode = payment.mode || payment.paymentMode || 'RTGS';

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      {/* Print Controls */}
      <div className="print:hidden sticky top-0 bg-gradient-to-r from-indigo-600 to-blue-600 shadow-lg z-10 p-4 flex items-center justify-between">
        <h2 className="text-white font-medium">{paymentMode} Form Print Preview</h2>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-white text-indigo-600 hover:bg-indigo-50">
            <Printer className="h-4 w-4 mr-2" />
            Print Form
          </Button>
          <Button onClick={onClose} variant="outline" className="bg-white hover:bg-indigo-50">
            <X className="h-4 w-4 mr-2" />
            Close
          </Button>
        </div>
      </div>

      {/* Print Content */}
      <div className="max-w-[210mm] mx-auto bg-white p-8 print:p-0">
        <div className="border-4 border-indigo-600 print:border-2">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-4 print:bg-indigo-600">
            <h1 className="text-2xl font-bold text-center">{paymentMode} / NEFT PAYMENT INSTRUCTION</h1>
          </div>

          {/* Form Fields */}
          <div className="p-6 space-y-6">
            {/* Remitter Details */}
            <div className="border-2 border-indigo-300 p-4">
              <h3 className="font-bold text-indigo-700 mb-3 text-lg">Remitter (Sender) Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Name:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {companyInfo.name}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Account Number:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {payment.fromAccountNumber || '__________________'}
                  </div>
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-sm font-semibold">Address:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {companyInfo.address}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Phone:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {companyInfo.phone}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Date:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {formatDate(payment.date || new Date())}
                  </div>
                </div>
              </div>
            </div>

            {/* Beneficiary Details */}
            <div className="border-2 border-indigo-300 p-4">
              <h3 className="font-bold text-indigo-700 mb-3 text-lg">Beneficiary (Receiver) Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Beneficiary Name:</label>
                  <div className="border-b-2 border-gray-400 p-2 font-medium">
                    {payment.beneficiaryName || payment.partyName || '__________________'}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Account Number:</label>
                  <div className="border-b-2 border-gray-400 p-2 font-medium">
                    {payment.beneficiaryAccount || '__________________'}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Bank Name:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {payment.beneficiaryBank || '__________________'}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Branch:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {payment.beneficiaryBranch || '__________________'}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">IFSC Code:</label>
                  <div className="border-b-2 border-gray-400 p-2 font-mono font-medium">
                    {payment.ifscCode || '__________________'}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Account Type:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {payment.accountType || 'Current / Savings'}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="border-2 border-indigo-300 p-4">
              <h3 className="font-bold text-indigo-700 mb-3 text-lg">Payment Details</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold">Amount (in figures):</label>
                    <div className="border-2 border-indigo-400 p-3 bg-indigo-50 font-bold text-xl">
                      ₹ {(payment.amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold">Payment Mode:</label>
                    <div className="border-b-2 border-gray-400 p-2 font-medium">
                      {paymentMode}
                    </div>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Amount (in words):</label>
                  <div className="border-2 border-gray-400 p-3 bg-gray-50 font-medium">
                    {numberToWords(payment.amount || 0)}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold">Purpose / Reference:</label>
                  <div className="border-b-2 border-gray-400 p-2">
                    {payment.reference || payment.purpose || payment.description || '__________________'}
                  </div>
                </div>
                {payment.invoiceNumber && (
                  <div className="space-y-1">
                    <label className="text-sm font-semibold">Invoice Number:</label>
                    <div className="border-b-2 border-gray-400 p-2">
                      {payment.invoiceNumber}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-yellow-50 border-2 border-yellow-300 p-4">
              <h4 className="font-semibold text-yellow-800 mb-2">Important Instructions:</h4>
              <ul className="text-sm text-yellow-700 list-disc ml-5 space-y-1">
                <li>Please verify all beneficiary details before processing</li>
                <li>Ensure sufficient balance in the remitter account</li>
                <li>{paymentMode} charges as applicable will be debited</li>
                <li>Transaction reference number will be provided upon successful transfer</li>
                <li>Settlement time: {paymentMode === 'RTGS' ? 'Within 30 minutes during RTGS hours' : 'Within 2 hours on working days'}</li>
              </ul>
            </div>

            {/* Signature */}
            <div className="grid grid-cols-2 gap-8 mt-8">
              <div className="text-center">
                <div className="border-t-2 border-gray-600 pt-2 mt-12">
                  <p className="font-semibold">Authorized Signatory</p>
                  <p className="text-sm text-gray-600">Name & Designation</p>
                </div>
              </div>
              <div className="text-center">
                <div className="border-t-2 border-gray-600 pt-2 mt-12">
                  <p className="font-semibold">Bank Official Stamp & Sign</p>
                  <p className="text-sm text-gray-600">Date & Time</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-indigo-50 p-3 border-t-2 border-indigo-300 text-center">
            <p className="text-xs text-indigo-700">
              This is a computer-generated payment instruction form. Please submit to bank for processing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
