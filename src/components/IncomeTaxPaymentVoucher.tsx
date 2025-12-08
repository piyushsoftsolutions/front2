import { useState } from 'react';
import { X, Save, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { toast } from 'sonner';

interface IncomeTaxPaymentVoucherProps {
  onClose: () => void;
}

export function IncomeTaxPaymentVoucher({ onClose }: IncomeTaxPaymentVoucherProps) {
  const [formData, setFormData] = useState({
    voucherNo: 'ITP-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
    paymentDate: new Date().toISOString().split('T')[0],
    financialYear: '2024-25',
    assessmentYear: '2025-26',
    paymentType: 'advance-tax',
    installment: '1st',
    amount: '',
    challanNo: '',
    bsrCode: '',
    bankName: '',
    paymentMode: 'online',
    pan: '',
    remarks: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.amount || !formData.challanNo || !formData.bsrCode || !formData.bankName || !formData.pan) {
      toast.error('Please fill all required fields');
      return;
    }

    console.log('Income Tax Payment:', formData);
    
    toast.success('Income Tax Payment Voucher saved successfully!', {
      description: `Voucher No: ${formData.voucherNo}, Amount: ₹${Number(formData.amount).toLocaleString('en-IN')}`
    });
    
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Plus className="h-6 w-6 text-indigo-600" />
            Income Tax Payment Voucher
          </DialogTitle>
          <DialogDescription>
            Record income tax payment with challan details
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card className="p-4 bg-gray-50">
            <h3 className="font-semibold mb-4">Basic Information</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="voucherNo">Voucher No.*</Label>
                <Input
                  id="voucherNo"
                  value={formData.voucherNo}
                  onChange={(e) => setFormData({ ...formData, voucherNo: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="paymentDate">Payment Date*</Label>
                <Input
                  id="paymentDate"
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="pan">PAN*</Label>
                <Input
                  id="pan"
                  value={formData.pan}
                  onChange={(e) => setFormData({ ...formData, pan: e.target.value.toUpperCase() })}
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  required
                  className="mt-1 font-mono"
                />
              </div>
            </div>
          </Card>

          {/* Tax Period */}
          <Card className="p-4 bg-gray-50">
            <h3 className="font-semibold mb-4">Tax Period</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="financialYear">Financial Year*</Label>
                <select
                  id="financialYear"
                  value={formData.financialYear}
                  onChange={(e) => setFormData({ ...formData, financialYear: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md mt-1"
                  required
                >
                  <option value="2024-25">2024-25</option>
                  <option value="2023-24">2023-24</option>
                  <option value="2022-23">2022-23</option>
                </select>
              </div>
              <div>
                <Label htmlFor="assessmentYear">Assessment Year*</Label>
                <select
                  id="assessmentYear"
                  value={formData.assessmentYear}
                  onChange={(e) => setFormData({ ...formData, assessmentYear: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md mt-1"
                  required
                >
                  <option value="2025-26">2025-26</option>
                  <option value="2024-25">2024-25</option>
                  <option value="2023-24">2023-24</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Payment Details */}
          <Card className="p-4 bg-gray-50">
            <h3 className="font-semibold mb-4">Payment Details</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="paymentType">Payment Type*</Label>
                <select
                  id="paymentType"
                  value={formData.paymentType}
                  onChange={(e) => setFormData({ ...formData, paymentType: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md mt-1"
                  required
                >
                  <option value="advance-tax">Advance Tax</option>
                  <option value="self-assessment">Self Assessment Tax</option>
                  <option value="regular-assessment">Regular Assessment Tax</option>
                  <option value="tax-on-regular-income">Tax on Regular Income</option>
                  <option value="surtax">Surtax</option>
                </select>
              </div>
              {formData.paymentType === 'advance-tax' && (
                <div>
                  <Label htmlFor="installment">Installment</Label>
                  <select
                    id="installment"
                    value={formData.installment}
                    onChange={(e) => setFormData({ ...formData, installment: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md mt-1"
                  >
                    <option value="1st">1st Installment (15-Jun)</option>
                    <option value="2nd">2nd Installment (15-Sep)</option>
                    <option value="3rd">3rd Installment (15-Dec)</option>
                    <option value="4th">4th Installment (15-Mar)</option>
                  </select>
                </div>
              )}
              <div>
                <Label htmlFor="amount">Amount*</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  required
                  className="mt-1"
                />
              </div>
            </div>
          </Card>

          {/* Challan Details */}
          <Card className="p-4 bg-gray-50">
            <h3 className="font-semibold mb-4">Challan Details (ITNS 280)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="challanNo">Challan No. / CIN*</Label>
                <Input
                  id="challanNo"
                  value={formData.challanNo}
                  onChange={(e) => setFormData({ ...formData, challanNo: e.target.value })}
                  placeholder="Enter Challan Identification Number"
                  required
                  className="mt-1 font-mono"
                />
              </div>
              <div>
                <Label htmlFor="bsrCode">BSR Code*</Label>
                <Input
                  id="bsrCode"
                  value={formData.bsrCode}
                  onChange={(e) => setFormData({ ...formData, bsrCode: e.target.value })}
                  placeholder="7-digit BSR Code"
                  maxLength={7}
                  required
                  className="mt-1 font-mono"
                />
              </div>
              <div>
                <Label htmlFor="bankName">Bank Name*</Label>
                <Input
                  id="bankName"
                  value={formData.bankName}
                  onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  placeholder="Enter bank name"
                  required
                  className="mt-1"
                />
              </div>
            </div>
          </Card>

          {/* Payment Mode & Remarks */}
          <Card className="p-4 bg-gray-50">
            <h3 className="font-semibold mb-4">Additional Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="paymentMode">Payment Mode*</Label>
                <select
                  id="paymentMode"
                  value={formData.paymentMode}
                  onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md mt-1"
                  required
                >
                  <option value="online">Online Payment (Internet Banking)</option>
                  <option value="debit-card">Debit Card</option>
                  <option value="neft">NEFT/RTGS</option>
                  <option value="otc">Over the Counter (OTC)</option>
                </select>
              </div>
              <div>
                <Label htmlFor="remarks">Remarks</Label>
                <Input
                  id="remarks"
                  value={formData.remarks}
                  onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                  placeholder="Optional notes"
                  className="mt-1"
                />
              </div>
            </div>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Payment Voucher
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
