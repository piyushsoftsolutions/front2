import React from 'react';
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, FileText, Users,
  Package, AlertCircle, Calendar, Plus, ArrowRight, IndianRupee
} from 'lucide-react';
import { MobileView } from '../../MobileApp';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface MobileDashboardProps {
  onNavigate: (view: MobileView) => void;
}

export function MobileDashboard({ onNavigate }: MobileDashboardProps) {
  const stats = [
    {
      label: 'Today\'s Sales',
      value: '₹2,45,000',
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-600',
    },
    {
      label: 'Purchases',
      value: '₹1,85,000',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Outstanding',
      value: '₹8,45,000',
      change: '-5.1%',
      trend: 'down',
      icon: DollarSign,
      color: 'from-orange-500 to-orange-600',
    },
    {
      label: 'Expenses',
      value: '₹45,000',
      change: '+3.2%',
      trend: 'up',
      icon: FileText,
      color: 'from-purple-500 to-purple-600',
    },
  ];

  const quickActions = [
    { label: 'New Invoice', icon: FileText, color: 'bg-green-500', view: 'sales' as MobileView },
    { label: 'Purchase', icon: ShoppingCart, color: 'bg-blue-500', view: 'purchases' as MobileView },
    { label: 'Payment', icon: DollarSign, color: 'bg-orange-500', view: 'vouchers' as MobileView },
    { label: 'Receipt', icon: IndianRupee, color: 'bg-purple-500', view: 'vouchers' as MobileView },
  ];

  const recentActivity = [
    { type: 'Invoice', number: 'INV-1234', customer: 'ABC Ltd', amount: '₹25,000', time: '2h ago', status: 'Paid' },
    { type: 'Purchase', number: 'PUR-5678', supplier: 'XYZ Supplies', amount: '₹18,000', time: '3h ago', status: 'Pending' },
    { type: 'Payment', number: 'PAY-9012', party: 'ABC Ltd', amount: '₹25,000', time: '5h ago', status: 'Completed' },
    { type: 'Receipt', number: 'REC-3456', party: 'DEF Corp', amount: '₹50,000', time: '6h ago', status: 'Completed' },
  ];

  const alerts = [
    { message: '5 invoices pending approval', priority: 'high' },
    { message: '3 payments due today', priority: 'medium' },
    { message: 'Low stock: 8 items', priority: 'low' },
  ];

  return (
    <div className="space-y-4 p-4">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white p-6 border-0">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm opacity-90">Good Morning</div>
            <div className="text-2xl mt-1">Welcome Back!</div>
            <div className="text-sm opacity-90 mt-1">
              <Calendar className="inline h-4 w-4 mr-1" />
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
          <div className="text-4xl">🕉️</div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <Card key={idx} className="p-4 border-orange-200">
              <div className="flex items-start justify-between mb-2">
                <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendIcon className="h-3 w-3" />
                  {stat.change}
                </div>
              </div>
              <div className="text-xl">{stat.value}</div>
              <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="p-4 border-orange-200">
        <div className="mb-3">Quick Actions</div>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <button
                key={idx}
                onClick={() => onNavigate(action.view)}
                className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-orange-50 transition-colors"
              >
                <div className={`h-12 w-12 rounded-full ${action.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs text-center">{action.label}</span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Alerts */}
      {alerts.length > 0 && (
        <Card className="p-4 border-orange-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-orange-600" />
              <span>Alerts</span>
            </div>
            <Badge variant="outline" className="border-orange-300 text-orange-700">
              {alerts.length}
            </Badge>
          </div>
          <div className="space-y-2">
            {alerts.map((alert, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  alert.priority === 'high'
                    ? 'bg-red-50 border border-red-200'
                    : alert.priority === 'medium'
                    ? 'bg-orange-50 border border-orange-200'
                    : 'bg-blue-50 border border-blue-200'
                }`}
              >
                <div
                  className={`h-2 w-2 rounded-full ${
                    alert.priority === 'high'
                      ? 'bg-red-500'
                      : alert.priority === 'medium'
                      ? 'bg-orange-500'
                      : 'bg-blue-500'
                  }`}
                />
                <span className="text-sm flex-1">{alert.message}</span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recent Activity */}
      <Card className="p-4 border-orange-200">
        <div className="flex items-center justify-between mb-3">
          <span>Recent Activity</span>
          <Button variant="ghost" size="sm" className="text-orange-600">
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {recentActivity.map((activity, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 rounded-lg border border-orange-100 hover:bg-orange-50 transition-colors"
            >
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
                <FileText className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{activity.type}</span>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      activity.status === 'Paid' || activity.status === 'Completed'
                        ? 'border-green-300 text-green-700'
                        : 'border-orange-300 text-orange-700'
                    }`}
                  >
                    {activity.status}
                  </Badge>
                </div>
                <div className="text-xs text-gray-600 truncate">
                  {activity.number} · {activity.customer || activity.supplier || activity.party}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm">{activity.amount}</div>
                <div className="text-xs text-gray-500">{activity.time}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Floating Action Button */}
      <div className="fixed bottom-20 right-4 z-30">
        <Button
          size="lg"
          className="h-14 w-14 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 shadow-xl hover:shadow-2xl hover:from-orange-700 hover:to-amber-700"
          onClick={() => onNavigate('sales')}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
