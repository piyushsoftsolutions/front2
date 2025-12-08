import { useState, useEffect, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { Checkbox } from '../../../components/ui/checkbox';
import { Badge } from '../../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/dialog';
import { toast } from 'sonner@2.0.3';
import {
  useGetBankReconciliationEntriesQuery,
  useReconcileEntryMutation,
  useUnreconcileEntryMutation,
  useCreateBankReconciliationMutation,
  useUpdateBankReconciliationMutation,
} from '../api/bankReconciliationApi';
import { useGetAccountsOptionsQuery } from '../../accounts/api/accountsApi';
import { useModuleShortcuts, useFormNavigation } from '../../../hooks/useModuleShortcuts';
import {
  Save,
  X,
  CheckCircle,
  XCircle,
  Upload,
  Download,
  FileText,
  Calendar,
  DollarSign,
  AlertTriangle,
} from 'lucide-react';
import type { BankReconciliationFormData, BankReconciliationEntry } from '../types/bankReconciliationTypes';

interface BankReconciliationFormProps {
  reconciliationId?: string;
  onSave: (data: any) => void;
  onCancel: () => void;
}

export function BankReconciliationForm({ reconciliationId, onSave, onCancel }: BankReconciliationFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedEntries, setSelectedEntries] = useState<Set<string>>(new Set());
  const [reconcileDialogOpen, setReconcileDialogOpen] = useState(false);
  const [currentEntry, setCurrentEntry] = useState<BankReconciliationEntry | null>(null);

  const [createReconciliation, { isLoading: isCreating }] = useCreateBankReconciliationMutation();
  const [updateReconciliation, { isLoading: isUpdating }] = useUpdateBankReconciliationMutation();
  const [reconcileEntry] = useReconcileEntryMutation();
  const [unreconcileEntry] = useUnreconcileEntryMutation();

  const { data: accountOptions = [] } = useGetAccountsOptionsQuery();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<BankReconciliationFormData>({
    defaultValues: {
      bankAccountId: '',
      statementDate: new Date(),
      statementBalance: 0,
      fromDate: new Date(new Date().setDate(1)), // First day of current month
      toDate: new Date(),
    },
  });

  const watchBankAccount = watch('bankAccountId');
  const watchFromDate = watch('fromDate');
  const watchToDate = watch('toDate');
  const watchStatementBalance = watch('statementBalance');

  // Fetch bank entries
  const { data: entries = [], isLoading: entriesLoading } = useGetBankReconciliationEntriesQuery(
    {
      bankAccountId: watchBankAccount,
      fromDate: watchFromDate?.toISOString().split('T')[0] || '',
      toDate: watchToDate?.toISOString().split('T')[0] || '',
    },
    { skip: !watchBankAccount }
  );

  // Filter bank accounts only
  const bankAccountOptions = accountOptions.filter((acc: any) => 
    acc.label?.toLowerCase().includes('bank') || 
    acc.description?.toLowerCase().includes('bank')
  );

  // Calculate balances
  const bookBalance = entries.reduce((sum, entry) => {
    return sum + (entry.deposits - entry.withdrawals);
  }, 0);

  const reconciledWithdrawals = entries
    .filter((e) => e.status === 'reconciled' || e.status === 'cleared')
    .reduce((sum, e) => sum + e.withdrawals, 0);

  const reconciledDeposits = entries
    .filter((e) => e.status === 'reconciled' || e.status === 'cleared')
    .reduce((sum, e) => sum + e.deposits, 0);

  const unreconciledWithdrawals = entries
    .filter((e) => e.status === 'unreconciled')
    .reduce((sum, e) => sum + e.withdrawals, 0);

  const unreconciledDeposits = entries
    .filter((e) => e.status === 'unreconciled')
    .reduce((sum, e) => sum + e.deposits, 0);

  const adjustedBookBalance = bookBalance - unreconciledWithdrawals + unreconciledDeposits;
  const difference = watchStatementBalance - adjustedBookBalance;

  const handleReconcileClick = (entry: BankReconciliationEntry) => {
    setCurrentEntry(entry);
    setReconcileDialogOpen(true);
  };

  const handleReconcile = async (bankDate: string, remarks?: string) => {
    if (!currentEntry || !reconciliationId) return;

    try {
      await reconcileEntry({
        reconciliationId,
        entryId: currentEntry.id,
        bankDate,
        remarks,
      }).unwrap();
      toast.success('Entry reconciled successfully');
      setReconcileDialogOpen(false);
      setCurrentEntry(null);
    } catch (error: any) {
      toast.error(error.message || 'Failed to reconcile entry');
    }
  };

  const handleUnreconcile = async (entryId: string) => {
    if (!reconciliationId) return;

    try {
      await unreconcileEntry({
        reconciliationId,
        entryId,
      }).unwrap();
      toast.success('Entry unreconciled');
    } catch (error: any) {
      toast.error(error.message || 'Failed to unreconcile entry');
    }
  };

  const handleFormSubmit = async (data: BankReconciliationFormData) => {
    try {
      const reconciliationData = {
        bankAccountId: data.bankAccountId,
        bankAccountName: bankAccountOptions.find((acc: any) => acc.value === data.bankAccountId)?.label || '',
        statementDate: data.statementDate.toISOString().split('T')[0],
        statementBalance: data.statementBalance,
        bookBalance,
        difference,
        entries,
        unreconciledWithdrawals,
        unreconciledDeposits,
        status: 'in-progress' as const,
      };

      if (reconciliationId) {
        await updateReconciliation({ id: reconciliationId, ...reconciliationData }).unwrap();
        toast.success('Bank Reconciliation updated successfully');
      } else {
        await createReconciliation(reconciliationData).unwrap();
        toast.success('Bank Reconciliation created successfully');
      }

      onSave(data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to save bank reconciliation');
    }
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

  // Keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onSave: () => handleSubmit(handleFormSubmit)(),
      onEscape: handleCancelClick,
    },
  });

  useFormNavigation(formRef);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      reconciled: { variant: 'default' as const, label: 'Reconciled', icon: CheckCircle },
      cleared: { variant: 'default' as const, label: 'Cleared', icon: CheckCircle },
      unreconciled: { variant: 'secondary' as const, label: 'Unreconciled', icon: AlertTriangle },
      cancelled: { variant: 'destructive' as const, label: 'Cancelled', icon: XCircle },
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config?.icon || AlertTriangle;
    return (
      <Badge variant={config?.variant || 'secondary'} className="gap-1">
        <Icon className="h-3 w-3" />
        {config?.label || status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title={reconciliationId ? 'Edit Bank Reconciliation' : 'New Bank Reconciliation'}
        subtitle="Match bank statement with book entries"
        actions={
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleCancelClick}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit(handleFormSubmit)} disabled={isCreating || isUpdating}>
              <Save className="h-4 w-4 mr-2" />
              {reconciliationId ? 'Update' : 'Save'} Reconciliation
            </Button>
          </div>
        }
      />

      <form ref={formRef} onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Reconciliation Details */}
        <TraditionalCard title="Reconciliation Details">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="bankAccountId">Bank Account *</Label>
              <Controller
                name="bankAccountId"
                control={control}
                rules={{ required: 'Bank account is required' }}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value}
                    onChange={field.onChange}
                    options={bankAccountOptions}
                    placeholder="Select bank account"
                    searchable
                  />
                )}
              />
              {errors.bankAccountId && (
                <p className="text-sm text-red-600 mt-1">{errors.bankAccountId.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="fromDate">From Date *</Label>
              <Controller
                name="fromDate"
                control={control}
                rules={{ required: 'From date is required' }}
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
              <Label htmlFor="toDate">To Date *</Label>
              <Controller
                name="toDate"
                control={control}
                rules={{ required: 'To date is required' }}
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
              <Label htmlFor="statementDate">Statement Date *</Label>
              <Controller
                name="statementDate"
                control={control}
                rules={{ required: 'Statement date is required' }}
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
              <Label htmlFor="statementBalance">Bank Statement Balance *</Label>
              <Input
                type="number"
                step="0.01"
                {...register('statementBalance', {
                  required: 'Statement balance is required',
                  valueAsNumber: true,
                })}
                placeholder="Enter bank statement balance"
              />
            </div>
          </div>
        </TraditionalCard>

        {/* Summary */}
        <TraditionalCard title="Reconciliation Summary">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm text-blue-600 mb-1">Book Balance</div>
              <div className="text-xl font-bold text-blue-900">₹{bookBalance.toFixed(2)}</div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm text-green-600 mb-1">Bank Statement Balance</div>
              <div className="text-xl font-bold text-green-900">₹{watchStatementBalance?.toFixed(2) || '0.00'}</div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="text-sm text-yellow-600 mb-1">Unreconciled Items</div>
              <div className="text-xl font-bold text-yellow-900">
                ₹{(unreconciledWithdrawals + unreconciledDeposits).toFixed(2)}
              </div>
            </div>

            <div className={`p-4 rounded-lg border ${
              Math.abs(difference) < 0.01 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className={`text-sm mb-1 ${
                Math.abs(difference) < 0.01 ? 'text-green-600' : 'text-red-600'
              }`}>
                Difference
              </div>
              <div className={`text-xl font-bold ${
                Math.abs(difference) < 0.01 ? 'text-green-900' : 'text-red-900'
              }`}>
                ₹{difference.toFixed(2)}
              </div>
            </div>
          </div>
        </TraditionalCard>

        {/* Bank Entries */}
        <TraditionalCard title="Bank Transactions">
          {entriesLoading ? (
            <div className="text-center py-8 text-gray-500">Loading entries...</div>
          ) : entries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No transactions found for the selected period
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Voucher No
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Particulars
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cheque No
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Withdrawals
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Deposits
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {entries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">
                        {new Date(entry.date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium">{entry.voucherNumber}</td>
                      <td className="px-4 py-3 text-sm">{entry.particulars}</td>
                      <td className="px-4 py-3 text-sm">{entry.chequeNumber || '-'}</td>
                      <td className="px-4 py-3 text-sm text-right text-red-600">
                        {entry.withdrawals > 0 ? `₹${entry.withdrawals.toFixed(2)}` : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-right text-green-600">
                        {entry.deposits > 0 ? `₹${entry.deposits.toFixed(2)}` : '-'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {getStatusBadge(entry.status)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {entry.status === 'unreconciled' ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleReconcileClick(entry)}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Reconcile
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleUnreconcile(entry.id)}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Undo
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </TraditionalCard>
      </form>

      {/* Reconcile Dialog */}
      <Dialog open={reconcileDialogOpen} onOpenChange={setReconcileDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reconcile Transaction</DialogTitle>
            <DialogDescription>
              Mark this transaction as reconciled with bank statement
            </DialogDescription>
          </DialogHeader>
          {currentEntry && (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Voucher:</span>
                  <span className="text-sm font-medium">{currentEntry.voucherNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Date:</span>
                  <span className="text-sm font-medium">{currentEntry.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Amount:</span>
                  <span className="text-sm font-medium">
                    ₹{(currentEntry.withdrawals || currentEntry.deposits).toFixed(2)}
                  </span>
                </div>
              </div>

              <div>
                <Label>Bank Clearance Date</Label>
                <Input
                  type="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  id="bankDate"
                />
              </div>

              <div>
                <Label>Remarks (Optional)</Label>
                <Textarea id="remarks" placeholder="Add any notes..." rows={2} />
              </div>

              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setReconcileDialogOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    const bankDate = (document.getElementById('bankDate') as HTMLInputElement)?.value;
                    const remarks = (document.getElementById('remarks') as HTMLTextAreaElement)?.value;
                    handleReconcile(bankDate, remarks);
                  }}
                >
                  Confirm Reconciliation
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
