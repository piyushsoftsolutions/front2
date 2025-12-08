import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus, Printer } from "lucide-react";
import { format } from "date-fns";
import { useGetMaterialReceiptsQuery, useDeleteMaterialReceiptMutation } from "../api/materialReceiptApi";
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
import { MaterialReceiptPrint } from "../../../components/MaterialReceiptPrint";
import type { MaterialReceipt } from "../types/materialReceiptTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "bg-green-100 text-green-800";
    case "pending_qc":
      return "bg-yellow-100 text-yellow-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    case "draft":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function MaterialReceiptNote() {
  const navigate = useNavigate();
  const { data: materialReceipts = [], isLoading } = useGetMaterialReceiptsQuery();
  const [deleteMaterialReceipt] = useDeleteMaterialReceiptMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<MaterialReceipt | null>(null);
  const [printingReceipt, setPrintingReceipt] = useState<MaterialReceipt | null>(null);

  const handleEdit = (receipt: MaterialReceipt) => {
    navigate(`/material-receipt/${receipt.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedReceipt) return;

    try {
      await deleteMaterialReceipt(selectedReceipt.id).unwrap();
      toast.success("Material Receipt deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedReceipt(null);
    } catch (error) {
      toast.error("Failed to delete material receipt");
      console.error("Error deleting material receipt:", error);
    }
  };

  const handleDeleteClick = (receipt: MaterialReceipt) => {
    setSelectedReceipt(receipt);
    setDeleteDialogOpen(true);
  };

  const handlePrintClick = (receipt: MaterialReceipt) => {
    setPrintingReceipt(receipt);
  };

  const columns: ColumnDef<MaterialReceipt>[] = [
    {
      id: "mrnNumber",
      header: "MRN Number",
      accessorKey: "mrnNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="font-medium font-mono">{row.mrnNumber}</div>,
    },
    {
      id: "receiptDate",
      header: "Receipt Date",
      accessorKey: "receiptDate",
      enableSorting: true,
      enableFiltering: true,
      filterType: "date-range",
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.receiptDate ? format(new Date(row.receiptDate), "dd MMM yyyy") : "-"}
        </div>
      ),
    },
    {
      id: "poNumber",
      header: "PO Number",
      accessorKey: "poNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => <div className="text-sm font-mono">{row.poNumber || "-"}</div>,
    },
    {
      id: "supplierName",
      header: "Supplier",
      accessorKey: "supplierName",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => <div className="text-sm">{row.supplierName || "-"}</div>,
    },
    {
      id: "invoiceNumber",
      header: "Invoice",
      accessorKey: "invoiceNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => (
        <div>
          <div className="text-sm font-medium">{row.invoiceNumber}</div>
          {row.invoiceDate && (
            <div className="text-xs text-muted-foreground">
              {format(new Date(row.invoiceDate), "dd MMM yyyy")}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "warehouseLocation",
      header: "Warehouse",
      accessorKey: "warehouseLocation",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => (
        <div className="text-sm capitalize">
          {row.warehouseLocation?.replace("_", " ") || "-"}
        </div>
      ),
    },
    {
      id: "receivedBy",
      header: "Received By",
      accessorKey: "receivedBy",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="text-sm">{row.receivedBy || "-"}</div>,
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
        { label: "Draft", value: "draft" },
        { label: "Pending QC", value: "pending_qc" },
        { label: "Approved", value: "approved" },
        { label: "Rejected", value: "rejected" },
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
          {row.status !== "approved" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(row as MaterialReceipt)}
              title="Edit Material Receipt"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as MaterialReceipt)}
            title="Delete Material Receipt"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handlePrintClick(row as MaterialReceipt)}
            title="Print Material Receipt"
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
          <h1>Material Receipt Notes</h1>
          <p className="text-muted-foreground">
            Manage incoming material receipts and quality checks
          </p>
        </div>
        <Button onClick={() => navigate("/material-receipt/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New MRN
        </Button>
      </div>

      <AdvancedDataTable
        data={materialReceipts}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search material receipts..."
        searchKeys={["mrnNumber", "poNumber", "invoiceNumber", "supplierName"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete material receipt{" "}
              <span className="font-semibold">{selectedReceipt?.mrnNumber}</span>.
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

      {printingReceipt && (
        <MaterialReceiptPrint receipt={printingReceipt} onClose={() => setPrintingReceipt(null)} />
      )}
    </div>
  );
}