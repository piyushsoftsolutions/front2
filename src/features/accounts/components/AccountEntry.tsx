import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { AccountForm } from './AccountForm';
import { toast } from 'sonner@2.0.3';
import { useGetAccountByIdQuery } from '../api/accountsApi';

interface AccountEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function AccountEntry({ onSave, onCancel }: AccountEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: account, isLoading } = useGetAccountByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    toast.success(isEdit ? 'Account updated successfully' : 'Account created successfully');
    navigate('/masters/accounts');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/masters/accounts');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading account...</p>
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
          <h1>{isEdit ? 'Edit Account' : 'New Account'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update account details' : 'Create a new account ledger'}
          </p>
        </div>
      </div>

      <AccountForm
        account={account}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}