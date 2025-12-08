import { useState } from 'react';
import { X, Save, DollarSign, TrendingDown, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { DatePicker } from '../ui/date-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { toast } from 'sonner';

interface PettyCashFormData {
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'expense' | 'reimbursement';
  recipient: string;
  voucherNumber: string;
}

interface MobilePettyCashFormProps {
  onClose: () => void;
  onSave: (data: PettyCashFormData) => void;
  initialData?: Partial<PettyCashFormData>;
}

export function MobilePettyCashForm({ onClose, onSave, initialData }: MobilePettyCashFormProps) {
  const [formData, setFormData] = useState<PettyCashFormData>({
    date: initialData?.date || new Date().toISOString().split('T')[0],
    description: initialData?.description || '',
    category: initialData?.category || '',
    amount: initialData?.amount || 0,
    type: initialData?.type || 'expense',
    recipient: initialData?.recipient || '',
    voucherNumber: initialData?.voucherNumber || 'PC-' + Date.now().toString().slice(-4),
  });

  const handleSave = () => {
    if (!formData.description || !formData.category || formData.amount <= 0) {
      toast.error('Please fill all required fields');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <div className={`sticky top-0 bg-gradient-to-r ${
        formData.type === 'expense' ? 'from-red-600 to-red-700' : 'from-green-600 to-green-700'
      } text-white p-4 z-10`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <Wallet className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg">Petty Cash Entry</h2>
              <p className="text-xs opacity-90 mt-1">{formData.voucherNumber}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20">
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Form Content */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Type Selection */}
          <div className="bg-white rounded-lg p-4 border border-orange-200">
            <Label className="text-sm text-orange-600 mb-3 block">Entry Type</Label>
            <RadioGroup
              value={formData.type}
              onValueChange={(value) => setFormData({ ...formData, type: value as 'expense' | 'reimbursement' })}
              className="grid grid-cols-2 gap-3"
            >
              <div>
                <RadioGroupItem value="expense" id="expense" className="peer sr-only" />
                <Label
                  htmlFor="expense"
                  className="flex items-center justify-center rounded-lg border-2 border-orange-200 bg-white p-4 hover:bg-orange-50 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-50 cursor-pointer"
                >
                  <div className="text-center">
                    <div className="text-sm">Expense</div>
                    <div className="text-xs text-gray-600 mt-1">Money Out</div>
                  </div>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="reimbursement" id="reimbursement" className="peer sr-only" />
                <Label
                  htmlFor="reimbursement"
                  className="flex items-center justify-center rounded-lg border-2 border-orange-200 bg-white p-4 hover:bg-orange-50 peer-data-[state=checked]:border-green-500 peer-data-[state=checked]:bg-green-50 cursor-pointer"
                >
                  <div className="text-center">
                    <div className="text-sm">Received</div>
                    <div className="text-xs text-gray-600 mt-1">Money In</div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Basic Details */}
          <div className="bg-white rounded-lg p-4 border border-orange-200 space-y-3">
            <div className="text-sm text-orange-600 mb-2">Entry Details</div>
            
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <DatePicker
                date={formData.date ? new Date(formData.date) : new Date()}
                onDateChange={(date) => setFormData({ ...formData, date: date ? date.toISOString().split('T')[0] : '' })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Input
                id="description"
                placeholder="Enter description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {formData.type === 'expense' ? (
                    <>
                      <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                      <SelectItem value="Food & Beverages">Food & Beverages</SelectItem>
                      <SelectItem value="Fuel">Fuel</SelectItem>
                      <SelectItem value="Travel">Travel</SelectItem>
                      <SelectItem value="Communication">Communication</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                      <SelectItem value="Miscellaneous">Miscellaneous</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="Reimbursement">Reimbursement</SelectItem>
                      <SelectItem value="Cash Received">Cash Received</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="recipient">
                {formData.type === 'expense' ? 'Paid To' : 'Received From'} *
              </Label>
              <Input
                id="recipient"
                placeholder={formData.type === 'expense' ? 'Enter payee name' : 'Enter payer name'}
                value={formData.recipient}
                onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
              />
            </div>
          </div>

          {/* Amount */}
          <div className="bg-white rounded-lg p-4 border border-orange-200 space-y-3">
            <div className="text-sm text-orange-600 mb-2">Amount</div>
            
            <div className="space-y-2">
              <Label htmlFor="amount">Amount *</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl">₹</span>
                <Input
                  id="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.amount || ''}
                  onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                  className="pl-10 text-xl h-14"
                />
              </div>
            </div>
          </div>

          {/* Amount Display */}
          {formData.amount > 0 && (
            <div className={`bg-gradient-to-br ${
              formData.type === 'expense' ? 'from-red-50 to-red-100 border-red-200' : 'from-green-50 to-green-100 border-green-200'
            } rounded-lg p-4 border-2`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600">Total Amount</div>
                  <div className={`text-2xl mt-1 ${
                    formData.type === 'expense' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {formData.type === 'expense' ? '-' : '+'}₹{formData.amount.toFixed(2)}
                  </div>
                </div>
                <Wallet className={`h-12 w-12 ${
                  formData.type === 'expense' ? 'text-red-600' : 'text-green-600'
                } opacity-20`} />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-orange-200 p-4 space-y-2">
        <Button
          className={`w-full bg-gradient-to-r ${
            formData.type === 'expense' ? 'from-red-600 to-red-700' : 'from-green-600 to-green-700'
          } hover:opacity-90`}
          onClick={handleSave}
          disabled={!formData.description || !formData.category || formData.amount <= 0}
        >
          <Save className="h-4 w-4 mr-2" />
          Save Entry
        </Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={onClose}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}