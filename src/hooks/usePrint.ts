import { useState, useCallback } from 'react';
import { toast } from 'sonner@2.0.3';
import { formatCurrency, formatDate, formatIndianNumber } from '../utils/formatters';

/**
 * Document types that can be printed
 */
export type PrintDocumentType = 
  | 'invoice' 
  | 'voucher' 
  | 'purchase' 
  | 'receipt' 
  | 'payment'
  | 'debit-note'
  | 'credit-note'
  | 'delivery-challan'
  | 'purchase-order'
  | 'sales-order'
  | 'custom';

/**
 * Print configuration options
 */
export interface PrintOptions {
  /** Document title */
  title?: string;
  /** Company details */
  company?: {
    name: string;
    address?: string;
    gstin?: string;
    pan?: string;
    phone?: string;
    email?: string;
    logo?: string;
  };
  /** Division details */
  division?: {
    name: string;
    address?: string;
  };
  /** Customer/Party details */
  party?: {
    name: string;
    address?: string;
    gstin?: string;
    mobile?: string;
    email?: string;
  };
  /** Show watermark (ORIGINAL/DUPLICATE/OFFICE COPY) */
  watermark?: 'ORIGINAL' | 'DUPLICATE' | 'OFFICE COPY' | 'CANCELLED' | string;
  /** Number of copies to print */
  copies?: number;
  /** Page size */
  pageSize?: 'A4' | 'A5' | 'Letter' | 'Legal';
  /** Page orientation */
  orientation?: 'portrait' | 'landscape';
  /** Show signature section */
  showSignature?: boolean;
  /** Show terms and conditions */
  showTerms?: boolean;
  /** Custom terms and conditions text */
  termsText?: string;
  /** Show bank details */
  showBankDetails?: boolean;
  /** Bank details */
  bankDetails?: {
    bankName?: string;
    accountNumber?: string;
    ifscCode?: string;
    branch?: string;
  };
  /** Auto-print on load */
  autoPrint?: boolean;
  /** Custom CSS styles */
  customStyles?: string;
}

/**
 * Invoice/Voucher line item
 */
export interface LineItem {
  srNo?: number;
  description: string;
  hsn?: string;
  quantity?: number;
  uom?: string;
  rate?: number;
  discount?: number;
  taxableAmount?: number;
  cgst?: number;
  sgst?: number;
  igst?: number;
  amount: number;
}

/**
 * Document data for printing
 */
export interface PrintDocumentData {
  /** Document number */
  documentNo: string;
  /** Document date */
  date: Date | string;
  /** Reference number */
  refNo?: string;
  /** Line items */
  lineItems?: LineItem[];
  /** Narration/Description */
  narration?: string;
  /** Totals */
  totals?: {
    subtotal?: number;
    discount?: number;
    taxableAmount?: number;
    cgst?: number;
    sgst?: number;
    igst?: number;
    cess?: number;
    roundOff?: number;
    total: number;
  };
  /** Amount in words */
  amountInWords?: string;
  /** Additional fields */
  [key: string]: any;
}

/**
 * Hook for printing business documents (invoices, vouchers, etc.)
 * Supports Indian GST format, multiple copies, watermarks
 * 
 * @example
 * ```tsx
 * const { printDocument, isPrinting } = usePrint();
 * 
 * const handlePrint = () => {
 *   printDocument('invoice', invoiceData, {
 *     company: companyDetails,
 *     party: customerDetails,
 *     watermark: 'ORIGINAL',
 *     copies: 3,
 *     showSignature: true
 *   });
 * };
 * ```
 */
export function usePrint() {
  const [isPrinting, setIsPrinting] = useState(false);

  /**
   * Generate invoice print HTML
   */
  const generateInvoicePrint = useCallback((
    data: PrintDocumentData,
    options: PrintOptions
  ): string => {
    const {
      company,
      party,
      watermark,
      showSignature = true,
      showTerms = true,
      termsText = 'Terms & Conditions:\n1. Goods once sold will not be taken back.\n2. Interest @ 18% p.a. will be charged on delayed payments.\n3. Subject to jurisdiction.',
      showBankDetails = true,
      bankDetails
    } = options;

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${data.documentNo}</title>
  <style>
    @media print {
      @page { 
        margin: 10mm; 
        size: ${options.pageSize || 'A4'} ${options.orientation || 'portrait'}; 
      }
      body { margin: 0; }
      .no-print { display: none; }
      .page-break { page-break-after: always; }
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      font-size: 12px;
      line-height: 1.4;
      padding: 0;
      margin: 0;
      background: white;
      position: relative;
    }
    
    .watermark {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      font-size: 100px;
      font-weight: bold;
      color: rgba(230, 81, 0, 0.1);
      z-index: -1;
      pointer-events: none;
    }
    
    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background: white;
    }
    
    .header {
      border: 2px solid #e65100;
      padding: 15px;
      margin-bottom: 10px;
      background: linear-gradient(to bottom, #fff8e1 0%, white 100%);
    }
    
    .company-name {
      font-size: 24px;
      font-weight: bold;
      color: #e65100;
      text-align: center;
      margin: 0 0 5px 0;
    }
    
    .company-details {
      text-align: center;
      font-size: 11px;
      color: #666;
    }
    
    .document-title {
      text-align: center;
      font-size: 18px;
      font-weight: bold;
      padding: 10px;
      background: #e65100;
      color: white;
      margin: 10px 0;
    }
    
    .info-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-bottom: 15px;
    }
    
    .info-box {
      border: 1px solid #ddd;
      padding: 10px;
      border-radius: 4px;
    }
    
    .info-box-title {
      font-weight: bold;
      color: #e65100;
      margin-bottom: 5px;
      border-bottom: 1px solid #e65100;
      padding-bottom: 3px;
    }
    
    .info-row {
      display: flex;
      margin: 3px 0;
      font-size: 11px;
    }
    
    .info-label {
      font-weight: 600;
      color: #666;
      min-width: 100px;
    }
    
    .info-value {
      color: #333;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
      font-size: 11px;
    }
    
    th {
      background: #e65100;
      color: white;
      padding: 8px 5px;
      text-align: left;
      font-weight: 600;
      border: 1px solid #d84315;
    }
    
    td {
      padding: 6px 5px;
      border: 1px solid #ddd;
    }
    
    .numeric {
      text-align: right;
    }
    
    .center {
      text-align: center;
    }
    
    .totals-section {
      margin-top: 15px;
      display: flex;
      justify-content: flex-end;
    }
    
    .totals-table {
      width: 350px;
      border: 1px solid #ddd;
    }
    
    .totals-table td {
      padding: 6px 10px;
    }
    
    .totals-row {
      font-weight: 600;
    }
    
    .grand-total {
      background: #fff8e1;
      font-size: 14px;
      font-weight: bold;
      color: #e65100;
    }
    
    .amount-words {
      border: 1px solid #ddd;
      padding: 10px;
      margin: 15px 0;
      background: #fff8e1;
      font-weight: 600;
    }
    
    .signature-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 50px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
    }
    
    .signature-box {
      text-align: center;
    }
    
    .signature-line {
      border-top: 1px solid #666;
      margin: 60px 20px 5px;
      padding-top: 5px;
      font-weight: 600;
    }
    
    .terms {
      border: 1px solid #ddd;
      padding: 10px;
      margin: 15px 0;
      font-size: 10px;
      white-space: pre-line;
    }
    
    .terms-title {
      font-weight: bold;
      margin-bottom: 5px;
      color: #e65100;
    }
    
    .bank-details {
      border: 1px solid #ddd;
      padding: 10px;
      margin: 15px 0;
      background: #f5f5f5;
    }
    
    .bank-title {
      font-weight: bold;
      margin-bottom: 5px;
      color: #e65100;
    }
    
    .footer {
      text-align: center;
      margin-top: 20px;
      padding-top: 10px;
      border-top: 1px solid #ddd;
      font-size: 10px;
      color: #666;
    }
  </style>
</head>
<body>
  ${watermark ? `<div class="watermark">${watermark}</div>` : ''}
  
  <div class="container">
    <!-- Header -->
    <div class="header">
      ${company?.logo ? `<div style="text-align: center; margin-bottom: 10px;"><img src="${company.logo}" alt="Logo" style="max-height: 60px;"></div>` : ''}
      <div class="company-name">${company?.name || 'Company Name'}</div>
      <div class="company-details">
        ${company?.address ? `<div>${company.address}</div>` : ''}
        ${company?.gstin ? `<div>GSTIN: ${company.gstin}</div>` : ''}
        ${company?.pan ? `<div>PAN: ${company.pan}</div>` : ''}
        ${company?.phone || company?.email ? `<div>${company?.phone || ''} ${company?.phone && company?.email ? '|' : ''} ${company?.email || ''}</div>` : ''}
      </div>
    </div>
    
    <!-- Document Title -->
    <div class="document-title">${options.title || 'TAX INVOICE'}</div>
    
    <!-- Info Section -->
    <div class="info-section">
      <div class="info-box">
        <div class="info-box-title">Document Details</div>
        <div class="info-row">
          <span class="info-label">Invoice No:</span>
          <span class="info-value">${data.documentNo}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Date:</span>
          <span class="info-value">${formatDate(new Date(data.date))}</span>
        </div>
        ${data.refNo ? `
        <div class="info-row">
          <span class="info-label">Ref No:</span>
          <span class="info-value">${data.refNo}</span>
        </div>
        ` : ''}
        ${division ? `
        <div class="info-row">
          <span class="info-label">Division:</span>
          <span class="info-value">${division.name}</span>
        </div>
        ` : ''}
      </div>
      
      <div class="info-box">
        <div class="info-box-title">Bill To</div>
        ${party?.name ? `<div style="font-weight: 600; margin-bottom: 5px;">${party.name}</div>` : ''}
        ${party?.address ? `<div style="margin-bottom: 3px;">${party.address}</div>` : ''}
        ${party?.gstin ? `
        <div class="info-row">
          <span class="info-label">GSTIN:</span>
          <span class="info-value">${party.gstin}</span>
        </div>
        ` : ''}
        ${party?.mobile ? `
        <div class="info-row">
          <span class="info-label">Mobile:</span>
          <span class="info-value">${party.mobile}</span>
        </div>
        ` : ''}
      </div>
    </div>
    
    <!-- Line Items Table -->
    ${data.lineItems && data.lineItems.length > 0 ? `
    <table>
      <thead>
        <tr>
          <th class="center" style="width: 40px;">Sr.</th>
          <th>Description</th>
          ${data.lineItems.some(i => i.hsn) ? '<th class="center" style="width: 80px;">HSN/SAC</th>' : ''}
          <th class="center" style="width: 60px;">Qty</th>
          ${data.lineItems.some(i => i.uom) ? '<th class="center" style="width: 50px;">UOM</th>' : ''}
          <th class="numeric" style="width: 80px;">Rate</th>
          ${data.lineItems.some(i => i.discount) ? '<th class="numeric" style="width: 70px;">Disc.</th>' : ''}
          ${data.lineItems.some(i => i.cgst || i.sgst) ? '<th class="numeric" style="width: 60px;">CGST</th>' : ''}
          ${data.lineItems.some(i => i.cgst || i.sgst) ? '<th class="numeric" style="width: 60px;">SGST</th>' : ''}
          ${data.lineItems.some(i => i.igst) ? '<th class="numeric" style="width: 60px;">IGST</th>' : ''}
          <th class="numeric" style="width: 90px;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${data.lineItems.map((item, index) => `
        <tr>
          <td class="center">${item.srNo || index + 1}</td>
          <td>${item.description}</td>
          ${data.lineItems.some(i => i.hsn) ? `<td class="center">${item.hsn || ''}</td>` : ''}
          <td class="center">${item.quantity ? formatIndianNumber(item.quantity) : ''}</td>
          ${data.lineItems.some(i => i.uom) ? `<td class="center">${item.uom || ''}</td>` : ''}
          <td class="numeric">${item.rate ? formatCurrency(item.rate) : ''}</td>
          ${data.lineItems.some(i => i.discount) ? `<td class="numeric">${item.discount ? formatCurrency(item.discount) : ''}</td>` : ''}
          ${data.lineItems.some(i => i.cgst || i.sgst) ? `<td class="numeric">${item.cgst ? formatCurrency(item.cgst) : ''}</td>` : ''}
          ${data.lineItems.some(i => i.cgst || i.sgst) ? `<td class="numeric">${item.sgst ? formatCurrency(item.sgst) : ''}</td>` : ''}
          ${data.lineItems.some(i => i.igst) ? `<td class="numeric">${item.igst ? formatCurrency(item.igst) : ''}</td>` : ''}
          <td class="numeric">${formatCurrency(item.amount)}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
    ` : ''}
    
    <!-- Totals Section -->
    ${data.totals ? `
    <div class="totals-section">
      <table class="totals-table">
        ${data.totals.subtotal ? `
        <tr>
          <td>Subtotal:</td>
          <td class="numeric">${formatCurrency(data.totals.subtotal)}</td>
        </tr>
        ` : ''}
        ${data.totals.discount ? `
        <tr>
          <td>Discount:</td>
          <td class="numeric">${formatCurrency(data.totals.discount)}</td>
        </tr>
        ` : ''}
        ${data.totals.taxableAmount ? `
        <tr>
          <td>Taxable Amount:</td>
          <td class="numeric">${formatCurrency(data.totals.taxableAmount)}</td>
        </tr>
        ` : ''}
        ${data.totals.cgst ? `
        <tr>
          <td>CGST:</td>
          <td class="numeric">${formatCurrency(data.totals.cgst)}</td>
        </tr>
        ` : ''}
        ${data.totals.sgst ? `
        <tr>
          <td>SGST:</td>
          <td class="numeric">${formatCurrency(data.totals.sgst)}</td>
        </tr>
        ` : ''}
        ${data.totals.igst ? `
        <tr>
          <td>IGST:</td>
          <td class="numeric">${formatCurrency(data.totals.igst)}</td>
        </tr>
        ` : ''}
        ${data.totals.cess ? `
        <tr>
          <td>Cess:</td>
          <td class="numeric">${formatCurrency(data.totals.cess)}</td>
        </tr>
        ` : ''}
        ${data.totals.roundOff ? `
        <tr>
          <td>Round Off:</td>
          <td class="numeric">${formatCurrency(data.totals.roundOff)}</td>
        </tr>
        ` : ''}
        <tr class="grand-total">
          <td>Grand Total:</td>
          <td class="numeric">${formatCurrency(data.totals.total)}</td>
        </tr>
      </table>
    </div>
    ` : ''}
    
    <!-- Amount in Words -->
    ${data.amountInWords ? `
    <div class="amount-words">
      Amount in Words: ${data.amountInWords}
    </div>
    ` : ''}
    
    <!-- Narration -->
    ${data.narration ? `
    <div style="border: 1px solid #ddd; padding: 10px; margin: 15px 0;">
      <strong>Narration:</strong> ${data.narration}
    </div>
    ` : ''}
    
    <!-- Bank Details -->
    ${showBankDetails && bankDetails ? `
    <div class="bank-details">
      <div class="bank-title">Bank Details for Payment</div>
      ${bankDetails.bankName ? `<div>Bank: ${bankDetails.bankName}</div>` : ''}
      ${bankDetails.accountNumber ? `<div>Account No: ${bankDetails.accountNumber}</div>` : ''}
      ${bankDetails.ifscCode ? `<div>IFSC Code: ${bankDetails.ifscCode}</div>` : ''}
      ${bankDetails.branch ? `<div>Branch: ${bankDetails.branch}</div>` : ''}
    </div>
    ` : ''}
    
    <!-- Terms and Conditions -->
    ${showTerms ? `
    <div class="terms">
      <div class="terms-title">Terms & Conditions</div>
      ${termsText}
    </div>
    ` : ''}
    
    <!-- Signature Section -->
    ${showSignature ? `
    <div class="signature-section">
      <div class="signature-box">
        <div class="signature-line">Customer's Signature</div>
      </div>
      <div class="signature-box">
        <div class="signature-line">For ${company?.name || 'Company'}</div>
        <div style="margin-top: 5px; font-size: 10px;">Authorized Signatory</div>
      </div>
    </div>
    ` : ''}
    
    <!-- Footer -->
    <div class="footer">
      <p>This is a computer generated document and does not require signature</p>
    </div>
  </div>
  
  ${options.autoPrint !== false ? `
  <script>
    window.onload = function() {
      window.print();
    };
  </script>
  ` : ''}
</body>
</html>`;
  }, []);

  /**
   * Generate voucher print HTML
   */
  const generateVoucherPrint = useCallback((
    data: PrintDocumentData,
    options: PrintOptions
  ): string => {
    // Similar to invoice but simpler layout for vouchers
    // Reusing most of the invoice template structure
    return generateInvoicePrint(data, {
      ...options,
      title: options.title || 'VOUCHER',
      showBankDetails: false
    });
  }, [generateInvoicePrint]);

  /**
   * Main print function
   */
  const printDocument = useCallback((
    type: PrintDocumentType,
    data: PrintDocumentData,
    options: PrintOptions = {}
  ) => {
    setIsPrinting(true);
    
    try {
      let htmlContent: string;
      
      // Generate HTML based on document type
      switch (type) {
        case 'invoice':
        case 'purchase':
        case 'debit-note':
        case 'credit-note':
        case 'delivery-challan':
        case 'purchase-order':
        case 'sales-order':
          htmlContent = generateInvoicePrint(data, options);
          break;
        
        case 'voucher':
        case 'receipt':
        case 'payment':
          htmlContent = generateVoucherPrint(data, options);
          break;
        
        case 'custom':
          if (options.customStyles) {
            htmlContent = options.customStyles;
          } else {
            toast.error('Custom HTML required for custom print type');
            setIsPrinting(false);
            return;
          }
          break;
        
        default:
          toast.error(`Unsupported document type: ${type}`);
          setIsPrinting(false);
          return;
      }
      
      // Handle multiple copies
      const copies = options.copies || 1;
      let finalContent = htmlContent;
      
      if (copies > 1) {
        const copyMarkings = ['ORIGINAL', 'DUPLICATE', 'OFFICE COPY', 'EXTRA COPY'];
        const copyContents = [];
        
        for (let i = 0; i < copies; i++) {
          const watermark = copyMarkings[i] || `COPY ${i + 1}`;
          copyContents.push(
            htmlContent.replace(
              watermark ? `<div class="watermark">${options.watermark || ''}</div>` : '',
              `<div class="watermark">${watermark}</div>`
            )
          );
        }
        
        // Join copies with page breaks
        finalContent = copyContents.join('<div class="page-break"></div>');
      }
      
      // Open print window
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(finalContent);
        printWindow.document.close();
        
        // Wait for images to load before printing
        printWindow.onload = () => {
          setTimeout(() => {
            if (options.autoPrint !== false) {
              printWindow.print();
            }
            setIsPrinting(false);
          }, 250);
        };
        
        toast.success('Print preview opened');
      } else {
        toast.error('Please allow pop-ups to print documents');
        setIsPrinting(false);
      }
    } catch (error) {
      console.error('Print error:', error);
      toast.error('Failed to generate print preview');
      setIsPrinting(false);
    }
  }, [generateInvoicePrint, generateVoucherPrint]);

  /**
   * Quick print function for common scenarios
   */
  const quickPrint = useCallback((
    documentNo: string,
    date: Date | string,
    amount: number,
    options: PrintOptions = {}
  ) => {
    const data: PrintDocumentData = {
      documentNo,
      date,
      totals: { total: amount }
    };
    
    printDocument('invoice', data, options);
  }, [printDocument]);

  return {
    /** Print a document */
    printDocument,
    /** Quick print with minimal data */
    quickPrint,
    /** Whether printing is in progress */
    isPrinting,
    /** Generate HTML for custom use */
    generateInvoicePrint,
    generateVoucherPrint
  };
}
