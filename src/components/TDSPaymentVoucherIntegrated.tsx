import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { 
  Calendar, 
  CreditCard, 
  Plus, 
  Trash2, 
  AlertCircle,
  FileText,
  Building2,
  CheckCircle2
} from 'lucide-react';
import { DatePicker } from './ui/date-picker';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface TDSDeductedEntry {
  id: string;
  voucherNo: string;
  voucherDate: string;
  partyName: string;
  section: string;
  baseAmount: number;
  tdsRate: number;
  tdsAmount: number;
  isSelected: boolean;
}

interface TDSPaymentLine {
  id: string;
  section: string;
  sectionDescription: string;
  amount: number;
  voucherIds: string[]; // Link to source vouchers
}

interface TDSPaymentVoucherIntegratedProps {
  onClose: () => void;
  onSave: (data: any) => void;
}

export function TDSPaymentVoucherIntegrated({ onClose, onSave }: TDSPaymentVoucherIntegratedProps) {
  // Form state
  const [voucherDate, setVoucherDate] = useState<Date>(new Date());
  const [challanNo, setChallanNo] = useState('');
  const [bsrCode, setBsrCode] = useState('');
  const [challanDate, setChallanDate] = useState<Date>(new Date());
  const [bankName, setBankName] = useState('');
  const [assessmentYear, setAssessmentYear] = useState('2024-25');
  const [quarter, setQuarter] = useState('Q3');
  const [paymentMode, setPaymentMode] = useState<'online' | 'offline'>('online');
  const [remarks, setRemarks] = useState('');

  // TDS deducted entries from vouchers
  const [tdsDeductedEntries, setTdsDeductedEntries] = useState<TDSDeductedEntry[]>([]);
  const [paymentLines, setPaymentLines] = useState<TDSPaymentLine[]>([]);
  const [showDeductedList, setShowDeductedList] = useState(false);
  
  // Load TDS deducted from vouchers (not yet paid to government)
  useEffect(() => {
    loadTDSDeductedFromVouchers();
  }, [quarter, assessmentYear]);

  const loadTDSDeductedFromVouchers = async () => {
    try {
      // Mock data - Replace with actual API call to fetch TDS from vouchers
      const mockTDSDeducted: TDSDeductedEntry[] = [
        {
          id: 'v001',
          voucherNo: 'PMT-2024-001',
          voucherDate: '2024-11-15',
          partyName: 'ABC Contractors',
          section: '194C',
          baseAmount: 500000,
          tdsRate: 2,
          tdsAmount: 10000,
          isSelected: false
        },
        {
          id: 'v002',
          voucherNo: 'PMT-2024-003',
          voucherDate: '2024-11-18',
          partyName: 'XYZ Professionals',
          section: '194J',
          baseAmount: 250000,
          tdsRate: 10,
          tdsAmount: 25000,
          isSelected: false
        },
        {
          id: 'v003',
          voucherNo: 'PMT-2024-007',
          voucherDate: '2024-11-22',
          partyName: 'DEF Builders',
          section: '194C',
          baseAmount: 750000,
          tdsRate: 2,
          tdsAmount: 15000,
          isSelected: false
        },
        {
          id: 'v004',
          voucherNo: 'PMT-2024-009',
          voucherDate: '2024-11-25',
          partyName: 'PQR Consultants',
          section: '194J',
          baseAmount: 150000,
          tdsRate: 10,
          tdsAmount: 15000,
          isSelected: false
        },
        {
          id: 'v005',
          voucherNo: 'PMT-2024-012',
          voucherDate: '2024-11-28',
          partyName: 'LMN Services',
          section: '194Q',
          baseAmount: 5000000,
          tdsRate: 0.1,
          tdsAmount: 5000,
          isSelected: false
        }
      ];
      
      setTdsDeductedEntries(mockTDSDeducted);
      
      // Uncomment when backend is ready:
      /*
      const response = await fetch(`/api/tds/deducted-pending?quarter=${quarter}&ay=${assessmentYear}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setTdsDeductedEntries(data.entries || []);
      }
      */
    } catch (error) {
      console.error('Error loading TDS deducted:', error);
    }
  };

  const handleSelectDeductedEntry = (id: string) => {
    setTdsDeductedEntries(prev => 
      prev.map(entry => 
        entry.id === id ? { ...entry, isSelected: !entry.isSelected } : entry
      )
    );
  };

  const handleAddSelectedToPayment = () => {
    const selected = tdsDeductedEntries.filter(e => e.isSelected);
    
    if (selected.length === 0) {
      toast.error('Please select at least one entry');
      return;
    }

    // Group by section
    const groupedBySection = selected.reduce((acc, entry) => {
      if (!acc[entry.section]) {
        acc[entry.section] = {
          section: entry.section,
          amount: 0,
          voucherIds: []
        };
      }
      acc[entry.section].amount += entry.tdsAmount;
      acc[entry.section].voucherIds.push(entry.id);
      return acc;
    }, {} as Record<string, { section: string; amount: number; voucherIds: string[] }>);

    // Update or add to payment lines
    Object.values(groupedBySection).forEach(group => {
      const existingIndex = paymentLines.findIndex(l => l.section === group.section);
      
      if (existingIndex >= 0) {
        // Update existing
        setPaymentLines(prev => prev.map((line, idx) => 
          idx === existingIndex 
            ? { 
                ...line, 
                amount: line.amount + group.amount,
                voucherIds: [...new Set([...line.voucherIds, ...group.voucherIds])]
              }
            : line
        ));
      } else {
        // Add new
        setPaymentLines(prev => [...prev, {
          id: `line-${Date.now()}-${group.section}`,
          section: group.section,
          sectionDescription: getSectionDescription(group.section),
          amount: group.amount,
          voucherIds: group.voucherIds
        }]);
      }
    });

    // Deselect entries
    setTdsDeductedEntries(prev => prev.map(e => ({ ...e, isSelected: false })));
    setShowDeductedList(false);
    toast.success(`Added ${selected.length} entries to payment`);
  };

  const getSectionDescription = (section: string): string => {
    const descriptions: Record<string, string> = {
      '194C': 'Contractors & Sub-contractors',
      '194J': 'Professional & Technical Services',
      '194Q': 'Purchase of Goods (> 50 Lakhs)',
      '194H': 'Commission & Brokerage',
      '194I': 'Rent',
      '194A': 'Interest',
      '192': 'Salary',
      '194-IB': 'Rent (Individuals)',
      '194-IC': 'Joint Development Agreements',
      '194M': 'Payments to Contractors (Individuals)',
      '194O': 'E-commerce Participants',
    };
    return descriptions[section] || section;
  };

  const handleRemoveLine = (lineId: string) => {
    setPaymentLines(prev => prev.filter(l => l.id !== lineId));
  };

  const calculateTotal = () => {
    return paymentLines.reduce((sum, line) => sum + line.amount, 0);
  };

  const handleSave = async () => {
    // Validation
    if (!challanNo.trim()) {
      toast.error('Please enter Challan/CIN number');
      return;
    }

    if (paymentLines.length === 0) {
      toast.error('Please add at least one TDS section');
      return;
    }

    const paymentData = {
      voucherDate: voucherDate.toISOString(),
      challanNo,
      bsrCode,
      challanDate: challanDate.toISOString(),
      bankName,
      assessmentYear,
      quarter,
      paymentMode,
      remarks,
      paymentLines,
      totalAmount: calculateTotal(),
      linkedVoucherIds: paymentLines.flatMap(l => l.voucherIds),
    };

    try {
      // Save TDS payment voucher
      // This will:
      // 1. Create a payment voucher
      // 2. Link to original vouchers
      // 3. Update TDS payment status
      // 4. Generate challan entry
      
      onSave(paymentData);
      toast.success('TDS payment voucher saved successfully');
      onClose();
      
      // Uncomment when backend is ready:
      /*
      const response = await fetch('/api/tds/payment-voucher', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
        body: JSON.stringify(paymentData)
      });
      
      if (response.ok) {
        toast.success('TDS payment voucher saved successfully');
        onSave(paymentData);
        onClose();
      } else {
        toast.error('Failed to save payment voucher');
      }
      */
    } catch (error) {
      console.error('Error saving TDS payment:', error);
      toast.error('Failed to save payment voucher');
    }
  };

  const selectedTotal = tdsDeductedEntries
    .filter(e => e.isSelected)
    .reduce((sum, e) => sum + e.tdsAmount, 0);

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <CreditCard className="h-6 w-6 text-orange-600" />
            TDS Payment to Government
          </DialogTitle>
          <DialogDescription>
            Record challan payment for TDS deducted in vouchers
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Period Selection */}
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Assessment Year</Label>
                <Select value={assessmentYear} onValueChange={setAssessmentYear}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2023-24">2023-24</SelectItem>
                    <SelectItem value="2024-25">2024-25</SelectItem>
                    <SelectItem value="2025-26">2025-26</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Quarter</Label>
                <Select value={quarter} onValueChange={setQuarter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Q1">Q1 (Apr-Jun)</SelectItem>
                    <SelectItem value="Q2">Q2 (Jul-Sep)</SelectItem>
                    <SelectItem value="Q3">Q3 (Oct-Dec)</SelectItem>
                    <SelectItem value="Q4">Q4 (Jan-Mar)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Payment Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Voucher Date</Label>
              <DatePicker
                value={voucherDate}
                onChange={(date) => date && setVoucherDate(date)}
              />
            </div>
            <div>
              <Label>
                Challan/CIN Number <span className="text-red-500">*</span>
              </Label>
              <Input
                placeholder="ITNS281-123456789"
                value={challanNo}
                onChange={(e) => setChallanNo(e.target.value)}
              />
            </div>
            <div>
              <Label>BSR Code</Label>
              <Input
                placeholder="1234567"
                value={bsrCode}
                onChange={(e) => setBsrCode(e.target.value)}
                maxLength={7}
              />
            </div>
            <div>
              <Label>Challan Date</Label>
              <DatePicker
                value={challanDate}
                onChange={(date) => date && setChallanDate(date)}
              />
            </div>
            <div>
              <Label>Bank Name</Label>
              <Input
                placeholder="State Bank of India"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
              />
            </div>
            <div>
              <Label>Payment Mode</Label>
              <Select value={paymentMode} onValueChange={(v: any) => setPaymentMode(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online (NEFT/RTGS/UPI)</SelectItem>
                  <SelectItem value="offline">Offline (Cheque/DD)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* TDS Sections & Amounts */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <Label className="text-lg">TDS Sections & Amounts</Label>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowDeductedList(!showDeductedList)}
              >
                <FileText className="h-4 w-4 mr-2" />
                Load from Vouchers
                <Badge className="ml-2 bg-orange-100 text-orange-700">
                  {tdsDeductedEntries.length} entries
                </Badge>
              </Button>
            </div>

            {/* Show TDS Deducted List */}
            {showDeductedList && (
              <Card className="p-4 mb-4 bg-amber-50 border-amber-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">TDS Deducted in Vouchers (Not Yet Paid)</h4>
                  {selectedTotal > 0 && (
                    <div className="flex items-center gap-3">
                      <span className="text-sm">
                        Selected: <strong>₹{selectedTotal.toLocaleString()}</strong>
                      </span>
                      <Button size="sm" onClick={handleAddSelectedToPayment}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add to Payment
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="border rounded-lg bg-white max-h-64 overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 sticky top-0">
                      <tr>
                        <th className="p-2 text-left">
                          <input 
                            type="checkbox"
                            onChange={(e) => {
                              setTdsDeductedEntries(prev => 
                                prev.map(entry => ({ ...entry, isSelected: e.target.checked }))
                              );
                            }}
                          />
                        </th>
                        <th className="p-2 text-left">Voucher No</th>
                        <th className="p-2 text-left">Date</th>
                        <th className="p-2 text-left">Party</th>
                        <th className="p-2 text-left">Section</th>
                        <th className="p-2 text-right">Base Amt</th>
                        <th className="p-2 text-right">TDS %</th>
                        <th className="p-2 text-right">TDS Amt</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tdsDeductedEntries.map((entry) => (
                        <tr 
                          key={entry.id}
                          className={`border-t hover:bg-gray-50 ${entry.isSelected ? 'bg-blue-50' : ''}`}
                        >
                          <td className="p-2">
                            <input
                              type="checkbox"
                              checked={entry.isSelected}
                              onChange={() => handleSelectDeductedEntry(entry.id)}
                            />
                          </td>
                          <td className="p-2 font-medium">{entry.voucherNo}</td>
                          <td className="p-2">{new Date(entry.voucherDate).toLocaleDateString()}</td>
                          <td className="p-2">{entry.partyName}</td>
                          <td className="p-2">
                            <Badge variant="outline">{entry.section}</Badge>
                          </td>
                          <td className="p-2 text-right">₹{entry.baseAmount.toLocaleString()}</td>
                          <td className="p-2 text-right">{entry.tdsRate}%</td>
                          <td className="p-2 text-right font-semibold">₹{entry.tdsAmount.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* Payment Lines */}
            {paymentLines.length === 0 ? (
              <Card className="p-8 text-center bg-gray-50">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">
                  No TDS sections added yet. Click "Load from Vouchers" to add entries.
                </p>
              </Card>
            ) : (
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-3 text-left">TDS Section</th>
                      <th className="p-3 text-left">Description</th>
                      <th className="p-3 text-right">Amount</th>
                      <th className="p-3 text-center">Vouchers</th>
                      <th className="p-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentLines.map((line) => (
                      <tr key={line.id} className="border-t">
                        <td className="p-3 font-semibold">{line.section}</td>
                        <td className="p-3 text-sm text-gray-600">{line.sectionDescription}</td>
                        <td className="p-3 text-right font-semibold">
                          ₹{line.amount.toLocaleString()}
                        </td>
                        <td className="p-3 text-center">
                          <Badge variant="outline">
                            {line.voucherIds.length} voucher{line.voucherIds.length > 1 ? 's' : ''}
                          </Badge>
                        </td>
                        <td className="p-3 text-center">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveLine(line.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50 border-t-2">
                    <tr>
                      <td colSpan={2} className="p-3 text-right font-semibold">Total:</td>
                      <td className="p-3 text-right font-bold text-lg">
                        ₹{calculateTotal().toLocaleString()}
                      </td>
                      <td colSpan={2}></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>

          {/* Remarks */}
          <div>
            <Label>Remarks</Label>
            <Input
              placeholder="Additional notes..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          {/* Summary Card */}
          {paymentLines.length > 0 && (
            <Card className="p-4 bg-green-50 border-green-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-semibold">Payment Summary</p>
                    <p className="text-sm text-muted-foreground">
                      {paymentLines.length} section{paymentLines.length > 1 ? 's' : ''} • {' '}
                      {paymentLines.flatMap(l => l.voucherIds).length} linked vouchers
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-2xl font-bold text-green-700">
                    ₹{calculateTotal().toLocaleString()}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="saffron-gradient">
              <CreditCard className="h-4 w-4 mr-2" />
              Save Payment Voucher
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}