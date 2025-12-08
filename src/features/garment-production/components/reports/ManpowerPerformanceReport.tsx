import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../../components/ui/table';
import { Badge } from '../../../../components/ui/badge';
import { Download, Filter, TrendingUp, Users, Award, DollarSign } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface WorkerPerformance {
  workerId: string;
  workerName: string;
  workerCode: string;
  operation: string;
  totalPieces: number;
  totalAmount: number;
  avgRate: number;
  productionDays: number;
  avgPiecesPerDay: number;
  efficiency: number;
  qualityRating?: string;
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

export function ManpowerPerformanceReport() {
  const [dateFrom, setDateFrom] = useState('2024-11-01');
  const [dateTo, setDateTo] = useState('2024-11-30');
  const [filterOperation, setFilterOperation] = useState('all');
  const [filterWorker, setFilterWorker] = useState('all');

  // Load data from localStorage
  const productionEntries = useMemo(() => {
    const stored = localStorage.getItem('garment_productions');
    return stored ? JSON.parse(stored) : [];
  }, []);

  // Calculate worker performance data
  const performanceData = useMemo<WorkerPerformance[]>(() => {
    const workerMap = new Map<string, WorkerPerformance>();

    productionEntries.forEach((entry: any) => {
      entry.workerProduction?.forEach((worker: any) => {
        const key = `${worker.workerId}-${worker.operation}`;
        
        if (!workerMap.has(key)) {
          workerMap.set(key, {
            workerId: worker.workerId,
            workerName: worker.workerName,
            workerCode: worker.workerCode || 'N/A',
            operation: worker.operation,
            totalPieces: 0,
            totalAmount: 0,
            avgRate: 0,
            productionDays: 0,
            avgPiecesPerDay: 0,
            efficiency: 0,
            qualityRating: undefined,
          });
        }

        const performance = workerMap.get(key)!;
        performance.totalPieces += worker.totalPieces;
        performance.totalAmount += worker.amount;
        performance.productionDays += 1;
      });
    });

    // Calculate averages and efficiency
    workerMap.forEach((performance) => {
      performance.avgRate = performance.totalPieces > 0 
        ? performance.totalAmount / performance.totalPieces 
        : 0;
      performance.avgPiecesPerDay = performance.productionDays > 0 
        ? performance.totalPieces / performance.productionDays 
        : 0;
      
      // Calculate efficiency based on pieces per day (benchmark: 200 pieces/day for sewing)
      const benchmark = performance.operation === 'sewing' ? 200 : 
                       performance.operation === 'cutting' ? 150 : 
                       performance.operation === 'finishing' ? 250 : 200;
      performance.efficiency = (performance.avgPiecesPerDay / benchmark) * 100;
      
      // Assign quality rating based on efficiency
      if (performance.efficiency >= 100) performance.qualityRating = 'Excellent';
      else if (performance.efficiency >= 85) performance.qualityRating = 'Good';
      else if (performance.efficiency >= 70) performance.qualityRating = 'Average';
      else performance.qualityRating = 'Needs Improvement';
    });

    return Array.from(workerMap.values());
  }, [productionEntries]);

  // Filter data
  const filteredData = useMemo(() => {
    return performanceData.filter(item => {
      if (filterOperation !== 'all' && item.operation !== filterOperation) return false;
      if (filterWorker !== 'all' && item.workerId !== filterWorker) return false;
      return true;
    });
  }, [performanceData, filterOperation, filterWorker]);

  // Summary statistics
  const summary = useMemo(() => {
    const totalWorkers = new Set(filteredData.map(item => item.workerId)).size;
    const totalPieces = filteredData.reduce((sum, item) => sum + item.totalPieces, 0);
    const totalAmount = filteredData.reduce((sum, item) => sum + item.totalAmount, 0);
    const avgEfficiency = filteredData.length > 0 
      ? filteredData.reduce((sum, item) => sum + item.efficiency, 0) / filteredData.length 
      : 0;
    const topPerformer = filteredData.reduce((max, item) => 
      item.totalPieces > max.totalPieces ? item : max, 
      filteredData[0] || { workerName: 'N/A', totalPieces: 0 }
    );

    return {
      totalWorkers,
      totalPieces,
      totalAmount,
      avgEfficiency,
      topPerformer,
      avgPiecesPerWorker: totalWorkers > 0 ? totalPieces / totalWorkers : 0,
    };
  }, [filteredData]);

  // Chart data
  const topWorkersData = useMemo(() => {
    return filteredData
      .sort((a, b) => b.totalPieces - a.totalPieces)
      .slice(0, 10)
      .map(item => ({
        name: item.workerCode || item.workerName,
        pieces: item.totalPieces,
        amount: item.totalAmount,
      }));
  }, [filteredData]);

  const efficiencyData = useMemo(() => {
    return filteredData
      .sort((a, b) => b.efficiency - a.efficiency)
      .slice(0, 10)
      .map(item => ({
        name: item.workerCode || item.workerName,
        efficiency: item.efficiency,
      }));
  }, [filteredData]);

  const operationDistribution = useMemo(() => {
    const opMap = new Map<string, number>();
    filteredData.forEach(item => {
      opMap.set(item.operation, (opMap.get(item.operation) || 0) + item.totalPieces);
    });
    return Array.from(opMap.entries()).map(([name, value]) => ({ name, value }));
  }, [filteredData]);

  const earningsDistribution = useMemo(() => {
    return filteredData
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, 8)
      .map(item => ({
        name: item.workerCode || item.workerName,
        amount: item.totalAmount,
      }));
  }, [filteredData]);

  const uniqueOperations = useMemo(() => {
    return Array.from(new Set(performanceData.map(item => item.operation)));
  }, [performanceData]);

  const uniqueWorkers = useMemo(() => {
    const workerMap = new Map<string, WorkerPerformance>();
    performanceData.forEach(item => {
      if (!workerMap.has(item.workerId)) {
        workerMap.set(item.workerId, item);
      }
    });
    return Array.from(workerMap.values());
  }, [performanceData]);

  const exportToCSV = () => {
    const headers = ['Worker Code', 'Worker Name', 'Operation', 'Total Pieces', 'Total Amount', 'Avg Rate', 'Production Days', 'Avg Pieces/Day', 'Efficiency %', 'Rating'];
    const rows = filteredData.map(item => [
      item.workerCode,
      item.workerName,
      item.operation,
      item.totalPieces,
      item.totalAmount.toFixed(2),
      item.avgRate.toFixed(2),
      item.productionDays,
      item.avgPiecesPerDay.toFixed(2),
      item.efficiency.toFixed(2),
      item.qualityRating || 'N/A',
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `manpower-performance-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getRatingColor = (rating?: string) => {
    switch (rating) {
      case 'Excellent': return 'bg-green-600';
      case 'Good': return 'bg-blue-600';
      case 'Average': return 'bg-yellow-600';
      case 'Needs Improvement': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-saffron-600">Manpower Performance Analysis</h2>
          <p className="text-neutral-600">Track worker productivity, efficiency, and earnings</p>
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
              <Label>Operation</Label>
              <Select value={filterOperation} onValueChange={setFilterOperation}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Operations</SelectItem>
                  {uniqueOperations.map(op => (
                    <SelectItem key={op} value={op}>
                      {op.charAt(0).toUpperCase() + op.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Worker</Label>
              <Select value={filterWorker} onValueChange={setFilterWorker}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Workers</SelectItem>
                  {uniqueWorkers.map(worker => (
                    <SelectItem key={worker.workerId} value={worker.workerId}>
                      {worker.workerCode} - {worker.workerName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Workers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">{summary.totalWorkers}</div>
            <p className="text-xs text-neutral-500">active workers</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Total Pieces</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">{summary.totalPieces.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">produced</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Total Earnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">₹{summary.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">labor cost</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Avg Pieces/Worker</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">{summary.avgPiecesPerWorker.toFixed(0)}</div>
            <p className="text-xs text-neutral-500">per worker</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-pink-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Avg Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-pink-600">{summary.avgEfficiency.toFixed(1)}%</div>
            <p className="text-xs text-neutral-500">performance</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <Award className="h-4 w-4" />
              Top Performer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-yellow-700 truncate">{summary.topPerformer.workerName}</div>
            <p className="text-xs text-neutral-500">{summary.topPerformer.totalPieces} pieces</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Top 10 Workers by Production</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topWorkersData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="pieces" fill="#3b82f6" name="Pieces Produced" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Top 10 Workers by Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={efficiencyData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="efficiency" fill="#10b981" name="Efficiency %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Production by Operation</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={operationDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {operationDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Top Earners</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={earningsDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis label={{ value: 'Amount (₹)', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="amount" fill="#8b5cf6" name="Total Earnings (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Detailed Worker Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-saffron-50">
                  <TableHead>Worker Code</TableHead>
                  <TableHead>Worker Name</TableHead>
                  <TableHead>Operation</TableHead>
                  <TableHead className="text-right">Total Pieces</TableHead>
                  <TableHead className="text-right">Prod. Days</TableHead>
                  <TableHead className="text-right">Avg Pieces/Day</TableHead>
                  <TableHead className="text-right">Avg Rate (₹)</TableHead>
                  <TableHead className="text-right">Total Earnings (₹)</TableHead>
                  <TableHead className="text-right">Efficiency %</TableHead>
                  <TableHead>Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData
                  .sort((a, b) => b.totalPieces - a.totalPieces)
                  .map((item, index) => (
                  <TableRow key={index} className="hover:bg-saffron-50/50">
                    <TableCell>{item.workerCode}</TableCell>
                    <TableCell>{item.workerName}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-white">
                        {item.operation}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-emerald-700">
                      {item.totalPieces.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">{item.productionDays}</TableCell>
                    <TableCell className="text-right">{item.avgPiecesPerDay.toFixed(0)}</TableCell>
                    <TableCell className="text-right">₹{item.avgRate.toFixed(2)}</TableCell>
                    <TableCell className="text-right text-emerald-700">
                      ₹{item.totalAmount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge 
                        className={
                          item.efficiency >= 100 ? 'bg-green-600' :
                          item.efficiency >= 85 ? 'bg-blue-600' :
                          item.efficiency >= 70 ? 'bg-yellow-600' :
                          'bg-red-600'
                        }
                      >
                        {item.efficiency.toFixed(1)}%
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getRatingColor(item.qualityRating)}>
                        {item.qualityRating}
                      </Badge>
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
