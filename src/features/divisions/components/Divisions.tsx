import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus, Building } from "lucide-react";
import { useGetDivisionsQuery, useDeleteDivisionMutation } from "../api/divisionsApi";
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
import type { Division } from "../types/divisionTypes";

const getTypeBadgeColor = (type?: string) => {
  switch (type?.toLowerCase()) {
    case "head office":
      return "bg-purple-100 text-purple-800";
    case "branch office":
      return "bg-blue-100 text-blue-800";
    case "warehouse":
      return "bg-green-100 text-green-800";
    case "sales office":
      return "bg-orange-100 text-orange-800";
    case "factory":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (isActive?: boolean) => {
  return isActive
    ? "bg-green-100 text-green-800"
    : "bg-gray-100 text-gray-800";
};

export function Divisions() {
  const navigate = useNavigate();
  const { data: divisions = [], isLoading } = useGetDivisionsQuery();
  const [deleteDivision] = useDeleteDivisionMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDivision, setSelectedDivision] = useState<Division | null>(null);

  const handleEdit = (division: Division) => {
    navigate(`/masters/divisions/${division.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedDivision) return;

    try {
      await deleteDivision(selectedDivision.id).unwrap();
      toast.success("Division deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedDivision(null);
    } catch (error) {
      toast.error("Failed to delete division");
      console.error("Error deleting division:", error);
    }
  };

  const handleDeleteClick = (division: Division) => {
    setSelectedDivision(division);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef<Division>[] = [
    {
      id: "code",
      header: "Code",
      accessorKey: "code",
      enableSorting: true,
      enableFiltering: true,
      width: "100px",
      cell: (row) => <div className="font-medium">{row.code}</div>,
    },
    {
      id: "name",
      header: "Division Name",
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "200px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          <div className="text-sm text-muted-foreground">{row.displayName}</div>
        </div>
      ),
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      enableSorting: true,
      enableFiltering: true,
      filterType: "select",
      filterOptions: [
        { label: "All Types", value: "" },
        { label: "Head Office", value: "Head Office" },
        { label: "Branch Office", value: "Branch Office" },
        { label: "Warehouse", value: "Warehouse" },
        { label: "Sales Office", value: "Sales Office" },
        { label: "Factory", value: "Factory" },
      ],
      width: "140px",
      cell: (row) => (
        <Badge className={getTypeBadgeColor(row.type)}>
          {row.type || "N/A"}
        </Badge>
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
          {row.city}, {row.state}
        </div>
      ),
    },
    {
      id: "incharge",
      header: "Incharge",
      accessorKey: "incharge",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => <div className="text-sm">{row.incharge || "-"}</div>,
    },
    {
      id: "phone",
      header: "Phone",
      accessorKey: "phone",
      enableSorting: false,
      enableFiltering: false,
      width: "130px",
      cell: (row) => <div className="text-sm">{row.phone || "-"}</div>,
    },
    {
      id: "isActive",
      header: "Status",
      accessorKey: "isActive",
      enableSorting: true,
      enableFiltering: true,
      filterType: "select",
      filterOptions: [
        { label: "All Statuses", value: "" },
        { label: "Active", value: "true" },
        { label: "Inactive", value: "false" },
      ],
      width: "100px",
      cell: (row) => (
        <Badge className={getStatusColor(row.isActive)}>
          {row.isActive ? "Active" : "Inactive"}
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
            onClick={() => handleEdit(row as Division)}
            title="Edit Division"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as Division)}
            title="Delete Division"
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
          <h1>Divisions</h1>
          <p className="text-muted-foreground">
            Manage division and branch offices
          </p>
        </div>
        <Button onClick={() => navigate("/masters/divisions/create")}>
          <Plus className="mr-2 h-4 w-4" />
          New Division
        </Button>
      </div>

      <AdvancedDataTable
        data={divisions}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search divisions..."
        searchKeys={["name", "code", "city", "incharge"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete division{" "}
              <span className="font-semibold">{selectedDivision?.name}</span>.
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
