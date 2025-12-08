import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import type { Group } from "../types/groupTypes";

interface GroupsTableProps {
  groups: Group[];
  onEdit?: (group: Group) => void;
  onDelete?: (groupId: string) => void;
  onView?: (group: Group) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

const getTypeColor = (type?: string) => {
  switch (type) {
    case "Assets":
      return "bg-blue-100 text-blue-800";
    case "Liabilities":
      return "bg-orange-100 text-orange-800";
    case "Income":
      return "bg-green-100 text-green-800";
    case "Expenses":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function GroupsTable({
  groups,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: GroupsTableProps) {
  const columns: ColumnDef[] = [
    {
      id: "code",
      header: "Code",
      accessorKey: "code",
      enableSorting: true,
      enableFiltering: true,
      width: "100px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">{row.code}</div>
      ),
    },
    {
      id: "name",
      header: "Group Name",
      accessorKey: "name",
      enableSorting: true,
      enableFiltering: true,
      width: "220px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          {row.description && (
            <div className="text-xs text-muted-foreground truncate max-w-[200px]">
              {row.description}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <Badge className={getTypeColor(row.type)}>
          {row.type || "N/A"}
        </Badge>
      ),
    },
    {
      id: "parentGroup",
      header: "Parent Group",
      accessorKey: "parentGroup",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div className="text-sm">
          {row.parentGroup || <span className="text-muted-foreground">Root Group</span>}
        </div>
      ),
    },
    {
      id: "nature",
      header: "Nature",
      accessorKey: "nature",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm font-medium">
          {row.nature || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "affectsGrossProfit",
      header: "Affects Gross Profit",
      accessorKey: "affectsGrossProfit",
      enableSorting: true,
      width: "150px",
      cell: (row) => (
        <Badge variant={row.affectsGrossProfit ? "default" : "outline"}>
          {row.affectsGrossProfit ? "Yes" : "No"}
        </Badge>
      ),
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "isActive",
      enableSorting: true,
      enableFiltering: true,
      width: "100px",
      cell: (row) => (
        <Badge className={getStatusColor(row.isActive)}>
          {row.isActive !== false ? "Active" : "Inactive"}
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
        <div className="flex gap-2">
          {onView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onView(row as Group)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Group)}
              title="Edit Group"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Group"
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <AdvancedDataTable
      data={groups}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="groups-export"
      loading={isLoading}
    />
  );
}
