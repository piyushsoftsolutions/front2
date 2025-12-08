import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { VehicleInForm } from "./VehicleInForm";
import { toast } from "sonner@2.0.3";
import {
  useGetVehicleInByIdQuery,
  useCreateVehicleInMutation,
  useUpdateVehicleInMutation,
} from "../api/vehicleInApi";

export function VehicleInEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: vehicleIn, isLoading } = useGetVehicleInByIdQuery(id!, {
    skip: !isEdit,
  });

  const [createVehicleIn] = useCreateVehicleInMutation();
  const [updateVehicleIn] = useUpdateVehicleInMutation();

  const handleSave = async (data: any) => {
    try {
      if (isEdit && id) {
        await updateVehicleIn({ id, ...data }).unwrap();
        toast.success("Vehicle In entry updated successfully");
      } else {
        await createVehicleIn(data).unwrap();
        toast.success("Vehicle In entry created successfully");
      }
      navigate("/vehicle-in");
    } catch (error) {
      toast.error("Failed to save vehicle in entry");
      console.error("Error saving vehicle in entry:", error);
    }
  };

  const handleCancel = () => {
    navigate("/vehicle-in");
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading vehicle entry...</p>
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
          <h1>{isEdit ? "Edit Vehicle In Entry" : "New Vehicle In Entry"}</h1>
          <p className="text-muted-foreground">
            {isEdit ? "Update vehicle entry details" : "Record a new vehicle entry"}
          </p>
        </div>
      </div>

      <VehicleInForm
        vehicleIn={vehicleIn}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
