/**
 * Field Mapping Step
 * Map source fields to target entity fields
 */

import { ArrowRight, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { DataEntity } from '../types';

interface FieldMappingStepProps {
  entity: DataEntity;
  sourceFields: string[];
  mappings: Record<string, string>;
  onMappingChange: (mappings: Record<string, string>) => void;
}

// Target field definitions for each entity
const entityFields: Record<DataEntity, { field: string; label: string; required: boolean; description: string }[]> = {
  customers: [
    { field: 'name', label: 'Customer Name', required: true, description: 'Full name or company name' },
    { field: 'email', label: 'Email', required: false, description: 'Email address' },
    { field: 'phone', label: 'Phone', required: false, description: 'Contact number' },
    { field: 'gstNumber', label: 'GST Number', required: false, description: 'GST registration number' },
    { field: 'panNumber', label: 'PAN Number', required: false, description: 'PAN card number' },
    { field: 'address', label: 'Address', required: false, description: 'Street address' },
    { field: 'city', label: 'City', required: false, description: 'City name' },
    { field: 'state', label: 'State', required: false, description: 'State/Province' },
    { field: 'pincode', label: 'Pincode', required: false, description: 'Postal code' },
    { field: 'creditLimit', label: 'Credit Limit', required: false, description: 'Maximum credit allowed' },
    { field: 'openingBalance', label: 'Opening Balance', required: false, description: 'Initial balance' },
  ],
  suppliers: [
    { field: 'name', label: 'Supplier Name', required: true, description: 'Supplier or vendor name' },
    { field: 'email', label: 'Email', required: false, description: 'Email address' },
    { field: 'phone', label: 'Phone', required: false, description: 'Contact number' },
    { field: 'gstNumber', label: 'GST Number', required: false, description: 'GST registration number' },
    { field: 'address', label: 'Address', required: false, description: 'Street address' },
    { field: 'paymentTerms', label: 'Payment Terms', required: false, description: 'Default payment terms' },
  ],
  products: [
    { field: 'name', label: 'Product Name', required: true, description: 'Product or service name' },
    { field: 'code', label: 'Product Code', required: false, description: 'SKU or item code' },
    { field: 'category', label: 'Category', required: false, description: 'Product category' },
    { field: 'hsnCode', label: 'HSN Code', required: false, description: 'HSN/SAC code' },
    { field: 'description', label: 'Description', required: false, description: 'Product description' },
    { field: 'unit', label: 'Unit', required: false, description: 'Unit of measurement' },
    { field: 'price', label: 'Price', required: false, description: 'Selling price' },
    { field: 'taxRate', label: 'Tax Rate', required: false, description: 'GST/Tax percentage' },
    { field: 'stockQuantity', label: 'Stock Quantity', required: false, description: 'Current stock' },
  ],
  invoices: [
    { field: 'invoiceNumber', label: 'Invoice Number', required: true, description: 'Unique invoice number' },
    { field: 'invoiceDate', label: 'Invoice Date', required: true, description: 'Invoice date' },
    { field: 'customerName', label: 'Customer Name', required: true, description: 'Customer name' },
    { field: 'subtotal', label: 'Subtotal', required: false, description: 'Amount before tax' },
    { field: 'taxAmount', label: 'Tax Amount', required: false, description: 'Total tax amount' },
    { field: 'total', label: 'Total Amount', required: true, description: 'Final amount' },
    { field: 'paymentTerms', label: 'Payment Terms', required: false, description: 'Payment terms' },
  ],
  expenses: [
    { field: 'date', label: 'Date', required: true, description: 'Expense date' },
    { field: 'category', label: 'Category', required: true, description: 'Expense category' },
    { field: 'vendor', label: 'Vendor/Payee', required: false, description: 'Who was paid' },
    { field: 'billNumber', label: 'Bill Number', required: false, description: 'Bill/receipt number' },
    { field: 'description', label: 'Description', required: true, description: 'Expense description' },
    { field: 'amount', label: 'Amount', required: true, description: 'Total amount' },
    { field: 'paymentMethod', label: 'Payment Method', required: false, description: 'How it was paid' },
  ],
  purchases: [
    { field: 'purchaseNumber', label: 'Purchase Number', required: true, description: 'PO number' },
    { field: 'date', label: 'Date', required: true, description: 'Purchase date' },
    { field: 'supplierName', label: 'Supplier Name', required: true, description: 'Supplier name' },
    { field: 'total', label: 'Total Amount', required: true, description: 'Total amount' },
  ],
  accounts: [
    { field: 'accountName', label: 'Account Name', required: true, description: 'Name of account' },
    { field: 'accountCode', label: 'Account Code', required: false, description: 'Account code' },
    { field: 'accountType', label: 'Account Type', required: true, description: 'Type of account' },
    { field: 'openingBalance', label: 'Opening Balance', required: false, description: 'Initial balance' },
  ],
  categories: [
    { field: 'name', label: 'Category Name', required: true, description: 'Category name' },
    { field: 'type', label: 'Type', required: false, description: 'Income/Expense' },
  ],
  employees: [
    { field: 'name', label: 'Employee Name', required: true, description: 'Full name' },
    { field: 'email', label: 'Email', required: false, description: 'Email address' },
    { field: 'phone', label: 'Phone', required: false, description: 'Contact number' },
    { field: 'department', label: 'Department', required: false, description: 'Department' },
  ],
  payments: [
    { field: 'date', label: 'Payment Date', required: true, description: 'Payment date' },
    { field: 'amount', label: 'Amount', required: true, description: 'Payment amount' },
    { field: 'method', label: 'Payment Method', required: false, description: 'Payment method' },
  ],
};

export function FieldMappingStep({
  entity,
  sourceFields,
  mappings,
  onMappingChange,
}: FieldMappingStepProps) {
  const targetFields = entityFields[entity] || [];
  const requiredFields = targetFields.filter(f => f.required);
  const mappedRequiredCount = requiredFields.filter(f => mappings[f.field]).length;

  const handleMappingChange = (targetField: string, sourceField: string) => {
    const newMappings = { ...mappings };
    if (sourceField === 'none') {
      delete newMappings[targetField];
    } else {
      newMappings[targetField] = sourceField;
    }
    onMappingChange(newMappings);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Map Fields</CardTitle>
        <CardDescription>
          Map the fields from your file to SmartKhata fields
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Required fields: {mappedRequiredCount}/{requiredFields.length} mapped
          </AlertDescription>
        </Alert>

        <div className="space-y-3">
          {targetFields.map(field => (
            <div
              key={field.field}
              className="flex items-center gap-4 p-3 border rounded-lg hover:bg-gray-50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <label className="font-medium">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                </div>
                <p className="text-xs text-gray-500">{field.description}</p>
              </div>

              <ArrowRight className="h-4 w-4 text-gray-400" />

              <div className="w-64">
                <Select
                  value={mappings[field.field] || 'none'}
                  onValueChange={(value) => handleMappingChange(field.field, value)}
                >
                  <SelectTrigger className={field.required && !mappings[field.field] ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select field..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">
                      <span className="text-gray-400">-- Skip this field --</span>
                    </SelectItem>
                    {sourceFields.map(sourceField => (
                      <SelectItem key={sourceField} value={sourceField}>
                        {sourceField}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          ))}
        </div>

        {mappedRequiredCount < requiredFields.length && (
          <Alert variant="destructive">
            <AlertDescription>
              Please map all required fields before proceeding
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
