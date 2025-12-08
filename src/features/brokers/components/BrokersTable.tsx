import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import type { Broker } from "../types/brokerTypes";

interface BrokersTableProps {
  brokers: Broker[];
  onEdit?: (broker: Broker) => void;
  onDelete?: (brokerId: string) => void;
  onView?: (broker: Broker) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

export function BrokersTable({
  brokers,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: BrokersTableProps) {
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
      header: "Broker Name",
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
      id: "commission",
      header: "Commission",
      accessorKey: "commissionPercentage",
      enableSorting: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm font-medium">
          {row.commissionPercentage !== undefined && row.commissionPercentage !== null ? (
            <span className="text-green-600">{row.commissionPercentage}%</span>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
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
      id: "pan",
      header: "PAN",
      accessorKey: "panNumber",
      enableSorting: false,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="font-mono text-sm">
          {row.panNumber || <span className="text-muted-foreground">N/A</span>}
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
              onClick={() => onView(row as Broker)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Broker)}
              title="Edit Broker"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Broker"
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
      data={brokers}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="brokers-export"
      loading={isLoading}
    />
  );
}
