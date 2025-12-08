import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus } from "lucide-react";
import { format } from "date-fns";
import { useGetPurchaseReturnsQuery, useDeletePurchaseReturnMutation } from "../api/purchaseReturnsApi";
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
import type { PurchaseReturn } from "../types/purchaseReturnTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "bg-green-100 text-green-800";
    case "processed":
      return "bg-blue-100 text-blue-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function PurchaseReturns() {
  const navigate = useNavigate();
  const { data: purchaseReturns = [], isLoading } = useGetPurchaseReturnsQuery();
  const [deletePurchaseReturn] = useDeletePurchaseReturnMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState<PurchaseReturn | null>(null);

  const handleEdit = (purchaseReturn: PurchaseReturn) => {
    navigate(`/purchase-returns/${purchaseReturn.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedReturn) return;

    try {
      await deletePurchaseReturn(selectedReturn.id).unwrap();
      toast.success("Purchase Return deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedReturn(null);
    } catch (error) {
      toast.error("Failed to delete purchase return");
      console.error("Error deleting purchase return:", error);
    }
  };

  const handleDeleteClick = (purchaseReturn: PurchaseReturn) => {
    setSelectedReturn(purchaseReturn);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef<PurchaseReturn>[] = [
    {
      id: "returnNumber",
      header: "Return Number",
      accessorKey: "returnNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="font-medium">{row.returnNumber}</div>,
    },
    {
      id: "returnDate",
      header: "Return Date",
      accessorKey: "returnDate",
      enableSorting: true,
      enableFiltering: true,
      filterType: "date-range",
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.returnDate ? format(new Date(row.returnDate), "dd MMM yyyy") : "-"}
        </div>
      ),
    },
    {
      id: "purchaseOrderId",
      header: "PO Number",
      accessorKey: "purchaseOrderId",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => <div className="text-sm">{row.purchaseOrderId || "-"}</div>,
    },
    {
      id: "supplierName",
      header: "Supplier",
      accessorKey: "supplierName",
      enableSorting: true,
      enableFiltering: true,
      width: "200px",
      cell: (row) => <div className="text-sm">{row.supplierName || "-"}</div>,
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
          {row.reason || "-"}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      enableSorting: true,
      enableFiltering: true,
      filterType: "select",
      filterOptions: [
        { label: "All Statuses", value: "" },
        { label: "Pending", value: "pending" },
        { label: "Approved", value: "approved" },
        { label: "Processed", value: "processed" },
        { label: "Rejected", value: "rejected" },
      ],
      width: "120px",
      cell: (row) => (
        <Badge className={getStatusColor(row.status)}>
          {row.status || "Unknown"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      accessorKey: "id",
      enableSorting: false,
      width: "100px",
      cell: (row) => (
        <div className="flex items-center gap-2">
          {row.status !== "processed" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(row as PurchaseReturn)}
              title="Edit Purchase Return"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as PurchaseReturn)}
            title="Delete Purchase Return"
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
          <h1>Purchase Returns</h1>
          <p className="text-muted-foreground">
            Manage purchase return transactions and supplier refunds
          </p>
        </div>
        <Button onClick={() => navigate("/purchase-returns/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Purchase Return
        </Button>
      </div>

      <AdvancedDataTable
        data={purchaseReturns}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search purchase returns..."
        searchKeys={["returnNumber", "supplierName", "purchaseOrderId"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete purchase return{" "}
              <span className="font-semibold">{selectedReturn?.returnNumber}</span>.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
