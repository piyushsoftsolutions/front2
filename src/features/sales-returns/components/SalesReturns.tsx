import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye, Plus } from "lucide-react";
import { format } from "date-fns";
import { useGetSalesReturnsQuery, useDeleteSalesReturnMutation } from "../api/salesReturnsApi";
import { toast } from "sonner@2.0.3";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../../components/ui/alert-dialog";
import type { SalesReturn } from "../types/salesReturnTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "approved":
      return "bg-green-100 text-green-800";
    case "processed":
      return "bg-blue-100 text-blue-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function SalesReturns() {
  const navigate = useNavigate();
  const { data: salesReturns = [], isLoading } = useGetSalesReturnsQuery();
  const [deleteSalesReturn] = useDeleteSalesReturnMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedSalesReturn, setSelectedSalesReturn] = useState<SalesReturn | null>(null);

  const handleEdit = (salesReturn: SalesReturn) => {
    navigate(`/sales-returns/${salesReturn.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedSalesReturn) return;

    try {
      await deleteSalesReturn(selectedSalesReturn.id).unwrap();
      toast.success("Sales return deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedSalesReturn(null);
    } catch (error) {
      toast.error("Failed to delete sales return");
      console.error(error);
    }
  };

  const handleView = (salesReturn: SalesReturn) => {
    toast.info("View functionality coming soon");
  };

  const handleDeleteClick = (salesReturn: SalesReturn) => {
    setSelectedSalesReturn(salesReturn);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef[] = [
    {
      id: "returnNumber",
      header: "Return #",
      accessorKey: "returnNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">
          {row.returnNumber}
        </div>
      ),
    },
    {
      id: "returnDate",
      header: "Return Date",
      accessorKey: "returnDate",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        if (!row.returnDate) return <span className="text-muted-foreground">N/A</span>;
        const returnDate = new Date(row.returnDate);
        if (isNaN(returnDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        return (
          <div className="text-sm">
            {format(returnDate, "dd MMM yyyy")}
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
          <div className="font-medium">{row.customerName || "-"}</div>
          {row.customerId && (
            <div className="text-xs text-muted-foreground">{row.customerId}</div>
          )}
        </div>
      ),
    },
    {
      id: "invoice",
      header: "Invoice",
      accessorKey: "invoiceId",
      enableSorting: false,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.invoiceNumber || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      accessorKey: "total",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm space-y-0.5">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total:</span>
            <span className="font-medium">
              ₹{(row.total || 0).toLocaleString("en-IN")}
            </span>
          </div>
          {row.tax !== undefined && row.tax > 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Tax:</span>
              <span>₹{row.tax.toLocaleString("en-IN")}</span>
            </div>
          )}
          {row.subtotal !== undefined && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Subtotal:</span>
              <span>₹{row.subtotal.toLocaleString("en-IN")}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "items",
      header: "Items",
      accessorKey: "items",
      enableSorting: false,
      width: "80px",
      cell: (row) => (
        <div className="text-sm text-center">
          {Array.isArray(row.items) ? row.items.length : 0}
        </div>
      ),
    },
    {
      id: "reason",
      header: "Reason",
      accessorKey: "reason",
      enableSorting: false,
      enableFiltering: true,
      width: "150px",
      cell: (row) => (
        <div className="text-sm truncate max-w-[150px]" title={row.reason}>
          {row.reason || <span className="text-muted-foreground">N/A</span>}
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
        <Badge className={getStatusColor(row.status)}>
          {row.status || "Pending"}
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
        <div className="flex gap-1">
          {handleView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleView(row as SalesReturn)}
              title="View Sales Return"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {handleEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(row as SalesReturn)}
              title="Edit Sales Return"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as SalesReturn)}
            title="Delete Sales Return"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Sales Returns</h1>
          <p className="text-muted-foreground">
            Manage sales return transactions and customer refunds
          </p>
        </div>
        <Button onClick={() => navigate("/sales-returns/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Sales Return
        </Button>
      </div>

      <AdvancedDataTable
        data={salesReturns}
        columns={columns}
        pageSize={10}
        enablePagination
        enableSorting
        enableFiltering
        enableExport
        exportFileName="sales-returns-export"
        loading={isLoading}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the sales return "{selectedSalesReturn?.returnNumber}".
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedSalesReturn(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete} 
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
