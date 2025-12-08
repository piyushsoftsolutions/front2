import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Shield, Users, Building2, MapPin } from 'lucide-react';

export default function AdminPortal() {
  const navigate = useNavigate();

  const adminTools = [
    {
      title: 'Ticket Management',
      description: 'Manage and resolve support tickets from users',
      icon: MessageSquare,
      path: '/ticket-management',
      color: 'from-orange-500 to-amber-600',
      stats: '10 Open Tickets',
    },
    {
      title: 'Audit Trail',
      description: 'Track all system activities and changes',
      icon: Shield,
      path: '/audit-trail',
      color: 'from-blue-600 to-indigo-700',
      stats: '15 New Entries',
    },
    {
      title: 'User Management',
      description: 'Manage user accounts and permissions',
      icon: Users,
      path: '/masters/users',
      color: 'from-purple-600 to-pink-600',
      stats: '25 Active Users',
    },
    {
      title: 'Company Master',
      description: 'Manage company information',
      icon: Building2,
      path: '/masters/companies',
      color: 'from-green-600 to-teal-600',
      stats: '5 Companies',
    },
    {
      title: 'Division Master',
      description: 'Manage division/branch information',
      icon: MapPin,
      path: '/masters/divisions',
      color: 'from-red-600 to-orange-600',
      stats: '12 Divisions',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl mb-2">Administration Portal</h1>
          <p className="text-indigo-100">
            Manage system administration, users, and monitoring
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.path}
                onClick={() => navigate(tool.path)}
                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all cursor-pointer overflow-hidden group"
              >
                <div className={`h-2 bg-gradient-to-r ${tool.color}`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${tool.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                      {tool.stats}
                    </span>
                  </div>
                  <h3 className="text-lg mb-2 text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-gray-600">{tool.description}</p>
                  <div className="mt-4 flex items-center text-indigo-600 text-sm group-hover:translate-x-1 transition-transform">
                    <span>Open →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-lg mb-4 text-gray-900">System Overview</h2>
          <div className="grid grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl text-indigo-600 mb-1">25</p>
              <p className="text-sm text-gray-600">Active Users</p>
            </div>
            <div className="text-center">
              <p className="text-3xl text-orange-600 mb-1">10</p>
              <p className="text-sm text-gray-600">Open Tickets</p>
            </div>
            <div className="text-center">
              <p className="text-3xl text-blue-600 mb-1">1,234</p>
              <p className="text-sm text-gray-600">Audit Entries</p>
            </div>
            <div className="text-center">
              <p className="text-3xl text-green-600 mb-1">5</p>
              <p className="text-sm text-gray-600">Companies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
