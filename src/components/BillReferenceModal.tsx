import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { 
  Link,
  Plus,
  Trash2,
  Search,
  CheckCircle,
  AlertCircle,
  DollarSign,
  Info
} from "lucide-react";
import { format } from "date-fns";
import { 
  AdjustmentType, 
  getEnabledAdjustmentTypes,
  calculateNetPayment 
} from "../utils/adjustmentTypesConfig";

interface BillForReference {
  id: string;
  billNo: string;
  billDate: Date;
  amount: number;
  outstandingAmount: number;
  customerSupplier: string;
  voucherType: string;
}

interface NewReference {
  referenceBillId: string;
  adjustmentAmount: number;
  adjustmentType: 'settlement' | 'advance' | 'discount' | 'interest' | 'rate-difference';
  remarks: string;
  // Dynamic adjustments - stored as key-value pairs
  adjustments?: Record<string, number>; // e.g., { discountAmount: 100, interestAmount: 50 }
  // Legacy fields for backward compatibility
  discountAmount?: number;
  interestAmount?: number;
  rateDifferenceAmount?: number;
}

interface BillReferenceModalProps {
  accountCode?: string;
  accountName?: string;
  billReferences?: any[];
  sourceBill?: BillForReference;
  invoices?: any[];
  voucherType?: string;
  onSave: (references: NewReference[], adjustmentLines?: any[]) => void;
  trigger?: React.ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  customAdjustmentTypes?: AdjustmentType[]; // Optional custom configuration
}

export function BillReferenceModal({ accountCode, accountName, billReferences, sourceBill, invoices = [], voucherType, onSave, trigger, isOpen, onClose, customAdjustmentTypes }: BillReferenceModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedReferences, setSelectedReferences] = useState<NewReference[]>([]);
  
  // Get enabled adjustment types
  const enabledAdjustmentTypes = getEnabledAdjustmentTypes(customAdjustmentTypes);
  
  // Use controlled state if provided, otherwise use internal state
  const open = isOpen !== undefined ? isOpen : internalOpen;
  const setOpen = onClose !== undefined ? (value: boolean) => {
    if (!value) onClose();
  } : setInternalOpen;
  
  // Initialize selected references when modal opens or billReferences changes
  useEffect(() => {
    if (open && billReferences) {
      setSelectedReferences(billReferences);
    }
  }, [open, billReferences]);
  
  // State for adding new reference with amount
  const [addingBillId, setAddingBillId] = useState<string | null>(null);
  const [partPaymentAmount, setPartPaymentAmount] = useState<number>(0);

  // Convert invoices to BillForReference format for referencing
  const getAvailableBills = (): BillForReference[] => {
    const bills: BillForReference[] = [];

    // For receipt vouchers, show unpaid/pending invoices
    if (voucherType === 'receipt') {
      const unpaidInvoices = invoices.filter(invoice => 
        invoice.status === 'pending' || invoice.status === 'sent' || invoice.status === 'overdue'
      );
      
      bills.push(...unpaidInvoices.map(invoice => ({
        id: invoice.id,
        billNo: invoice.id,
        billDate: new Date(invoice.issueDate),
        amount: invoice.amount,
        outstandingAmount: invoice.amount, // For simplicity, assume full amount is outstanding
        customerSupplier: invoice.customer,
        voucherType: "Invoice"
      })));
    }

    // For payment vouchers, you might want to show supplier bills
    // For now, we'll keep some sample data for other scenarios
    if (voucherType === 'payment') {
      bills.push(
        {
          id: "BILL-001",
          billNo: "BILL-001",
          billDate: new Date("2024-01-15"),
          amount: 5000,
          outstandingAmount: 5000,
          customerSupplier: "ABC Suppliers",
          voucherType: "Purchase Bill"
        },
        {
          id: "BILL-002",
          billNo: "BILL-002",
          billDate: new Date("2024-01-20"),
          amount: 8500,
          outstandingAmount: 8500,
          customerSupplier: "XYZ Trading Co",
          voucherType: "Purchase Bill"
        }
      );
    }

    // Add some general reference bills for other voucher types
    bills.push(
      {
        id: "ADV-001",
        billNo: "ADV-001",
        billDate: new Date("2024-01-10"),
        amount: 15000,
        outstandingAmount: 15000,
        customerSupplier: "Acme Corporation",
        voucherType: "Advance"
      },
      {
        id: "CN-001",
        billNo: "CN-001",
        billDate: new Date("2024-01-18"),
        amount: 2500,
        outstandingAmount: 2500,
        customerSupplier: "Acme Corporation",
        voucherType: "Credit Note"
      }
    );

    return bills;
  };

  const availableBills = getAvailableBills();

  const filteredBills = availableBills.filter(bill => {
    // If we have a sourceBill, filter by matching customer/supplier
    if (sourceBill) {
      return bill.customerSupplier === sourceBill.customerSupplier &&
             bill.id !== sourceBill.id &&
             (searchTerm === "" || bill.billNo.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    // If we have accountName, use it as customer/supplier filter
    if (accountName) {
      return bill.customerSupplier === accountName &&
             (searchTerm === "" || bill.billNo.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    // For receipt vouchers, if no specific account filter, show all unpaid invoices
    if (voucherType === 'receipt') {
      return bill.voucherType === 'Invoice' &&
             (searchTerm === "" || bill.billNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
              bill.customerSupplier.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    // Default: show all bills matching search term
    return searchTerm === "" || bill.billNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
           bill.customerSupplier.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const addReference = (bill: BillForReference, amount?: number) => {
    const adjustmentAmount = amount !== undefined ? amount : Math.min(bill.outstandingAmount, sourceBill?.outstandingAmount || 100000);
    
    const newReference: NewReference = {
      referenceBillId: bill.id,
      adjustmentAmount: adjustmentAmount,
      adjustmentType: 'settlement',
      remarks: `Auto-adjustment against ${bill.billNo}`
    };

    setSelectedReferences(prev => [...prev, newReference]);
    setAddingBillId(null);
    setPartPaymentAmount(0);
  };

  const removeReference = (index: number) => {
    setSelectedReferences(prev => prev.filter((_, i) => i !== index));
  };

  const updateReference = (index: number, field: keyof NewReference, value: any) => {
    setSelectedReferences(prev => 
      prev.map((ref, i) => i === index ? { ...ref, [field]: value } : ref)
    );
  };
  
  // Update adjustment amount for a specific adjustment type
  const updateAdjustmentAmount = (refIndex: number, adjustmentName: string, value: number) => {
    setSelectedReferences(prev => 
      prev.map((ref, i) => {
        if (i !== refIndex) return ref;
        
        const adjustments = { ...(ref.adjustments || {}) };
        adjustments[adjustmentName] = value;
        
        // Also update legacy fields for backward compatibility
        const updatedRef: any = { ...ref, adjustments };
        if (adjustmentName === 'discountAmount') updatedRef.discountAmount = value;
        if (adjustmentName === 'interestAmount') updatedRef.interestAmount = value;
        if (adjustmentName === 'rateDifferenceAmount') updatedRef.rateDifferenceAmount = value;
        
        return updatedRef;
      })
    );
  };

  const getTotalAdjustment = () => {
    return selectedReferences.reduce((sum, ref) => sum + ref.adjustmentAmount, 0);
  };

  // Get total for a specific adjustment type
  const getTotalForAdjustmentType = (adjustmentTypeName: string) => {
    return selectedReferences.reduce((sum, ref) => {
      const adjustments = ref.adjustments || {};
      // Also check legacy fields for backward compatibility
      const legacyValue = ref[adjustmentTypeName as keyof NewReference];
      const value = adjustments[adjustmentTypeName] || (typeof legacyValue === 'number' ? legacyValue : 0);
      return sum + value;
    }, 0);
  };

  const getNetPayment = () => {
    let netPayment = getTotalAdjustment();
    
    enabledAdjustmentTypes.forEach(adjType => {
      const total = getTotalForAdjustmentType(adjType.name);
      if (adjType.type === 'subtract') {
        netPayment -= total;
      } else {
        netPayment += total;
      }
    });
    
    return netPayment;
  };

  // Generate adjustment lines for voucher (dynamic based on configuration)
  const generateAdjustmentLines = () => {
    const adjustmentLines: any[] = [];
    
    // Process each enabled adjustment type
    enabledAdjustmentTypes.forEach((adjType) => {
      const total = getTotalForAdjustmentType(adjType.name);
      
      // Skip if no adjustment amount
      if (total === 0) return;
      
      // Determine debit/credit based on voucher type and adjustment configuration
      let debitAmount = 0;
      let creditAmount = 0;
      
      if (voucherType === 'payment') {
        if (adjType.debitForPayment) {
          debitAmount = Math.abs(total);
        } else {
          creditAmount = Math.abs(total);
        }
      } else if (voucherType === 'receipt') {
        if (adjType.debitForReceipt) {
          debitAmount = Math.abs(total);
        } else {
          creditAmount = Math.abs(total);
        }
      }
      
      // Handle negative amounts (e.g., negative rate differences)
      if (total < 0) {
        // Swap debit and credit for negative amounts
        [debitAmount, creditAmount] = [creditAmount, debitAmount];
      }
      
      adjustmentLines.push({
        id: `adj-${adjType.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        accountCode: adjType.accountCode,
        accountName: adjType.accountName,
        description: `${adjType.displayName} on bill settlement`,
        debitAmount,
        creditAmount,
        projectCode: "",
        costCenter: "",
        billReferences: [],
        hasBillReference: false,
        adjustmentTypeId: adjType.id, // Track which adjustment type created this line
      });
    });

    return adjustmentLines;
  };

  const handleSave = () => {
    const adjustmentLines = generateAdjustmentLines();
    onSave(selectedReferences, adjustmentLines);
    if (onClose) {
      onClose();
    } else {
      setInternalOpen(false);
    }
  };

  const getReferenceBill = (id: string) => {
    return availableBills.find(bill => bill.id === id);
  };

  const handleQuickAdd = (bill: BillForReference, amount: number) => {
    addReference(bill, amount);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            <Link className="h-4 w-4 mr-2" />
            Add Reference
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Link className="h-5 w-5 text-orange-600" />
            <span>Bill References & Adjustments</span>
          </DialogTitle>
          <DialogDescription>
            Link this transaction to existing bills for proper settlement tracking and outstanding management.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Source Bill Info */}
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <h3 className="font-medium mb-2">Source Bill</h3>
            {sourceBill ? (
              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Bill No:</span>
                  <div className="font-medium">{sourceBill.billNo}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Date:</span>
                  <div className="font-medium">{format(sourceBill.billDate, "dd/MM/yyyy")}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Customer:</span>
                  <div className="font-medium">{sourceBill.customerSupplier}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Outstanding:</span>
                  <div className="font-medium text-red-600">₹{sourceBill.outstandingAmount.toFixed(2)}</div>
                </div>
              </div>
            ) : accountCode || accountName ? (
              <div className="text-sm">
                <span className="text-muted-foreground">Account:</span>
                <div className="font-medium">{accountCode ? `${accountCode} - ` : ""}{accountName || "Not selected"}</div>
              </div>
            ) : (
              <div className="text-sm text-amber-600">
                <AlertCircle className="h-4 w-4 inline mr-2" />
                Please select an account in the voucher line before adding bill references.
              </div>
            )}
          </div>

          {/* Part Payment Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start space-x-2">
            <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium">Part Payment Supported</p>
              <p className="text-blue-700">You can enter a custom amount for part payment when adding a bill reference. The default is full outstanding amount.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Available Bills */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Available Bills for Reference</h3>
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search bills..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-48"
                  />
                </div>
              </div>

              <div className="border rounded-lg max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader className="sticky top-0 bg-background">
                    <TableRow>
                      <TableHead>Bill No</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">Outstanding</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBills.map((bill) => {
                      const isAdding = addingBillId === bill.id;
                      const isAlreadyAdded = selectedReferences.some(ref => ref.referenceBillId === bill.id);
                      
                      return (
                        <TableRow key={bill.id}>
                          <TableCell className="font-medium">{bill.billNo}</TableCell>
                          <TableCell>{format(bill.billDate, "dd/MM/yyyy")}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{bill.voucherType}</Badge>
                          </TableCell>
                          <TableCell className="text-right">₹{bill.outstandingAmount.toFixed(2)}</TableCell>
                          <TableCell>
                            {isAdding ? (
                              <div className="flex flex-col space-y-2 min-w-[200px]">
                                <div className="flex items-center space-x-2">
                                  <Input
                                    type="number"
                                    placeholder="Enter amount"
                                    value={partPaymentAmount || ''}
                                    onChange={(e) => setPartPaymentAmount(parseFloat(e.target.value) || 0)}
                                    step="0.01"
                                    max={bill.outstandingAmount}
                                    className="h-8 text-sm"
                                    autoFocus
                                  />
                                </div>
                                <div className="flex space-x-1">
                                  <Button
                                    variant="default"
                                    size="sm"
                                    onClick={() => handleQuickAdd(bill, partPaymentAmount)}
                                    disabled={partPaymentAmount <= 0 || partPaymentAmount > bill.outstandingAmount}
                                    className="flex-1 h-7 text-xs"
                                  >
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Add
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      setAddingBillId(null);
                                      setPartPaymentAmount(0);
                                    }}
                                    className="flex-1 h-7 text-xs"
                                  >
                                    Cancel
                                  </Button>
                                </div>
                                <div className="flex space-x-1">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleQuickAdd(bill, bill.outstandingAmount)}
                                    className="flex-1 h-7 text-xs"
                                  >
                                    Full: ₹{bill.outstandingAmount.toFixed(2)}
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPartPaymentAmount(bill.outstandingAmount / 2)}
                                    className="flex-1 h-7 text-xs"
                                  >
                                    50%
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setAddingBillId(bill.id);
                                  setPartPaymentAmount(bill.outstandingAmount);
                                }}
                                disabled={isAlreadyAdded}
                              >
                                <Plus className="h-3 w-3 mr-1" />
                                {isAlreadyAdded ? 'Added' : 'Add'}
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Selected References */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Selected References</h3>
                <Badge className="bg-blue-100 text-blue-800">
                  {selectedReferences.length} reference(s)
                </Badge>
              </div>

              {selectedReferences.length > 0 ? (
                <div className="space-y-4">
                  {selectedReferences.map((ref, index) => {
                    const referenceBill = getReferenceBill(ref.referenceBillId);
                    return (
                      <div key={index} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-medium">{referenceBill?.billNo}</span>
                            <Badge variant="outline" className="ml-2">
                              {referenceBill?.voucherType}
                            </Badge>
                            <div className="text-xs text-muted-foreground mt-1">
                              Outstanding: ₹{referenceBill?.outstandingAmount.toFixed(2)}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeReference(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label>Adjustment Type</Label>
                            <Select 
                              value={ref.adjustmentType} 
                              onValueChange={(value) => updateReference(index, 'adjustmentType', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="settlement">Settlement</SelectItem>
                                <SelectItem value="advance">Advance Adjustment</SelectItem>
                                <SelectItem value="discount">Discount</SelectItem>
                                <SelectItem value="interest">Interest</SelectItem>
                                <SelectItem value="rate-difference">Rate Difference</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label>Bill Amount</Label>
                            <Input
                              type="number"
                              value={ref.adjustmentAmount}
                              onChange={(e) => updateReference(index, 'adjustmentAmount', parseFloat(e.target.value) || 0)}
                              max={referenceBill?.outstandingAmount || 0}
                              step="0.01"
                            />
                            <div className="text-xs text-muted-foreground mt-1">
                              Outstanding: ₹{(referenceBill?.outstandingAmount || 0).toFixed(2)}
                            </div>
                          </div>
                        </div>

                        {/* Additional Adjustments Section - Dynamic */}
                        {enabledAdjustmentTypes.length > 0 && (
                          <div className="border-t pt-3">
                            <div className="flex items-center justify-between mb-2">
                              <Label className="text-sm font-medium">Additional Adjustments</Label>
                              <span className="text-xs text-muted-foreground">
                                These will create separate voucher lines
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3">
                              {enabledAdjustmentTypes.map((adjType) => {
                                const adjustments = ref.adjustments || {};
                                // Check legacy fields for backward compatibility
                                const legacyValue = ref[adjType.name as keyof NewReference];
                                const currentValue = adjustments[adjType.name] || (typeof legacyValue === 'number' ? legacyValue : 0);
                                
                                return (
                                  <div 
                                    key={adjType.id}
                                    className={enabledAdjustmentTypes.length <= 2 || adjType.order % 2 === 0 ? "col-span-1" : "col-span-2"}
                                  >
                                    <Label className="text-xs flex items-center gap-1">
                                      {adjType.displayName}
                                      {adjType.description && (
                                        <span className="text-muted-foreground" title={adjType.description}>
                                          <Info className="h-3 w-3" />
                                        </span>
                                      )}
                                    </Label>
                                    <Input
                                      type="number"
                                      value={currentValue || ''}
                                      onChange={(e) => updateAdjustmentAmount(index, adjType.name, parseFloat(e.target.value) || 0)}
                                      step="0.01"
                                      placeholder="0.00"
                                      className="h-9"
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Net Payment Calculation - Dynamic */}
                        {(() => {
                          const adjustments = ref.adjustments || {};
                          const hasAnyAdjustment = enabledAdjustmentTypes.some((adjType) => {
                            const legacyValue = ref[adjType.name as keyof NewReference];
                            const adjustmentValue = adjustments[adjType.name] || (typeof legacyValue === 'number' ? legacyValue : 0);
                            return adjustmentValue !== 0;
                          });
                          
                          if (!hasAnyAdjustment) return null;
                          
                          let netPayment = ref.adjustmentAmount;
                          
                          return (
                            <div className="mt-3 p-2 bg-blue-50 rounded border border-blue-200">
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Bill Amount:</span>
                                  <span>₹{ref.adjustmentAmount.toFixed(2)}</span>
                                </div>
                                
                                {enabledAdjustmentTypes.map((adjType) => {
                                  const legacyValue = ref[adjType.name as keyof NewReference];
                                  const adjustmentValue = adjustments[adjType.name] || (typeof legacyValue === 'number' ? legacyValue : 0);
                                  
                                  if (adjustmentValue === 0) return null;
                                  
                                  // Update net payment
                                  if (adjType.type === 'subtract') {
                                    netPayment -= adjustmentValue;
                                  } else {
                                    netPayment += adjustmentValue;
                                  }
                                  
                                  const isNegative = adjustmentValue < 0;
                                  const displayValue = Math.abs(adjustmentValue);
                                  const colorClass = adjType.color ? `text-${adjType.color}-600` : 
                                    (adjType.type === 'subtract' ? 'text-green-600' : 'text-red-600');
                                  
                                  return (
                                    <div key={adjType.id} className={`flex justify-between ${colorClass}`}>
                                      <span>
                                        {isNegative ? (adjType.type === 'subtract' ? 'Add' : 'Less') : (adjType.type === 'subtract' ? 'Less' : 'Add')}: {adjType.displayName}
                                      </span>
                                      <span>
                                        {isNegative ? (adjType.type === 'subtract' ? '+' : '-') : (adjType.type === 'subtract' ? '-' : '+')} ₹{displayValue.toFixed(2)}
                                      </span>
                                    </div>
                                  );
                                })}
                                
                                <Separator />
                                <div className="flex justify-between font-medium">
                                  <span>Net Payment:</span>
                                  <span className="text-blue-600">
                                    ₹{netPayment.toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })()}

                        <div>
                          <Label>Remarks</Label>
                          <Textarea
                            value={ref.remarks}
                            onChange={(e) => updateReference(index, 'remarks', e.target.value)}
                            placeholder="Add remarks for this adjustment..."
                            rows={2}
                          />
                        </div>
                      </div>
                    );
                  })}

                  <Separator />

                  {/* Summary - Dynamic */}
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="space-y-2">
                      <h4 className="font-medium mb-2">Payment Summary</h4>
                      
                      <div className="flex justify-between">
                        <span>Total Bill Amount:</span>
                        <span className="font-medium">₹{getTotalAdjustment().toFixed(2)}</span>
                      </div>
                      
                      {/* Dynamic adjustment type summaries */}
                      {enabledAdjustmentTypes.map((adjType) => {
                        const total = getTotalForAdjustmentType(adjType.name);
                        if (total === 0) return null;
                        
                        const isNegative = total < 0;
                        const displayValue = Math.abs(total);
                        const colorClass = adjType.color ? `text-${adjType.color}-600` : 
                          (adjType.type === 'subtract' ? 'text-green-600' : 'text-red-600');
                        
                        return (
                          <div key={adjType.id} className={`flex justify-between ${colorClass}`}>
                            <span className="flex items-center gap-2">
                              <span>
                                {isNegative ? (adjType.type === 'subtract' ? 'Add' : 'Less') : (adjType.type === 'subtract' ? 'Less' : 'Add')}: {adjType.displayName}
                              </span>
                            </span>
                            <span>
                              {isNegative ? (adjType.type === 'subtract' ? '+' : '-') : (adjType.type === 'subtract' ? '-' : '+')} ₹{displayValue.toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                      
                      <Separator />
                      
                      <div className="flex justify-between text-lg">
                        <span className="font-bold">Net Payment Required:</span>
                        <span className="font-bold text-blue-600">
                          ₹{getNetPayment().toFixed(2)}
                        </span>
                      </div>

                      {sourceBill && (
                        <>
                          <Separator className="my-2" />
                          <div className="flex justify-between text-sm">
                            <span>Original Outstanding:</span>
                            <span className="font-medium">₹{sourceBill.outstandingAmount.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>New Outstanding:</span>
                            <span className="font-bold text-green-600">
                              ₹{(sourceBill.outstandingAmount - getTotalAdjustment()).toFixed(2)}
                            </span>
                          </div>
                        </>
                      )}
                      
                      {/* Adjustment Lines Preview - Dynamic */}
                      {(() => {
                        const adjustmentTypesWithValues = enabledAdjustmentTypes.filter((adjType) => 
                          getTotalForAdjustmentType(adjType.name) !== 0
                        );
                        
                        if (adjustmentTypesWithValues.length === 0) return null;
                        
                        return (
                          <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded">
                            <div className="text-xs text-blue-800">
                              <DollarSign className="h-3 w-3 inline mr-1" />
                              <span className="font-medium">
                                {adjustmentTypesWithValues.map((t) => t.displayName).join(', ')}
                              </span> line(s) will be added to voucher automatically
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {sourceBill && getTotalAdjustment() > sourceBill.outstandingAmount && (
                      <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded flex items-center space-x-2">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <span className="text-sm text-red-600">
                          Total adjustments exceed outstanding amount
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground">
                  <DollarSign className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No references selected</p>
                  <p className="text-sm">Click "Add" next to a bill to link and enter payment amount</p>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-sm">
              <span className="text-muted-foreground">
                {selectedReferences.length} reference(s) • 
              </span>
              <span className="font-medium ml-1">
                Bill: ₹{getTotalAdjustment().toFixed(2)}
              </span>
              {getNetPayment() !== getTotalAdjustment() && (
                <span className="text-blue-600 font-medium ml-2">
                  • Net Payment: ₹{getNetPayment().toFixed(2)}
                </span>
              )}
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleSave}
                disabled={selectedReferences.length === 0 || (sourceBill && getTotalAdjustment() > sourceBill.outstandingAmount)}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Save References
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
