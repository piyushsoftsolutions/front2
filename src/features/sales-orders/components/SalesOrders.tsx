import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Eye, Plus, Printer, Scissors } from "lucide-react";
import { format } from "date-fns";
import { useGetSalesOrdersQuery, useDeleteSalesOrderMutation, useUpdateSalesOrderMutation } from "../api/salesOrdersApi";
import { useCreateCuttingPlanMutation } from "../../../features/garment-production/api/garmentProductionApi";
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
import { SalesOrderPrint } from "../../../components/SalesOrderPrint";
import { GenerateProductionDialog } from "./GenerateProductionDialog";
import type { SalesOrder, GarmentOrderDetail } from "../types/salesOrderTypes";
import type { CuttingPlan } from "../../../features/garment-production/types/garmentTypes";

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "draft":
      return "bg-gray-100 text-gray-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "confirmed":
      return "bg-blue-100 text-blue-800";
    case "approved":
      return "bg-green-100 text-green-800";
    case "fulfilled":
      return "bg-green-100 text-green-800";
    case "completed":
      return "bg-green-100 text-green-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export function SalesOrders() {
  const navigate = useNavigate();
  const { data: salesOrders = [], isLoading } = useGetSalesOrdersQuery();
  const [deleteSalesOrder] = useDeleteSalesOrderMutation();
  const [updateSalesOrder] = useUpdateSalesOrderMutation();
  const [createCuttingPlan] = useCreateCuttingPlanMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedSalesOrder, setSelectedSalesOrder] = useState<SalesOrder | null>(null);
  const [printingSalesOrder, setPrintingSalesOrder] = useState<SalesOrder | null>(null);
  const [productionDialogOpen, setProductionDialogOpen] = useState(false);
  const [selectedOrderForProduction, setSelectedOrderForProduction] = useState<SalesOrder | null>(null);

  const handleEdit = (salesOrder: SalesOrder) => {
    navigate(`/sales-orders/entry/${salesOrder.id}`);
  };

  const handleDelete = async () => {
    if (!selectedSalesOrder) return;

    try {
      await deleteSalesOrder(selectedSalesOrder.id).unwrap();
      toast.success("Sales order deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedSalesOrder(null);
    } catch (error) {
      toast.error("Failed to delete sales order");
      console.error(error);
    }
  };

  const handleView = (salesOrder: SalesOrder) => {
    toast.info("View functionality coming soon");
  };

  const handleDeleteClick = (salesOrder: SalesOrder) => {
    setSelectedSalesOrder(salesOrder);
    setDeleteDialogOpen(true);
  };

  const handlePrintClick = (salesOrder: SalesOrder) => {
    setPrintingSalesOrder(salesOrder);
  };

  const handleGenerateProductionClick = (salesOrder: SalesOrder) => {
    setSelectedOrderForProduction(salesOrder);
    setProductionDialogOpen(true);
  };

  const handleGenerateProduction = async (cuttingPlans: Partial<CuttingPlan>[], garmentDetails: GarmentOrderDetail[]) => {
    if (!selectedOrderForProduction) return;

    try {
      // Create all cutting plans
      for (const plan of cuttingPlans) {
        await createCuttingPlan(plan as CuttingPlan).unwrap();
      }

      // Update sales order with garment details and production tracking
      const updatedOrder: SalesOrder = {
        ...selectedOrderForProduction,
        isGarmentOrder: true,
        garmentDetails,
        productionTracking: {
          salesOrderId: selectedOrderForProduction.id,
          salesOrderNumber: selectedOrderForProduction.orderNumber,
          cuttingPlanIds: cuttingPlans.map(cp => cp.id || ''),
          productionOperationIds: [],
          totalOrdered: garmentDetails.reduce((sum, d) => sum + d.totalQuantity, 0),
          totalPlanned: garmentDetails.reduce((sum, d) => sum + d.totalQuantity, 0),
          totalProduced: 0,
          productionStatus: 'planned',
          completionPercentage: 0,
        },
      };

      await updateSalesOrder(updatedOrder).unwrap();
      
      toast.success(`Successfully created ${cuttingPlans.length} cutting plan(s) from sales order!`);
      setProductionDialogOpen(false);
      setSelectedOrderForProduction(null);
      
      // Navigate to garment production
      setTimeout(() => {
        navigate('/garment-production');
      }, 1000);
    } catch (error) {
      toast.error("Failed to generate production from sales order");
      console.error(error);
    }
  };

  const columns: ColumnDef[] = [
    {
      id: "orderNumber",
      header: "Order #",
      accessorKey: "orderNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">
          {row.orderNumber}
        </div>
      ),
    },
    {
      id: "orderDate",
      header: "Order Date",
      accessorKey: "orderDate",
      enableSorting: true,
      width: "120px",
      cell: (row) => {
        if (!row.orderDate) return <span className="text-muted-foreground">N/A</span>;
        const orderDate = new Date(row.orderDate);
        if (isNaN(orderDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        return (
          <div className="text-sm">
            {format(orderDate, "dd MMM yyyy")}
          </div>
        );
      },
    },
    {
      id: "deliveryDate",
      header: "Delivery Date",
      accessorKey: "deliveryDate",
      enableSorting: true,
      width: "130px",
      cell: (row) => {
        if (!row.deliveryDate) return <span className="text-muted-foreground">N/A</span>;
        const deliveryDate = new Date(row.deliveryDate);
        if (isNaN(deliveryDate.getTime())) return <span className="text-muted-foreground">Invalid</span>;
        const today = new Date();
        const isPastDue = deliveryDate < today && row.status?.toLowerCase() !== "fulfilled" && row.status?.toLowerCase() !== "completed";
        return (
          <div className={`text-sm ${isPastDue ? "text-destructive" : ""}`}>
            {format(deliveryDate, "dd MMM yyyy")}
          </div>
        );
      },
    },
    {
      id: "customer",
      header: "Customer",
      accessorKey: "customerName",
      enableSorting: true,
      enableFiltering: true,
      width: "180px",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.customerName || "-"}</div>
          {row.customerId && (
            <div className="text-xs text-muted-foreground">{row.customerId}</div>
          )}
        </div>
      ),
    },
    {
      id: "amount",
      header: "Amount",
      accessorKey: "total",
      enableSorting: true,
      width: "140px",
      cell: (row) => (
        <div className="text-sm space-y-0.5">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total:</span>
            <span className="font-medium">
              ₹{(row.total || 0).toLocaleString("en-IN")}
            </span>
          </div>
          {row.totalTax !== undefined && row.totalTax > 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Tax:</span>
              <span>₹{row.totalTax.toLocaleString("en-IN")}</span>
            </div>
          )}
          {row.totalDiscount !== undefined && row.totalDiscount > 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Disc:</span>
              <span>-₹{row.totalDiscount.toLocaleString("en-IN")}</span>
            </div>
          )}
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
      id: "paymentTerms",
      header: "Payment",
      accessorKey: "paymentTerms",
      enableSorting: true,
      width: "100px",
      cell: (row) => (
        <div className="text-sm">
          {row.paymentTerms ? `Net ${row.paymentTerms}` : "-"}
        </div>
      ),
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      enableSorting: true,
      enableFiltering: true,
      width: "110px",
      cell: (row) => (
        <Badge className={getStatusColor(row.status)}>
          {row.status || "Draft"}
        </Badge>
      ),
    },
    {
      id: "reference",
      header: "Reference",
      accessorKey: "reference",
      enableSorting: false,
      enableFiltering: true,
      width: "120px",
      cell: (row) => (
        <div className="text-sm">
          {row.reference || <span className="text-muted-foreground">N/A</span>}
        </div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      accessorKey: "",
      enableSorting: false,
      width: "140px",
      cell: (row) => (
        <div className="flex gap-1">
          {handleView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleView(row as SalesOrder)}
              title="View Sales Order"
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
          {handleEdit && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEdit(row as SalesOrder)}
              title="Edit Sales Order"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as SalesOrder)}
            title="Delete Sales Order"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handlePrintClick(row as SalesOrder)}
            title="Print Sales Order"
          >
            <Printer className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleGenerateProductionClick(row as SalesOrder)}
            title="Generate Garment Production"
            className="text-blue-600 hover:text-blue-700"
          >
            <Scissors className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Sales Orders</h1>
          <p className="text-muted-foreground">
            Manage your sales orders and customer commitments
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => navigate("/sales-orders/to-invoice")}
            className="bg-orange-50 border-orange-200 hover:bg-orange-100"
          >
            <Printer className="mr-2 h-4 w-4" />
            Create Invoices
          </Button>
          <Button onClick={() => navigate("/sales-orders/entry")}>
            <Plus className="mr-2 h-4 w-4" />
            New Sales Order
          </Button>
        </div>
      </div>

      <AdvancedDataTable
        data={salesOrders}
        columns={columns}
        pageSize={10}
        enablePagination
        enableSorting
        enableFiltering
        enableExport
        exportFileName="sales-orders-export"
        loading={isLoading}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the sales order "{selectedSalesOrder?.orderNumber}".
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedSalesOrder(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete} 
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {printingSalesOrder && (
        <SalesOrderPrint
          order={printingSalesOrder}
          onClose={() => setPrintingSalesOrder(null)}
        />
      )}

      {productionDialogOpen && selectedOrderForProduction && (
        <GenerateProductionDialog
          open={productionDialogOpen}
          salesOrder={selectedOrderForProduction}
          onClose={() => setProductionDialogOpen(false)}
          onGenerate={handleGenerateProduction}
        />
      )}
    </div>
  );
}