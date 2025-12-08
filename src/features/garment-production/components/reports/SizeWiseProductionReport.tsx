import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../../components/ui/table';
import { Badge } from '../../../../components/ui/badge';
import { Calendar, Download, Ruler, TrendingUp, Users, Package } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SizeProductionData {
  date: string;
  size: string;
  line: string;
  operator: string;
  styleName: string;
  color: string;
  quantity: number;
  operation: string;
  shift: string;
}

interface SizeSummary {
  size: string;
  totalQty: number;
  percentage: number;
  lines: number;
  operators: number;
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export function SizeWiseProductionReport() {
  const [dateFrom, setDateFrom] = useState('2024-11-01');
  const [dateTo, setDateTo] = useState('2024-11-30');
  const [filterSize, setFilterSize] = useState('all');
  const [filterLine, setFilterLine] = useState('all');
  const [filterStyle, setFilterStyle] = useState('all');

  // Load data from localStorage
  const productionEntries = useMemo(() => {
    const stored = localStorage.getItem('garment_productions');
    return stored ? JSON.parse(stored) : [];
  }, []);

  const productionOperations = useMemo(() => {
    const stored = localStorage.getItem('production_operations');
    return stored ? JSON.parse(stored) : [];
  }, []);

  // Calculate size-wise production data
  const sizeProductionData = useMemo<SizeProductionData[]>(() => {
    const data: SizeProductionData[] = [];

    productionEntries.forEach((entry: any) => {
      entry.sizeBreakdown?.forEach((size: any) => {
        data.push({
          date: entry.productionDate,
          size: size.size,
          line: entry.line || 'Line A',
          operator: entry.supervisor || 'Not Assigned',
          styleName: entry.styleName,
          color: entry.color,
          quantity: size.quantity,
          operation: 'Cutting',
          shift: entry.shift || 'Day',
        });
      });
    });

    productionOperations.forEach((op: any) => {
      op.workers?.forEach((worker: any) => {
        op.sizes?.forEach((size: any) => {
          data.push({
            date: op.operationDate || op.date,
            size: size.size,
            line: op.line || 'Line A',
            operator: worker.workerName,
            styleName: op.styleName || 'N/A',
            color: op.color || 'N/A',
            quantity: size.quantity,
            operation: op.operationType || op.operation || 'Sewing',
            shift: 'Day',
          });
        });
      });
    });

    return data;
  }, [productionEntries, productionOperations]);

  // Filter data
  const filteredData = useMemo(() => {
    return sizeProductionData.filter(item => {
      const itemDate = new Date(item.date);
      const fromDate = new Date(dateFrom);
      const toDate = new Date(dateTo);

      const dateMatch = itemDate >= fromDate && itemDate <= toDate;
      const sizeMatch = filterSize === 'all' || item.size === filterSize;
      const lineMatch = filterLine === 'all' || item.line === filterLine;
      const styleMatch = filterStyle === 'all' || item.styleName === filterStyle;

      return dateMatch && sizeMatch && lineMatch && styleMatch;
    });
  }, [sizeProductionData, dateFrom, dateTo, filterSize, filterLine, filterStyle]);

  // Calculate size summary
  const sizeSummary = useMemo<SizeSummary[]>(() => {
    const sizeMap = new Map<string, { qty: number; lines: Set<string>; operators: Set<string> }>();

    filteredData.forEach(item => {
      if (!sizeMap.has(item.size)) {
        sizeMap.set(item.size, {
          qty: 0,
          lines: new Set(),
          operators: new Set(),
        });
      }
      const summary = sizeMap.get(item.size)!;
      summary.qty += item.quantity;
      summary.lines.add(item.line);
      summary.operators.add(item.operator);
    });

    const totalQty = Array.from(sizeMap.values()).reduce((sum, s) => sum + s.qty, 0);

    return Array.from(sizeMap.entries())
      .map(([size, data]) => ({
        size,
        totalQty: data.qty,
        percentage: totalQty > 0 ? (data.qty / totalQty) * 100 : 0,
        lines: data.lines.size,
        operators: data.operators.size,
      }))
      .sort((a, b) => b.totalQty - a.totalQty);
  }, [filteredData]);

  // Get unique values for filters
  const uniqueSizes = useMemo(() => {
    return Array.from(new Set(sizeProductionData.map(d => d.size))).sort();
  }, [sizeProductionData]);

  const uniqueLines = useMemo(() => {
    return Array.from(new Set(sizeProductionData.map(d => d.line))).sort();
  }, [sizeProductionData]);

  const uniqueStyles = useMemo(() => {
    return Array.from(new Set(sizeProductionData.map(d => d.styleName))).sort();
  }, [sizeProductionData]);

  // Daily production by size
  const dailyProduction = useMemo(() => {
    const dailyMap = new Map<string, { [size: string]: number }>();

    filteredData.forEach(item => {
      if (!dailyMap.has(item.date)) {
        dailyMap.set(item.date, {});
      }
      const dayData = dailyMap.get(item.date)!;
      dayData[item.size] = (dayData[item.size] || 0) + item.quantity;
    });

    return Array.from(dailyMap.entries())
      .map(([date, sizes]) => ({
        date,
        ...sizes,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredData]);

  // Line-wise production
  const lineProduction = useMemo(() => {
    const lineMap = new Map<string, number>();

    filteredData.forEach(item => {
      lineMap.set(item.line, (lineMap.get(item.line) || 0) + item.quantity);
    });

    return Array.from(lineMap.entries())
      .map(([line, quantity]) => ({ line, quantity }))
      .sort((a, b) => b.quantity - a.quantity);
  }, [filteredData]);

  // Operator performance
  const operatorPerformance = useMemo(() => {
    const opMap = new Map<string, { qty: number; styles: Set<string> }>();

    filteredData.forEach(item => {
      if (!opMap.has(item.operator)) {
        opMap.set(item.operator, { qty: 0, styles: new Set() });
      }
      const data = opMap.get(item.operator)!;
      data.qty += item.quantity;
      data.styles.add(item.styleName);
    });

    return Array.from(opMap.entries())
      .map(([operator, data]) => ({
        operator,
        quantity: data.qty,
        styles: data.styles.size,
      }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 10); // Top 10
  }, [filteredData]);

  const totalProduction = filteredData.reduce((sum, item) => sum + item.quantity, 0);
  const avgDailyProduction = dailyProduction.length > 0 
    ? (totalProduction / dailyProduction.length).toFixed(0)
    : '0';

  const handleExport = () => {
    const csvContent = [
      ['Date', 'Size', 'Line', 'Operator', 'Style', 'Color', 'Quantity', 'Operation', 'Shift'],
      ...filteredData.map(item => [
        item.date,
        item.size,
        item.line,
        item.operator,
        item.styleName,
        item.color,
        item.quantity,
        item.operation,
        item.shift,
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `size_wise_production_${dateFrom}_to_${dateTo}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700 flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <Label>From Date</Label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="border-saffron-200"
              />
            </div>
            <div>
              <Label>To Date</Label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="border-saffron-200"
              />
            </div>
            <div>
              <Label>Size</Label>
              <Select value={filterSize} onValueChange={setFilterSize}>
                <SelectTrigger className="border-saffron-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sizes</SelectItem>
                  {uniqueSizes.map(size => (
                    <SelectItem key={size} value={size}>{size}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Line</Label>
              <Select value={filterLine} onValueChange={setFilterLine}>
                <SelectTrigger className="border-saffron-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Lines</SelectItem>
                  {uniqueLines.map(line => (
                    <SelectItem key={line} value={line}>{line}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Style</Label>
              <Select value={filterStyle} onValueChange={setFilterStyle}>
                <SelectTrigger className="border-saffron-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Styles</SelectItem>
                  {uniqueStyles.map(style => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleExport} className="bg-emerald-600 hover:bg-emerald-700">
              <Download className="h-4 w-4 mr-2" />
              Export to CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-saffron-200 bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Total Production</p>
                <p className="text-2xl text-blue-600">{totalProduction.toLocaleString()}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Avg Daily Production</p>
                <p className="text-2xl text-green-600">{avgDailyProduction}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-purple-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Active Sizes</p>
                <p className="text-2xl text-purple-600">{sizeSummary.length}</p>
              </div>
              <Ruler className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-orange-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Total Operators</p>
                <p className="text-2xl text-orange-600">{operatorPerformance.length}</p>
              </div>
              <Users className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Size Distribution */}
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Size Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            {sizeSummary.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sizeSummary}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="size" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="totalQty" fill="#f97316" name="Quantity" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-neutral-500">
                No size data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Line Production */}
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Line-wise Production</CardTitle>
          </CardHeader>
          <CardContent>
            {lineProduction.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={lineProduction} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="line" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="quantity" fill="#3b82f6" name="Quantity" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-neutral-500">
                No line data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Daily Production Trend */}
        <Card className="border-saffron-200 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-emerald-700">Daily Production by Size</CardTitle>
          </CardHeader>
          <CardContent>
            {dailyProduction.length > 0 && uniqueSizes.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyProduction}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {uniqueSizes.slice(0, 6).map((size, idx) => (
                    <Line
                      key={size}
                      type="monotone"
                      dataKey={size}
                      stroke={COLORS[idx % COLORS.length]}
                      name={size}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-neutral-500">
                No daily production data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Size Summary Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Size-wise Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Size</TableHead>
                <TableHead className="text-right">Total Quantity</TableHead>
                <TableHead className="text-right">Percentage</TableHead>
                <TableHead className="text-right">Lines</TableHead>
                <TableHead className="text-right">Operators</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sizeSummary.map((item) => (
                <TableRow key={item.size}>
                  <TableCell>
                    <Badge variant="outline" className="border-saffron-600 text-saffron-600">
                      {item.size}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{item.totalQty.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{item.percentage.toFixed(1)}%</TableCell>
                  <TableCell className="text-right">{item.lines}</TableCell>
                  <TableCell className="text-right">{item.operators}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Top Operators */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Top 10 Operators by Production</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Operator Name</TableHead>
                <TableHead className="text-right">Total Production</TableHead>
                <TableHead className="text-right">Styles Worked</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {operatorPerformance.map((op, idx) => (
                <TableRow key={op.operator}>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell>{op.operator}</TableCell>
                  <TableCell className="text-right">{op.quantity.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{op.styles}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Detailed Data Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Detailed Production Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Line</TableHead>
                  <TableHead>Operator</TableHead>
                  <TableHead>Style</TableHead>
                  <TableHead>Color</TableHead>
                  <TableHead className="text-right">Quantity</TableHead>
                  <TableHead>Operation</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.slice(0, 100).map((item, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-blue-600 text-blue-600">
                        {item.size}
                      </Badge>
                    </TableCell>
                    <TableCell>{item.line}</TableCell>
                    <TableCell>{item.operator}</TableCell>
                    <TableCell>{item.styleName}</TableCell>
                    <TableCell>{item.color}</TableCell>
                    <TableCell className="text-right">{item.quantity}</TableCell>
                    <TableCell>
                      <Badge className="bg-emerald-600">{item.operation}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {filteredData.length > 100 && (
            <p className="text-sm text-neutral-600 mt-4 text-center">
              Showing first 100 of {filteredData.length} records. Export to CSV for full data.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}