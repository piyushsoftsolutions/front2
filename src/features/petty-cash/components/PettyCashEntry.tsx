import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { TraditionalHeader } from "../../../components/TraditionalHeader";
import { PettyCashForm } from "./PettyCashForm";
import { useGetPettyCashByIdQuery } from "../api/pettyCashApi";
import { Skeleton } from "../../../components/ui/skeleton";

export function PettyCashEntry() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = id !== "new";

  const { data: transaction, isLoading } = useGetPettyCashByIdQuery(id!, {
    skip: !isEditMode,
  });

  const handleSuccess = () => {
    navigate("/petty-cash");
  };

  const handleCancel = () => {
    navigate("/petty-cash");
  };

  if (isEditMode && isLoading) {
    return (
      <div className="space-y-6">
        <TraditionalHeader
          title="Petty Cash Book"
          subtitle="Loading transaction..."
        />
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title="Petty Cash Book"
        subtitle={
          isEditMode
            ? `Edit Transaction: ${transaction?.voucherNo}`
            : "Record new petty cash transaction"
        }
        actions={
          <Button variant="outline" onClick={() => navigate("/petty-cash")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to List
          </Button>
        }
      />

      <PettyCashForm
        transaction={isEditMode ? transaction : undefined}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}
