/**
 * Application-wide constants
 * Centralized configuration values
 */

// Application metadata
export const APP_NAME = 'ERP Accounting System';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = 'Comprehensive Accounting ERP System';

// Pagination defaults
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// Date formats
export const DATE_FORMAT = 'dd/MM/yyyy';
export const DATE_TIME_FORMAT = 'dd/MM/yyyy HH:mm';
export const TIME_FORMAT = 'HH:mm';
export const MONTH_YEAR_FORMAT = 'MMM yyyy';
export const FULL_DATE_FORMAT = 'EEEE, MMMM dd, yyyy';

// Currency
export const DEFAULT_CURRENCY = 'INR';
export const CURRENCY_SYMBOL = '₹';
export const CURRENCY_DECIMAL_PLACES = 2;

// GST rates
export const GST_RATES = [0, 5, 12, 18, 28];
export const IGST_RATES = [0, 5, 12, 18, 28];

// TDS rates
export const TDS_RATES = [0, 1, 2, 5, 10, 20];

// Validation limits
export const MAX_PRODUCT_NAME_LENGTH = 200;
export const MAX_DESCRIPTION_LENGTH = 500;
export const MAX_ADDRESS_LENGTH = 300;
export const MIN_PASSWORD_LENGTH = 6;
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Debounce delays
export const SEARCH_DEBOUNCE_DELAY = 300;
export const AUTO_SAVE_DEBOUNCE_DELAY = 1000;

// Voucher types
export const VOUCHER_TYPES = {
  PAYMENT: 'Payment',
  RECEIPT: 'Receipt',
  JOURNAL: 'Journal',
  CONTRA: 'Contra',
  SALES: 'Sales',
  PURCHASE: 'Purchase',
  DEBIT_NOTE: 'Debit Note',
  CREDIT_NOTE: 'Credit Note',
} as const;

// Account types
export const ACCOUNT_TYPES = {
  ASSETS: 'Assets',
  LIABILITIES: 'Liabilities',
  INCOME: 'Income',
  EXPENSES: 'Expenses',
  EQUITY: 'Equity',
} as const;

// Account groups
export const ACCOUNT_GROUPS = {
  CURRENT_ASSETS: 'Current Assets',
  FIXED_ASSETS: 'Fixed Assets',
  CURRENT_LIABILITIES: 'Current Liabilities',
  LONG_TERM_LIABILITIES: 'Long Term Liabilities',
  CAPITAL: 'Capital',
  RESERVES: 'Reserves & Surplus',
  SALES: 'Sales',
  PURCHASES: 'Purchases',
  DIRECT_EXPENSES: 'Direct Expenses',
  INDIRECT_EXPENSES: 'Indirect Expenses',
  DIRECT_INCOME: 'Direct Income',
  INDIRECT_INCOME: 'Indirect Income',
} as const;

// Payment methods
export const PAYMENT_METHODS = {
  CASH: 'Cash',
  BANK: 'Bank',
  CHEQUE: 'Cheque',
  NEFT: 'NEFT',
  RTGS: 'RTGS',
  UPI: 'UPI',
  CARD: 'Card',
} as const;

// Document statuses
export const DOCUMENT_STATUS = {
  DRAFT: 'Draft',
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  CANCELLED: 'Cancelled',
  PAID: 'Paid',
  UNPAID: 'Unpaid',
  PARTIAL: 'Partially Paid',
} as const;

// Invoice types
export const INVOICE_TYPES = {
  REGULAR: 'Regular',
  EXPORT: 'Export',
  SEZ: 'SEZ',
  DEEMED_EXPORT: 'Deemed Export',
} as const;

// Stock units
export const STOCK_UNITS = [
  'PCS',
  'KG',
  'GM',
  'LTR',
  'ML',
  'MTR',
  'FT',
  'SQM',
  'SQFT',
  'BOX',
  'DOZEN',
  'PACK',
  'SET',
];

// Report periods
export const REPORT_PERIODS = {
  TODAY: 'Today',
  YESTERDAY: 'Yesterday',
  THIS_WEEK: 'This Week',
  LAST_WEEK: 'Last Week',
  THIS_MONTH: 'This Month',
  LAST_MONTH: 'Last Month',
  THIS_QUARTER: 'This Quarter',
  LAST_QUARTER: 'Last Quarter',
  THIS_YEAR: 'This Year',
  LAST_YEAR: 'Last Year',
  CUSTOM: 'Custom',
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_PREFERENCES: 'user_preferences',
  THEME: 'theme',
  SELECTED_COMPANY: 'selected_company',
  SELECTED_DIVISION: 'selected_division',
  SIDEBAR_COLLAPSED: 'sidebar_collapsed',
  FORM_DRAFTS: 'form_drafts',
} as const;

// API endpoints (for future backend integration)
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    VERIFY: '/auth/verify',
  },
  CUSTOMERS: '/customers',
  SUPPLIERS: '/suppliers',
  PRODUCTS: '/products',
  INVOICES: '/invoices',
  PURCHASES: '/purchases',
  VOUCHERS: '/vouchers',
  EXPENSES: '/expenses',
  ACCOUNTS: '/accounts',
  REPORTS: '/reports',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check the form for errors.',
  AUTH_ERROR: 'Authentication failed. Please login again.',
  NOT_FOUND: 'Requested resource not found.',
  PERMISSION_DENIED: 'You do not have permission to perform this action.',
  GENERIC_ERROR: 'An error occurred. Please try again.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  SAVED: 'Saved successfully',
  UPDATED: 'Updated successfully',
  DELETED: 'Deleted successfully',
  CREATED: 'Created successfully',
} as const;

// Keyboard shortcuts
export const SHORTCUTS = {
  NEW: 'Ctrl+N',
  SAVE: 'Ctrl+S',
  EDIT: 'Ctrl+E',
  DELETE: 'Delete',
  SEARCH: 'Ctrl+F',
  PRINT: 'Ctrl+P',
  CLOSE: 'Escape',
} as const;

// Table settings
export const TABLE_SETTINGS = {
  DEFAULT_SORT_DIRECTION: 'asc' as const,
  STICKY_HEADER: true,
  SHOW_PAGINATION: true,
  SHOW_SEARCH: true,
  SHOW_FILTERS: true,
  COMPACT_MODE: false,
} as const;

// Indian States and UTs
export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
] as const;

// Feature flags (for gradual rollout)
export const FEATURE_FLAGS = {
  ENABLE_DARK_MODE: true,
  ENABLE_MULTI_CURRENCY: false,
  ENABLE_MULTI_LANGUAGE: false,
  ENABLE_OFFLINE_MODE: false,
  ENABLE_ADVANCED_REPORTS: true,
  ENABLE_EXPORT_TO_EXCEL: true,
  ENABLE_EXPORT_TO_PDF: true,
  ENABLE_EMAIL_NOTIFICATIONS: false,
  ENABLE_SMS_NOTIFICATIONS: false,
} as const;
