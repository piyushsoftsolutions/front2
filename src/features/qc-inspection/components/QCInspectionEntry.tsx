import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { QCInspectionForm } from "./QCInspectionForm";
import { toast } from "sonner@2.0.3";
import {
  useGetQCInspectionByIdQuery,
  useCreateQCInspectionMutation,
  useUpdateQCInspectionMutation,
} from "../api/qcInspectionApi";

export function QCInspectionEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: qcInspection, isLoading } = useGetQCInspectionByIdQuery(id!, {
    skip: !isEdit,
  });

  const [createQCInspection] = useCreateQCInspectionMutation();
  const [updateQCInspection] = useUpdateQCInspectionMutation();

  const handleSave = async (data: any) => {
    try {
      if (isEdit && id) {
        await updateQCInspection({ id, ...data }).unwrap();
        toast.success("QC Inspection updated successfully");
      } else {
        await createQCInspection(data).unwrap();
        toast.success("QC Inspection created successfully");
      }
      navigate("/qc-inspection");
    } catch (error) {
      toast.error("Failed to save QC inspection");
      console.error("Error saving QC inspection:", error);
    }
  };

  const handleCancel = () => {
    navigate("/qc-inspection");
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading QC inspection...</p>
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
          <h1>{isEdit ? "Edit QC Inspection" : "New QC Inspection"}</h1>
          <p className="text-muted-foreground">
            {isEdit ? "Update inspection details" : "Create a new quality control inspection"}
          </p>
        </div>
      </div>

      <QCInspectionForm
        qcInspection={qcInspection}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
