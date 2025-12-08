/**
 * Data Validation Utilities
 * Validates imported data against entity schemas
 */

import { ImportValidationError, DataEntity } from '../types';

export class DataValidator {
  /**
   * Validate customer data
   */
  static validateCustomer(data: Record<string, any>, rowIndex: number): ImportValidationError[] {
    const errors: ImportValidationError[] = [];
    
    // Required fields
    if (!data.name || data.name.trim() === '') {
      errors.push({
        row: rowIndex,
        field: 'name',
        value: data.name,
        error: 'Customer name is required',
        severity: 'error'
      });
    }
    
    // Email validation
    if (data.email && !this.isValidEmail(data.email)) {
      errors.push({
        row: rowIndex,
        field: 'email',
        value: data.email,
        error: 'Invalid email format',
        severity: 'error'
      });
    }
    
    // Phone validation
    if (data.phone && !this.isValidPhone(data.phone)) {
      errors.push({
        row: rowIndex,
        field: 'phone',
        value: data.phone,
        error: 'Invalid phone number format',
        severity: 'warning'
      });
    }
    
    // GST number validation
    if (data.gstNumber && !this.isValidGST(data.gstNumber)) {
      errors.push({
        row: rowIndex,
        field: 'gstNumber',
        value: data.gstNumber,
        error: 'Invalid GST number format',
        severity: 'error'
      });
    }
    
    // PAN validation
    if (data.panNumber && !this.isValidPAN(data.panNumber)) {
      errors.push({
        row: rowIndex,
        field: 'panNumber',
        value: data.panNumber,
        error: 'Invalid PAN number format',
        severity: 'error'
      });
    }
    
    // Numeric validations
    if (data.creditLimit && isNaN(Number(data.creditLimit))) {
      errors.push({
        row: rowIndex,
        field: 'creditLimit',
        value: data.creditLimit,
        error: 'Credit limit must be a number',
        severity: 'error'
      });
    }
    
    if (data.openingBalance && isNaN(Number(data.openingBalance))) {
      errors.push({
        row: rowIndex,
        field: 'openingBalance',
        value: data.openingBalance,
        error: 'Opening balance must be a number',
        severity: 'error'
      });
    }
    
    return errors;
  }
  
  /**
   * Validate product data
   */
  static validateProduct(data: Record<string, any>, rowIndex: number): ImportValidationError[] {
    const errors: ImportValidationError[] = [];
    
    // Required fields
    if (!data.name || data.name.trim() === '') {
      errors.push({
        row: rowIndex,
        field: 'name',
        value: data.name,
        error: 'Product name is required',
        severity: 'error'
      });
    }
    
    // Numeric validations
    if (data.price && isNaN(Number(data.price))) {
      errors.push({
        row: rowIndex,
        field: 'price',
        value: data.price,
        error: 'Price must be a number',
        severity: 'error'
      });
    } else if (data.price && Number(data.price) < 0) {
      errors.push({
        row: rowIndex,
        field: 'price',
        value: data.price,
        error: 'Price cannot be negative',
        severity: 'error'
      });
    }
    
    if (data.taxRate && isNaN(Number(data.taxRate))) {
      errors.push({
        row: rowIndex,
        field: 'taxRate',
        value: data.taxRate,
        error: 'Tax rate must be a number',
        severity: 'error'
      });
    } else if (data.taxRate && (Number(data.taxRate) < 0 || Number(data.taxRate) > 100)) {
      errors.push({
        row: rowIndex,
        field: 'taxRate',
        value: data.taxRate,
        error: 'Tax rate must be between 0 and 100',
        severity: 'error'
      });
    }
    
    if (data.stockQuantity && isNaN(Number(data.stockQuantity))) {
      errors.push({
        row: rowIndex,
        field: 'stockQuantity',
        value: data.stockQuantity,
        error: 'Stock quantity must be a number',
        severity: 'error'
      });
    }
    
    // HSN code validation (India specific)
    if (data.hsnCode && !this.isValidHSN(data.hsnCode)) {
      errors.push({
        row: rowIndex,
        field: 'hsnCode',
        value: data.hsnCode,
        error: 'Invalid HSN code format (should be 4, 6, or 8 digits)',
        severity: 'warning'
      });
    }
    
    return errors;
  }
  
  /**
   * Validate invoice data
   */
  static validateInvoice(data: Record<string, any>, rowIndex: number): ImportValidationError[] {
    const errors: ImportValidationError[] = [];
    
    // Required fields
    if (!data.invoiceNumber || data.invoiceNumber.trim() === '') {
      errors.push({
        row: rowIndex,
        field: 'invoiceNumber',
        value: data.invoiceNumber,
        error: 'Invoice number is required',
        severity: 'error'
      });
    }
    
    if (!data.customerName || data.customerName.trim() === '') {
      errors.push({
        row: rowIndex,
        field: 'customerName',
        value: data.customerName,
        error: 'Customer name is required',
        severity: 'error'
      });
    }
    
    // Date validation
    if (!data.invoiceDate) {
      errors.push({
        row: rowIndex,
        field: 'invoiceDate',
        value: data.invoiceDate,
        error: 'Invoice date is required',
        severity: 'error'
      });
    } else if (!this.isValidDate(data.invoiceDate)) {
      errors.push({
        row: rowIndex,
        field: 'invoiceDate',
        value: data.invoiceDate,
        error: 'Invalid date format (use YYYY-MM-DD or DD/MM/YYYY)',
        severity: 'error'
      });
    }
    
    // Amount validations
    if (data.subtotal && isNaN(Number(data.subtotal))) {
      errors.push({
        row: rowIndex,
        field: 'subtotal',
        value: data.subtotal,
        error: 'Subtotal must be a number',
        severity: 'error'
      });
    }
    
    if (data.total && isNaN(Number(data.total))) {
      errors.push({
        row: rowIndex,
        field: 'total',
        value: data.total,
        error: 'Total must be a number',
        severity: 'error'
      });
    }
    
    // Items validation (if present as JSON string)
    if (data.items && typeof data.items === 'string') {
      try {
        JSON.parse(data.items);
      } catch {
        errors.push({
          row: rowIndex,
          field: 'items',
          value: data.items,
          error: 'Items must be valid JSON',
          severity: 'error'
        });
      }
    }
    
    return errors;
  }
  
  /**
   * Validate expense data
   */
  static validateExpense(data: Record<string, any>, rowIndex: number): ImportValidationError[] {
    const errors: ImportValidationError[] = [];
    
    // Required fields
    if (!data.date) {
      errors.push({
        row: rowIndex,
        field: 'date',
        value: data.date,
        error: 'Date is required',
        severity: 'error'
      });
    } else if (!this.isValidDate(data.date)) {
      errors.push({
        row: rowIndex,
        field: 'date',
        value: data.date,
        error: 'Invalid date format',
        severity: 'error'
      });
    }
    
    if (!data.category || data.category.trim() === '') {
      errors.push({
        row: rowIndex,
        field: 'category',
        value: data.category,
        error: 'Category is required',
        severity: 'error'
      });
    }
    
    if (!data.amount) {
      errors.push({
        row: rowIndex,
        field: 'amount',
        value: data.amount,
        error: 'Amount is required',
        severity: 'error'
      });
    } else if (isNaN(Number(data.amount))) {
      errors.push({
        row: rowIndex,
        field: 'amount',
        value: data.amount,
        error: 'Amount must be a number',
        severity: 'error'
      });
    } else if (Number(data.amount) <= 0) {
      errors.push({
        row: rowIndex,
        field: 'amount',
        value: data.amount,
        error: 'Amount must be greater than zero',
        severity: 'error'
      });
    }
    
    return errors;
  }
  
  /**
   * Main validation dispatcher
   */
  static validate(
    entity: DataEntity,
    data: Record<string, any>[],
  ): ImportValidationError[] {
    const allErrors: ImportValidationError[] = [];
    
    data.forEach((record, index) => {
      let errors: ImportValidationError[] = [];
      
      switch (entity) {
        case 'customers':
          errors = this.validateCustomer(record, index + 1);
          break;
        case 'products':
          errors = this.validateProduct(record, index + 1);
          break;
        case 'invoices':
          errors = this.validateInvoice(record, index + 1);
          break;
        case 'expenses':
          errors = this.validateExpense(record, index + 1);
          break;
        // Add more entities as needed
        default:
          break;
      }
      
      allErrors.push(...errors);
    });
    
    return allErrors;
  }
  
  /**
   * Email validation
   */
  private static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  /**
   * Phone validation (Indian format)
   */
  private static isValidPhone(phone: string): boolean {
    const cleaned = phone.replace(/[\s\-()]/g, '');
    return /^[+]?[0-9]{10,15}$/.test(cleaned);
  }
  
  /**
   * GST number validation (Indian)
   */
  private static isValidGST(gst: string): boolean {
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstRegex.test(gst.toUpperCase());
  }
  
  /**
   * PAN number validation (Indian)
   */
  private static isValidPAN(pan: string): boolean {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan.toUpperCase());
  }
  
  /**
   * HSN code validation
   */
  private static isValidHSN(hsn: string): boolean {
    return /^[0-9]{4,8}$/.test(hsn);
  }
  
  /**
   * Date validation (supports multiple formats)
   */
  private static isValidDate(dateStr: string): boolean {
    // Try parsing various date formats
    const formats = [
      /^\d{4}-\d{2}-\d{2}$/, // YYYY-MM-DD
      /^\d{2}\/\d{2}\/\d{4}$/, // DD/MM/YYYY
      /^\d{2}-\d{2}-\d{4}$/, // DD-MM-YYYY
    ];
    
    if (!formats.some(format => format.test(dateStr))) {
      return false;
    }
    
    const date = new Date(dateStr);
    return !isNaN(date.getTime());
  }
  
  /**
   * Get validation summary
   */
  static getValidationSummary(errors: ImportValidationError[]): {
    totalErrors: number;
    totalWarnings: number;
    errorsByField: Record<string, number>;
    criticalErrors: ImportValidationError[];
  } {
    const errorCount = errors.filter(e => e.severity === 'error').length;
    const warningCount = errors.filter(e => e.severity === 'warning').length;
    
    const errorsByField: Record<string, number> = {};
    errors.forEach(error => {
      errorsByField[error.field] = (errorsByField[error.field] || 0) + 1;
    });
    
    const criticalErrors = errors
      .filter(e => e.severity === 'error')
      .slice(0, 10); // First 10 critical errors
    
    return {
      totalErrors: errorCount,
      totalWarnings: warningCount,
      errorsByField,
      criticalErrors,
    };
  }
}
