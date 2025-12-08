import { useNavigate, useParams } from "react-router-dom";
import { SalesOrderForm } from "./SalesOrderForm";
import { useGetSalesOrderByIdQuery, useCreateSalesOrderMutation, useUpdateSalesOrderMutation } from "../api/salesOrdersApi";
import { toast } from "sonner@2.0.3";
import type { SalesOrderFormData } from "../types/salesOrderTypes";

export function SalesOrderEntry() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const { data: salesOrder, isLoading } = useGetSalesOrderByIdQuery(id!, {
    skip: !id,
  });
  
  const [createSalesOrder, { isLoading: isCreating }] = useCreateSalesOrderMutation();
  const [updateSalesOrder, { isLoading: isUpdating }] = useUpdateSalesOrderMutation();

  const handleSave = async (data: SalesOrderFormData) => {
    try {
      if (id) {
        await updateSalesOrder({ id, data }).unwrap();
        toast.success("Sales order updated successfully");
      } else {
        await createSalesOrder(data).unwrap();
        toast.success("Sales order created successfully");
      }
      navigate("/sales-orders");
    } catch (error) {
      toast.error(id ? "Failed to update sales order" : "Failed to create sales order");
      console.error(error);
    }
  };

  const handleCancel = () => {
    navigate("/sales-orders");
  };

  if (id && isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <SalesOrderForm
        salesOrderId={id}
        initialData={salesOrder}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
