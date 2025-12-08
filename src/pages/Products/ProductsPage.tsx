import { Plus, Package, AlertTriangle, TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetProductsQuery, useDeleteProductMutation } from '../../features/products/api/productsApi';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { ProductsTable } from '../../features/products/components/ProductsTable';
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';

export function ProductsPage() {
  const navigate = useNavigate();
	const { data: productsData, isLoading, refetch } = useGetProductsQuery();
	const products = productsData?.products || [];
	const [deleteProduct] = useDeleteProductMutation();
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [productToDelete, setProductToDelete] = useState<any>(null);

	const handleEdit = (product: any) => {
		navigate(`/products/${product._id}/edit`);
	};

  const handleDeleteClick = (productId: string) => {
		// const product = products.find((p: any) => p._id === productId);
		setProductToDelete(productId);
		setDeleteDialogOpen(true);
	};

	const handleDelete = async () => {
		if (!productToDelete) return;

		try {
			await deleteProduct(productToDelete).unwrap();
			toast.success("Product deleted successfully");
			setDeleteDialogOpen(false);
			setProductToDelete(null);
			refetch();
		} catch (error) {
			toast.error("Failed to delete product");
			console.error("Error deleting product:", error);
		}
	};

  // Calculate stats
  const activeProducts = products.filter((p: any) => p.isActive !== false).length;
  const lowStockProducts = products.filter(
    (p: any) => (p.currentStock || 0) <= (p.minStock || 0)
  ).length;
  const totalValue = products.reduce(
    (sum: number, p: any) => sum + (p.currentStock || 0) * (p.salesPrice || 0),
    0
  );

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/products/new'),
      onRefresh: () => {
        refetch();
        toast.success('Product data refreshed');
      },
      onExport: () => toast.info('Export functionality coming soon...'),
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/products',
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1>Products</h1>
          <p className="text-muted-foreground">Manage your product catalog</p>
        </div>
        <Button onClick={() => navigate('/products/new')}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
          <ShortcutHint keys={['F2']} />
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{productsData?.meta?.total}</div>
            <p className="text-xs text-muted-foreground">
              {activeProducts} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alert</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {lowStockProducts}
            </div>
            <p className="text-xs text-muted-foreground">
              Products need reordering
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{totalValue.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-muted-foreground">
              Current stock value
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Product List</CardTitle>
          <CardDescription>
            View and manage all products
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProductsTable
            products={products}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>

      {/* Delete Product Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product from your catalog.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}