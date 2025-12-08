import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { ReportTemplateManager } from './ReportTemplateManager';
import { ReportBuilder } from './ReportBuilder';
import { ReportExecutor } from './ReportExecutor';
import { ReportTemplate } from '../types/customReportTypes';

type ViewMode = 'list' | 'builder' | 'execute';

export function CustomReports() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [editingTemplate, setEditingTemplate] = useState<ReportTemplate | null>(null);
  const [executingTemplate, setExecutingTemplate] = useState<ReportTemplate | null>(null);

  const handleNew = () => {
    setEditingTemplate(null);
    setViewMode('builder');
  };

  const handleEdit = (template: ReportTemplate) => {
    setEditingTemplate(template);
    setViewMode('builder');
  };

  const handleExecute = (template: ReportTemplate) => {
    setExecutingTemplate(template);
    setViewMode('execute');
  };

  const handleSave = () => {
    setViewMode('list');
    setEditingTemplate(null);
  };

  const handleCancel = () => {
    setViewMode('list');
    setEditingTemplate(null);
    setExecutingTemplate(null);
  };

  return (
    <div className="space-y-6">
      {viewMode !== 'list' && (
        <Button variant="ghost" onClick={handleCancel} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Templates
        </Button>
      )}

      {viewMode === 'list' && (
        <ReportTemplateManager
          onNew={handleNew}
          onEdit={handleEdit}
          onExecute={handleExecute}
        />
      )}

      {viewMode === 'builder' && (
        <ReportBuilder
          templateId={editingTemplate?.id}
          initialData={editingTemplate || undefined}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {viewMode === 'execute' && executingTemplate && (
        <ReportExecutor
          template={executingTemplate}
          onClose={handleCancel}
        />
      )}
    </div>
  );
}
