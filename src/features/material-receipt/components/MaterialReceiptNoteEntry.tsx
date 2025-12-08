import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { MaterialReceiptForm } from "./MaterialReceiptForm";
import { toast } from "sonner@2.0.3";
import {
  useGetMaterialReceiptByIdQuery,
  useCreateMaterialReceiptMutation,
  useUpdateMaterialReceiptMutation,
} from "../api/materialReceiptApi";

export function MaterialReceiptNoteEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: materialReceipt, isLoading } = useGetMaterialReceiptByIdQuery(id!, {
    skip: !isEdit,
  });

  const [createMaterialReceipt] = useCreateMaterialReceiptMutation();
  const [updateMaterialReceipt] = useUpdateMaterialReceiptMutation();

  const handleSave = async (data: any) => {
    try {
      if (isEdit && id) {
        await updateMaterialReceipt({ id, ...data }).unwrap();
        toast.success("Material Receipt updated successfully");
      } else {
        await createMaterialReceipt(data).unwrap();
        toast.success("Material Receipt created successfully");
      }
      navigate("/material-receipt");
    } catch (error) {
      toast.error("Failed to save material receipt");
      console.error("Error saving material receipt:", error);
    }
  };

  const handleCancel = () => {
    navigate("/material-receipt");
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading material receipt...</p>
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
          <h1>{isEdit ? "Edit Material Receipt" : "New Material Receipt"}</h1>
          <p className="text-muted-foreground">
            {isEdit ? "Update material receipt details" : "Create a new material receipt note"}
          </p>
        </div>
      </div>

      <MaterialReceiptForm
        materialReceipt={materialReceipt}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
