import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import type { Salesperson } from "../types/salespersonTypes";

interface SalespersonsTableProps {
  salespersons: Salesperson[];
  onEdit?: (salesperson: Salesperson) => void;
  onDelete?: (salespersonId: string) => void;
  onView?: (salesperson: Salesperson) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

export function SalespersonsTable({
  salespersons,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: SalespersonsTableProps) {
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
      header: "Salesperson Name",
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "200px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          {row.department && (
            <div className="text-xs text-muted-foreground">
              Dept: {row.department}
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
      id: "department",
      header: "Department",
      accessorKey: "department",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <Badge variant="outline" className="capitalize">
          {row.department || "N/A"}
        </Badge>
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
      id: "targets",
      header: "Targets",
      accessorKey: "monthlyTarget",
      enableSorting: true,
      width: "180px",
      cell: (row) => (
        <div className="text-sm space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Monthly:</span>
            <span className="font-medium">
              {row.monthlyTarget ? (
                `₹${row.monthlyTarget.toLocaleString("en-IN")}`
              ) : (
                <span className="text-muted-foreground">N/A</span>
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Yearly:</span>
            <span className="font-medium">
              {row.yearlyTarget ? (
                `₹${row.yearlyTarget.toLocaleString("en-IN")}`
              ) : (
                <span className="text-muted-foreground">N/A</span>
              )}
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "employeeCode",
      header: "Employee Code",
      accessorKey: "employeeCode",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => (
        <div className="font-mono text-sm">
          {row.employeeCode || <span className="text-muted-foreground">N/A</span>}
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
              onClick={() => onView(row as Salesperson)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Salesperson)}
              title="Edit Salesperson"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Salesperson"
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
      data={salespersons}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="salespersons-export"
      loading={isLoading}
    />
  );
}
