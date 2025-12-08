import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../../components/ui/table';
import { Badge } from '../../../../components/ui/badge';
import { Download, Filter, CheckCircle2, XCircle, AlertCircle, TrendingUp, Shield } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface QualityMetrics {
  date: string;
  styleId: string;
  styleName: string;
  operation: string;
  batchNo: string;
  totalProduced: number;
  approved: number;
  rejected: number;
  reworkRequired: number;
  approvalRate: number;
  rejectionRate: number;
  firstTimeRight: number;
  qualityScore: number;
  supervisor: string;
}

interface StyleQuality {
  styleId: string;
  styleName: string;
  totalProduced: number;
  approved: number;
  rejected: number;
  approvalRate: number;
  qualityGrade: string;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
const QUALITY_COLORS = {
  Excellent: '#10b981',
  Good: '#3b82f6',
  Average: '#f59e0b',
  Poor: '#ef4444',
};

export function QualityAssuranceReport() {
  const [dateFrom, setDateFrom] = useState('2024-11-01');
  const [dateTo, setDateTo] = useState('2024-11-30');
  const [filterStyle, setFilterStyle] = useState('all');
  const [filterOperation, setFilterOperation] = useState('all');

  // Load data from localStorage
  const productionEntries = useMemo(() => {
    const stored = localStorage.getItem('garment_productions');
    return stored ? JSON.parse(stored) : [];
  }, []);

  // Calculate quality metrics
  const qualityMetrics = useMemo<QualityMetrics[]>(() => {
    return productionEntries.map((entry: any) => {
      const totalProduced = entry.totalProduced || 0;
      const approved = entry.approved || 0;
      const rejected = entry.rejected || 0;
      const reworkRequired = entry.reworkRequired || 0;
      
      const approvalRate = totalProduced > 0 ? (approved / totalProduced) * 100 : 0;
      const rejectionRate = totalProduced > 0 ? (rejected / totalProduced) * 100 : 0;
      const firstTimeRight = totalProduced > 0 
        ? ((totalProduced - rejected - reworkRequired) / totalProduced) * 100 
        : 0;
      
      // Quality score: weighted combination of approval rate and first-time-right
      const qualityScore = (approvalRate * 0.6) + (firstTimeRight * 0.4);

      return {
        date: entry.productionDate,
        styleId: entry.styleId,
        styleName: entry.styleName,
        operation: entry.operation,
        batchNo: entry.batchNo || 'N/A',
        totalProduced,
        approved,
        rejected,
        reworkRequired,
        approvalRate,
        rejectionRate,
        firstTimeRight,
        qualityScore,
        supervisor: entry.supervisorName || 'N/A',
      };
    });
  }, [productionEntries]);

  // Calculate style-wise quality
  const styleQuality = useMemo<StyleQuality[]>(() => {
    const styleMap = new Map<string, StyleQuality>();

    qualityMetrics.forEach((metric) => {
      if (!styleMap.has(metric.styleId)) {
        styleMap.set(metric.styleId, {
          styleId: metric.styleId,
          styleName: metric.styleName,
          totalProduced: 0,
          approved: 0,
          rejected: 0,
          approvalRate: 0,
          qualityGrade: 'N/A',
        });
      }

      const style = styleMap.get(metric.styleId)!;
      style.totalProduced += metric.totalProduced;
      style.approved += metric.approved;
      style.rejected += metric.rejected;
    });

    // Calculate rates and grades
    styleMap.forEach((style) => {
      style.approvalRate = style.totalProduced > 0 
        ? (style.approved / style.totalProduced) * 100 
        : 0;
      
      // Assign quality grade
      if (style.approvalRate >= 98) style.qualityGrade = 'Excellent';
      else if (style.approvalRate >= 95) style.qualityGrade = 'Good';
      else if (style.approvalRate >= 90) style.qualityGrade = 'Average';
      else style.qualityGrade = 'Poor';
    });

    return Array.from(styleMap.values());
  }, [qualityMetrics]);

  // Filter data
  const filteredMetrics = useMemo(() => {
    return qualityMetrics.filter(item => {
      if (filterStyle !== 'all' && item.styleId !== filterStyle) return false;
      if (filterOperation !== 'all' && item.operation !== filterOperation) return false;
      return true;
    });
  }, [qualityMetrics, filterStyle, filterOperation]);

  const filteredStyleQuality = useMemo(() => {
    return styleQuality.filter(item => {
      if (filterStyle !== 'all' && item.styleId !== filterStyle) return false;
      return true;
    });
  }, [styleQuality, filterStyle]);

  // Summary statistics
  const summary = useMemo(() => {
    const totalProduced = filteredMetrics.reduce((sum, item) => sum + item.totalProduced, 0);
    const totalApproved = filteredMetrics.reduce((sum, item) => sum + item.approved, 0);
    const totalRejected = filteredMetrics.reduce((sum, item) => sum + item.rejected, 0);
    const totalRework = filteredMetrics.reduce((sum, item) => sum + item.reworkRequired, 0);
    
    const approvalRate = totalProduced > 0 ? (totalApproved / totalProduced) * 100 : 0;
    const rejectionRate = totalProduced > 0 ? (totalRejected / totalProduced) * 100 : 0;
    const reworkRate = totalProduced > 0 ? (totalRework / totalProduced) * 100 : 0;
    const firstTimeRight = totalProduced > 0 
      ? ((totalProduced - totalRejected - totalRework) / totalProduced) * 100 
      : 0;
    
    const avgQualityScore = filteredMetrics.length > 0 
      ? filteredMetrics.reduce((sum, item) => sum + item.qualityScore, 0) / filteredMetrics.length 
      : 0;

    // Quality grade distribution
    const gradeDistribution = {
      Excellent: filteredStyleQuality.filter(s => s.qualityGrade === 'Excellent').length,
      Good: filteredStyleQuality.filter(s => s.qualityGrade === 'Good').length,
      Average: filteredStyleQuality.filter(s => s.qualityGrade === 'Average').length,
      Poor: filteredStyleQuality.filter(s => s.qualityGrade === 'Poor').length,
    };

    return {
      totalProduced,
      totalApproved,
      totalRejected,
      totalRework,
      approvalRate,
      rejectionRate,
      reworkRate,
      firstTimeRight,
      avgQualityScore,
      gradeDistribution,
    };
  }, [filteredMetrics, filteredStyleQuality]);

  // Chart data
  const qualityTrendData = useMemo(() => {
    // Group by date
    const dateMap = new Map<string, { approved: number; rejected: number; rework: number; total: number }>();
    
    filteredMetrics.forEach(item => {
      if (!dateMap.has(item.date)) {
        dateMap.set(item.date, { approved: 0, rejected: 0, rework: 0, total: 0 });
      }
      const data = dateMap.get(item.date)!;
      data.approved += item.approved;
      data.rejected += item.rejected;
      data.rework += item.reworkRequired;
      data.total += item.totalProduced;
    });

    return Array.from(dateMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, data]) => ({
        date,
        approvalRate: data.total > 0 ? (data.approved / data.total) * 100 : 0,
        rejectionRate: data.total > 0 ? (data.rejected / data.total) * 100 : 0,
        reworkRate: data.total > 0 ? (data.rework / data.total) * 100 : 0,
      }));
  }, [filteredMetrics]);

  const operationQuality = useMemo(() => {
    const opMap = new Map<string, { approved: number; total: number }>();
    
    filteredMetrics.forEach(item => {
      if (!opMap.has(item.operation)) {
        opMap.set(item.operation, { approved: 0, total: 0 });
      }
      const data = opMap.get(item.operation)!;
      data.approved += item.approved;
      data.total += item.totalProduced;
    });

    return Array.from(opMap.entries()).map(([name, data]) => ({
      name,
      approvalRate: data.total > 0 ? (data.approved / data.total) * 100 : 0,
    }));
  }, [filteredMetrics]);

  const topStylesQuality = useMemo(() => {
    return filteredStyleQuality
      .sort((a, b) => b.approvalRate - a.approvalRate)
      .slice(0, 10)
      .map(item => ({
        name: item.styleName,
        rate: item.approvalRate,
        grade: item.qualityGrade,
      }));
  }, [filteredStyleQuality]);

  const gradeDistributionData = useMemo(() => {
    return Object.entries(summary.gradeDistribution).map(([name, value]) => ({
      name,
      value,
      color: QUALITY_COLORS[name as keyof typeof QUALITY_COLORS],
    }));
  }, [summary.gradeDistribution]);

  const qualityScoreDistribution = useMemo(() => {
    return filteredMetrics
      .sort((a, b) => b.qualityScore - a.qualityScore)
      .slice(0, 10)
      .map(item => ({
        name: `${item.styleName} (${item.operation})`,
        score: item.qualityScore,
      }));
  }, [filteredMetrics]);

  const uniqueStyles = useMemo(() => {
    return Array.from(new Set(qualityMetrics.map(item => item.styleId)))
      .map(id => qualityMetrics.find(item => item.styleId === id)!);
  }, [qualityMetrics]);

  const uniqueOperations = useMemo(() => {
    return Array.from(new Set(qualityMetrics.map(item => item.operation)));
  }, [qualityMetrics]);

  const exportToCSV = () => {
    const headers = ['Date', 'Style', 'Operation', 'Batch', 'Produced', 'Approved', 'Rejected', 'Rework', 'Approval %', 'Rejection %', 'First-Time-Right %', 'Quality Score', 'Supervisor'];
    const rows = filteredMetrics.map(item => [
      item.date,
      item.styleName,
      item.operation,
      item.batchNo,
      item.totalProduced,
      item.approved,
      item.rejected,
      item.reworkRequired,
      item.approvalRate.toFixed(2),
      item.rejectionRate.toFixed(2),
      item.firstTimeRight.toFixed(2),
      item.qualityScore.toFixed(2),
      item.supervisor,
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quality-assurance-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'Excellent': return 'bg-green-600';
      case 'Good': return 'bg-blue-600';
      case 'Average': return 'bg-yellow-600';
      case 'Poor': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-saffron-600">Quality Assurance Report</h2>
          <p className="text-neutral-600">Monitor quality metrics, approval rates, and performance trends</p>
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
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600">Total Produced</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-emerald-700">{summary.totalProduced.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">pieces</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Approved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{summary.totalApproved.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">{summary.approvalRate.toFixed(2)}% rate</p>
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
              <AlertCircle className="h-4 w-4" />
              Rework
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">{summary.totalRework.toLocaleString()}</div>
            <p className="text-xs text-neutral-500">{summary.reworkRate.toFixed(2)}% rate</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              First-Time-Right
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600">{summary.firstTimeRight.toFixed(1)}%</div>
            <p className="text-xs text-neutral-500">quality metric</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-neutral-600 flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Quality Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600">{summary.avgQualityScore.toFixed(1)}</div>
            <p className="text-xs text-neutral-500">out of 100</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Quality Trend Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={qualityTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis label={{ value: 'Rate %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="approvalRate" stackId="1" stroke="#10b981" fill="#10b981" name="Approval %" />
                <Area type="monotone" dataKey="reworkRate" stackId="1" stroke="#f59e0b" fill="#f59e0b" name="Rework %" />
                <Area type="monotone" dataKey="rejectionRate" stackId="1" stroke="#ef4444" fill="#ef4444" name="Rejection %" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Quality by Operation</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={operationQuality}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis label={{ value: 'Approval Rate %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="approvalRate" fill="#10b981" name="Approval Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Quality Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={gradeDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {gradeDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Top 10 Styles by Quality Score</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={qualityScoreDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="name" type="category" width={150} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="#8b5cf6" name="Quality Score" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Top Performing Styles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-saffron-50">
                    <TableHead>Style</TableHead>
                    <TableHead className="text-right">Approval Rate</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topStylesQuality.map((item, index) => (
                    <TableRow key={index} className="hover:bg-saffron-50/50">
                      <TableCell>{item.name}</TableCell>
                      <TableCell className="text-right">
                        <Badge className="bg-green-600">
                          {item.rate.toFixed(2)}%
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getGradeColor(item.grade)}>
                          {item.grade}
                        </Badge>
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
            <CardTitle className="text-emerald-700">Recent Quality Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-saffron-50">
                    <TableHead>Date</TableHead>
                    <TableHead>Style</TableHead>
                    <TableHead className="text-right">Approval %</TableHead>
                    <TableHead className="text-right">Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMetrics
                    .sort((a, b) => b.date.localeCompare(a.date))
                    .slice(0, 10)
                    .map((item, index) => (
                    <TableRow key={index} className="hover:bg-saffron-50/50">
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.styleName}</TableCell>
                      <TableCell className="text-right">
                        <Badge 
                          className={
                            item.approvalRate >= 98 ? 'bg-green-600' :
                            item.approvalRate >= 95 ? 'bg-blue-600' :
                            item.approvalRate >= 90 ? 'bg-yellow-600' :
                            'bg-red-600'
                          }
                        >
                          {item.approvalRate.toFixed(2)}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-purple-600">
                        {item.qualityScore.toFixed(1)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Production Quality Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Detailed Quality Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-saffron-50">
                  <TableHead>Date</TableHead>
                  <TableHead>Style</TableHead>
                  <TableHead>Operation</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead className="text-right">Produced</TableHead>
                  <TableHead className="text-right">Approved</TableHead>
                  <TableHead className="text-right">Rejected</TableHead>
                  <TableHead className="text-right">Rework</TableHead>
                  <TableHead className="text-right">Approval %</TableHead>
                  <TableHead className="text-right">FTR %</TableHead>
                  <TableHead className="text-right">Quality Score</TableHead>
                  <TableHead>Supervisor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMetrics
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((item, index) => (
                  <TableRow key={index} className="hover:bg-saffron-50/50">
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.styleName}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.operation}</Badge>
                    </TableCell>
                    <TableCell>{item.batchNo}</TableCell>
                    <TableCell className="text-right">{item.totalProduced}</TableCell>
                    <TableCell className="text-right text-green-600">{item.approved}</TableCell>
                    <TableCell className="text-right text-red-600">{item.rejected}</TableCell>
                    <TableCell className="text-right text-orange-600">{item.reworkRequired}</TableCell>
                    <TableCell className="text-right">
                      <Badge 
                        className={
                          item.approvalRate >= 98 ? 'bg-green-600' :
                          item.approvalRate >= 95 ? 'bg-blue-600' :
                          item.approvalRate >= 90 ? 'bg-yellow-600' :
                          'bg-red-600'
                        }
                      >
                        {item.approvalRate.toFixed(2)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge 
                        className={
                          item.firstTimeRight >= 95 ? 'bg-green-600' :
                          item.firstTimeRight >= 90 ? 'bg-blue-600' :
                          item.firstTimeRight >= 85 ? 'bg-yellow-600' :
                          'bg-red-600'
                        }
                      >
                        {item.firstTimeRight.toFixed(2)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-purple-600">
                      {item.qualityScore.toFixed(1)}
                    </TableCell>
                    <TableCell className="text-sm">{item.supervisor}</TableCell>
                  </TableRow>
                ))}
                {filteredMetrics.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={12} className="text-center text-neutral-500">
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
