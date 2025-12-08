import { useState, useCallback } from 'react';
import { toast } from 'sonner@2.0.3';
import { formatCurrency, formatDate, formatIndianNumber } from '../utils/formatters';

/**
 * Export formats supported
 */
export type ExportFormat = 'csv' | 'excel' | 'pdf' | 'json';

/**
 * Export options configuration
 */
export interface ExportOptions {
  /** Name of the file (without extension) */
  filename?: string;
  /** Column headers to include */
  headers?: string[];
  /** Fields to export (if different from headers) */
  fields?: string[];
  /** Title for PDF/Excel exports */
  title?: string;
  /** Show Indian formatting (currency, numbers) */
  useIndianFormat?: boolean;
  /** Date format */
  dateFormat?: string;
  /** Additional metadata for PDF */
  metadata?: {
    company?: string;
    division?: string;
    reportDate?: string;
    financialYear?: string;
  };
}

/**
 * Hook for exporting data in various formats (CSV, Excel, PDF, JSON)
 * Handles Indian number formatting, currency, and business document standards
 * 
 * @example
 * ```tsx
 * const { exportData, isExporting } = useExport();
 * 
 * const handleExport = () => {
 *   exportData(customers, 'csv', {
 *     filename: 'customers-export',
 *     headers: ['Code', 'Name', 'Mobile', 'Balance'],
 *     fields: ['code', 'name', 'mobile', 'balance'],
 *     useIndianFormat: true
 *   });
 * };
 * ```
 */
export function useExport() {
  const [isExporting, setIsExporting] = useState(false);

  /**
   * Format cell value based on type and options
   */
  const formatCellValue = useCallback((value: any, useIndianFormat: boolean = false): string => {
    if (value === null || value === undefined) return '';
    
    // Handle dates
    if (value instanceof Date || (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value))) {
      return formatDate(new Date(value));
    }
    
    // Handle numbers
    if (typeof value === 'number') {
      // Check if it's a currency value (has decimal places or is large)
      if (value % 1 !== 0 || Math.abs(value) >= 1000) {
        return useIndianFormat ? formatCurrency(value) : value.toFixed(2);
      }
      return useIndianFormat ? formatIndianNumber(value) : value.toString();
    }
    
    // Handle booleans
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    
    // Handle arrays and objects
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    
    return String(value);
  }, []);

  /**
   * Export data as CSV format
   */
  const exportToCSV = useCallback((
    data: any[],
    options: ExportOptions = {}
  ) => {
    const {
      filename = 'export',
      headers,
      fields,
      useIndianFormat = false
    } = options;

    if (!data || data.length === 0) {
      toast.error('No data to export');
      return;
    }

    // Determine headers and fields
    const csvHeaders = headers || Object.keys(data[0]);
    const csvFields = fields || Object.keys(data[0]);

    // Create CSV content
    const csvRows = [
      csvHeaders.join(','), // Header row
      ...data.map(row => 
        csvFields.map(field => {
          const value = formatCellValue(row[field], useIndianFormat);
          // Escape quotes and wrap in quotes if contains comma
          return value.includes(',') || value.includes('"') 
            ? `"${value.replace(/"/g, '""')}"` 
            : value;
        }).join(',')
      )
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    downloadFile(blob, `${filename}.csv`);
    
    toast.success(`Exported ${data.length} records to CSV`);
  }, [formatCellValue]);

  /**
   * Export data as Excel format (using CSV with .xlsx extension)
   * Note: For true Excel format, would need xlsx library
   */
  const exportToExcel = useCallback((
    data: any[],
    options: ExportOptions = {}
  ) => {
    const {
      filename = 'export',
      headers,
      fields,
      title,
      metadata,
      useIndianFormat = true
    } = options;

    if (!data || data.length === 0) {
      toast.error('No data to export');
      return;
    }

    // Determine headers and fields
    const excelHeaders = headers || Object.keys(data[0]);
    const excelFields = fields || Object.keys(data[0]);

    // Build Excel-compatible CSV with metadata
    const rows: string[] = [];
    
    // Add title if provided
    if (title) {
      rows.push(title);
      rows.push(''); // Empty row
    }

    // Add metadata if provided
    if (metadata) {
      if (metadata.company) rows.push(`Company:,${metadata.company}`);
      if (metadata.division) rows.push(`Division:,${metadata.division}`);
      if (metadata.reportDate) rows.push(`Report Date:,${metadata.reportDate}`);
      if (metadata.financialYear) rows.push(`Financial Year:,${metadata.financialYear}`);
      rows.push(''); // Empty row
    }

    // Add headers
    rows.push(excelHeaders.join(','));

    // Add data rows
    data.forEach(row => {
      const values = excelFields.map(field => {
        const value = formatCellValue(row[field], useIndianFormat);
        return value.includes(',') || value.includes('"')
          ? `"${value.replace(/"/g, '""')}"`
          : value;
      });
      rows.push(values.join(','));
    });

    // Add summary row if numeric data
    const numericFields = excelFields.filter(field => 
      data.some(row => typeof row[field] === 'number')
    );
    
    if (numericFields.length > 0) {
      rows.push(''); // Empty row
      const summaryRow = excelFields.map(field => {
        if (numericFields.includes(field)) {
          const sum = data.reduce((acc, row) => acc + (Number(row[field]) || 0), 0);
          return formatCellValue(sum, useIndianFormat);
        }
        return field === excelFields[0] ? 'Total:' : '';
      });
      rows.push(summaryRow.join(','));
    }

    const content = rows.join('\n');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    downloadFile(blob, `${filename}.csv`);
    
    toast.success(`Exported ${data.length} records to Excel format`);
  }, [formatCellValue]);

  /**
   * Export data as PDF format
   * Note: Creates a printable HTML page that can be printed as PDF
   */
  const exportToPDF = useCallback((
    data: any[],
    options: ExportOptions = {}
  ) => {
    const {
      filename = 'export',
      headers,
      fields,
      title = 'Report',
      metadata,
      useIndianFormat = true
    } = options;

    if (!data || data.length === 0) {
      toast.error('No data to export');
      return;
    }

    // Determine headers and fields
    const pdfHeaders = headers || Object.keys(data[0]);
    const pdfFields = fields || Object.keys(data[0]);

    // Create HTML content for PDF
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    @media print {
      @page { margin: 1cm; size: A4 landscape; }
      body { margin: 0; }
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      padding: 20px;
      background: white;
    }
    .header {
      text-align: center;
      margin-bottom: 20px;
      border-bottom: 2px solid #e65100;
      padding-bottom: 10px;
    }
    .header h1 {
      color: #e65100;
      margin: 0 0 10px 0;
      font-size: 24px;
    }
    .metadata {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 20px;
      font-size: 12px;
    }
    .metadata-item {
      display: flex;
      gap: 10px;
    }
    .metadata-label {
      font-weight: 600;
      color: #666;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
      margin-top: 20px;
    }
    th {
      background-color: #e65100;
      color: white;
      padding: 10px 8px;
      text-align: left;
      font-weight: 600;
      border: 1px solid #d84315;
    }
    td {
      padding: 8px;
      border: 1px solid #ddd;
    }
    tr:nth-child(even) {
      background-color: #fff8e1;
    }
    tr:hover {
      background-color: #ffe0b2;
    }
    .numeric {
      text-align: right;
    }
    .summary-row {
      font-weight: 600;
      background-color: #ffb74d !important;
      border-top: 2px solid #e65100;
    }
    .footer {
      margin-top: 30px;
      text-align: center;
      font-size: 10px;
      color: #666;
      border-top: 1px solid #ddd;
      padding-top: 10px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${title}</h1>
  </div>
  
  ${metadata ? `
  <div class="metadata">
    ${metadata.company ? `<div class="metadata-item"><span class="metadata-label">Company:</span><span>${metadata.company}</span></div>` : ''}
    ${metadata.division ? `<div class="metadata-item"><span class="metadata-label">Division:</span><span>${metadata.division}</span></div>` : ''}
    ${metadata.reportDate ? `<div class="metadata-item"><span class="metadata-label">Report Date:</span><span>${metadata.reportDate}</span></div>` : ''}
    ${metadata.financialYear ? `<div class="metadata-item"><span class="metadata-label">Financial Year:</span><span>${metadata.financialYear}</span></div>` : ''}
  </div>
  ` : ''}
  
  <table>
    <thead>
      <tr>
        ${pdfHeaders.map(header => `<th>${header}</th>`).join('')}
      </tr>
    </thead>
    <tbody>
      ${data.map(row => `
        <tr>
          ${pdfFields.map(field => {
            const value = formatCellValue(row[field], useIndianFormat);
            const isNumeric = typeof row[field] === 'number';
            return `<td class="${isNumeric ? 'numeric' : ''}">${value}</td>`;
          }).join('')}
        </tr>
      `).join('')}
    </tbody>
  </table>
  
  <div class="footer">
    <p>Generated on ${formatDate(new Date())} | Total Records: ${data.length}</p>
  </div>
  
  <script>
    // Auto-print when loaded
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>`;

    // Open in new window and trigger print
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      toast.success('PDF print preview opened');
    } else {
      toast.error('Please allow pop-ups to export PDF');
    }
  }, [formatCellValue]);

  /**
   * Export data as JSON format
   */
  const exportToJSON = useCallback((
    data: any[],
    options: ExportOptions = {}
  ) => {
    const {
      filename = 'export',
      title,
      metadata
    } = options;

    if (!data || data.length === 0) {
      toast.error('No data to export');
      return;
    }

    // Create JSON structure with metadata
    const jsonData = {
      ...(title && { title }),
      ...(metadata && { metadata }),
      exportDate: new Date().toISOString(),
      recordCount: data.length,
      data: data
    };

    const jsonContent = JSON.stringify(jsonData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    downloadFile(blob, `${filename}.json`);
    
    toast.success(`Exported ${data.length} records to JSON`);
  }, []);

  /**
   * Main export function - routes to appropriate format handler
   */
  const exportData = useCallback(async (
    data: any[],
    format: ExportFormat,
    options: ExportOptions = {}
  ) => {
    setIsExporting(true);
    
    try {
      switch (format) {
        case 'csv':
          exportToCSV(data, options);
          break;
        case 'excel':
          exportToExcel(data, options);
          break;
        case 'pdf':
          exportToPDF(data, options);
          break;
        case 'json':
          exportToJSON(data, options);
          break;
        default:
          toast.error(`Unsupported export format: ${format}`);
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export data');
    } finally {
      setIsExporting(false);
    }
  }, [exportToCSV, exportToExcel, exportToPDF, exportToJSON]);

  return {
    /** Export data in the specified format */
    exportData,
    /** Whether an export is currently in progress */
    isExporting,
    /** Individual export functions for direct use */
    exportToCSV,
    exportToExcel,
    exportToPDF,
    exportToJSON
  };
}

/**
 * Helper function to trigger file download
 */
function downloadFile(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
