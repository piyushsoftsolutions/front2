import React, { useState } from 'react';
import { Plus, Search, Filter, ShoppingCart, TrendingUp, Package } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function MobilePurchases() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');

  const purchases = [
    {
      id: 'PUR-5678',
      supplier: 'ABC Suppliers Ltd',
      date: '2024-01-15',
      amount: 185000,
      status: 'Received',
      items: 12,
      paymentStatus: 'Paid',
    },
    {
      id: 'PUR-5679',
      supplier: 'XYZ Materials',
      date: '2024-01-14',
      amount: 95000,
      status: 'Pending',
      items: 8,
      paymentStatus: 'Pending',
    },
    {
      id: 'PUR-5680',
      supplier: 'DEF Industries',
      date: '2024-01-13',
      amount: 325000,
      status: 'Partially Received',
      items: 15,
      paymentStatus: 'Partial',
    },
  ];

  const stats = [
    { label: 'Total Purchases', value: '₹6,05,000', icon: ShoppingCart, color: 'from-blue-500 to-blue-600' },
    { label: 'Pending Orders', value: '8', icon: Package, color: 'from-orange-500 to-orange-600' },
    { label: 'This Month', value: '₹8,45,000', icon: TrendingUp, color: 'from-green-500 to-green-600' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-orange-200 z-10 p-4 space-y-3">
        <div>
          <h1 className="text-xl">Purchases</h1>
          <p className="text-sm text-gray-600 mt-1">{purchases.length} orders</p>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search purchases..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="w-full grid grid-cols-4 h-auto p-1">
            <TabsTrigger value="all" className="text-xs py-2">All</TabsTrigger>
            <TabsTrigger value="received" className="text-xs py-2">Received</TabsTrigger>
            <TabsTrigger value="pending" className="text-xs py-2">Pending</TabsTrigger>
            <TabsTrigger value="partial" className="text-xs py-2">Partial</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} className="p-3 border-orange-200">
                <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-2`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-sm">{stat.value}</div>
                <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
              </Card>
            );
          })}
        </div>

        {/* Purchase List */}
        {purchases.map((purchase) => (
          <Card key={purchase.id} className="p-4 border-orange-200">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-blue-600">{purchase.id}</div>
                <div className="text-sm mt-1">{purchase.supplier}</div>
              </div>
              <Badge variant="outline" className={
                purchase.status === 'Received'
                  ? 'bg-green-100 text-green-700 border-green-300'
                  : purchase.status === 'Pending'
                  ? 'bg-orange-100 text-orange-700 border-orange-300'
                  : 'bg-blue-100 text-blue-700 border-blue-300'
              }>
                {purchase.status}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-gray-600 text-xs">Date</div>
                <div>{new Date(purchase.date).toLocaleDateString('en-IN')}</div>
              </div>
              <div>
                <div className="text-gray-600 text-xs">Items</div>
                <div>{purchase.items} items</div>
              </div>
              <div>
                <div className="text-gray-600 text-xs">Amount</div>
                <div className="text-blue-600">₹{purchase.amount.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-gray-600 text-xs">Payment</div>
                <Badge variant="outline" className="text-xs">
                  {purchase.paymentStatus}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* FAB */}
      <div className="fixed bottom-20 right-4 z-30">
        <Button
          size="lg"
          className="h-14 w-14 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 shadow-xl"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
