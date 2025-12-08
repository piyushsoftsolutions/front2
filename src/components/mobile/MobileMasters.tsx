import React from 'react';
import {
  Users, Package, Building2, Truck, UserCircle, Briefcase,
  FileText, CreditCard, ChevronRight, Plus, Search
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

export function MobileMasters() {
  const masterGroups = [
    {
      title: 'Parties',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      masters: [
        { name: 'Customers', count: 145, icon: UserCircle },
        { name: 'Suppliers', count: 78, icon: Briefcase },
        { name: 'Brokers', count: 12, icon: Users },
        { name: 'Salespersons', count: 8, icon: UserCircle },
      ],
    },
    {
      title: 'Inventory',
      icon: Package,
      color: 'from-green-500 to-green-600',
      masters: [
        { name: 'Products', count: 567, icon: Package },
        { name: 'Categories', count: 34, icon: FileText },
        { name: 'Groups', count: 12, icon: FileText },
      ],
    },
    {
      title: 'Accounts',
      icon: CreditCard,
      color: 'from-purple-500 to-purple-600',
      masters: [
        { name: 'Ledger Accounts', count: 234, icon: FileText },
        { name: 'Groups', count: 45, icon: FileText },
      ],
    },
    {
      title: 'Logistics',
      icon: Truck,
      color: 'from-orange-500 to-orange-600',
      masters: [
        { name: 'Transporters', count: 23, icon: Truck },
        { name: 'Trucks', count: 56, icon: Truck },
      ],
    },
    {
      title: 'Tax & Compliance',
      icon: FileText,
      color: 'from-red-500 to-red-600',
      masters: [
        { name: 'GST Masters', count: 8, icon: FileText },
        { name: 'TDS Masters', count: 12, icon: FileText },
      ],
    },
    {
      title: 'Organization',
      icon: Building2,
      color: 'from-indigo-500 to-indigo-600',
      masters: [
        { name: 'Companies', count: 3, icon: Building2 },
        { name: 'Divisions', count: 5, icon: Building2 },
        { name: 'Projects', count: 18, icon: FileText },
        { name: 'Users', count: 12, icon: Users },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-orange-200 z-10 p-4 space-y-3">
        <div>
          <h1 className="text-xl">Masters</h1>
          <p className="text-sm text-gray-600 mt-1">Manage all master data</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search masters..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {masterGroups.map((group, idx) => {
          const GroupIcon = group.icon;
          return (
            <Card key={idx} className="p-4 border-orange-200">
              {/* Group Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                  <GroupIcon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <div>{group.title}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {group.masters.length} types
                  </div>
                </div>
              </div>

              {/* Master Items */}
              <div className="space-y-2">
                {group.masters.map((master, masterIdx) => {
                  const MasterIcon = master.icon;
                  return (
                    <button
                      key={masterIdx}
                      className="w-full flex items-center gap-3 p-3 rounded-lg border border-orange-100 hover:bg-orange-50 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
                        <MasterIcon className="h-5 w-5 text-orange-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-sm">{master.name}</div>
                        <div className="text-xs text-gray-600 mt-0.5">
                          {master.count} entries
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </button>
                  );
                })}
              </div>
            </Card>
          );
        })}

        {/* Quick Add */}
        <Card className="p-4 border-orange-200 border-dashed">
          <div className="text-center">
            <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-3">
              <Plus className="h-6 w-6 text-orange-600" />
            </div>
            <div className="text-sm">Quick Add Master</div>
            <div className="text-xs text-gray-600 mt-1 mb-3">
              Add commonly used masters quickly
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1">
                <UserCircle className="h-4 w-4 mr-1" />
                Customer
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                <Package className="h-4 w-4 mr-1" />
                Product
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
