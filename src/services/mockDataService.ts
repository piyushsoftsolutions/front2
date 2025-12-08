/**
 * Mock Data Service
 * Simulates backend API calls with dummy data
 * Use this to run the ERP without Supabase
 */

import type { User, Company, Division, Customer, Product } from '../app/types';

// Helper to simulate API delay
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================================================
// MOCK DATA STORAGE
// ============================================================================

// Users with passwords
export const mockUsers: (User & { password?: string })[] = [
  {
    id: 'user-1',
    username: 'admin',
    email: 'admin@shreemangal.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'Administrator',
    isActive: true,
    companies: ['COMP-001', 'COMP-002', 'COMP-003'],
    divisions: ['DIV-001', 'DIV-002', 'DIV-003', 'DIV-004', 'DIV-005', 'DIV-006'],
    phone: '+91 98765 43210',
    permissions: [],
    passwordLastChanged: '2024-01-15',
    securityQuestion: 'What is your favorite color?',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-2',
    username: 'accountant',
    email: 'accounts@shreemangal.com',
    password: 'accounts123',
    name: 'Rajesh Kumar',
    role: 'Accountant',
    isActive: true,
    companies: ['COMP-001'],
    divisions: ['DIV-001', 'DIV-002'],
    phone: '+91 98765 43211',
    permissions: [],
    passwordLastChanged: '2024-02-01',
    securityQuestion: 'What is your pet name?',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-3',
    username: 'sales',
    email: 'sales@shreemangal.com',
    password: 'sales123',
    name: 'Priya Sharma',
    role: 'Sales Manager',
    isActive: true,
    companies: ['COMP-001', 'COMP-002'],
    divisions: ['DIV-001', 'DIV-003'],
    phone: '+91 98765 43212',
    permissions: [],
    passwordLastChanged: '2024-01-20',
    securityQuestion: 'What is your birth city?',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-4',
    username: 'inventory',
    email: 'inventory@shreemangal.com',
    password: 'inventory123',
    name: 'Amit Patel',
    role: 'Inventory Manager',
    isActive: true,
    companies: ['COMP-001'],
    divisions: ['DIV-002', 'DIV-004'],
    phone: '+91 98765 43213',
    permissions: [],
    passwordLastChanged: '2024-02-10',
    securityQuestion: 'What is your school name?',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const mockCompanies: Company[] = [
  {
    id: 'COMP-001',
    code: 'SMIC',
    name: 'Shree Mangal Industries Corporation',
    displayName: 'Shree Mangal Industries',
    type: 'Manufacturing',
    address: 'Plot No. 45, Industrial Area Phase-II',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380015',
    phone: '+91 79 2656 7890',
    email: 'info@shreemangal.com',
    gstNumber: '24AABCS1234C1Z5',
    panNumber: 'AABCS1234C',
    incorporationDate: '2010-04-15',
    financialYear: '2024-25',
    baseCurrency: 'INR',
    isActive: true,
    employeeCount: 450,
    lastAccessed: '2024-01-25',
    description: 'Leading manufacturer of industrial machinery and equipment',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'COMP-002',
    code: 'STTL',
    name: 'Shree Tirupati Trading Limited',
    displayName: 'Shree Tirupati Trading',
    type: 'Trading',
    address: 'Shop No. 12-15, Commercial Complex',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 22 2234 5678',
    email: 'accounts@shreetirupati.com',
    gstNumber: '27AABCT5678D1Z3',
    panNumber: 'AABCT5678D',
    incorporationDate: '2015-08-20',
    financialYear: '2024-25',
    baseCurrency: 'INR',
    isActive: true,
    employeeCount: 75,
    lastAccessed: '2024-01-20',
    description: 'Import-Export and domestic trading of industrial materials',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'COMP-003',
    code: 'BSPL',
    name: 'Bharat Services Private Limited',
    displayName: 'Bharat Services',
    type: 'Service',
    address: '234, Service Road, Tech Park',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
    phone: '+91 80 4567 8901',
    email: 'contact@bharatservices.com',
    gstNumber: '29AABCB7890E1Z1',
    panNumber: 'AABCB7890E',
    incorporationDate: '2018-03-10',
    financialYear: '2024-25',
    baseCurrency: 'INR',
    isActive: true,
    employeeCount: 120,
    lastAccessed: '2024-01-22',
    description: 'Professional business consulting and IT services',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const mockDivisions: Division[] = [
  {
    id: 'DIV-001',
    code: 'HO',
    name: 'Head Office',
    displayName: 'Head Office - Corporate',
    type: 'Head Office',
    address: 'Plot No. 45, Industrial Area Phase-II',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380015',
    phone: '+91 79 2656 7890',
    email: 'ho@shreemangal.com',
    headOfDivision: 'Rajesh Kumar',
    companyId: 'COMP-001',
    isActive: true,
    employeeCount: 50,
    established: '2010-04-15',
    description: 'Corporate headquarters and administrative center',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'DIV-002',
    code: 'FACT-AHM',
    name: 'Factory - Ahmedabad',
    displayName: 'Manufacturing Plant - Ahmedabad',
    type: 'Factory',
    address: 'Survey No. 120, GIDC Industrial Estate',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '382445',
    phone: '+91 79 2890 1234',
    email: 'factory.ahm@shreemangal.com',
    headOfDivision: 'Amit Patel',
    companyId: 'COMP-001',
    isActive: true,
    employeeCount: 280,
    established: '2012-06-01',
    description: 'Main manufacturing facility',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'DIV-003',
    code: 'BR-MUM',
    name: 'Branch - Mumbai',
    displayName: 'Mumbai Branch Office',
    type: 'Branch Office',
    address: 'Office No. 501, Business Tower, Andheri',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400058',
    phone: '+91 22 2678 3456',
    email: 'mumbai@shreemangal.com',
    headOfDivision: 'Priya Sharma',
    companyId: 'COMP-001',
    isActive: true,
    employeeCount: 35,
    established: '2015-03-15',
    description: 'Western region sales and service office',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'DIV-004',
    code: 'WH-VAP',
    name: 'Warehouse - Vapi',
    displayName: 'Distribution Center - Vapi',
    type: 'Warehouse',
    address: 'Godown No. 15, GIDC Vapi',
    city: 'Vapi',
    state: 'Gujarat',
    pincode: '396195',
    phone: '+91 260 2456 789',
    email: 'warehouse.vapi@shreemangal.com',
    headOfDivision: 'Suresh Yadav',
    companyId: 'COMP-001',
    isActive: true,
    employeeCount: 45,
    established: '2016-09-01',
    description: 'Central distribution and logistics hub',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'DIV-005',
    code: 'HO-MUM',
    name: 'Head Office - Mumbai',
    displayName: 'Tirupati HO Mumbai',
    type: 'Head Office',
    address: 'Shop No. 12-15, Commercial Complex',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 22 2234 5678',
    email: 'ho@shreetirupati.com',
    headOfDivision: 'Vikram Mehta',
    companyId: 'COMP-002',
    isActive: true,
    employeeCount: 40,
    established: '2015-08-20',
    description: 'Trading company headquarters',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'DIV-006',
    code: 'HO-BLR',
    name: 'Head Office - Bangalore',
    displayName: 'Bharat Services HO',
    type: 'Head Office',
    address: '234, Service Road, Tech Park',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
    phone: '+91 80 4567 8901',
    email: 'ho@bharatservices.com',
    headOfDivision: 'Kavita Reddy',
    companyId: 'COMP-003',
    isActive: true,
    employeeCount: 120,
    established: '2018-03-10',
    description: 'Service company headquarters',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const mockCustomers: Customer[] = [
  {
    id: 'CUST-001',
    code: 'TATA-001',
    name: 'Tata Steel Limited',
    displayName: 'Tata Steel',
    contactPerson: 'Mr. Ratan Mehta',
    category: 'Corporate',
    address: 'Tata Centre, 43rd Floor',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 22 6665 8282',
    email: 'procurement@tatasteel.com',
    gstNumber: '27AABCT1234C1Z5',
    panNumber: 'AABCT1234C',
    creditLimit: 50000000,
    creditDays: 45,
    openingBalance: 2500000,
    balanceType: 'Dr',
    isActive: true,
    companyId: 'COMP-001',
    divisionId: 'DIV-001',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'CUST-002',
    code: 'REL-001',
    name: 'Reliance Industries Limited',
    displayName: 'Reliance Industries',
    contactPerson: 'Ms. Nita Patel',
    category: 'Corporate',
    address: 'Maker Chambers IV, Nariman Point',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400021',
    phone: '+91 22 3555 5000',
    email: 'vendor@ril.com',
    gstNumber: '27AABCR5678D1Z3',
    panNumber: 'AABCR5678D',
    creditLimit: 75000000,
    creditDays: 60,
    openingBalance: 3200000,
    balanceType: 'Dr',
    isActive: true,
    companyId: 'COMP-001',
    divisionId: 'DIV-001',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'CUST-003',
    code: 'LAR-001',
    name: 'Larsen & Toubro Limited',
    displayName: 'L&T Limited',
    contactPerson: 'Mr. Subramanian Iyer',
    category: 'Corporate',
    address: 'L&T House, Ballard Estate',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 22 6752 5656',
    email: 'purchase@larsentoubro.com',
    gstNumber: '27AABCL9012E1Z1',
    panNumber: 'AABCL9012E',
    creditLimit: 60000000,
    creditDays: 45,
    openingBalance: 1800000,
    balanceType: 'Dr',
    isActive: true,
    companyId: 'COMP-001',
    divisionId: 'DIV-001',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'CUST-004',
    code: 'ADA-001',
    name: 'Adani Enterprises Limited',
    displayName: 'Adani Enterprises',
    contactPerson: 'Mr. Gautam Shah',
    category: 'Corporate',
    address: 'Adani House, Near Mithakhali',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380009',
    phone: '+91 79 2656 5555',
    email: 'sourcing@adani.com',
    gstNumber: '24AABCA3456F1Z9',
    panNumber: 'AABCA3456F',
    creditLimit: 55000000,
    creditDays: 30,
    openingBalance: 2100000,
    balanceType: 'Dr',
    isActive: true,
    companyId: 'COMP-001',
    divisionId: 'DIV-002',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'CUST-005',
    code: 'TOR-001',
    name: 'Torrent Pharmaceuticals Limited',
    displayName: 'Torrent Pharma',
    contactPerson: 'Dr. Rajesh Desai',
    category: 'Pharmaceutical',
    address: 'Torrent House, Ashram Road',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380009',
    phone: '+91 79 2658 4924',
    email: 'purchase@torrentpharma.com',
    gstNumber: '24AABCT6789G1Z7',
    panNumber: 'AABCT6789G',
    creditLimit: 25000000,
    creditDays: 45,
    openingBalance: 950000,
    balanceType: 'Dr',
    isActive: true,
    companyId: 'COMP-001',
    divisionId: 'DIV-002',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const mockProducts: Product[] = [
  {
    id: 'PROD-001',
    code: 'MOT-5HP',
    name: 'Industrial Motor 5HP',
    displayName: '5HP Industrial Motor',
    productType: 'FG',
    category: 'Motors',
    unit: 'Nos',
    hsnCode: '8501',
    gstRate: 18,
    purchaseRate: 15000,
    saleRate: 18000,
    mrp: 20000,
    openingStock: 50,
    reorderLevel: 10,
    isActive: true,
    description: 'Heavy duty 5HP industrial motor',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'PROD-002',
    code: 'BEAR-6205',
    name: 'Bearing SKF 6205',
    displayName: 'SKF Ball Bearing 6205',
    productType: 'RM',
    category: 'Bearings',
    unit: 'Nos',
    hsnCode: '8482',
    gstRate: 18,
    purchaseRate: 250,
    saleRate: 350,
    mrp: 400,
    openingStock: 200,
    reorderLevel: 50,
    isActive: true,
    description: 'High precision ball bearing',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'PROD-003',
    code: 'PIPE-2IN',
    name: 'Steel Pipe 2 inch',
    displayName: 'Steel Pipe - 2 inch diameter',
    productType: 'RM',
    category: 'Pipes',
    unit: 'Meters',
    hsnCode: '7306',
    gstRate: 18,
    purchaseRate: 150,
    saleRate: 200,
    mrp: 250,
    openingStock: 500,
    reorderLevel: 100,
    isActive: true,
    description: 'Heavy duty steel pipe 2 inch diameter',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// ============================================================================
// MOCK API FUNCTIONS
// ============================================================================

// Authentication
export const mockLogin = async (email: string, password: string) => {
  await delay();
  
  const user = mockUsers.find(u => u.email === email);
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  if (user.password !== password) {
    throw new Error('Invalid credentials');
  }
  
  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;
  
  return {
    user: userWithoutPassword,
    access_token: `mock_token_${user.id}_${Date.now()}`,
  };
};

// Companies
export const mockGetCompanies = async () => {
  await delay();
  return [...mockCompanies];
};

export const mockGetCompanyById = async (id: string) => {
  await delay();
  const company = mockCompanies.find(c => c.id === id);
  if (!company) {
    throw new Error('Company not found');
  }
  return company;
};

export const mockCreateCompany = async (data: Partial<Company>) => {
  await delay();
  const newCompany: Company = {
    id: `COMP-${String(mockCompanies.length + 1).padStart(3, '0')}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...data,
  } as Company;
  mockCompanies.push(newCompany);
  return newCompany;
};

export const mockUpdateCompany = async (id: string, data: Partial<Company>) => {
  await delay();
  const index = mockCompanies.findIndex(c => c.id === id);
  if (index === -1) {
    throw new Error('Company not found');
  }
  mockCompanies[index] = {
    ...mockCompanies[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return mockCompanies[index];
};

export const mockDeleteCompany = async (id: string) => {
  await delay();
  const index = mockCompanies.findIndex(c => c.id === id);
  if (index === -1) {
    throw new Error('Company not found');
  }
  mockCompanies.splice(index, 1);
};

// Divisions
export const mockGetDivisions = async (companyId?: string) => {
  await delay();
  if (companyId) {
    return mockDivisions.filter(d => d.companyId === companyId);
  }
  return [...mockDivisions];
};

export const mockGetDivisionById = async (id: string) => {
  await delay();
  const division = mockDivisions.find(d => d.id === id);
  if (!division) {
    throw new Error('Division not found');
  }
  return division;
};

export const mockCreateDivision = async (data: Partial<Division>) => {
  await delay();
  const newDivision: Division = {
    id: `DIV-${String(mockDivisions.length + 1).padStart(3, '0')}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...data,
  } as Division;
  mockDivisions.push(newDivision);
  return newDivision;
};

export const mockUpdateDivision = async (id: string, data: Partial<Division>) => {
  await delay();
  const index = mockDivisions.findIndex(d => d.id === id);
  if (index === -1) {
    throw new Error('Division not found');
  }
  mockDivisions[index] = {
    ...mockDivisions[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return mockDivisions[index];
};

export const mockDeleteDivision = async (id: string) => {
  await delay();
  const index = mockDivisions.findIndex(d => d.id === id);
  if (index === -1) {
    throw new Error('Division not found');
  }
  mockDivisions.splice(index, 1);
};

// Customers
export const mockGetCustomers = async () => {
  await delay();
  return [...mockCustomers];
};

export const mockGetCustomerById = async (id: string) => {
  await delay();
  const customer = mockCustomers.find(c => c.id === id);
  if (!customer) {
    throw new Error('Customer not found');
  }
  return customer;
};

export const mockCreateCustomer = async (data: Partial<Customer>) => {
  await delay();
  const newCustomer: Customer = {
    id: `CUST-${String(mockCustomers.length + 1).padStart(3, '0')}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...data,
  } as Customer;
  mockCustomers.push(newCustomer);
  return newCustomer;
};

export const mockUpdateCustomer = async (id: string, data: Partial<Customer>) => {
  await delay();
  const index = mockCustomers.findIndex(c => c.id === id);
  if (index === -1) {
    throw new Error('Customer not found');
  }
  mockCustomers[index] = {
    ...mockCustomers[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return mockCustomers[index];
};

export const mockDeleteCustomer = async (id: string) => {
  await delay();
  const index = mockCustomers.findIndex(c => c.id === id);
  if (index === -1) {
    throw new Error('Customer not found');
  }
  mockCustomers.splice(index, 1);
};

// Products
export const mockGetProducts = async () => {
  await delay();
  return [...mockProducts];
};

export const mockGetProductById = async (id: string) => {
  await delay();
  const product = mockProducts.find(p => p.id === id);
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const mockCreateProduct = async (data: Partial<Product>) => {
  await delay();
  const newProduct: Product = {
    id: `PROD-${String(mockProducts.length + 1).padStart(3, '0')}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...data,
  } as Product;
  mockProducts.push(newProduct);
  return newProduct;
};

export const mockUpdateProduct = async (id: string, data: Partial<Product>) => {
  await delay();
  const index = mockProducts.findIndex(p => p.id === id);
  if (index === -1) {
    throw new Error('Product not found');
  }
  mockProducts[index] = {
    ...mockProducts[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return mockProducts[index];
};

export const mockDeleteProduct = async (id: string) => {
  await delay();
  const index = mockProducts.findIndex(p => p.id === id);
  if (index === -1) {
    throw new Error('Product not found');
  }
  mockProducts.splice(index, 1);
};
