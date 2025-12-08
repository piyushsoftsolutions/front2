import { useState } from 'react';
import { AdvancedDataTable, ColumnDef } from '../../../components/AdvancedDataTable';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Edit, Trash2, Eye, CheckCircle, XCircle } from 'lucide-react';
import type { BankReconciliation } from '../types/bankReconciliationTypes';

interface BankReconciliationTableProps {
  reconciliations: BankReconciliation[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export function BankReconciliationTable({
  reconciliations,
  onEdit,
  onDelete,
  onView,
}: BankReconciliationTableProps) {
  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { variant: 'secondary' as const, label: 'Draft' },
      'in-progress': { variant: 'default' as const, label: 'In Progress' },
      completed: { variant: 'default' as const, label: 'Completed' },
      reviewed: { variant: 'default' as const, label: 'Reviewed' },
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return <Badge variant={config?.variant || 'secondary'}>{config?.label || status}</Badge>;
  };

  const getDifferenceDisplay = (difference: number) => {
    const isBalanced = Math.abs(difference) < 0.01;
    return (
      <div className={`flex items-center gap-1 ${isBalanced ? 'text-green-600' : 'text-red-600'}`}>
        {isBalanced ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        <span className="font-medium">₹{Math.abs(difference).toFixed(2)}</span>
      </div>
    );
  };

  const columns: ColumnDef<BankReconciliation>[] = [
    {
      id: 'id',
      header: 'Reconciliation ID',
      accessorKey: 'id',
      enableSorting: true,
      cell: (row: BankReconciliation) => (
        <span className="font-medium text-blue-600">{row.id}</span>
      ),
    },
    {
      id: 'bankAccountName',
      header: 'Bank Account',
      accessorKey: 'bankAccountName',
      enableSorting: true,
      enableFiltering: true,
      cell: (row: BankReconciliation) => (
        <div className="font-medium">{row.bankAccountName}</div>
      ),
    },
    {
      id: 'statementDate',
      header: 'Statement Date',
      accessorKey: 'statementDate',
      enableSorting: true,
      cell: (row: BankReconciliation) => new Date(row.statementDate).toLocaleDateString('en-IN'),
    },
    {
      id: 'bookBalance',
      header: 'Book Balance',
      accessorKey: 'bookBalance',
      enableSorting: true,
      cell: (row: BankReconciliation) => `₹${row.bookBalance.toFixed(2)}`,
    },
    {
      id: 'statementBalance',
      header: 'Statement Balance',
      accessorKey: 'statementBalance',
      enableSorting: true,
      cell: (row: BankReconciliation) => `₹${row.statementBalance.toFixed(2)}`,
    },
    {
      id: 'difference',
      header: 'Difference',
      accessorKey: 'difference',
      enableSorting: true,
      cell: (row: BankReconciliation) => getDifferenceDisplay(row.difference),
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      enableFiltering: true,
      cell: (row: BankReconciliation) => getStatusBadge(row.status),
    },
    {
      id: 'updatedAt',
      header: 'Last Updated',
      accessorKey: 'updatedAt',
      enableSorting: true,
      cell: (row: BankReconciliation) => new Date(row.updatedAt).toLocaleDateString('en-IN'),
    },
    {
      id: 'actions',
      header: 'Actions',
      accessorKey: 'id',
      cell: (row: BankReconciliation) => (
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => onView(row.id)}>
            <Eye className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onEdit(row.id)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              if (confirm('Are you sure you want to delete this reconciliation?')) {
                onDelete(row.id);
              }
            }}
          >
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdvancedDataTable
      data={reconciliations}
      columns={columns}
      searchPlaceholder="Search reconciliations..."
      pageSize={10}
    />
  );
}