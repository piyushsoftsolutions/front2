import React, { useState } from 'react';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Badge } from '../../../components/ui/badge';
import {
  TrendingUp,
  DollarSign,
  Percent,
  BarChart3,
  Calendar,
  Award,
} from 'lucide-react';
import { YieldAnalysisReport } from '../components/reports/YieldAnalysisReport';
import { CostAnalysisReport } from '../components/reports/CostAnalysisReport';

const ProductionMISReports: React.FC = () => {
  const [activeTab, setActiveTab] = useState('yield');

  const breadcrumbItems = [
    { label: 'Production', path: '/production' },
    { label: 'MIS Reports' },
  ];

  const reportCards = [
    {
      id: 'yield',
      title: 'Yield Analysis',
      description: 'Track input vs output ratios, wastage, and conversion efficiency',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      metrics: { label: 'Target Yield', value: '85%+' },
    },
    {
      id: 'cost',
      title: 'Cost Analysis',
      description: 'Analyze production costs, margins, and profitability',
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      metrics: { label: 'Target Margin', value: '15%+' },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Breadcrumbs items={breadcrumbItems} />
        <div className="mt-4">
          <h1 className="text-saffron-600">Production MIS Reports</h1>
          <p className="text-neutral-600 mt-1">
            Comprehensive Management Information System reports for production analysis and optimization
          </p>
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.id}
              className={`cursor-pointer transition-all hover:shadow-lg ${ 
                activeTab === card.id ? `border-2 ${card.borderColor} ${card.bgColor}` : 'border-saffron-200'
              }`}
              onClick={() => setActiveTab(card.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg ${card.bgColor}`}>
                    <Icon className={`h-6 w-6 ${card.color}`} />
                  </div>
                  {activeTab === card.id && (
                    <Badge className="bg-saffron-600">Active</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-emerald-700 mb-2">{card.title}</CardTitle>
                <p className="text-sm text-neutral-600 mb-3">{card.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-500">{card.metrics.label}:</span>
                  <span className={`${card.color}`}>{card.metrics.value}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Key Insights */}
      <Card className="border-saffron-200 bg-gradient-to-br from-white to-saffron-50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-saffron-600" />
            <CardTitle className="text-emerald-700">Key Production Insights</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-green-50">
                <Percent className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="text-emerald-700">Yield Efficiency</h4>
                <p className="text-sm text-neutral-600">
                  Monitor conversion ratios and wastage patterns to maximize output from raw materials
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-orange-50">
                <DollarSign className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h4 className="text-emerald-700">Cost Optimization</h4>
                <p className="text-sm text-neutral-600">
                  Track cost components and margins to improve profitability and reduce production expenses
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-blue-50">
                <Award className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-emerald-700">Performance Benchmarking</h4>
                <p className="text-sm text-neutral-600">
                  Compare batch performance across products, shifts, and supervisors for continuous improvement
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports Tabs */}
      <Card className="border-saffron-200">
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="yield" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Yield Analysis
              </TabsTrigger>
              <TabsTrigger value="cost" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Cost Analysis
              </TabsTrigger>
            </TabsList>

            <TabsContent value="yield">
              <YieldAnalysisReport />
            </TabsContent>

            <TabsContent value="cost">
              <CostAnalysisReport />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Report Guidelines */}
      <Card className="border-saffron-200 bg-gradient-to-br from-saffron-50 to-white">
        <CardHeader>
          <CardTitle className="text-emerald-700">Report Usage Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="text-emerald-700 mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Yield Analysis Report
              </h4>
              <div className="space-y-2 text-neutral-600">
                <p className="mb-2">
                  This report is essential for manufacturing operations like dall mills, rice mills, 
                  oil processing, and any production involving raw material conversion.
                </p>
                <ul className="space-y-1">
                  <li>• Track input vs output ratios (conversion efficiency)</li>
                  <li>• Monitor wastage percentages by product and batch</li>
                  <li>• Analyze yield trends over time</li>
                  <li>• Calculate actual cost per finished unit</li>
                  <li>• Compare performance across supervisors and shifts</li>
                </ul>
                <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-green-800">
                    <strong>Target:</strong> Maintain yield above 85% and keep wastage below 15%
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-emerald-700 mb-3 flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Cost Analysis Report
              </h4>
              <div className="space-y-2 text-neutral-600">
                <p className="mb-2">
                  Comprehensive cost tracking and profitability analysis for better financial 
                  decision-making and margin optimization.
                </p>
                <ul className="space-y-1">
                  <li>• Break down costs into raw materials, labor, and overhead</li>
                  <li>• Track cost per unit across different products</li>
                  <li>• Monitor profit margins and pricing effectiveness</li>
                  <li>• Identify cost optimization opportunities</li>
                  <li>• Analyze cost trends and patterns</li>
                </ul>
                <div className="mt-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-orange-800">
                    <strong>Target:</strong> Maintain minimum 15% profit margin and optimize cost mix
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="text-blue-900 mb-2 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Best Practices for Dall Mill & Processing Operations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <p className="mb-1">
                  <strong>Yield Optimization:</strong>
                </p>
                <ul className="space-y-1 ml-4">
                  <li>• Maintain consistent raw material quality</li>
                  <li>• Regular machine maintenance to reduce losses</li>
                  <li>• Train operators on best practices</li>
                  <li>• Monitor moisture content and storage conditions</li>
                </ul>
              </div>
              <div>
                <p className="mb-1">
                  <strong>Cost Control:</strong>
                </p>
                <ul className="space-y-1 ml-4">
                  <li>• Negotiate better raw material pricing</li>
                  <li>• Optimize electricity consumption</li>
                  <li>• Reduce labor overtime through planning</li>
                  <li>• Minimize packaging and storage costs</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Industry Examples */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Industry-Specific Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-gradient-to-br from-green-50 to-white rounded-lg border border-green-200">
              <h4 className="text-emerald-700 mb-2">Dall Mill / Pulse Processing</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Raw: Whole pulses (1000 KG)</li>
                <li>• Output: Split dall (850-900 KG)</li>
                <li>• Wastage: Husk, broken pieces (10-15%)</li>
                <li>• Key metric: Splitting efficiency</li>
              </ul>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-white rounded-lg border border-blue-200">
              <h4 className="text-emerald-700 mb-2">Rice Mill</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Raw: Paddy (1000 KG)</li>
                <li>• Output: Polished rice (650-700 KG)</li>
                <li>• Wastage: Husk, bran (30-35%)</li>
                <li>• Key metric: Milling recovery rate</li>
              </ul>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-white rounded-lg border border-orange-200">
              <h4 className="text-emerald-700 mb-2">Oil Extraction</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Raw: Oilseeds (1000 KG)</li>
                <li>• Output: Edible oil (350-400 KG)</li>
                <li>• Byproduct: Oil cake (600-650 KG)</li>
                <li>• Key metric: Extraction efficiency</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductionMISReports;
