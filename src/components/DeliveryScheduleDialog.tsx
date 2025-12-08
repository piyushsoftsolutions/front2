import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { DatePicker } from './ui/date-picker';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Trash2, Calendar, Package } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { parseLocalDate, formatLocalDate } from '../utils/dateHelpers';
import type { DeliverySchedule } from './EnhancedLineItems';

interface DeliveryScheduleDialogProps {
  isOpen: boolean;
  onClose: () => void;
  itemDescription: string;
  totalQuantity: number;
  unit: string;
  schedules: DeliverySchedule[];
  onSave: (schedules: DeliverySchedule[]) => void;
}

export function DeliveryScheduleDialog({
  isOpen,
  onClose,
  itemDescription,
  totalQuantity,
  unit,
  schedules: initialSchedules,
  onSave,
}: DeliveryScheduleDialogProps) {
  const [schedules, setSchedules] = useState<DeliverySchedule[]>(initialSchedules || []);
  const [newSchedule, setNewSchedule] = useState<{ deliveryDate: Date | undefined; quantity: number }>({
    deliveryDate: undefined,
    quantity: 0,
  });

  useEffect(() => {
    setSchedules(initialSchedules || []);
  }, [initialSchedules, isOpen]);

  const totalScheduledQty = schedules.reduce((sum, s) => sum + s.quantity, 0);
  const remainingQty = totalQuantity - totalScheduledQty;

  const handleAddSchedule = () => {
    if (!newSchedule.deliveryDate) {
      toast.error('Please select a delivery date');
      return;
    }

    if (newSchedule.quantity <= 0) {
      toast.error('Quantity must be greater than zero');
      return;
    }

    if (newSchedule.quantity > remainingQty) {
      toast.error(`Cannot schedule more than remaining quantity (${remainingQty} ${unit})`);
      return;
    }

    const schedule: DeliverySchedule = {
      id: `schedule-${Date.now()}-${Math.random()}`,
      deliveryDate: formatLocalDate(newSchedule.deliveryDate),
      quantity: newSchedule.quantity,
      status: 'pending',
      deliveredQuantity: 0,
    };

    setSchedules([...schedules, schedule]);
    setNewSchedule({ deliveryDate: undefined, quantity: 0 });
    toast.success('Delivery schedule added');
  };

  const handleRemoveSchedule = (id: string) => {
    setSchedules(schedules.filter(s => s.id !== id));
    toast.success('Delivery schedule removed');
  };

  const handleSave = () => {
    if (totalScheduledQty !== totalQuantity) {
      const proceed = window.confirm(
        `Total scheduled quantity (${totalScheduledQty} ${unit}) does not match line item quantity (${totalQuantity} ${unit}). Save anyway?`
      );
      if (!proceed) return;
    }

    onSave(schedules);
    onClose();
    toast.success('Delivery schedules saved');
  };

  const handleAutoDistribute = () => {
    const count = parseInt(prompt('Enter number of equal deliveries:') || '0');
    if (count <= 0 || isNaN(count)) {
      toast.error('Please enter a valid number');
      return;
    }

    const qtyPerSchedule = Math.floor(totalQuantity / count);
    const remainder = totalQuantity % count;

    const today = new Date();
    const newSchedules: DeliverySchedule[] = [];

    for (let i = 0; i < count; i++) {
      const deliveryDate = new Date(today);
      deliveryDate.setDate(deliveryDate.getDate() + ((i + 1) * 7)); // Weekly intervals

      const qty = i === count - 1 ? qtyPerSchedule + remainder : qtyPerSchedule;

      newSchedules.push({
        id: `schedule-${Date.now()}-${i}`,
        deliveryDate: formatLocalDate(deliveryDate),
        quantity: qty,
        status: 'pending',
        deliveredQuantity: 0,
      });
    }

    setSchedules(newSchedules);
    toast.success(`${count} delivery schedules created`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Delivery Schedule
          </DialogTitle>
          <DialogDescription>
            Manage delivery schedules for: <span className="font-medium text-foreground">{itemDescription}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Summary */}
          <div className="bg-muted/50 p-4 rounded-lg grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Quantity</p>
              <p className="text-lg font-semibold">{totalQuantity} {unit}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Scheduled</p>
              <p className={`text-lg font-semibold ${totalScheduledQty === totalQuantity ? 'text-green-600' : 'text-orange-600'}`}>
                {totalScheduledQty} {unit}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Remaining</p>
              <p className={`text-lg font-semibold ${remainingQty === 0 ? 'text-green-600' : 'text-blue-600'}`}>
                {remainingQty} {unit}
              </p>
            </div>
          </div>

          {/* Add New Schedule */}
          <div className="border rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Delivery Schedule
              </h4>
              <Button variant="outline" size="sm" onClick={handleAutoDistribute}>
                Auto Distribute
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Delivery Date</Label>
                <DatePicker
                  date={newSchedule.deliveryDate}
                  onDateChange={(date) => setNewSchedule({ ...newSchedule, deliveryDate: date })}
                  restrictToFinancialYear={false}
                />
              </div>

              <div className="space-y-2">
                <Label>Quantity ({unit})</Label>
                <Input
                  type="number"
                  value={newSchedule.quantity || ''}
                  onChange={(e) => setNewSchedule({ ...newSchedule, quantity: parseFloat(e.target.value) || 0 })}
                  placeholder="Enter quantity"
                  min="0"
                  max={remainingQty}
                />
                <p className="text-xs text-muted-foreground">
                  Max: {remainingQty} {unit}
                </p>
              </div>

              <div className="flex items-end">
                <Button onClick={handleAddSchedule} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Schedule
                </Button>
              </div>
            </div>
          </div>

          {/* Schedules Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">#</TableHead>
                  <TableHead>Delivery Date</TableHead>
                  <TableHead className="text-right">Quantity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px] text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schedules.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                      <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No delivery schedules added yet</p>
                      <p className="text-sm">Add schedules above to plan deliveries</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  schedules
                    .sort((a, b) => new Date(a.deliveryDate).getTime() - new Date(b.deliveryDate).getTime())
                    .map((schedule, index) => (
                      <TableRow key={schedule.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>
                          {new Date(schedule.deliveryDate).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {schedule.quantity} {unit}
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            schedule.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            schedule.status === 'partial' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {schedule.status || 'pending'}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveSchedule(schedule.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Delivery Schedules
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
