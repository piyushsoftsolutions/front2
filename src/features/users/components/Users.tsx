import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus, Lock, Unlock } from "lucide-react";
import { useGetUsersQuery, useDeleteUserMutation } from "../api/usersApi";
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
import type { User } from "../types/userTypes";

const getRoleBadgeColor = (role?: string) => {
  switch (role?.toLowerCase()) {
    case "admin":
    case "super_admin":
      return "bg-purple-100 text-purple-800";
    case "manager":
      return "bg-blue-100 text-blue-800";
    case "accountant":
      return "bg-green-100 text-green-800";
    case "user":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusColor = (isActive?: boolean) => {
  return isActive
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

export function Users() {
  const navigate = useNavigate();
  const { data: users = [], isLoading } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleEdit = (user: User) => {
    navigate(`/masters/users/edit/${user.id}`);
  };

  const handleDelete = async () => {
    if (!selectedUser) return;

    try {
      await deleteUser(selectedUser.id).unwrap();
      toast.success("User deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedUser(null);
    } catch (error) {
      toast.error("Failed to delete user");
      console.error("Error deleting user:", error);
    }
  };

  const handleDeleteClick = (user: User) => {
    setSelectedUser(user);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef<User>[] = [
    {
      id: "name",
      header: "Name",
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "200px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          <div className="text-sm text-muted-foreground">@{row.username}</div>
        </div>
      ),
    },
    {
      id: "email",
      header: "Email",
      accessorKey: "email",
      enableSorting: true,
      enableFiltering: true,
      width: "200px",
      cell: (row) => <div className="text-sm">{row.email}</div>,
    },
    {
      id: "role",
      header: "Role",
      accessorKey: "role",
      enableSorting: true,
      enableFiltering: true,
      filterType: "select",
      filterOptions: [
        { label: "All Roles", value: "" },
        { label: "Admin", value: "admin" },
        { label: "Manager", value: "manager" },
        { label: "Accountant", value: "accountant" },
        { label: "User", value: "user" },
      ],
      width: "120px",
      cell: (row) => (
        <Badge className={getRoleBadgeColor(row.role)}>
          {row.role || "User"}
        </Badge>
      ),
    },
    {
      id: "department",
      header: "Department",
      accessorKey: "department",
      enableSorting: true,
      enableFiltering: true,
      width: "150px",
      cell: (row) => <div className="text-sm">{row.department || "-"}</div>,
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
            onClick={() => handleEdit(row as User)}
            title="Edit User"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as User)}
            title="Delete User"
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
          <h1>Users</h1>
          <p className="text-muted-foreground">
            Manage system users and their permissions
          </p>
        </div>
        <Button onClick={() => navigate("/masters/users/create")}>
          <Plus className="mr-2 h-4 w-4" />
          New User
        </Button>
      </div>

      <AdvancedDataTable
        data={users}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search users..."
        searchKeys={["name", "username", "email", "role"]}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete user{" "}
              <span className="font-semibold">{selectedUser?.name}</span>.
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