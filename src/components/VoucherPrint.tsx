import { useEffect } from "react";
import { Button } from "./ui/button";
import { Printer, X } from "lucide-react";

interface VoucherPrintProps {
  voucher: any;
  company?: any;
  onClose: () => void;
}

export function VoucherPrint({ voucher, company, onClose }: VoucherPrintProps) {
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
    gstin: "27XXXXX1234X1ZX"
  };

  const formatDate = (date: string | Date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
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

  const getVoucherTitle = () => {
    switch (voucher.type) {
      case 'payment': return 'PAYMENT VOUCHER';
      case 'receipt': return 'RECEIPT VOUCHER';
      case 'contra': return 'CONTRA VOUCHER';
      case 'journal': return 'JOURNAL VOUCHER';
      case 'purchase': return 'PURCHASE VOUCHER';
      case 'sales': return 'SALES VOUCHER';
      default: return 'VOUCHER';
    }
  };

  const getTotalAmount = () => {
    if (voucher.entries && voucher.entries.length > 0) {
      const total = voucher.entries.reduce((sum: number, entry: any) => {
        return sum + (entry.debit || entry.credit || 0);
      }, 0);
      return total / 2; // Divide by 2 since total debit = total credit
    }
    return voucher.amount || 0;
  };

  const totalAmount = getTotalAmount();

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      {/* Print Controls */}
      <div className="print:hidden sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg z-10 p-4 flex items-center justify-between">
        <h2 className="text-white font-medium">Voucher Print Preview</h2>
        <div className="flex gap-2">
          <Button onClick={handlePrint} className="bg-white text-purple-600 hover:bg-purple-50">
            <Printer className="h-4 w-4 mr-2" />
            Print Voucher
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
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 text-center print:bg-purple-600">
            <h1 className="text-2xl font-bold mb-2">{companyInfo.name}</h1>
            <p className="text-sm">{companyInfo.address}</p>
            <div className="flex justify-center gap-6 mt-2 text-sm">
              <span>Phone: {companyInfo.phone}</span>
              <span>Email: {companyInfo.email}</span>
            </div>
            {companyInfo.gstin && (
              <div className="mt-1 text-sm">
                <span>GSTIN: {companyInfo.gstin}</span>
              </div>
            )}
          </div>

          {/* Voucher Type */}
          <div className="bg-purple-100 text-center py-3 border-t-2 border-b-2 border-purple-300">
            <h2 className="text-xl font-bold text-purple-800">{getVoucherTitle()}</h2>
          </div>

          {/* Voucher Details */}
          <div className="grid grid-cols-2 border-b-2 border-purple-200 p-4">
            <div className="space-y-2">
              <div className="flex">
                <span className="font-semibold w-32">Voucher No:</span>
                <span>{voucher.number || voucher.id}</span>
              </div>
              <div className="flex">
                <span className="font-semibold w-32">Date:</span>
                <span>{formatDate(voucher.date || new Date())}</span>
              </div>
            </div>
            {voucher.referenceNumber && (
              <div className="space-y-2">
                <div className="flex">
                  <span className="font-semibold w-32">Reference:</span>
                  <span>{voucher.referenceNumber}</span>
                </div>
              </div>
            )}
          </div>

          {/* Voucher Entries */}
          {voucher.entries && voucher.entries.length > 0 ? (
            <div className="p-4">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-purple-200 text-purple-900">
                    <th className="border border-purple-300 p-2 text-left">Particulars</th>
                    <th className="border border-purple-300 p-2 text-right w-32">Debit (₹)</th>
                    <th className="border border-purple-300 p-2 text-right w-32">Credit (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {voucher.entries.map((entry: any, index: number) => (
                    <tr key={index}>
                      <td className="border border-purple-200 p-2">
                        <div className="font-medium">{entry.account || entry.accountName}</div>
                        {entry.narration && (
                          <div className="text-sm text-muted-foreground italic">{entry.narration}</div>
                        )}
                      </td>
                      <td className="border border-purple-200 p-2 text-right">
                        {entry.debit > 0 ? entry.debit.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '-'}
                      </td>
                      <td className="border border-purple-200 p-2 text-right">
                        {entry.credit > 0 ? entry.credit.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '-'}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-purple-200 font-bold">
                    <td className="border border-purple-300 p-2 text-right">TOTAL:</td>
                    <td className="border border-purple-300 p-2 text-right">
                      ₹{voucher.entries.reduce((sum: number, e: any) => sum + (e.debit || 0), 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="border border-purple-300 p-2 text-right">
                      ₹{voucher.entries.reduce((sum: number, e: any) => sum + (e.credit || 0), 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-4">
              <div className="space-y-2">
                {voucher.fromAccount && (
                  <div className="flex">
                    <span className="font-semibold w-32">From Account:</span>
                    <span>{voucher.fromAccount}</span>
                  </div>
                )}
                {voucher.toAccount && (
                  <div className="flex">
                    <span className="font-semibold w-32">To Account:</span>
                    <span>{voucher.toAccount}</span>
                  </div>
                )}
                {voucher.account && (
                  <div className="flex">
                    <span className="font-semibold w-32">Account:</span>
                    <span>{voucher.account}</span>
                  </div>
                )}
                <div className="flex">
                  <span className="font-semibold w-32">Amount:</span>
                  <span className="text-lg font-bold">₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          )}

          {/* Narration */}
          {voucher.narration && (
            <div className="border-t-2 border-purple-200 p-4">
              <div className="font-semibold text-purple-800 mb-1">Narration:</div>
              <div className="text-sm">{voucher.narration}</div>
            </div>
          )}

          {/* Amount in Words */}
          <div className="border-t-2 border-purple-200 p-4 bg-purple-50">
            <div className="font-semibold text-purple-800 mb-1">Amount in Words:</div>
            <div className="text-sm italic">{numberToWords(totalAmount)}</div>
          </div>

          {/* TDS Information (if applicable) */}
          {voucher.tdsSection && (
            <div className="border-t-2 border-purple-200 p-4 bg-amber-50">
              <div className="font-semibold text-amber-800 mb-2">TDS Details:</div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-semibold">Section:</span> {voucher.tdsSection}
                </div>
                <div>
                  <span className="font-semibold">Rate:</span> {voucher.tdsRate}%
                </div>
                <div>
                  <span className="font-semibold">TDS Amount:</span> ₹{(voucher.tdsAmount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          )}

          {/* Signature Section */}
          <div className="grid grid-cols-3 border-t-2 border-purple-200 p-6">
            <div className="text-center">
              <p className="text-sm font-semibold mb-16">Prepared By</p>
              <div className="border-t border-gray-400 pt-1">
                <p className="text-xs">{voucher.preparedBy || 'Accountant'}</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold mb-16">Checked By</p>
              <div className="border-t border-gray-400 pt-1">
                <p className="text-xs">Manager</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold mb-16">Authorized By</p>
              <div className="border-t border-gray-400 pt-1">
                <p className="text-xs">Director</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-purple-100 text-center py-2 text-sm border-t-2 border-purple-300">
            <p className="text-purple-800">This is a computer generated voucher</p>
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
            .print\\:bg-purple-600 {
              background-color: rgb(147, 51, 234) !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
        `}
      </style>
    </div>
  );
}
