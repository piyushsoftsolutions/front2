/**
 * API Configuration
 * Configure your backend URL here
 */

// Set to true to use mock data (no backend required)
export const USE_MOCK_DATA = false;

// Backend API Base URL (only used when USE_MOCK_DATA is false)
export const API_BASE_URL = USE_MOCK_DATA ? '' : import.meta.env.VITE_API_BASE_URL || "http://192.168.1.2:5000/api";

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/auth/login',
  LOGOUT: '/api/auth/logout',
  SESSION: '/api/auth/session',
  SIGNUP: '/api/auth/signup',
  
  // Companies
  COMPANIES: '/api/companies',
  COMPANY_BY_ID: (id: string) => `/api/companies/${id}`,
  
  // Divisions
  DIVISIONS: '/api/divisions',
  DIVISION_BY_ID: (id: string) => `/api/divisions/${id}`,
  
  // Customers
  CUSTOMERS: '/api/customers',
  CUSTOMER_BY_ID: (id: string) => `/api/customers/${id}`,
  
  // Products
  PRODUCTS: '/api/products',
  PRODUCT_BY_ID: (id: string) => `/api/products/${id}`,
  
  // Suppliers
  SUPPLIERS: '/api/suppliers',
  SUPPLIER_BY_ID: (id: string) => `/api/suppliers/${id}`,
  
  // Invoices
  INVOICES: '/api/invoices',
  INVOICE_BY_ID: (id: string) => `/api/invoices/${id}`,
  
  // Purchases
  PURCHASES: '/api/purchases',
  PURCHASE_BY_ID: (id: string) => `/api/purchases/${id}`,
  
  // Expenses
  EXPENSES: '/api/expenses',
  EXPENSE_BY_ID: (id: string) => `/api/expenses/${id}`,
  
  // Masters
  ACCOUNTS: '/api/accounts',
  GROUPS: '/api/groups',
  CATEGORIES: '/api/categories',
  BROKERS: '/api/brokers',
  SALESPERSONS: '/api/salespersons',
  TRANSPORT: '/api/transport',
  TRUCKS: '/api/trucks',
  TDS: '/api/tds',
  PROJECTS: '/api/projects',
  CITIES: '/api/cities',
};