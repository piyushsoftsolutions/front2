import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye, FileText, Send } from "lucide-react";
import { format } from "date-fns";

interface Invoice {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate?: string;
  customerName: string;
  customerId?: string;
  totalAmount: number;
  taxAmount?: number;
  discountAmount?: number;
  netAmount: number;
  paidAmount?: number;
  balanceAmount?: number;
  status: string;
  paymentStatus?: string;
  reference?: string;
  notes?: string;
}

interface InvoicesTableProps {
  invoices: Invoice[];
  onEdit?: (invoice: Invoice) => void;
  onDelete?: (invoiceId: string) => void;
  onView?: (invoice: Invoice) => void;
  onPrint?: (invoice: Invoice) => void;
  onSend?: (invoice: Invoice) => void;
  onSelectionChange?: (selectedInvoices: Invoice[]) => void;
  isLoading?: boolean;
}

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "paid":
      return "bg-green-100 text-green-800";
    case "unpaid":
      return "bg-yellow-100 text-yellow-800";
    case "overdue":
      return "bg-red-100 text-red-800";
    case "partial":
      return "bg-orange-100 text-orange-800";
    case "cancelled":
      return "bg-gray-100 text-gray-800";
    case "draft":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function InvoicesTable({
  invoices,
  onEdit,
  onDelete,
  onView,
  onPrint,
  onSend,
  onSelectionChange,
  isLoading = false,
}: InvoicesTableProps) {
  const columns: ColumnDef[] = [
    {
      id: "invoiceNumber",
      header: "Invoice #",
      accessorKey: "invoiceNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">
          {row.invoiceNumber}
        </div>
      ),
    },
    {
      id: "date",
      header: "Invoice Date",
      accessorKey: "date",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        if (!row.date) return <span className="text-muted-foreground">N/A</span>;
        const invoiceDate = new Date(row.date);
        if (isNaN(invoiceDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        return (
          <div className="text-sm">
            {format(invoiceDate, "dd MMM yyyy")}
          </div>
        );
      },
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
        const today = new Date();
        const isOverdue = dueDate < today && row.status?.toLowerCase() !== "paid";
        return (
          <div className={`text-sm ${isOverdue ? "text-destructive" : ""}`}>
            {format(dueDate, "dd MMM yyyy")}
          </div>
        );
      },
    },
    {
      id: "customer",
      header: "Customer",
      accessorKey: "customerName",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.customerName}</div>
          {row.customerId && (
            <div className="text-xs text-muted-foreground">{row.customerId}</div>
          )}
        </div>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      accessorKey: "totalAmount",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm space-y-0.5">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total:</span>
            <span className="font-medium">
              ₹{(row.totalAmount || 0).toLocaleString("en-IN")}
            </span>
          </div>
          {row.taxAmount !== undefined && row.taxAmount > 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Tax:</span>
              <span>₹{row.taxAmount.toLocaleString("en-IN")}</span>
            </div>
          )}
          {row.discountAmount !== undefined && row.discountAmount > 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Disc:</span>
              <span>-₹{row.discountAmount.toLocaleString("en-IN")}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "netAmount",
      header: "Net Amount",
      accessorKey: "netAmount",
      enableSorting: true,
      width: "130px",
      cell: (row) => (
        <div className="font-medium">
          ₹{(row.netAmount || 0).toLocaleString("en-IN")}
        </div>
      ),
    },
    {
      id: "payment",
      header: "Payment",
      accessorKey: "paidAmount",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm space-y-0.5">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Paid:</span>
            <span className="text-green-600">
              ₹{(row.paidAmount || 0).toLocaleString("en-IN")}
            </span>
          </div>
          {row.balanceAmount !== undefined && row.balanceAmount > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Balance:</span>
              <span className="text-destructive">
                ₹{row.balanceAmount.toLocaleString("en-IN")}
              </span>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      enableSorting: true,
      enableFiltering: true,
      width: "110px",
      cell: (row) => (
        <Badge className={getStatusColor(row.status || row.paymentStatus || "")}>
          {row.status || row.paymentStatus || "Unpaid"}
        </Badge>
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
      id: "actions",
      header: "Actions",
      accessorKey: "",
      enableSorting: false,
      width: "180px",
      cell: (row) => (
        <div className="flex gap-1">
          {onView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onView(row as Invoice)}
              title="View Invoice"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onPrint && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPrint(row as Invoice)}
              title="Print Invoice"
            >
              <FileText className="h-4 w-4" />
            </Button>
          )}
          {onSend && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSend(row as Invoice)}
              title="Send Invoice"
            >
              <Send className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Invoice)}
              title="Edit Invoice"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Invoice"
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
      data={invoices}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="invoices-export"
      loading={isLoading}
      onSelectionChange={onSelectionChange}
    />
  );
}