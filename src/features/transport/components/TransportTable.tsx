import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import type { Transport } from "../types/transportTypes";

interface TransportTableProps {
  transports: Transport[];
  onEdit?: (transport: Transport) => void;
  onDelete?: (transportId: string) => void;
  onView?: (transport: Transport) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

export function TransportTable({
  transports,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: TransportTableProps) {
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
      header: "Transport Name",
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "200px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          {row.contactPerson && (
            <div className="text-xs text-muted-foreground">
              Contact: {row.contactPerson}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "contact",
      header: "Contact Info",
      accessorKey: "mobile",
      enableSorting: false,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div className="text-sm">
          <div className="text-muted-foreground">{row.mobile}</div>
          {row.email && (
            <div className="text-muted-foreground text-xs truncate max-w-[160px]">
              {row.email}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "location",
      header: "Location",
      accessorKey: "city",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm">
          {row.city && row.state ? (
            <>
              <div>{row.city}</div>
              <div className="text-muted-foreground text-xs">{row.state}</div>
            </>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "gstin",
      header: "GSTIN",
      accessorKey: "gstinNumber",
      enableSorting: false,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono text-sm">
          {row.gstinNumber || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "routes",
      header: "Routes",
      accessorKey: "routes",
      enableSorting: false,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div className="text-sm">
          {row.routes || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "accountLedger",
      header: "Account Ledger",
      accessorKey: "accountLedgerId",
      enableSorting: false,
      enableFiltering: true,
      width: "150px",
      cell: (row) => (
        <div className="text-sm">
          {row.accountLedgerId || <span className="text-muted-foreground">N/A</span>}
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
              onClick={() => onView(row as Transport)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Transport)}
              title="Edit Transport"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Transport"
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
      data={transports}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="transport-export"
      loading={isLoading}
    />
  );
}
