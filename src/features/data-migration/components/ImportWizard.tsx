/**
 * Import Wizard Component
 * Step-by-step data import interface
 */

import { useState } from 'react';
import { Upload, Database, Settings, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Progress } from '../../../components/ui/progress';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { DataEntity, ImportFormat, ImportPreview, ImportResult } from '../types';
import { FileParser } from '../utils/fileParser';
import { DataValidator } from '../utils/dataValidator';
import { FieldMappingStep } from './FieldMappingStep';
import { PreviewStep } from './PreviewStep';
import { ImportResultStep } from './ImportResultStep';

type WizardStep = 'upload' | 'mapping' | 'preview' | 'import' | 'complete';

interface ImportWizardProps {
  onComplete?: (result: ImportResult) => void;
  onCancel?: () => void;
}

export function ImportWizard({ onComplete, onCancel }: ImportWizardProps) {
  const [currentStep, setCurrentStep] = useState<WizardStep>('upload');
  const [selectedEntity, setSelectedEntity] = useState<DataEntity>('customers');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<Record<string, any>[]>([]);
  const [mappings, setMappings] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const steps: { id: WizardStep; title: string; icon: any }[] = [
    { id: 'upload', title: 'Upload File', icon: Upload },
    { id: 'mapping', title: 'Map Fields', icon: Settings },
    { id: 'preview', title: 'Preview Data', icon: Database },
    { id: 'import', title: 'Import', icon: CheckCircle },
  ];

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setError(null);

    try {
      setIsProcessing(true);
      const data = await FileParser.parseFile(file);
      setParsedData(data);
      
      // Auto-detect field mappings
      const detectedFields = Object.keys(data[0] || {});
      const autoMappings = detectFieldMappings(selectedEntity, detectedFields);
      setMappings(autoMappings);
      
      setIsProcessing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse file');
      setIsProcessing(false);
    }
  };

  const handleNextStep = () => {
    if (currentStep === 'upload' && parsedData.length > 0) {
      setCurrentStep('mapping');
    } else if (currentStep === 'mapping') {
      generatePreview();
      setCurrentStep('preview');
    } else if (currentStep === 'preview') {
      performImport();
    }
  };

  const handlePreviousStep = () => {
    const stepOrder: WizardStep[] = ['upload', 'mapping', 'preview', 'import'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const generatePreview = () => {
    // Apply mappings to data
    const mappedData = parsedData.map(row => {
      const mapped: Record<string, any> = {};
      Object.entries(mappings).forEach(([targetField, sourceField]) => {
        mapped[targetField] = row[sourceField];
      });
      return mapped;
    });

    // Validate data
    const errors = DataValidator.validate(selectedEntity, mappedData);
    const validationSummary = DataValidator.getValidationSummary(errors);

    const previewData: ImportPreview = {
      totalRows: mappedData.length,
      validRows: mappedData.length - validationSummary.totalErrors,
      invalidRows: validationSummary.totalErrors,
      errors: errors.filter(e => e.severity === 'error'),
      warnings: errors.filter(e => e.severity === 'warning'),
      sampleData: mappedData.slice(0, 5),
      detectedFields: Object.keys(mappings),
    };

    setPreview(previewData);
  };

  const performImport = async () => {
    setCurrentStep('import');
    setIsProcessing(true);

    try {
      // Simulate API call to backend
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In real implementation, call backend API
      const result: ImportResult = {
        success: true,
        totalRows: parsedData.length,
        importedRows: preview?.validRows || 0,
        skippedRows: preview?.invalidRows || 0,
        errors: preview?.errors || [],
        duration: 2.5,
        createdRecords: preview?.validRows || 0,
        updatedRecords: 0,
        summary: `Successfully imported ${preview?.validRows} ${selectedEntity}`,
      };

      setImportResult(result);
      setCurrentStep('complete');
      setIsProcessing(false);

      if (onComplete) {
        onComplete(result);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Import failed');
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Progress Steps */}
      <div className="flex justify-between items-center mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = steps.findIndex(s => s.id === currentStep) > index;
          
          return (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isActive
                      ? 'bg-orange-600 text-white'
                      : isCompleted
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs mt-2">{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${isCompleted ? 'bg-green-600' : 'bg-gray-200'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Step 1: Upload File */}
      {currentStep === 'upload' && (
        <Card>
          <CardHeader>
            <CardTitle>Upload Data File</CardTitle>
            <CardDescription>
              Select the type of data and upload your file (CSV, Excel, JSON, or XML)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block mb-2">Data Type</label>
              <Select value={selectedEntity} onValueChange={(val) => setSelectedEntity(val as DataEntity)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customers">Customers</SelectItem>
                  <SelectItem value="suppliers">Suppliers</SelectItem>
                  <SelectItem value="products">Products</SelectItem>
                  <SelectItem value="invoices">Invoices</SelectItem>
                  <SelectItem value="expenses">Expenses</SelectItem>
                  <SelectItem value="purchases">Purchases</SelectItem>
                  <SelectItem value="accounts">Chart of Accounts</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block mb-2">Select File</label>
              <input
                type="file"
                accept=".csv,.xlsx,.xls,.json,.xml"
                onChange={handleFileSelect}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
              />
              <p className="text-xs text-gray-500 mt-2">
                Supported formats: CSV, Excel (.xlsx, .xls), JSON, XML
              </p>
            </div>

            {selectedFile && (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  File loaded: {selectedFile.name} ({parsedData.length} rows)
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 2: Field Mapping */}
      {currentStep === 'mapping' && (
        <FieldMappingStep
          entity={selectedEntity}
          sourceFields={Object.keys(parsedData[0] || {})}
          mappings={mappings}
          onMappingChange={setMappings}
        />
      )}

      {/* Step 3: Preview */}
      {currentStep === 'preview' && preview && (
        <PreviewStep preview={preview} entity={selectedEntity} />
      )}

      {/* Step 4: Import Progress */}
      {currentStep === 'import' && (
        <Card>
          <CardHeader>
            <CardTitle>Importing Data...</CardTitle>
            <CardDescription>Please wait while we import your data</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={isProcessing ? 50 : 100} className="mb-4" />
            <p className="text-sm text-gray-600">
              {isProcessing ? 'Processing...' : 'Complete!'}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Complete */}
      {currentStep === 'complete' && importResult && (
        <ImportResultStep result={importResult} entity={selectedEntity} />
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button
          variant="outline"
          onClick={currentStep === 'complete' ? onCancel : handlePreviousStep}
          disabled={currentStep === 'upload' || isProcessing}
        >
          {currentStep === 'complete' ? 'Close' : 'Previous'}
        </Button>

        {currentStep !== 'complete' && (
          <Button
            onClick={handleNextStep}
            disabled={
              (currentStep === 'upload' && !selectedFile) ||
              isProcessing ||
              (currentStep === 'preview' && (preview?.errors.length || 0) > 0)
            }
          >
            {currentStep === 'preview' ? 'Import' : 'Next'}
          </Button>
        )}
      </div>
    </div>
  );
}

/**
 * Auto-detect field mappings based on common field names
 */
function detectFieldMappings(entity: DataEntity, sourceFields: string[]): Record<string, string> {
  const mappings: Record<string, string> = {};

  // Common field name variations
  const fieldAliases: Record<string, string[]> = {
    // Customer fields
    name: ['name', 'customer_name', 'customername', 'company', 'company_name'],
    email: ['email', 'email_address', 'e-mail', 'emailaddress'],
    phone: ['phone', 'mobile', 'phone_number', 'contact', 'telephone'],
    gstNumber: ['gst', 'gstin', 'gst_number', 'gstnumber', 'taxid'],
    panNumber: ['pan', 'pan_number', 'pannumber'],
    address: ['address', 'street', 'address1'],
    city: ['city', 'town'],
    state: ['state', 'province'],
    pincode: ['pincode', 'zip', 'zipcode', 'postal_code', 'postalcode'],
    
    // Product fields
    code: ['code', 'product_code', 'sku', 'item_code'],
    category: ['category', 'product_category', 'type'],
    hsnCode: ['hsn', 'hsn_code', 'hsncode'],
    price: ['price', 'unit_price', 'rate', 'amount'],
    taxRate: ['tax_rate', 'taxrate', 'gst_rate', 'tax'],
    
    // Invoice fields
    invoiceNumber: ['invoice_number', 'invoicenumber', 'invoice_no', 'number'],
    invoiceDate: ['invoice_date', 'date', 'invoicedate'],
    customerName: ['customer', 'customer_name', 'customername'],
    total: ['total', 'amount', 'total_amount'],
    
    // Expense fields
    date: ['date', 'expense_date', 'transaction_date'],
    vendor: ['vendor', 'supplier', 'payee'],
    description: ['description', 'narration', 'details', 'particulars'],
    amount: ['amount', 'total', 'value'],
  };

  // Match source fields to target fields
  sourceFields.forEach(sourceField => {
    const normalized = sourceField.toLowerCase().replace(/[_\s-]/g, '');
    
    for (const [targetField, aliases] of Object.entries(fieldAliases)) {
      if (aliases.some(alias => normalized.includes(alias.replace(/[_\s-]/g, '')))) {
        mappings[targetField] = sourceField;
        break;
      }
    }
  });

  return mappings;
}