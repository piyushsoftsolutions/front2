import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye } from "lucide-react";
import { format } from "date-fns";
import type { Truck } from "../types/truckTypes";

interface TrucksTableProps {
  trucks: Truck[];
  onEdit?: (truck: Truck) => void;
  onDelete?: (truckId: string) => void;
  onView?: (truck: Truck) => void;
  isLoading?: boolean;
}

const getStatusColor = (isActive?: boolean) => {
  return isActive !== false
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
};

const getExpiryColor = (expiryDate?: string) => {
  if (!expiryDate) return "text-muted-foreground";
  
  const today = new Date();
  const expiry = new Date(expiryDate);
  const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysUntilExpiry < 0) return "text-red-600"; // Expired
  if (daysUntilExpiry < 30) return "text-orange-600"; // Expiring soon
  return "text-green-600"; // Valid
};

export function TrucksTable({
  trucks,
  onEdit,
  onDelete,
  onView,
  isLoading = false,
}: TrucksTableProps) {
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
      id: "vehicleNumber",
      header: "Vehicle Number",
      accessorKey: "registrationNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono font-medium">{row.registrationNumber}</div>
      ),
    },
    {
      id: "vehicleType",
      header: "Vehicle Type",
      accessorKey: "vehicleType",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <Badge variant="outline" className="capitalize">
          {row.vehicleType || "N/A"}
        </Badge>
      ),
    },
    {
      id: "owner",
      header: "Owner",
      accessorKey: "ownerName",
      enableSorting: true,
      enableFiltering: true,
      width: "160px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.ownerName || "N/A"}</div>
          {row.ownerPhone && (
            <div className="text-xs text-muted-foreground">
              {row.ownerPhone}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "driver",
      header: "Driver",
      accessorKey: "driverName",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div className="text-sm">
          <div>{row.driverName || "N/A"}</div>
          {row.driverMobile && (
            <div className="text-muted-foreground">{row.driverMobile}</div>
          )}
        </div>
      ),
    },
    {
      id: "capacity",
      header: "Capacity",
      accessorKey: "capacity",
      enableSorting: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm font-medium">
          {row.capacity ? (
            `${row.capacity} ${row.capacityUnit || "Ton"}`
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "insurance",
      header: "Insurance",
      accessorKey: "insuranceExpiry",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm">
          {row.insuranceExpiry ? (
            <>
              <div className={getExpiryColor(row.insuranceExpiry)}>
                {format(new Date(row.insuranceExpiry), "dd MMM yyyy")}
              </div>
              {row.insuranceNumber && (
                <div className="text-xs text-muted-foreground truncate max-w-[120px]">
                  {row.insuranceNumber}
                </div>
              )}
            </>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "puc",
      header: "PUC",
      accessorKey: "pucExpiry",
      enableSorting: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.pucExpiry ? (
            <div className={getExpiryColor(row.pucExpiry)}>
              {format(new Date(row.pucExpiry), "dd MMM yyyy")}
            </div>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "permit",
      header: "Permit",
      accessorKey: "permitNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm">
          {row.permitNumber ? (
            <div className="font-mono text-xs">{row.permitNumber}</div>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "fitness",
      header: "Fitness Expiry",
      accessorKey: "fitnessExpiry",
      enableSorting: true,
      width: "130px",
      cell: (row) => (
        <div className="text-sm">
          {row.fitnessExpiry ? (
            <div className={getExpiryColor(row.fitnessExpiry)}>
              {format(new Date(row.fitnessExpiry), "dd MMM yyyy")}
            </div>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "lastService",
      header: "Last Service",
      accessorKey: "lastServiceDate",
      enableSorting: true,
      width: "130px",
      cell: (row) => (
        <div className="text-sm">
          {row.lastServiceDate ? (
            <div className="text-muted-foreground">
              {format(new Date(row.lastServiceDate), "dd MMM yyyy")}
            </div>
          ) : (
            <span className="text-muted-foreground">N/A</span>
          )}
        </div>
      ),
    },
    {
      id: "transport",
      header: "Transport Vendor",
      accessorKey: "transportVendorId",
      enableSorting: false,
      enableFiltering: true,
      width: "150px",
      cell: (row) => (
        <div className="text-sm">
          {row.transportVendorId || <span className="text-muted-foreground">N/A</span>}
        </div>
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
              onClick={() => onView(row as Truck)}
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(row as Truck)}
              title="Edit Vehicle"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(row.id)}
              title="Delete Vehicle"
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
      data={trucks}
      columns={columns}
      pageSize={10}
      enablePagination
      enableSorting
      enableFiltering
      enableExport
      exportFileName="trucks-export"
      loading={isLoading}
    />
  );
}