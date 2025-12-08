import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BankReconciliationTable } from './BankReconciliationTable';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { Button } from '../../../components/ui/button';
import { toast } from 'sonner@2.0.3';
import {
  useGetBankReconciliationsQuery,
  useDeleteBankReconciliationMutation,
} from '../api/bankReconciliationApi';
import { Plus, Upload, Download, RefreshCw } from 'lucide-react';
import { Skeleton } from '../../../components/ui/skeleton';

export function BankReconciliation() {
  const navigate = useNavigate();
  const { data: reconciliations = [], isLoading, refetch } = useGetBankReconciliationsQuery();
  const [deleteReconciliation] = useDeleteBankReconciliationMutation();

  const handleNew = () => {
    navigate('/bank-reconciliation/new');
  };

  const handleEdit = (id: string) => {
    navigate(`/bank-reconciliation/${id}`);
  };

  const handleView = (id: string) => {
    navigate(`/bank-reconciliation/${id}/view`);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteReconciliation(id).unwrap();
      toast.success('Bank reconciliation deleted successfully');
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete reconciliation');
    }
  };

  const handleImport = () => {
    toast.info('Import bank statement feature coming soon');
  };

  const handleExport = () => {
    toast.info('Export reconciliation feature coming soon');
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <TraditionalHeader
        title="Bank Reconciliation"
        subtitle="Match bank statements with book entries"
        actions={
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleImport}>
              <Upload className="h-4 w-4 mr-2" />
              Import Statement
            </Button>
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" onClick={() => refetch()}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button onClick={handleNew}>
              <Plus className="h-4 w-4 mr-2" />
              New Reconciliation
            </Button>
          </div>
        }
      />

      <BankReconciliationTable
        reconciliations={reconciliations}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />
    </div>
  );
}
