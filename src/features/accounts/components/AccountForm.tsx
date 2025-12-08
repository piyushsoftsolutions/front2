import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Switch } from '../../../components/ui/switch';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { DatePicker } from '../../../components/ui/date-picker';
import { toast } from 'sonner@2.0.3';
import { Save, ArrowLeft, Building2, Landmark, TrendingUp, Users, Package } from 'lucide-react';
import { useCreateAccountMutation, useUpdateAccountMutation, useGetAccountGroupsQuery } from '../api/accountsApi';
import type { Account, AccountFormData, AccountGroup } from '../types/accountTypes';

interface AccountFormProps {
  account?: Account;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function AccountForm({ account, onSuccess, onCancel }: AccountFormProps) {
  const isEdit = !!account;
  const { data: groups = [], isLoading: groupsLoading } = useGetAccountGroupsQuery();
  const [createAccount, { isLoading: isCreating }] = useCreateAccountMutation();
  const [updateAccount, { isLoading: isUpdating }] = useUpdateAccountMutation();
  
  const [selectedGroup, setSelectedGroup] = useState<AccountGroup | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AccountFormData>({
    defaultValues: {
      code: '',
      name: '',
      displayName: '',
      group: '',
      openingBalance: 0,
      balanceType: 'Dr',
      description: '',
      isActive: true,
      // Bank fields
      accountNumber: '',
      ifscCode: '',
      branch: '',
      bankName: '',
      accountType: undefined,
      // Loan fields
      loanAmount: 0,
      interestRate: 0,
      emiAmount: 0,
      loanTenure: 0,
      loanStartDate: '',
      // Fixed Asset fields
      purchaseDate: '',
      purchaseValue: 0,
      depreciationMethod: 'SLM',
      depreciationRate: 0,
      usefulLife: 0,
      scrapValue: 0,
      // Customer/Supplier fields
      creditLimit: 0,
      creditDays: 0,
    },
  });

  useEffect(() => {
    if (account) {
      reset({
        code: account.code,
        name: account.name,
        displayName: account.displayName || '',
        group: account.group,
        openingBalance: account.openingBalance,
        balanceType: account.balanceType || 'Dr',
        description: account.description || '',
        isActive: account.isActive,
        // Bank fields
        accountNumber: account.accountNumber || '',
        ifscCode: account.ifscCode || '',
        branch: account.branch || '',
        bankName: account.bankName || '',
        accountType: account.accountType,
        // Loan fields
        loanAmount: account.loanAmount || 0,
        interestRate: account.interestRate || 0,
        emiAmount: account.emiAmount || 0,
        loanTenure: account.loanTenure || 0,
        loanStartDate: account.loanStartDate || '',
        // Fixed Asset fields
        purchaseDate: account.purchaseDate || '',
        purchaseValue: account.purchaseValue || 0,
        depreciationMethod: account.depreciationMethod || 'SLM',
        depreciationRate: account.depreciationRate || 0,
        usefulLife: account.usefulLife || 0,
        scrapValue: account.scrapValue || 0,
        // Customer/Supplier fields
        creditLimit: account.creditLimit || 0,
        creditDays: account.creditDays || 0,
      });
      
      // Find and set selected group
      const grp = groups.find(g => g.name === account.group);
      if (grp) setSelectedGroup(grp);
    }
  }, [account, groups, reset]);

  const onSubmit = async (data: AccountFormData) => {
    try {
      if (isEdit && account) {
        await updateAccount({ id: account.id, ...data }).unwrap();
        toast.success('Account updated successfully');
      } else {
        await createAccount(data).unwrap();
        toast.success('Account created successfully');
        reset();
      }
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save account');
    }
  };

  // Group options with category-based grouping
  const groupOptions = groups.map(g => ({
    value: g.name,
    label: g.name,
    description: g.category,
    type: g.category, // For groupBy
  }));

  const groupValue = watch('group');
  
  // Update selected group when group field changes
  useEffect(() => {
    if (groupValue) {
      const grp = groups.find(g => g.name === groupValue);
      setSelectedGroup(grp || null);
    }
  }, [groupValue, groups]);

  const isActive = watch('isActive');
  
  // Determine which sections to show based on selected group
  const showBankFields = selectedGroup?.name?.toLowerCase().includes('bank') || selectedGroup?.isBankAccount;
  const showLoanFields = selectedGroup?.name?.toLowerCase().includes('loan') || selectedGroup?.isLoan;
  const showFixedAssetFields = selectedGroup?.name?.toLowerCase().includes('fixed asset') || selectedGroup?.isFixedAsset;
  const showCreditFields = selectedGroup?.isCustomerLedger || selectedGroup?.isSupplierLedger || 
                          selectedGroup?.name?.toLowerCase().includes('debtor') || 
                          selectedGroup?.name?.toLowerCase().includes('creditor') ||
                          selectedGroup?.name?.toLowerCase().includes('customer') ||
                          selectedGroup?.name?.toLowerCase().includes('supplier');
  
  // Investment related fields
  const showInvestmentFields = selectedGroup?.name?.toLowerCase().includes('investment') || 
                               selectedGroup?.name?.toLowerCase().includes('mutual fund') ||
                               selectedGroup?.name?.toLowerCase().includes('stock') ||
                               selectedGroup?.name?.toLowerCase().includes('equity') ||
                               selectedGroup?.name?.toLowerCase().includes('bond');
  const showMutualFundFields = selectedGroup?.name?.toLowerCase().includes('mutual fund') ||
                               selectedGroup?.name?.toLowerCase().includes('sip');
  const showInsuranceFields = selectedGroup?.name?.toLowerCase().includes('insurance') ||
                              selectedGroup?.name?.toLowerCase().includes('lic') ||
                              selectedGroup?.name?.toLowerCase().includes('policy');
  const showStockFields = selectedGroup?.name?.toLowerCase().includes('stock') ||
                          selectedGroup?.name?.toLowerCase().includes('equity') ||
                          selectedGroup?.name?.toLowerCase().includes('share');
  const showDepositFields = selectedGroup?.name?.toLowerCase().includes('deposit') ||
                            selectedGroup?.name?.toLowerCase().includes('fd') ||
                            selectedGroup?.name?.toLowerCase().includes('rd');
  const showGovernmentSchemeFields = selectedGroup?.name?.toLowerCase().includes('ppf') ||
                                     selectedGroup?.name?.toLowerCase().includes('nsc') ||
                                     selectedGroup?.name?.toLowerCase().includes('kvp') ||
                                     selectedGroup?.name?.toLowerCase().includes('nps');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onCancel}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1>{isEdit ? 'Edit Account' : 'Create New Account'}</h1>
            <p className="text-sm text-muted-foreground">
              {isEdit ? 'Update account details' : 'Add a new account to the ledger'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isActive ? (
            <Badge variant="default" className="bg-green-600">
              Active
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-gray-500 text-white">
              Inactive
            </Badge>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isCreating || isUpdating}>
            <Save className="mr-2 h-4 w-4" />
            {isCreating || isUpdating ? 'Saving...' : isEdit ? 'Update Account' : 'Create Account'}
          </Button>
        </div>
      </div>

      {/* Basic Information */}
      <Card className="p-6">
        <h3 className="mb-4 flex items-center gap-2">
          <Package className="h-5 w-5 text-primary" />
          Basic Information
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Account Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'Account code is required' })}
                placeholder="e.g., CA-001"
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Account Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'Account name is required' })}
                placeholder="e.g., Cash in Hand"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                {...register('displayName')}
                placeholder="Short name for display"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="group">Account Group *</Label>
              <Controller
                name="group"
                control={control}
                rules={{ required: 'Account group is required' }}
                render={({ field }) => (
                  <Autocomplete
                    options={groupOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select account group"
                    loading={groupsLoading}
                    groupBy="type"
                  />
                )}
              />
              {errors.group && (
                <p className="text-sm text-destructive">{errors.group.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="openingBalance">Opening Balance</Label>
              <Input
                id="openingBalance"
                type="number"
                step="0.01"
                {...register('openingBalance', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="balanceType">Balance Type</Label>
              <Controller
                name="balanceType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Dr', label: 'Debit (Dr)' },
                      { value: 'Cr', label: 'Credit (Cr)' },
                    ]}
                    value={field.value || 'Dr'}
                    onChange={field.onChange}
                    placeholder="Select balance type"
                    searchable={false}
                  />
                )}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Enter account description"
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <Switch
                  id="isActive"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <Label htmlFor="isActive">Active</Label>
          </div>
        </div>
      </Card>

      {/* Bank Account Fields */}
      {showBankFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <Landmark className="h-5 w-5 text-blue-600" />
            Bank Account Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bankName">Bank Name</Label>
              <Input
                id="bankName"
                {...register('bankName')}
                placeholder="e.g., State Bank of India"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountType">Account Type</Label>
              <Controller
                name="accountType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Savings', label: 'Savings Account' },
                      { value: 'Current', label: 'Current Account' },
                      { value: 'OD', label: 'Overdraft (OD)' },
                      { value: 'CC', label: 'Cash Credit (CC)' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select account type"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input
                id="accountNumber"
                {...register('accountNumber')}
                placeholder="Enter account number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ifscCode">IFSC Code</Label>
              <Input
                id="ifscCode"
                {...register('ifscCode')}
                placeholder="e.g., SBIN0001234"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="branch">Branch Name</Label>
              <Input
                id="branch"
                {...register('branch')}
                placeholder="e.g., Ahmedabad Main Branch"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Loan/Liability Fields */}
      {showLoanFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-orange-600" />
            Loan Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="loanAmount">Loan Amount</Label>
              <Input
                id="loanAmount"
                type="number"
                step="0.01"
                {...register('loanAmount', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interestRate">Interest Rate (%)</Label>
              <Input
                id="interestRate"
                type="number"
                step="0.01"
                {...register('interestRate', { valueAsNumber: true })}
                placeholder="e.g., 9.5"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="emiAmount">EMI Amount</Label>
              <Input
                id="emiAmount"
                type="number"
                step="0.01"
                {...register('emiAmount', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="loanTenure">Loan Tenure (Months)</Label>
              <Input
                id="loanTenure"
                type="number"
                {...register('loanTenure', { valueAsNumber: true })}
                placeholder="e.g., 60"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="loanStartDate">Loan Start Date</Label>
              <Controller
                name="loanStartDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    restrictToFinancialYear={false}
                    value={field.value ? new Date(field.value) : undefined}
                    onChange={(date) => field.onChange(date?.toISOString().split('T')[0] || '')}
                    placeholder="Select start date"
                  />
                )}
              />
            </div>
          </div>
        </Card>
      )}

      {/* Fixed Asset Fields */}
      {showFixedAssetFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-green-600" />
            Fixed Asset Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="purchaseDate">Purchase Date</Label>
              <Controller
                name="purchaseDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    restrictToFinancialYear={false}
                    value={field.value ? new Date(field.value) : undefined}
                    onChange={(date) => field.onChange(date?.toISOString().split('T')[0] || '')}
                    placeholder="Select purchase date"
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchaseValue">Purchase Value</Label>
              <Input
                id="purchaseValue"
                type="number"
                step="0.01"
                {...register('purchaseValue', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="depreciationMethod">Depreciation Method</Label>
              <Controller
                name="depreciationMethod"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'SLM', label: 'Straight Line Method (SLM)' },
                      { value: 'WDV', label: 'Written Down Value (WDV)' },
                      { value: 'Units of Production', label: 'Units of Production' },
                    ]}
                    value={field.value || 'SLM'}
                    onChange={field.onChange}
                    placeholder="Select method"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="depreciationRate">Depreciation Rate (%)</Label>
              <Input
                id="depreciationRate"
                type="number"
                step="0.01"
                {...register('depreciationRate', { valueAsNumber: true })}
                placeholder="e.g., 10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="usefulLife">Useful Life (Years)</Label>
              <Input
                id="usefulLife"
                type="number"
                {...register('usefulLife', { valueAsNumber: true })}
                placeholder="e.g., 10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="scrapValue">Scrap/Residual Value</Label>
              <Input
                id="scrapValue"
                type="number"
                step="0.01"
                {...register('scrapValue', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Customer/Supplier Ledger Fields */}
      {showCreditFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-purple-600" />
            Credit Terms
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="creditLimit">Credit Limit</Label>
              <Input
                id="creditLimit"
                type="number"
                step="0.01"
                {...register('creditLimit', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="creditDays">Credit Days</Label>
              <Input
                id="creditDays"
                type="number"
                {...register('creditDays', { valueAsNumber: true })}
                placeholder="e.g., 30"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Investment Fields - General */}
      {showInvestmentFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-indigo-600" />
            Investment Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="investmentType">Investment Type</Label>
              <Controller
                name="investmentType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Mutual Fund', label: 'Mutual Fund' },
                      { value: 'Stock', label: 'Stock/Equity' },
                      { value: 'Bond', label: 'Bond' },
                      { value: 'Debenture', label: 'Debenture' },
                      { value: 'Gold', label: 'Gold' },
                      { value: 'Property', label: 'Property' },
                      { value: 'Other', label: 'Other' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select investment type"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="investmentDate">Investment Date</Label>
              <Controller
                name="investmentDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    restrictToFinancialYear={false}
                    value={field.value ? new Date(field.value) : undefined}
                    onChange={(date) => field.onChange(date?.toISOString().split('T')[0] || '')}
                    placeholder="Select investment date"
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="investmentAmount">Investment Amount</Label>
              <Input
                id="investmentAmount"
                type="number"
                step="0.01"
                {...register('investmentAmount', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentValue">Current Value</Label>
              <Input
                id="currentValue"
                type="number"
                step="0.01"
                {...register('currentValue', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maturityDate">Maturity Date</Label>
              <Controller
                name="maturityDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    restrictToFinancialYear={false}
                    value={field.value ? new Date(field.value) : undefined}
                    onChange={(date) => field.onChange(date?.toISOString().split('T')[0] || '')}
                    placeholder="Select maturity date"
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maturityAmount">Maturity Amount</Label>
              <Input
                id="maturityAmount"
                type="number"
                step="0.01"
                {...register('maturityAmount', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="returnRate">Expected Return Rate (%)</Label>
              <Input
                id="returnRate"
                type="number"
                step="0.01"
                {...register('returnRate', { valueAsNumber: true })}
                placeholder="e.g., 12.5"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Mutual Fund / SIP Specific Fields */}
      {showMutualFundFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            Mutual Fund / SIP Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fundName">Fund Name</Label>
              <Input
                id="fundName"
                {...register('fundName')}
                placeholder="e.g., HDFC Equity Fund"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fundType">Fund Type</Label>
              <Controller
                name="fundType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Equity', label: 'Equity' },
                      { value: 'Debt', label: 'Debt' },
                      { value: 'Hybrid', label: 'Hybrid' },
                      { value: 'Index', label: 'Index' },
                      { value: 'ELSS', label: 'ELSS (Tax Saver)' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select fund type"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="folioNumber">Folio Number</Label>
              <Input
                id="folioNumber"
                {...register('folioNumber')}
                placeholder="Enter folio number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="units">Number of Units</Label>
              <Input
                id="units"
                type="number"
                step="0.001"
                {...register('units', { valueAsNumber: true })}
                placeholder="0.000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nav">NAV (Net Asset Value)</Label>
              <Input
                id="nav"
                type="number"
                step="0.01"
                {...register('nav', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sipAmount">SIP Amount (Monthly)</Label>
              <Input
                id="sipAmount"
                type="number"
                step="0.01"
                {...register('sipAmount', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sipDate">SIP Date (Day of Month)</Label>
              <Input
                id="sipDate"
                type="number"
                min="1"
                max="31"
                {...register('sipDate', { valueAsNumber: true })}
                placeholder="e.g., 5"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sipFrequency">SIP Frequency</Label>
              <Controller
                name="sipFrequency"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Monthly', label: 'Monthly' },
                      { value: 'Quarterly', label: 'Quarterly' },
                      { value: 'Weekly', label: 'Weekly' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select frequency"
                    searchable={false}
                  />
                )}
              />
            </div>
          </div>
        </Card>
      )}

      {/* LIC / Insurance Specific Fields */}
      {showInsuranceFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-cyan-600" />
            LIC / Insurance Policy Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="policyNumber">Policy Number</Label>
              <Input
                id="policyNumber"
                {...register('policyNumber')}
                placeholder="Enter policy number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="policyType">Policy Type</Label>
              <Controller
                name="policyType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Endowment', label: 'Endowment' },
                      { value: 'Term', label: 'Term Insurance' },
                      { value: 'ULIP', label: 'ULIP' },
                      { value: 'Money Back', label: 'Money Back' },
                      { value: 'Pension', label: 'Pension Plan' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select policy type"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="policyName">Policy Name</Label>
              <Input
                id="policyName"
                {...register('policyName')}
                placeholder="e.g., Jeevan Anand"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="premiumAmount">Premium Amount</Label>
              <Input
                id="premiumAmount"
                type="number"
                step="0.01"
                {...register('premiumAmount', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="premiumFrequency">Premium Frequency</Label>
              <Controller
                name="premiumFrequency"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Monthly', label: 'Monthly' },
                      { value: 'Quarterly', label: 'Quarterly' },
                      { value: 'Half-Yearly', label: 'Half-Yearly' },
                      { value: 'Yearly', label: 'Yearly' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select frequency"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sumAssured">Sum Assured</Label>
              <Input
                id="sumAssured"
                type="number"
                step="0.01"
                {...register('sumAssured', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="nominee">Nominee Name</Label>
              <Input
                id="nominee"
                {...register('nominee')}
                placeholder="Enter nominee name"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Stock / Equity Specific Fields */}
      {showStockFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-rose-600" />
            Stock / Equity Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stockSymbol">Stock Symbol</Label>
              <Input
                id="stockSymbol"
                {...register('stockSymbol')}
                placeholder="e.g., RELIANCE, TCS"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity / Shares</Label>
              <Input
                id="quantity"
                type="number"
                {...register('quantity', { valueAsNumber: true })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchasePrice">Purchase Price (per share)</Label>
              <Input
                id="purchasePrice"
                type="number"
                step="0.01"
                {...register('purchasePrice', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentPrice">Current Price (per share)</Label>
              <Input
                id="currentPrice"
                type="number"
                step="0.01"
                {...register('currentPrice', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Fixed Deposit / Recurring Deposit Fields */}
      {showDepositFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <Landmark className="h-5 w-5 text-amber-600" />
            Deposit Details (FD / RD)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="depositNumber">Deposit Number</Label>
              <Input
                id="depositNumber"
                {...register('depositNumber')}
                placeholder="Enter deposit number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="depositType">Deposit Type</Label>
              <Controller
                name="depositType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'Fixed Deposit', label: 'Fixed Deposit (FD)' },
                      { value: 'Recurring Deposit', label: 'Recurring Deposit (RD)' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select deposit type"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interestRatePercent">Interest Rate (%)</Label>
              <Input
                id="interestRatePercent"
                type="number"
                step="0.01"
                {...register('interestRatePercent', { valueAsNumber: true })}
                placeholder="e.g., 7.5"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tenure">Tenure (Months)</Label>
              <Input
                id="tenure"
                type="number"
                {...register('tenure', { valueAsNumber: true })}
                placeholder="e.g., 12"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Government Schemes (PPF, NSC, NPS, etc.) */}
      {showGovernmentSchemeFields && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-teal-600" />
            Government Scheme Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="schemeType">Scheme Type</Label>
              <Controller
                name="schemeType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={[
                      { value: 'PPF', label: 'Public Provident Fund (PPF)' },
                      { value: 'NSC', label: 'National Savings Certificate (NSC)' },
                      { value: 'KVP', label: 'Kisan Vikas Patra (KVP)' },
                      { value: 'Sukanya Samriddhi', label: 'Sukanya Samriddhi Yojana' },
                      { value: 'NPS', label: 'National Pension System (NPS)' },
                      { value: 'Other', label: 'Other Government Scheme' },
                    ]}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder="Select scheme type"
                    searchable={false}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountRefNumber">Account / Reference Number</Label>
              <Input
                id="accountRefNumber"
                {...register('accountRefNumber')}
                placeholder="Enter account/reference number"
              />
            </div>
          </div>
        </Card>
      )}
    </form>
  );
}