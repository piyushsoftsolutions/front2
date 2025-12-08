import type { User, Company, Division, Customer, Product } from '../app/types';

// Single source of truth for demonstration data
// All RTK Query endpoints will fetch from here initially

export const mockUsers: User[] = [
  {
    id: "USR-001",
    username: "admin",
    email: "admin@company.com",
    name: "Rajesh Kumar",
    role: "System Administrator",
    lastLogin: "2024-01-25 09:30:00",
    isActive: true,
    companies: ["COMP-001", "COMP-002", "COMP-003"],
    divisions: ["HO", "BO1", "BO2", "WH"],
    passwordLastChanged: new Date().toISOString().split('T')[0],
    securityQuestion: "What is your mother's maiden name?",
    phone: "+91 98765 43210"
  },
  {
    id: "USR-002",
    username: "manager",
    email: "manager@company.com",
    name: "Priya Sharma",
    role: "Branch Manager",
    lastLogin: "2024-01-24 14:15:00",
    isActive: true,
    companies: ["COMP-001"],
    divisions: ["BO1", "BO2"],
    passwordLastChanged: new Date().toISOString().split('T')[0],
    securityQuestion: "What was your first pet's name?",
    phone: "+91 87654 32109"
  },
  {
    id: "USR-003",
    username: "accountant",
    email: "accountant@company.com",
    name: "Amit Patel",
    role: "Chief Accountant",
    lastLogin: "2024-01-25 08:45:00",
    isActive: true,
    companies: ["COMP-001"],
    divisions: ["HO", "BO1"],
    passwordLastChanged: new Date().toISOString().split('T')[0],
    securityQuestion: "What city were you born in?",
    phone: "+91 76543 21098"
  },
  {
    id: "USR-004",
    username: "clerk",
    email: "clerk@company.com",
    name: "Sunita Joshi",
    role: "Data Entry Clerk",
    lastLogin: "2024-01-24 16:30:00",
    isActive: true,
    companies: ["COMP-001"],
    divisions: ["HO"],
    passwordLastChanged: new Date().toISOString().split('T')[0],
    securityQuestion: "What is your favorite book?",
    phone: "+91 65432 10987"
  }
];

export const mockPasswords: Record<string, string> = {
  "admin": "Admin@123",
  "manager": "Manager@123",
  "accountant": "Account@123",
  "clerk": "Clerk@123"
};

export const mockCompanies: Company[] = [
  {
    id: "COMP-001",
    code: "SMIC",
    name: "Shree Mangal Industries Corporation",
    displayName: "Shree Mangal Industries",
    type: "Manufacturing",
    address: "Plot No. 45, Industrial Area Phase-II",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "380015",
    phone: "+91 79 2656 7890",
    email: "info@shreemangal.com",
    gstNumber: "24AABCS1234C1Z5",
    panNumber: "AABCS1234C",
    incorporationDate: "2010-04-15",
    financialYear: "2024-25",
    baseCurrency: "INR",
    industryType: "manufacturing",
    isActive: true,
    employeeCount: 450,
    lastAccessed: "2024-01-25",
    description: "Leading manufacturer of industrial machinery and equipment"
  },
  {
    id: "COMP-002",
    code: "STTL",
    name: "Shree Tirupati Trading Limited",
    displayName: "Shree Tirupati Trading",
    type: "Trading",
    address: "Shop No. 12-15, Commercial Complex",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    phone: "+91 22 2234 5678",
    email: "accounts@shreetirupati.com",
    gstNumber: "27AABCT5678D1Z3",
    panNumber: "AABCT5678D",
    incorporationDate: "2015-08-20",
    financialYear: "2024-25",
    baseCurrency: "INR",
    industryType: "trading",
    isActive: true,
    employeeCount: 75,
    lastAccessed: "2024-01-20",
    description: "Wholesale trading of electronic goods and components"
  },
  {
    id: "COMP-003",
    code: "KGSL",
    name: "Krishna Garments & Sarees Limited",
    displayName: "Krishna Garments",
    type: "Retail",
    address: "123 Fashion Street, Market Area",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    phone: "+91 141 234 5678",
    email: "sales@krishnagarments.com",
    gstNumber: "08AABCK9012E1Z1",
    panNumber: "AABCK9012E",
    incorporationDate: "2018-12-10",
    financialYear: "2024-25",
    baseCurrency: "INR",
    industryType: "garment",
    isActive: true,
    employeeCount: 120,
    lastAccessed: "2024-01-18",
    description: "Traditional and modern garments retailer"
  }
];

export const mockDivisions: Division[] = [
  {
    id: "DIV-001",
    code: "HO",
    name: "Head Office",
    displayName: "Head Office - Ahmedabad",
    type: "Head Office",
    address: "Plot No. 45, Industrial Area Phase-II",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "380015",
    phone: "+91 79 2656 7890",
    email: "ho@shreemangal.com",
    headOfDivision: "Rajesh Kumar",
    companyId: "COMP-001",
    isActive: true,
    establishedDate: "2010-04-15",
    employeeCount: 150,
    description: "Main administrative and management office"
  },
  {
    id: "DIV-002",
    code: "BO1",
    name: "Branch Office 1",
    displayName: "Branch Office - Mumbai",
    type: "Branch Office",
    address: "Unit 205, Business Plaza, Andheri East",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400069",
    phone: "+91 22 4567 8901",
    email: "mumbai@shreemangal.com",
    headOfDivision: "Priya Sharma",
    companyId: "COMP-001",
    isActive: true,
    establishedDate: "2015-08-20",
    employeeCount: 50,
    description: "Sales and customer service office"
  },
  {
    id: "DIV-003",
    code: "BO2",
    name: "Branch Office 2",
    displayName: "Branch Office - Delhi",
    type: "Branch Office",
    address: "B-102, Sector 18, Noida",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
    phone: "+91 120 234 5678",
    email: "delhi@shreemangal.com",
    headOfDivision: "Amit Patel",
    companyId: "COMP-001",
    isActive: true,
    establishedDate: "2018-06-10",
    employeeCount: 35,
    description: "Northern region sales office"
  },
  {
    id: "DIV-004",
    code: "WH",
    name: "Warehouse",
    displayName: "Main Warehouse - Ahmedabad",
    type: "Warehouse",
    address: "Survey No. 234, GIDC Area",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "382445",
    phone: "+91 79 2234 5678",
    email: "warehouse@shreemangal.com",
    headOfDivision: "Vikram Singh",
    companyId: "COMP-001",
    isActive: true,
    establishedDate: "2012-03-15",
    employeeCount: 80,
    description: "Central storage and distribution facility"
  }
];

export const mockCustomers: Customer[] = [
  {
    id: "CUST-001",
    code: "C001",
    name: "Patel Industries",
    displayName: "Patel Industries Pvt Ltd",
    email: "accounts@patelindustries.com",
    phone: "+91 98765 11111",
    address: "15, Industrial Estate",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "380001",
    gstNumber: "24AAACP1234A1Z5",
    panNumber: "AAACP1234A",
    creditLimit: 500000,
    creditDays: 30,
    isActive: true,
    createdDate: "2023-01-15",
    lastTransactionDate: "2024-01-20",
    outstandingBalance: 125000,
    category: "Regular"
  },
  {
    id: "CUST-002",
    code: "C002",
    name: "Shah Traders",
    displayName: "Shah Traders",
    email: "info@shahtraders.com",
    phone: "+91 98765 22222",
    address: "Shop 45, Market Road",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    gstNumber: "27AAACP5678B1Z5",
    panNumber: "AAACP5678B",
    creditLimit: 300000,
    creditDays: 15,
    isActive: true,
    createdDate: "2023-03-20",
    lastTransactionDate: "2024-01-18",
    outstandingBalance: 85000,
    category: "Regular"
  }
];

export const mockProducts: Product[] = [
  {
    id: "PROD-001",
    code: "P001",
    name: "Industrial Motor 5HP",
    displayName: "5HP Industrial Motor",
    productType: "FG",
    category: "Motors",
    unit: "Nos",
    hsnCode: "8501",
    gstRate: 18,
    purchaseRate: 15000,
    saleRate: 18000,
    mrp: 20000,
    openingStock: 50,
    reorderLevel: 10,
    isActive: true,
    description: "Heavy duty 5HP industrial motor"
  },
  {
    id: "PROD-002",
    code: "P002",
    name: "Bearing SKF 6205",
    displayName: "SKF Ball Bearing 6205",
    productType: "RM",
    category: "Bearings",
    unit: "Nos",
    hsnCode: "8482",
    gstRate: 18,
    purchaseRate: 250,
    saleRate: 350,
    mrp: 400,
    openingStock: 200,
    reorderLevel: 50,
    isActive: true,
    description: "High precision ball bearing"
  },
  {
    id: "PROD-003",
    code: "P003",
    name: "Steel Pipe 2 inch",
    displayName: "Steel Pipe - 2 inch diameter",
    productType: "RM",
    category: "Pipes",
    unit: "Meters",
    hsnCode: "7306",
    gstRate: 18,
    purchaseRate: 150,
    saleRate: 200,
    mrp: 250,
    openingStock: 500,
    reorderLevel: 100,
    isActive: true,
    description: "Heavy duty steel pipe 2 inch diameter"
  },
  {
    id: "PROD-004",
    code: "P004",
    name: "Cement Bag 50kg",
    displayName: "Cement - 50kg Bag",
    productType: "Other",
    category: "Construction",
    unit: "Bags",
    hsnCode: "2523",
    gstRate: 28,
    purchaseRate: 300,
    saleRate: 380,
    mrp: 420,
    openingStack: 1000,
    reorderLevel: 200,
    isActive: true,
    description: "Premium quality cement 50kg bag"
  }
];

// Suppliers Mock Data
export const mockSuppliers = [
  {
    id: "SUP-001",
    code: "S001",
    name: "ABC Suppliers Ltd",
    displayName: "ABC Suppliers Limited",
    email: "accounts@abcsuppliers.com",
    phone: "+91 98765 33333",
    address: "45, Industrial Zone",
    city: "Ahmedabad",
    state: "Gujarat",
    pincode: "380015",
    gstNumber: "24AAACS1234B1Z5",
    panNumber: "AAACS1234B",
    creditLimit: 800000,
    creditDays: 30,
    isActive: true,
    createdDate: "2023-02-10",
    lastTransactionDate: "2024-01-22",
    outstandingBalance: 245000,
    category: "Regular"
  },
  {
    id: "SUP-002",
    code: "S002",
    name: "XYZ Materials Inc",
    displayName: "XYZ Materials Incorporated",
    email: "info@xyzmaterials.com",
    phone: "+91 98765 44444",
    address: "Plot 12, GIDC Area",
    city: "Vadodara",
    state: "Gujarat",
    pincode: "390001",
    gstNumber: "24AAAXZ5678C1Z5",
    panNumber: "AAAXZ5678C",
    creditLimit: 500000,
    creditDays: 45,
    isActive: true,
    createdDate: "2023-05-15",
    lastTransactionDate: "2024-01-19",
    outstandingBalance: 180000,
    category: "Premium"
  }
];

// Invoices Mock Data
export const mockInvoices = [
  {
    id: "INV-001",
    invoiceNumber: "INV-2024-001",
    customerId: "CUST-001",
    customerName: "Patel Industries",
    date: "2024-01-20",
    dueDate: "2024-02-19",
    status: "Paid",
    subtotal: 100000,
    taxAmount: 18000,
    discountAmount: 2000,
    totalAmount: 116000,
    paidAmount: 116000,
    balanceAmount: 0,
    items: [
      { productId: "PROD-001", productName: "Industrial Motor 5HP", quantity: 5, rate: 18000, amount: 90000 },
      { productId: "PROD-002", productName: "Bearing SKF 6205", quantity: 20, rate: 350, amount: 7000 }
    ],
    notes: "Bulk order - regular customer"
  },
  {
    id: "INV-002",
    invoiceNumber: "INV-2024-002",
    customerId: "CUST-002",
    customerName: "Shah Traders",
    date: "2024-01-22",
    dueDate: "2024-02-06",
    status: "Pending",
    subtotal: 50000,
    taxAmount: 9000,
    discountAmount: 1000,
    totalAmount: 58000,
    paidAmount: 20000,
    balanceAmount: 38000,
    items: [
      { productId: "PROD-003", productName: "Steel Pipe 2 inch", quantity: 200, rate: 200, amount: 40000 },
      { productId: "PROD-002", productName: "Bearing SKF 6205", quantity: 20, rate: 350, amount: 7000 }
    ],
    notes: "Part payment received"
  }
];

// Purchases Mock Data
export const mockPurchases = [
  {
    id: "PUR-001",
    purchaseNumber: "PUR-2024-001",
    supplierId: "SUP-001",
    supplierName: "ABC Suppliers Ltd",
    date: "2024-01-18",
    dueDate: "2024-02-17",
    status: "Pending",
    subtotal: 180000,
    taxAmount: 32400,
    discountAmount: 5000,
    totalAmount: 207400,
    paidAmount: 100000,
    balanceAmount: 107400,
    items: [
      { productId: "PROD-001", productName: "Industrial Motor 5HP", quantity: 10, rate: 15000, amount: 150000 },
      { productId: "PROD-002", productName: "Bearing SKF 6205", quantity: 100, rate: 250, amount: 25000 }
    ],
    notes: "Stock replenishment"
  }
];

// Vouchers Mock Data
export const mockVouchers = [
  {
    id: "VOU-001",
    voucherNumber: "REC-2024-001",
    voucherType: "Receipt",
    date: "2024-01-21",
    partyName: "Patel Industries",
    amount: 116000,
    paymentMode: "NEFT",
    referenceNumber: "NEFT987654321",
    status: "Completed",
    narration: "Payment received for Invoice INV-2024-001"
  },
  {
    id: "VOU-002",
    voucherNumber: "PAY-2024-001",
    voucherType: "Payment",
    date: "2024-01-19",
    partyName: "ABC Suppliers Ltd",
    amount: 100000,
    paymentMode: "Cheque",
    referenceNumber: "CHQ123456",
    status: "Completed",
    narration: "Part payment for Purchase PUR-2024-001"
  }
];

// Expenses Mock Data
export const mockExpenses = [
  {
    id: "EXP-001",
    expenseNumber: "EXP-2024-001",
    date: "2024-01-18",
    category: "Office Rent",
    amount: 50000,
    paymentMode: "Bank Transfer",
    status: "Paid",
    description: "Monthly office rent - January 2024"
  },
  {
    id: "EXP-002",
    expenseNumber: "EXP-2024-002",
    date: "2024-01-20",
    category: "Electricity",
    amount: 15000,
    paymentMode: "Online",
    status: "Paid",
    description: "Electricity bill for December 2023"
  }
];

// Sales Orders Mock Data
export const mockSalesOrders = [
  {
    id: "SO-001",
    orderNumber: "SO-2024-001",
    customerId: "CUST-001",
    customerName: "Patel Industries",
    date: "2024-01-15",
    deliveryDate: "2024-01-25",
    status: "Delivered",
    totalAmount: 116000,
    items: [
      { productId: "PROD-001", productName: "Industrial Motor 5HP", quantity: 5, rate: 18000, amount: 90000 }
    ]
  },
  {
    id: "SO-002",
    orderNumber: "SO-2024-002",
    customerId: "CUST-002",
    customerName: "Shah Traders",
    date: "2024-01-20",
    deliveryDate: "2024-02-05",
    status: "Pending",
    totalAmount: 58000,
    items: [
      { productId: "PROD-003", productName: "Steel Pipe 2 inch", quantity: 200, rate: 200, amount: 40000 }
    ]
  }
];

// Purchase Orders Mock Data
export const mockPurchaseOrders = [
  {
    id: "PO-001",
    orderNumber: "PO-2024-001",
    supplierId: "SUP-001",
    supplierName: "ABC Suppliers Ltd",
    date: "2024-01-10",
    deliveryDate: "2024-01-20",
    status: "Received",
    totalAmount: 207400,
    items: [
      { productId: "PROD-001", productName: "Industrial Motor 5HP", quantity: 10, rate: 15000, amount: 150000 }
    ]
  }
];

// Projects Mock Data
export const mockProjects = [
  {
    id: "PROJ-001",
    projectCode: "PRJ-2024-001",
    projectName: "Factory Expansion Phase 1",
    clientName: "Internal Project",
    startDate: "2024-01-01",
    endDate: "2024-06-30",
    status: "Active",
    budget: 5000000,
    spent: 1250000,
    progress: 25
  }
];

// Accounts Mock Data
export const mockAccounts = [
  {
    id: "ACC-001",
    accountCode: "1000",
    accountName: "Cash in Hand",
    accountGroup: "Cash",
    accountType: "Asset",
    openingBalance: 50000,
    currentBalance: 75000,
    isActive: true
  },
  {
    id: "ACC-002",
    accountCode: "2000",
    accountName: "HDFC Bank Current Account",
    accountGroup: "Bank Accounts",
    accountType: "Asset",
    openingBalance: 500000,
    currentBalance: 650000,
    isActive: true
  },
  {
    id: "ACC-003",
    accountCode: "3000",
    accountName: "Sales Account",
    accountGroup: "Sales",
    accountType: "Income",
    openingBalance: 0,
    currentBalance: 2500000,
    isActive: true
  }
];

// Production Mock Data
export const mockProductions = [
  {
    id: "PROD-001",
    productionNo: "PROD/2024/001",
    productionDate: "2024-01-15",
    batchNo: "BATCH-2024-001",
    supervisorName: "Ramesh Kumar",
    shiftName: "Day",
    finishedProducts: [
      {
        id: "FP-001",
        productId: "PROD-001",
        productCode: "MOT-5HP",
        productName: "Industrial Motor 5HP",
        quantity: 10,
        unit: "PCS",
        rate: 15000,
        amount: 150000
      }
    ],
    rawMaterialsConsumed: [
      {
        id: "RM-001",
        productId: "RAW-001",
        productCode: "COPPER",
        productName: "Copper Wire",
        quantity: 50,
        unit: "KG",
        rate: 800,
        amount: 40000
      },
      {
        id: "RM-002",
        productId: "RAW-002",
        productCode: "STEEL",
        productName: "Steel Sheet",
        quantity: 30,
        unit: "KG",
        rate: 500,
        amount: 15000
      }
    ],
    additionalItems: [
      {
        id: "ADD-001",
        productId: "UTIL-001",
        productCode: "ELEC",
        productName: "Electricity",
        quantity: 100,
        unit: "UNIT",
        rate: 80,
        amount: 8000
      }
    ],
    totalFinishedValue: 150000,
    totalRawMaterialValue: 55000,
    totalAdditionalValue: 8000,
    productionCost: 63000,
    remarks: "Regular production batch",
    status: "completed",
    createdBy: "USR-001",
    createdAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "PROD-002",
    productionNo: "PROD/2024/002",
    productionDate: "2024-01-16",
    batchNo: "BATCH-2024-002",
    supervisorName: "Suresh Patel",
    shiftName: "Night",
    finishedProducts: [
      {
        id: "FP-002",
        productId: "PROD-002",
        productCode: "PUMP-3HP",
        productName: "Water Pump 3HP",
        quantity: 15,
        unit: "PCS",
        rate: 8000,
        amount: 120000
      }
    ],
    rawMaterialsConsumed: [
      {
        id: "RM-003",
        productId: "RAW-003",
        productCode: "ALUM",
        productName: "Aluminum Casing",
        quantity: 15,
        unit: "PCS",
        rate: 1200,
        amount: 18000
      },
      {
        id: "RM-004",
        productId: "RAW-004",
        productCode: "RUBBER",
        productName: "Rubber Seal",
        quantity: 30,
        unit: "PCS",
        rate: 150,
        amount: 4500
      }
    ],
    additionalItems: [],
    totalFinishedValue: 120000,
    totalRawMaterialValue: 22500,
    totalAdditionalValue: 0,
    productionCost: 22500,
    remarks: "Night shift production",
    status: "completed",
    createdBy: "USR-002",
    createdAt: "2024-01-16T22:15:00Z"
  },
  {
    id: "PROD-003",
    productionNo: "PROD/2024/003",
    productionDate: "2024-01-17",
    batchNo: "BATCH-2024-003",
    supervisorName: "Ramesh Kumar",
    shiftName: "Day",
    finishedProducts: [
      {
        id: "FP-003",
        productId: "PROD-003",
        productCode: "GEN-10KW",
        productName: "Generator 10KW",
        quantity: 5,
        unit: "PCS",
        rate: 45000,
        amount: 225000
      }
    ],
    rawMaterialsConsumed: [
      {
        id: "RM-005",
        productId: "RAW-005",
        productCode: "ENGINE",
        productName: "Diesel Engine",
        quantity: 5,
        unit: "PCS",
        rate: 25000,
        amount: 125000
      }
    ],
    additionalItems: [],
    totalFinishedValue: 225000,
    totalRawMaterialValue: 125000,
    totalAdditionalValue: 0,
    productionCost: 125000,
    remarks: "Large generator production",
    status: "draft",
    createdBy: "USR-001",
    createdAt: "2024-01-17T09:00:00Z"
  }
];

// Dashboard Statistics Mock Data
export const mockDashboardStats = {
  totalSales: 2500000,
  totalPurchases: 1800000,
  totalExpenses: 350000,
  netProfit: 350000,
  outstandingReceivables: 210000,
  outstandingPayables: 287400,
  cashInHand: 75000,
  bankBalance: 650000,
  recentInvoices: 15,
  pendingOrders: 8,
  lowStockItems: 5
};