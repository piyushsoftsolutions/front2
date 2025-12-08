import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, 
  Printer, 
  Download, 
  Calendar,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Filter,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { DatePicker } from '../ui/date-picker';
import React from 'react';

interface CostCategoryReportProps {
  onClose: () => void;
}

interface CategoryData {
  id: string;
  code: string;
  name: string;
  level: number;
  parentId?: string;
  budgeted: number;
  actual: number;
  variance: number;
  variancePercent: number;
  children?: CategoryData[];
  isExpanded?: boolean;
}

export function CostCategoryReport({ onClose }: CostCategoryReportProps) {
  const [fromDate, setFromDate] = useState<Date>(new Date(new Date().getFullYear(), 3, 1)); // Apr 1
  const [toDate, setToDate] = useState<Date>(new Date());
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['CAT001', 'CAT002']));

  // Sample multi-level cost category data
  const categoryData: CategoryData[] = [
    {
      id: 'CAT001',
      code: 'OPEX',
      name: 'Operating Expenses',
      level: 1,
      budgeted: 5000000,
      actual: 4850000,
      variance: -150000,
      variancePercent: -3.0,
      children: [
        {
          id: 'CAT001-1',
          code: 'ADMIN',
          name: 'Administrative Expenses',
          level: 2,
          parentId: 'CAT001',
          budgeted: 1500000,
          actual: 1620000,
          variance: 120000,
          variancePercent: 8.0,
          children: [
            {
              id: 'CAT001-1-1',
              code: 'SAL',
              name: 'Salaries & Wages',
              level: 3,
              parentId: 'CAT001-1',
              budgeted: 1000000,
              actual: 1050000,
              variance: 50000,
              variancePercent: 5.0,
            },
            {
              id: 'CAT001-1-2',
              code: 'OFF',
              name: 'Office Expenses',
              level: 3,
              parentId: 'CAT001-1',
              budgeted: 500000,
              actual: 570000,
              variance: 70000,
              variancePercent: 14.0,
            }
          ]
        },
        {
          id: 'CAT001-2',
          code: 'SALES',
          name: 'Selling & Distribution',
          level: 2,
          parentId: 'CAT001',
          budgeted: 2000000,
          actual: 1850000,
          variance: -150000,
          variancePercent: -7.5,
          children: [
            {
              id: 'CAT001-2-1',
              code: 'MKTG',
              name: 'Marketing & Advertising',
              level: 3,
              parentId: 'CAT001-2',
              budgeted: 1200000,
              actual: 1100000,
              variance: -100000,
              variancePercent: -8.33,
            },
            {
              id: 'CAT001-2-2',
              code: 'TRANS',
              name: 'Transportation',
              level: 3,
              parentId: 'CAT001-2',
              budgeted: 800000,
              actual: 750000,
              variance: -50000,
              variancePercent: -6.25,
            }
          ]
        },
        {
          id: 'CAT001-3',
          code: 'UTIL',
          name: 'Utilities & Maintenance',
          level: 2,
          parentId: 'CAT001',
          budgeted: 1500000,
          actual: 1380000,
          variance: -120000,
          variancePercent: -8.0,
        }
      ]
    },
    {
      id: 'CAT002',
      code: 'PROD',
      name: 'Production Costs',
      level: 1,
      budgeted: 8000000,
      actual: 8250000,
      variance: 250000,
      variancePercent: 3.13,
      children: [
        {
          id: 'CAT002-1',
          code: 'RM',
          name: 'Raw Materials',
          level: 2,
          parentId: 'CAT002',
          budgeted: 5000000,
          actual: 5200000,
          variance: 200000,
          variancePercent: 4.0,
        },
        {
          id: 'CAT002-2',
          code: 'LABOR',
          name: 'Direct Labor',
          level: 2,
          parentId: 'CAT002',
          budgeted: 2000000,
          actual: 1950000,
          variance: -50000,
          variancePercent: -2.5,
        },
        {
          id: 'CAT002-3',
          code: 'OH',
          name: 'Factory Overheads',
          level: 2,
          parentId: 'CAT002',
          budgeted: 1000000,
          actual: 1100000,
          variance: 100000,
          variancePercent: 10.0,
        }
      ]
    },
    {
      id: 'CAT003',
      code: 'FIN',
      name: 'Financial Costs',
      level: 1,
      budgeted: 500000,
      actual: 480000,
      variance: -20000,
      variancePercent: -4.0,
    }
  ];

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const renderCategoryRow = (category: CategoryData) => {
    const hasChildren = category.children && category.children.length > 0;
    const isExpanded = expandedCategories.has(category.id);
    const indent = (category.level - 1) * 32;

    return (
      <>
        <tr 
          key={category.id}
          className={`border-b hover:bg-muted/50 ${category.level === 1 ? 'bg-muted/30' : ''}`}
        >
          <td className="py-3 px-4" style={{ paddingLeft: `${16 + indent}px` }}>
            <div className="flex items-center gap-2">
              {hasChildren && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={() => toggleCategory(category.id)}
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </Button>
              )}
              {!hasChildren && <div className="w-6" />}
              <div>
                <div className={`font-${category.level === 1 ? 'bold' : 'medium'}`}>
                  {category.name}
                </div>
                <div className="text-xs text-muted-foreground">{category.code}</div>
              </div>
            </div>
          </td>
          <td className="py-3 px-4 text-right">
            ₹{category.budgeted.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </td>
          <td className="py-3 px-4 text-right">
            ₹{category.actual.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </td>
          <td className="py-3 px-4 text-right">
            <span className={category.variance < 0 ? 'text-green-600' : 'text-red-600'}>
              ₹{Math.abs(category.variance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </td>
          <td className="py-3 px-4 text-right">
            <Badge 
              variant={category.variance < 0 ? 'default' : 'destructive'}
              className={category.variance < 0 ? 'bg-green-600' : ''}
            >
              {category.variance < 0 ? (
                <TrendingDown className="h-3 w-3 mr-1" />
              ) : (
                <TrendingUp className="h-3 w-3 mr-1" />
              )}
              {Math.abs(category.variancePercent).toFixed(2)}%
            </Badge>
          </td>
        </tr>
        {hasChildren && isExpanded && category.children!.map(child => (
          <React.Fragment key={child.id}>
            {renderCategoryRow(child)}
          </React.Fragment>
        ))}
      </>
    );
  };

  const totalBudgeted = categoryData.reduce((sum, cat) => sum + cat.budgeted, 0);
  const totalActual = categoryData.reduce((sum, cat) => sum + cat.actual, 0);
  const totalVariance = totalActual - totalBudgeted;
  const totalVariancePercent = (totalVariance / totalBudgeted) * 100;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Cost Category Summary</h1>
            <p className="text-muted-foreground">Multi-level cost tracking and analysis</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => window.print()}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Period:</span>
          </div>
          <DatePicker
            value={fromDate}
            onChange={(date) => date && setFromDate(date)}
            placeholder="From Date"
          />
          <span className="text-muted-foreground">to</span>
          <DatePicker
            value={toDate}
            onChange={(date) => date && setToDate(date)}
            placeholder="To Date"
          />
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Apply Filters
          </Button>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Budgeted</p>
              <p className="text-2xl font-bold">₹{(totalBudgeted / 100000).toFixed(2)}L</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Actual</p>
              <p className="text-2xl font-bold">₹{(totalActual / 100000).toFixed(2)}L</p>
            </div>
            <PieChart className="h-8 w-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Variance</p>
              <p className={`text-2xl font-bold ${totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{(Math.abs(totalVariance) / 100000).toFixed(2)}L
              </p>
            </div>
            {totalVariance < 0 ? (
              <TrendingDown className="h-8 w-8 text-green-600" />
            ) : (
              <TrendingUp className="h-8 w-8 text-red-600" />
            )}
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Variance %</p>
              <p className={`text-2xl font-bold ${totalVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                {Math.abs(totalVariancePercent).toFixed(2)}%
              </p>
            </div>
            <Badge 
              variant={totalVariance < 0 ? 'default' : 'destructive'}
              className={`h-8 ${totalVariance < 0 ? 'bg-green-600' : ''}`}
            >
              {totalVariance < 0 ? 'Under' : 'Over'}
            </Badge>
          </div>
        </Card>
      </div>

      {/* Category Table */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Cost Category Breakdown
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Hierarchical view of all cost categories with budget vs actual comparison
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr className="bg-muted/50">
                <th className="py-3 px-4 text-left font-semibold">Category</th>
                <th className="py-3 px-4 text-right font-semibold">Budgeted</th>
                <th className="py-3 px-4 text-right font-semibold">Actual</th>
                <th className="py-3 px-4 text-right font-semibold">Variance</th>
                <th className="py-3 px-4 text-right font-semibold">Variance %</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.map(category => renderCategoryRow(category))}
              <tr className="border-t-2 font-bold bg-muted/30">
                <td className="py-3 px-4">TOTAL</td>
                <td className="py-3 px-4 text-right">
                  ₹{totalBudgeted.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </td>
                <td className="py-3 px-4 text-right">
                  ₹{totalActual.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </td>
                <td className="py-3 px-4 text-right">
                  <span className={totalVariance < 0 ? 'text-green-600' : 'text-red-600'}>
                    ₹{Math.abs(totalVariance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <Badge 
                    variant={totalVariance < 0 ? 'default' : 'destructive'}
                    className={totalVariance < 0 ? 'bg-green-600' : ''}
                  >
                    {totalVariance < 0 ? (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    )}
                    {Math.abs(totalVariancePercent).toFixed(2)}%
                  </Badge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Insights */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Key Insights</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <TrendingDown className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-medium text-green-900">Cost Savings Identified</p>
              <p className="text-sm text-green-700">
                Selling & Distribution expenses are 7.5% under budget, saving ₹1.5L
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <TrendingUp className="h-5 w-5 text-amber-600 mt-0.5" />
            <div>
              <p className="font-medium text-amber-900">Attention Required</p>
              <p className="text-sm text-amber-700">
                Factory Overheads exceeded budget by 10%, review maintenance and utility costs
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}