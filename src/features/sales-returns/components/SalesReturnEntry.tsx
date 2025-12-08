import { useNavigate, useParams } from "react-router-dom";
import { SalesReturnForm } from "./SalesReturnForm";
import { useGetSalesReturnByIdQuery, useCreateSalesReturnMutation, useUpdateSalesReturnMutation } from "../api/salesReturnsApi";
import { toast } from "sonner@2.0.3";
import type { SalesReturnFormData } from "../types/salesReturnTypes";

export function SalesReturnEntry() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const { data: salesReturn, isLoading } = useGetSalesReturnByIdQuery(id!, {
    skip: !id,
  });
  
  const [createSalesReturn, { isLoading: isCreating }] = useCreateSalesReturnMutation();
  const [updateSalesReturn, { isLoading: isUpdating }] = useUpdateSalesReturnMutation();

  const handleSave = async (data: SalesReturnFormData) => {
    try {
      if (id) {
        await updateSalesReturn({ id, data }).unwrap();
        toast.success("Sales return updated successfully");
      } else {
        await createSalesReturn(data).unwrap();
        toast.success("Sales return created successfully");
      }
      navigate("/sales-returns");
    } catch (error) {
      toast.error(id ? "Failed to update sales return" : "Failed to create sales return");
      console.error(error);
    }
  };

  const handleCancel = () => {
    navigate("/sales-returns");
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
      <SalesReturnForm
        salesReturnId={id}
        initialData={salesReturn}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
