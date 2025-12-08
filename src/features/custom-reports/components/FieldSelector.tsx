import { useState } from 'react';
import { Plus, X, Eye, EyeOff, Settings } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../../../components/ui/dialog';
import { Checkbox } from '../../../components/ui/checkbox';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { DataSource, ReportField, FieldMetadata, AggregationType } from '../types/customReportTypes';
import { getFieldsForDataSource } from '../config/fieldDefinitions';

interface FieldSelectorProps {
  dataSource: DataSource;
  selectedFields: ReportField[];
  onFieldsChange: (fields: ReportField[]) => void;
}

export function FieldSelector({ dataSource, selectedFields, onFieldsChange }: FieldSelectorProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedFieldForAdd, setSelectedFieldForAdd] = useState<FieldMetadata | null>(null);
  const [fieldAlias, setFieldAlias] = useState('');
  const [fieldAggregation, setFieldAggregation] = useState<AggregationType | 'none'>('none');
  
  const availableFields = getFieldsForDataSource(dataSource);
  const alreadySelectedFieldNames = selectedFields.map(f => f.field.name);

  const handleAddField = () => {
    if (!selectedFieldForAdd) return;

    const newField: ReportField = {
      id: `field-${Date.now()}`,
      field: selectedFieldForAdd,
      alias: fieldAlias || undefined,
      aggregation: (fieldAggregation !== 'none' ? fieldAggregation : undefined) as AggregationType | undefined,
      visible: true,
    };

    onFieldsChange([...selectedFields, newField]);
    
    // Reset form
    setSelectedFieldForAdd(null);
    setFieldAlias('');
    setFieldAggregation('none');
    setIsAddDialogOpen(false);
  };

  const handleRemoveField = (fieldId: string) => {
    onFieldsChange(selectedFields.filter(f => f.id !== fieldId));
  };

  const handleToggleVisibility = (fieldId: string) => {
    onFieldsChange(
      selectedFields.map(f =>
        f.id === fieldId ? { ...f, visible: !f.visible } : f
      )
    );
  };

  const handleUpdateField = (fieldId: string, updates: Partial<ReportField>) => {
    onFieldsChange(
      selectedFields.map(f =>
        f.id === fieldId ? { ...f, ...updates } : f
      )
    );
  };

  const aggregationOptions: { value: AggregationType; label: string }[] = [
    { value: 'sum', label: 'Sum' },
    { value: 'count', label: 'Count' },
    { value: 'avg', label: 'Average' },
    { value: 'min', label: 'Minimum' },
    { value: 'max', label: 'Maximum' },
    { value: 'distinct_count', label: 'Distinct Count' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Select the fields you want to include in your report
        </p>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Field
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Field to Report</DialogTitle>
              <DialogDescription>
                Select a field to add to your report and configure its settings.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label>Select Field</Label>
                <Select
                  value={selectedFieldForAdd?.name || ''}
                  onValueChange={(value) => {
                    const field = availableFields.find(f => f.name === value);
                    setSelectedFieldForAdd(field || null);
                    setFieldAlias('');
                    setFieldAggregation('none');
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a field..." />
                  </SelectTrigger>
                  <SelectContent>
                    <ScrollArea className="h-64">
                      {availableFields.map((field) => (
                        <SelectItem
                          key={field.name}
                          value={field.name}
                          disabled={alreadySelectedFieldNames.includes(field.name)}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span>{field.label}</span>
                            <Badge variant="outline" className="ml-2 text-[10px]">
                              {field.type}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </ScrollArea>
                  </SelectContent>
                </Select>
              </div>

              {selectedFieldForAdd && (
                <>
                  <div>
                    <Label>Column Name (Optional)</Label>
                    <Input
                      value={fieldAlias}
                      onChange={(e) => setFieldAlias(e.target.value)}
                      placeholder={selectedFieldForAdd.label}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Custom name for this column in the report
                    </p>
                  </div>

                  {selectedFieldForAdd.aggregatable && (
                    <div>
                      <Label>Aggregation (Optional)</Label>
                      <Select value={fieldAggregation} onValueChange={setFieldAggregation}>
                        <SelectTrigger>
                          <SelectValue placeholder="No aggregation" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">No aggregation</SelectItem>
                          {aggregationOptions.map((agg) => (
                            <SelectItem key={agg.value} value={agg.value}>
                              {agg.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground mt-1">
                        Apply mathematical operation on this field
                      </p>
                    </div>
                  )}
                </>
              )}

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddField} disabled={!selectedFieldForAdd}>
                  Add Field
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {selectedFields.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">No fields selected</p>
          <p className="text-sm text-muted-foreground mt-1">
            Click "Add Field" to start building your report
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {selectedFields.map((field, index) => (
            <div
              key={field.id}
              className="flex items-center justify-between p-3 border rounded-lg bg-card"
            >
              <div className="flex items-center gap-3 flex-1">
                <span className="text-sm text-muted-foreground w-6">{index + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">
                      {field.alias || field.field.label}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {field.field.type}
                    </Badge>
                    {field.aggregation && (
                      <Badge variant="secondary" className="text-[10px]">
                        {field.aggregation.toUpperCase()}
                      </Badge>
                    )}
                    {!field.visible && (
                      <Badge variant="secondary" className="text-[10px]">
                        Hidden
                      </Badge>
                    )}
                  </div>
                  {field.alias && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Field: {field.field.label}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleToggleVisibility(field.id)}
                  title={field.visible ? 'Hide column' : 'Show column'}
                >
                  {field.visible ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleRemoveField(field.id)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}