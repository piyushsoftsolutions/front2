import React from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { RefreshCw, Hash, Info } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  useGetNumberingSeriesQuery,
  useUpdateNumberingSeriesMutation,
  useResetNumberingSeriesMutation,
} from '../api/settingsApi';

export function NumberingSeriesSettings() {
  const { data: numberingSeries = [], isLoading } = useGetNumberingSeriesQuery();
  const [updateSeries] = useUpdateNumberingSeriesMutation();
  const [resetSeries] = useResetNumberingSeriesMutation();

  const handleUpdate = async (id: string, field: string, value: any) => {
    try {
      await updateSeries({ id, data: { [field]: value } }).unwrap();
      toast.success('Numbering series updated');
    } catch (error) {
      toast.error('Failed to update numbering series');
    }
  };

  const handleReset = async (id: string, voucherType: string) => {
    if (confirm(`Are you sure you want to reset the numbering series for ${voucherType}? This will reset the current number to the start number.`)) {
      try {
        await resetSeries(id).unwrap();
        toast.success('Numbering series reset successfully');
      } catch (error) {
        toast.error('Failed to reset numbering series');
      }
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">About Numbering Series</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Configure automatic numbering for all document types</li>
              <li>Customize prefix, suffix, and starting numbers</li>
              <li>Set reset periods (yearly, monthly, or never)</li>
              <li>Current number tracks the next number to be assigned</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Numbering Series List */}
      <div className="space-y-4">
        {numberingSeries.map((series) => (
          <div key={series.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-medium text-gray-900 flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  {series.voucherType}
                </h4>
                <p className="text-sm text-gray-500">
                  Current Format: {series.prefix}/{new Date().getFullYear()}/
                  {String(series.currentNumber).padStart(4, '0')}
                  {series.suffix || ''}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReset(series.id, series.voucherType)}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
            <div className="grid grid-cols-5 gap-3">
              <div>
                <Label className="text-xs">Prefix</Label>
                <Input
                  value={series.prefix}
                  onChange={(e) => handleUpdate(series.id, 'prefix', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs">Start Number</Label>
                <Input
                  type="number"
                  value={series.startNumber}
                  onChange={(e) => handleUpdate(series.id, 'startNumber', parseInt(e.target.value))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs">Current Number</Label>
                <Input
                  type="number"
                  value={series.currentNumber}
                  onChange={(e) => handleUpdate(series.id, 'currentNumber', parseInt(e.target.value))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs">Suffix (Optional)</Label>
                <Input
                  value={series.suffix || ''}
                  onChange={(e) => handleUpdate(series.id, 'suffix', e.target.value)}
                  className="mt-1"
                  placeholder="-FY25"
                />
              </div>
              <div>
                <Label className="text-xs">Reset Period</Label>
                <select
                  value={series.resetPeriod}
                  onChange={(e) => handleUpdate(series.id, 'resetPeriod', e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="never">Never</option>
                  <option value="yearly">Yearly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
