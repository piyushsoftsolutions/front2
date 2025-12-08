import { useNavigate } from 'react-router-dom';
import { VouchersTable, useGetVouchersQuery } from '../../features/vouchers';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Plus, FileText, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';
import { toast } from 'sonner@2.0.3';

export function VouchersPage() {
  const navigate = useNavigate();
  const { data: vouchers = [], isLoading, refetch } = useGetVouchersQuery();

  const handleEdit = (voucher: any) => {
    navigate(`/vouchers/${voucher.id}/edit`);
  };

  // Calculate stats
  const totalVouchers = vouchers.length;
  const paymentVouchers = vouchers.filter((v: any) => 
    v.voucherType?.toLowerCase() === 'payment'
  ).length;
  const receiptVouchers = vouchers.filter((v: any) => 
    v.voucherType?.toLowerCase() === 'receipt'
  ).length;
  const totalAmount = vouchers.reduce((sum: number, v: any) => sum + (v.amount || 0), 0);

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/vouchers/new'),
      onRefresh: () => {
        refetch();
        toast.success('Voucher data refreshed');
      },
      onExport: () => toast.info('Export functionality coming soon...'),
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/vouchers',
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1>Vouchers</h1>
          <p className="text-muted-foreground">Manage accounting vouchers and transactions</p>
        </div>
        <Button onClick={() => navigate('/vouchers/new')}>
          <Plus className="h-4 w-4 mr-2" />
          Create Voucher
          <ShortcutHint keys={['F2']} />
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vouchers</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVouchers}</div>
            <p className="text-xs text-muted-foreground">
              All vouchers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Payment Vouchers</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{paymentVouchers}</div>
            <p className="text-xs text-muted-foreground">
              Money paid out
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receipt Vouchers</CardTitle>
            <ArrowDownLeft className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{receiptVouchers}</div>
            <p className="text-xs text-muted-foreground">
              Money received
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{totalAmount.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-muted-foreground">
              All transactions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Vouchers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Voucher List</CardTitle>
          <CardDescription>
            View and manage all accounting vouchers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VouchersTable
            vouchers={vouchers}
            onEdit={handleEdit}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>
    </div>
  );
}
