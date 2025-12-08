/**
 * Mock Sales Orders Data for Testing Sales Order to Invoice Utility
 * 
 * This file provides comprehensive mock data for testing the Sales Order to Invoice conversion
 * functionality without requiring backend API calls.
 */

import type { SalesOrder } from '../types/salesOrderTypes';

// Helper function to generate date strings
const getDateString = (daysFromToday: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return date.toISOString().split('T')[0];
};

export const mockSalesOrders: SalesOrder[] = [
  {
    id: 'so-001',
    orderNumber: 'SO-2024-001',
    orderDate: getDateString(-10),
    deliveryDate: getDateString(5),
    customerId: 'cust-001',
    customerName: 'Acme Corporation',
    customerGstin: '27AABCU9603R1ZM',
    items: [
      {
        id: 'item-001',
        description: 'Premium Laptop - HP EliteBook 840 G9',
        productId: 'prod-001',
        productName: 'HP EliteBook 840 G9',
        productCode: 'LAP-HP-001',
        hsnCode: '8471',
        quantity: 10,
        unit: 'Nos',
        rate: 75000,
        amount: 750000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 135000,
        discountPercent: 5,
        discountAmount: 37500,
        moq: 1,
        packing: 'Box',
        weight: 1.38,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Electronics',
        billedQty: 6, // 6 already billed, 4 pending
      },
      {
        id: 'item-002',
        description: 'Wireless Mouse - Logitech MX Master 3',
        productId: 'prod-002',
        productName: 'Logitech MX Master 3',
        productCode: 'MOU-LOG-001',
        hsnCode: '8471',
        quantity: 20,
        unit: 'Nos',
        rate: 8500,
        amount: 170000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 30600,
        discountPercent: 10,
        discountAmount: 17000,
        moq: 1,
        packing: 'Box',
        weight: 0.142,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Accessories',
        billedQty: 0, // All pending
      },
      {
        id: 'item-003',
        description: 'USB-C Hub - Dell DA310',
        productId: 'prod-003',
        productName: 'Dell DA310 USB-C Hub',
        productCode: 'HUB-DEL-001',
        hsnCode: '8544',
        quantity: 15,
        unit: 'Nos',
        rate: 6500,
        amount: 97500,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 17550,
        discountPercent: 0,
        discountAmount: 0,
        moq: 1,
        packing: 'Box',
        weight: 0.195,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Accessories',
        billedQty: 10, // 10 billed, 5 pending
      },
    ],
    subtotal: 1017500,
    totalDiscount: 54500,
    totalTax: 183150,
    total: 1146150,
    grandTotal: 1146150,
    status: 'confirmed',
    paymentTerms: 'Net 30',
    reference: 'PO-ACM-2024-087',
    notes: 'Deliver to corporate office. Contact Mr. Sharma before delivery.',
    termsConditions: 'Standard terms and conditions apply.',
    shippingAddress: 'Acme Corporation, 123 Business Park, Mumbai - 400001',
    billingAddress: 'Acme Corporation, 123 Business Park, Mumbai - 400001',
    salespersonId: 'sales-001',
    salespersonName: 'Rahul Sharma',
    commission: 2.5,
    createdAt: getDateString(-10),
    updatedAt: getDateString(-9),
  },
  
  {
    id: 'so-002',
    orderNumber: 'SO-2024-002',
    orderDate: getDateString(-8),
    deliveryDate: getDateString(7),
    customerId: 'cust-002',
    customerName: 'TechVista Solutions Pvt Ltd',
    customerGstin: '29AABCT1234E1Z5',
    items: [
      {
        id: 'item-004',
        description: 'Dell Monitor 27" 4K UHD',
        productId: 'prod-004',
        productName: 'Dell UltraSharp 27 4K Monitor',
        productCode: 'MON-DEL-001',
        hsnCode: '8528',
        quantity: 25,
        unit: 'Nos',
        rate: 45000,
        amount: 1125000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 202500,
        discountPercent: 8,
        discountAmount: 90000,
        moq: 1,
        packing: 'Carton',
        weight: 6.2,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Monitors',
        billedQty: 15, // 15 billed, 10 pending
      },
      {
        id: 'item-005',
        description: 'Mechanical Keyboard - Logitech G Pro',
        productId: 'prod-005',
        productName: 'Logitech G Pro Mechanical Keyboard',
        productCode: 'KEY-LOG-001',
        hsnCode: '8471',
        quantity: 30,
        unit: 'Nos',
        rate: 12500,
        amount: 375000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 67500,
        discountPercent: 5,
        discountAmount: 18750,
        moq: 1,
        packing: 'Box',
        weight: 0.98,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Accessories',
        billedQty: 0, // All pending
      },
    ],
    subtotal: 1500000,
    totalDiscount: 108750,
    totalTax: 270000,
    total: 1661250,
    grandTotal: 1661250,
    status: 'confirmed',
    paymentTerms: 'Net 45',
    reference: 'PO-TV-2024-156',
    notes: 'Bulk order - ensure quality check before dispatch.',
    termsConditions: 'Warranty: 3 years on monitors, 1 year on keyboards.',
    shippingAddress: 'TechVista Solutions, Tech Park Phase 2, Bangalore - 560066',
    billingAddress: 'TechVista Solutions, Corporate Office, Bangalore - 560001',
    salespersonId: 'sales-002',
    salespersonName: 'Priya Patel',
    commission: 3.0,
    brokerId: 'broker-001',
    brokerName: 'Global Tech Brokers',
    brokerage: 1.5,
    createdAt: getDateString(-8),
    updatedAt: getDateString(-7),
  },
  
  {
    id: 'so-003',
    orderNumber: 'SO-2024-003',
    orderDate: getDateString(-5),
    deliveryDate: getDateString(10),
    customerId: 'cust-003',
    customerName: 'SmartOffice Enterprises',
    customerGstin: '27AABCS5678P1ZQ',
    items: [
      {
        id: 'item-006',
        description: 'Office Chair - Ergonomic Executive',
        productId: 'prod-006',
        productName: 'Ergonomic Executive Office Chair',
        productCode: 'CHR-ERG-001',
        hsnCode: '9401',
        quantity: 50,
        unit: 'Nos',
        rate: 18500,
        amount: 925000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 166500,
        discountPercent: 12,
        discountAmount: 111000,
        moq: 5,
        packing: 'Individual',
        weight: 22.5,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Furniture',
        billedQty: 0, // All pending
      },
      {
        id: 'item-007',
        description: 'Standing Desk - Height Adjustable',
        productId: 'prod-007',
        productName: 'Height Adjustable Standing Desk',
        productCode: 'DSK-ADJ-001',
        hsnCode: '9403',
        quantity: 20,
        unit: 'Nos',
        rate: 35000,
        amount: 700000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 126000,
        discountPercent: 10,
        discountAmount: 70000,
        moq: 2,
        packing: 'Individual',
        weight: 45.0,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Furniture',
        billedQty: 0, // All pending
      },
      {
        id: 'item-008',
        description: 'LED Desk Lamp - Smart Control',
        productId: 'prod-008',
        productName: 'Smart LED Desk Lamp',
        productCode: 'LMP-LED-001',
        hsnCode: '9405',
        quantity: 30,
        unit: 'Nos',
        rate: 4500,
        amount: 135000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 24300,
        discountPercent: 5,
        discountAmount: 6750,
        moq: 1,
        packing: 'Box',
        weight: 1.2,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Accessories',
        billedQty: 0, // All pending
      },
    ],
    subtotal: 1760000,
    totalDiscount: 187750,
    totalTax: 316800,
    total: 1889050,
    grandTotal: 1889050,
    status: 'confirmed',
    paymentTerms: 'Net 60',
    reference: 'PO-SMO-2024-221',
    notes: 'Office renovation project. Coordinate delivery with project manager.',
    termsConditions: 'Installation and assembly included in price.',
    shippingAddress: 'SmartOffice Enterprises, Office Complex, Pune - 411001',
    billingAddress: 'SmartOffice Enterprises, Head Office, Pune - 411014',
    salespersonId: 'sales-003',
    salespersonName: 'Amit Kumar',
    commission: 2.0,
    createdAt: getDateString(-5),
    updatedAt: getDateString(-5),
  },
  
  {
    id: 'so-004',
    orderNumber: 'SO-2024-004',
    orderDate: getDateString(-3),
    deliveryDate: getDateString(12),
    customerId: 'cust-001',
    customerName: 'Acme Corporation',
    customerGstin: '27AABCU9603R1ZM',
    items: [
      {
        id: 'item-009',
        description: 'Webcam - Logitech Brio 4K',
        productId: 'prod-009',
        productName: 'Logitech Brio 4K Webcam',
        productCode: 'CAM-LOG-001',
        hsnCode: '8525',
        quantity: 15,
        unit: 'Nos',
        rate: 22000,
        amount: 330000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 59400,
        discountPercent: 7,
        discountAmount: 23100,
        moq: 1,
        packing: 'Box',
        weight: 0.355,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Accessories',
        billedQty: 5, // 5 billed, 10 pending
      },
      {
        id: 'item-010',
        description: 'Headset - Jabra Evolve2 65',
        productId: 'prod-010',
        productName: 'Jabra Evolve2 65 Wireless Headset',
        productCode: 'HEAD-JAB-001',
        hsnCode: '8518',
        quantity: 25,
        unit: 'Nos',
        rate: 18500,
        amount: 462500,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 83250,
        discountPercent: 10,
        discountAmount: 46250,
        moq: 1,
        packing: 'Box',
        weight: 0.176,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Accessories',
        billedQty: 0, // All pending
      },
    ],
    subtotal: 792500,
    totalDiscount: 69350,
    totalTax: 142650,
    total: 865800,
    grandTotal: 865800,
    status: 'pending',
    paymentTerms: 'Net 30',
    reference: 'PO-ACM-2024-099',
    notes: 'For video conferencing setup. Urgent delivery required.',
    termsConditions: 'Standard terms and conditions apply.',
    shippingAddress: 'Acme Corporation, 123 Business Park, Mumbai - 400001',
    billingAddress: 'Acme Corporation, 123 Business Park, Mumbai - 400001',
    salespersonId: 'sales-001',
    salespersonName: 'Rahul Sharma',
    commission: 2.5,
    createdAt: getDateString(-3),
    updatedAt: getDateString(-3),
  },
  
  {
    id: 'so-005',
    orderNumber: 'SO-2024-005',
    orderDate: getDateString(-2),
    deliveryDate: getDateString(15),
    customerId: 'cust-004',
    customerName: 'Digital Innovations Ltd',
    customerGstin: '29AABCD4567F1Z8',
    items: [
      {
        id: 'item-011',
        description: 'External SSD - Samsung T7 2TB',
        productId: 'prod-011',
        productName: 'Samsung T7 Portable SSD 2TB',
        productCode: 'SSD-SAM-001',
        hsnCode: '8471',
        quantity: 40,
        unit: 'Nos',
        rate: 16500,
        amount: 660000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 118800,
        discountPercent: 8,
        discountAmount: 52800,
        moq: 1,
        packing: 'Box',
        weight: 0.058,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Storage',
        billedQty: 20, // 20 billed, 20 pending
      },
      {
        id: 'item-012',
        description: 'Docking Station - HP Thunderbolt',
        productId: 'prod-012',
        productName: 'HP Thunderbolt Dock G2',
        productCode: 'DOC-HP-001',
        hsnCode: '8471',
        quantity: 12,
        unit: 'Nos',
        rate: 28000,
        amount: 336000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 60480,
        discountPercent: 5,
        discountAmount: 16800,
        moq: 1,
        packing: 'Box',
        weight: 0.75,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Accessories',
        billedQty: 0, // All pending
      },
      {
        id: 'item-013',
        description: 'UPS - APC Back-UPS Pro 1500VA',
        productId: 'prod-013',
        productName: 'APC Back-UPS Pro BR1500G',
        productCode: 'UPS-APC-001',
        hsnCode: '8504',
        quantity: 8,
        unit: 'Nos',
        rate: 15500,
        amount: 124000,
        taxType: 'GST',
        taxRate: 18,
        gstRate: 18,
        taxAmount: 22320,
        discountPercent: 0,
        discountAmount: 0,
        moq: 1,
        packing: 'Carton',
        weight: 15.5,
        weightUnit: 'Kg',
        postingAccount: 'Sales - Power',
        billedQty: 8, // All billed, 0 pending
      },
    ],
    subtotal: 1120000,
    totalDiscount: 69600,
    totalTax: 201600,
    total: 1252000,
    grandTotal: 1252000,
    status: 'confirmed',
    paymentTerms: 'Net 30',
    reference: 'PO-DIG-2024-345',
    notes: 'Corporate IT infrastructure upgrade.',
    termsConditions: 'Manufacturer warranty applicable.',
    shippingAddress: 'Digital Innovations, IT Park, Hyderabad - 500081',
    billingAddress: 'Digital Innovations, Registered Office, Hyderabad - 500034',
    salespersonId: 'sales-002',
    salespersonName: 'Priya Patel',
    commission: 3.0,
    createdAt: getDateString(-2),
    updatedAt: getDateString(-1),
  },
];

// Mock numbering series data
export const mockNumberingSeries = [
  {
    id: 'series-001',
    book: 'INV-A',
    description: 'Invoice Series A - Mumbai Branch',
    prefix: 'INV-MUM-',
    type: 'Invoice',
    lastNumber: 1234,
    startNumber: 1000,
    endNumber: 9999,
    division: 'Mumbai',
    active: true,
  },
  {
    id: 'series-002',
    book: 'INV-B',
    description: 'Invoice Series B - Export',
    prefix: 'EINV-',
    type: 'Invoice',
    lastNumber: 567,
    startNumber: 500,
    endNumber: 9999,
    division: 'Export',
    active: true,
  },
  {
    id: 'series-003',
    book: 'INV-C',
    description: 'Invoice Series C - Bangalore Branch',
    prefix: 'INV-BLR-',
    type: 'Invoice',
    lastNumber: 890,
    startNumber: 800,
    endNumber: 9999,
    division: 'Bangalore',
    active: true,
  },
];

/**
 * Summary of Mock Data:
 * 
 * Sales Order SO-2024-001 (Acme Corporation):
 * - Item 1: 10 ordered, 6 billed, 4 pending - HP EliteBook Laptops
 * - Item 2: 20 ordered, 0 billed, 20 pending - Logitech Mouse
 * - Item 3: 15 ordered, 10 billed, 5 pending - Dell USB-C Hub
 * 
 * Sales Order SO-2024-002 (TechVista Solutions):
 * - Item 1: 25 ordered, 15 billed, 10 pending - Dell Monitors
 * - Item 2: 30 ordered, 0 billed, 30 pending - Logitech Keyboards
 * 
 * Sales Order SO-2024-003 (SmartOffice Enterprises):
 * - Item 1: 50 ordered, 0 billed, 50 pending - Office Chairs
 * - Item 2: 20 ordered, 0 billed, 20 pending - Standing Desks
 * - Item 3: 30 ordered, 0 billed, 30 pending - LED Desk Lamps
 * 
 * Sales Order SO-2024-004 (Acme Corporation - repeat customer):
 * - Item 1: 15 ordered, 5 billed, 10 pending - Logitech Webcams
 * - Item 2: 25 ordered, 0 billed, 25 pending - Jabra Headsets
 * 
 * Sales Order SO-2024-005 (Digital Innovations):
 * - Item 1: 40 ordered, 20 billed, 20 pending - Samsung SSDs
 * - Item 2: 12 ordered, 0 billed, 12 pending - HP Docking Stations
 * - Item 3: 8 ordered, 8 billed, 0 pending - APC UPS (fully billed)
 * 
 * Total Pending Items Across All Orders: 11 line items with pending quantities
 * Multiple customers to test "Group by Customer" functionality
 * Various GST rates, discounts, and product types
 * Realistic Indian business data with GSTIN numbers
 */

// Helper function to calculate pending quantity for a line item
export const calculatePendingQty = (orderedQty: number, billedQty: number) => {
  return orderedQty - billedQty;
};

// Helper function to get only sales orders with pending items
export const getSalesOrdersWithPendingItems = () => {
  return mockSalesOrders.filter(order => 
    order.items.some(item => calculatePendingQty(item.quantity, item.billedQty || 0) > 0)
  );
};

// Helper function to get count of pending items across all orders
export const getTotalPendingItemsCount = () => {
  let count = 0;
  mockSalesOrders.forEach(order => {
    order.items.forEach(item => {
      if (calculatePendingQty(item.quantity, item.billedQty || 0) > 0) {
        count++;
      }
    });
  });
  return count;
};

// Test scenarios
export const testScenarios = {
  singleOrder: {
    name: 'Single Order - Partial Billing',
    orderIds: ['so-001'],
    expectedPendingItems: 3,
    description: 'Test converting a single order with mixed pending quantities',
  },
  multipleOrdersSameCustomer: {
    name: 'Multiple Orders - Same Customer',
    orderIds: ['so-001', 'so-004'],
    expectedPendingItems: 5,
    description: 'Test grouping by customer when selecting multiple orders from Acme Corporation',
  },
  multipleOrdersDifferentCustomers: {
    name: 'Multiple Orders - Different Customers',
    orderIds: ['so-001', 'so-002', 'so-003'],
    expectedPendingItems: 11,
    description: 'Test with or without grouping by customer',
  },
  fullyPendingOrder: {
    name: 'Fully Pending Order',
    orderIds: ['so-003'],
    expectedPendingItems: 3,
    description: 'Test order with all items completely pending',
  },
  partiallyBilledOrder: {
    name: 'Partially Billed Order',
    orderIds: ['so-005'],
    expectedPendingItems: 2,
    description: 'Test order with one item fully billed and others pending',
  },
};
