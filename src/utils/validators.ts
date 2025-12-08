/**
 * Validation utility functions
 * Common validation patterns for forms and inputs
 */

import { MIN_PASSWORD_LENGTH, MAX_FILE_SIZE } from './constants';

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate Indian mobile number
 */
export function isValidMobileNumber(mobile: string): boolean {
  if (!mobile) return false;
  const cleaned = mobile.replace(/\D/g, '');
  // Indian mobile numbers are 10 digits and start with 6, 7, 8, or 9
  const mobileRegex = /^[6-9]\d{9}$/;
  return mobileRegex.test(cleaned);
}

/**
 * Validate PAN number (Indian tax ID)
 * Format: ABCDE1234F
 */
export function isValidPAN(pan: string): boolean {
  if (!pan) return false;
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
  return panRegex.test(pan.toUpperCase());
}

/**
 * Validate GSTIN (Indian GST number)
 * Format: 27AAPFU0939F1ZV (15 characters)
 */
export function isValidGSTIN(gstin: string): boolean {
  if (!gstin) return false;
  const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
  return gstinRegex.test(gstin.toUpperCase());
}

/**
 * Validate Aadhaar number (Indian national ID)
 * Format: 12 digits
 */
export function isValidAadhaar(aadhaar: string): boolean {
  if (!aadhaar) return false;
  const cleaned = aadhaar.replace(/\s/g, '');
  const aadhaarRegex = /^\d{12}$/;
  return aadhaarRegex.test(cleaned);
}

/**
 * Validate Indian PIN code
 * Format: 6 digits
 */
export function isValidPincode(pincode: string): boolean {
  if (!pincode) return false;
  const pincodeRegex = /^\d{6}$/;
  return pincodeRegex.test(pincode);
}

/**
 * Validate IFSC code (Indian bank code)
 * Format: SBIN0001234 (11 characters)
 */
export function isValidIFSC(ifsc: string): boolean {
  if (!ifsc) return false;
  const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  return ifscRegex.test(ifsc.toUpperCase());
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!password) {
    errors.push('Password is required');
    return { isValid: false, errors };
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.push(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long`);
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate URL
 */
export function isValidURL(url: string): boolean {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate file size
 */
export function isValidFileSize(file: File, maxSize: number = MAX_FILE_SIZE): boolean {
  return file.size <= maxSize;
}

/**
 * Validate file type
 */
export function isValidFileType(file: File, allowedTypes: string[]): boolean {
  return allowedTypes.includes(file.type);
}

/**
 * Validate number range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Validate positive number
 */
export function isPositiveNumber(value: number | string): boolean {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return !isNaN(num) && num > 0;
}

/**
 * Validate non-negative number
 */
export function isNonNegativeNumber(value: number | string): boolean {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return !isNaN(num) && num >= 0;
}

/**
 * Validate required field
 */
export function isRequired(value: any): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

/**
 * Validate minimum length
 */
export function hasMinLength(value: string, minLength: number): boolean {
  return value && value.length >= minLength;
}

/**
 * Validate maximum length
 */
export function hasMaxLength(value: string, maxLength: number): boolean {
  return !value || value.length <= maxLength;
}

/**
 * Validate Indian bank account number
 * Format: 9 to 18 digits
 */
export function isValidAccountNumber(accountNumber: string): boolean {
  if (!accountNumber) return false;
  const cleaned = accountNumber.replace(/\s/g, '');
  const accountRegex = /^\d{9,18}$/;
  return accountRegex.test(cleaned);
}

/**
 * Validate credit card number using Luhn algorithm
 */
export function isValidCreditCard(cardNumber: string): boolean {
  if (!cardNumber) return false;
  
  const cleaned = cardNumber.replace(/\s/g, '');
  
  if (!/^\d+$/.test(cleaned)) return false;
  
  // Luhn algorithm
  let sum = 0;
  let isEven = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
}

/**
 * Validate date format (DD/MM/YYYY)
 */
export function isValidDateFormat(date: string): boolean {
  if (!date) return false;
  const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
  
  if (!dateRegex.test(date)) return false;
  
  const [day, month, year] = date.split('/').map(Number);
  const dateObj = new Date(year, month - 1, day);
  
  return (
    dateObj.getFullYear() === year &&
    dateObj.getMonth() === month - 1 &&
    dateObj.getDate() === day
  );
}

/**
 * Validate date is not in the past
 */
export function isNotPast(date: Date | string): boolean {
  const d = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d >= today;
}

/**
 * Validate date is not in the future
 */
export function isNotFuture(date: Date | string): boolean {
  const d = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return d <= today;
}

/**
 * Validate alphanumeric string
 */
export function isAlphanumeric(value: string): boolean {
  if (!value) return false;
  const alphanumericRegex = /^[a-zA-Z0-9]+$/;
  return alphanumericRegex.test(value);
}

/**
 * Validate alphabetic string only
 */
export function isAlphabetic(value: string): boolean {
  if (!value) return false;
  const alphabeticRegex = /^[a-zA-Z]+$/;
  return alphabeticRegex.test(value);
}

/**
 * Validate numeric string only
 */
export function isNumeric(value: string): boolean {
  if (!value) return false;
  const numericRegex = /^\d+$/;
  return numericRegex.test(value);
}

/**
 * Validate decimal number
 */
export function isDecimal(value: string, decimals: number = 2): boolean {
  if (!value) return false;
  const decimalRegex = new RegExp(`^\\d+(\\.\\d{1,${decimals}})?$`);
  return decimalRegex.test(value);
}

/**
 * Validate GST rate
 */
export function isValidGSTRate(rate: number): boolean {
  const validRates = [0, 0.25, 3, 5, 12, 18, 28];
  return validRates.includes(rate);
}

/**
 * Validate HSN code (Harmonized System of Nomenclature)
 * Format: 4, 6, or 8 digits
 */
export function isValidHSN(hsn: string): boolean {
  if (!hsn) return false;
  const hsnRegex = /^\d{4}(\d{2})?(\d{2})?$/;
  return hsnRegex.test(hsn);
}

/**
 * Validate SAC code (Services Accounting Code)
 * Format: 6 digits
 */
export function isValidSAC(sac: string): boolean {
  if (!sac) return false;
  const sacRegex = /^\d{6}$/;
  return sacRegex.test(sac);
}

/**
 * Custom validation function builder
 */
export function createValidator(
  validationFn: (value: any) => boolean,
  errorMessage: string
) {
  return (value: any) => {
    if (!validationFn(value)) {
      return errorMessage;
    }
    return true;
  };
}

/**
 * Combine multiple validators
 */
export function combineValidators(...validators: Array<(value: any) => boolean | string>) {
  return (value: any) => {
    for (const validator of validators) {
      const result = validator(value);
      if (result !== true) {
        return result;
      }
    }
    return true;
  };
}

/**
 * Validate object has all required keys
 */
export function hasRequiredKeys<T extends object>(
  obj: T,
  requiredKeys: (keyof T)[]
): boolean {
  return requiredKeys.every(key => isRequired(obj[key]));
}

/**
 * Validate unique values in array
 */
export function hasUniqueValues<T>(array: T[], key?: keyof T): boolean {
  if (!key) {
    return new Set(array).size === array.length;
  }
  
  const values = array.map(item => item[key]);
  return new Set(values).size === values.length;
}
