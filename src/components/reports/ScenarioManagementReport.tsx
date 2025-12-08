import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  ArrowLeft, 
  Printer, 
  Download, 
  TrendingUp,
  TrendingDown,
  Activity,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  BarChart3,
  LineChart
} from 'lucide-react';

interface ScenarioManagementReportProps {
  onClose: () => void;
}

interface Scenario {
  id: string;
  name: string;
  description: string;
  probability: number;
  revenue: number;
  expenses: number;
  netProfit: number;
  profitMargin: number;
  color: string;
  icon: any;
}

export function ScenarioManagementReport({ onClose }: ScenarioManagementReportProps) {
  const [activeScenario, setActiveScenario] = useState('base');

  // Define scenarios
  const scenarios: Scenario[] = [
    {
      id: 'optimistic',
      name: 'Optimistic Scenario',
      description: 'Best case - High demand, favorable market conditions',
      probability: 25,
      revenue: 15000000,
      expenses: 9500000,
      netProfit: 5500000,
      profitMargin: 36.67,
      color: 'text-green-600',
      icon: TrendingUp
    },
    {
      id: 'base',
      name: 'Base Scenario',
      description: 'Most likely case - Normal market conditions',
      probability: 50,
      revenue: 12000000,
      expenses: 8500000,
      netProfit: 3500000,
      profitMargin: 29.17,
      color: 'text-blue-600',
      icon: Target
    },
    {
      id: 'pessimistic',
      name: 'Pessimistic Scenario',
      description: 'Worst case - Low demand, unfavorable conditions',
      probability: 25,
      revenue: 9000000,
      expenses: 7800000,
      netProfit: 1200000,
      profitMargin: 13.33,
      color: 'text-red-600',
      icon: TrendingDown
    }
  ];

  // Quarterly projections for base scenario
  const quarterlyProjections = [
    { quarter: 'Q1', revenue: 2800000, expenses: 2100000, profit: 700000 },
    { quarter: 'Q2', revenue: 3000000, expenses: 2150000, profit: 850000 },
    { quarter: 'Q3', revenue: 3100000, expenses: 2200000, profit: 900000 },
    { quarter: 'Q4', revenue: 3100000, expenses: 2050000, profit: 1050000 },
  ];

  // Key assumptions
  const assumptions = [
    { category: 'Revenue Growth', value: '15-20% YoY', impact: 'High' },
    { category: 'Raw Material Cost', value: '5-8% increase', impact: 'Medium' },
    { category: 'Market Expansion', value: '2 new regions', impact: 'High' },
    { category: 'Operating Efficiency', value: '10% improvement', impact: 'Medium' },
    { category: 'Competition', value: 'Moderate', impact: 'Medium' },
    { category: 'Economic Conditions', value: 'Stable', impact: 'Low' }
  ];

  // Risk factors
  const riskFactors = [
    { 
      risk: 'Supply Chain Disruption', 
      probability: 'Medium', 
      impact: '₹500K-1M',
      mitigation: 'Diversify suppliers, maintain safety stock',
      status: 'Monitoring'
    },
    { 
      risk: 'Market Competition', 
      probability: 'High', 
      impact: '₹1-2M',
      mitigation: 'Focus on differentiation, customer retention',
      status: 'Active'
    },
    { 
      risk: 'Regulatory Changes', 
      probability: 'Low', 
      impact: '₹300-500K',
      mitigation: 'Compliance team, legal advisory',
      status: 'Low Priority'
    }
  ];

  const currentScenario = scenarios.find(s => s.id === activeScenario) || scenarios[1];

  // Weighted average calculation
  const weightedRevenue = scenarios.reduce((sum, s) => sum + (s.revenue * s.probability / 100), 0);
  const weightedProfit = scenarios.reduce((sum, s) => sum + (s.netProfit * s.probability / 100), 0);
  const weightedMargin = (weightedProfit / weightedRevenue) * 100;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Scenario Management</h1>
            <p className="text-muted-foreground">Financial forecasting and scenario analysis</p>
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

      {/* Scenario Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;
          return (
            <Card
              key={scenario.id}
              className={`p-4 cursor-pointer transition-all ${
                activeScenario === scenario.id
                  ? 'ring-2 ring-primary shadow-lg'
                  : 'hover:shadow-md'
              }`}
              onClick={() => setActiveScenario(scenario.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon className={`h-5 w-5 ${scenario.color}`} />
                  <h3 className="font-semibold">{scenario.name}</h3>
                </div>
                <Badge variant="outline">{scenario.probability}%</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{scenario.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Revenue:</span>
                  <span className="font-medium">₹{(scenario.revenue / 100000).toFixed(2)}L</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Net Profit:</span>
                  <span className={`font-medium ${scenario.color}`}>
                    ₹{(scenario.netProfit / 100000).toFixed(2)}L
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Margin:</span>
                  <span className="font-medium">{scenario.profitMargin.toFixed(2)}%</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Weighted Average Summary */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Probability-Weighted Forecast</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Expected Revenue</p>
            <p className="text-2xl font-bold">₹{(weightedRevenue / 100000).toFixed(2)}L</p>
            <p className="text-xs text-muted-foreground mt-1">Based on probability-weighted scenarios</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Expected Net Profit</p>
            <p className="text-2xl font-bold text-green-600">₹{(weightedProfit / 100000).toFixed(2)}L</p>
            <p className="text-xs text-muted-foreground mt-1">Weighted average across all scenarios</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Expected Margin</p>
            <p className="text-2xl font-bold">{weightedMargin.toFixed(2)}%</p>
            <p className="text-xs text-muted-foreground mt-1">Profit margin projection</p>
          </div>
        </div>
      </Card>

      {/* Detailed Analysis Tabs */}
      <Tabs defaultValue="quarterly" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="quarterly">Quarterly Projections</TabsTrigger>
          <TabsTrigger value="assumptions">Key Assumptions</TabsTrigger>
          <TabsTrigger value="risks">Risk Analysis</TabsTrigger>
        </TabsList>

        {/* Quarterly Projections */}
        <TabsContent value="quarterly" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <LineChart className="h-5 w-5 text-primary" />
                Quarterly Breakdown - Base Scenario
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Projected performance for FY 2024-25
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="bg-muted/50">
                    <th className="py-3 px-4 text-left font-semibold">Quarter</th>
                    <th className="py-3 px-4 text-right font-semibold">Revenue</th>
                    <th className="py-3 px-4 text-right font-semibold">Expenses</th>
                    <th className="py-3 px-4 text-right font-semibold">Net Profit</th>
                    <th className="py-3 px-4 text-right font-semibold">Margin %</th>
                  </tr>
                </thead>
                <tbody>
                  {quarterlyProjections.map((q, index) => {
                    const margin = (q.profit / q.revenue) * 100;
                    return (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-medium">{q.quarter}</td>
                        <td className="py-3 px-4 text-right">
                          ₹{(q.revenue / 100000).toFixed(2)}L
                        </td>
                        <td className="py-3 px-4 text-right">
                          ₹{(q.expenses / 100000).toFixed(2)}L
                        </td>
                        <td className="py-3 px-4 text-right text-green-600 font-medium">
                          ₹{(q.profit / 100000).toFixed(2)}L
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Badge variant="outline">{margin.toFixed(2)}%</Badge>
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="border-t-2 font-bold bg-muted/30">
                    <td className="py-3 px-4">TOTAL</td>
                    <td className="py-3 px-4 text-right">
                      ₹{(quarterlyProjections.reduce((s, q) => s + q.revenue, 0) / 100000).toFixed(2)}L
                    </td>
                    <td className="py-3 px-4 text-right">
                      ₹{(quarterlyProjections.reduce((s, q) => s + q.expenses, 0) / 100000).toFixed(2)}L
                    </td>
                    <td className="py-3 px-4 text-right text-green-600">
                      ₹{(quarterlyProjections.reduce((s, q) => s + q.profit, 0) / 100000).toFixed(2)}L
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Badge variant="outline">29.17%</Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          {/* Growth Trend */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Growth Trends</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium text-green-900">Revenue Growth</p>
                  <p className="text-2xl font-bold text-green-600">18%</p>
                  <p className="text-sm text-green-700">Year-over-year increase projected</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <BarChart3 className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">Profit Growth</p>
                  <p className="text-2xl font-bold text-blue-600">22%</p>
                  <p className="text-sm text-blue-700">Improved operational efficiency</p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Key Assumptions */}
        <TabsContent value="assumptions" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Key Planning Assumptions
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Critical factors influencing scenario projections
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="bg-muted/50">
                    <th className="py-3 px-4 text-left font-semibold">Category</th>
                    <th className="py-3 px-4 text-left font-semibold">Assumption</th>
                    <th className="py-3 px-4 text-center font-semibold">Impact Level</th>
                  </tr>
                </thead>
                <tbody>
                  {assumptions.map((assumption, index) => (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{assumption.category}</td>
                      <td className="py-3 px-4">{assumption.value}</td>
                      <td className="py-3 px-4 text-center">
                        <Badge
                          variant={
                            assumption.impact === 'High'
                              ? 'destructive'
                              : assumption.impact === 'Medium'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {assumption.impact}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Sensitivity Analysis */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Sensitivity Analysis</h3>
            <div className="space-y-3">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Revenue +/- 10%</span>
                  <Zap className="h-5 w-5 text-amber-600" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Impact on net profit: ₹350K - ₹700K variation
                </p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Operating Costs +/- 5%</span>
                  <Zap className="h-5 w-5 text-blue-600" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Impact on net profit: ₹425K variation per 5% change
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Risk Analysis */}
        <TabsContent value="risks" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                Risk Assessment Matrix
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Identified risks and mitigation strategies
              </p>
            </div>

            <div className="space-y-4">
              {riskFactors.map((risk, index) => (
                <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">{risk.risk}</h4>
                      <div className="flex items-center gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Probability: </span>
                          <Badge variant="outline" className="ml-1">
                            {risk.probability}
                          </Badge>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Potential Impact: </span>
                          <span className="font-medium text-red-600">{risk.impact}</span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        risk.status === 'Active'
                          ? 'destructive'
                          : risk.status === 'Monitoring'
                          ? 'default'
                          : 'secondary'
                      }
                    >
                      {risk.status}
                    </Badge>
                  </div>
                  <div className="p-3 bg-muted/50 rounded">
                    <p className="text-sm">
                      <span className="font-medium">Mitigation: </span>
                      {risk.mitigation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Risk Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4 bg-red-50">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                <div>
                  <p className="text-sm text-muted-foreground">High Priority</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-amber-50">
              <div className="flex items-center gap-3">
                <Activity className="h-8 w-8 text-amber-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Monitoring</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-green-50">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Low Priority</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Recommendation */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-green-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-green-900 mb-2">Strategic Recommendation</h3>
            <p className="text-green-800 mb-3">
              Based on the scenario analysis, the company is positioned for moderate to strong growth. 
              Focus on the base scenario targets while preparing contingency plans for the pessimistic scenario.
            </p>
            <ul className="space-y-1 text-sm text-green-700">
              <li>• Maintain cost discipline to protect margins in adverse conditions</li>
              <li>• Invest in market expansion opportunities identified in optimistic scenario</li>
              <li>• Strengthen supply chain resilience to mitigate identified risks</li>
              <li>• Monitor key assumptions monthly and adjust forecasts accordingly</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
