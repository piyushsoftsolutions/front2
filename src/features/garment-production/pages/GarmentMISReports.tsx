import React, { useState, useEffect } from 'react';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Badge } from '../../../components/ui/badge';
import { 
  BarChart3, 
  Users, 
  AlertTriangle, 
  Shield, 
  TrendingUp,
  Package,
  Calendar,
  Award,
  Ruler,
  ClipboardList,
  Truck
} from 'lucide-react';
import { FabricConsumptionReport } from '../components/reports/FabricConsumptionReport';
import { ManpowerPerformanceReport } from '../components/reports/ManpowerPerformanceReport';
import { MistakesAnalysisReport } from '../components/reports/MistakesAnalysisReport';
import { QualityAssuranceReport } from '../components/reports/QualityAssuranceReport';
import { SizeWiseProductionReport } from '../components/reports/SizeWiseProductionReport';
import { OrderStatusReport } from '../components/reports/OrderStatusReport';
import { DispatchReport } from '../components/reports/DispatchReport';
import { initializeGarmentProductionData } from '../utils/dummyData';

const GarmentMISReports: React.FC = () => {
  const [activeTab, setActiveTab] = useState('fabric');

  useEffect(() => {
    // Initialize dummy data if not already present
    initializeGarmentProductionData();
  }, []);

  const breadcrumbItems = [
    { label: 'Production', path: '/garment-production' },
    { label: 'MIS Reports' },
  ];

  const reportCards = [
    {
      id: 'fabric',
      title: 'Fabric Consumption',
      description: 'Analyze fabric usage, wastage, and efficiency',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      metrics: { label: 'Efficiency Target', value: '95%+' }
    },
    {
      id: 'manpower',
      title: 'Manpower Performance',
      description: 'Track worker productivity and efficiency',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      metrics: { label: 'Productivity', value: 'Worker-wise' }
    },
    {
      id: 'mistakes',
      title: 'Mistakes Analysis',
      description: 'Monitor rejections, rework, and quality issues',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      metrics: { label: 'Target Rejection', value: '<2%' }
    },
    {
      id: 'quality',
      title: 'Quality Assurance',
      description: 'Quality metrics, approval rates, and trends',
      icon: Shield,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      metrics: { label: 'Target Approval', value: '98%+' }
    },
    {
      id: 'sizeWise',
      title: 'Size-wise Production',
      description: 'Daily production per size, line, and operator',
      icon: Ruler,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      metrics: { label: 'Daily Tracking', value: 'Real-time' }
    },
    {
      id: 'orderStatus',
      title: 'Order Status',
      description: 'Track order progress by department',
      icon: ClipboardList,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-200',
      metrics: { label: 'Stage Tracking', value: '5 Stages' }
    },
    {
      id: 'dispatch',
      title: 'Dispatch Report',
      description: 'Shipment summary by order, style, and size',
      icon: Truck,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      metrics: { label: 'Delivery Status', value: 'Live' }
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Breadcrumbs items={breadcrumbItems} />
        <div className="mt-4">
          <h1 className="text-saffron-600">Garment Production MIS Reports</h1>
          <p className="text-neutral-600 mt-1">
            Comprehensive Management Information System reports for garment production analysis
          </p>
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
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
            <TrendingUp className="h-5 w-5 text-saffron-600" />
            <CardTitle className="text-emerald-700">Key Production Insights</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-blue-50">
                <BarChart3 className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-emerald-700">Fabric Utilization</h4>
                <p className="text-sm text-neutral-600">
                  Monitor fabric consumption patterns and identify wastage opportunities to reduce costs
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-green-50">
                <Award className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="text-emerald-700">Worker Efficiency</h4>
                <p className="text-sm text-neutral-600">
                  Track individual and team performance to optimize labor allocation and productivity
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-purple-50">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h4 className="text-emerald-700">Quality Trends</h4>
                <p className="text-sm text-neutral-600">
                  Analyze quality metrics over time to maintain high standards and reduce rejections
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
            <TabsList className="grid w-full grid-cols-7 mb-6">
              <TabsTrigger value="fabric" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Fabric
              </TabsTrigger>
              <TabsTrigger value="manpower" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Manpower
              </TabsTrigger>
              <TabsTrigger value="mistakes" className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Mistakes
              </TabsTrigger>
              <TabsTrigger value="quality" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Quality
              </TabsTrigger>
              <TabsTrigger value="sizeWise" className="flex items-center gap-2">
                <Ruler className="h-4 w-4" />
                Size-wise
              </TabsTrigger>
              <TabsTrigger value="orderStatus" className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4" />
                Orders
              </TabsTrigger>
              <TabsTrigger value="dispatch" className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                Dispatch
              </TabsTrigger>
            </TabsList>

            <TabsContent value="fabric">
              <FabricConsumptionReport />
            </TabsContent>

            <TabsContent value="manpower">
              <ManpowerPerformanceReport />
            </TabsContent>

            <TabsContent value="mistakes">
              <MistakesAnalysisReport />
            </TabsContent>

            <TabsContent value="quality">
              <QualityAssuranceReport />
            </TabsContent>

            <TabsContent value="sizeWise">
              <SizeWiseProductionReport />
            </TabsContent>

            <TabsContent value="orderStatus">
              <OrderStatusReport />
            </TabsContent>

            <TabsContent value="dispatch">
              <DispatchReport />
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div>
              <h4 className="text-emerald-700 mb-2">📊 Fabric Consumption Report</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Track planned vs actual fabric usage</li>
                <li>• Identify wastage patterns by fabric type and color</li>
                <li>• Monitor fabric efficiency and cost impact</li>
                <li>• Target: Keep wastage below 10% of planned</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-700 mb-2">👥 Manpower Performance Report</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Analyze worker productivity and efficiency</li>
                <li>• Compare performance across operations</li>
                <li>• Track earnings and piece rates</li>
                <li>• Target: 85%+ efficiency across all workers</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-700 mb-2">⚠️ Mistakes Analysis Report</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Monitor rejection and rework rates</li>
                <li>• Identify problem areas by style/operation</li>
                <li>• Calculate financial impact of quality issues</li>
                <li>• Target: Keep total rejection rate below 2%</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-700 mb-2">🛡️ Quality Assurance Report</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Track approval rates and quality scores</li>
                <li>• Monitor first-time-right percentages</li>
                <li>• Analyze quality trends over time</li>
                <li>• Target: Maintain 98%+ approval rate</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-700 mb-2">📏 Size-wise Production Report</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Daily production tracking per size</li>
                <li>• Line-wise and operator-wise breakdown</li>
                <li>• Size distribution analysis</li>
                <li>• Identify size-specific bottlenecks</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-700 mb-2">📋 Order Status Report</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Track orders through 5 departments</li>
                <li>• Monitor stage-wise completion</li>
                <li>• Identify department bottlenecks</li>
                <li>• Delivery timeline tracking</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-700 mb-2">🚚 Dispatch Report</h4>
              <ul className="space-y-1 text-neutral-600">
                <li>• Shipment tracking by order and style</li>
                <li>• Customer and size-wise analysis</li>
                <li>• Transport and delivery status</li>
                <li>• Challan and invoice management</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GarmentMISReports;