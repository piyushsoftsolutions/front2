import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, Save } from 'lucide-react';
import { ExpenseForm } from './ExpenseForm';
import { toast } from 'sonner@2.0.3';

interface ExpenseEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function ExpenseEntry({ onSave, onCancel }: ExpenseEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const handleSave = (data: any) => {
    if (onSave) {
      onSave(data);
    } else {
      // Handle save via API
      console.log('Saving expense:', data);
      toast.success(isEdit ? 'Expense updated successfully' : 'Expense created successfully');
      navigate('/expenses');
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/expenses');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={handleCancel}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>{isEdit ? 'Edit Expense' : 'New Expense'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update expense details' : 'Create a new expense entry'}
          </p>
        </div>
      </div>

      {/* Form */}
      <ExpenseForm
        expenseId={id}
        onSubmit={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
