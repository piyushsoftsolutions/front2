import { EntityFieldsConfig, FieldMetadata, DataSource } from '../types/customReportTypes';

// Complete field definitions for all entities in the ERP system
export const entityFieldsConfig: EntityFieldsConfig[] = [
  {
    dataSource: 'invoices',
    label: 'Sales Invoices',
    fields: [
      { name: 'id', label: 'Invoice ID', type: 'string', dataSource: 'invoices', path: 'id', sortable: true, filterable: true },
      { name: 'invoiceNumber', label: 'Invoice Number', type: 'string', dataSource: 'invoices', path: 'invoiceNumber', sortable: true, filterable: true },
      { name: 'date', label: 'Invoice Date', type: 'date', dataSource: 'invoices', path: 'date', sortable: true, filterable: true },
      { name: 'dueDate', label: 'Due Date', type: 'date', dataSource: 'invoices', path: 'dueDate', sortable: true, filterable: true },
      { name: 'customer', label: 'Customer', type: 'reference', dataSource: 'invoices', path: 'customer.name', referenceEntity: 'customers', sortable: true, filterable: true },
      { name: 'customerId', label: 'Customer ID', type: 'string', dataSource: 'invoices', path: 'customerId', filterable: true },
      { name: 'totalAmount', label: 'Total Amount', type: 'number', dataSource: 'invoices', path: 'totalAmount', aggregatable: true, sortable: true, filterable: true },
      { name: 'taxAmount', label: 'Tax Amount', type: 'number', dataSource: 'invoices', path: 'taxAmount', aggregatable: true, sortable: true },
      { name: 'discountAmount', label: 'Discount', type: 'number', dataSource: 'invoices', path: 'discountAmount', aggregatable: true },
      { name: 'netAmount', label: 'Net Amount', type: 'number', dataSource: 'invoices', path: 'netAmount', aggregatable: true, sortable: true, filterable: true },
      { name: 'status', label: 'Status', type: 'enum', dataSource: 'invoices', path: 'status', enumValues: ['draft', 'pending', 'paid', 'cancelled'], sortable: true, filterable: true },
      { name: 'paymentStatus', label: 'Payment Status', type: 'enum', dataSource: 'invoices', path: 'paymentStatus', enumValues: ['unpaid', 'partial', 'paid', 'overdue'], filterable: true },
      { name: 'division', label: 'Division', type: 'string', dataSource: 'invoices', path: 'division', filterable: true },
      { name: 'remarks', label: 'Remarks', type: 'string', dataSource: 'invoices', path: 'remarks', filterable: true },
    ],
    relationships: [
      { name: 'customer', entity: 'customers', type: 'many-to-one' },
      { name: 'items', entity: 'products', type: 'one-to-many' },
    ],
  },
  {
    dataSource: 'purchases',
    label: 'Purchase Bills',
    fields: [
      { name: 'id', label: 'Purchase ID', type: 'string', dataSource: 'purchases', path: 'id', sortable: true, filterable: true },
      { name: 'billNumber', label: 'Bill Number', type: 'string', dataSource: 'purchases', path: 'billNumber', sortable: true, filterable: true },
      { name: 'date', label: 'Bill Date', type: 'date', dataSource: 'purchases', path: 'date', sortable: true, filterable: true },
      { name: 'supplier', label: 'Supplier', type: 'reference', dataSource: 'purchases', path: 'supplier.name', referenceEntity: 'suppliers', sortable: true, filterable: true },
      { name: 'supplierId', label: 'Supplier ID', type: 'string', dataSource: 'purchases', path: 'supplierId', filterable: true },
      { name: 'totalAmount', label: 'Total Amount', type: 'number', dataSource: 'purchases', path: 'totalAmount', aggregatable: true, sortable: true, filterable: true },
      { name: 'taxAmount', label: 'Tax Amount', type: 'number', dataSource: 'purchases', path: 'taxAmount', aggregatable: true },
      { name: 'netAmount', label: 'Net Amount', type: 'number', dataSource: 'purchases', path: 'netAmount', aggregatable: true, sortable: true, filterable: true },
      { name: 'status', label: 'Status', type: 'enum', dataSource: 'purchases', path: 'status', enumValues: ['draft', 'pending', 'approved', 'cancelled'], filterable: true },
      { name: 'paymentStatus', label: 'Payment Status', type: 'enum', dataSource: 'purchases', path: 'paymentStatus', enumValues: ['unpaid', 'partial', 'paid'], filterable: true },
    ],
  },
  {
    dataSource: 'customers',
    label: 'Customers',
    fields: [
      { name: 'id', label: 'Customer ID', type: 'string', dataSource: 'customers', path: 'id', sortable: true, filterable: true },
      { name: 'name', label: 'Customer Name', type: 'string', dataSource: 'customers', path: 'name', sortable: true, filterable: true },
      { name: 'code', label: 'Customer Code', type: 'string', dataSource: 'customers', path: 'code', sortable: true, filterable: true },
      { name: 'email', label: 'Email', type: 'string', dataSource: 'customers', path: 'email', filterable: true },
      { name: 'phone', label: 'Phone', type: 'string', dataSource: 'customers', path: 'phone', filterable: true },
      { name: 'gstNumber', label: 'GST Number', type: 'string', dataSource: 'customers', path: 'gstNumber', filterable: true },
      { name: 'city', label: 'City', type: 'string', dataSource: 'customers', path: 'city', sortable: true, filterable: true },
      { name: 'state', label: 'State', type: 'string', dataSource: 'customers', path: 'state', filterable: true },
      { name: 'creditLimit', label: 'Credit Limit', type: 'number', dataSource: 'customers', path: 'creditLimit', aggregatable: true },
      { name: 'creditDays', label: 'Credit Days', type: 'number', dataSource: 'customers', path: 'creditDays' },
      { name: 'openingBalance', label: 'Opening Balance', type: 'number', dataSource: 'customers', path: 'openingBalance', aggregatable: true },
      { name: 'isActive', label: 'Active', type: 'boolean', dataSource: 'customers', path: 'isActive', filterable: true },
    ],
  },
  {
    dataSource: 'suppliers',
    label: 'Suppliers',
    fields: [
      { name: 'id', label: 'Supplier ID', type: 'string', dataSource: 'suppliers', path: 'id', sortable: true, filterable: true },
      { name: 'name', label: 'Supplier Name', type: 'string', dataSource: 'suppliers', path: 'name', sortable: true, filterable: true },
      { name: 'code', label: 'Supplier Code', type: 'string', dataSource: 'suppliers', path: 'code', sortable: true, filterable: true },
      { name: 'email', label: 'Email', type: 'string', dataSource: 'suppliers', path: 'email', filterable: true },
      { name: 'phone', label: 'Phone', type: 'string', dataSource: 'suppliers', path: 'phone', filterable: true },
      { name: 'gstNumber', label: 'GST Number', type: 'string', dataSource: 'suppliers', path: 'gstNumber', filterable: true },
      { name: 'city', label: 'City', type: 'string', dataSource: 'suppliers', path: 'city', sortable: true, filterable: true },
      { name: 'state', label: 'State', type: 'string', dataSource: 'suppliers', path: 'state', filterable: true },
      { name: 'creditDays', label: 'Credit Days', type: 'number', dataSource: 'suppliers', path: 'creditDays' },
      { name: 'openingBalance', label: 'Opening Balance', type: 'number', dataSource: 'suppliers', path: 'openingBalance', aggregatable: true },
      { name: 'isActive', label: 'Active', type: 'boolean', dataSource: 'suppliers', path: 'isActive', filterable: true },
    ],
  },
  {
    dataSource: 'products',
    label: 'Products',
    fields: [
      { name: 'id', label: 'Product ID', type: 'string', dataSource: 'products', path: 'id', sortable: true, filterable: true },
      { name: 'name', label: 'Product Name', type: 'string', dataSource: 'products', path: 'name', sortable: true, filterable: true },
      { name: 'code', label: 'Product Code', type: 'string', dataSource: 'products', path: 'code', sortable: true, filterable: true },
      { name: 'category', label: 'Category', type: 'string', dataSource: 'products', path: 'category', filterable: true },
      { name: 'unit', label: 'Unit', type: 'string', dataSource: 'products', path: 'unit', filterable: true },
      { name: 'hsnCode', label: 'HSN Code', type: 'string', dataSource: 'products', path: 'hsnCode', filterable: true },
      { name: 'salesPrice', label: 'Sales Price', type: 'number', dataSource: 'products', path: 'salesPrice', aggregatable: true, sortable: true },
      { name: 'purchasePrice', label: 'Purchase Price', type: 'number', dataSource: 'products', path: 'purchasePrice', aggregatable: true, sortable: true },
      { name: 'stockQuantity', label: 'Stock Quantity', type: 'number', dataSource: 'products', path: 'stockQuantity', aggregatable: true, sortable: true },
      { name: 'reorderLevel', label: 'Reorder Level', type: 'number', dataSource: 'products', path: 'reorderLevel' },
      { name: 'gstRate', label: 'GST Rate', type: 'number', dataSource: 'products', path: 'gstRate' },
      { name: 'isActive', label: 'Active', type: 'boolean', dataSource: 'products', path: 'isActive', filterable: true },
    ],
  },
  {
    dataSource: 'vouchers',
    label: 'Vouchers',
    fields: [
      { name: 'id', label: 'Voucher ID', type: 'string', dataSource: 'vouchers', path: 'id', sortable: true, filterable: true },
      { name: 'voucherNumber', label: 'Voucher Number', type: 'string', dataSource: 'vouchers', path: 'voucherNumber', sortable: true, filterable: true },
      { name: 'voucherType', label: 'Voucher Type', type: 'enum', dataSource: 'vouchers', path: 'voucherType', enumValues: ['payment', 'receipt', 'journal', 'contra'], filterable: true },
      { name: 'date', label: 'Date', type: 'date', dataSource: 'vouchers', path: 'date', sortable: true, filterable: true },
      { name: 'amount', label: 'Amount', type: 'number', dataSource: 'vouchers', path: 'amount', aggregatable: true, sortable: true, filterable: true },
      { name: 'narration', label: 'Narration', type: 'string', dataSource: 'vouchers', path: 'narration', filterable: true },
      { name: 'status', label: 'Status', type: 'enum', dataSource: 'vouchers', path: 'status', enumValues: ['draft', 'posted', 'cancelled'], filterable: true },
    ],
  },
  {
    dataSource: 'sales-orders',
    label: 'Sales Orders',
    fields: [
      { name: 'id', label: 'Order ID', type: 'string', dataSource: 'sales-orders', path: 'id', sortable: true, filterable: true },
      { name: 'orderNumber', label: 'Order Number', type: 'string', dataSource: 'sales-orders', path: 'orderNumber', sortable: true, filterable: true },
      { name: 'date', label: 'Order Date', type: 'date', dataSource: 'sales-orders', path: 'date', sortable: true, filterable: true },
      { name: 'customer', label: 'Customer', type: 'reference', dataSource: 'sales-orders', path: 'customer.name', referenceEntity: 'customers', filterable: true },
      { name: 'totalAmount', label: 'Total Amount', type: 'number', dataSource: 'sales-orders', path: 'totalAmount', aggregatable: true, sortable: true },
      { name: 'status', label: 'Status', type: 'enum', dataSource: 'sales-orders', path: 'status', enumValues: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'], filterable: true },
    ],
  },
  {
    dataSource: 'purchase-orders',
    label: 'Purchase Orders',
    fields: [
      { name: 'id', label: 'PO ID', type: 'string', dataSource: 'purchase-orders', path: 'id', sortable: true, filterable: true },
      { name: 'poNumber', label: 'PO Number', type: 'string', dataSource: 'purchase-orders', path: 'poNumber', sortable: true, filterable: true },
      { name: 'date', label: 'PO Date', type: 'date', dataSource: 'purchase-orders', path: 'date', sortable: true, filterable: true },
      { name: 'supplier', label: 'Supplier', type: 'reference', dataSource: 'purchase-orders', path: 'supplier.name', referenceEntity: 'suppliers', filterable: true },
      { name: 'totalAmount', label: 'Total Amount', type: 'number', dataSource: 'purchase-orders', path: 'totalAmount', aggregatable: true, sortable: true },
      { name: 'status', label: 'Status', type: 'enum', dataSource: 'purchase-orders', path: 'status', enumValues: ['draft', 'approved', 'in_progress', 'completed', 'cancelled'], filterable: true },
    ],
  },
  {
    dataSource: 'petty-cash',
    label: 'Petty Cash',
    fields: [
      { name: 'id', label: 'Entry ID', type: 'string', dataSource: 'petty-cash', path: 'id', sortable: true, filterable: true },
      { name: 'date', label: 'Date', type: 'date', dataSource: 'petty-cash', path: 'date', sortable: true, filterable: true },
      { name: 'voucherNumber', label: 'Voucher Number', type: 'string', dataSource: 'petty-cash', path: 'voucherNumber', sortable: true, filterable: true },
      { name: 'category', label: 'Category', type: 'string', dataSource: 'petty-cash', path: 'category', filterable: true },
      { name: 'amount', label: 'Amount', type: 'number', dataSource: 'petty-cash', path: 'amount', aggregatable: true, sortable: true },
      { name: 'type', label: 'Type', type: 'enum', dataSource: 'petty-cash', path: 'type', enumValues: ['receipt', 'payment'], filterable: true },
      { name: 'description', label: 'Description', type: 'string', dataSource: 'petty-cash', path: 'description', filterable: true },
    ],
  },
  {
    dataSource: 'production',
    label: 'Production',
    fields: [
      { name: 'id', label: 'Production ID', type: 'string', dataSource: 'production', path: 'id', sortable: true, filterable: true },
      { name: 'productionNumber', label: 'Production Number', type: 'string', dataSource: 'production', path: 'productionNumber', sortable: true, filterable: true },
      { name: 'date', label: 'Date', type: 'date', dataSource: 'production', path: 'date', sortable: true, filterable: true },
      { name: 'product', label: 'Product', type: 'reference', dataSource: 'production', path: 'product.name', referenceEntity: 'products', filterable: true },
      { name: 'quantity', label: 'Quantity', type: 'number', dataSource: 'production', path: 'quantity', aggregatable: true, sortable: true },
      { name: 'status', label: 'Status', type: 'enum', dataSource: 'production', path: 'status', enumValues: ['planned', 'in_progress', 'completed', 'cancelled'], filterable: true },
    ],
  },
  {
    dataSource: 'expenses',
    label: 'Expenses',
    fields: [
      { name: 'id', label: 'Expense ID', type: 'string', dataSource: 'expenses', path: 'id', sortable: true, filterable: true },
      { name: 'date', label: 'Date', type: 'date', dataSource: 'expenses', path: 'date', sortable: true, filterable: true },
      { name: 'category', label: 'Category', type: 'string', dataSource: 'expenses', path: 'category', filterable: true },
      { name: 'amount', label: 'Amount', type: 'number', dataSource: 'expenses', path: 'amount', aggregatable: true, sortable: true },
      { name: 'description', label: 'Description', type: 'string', dataSource: 'expenses', path: 'description', filterable: true },
      { name: 'paymentMode', label: 'Payment Mode', type: 'string', dataSource: 'expenses', path: 'paymentMode', filterable: true },
    ],
  },
];

// Helper function to get fields for a specific data source
export const getFieldsForDataSource = (dataSource: DataSource): FieldMetadata[] => {
  const config = entityFieldsConfig.find(e => e.dataSource === dataSource);
  return config?.fields || [];
};

// Helper function to get all available data sources
export const getAvailableDataSources = (): { value: DataSource; label: string }[] => {
  return entityFieldsConfig.map(config => ({
    value: config.dataSource,
    label: config.label,
  }));
};

// Helper function to get field by name and data source
export const getField = (dataSource: DataSource, fieldName: string): FieldMetadata | undefined => {
  const fields = getFieldsForDataSource(dataSource);
  return fields.find(f => f.name === fieldName);
};

// Operators available for each field type
export const getOperatorsForFieldType = (fieldType: string) => {
  switch (fieldType) {
    case 'string':
      return [
        { value: 'equals', label: 'Equals' },
        { value: 'not_equals', label: 'Not Equals' },
        { value: 'contains', label: 'Contains' },
        { value: 'not_contains', label: 'Does Not Contain' },
        { value: 'starts_with', label: 'Starts With' },
        { value: 'ends_with', label: 'Ends With' },
        { value: 'is_null', label: 'Is Empty' },
        { value: 'is_not_null', label: 'Is Not Empty' },
      ];
    case 'number':
      return [
        { value: 'equals', label: 'Equals' },
        { value: 'not_equals', label: 'Not Equals' },
        { value: 'greater_than', label: 'Greater Than' },
        { value: 'greater_than_equal', label: 'Greater Than or Equal' },
        { value: 'less_than', label: 'Less Than' },
        { value: 'less_than_equal', label: 'Less Than or Equal' },
        { value: 'between', label: 'Between' },
        { value: 'is_null', label: 'Is Empty' },
        { value: 'is_not_null', label: 'Is Not Empty' },
      ];
    case 'date':
      return [
        { value: 'equals', label: 'Equals' },
        { value: 'not_equals', label: 'Not Equals' },
        { value: 'greater_than', label: 'After' },
        { value: 'greater_than_equal', label: 'On or After' },
        { value: 'less_than', label: 'Before' },
        { value: 'less_than_equal', label: 'On or Before' },
        { value: 'between', label: 'Between' },
        { value: 'is_null', label: 'Is Empty' },
        { value: 'is_not_null', label: 'Is Not Empty' },
      ];
    case 'boolean':
      return [
        { value: 'equals', label: 'Is' },
        { value: 'not_equals', label: 'Is Not' },
      ];
    case 'enum':
      return [
        { value: 'equals', label: 'Equals' },
        { value: 'not_equals', label: 'Not Equals' },
        { value: 'in', label: 'Is One Of' },
        { value: 'not_in', label: 'Is Not One Of' },
      ];
    default:
      return [
        { value: 'equals', label: 'Equals' },
        { value: 'not_equals', label: 'Not Equals' },
      ];
  }
};
