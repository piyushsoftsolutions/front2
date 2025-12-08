import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { OutwardChallanForm } from "./OutwardChallanForm";
import { toast } from "sonner@2.0.3";
import {
  useGetOutwardChallanByIdQuery,
  useCreateOutwardChallanMutation,
  useUpdateOutwardChallanMutation,
} from "../api/outwardChallanApi";

export function OutwardChallanEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: challan, isLoading } = useGetOutwardChallanByIdQuery(id!, {
    skip: !isEdit,
  });

  const [createOutwardChallan] = useCreateOutwardChallanMutation();
  const [updateOutwardChallan] = useUpdateOutwardChallanMutation();

  const handleSave = async (data: any) => {
    try {
      if (isEdit && id) {
        await updateOutwardChallan({ id, ...data }).unwrap();
        toast.success("Outward Challan updated successfully");
      } else {
        await createOutwardChallan(data).unwrap();
        toast.success("Outward Challan created successfully");
      }
      navigate("/outward-challan");
    } catch (error) {
      toast.error("Failed to save outward challan");
      console.error("Error saving outward challan:", error);
    }
  };

  const handleCancel = () => {
    navigate("/outward-challan");
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading challan...</p>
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
          <h1>{isEdit ? "Edit Outward Challan" : "New Outward Challan"}</h1>
          <p className="text-muted-foreground">
            Delivery challan for goods dispatch
          </p>
        </div>
      </div>

      <OutwardChallanForm
        challan={challan}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
