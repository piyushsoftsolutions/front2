import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { GSTTable } from './GSTTable';
import { useGetGSTQuery, useDeleteGSTMutation } from '../api/gstApi';
import { useConfirmation } from '../../../hooks/useConfirmation';
import { toast } from 'sonner@2.0.3';
import { Plus, Search, Percent } from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';

export function GST() {
  const navigate = useNavigate();
  const { data: gst = [], isLoading } = useGetGSTQuery();
  const [deleteGST] = useDeleteGSTMutation();
  const { confirm } = useConfirmation();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGST = gst.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.hsnCode?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (id: string) => {
    navigate(`/masters/gst/${id}/edit`);
  };

  const handleDelete = async (id: string) => {
    const confirmed = await confirm({
      title: 'Delete GST Rate',
      message: 'Are you sure you want to delete this GST rate? This action cannot be undone.',
    });

    if (confirmed) {
      try {
        await deleteGST(id).unwrap();
        toast.success('GST rate deleted successfully');
      } catch (error: any) {
        toast.error(error?.data?.message || 'Failed to delete GST rate');
      }
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>GST Rate Master</h1>
          <p className="text-sm text-muted-foreground">
            Manage GST rates, CGST, SGST, and IGST configurations
          </p>
        </div>
        <Button onClick={() => navigate('/masters/gst/new')}>
          <Plus className="mr-2 h-4 w-4" />
          Add GST Rate
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Rates</p>
              <h3>{gst.length}</h3>
            </div>
            <Percent className="h-8 w-8 text-primary opacity-50" />
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active</p>
              <h3>{gst.filter((g) => g.isActive).length}</h3>
            </div>
            <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
            </div>
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Inactive</p>
              <h3>{gst.filter((g) => !g.isActive).length}</h3>
            </div>
            <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
              <div className="h-3 w-3 rounded-full bg-gray-500"></div>
            </div>
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg Rate</p>
              <h3>
                {gst.length > 0
                  ? (gst.reduce((sum, g) => sum + g.rate, 0) / gst.length).toFixed(2)
                  : 0}
                %
              </h3>
            </div>
            <Percent className="h-8 w-8 text-blue-500 opacity-50" />
          </div>
        </TraditionalCard>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, code, or HSN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Table */}
      <GSTTable gst={filteredGST} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}