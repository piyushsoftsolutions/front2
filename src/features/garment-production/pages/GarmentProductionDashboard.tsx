import {
  Scissors,
  Ruler,
  Layers,
  Package,
  TrendingUp,
  Plus,
  Eye,
  Edit,
  Trash2,
  FileText,
  Settings,
  BarChart3,
} from 'lucide-react';
import { useGetCuttingPlansQuery, useGetMarkerPlanningsQuery, useGetLayPlanningsQuery, useGetFabricIssuesQuery, useGetGarmentProductionsQuery, useGetProductionOperationsQuery } from '../api/garmentProductionApi';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { initializeGarmentProductionData, sampleTrouserProducts } from '../utils/dummyData';

export default function GarmentProductionDashboard() {
  const navigate = useNavigate();
  
  // Initialize dummy data on component mount
  useEffect(() => {
    initializeGarmentProductionData();
    
    // Also add sample trouser products to Product Master if not exists
    const existingProducts = localStorage.getItem('products');
    if (!existingProducts || JSON.parse(existingProducts).length === 0) {
      localStorage.setItem('products', JSON.stringify(sampleTrouserProducts));
      console.log('✅ Initialized sample trouser products in Product Master');
    } else {
      // Check if trouser products already exist
      const products = JSON.parse(existingProducts);
      const hasTrouserProducts = products.some((p: any) => 
        sampleTrouserProducts.some(sp => sp.id === p.id)
      );
      
      if (!hasTrouserProducts) {
        // Add trouser products to existing products
        const updatedProducts = [...products, ...sampleTrouserProducts];
        localStorage.setItem('products', JSON.stringify(updatedProducts));
        console.log('✅ Added sample trouser products to existing Product Master');
      }
    }
  }, []);
  
  const { data: cuttingPlans = [] } = useGetCuttingPlansQuery();
  const { data: markerPlannings = [] } = useGetMarkerPlanningsQuery();
  const { data: layPlannings = [] } = useGetLayPlanningsQuery();
  const { data: fabricIssues = [] } = useGetFabricIssuesQuery();
  const { data: productions = [] } = useGetGarmentProductionsQuery();
  const { data: productionOperations = [] } = useGetProductionOperationsQuery();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: 'bg-gray-500',
      approved: 'bg-green-500',
      'in-cutting': 'bg-blue-500',
      'in-progress': 'bg-blue-500',
      completed: 'bg-green-600',
      issued: 'bg-orange-500',
      closed: 'bg-gray-600',
    };
    return colors[status] || 'bg-gray-500';
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Garment Production</h1>
          <p className="text-muted-foreground">
            Trouser Manufacturing & Production Management
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => navigate('/garment-production/mis-reports')}
            className="flex items-center gap-2"
          >
            <BarChart3 className="h-4 w-4" />
            MIS Reports
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cutting Plans</p>
                <p className="text-2xl font-bold">{cuttingPlans.length}</p>
              </div>
              <Scissors className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Marker Plans</p>
                <p className="text-2xl font-bold">{markerPlannings.length}</p>
              </div>
              <Ruler className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Lay Plans</p>
                <p className="text-2xl font-bold">{layPlannings.length}</p>
              </div>
              <Layers className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Fabric Issues</p>
                <p className="text-2xl font-bold">{fabricIssues.length}</p>
              </div>
              <FileText className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Productions</p>
                <p className="text-2xl font-bold">{productions.length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-indigo-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different modules */}
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="cutting" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="cutting">Cutting Plans</TabsTrigger>
              <TabsTrigger value="marker">Marker Planning</TabsTrigger>
              <TabsTrigger value="lay">Lay Planning</TabsTrigger>
              <TabsTrigger value="fabric">Fabric Issue</TabsTrigger>
              <TabsTrigger value="production">Production</TabsTrigger>
            </TabsList>

            {/* Cutting Plans */}
            <TabsContent value="cutting" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Cutting Plans</h3>
                <Button onClick={() => navigate('/garment-production/cutting-plan/new')}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Cutting Plan
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium">Plan No</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Style</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Color</th>
                      <th className="px-4 py-3 text-right text-xs font-medium">Total Pieces</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {cuttingPlans.map((plan) => (
                      <tr key={plan.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{plan.planNo}</td>
                        <td className="px-4 py-3">{new Date(plan.planDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3">{plan.styleName}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline">{plan.color}</Badge>
                        </td>
                        <td className="px-4 py-3 text-right">{plan.totalPieces}</td>
                        <td className="px-4 py-3 text-center">
                          <Badge className={getStatusColor(plan.status)}>
                            {plan.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/garment-production/cutting-plan/${plan.id}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/garment-production/cutting-plan/edit/${plan.id}`)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {cuttingPlans.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Scissors className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No cutting plans found</p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Marker Planning */}
            <TabsContent value="marker" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Marker Planning</h3>
                <Button onClick={() => navigate('/garment-production/marker-planning/new')}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Marker Plan
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium">Marker No</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Style</th>
                      <th className="px-4 py-3 text-right text-xs font-medium">Efficiency</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {markerPlannings.map((marker) => (
                      <tr key={marker.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{marker.markerNo}</td>
                        <td className="px-4 py-3">{new Date(marker.markerDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3">{marker.styleName}</td>
                        <td className="px-4 py-3 text-right">{marker.averageEfficiency.toFixed(2)}%</td>
                        <td className="px-4 py-3 text-center">
                          <Badge className={getStatusColor(marker.status)}>
                            {marker.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {markerPlannings.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Ruler className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No marker plans found</p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Lay Planning */}
            <TabsContent value="lay" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Lay Planning</h3>
                <Button onClick={() => navigate('/garment-production/lay-planning/new')}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Lay Plan
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium">Lay Plan No</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Style</th>
                      <th className="px-4 py-3 text-right text-xs font-medium">Total Pieces</th>
                      <th className="px-4 py-3 text-right text-xs font-medium">Total Plies</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {layPlannings.map((lay) => (
                      <tr key={lay.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{lay.layPlanNo}</td>
                        <td className="px-4 py-3">{new Date(lay.layPlanDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3">{lay.styleName}</td>
                        <td className="px-4 py-3 text-right">{lay.totalPieces}</td>
                        <td className="px-4 py-3 text-right">{lay.totalPlies}</td>
                        <td className="px-4 py-3 text-center">
                          <Badge className={getStatusColor(lay.status)}>
                            {lay.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {layPlannings.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Layers className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No lay plans found</p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Fabric Issue */}
            <TabsContent value="fabric" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Fabric Issue</h3>
                <Button onClick={() => navigate('/garment-production/fabric-issue/new')}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Fabric Issue
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium">Issue No</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Issued To</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Purpose</th>
                      <th className="px-4 py-3 text-right text-xs font-medium">Amount</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {fabricIssues.map((issue) => (
                      <tr key={issue.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{issue.issueNo}</td>
                        <td className="px-4 py-3">{new Date(issue.issueDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3">{issue.issuedTo}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline">{issue.purpose}</Badge>
                        </td>
                        <td className="px-4 py-3 text-right">₹{issue.totalAmount.toFixed(2)}</td>
                        <td className="px-4 py-3 text-center">
                          <Badge className={getStatusColor(issue.status)}>
                            {issue.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {fabricIssues.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No fabric issues found</p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Production */}
            <TabsContent value="production" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Production Entries</h3>
                <Button onClick={() => navigate('/garment-production/production/new')}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Production Entry
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium">Production No</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Style</th>
                      <th className="px-4 py-3 text-left text-xs font-medium">Operation</th>
                      <th className="px-4 py-3 text-right text-xs font-medium">Total Produced</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-xs font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {productions.map((prod) => (
                      <tr key={prod.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{prod.productionNo}</td>
                        <td className="px-4 py-3">{new Date(prod.productionDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3">{prod.styleName}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline">{prod.operation}</Badge>
                        </td>
                        <td className="px-4 py-3 text-right">{prod.totalProduced}</td>
                        <td className="px-4 py-3 text-center">
                          <Badge className={getStatusColor(prod.status)}>
                            {prod.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => navigate(`/garment-production/production/${prod.id}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => navigate(`/garment-production/production/edit/${prod.id}`)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {productions.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No production entries found</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Production Operations - Worker-wise Step Tracking */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-600" />
                Worker-wise Production Operations
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Track each step from cutting to packing - worker-wise operation tracking
              </p>
            </div>
            <Button onClick={() => navigate('/garment-production/production-operation/new')}>
              <Plus className="h-4 w-4 mr-2" />
              New Operation Entry
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium">Operation No</th>
                  <th className="px-4 py-3 text-left text-xs font-medium">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium">Cutting Plan</th>
                  <th className="px-4 py-3 text-left text-xs font-medium">Style</th>
                  <th className="px-4 py-3 text-right text-xs font-medium">Operations</th>
                  <th className="px-4 py-3 text-right text-xs font-medium">Workers</th>
                  <th className="px-4 py-3 text-right text-xs font-medium">Progress</th>
                  <th className="px-4 py-3 text-center text-xs font-medium">Status</th>
                  <th className="px-4 py-3 text-center text-xs font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {productionOperations.map((op) => (
                  <tr key={op.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{op.operationNo}</td>
                    <td className="px-4 py-3">{new Date(op.operationDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3">{op.cuttingPlanNo}</td>
                    <td className="px-4 py-3">{op.styleName}</td>
                    <td className="px-4 py-3 text-right">{op.totalOperations}</td>
                    <td className="px-4 py-3 text-right">{op.totalWorkers}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              op.progressPercentage === 100 ? 'bg-green-600' : 'bg-blue-600'
                            }`}
                            style={{ width: `${op.progressPercentage}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium w-12 text-right">
                          {op.progressPercentage.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Badge className={getStatusColor(op.status)}>
                        {op.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(`/garment-production/production-operation/${op.id}`)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(`/garment-production/production-operation/edit/${op.id}`)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {productionOperations.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Settings className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No production operations found</p>
                <p className="text-sm mt-2">Start by creating a production operation to track worker-wise steps</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}