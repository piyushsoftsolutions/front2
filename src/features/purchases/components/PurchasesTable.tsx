import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import { format } from "date-fns";
import { useTerminology } from "../../../hooks/useIndustryConfig";

interface Purchase {
  id: string;
  purchaseDate: string;
  supplier: string;
  invoiceNumber: string;
  invoiceDate: string;
  items?: string;
  quantity?: number;
  rate?: number;
  amount: number;
  taxAmount?: number;
  totalAmount: number;
  paymentTerms?: string;
  paymentStatus?: string;
  dueDate?: string;
  notes?: string;
}

interface PurchasesTableProps {
  purchases: Purchase[];
  onEdit?: (purchase: Purchase) => void;
  onDelete?: (purchaseId: string) => void;
  onView?: (purchase: Purchase) => void;
  isLoading?: boolean;
}

const getPaymentStatusColor = (status?: string) => {
  switch (status?.toLowerCase()) {
    case "paid":
      return "bg-green-100 text-green-800";
    case "partial":
      return "bg-yellow-100 text-yellow-800";
    case "pending":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function PurchasesTable({
  purchases,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: PurchasesTableProps) {
  const { supplierLabel } = useTerminology();

  const columns: ColumnDef[] = [
    {
      id: "purchaseDate",
      header: "Purchase Date",
      accessorKey: "purchaseDate",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        if (!row.purchaseDate) return <span className="text-muted-foreground">N/A</span>;
        const purchaseDate = new Date(row.purchaseDate);
        if (isNaN(purchaseDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        return (
          <div className="text-sm">
            {format(purchaseDate, "dd MMM yyyy")}
          </div>
        );
      },
    },
    {
      id: "invoiceNumber",
      header: "Invoice #",
      accessorKey: "invoiceNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.invoiceNumber}</div>
          {row.invoiceDate && (
            <div className="text-xs text-muted-foreground">
              {format(new Date(row.invoiceDate), "dd MMM yyyy")}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "supplier",
      header: supplierLabel,
      accessorKey: "supplier",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div className="font-medium">
          {row.supplier || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "items",
      header: "Items",
      accessorKey: "items",
      enableSorting: false,
      enableFiltering: true,
      width: "200px",
      cell: (row) => (
        <div className="text-sm text-muted-foreground line-clamp-2">
          {row.items || <span className="italic">No description</span>}
        </div>
      ),
    },
    {
      id: "quantity",
      header: "Qty",
      accessorKey: "quantity",
      enableSorting: true,
      width: "80px",
      cell: (row) => (
        <div className="text-sm">
          {row.quantity !== undefined ? row.quantity.toFixed(2) : "N/A"}
        </div>
      ),
    },
    {
      id: "rate",
      header: "Rate",
      accessorKey: "rate",
      enableSorting: true,
      width: "100px",
      cell: (row) => (
        <div className="text-sm">
          {row.rate !== undefined
            ? `₹${row.rate.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`
            : "N/A"}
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
      id: "paymentStatus",
      header: "Status",
      accessorKey: "paymentStatus",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <Badge className={getPaymentStatusColor(row.paymentStatus)} variant="outline">
          {row.paymentStatus?.charAt(0).toUpperCase() + row.paymentStatus?.slice(1) || "Pending"}
        </Badge>
      ),
    },
    {
      id: "dueDate",
      header: "Due Date",
      accessorKey: "dueDate",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        if (!row.dueDate) return <span className="text-muted-foreground">N/A</span>;
        const dueDate = new Date(row.dueDate);
        if (isNaN(dueDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        return (
          <div className="text-sm">
            {format(dueDate, "dd MMM yyyy")}
          </div>
        );
      },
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
              onClick={() => onView(row as Purchase)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Purchase)}
              title="Edit Purchase"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Purchase"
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
      data={purchases}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="purchases-export"
      loading={isLoading}
    />
  );
}