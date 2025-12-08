import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus, Building2 } from "lucide-react";
import { useGetCompaniesQuery, useDeleteCompanyMutation } from "../api/companiesApi";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";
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
import type { Company } from "../types/companyTypes";

const getTypeBadgeColor = (type?: string) => {
  switch (type?.toLowerCase()) {
    case "manufacturing":
      return "bg-blue-100 text-blue-800";
    case "trading":
      return "bg-green-100 text-green-800";
    case "service":
      return "bg-purple-100 text-purple-800";
    case "retail":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (isActive?: boolean) => {
  return isActive
    ? "bg-green-100 text-green-800"
    : "bg-gray-100 text-gray-800";
};

export function Companies() {
  const navigate = useNavigate();
  const { data: companies = [], isLoading } = useGetCompaniesQuery();
  const [deleteCompany] = useDeleteCompanyMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const handleEdit = (company: Company) => {
    navigate(`/masters/companies/edit/${company.id}`);
  };

  const handleDelete = async () => {
    if (!selectedCompany) return;

    try {
      await deleteCompany(selectedCompany.id).unwrap();
      toast.success("Company deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedCompany(null);
    } catch (error) {
      toast.error("Failed to delete company");
      console.error("Error deleting company:", error);
    }
  };

  const handleDeleteClick = (company: Company) => {
    setSelectedCompany(company);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef<Company>[] = [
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
      header: "Company Name",
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "250px",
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
        { label: "Manufacturing", value: "Manufacturing" },
        { label: "Trading", value: "Trading" },
        { label: "Service", value: "Service" },
        { label: "Retail", value: "Retail" },
      ],
      width: "120px",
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
      id: "gstNumber",
      header: "GST Number",
      accessorKey: "gstNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => <div className="text-sm font-mono">{row.gstNumber || "-"}</div>,
    },
    {
      id: "contact",
      header: "Contact",
      accessorKey: "phone",
      enableSorting: false,
      enableFiltering: false,
      width: "150px",
      cell: (row) => (
        <div className="text-sm">
          <div>{row.phone}</div>
          <div className="text-muted-foreground">{row.email}</div>
        </div>
      ),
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
            onClick={() => handleEdit(row as Company)}
            title="Edit Company"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as Company)}
            title="Delete Company"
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
          <h1>Companies</h1>
          <p className="text-muted-foreground">
            Manage company master data and configurations
          </p>
        </div>
        <Button onClick={() => navigate("/masters/companies/create")}>
          <Plus className="mr-2 h-4 w-4" />
          New Company
        </Button>
      </div>

      <AdvancedDataTable
        data={companies}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search companies..."
        searchKeys={["name", "code", "city", "gstNumber"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete company{" "}
              <span className="font-semibold">{selectedCompany?.name}</span>.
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
