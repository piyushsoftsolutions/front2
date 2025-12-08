import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import { format } from "date-fns";

interface Expense {
  id: string;
  expenseDate: string;
  category: string;
  amount: number;
  taxAmount?: number;
  totalAmount: number;
  paymentMethod?: string;
  accountName?: string;
  vendor?: string;
  description?: string;
  reference?: string;
  billNumber?: string;
  status?: string;
}

interface ExpensesTableProps {
  expenses: Expense[];
  onEdit?: (expense: Expense) => void;
  onDelete?: (expenseId: string) => void;
  onView?: (expense: Expense) => void;
  isLoading?: boolean;
}

const getCategoryColor = (category?: string) => {
  switch (category?.toLowerCase()) {
    case "office-supplies":
      return "bg-blue-100 text-blue-800";
    case "utilities":
      return "bg-yellow-100 text-yellow-800";
    case "rent":
      return "bg-purple-100 text-purple-800";
    case "salaries":
      return "bg-green-100 text-green-800";
    case "travel":
      return "bg-orange-100 text-orange-800";
    case "marketing":
      return "bg-pink-100 text-pink-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function ExpensesTable({
  expenses,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: ExpensesTableProps) {
  const columns: ColumnDef[] = [
    {
      id: "expenseDate",
      header: "Date",
      accessorKey: "expenseDate",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        if (!row.expenseDate) return <span className="text-muted-foreground">N/A</span>;
        const expenseDate = new Date(row.expenseDate);
        if (isNaN(expenseDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        return (
          <div className="text-sm">
            {format(expenseDate, "dd MMM yyyy")}
          </div>
        );
      },
    },
    {
      id: "category",
      header: "Category",
      accessorKey: "category",
      enableSorting: true,
      enableFiltering: true,
      width: "160px",
      cell: (row) => (
        <Badge className={getCategoryColor(row.category)} variant="outline">
          {row.category?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) ||
            "N/A"}
        </Badge>
      ),
    },
    {
      id: "vendor",
      header: "Vendor/Payee",
      accessorKey: "vendor",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div>
          <div className="font-medium">
            {row.vendor || <span className="text-muted-foreground">N/A</span>}
          </div>
          {row.billNumber && (
            <div className="text-xs text-muted-foreground">
              Bill: {row.billNumber}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "description",
      header: "Description",
      accessorKey: "description",
      enableSorting: false,
      enableFiltering: true,
      width: "220px",
      cell: (row) => (
        <div className="text-sm text-muted-foreground line-clamp-2">
          {row.description || <span className="italic">No description</span>}
        </div>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      accessorKey: "amount",
      enableSorting: true,
      width: "130px",
      cell: (row) => (
        <div className="text-sm space-y-0.5">
          <div className="font-medium">
            ₹{(row.amount || 0).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>
          {row.taxAmount !== undefined && row.taxAmount > 0 && (
            <div className="text-xs text-muted-foreground">
              + Tax: ₹{row.taxAmount.toFixed(2)}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "totalAmount",
      header: "Total Amount",
      accessorKey: "totalAmount",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="font-medium">
          ₹{(row.totalAmount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      ),
    },
    {
      id: "paymentMethod",
      header: "Payment",
      accessorKey: "paymentMethod",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm">
          <div className="capitalize">
            {row.paymentMethod?.replace(/-/g, " ") || "N/A"}
          </div>
          {row.accountName && (
            <div className="text-xs text-muted-foreground line-clamp-1">
              {row.accountName}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "reference",
      header: "Reference",
      accessorKey: "reference",
      enableSorting: false,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.reference || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      enableSorting: true,
      enableFiltering: true,
      width: "100px",
      cell: (row) => (
        <Badge
          className={
            row.status?.toLowerCase() === "paid"
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }
        >
          {row.status || "Paid"}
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
              onClick={() => onView(row as Expense)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Expense)}
              title="Edit Expense"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Expense"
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
      data={expenses}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="expenses-export"
      loading={isLoading}
    />
  );
}
