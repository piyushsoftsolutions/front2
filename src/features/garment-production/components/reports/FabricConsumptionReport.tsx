import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../../components/ui/table';
import { Badge } from '../../../../components/ui/badge';
import { Calendar, Download, Filter, TrendingDown, TrendingUp, AlertCircle } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface FabricConsumptionData {
  fabricId: string;
  fabricName: string;
  fabricCode: string;
  color: string;
  planned: number;
  actual: number;
  wastage: number;
  wastagePercentage: number;
  efficiency: number;
  cost: number;
  totalValue: number;
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export function FabricConsumptionReport() {
  const [dateFrom, setDateFrom] = useState('2024-11-01');
  const [dateTo, setDateTo] = useState('2024-11-30');
  const [filterFabric, setFilterFabric] = useState('all');
  const [filterColor, setFilterColor] = useState('all');

  // Load data from localStorage
  const cuttingPlans = useMemo(() => {
    const stored = localStorage.getItem('cutting_plans');
    return stored ? JSON.parse(stored) : [];
  }, []);

  const productionEntries = useMemo(() => {
    const stored = localStorage.getItem('garment_productions');
    return stored ? JSON.parse(stored) : [];
  }, []);

  const fabrics = useMemo(() => {
    const stored = localStorage.getItem('garment_fabrics');
    return stored ? JSON.parse(stored) : [];
  }, []);

  // Calculate fabric consumption data
  const consumptionData = useMemo<FabricConsumptionData[]>(() => {
    const fabricMap = new Map<string, FabricConsumptionData>();

    cuttingPlans.forEach((plan: any) => {
      const key = `${plan.fabricId}-${plan.color}`;
      const fabric = fabrics.find((f: any) => f.id === plan.fabricId);
      
      if (!fabricMap.has(key)) {
        fabricMap.set(key, {
          fabricId: plan.fabricId,
          fabricName: plan.fabricName,
          fabricCode: fabric?.fabricCode || 'N/A',
          color: plan.color,
          planned: 0,
          actual: 0,
          wastage: 0,
          wastagePercentage: 0,
          efficiency: 0,
          cost: fabric?.rate || 0,
          totalValue: 0,
        });
      }

      const data = fabricMap.get(key)!;
      data.planned += plan.requiredFabric || 0;
    });

    // Add actual consumption from production entries
    productionEntries.forEach((entry: any) => {
      const key = `${entry.fabricId}-${entry.color}`;
      if (fabricMap.has(key)) {
        const data = fabricMap.get(key)!;
        // Estimate actual fabric used (this would come from fabric issue records in real scenario)
        const actualFabric = (entry.totalProduced * 1.65); // Average 1.65m per trouser
        data.actual += actualFabric;
      }
    });

    // Calculate wastage and efficiency
    fabricMap.forEach((data) => {
      data.wastage = data.actual - data.planned;
      data.wastagePercentage = data.planned > 0 ? (data.wastage / data.planned) * 100 : 0;
      data.efficiency = data.planned > 0 ? ((data.planned / data.actual) * 100) : 0;
      data.totalValue = data.actual * data.cost;
    });

    return Array.from(fabricMap.values());
  }, [cuttingPlans, productionEntries, fabrics]);

  // Filter data
  const filteredData = useMemo(() => {
    return consumptionData.filter(item => {
      if (filterFabric !== 'all' && item.fabricId !== filterFabric) return false;
      if (filterColor !== 'all' && item.color !== filterColor) return false;
      return true;
    });
  }, [consumptionData, filterFabric, filterColor]);

  // Summary statistics
  const summary = useMemo(() => {
    const totalPlanned = filteredData.reduce((sum, item) => sum + item.planned, 0);
    const totalActual = filteredData.reduce((sum, item) => sum + item.actual, 0);
    const totalWastage = filteredData.reduce((sum, item) => sum + item.wastage, 0);
    const totalValue = filteredData.reduce((sum, item) => sum + item.totalValue, 0);
    const avgEfficiency = filteredData.length > 0 
      ? filteredData.reduce((sum, item) => sum + item.efficiency, 0) / filteredData.length 
      : 0;

    return {
      totalPlanned,
      totalActual,
      totalWastage,
      wastagePercentage: totalPlanned > 0 ? (totalWastage / totalPlanned) * 100 : 0,
      totalValue,
      avgEfficiency,
    };
  }, [filteredData]);

  // Chart data
  const chartData = useMemo(() => {
    return filteredData.map(item => ({
      name: `${item.fabricCode} ${item.color}`,
      planned: item.planned,
      actual: item.actual,
      wastage: item.wastage,
    }));
  }, [filteredData]);

  const efficiencyData = useMemo(() => {
    return filteredData.map(item => ({
      name: `${item.fabricCode} ${item.color}`,
      efficiency: item.efficiency,
    }));
  }, [filteredData]);

  const valueDistribution = useMemo(() => {
    return filteredData.map(item => ({
      name: `${item.fabricCode} ${item.color}`,
      value: item.totalValue,
    }));
  }, [filteredData]);

  const uniqueFabrics = useMemo(() => {
    return Array.from(new Set(consumptionData.map(item => item.fabricId)))
      .map(id => consumptionData.find(item => item.fabricId === id)!);
  }, [consumptionData]);

  const uniqueColors = useMemo(() => {
    return Array.from(new Set(consumptionData.map(item => item.color)));
  }, [consumptionData]);

  const exportToCSV = () => {
    const headers = ['Fabric Code', 'Fabric Name', 'Color', 'Planned (m)', 'Actual (m)', 'Wastage (m)', 'Wastage %', 'Efficiency %', 'Rate', 'Total Value'];
    const rows = filteredData.map(item => [
      item.fabricCode,
      item.fabricName,
      item.color,
      item.planned.toFixed(2),
      item.actual.toFixed(2),
      item.wastage.toFixed(2),
      item.wastagePercentage.toFixed(2),
      item.efficiency.toFixed(2),
      item.cost.toFixed(2),
      item.totalValue.toFixed(2),
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fabric-consumption-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-saffron-600">Fabric Consumption Analysis</h2>
          <p className="text-neutral-600">Track fabric usage, wastage, and efficiency metrics</p>
        </div>
        <Button onClick={exportToCSV} className="bg-saffron-600 hover:bg-saffron-700">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-saffron-200 bg-gradient-to-br from-white to-saffron-50">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-saffron-600" />
            <CardTitle className="text-emerald-700">Filters</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label>Date From</Label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div>
              <Label>Date To</Label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
            <div>
              <Label>Fabric</Label>
              <Select value={filterFabric} onValueChange={setFilterFabric}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fabrics</SelectItem>
                  {uniqueFabrics.map(fabric => (
                    <SelectItem key={fabric.fabricId} value={fabric.fabricId}>
                      {fabric.fabricCode} - {fabric.fabricName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Color</Label>
              <Select value={filterColor} onValueChange={setFilterColor}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Colors</SelectItem>
                  {uniqueColors.map(color => (
                    <SelectItem key={color} value={color}>
                      {color}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Total Planned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">{summary.totalPlanned.toFixed(2)}</div>
            <p className="text-xs text-neutral-500">meters</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Total Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">{summary.totalActual.toFixed(2)}</div>
            <p className="text-xs text-neutral-500">meters</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Total Wastage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">{summary.totalWastage.toFixed(2)}</div>
            <p className="text-xs text-neutral-500">meters</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Wastage %</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-2xl text-orange-600">{summary.wastagePercentage.toFixed(1)}%</span>
              {summary.wastagePercentage > 10 && <AlertCircle className="h-4 w-4 text-red-500" />}
            </div>
            <p className="text-xs text-neutral-500">of planned</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Avg Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-2xl text-purple-600">{summary.avgEfficiency.toFixed(1)}%</span>
              {summary.avgEfficiency > 95 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
            </div>
            <p className="text-xs text-neutral-500">utilization</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">₹{summary.totalValue.toFixed(2)}</div>
            <p className="text-xs text-neutral-500">fabric cost</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Planned vs Actual Consumption</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis label={{ value: 'Meters', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="planned" fill="#3b82f6" name="Planned" />
                <Bar dataKey="actual" fill="#10b981" name="Actual" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Fabric Efficiency %</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={efficiencyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis label={{ value: 'Efficiency %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="efficiency" stroke="#8b5cf6" strokeWidth={2} name="Efficiency %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Fabric Wastage Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis label={{ value: 'Wastage (m)', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="wastage" fill="#ef4444" name="Wastage (meters)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Cost Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={valueDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ₹${entry.value.toFixed(0)}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {valueDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Detailed Fabric Consumption</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-saffron-50">
                  <TableHead>Fabric Code</TableHead>
                  <TableHead>Fabric Name</TableHead>
                  <TableHead>Color</TableHead>
                  <TableHead className="text-right">Planned (m)</TableHead>
                  <TableHead className="text-right">Actual (m)</TableHead>
                  <TableHead className="text-right">Wastage (m)</TableHead>
                  <TableHead className="text-right">Wastage %</TableHead>
                  <TableHead className="text-right">Efficiency %</TableHead>
                  <TableHead className="text-right">Rate (₹)</TableHead>
                  <TableHead className="text-right">Total Value (₹)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item, index) => (
                  <TableRow key={index} className="hover:bg-saffron-50/50">
                    <TableCell>{item.fabricCode}</TableCell>
                    <TableCell>{item.fabricName}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-white">
                        {item.color}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{item.planned.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{item.actual.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <span className={item.wastage > 0 ? 'text-red-600' : 'text-green-600'}>
                        {item.wastage.toFixed(2)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge 
                        variant={item.wastagePercentage > 10 ? 'destructive' : 'default'}
                        className={item.wastagePercentage > 10 ? '' : 'bg-green-600'}
                      >
                        {item.wastagePercentage.toFixed(2)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge 
                        variant={item.efficiency < 90 ? 'destructive' : 'default'}
                        className={item.efficiency < 90 ? '' : 'bg-green-600'}
                      >
                        {item.efficiency.toFixed(2)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">₹{item.cost.toFixed(2)}</TableCell>
                    <TableCell className="text-right text-emerald-700">
                      ₹{item.totalValue.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
                {filteredData.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center text-neutral-500">
                      No data available for selected filters
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
