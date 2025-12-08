import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Save, X, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface GSTPaymentVoucherProps {
  onClose: () => void;
  onSave: (data: any) => void;
  editData?: any;
}

interface GSTBreakup {
  id: string;
  description: string;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
}

export function GSTPaymentVoucher({ onClose, onSave, editData }: GSTPaymentVoucherProps) {
  const [voucherNo, setVoucherNo] = useState(editData?.voucherNo || '');
  const [voucherDate, setVoucherDate] = useState(editData?.voucherDate || new Date().toISOString().split('T')[0]);
  const [returnPeriod, setReturnPeriod] = useState(editData?.returnPeriod || 'nov-2024');
  const [bankAccount, setBankAccount] = useState(editData?.bankAccount || '');
  const [paymentMode, setPaymentMode] = useState(editData?.paymentMode || 'online');
  const [challanNo, setChallanNo] = useState(editData?.challanNo || '');
  const [challanDate, setChallanDate] = useState(editData?.challanDate || new Date().toISOString().split('T')[0]);
  const [remarks, setRemarks] = useState(editData?.remarks || '');
  
  const [gstBreakup, setGstBreakup] = useState<GSTBreakup[]>(editData?.gstBreakup || [
    { id: '1', description: 'Output Tax Liability', cgst: 0, sgst: 0, igst: 0, cess: 0 }
  ]);

  const addBreakupRow = () => {
    const newRow: GSTBreakup = {
      id: Date.now().toString(),
      description: '',
      cgst: 0,
      sgst: 0,
      igst: 0,
      cess: 0
    };
    setGstBreakup([...gstBreakup, newRow]);
  };

  const removeBreakupRow = (id: string) => {
    if (gstBreakup.length > 1) {
      setGstBreakup(gstBreakup.filter(row => row.id !== id));
    }
  };

  const updateBreakupRow = (id: string, field: keyof GSTBreakup, value: any) => {
    setGstBreakup(gstBreakup.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const calculateTotals = () => {
    return gstBreakup.reduce((acc, row) => ({
      cgst: acc.cgst + (row.cgst || 0),
      sgst: acc.sgst + (row.sgst || 0),
      igst: acc.igst + (row.igst || 0),
      cess: acc.cess + (row.cess || 0),
      total: acc.total + (row.cgst || 0) + (row.sgst || 0) + (row.igst || 0) + (row.cess || 0)
    }), { cgst: 0, sgst: 0, igst: 0, cess: 0, total: 0 });
  };

  const totals = calculateTotals();

  const handleSave = () => {
    if (!voucherNo || !voucherDate || !bankAccount || !challanNo) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (totals.total === 0) {
      toast.error('Please enter GST payment amounts');
      return;
    }

    const data = {
      voucherNo,
      voucherDate,
      returnPeriod,
      bankAccount,
      paymentMode,
      challanNo,
      challanDate,
      gstBreakup,
      totals,
      remarks
    };

    onSave(data);
    toast.success('GST Payment Voucher saved successfully!');
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>GST Payment Voucher</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
          <DialogDescription>
            Enter the details of the GST payment voucher to be saved.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="voucherNo">Voucher No *</Label>
              <Input
                id="voucherNo"
                value={voucherNo}
                onChange={(e) => setVoucherNo(e.target.value)}
                placeholder="GST-PAY-001"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="voucherDate">Voucher Date *</Label>
              <Input
                id="voucherDate"
                type="date"
                value={voucherDate}
                onChange={(e) => setVoucherDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="returnPeriod">Return Period *</Label>
              <Select value={returnPeriod} onValueChange={setReturnPeriod}>
                <SelectTrigger id="returnPeriod">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nov-2024">November 2024</SelectItem>
                  <SelectItem value="oct-2024">October 2024</SelectItem>
                  <SelectItem value="sep-2024">September 2024</SelectItem>
                  <SelectItem value="aug-2024">August 2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Payment Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bankAccount">Bank Account *</Label>
              <Select value={bankAccount} onValueChange={setBankAccount}>
                <SelectTrigger id="bankAccount">
                  <SelectValue placeholder="Select bank account" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hdfc-123">HDFC Bank - 50100xxxxxx123</SelectItem>
                  <SelectItem value="icici-456">ICICI Bank - 00890xxxxxx456</SelectItem>
                  <SelectItem value="sbi-789">SBI - 30012xxxxxx789</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentMode">Payment Mode *</Label>
              <Select value={paymentMode} onValueChange={setPaymentMode}>
                <SelectTrigger id="paymentMode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online Payment</SelectItem>
                  <SelectItem value="neft">NEFT</SelectItem>
                  <SelectItem value="rtgs">RTGS</SelectItem>
                  <SelectItem value="challan">Over the Counter Challan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="challanNo">Challan No *</Label>
              <Input
                id="challanNo"
                value={challanNo}
                onChange={(e) => setChallanNo(e.target.value)}
                placeholder="PMT-06-123456"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="challanDate">Challan Date</Label>
              <Input
                id="challanDate"
                type="date"
                value={challanDate}
                onChange={(e) => setChallanDate(e.target.value)}
              />
            </div>
          </div>

          {/* GST Breakup Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>GST Payment Breakup</Label>
              <Button variant="outline" size="sm" onClick={addBreakupRow}>
                <Plus className="h-4 w-4 mr-2" />
                Add Row
              </Button>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left p-3 font-semibold">Description</th>
                    <th className="text-right p-3 font-semibold w-32">CGST (₹)</th>
                    <th className="text-right p-3 font-semibold w-32">SGST (₹)</th>
                    <th className="text-right p-3 font-semibold w-32">IGST (₹)</th>
                    <th className="text-right p-3 font-semibold w-32">Cess (₹)</th>
                    <th className="text-center p-3 font-semibold w-16">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {gstBreakup.map((row) => (
                    <tr key={row.id} className="border-b">
                      <td className="p-2">
                        <Input
                          value={row.description}
                          onChange={(e) => updateBreakupRow(row.id, 'description', e.target.value)}
                          placeholder="E.g., Output Tax Liability"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          type="number"
                          value={row.cgst || ''}
                          onChange={(e) => updateBreakupRow(row.id, 'cgst', parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="text-right"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          type="number"
                          value={row.sgst || ''}
                          onChange={(e) => updateBreakupRow(row.id, 'sgst', parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="text-right"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          type="number"
                          value={row.igst || ''}
                          onChange={(e) => updateBreakupRow(row.id, 'igst', parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="text-right"
                        />
                      </td>
                      <td className="p-2">
                        <Input
                          type="number"
                          value={row.cess || ''}
                          onChange={(e) => updateBreakupRow(row.id, 'cess', parseFloat(e.target.value) || 0)}
                          placeholder="0.00"
                          className="text-right"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeBreakupRow(row.id)}
                          disabled={gstBreakup.length === 1}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                  
                  {/* Totals Row */}
                  <tr className="bg-blue-50 font-semibold">
                    <td className="p-3">Total</td>
                    <td className="p-3 text-right">₹{totals.cgst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                    <td className="p-3 text-right">₹{totals.sgst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                    <td className="p-3 text-right">₹{totals.igst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                    <td className="p-3 text-right">₹{totals.cess.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                    <td className="p-3"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Total Amount */}
          <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg">Total GST Payment Amount</span>
              <span className="text-2xl font-bold text-blue-700">
                ₹{totals.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Remarks */}
          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Any additional notes..."
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600">
              <Save className="h-4 w-4 mr-2" />
              Save Payment
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}