import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { DatePicker } from '../../../components/ui/date-picker';
import { HelpTooltip, FieldLabel, InlineHelp } from '../../../components/HelpTooltip';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { useCreateExpenseMutation, useUpdateExpenseMutation } from '../api/expensesApi';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { useNumberingSeries } from '../../../hooks/useNumberingSeries';
import { parseLocalDate, formatLocalDate } from '../../../utils/dateHelpers';

interface ExpenseFormData {
  expenseNumber?: string;
  expenseDate: string;
  category: string;
  amount: number;
  taxAmount: number;
  totalAmount: number;
  paymentMethod: string;
  accountName: string;
  vendor: string;
  description: string;
  reference: string;
  billNumber: string;
}

interface ExpenseFormProps {
  expense?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const categoryOptions: AutocompleteOption[] = [
  { value: "office-supplies", label: "Office Supplies" },
  { value: "utilities", label: "Utilities" },
  { value: "rent", label: "Rent" },
  { value: "salaries", label: "Salaries & Wages" },
  { value: "travel", label: "Travel & Conveyance" },
  { value: "marketing", label: "Marketing & Advertising" },
  { value: "maintenance", label: "Maintenance & Repairs" },
  { value: "professional-fees", label: "Professional Fees" },
  { value: "insurance", label: "Insurance" },
  { value: "taxes", label: "Taxes & Licenses" },
  { value: "other", label: "Other Expenses" },
];

const paymentMethodOptions: AutocompleteOption[] = [
  { value: "cash", label: "Cash" },
  { value: "bank-transfer", label: "Bank Transfer" },
  { value: "cheque", label: "Cheque" },
  { value: "credit-card", label: "Credit Card" },
  { value: "debit-card", label: "Debit Card" },
  { value: "upi", label: "UPI" },
];

export function ExpenseForm({ expense, onSuccess, onCancel }: ExpenseFormProps) {
  const isEditMode = !!expense;
  const [createExpense, { isLoading: isCreating }] = useCreateExpenseMutation();
  const [updateExpense, { isLoading: isUpdating }] = useUpdateExpenseMutation();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ExpenseFormData>({
    defaultValues: {
      expenseDate: new Date().toISOString().split("T")[0],
      category: "",
      amount: 0,
      taxAmount: 0,
      totalAmount: 0,
      paymentMethod: "cash",
      accountName: "",
      vendor: "",
      description: "",
      reference: "",
      billNumber: "",
    },
  });

  // Populate form if editing
  useEffect(() => {
    if (expense) {
      Object.keys(expense).forEach((key) => {
        setValue(key as any, expense[key]);
      });
    }
  }, [expense, setValue]);

  const watchCategory = watch("category");
  const watchPaymentMethod = watch("paymentMethod");
  const watchAmount = watch("amount");
  const watchTaxAmount = watch("taxAmount");

  // Auto-calculate total amount
  useEffect(() => {
    const total = (watchAmount || 0) + (watchTaxAmount || 0);
    setValue("totalAmount", total);
  }, [watchAmount, watchTaxAmount, setValue]);

  const onSubmit = async (data: ExpenseFormData) => {
    try {
      if (isEditMode) {
        await updateExpense({ id: expense.id, ...data }).unwrap();
        toast.success("Expense updated successfully");
      } else {
        await createExpense(data).unwrap();
        toast.success("Expense created successfully");
      }
      onSuccess?.();
    } catch (error) {
      toast.error(isEditMode ? "Failed to update expense" : "Failed to create expense");
      console.error("Expense form error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Expense Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <FieldLabel 
                label="Expense Date"
                required
                htmlFor="expenseDate"
                helpText="Date when the expense was incurred. This date will be used for accounting and tax purposes."
              />
              <Controller
                name="expenseDate"
                control={control}
                rules={{ required: "Expense date is required" }}
                render={({ field }) => (
                  <DatePicker 
                    date={field.value ? new Date(field.value) : undefined} 
                    onDateChange={(date) => field.onChange(date?.toISOString().split('T')[0])} 
                  />
                )}
              />
              {errors.expenseDate && (
                <span className="text-sm text-destructive">
                  {errors.expenseDate.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <FieldLabel 
                label="Category"
                required
                htmlFor="category"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">Expense Classification</p>
                    <p>Select the appropriate category for this expense. This helps in:</p>
                    <p className="text-xs opacity-80">• Accurate financial reporting</p>
                    <p className="text-xs opacity-80">• Tax deductions tracking</p>
                    <p className="text-xs opacity-80">• Budget allocation</p>
                  </div>
                }
              />
              <Autocomplete
                value={watchCategory}
                onChange={(value) => setValue("category", value || "")}
                options={categoryOptions}
                placeholder="Select category"
              />
              <InlineHelp>
                💡 Choose the most specific category available
              </InlineHelp>
              {errors.category && (
                <span className="text-sm text-destructive">{errors.category.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <FieldLabel 
                label="Vendor/Payee"
                htmlFor="vendor"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">Who Received Payment</p>
                    <p>Name of the supplier, service provider, or person who received this payment.</p>
                    <p className="text-xs opacity-80 mt-1">Example: Office Depot, Reliance, Amazon India</p>
                  </div>
                }
              />
              <Input
                id="vendor"
                {...register("vendor")}
                placeholder="Enter vendor name"
              />
              <InlineHelp>
                Helps track spending by vendor and manage relationships
              </InlineHelp>
            </div>

            <div className="space-y-2">
              <FieldLabel 
                label="Bill Number"
                htmlFor="billNumber"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">Invoice/Receipt Number</p>
                    <p>Bill or invoice number from the vendor for reference and reconciliation.</p>
                    <p className="text-xs opacity-80 mt-1">💡 Important for tax audits and warranty claims</p>
                  </div>
                }
              />
              <Input
                id="billNumber"
                {...register("billNumber")}
                placeholder="Enter bill number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <FieldLabel 
              label="Description"
              htmlFor="description"
              helpText="Provide additional details about this expense - what was purchased, purpose, or any special notes."
            />
            <Textarea
              id="description"
              {...register("description")}
              placeholder="Describe the expense"
              rows={2}
            />
            <InlineHelp>
              💡 Good descriptions help with future reference and expense analysis
            </InlineHelp>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Amount Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <FieldLabel 
                label="Base Amount"
                required
                htmlFor="amount"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">Pre-Tax Amount</p>
                    <p>Enter the base amount before adding any taxes (GST, VAT, etc.)</p>
                    <p className="text-xs opacity-80 mt-1">Example: If bill is ₹1,180 including 18% GST, enter ₹1,000</p>
                  </div>
                }
              />
              <Input
                id="amount"
                type="number"
                step="0.01"
                {...register("amount", {
                  required: "Amount is required",
                  valueAsNumber: true,
                  min: { value: 0.01, message: "Amount must be greater than 0" },
                })}
                placeholder="0.00"
              />
              {errors.amount && (
                <span className="text-sm text-destructive">{errors.amount.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <FieldLabel 
                label="Tax Amount"
                htmlFor="taxAmount"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">GST/Tax Component</p>
                    <p>Enter the tax amount (GST, VAT, etc.) separately from base amount.</p>
                    <p className="text-xs opacity-80 mt-1">💡 Leave blank if amount already includes tax</p>
                  </div>
                }
              />
              <Input
                id="taxAmount"
                type="number"
                step="0.01"
                {...register("taxAmount", { valueAsNumber: true })}
                placeholder="0.00"
              />
              <InlineHelp>
                Auto-calculates total = base + tax
              </InlineHelp>
            </div>

            <div className="space-y-2">
              <FieldLabel 
                label="Total Amount"
                htmlFor="totalAmount"
                helpText="Auto-calculated total (Base Amount + Tax Amount). This is the final amount paid."
              />
              <Input
                id="totalAmount"
                type="number"
                step="0.01"
                {...register("totalAmount", { valueAsNumber: true })}
                placeholder="0.00"
                disabled
                className="bg-muted"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <FieldLabel 
                label="Payment Method"
                required
                htmlFor="paymentMethod"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">How Was This Paid</p>
                    <p>Select the method used to make this payment.</p>
                    <p className="text-xs opacity-80 mt-1">• Cash - For petty cash expenses</p>
                    <p className="text-xs opacity-80">• Bank Transfer - For larger payments</p>
                    <p className="text-xs opacity-80">• UPI - For online payments</p>
                  </div>
                }
              />
              <Autocomplete
                value={watchPaymentMethod}
                onChange={(value) => setValue("paymentMethod", value || "cash")}
                options={paymentMethodOptions}
                placeholder="Select payment method"
              />
              <InlineHelp>
                Helps reconcile bank and cash accounts
              </InlineHelp>
            </div>

            <div className="space-y-2">
              <FieldLabel 
                label="Account Name"
                htmlFor="accountName"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">Source Account</p>
                    <p>Which bank account or cash account was used for this payment.</p>
                    <p className="text-xs opacity-80 mt-1">Example: HDFC Current Account, Petty Cash</p>
                  </div>
                }
              />
              <Input
                id="accountName"
                {...register("accountName")}
                placeholder="Bank account or cash account"
              />
            </div>

            <div className="space-y-2">
              <FieldLabel 
                label="Reference Number"
                htmlFor="reference"
                helpText={
                  <div className="space-y-1">
                    <p className="font-medium">Transaction Reference</p>
                    <p>Bank transaction ID, UPI reference, cheque number, or receipt number.</p>
                    <p className="text-xs opacity-80 mt-1">💡 Important for bank reconciliation</p>
                  </div>
                }
              />
              <Input
                id="reference"
                {...register("reference")}
                placeholder="Transaction reference"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="w-4 h-4" />
        </Button>
        <Button type="submit" disabled={isCreating || isUpdating}>
          {isCreating || isUpdating
            ? "Saving..."
            : isEditMode
            ? "Update Expense"
            : "Create Expense"}
          <Save className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </form>
  );
}