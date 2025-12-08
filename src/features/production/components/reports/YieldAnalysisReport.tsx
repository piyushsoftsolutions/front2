import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Badge } from '../../../../components/ui/badge';
import { Download, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface YieldData {
  productionNo: string;
  productionDate: string;
  batchNo: string;
  finishedProduct: string;
  finishedQty: number;
  finishedUnit: string;
  finishedValue: number;
  rawMaterialsQty: number;
  rawMaterialsUnit: string;
  rawMaterialsCost: number;
  yieldPercentage: number;
  wastagePercentage: number;
  costPerUnit: number;
  supervisorName: string;
  shiftName: string;
}

export function YieldAnalysisReport() {
  const [fromDate, setFromDate] = useState('2024-11-01');
  const [toDate, setToDate] = useState('2024-11-26');
  const [selectedProduct, setSelectedProduct] = useState('all');

  // Sample data - In production, fetch from localStorage or API
  const yieldData: YieldData[] = useMemo(() => [
    {
      productionNo: 'PRD-001',
      productionDate: '2024-11-20',
      batchNo: 'B001',
      finishedProduct: 'Toor Dal',
      finishedQty: 900,
      finishedUnit: 'KG',
      finishedValue: 108000,
      rawMaterialsQty: 1000,
      rawMaterialsUnit: 'KG',
      rawMaterialsCost: 85000,
      yieldPercentage: 90.0,
      wastagePercentage: 10.0,
      costPerUnit: 94.44,
      supervisorName: 'Ramesh Kumar',
      shiftName: 'Day',
    },
    {
      productionNo: 'PRD-002',
      productionDate: '2024-11-21',
      batchNo: 'B002',
      finishedProduct: 'Moong Dal',
      finishedQty: 850,
      finishedUnit: 'KG',
      finishedValue: 119000,
      rawMaterialsQty: 1000,
      rawMaterialsUnit: 'KG',
      rawMaterialsCost: 95000,
      yieldPercentage: 85.0,
      wastagePercentage: 15.0,
      costPerUnit: 111.76,
      supervisorName: 'Suresh Patel',
      shiftName: 'Night',
    },
    {
      productionNo: 'PRD-003',
      productionDate: '2024-11-22',
      batchNo: 'B003',
      finishedProduct: 'Toor Dal',
      finishedQty: 920,
      finishedUnit: 'KG',
      finishedValue: 110400,
      rawMaterialsQty: 1000,
      rawMaterialsUnit: 'KG',
      rawMaterialsCost: 86000,
      yieldPercentage: 92.0,
      wastagePercentage: 8.0,
      costPerUnit: 93.48,
      supervisorName: 'Ramesh Kumar',
      shiftName: 'Day',
    },
    {
      productionNo: 'PRD-004',
      productionDate: '2024-11-23',
      batchNo: 'B004',
      finishedProduct: 'Chana Dal',
      finishedQty: 880,
      finishedUnit: 'KG',
      finishedValue: 105600,
      rawMaterialsQty: 1000,
      rawMaterialsUnit: 'KG',
      rawMaterialsCost: 88000,
      yieldPercentage: 88.0,
      wastagePercentage: 12.0,
      costPerUnit: 100.00,
      supervisorName: 'Mahesh Singh',
      shiftName: 'Day',
    },
    {
      productionNo: 'PRD-005',
      productionDate: '2024-11-24',
      batchNo: 'B005',
      finishedProduct: 'Moong Dal',
      finishedQty: 870,
      finishedUnit: 'KG',
      finishedValue: 121800,
      rawMaterialsQty: 1000,
      rawMaterialsUnit: 'KG',
      rawMaterialsCost: 96000,
      yieldPercentage: 87.0,
      wastagePercentage: 13.0,
      costPerUnit: 110.34,
      supervisorName: 'Suresh Patel',
      shiftName: 'Night',
    },
    {
      productionNo: 'PRD-006',
      productionDate: '2024-11-25',
      batchNo: 'B006',
      finishedProduct: 'Urad Dal',
      finishedQty: 860,
      finishedUnit: 'KG',
      finishedValue: 137600,
      rawMaterialsQty: 1000,
      rawMaterialsUnit: 'KG',
      rawMaterialsCost: 105000,
      yieldPercentage: 86.0,
      wastagePercentage: 14.0,
      costPerUnit: 122.09,
      supervisorName: 'Rajesh Verma',
      shiftName: 'Day',
    },
    {
      productionNo: 'PRD-007',
      productionDate: '2024-11-26',
      batchNo: 'B007',
      finishedProduct: 'Toor Dal',
      finishedQty: 910,
      finishedUnit: 'KG',
      finishedValue: 109200,
      rawMaterialsQty: 1000,
      rawMaterialsUnit: 'KG',
      rawMaterialsCost: 85500,
      yieldPercentage: 91.0,
      wastagePercentage: 9.0,
      costPerUnit: 93.96,
      supervisorName: 'Ramesh Kumar',
      shiftName: 'Day',
    },
  ], []);

  // Filter data
  const filteredData = useMemo(() => {
    return yieldData.filter((item) => {
      const dateMatch =
        item.productionDate >= fromDate && item.productionDate <= toDate;
      const productMatch =
        selectedProduct === 'all' || item.finishedProduct === selectedProduct;
      return dateMatch && productMatch;
    });
  }, [yieldData, fromDate, toDate, selectedProduct]);

  // Calculate summary metrics
  const summary = useMemo(() => {
    const totalBatches = filteredData.length;
    const totalRawMaterial = filteredData.reduce(
      (sum, item) => sum + item.rawMaterialsQty,
      0
    );
    const totalFinished = filteredData.reduce(
      (sum, item) => sum + item.finishedQty,
      0
    );
    const avgYield =
      totalBatches > 0
        ? filteredData.reduce((sum, item) => sum + item.yieldPercentage, 0) /
          totalBatches
        : 0;
    const avgWastage =
      totalBatches > 0
        ? filteredData.reduce((sum, item) => sum + item.wastagePercentage, 0) /
          totalBatches
        : 0;
    const totalRawCost = filteredData.reduce(
      (sum, item) => sum + item.rawMaterialsCost,
      0
    );
    const totalFinishedValue = filteredData.reduce(
      (sum, item) => sum + item.finishedValue,
      0
    );
    const avgCostPerUnit =
      totalFinished > 0 ? totalRawCost / totalFinished : 0;

    return {
      totalBatches,
      totalRawMaterial,
      totalFinished,
      avgYield,
      avgWastage,
      totalRawCost,
      totalFinishedValue,
      avgCostPerUnit,
      totalWastageQty: totalRawMaterial - totalFinished,
      conversionRatio: totalRawMaterial > 0 ? (totalFinished / totalRawMaterial) * 100 : 0,
    };
  }, [filteredData]);

  // Product-wise summary
  const productWiseSummary = useMemo(() => {
    const grouped = filteredData.reduce((acc, item) => {
      if (!acc[item.finishedProduct]) {
        acc[item.finishedProduct] = {
          product: item.finishedProduct,
          batches: 0,
          totalRawQty: 0,
          totalFinishedQty: 0,
          totalRawCost: 0,
          totalFinishedValue: 0,
        };
      }
      acc[item.finishedProduct].batches++;
      acc[item.finishedProduct].totalRawQty += item.rawMaterialsQty;
      acc[item.finishedProduct].totalFinishedQty += item.finishedQty;
      acc[item.finishedProduct].totalRawCost += item.rawMaterialsCost;
      acc[item.finishedProduct].totalFinishedValue += item.finishedValue;
      return acc;
    }, {} as Record<string, any>);

    return Object.values(grouped).map((item: any) => ({
      ...item,
      avgYield: item.totalRawQty > 0 ? (item.totalFinishedQty / item.totalRawQty) * 100 : 0,
      wastageQty: item.totalRawQty - item.totalFinishedQty,
      wastagePercentage: item.totalRawQty > 0 ? ((item.totalRawQty - item.totalFinishedQty) / item.totalRawQty) * 100 : 0,
      costPerUnit: item.totalFinishedQty > 0 ? item.totalRawCost / item.totalFinishedQty : 0,
    }));
  }, [filteredData]);

  // Chart data
  const yieldTrendData = useMemo(() => {
    return filteredData.map((item) => ({
      date: new Date(item.productionDate).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
      }),
      yield: item.yieldPercentage,
      wastage: item.wastagePercentage,
      batch: item.batchNo,
    }));
  }, [filteredData]);

  const productYieldData = useMemo(() => {
    return productWiseSummary.map((item) => ({
      name: item.product,
      yield: parseFloat(item.avgYield.toFixed(2)),
      wastage: parseFloat(item.wastagePercentage.toFixed(2)),
    }));
  }, [productWiseSummary]);

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6'];

  // Export to CSV
  const exportToCSV = () => {
    const headers = [
      'Production No',
      'Date',
      'Batch No',
      'Product',
      'Raw Material (KG)',
      'Finished Product (KG)',
      'Yield %',
      'Wastage %',
      'Raw Material Cost',
      'Finished Value',
      'Cost Per Unit',
      'Supervisor',
      'Shift',
    ];

    const rows = filteredData.map((item) => [
      item.productionNo,
      item.productionDate,
      item.batchNo,
      item.finishedProduct,
      item.rawMaterialsQty,
      item.finishedQty,
      item.yieldPercentage.toFixed(2),
      item.wastagePercentage.toFixed(2),
      item.rawMaterialsCost.toFixed(2),
      item.finishedValue.toFixed(2),
      item.costPerUnit.toFixed(2),
      item.supervisorName,
      item.shiftName,
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yield-analysis-${fromDate}-to-${toDate}.csv`;
    a.click();
  };

  const uniqueProducts = Array.from(new Set(yieldData.map((item) => item.finishedProduct)));

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label>From Date</Label>
              <Input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="border-saffron-200"
              />
            </div>
            <div>
              <Label>To Date</Label>
              <Input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="border-saffron-200"
              />
            </div>
            <div>
              <Label>Product</Label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-saffron-200 focus:outline-none focus:ring-2 focus:ring-saffron-500"
              >
                <option value="all">All Products</option>
                {uniqueProducts.map((product) => (
                  <option key={product} value={product}>
                    {product}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button
                onClick={exportToCSV}
                className="w-full bg-emerald-600 hover:bg-emerald-700"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-saffron-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Total Batches</p>
                <p className="text-2xl text-emerald-700">{summary.totalBatches}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Average Yield</p>
                <p className="text-2xl text-emerald-700">
                  {summary.avgYield.toFixed(2)}%
                </p>
                <Badge
                  className={
                    summary.avgYield >= 85
                      ? 'bg-green-100 text-green-800'
                      : summary.avgYield >= 80
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }
                >
                  {summary.avgYield >= 85 ? 'Good' : summary.avgYield >= 80 ? 'Average' : 'Low'}
                </Badge>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Average Wastage</p>
                <p className="text-2xl text-emerald-700">
                  {summary.avgWastage.toFixed(2)}%
                </p>
                <Badge
                  className={
                    summary.avgWastage <= 10
                      ? 'bg-green-100 text-green-800'
                      : summary.avgWastage <= 15
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }
                >
                  {summary.avgWastage <= 10 ? 'Good' : summary.avgWastage <= 15 ? 'Moderate' : 'High'}
                </Badge>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <TrendingDown className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Avg Cost Per Unit</p>
                <p className="text-2xl text-emerald-700">
                  ₹{summary.avgCostPerUnit.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <AlertCircle className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Yield Trend Chart */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Yield & Wastage Trend Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={yieldTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="yield"
                stroke="#10b981"
                strokeWidth={2}
                name="Yield %"
              />
              <Line
                type="monotone"
                dataKey="wastage"
                stroke="#f59e0b"
                strokeWidth={2}
                name="Wastage %"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Product-wise Yield Comparison */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Product-wise Yield Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={productYieldData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="yield" fill="#10b981" name="Yield %" />
              <Bar dataKey="wastage" fill="#f59e0b" name="Wastage %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Product-wise Summary Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Product-wise Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-saffron-200 bg-saffron-50">
                  <th className="text-left py-3 px-4 text-emerald-700">Product</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Batches</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Raw Material (KG)</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Finished (KG)</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Wastage (KG)</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Yield %</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Wastage %</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Cost/Unit</th>
                  <th className="text-center py-3 px-4 text-emerald-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {productWiseSummary.map((item, index) => (
                  <tr key={index} className="border-b border-saffron-100 hover:bg-saffron-50">
                    <td className="py-3 px-4 text-neutral-800">{item.product}</td>
                    <td className="py-3 px-4 text-right text-neutral-800">{item.batches}</td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      {item.totalRawQty.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      {item.totalFinishedQty.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right text-orange-600">
                      {item.wastageQty.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right text-green-600">
                      {item.avgYield.toFixed(2)}%
                    </td>
                    <td className="py-3 px-4 text-right text-orange-600">
                      {item.wastagePercentage.toFixed(2)}%
                    </td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      ₹{item.costPerUnit.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge
                        className={
                          item.avgYield >= 85
                            ? 'bg-green-100 text-green-800'
                            : item.avgYield >= 80
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }
                      >
                        {item.avgYield >= 85
                          ? 'Excellent'
                          : item.avgYield >= 80
                          ? 'Good'
                          : 'Needs Improvement'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-saffron-50 border-t-2 border-saffron-300">
                  <td className="py-3 px-4 text-emerald-700">Total</td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    {summary.totalBatches}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    {summary.totalRawMaterial.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    {summary.totalFinished.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    {summary.totalWastageQty.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    {summary.avgYield.toFixed(2)}%
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    {summary.avgWastage.toFixed(2)}%
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    ₹{summary.avgCostPerUnit.toFixed(2)}
                  </td>
                  <td className="py-3 px-4"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Batch Data */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Batch-wise Detailed Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-saffron-200 bg-saffron-50">
                  <th className="text-left py-3 px-4 text-emerald-700">Production No</th>
                  <th className="text-left py-3 px-4 text-emerald-700">Date</th>
                  <th className="text-left py-3 px-4 text-emerald-700">Batch</th>
                  <th className="text-left py-3 px-4 text-emerald-700">Product</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Raw (KG)</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Finished (KG)</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Yield %</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Wastage %</th>
                  <th className="text-left py-3 px-4 text-emerald-700">Supervisor</th>
                  <th className="text-left py-3 px-4 text-emerald-700">Shift</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, index) => (
                  <tr key={index} className="border-b border-saffron-100 hover:bg-saffron-50">
                    <td className="py-3 px-4 text-neutral-800">{item.productionNo}</td>
                    <td className="py-3 px-4 text-neutral-800">
                      {new Date(item.productionDate).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-neutral-800">{item.batchNo}</td>
                    <td className="py-3 px-4 text-neutral-800">{item.finishedProduct}</td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      {item.rawMaterialsQty}
                    </td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      {item.finishedQty}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={
                          item.yieldPercentage >= 85
                            ? 'text-green-600'
                            : item.yieldPercentage >= 80
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }
                      >
                        {item.yieldPercentage.toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={
                          item.wastagePercentage <= 10
                            ? 'text-green-600'
                            : item.wastagePercentage <= 15
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }
                      >
                        {item.wastagePercentage.toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-neutral-800">{item.supervisorName}</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-blue-100 text-blue-800">{item.shiftName}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
