import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdvancedDataTable, ColumnDef } from '../../../components/AdvancedDataTable';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { useGetProductionsQuery, useDeleteProductionMutation } from '../api/productionApi';
import { Production, ProductionFilters } from '../types/productionTypes';
import { Edit, Trash2, Eye, Plus, Search, Filter, BarChart3 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { format } from 'date-fns';

export function ProductionsTable() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<ProductionFilters>({
    search: '',
    status: 'all',
  });

  const { data: productions = [], isLoading } = useGetProductionsQuery(filters);
  const [deleteProduction] = useDeleteProductionMutation();

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this production entry?')) return;

    try {
      await deleteProduction(id).unwrap();
      toast.success('Production deleted successfully');
    } catch (error: any) {
      toast.error(error?.message || 'Failed to delete production');
    }
  };

  const getStatusBadge = (status: Production['status']) => {
    const variants: Record<Production['status'], { variant: any; label: string }> = {
      draft: { variant: 'secondary', label: 'Draft' },
      completed: { variant: 'default', label: 'Completed' },
      cancelled: { variant: 'destructive', label: 'Cancelled' },
    };

    const config = variants[status] || variants.draft;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const columns: ColumnDef<Production>[] = [
    {
      id: 'productionNo',
      header: 'Production No',
      accessorKey: 'productionNo',
      enableSorting: true,
      cell: (production: Production) => (
        <div>
          <p className="font-medium">{production.productionNo}</p>
          <p className="text-xs text-muted-foreground">
            {format(new Date(production.productionDate), 'dd MMM yyyy')}
          </p>
        </div>
      ),
    },
    {
      id: 'batchNo',
      header: 'Batch No',
      accessorKey: 'batchNo',
      enableSorting: true,
      cell: (production: Production) => (
        <div>
          <p className="font-medium">{production.batchNo}</p>
          <p className="text-xs text-muted-foreground">{production.shiftName} Shift</p>
        </div>
      ),
    },
    {
      id: 'supervisorName',
      header: 'Supervisor',
      accessorKey: 'supervisorName',
      enableSorting: true,
    },
    {
      id: 'products',
      header: 'Products',
      accessorFn: (production: Production) => production.finishedProducts.length,
      cell: (production: Production) => (
        <div className="text-sm">
          <p>{production.finishedProducts.length} item(s)</p>
          <p className="text-xs text-muted-foreground">
            {production.finishedProducts[0]?.productName || '-'}
            {production.finishedProducts.length > 1 && ` +${production.finishedProducts.length - 1} more`}
          </p>
        </div>
      ),
    },
    {
      id: 'productionCost',
      header: 'Production Cost',
      accessorKey: 'productionCost',
      enableSorting: true,
      align: 'right' as const,
      cell: (production: Production) => (
        <div className="text-right">
          <p className="font-medium">₹{production.productionCost.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">
            Output: ₹{production.totalFinishedValue.toFixed(2)}
          </p>
        </div>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      enableSorting: true,
      cell: (production: Production) => getStatusBadge(production.status),
    },
    {
      id: 'actions',
      header: 'Actions',
      enableSorting: false,
      enableFiltering: false,
      cell: (production: Production) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/production/view/${production.id}`)}
            title="View"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/production/edit/${production.id}`)}
            title="Edit"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(production.id)}
            className="text-red-600 hover:text-red-700"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Standardized Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Production</h1>
          <p className="text-sm text-muted-foreground">
            Manage production entries with BOM-based material consumption
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => navigate('/production/mis-reports')}
            className="border-emerald-600 text-emerald-700 hover:bg-emerald-50"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            MIS Reports
          </Button>
          <Button onClick={() => navigate('/production/new')}>
            <Plus className="h-4 w-4 mr-2" />
            New Production
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-lg border">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by production no, batch no, or supervisor..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="pl-9"
            />
          </div>
        </div>

        <div className="w-48">
          <Select
            value={filters.status}
            onValueChange={(value: any) => setFilters({ ...filters, status: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="w-48">
          <Select
            value={filters.shiftName || 'all'}
            onValueChange={(value) => setFilters({ ...filters, shiftName: value === 'all' ? undefined : value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Shift" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Shifts</SelectItem>
              <SelectItem value="Day">Day Shift</SelectItem>
              <SelectItem value="Night">Night Shift</SelectItem>
              <SelectItem value="General">General Shift</SelectItem>
              <SelectItem value="Morning">Morning Shift</SelectItem>
              <SelectItem value="Evening">Evening Shift</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border">
          <p className="text-sm text-muted-foreground">Total Productions</p>
          <p className="text-2xl font-bold">{productions.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold text-green-600">
            {productions.filter(p => p.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border">
          <p className="text-sm text-muted-foreground">Total Production Value</p>
          <p className="text-2xl font-bold text-blue-600">
            ₹{productions.reduce((sum, p) => sum + p.totalFinishedValue, 0).toFixed(0)}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border">
          <p className="text-sm text-muted-foreground">Total Cost</p>
          <p className="text-2xl font-bold text-red-600">
            ₹{productions.reduce((sum, p) => sum + p.productionCost, 0).toFixed(0)}
          </p>
        </div>
      </div>

      {/* Table */}
      <AdvancedDataTable
        data={productions}
        columns={columns}
        enableExport
        enableFiltering
        enableSorting
        enablePagination
        enableColumnVisibility
        emptyMessage="No productions found"
        searchPlaceholder="Search productions..."
      />
    </div>
  );
}