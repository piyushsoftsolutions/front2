import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus } from "lucide-react";
import { format } from "date-fns";
import { useGetVehicleInsQuery, useDeleteVehicleInMutation } from "../api/vehicleInApi";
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
import type { VehicleIn } from "../types/vehicleInTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "completed":
      return "bg-green-100 text-green-800";
    case "in_premises":
      return "bg-blue-100 text-blue-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getPurposeLabel = (purpose: string) => {
  switch (purpose) {
    case "material_delivery":
      return "Material Delivery";
    case "material_return":
      return "Material Return";
    case "sample":
      return "Sample";
    case "other":
      return "Other";
    default:
      return purpose;
  }
};

export function VehicleIn() {
  const navigate = useNavigate();
  const { data: vehicleIns = [], isLoading } = useGetVehicleInsQuery();
  const [deleteVehicleIn] = useDeleteVehicleInMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<VehicleIn | null>(null);

  const handleEdit = (entry: VehicleIn) => {
    navigate(`/vehicle-in/${entry.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedEntry) return;

    try {
      await deleteVehicleIn(selectedEntry.id).unwrap();
      toast.success("Vehicle In entry deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedEntry(null);
    } catch (error) {
      toast.error("Failed to delete vehicle in entry");
      console.error("Error deleting vehicle in entry:", error);
    }
  };

  const handleDeleteClick = (entry: VehicleIn) => {
    setSelectedEntry(entry);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef<VehicleIn>[] = [
    {
      id: "entryNumber",
      header: "Entry Number",
      accessorKey: "entryNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "130px",
      cell: (row) => <div className="font-medium font-mono">{row.entryNumber}</div>,
    },
    {
      id: "entryDate",
      header: "Entry Date",
      accessorKey: "entryDate",
      enableSorting: true,
      enableFiltering: true,
      filterType: "date-range",
      width: "120px",
      cell: (row) => (
        <div>
          <div className="text-sm">
            {row.entryDate ? format(new Date(row.entryDate), "dd MMM yyyy") : "-"}
          </div>
          {row.entryTime && (
            <div className="text-xs text-muted-foreground">{row.entryTime}</div>
          )}
        </div>
      ),
    },
    {
      id: "vehicleNumber",
      header: "Vehicle Number",
      accessorKey: "vehicleNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => <div className="font-medium font-mono">{row.vehicleNumber}</div>,
    },
    {
      id: "driverName",
      header: "Driver",
      accessorKey: "driverName",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => (
        <div>
          <div className="text-sm">{row.driverName}</div>
          {row.driverPhone && (
            <div className="text-xs text-muted-foreground">{row.driverPhone}</div>
          )}
        </div>
      ),
    },
    {
      id: "transportCompany",
      header: "Transport",
      accessorKey: "transportCompany",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => <div className="text-sm">{row.transportCompany || "-"}</div>,
    },
    {
      id: "purpose",
      header: "Purpose",
      accessorKey: "purpose",
      enableSorting: true,
      enableFiltering: true,
      filterType: "select",
      filterOptions: [
        { label: "All Purposes", value: "" },
        { label: "Material Delivery", value: "material_delivery" },
        { label: "Material Return", value: "material_return" },
        { label: "Sample", value: "sample" },
        { label: "Other", value: "other" },
      ],
      width: "150px",
      cell: (row) => <div className="text-sm">{getPurposeLabel(row.purpose)}</div>,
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
        { label: "In Premises", value: "in_premises" },
        { label: "Completed", value: "completed" },
        { label: "Cancelled", value: "cancelled" },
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
          {row.status !== "completed" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(row as VehicleIn)}
              title="Edit Vehicle In"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as VehicleIn)}
            title="Delete Vehicle In"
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
          <h1>Vehicle In Register</h1>
          <p className="text-muted-foreground">
            Track incoming vehicle entries at the gate
          </p>
        </div>
        <Button onClick={() => navigate("/vehicle-in/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Entry
        </Button>
      </div>

      <AdvancedDataTable
        data={vehicleIns}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search vehicle entries..."
        searchKeys={["entryNumber", "vehicleNumber", "driverName"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete vehicle in entry{" "}
              <span className="font-semibold">{selectedEntry?.entryNumber}</span>.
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
