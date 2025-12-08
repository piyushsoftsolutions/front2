import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { useGetProductsQuery, useGetProductsOptionsQuery } from '../features/products/api/productsApi';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { RefreshCw, Database, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function AdminDebug() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<any>(null);
  const { data: products = [], isLoading: productsLoading, refetch: refetchProducts } = useGetProductsQuery();
  const { data: productOptions = [], isLoading: optionsLoading, refetch: refetchOptions } = useGetProductsOptionsQuery();

  const handleReseed = async () => {
    setIsSeeding(true);
    setSeedResult(null);
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-422fadbf/api/seed`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      // Check content-type BEFORE parsing JSON (regardless of status code)
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Seed API endpoint not available. Backend returned HTML instead of JSON. Please check if the server is running.');
      }

      // Check if response is OK
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      setSeedResult(result);
      
      if (result.success) {
        toast.success('Database seeded successfully!');
        // Refetch data to show updated values
        setTimeout(() => {
          refetchProducts();
          refetchOptions();
        }, 1000);
      } else {
        toast.error('Failed to seed database');
      }
    } catch (error: any) {
      console.error('Seed error:', error);
      console.error('[AdminDebug.tsx v1.1] Error caught and handled properly');
      setSeedResult({ success: false, error: error.message });
      toast.error('Error seeding database: ' + error.message);
    } finally {
      setIsSeeding(false);
    }
  };

  const handleRefresh = () => {
    refetchProducts();
    refetchOptions();
    toast.success('Data refreshed');
  };

  // Check if products have the required fields
  const checkProductFields = () => {
    if (products.length === 0) return { hasFields: false, missingFields: [] };
    
    const sampleProduct = products[0];
    const requiredFields = ['stockQuantity', 'weight', 'weightUnit', 'packingUnit', 'moq'];
    const missingFields = requiredFields.filter(field => !(field in sampleProduct));
    
    return {
      hasFields: missingFields.length === 0,
      missingFields,
      sampleProduct
    };
  };

  const fieldCheck = products.length > 0 ? checkProductFields() : null;

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin Debug Panel</h1>
        <Button variant="outline" onClick={handleRefresh}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Data
        </Button>
      </div>

      {/* Database Seeding */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Database Seeding
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Reseed the database to populate products with complete data including stock quantity, 
            weight, packing unit, and minimum order quantity fields.
          </p>
          
          <Button 
            onClick={handleReseed} 
            disabled={isSeeding}
            className="w-full"
          >
            {isSeeding ? 'Seeding...' : 'Reseed Database'}
          </Button>

          {seedResult && (
            <Alert variant={seedResult.success ? 'default' : 'destructive'}>
              <AlertDescription>
                <pre className="text-xs overflow-auto max-h-40">
                  {JSON.stringify(seedResult, null, 2)}
                </pre>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Products Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {fieldCheck?.hasFields ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <XCircle className="h-5 w-5 text-red-600" />
            )}
            Products Data Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {productsLoading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <Alert variant="destructive">
              <AlertDescription>
                No products found in database. Please seed the database first.
              </AlertDescription>
            </Alert>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Total Products</p>
                  <p className="text-2xl font-bold">{products.length}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Product Options</p>
                  <p className="text-2xl font-bold">{productOptions.length}</p>
                </div>
              </div>

              {fieldCheck && (
                <div className="space-y-2">
                  <p className="font-medium">Field Check:</p>
                  {fieldCheck.hasFields ? (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        All required fields are present in products!
                      </AlertDescription>
                    </Alert>
                  ) : (
                    <Alert variant="destructive">
                      <XCircle className="h-4 w-4" />
                      <AlertDescription>
                        Missing fields: {fieldCheck.missingFields.join(', ')}
                        <br />
                        <strong>Action required:</strong> Please reseed the database using the button above.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}

              {/* Sample Product Data */}
              {fieldCheck?.sampleProduct && (
                <div className="space-y-2">
                  <p className="font-medium">Sample Product (First Product):</p>
                  <div className="bg-gray-50 p-4 rounded border">
                    <p className="text-sm"><strong>Name:</strong> {fieldCheck.sampleProduct.name}</p>
                    <p className="text-sm"><strong>Code:</strong> {fieldCheck.sampleProduct.code}</p>
                    <p className="text-sm"><strong>Category:</strong> {fieldCheck.sampleProduct.category}</p>
                    <p className="text-sm"><strong>Stock Quantity:</strong> {fieldCheck.sampleProduct.stockQuantity ?? 'NOT SET'}</p>
                    <p className="text-sm"><strong>Weight:</strong> {fieldCheck.sampleProduct.weight ?? 'NOT SET'}</p>
                    <p className="text-sm"><strong>Weight Unit:</strong> {fieldCheck.sampleProduct.weightUnit ?? 'NOT SET'}</p>
                    <p className="text-sm"><strong>Packing Unit:</strong> {fieldCheck.sampleProduct.packingUnit ?? 'NOT SET'}</p>
                    <p className="text-sm"><strong>MOQ:</strong> {fieldCheck.sampleProduct.moq ?? 'NOT SET'}</p>
                  </div>
                </div>
              )}

              {/* Sample Product Option */}
              {productOptions.length > 0 && (
                <div className="space-y-2">
                  <p className="font-medium">Sample Product Option (Dropdown Format):</p>
                  <div className="bg-gray-50 p-4 rounded border">
                    <p className="text-sm"><strong>Label:</strong> {productOptions[0].label}</p>
                    <p className="text-sm"><strong>Description:</strong> {productOptions[0].description || 'NOT SET'}</p>
                    <p className="text-sm"><strong>Group:</strong> {productOptions[0].group || 'NOT SET'}</p>
                    <p className="text-sm"><strong>Has Product Data:</strong> {productOptions[0].productData ? 'YES' : 'NO'}</p>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* API Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>API Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p><strong>Project ID:</strong> {projectId}</p>
            <p><strong>API Base URL:</strong> https://{projectId}.supabase.co/functions/v1/make-server-422fadbf</p>
            <p><strong>Products Endpoint:</strong> /api/products</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}