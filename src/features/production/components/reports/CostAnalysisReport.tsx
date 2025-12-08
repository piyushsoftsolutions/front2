import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Badge } from '../../../../components/ui/badge';
import { Download, DollarSign, TrendingUp, Percent } from 'lucide-react';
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
  AreaChart,
  Area,
} from 'recharts';

interface CostData {
  productionNo: string;
  productionDate: string;
  batchNo: string;
  product: string;
  rawMaterialCost: number;
  laborCost: number;
  overheadCost: number;
  totalProductionCost: number;
  finishedQty: number;
  costPerUnit: number;
  sellingPrice: number;
  marginPerUnit: number;
  marginPercentage: number;
}

export function CostAnalysisReport() {
  const [fromDate, setFromDate] = useState('2024-11-01');
  const [toDate, setToDate] = useState('2024-11-26');

  // Sample data
  const costData: CostData[] = useMemo(() => [
    {
      productionNo: 'PRD-001',
      productionDate: '2024-11-20',
      batchNo: 'B001',
      product: 'Toor Dal',
      rawMaterialCost: 85000,
      laborCost: 5000,
      overheadCost: 3000,
      totalProductionCost: 93000,
      finishedQty: 900,
      costPerUnit: 103.33,
      sellingPrice: 120,
      marginPerUnit: 16.67,
      marginPercentage: 13.89,
    },
    {
      productionNo: 'PRD-002',
      productionDate: '2024-11-21',
      batchNo: 'B002',
      product: 'Moong Dal',
      rawMaterialCost: 95000,
      laborCost: 5500,
      overheadCost: 3500,
      totalProductionCost: 104000,
      finishedQty: 850,
      costPerUnit: 122.35,
      sellingPrice: 140,
      marginPerUnit: 17.65,
      marginPercentage: 12.60,
    },
    {
      productionNo: 'PRD-003',
      productionDate: '2024-11-22',
      batchNo: 'B003',
      product: 'Toor Dal',
      rawMaterialCost: 86000,
      laborCost: 4800,
      overheadCost: 2900,
      totalProductionCost: 93700,
      finishedQty: 920,
      costPerUnit: 101.85,
      sellingPrice: 120,
      marginPerUnit: 18.15,
      marginPercentage: 15.13,
    },
    {
      productionNo: 'PRD-004',
      productionDate: '2024-11-23',
      batchNo: 'B004',
      product: 'Chana Dal',
      rawMaterialCost: 88000,
      laborCost: 5200,
      overheadCost: 3100,
      totalProductionCost: 96300,
      finishedQty: 880,
      costPerUnit: 109.43,
      sellingPrice: 125,
      marginPerUnit: 15.57,
      marginPercentage: 12.46,
    },
    {
      productionNo: 'PRD-005',
      productionDate: '2024-11-24',
      batchNo: 'B005',
      product: 'Moong Dal',
      rawMaterialCost: 96000,
      laborCost: 5600,
      overheadCost: 3600,
      totalProductionCost: 105200,
      finishedQty: 870,
      costPerUnit: 120.92,
      sellingPrice: 140,
      marginPerUnit: 19.08,
      marginPercentage: 13.63,
    },
    {
      productionNo: 'PRD-006',
      productionDate: '2024-11-25',
      batchNo: 'B006',
      product: 'Urad Dal',
      rawMaterialCost: 105000,
      laborCost: 6000,
      overheadCost: 4000,
      totalProductionCost: 115000,
      finishedQty: 860,
      costPerUnit: 133.72,
      sellingPrice: 160,
      marginPerUnit: 26.28,
      marginPercentage: 16.42,
    },
    {
      productionNo: 'PRD-007',
      productionDate: '2024-11-26',
      batchNo: 'B007',
      product: 'Toor Dal',
      rawMaterialCost: 85500,
      laborCost: 4900,
      overheadCost: 2950,
      totalProductionCost: 93350,
      finishedQty: 910,
      costPerUnit: 102.58,
      sellingPrice: 120,
      marginPerUnit: 17.42,
      marginPercentage: 14.52,
    },
  ], []);

  // Filter data
  const filteredData = useMemo(() => {
    return costData.filter((item) => {
      return item.productionDate >= fromDate && item.productionDate <= toDate;
    });
  }, [costData, fromDate, toDate]);

  // Summary calculations
  const summary = useMemo(() => {
    const totalBatches = filteredData.length;
    const totalRawMaterialCost = filteredData.reduce((sum, item) => sum + item.rawMaterialCost, 0);
    const totalLaborCost = filteredData.reduce((sum, item) => sum + item.laborCost, 0);
    const totalOverheadCost = filteredData.reduce((sum, item) => sum + item.overheadCost, 0);
    const totalProductionCost = filteredData.reduce((sum, item) => sum + item.totalProductionCost, 0);
    const totalFinishedQty = filteredData.reduce((sum, item) => sum + item.finishedQty, 0);
    const avgCostPerUnit = totalFinishedQty > 0 ? totalProductionCost / totalFinishedQty : 0;
    const totalRevenue = filteredData.reduce((sum, item) => sum + (item.finishedQty * item.sellingPrice), 0);
    const totalMargin = totalRevenue - totalProductionCost;
    const avgMarginPercentage = totalRevenue > 0 ? (totalMargin / totalRevenue) * 100 : 0;

    return {
      totalBatches,
      totalRawMaterialCost,
      totalLaborCost,
      totalOverheadCost,
      totalProductionCost,
      totalFinishedQty,
      avgCostPerUnit,
      totalRevenue,
      totalMargin,
      avgMarginPercentage,
      rawMaterialPercentage: totalProductionCost > 0 ? (totalRawMaterialCost / totalProductionCost) * 100 : 0,
      laborPercentage: totalProductionCost > 0 ? (totalLaborCost / totalProductionCost) * 100 : 0,
      overheadPercentage: totalProductionCost > 0 ? (totalOverheadCost / totalProductionCost) * 100 : 0,
    };
  }, [filteredData]);

  // Cost breakdown chart data
  const costBreakdownData = [
    { name: 'Raw Materials', value: summary.totalRawMaterialCost, percentage: summary.rawMaterialPercentage },
    { name: 'Labor', value: summary.totalLaborCost, percentage: summary.laborPercentage },
    { name: 'Overhead', value: summary.totalOverheadCost, percentage: summary.overheadPercentage },
  ];

  // Cost trend data
  const costTrendData = useMemo(() => {
    return filteredData.map((item) => ({
      date: new Date(item.productionDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      raw: item.rawMaterialCost,
      labor: item.laborCost,
      overhead: item.overheadCost,
      total: item.totalProductionCost,
    }));
  }, [filteredData]);

  // Margin trend data
  const marginTrendData = useMemo(() => {
    return filteredData.map((item) => ({
      date: new Date(item.productionDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      marginPercentage: item.marginPercentage,
      batch: item.batchNo,
    }));
  }, [filteredData]);

  const COLORS = ['#f97316', '#10b981', '#3b82f6', '#8b5cf6'];

  const exportToCSV = () => {
    const headers = [
      'Production No', 'Date', 'Batch', 'Product', 'Raw Material Cost', 
      'Labor Cost', 'Overhead Cost', 'Total Cost', 'Finished Qty', 
      'Cost Per Unit', 'Selling Price', 'Margin Per Unit', 'Margin %'
    ];

    const rows = filteredData.map((item) => [
      item.productionNo,
      item.productionDate,
      item.batchNo,
      item.product,
      item.rawMaterialCost.toFixed(2),
      item.laborCost.toFixed(2),
      item.overheadCost.toFixed(2),
      item.totalProductionCost.toFixed(2),
      item.finishedQty,
      item.costPerUnit.toFixed(2),
      item.sellingPrice.toFixed(2),
      item.marginPerUnit.toFixed(2),
      item.marginPercentage.toFixed(2),
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cost-analysis-${fromDate}-to-${toDate}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <div className="flex items-end">
              <Button onClick={exportToCSV} className="w-full bg-emerald-600 hover:bg-emerald-700">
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
                <p className="text-sm text-neutral-600">Total Production Cost</p>
                <p className="text-2xl text-emerald-700">
                  ₹{(summary.totalProductionCost / 100000).toFixed(2)}L
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <DollarSign className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Avg Cost Per Unit</p>
                <p className="text-2xl text-emerald-700">₹{summary.avgCostPerUnit.toFixed(2)}</p>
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
                <p className="text-sm text-neutral-600">Total Margin</p>
                <p className="text-2xl text-emerald-700">
                  ₹{(summary.totalMargin / 100000).toFixed(2)}L
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Avg Margin %</p>
                <p className="text-2xl text-emerald-700">
                  {summary.avgMarginPercentage.toFixed(2)}%
                </p>
                <Badge
                  className={
                    summary.avgMarginPercentage >= 15
                      ? 'bg-green-100 text-green-800'
                      : summary.avgMarginPercentage >= 10
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }
                >
                  {summary.avgMarginPercentage >= 15 ? 'Excellent' : summary.avgMarginPercentage >= 10 ? 'Good' : 'Low'}
                </Badge>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Percent className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cost Breakdown Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Cost Breakdown Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={costBreakdownData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.percentage.toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {costBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-neutral-600">Raw Materials</p>
                <p className="text-emerald-700">{summary.rawMaterialPercentage.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-neutral-600">Labor</p>
                <p className="text-emerald-700">{summary.laborPercentage.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-neutral-600">Overhead</p>
                <p className="text-emerald-700">{summary.overheadPercentage.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Margin Trend Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={marginTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="marginPercentage"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Margin %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Cost Components Trend */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Cost Components Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={costTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
              <Legend />
              <Area
                type="monotone"
                dataKey="raw"
                stackId="1"
                stroke="#f97316"
                fill="#f97316"
                name="Raw Materials"
              />
              <Area
                type="monotone"
                dataKey="labor"
                stackId="1"
                stroke="#10b981"
                fill="#10b981"
                name="Labor"
              />
              <Area
                type="monotone"
                dataKey="overhead"
                stackId="1"
                stroke="#3b82f6"
                fill="#3b82f6"
                name="Overhead"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Cost Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Detailed Cost Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-saffron-200 bg-saffron-50">
                  <th className="text-left py-3 px-4 text-emerald-700">Production No</th>
                  <th className="text-left py-3 px-4 text-emerald-700">Date</th>
                  <th className="text-left py-3 px-4 text-emerald-700">Product</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Raw Material</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Labor</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Overhead</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Total Cost</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Cost/Unit</th>
                  <th className="text-right py-3 px-4 text-emerald-700">Margin %</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, index) => (
                  <tr key={index} className="border-b border-saffron-100 hover:bg-saffron-50">
                    <td className="py-3 px-4 text-neutral-800">{item.productionNo}</td>
                    <td className="py-3 px-4 text-neutral-800">
                      {new Date(item.productionDate).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-neutral-800">{item.product}</td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      ₹{item.rawMaterialCost.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      ₹{item.laborCost.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      ₹{item.overheadCost.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      ₹{item.totalProductionCost.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right text-neutral-800">
                      ₹{item.costPerUnit.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={
                          item.marginPercentage >= 15
                            ? 'text-green-600'
                            : item.marginPercentage >= 10
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }
                      >
                        {item.marginPercentage.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-saffron-50 border-t-2 border-saffron-300">
                  <td colSpan={3} className="py-3 px-4 text-emerald-700">Total</td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    ₹{summary.totalRawMaterialCost.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    ₹{summary.totalLaborCost.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    ₹{summary.totalOverheadCost.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    ₹{summary.totalProductionCost.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    ₹{summary.avgCostPerUnit.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-700">
                    {summary.avgMarginPercentage.toFixed(2)}%
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
