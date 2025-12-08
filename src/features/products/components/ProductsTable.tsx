import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import { useTerminology } from "../../../hooks/useIndustryConfig";

interface Product {
  id: string;
  code: string;
  name: string;
  description?: string;
  productType?: 'RM' | 'FG' | 'Other';
  category?: string;
  unit?: string;
  hsnCode?: string;
  gstRate?: number;
  purchasePrice?: number;
  salesPrice: number;
  mrp?: number;
  currentStock?: number;
  minStock?: number;
  maxStock?: number;
  reorderLevel?: number;
  isActive?: boolean;
  isTaxable?: boolean;
  barcode?: string;
  sku?: string;
  brand?: string;
  manufacturer?: string;
}

interface ProductsTableProps {
  products: Product[];
  onEdit?: (product: Product) => void;
  onDelete?: (productId: string) => void;
  onView?: (product: Product) => void;
  isLoading?: boolean;
}

const getStockStatus = (
  currentStock: number = 0,
  minStock: number = 0,
  reorderLevel: number = 0
) => {
  if (currentStock === 0) {
    return { label: "Out of Stock", color: "bg-red-100 text-red-800" };
  } else if (currentStock <= minStock) {
    return { label: "Low Stock", color: "bg-yellow-100 text-yellow-800" };
  } else if (currentStock <= reorderLevel) {
    return { label: "Reorder", color: "bg-orange-100 text-orange-800" };
  }
  return { label: "In Stock", color: "bg-green-100 text-green-800" };
};

export function ProductsTable({
  products,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: ProductsTableProps) {
  const terminology = useTerminology();
  
  const columns: ColumnDef[] = [
    {
      id: "code",
      header: `${terminology.productLabel} Code`,
      accessorKey: "code",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">{row.code}</div>
      ),
    },
    {
      id: "name",
      header: `${terminology.productLabel} Name`,
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "220px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          {row.description && (
            <div className="text-xs text-muted-foreground line-clamp-1">
              {row.description}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "productType",
      header: "Type",
      accessorKey: "productType",
      enableSorting: true,
      enableFiltering: true,
      width: "90px",
      cell: (row) => {
        const typeColors = {
          RM: "bg-blue-100 text-blue-800",
          FG: "bg-green-100 text-green-800",
          Other: "bg-gray-100 text-gray-800",
        };
        const productType = row.productType || "Other";
        return (
          <Badge variant="outline" className={typeColors[productType as keyof typeof typeColors]}>
            {productType}
          </Badge>
        );
      },
    },
    {
      id: "category",
      header: terminology.categoryLabel,
      accessorKey: "category",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <Badge variant="outline" className="capitalize">
          {row.category || "N/A"}
        </Badge>
      ),
    },
    {
      id: "hsnCode",
      header: "HSN Code",
      accessorKey: "hsnCode",
      enableSorting: false,
      enableFiltering: true,
      width: "110px",
      cell: (row) => (
        <div className="font-mono text-sm">
          {row.hsnCode || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "unit",
      header: "Unit",
      accessorKey: "unit",
      enableSorting: true,
      enableFiltering: true,
      width: "80px",
      cell: (row) => (
        <Badge variant="secondary" className="uppercase">
          {row.unit || "PCS"}
        </Badge>
      ),
    },
    {
      id: "pricing",
      header: "Pricing",
      accessorKey: "salesPrice",
      enableSorting: true,
      width: "150px",
      cell: (row) => (
        <div className="text-sm space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Sales:</span>
            <span className="font-medium">
              ₹{(row.salesPrice || 0).toFixed(2)}
            </span>
          </div>
          {row.purchasePrice !== undefined && row.purchasePrice > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Purchase:</span>
              <span className="text-xs">
                ₹{row.purchasePrice.toFixed(2)}
              </span>
            </div>
          )}
          {row.mrp !== undefined && row.mrp > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">MRP:</span>
              <span className="text-xs">₹{row.mrp.toFixed(2)}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "gstRate",
      header: "GST %",
      accessorKey: "gstRate",
      enableSorting: true,
      width: "80px",
      cell: (row) => (
        <div className="text-sm font-medium">
          {row.isTaxable !== false ? (
            `${row.gstRate || 18}%`
          ) : (
            <span className="text-muted-foreground">Exempt</span>
          )}
        </div>
      ),
    },
    {
      id: "stock",
      header: "Stock",
      accessorKey: "currentStock",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        const stockStatus = getStockStatus(
          row.currentStock,
          row.minStock,
          row.reorderLevel
        );
        return (
          <div className="text-sm space-y-1">
            <div className="font-medium">
              {row.currentStock !== undefined ? row.currentStock : "N/A"}{" "}
              {row.unit || "PCS"}
            </div>
            <Badge variant="outline" className={`text-xs ${stockStatus.color}`}>
              {stockStatus.label}
            </Badge>
          </div>
        );
      },
    },
    {
      id: "stockLevels",
      header: "Stock Levels",
      accessorKey: "minStock",
      enableSorting: false,
      width: "140px",
      cell: (row) => (
        <div className="text-xs text-muted-foreground space-y-0.5">
          <div>Min: {row.minStock || 0}</div>
          <div>Reorder: {row.reorderLevel || 0}</div>
          <div>Max: {row.maxStock || 0}</div>
        </div>
      ),
    },
    {
      id: "brand",
      header: "Brand",
      accessorKey: "brand",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.brand || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "isActive",
      enableSorting: true,
      enableFiltering: true,
      width: "100px",
      cell: (row) => (
        <Badge
          className={
            row.isActive !== false
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }
        >
          {row.isActive !== false ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      accessorKey: "",
      enableSorting: false,
      width: "140px",
      cell: (row) => (
        <div className="flex gap-2">
          {onView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onView(row as Product)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Product)}
              title="Edit Product"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Product"
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <AdvancedDataTable
      data={products}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="products-export"
      loading={isLoading}
    />
  );
}