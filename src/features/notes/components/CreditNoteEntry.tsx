import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { CreditNoteForm } from "./CreditNoteForm";
import { toast } from "sonner@2.0.3";

// Mock data - will be replaced with API calls
const mockCustomers = [
  { id: "CUST-001", name: "ABC Corp", email: "abc@corp.com" },
  { id: "CUST-002", name: "XYZ Ltd", email: "xyz@ltd.com" },
  { id: "CUST-003", name: "Tech Solutions Inc", email: "info@techsol.com" }
];

const mockProducts = [
  { id: "PROD-001", name: "Product A", code: "PA001", hsnCode: "1234", unit: "pcs", saleRate: 100, gstRate: 18 },
  { id: "PROD-002", name: "Product B", code: "PB002", hsnCode: "5678", unit: "kg", saleRate: 250, gstRate: 12 },
];

export function CreditNoteEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  // TODO: Replace with actual API call
  // const { data: creditNote, isLoading } = useGetCreditNoteByIdQuery(id!, {
  //   skip: !isEditMode,
  // });

  const creditNote = null; // Mock data - will come from API
  const isLoading = false;

  const handleSave = (creditNoteData: any) => {
    // TODO: Replace with actual API mutation
    // if (isEditMode) {
    //   updateCreditNote({ id, ...creditNoteData }).unwrap();
    // } else {
    //   createCreditNote(creditNoteData).unwrap();
    // }

    console.log('Saving Credit Note:', creditNoteData);
    toast.success(isEditMode ? 'Credit Note updated successfully!' : 'Credit Note created successfully!');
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
            <p className="text-muted-foreground">Loading credit note...</p>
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

      <CreditNoteForm
        creditNote={creditNote}
        customers={mockCustomers}
        products={mockProducts}
        onSave={handleSave}
      />
    </div>
  );
}
