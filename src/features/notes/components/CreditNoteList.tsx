import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, FileText } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { TraditionalCard } from '../../../components/TraditionalCard';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../components/ui/table';
import { useGetCreditNotesQuery } from '../api/notesApi';
import { format } from 'date-fns';
import { toast } from 'sonner@2.0.3';

export function CreditNoteList() {
  const navigate = useNavigate();
  const { data: creditNotes = [], isLoading } = useGetCreditNotesQuery();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);

  const handleEdit = (id: string) => {
    navigate(`/credit-notes/${id}/edit`);
  };

  const handleDelete = async (id: string) => {
    try {
      // TODO: Implement delete mutation
      toast.success('Credit note deleted successfully');
      setDeleteDialogOpen(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete credit note');
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      pending: 'outline',
      approved: 'default',
    };
    
    return (
      <Badge variant={variants[status] || 'default'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading credit notes...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title="Credit Notes"
        subtitle="Manage credit notes for customer returns and adjustments"
        actions={
          <Button onClick={() => navigate('/credit-notes/new')}>
            <Plus className="h-4 w-4 mr-2" />
            New Credit Note
          </Button>
        }
      />

      <TraditionalCard>
        {creditNotes.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Credit Notes</h3>
            <p className="text-gray-500 mb-4">
              Get started by creating your first credit note
            </p>
            <Button onClick={() => navigate('/credit-notes/new')}>
              <Plus className="h-4 w-4 mr-2" />
              Create Credit Note
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Note No.</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {creditNotes.map((note) => (
                  <TableRow key={note.id}>
                    <TableCell className="font-medium">{note.noteNumber}</TableCell>
                    <TableCell>
                      {format(new Date(note.noteDate), 'dd MMM yyyy')}
                    </TableCell>
                    <TableCell>{note.customerName || '-'}</TableCell>
                    <TableCell>{note.referenceNumber || '-'}</TableCell>
                    <TableCell className="max-w-xs truncate">{note.reason}</TableCell>
                    <TableCell className="text-right">
                      ₹{note.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>{getStatusBadge(note.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(note.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedNote(note.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </TraditionalCard>
    </div>
  );
}