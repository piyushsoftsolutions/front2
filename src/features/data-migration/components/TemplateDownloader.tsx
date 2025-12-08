/**
 * Template Downloader Component
 * Download sample templates for importing data
 */

import { Download, FileText, Table } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { DataEntity } from '../types';
import { FileParser } from '../utils/fileParser';

interface TemplateDownloaderProps {
  entity: DataEntity;
}

// Sample template data for each entity
const templateData: Record<DataEntity, Record<string, any>[]> = {
  customers: [
    {
      name: 'Acme Corporation',
      email: 'contact@acme.com',
      phone: '+91 9876543210',
      gstNumber: '27AABCU9603R1ZM',
      panNumber: 'AABCU9603R',
      address: '123 Business Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India',
      creditLimit: 100000,
      openingBalance: 0,
    },
    {
      name: 'Tech Solutions Pvt Ltd',
      email: 'info@techsolutions.in',
      phone: '+91 9988776655',
      gstNumber: '29AABCT1234L1Z5',
      panNumber: 'AABCT1234L',
      address: '456 IT Park',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      country: 'India',
      creditLimit: 200000,
      openingBalance: 50000,
    },
  ],
  
  suppliers: [
    {
      name: 'Office Supplies Co',
      email: 'sales@officesupplies.com',
      phone: '+91 9123456789',
      gstNumber: '07AABCO1234M1Z3',
      address: '789 Supply Lane',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      paymentTerms: 'Net 30',
    },
  ],
  
  products: [
    {
      name: 'Laptop Computer',
      code: 'LAPTOP-001',
      category: 'Electronics',
      hsnCode: '8471',
      description: 'High-performance business laptop',
      unit: 'Piece',
      price: 55000,
      taxRate: 18,
      stockQuantity: 50,
      reorderLevel: 10,
      barcode: '1234567890123',
    },
    {
      name: 'Office Chair',
      code: 'CHAIR-001',
      category: 'Furniture',
      hsnCode: '9401',
      description: 'Ergonomic office chair',
      unit: 'Piece',
      price: 8500,
      taxRate: 18,
      stockQuantity: 100,
      reorderLevel: 20,
      barcode: '9876543210123',
    },
  ],
  
  invoices: [
    {
      invoiceNumber: 'INV-001',
      invoiceDate: '2024-11-26',
      customerName: 'Acme Corporation',
      customerEmail: 'contact@acme.com',
      items: JSON.stringify([
        { productName: 'Laptop Computer', quantity: 2, price: 55000, taxRate: 18 }
      ]),
      subtotal: 110000,
      taxAmount: 19800,
      total: 129800,
      paymentTerms: 'Net 30',
      notes: 'Thank you for your business',
    },
  ],
  
  expenses: [
    {
      date: '2024-11-26',
      category: 'Office Supplies',
      vendor: 'Office Depot',
      billNumber: 'BILL-123',
      description: 'Monthly stationery purchase',
      amount: 5000,
      taxAmount: 900,
      paymentMethod: 'Bank Transfer',
      account: 'HDFC Current Account',
      reference: 'TXN123456',
    },
  ],
  
  purchases: [
    {
      purchaseNumber: 'PO-001',
      date: '2024-11-26',
      supplierName: 'Office Supplies Co',
      items: JSON.stringify([
        { productName: 'Office Chair', quantity: 10, price: 8500, taxRate: 18 }
      ]),
      subtotal: 85000,
      taxAmount: 15300,
      total: 100300,
      paymentTerms: 'Net 30',
    },
  ],
  
  accounts: [
    {
      accountName: 'Cash in Hand',
      accountCode: '1000',
      accountType: 'Asset',
      openingBalance: 50000,
    },
    {
      accountName: 'HDFC Current Account',
      accountCode: '1100',
      accountType: 'Asset',
      openingBalance: 100000,
    },
  ],
  
  categories: [
    { name: 'Office Supplies', type: 'Expense' },
    { name: 'Rent', type: 'Expense' },
    { name: 'Salaries', type: 'Expense' },
  ],
  
  employees: [
    {
      name: 'John Doe',
      email: 'john.doe@company.com',
      phone: '+91 9876543210',
      department: 'Sales',
      designation: 'Sales Manager',
      salary: 50000,
    },
  ],
  
  payments: [
    {
      date: '2024-11-26',
      amount: 50000,
      method: 'Bank Transfer',
      reference: 'TXN789456',
      customerName: 'Acme Corporation',
      invoiceNumber: 'INV-001',
    },
  ],
};

const templateInfo: Record<DataEntity, { description: string; fields: number }> = {
  customers: { description: 'Customer master data with contact and GST details', fields: 12 },
  suppliers: { description: 'Supplier/vendor master data', fields: 7 },
  products: { description: 'Product catalog with pricing and inventory', fields: 11 },
  invoices: { description: 'Sales invoices with line items', fields: 10 },
  expenses: { description: 'Business expenses and bills', fields: 10 },
  purchases: { description: 'Purchase orders and bills', fields: 7 },
  accounts: { description: 'Chart of accounts', fields: 4 },
  categories: { description: 'Income and expense categories', fields: 2 },
  employees: { description: 'Employee master data', fields: 6 },
  payments: { description: 'Payment receipts', fields: 6 },
};

export function TemplateDownloader({ entity }: TemplateDownloaderProps) {
  const data = templateData[entity] || [];
  const info = templateInfo[entity];

  const downloadTemplate = (format: 'xlsx' | 'csv') => {
    const filename = `${entity}_import_template`;
    
    if (format === 'xlsx') {
      FileParser.exportToExcel(data, `${filename}.xlsx`);
    } else {
      FileParser.exportToCSV(data, `${filename}.csv`);
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Download Import Template
        </CardTitle>
        <CardDescription>
          Download a sample template with the correct format and field names
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium">{entity.charAt(0).toUpperCase() + entity.slice(1)} Template</div>
              <div className="text-sm text-gray-600 mt-1">{info?.description}</div>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline">{info?.fields} fields</Badge>
                <Badge variant="outline">{data.length} sample rows</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadTemplate('xlsx')}
              >
                <Table className="h-4 w-4 mr-2" />
                Excel
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadTemplate('csv')}
              >
                <FileText className="h-4 w-4 mr-2" />
                CSV
              </Button>
            </div>
          </div>

          <div className="text-sm space-y-2">
            <p className="font-medium">Template Instructions:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>Download the template in your preferred format</li>
              <li>Fill in your data following the sample rows</li>
              <li>Do not change column names or order</li>
              <li>Required fields are marked in the sample data</li>
              <li>Delete sample rows before importing your data</li>
              <li>Save and upload the file in the next step</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
