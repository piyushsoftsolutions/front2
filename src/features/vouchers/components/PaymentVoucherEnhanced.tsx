import { useState, useRef, useEffect } from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Switch } from '../../../components/ui/switch';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { ChequePrint, numberToWords } from '../../../components/ChequePrint';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/dialog';
import { Badge } from '../../../components/ui/badge';
import { toast } from 'sonner@2.0.3';
import { useModuleShortcuts, useFormNavigation } from '../../../hooks/useModuleShortcuts';
import { Save, X, Printer, CheckSquare, CreditCard, Banknote, Plus, Trash2 } from 'lucide-react';
import type { VoucherFormData, ChequeDetails } from '../types/voucherTypes';
import { useGetTDSOptionsQuery } from '../../../features/tds/api/tdsApi';
import { useGetGSTOptionsQuery } from '../../../features/gst/api/gstApi';

interface PaymentVoucherEnhancedProps {
  voucherId?: string;
  onSave: (data: VoucherFormData) => void;
  onCancel: () => void;
}

const paymentModes = [
  { value: 'cash', label: 'Cash', icon: Banknote },
  { value: 'cheque', label: 'Cheque', icon: CheckSquare },
  { value: 'neft', label: 'NEFT', icon: CreditCard },
  { value: 'rtgs', label: 'RTGS', icon: CreditCard },
  { value: 'upi', label: 'UPI', icon: CreditCard },
  { value: 'online', label: 'Online Transfer', icon: CreditCard },
];

const clearanceStatusOptions = [
  { value: 'issued', label: 'Issued' },
  { value: 'presented', label: 'Presented to Bank' },
  { value: 'cleared', label: 'Cleared' },
  { value: 'bounced', label: 'Bounced' },
  { value: 'cancelled', label: 'Cancelled' },
];

export function PaymentVoucherEnhanced({ voucherId, onSave, onCancel }: PaymentVoucherEnhancedProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [showChequePrint, setShowChequePrint] = useState(false);
  const [showTDSGST, setShowTDSGST] = useState(false);
  
  // Fetch TDS and GST masters
  const { data: tdsOptions = [] } = useGetTDSOptionsQuery();
  const { data: gstOptions = [] } = useGetGSTOptionsQuery();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<VoucherFormData>({
    defaultValues: {
      voucherNumber: `PMT-${Date.now()}`,
      voucherDate: new Date(),
      voucherType: 'payment',
      paymentMode: 'cash',
      lines: [
        {
          id: '1',
          accountId: '',
          accountCode: '',
          accountName: '',
          description: '',
          debit: 0,
          credit: 0,
          narration: '',
        },
      ],
      chequeDetails: {
        chequeNumber: '',
        chequeDate: new Date().toISOString().split('T')[0],
        bankName: '',
        bankAccountId: '',
        isAccountPayee: true,
        clearanceStatus: 'issued',
      },
      narration: '',
      status: 'draft',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'lines',
  });

  const watchPaymentMode = watch('paymentMode');
  const watchChequeDetails = watch('chequeDetails');
  const watchLines = watch('lines');

  // Calculate total payment amount
  const totalAmount = watchLines?.reduce((sum, line) => sum + (line.credit || 0), 0) || 0;
  
  // Auto-calculate TDS and GST amounts when master is selected or base amount changes
  const handleTDSMasterChange = (lineIndex: number, tdsMasterId: string) => {
    const tds = tdsOptions.find(t => t.value === tdsMasterId);
    if (tds) {
      const baseAmount = watchLines[lineIndex]?.credit || 0;
      const tdsAmount = (baseAmount * (tds.rate || 0)) / 100;
      
      setValue(`lines.${lineIndex}.tdsMasterId`, tdsMasterId);
      setValue(`lines.${lineIndex}.tdsRate`, tds.rate);
      setValue(`lines.${lineIndex}.tdsAmount`, tdsAmount);
    }
  };
  
  const handleGSTMasterChange = (lineIndex: number, gstMasterId: string) => {
    const gst = gstOptions.find(g => g.value === gstMasterId);
    if (gst) {
      const baseAmount = watchLines[lineIndex]?.credit || 0;
      const gstAmount = (baseAmount * (gst.rate || 0)) / 100;
      
      setValue(`lines.${lineIndex}.gstMasterId`, gstMasterId);
      setValue(`lines.${lineIndex}.gstRate`, gst.rate);
      setValue(`lines.${lineIndex}.gstAmount`, gstAmount);
    }
  };
  
  // Recalculate TDS/GST when amount changes
  useEffect(() => {
    if (!showTDSGST) return;
    
    watchLines?.forEach((line, index) => {
      const baseAmount = line.credit || 0;
      
      // Recalculate TDS
      if (line.tdsMasterId && line.tdsRate) {
        const tdsAmount = (baseAmount * line.tdsRate) / 100;
        if (Math.abs(tdsAmount - (line.tdsAmount || 0)) > 0.01) {
          setValue(`lines.${index}.tdsAmount`, tdsAmount);
        }
      }
      
      // Recalculate GST
      if (line.gstMasterId && line.gstRate) {
        const gstAmount = (baseAmount * line.gstRate) / 100;
        if (Math.abs(gstAmount - (line.gstAmount || 0)) > 0.01) {
          setValue(`lines.${index}.gstAmount`, gstAmount);
        }
      }
    });
  }, [watchLines?.map(l => l.credit).join(','), showTDSGST]);

  const handleFormSubmit = async (data: VoucherFormData) => {
    try {
      // Validation for cheque mode
      if (data.paymentMode === 'cheque') {
        if (!data.chequeDetails?.chequeNumber) {
          toast.error('Cheque number is required for cheque payments');
          return;
        }
        if (!data.chequeDetails?.bankAccountId) {
          toast.error('Bank account is required for cheque payments');
          return;
        }
      }

      onSave(data);
      toast.success('Payment voucher saved successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save payment voucher');
    }
  };

  const handlePrintCheque = () => {
    if (watchPaymentMode !== 'cheque') {
      toast.error('Cheque printing is only available for cheque payments');
      return;
    }
    if (!watchChequeDetails?.chequeNumber) {
      toast.error('Please enter cheque details before printing');
      return;
    }
    setShowChequePrint(true);
  };

  const handleCancelClick = () => {
    if (isDirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        onCancel();
      }
    } else {
      onCancel();
    }
  };

  // Get payee name from first line
  const payeeName = watchLines?.[0]?.accountName || 'Pay to the Order of';

  // Keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onSave: () => handleSubmit(handleFormSubmit)(),
      onEscape: handleCancelClick,
    },
  });

  useFormNavigation(formRef);

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title={voucherId ? 'Edit Payment Voucher' : 'New Payment Voucher'}
        subtitle="Record outgoing payment transaction"
        actions={
          <div className="flex gap-3">
            {watchPaymentMode === 'cheque' && (
              <Button variant="outline" onClick={handlePrintCheque} type="button">
                <Printer className="h-4 w-4 mr-2" />
                Print Cheque
              </Button>
            )}
            <Button variant="outline" onClick={handleCancelClick} type="button">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit(handleFormSubmit)} type="submit">
              <Save className="h-4 w-4 mr-2" />
              {voucherId ? 'Update' : 'Save'} Voucher
            </Button>
          </div>
        }
      />

      <form ref={formRef} onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Basic Information */}
        <TraditionalCard title="Payment Information">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="voucherNumber">Voucher Number *</Label>
              <Input
                id="voucherNumber"
                {...register('voucherNumber', { required: 'Voucher number is required' })}
                placeholder="Auto-generated"
              />
              {errors.voucherNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.voucherNumber.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="voucherDate">Payment Date *</Label>
              <Controller
                name="voucherDate"
                control={control}
                rules={{ required: 'Date is required' }}
                render={({ field }) => (
                  <Input
                    type="date"
                    {...field}
                    value={field.value ? new Date(field.value).toISOString().split('T')[0] : ''}
                    onChange={(e) => field.onChange(new Date(e.target.value))}
                  />
                )}
              />
            </div>

            <div>
              <Label htmlFor="paymentMode">Payment Mode *</Label>
              <Controller
                name="paymentMode"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value || ''}
                    onChange={field.onChange}
                    options={paymentModes}
                    placeholder="Select payment mode"
                  />
                )}
              />
            </div>

            <div>
              <Label>Total Amount</Label>
              <div className="text-2xl font-bold" style={{ color: 'var(--color-accent)' }}>
                ₹{totalAmount.toFixed(2)}
              </div>
            </div>
          </div>
        </TraditionalCard>

        {/* Cheque Details - Show only for cheque payment mode */}
        {watchPaymentMode === 'cheque' && (
          <TraditionalCard title="Cheque Details">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="chequeNumber">Cheque Number *</Label>
                <Input
                  id="chequeNumber"
                  {...register('chequeDetails.chequeNumber', {
                    required: watchPaymentMode === 'cheque' ? 'Cheque number is required' : false,
                  })}
                  placeholder="Enter cheque number"
                />
                {errors.chequeDetails?.chequeNumber && (
                  <p className="text-sm text-red-600 mt-1">{errors.chequeDetails.chequeNumber.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="chequeDate">Cheque Date *</Label>
                <Input
                  type="date"
                  id="chequeDate"
                  {...register('chequeDetails.chequeDate')}
                />
              </div>

              <div>
                <Label htmlFor="bankAccountId">Bank Account *</Label>
                <Controller
                  name="chequeDetails.bankAccountId"
                  control={control}
                  rules={{
                    required: watchPaymentMode === 'cheque' ? 'Bank account is required' : false,
                  }}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ''}
                      onChange={field.onChange}
                      options={[
                        { value: 'BANK001', label: 'HDFC Bank - Current' },
                        { value: 'BANK002', label: 'ICICI Bank - Current' },
                        { value: 'BANK003', label: 'SBI - Savings' },
                      ]}
                      placeholder="Select bank account"
                      searchable
                    />
                  )}
                />
                {errors.chequeDetails?.bankAccountId && (
                  <p className="text-sm text-red-600 mt-1">{errors.chequeDetails.bankAccountId.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="bankName">Bank Name</Label>
                <Input
                  id="bankName"
                  {...register('chequeDetails.bankName')}
                  placeholder="e.g., HDFC Bank"
                />
              </div>

              <div>
                <Label htmlFor="ifscCode">IFSC Code</Label>
                <Input
                  id="ifscCode"
                  {...register('chequeDetails.ifscCode')}
                  placeholder="e.g., HDFC0001234"
                />
              </div>

              <div>
                <Label htmlFor="micrCode">MICR Code</Label>
                <Input
                  id="micrCode"
                  {...register('chequeDetails.micrCode')}
                  placeholder="e.g., 400240002"
                />
              </div>

              <div>
                <Label htmlFor="favouringName">Favouring Name</Label>
                <Input
                  id="favouringName"
                  {...register('chequeDetails.favouringName')}
                  placeholder="Pay to (defaults to payee)"
                />
              </div>

              <div>
                <Label htmlFor="clearanceStatus">Clearance Status</Label>
                <Controller
                  name="chequeDetails.clearanceStatus"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || 'issued'}
                      onChange={field.onChange}
                      options={clearanceStatusOptions}
                      placeholder="Select status"
                    />
                  )}
                />
              </div>

              <div className="flex items-center space-x-2 pt-6">
                <Controller
                  name="chequeDetails.isAccountPayee"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      id="isAccountPayee"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
                <Label htmlFor="isAccountPayee">A/C Payee</Label>
              </div>
            </div>
          </TraditionalCard>
        )}

        {/* Payment Lines */}
        <TraditionalCard title="Payment Details">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="showTDSGST"
                  checked={showTDSGST}
                  onCheckedChange={setShowTDSGST}
                />
                <Label htmlFor="showTDSGST" className="cursor-pointer">
                  Enable TDS/GST
                </Label>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append({
                  id: Date.now().toString(),
                  accountId: '',
                  accountCode: '',
                  accountName: '',
                  description: '',
                  debit: 0,
                  credit: 0,
                  narration: '',
                })}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Line
              </Button>
            </div>

            {fields.map((field, index) => (
              <div key={field.id} className="p-4 border rounded-lg space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <Label>Account Name / Payee *</Label>
                    <Input
                      {...register(`lines.${index}.accountName` as const)}
                      placeholder="Enter payee name"
                    />
                  </div>

                  <div>
                    <Label>Amount *</Label>
                    <Input
                      type="number"
                      step="0.01"
                      {...register(`lines.${index}.credit` as const, { valueAsNumber: true })}
                      placeholder="0.00"
                    />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Input
                      {...register(`lines.${index}.description` as const)}
                      placeholder="Payment description"
                    />
                  </div>
                </div>

                {showTDSGST && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t">
                    <div>
                      <Label>TDS Master</Label>
                      <Controller
                        name={`lines.${index}.tdsMasterId` as const}
                        control={control}
                        render={({ field }) => (
                          <Autocomplete
                            value={field.value || ''}
                            onChange={(value) => {
                              handleTDSMasterChange(index, value);
                            }}
                            options={tdsOptions}
                            placeholder="Select TDS master"
                            searchable
                          />
                        )}
                      />
                    </div>

                    <div>
                      <Label>TDS Amount</Label>
                      <Input
                        type="number"
                        step="0.01"
                        {...register(`lines.${index}.tdsAmount` as const, { valueAsNumber: true })}
                        placeholder="0.00"
                        readOnly
                        className="bg-muted"
                      />
                    </div>

                    <div>
                      <Label>GST Master</Label>
                      <Controller
                        name={`lines.${index}.gstMasterId` as const}
                        control={control}
                        render={({ field }) => (
                          <Autocomplete
                            value={field.value || ''}
                            onChange={(value) => {
                              handleGSTMasterChange(index, value);
                            }}
                            options={gstOptions}
                            placeholder="Select GST master"
                            searchable
                          />
                        )}
                      />
                    </div>

                    <div>
                      <Label>GST Amount</Label>
                      <Input
                        type="number"
                        step="0.01"
                        {...register(`lines.${index}.gstAmount` as const, { valueAsNumber: true })}
                        placeholder="0.00"
                        readOnly
                        className="bg-muted"
                      />
                    </div>
                  </div>
                )}

                {fields.length > 1 && (
                  <div className="flex justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove Line
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TraditionalCard>

        {/* Narration */}
        <TraditionalCard title="Additional Information">
          <div>
            <Label htmlFor="narration">Narration / Remarks</Label>
            <Textarea
              id="narration"
              {...register('narration')}
              placeholder="Additional notes about this payment..."
              rows={3}
            />
          </div>
        </TraditionalCard>
      </form>

      {/* Cheque Print Dialog */}
      <Dialog open={showChequePrint} onOpenChange={setShowChequePrint}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Print Cheque</DialogTitle>
            <DialogDescription>
              Review and print the cheque details.
            </DialogDescription>
          </DialogHeader>
          <ChequePrint
            payeeName={watchChequeDetails?.favouringName || payeeName}
            amount={totalAmount}
            amountInWords={numberToWords(totalAmount)}
            date={watchChequeDetails?.chequeDate || new Date().toISOString().split('T')[0]}
            chequeNumber={watchChequeDetails?.chequeNumber || ''}
            bankName={watchChequeDetails?.bankName || 'HDFC Bank'}
            accountNumber={watchChequeDetails?.bankAccountNumber}
            ifscCode={watchChequeDetails?.ifscCode}
            micrCode={watchChequeDetails?.micrCode}
            isAccountPayee={watchChequeDetails?.isAccountPayee || true}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}