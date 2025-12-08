import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PurchaseOrderForm } from "./PurchaseOrderForm";
import { toast } from "sonner@2.0.3";
import {
  useGetPurchaseOrderByIdQuery,
  useCreatePurchaseOrderMutation,
  useUpdatePurchaseOrderMutation,
} from "../api/purchaseOrdersApi";

export function PurchaseOrderEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: purchaseOrder, isLoading } = useGetPurchaseOrderByIdQuery(id!, {
    skip: !isEdit,
  });

  const [createPurchaseOrder] = useCreatePurchaseOrderMutation();
  const [updatePurchaseOrder] = useUpdatePurchaseOrderMutation();

  const handleSave = async (data: any) => {
    try {
      if (isEdit && id) {
        await updatePurchaseOrder({ id, ...data }).unwrap();
        toast.success("Purchase Order updated successfully");
      } else {
        await createPurchaseOrder(data).unwrap();
        toast.success("Purchase Order created successfully");
      }
      navigate("/purchase-orders");
    } catch (error) {
      toast.error("Failed to save purchase order");
      console.error("Error saving purchase order:", error);
    }
  };

  const handleCancel = () => {
    navigate("/purchase-orders");
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading purchase order...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={handleCancel}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>{isEdit ? "Edit Purchase Order" : "New Purchase Order"}</h1>
          <p className="text-muted-foreground">
            {isEdit ? "Update purchase order details" : "Create a new purchase order"}
          </p>
        </div>
      </div>

      <PurchaseOrderForm
        purchaseOrder={purchaseOrder}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
