import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../../../components/ui/dialog';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { DataSource, ReportCondition, FieldMetadata, OperatorType } from '../types/customReportTypes';
import { getFieldsForDataSource, getOperatorsForFieldType } from '../config/fieldDefinitions';
import { DatePicker } from '../../../components/ui/date-picker';
import { Checkbox } from '../../../components/ui/checkbox';

interface ConditionBuilderProps {
  dataSource: DataSource;
  conditions: ReportCondition[];
  onConditionsChange: (conditions: ReportCondition[]) => void;
}

export function ConditionBuilder({ dataSource, conditions, onConditionsChange }: ConditionBuilderProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedField, setSelectedField] = useState<FieldMetadata | null>(null);
  const [selectedOperator, setSelectedOperator] = useState<OperatorType | ''>('');
  const [conditionValue, setConditionValue] = useState<any>('');
  const [conditionValue2, setConditionValue2] = useState<any>(''); // For 'between' operator
  const [logicalOperator, setLogicalOperator] = useState<'AND' | 'OR'>('AND');
  
  const availableFields = getFieldsForDataSource(dataSource).filter(f => f.filterable !== false);

  const handleAddCondition = () => {
    if (!selectedField || !selectedOperator) return;

    const newCondition: ReportCondition = {
      id: `condition-${Date.now()}`,
      field: selectedField,
      operator: selectedOperator as OperatorType,
      value: conditionValue,
      value2: selectedOperator === 'between' ? conditionValue2 : undefined,
      logicalOperator: conditions.length > 0 ? logicalOperator : undefined,
    };

    onConditionsChange([...conditions, newCondition]);
    
    // Reset form
    setSelectedField(null);
    setSelectedOperator('');
    setConditionValue('');
    setConditionValue2('');
    setIsAddDialogOpen(false);
  };

  const handleRemoveCondition = (conditionId: string) => {
    onConditionsChange(conditions.filter(c => c.id !== conditionId));
  };

  const renderValueInput = () => {
    if (!selectedField || !selectedOperator) return null;
    
    // No value needed for these operators
    if (selectedOperator === 'is_null' || selectedOperator === 'is_not_null') {
      return null;
    }

    switch (selectedField.type) {
      case 'date':
        return (
          <div>
            <Label>Value</Label>
            <DatePicker
              value={conditionValue ? new Date(conditionValue) : undefined}
              onChange={(date) => setConditionValue(date?.toISOString().split('T')[0] || '')}
            />
            {selectedOperator === 'between' && (
              <div className="mt-2">
                <Label>To</Label>
                <DatePicker
                  value={conditionValue2 ? new Date(conditionValue2) : undefined}
                  onChange={(date) => setConditionValue2(date?.toISOString().split('T')[0] || '')}
                />
              </div>
            )}
          </div>
        );
      
      case 'number':
        return (
          <div>
            <Label>Value</Label>
            <Input
              type="number"
              value={conditionValue}
              onChange={(e) => setConditionValue(e.target.value)}
              placeholder="Enter number"
            />
            {selectedOperator === 'between' && (
              <div className="mt-2">
                <Label>To</Label>
                <Input
                  type="number"
                  value={conditionValue2}
                  onChange={(e) => setConditionValue2(e.target.value)}
                  placeholder="Enter number"
                />
              </div>
            )}
          </div>
        );
      
      case 'boolean':
        return (
          <div>
            <Label>Value</Label>
            <Select value={conditionValue} onValueChange={setConditionValue}>
              <SelectTrigger>
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">True</SelectItem>
                <SelectItem value="false">False</SelectItem>
              </SelectContent>
            </Select>
          </div>
        );
      
      case 'enum':
        if (selectedField.enumValues) {
          if (selectedOperator === 'in' || selectedOperator === 'not_in') {
            return (
              <div>
                <Label>Select Values</Label>
                <div className="space-y-2 mt-2">
                  {selectedField.enumValues.map((enumValue) => (
                    <div key={enumValue} className="flex items-center space-x-2">
                      <Checkbox
                        id={`enum-${enumValue}`}
                        checked={(conditionValue || []).includes(enumValue)}
                        onCheckedChange={(checked) => {
                          const current = conditionValue || [];
                          if (checked) {
                            setConditionValue([...current, enumValue]);
                          } else {
                            setConditionValue(current.filter((v: string) => v !== enumValue));
                          }
                        }}
                      />
                      <Label htmlFor={`enum-${enumValue}`} className="cursor-pointer">
                        {enumValue}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            );
          }
          
          return (
            <div>
              <Label>Value</Label>
              <Select value={conditionValue} onValueChange={setConditionValue}>
                <SelectTrigger>
                  <SelectValue placeholder="Select value..." />
                </SelectTrigger>
                <SelectContent>
                  {selectedField.enumValues.map((enumValue) => (
                    <SelectItem key={enumValue} value={enumValue}>
                      {enumValue}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          );
        }
        return null;
      
      default:
        return (
          <div>
            <Label>Value</Label>
            <Input
              value={conditionValue}
              onChange={(e) => setConditionValue(e.target.value)}
              placeholder="Enter value"
            />
          </div>
        );
    }
  };

  const getConditionDisplay = (condition: ReportCondition) => {
    let display = `${condition.field.label} ${condition.operator.replace(/_/g, ' ')}`;
    
    if (condition.operator !== 'is_null' && condition.operator !== 'is_not_null') {
      if (condition.operator === 'between') {
        display += ` ${condition.value} and ${condition.value2}`;
      } else if (Array.isArray(condition.value)) {
        display += ` [${condition.value.join(', ')}]`;
      } else {
        display += ` "${condition.value}"`;
      }
    }
    
    return display;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Add conditions to filter your data
        </p>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Condition
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Filter Condition</DialogTitle>
              <DialogDescription>
                Create conditions to filter your report data based on specific criteria
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {conditions.length > 0 && (
                <div>
                  <Label>Combine with previous using</Label>
                  <Select value={logicalOperator} onValueChange={(v) => setLogicalOperator(v as 'AND' | 'OR')}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AND">AND (all conditions must match)</SelectItem>
                      <SelectItem value="OR">OR (any condition can match)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <Label>Field</Label>
                <Select
                  value={selectedField?.name || ''}
                  onValueChange={(value) => {
                    const field = availableFields.find(f => f.name === value);
                    setSelectedField(field || null);
                    setSelectedOperator('');
                    setConditionValue('');
                    setConditionValue2('');
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select field..." />
                  </SelectTrigger>
                  <SelectContent>
                    <ScrollArea className="h-64">
                      {availableFields.map((field) => (
                        <SelectItem key={field.name} value={field.name}>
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

              {selectedField && (
                <div>
                  <Label>Operator</Label>
                  <Select value={selectedOperator} onValueChange={setSelectedOperator}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select operator..." />
                    </SelectTrigger>
                    <SelectContent>
                      {getOperatorsForFieldType(selectedField.type).map((op) => (
                        <SelectItem key={op.value} value={op.value}>
                          {op.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {renderValueInput()}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleAddCondition} 
                  disabled={!selectedField || !selectedOperator || (
                    selectedOperator !== 'is_null' && 
                    selectedOperator !== 'is_not_null' && 
                    !conditionValue
                  )}
                >
                  Add Condition
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {conditions.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">No filters applied</p>
          <p className="text-sm text-muted-foreground mt-1">
            All records will be included in the report
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {conditions.map((condition, index) => (
            <div key={condition.id}>
              {index > 0 && condition.logicalOperator && (
                <div className="flex justify-center my-1">
                  <Badge variant="secondary" className="text-xs">
                    {condition.logicalOperator}
                  </Badge>
                </div>
              )}
              <div className="flex items-center justify-between p-3 border rounded-lg bg-card">
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {getConditionDisplay(condition)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Field type: {condition.field.type}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleRemoveCondition(condition.id)}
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