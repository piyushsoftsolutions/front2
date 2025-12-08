import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, TrendingUp, Package, DollarSign, Calendar, Ship } from 'lucide-react';
import { TraditionalCard } from '../../components/TraditionalCard';
import { Button } from '../../components/ui/button';
import { PurchasesTable, usePurchases } from '../../features/purchases';
import { Card } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';
import { toast } from 'sonner@2.0.3';

export function PurchasesPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('domestic');
  const { purchases, isLoading, handleDelete, refetch } = usePurchases();

  const handleEdit = (purchase: any) => {
    navigate(`/purchases/${purchase.id}/edit`);
  };

  // Calculate stats
  const totalPurchases = purchases.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
  const pendingPurchases = purchases.filter(p => p.paymentStatus === 'pending').length;
  const thisMonthPurchases = purchases.filter(
    p => new Date(p.purchaseDate).getMonth() === new Date().getMonth()
  ).reduce((sum, p) => sum + (p.totalAmount || 0), 0);

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/purchases/new'),
      onRefresh: () => {
        if (refetch) refetch();
        toast.success('Purchase data refreshed');
      },
      onExport: () => toast.info('Export functionality coming soon...'),
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/purchases',
  });

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-primary/10">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Purchases</p>
              <p className="font-medium">
                ₹{totalPurchases.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-green-100">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="font-medium">
                ₹{thisMonthPurchases.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-orange-100">
              <Package className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="font-medium">{pendingPurchases}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Count</p>
              <p className="font-medium">{purchases.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <TraditionalCard>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="flex items-center gap-2">
              <ShoppingCart className="h-8 w-8 text-primary" />
              Purchase Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your purchase orders and transactions
            </p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="domestic" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Domestic Purchase
              </TabsTrigger>
              <TabsTrigger value="import" className="flex items-center gap-2">
                <Ship className="h-4 w-4" />
                Import Purchase
              </TabsTrigger>
            </TabsList>
            
            <Button onClick={() => navigate('/purchases/new')}>
              <Plus className="h-4 w-4 mr-2" />
              Add {activeTab === 'import' ? 'Import' : 'Domestic'} Purchase
              <ShortcutHint keys={['F2']} />
            </Button>
          </div>

          <TabsContent value="domestic">
            <PurchasesTable
              purchases={purchases.filter(p => !p.isImport)}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isLoading={isLoading}
            />
          </TabsContent>

          <TabsContent value="import">
            <PurchasesTable
              purchases={purchases.filter(p => p.isImport)}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isLoading={isLoading}
            />
          </TabsContent>
        </Tabs>
      </TraditionalCard>
    </div>
  );
}
