// Global application types

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
  lastLogin?: string;
  isActive: boolean;
  companies: string[];
  divisions: string[];
  passwordLastChanged: string;
  securityQuestion: string;
  phone?: string;
}

export interface Company {
  id: string;
  code: string;
  name: string;
  displayName: string;
  type: string;
  industryType?: 'garment' | 'dallmill' | 'printing' | 'trading' | 'manufacturing' | 'service' | 'pharma' | 'electronics' | 'custom'; // Industry configuration
  
  // Legacy address field (for backward compatibility)
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  
  // Office Address
  officeAddress?: string;
  officeCity?: string;
  officeState?: string;
  officePincode?: string;
  officePhone?: string;
  officeEmail?: string;
  
  // Factory Address
  factoryAddress?: string;
  factoryCity?: string;
  factoryState?: string;
  factoryPincode?: string;
  factoryPhone?: string;
  factoryEmail?: string;
  
  gstNumber: string;
  panNumber: string;
  incorporationDate: string;
  financialYear: string;
  baseCurrency: string;
  isActive: boolean;
  employeeCount?: number;
  lastAccessed?: string;
  description?: string;
}

export interface Division {
  id: string;
  code: string;
  name: string;
  displayName: string;
  type: string;
  
  // Legacy address field (for backward compatibility)
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  
  // Office Address
  officeAddress?: string;
  officeCity?: string;
  officeState?: string;
  officePincode?: string;
  officePhone?: string;
  officeEmail?: string;
  
  // Factory Address
  factoryAddress?: string;
  factoryCity?: string;
  factoryState?: string;
  factoryPincode?: string;
  factoryPhone?: string;
  factoryEmail?: string;
  
  headOfDivision: string;
  companyId: string;
  isActive: boolean;
  establishedDate: string;
  employeeCount?: number;
  description?: string;
}

export interface Customer {
  id: string;
  code: string;
  name: string;
  displayName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber?: string;
  panNumber?: string;
  creditLimit?: number;
  creditDays?: number;
  isActive: boolean;
  createdDate: string;
  lastTransactionDate?: string;
  outstandingBalance?: number;
  category?: string;
}

export interface BOMComponent {
  id: string;
  rawMaterialId: string;
  rawMaterialCode: string;
  rawMaterialName: string;
  quantityRequired: number;
  unit: string;
  wastagePercentage?: number;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  displayName: string;
  productType?: 'RM' | 'FG' | 'Other'; // RM: Raw Material, FG: Finished Goods
  category: string;
  unit: string;
  hsnCode?: string;
  gstRate?: number;
  purchaseRate?: number;
  saleRate?: number;
  purchasePrice?: number;
  sellingPrice?: number;
  mrp?: number;
  openingStock?: number;
  stockQuantity?: number; // Current stock quantity
  currentStock?: number; // Alias for stockQuantity
  reorderLevel?: number;
  minStock?: number; // Alias for reorderLevel
  stockValue?: number;
  isActive: boolean;
  description?: string;
  bom?: BOMComponent[];
  // Additional fields for line items
  lastPurchase?: string;
  lastSale?: string;
  supplier?: string;
  barcode?: string;
  weight?: number;
  weightUnit?: string;
  packingUnit?: string;
  moq?: number; // Minimum Order Quantity
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  customerId: string;
  customerName: string;
  totalAmount: number;
  taxAmount: number;
  netAmount: number;
  status: 'Draft' | 'Pending' | 'Paid' | 'Cancelled';
  dueDate?: string;
  items: InvoiceItem[];
  companyId: string;
  divisionId: string;
  createdBy: string;
  createdDate: string;
}

export interface InvoiceItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  rate: number;
  amount: number;
  taxRate?: number;
  taxAmount?: number;
  discount?: number;
  netAmount: number;
}

export interface AutocompleteOption {
  value: string;
  label: string;
  group?: string;
  description?: string;
  [key: string]: any;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface SortParams {
  field: string;
  order: 'asc' | 'desc';
}

export interface FilterParams {
  [key: string]: any;
}

export interface ApiResponse<T> {
  data: T;
  total?: number;
  page?: number;
  limit?: number;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

// Purchase-related types
export interface Purchase {
  id: string;
  purchaseNumber: string;
  purchaseDate: string;
  supplierId: string;
  supplierName?: string;
  supplierCode?: string;
  divisionId?: string;
  billNumber?: string;
  billDate?: string;
  dueDate?: string;
  
  // Linking fields
  materialReceiptId?: string; // Link to Material Receipt (optional)
  materialReceiptNumber?: string;
  purchaseOrderId?: string; // Link to Purchase Order (optional)
  purchaseOrderNumber?: string;
  
  lineItems: PurchaseLineItem[];
  narration?: string;
  
  // Amounts
  subtotal: number;
  totalDiscount: number;
  totalTaxable: number;
  totalCGST: number;
  totalSGST: number;
  totalIGST: number;
  totalGST: number;
  totalTDS: number;
  roundOff?: number;
  grandTotal: number;
  
  status: 'Draft' | 'Pending' | 'Approved' | 'Paid' | 'Cancelled';
  paymentStatus?: 'Unpaid' | 'Partial' | 'Paid';
  paidAmount?: number;
  balanceAmount?: number;
  
  companyId: string;
  createdBy: string;
  createdDate: string;
  modifiedBy?: string;
  modifiedDate?: string;
}

export interface PurchaseLineItem {
  id: string;
  productId: string;
  productCode?: string;
  productName: string;
  description?: string;
  hsnCode?: string;
  
  // Quantity & Unit
  quantity: number;
  unit: string;
  
  // Pricing
  rate: number;
  amount: number; // quantity * rate
  
  // Discount
  discountType?: 'percentage' | 'amount';
  discountValue?: number;
  discountAmount?: number;
  
  // Taxable amount
  taxableAmount: number; // amount - discountAmount
  
  // GST
  gstRate?: number;
  cgstRate?: number;
  sgstRate?: number;
  igstRate?: number;
  cgstAmount?: number;
  sgstAmount?: number;
  igstAmount?: number;
  gstAmount?: number; // Total GST
  
  // TDS
  tdsRate?: number;
  tdsAmount?: number;
  tdsSection?: string;
  
  // Total
  totalAmount: number; // taxableAmount + gstAmount
  netAmount: number; // totalAmount - tdsAmount
  
  // Additional fields
  batchNumber?: string;
  expiryDate?: string;
  manufacturingDate?: string;
  godownLocation?: string;
  remarks?: string;
}

// Voucher-related types
export interface BillReference {
  id: string;
  voucherNumber: string;
  voucherDate: string;
  billNumber?: string;
  billDate?: string;
  billAmount: number;
  pendingAmount: number;
  adjustmentAmount: number;
  adjustmentType?: 'full' | 'partial' | 'advance' | 'onaccount';
}

export interface VoucherLine {
  id: string;
  accountId: string;
  accountCode?: string;
  accountName: string;
  description?: string;
  debitAmount: number;
  creditAmount: number;
  baseAmount?: number;
  
  // GST Master Linkage
  gstMasterId?: string; // Link to GST master
  gstMasterCode?: string;
  gstMasterName?: string;
  gstRate?: number;
  cgstRate?: number;
  sgstRate?: number;
  igstRate?: number;
  cgstAmount?: number;
  sgstAmount?: number;
  igstAmount?: number;
  gstAmount?: number;
  
  // TDS Master Linkage
  tdsMasterId?: string; // Link to TDS master
  tdsMasterSection?: string;
  tdsMasterName?: string;
  tdsRate?: number;
  tdsAmount?: number;
  tdsThreshold?: number;
  
  // Cost centers & Projects
  projectCode?: string;
  costCenter?: string;
  costCentreId?: string;
  
  // Bill references
  billReferences?: BillReference[];
  hasBillReference?: boolean;
  
  // Net amount after GST and TDS
  netAmount?: number;
  expenseType?: string;
}

export interface Voucher {
  id: string;
  voucherNumber: string;
  voucherDate: string;
  voucherType: 'receipt' | 'payment' | 'contra' | 'journal' | 'expense' | 'tds-gst' | 'sales' | 'purchase';
  divisionId?: string;
  division?: string;
  referenceNumber?: string;
  referenceDate?: string;
  lines: VoucherLine[];
  narration?: string;
  description?: string;
  numberingSeries?: string;
  contraAccount?: string;
  totalDebit: number;
  totalCredit: number;
  status: 'draft' | 'posted' | 'cancelled';
  approvalStatus?: 'pending' | 'approved' | 'rejected';
  attachments?: string[];
  isInterCompany?: boolean;
  targetCompany?: string;
  targetDivision?: string;
  linkedVoucherNumber?: string;
  paymentMode?: 'cash' | 'cheque' | 'neft' | 'rtgs' | 'upi' | 'online';
  companyId: string;
  createdBy: string;
  createdDate: string;
  modifiedBy?: string;
  modifiedDate?: string;
}