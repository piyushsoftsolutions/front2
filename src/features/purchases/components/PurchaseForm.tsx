import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { DatePicker } from '../../../components/ui/date-picker';
import { Textarea } from '../../../components/ui/textarea';
import { Switch } from '../../../components/ui/switch';
import { toast } from 'sonner@2.0.3';
import { Save, X, Plus, ShoppingCart, Package, Truck, Calendar, IndianRupee, FileText } from 'lucide-react';
import { useCreatePurchaseMutation, useUpdatePurchaseMutation } from '../api/purchasesApi';
import { useGetSuppliersQuery } from '../../suppliers/api/suppliersApi';
import { useGetProductsQuery } from '../../products/api/productsApi';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { PurchaseItemsTable } from './PurchaseItemsTable';
import { parseLocalDate, formatLocalDate } from '../../../utils/dateHelpers';

interface PurchaseFormData {
  purchaseDate: string;
  supplier: string;
  invoiceNumber: string;
  invoiceDate: string;
  items: string;
  quantity: number;
  rate: number;
  amount: number;
  taxAmount: number;
  totalAmount: number;
  paymentTerms: string;
  paymentStatus: string;
  dueDate: string;
  notes: string;
}

interface PurchaseFormProps {
  purchase?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const paymentTermsOptions: AutocompleteOption[] = [
  { value: "immediate", label: "Immediate" },
  { value: "net-7", label: "Net 7 Days" },
  { value: "net-15", label: "Net 15 Days" },
  { value: "net-30", label: "Net 30 Days" },
  { value: "net-45", label: "Net 45 Days" },
  { value: "net-60", label: "Net 60 Days" },
  { value: "net-90", label: "Net 90 Days" },
];

const paymentStatusOptions: AutocompleteOption[] = [
  { value: "pending", label: "Pending" },
  { value: "partial", label: "Partially Paid" },
  { value: "paid", label: "Paid" },
];

export function PurchaseForm({ purchase, onSuccess, onCancel }: PurchaseFormProps) {
  const isEditMode = !!purchase;
  const [createPurchase, { isLoading: isCreating }] = useCreatePurchaseMutation();
  const [updatePurchase, { isLoading: isUpdating }] = useUpdatePurchaseMutation();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PurchaseFormData>({
    defaultValues: {
      purchaseDate: new Date().toISOString().split("T")[0],
      supplier: "",
      invoiceNumber: "",
      invoiceDate: new Date().toISOString().split("T")[0],
      items: "",
      quantity: 0,
      rate: 0,
      amount: 0,
      taxAmount: 0,
      totalAmount: 0,
      paymentTerms: "net-30",
      paymentStatus: "pending",
      dueDate: "",
      notes: "",
    },
  });

  // Populate form if editing
  useEffect(() => {
    if (purchase) {
      Object.keys(purchase).forEach((key) => {
        setValue(key as any, purchase[key]);
      });
    }
  }, [purchase, setValue]);

  const watchPaymentTerms = watch("paymentTerms");
  const watchPaymentStatus = watch("paymentStatus");
  const watchQuantity = watch("quantity");
  const watchRate = watch("rate");
  const watchAmount = watch("amount");
  const watchTaxAmount = watch("taxAmount");

  // Auto-calculate amount
  useEffect(() => {
    const amount = (watchQuantity || 0) * (watchRate || 0);
    setValue("amount", amount);
  }, [watchQuantity, watchRate, setValue]);

  // Auto-calculate total amount
  useEffect(() => {
    const total = (watchAmount || 0) + (watchTaxAmount || 0);
    setValue("totalAmount", total);
  }, [watchAmount, watchTaxAmount, setValue]);

  const onSubmit = async (data: PurchaseFormData) => {
    try {
      if (isEditMode) {
        await updatePurchase({ id: purchase.id, ...data }).unwrap();
        toast.success("Purchase updated successfully");
      } else {
        await createPurchase(data).unwrap();
        toast.success("Purchase created successfully");
      }
      onSuccess?.();
    } catch (error) {
      toast.error(isEditMode ? "Failed to update purchase" : "Failed to create purchase");
      console.error("Purchase form error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Purchase Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="purchaseDate">Purchase Date *</Label>
              <Controller
                name="purchaseDate"
                control={control}
                rules={{ required: "Purchase date is required" }}
                render={({ field }) => (
                  <DatePicker 
                    date={parseLocalDate(field.value)} 
                    onDateChange={(date) => field.onChange(formatLocalDate(date))} 
                  />
                )}
              />
              {errors.purchaseDate && (
                <span className="text-sm text-destructive">
                  {errors.purchaseDate.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="supplier">Supplier *</Label>
              <Input
                id="supplier"
                {...register("supplier", { required: "Supplier is required" })}
                placeholder="Enter supplier name"
              />
              {errors.supplier && (
                <span className="text-sm text-destructive">{errors.supplier.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceNumber">Invoice Number *</Label>
              <Input
                id="invoiceNumber"
                {...register("invoiceNumber", { required: "Invoice number is required" })}
                placeholder="Enter invoice number"
              />
              {errors.invoiceNumber && (
                <span className="text-sm text-destructive">
                  {errors.invoiceNumber.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceDate">Invoice Date *</Label>
              <Controller
                name="invoiceDate"
                control={control}
                rules={{ required: "Invoice date is required" }}
                render={({ field }) => (
                  <DatePicker 
                    date={parseLocalDate(field.value)} 
                    onDateChange={(date) => field.onChange(formatLocalDate(date))} 
                  />
                )}
              />
              {errors.invoiceDate && (
                <span className="text-sm text-destructive">
                  {errors.invoiceDate.message}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="items">Items/Description *</Label>
            <Textarea
              id="items"
              {...register("items", { required: "Items description is required" })}
              placeholder="Describe the purchased items"
              rows={2}
            />
            {errors.items && (
              <span className="text-sm text-destructive">{errors.items.message}</span>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Amount Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity *</Label>
              <Input
                id="quantity"
                type="number"
                step="0.01"
                {...register("quantity", {
                  required: "Quantity is required",
                  valueAsNumber: true,
                  min: { value: 0.01, message: "Quantity must be greater than 0" },
                })}
                placeholder="0.00"
              />
              {errors.quantity && (
                <span className="text-sm text-destructive">{errors.quantity.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Rate *</Label>
              <Input
                id="rate"
                type="number"
                step="0.01"
                {...register("rate", {
                  required: "Rate is required",
                  valueAsNumber: true,
                  min: { value: 0.01, message: "Rate must be greater than 0" },
                })}
                placeholder="0.00"
              />
              {errors.rate && (
                <span className="text-sm text-destructive">{errors.rate.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                {...register("amount", { valueAsNumber: true })}
                placeholder="0.00"
                disabled
                className="bg-muted"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxAmount">Tax Amount</Label>
              <Input
                id="taxAmount"
                type="number"
                step="0.01"
                {...register("taxAmount", { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalAmount">Total Amount</Label>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="paymentTerms">Payment Terms *</Label>
              <Autocomplete
                value={watchPaymentTerms}
                onChange={(value) => setValue("paymentTerms", value || "net-30")}
                options={paymentTermsOptions}
                placeholder="Select payment terms"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentStatus">Payment Status *</Label>
              <Autocomplete
                value={watchPaymentStatus}
                onChange={(value) => setValue("paymentStatus", value || "pending")}
                options={paymentStatusOptions}
                placeholder="Select payment status"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Controller
                name="dueDate"
                control={control}
                render={({ field }) => (
                  <DatePicker 
                    date={parseLocalDate(field.value)} 
                    onDateChange={(date) => field.onChange(formatLocalDate(date))} 
                  />
                )}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              {...register("notes")}
              placeholder="Additional notes or comments"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isCreating || isUpdating}>
          {isCreating || isUpdating
            ? "Saving..."
            : isEditMode
            ? "Update Purchase"
            : "Create Purchase"}
        </Button>
      </div>
    </form>
  );
}