import { useForm } from "react-hook-form@7.55.0";
import { useEffect, useState } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Switch } from "../../../components/ui/switch";
import { Autocomplete, AutocompleteOption } from "../../../components/ui/autocomplete";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import { useCreateProductMutation, useUpdateProductMutation } from "../api/productsApi";
import { toast } from "sonner@2.0.3";
import { BOMLineItems } from "./BOMLineItems";
import type { BOMItem } from "../types/productTypes";
import { useTerminology } from "../../../hooks/useIndustryConfig";

interface ProductFormData {
  code: string;
  name: string;
  description: string;
  productType: string;
  category: string;
  unit: string;
  hsnCode: string;
  gstRate: number;
  purchasePrice: number;
  salesPrice: number;
  mrp: number;
  minStock: number;
  maxStock: number;
  reorderLevel: number;
  isActive: boolean;
  isTaxable: boolean;
  barcode: string;
  sku: string;
  brand: string;
  manufacturer: string;
  bom?: BOMItem[];
}

interface ProductFormProps {
  product?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const productTypeOptions: AutocompleteOption[] = [
  { value: "RM", label: "Raw Material (RM)" },
  { value: "FG", label: "Finished Goods (FG)" },
  { value: "Other", label: "Other" },
];

const categoryOptions: AutocompleteOption[] = [
  { value: "raw-material", label: "Raw Material" },
  { value: "finished-goods", label: "Finished Goods" },
  { value: "semi-finished", label: "Semi-Finished Goods" },
  { value: "consumables", label: "Consumables" },
  { value: "trading-goods", label: "Trading Goods" },
];

const unitOptions: AutocompleteOption[] = [
  { value: "PCS", label: "Pieces (PCS)" },
  { value: "KG", label: "Kilograms (KG)" },
  { value: "LTR", label: "Liters (LTR)" },
  { value: "MTR", label: "Meters (MTR)" },
  { value: "BOX", label: "Box (BOX)" },
  { value: "SET", label: "Set (SET)" },
  { value: "PKT", label: "Packet (PKT)" },
];

const gstRateOptions: AutocompleteOption[] = [
  { value: "0", label: "0% - Exempt" },
  { value: "5", label: "5% GST" },
  { value: "12", label: "12% GST" },
  { value: "18", label: "18% GST" },
  { value: "28", label: "28% GST" },
];

export function ProductForm({ product, onSuccess, onCancel }: ProductFormProps) {
  const isEditMode = !!product;
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [bomItems, setBomItems] = useState<BOMItem[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    defaultValues: {
      code: "",
      name: "",
      description: "",
      productType: "FG",
      category: "",
      unit: "PCS",
      hsnCode: "",
      gstRate: 18,
      purchasePrice: 0,
      salesPrice: 0,
      mrp: 0,
      minStock: 0,
      maxStock: 0,
      reorderLevel: 0,
      isActive: true,
      isTaxable: true,
      barcode: "",
      sku: "",
      brand: "",
      manufacturer: "",
      bom: [],
    },
  });

  // Populate form if editing
  useEffect(() => {
    if (product) {
      Object.keys(product).forEach((key) => {
        setValue(key as any, product[key]);
      });
      // Set BOM items if available
      if (product.bom && Array.isArray(product.bom)) {
        setBomItems(product.bom);
      }
    }
  }, [product, setValue]);

  const watchProductType = watch("productType");
  const watchCategory = watch("category");
  const watchUnit = watch("unit");
  const watchGstRate = watch("gstRate");
  const watchIsActive = watch("isActive");
  const watchIsTaxable = watch("isTaxable");

  const onSubmit = async (data: ProductFormData) => {
    try {
      // Include BOM items for Finished Goods
      const submitData = {
        ...data,
        bom: data.productType === "FG" ? bomItems : [],
      };

      if (isEditMode) {
        await updateProduct({ id: product.id, ...submitData }).unwrap();
        toast.success(`${terminology.productLabel} updated successfully`);
      } else {
        await createProduct(submitData).unwrap();
        toast.success(`${terminology.productLabel} created successfully`);
      }
      onSuccess?.();
    } catch (error) {
      toast.error(isEditMode ? `Failed to update ${terminology.productLabel.toLowerCase()}` : `Failed to create ${terminology.productLabel.toLowerCase()}`);
      console.error("Product form error:", error);
    }
  };

  const terminology = useTerminology();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">{terminology.productLabel} Code *</Label>
              <Input
                id="code"
                {...register("code", { required: `${terminology.productLabel} code is required` })}
                placeholder="PROD-001"
              />
              {errors.code && (
                <span className="text-sm text-destructive">{errors.code.message}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">{terminology.productLabel} Name *</Label>
              <Input
                id="name"
                {...register("name", { required: `${terminology.productLabel} name is required` })}
                placeholder={`Enter ${terminology.productLabel.toLowerCase()} name`}
              />
              {errors.name && (
                <span className="text-sm text-destructive">{errors.name.message}</span>
              )}
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder={`${terminology.productLabel} description`}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="productType">{terminology.productLabel} Type *</Label>
              <Autocomplete
                value={watchProductType}
                onChange={(value) => setValue("productType", value || "FG")}
                options={productTypeOptions}
                placeholder={`Select ${terminology.productLabel.toLowerCase()} type`}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">{terminology.categoryLabel}</Label>
              <Autocomplete
                value={watchCategory}
                onChange={(value) => setValue("category", value || "")}
                options={categoryOptions}
                placeholder={`Select ${terminology.categoryLabel.toLowerCase()}`}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="unit">Unit of Measurement *</Label>
              <Autocomplete
                value={watchUnit}
                onChange={(value) => setValue("unit", value || "PCS")}
                options={unitOptions}
                placeholder="Select unit"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Input
                id="brand"
                {...register("brand")}
                placeholder="Brand name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="manufacturer">Manufacturer</Label>
              <Input
                id="manufacturer"
                {...register("manufacturer")}
                placeholder="Manufacturer name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                {...register("sku")}
                placeholder="Stock Keeping Unit"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="barcode">Barcode</Label>
              <Input
                id="barcode"
                {...register("barcode")}
                placeholder="Barcode number"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tax Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hsnCode">HSN/SAC Code</Label>
              <Input
                id="hsnCode"
                {...register("hsnCode")}
                placeholder="HSN Code"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gstRate">GST Rate (%)</Label>
              <Autocomplete
                value={watchGstRate?.toString()}
                onChange={(value) => setValue("gstRate", parseFloat(value || "18"))}
                options={gstRateOptions}
                placeholder="Select GST rate"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="isTaxable">Taxable Product</Label>
              <p className="text-sm text-muted-foreground">
                Uncheck if this product is exempt from taxes
              </p>
            </div>
            <Switch
              id="isTaxable"
              checked={watchIsTaxable}
              onCheckedChange={(checked) => setValue("isTaxable", checked)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pricing Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="purchasePrice">Purchase Price</Label>
              <Input
                id="purchasePrice"
                type="number"
                step="0.01"
                {...register("purchasePrice", { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="salesPrice">Sales Price *</Label>
              <Input
                id="salesPrice"
                type="number"
                step="0.01"
                {...register("salesPrice", {
                  required: "Sales price is required",
                  valueAsNumber: true,
                })}
                placeholder="0.00"
              />
              {errors.salesPrice && (
                <span className="text-sm text-destructive">
                  {errors.salesPrice.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mrp">MRP</Label>
              <Input
                id="mrp"
                type="number"
                step="0.01"
                {...register("mrp", { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stock Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minStock">Minimum Stock</Label>
              <Input
                id="minStock"
                type="number"
                {...register("minStock", { valueAsNumber: true })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reorderLevel">Reorder Level</Label>
              <Input
                id="reorderLevel"
                type="number"
                {...register("reorderLevel", { valueAsNumber: true })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxStock">Maximum Stock</Label>
              <Input
                id="maxStock"
                type="number"
                {...register("maxStock", { valueAsNumber: true })}
                placeholder="0"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* BOM Section - Only for Finished Goods */}
      {watchProductType === "FG" && (
        <Card>
          <CardHeader>
            <CardTitle>Bill of Materials (BOM)</CardTitle>
            <p className="text-sm text-muted-foreground">
              Define the raw materials required to manufacture this finished good
            </p>
          </CardHeader>
          <CardContent>
            <BOMLineItems
              items={bomItems}
              onChange={setBomItems}
              readOnly={false}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="isActive">Active Status</Label>
              <p className="text-sm text-muted-foreground">
                Inactive products cannot be selected in transactions
              </p>
            </div>
            <Switch
              id="isActive"
              checked={watchIsActive}
              onCheckedChange={(checked) => setValue("isActive", checked)}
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
            ? "Update Product"
            : "Create Product"}
        </Button>
      </div>
    </form>
  );
}