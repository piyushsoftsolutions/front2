import React from 'react';
import {
  UserCircle, Building2, Settings, Bell, Lock, HelpCircle,
  FileText, Download, Moon, Sun, Globe, ChevronRight, LogOut
} from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';

export function MobileProfile() {
  const profileInfo = {
    name: 'Admin User',
    email: 'admin@acme.com',
    role: 'Administrator',
    company: 'Acme Corporation',
    division: 'Main Branch',
  };

  const settings = [
    {
      title: 'Account',
      items: [
        { icon: UserCircle, label: 'Profile Settings', description: 'Edit your personal information' },
        { icon: Lock, label: 'Change Password', description: 'Update your security credentials' },
        { icon: Building2, label: 'Switch Division', description: 'Main Branch' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', description: 'Manage notification settings', toggle: true },
        { icon: Moon, label: 'Dark Mode', description: 'Switch to dark theme', toggle: true },
        { icon: Globe, label: 'Language', description: 'English (India)' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & Support', description: 'Get help with the app' },
        { icon: FileText, label: 'Documentation', description: 'View user guides' },
        { icon: Download, label: 'Download Reports', description: 'Access exported reports' },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-orange-200 z-10 p-4">
        <h1 className="text-xl">Profile & Settings</h1>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Profile Card */}
        <Card className="p-6 border-orange-200">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white text-3xl">
              {profileInfo.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="text-xl">{profileInfo.name}</div>
              <div className="text-sm text-gray-600 mt-1">{profileInfo.email}</div>
              <div className="inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full bg-orange-100 text-orange-700 text-xs">
                {profileInfo.role}
              </div>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-600 text-xs mb-1">Company</div>
              <div>{profileInfo.company}</div>
            </div>
            <div>
              <div className="text-gray-600 text-xs mb-1">Division</div>
              <div>{profileInfo.division}</div>
            </div>
          </div>
        </Card>

        {/* Settings Sections */}
        {settings.map((section, idx) => (
          <Card key={idx} className="p-4 border-orange-200">
            <div className="text-sm text-gray-600 mb-3">{section.title}</div>
            <div className="space-y-1">
              {section.items.map((item, itemIdx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIdx}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 transition-colors"
                  >
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-orange-600" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm">{item.label}</div>
                      <div className="text-xs text-gray-600 mt-0.5">
                        {item.description}
                      </div>
                    </div>
                    {item.toggle ? (
                      <Switch />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </Card>
        ))}

        {/* App Info */}
        <Card className="p-4 border-orange-200 text-center">
          <div className="text-3xl mb-3">🕉️</div>
          <div>ERP Mobile</div>
          <div className="text-sm text-gray-600 mt-1">Version 1.0.0</div>
          <div className="text-xs text-gray-500 mt-2">
            © 2024 Acme Corporation. All rights reserved.
          </div>
        </Card>

        {/* Logout Button */}
        <Button
          variant="outline"
          className="w-full text-red-600 border-red-300 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
