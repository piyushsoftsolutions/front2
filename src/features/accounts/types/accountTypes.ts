/**
 * Accounts feature types
 * Account-related interfaces and types
 */

export interface Account {
  id: string;
  code: string;
  name: string;
  displayName?: string;
  group: string;
  groupId?: string;
  groupName?: string;
  balance: number;
  openingBalance: number;
  balanceType?: 'Dr' | 'Cr';
  currentBalance: number;
  lastTransaction?: string;
  transactionCount: number;
  isActive: boolean;
  description?: string;
  
  // Bank Account specific fields
  accountNumber?: string;
  ifscCode?: string;
  branch?: string;
  bankName?: string;
  accountType?: 'Savings' | 'Current' | 'OD' | 'CC';
  
  // Loan/Liability specific fields
  loanAmount?: number;
  interestRate?: number;
  emiAmount?: number;
  loanTenure?: number; // in months
  loanStartDate?: string;
  loanEndDate?: string;
  principalOutstanding?: number;
  
  // Fixed Asset specific fields
  purchaseDate?: string;
  purchaseValue?: number;
  depreciationMethod?: 'SLM' | 'WDV' | 'Units of Production';
  depreciationRate?: number;
  usefulLife?: number; // in years
  scrapValue?: number;
  accumulatedDepreciation?: number;
  netBookValue?: number;
  
  // Investment specific fields (Mutual Funds, Stocks, Bonds, etc.)
  investmentType?: 'Mutual Fund' | 'Stock' | 'Bond' | 'Debenture' | 'Gold' | 'Property' | 'Other';
  investmentDate?: string;
  investmentAmount?: number;
  currentValue?: number;
  maturityDate?: string;
  maturityAmount?: number;
  returnRate?: number; // Expected or actual return %
  
  // Mutual Fund specific fields
  fundName?: string;
  fundType?: 'Equity' | 'Debt' | 'Hybrid' | 'Index' | 'ELSS';
  folioNumber?: string;
  units?: number;
  nav?: number; // Net Asset Value
  sipAmount?: number;
  sipDate?: number; // Day of month (1-31)
  sipFrequency?: 'Monthly' | 'Quarterly' | 'Weekly';
  
  // LIC/Insurance specific fields
  policyNumber?: string;
  policyType?: 'Endowment' | 'Term' | 'ULIP' | 'Money Back' | 'Pension';
  policyName?: string;
  premiumAmount?: number;
  premiumFrequency?: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly';
  sumAssured?: number;
  nominee?: string;
  
  // Stock/Equity specific fields
  stockSymbol?: string;
  quantity?: number;
  purchasePrice?: number;
  currentPrice?: number;
  
  // Fixed Deposit/Recurring Deposit specific fields
  depositNumber?: string;
  depositType?: 'Fixed Deposit' | 'Recurring Deposit';
  interestRatePercent?: number;
  tenure?: number; // in months
  
  // PPF/NSC/Government Schemes
  schemeType?: 'PPF' | 'NSC' | 'KVP' | 'Sukanya Samriddhi' | 'NPS' | 'Other';
  accountRefNumber?: string;
  
  // Customer/Supplier Ledger specific fields
  creditLimit?: number;
  creditDays?: number;
  
  // Additional metadata
  companyId?: string;
  divisionId?: string;
  additionalInfo?: Record<string, any>;
  createdAt?: string;
  updatedAt?: string;
}

export interface AccountFormData {
  code: string;
  name: string;
  displayName?: string;
  group: string;
  openingBalance: number;
  balanceType?: 'Dr' | 'Cr';
  description?: string;
  isActive: boolean;
  
  // Bank Account fields
  accountNumber?: string;
  ifscCode?: string;
  branch?: string;
  bankName?: string;
  accountType?: 'Savings' | 'Current' | 'OD' | 'CC';
  
  // Loan fields
  loanAmount?: number;
  interestRate?: number;
  emiAmount?: number;
  loanTenure?: number;
  loanStartDate?: string;
  
  // Fixed Asset fields
  purchaseDate?: string;
  purchaseValue?: number;
  depreciationMethod?: 'SLM' | 'WDV' | 'Units of Production';
  depreciationRate?: number;
  usefulLife?: number;
  scrapValue?: number;
  
  // Investment fields
  investmentType?: 'Mutual Fund' | 'Stock' | 'Bond' | 'Debenture' | 'Gold' | 'Property' | 'Other';
  investmentDate?: string;
  investmentAmount?: number;
  currentValue?: number;
  maturityDate?: string;
  maturityAmount?: number;
  returnRate?: number; // Expected or actual return %
  
  // Mutual Fund fields
  fundName?: string;
  fundType?: 'Equity' | 'Debt' | 'Hybrid' | 'Index' | 'ELSS';
  folioNumber?: string;
  units?: number;
  nav?: number; // Net Asset Value
  sipAmount?: number;
  sipDate?: number; // Day of month (1-31)
  sipFrequency?: 'Monthly' | 'Quarterly' | 'Weekly';
  
  // LIC/Insurance fields
  policyNumber?: string;
  policyType?: 'Endowment' | 'Term' | 'ULIP' | 'Money Back' | 'Pension';
  policyName?: string;
  premiumAmount?: number;
  premiumFrequency?: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly';
  sumAssured?: number;
  nominee?: string;
  
  // Stock/Equity fields
  stockSymbol?: string;
  quantity?: number;
  purchasePrice?: number;
  currentPrice?: number;
  
  // Fixed Deposit/Recurring Deposit fields
  depositNumber?: string;
  depositType?: 'Fixed Deposit' | 'Recurring Deposit';
  interestRatePercent?: number;
  tenure?: number; // in months
  
  // PPF/NSC/Government Schemes
  schemeType?: 'PPF' | 'NSC' | 'KVP' | 'Sukanya Samriddhi' | 'NPS' | 'Other';
  accountRefNumber?: string;
  
  // Customer/Supplier Ledger fields
  creditLimit?: number;
  creditDays?: number;
}

export interface AccountGroup {
  id: string;
  code: string;
  name: string;
  displayName?: string;
  category: 'Asset' | 'Liability' | 'Income' | 'Expense';
  type?: 'Asset' | 'Liability' | 'Income' | 'Expense';
  parentGroup?: string | null;
  isActive: boolean;
  description?: string;
  
  // Grouping hints
  isBankAccount?: boolean;
  isFixedAsset?: boolean;
  isLoan?: boolean;
  isCustomerLedger?: boolean;
  isSupplierLedger?: boolean;
}