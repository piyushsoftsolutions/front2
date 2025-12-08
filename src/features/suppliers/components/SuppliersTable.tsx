import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import type { Supplier } from "../types/supplierTypes";
import { useTerminology } from "../../../hooks/useIndustryConfig";

interface SuppliersTableProps {
  suppliers: Supplier[];
  onEdit?: (supplier: Supplier) => void;
  onDelete?: (supplierId: string) => void;
  onView?: (supplier: Supplier) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

export function SuppliersTable({
  suppliers,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: SuppliersTableProps) {
  const { supplierLabel } = useTerminology();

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
      header: `${supplierLabel} Name`,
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
      id: "creditLimit",
      header: "Credit Limit",
      accessorKey: "creditLimit",
      enableSorting: true,
      width: "130px",
      cell: (row) => (
        <div className="text-sm font-medium">
          {row.creditLimit ? (
            `₹${row.creditLimit.toLocaleString("en-IN")}`
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "paymentTerms",
      header: "Payment Terms",
      accessorKey: "paymentTerms",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm">
          {row.paymentTerms ? (
            <>{row.paymentTerms} days</>
          ) : (
            <span className="text-muted-foreground">N/A</span>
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
              onClick={() => onView(row as Supplier)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Supplier)}
              title="Edit Supplier"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Supplier"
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
      data={suppliers}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="suppliers-export"
      loading={isLoading}
    />
  );
}