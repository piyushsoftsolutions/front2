import { useState } from 'react';
import { X, Save, ArrowDownLeft, ArrowUpRight, RefreshCw, Receipt } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { DatePicker } from '../ui/date-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { toast } from 'sonner';

type VoucherType = 'payment' | 'receipt' | 'journal' | 'contra';

interface VoucherFormData {
  type: VoucherType;
  voucherNumber: string;
  date: string;
  partyName: string;
  amount: number;
  paymentMode: string;
  referenceNumber: string;
  narration: string;
  account: string;
}

interface MobileVoucherFormProps {
  onClose: () => void;
  onSave: (data: VoucherFormData) => void;
  initialType?: VoucherType;
  initialData?: Partial<VoucherFormData>;
}

export function MobileVoucherForm({ onClose, onSave, initialType = 'payment', initialData }: MobileVoucherFormProps) {
  const [formData, setFormData] = useState<VoucherFormData>({
    type: initialData?.type || initialType,
    voucherNumber: initialData?.voucherNumber || generateVoucherNumber(initialType),
    date: initialData?.date || new Date().toISOString().split('T')[0],
    partyName: initialData?.partyName || '',
    amount: initialData?.amount || 0,
    paymentMode: initialData?.paymentMode || 'cash',
    referenceNumber: initialData?.referenceNumber || '',
    narration: initialData?.narration || '',
    account: initialData?.account || '',
  });

  function generateVoucherNumber(type: VoucherType): string {
    const prefix = {
      payment: 'PAY',
      receipt: 'REC',
      journal: 'JNL',
      contra: 'CON',
    }[type];
    return `${prefix}-${Date.now().toString().slice(-4)}`;
  }

  const handleTypeChange = (type: VoucherType) => {
    setFormData({
      ...formData,
      type,
      voucherNumber: generateVoucherNumber(type),
    });
  };

  const handleSave = () => {
    if (!formData.partyName || formData.amount <= 0) {
      toast.error('Please fill party name and enter valid amount');
      return;
    }
    onSave(formData);
  };

  const getVoucherConfig = () => {
    const configs = {
      payment: {
        title: 'Payment Voucher',
        icon: ArrowDownLeft,
        color: 'from-red-600 to-red-700',
        iconColor: 'text-red-600',
        bgColor: 'from-red-50 to-red-100',
      },
      receipt: {
        title: 'Receipt Voucher',
        icon: ArrowUpRight,
        color: 'from-green-600 to-green-700',
        iconColor: 'text-green-600',
        bgColor: 'from-green-50 to-green-100',
      },
      journal: {
        title: 'Journal Voucher',
        icon: RefreshCw,
        color: 'from-blue-600 to-blue-700',
        iconColor: 'text-blue-600',
        bgColor: 'from-blue-50 to-blue-100',
      },
      contra: {
        title: 'Contra Voucher',
        icon: Receipt,
        color: 'from-purple-600 to-purple-700',
        iconColor: 'text-purple-600',
        bgColor: 'from-purple-50 to-purple-100',
      },
    };
    return configs[formData.type];
  };

  const config = getVoucherConfig();
  const Icon = config.icon;

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <div className={`sticky top-0 bg-gradient-to-r ${config.color} text-white p-4 z-10`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg">{config.title}</h2>
              <p className="text-xs opacity-90 mt-1">{formData.voucherNumber}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20">
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Voucher Type Selector */}
      <div className="bg-white border-b border-orange-200 p-4">
        <Tabs value={formData.type} onValueChange={(value) => handleTypeChange(value as VoucherType)}>
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="payment" className="text-xs">Payment</TabsTrigger>
            <TabsTrigger value="receipt" className="text-xs">Receipt</TabsTrigger>
            <TabsTrigger value="journal" className="text-xs">Journal</TabsTrigger>
            <TabsTrigger value="contra" className="text-xs">Contra</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Form Content */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Basic Details */}
          <div className="bg-white rounded-lg p-4 border border-orange-200 space-y-3">
            <div className={`text-sm ${config.iconColor} mb-2`}>Voucher Details</div>
            
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <DatePicker
                date={formData.date ? new Date(formData.date) : new Date()}
                onDateChange={(date) => setFormData({ ...formData, date: date ? date.toISOString().split('T')[0] : '' })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="partyName">
                {formData.type === 'payment' ? 'Pay To' : formData.type === 'receipt' ? 'Receive From' : 'Party Name'} *
              </Label>
              <Input
                id="partyName"
                placeholder="Enter party name"
                value={formData.partyName}
                onChange={(e) => setFormData({ ...formData, partyName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount *</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                <Input
                  id="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.amount || ''}
                  onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                  className="pl-8 text-lg"
                />
              </div>
            </div>
          </div>

          {/* Payment Mode */}
          {(formData.type === 'payment' || formData.type === 'receipt') && (
            <div className="bg-white rounded-lg p-4 border border-orange-200 space-y-3">
              <div className={`text-sm ${config.iconColor} mb-2`}>Payment Details</div>
              
              <div className="space-y-2">
                <Label htmlFor="paymentMode">Payment Mode</Label>
                <Select value={formData.paymentMode} onValueChange={(value) => setFormData({ ...formData, paymentMode: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="cheque">Cheque</SelectItem>
                    <SelectItem value="upi">UPI</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.paymentMode !== 'cash' && (
                <div className="space-y-2">
                  <Label htmlFor="referenceNumber">
                    Reference Number
                    {formData.paymentMode === 'cheque' && ' (Cheque No.)'}
                    {formData.paymentMode === 'upi' && ' (Transaction ID)'}
                  </Label>
                  <Input
                    id="referenceNumber"
                    placeholder="Enter reference number"
                    value={formData.referenceNumber}
                    onChange={(e) => setFormData({ ...formData, referenceNumber: e.target.value })}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="account">
                  {formData.type === 'payment' ? 'From Account' : 'To Account'}
                </Label>
                <Select value={formData.account} onValueChange={(value) => setFormData({ ...formData, account: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select account" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash in Hand</SelectItem>
                    <SelectItem value="sbi">SBI Current Account</SelectItem>
                    <SelectItem value="hdfc">HDFC Bank Account</SelectItem>
                    <SelectItem value="icici">ICICI Bank Account</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Narration */}
          <div className="bg-white rounded-lg p-4 border border-orange-200 space-y-2">
            <Label htmlFor="narration">Narration</Label>
            <textarea
              id="narration"
              placeholder="Enter narration or description..."
              value={formData.narration}
              onChange={(e) => setFormData({ ...formData, narration: e.target.value })}
              className="w-full min-h-[100px] px-3 py-2 border border-orange-200 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Amount Summary */}
          {formData.amount > 0 && (
            <div className={`bg-gradient-to-br ${config.bgColor} rounded-lg p-4 border-2 ${formData.type === 'payment' ? 'border-red-200' : formData.type === 'receipt' ? 'border-green-200' : 'border-blue-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600">Total Amount</div>
                  <div className={`text-2xl mt-1 ${config.iconColor}`}>
                    {formData.type === 'payment' ? '-' : formData.type === 'receipt' ? '+' : ''}
                    ₹{formData.amount.toFixed(2)}
                  </div>
                </div>
                <Icon className={`h-12 w-12 ${config.iconColor} opacity-20`} />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-orange-200 p-4 space-y-2">
        <Button
          className={`w-full bg-gradient-to-r ${config.color} hover:opacity-90`}
          onClick={handleSave}
          disabled={!formData.partyName || formData.amount <= 0}
        >
          <Save className="h-4 w-4 mr-2" />
          Save Voucher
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