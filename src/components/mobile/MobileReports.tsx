import React from 'react';
import {
  BarChart3, FileText, TrendingUp, DollarSign, Users, Package,
  Calendar, Download, ChevronRight, PieChart, LineChart
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

export function MobileReports() {
  const reportCategories = [
    {
      title: 'Financial Reports',
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      reports: [
        { name: 'Profit & Loss', icon: TrendingUp },
        { name: 'Balance Sheet', icon: FileText },
        { name: 'Cash Flow', icon: DollarSign },
        { name: 'Trial Balance', icon: FileText },
      ],
    },
    {
      title: 'Sales Reports',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600',
      reports: [
        { name: 'Sales Summary', icon: BarChart3 },
        { name: 'Customer Outstanding', icon: Users },
        { name: 'Sales Register', icon: FileText },
        { name: 'Ageing Analysis', icon: Calendar },
      ],
    },
    {
      title: 'Purchase Reports',
      icon: Package,
      color: 'from-purple-500 to-purple-600',
      reports: [
        { name: 'Purchase Summary', icon: Package },
        { name: 'Supplier Outstanding', icon: Users },
        { name: 'Purchase Register', icon: FileText },
      ],
    },
    {
      title: 'Inventory Reports',
      icon: Package,
      color: 'from-orange-500 to-orange-600',
      reports: [
        { name: 'Stock Summary', icon: Package },
        { name: 'Stock Movement', icon: TrendingUp },
        { name: 'Reorder Status', icon: FileText },
      ],
    },
  ];

  const quickReports = [
    { name: 'Today\'s Sales', value: '₹2,45,000', icon: TrendingUp, color: 'text-green-600' },
    { name: 'Outstanding', value: '₹8,45,000', icon: DollarSign, color: 'text-orange-600' },
    { name: 'Low Stock Items', value: '12', icon: Package, color: 'text-red-600' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-orange-200 z-10 p-4">
        <h1 className="text-xl">Reports</h1>
        <p className="text-sm text-gray-600 mt-1">Financial & business insights</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Quick Stats */}
        <Card className="p-4 border-orange-200">
          <div className="text-sm mb-3">Quick Insights</div>
          <div className="space-y-3">
            {quickReports.map((report, idx) => {
              const Icon = report.icon;
              return (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
                      <Icon className={`h-5 w-5 ${report.color}`} />
                    </div>
                    <span className="text-sm">{report.name}</span>
                  </div>
                  <span className={`${report.color}`}>{report.value}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Report Categories */}
        {reportCategories.map((category, idx) => {
          const CategoryIcon = category.icon;
          return (
            <Card key={idx} className="p-4 border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <CategoryIcon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <div>{category.title}</div>
                  <div className="text-xs text-gray-600 mt-1">{category.reports.length} reports</div>
                </div>
              </div>
              <div className="space-y-2">
                {category.reports.map((report, reportIdx) => {
                  const ReportIcon = report.icon;
                  return (
                    <button
                      key={reportIdx}
                      className="w-full flex items-center gap-3 p-3 rounded-lg border border-orange-100 hover:bg-orange-50 transition-colors"
                    >
                      <ReportIcon className="h-4 w-4 text-gray-600" />
                      <span className="flex-1 text-left text-sm">{report.name}</span>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </button>
                  );
                })}
              </div>
            </Card>
          );
        })}

        {/* Custom Reports */}
        <Card className="p-4 border-orange-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div>Custom Reports</div>
              <div className="text-xs text-gray-600 mt-1">Build your own reports</div>
            </div>
            <PieChart className="h-8 w-8 text-orange-600" />
          </div>
          <Button className="w-full bg-gradient-to-r from-orange-600 to-amber-600">
            Create Custom Report
          </Button>
        </Card>

        {/* Export Options */}
        <Card className="p-4 border-orange-200">
          <div className="text-sm mb-3">Export Options</div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              PDF
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Excel
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
