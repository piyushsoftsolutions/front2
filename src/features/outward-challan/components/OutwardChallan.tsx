import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus, Printer } from "lucide-react";
import { format } from "date-fns";
import { useGetOutwardChallansQuery, useDeleteOutwardChallanMutation } from "../api/outwardChallanApi";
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
import { DeliveryChallanPrint } from "../../../components/DeliveryChallanPrint";
import type { OutwardChallan } from "../types/outwardChallanTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "delivered":
      return "bg-green-100 text-green-800";
    case "dispatched":
      return "bg-purple-100 text-purple-800";
    case "in_transit":
      return "bg-blue-100 text-blue-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    case "draft":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function OutwardChallan() {
  const navigate = useNavigate();
  const { data: outwardChallans = [], isLoading } = useGetOutwardChallansQuery();
  const [deleteOutwardChallan] = useDeleteOutwardChallanMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedChallan, setSelectedChallan] = useState<OutwardChallan | null>(null);
  const [printingChallan, setPrintingChallan] = useState<OutwardChallan | null>(null);

  const handleEdit = (challan: OutwardChallan) => {
    navigate(`/outward-challan/${challan.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedChallan) return;

    try {
      await deleteOutwardChallan(selectedChallan.id).unwrap();
      toast.success("Outward Challan deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedChallan(null);
    } catch (error) {
      toast.error("Failed to delete outward challan");
      console.error("Error deleting outward challan:", error);
    }
  };

  const handleDeleteClick = (challan: OutwardChallan) => {
    setSelectedChallan(challan);
    setDeleteDialogOpen(true);
  };

  const handlePrintClick = (challan: OutwardChallan) => {
    setPrintingChallan(challan);
  };

  const columns: ColumnDef<OutwardChallan>[] = [
    {
      id: "challanNumber",
      header: "Challan Number",
      accessorKey: "challanNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="font-medium">{row.challanNumber}</div>,
    },
    {
      id: "challanDate",
      header: "Challan Date",
      accessorKey: "challanDate",
      enableSorting: true,
      enableFiltering: true,
      filterType: "date-range",
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.challanDate ? format(new Date(row.challanDate), "dd MMM yyyy") : "-"}
        </div>
      ),
    },
    {
      id: "salesOrderId",
      header: "SO Number",
      accessorKey: "salesOrderId",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => <div className="text-sm">{row.salesOrderId || "-"}</div>,
    },
    {
      id: "customerName",
      header: "Customer",
      accessorKey: "customerName",
      enableSorting: true,
      enableFiltering: true,
      width: "200px",
      cell: (row) => <div className="text-sm">{row.customerName || "-"}</div>,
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
        { label: "Dispatched", value: "dispatched" },
        { label: "In Transit", value: "in_transit" },
        { label: "Delivered", value: "delivered" },
        { label: "Cancelled", value: "cancelled" },
        { label: "Draft", value: "draft" },
      ],
      width: "120px",
      cell: (row) => (
        <Badge className={getStatusColor(row.status)}>
          {row.status?.replace("_", " ") || "Unknown"}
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
          {row.status !== "delivered" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(row as OutwardChallan)}
              title="Edit Outward Challan"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as OutwardChallan)}
            title="Delete Outward Challan"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handlePrintClick(row as OutwardChallan)}
            title="Print Outward Challan"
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
          <h1>Outward Challan</h1>
          <p className="text-muted-foreground">
            Manage delivery challans and shipments to customers
          </p>
        </div>
        <Button onClick={() => navigate("/outward-challan/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Challan
        </Button>
      </div>

      <AdvancedDataTable
        data={outwardChallans}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search outward challans..."
        searchKeys={["challanNumber", "customerName", "salesOrderId"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete outward challan{" "}
              <span className="font-semibold">{selectedChallan?.challanNumber}</span>.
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

      {printingChallan && (
        <DeliveryChallanPrint
          challan={printingChallan}
          onClose={() => setPrintingChallan(null)}
        />
      )}
    </div>
  );
}