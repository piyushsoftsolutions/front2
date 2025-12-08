import { useEffect, useState } from 'react';
import { X, RefreshCw, Download, Printer, Settings } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Separator } from '../../../components/ui/separator';
import { toast } from 'sonner@2.0.3';
import { ReportTemplate, ReportResult } from '../types/customReportTypes';
import { useExecuteReportMutation } from '../api/customReportsApi';
import { ReportPreview } from './ReportPreview';

interface ReportExecutorProps {
  template: ReportTemplate;
  onClose: () => void;
}

export function ReportExecutor({ template, onClose }: ReportExecutorProps) {
  const [executeReport, { isLoading, data: result, error }] = useExecuteReportMutation();

  useEffect(() => {
    handleExecute();
  }, [template.id]);

  const handleExecute = async () => {
    try {
      await executeReport({ template }).unwrap();
    } catch (error) {
      toast.error('Failed to execute report');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold">{template.name}</h2>
              {template.isPublic && (
                <Badge variant="default">Public</Badge>
              )}
              <Badge variant="outline">{template.dataSource}</Badge>
              {template.category && (
                <Badge variant="secondary">{template.category}</Badge>
              )}
            </div>
            {template.description && (
              <p className="text-sm text-muted-foreground mt-2">
                {template.description}
              </p>
            )}
            
            <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
              <div>
                <span className="font-medium">{template.fields.length}</span> fields
              </div>
              <div>
                <span className="font-medium">{template.conditions.length}</span> filters
              </div>
              <div>
                <span className="font-medium">{template.sorts.length}</span> sorts
              </div>
              {template.limit && (
                <div>
                  Limit: <span className="font-medium">{template.limit}</span> rows
                </div>
              )}
            </div>

            {template.tags && template.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {template.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleExecute}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="ghost" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      <Separator />

      {/* Results */}
      {isLoading && (
        <Card className="p-12">
          <div className="text-center">
            <RefreshCw className="h-12 w-12 mx-auto text-muted-foreground animate-spin mb-4" />
            <p className="text-muted-foreground">Executing report...</p>
          </div>
        </Card>
      )}

      {error && (
        <Card className="p-12">
          <div className="text-center">
            <p className="text-destructive mb-2">Failed to execute report</p>
            <p className="text-sm text-muted-foreground">
              Please try again or contact support if the problem persists
            </p>
            <Button onClick={handleExecute} className="mt-4">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        </Card>
      )}

      {result && !isLoading && (
        <Card className="p-6">
          <ReportPreview result={result} />
        </Card>
      )}
    </div>
  );
}
