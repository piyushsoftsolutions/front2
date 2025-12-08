/**
 * Print Template Service
 * Manages loading and applying saved print templates to documents
 */

interface PrintTemplate {
  id: string;
  name: string;
  documentType: string;
  template: 'classic' | 'modern' | 'minimal' | 'detailed' | 'custom';
  headerHeight: number;
  footerHeight: number;
  showLogo: boolean;
  showCompanyDetails: boolean;
  showTermsConditions: boolean;
  showBankDetails: boolean;
  showSignature: boolean;
  showQRCode: boolean;
  paperSize: 'A4' | 'A5' | 'Letter' | 'Legal';
  orientation: 'portrait' | 'landscape';
  marginTop: number;
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: 'Arial' | 'Times' | 'Calibri' | 'Helvetica';
  colorScheme: 'blue' | 'green' | 'orange' | 'gray' | 'purple';
  customCSS?: string;
  customHeader?: string;
  customFooter?: string;
}

const defaultTemplate: PrintTemplate = {
  id: '',
  name: '',
  documentType: 'sales-invoice',
  template: 'modern',
  headerHeight: 120,
  footerHeight: 80,
  showLogo: true,
  showCompanyDetails: true,
  showTermsConditions: true,
  showBankDetails: true,
  showSignature: true,
  showQRCode: false,
  paperSize: 'A4',
  orientation: 'portrait',
  marginTop: 10,
  marginBottom: 10,
  marginLeft: 10,
  marginRight: 10,
  fontSize: 'medium',
  fontFamily: 'Arial',
  colorScheme: 'blue',
};

/**
 * Get saved template for a document type
 */
export function getSavedTemplate(documentType: string): PrintTemplate {
  const key = `print-template-${documentType}`;
  const saved = localStorage.getItem(key);
  
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (error) {
      console.error('Error parsing saved template:', error);
      return { ...defaultTemplate, documentType };
    }
  }
  
  return { ...defaultTemplate, documentType };
}

/**
 * Save template for a document type
 */
export function saveTemplate(documentType: string, template: PrintTemplate): void {
  const key = `print-template-${documentType}`;
  localStorage.setItem(key, JSON.stringify(template));
}

/**
 * Get color value from scheme name
 */
export function getColorValue(scheme: string): string {
  const colors: Record<string, string> = {
    blue: '#3b82f6',
    green: '#10b981',
    orange: '#f97316',
    gray: '#6b7280',
    purple: '#9333ea',
  };
  return colors[scheme] || colors.blue;
}

/**
 * Get paper size dimensions
 */
export function getPaperSize(size: string): { width: string; height: string } {
  const sizes: Record<string, { width: string; height: string }> = {
    A4: { width: '210mm', height: '297mm' },
    A5: { width: '148mm', height: '210mm' },
    Letter: { width: '8.5in', height: '11in' },
    Legal: { width: '8.5in', height: '14in' },
  };
  return sizes[size] || sizes.A4;
}

/**
 * Get font size value
 */
export function getFontSize(size: string): string {
  const sizes: Record<string, string> = {
    small: '9pt',
    medium: '11pt',
    large: '13pt',
  };
  return sizes[size] || sizes.medium;
}

/**
 * Format currency for Indian Rupees
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
}

/**
 * Convert number to words (Indian Rupees)
 */
export function numberToWords(num: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

  if (num === 0) return 'Zero Rupees Only';

  const crore = Math.floor(num / 10000000);
  num %= 10000000;
  const lakh = Math.floor(num / 100000);
  num %= 100000;
  const thousand = Math.floor(num / 1000);
  num %= 1000;
  const hundred = Math.floor(num / 100);
  num %= 100;
  const ten = Math.floor(num / 10);
  const one = num % 10;

  let words = '';

  if (crore > 0) {
    words += convertTwoDigit(crore) + ' Crore ';
  }
  if (lakh > 0) {
    words += convertTwoDigit(lakh) + ' Lakh ';
  }
  if (thousand > 0) {
    words += convertTwoDigit(thousand) + ' Thousand ';
  }
  if (hundred > 0) {
    words += ones[hundred] + ' Hundred ';
  }
  if (ten > 1) {
    words += tens[ten] + ' ';
    if (one > 0) {
      words += ones[one] + ' ';
    }
  } else if (ten === 1) {
    words += teens[one] + ' ';
  } else if (one > 0) {
    words += ones[one] + ' ';
  }

  return words.trim() + ' Rupees Only';
}

function convertTwoDigit(num: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

  if (num < 10) return ones[num];
  if (num < 20) return teens[num - 10];
  
  const ten = Math.floor(num / 10);
  const one = num % 10;
  
  return tens[ten] + (one > 0 ? ' ' + ones[one] : '');
}

/**
 * Get company details (you can replace this with actual data from your store)
 */
export function getCompanyDetails() {
  // Try to load from localStorage first (saved from Company Settings)
  const saved = localStorage.getItem('companySettings');
  
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Map the company settings to the expected format
      return {
        name: parsed.companyName || 'SMARTKHATA SOLUTIONS PVT LTD',
        address1: parsed.address || '123 Business Street, Suite 100',
        address2: parsed.address2 || (parsed.city ? `${parsed.city}, ${parsed.state} - ${parsed.zipCode}` : 'New Delhi - 110001, India'),
        phone: parsed.phone || '+91 11 2345 6789',
        mobile: parsed.mobile || '+91 98765 43210',
        email: parsed.email || 'info@smartkhata.com',
        website: parsed.website || 'www.smartkhata.com',
        gstin: parsed.gstin || '07ABCDE1234F1Z5',
        pan: parsed.pan || 'ABCDE1234F',
        tan: parsed.tan || 'DELE12345F',
        cin: parsed.cin || 'U74999DL2020PTC123456',
        bankName: parsed.bankName || 'HDFC Bank Limited',
        accountNumber: parsed.accountNumber || '50200012345678',
        ifscCode: parsed.ifscCode || 'HDFC0001234',
        branch: parsed.branch || 'Connaught Place, New Delhi',
        accountType: parsed.accountType || 'Current Account',
        micrCode: parsed.micrCode || '110240123',
      };
    } catch (error) {
      console.error('Error parsing company settings:', error);
    }
  }
  
  // Return default values if nothing is saved
  return {
    name: 'SMARTKHATA SOLUTIONS PVT LTD',
    address1: '123 Business Street, Suite 100',
    address2: 'New Delhi - 110001, India',
    phone: '+91 11 2345 6789',
    mobile: '+91 98765 43210',
    email: 'info@smartkhata.com',
    website: 'www.smartkhata.com',
    gstin: '07ABCDE1234F1Z5',
    pan: 'ABCDE1234F',
    tan: 'DELE12345F',
    cin: 'U74999DL2020PTC123456',
    bankName: 'HDFC Bank Limited',
    accountNumber: '50200012345678',
    ifscCode: 'HDFC0001234',
    branch: 'Connaught Place, New Delhi',
    accountType: 'Current Account',
    micrCode: '110240123',
  };
}

/**
 * Get terms and conditions
 */
export function getTermsAndConditions(): string[] {
  return [
    'Payment is due within 30 days from the invoice date',
    'Please quote invoice number with all payments',
    'Interest @ 18% p.a. will be charged on delayed payments',
    'Goods once sold will not be taken back or exchanged',
    'All disputes subject to Delhi jurisdiction only',
    'Delivery as per agreed schedule and terms',
    'Title of goods passes upon full payment',
    'E. & O.E. (Errors and Omissions Excepted)',
  ];
}

/**
 * Print utility function
 */
export function printDocument(): void {
  window.print();
}

/**
 * Export to PDF (uses browser print to PDF)
 */
export function exportToPDF(): void {
  window.print();
}