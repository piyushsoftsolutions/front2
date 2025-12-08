import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { DatePicker } from "../../../components/ui/date-picker";
import { Autocomplete, AutocompleteOption } from "../../../components/ui/autocomplete";
import { Save, X } from "lucide-react";
import { useGetSuppliersQuery } from "../../suppliers/api/suppliersApi";
import { useGetProductsQuery } from "../../products/api/productsApi";
import { useGetMaterialReceiptsQuery } from "../../material-receipt/api/materialReceiptApi";
import { SupplierFormComprehensive } from "../../suppliers/components/SupplierFormComprehensive";
import { ProductForm } from "../../products/components/ProductForm";
import { toast } from "sonner@2.0.3";
import type { QCInspection } from "../types/qcInspectionTypes";

interface QCInspectionFormData {
  inspectionNumber: string;
  inspectionDate: Date;
  mrnNumber: string;
  supplierId: string;
  supplierName: string;
  productId: string;
  productName: string;
  batchNumber: string;
  quantityInspected: number;
  quantityApproved: number;
  quantityRejected: number;
  inspectedBy: string;
  status: string;
  remarks?: string;
}

interface QCInspectionFormProps {
  qcInspection?: QCInspection | null;
  onSave: (data: QCInspectionFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "In Progress", value: "in_progress" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
  { label: "Hold", value: "hold" },
];

export function QCInspectionForm({
  qcInspection,
  onSave,
  onCancel,
}: QCInspectionFormProps) {
  const isEdit = Boolean(qcInspection);
  const { data: suppliers = [], isLoading: suppliersLoading, refetch: refetchSuppliers } = useGetSuppliersQuery();
  const { data: products = [], isLoading: productsLoading, refetch: refetchProducts } = useGetProductsQuery();
  const { data: materialReceipts = [], isLoading: materialReceiptsLoading } = useGetMaterialReceiptsQuery();

  // Convert to autocomplete options
  const supplierOptions: AutocompleteOption[] = suppliers.map((supplier: any) => ({
    value: supplier.id,
    label: supplier.name,
    description: supplier.code,
  }));

  const productOptions: AutocompleteOption[] = products.map((product: any) => ({
    value: product.id,
    label: product.name,
    description: product.code,
  }));

  const mrnOptions: AutocompleteOption[] = materialReceipts.map((mrn: any) => ({
    value: mrn.mrnNumber,
    label: mrn.mrnNumber,
    description: mrn.supplierName,
  }));

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<QCInspectionFormData>({
    defaultValues: {
      inspectionNumber: "",
      inspectionDate: new Date(),
      mrnNumber: "",
      supplierId: "",
      supplierName: "",
      productId: "",
      productName: "",
      batchNumber: "",
      quantityInspected: 0,
      quantityApproved: 0,
      quantityRejected: 0,
      inspectedBy: "",
      status: "pending",
      remarks: "",
    },
  });

  useEffect(() => {
    if (qcInspection) {
      setValue("inspectionNumber", qcInspection.inspectionNumber);
      setValue("inspectionDate", new Date(qcInspection.inspectionDate));
      setValue("mrnNumber", qcInspection.mrnNumber || "");
      setValue("supplierId", qcInspection.supplierId || "");
      setValue("supplierName", qcInspection.supplierName || "");
      setValue("productId", qcInspection.productId || "");
      setValue("productName", qcInspection.productName || "");
      setValue("batchNumber", qcInspection.batchNumber || "");
      setValue("quantityInspected", qcInspection.quantityInspected || 0);
      setValue("quantityApproved", qcInspection.quantityApproved || 0);
      setValue("quantityRejected", qcInspection.quantityRejected || 0);
      setValue("inspectedBy", qcInspection.inspectedBy || "");
      setValue("status", qcInspection.status);
      setValue("remarks", qcInspection.remarks || "");
    }
  }, [qcInspection, setValue]);

  // Auto-calculate rejected quantity
  const quantityInspected = watch("quantityInspected");
  const quantityApproved = watch("quantityApproved");

  useEffect(() => {
    if (quantityInspected && quantityApproved) {
      const rejected = Number(quantityInspected) - Number(quantityApproved);
      setValue("quantityRejected", rejected >= 0 ? rejected : 0);
    }
  }, [quantityInspected, quantityApproved, setValue]);

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Inspection Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inspectionNumber">
                Inspection Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="inspectionNumber"
                {...register("inspectionNumber", {
                  required: "Inspection number is required",
                })}
                placeholder="Enter inspection number"
              />
              {errors.inspectionNumber && (
                <p className="text-sm text-destructive">
                  {errors.inspectionNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="inspectionDate">
                Inspection Date <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="inspectionDate"
                control={control}
                rules={{ required: "Inspection date is required" }}
                render={({ field }) => (
                  <DatePicker date={field.value} onDateChange={field.onChange} />
                )}
              />
              {errors.inspectionDate && (
                <p className="text-sm text-destructive">
                  {errors.inspectionDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mrnNumber">
                MRN Number <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="mrnNumber"
                control={control}
                rules={{ required: "MRN number is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={mrnOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select MRN"
                  />
                )}
              />
              {errors.mrnNumber && (
                <p className="text-sm text-destructive">
                  {errors.mrnNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="supplierId">
                Supplier <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="supplierId"
                control={control}
                rules={{ required: "Supplier is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={supplierOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select supplier"
                    loading={suppliersLoading}
                    allowCreate={true}
                    createLabel="Add New Supplier"
                    onCreateRender={() => (
                      <SupplierFormComprehensive
                        onSuccess={() => {
                          refetchSuppliers();
                          toast.success("Supplier created successfully! Select from dropdown.");
                        }}
                        onCancel={() => {}}
                        isModal={true}
                        mode="create"
                      />
                    )}
                    error={errors.supplierId?.message}
                  />
                )}
              />
              {errors.supplierId && (
                <p className="text-sm text-destructive">
                  {errors.supplierId.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="productId">
                Product <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="productId"
                control={control}
                rules={{ required: "Product is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={productOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select product"
                    loading={productsLoading}
                    allowCreate={true}
                    createLabel="Add New Product"
                    onCreateRender={() => (
                      <ProductForm
                        onSuccess={() => {
                          refetchProducts();
                          toast.success("Product created successfully! Select from dropdown.");
                        }}
                        onCancel={() => {}}
                      />
                    )}
                    error={errors.productId?.message}
                  />
                )}
              />
              {errors.productId && (
                <p className="text-sm text-destructive">
                  {errors.productId.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="batchNumber">
                Batch Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="batchNumber"
                {...register("batchNumber", {
                  required: "Batch number is required",
                })}
                placeholder="Enter batch number"
              />
              {errors.batchNumber && (
                <p className="text-sm text-destructive">
                  {errors.batchNumber.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Inspection Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantityInspected">
                Quantity Inspected <span className="text-destructive">*</span>
              </Label>
              <Input
                id="quantityInspected"
                type="number"
                {...register("quantityInspected", {
                  required: "Quantity inspected is required",
                  min: { value: 0, message: "Must be greater than 0" },
                })}
                placeholder="0"
              />
              {errors.quantityInspected && (
                <p className="text-sm text-destructive">
                  {errors.quantityInspected.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantityApproved">
                Quantity Approved <span className="text-destructive">*</span>
              </Label>
              <Input
                id="quantityApproved"
                type="number"
                {...register("quantityApproved", {
                  required: "Quantity approved is required",
                  min: { value: 0, message: "Must be greater than or equal to 0" },
                })}
                placeholder="0"
              />
              {errors.quantityApproved && (
                <p className="text-sm text-destructive">
                  {errors.quantityApproved.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantityRejected">Quantity Rejected</Label>
              <Input
                id="quantityRejected"
                type="number"
                {...register("quantityRejected")}
                placeholder="0"
                disabled
                className="bg-muted"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inspectedBy">
                Inspected By <span className="text-destructive">*</span>
              </Label>
              <Input
                id="inspectedBy"
                {...register("inspectedBy", {
                  required: "Inspector name is required",
                })}
                placeholder="Enter inspector name"
              />
              {errors.inspectedBy && (
                <p className="text-sm text-destructive">
                  {errors.inspectedBy.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">
                Status <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="status"
                control={control}
                rules={{ required: "Status is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={statusOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select status"
                  />
                )}
              />
              {errors.status && (
                <p className="text-sm text-destructive">{errors.status.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              {...register("remarks")}
              placeholder="Any inspection observations or remarks..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="mr-2 h-4 w-4" />
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          <Save className="mr-2 h-4 w-4" />
          {isSubmitting
            ? "Saving..."
            : isEdit
            ? "Update Inspection"
            : "Save Inspection"}
        </Button>
      </div>
    </form>
  );
}