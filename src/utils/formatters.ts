/**
 * Number and currency formatting utilities
 * Common formatting operations for display
 */

import { CURRENCY_SYMBOL, CURRENCY_DECIMAL_PLACES } from './constants';

/**
 * Format number as currency (Indian Rupees)
 * @example formatCurrency(1234.56) // "₹1,234.56"
 */
export function formatCurrency(
  amount: number | string | null | undefined,
  options?: {
    symbol?: string;
    decimals?: number;
    showSymbol?: boolean;
  }
): string {
  if (amount === null || amount === undefined || amount === '') return '';
  
  const {
    symbol = CURRENCY_SYMBOL,
    decimals = CURRENCY_DECIMAL_PLACES,
    showSymbol = true,
  } = options || {};

  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount)) return '';

  const formatted = numAmount.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return showSymbol ? `${symbol}${formatted}` : formatted;
}

/**
 * Format number in Indian numbering system (lakhs and crores)
 * @example formatIndianNumber(1234567) // "12,34,567"
 */
export function formatIndianNumber(
  num: number | string | null | undefined,
  decimals: number = 0
): string {
  if (num === null || num === undefined || num === '') return '';
  
  const numValue = typeof num === 'string' ? parseFloat(num) : num;
  
  if (isNaN(numValue)) return '';

  return numValue.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format number with custom decimal places
 * @example formatNumber(1234.5678, 2) // "1,234.57"
 */
export function formatNumber(
  num: number | string | null | undefined,
  decimals: number = 2
): string {
  if (num === null || num === undefined || num === '') return '';
  
  const numValue = typeof num === 'string' ? parseFloat(num) : num;
  
  if (isNaN(numValue)) return '';

  return numValue.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format percentage
 * @example formatPercentage(0.1234) // "12.34%"
 */
export function formatPercentage(
  value: number | string | null | undefined,
  decimals: number = 2
): string {
  if (value === null || value === undefined || value === '') return '';
  
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) return '';

  return `${(numValue * 100).toFixed(decimals)}%`;
}

/**
 * Format file size
 * @example formatFileSize(1234567) // "1.18 MB"
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Format phone number (Indian format)
 * @example formatPhoneNumber("9876543210") // "+91 98765 43210"
 */
export function formatPhoneNumber(phone: string | null | undefined): string {
  if (!phone) return '';
  
  // Remove all non-digits
  const cleaned = phone.replace(/\D/g, '');
  
  // Indian mobile number format
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  
  // If it already has country code
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  
  return phone;
}

/**
 * Format PAN number (Indian tax ID)
 * @example formatPAN("ABCDE1234F") // "ABCDE 1234 F"
 */
export function formatPAN(pan: string | null | undefined): string {
  if (!pan) return '';
  
  const cleaned = pan.replace(/\s/g, '').toUpperCase();
  
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5, 9)} ${cleaned.slice(9)}`;
  }
  
  return pan;
}

/**
 * Format GSTIN (Indian GST number)
 * @example formatGSTIN("27AAPFU0939F1ZV") // "27 AAPFU 0939 F 1 ZV"
 */
export function formatGSTIN(gstin: string | null | undefined): string {
  if (!gstin) return '';
  
  const cleaned = gstin.replace(/\s/g, '').toUpperCase();
  
  if (cleaned.length === 15) {
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 7)} ${cleaned.slice(7, 11)} ${cleaned.slice(11, 12)} ${cleaned.slice(12, 13)} ${cleaned.slice(13)}`;
  }
  
  return gstin;
}

/**
 * Format account number (masked)
 * @example formatAccountNumber("1234567890") // "XXXX XXXX 7890"
 */
export function formatAccountNumber(
  accountNumber: string | null | undefined,
  maskLength: number = 6
): string {
  if (!accountNumber) return '';
  
  const cleaned = accountNumber.replace(/\s/g, '');
  
  if (cleaned.length <= maskLength) return accountNumber;
  
  const masked = 'X'.repeat(cleaned.length - 4);
  const visible = cleaned.slice(-4);
  
  return `${masked} ${visible}`.match(/.{1,4}/g)?.join(' ') || accountNumber;
}

/**
 * Truncate text with ellipsis
 * @example truncateText("Long text here", 10) // "Long te..."
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Format address (multi-line to single line)
 */
export function formatAddress(address: {
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  pincode?: string;
}): string {
  const parts = [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.pincode,
  ].filter(Boolean);
  
  return parts.join(', ');
}

/**
 * Format name (capitalize each word)
 * @example formatName("john doe") // "John Doe"
 */
export function formatName(name: string | null | undefined): string {
  if (!name) return '';
  
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Parse currency string to number
 * @example parseCurrency("₹1,234.56") // 1234.56
 */
export function parseCurrency(value: string | null | undefined): number | null {
  if (!value) return null;
  
  // Remove currency symbol, commas, and spaces
  const cleaned = value.replace(/[₹,\s]/g, '');
  const num = parseFloat(cleaned);
  
  return isNaN(num) ? null : num;
}

/**
 * Parse percentage to decimal
 * @example parsePercentage("12.34%") // 0.1234
 */
export function parsePercentage(value: string | null | undefined): number | null {
  if (!value) return null;
  
  const cleaned = value.replace(/%/g, '');
  const num = parseFloat(cleaned);
  
  return isNaN(num) ? null : num / 100;
}

/**
 * Format quantity with unit
 * @example formatQuantity(100, "KG") // "100 KG"
 */
export function formatQuantity(
  quantity: number | string | null | undefined,
  unit: string = ''
): string {
  if (quantity === null || quantity === undefined || quantity === '') return '';
  
  const numQty = typeof quantity === 'string' ? parseFloat(quantity) : quantity;
  
  if (isNaN(numQty)) return '';
  
  const formatted = formatNumber(numQty, 2);
  return unit ? `${formatted} ${unit}` : formatted;
}

/**
 * Format tax rate
 * @example formatTaxRate(18) // "18.00%"
 */
export function formatTaxRate(rate: number | string | null | undefined): string {
  if (rate === null || rate === undefined || rate === '') return '';
  
  const numRate = typeof rate === 'string' ? parseFloat(rate) : rate;
  
  if (isNaN(numRate)) return '';
  
  return `${numRate.toFixed(2)}%`;
}

/**
 * Format discount
 * @example formatDiscount(10, "PERCENTAGE") // "10%"
 * @example formatDiscount(100, "AMOUNT") // "₹100.00"
 */
export function formatDiscount(
  value: number | string | null | undefined,
  type: 'PERCENTAGE' | 'AMOUNT' = 'PERCENTAGE'
): string {
  if (value === null || value === undefined || value === '') return '';
  
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) return '';
  
  if (type === 'PERCENTAGE') {
    return `${numValue.toFixed(2)}%`;
  }
  
  return formatCurrency(numValue);
}

/**
 * Format boolean as Yes/No
 */
export function formatBoolean(value: boolean | null | undefined): string {
  if (value === null || value === undefined) return '';
  return value ? 'Yes' : 'No';
}

/**
 * Format list with commas and "and"
 * @example formatList(["Apple", "Banana", "Orange"]) // "Apple, Banana and Orange"
 */
export function formatList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  
  const last = items[items.length - 1];
  const others = items.slice(0, -1);
  
  return `${others.join(', ')} and ${last}`;
}

/**
 * Sanitize filename (remove special characters)
 */
export function sanitizeFilename(filename: string): string {
  return filename.replace(/[^a-zA-Z0-9._-]/g, '_');
}

/**
 * Format duration in minutes to hours and minutes
 * @example formatDuration(125) // "2h 5m"
 */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  
  return `${hours}h ${mins}m`;
}
