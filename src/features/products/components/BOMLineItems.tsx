import { useState } from "react";
import { Plus, Trash2, Info } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Autocomplete } from "../../../components/ui/autocomplete";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../../components/ui/tooltip";
import { useGetProductsQuery } from "../api/productsApi";
import type { BOMItem } from "../types/productTypes";

interface BOMLineItemsProps {
  items: BOMItem[];
  onChange: (items: BOMItem[]) => void;
  readOnly?: boolean;
}

export function BOMLineItems({ items, onChange, readOnly = false }: BOMLineItemsProps) {
  const { data: products = [] } = useGetProductsQuery({});
  
  // Filter only Raw Materials for BOM
  const rawMaterialOptions = products
    .filter((p: any) => p.productType === "RM" && p.isActive)
    .map((p: any) => ({
      value: p.id,
      label: `${p.code} - ${p.name}`,
      code: p.code,
      unit: p.unit,
    }));

  const addItem = () => {
    const newItem: BOMItem = {
      id: Date.now().toString(),
      productId: "",
      productCode: "",
      productName: "",
      quantity: 1,
      unit: "PCS",
      wastagePercentage: 0,
      notes: "",
    };
    onChange([...items, newItem]);
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof BOMItem, value: any) => {
    onChange(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const handleProductSelect = (id: string, productId: string) => {
    const selectedProduct = products.find((p: any) => p.id === productId);
    if (selectedProduct) {
      onChange(
        items.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              productId: selectedProduct.id,
              productCode: selectedProduct.code,
              productName: selectedProduct.name,
              unit: selectedProduct.unit,
            };
          }
          return item;
        })
      );
    }
  };

  const calculateNetQuantity = (quantity: number, wastage: number) => {
    return quantity * (1 + wastage / 100);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Label>Bill of Materials (BOM)</Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>
                  Define the raw materials and their quantities required to manufacture this
                  finished good. The wastage percentage accounts for material loss during
                  production.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        {!readOnly && (
          <Button type="button" onClick={addItem} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Material
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
          <p>No BOM items added yet</p>
          <p className="text-sm">Click "Add Material" to define the bill of materials</p>
        </div>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Raw Material</TableHead>
                <TableHead className="w-[100px]">Quantity</TableHead>
                <TableHead className="w-[80px]">Unit</TableHead>
                <TableHead className="w-[100px]">Wastage %</TableHead>
                <TableHead className="w-[100px]">Net Qty</TableHead>
                <TableHead className="w-[200px]">Notes</TableHead>
                {!readOnly && <TableHead className="w-[50px]"></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Autocomplete
                      value={item.productId}
                      onChange={(value) => handleProductSelect(item.id, value || "")}
                      options={rawMaterialOptions}
                      placeholder="Select raw material"
                      disabled={readOnly}
                      showSearch
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.01"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.id, "quantity", parseFloat(e.target.value) || 0)
                      }
                      placeholder="0.00"
                      disabled={readOnly}
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      {item.unit || "-"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.01"
                      value={item.wastagePercentage}
                      onChange={(e) =>
                        updateItem(item.id, "wastagePercentage", parseFloat(e.target.value) || 0)
                      }
                      placeholder="0.00"
                      disabled={readOnly}
                      className="w-full"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {calculateNetQuantity(item.quantity, item.wastagePercentage).toFixed(2)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Input
                      value={item.notes}
                      onChange={(e) => updateItem(item.id, "notes", e.target.value)}
                      placeholder="Optional notes"
                      disabled={readOnly}
                      className="w-full"
                    />
                  </TableCell>
                  {!readOnly && (
                    <TableCell>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {items.length > 0 && (
        <div className="flex justify-end gap-4 text-sm">
          <div className="space-y-1">
            <div className="text-muted-foreground">Total Materials:</div>
            <div>{items.length} items</div>
          </div>
          <div className="space-y-1">
            <div className="text-muted-foreground">Total Wastage:</div>
            <div>
              {items
                .reduce((sum, item) => sum + (item.quantity * item.wastagePercentage) / 100, 0)
                .toFixed(2)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
