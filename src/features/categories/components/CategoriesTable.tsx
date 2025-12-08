import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import type { Category } from "../types/categoryTypes";

interface CategoriesTableProps {
  categories: Category[];
  onEdit?: (category: Category) => void;
  onDelete?: (categoryId: string) => void;
  onView?: (category: Category) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

const getTypeColor = (type?: string) => {
  switch (type) {
    case "Product":
      return "bg-blue-100 text-blue-800";
    case "Service":
      return "bg-purple-100 text-purple-800";
    case "Expense":
      return "bg-red-100 text-red-800";
    case "Asset":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function CategoriesTable({
  categories,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: CategoriesTableProps) {
  const columns: ColumnDef[] = [
    {
      id: "code",
      header: "Code",
      accessorKey: "code",
      enableSorting: true,
      enableFiltering: true,
      width: "100px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">{row.code}</div>
      ),
    },
    {
      id: "name",
      header: "Category Name",
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "220px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          {row.description && (
            <div className="text-xs text-muted-foreground truncate max-w-[200px]">
              {row.description}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <Badge className={getTypeColor(row.type)}>
          {row.type || "N/A"}
        </Badge>
      ),
    },
    {
      id: "parentCategory",
      header: "Parent Category",
      accessorKey: "parentCategory",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div className="text-sm">
          {row.parentCategory || <span className="text-muted-foreground">Root Category</span>}
        </div>
      ),
    },
    {
      id: "hsnSacCode",
      header: "HSN/SAC Code",
      accessorKey: "hsnSacCode",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => (
        <div className="font-mono text-sm">
          {row.hsnSacCode || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "gstRate",
      header: "GST Rate",
      accessorKey: "gstRate",
      enableSorting: true,
      width: "110px",
      cell: (row) => (
        <div className="text-sm font-medium">
          {row.gstRate !== undefined && row.gstRate !== null ? (
            <span className="text-blue-600">{row.gstRate}%</span>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "incomeExpenseAccount",
      header: "Income/Expense Account",
      accessorKey: "incomeExpenseAccountId",
      enableSorting: false,
      width: "180px",
      cell: (row) => (
        <div className="text-sm">
          {row.incomeExpenseAccountId || <span className="text-muted-foreground">N/A</span>}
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
        <Badge className={getStatusColor(row.isActive)}>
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
              onClick={() => onView(row as Category)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Category)}
              title="Edit Category"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Category"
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
      data={categories}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="categories-export"
      loading={isLoading}
    />
  );
}
