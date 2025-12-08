import { useRef } from 'react';
import { Button } from './ui/button';
import { Printer, Download } from 'lucide-react';

interface ChequePrintProps {
  payeeName: string;
  amount: number;
  amountInWords: string;
  date: string;
  chequeNumber: string;
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  micrCode?: string;
  companyName?: string;
  isAccountPayee?: boolean;
}

export function ChequePrint({
  payeeName,
  amount,
  amountInWords,
  date,
  chequeNumber,
  bankName = 'HDFC Bank',
  accountNumber = 'XXXX XXXX 1234',
  ifscCode = 'HDFC0001234',
  micrCode = '400240002',
  companyName = 'Your Company Name',
  isAccountPayee = true,
}: ChequePrintProps) {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = printRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Cheque - ${chequeNumber}</title>
          <style>
            @page {
              size: 8.5in 3.5in;
              margin: 0;
            }
            @media print {
              body { 
                margin: 0; 
                padding: 0;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              .no-print { display: none; }
            }
            body {
              font-family: 'Courier New', monospace;
              margin: 0;
              padding: 0;
            }
            .cheque-container {
              width: 8.5in;
              height: 3.5in;
              padding: 0.3in 0.5in;
              position: relative;
              border: 2px solid #000;
              box-sizing: border-box;
            }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear());
    return { day, month, year };
  };

  const dateObj = formatDate(date);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-end no-print">
        <Button variant="outline" onClick={handlePrint}>
          <Printer className="h-4 w-4 mr-2" />
          Print Cheque
        </Button>
      </div>

      <div ref={printRef}>
        <div className="cheque-container bg-white border-2 border-gray-800 relative">
          {/* Bank Header */}
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="text-lg font-bold">{bankName}</div>
              <div className="text-xs text-gray-600">{companyName}</div>
            </div>
            <div className="text-right">
              <div className="text-xs">{ifscCode}</div>
              <div className="text-xs">MICR: {micrCode}</div>
            </div>
          </div>

          {/* Cheque Number and Account Number */}
          <div className="flex justify-between text-xs mb-4">
            <div>
              <span className="font-bold">Cheque No:</span> {chequeNumber}
            </div>
            <div>
              <span className="font-bold">A/C No:</span> {accountNumber}
            </div>
          </div>

          {/* Date */}
          <div className="flex justify-end mb-4">
            <div className="flex gap-2 text-sm">
              <span className="font-bold">Date:</span>
              <div className="flex gap-1">
                <span className="border-b border-gray-400 px-2 min-w-[30px] text-center">{dateObj.day}</span>
                <span className="border-b border-gray-400 px-2 min-w-[30px] text-center">{dateObj.month}</span>
                <span className="border-b border-gray-400 px-2 min-w-[50px] text-center">{dateObj.year}</span>
              </div>
            </div>
          </div>

          {/* Pay To */}
          <div className="mb-3">
            <div className="flex items-baseline gap-2 text-sm">
              <span className="font-bold whitespace-nowrap">Pay</span>
              {isAccountPayee && (
                <div className="flex gap-1 items-center">
                  <div className="w-4 h-4 border-2 border-gray-800 flex items-center justify-center">
                    <div className="w-2 h-2 bg-gray-800"></div>
                  </div>
                  <span className="text-xs">A/C PAYEE</span>
                </div>
              )}
            </div>
            <div className="border-b-2 border-gray-400 border-dotted pb-1 mt-1">
              <span className="text-base font-semibold">{payeeName}</span>
            </div>
          </div>

          {/* Amount in Words */}
          <div className="mb-3">
            <div className="text-xs font-bold mb-1">Rupees</div>
            <div className="border-b-2 border-gray-400 border-dotted pb-1">
              <span className="text-sm font-medium capitalize">{amountInWords} Only</span>
            </div>
          </div>

          {/* Amount Box */}
          <div className="flex justify-end mb-4">
            <div className="border-2 border-gray-800 px-4 py-2">
              <div className="text-xs font-bold mb-1">₹</div>
              <div className="text-xl font-bold">
                {amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          {/* Signature Line */}
          <div className="flex justify-end mt-8">
            <div className="text-center">
              <div className="border-t-2 border-gray-800 w-48 mb-1"></div>
              <div className="text-xs font-bold">Authorized Signatory</div>
            </div>
          </div>

          {/* MICR Line (simulated) */}
          <div className="absolute bottom-2 left-0 right-0 text-center">
            <div className="font-mono text-xl tracking-widest">
              {micrCode}⊙{chequeNumber}⊙
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body { 
            margin: 0; 
            padding: 0;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .no-print { display: none !important; }
          .cheque-container {
            width: 8.5in;
            height: 3.5in;
            page-break-after: always;
          }
        }
        
        .cheque-container {
          background: linear-gradient(to bottom, #f9fafb 0%, #ffffff 100%);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
}

// Utility function to convert numbers to words (Indian system)
export function numberToWords(num: number): string {
  if (num === 0) return 'zero';

  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function convertLessThanThousand(n: number): string {
    if (n === 0) return '';
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + ones[n % 10] : '');
    return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' and ' + convertLessThanThousand(n % 100) : '');
  }

  // Split into integer and decimal parts
  const [integerPart, decimalPart] = num.toFixed(2).split('.');
  const intNum = parseInt(integerPart);
  
  if (intNum === 0) {
    const paise = parseInt(decimalPart);
    if (paise === 0) return 'Zero Rupees';
    return `${convertLessThanThousand(paise)} Paise`;
  }

  // Indian numbering system: Crore, Lakh, Thousand, Hundred
  const crore = Math.floor(intNum / 10000000);
  const lakh = Math.floor((intNum % 10000000) / 100000);
  const thousand = Math.floor((intNum % 100000) / 1000);
  const remainder = intNum % 1000;

  let result = '';
  
  if (crore > 0) result += convertLessThanThousand(crore) + ' Crore ';
  if (lakh > 0) result += convertLessThanThousand(lakh) + ' Lakh ';
  if (thousand > 0) result += convertLessThanThousand(thousand) + ' Thousand ';
  if (remainder > 0) result += convertLessThanThousand(remainder);

  result = result.trim() + ' Rupees';

  // Add paise if present
  const paise = parseInt(decimalPart);
  if (paise > 0) {
    result += ' and ' + convertLessThanThousand(paise) + ' Paise';
  }

  return result.trim();
}
