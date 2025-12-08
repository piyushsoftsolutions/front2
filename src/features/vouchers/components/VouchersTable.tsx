import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye, FileText } from "lucide-react";
import { format } from "date-fns";

interface Voucher {
  id: string;
  voucherNumber: string;
  voucherType: string;
  voucherDate: string;
  amount: number;
  debitAccount?: string;
  creditAccount?: string;
  narration?: string;
  reference?: string;
  status?: string;
  createdBy?: string;
}

interface VouchersTableProps {
  vouchers: Voucher[];
  onEdit?: (voucher: Voucher) => void;
  onDelete?: (voucherId: string) => void;
  onView?: (voucher: Voucher) => void;
  onPrint?: (voucher: Voucher) => void;
  isLoading?: boolean;
}

const getVoucherTypeColor = (type: string) => {
  switch (type?.toLowerCase()) {
    case "payment":
      return "bg-red-100 text-red-800";
    case "receipt":
      return "bg-green-100 text-green-800";
    case "journal":
      return "bg-blue-100 text-blue-800";
    case "contra":
      return "bg-purple-100 text-purple-800";
    case "sales":
      return "bg-emerald-100 text-emerald-800";
    case "purchase":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (status?: string) => {
  switch (status?.toLowerCase()) {
    case "posted":
      return "bg-green-100 text-green-800";
    case "draft":
      return "bg-yellow-100 text-yellow-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-blue-100 text-blue-800";
  }
};

export function VouchersTable({
  vouchers,
  onEdit,
  onDelete,
  onView,
  onPrint,
  isLoading = false,
}: VouchersTableProps) {
  const columns: ColumnDef[] = [
    {
      id: "voucherNumber",
      header: "Voucher #",
      accessorKey: "voucherNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">
          {row.voucherNumber}
        </div>
      ),
    },
    {
      id: "voucherType",
      header: "Type",
      accessorKey: "voucherType",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <Badge className={getVoucherTypeColor(row.voucherType)} variant="outline">
          {row.voucherType}
        </Badge>
      ),
    },
    {
      id: "date",
      header: "Date",
      accessorKey: "voucherDate",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        if (!row.voucherDate) return <span className="text-muted-foreground">N/A</span>;
        const voucherDate = new Date(row.voucherDate);
        if (isNaN(voucherDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        return (
          <div className="text-sm">
            {format(voucherDate, "dd MMM yyyy")}
          </div>
        );
      },
    },
    {
      id: "accounts",
      header: "Accounts",
      accessorKey: "debitAccount",
      enableSorting: false,
      enableFiltering: true,
      width: "220px",
      cell: (row) => (
        <div className="text-sm space-y-1">
          {row.debitAccount && (
            <div className="flex items-center gap-1">
              <span className="text-muted-foreground text-xs">Dr:</span>
              <span className="font-medium">{row.debitAccount}</span>
            </div>
          )}
          {row.creditAccount && (
            <div className="flex items-center gap-1">
              <span className="text-muted-foreground text-xs">Cr:</span>
              <span className="font-medium">{row.creditAccount}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      accessorKey: "amount",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="font-medium">
          ₹{(row.amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      ),
    },
    {
      id: "narration",
      header: "Narration",
      accessorKey: "narration",
      enableSorting: false,
      enableFiltering: true,
      width: "220px",
      cell: (row) => (
        <div className="text-sm text-muted-foreground line-clamp-2">
          {row.narration || <span className="italic">No narration</span>}
        </div>
      ),
    },
    {
      id: "reference",
      header: "Reference",
      accessorKey: "reference",
      enableSorting: false,
      enableFiltering: true,
      width: "130px",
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
        <Badge className={getStatusColor(row.status)}>
          {row.status || "Posted"}
        </Badge>
      ),
    },
    {
      id: "createdBy",
      header: "Created By",
      accessorKey: "createdBy",
      enableSorting: false,
      enableFiltering: true,
      width: "130px",
      cell: (row) => (
        <div className="text-sm">
          {row.createdBy || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      accessorKey: "",
      enableSorting: false,
      width: "160px",
      cell: (row) => (
        <div className="flex gap-1">
          {onView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onView(row as Voucher)}
              title="View Voucher"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onPrint && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPrint(row as Voucher)}
              title="Print Voucher"
            >
              <FileText className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Voucher)}
              title="Edit Voucher"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Voucher"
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
      data={vouchers}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="vouchers-export"
      loading={isLoading}
    />
  );
}
