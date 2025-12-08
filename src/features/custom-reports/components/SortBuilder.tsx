import { useState } from 'react';
import { Plus, X, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Label } from '../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../../../components/ui/dialog';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { DataSource, ReportSort, FieldMetadata, SortDirection } from '../types/customReportTypes';
import { getFieldsForDataSource } from '../config/fieldDefinitions';

interface SortBuilderProps {
  dataSource: DataSource;
  sorts: ReportSort[];
  onSortsChange: (sorts: ReportSort[]) => void;
}

export function SortBuilder({ dataSource, sorts, onSortsChange }: SortBuilderProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedField, setSelectedField] = useState<FieldMetadata | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  
  const availableFields = getFieldsForDataSource(dataSource).filter(f => f.sortable !== false);
  const alreadySortedFieldNames = sorts.map(s => s.field.name);

  const handleAddSort = () => {
    if (!selectedField) return;

    const newSort: ReportSort = {
      field: selectedField,
      direction: sortDirection,
    };

    onSortsChange([...sorts, newSort]);
    
    // Reset form
    setSelectedField(null);
    setSortDirection('asc');
    setIsAddDialogOpen(false);
  };

  const handleRemoveSort = (fieldName: string) => {
    onSortsChange(sorts.filter(s => s.field.name !== fieldName));
  };

  const handleMoveSort = (index: number, direction: 'up' | 'down') => {
    const newSorts = [...sorts];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex >= 0 && newIndex < sorts.length) {
      [newSorts[index], newSorts[newIndex]] = [newSorts[newIndex], newSorts[index]];
      onSortsChange(newSorts);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Define how to sort your results
        </p>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Sort
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Sort Rule</DialogTitle>
              <DialogDescription>
                Add a sort rule to define how your results should be ordered.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label>Field</Label>
                <Select
                  value={selectedField?.name || ''}
                  onValueChange={(value) => {
                    const field = availableFields.find(f => f.name === value);
                    setSelectedField(field || null);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select field to sort by..." />
                  </SelectTrigger>
                  <SelectContent>
                    <ScrollArea className="h-64">
                      {availableFields.map((field) => (
                        <SelectItem
                          key={field.name}
                          value={field.name}
                          disabled={alreadySortedFieldNames.includes(field.name)}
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

              <div>
                <Label>Direction</Label>
                <Select value={sortDirection} onValueChange={(v) => setSortDirection(v as SortDirection)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asc">Ascending (A to Z, 1 to 9)</SelectItem>
                    <SelectItem value="desc">Descending (Z to A, 9 to 1)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddSort} disabled={!selectedField}>
                  Add Sort Rule
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {sorts.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">No sorting applied</p>
          <p className="text-sm text-muted-foreground mt-1">
            Results will be shown in their natural order
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {sorts.map((sort, index) => (
            <div
              key={sort.field.name}
              className="flex items-center justify-between p-3 border rounded-lg bg-card"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="flex flex-col gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-4 w-4 p-0"
                    onClick={() => handleMoveSort(index, 'up')}
                    disabled={index === 0}
                  >
                    <ArrowUp className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-4 w-4 p-0"
                    onClick={() => handleMoveSort(index, 'down')}
                    disabled={index === sorts.length - 1}
                  >
                    <ArrowDown className="h-3 w-3" />
                  </Button>
                </div>
                
                <span className="text-sm text-muted-foreground w-6">{index + 1}</span>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{sort.field.label}</span>
                    <Badge variant={sort.direction === 'asc' ? 'default' : 'secondary'}>
                      {sort.direction === 'asc' ? '↑ Ascending' : '↓ Descending'}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Type: {sort.field.type}
                  </p>
                </div>
              </div>
              
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleRemoveSort(sort.field.name)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <p className="text-xs text-muted-foreground mt-2">
            * Results will be sorted by these fields in order from top to bottom
          </p>
        </div>
      )}
    </div>
  );
}