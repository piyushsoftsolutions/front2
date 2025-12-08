import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { DebitNoteForm } from "./DebitNoteForm";
import { toast } from "sonner@2.0.3";

// Mock data - will be replaced with API calls
const mockSuppliers = [
  { id: "SUP-001", name: "ABC Suppliers Ltd", email: "abc@suppliers.com" },
  { id: "SUP-002", name: "XYZ Materials Inc", email: "xyz@materials.com" },
  { id: "SUP-003", name: "Global Supplies Co", email: "info@globalsupplies.com" }
];

const mockProducts = [
  { id: "PROD-001", name: "Product A", code: "PA001", hsnCode: "1234", unit: "pcs", purchaseRate: 80, rate: 100, gstRate: 18 },
  { id: "PROD-002", name: "Product B", code: "PB002", hsnCode: "5678", unit: "kg", purchaseRate: 200, rate: 250, gstRate: 12 },
];

export function DebitNoteEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  // TODO: Replace with actual API call
  // const { data: debitNote, isLoading } = useGetDebitNoteByIdQuery(id!, {
  //   skip: !isEditMode,
  // });

  const debitNote = null; // Mock data - will come from API
  const isLoading = false;

  const handleSave = (debitNoteData: any) => {
    // TODO: Replace with actual API mutation
    // if (isEditMode) {
    //   updateDebitNote({ id, ...debitNoteData }).unwrap();
    // } else {
    //   createDebitNote(debitNoteData).unwrap();
    // }

    console.log('Saving Debit Note:', debitNoteData);
    toast.success(isEditMode ? 'Debit Note updated successfully!' : 'Debit Note created successfully!');
    navigate('/debit-credit-notes');
  };

  const handleCancel = () => {
    navigate('/debit-credit-notes');
  };

  if (isEditMode && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading debit note...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={handleCancel} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      <DebitNoteForm
        debitNote={debitNote}
        suppliers={mockSuppliers}
        products={mockProducts}
        onSave={handleSave}
      />
    </div>
  );
}
