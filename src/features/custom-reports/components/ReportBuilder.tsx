import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form@7.55.0';
import { Plus, Play, Save, X, Settings2, Eye, Download } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Badge } from '../../../components/ui/badge';
import { Separator } from '../../../components/ui/separator';
import { Switch } from '../../../components/ui/switch';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { toast } from 'sonner@2.0.3';
import { ReportTemplateFormData, ReportField, ReportCondition, ReportSort, DataSource } from '../types/customReportTypes';
import { getAvailableDataSources, getFieldsForDataSource, getOperatorsForFieldType } from '../config/fieldDefinitions';
import { FieldSelector } from './FieldSelector';
import { ConditionBuilder } from './ConditionBuilder';
import { SortBuilder } from './SortBuilder';
import { ReportPreview } from './ReportPreview';
import { useCreateReportTemplateMutation, useUpdateReportTemplateMutation, useExecuteReportMutation } from '../api/customReportsApi';

interface ReportBuilderProps {
  templateId?: string;
  initialData?: Partial<ReportTemplateFormData>;
  onSave?: (templateId: string) => void;
  onCancel?: () => void;
}

export function ReportBuilder({ templateId, initialData, onSave, onCancel }: ReportBuilderProps) {
  const [selectedDataSource, setSelectedDataSource] = useState<DataSource | ''>(initialData?.dataSource || '');
  const [selectedFields, setSelectedFields] = useState<ReportField[]>(initialData?.fields || []);
  const [conditions, setConditions] = useState<ReportCondition[]>(initialData?.conditions || []);
  const [sorts, setSorts] = useState<ReportSort[]>(initialData?.sorts || []);
  const [showPreview, setShowPreview] = useState(false);
  
  const [createTemplate, { isLoading: isCreating }] = useCreateReportTemplateMutation();
  const [updateTemplate, { isLoading: isUpdating }] = useUpdateReportTemplateMutation();
  const [executeReport, { isLoading: isExecuting, data: reportResult }] = useExecuteReportMutation();

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ReportTemplateFormData>({
    defaultValues: {
      name: initialData?.name || '',
      description: initialData?.description || '',
      category: initialData?.category || '',
      dataSource: initialData?.dataSource || '' as DataSource,
      isPublic: initialData?.isPublic || false,
      limit: initialData?.limit || 100,
      tags: initialData?.tags || [],
    },
  });

  const dataSources = getAvailableDataSources();

  useEffect(() => {
    if (selectedDataSource) {
      setValue('dataSource', selectedDataSource);
    }
  }, [selectedDataSource, setValue]);

  const handleDataSourceChange = (value: string) => {
    setSelectedDataSource(value as DataSource);
    // Clear fields when data source changes
    setSelectedFields([]);
    setConditions([]);
    setSorts([]);
  };

  const handleSaveTemplate = async (formData: ReportTemplateFormData) => {
    if (!selectedDataSource) {
      toast.error('Please select a data source');
      return;
    }

    if (selectedFields.length === 0) {
      toast.error('Please select at least one field');
      return;
    }

    const templateData: ReportTemplateFormData = {
      ...formData,
      dataSource: selectedDataSource,
      fields: selectedFields,
      conditions,
      sorts,
    };

    try {
      if (templateId) {
        await updateTemplate({ id: templateId, data: templateData }).unwrap();
        toast.success('Report template updated successfully');
      } else {
        const result = await createTemplate(templateData).unwrap();
        toast.success('Report template created successfully');
        onSave?.(result.id);
      }
    } catch (error) {
      toast.error('Failed to save report template');
    }
  };

  const handleRunReport = async () => {
    if (!selectedDataSource || selectedFields.length === 0) {
      toast.error('Please configure the report before running');
      return;
    }

    const tempTemplate = {
      id: 'temp',
      name: watch('name') || 'Unnamed Report',
      dataSource: selectedDataSource,
      fields: selectedFields,
      conditions,
      sorts,
      limit: watch('limit'),
      createdBy: 'current-user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPublic: false,
    };

    try {
      await executeReport({ template: tempTemplate }).unwrap();
      setShowPreview(true);
      toast.success('Report executed successfully');
    } catch (error) {
      toast.error('Failed to execute report');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Custom Report Builder</h2>
          <p className="text-sm text-muted-foreground">
            Build your custom reports by selecting fields, adding filters, and saving templates
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleRunReport}
            disabled={isExecuting || !selectedDataSource || selectedFields.length === 0}
          >
            <Play className="h-4 w-4 mr-2" />
            Run Report
          </Button>
          <Button
            onClick={handleSubmit(handleSaveTemplate)}
            disabled={isCreating || isUpdating}
          >
            <Save className="h-4 w-4 mr-2" />
            {templateId ? 'Update' : 'Save'} Template
          </Button>
          {onCancel && (
            <Button variant="ghost" onClick={onCancel}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Configuration */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center">
              <Settings2 className="h-4 w-4 mr-2" />
              Report Details
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Report Name *</Label>
                <Input
                  id="name"
                  {...register('name', { required: 'Name is required' })}
                  placeholder="e.g., Monthly Sales Summary"
                />
                {errors.name && (
                  <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  {...register('description')}
                  placeholder="Describe what this report shows..."
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    {...register('category')}
                    placeholder="e.g., Sales, Purchase"
                  />
                </div>

                <div>
                  <Label htmlFor="limit">Row Limit</Label>
                  <Input
                    id="limit"
                    type="number"
                    {...register('limit')}
                    placeholder="100"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="isPublic">Share with other users</Label>
                <Switch
                  id="isPublic"
                  checked={watch('isPublic')}
                  onCheckedChange={(checked) => setValue('isPublic', checked)}
                />
              </div>
            </div>
          </Card>

          {/* Data Source Selection */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Data Source *</h3>
            <Select value={selectedDataSource} onValueChange={handleDataSourceChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select a data source..." />
              </SelectTrigger>
              <SelectContent>
                {dataSources.map((ds) => (
                  <SelectItem key={ds.value} value={ds.value}>
                    {ds.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedDataSource && (
              <p className="text-sm text-muted-foreground mt-2">
                Selected: <Badge variant="secondary">{dataSources.find(d => d.value === selectedDataSource)?.label}</Badge>
              </p>
            )}
          </Card>

          {/* Tabs for Fields, Filters, Sorting */}
          {selectedDataSource && (
            <Card className="p-6">
              <Tabs defaultValue="fields">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="fields">
                    Fields ({selectedFields.length})
                  </TabsTrigger>
                  <TabsTrigger value="filters">
                    Filters ({conditions.length})
                  </TabsTrigger>
                  <TabsTrigger value="sorting">
                    Sorting ({sorts.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="fields" className="space-y-4 mt-4">
                  <FieldSelector
                    dataSource={selectedDataSource}
                    selectedFields={selectedFields}
                    onFieldsChange={setSelectedFields}
                  />
                </TabsContent>

                <TabsContent value="filters" className="space-y-4 mt-4">
                  <ConditionBuilder
                    dataSource={selectedDataSource}
                    conditions={conditions}
                    onConditionsChange={setConditions}
                  />
                </TabsContent>

                <TabsContent value="sorting" className="space-y-4 mt-4">
                  <SortBuilder
                    dataSource={selectedDataSource}
                    sorts={sorts}
                    onSortsChange={setSorts}
                  />
                </TabsContent>
              </Tabs>
            </Card>
          )}
        </div>

        {/* Right Panel - Summary */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Report Summary</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-muted-foreground">Data Source:</span>
                <p className="font-medium">
                  {selectedDataSource ? dataSources.find(d => d.value === selectedDataSource)?.label : 'Not selected'}
                </p>
              </div>
              <Separator />
              <div>
                <span className="text-muted-foreground">Selected Fields:</span>
                <p className="font-medium">{selectedFields.length} field(s)</p>
              </div>
              <Separator />
              <div>
                <span className="text-muted-foreground">Active Filters:</span>
                <p className="font-medium">{conditions.length} condition(s)</p>
              </div>
              <Separator />
              <div>
                <span className="text-muted-foreground">Sort Rules:</span>
                <p className="font-medium">{sorts.length} rule(s)</p>
              </div>
            </div>

            {selectedFields.length > 0 && (
              <>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <span className="text-sm text-muted-foreground">Selected Fields:</span>
                  <ScrollArea className="h-32">
                    <div className="space-y-1">
                      {selectedFields.map((field) => (
                        <div key={field.id} className="text-xs">
                          <Badge variant="outline" className="mr-1">
                            {field.alias || field.field.label}
                          </Badge>
                          {field.aggregation && (
                            <Badge variant="secondary" className="text-[10px]">
                              {field.aggregation}
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </>
            )}
          </Card>

          {reportResult && showPreview && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Quick Preview</h3>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowPreview(false)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              <div className="text-sm space-y-2">
                <p className="text-muted-foreground">
                  {reportResult.totalRows} rows returned
                </p>
                <p className="text-muted-foreground">
                  Execution time: {reportResult.executionTime.toFixed(2)}s
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-2"
                  onClick={() => window.open('#', '_blank')}
                >
                  <Eye className="h-3 w-3 mr-2" />
                  View Full Results
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Preview Modal/Section */}
      {reportResult && showPreview && (
        <Card className="p-6 mt-6">
          <ReportPreview result={reportResult} />
        </Card>
      )}
    </div>
  );
}
