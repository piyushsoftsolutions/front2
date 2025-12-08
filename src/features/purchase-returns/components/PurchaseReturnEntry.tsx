import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PurchaseReturnForm } from "./PurchaseReturnForm";
import { toast } from "sonner@2.0.3";
import {
  useGetPurchaseReturnByIdQuery,
  useCreatePurchaseReturnMutation,
  useUpdatePurchaseReturnMutation,
} from "../api/purchaseReturnsApi";

export function PurchaseReturnEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: purchaseReturn, isLoading } = useGetPurchaseReturnByIdQuery(id!, {
    skip: !isEdit,
  });

  const [createPurchaseReturn] = useCreatePurchaseReturnMutation();
  const [updatePurchaseReturn] = useUpdatePurchaseReturnMutation();

  const handleSave = async (data: any) => {
    try {
      if (isEdit && id) {
        await updatePurchaseReturn({ id, ...data }).unwrap();
        toast.success("Purchase Return updated successfully");
      } else {
        await createPurchaseReturn(data).unwrap();
        toast.success("Purchase Return created successfully");
      }
      navigate("/purchase-returns");
    } catch (error) {
      toast.error("Failed to save purchase return");
      console.error("Error saving purchase return:", error);
    }
  };

  const handleCancel = () => {
    navigate("/purchase-returns");
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading purchase return...</p>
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
          <h1>{isEdit ? "Edit Purchase Return" : "New Purchase Return"}</h1>
          <p className="text-muted-foreground">
            {isEdit ? "Update purchase return details" : "Create a new purchase return"}
          </p>
        </div>
      </div>

      <PurchaseReturnForm
        purchaseReturn={purchaseReturn}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
