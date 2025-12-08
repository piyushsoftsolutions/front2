/**
 * Export Dialog Component
 * Export data in multiple formats
 */

import { useState } from 'react';
import { Download, FileText, Table, Code, FileJson } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Checkbox } from '../../../components/ui/checkbox';
import { Label } from '../../../components/ui/label';
import { DatePicker } from '../../../components/ui/date-picker';
import { DataEntity, ExportFormat, ExportOptions } from '../types';
import { FileParser } from '../utils/fileParser';
import { toast } from 'sonner';

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entity: DataEntity;
  data: Record<string, any>[];
}

export function ExportDialog({ open, onOpenChange, entity, data }: ExportDialogProps) {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('xlsx');
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [includeRelated, setIncludeRelated] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const formats: { value: ExportFormat; label: string; icon: any }[] = [
    { value: 'xlsx', label: 'Excel (.xlsx)', icon: Table },
    { value: 'csv', label: 'CSV (.csv)', icon: FileText },
    { value: 'json', label: 'JSON (.json)', icon: Code },
    { value: 'xml', label: 'XML (.xml)', icon: FileJson },
  ];

  const handleExport = async () => {
    try {
      setIsExporting(true);

      // Filter data by date range if provided
      let filteredData = [...data];
      if (dateFrom || dateTo) {
        filteredData = data.filter(record => {
          const recordDate = new Date(record.date || record.invoiceDate || record.createdAt);
          if (dateFrom && recordDate < dateFrom) return false;
          if (dateTo && recordDate > dateTo) return false;
          return true;
        });
      }

      if (filteredData.length === 0) {
        toast.error('No data to export with current filters');
        setIsExporting(false);
        return;
      }

      // Generate filename
      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `${entity}_export_${timestamp}`;

      // Export based on format
      switch (selectedFormat) {
        case 'xlsx':
          FileParser.exportToExcel(filteredData, `${filename}.xlsx`);
          break;
        case 'csv':
          FileParser.exportToCSV(filteredData, `${filename}.csv`);
          break;
        case 'json':
          FileParser.exportToJSON(filteredData, `${filename}.json`);
          break;
        case 'xml':
          exportToXML(filteredData, `${filename}.xml`);
          break;
      }

      toast.success(`Exported ${filteredData.length} ${entity} to ${selectedFormat.toUpperCase()}`);
      setIsExporting(false);
      onOpenChange(false);
    } catch (error) {
      toast.error('Export failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
      setIsExporting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Export {entity}</DialogTitle>
          <DialogDescription>
            Export your data in various formats
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Format Selection */}
          <div className="space-y-2">
            <Label>Export Format</Label>
            <div className="grid grid-cols-2 gap-2">
              {formats.map(format => {
                const Icon = format.icon;
                return (
                  <Button
                    key={format.value}
                    variant={selectedFormat === format.value ? 'default' : 'outline'}
                    onClick={() => setSelectedFormat(format.value)}
                    className="justify-start"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {format.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="space-y-2">
            <Label>Date Range (Optional)</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs text-gray-500">From</Label>
                <DatePicker
                  date={dateFrom}
                  onDateChange={setDateFrom}
                  placeholder="Start date"
                />
              </div>
              <div>
                <Label className="text-xs text-gray-500">To</Label>
                <DatePicker
                  date={dateTo}
                  onDateChange={setDateFrom}
                  placeholder="End date"
                />
              </div>
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-2">
            <Label>Options</Label>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="related"
                checked={includeRelated}
                onCheckedChange={(checked) => setIncludeRelated(checked as boolean)}
              />
              <Label htmlFor="related" className="text-sm cursor-pointer">
                Include related data (line items, attachments, etc.)
              </Label>
            </div>
          </div>

          {/* Preview Count */}
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              <span className="font-bold">{data.length} {entity}</span> will be exported
            </p>
            {(dateFrom || dateTo) && (
              <p className="text-xs text-blue-700 mt-1">
                Date filter will be applied during export
              </p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={isExporting}>
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Export data to XML format
 */
function exportToXML(data: Record<string, any>[], filename: string): void {
  const rootTag = filename.split('_')[0]; // e.g., "customers"
  const itemTag = rootTag.slice(0, -1); // e.g., "customer"
  
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += `<${rootTag}>\n`;
  
  data.forEach(record => {
    xml += `  <${itemTag}>\n`;
    Object.entries(record).forEach(([key, value]) => {
      const sanitizedValue = String(value || '').replace(/[<>&'"]/g, c => {
        switch (c) {
          case '<': return '<';
          case '>': return '>';
          case '&': return '&';
          case "'": return '&apos;';
          case '"': return '&quot;';
          default: return c;
        }
      });
      xml += `    <${key}>${sanitizedValue}</${key}>\n`;
    });
    xml += `  </${itemTag}>\n`;
  });
  
  xml += `</${rootTag}>`;
  
  const blob = new Blob([xml], { type: 'application/xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
