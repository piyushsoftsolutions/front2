import { Download, Printer } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table';
import { ReportResult } from '../types/customReportTypes';
import { formatCurrency } from '../../../utils/formatters';
import { formatDate } from '../../../utils/dateUtils';

interface ReportPreviewProps {
  result: ReportResult;
}

export function ReportPreview({ result }: ReportPreviewProps) {
  const handleExport = (format: 'csv' | 'excel' | 'pdf') => {
    // Implement export logic here
    console.log(`Exporting as ${format}`);
  };

  const handlePrint = () => {
    window.print();
  };

  const formatCellValue = (value: any, columnType: string) => {
    if (value === null || value === undefined) return '-';
    
    switch (columnType) {
      case 'number':
        return typeof value === 'number' ? formatCurrency(value) : value;
      case 'date':
        return formatDate(value);
      case 'boolean':
        return value ? 'Yes' : 'No';
      default:
        return value;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Report Results</h3>
          <p className="text-sm text-muted-foreground">
            {result.totalRows} row(s) • Generated {new Date(result.generatedAt).toLocaleString()} • 
            Execution time: {result.executionTime.toFixed(2)}s
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => handleExport('csv')}>
            <Download className="h-4 w-4 mr-2" />
            CSV
          </Button>
          <Button size="sm" variant="outline" onClick={() => handleExport('excel')}>
            <Download className="h-4 w-4 mr-2" />
            Excel
          </Button>
          <Button size="sm" variant="outline" onClick={() => handleExport('pdf')}>
            <Download className="h-4 w-4 mr-2" />
            PDF
          </Button>
          <Button size="sm" variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      <div className="border rounded-lg">
        <ScrollArea className="h-[500px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                {result.columns.map((column) => (
                  <TableHead key={column.name}>
                    <div className="flex items-center gap-2">
                      {column.label}
                      <Badge variant="outline" className="text-[10px]">
                        {column.type}
                      </Badge>
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {result.rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={result.columns.length + 1} className="text-center py-8 text-muted-foreground">
                    No data found matching your criteria
                  </TableCell>
                </TableRow>
              ) : (
                result.rows.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                    {result.columns.map((column) => (
                      <TableCell key={column.name}>
                        {formatCellValue(row[column.name], column.type)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </div>

      {result.rows.length > 0 && (
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>Showing {result.rows.length} of {result.totalRows} rows</span>
          <span>Page 1 of 1</span>
        </div>
      )}
    </div>
  );
}
