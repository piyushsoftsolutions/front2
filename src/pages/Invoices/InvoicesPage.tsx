import { useNavigate } from 'react-router-dom';
import { InvoicesTable, useGetInvoicesQuery } from '../../features/invoices';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { InvoicePrint } from '../../components/InvoicePrint';
import { ExportInvoicePrint } from '../../components/ExportInvoicePrint';
import { Plus, FileText, TrendingUp, AlertCircle, CheckCircle, Printer, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';

export function InvoicesPage() {
  const navigate = useNavigate();
  const { data: invoices = [], isLoading, refetch } = useGetInvoicesQuery();
  const [selectedInvoices, setSelectedInvoices] = useState<any[]>([]);
  const [printingInvoices, setPrintingInvoices] = useState<any[]>([]);
  const [currentPrintIndex, setCurrentPrintIndex] = useState(0);

  const handleEdit = (invoice: any) => {
    navigate(`/invoices/${invoice.id}/edit`);
  };

  const handleDelete = (invoiceId: string) => {
    if (confirm('Are you sure you want to delete this invoice? This action cannot be undone.')) {
      // Call delete API
      toast.success('Invoice deleted successfully');
    }
  };

  const handlePrintSingle = (invoice: any) => {
    setPrintingInvoices([invoice]);
    setCurrentPrintIndex(0);
  };

  const handleBatchPrint = () => {
    if (selectedInvoices.length === 0) {
      toast.error('Please select at least one invoice to print');
      return;
    }
    setPrintingInvoices([...selectedInvoices]);
    setCurrentPrintIndex(0);
    toast.success(`Printing ${selectedInvoices.length} invoice(s)`);
  };

  const handleClosePrint = () => {
    if (currentPrintIndex < printingInvoices.length - 1) {
      // Move to next invoice
      setCurrentPrintIndex(currentPrintIndex + 1);
    } else {
      // Done printing all
      setPrintingInvoices([]);
      setCurrentPrintIndex(0);
      if (printingInvoices.length > 1) {
        toast.success(`Completed printing ${printingInvoices.length} invoices`);
      }
    }
  };

  const handleSelectionChange = (selected: any[]) => {
    setSelectedInvoices(selected);
  };

  // Calculate stats
  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter((i: any) => 
    i.status?.toLowerCase() === 'paid' || i.paymentStatus?.toLowerCase() === 'paid'
  ).length;
  const unpaidInvoices = invoices.filter((i: any) => 
    i.status?.toLowerCase() === 'unpaid' || i.paymentStatus?.toLowerCase() === 'unpaid'
  ).length;
  const totalRevenue = invoices.reduce((sum: number, i: any) => sum + (i.netAmount || 0), 0);
  const totalOutstanding = invoices.reduce((sum: number, i: any) => sum + (i.balanceAmount || 0), 0);

  const currentInvoice = printingInvoices[currentPrintIndex];
  const isExportInvoice = currentInvoice?.invoiceType === 'export';

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/invoices/new'),
      onRefresh: () => {
        refetch();
        toast.success('Invoice data refreshed');
      },
      onPrint: selectedInvoices.length > 0 ? handleBatchPrint : undefined,
      onExport: () => toast.info('Export functionality coming soon...'),
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/invoices',
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1>Invoices</h1>
          <p className="text-muted-foreground">Manage sales invoices and track payments</p>
        </div>
        <div className="flex gap-2">
          {selectedInvoices.length > 0 && (
            <Button 
              onClick={handleBatchPrint}
              variant="outline"
              className="saffron-gradient text-white hover:opacity-90"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print Selected ({selectedInvoices.length})
            </Button>
          )}
          <Button onClick={() => navigate('/invoices/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Create Invoice
            <ShortcutHint keys={['F2']} />
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInvoices}</div>
            <p className="text-xs text-muted-foreground">
              All invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid Invoices</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{paidInvoices}</div>
            <p className="text-xs text-muted-foreground">
              Completed payments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unpaid Invoices</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{unpaidInvoices}</div>
            <p className="text-xs text-muted-foreground">
              Pending payments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-muted-foreground">
              Outstanding: ₹{totalOutstanding.toLocaleString('en-IN')}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice List</CardTitle>
          <CardDescription>
            {selectedInvoices.length > 0 
              ? `${selectedInvoices.length} invoice(s) selected` 
              : 'Select invoices to print in batch'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <InvoicesTable
            invoices={invoices}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onPrint={handlePrintSingle}
            onSelectionChange={handleSelectionChange}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>

      {/* Print Dialog */}
      {currentInvoice && (
        <>
          {isExportInvoice ? (
            <ExportInvoicePrint
              invoice={currentInvoice}
              onClose={handleClosePrint}
            />
          ) : (
            <InvoicePrint
              invoice={currentInvoice}
              onClose={handleClosePrint}
            />
          )}
          {/* Batch Progress Indicator */}
          {printingInvoices.length > 1 && (
            <div className="fixed bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg z-50">
              Printing {currentPrintIndex + 1} of {printingInvoices.length}
            </div>
          )}
        </>
      )}
    </div>
  );
}