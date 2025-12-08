import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus, Printer } from "lucide-react";
import { format } from "date-fns";
import { useGetPurchaseOrdersQuery, useDeletePurchaseOrderMutation } from "../api/purchaseOrdersApi";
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
import { PurchaseOrderPrint } from "../../../components/PurchaseOrderPrint";
import type { PurchaseOrder } from "../types/purchaseOrderTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "bg-green-100 text-green-800";
    case "received":
      return "bg-purple-100 text-purple-800";
    case "sent":
      return "bg-blue-100 text-blue-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "partial":
      return "bg-orange-100 text-orange-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    case "draft":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function PurchaseOrders() {
  const navigate = useNavigate();
  const { data: purchaseOrders = [], isLoading } = useGetPurchaseOrdersQuery();
  const [deletePurchaseOrder] = useDeletePurchaseOrderMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(null);
  const [printingOrder, setPrintingOrder] = useState<PurchaseOrder | null>(null);

  const handleEdit = (order: PurchaseOrder) => {
    navigate(`/purchase-orders/${order.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedOrder) return;

    try {
      await deletePurchaseOrder(selectedOrder.id).unwrap();
      toast.success("Purchase Order deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedOrder(null);
    } catch (error) {
      toast.error("Failed to delete purchase order");
      console.error("Error deleting purchase order:", error);
    }
  };

  const handleDeleteClick = (order: PurchaseOrder) => {
    setSelectedOrder(order);
    setDeleteDialogOpen(true);
  };

  const handlePrintClick = (order: PurchaseOrder) => {
    setPrintingOrder(order);
  };

  const columns: ColumnDef<PurchaseOrder>[] = [
    {
      id: "poNumber",
      header: "PO Number",
      accessorKey: "poNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="font-medium">{row.poNumber}</div>,
    },
    {
      id: "orderDate",
      header: "Order Date",
      accessorKey: "orderDate",
      enableSorting: true,
      enableFiltering: true,
      filterType: "date-range",
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.orderDate ? format(new Date(row.orderDate), "dd MMM yyyy") : "-"}
        </div>
      ),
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
      id: "expectedDate",
      header: "Expected Date",
      accessorKey: "expectedDate",
      enableSorting: true,
      enableFiltering: true,
      filterType: "date-range",
      width: "130px",
      cell: (row) => (
        <div className="text-sm">
          {row.expectedDate ? format(new Date(row.expectedDate), "dd MMM yyyy") : "-"}
        </div>
      ),
    },
    {
      id: "totalAmount",
      header: "Amount",
      accessorKey: "totalAmount",
      enableSorting: true,
      width: "130px",
      cell: (row) => (
        <div className="text-sm">
          ₹{row.totalAmount?.toLocaleString("en-IN", { minimumFractionDigits: 2 }) || "0.00"}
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
        { label: "Sent", value: "sent" },
        { label: "Received", value: "received" },
        { label: "Partial", value: "partial" },
        { label: "Rejected", value: "rejected" },
        { label: "Draft", value: "draft" },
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
          {row.status !== "received" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(row as PurchaseOrder)}
              title="Edit Purchase Order"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as PurchaseOrder)}
            title="Delete Purchase Order"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handlePrintClick(row as PurchaseOrder)}
            title="Print Purchase Order"
          >
            <Printer className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Purchase Orders</h1>
          <p className="text-muted-foreground">
            Manage purchase orders and supplier transactions
          </p>
        </div>
        <Button onClick={() => navigate("/purchase-orders/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Purchase Order
        </Button>
      </div>

      <AdvancedDataTable
        data={purchaseOrders}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search purchase orders..."
        searchKeys={["poNumber", "supplierName"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete purchase order{" "}
              <span className="font-semibold">{selectedOrder?.poNumber}</span>.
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

      {printingOrder && (
        <PurchaseOrderPrint
          order={printingOrder}
          onClose={() => setPrintingOrder(null)}
        />
      )}
    </div>
  );
}