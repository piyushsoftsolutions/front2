import { useForm } from "react-hook-form@7.55.0";
import { useEffect, useState } from "react";
import { Upload, X, Eye, FileText, Calendar } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Autocomplete, AutocompleteOption } from "../../../components/ui/autocomplete";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { DatePicker } from "../../../components/ui/date-picker";
import {
  useCreatePettyCashTransactionMutation,
  useUpdatePettyCashTransactionMutation,
  useGetPettyCashStatsQuery,
} from "../api/pettyCashApi";
import { toast } from "sonner@2.0.3";
import type { PettyCashFormData, PettyCashExpenseImage } from "../types/pettyCashTypes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";

interface PettyCashFormProps {
  transaction?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const transactionTypeOptions: AutocompleteOption[] = [
  { value: "CASH_RECEIVED", label: "Cash Received" },
  { value: "EXPENSE", label: "Expense" },
];

const expenseCategoryOptions: AutocompleteOption[] = [
  { value: "Office Supplies", label: "Office Supplies" },
  { value: "Travel", label: "Travel & Conveyance" },
  { value: "Refreshments", label: "Refreshments & Tea" },
  { value: "Postage", label: "Postage & Courier" },
  { value: "Printing", label: "Printing & Stationery" },
  { value: "Repairs", label: "Minor Repairs" },
  { value: "Utilities", label: "Utilities" },
  { value: "Miscellaneous", label: "Miscellaneous" },
];

export function PettyCashForm({ transaction, onSuccess, onCancel }: PettyCashFormProps) {
  const isEditMode = !!transaction;
  const [createTransaction, { isLoading: isCreating }] = useCreatePettyCashTransactionMutation();
  const [updateTransaction, { isLoading: isUpdating }] = useUpdatePettyCashTransactionMutation();
  const { data: stats } = useGetPettyCashStatsQuery();
  const [images, setImages] = useState<PettyCashExpenseImage[]>([]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PettyCashFormData>({
    defaultValues: {
      voucherNo: "",
      date: new Date().toISOString().split("T")[0],
      transactionType: "EXPENSE",
      receivedFrom: "",
      receivedAmount: 0,
      expenseCategory: "",
      expenseDescription: "",
      expenseAmount: 0,
      payeeName: "",
      billNo: "",
      narration: "",
    },
  });

  // Populate form if editing
  useEffect(() => {
    if (transaction) {
      Object.keys(transaction).forEach((key) => {
        setValue(key as any, transaction[key]);
      });
      if (transaction.images && Array.isArray(transaction.images)) {
        setImages(transaction.images);
      }
    }
  }, [transaction, setValue]);

  const watchTransactionType = watch("transactionType");
  const watchDate = watch("date");
  const watchExpenseCategory = watch("expenseCategory");
  const watchReceivedAmount = watch("receivedAmount");
  const watchExpenseAmount = watch("expenseAmount");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large. Max size is 5MB`);
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image file`);
        return;
      }

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImage: PettyCashExpenseImage = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          name: file.name,
          url: event.target?.result as string,
          size: file.size,
          uploadedAt: new Date().toISOString(),
        };
        setImages((prev) => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const onSubmit = async (data: PettyCashFormData) => {
    try {
      // Validation
      if (data.transactionType === "CASH_RECEIVED") {
        if (!data.receivedFrom || !data.receivedAmount || data.receivedAmount <= 0) {
          toast.error("Please provide valid received from and amount");
          return;
        }
      } else {
        if (!data.expenseCategory || !data.expenseAmount || data.expenseAmount <= 0) {
          toast.error("Please provide valid expense category and amount");
          return;
        }
        // Check if expense exceeds current balance
        if (!isEditMode && stats && data.expenseAmount > stats.currentBalance) {
          toast.error("Insufficient balance in petty cash");
          return;
        }
      }

      const submitData = {
        ...data,
        images: data.transactionType === "EXPENSE" ? images : [],
      };

      if (isEditMode) {
        await updateTransaction({ id: transaction.id, ...submitData }).unwrap();
        toast.success("Petty cash transaction updated successfully");
      } else {
        await createTransaction(submitData).unwrap();
        toast.success("Petty cash transaction created successfully");
      }
      onSuccess?.();
    } catch (error) {
      toast.error(
        isEditMode
          ? "Failed to update petty cash transaction"
          : "Failed to create petty cash transaction"
      );
      console.error("Petty cash form error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Current Balance Display */}
      {stats && (
        <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Petty Cash Balance</p>
                <p className="text-3xl mt-1" style={{ color: "var(--color-accent)" }}>
                  ₹{stats.currentBalance.toFixed(2)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Total Transactions</p>
                <p className="text-2xl mt-1">{stats.transactionCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Transaction Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="voucherNo">Voucher No *</Label>
              <Input
                id="voucherNo"
                {...register("voucherNo", { required: "Voucher number is required" })}
                placeholder="PCB-001"
              />
              {errors.voucherNo && (
                <span className="text-sm text-destructive">{errors.voucherNo.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <DatePicker
                date={watchDate ? new Date(watchDate) : undefined}
                onSelect={(date) => setValue("date", date?.toISOString().split("T")[0] || "")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="transactionType">Transaction Type *</Label>
              <Autocomplete
                value={watchTransactionType}
                onChange={(value) => setValue("transactionType", value as any)}
                options={transactionTypeOptions}
                placeholder="Select type"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cash Received Section */}
      {watchTransactionType === "CASH_RECEIVED" && (
        <Card>
          <CardHeader>
            <CardTitle>Cash Receipt Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="receivedFrom">Received From *</Label>
                <Input
                  id="receivedFrom"
                  {...register("receivedFrom")}
                  placeholder="e.g., Main Cash Account"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="receivedAmount">Amount *</Label>
                <Input
                  id="receivedAmount"
                  type="number"
                  step="0.01"
                  {...register("receivedAmount", { valueAsNumber: true })}
                  placeholder="0.00"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Expense Section */}
      {watchTransactionType === "EXPENSE" && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Expense Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expenseCategory">Expense Category *</Label>
                  <Autocomplete
                    value={watchExpenseCategory}
                    onChange={(value) => setValue("expenseCategory", value || "")}
                    options={expenseCategoryOptions}
                    placeholder="Select category"
                    showSearch
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expenseAmount">Amount *</Label>
                  <Input
                    id="expenseAmount"
                    type="number"
                    step="0.01"
                    {...register("expenseAmount", { valueAsNumber: true })}
                    placeholder="0.00"
                  />
                  {watchExpenseAmount > 0 && stats && watchExpenseAmount > stats.currentBalance && (
                    <span className="text-sm text-destructive">
                      ⚠️ Amount exceeds current balance (₹{stats.currentBalance.toFixed(2)})
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payeeName">Paid To</Label>
                  <Input
                    id="payeeName"
                    {...register("payeeName")}
                    placeholder="Vendor/Supplier name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="billNo">Bill/Invoice No</Label>
                  <Input id="billNo" {...register("billNo")} placeholder="Optional" />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="expenseDescription">Description *</Label>
                  <Textarea
                    id="expenseDescription"
                    {...register("expenseDescription")}
                    placeholder="Describe the expense"
                    rows={2}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Image Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>Attach Receipt/Bill Images</CardTitle>
              <p className="text-sm text-muted-foreground">
                Upload images of receipts or bills (Max 5MB per image)
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("image-upload")?.click()}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Images
                </Button>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <span className="text-sm text-muted-foreground">
                  {images.length} image(s) attached
                </span>
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {images.map((image) => (
                    <div
                      key={image.id}
                      className="relative border rounded-lg p-2 hover:border-primary transition-colors"
                    >
                      <div
                        className="aspect-square bg-gray-100 rounded overflow-hidden cursor-pointer"
                        onClick={() => setPreviewImage(image.url)}
                      >
                        <img
                          src={image.url}
                          alt={image.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="mt-2 space-y-1">
                        <p className="text-xs truncate" title={image.name}>
                          {image.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(image.size)}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                        onClick={() => removeImage(image.id)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        className="absolute -bottom-2 -right-2 h-6 w-6 p-0 rounded-full"
                        onClick={() => setPreviewImage(image.url)}
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Narration */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="narration">Narration</Label>
            <Textarea
              id="narration"
              {...register("narration")}
              placeholder="Additional notes or remarks"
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
            ? "Update Transaction"
            : "Save Transaction"}
        </Button>
      </div>

      {/* Image Preview Dialog */}
      <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Image Preview</DialogTitle>
          </DialogHeader>
          {previewImage && (
            <div className="w-full">
              <img src={previewImage} alt="Preview" className="w-full h-auto rounded-lg" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </form>
  );
}
