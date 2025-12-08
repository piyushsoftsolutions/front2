import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  Save, 
  X, 
  Plus, 
  Calendar,
  Building2,
  CreditCard,
  FileText,
  AlertCircle,
  Trash2,
  Search
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface TDSPaymentLine {
  id: string;
  section: string;
  assessmentYear: string;
  quarter: string;
  tdsDeducted: number;
  interest: number;
  lateFee: number;
  totalAmount: number;
  challanNo?: string;
  bsrCode?: string;
}

interface TDSPaymentVoucherProps {
  onClose?: () => void;
  onSave?: (data: any) => void;
  editData?: any;
}

const TDS_SECTIONS = [
  { value: '194C', label: '194C - Contractor Payments' },
  { value: '194H', label: '194H - Commission/Brokerage' },
  { value: '194I', label: '194I - Rent' },
  { value: '194J', label: '194J - Professional/Technical Services' },
  { value: '194Q', label: '194Q - Purchase of Goods' },
  { value: '192', label: '192 - Salary' },
  { value: '194A', label: '194A - Interest other than Securities' },
  { value: '194D', label: '194D - Insurance Commission' },
  { value: '194IA', label: '194IA - Transfer of Immovable Property' },
  { value: '194IB', label: '194IB - Rent by Individual/HUF' },
  { value: '194IC', label: '194IC - Joint Development Agreement' },
  { value: '194M', label: '194M - Contract/Professional (Individual/HUF)' },
  { value: '194N', label: '194N - Cash Withdrawal' },
  { value: '194O', label: '194O - E-commerce Participants' },
  { value: '195', label: '195 - Non-Resident Payments' },
];

const QUARTERS = [
  { value: 'Q1', label: 'Q1 (Apr-Jun)', months: 'Apr-Jun' },
  { value: 'Q2', label: 'Q2 (Jul-Sep)', months: 'Jul-Sep' },
  { value: 'Q3', label: 'Q3 (Oct-Dec)', months: 'Oct-Dec' },
  { value: 'Q4', label: 'Q4 (Jan-Mar)', months: 'Jan-Mar' },
];

export function TDSPaymentVoucher({ onClose, onSave, editData }: TDSPaymentVoucherProps) {
  const [voucherNo, setVoucherNo] = useState('');
  const [voucherDate, setVoucherDate] = useState(new Date().toISOString().split('T')[0]);
  const [bankAccount, setBankAccount] = useState('');
  const [paymentMode, setPaymentMode] = useState('online');
  const [challanNo, setChallanNo] = useState('');
  const [bsrCode, setBsrCode] = useState('');
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [narration, setNarration] = useState('');
  
  const [lines, setLines] = useState<TDSPaymentLine[]>([{
    id: '1',
    section: '',
    assessmentYear: getCurrentAssessmentYear(),
    quarter: getCurrentQuarter(),
    tdsDeducted: 0,
    interest: 0,
    lateFee: 0,
    totalAmount: 0,
  }]);

  // Auto-generate voucher number
  useEffect(() => {
    if (!editData) {
      setVoucherNo(`TDS-PAY-${Date.now().toString().slice(-6)}`);
    }
  }, [editData]);

  function getCurrentAssessmentYear() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0-11
    
    if (month >= 3) { // Apr onwards
      return `${year}-${(year + 1).toString().slice(-2)}`;
    } else {
      return `${year - 1}-${year.toString().slice(-2)}`;
    }
  }

  function getCurrentQuarter() {
    const month = new Date().getMonth(); // 0-11
    if (month >= 3 && month <= 5) return 'Q1'; // Apr-Jun
    if (month >= 6 && month <= 8) return 'Q2'; // Jul-Sep
    if (month >= 9 && month <= 11) return 'Q3'; // Oct-Dec
    return 'Q4'; // Jan-Mar
  }

  const handleLineChange = (id: string, field: keyof TDSPaymentLine, value: any) => {
    setLines(prev => prev.map(line => {
      if (line.id === id) {
        const updated = { ...line, [field]: value };
        
        // Auto-calculate total
        if (['tdsDeducted', 'interest', 'lateFee'].includes(field)) {
          const tds = field === 'tdsDeducted' ? parseFloat(value) || 0 : updated.tdsDeducted;
          const int = field === 'interest' ? parseFloat(value) || 0 : updated.interest;
          const fee = field === 'lateFee' ? parseFloat(value) || 0 : updated.lateFee;
          updated.totalAmount = tds + int + fee;
        }
        
        return updated;
      }
      return line;
    }));
  };

  const addLine = () => {
    setLines(prev => [...prev, {
      id: Date.now().toString(),
      section: '',
      assessmentYear: getCurrentAssessmentYear(),
      quarter: getCurrentQuarter(),
      tdsDeducted: 0,
      interest: 0,
      lateFee: 0,
      totalAmount: 0,
    }]);
  };

  const removeLine = (id: string) => {
    if (lines.length === 1) {
      toast.error('At least one line item is required');
      return;
    }
    setLines(prev => prev.filter(line => line.id !== id));
  };

  const getTotalAmount = () => {
    return lines.reduce((sum, line) => sum + line.totalAmount, 0);
  };

  const handleSave = async () => {
    // Validation
    if (!voucherNo) {
      toast.error('Voucher number is required');
      return;
    }
    if (!bankAccount) {
      toast.error('Please select bank account');
      return;
    }
    if (!challanNo) {
      toast.error('Challan number is required');
      return;
    }
    if (!bsrCode || bsrCode.length !== 7) {
      toast.error('BSR Code must be 7 digits');
      return;
    }
    if (lines.some(l => !l.section)) {
      toast.error('TDS section is required for all lines');
      return;
    }
    if (lines.some(l => l.tdsDeducted <= 0)) {
      toast.error('TDS amount must be greater than zero');
      return;
    }

    const data = {
      voucherNo,
      voucherDate,
      bankAccount,
      paymentMode,
      challanNo,
      bsrCode,
      paymentDate,
      narration,
      lines,
      totalAmount: getTotalAmount(),
    };

    try {
      // Call API to save TDS payment
      const response = await fetch('/api/tds/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success('TDS Payment saved successfully');
        onSave?.(data);
        onClose?.();
      } else {
        toast.error('Failed to save TDS payment');
      }
    } catch (error) {
      console.error('TDS payment save error:', error);
      toast.error('Failed to save TDS payment');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <CreditCard className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">TDS Payment Voucher</h2>
                <p className="text-sm text-muted-foreground">Record TDS payment to government</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Header Section */}
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Voucher No *</Label>
                <Input
                  value={voucherNo}
                  onChange={(e) => setVoucherNo(e.target.value)}
                  placeholder="TDS-PAY-001"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Voucher Date *</Label>
                <Input
                  type="date"
                  value={voucherDate}
                  onChange={(e) => setVoucherDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Bank Account *</Label>
                <Select value={bankAccount} onValueChange={setBankAccount}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank - XXXX1234</SelectItem>
                    <SelectItem value="icici">ICICI Bank - XXXX5678</SelectItem>
                    <SelectItem value="sbi">SBI Bank - XXXX9012</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Payment Mode *</Label>
                <Select value={paymentMode} onValueChange={setPaymentMode}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">Online Payment</SelectItem>
                    <SelectItem value="challan">Physical Challan</SelectItem>
                    <SelectItem value="rtgs">RTGS/NEFT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Challan Details */}
          <Card className="p-4 bg-green-50 border-green-200">
            <h3 className="font-medium mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-green-600" />
              Challan Details (ITNS 281)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Challan No (CIN) *</Label>
                <Input
                  value={challanNo}
                  onChange={(e) => setChallanNo(e.target.value)}
                  placeholder="Enter 17-digit CIN"
                  maxLength={17}
                />
                <p className="text-xs text-muted-foreground">
                  17-digit Challan Identification Number
                </p>
              </div>

              <div className="space-y-2">
                <Label>BSR Code *</Label>
                <Input
                  value={bsrCode}
                  onChange={(e) => setBsrCode(e.target.value)}
                  placeholder="Enter 7-digit BSR"
                  maxLength={7}
                />
                <p className="text-xs text-muted-foreground">
                  7-digit Basic Statistical Return code
                </p>
              </div>

              <div className="space-y-2">
                <Label>Payment Date *</Label>
                <Input
                  type="date"
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Date of tax deposit
                </p>
              </div>
            </div>
          </Card>

          {/* TDS Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium flex items-center gap-2">
                <Building2 className="h-5 w-5 text-orange-600" />
                TDS Payment Details
              </h3>
              <Button onClick={addLine} size="sm" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Section
              </Button>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-3 text-sm font-medium">Section *</th>
                      <th className="text-left p-3 text-sm font-medium">Assessment Year</th>
                      <th className="text-left p-3 text-sm font-medium">Quarter *</th>
                      <th className="text-right p-3 text-sm font-medium">TDS Deducted *</th>
                      <th className="text-right p-3 text-sm font-medium">Interest u/s 201(1A)</th>
                      <th className="text-right p-3 text-sm font-medium">Late Fee u/s 234E</th>
                      <th className="text-right p-3 text-sm font-medium">Total Amount</th>
                      <th className="text-center p-3 text-sm font-medium w-16">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line, index) => (
                      <tr key={line.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-2">
                          <Select 
                            value={line.section} 
                            onValueChange={(value) => handleLineChange(line.id, 'section', value)}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              {TDS_SECTIONS.map(sec => (
                                <SelectItem key={sec.value} value={sec.value}>
                                  {sec.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="p-2">
                          <Input
                            value={line.assessmentYear}
                            onChange={(e) => handleLineChange(line.id, 'assessmentYear', e.target.value)}
                            placeholder="2024-25"
                            className="w-28"
                          />
                        </td>
                        <td className="p-2">
                          <Select 
                            value={line.quarter} 
                            onValueChange={(value) => handleLineChange(line.id, 'quarter', value)}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {QUARTERS.map(q => (
                                <SelectItem key={q.value} value={q.value}>
                                  {q.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="p-2">
                          <Input
                            type="number"
                            value={line.tdsDeducted || ''}
                            onChange={(e) => handleLineChange(line.id, 'tdsDeducted', e.target.value)}
                            className="text-right w-32"
                            placeholder="0.00"
                          />
                        </td>
                        <td className="p-2">
                          <Input
                            type="number"
                            value={line.interest || ''}
                            onChange={(e) => handleLineChange(line.id, 'interest', e.target.value)}
                            className="text-right w-32"
                            placeholder="0.00"
                          />
                        </td>
                        <td className="p-2">
                          <Input
                            type="number"
                            value={line.lateFee || ''}
                            onChange={(e) => handleLineChange(line.id, 'lateFee', e.target.value)}
                            className="text-right w-32"
                            placeholder="0.00"
                          />
                        </td>
                        <td className="p-2">
                          <div className="text-right font-medium pr-4">
                            ₹{line.totalAmount.toFixed(2)}
                          </div>
                        </td>
                        <td className="p-2 text-center">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeLine(line.id)}
                            disabled={lines.length === 1}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-100 border-t-2">
                    <tr>
                      <td colSpan={6} className="p-3 text-right font-semibold">
                        Total Payment:
                      </td>
                      <td className="p-3 text-right font-bold text-lg">
                        ₹{getTotalAmount().toFixed(2)}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>

          {/* Narration */}
          <div className="space-y-2">
            <Label>Narration</Label>
            <textarea
              value={narration}
              onChange={(e) => setNarration(e.target.value)}
              className="w-full min-h-[80px] p-3 border rounded-md"
              placeholder="Enter payment narration/remarks..."
            />
          </div>

          {/* Info Alert */}
          <Card className="p-4 bg-amber-50 border-amber-200">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900">
                <p className="font-medium mb-2">Important Notes:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>TDS must be deposited by 7th of following month for most sections</li>
                  <li>For March deductions, due date is 30th April</li>
                  <li>Late payment attracts interest u/s 201(1A) @ 1.5% per month</li>
                  <li>Late filing of TDS return attracts fee u/s 234E (₹200 per day)</li>
                  <li>BSR Code can be found on your bank's website or passbook</li>
                  <li>CIN is auto-generated after online payment</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t p-6 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave} className="saffron-gradient">
            <Save className="h-4 w-4 mr-2" />
            Save TDS Payment
          </Button>
        </div>
      </Card>
    </div>
  );
}
