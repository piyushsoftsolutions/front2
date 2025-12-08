import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../../components/ui/table';
import { Badge } from '../../../../components/ui/badge';
import { Download, Filter, AlertTriangle, XCircle, RefreshCw } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface MistakeAnalysis {
  styleId: string;
  styleName: string;
  operation: string;
  totalProduced: number;
  rejected: number;
  reworkRequired: number;
  approved: number;
  rejectionRate: number;
  reworkRate: number;
  totalLoss: number;
  costPerPiece: number;
  lossValue: number;
}

interface WorkerMistake {
  workerId: string;
  workerName: string;
  workerCode: string;
  operation: string;
  totalProduced: number;
  estimatedRejections: number;
  rejectionRate: number;
}

const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#10b981', '#3b82f6', '#8b5cf6'];

export function MistakesAnalysisReport() {
  const [dateFrom, setDateFrom] = useState('2024-11-01');
  const [dateTo, setDateTo] = useState('2024-11-30');
  const [filterStyle, setFilterStyle] = useState('all');
  const [filterOperation, setFilterOperation] = useState('all');

  // Load data from localStorage
  const productionEntries = useMemo(() => {
    const stored = localStorage.getItem('garment_productions');
    return stored ? JSON.parse(stored) : [];
  }, []);

  // Calculate mistake analysis data
  const mistakeData = useMemo<MistakeAnalysis[]>(() => {
    const dataMap = new Map<string, MistakeAnalysis>();

    productionEntries.forEach((entry: any) => {
      const key = `${entry.styleId}-${entry.operation}`;
      
      if (!dataMap.has(key)) {
        dataMap.set(key, {
          styleId: entry.styleId,
          styleName: entry.styleName,
          operation: entry.operation,
          totalProduced: 0,
          rejected: 0,
          reworkRequired: 0,
          approved: 0,
          rejectionRate: 0,
          reworkRate: 0,
          totalLoss: 0,
          costPerPiece: entry.costPerPiece || 0,
          lossValue: 0,
        });
      }

      const data = dataMap.get(key)!;
      data.totalProduced += entry.totalProduced || 0;
      data.rejected += entry.rejected || 0;
      data.reworkRequired += entry.reworkRequired || 0;
      data.approved += entry.approved || 0;
    });

    // Calculate rates and losses
    dataMap.forEach((data) => {
      data.rejectionRate = data.totalProduced > 0 
        ? (data.rejected / data.totalProduced) * 100 
        : 0;
      data.reworkRate = data.totalProduced > 0 
        ? (data.reworkRequired / data.totalProduced) * 100 
        : 0;
      data.totalLoss = data.rejected + data.reworkRequired;
      data.lossValue = data.totalLoss * data.costPerPiece;
    });

    return Array.from(dataMap.values());
  }, [productionEntries]);

  // Calculate worker-wise mistakes
  const workerMistakes = useMemo<WorkerMistake[]>(() => {
    const workerMap = new Map<string, WorkerMistake>();

    productionEntries.forEach((entry: any) => {
      const entryRejectionRate = entry.totalProduced > 0 
        ? (entry.rejected / entry.totalProduced) * 100 
        : 0;

      entry.workerProduction?.forEach((worker: any) => {
        const key = `${worker.workerId}-${worker.operation}`;
        
        if (!workerMap.has(key)) {
          workerMap.set(key, {
            workerId: worker.workerId,
            workerName: worker.workerName,
            workerCode: worker.workerCode || 'N/A',
            operation: worker.operation,
            totalProduced: 0,
            estimatedRejections: 0,
            rejectionRate: 0,
          });
        }

        const workerData = workerMap.get(key)!;
        workerData.totalProduced += worker.totalPieces;
        // Estimate worker's share of rejections based on their production share
        const workerShare = entry.totalProduced > 0 
          ? worker.totalPieces / entry.totalProduced 
          : 0;
        workerData.estimatedRejections += (entry.rejected || 0) * workerShare;
      });
    });

    // Calculate rejection rates
    workerMap.forEach((data) => {
      data.rejectionRate = data.totalProduced > 0 
        ? (data.estimatedRejections / data.totalProduced) * 100 
        : 0;
    });

    return Array.from(workerMap.values());
  }, [productionEntries]);

  // Filter data
  const filteredData = useMemo(() => {
    return mistakeData.filter(item => {
      if (filterStyle !== 'all' && item.styleId !== filterStyle) return false;
      if (filterOperation !== 'all' && item.operation !== filterOperation) return false;
      return true;
    });
  }, [mistakeData, filterStyle, filterOperation]);

  const filteredWorkerData = useMemo(() => {
    return workerMistakes.filter(item => {
      if (filterOperation !== 'all' && item.operation !== filterOperation) return false;
      return true;
    });
  }, [workerMistakes, filterOperation]);

  // Summary statistics
  const summary = useMemo(() => {
    const totalProduced = filteredData.reduce((sum, item) => sum + item.totalProduced, 0);
    const totalRejected = filteredData.reduce((sum, item) => sum + item.rejected, 0);
    const totalRework = filteredData.reduce((sum, item) => sum + item.reworkRequired, 0);
    const totalLoss = totalRejected + totalRework;
    const totalLossValue = filteredData.reduce((sum, item) => sum + item.lossValue, 0);
    const avgRejectionRate = filteredData.length > 0 
      ? filteredData.reduce((sum, item) => sum + item.rejectionRate, 0) / filteredData.length 
      : 0;

    return {
      totalProduced,
      totalRejected,
      totalRework,
      totalLoss,
      totalLossValue,
      avgRejectionRate,
      rejectionRate: totalProduced > 0 ? (totalRejected / totalProduced) * 100 : 0,
      reworkRate: totalProduced > 0 ? (totalRework / totalProduced) * 100 : 0,
    };
  }, [filteredData]);

  // Chart data
  const rejectionByStyle = useMemo(() => {
    return filteredData
      .sort((a, b) => b.rejected - a.rejected)
      .slice(0, 10)
      .map(item => ({
        name: item.styleName,
        rejected: item.rejected,
        rework: item.reworkRequired,
        rate: item.rejectionRate,
      }));
  }, [filteredData]);

  const rejectionTrend = useMemo(() => {
    // Group by operation
    const operationMap = new Map<string, { rejected: number; rework: number; total: number }>();
    filteredData.forEach(item => {
      if (!operationMap.has(item.operation)) {
        operationMap.set(item.operation, { rejected: 0, rework: 0, total: 0 });
      }
      const data = operationMap.get(item.operation)!;
      data.rejected += item.rejected;
      data.rework += item.reworkRequired;
      data.total += item.totalProduced;
    });

    return Array.from(operationMap.entries()).map(([name, data]) => ({
      name,
      rejectionRate: data.total > 0 ? (data.rejected / data.total) * 100 : 0,
      reworkRate: data.total > 0 ? (data.rework / data.total) * 100 : 0,
    }));
  }, [filteredData]);

  const lossDistribution = useMemo(() => {
    return filteredData
      .sort((a, b) => b.lossValue - a.lossValue)
      .slice(0, 8)
      .map(item => ({
        name: item.styleName,
        value: item.lossValue,
      }));
  }, [filteredData]);

  const workerRejectionData = useMemo(() => {
    return filteredWorkerData
      .sort((a, b) => b.rejectionRate - a.rejectionRate)
      .slice(0, 10)
      .map(item => ({
        name: item.workerCode || item.workerName,
        rate: item.rejectionRate,
        rejections: item.estimatedRejections,
      }));
  }, [filteredWorkerData]);

  const uniqueStyles = useMemo(() => {
    return Array.from(new Set(mistakeData.map(item => item.styleId)))
      .map(id => mistakeData.find(item => item.styleId === id)!);
  }, [mistakeData]);

  const uniqueOperations = useMemo(() => {
    return Array.from(new Set(mistakeData.map(item => item.operation)));
  }, [mistakeData]);

  const exportToCSV = () => {
    const headers = ['Style', 'Operation', 'Total Produced', 'Rejected', 'Rework Required', 'Total Loss', 'Rejection Rate %', 'Rework Rate %', 'Cost/Piece', 'Loss Value'];
    const rows = filteredData.map(item => [
      item.styleName,
      item.operation,
      item.totalProduced,
      item.rejected,
      item.reworkRequired,
      item.totalLoss,
      item.rejectionRate.toFixed(2),
      item.reworkRate.toFixed(2),
      item.costPerPiece.toFixed(2),
      item.lossValue.toFixed(2),
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mistakes-analysis-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-saffron-600">Mistakes & Rejection Analysis</h2>
          <p className="text-neutral-600">Track rejections, rework, and quality issues across production</p>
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
              <Label>Style</Label>
              <Select value={filterStyle} onValueChange={setFilterStyle}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Styles</SelectItem>
                  {uniqueStyles.map(style => (
                    <SelectItem key={style.styleId} value={style.styleId}>
                      {style.styleName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Total Produced</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">{summary.totalProduced.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">pieces</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <XCircle className="h-4 w-4" />
              Rejected
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600">{summary.totalRejected.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">{summary.rejectionRate.toFixed(2)}% rate</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              Rework
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">{summary.totalRework.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">{summary.reworkRate.toFixed(2)}% rate</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Total Loss
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600">{summary.totalLoss.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">pieces lost</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Loss Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600">₹{summary.totalLossValue.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">financial loss</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-pink-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Avg Rejection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-pink-600">{summary.avgRejectionRate.toFixed(2)}%</div>
            <p className="text-xs text-neutral-500">average rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Top 10 Styles by Rejection</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rejectionByStyle}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="rejected" fill="#ef4444" name="Rejected" />
                <Bar dataKey="rework" fill="#f97316" name="Rework" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Rejection Rate by Operation</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={rejectionTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis label={{ value: 'Rate %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="rejectionRate" stroke="#ef4444" strokeWidth={2} name="Rejection Rate %" />
                <Line type="monotone" dataKey="reworkRate" stroke="#f97316" strokeWidth={2} name="Rework Rate %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Financial Loss Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={lossDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ₹${entry.value.toFixed(0)}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {lossDistribution.map((entry, index) => (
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
            <CardTitle className="text-emerald-700">Top 10 Workers by Rejection Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={workerRejectionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="rate" fill="#ef4444" name="Rejection Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Style-wise Rejection Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-saffron-50">
                    <TableHead>Style</TableHead>
                    <TableHead>Operation</TableHead>
                    <TableHead className="text-right">Rejected</TableHead>
                    <TableHead className="text-right">Rate %</TableHead>
                    <TableHead className="text-right">Loss ₹</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData
                    .sort((a, b) => b.rejectionRate - a.rejectionRate)
                    .slice(0, 10)
                    .map((item, index) => (
                    <TableRow key={index} className="hover:bg-saffron-50/50">
                      <TableCell>{item.styleName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.operation}</Badge>
                      </TableCell>
                      <TableCell className="text-right text-red-600">
                        {item.rejected}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge 
                          variant={item.rejectionRate > 5 ? 'destructive' : 'default'}
                          className={item.rejectionRate > 5 ? '' : 'bg-green-600'}
                        >
                          {item.rejectionRate.toFixed(2)}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-purple-600">
                        ₹{item.lossValue.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Worker-wise Rejection Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-saffron-50">
                    <TableHead>Worker</TableHead>
                    <TableHead>Operation</TableHead>
                    <TableHead className="text-right">Produced</TableHead>
                    <TableHead className="text-right">Est. Rejections</TableHead>
                    <TableHead className="text-right">Rate %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWorkerData
                    .sort((a, b) => b.rejectionRate - a.rejectionRate)
                    .slice(0, 10)
                    .map((item, index) => (
                    <TableRow key={index} className="hover:bg-saffron-50/50">
                      <TableCell>{item.workerCode}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.operation}</Badge>
                      </TableCell>
                      <TableCell className="text-right">{item.totalProduced}</TableCell>
                      <TableCell className="text-right text-red-600">
                        {item.estimatedRejections.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge 
                          variant={item.rejectionRate > 3 ? 'destructive' : 'default'}
                          className={item.rejectionRate > 3 ? '' : 'bg-green-600'}
                        >
                          {item.rejectionRate.toFixed(2)}%
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
