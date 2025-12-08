import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus } from "lucide-react";
import { format } from "date-fns";
import { useGetQCInspectionsQuery, useDeleteQCInspectionMutation } from "../api/qcInspectionApi";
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
import type { QCInspection } from "../types/qcInspectionTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "bg-green-100 text-green-800";
    case "in_progress":
      return "bg-blue-100 text-blue-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    case "hold":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function QCInspection() {
  const navigate = useNavigate();
  const { data: qcInspections = [], isLoading } = useGetQCInspectionsQuery();
  const [deleteQCInspection] = useDeleteQCInspectionMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedInspection, setSelectedInspection] = useState<QCInspection | null>(null);

  const handleEdit = (inspection: QCInspection) => {
    navigate(`/qc-inspection/${inspection.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedInspection) return;

    try {
      await deleteQCInspection(selectedInspection.id).unwrap();
      toast.success("QC Inspection deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedInspection(null);
    } catch (error) {
      toast.error("Failed to delete QC inspection");
      console.error("Error deleting QC inspection:", error);
    }
  };

  const handleDeleteClick = (inspection: QCInspection) => {
    setSelectedInspection(inspection);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef<QCInspection>[] = [
    {
      id: "inspectionNumber",
      header: "Inspection #",
      accessorKey: "inspectionNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="font-medium font-mono">{row.inspectionNumber}</div>,
    },
    {
      id: "inspectionDate",
      header: "Inspection Date",
      accessorKey: "inspectionDate",
      enableSorting: true,
      enableFiltering: true,
      filterType: "date-range",
      width: "130px",
      cell: (row) => (
        <div className="text-sm">
          {row.inspectionDate ? format(new Date(row.inspectionDate), "dd MMM yyyy") : "-"}
        </div>
      ),
    },
    {
      id: "mrnNumber",
      header: "MRN #",
      accessorKey: "mrnNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "120px",
      cell: (row) => <div className="text-sm font-mono">{row.mrnNumber || "-"}</div>,
    },
    {
      id: "supplierName",
      header: "Supplier",
      accessorKey: "supplierName",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => <div className="text-sm">{row.supplierName || "-"}</div>,
    },
    {
      id: "productName",
      header: "Product",
      accessorKey: "productName",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => (
        <div>
          <div className="text-sm">{row.productName || "-"}</div>
          {row.batchNumber && (
            <div className="text-xs text-muted-foreground font-mono">
              Batch: {row.batchNumber}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "quantityInspected",
      header: "Qty Inspected",
      accessorKey: "quantityInspected",
      enableSorting: true,
      width: "110px",
      cell: (row) => <div className="text-sm text-right">{row.quantityInspected}</div>,
    },
    {
      id: "quantityApproved",
      header: "Approved",
      accessorKey: "quantityApproved",
      enableSorting: true,
      width: "100px",
      cell: (row) => (
        <div className="text-sm text-right text-green-600 font-medium">
          {row.quantityApproved}
        </div>
      ),
    },
    {
      id: "quantityRejected",
      header: "Rejected",
      accessorKey: "quantityRejected",
      enableSorting: true,
      width: "100px",
      cell: (row) => (
        <div className="text-sm text-right text-red-600 font-medium">
          {row.quantityRejected}
        </div>
      ),
    },
    {
      id: "inspectedBy",
      header: "Inspector",
      accessorKey: "inspectedBy",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="text-sm">{row.inspectedBy || "-"}</div>,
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
        { label: "In Progress", value: "in_progress" },
        { label: "Approved", value: "approved" },
        { label: "Rejected", value: "rejected" },
        { label: "Hold", value: "hold" },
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
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(row as QCInspection)}
            title="Edit QC Inspection"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as QCInspection)}
            title="Delete QC Inspection"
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
          <h1>QC Inspection</h1>
          <p className="text-muted-foreground">
            Quality control inspections for received materials
          </p>
        </div>
        <Button onClick={() => navigate("/qc-inspection/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Inspection
        </Button>
      </div>

      <AdvancedDataTable
        data={qcInspections}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search QC inspections..."
        searchKeys={["inspectionNumber", "mrnNumber", "productName", "batchNumber"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete QC inspection{" "}
              <span className="font-semibold">{selectedInspection?.inspectionNumber}</span>.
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
