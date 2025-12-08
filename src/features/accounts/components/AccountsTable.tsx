import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import type { Account } from "../types/accountTypes";

interface AccountsTableProps {
  accounts: Account[];
  onEdit?: (account: Account) => void;
  onDelete?: (accountId: string) => void;
  onView?: (account: Account) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

export function AccountsTable({
  accounts,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: AccountsTableProps) {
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
      header: "Account Name",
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
      id: "group",
      header: "Group",
      accessorKey: "group",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => (
        <Badge variant="outline" className="capitalize">
          {row.group || "N/A"}
        </Badge>
      ),
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm font-medium">
          {row.type || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "subType",
      header: "Sub Type",
      accessorKey: "subType",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm">
          {row.subType || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "openingBalance",
      header: "Opening Balance",
      accessorKey: "openingBalance",
      enableSorting: true,
      width: "150px",
      cell: (row) => (
        <div className="text-sm font-medium text-right">
          {row.openingBalance !== undefined && row.openingBalance !== null ? (
            <span className={row.openingBalance < 0 ? "text-red-600" : ""}>
              ₹{Math.abs(row.openingBalance).toLocaleString("en-IN")}
              {row.openingBalance < 0 ? " Dr" : " Cr"}
            </span>
          ) : (
            <span className="text-muted-foreground">₹0.00</span>
          )}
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
              onClick={() => onView(row as Account)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Account)}
              title="Edit Account"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Account"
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
      data={accounts}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="accounts-export"
      loading={isLoading}
    />
  );
}
