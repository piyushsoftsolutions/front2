import React, { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Save, RefreshCw, Building } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} from '../api/settingsApi';

export function GeneralSettings() {
  const { data: settings, isLoading } = useGetSettingsQuery();
  const [updateSettings, { isLoading: isSaving }] = useUpdateSettingsMutation();
  const [formData, setFormData] = useState(settings || {});

  React.useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleSave = async () => {
    try {
      await updateSettings(formData).unwrap();
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      {/* Company Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
          <Building className="w-5 h-5" />
          Company Information
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              value={formData.companyName || ''}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="financialYearStart">Financial Year Start</Label>
            <Input
              id="financialYearStart"
              type="date"
              value={formData.financialYearStart || ''}
              onChange={(e) => setFormData({ ...formData, financialYearStart: e.target.value })}
              className="mt-1"
            />
          </div>
        </div>
      </div>

      {/* Regional Settings */}
      <div className="space-y-4 pt-6 border-t">
        <h3 className="text-lg font-medium text-gray-900">Regional Settings</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label htmlFor="currency">Currency</Label>
            <select
              id="currency"
              value={formData.currency || 'INR'}
              onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
          <div>
            <Label htmlFor="dateFormat">Date Format</Label>
            <select
              id="dateFormat"
              value={formData.dateFormat || 'DD/MM/YYYY'}
              onChange={(e) => setFormData({ ...formData, dateFormat: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
          <div>
            <Label htmlFor="timeZone">Time Zone</Label>
            <select
              id="timeZone"
              value={formData.timeZone || 'Asia/Kolkata'}
              onChange={(e) => setFormData({ ...formData, timeZone: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
              <option value="America/New_York">America/New York (EST)</option>
              <option value="Europe/London">Europe/London (GMT)</option>
              <option value="Asia/Dubai">Asia/Dubai (GST)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tax Settings */}
      <div className="space-y-4 pt-6 border-t">
        <h3 className="text-lg font-medium text-gray-900">Tax Configuration</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div>
              <Label htmlFor="taxEnabled">Enable Tax</Label>
              <p className="text-sm text-gray-500">Enable tax calculations in transactions</p>
            </div>
            <Switch
              id="taxEnabled"
              checked={formData.taxEnabled || false}
              onCheckedChange={(checked) => setFormData({ ...formData, taxEnabled: checked })}
            />
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <Label htmlFor="gstEnabled">Enable GST</Label>
              <p className="text-sm text-gray-500">Enable GST calculations and reporting</p>
            </div>
            <Switch
              id="gstEnabled"
              checked={formData.gstEnabled || false}
              onCheckedChange={(checked) => setFormData({ ...formData, gstEnabled: checked })}
            />
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <Label htmlFor="tdsEnabled">Enable TDS</Label>
              <p className="text-sm text-gray-500">Enable TDS deductions and reporting</p>
            </div>
            <Switch
              id="tdsEnabled"
              checked={formData.tdsEnabled || false}
              onCheckedChange={(checked) => setFormData({ ...formData, tdsEnabled: checked })}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-6 border-t">
        <Button variant="outline" onClick={() => setFormData(settings || {})}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset
        </Button>
        <Button onClick={handleSave} disabled={isSaving}>
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}
