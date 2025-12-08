/**
 * Data Migration Page
 * Central hub for importing and exporting data
 */

import { useState } from 'react';
import { Upload, Download, FileText, Database, ArrowLeftRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { ImportWizard } from './components/ImportWizard';
import { ExportDialog } from './components/ExportDialog';
import { TemplateDownloader } from './components/TemplateDownloader';
import { DataEntity } from './types';

export function DataMigrationPage() {
  const [showImportWizard, setShowImportWizard] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<DataEntity>('customers');
  const [selectedTab, setSelectedTab] = useState<'import' | 'export' | 'templates'>('import');

  // Sample data for demonstration - in real app, this would come from your store/API
  const sampleExportData = [
    { name: 'Sample Customer 1', email: 'customer1@example.com' },
    { name: 'Sample Customer 2', email: 'customer2@example.com' },
  ];

  const entities: { value: DataEntity; label: string; description: string; icon: any }[] = [
    { 
      value: 'customers', 
      label: 'Customers', 
      description: 'Customer master data with contact details',
      icon: '👥'
    },
    { 
      value: 'suppliers', 
      label: 'Suppliers', 
      description: 'Supplier and vendor information',
      icon: '🏪'
    },
    { 
      value: 'products', 
      label: 'Products', 
      description: 'Product catalog with pricing and inventory',
      icon: '📦'
    },
    { 
      value: 'invoices', 
      label: 'Invoices', 
      description: 'Sales invoices and receipts',
      icon: '🧾'
    },
    { 
      value: 'expenses', 
      label: 'Expenses', 
      description: 'Business expenses and bills',
      icon: '💰'
    },
    { 
      value: 'purchases', 
      label: 'Purchases', 
      description: 'Purchase orders and supplier bills',
      icon: '🛒'
    },
    { 
      value: 'accounts', 
      label: 'Chart of Accounts', 
      description: 'Accounting ledgers and accounts',
      icon: '📊'
    },
  ];

  const handleStartImport = (entity: DataEntity) => {
    setSelectedEntity(entity);
    setShowImportWizard(true);
  };

  const handleStartExport = (entity: DataEntity) => {
    setSelectedEntity(entity);
    setShowExportDialog(true);
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
          <ArrowLeftRight className="h-8 w-8 text-orange-600" />
          Data Migration & Import/Export
        </h1>
        <p className="text-gray-600">
          Import data from other systems or export your SmartKhata data
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Supported Formats</p>
                <p className="text-2xl font-bold mt-1">6</p>
              </div>
              <FileText className="h-10 w-10 text-orange-600" />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              CSV, Excel, JSON, XML, QuickBooks, Tally
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Data Types</p>
                <p className="text-2xl font-bold mt-1">{entities.length}</p>
              </div>
              <Database className="h-10 w-10 text-blue-600" />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Customers, Products, Invoices, and more
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Smart Features</p>
                <p className="text-2xl font-bold mt-1">5</p>
              </div>
              <Upload className="h-10 w-10 text-green-600" />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Auto-mapping, validation, preview, templates
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={selectedTab} onValueChange={(val) => setSelectedTab(val as any)}>
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="import" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Import Data
          </TabsTrigger>
          <TabsTrigger value="export" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Templates
          </TabsTrigger>
        </TabsList>

        {/* Import Tab */}
        <TabsContent value="import">
          {!showImportWizard ? (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Import Data from Other Systems</CardTitle>
                  <CardDescription>
                    Select the type of data you want to import. We support CSV, Excel, JSON, XML, and data from QuickBooks, Tally, and other accounting software.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {entities.map(entity => (
                      <Card key={entity.value} className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-orange-300">
                        <CardContent className="p-6">
                          <div className="text-4xl mb-3">{entity.icon}</div>
                          <h3 className="font-bold text-lg mb-2">{entity.label}</h3>
                          <p className="text-sm text-gray-600 mb-4">{entity.description}</p>
                          <Button 
                            onClick={() => handleStartImport(entity.value)}
                            className="w-full"
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            Import {entity.label}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Import Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Import Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded">✓</div>
                      <div>
                        <h4 className="font-medium">Auto Field Mapping</h4>
                        <p className="text-sm text-gray-600">Automatically detect and map fields from your file</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded">✓</div>
                      <div>
                        <h4 className="font-medium">Data Validation</h4>
                        <p className="text-sm text-gray-600">Validate data before import with detailed error reports</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded">✓</div>
                      <div>
                        <h4 className="font-medium">Preview Before Import</h4>
                        <p className="text-sm text-gray-600">See exactly what will be imported</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded">✓</div>
                      <div>
                        <h4 className="font-medium">Bulk Import</h4>
                        <p className="text-sm text-gray-600">Import thousands of records at once</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <ImportWizard
              onComplete={(result) => {
                console.log('Import completed:', result);
                setShowImportWizard(false);
              }}
              onCancel={() => setShowImportWizard(false)}
            />
          )}
        </TabsContent>

        {/* Export Tab */}
        <TabsContent value="export">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Export Your Data</CardTitle>
                <CardDescription>
                  Export your SmartKhata data in various formats for backup, analysis, or migration to other systems.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {entities.map(entity => (
                    <Card key={entity.value} className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-300">
                      <CardContent className="p-6">
                        <div className="text-4xl mb-3">{entity.icon}</div>
                        <h3 className="font-bold text-lg mb-2">{entity.label}</h3>
                        <p className="text-sm text-gray-600 mb-4">{entity.description}</p>
                        <Button 
                          onClick={() => handleStartExport(entity.value)}
                          className="w-full"
                          variant="outline"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Export {entity.label}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Export Formats */}
            <Card>
              <CardHeader>
                <CardTitle>Available Export Formats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: 'Excel (.xlsx)', icon: '📊', desc: 'Full-featured spreadsheet' },
                    { name: 'CSV (.csv)', icon: '📄', desc: 'Universal data format' },
                    { name: 'JSON (.json)', icon: '💻', desc: 'For developers' },
                    { name: 'XML (.xml)', icon: '🗂️', desc: 'Structured data' },
                  ].map(format => (
                    <div key={format.name} className="text-center p-4 border rounded-lg">
                      <div className="text-3xl mb-2">{format.icon}</div>
                      <div className="font-medium text-sm">{format.name}</div>
                      <div className="text-xs text-gray-500">{format.desc}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Download Import Templates</CardTitle>
                <CardDescription>
                  Download ready-to-use templates with sample data to quickly import your information.
                </CardDescription>
              </CardHeader>
            </Card>

            {entities.map(entity => (
              <TemplateDownloader key={entity.value} entity={entity.value} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Export Dialog */}
      <ExportDialog
        open={showExportDialog}
        onOpenChange={setShowExportDialog}
        entity={selectedEntity}
        data={sampleExportData}
      />
    </div>
  );
}
