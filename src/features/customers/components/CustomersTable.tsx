import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import { format } from "date-fns";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  companyType?: string;
  taxId?: string;
  paymentTerms?: number;
  creditLimit?: number;
  currency?: string;
  isActive?: boolean;
  isTaxExempt?: boolean;
  notes?: string;
  contactPerson?: string;
  website?: string;
  industry?: string;
  totalInvoiced?: number;
  totalPaid?: number;
  outstandingBalance?: number;
  status?: string;
  lastInvoice?: string;
  invoiceCount?: number;
}

interface CustomersTableProps {
  customers: Customer[];
  onEdit?: (customer: Customer) => void;
  onDelete?: (customerId: string) => void;
  onView?: (customer: Customer) => void;
  isLoading?: boolean;
}

const getStatusColor = (status?: string) => {
  switch (status?.toLowerCase()) {
    case "active":
      return "bg-green-100 text-green-800";
    case "inactive":
      return "bg-gray-100 text-gray-800";
    case "blocked":
      return "bg-red-100 text-red-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function CustomersTable({
  customers,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: CustomersTableProps) {
  const columns: ColumnDef[] = [
    {
      id: "id",
      header: "Customer ID",
      accessorKey: "id",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">{row.id}</div>
      ),
    },
    {
      id: "name",
      header: "Customer Name",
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
      accessorKey: "email",
      enableSorting: false,
      enableFiltering: true,
      width: "220px",
      cell: (row) => (
        <div className="text-sm">
          <div className="text-muted-foreground">{row.email}</div>
          <div className="text-muted-foreground">{row.phone}</div>
        </div>
      ),
    },
    {
      id: "location",
      header: "Location",
      accessorKey: "city",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => (
        <div className="text-sm">
          {row.city && row.state ? (
            <>
              <div>{row.city}</div>
              <div className="text-muted-foreground">{row.state}</div>
            </>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "companyType",
      header: "Type",
      accessorKey: "companyType",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => (
        <Badge variant="outline" className="capitalize">
          {row.companyType || "N/A"}
        </Badge>
      ),
    },
    {
      id: "taxId",
      header: "Tax ID",
      accessorKey: "taxId",
      enableSorting: false,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono text-sm">
          {row.taxId || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "financials",
      header: "Financials",
      accessorKey: "totalInvoiced",
      enableSorting: true,
      width: "180px",
      cell: (row) => (
        <div className="text-sm space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Invoiced:</span>
            <span className="font-medium">
              ₹{(row.totalInvoiced || 0).toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Paid:</span>
            <span className="font-medium">
              ₹{(row.totalPaid || 0).toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Balance:</span>
            <span
              className={`font-medium ${
                (row.outstandingBalance || 0) > 0
                  ? "text-destructive"
                  : "text-green-600"
              }`}
            >
              ₹{(row.outstandingBalance || 0).toLocaleString("en-IN")}
            </span>
          </div>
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
      id: "lastActivity",
      header: "Last Activity",
      accessorKey: "lastInvoice",
      enableSorting: true,
      width: "150px",
      cell: (row) => (
        <div className="text-sm">
          {row.lastInvoice ? (
            <>
              <div>{format(new Date(row.lastInvoice), "dd MMM yyyy")}</div>
              <div className="text-muted-foreground">
                {row.invoiceCount} invoice{(row.invoiceCount || 0) !== 1 ? "s" : ""}
              </div>
            </>
          ) : (
            <span className="text-muted-foreground">No invoices</span>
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
      width: "100px",
      cell: (row) => (
        <Badge className={getStatusColor(row.status || row.isActive ? "Active" : "Inactive")}>
          {row.status || (row.isActive ? "Active" : "Inactive")}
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
              onClick={() => onView(row as Customer)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Customer)}
              title="Edit Customer"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Customer"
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
      data={customers}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="customers-export"
      loading={isLoading}
    />
  );
}
