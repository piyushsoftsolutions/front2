import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { AdvancedDataTable, ColumnDef } from '../../../components/AdvancedDataTable';
import { Edit, Trash2, Plus, FolderKanban } from 'lucide-react';
import { useGetProjectsQuery, useDeleteProjectMutation } from '../api/projectsApi';
import { toast } from 'sonner@2.0.3';
import { format } from 'date-fns';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../../../components/ui/alert-dialog';
import type { Project } from '../types/projectTypes';

const getStatusBadgeColor = (status?: string) => {
  switch (status?.toLowerCase()) {
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'in progress':
      return 'bg-blue-100 text-blue-800';
    case 'planning':
      return 'bg-purple-100 text-purple-800';
    case 'on hold':
      return 'bg-yellow-100 text-yellow-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export function Projects() {
  const navigate = useNavigate();
  const { data: projects = [], isLoading } = useGetProjectsQuery();
  const [deleteProject] = useDeleteProjectMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleEdit = (project: Project) => {
    navigate(`/projects/${project.id}/edit`);
  };

  const handleDelete = async () => {
    if (!selectedProject) return;

    try {
      await deleteProject(selectedProject.id).unwrap();
      toast.success('Project deleted successfully');
      setDeleteDialogOpen(false);
      setSelectedProject(null);
    } catch (error) {
      toast.error('Failed to delete project');
      console.error('Error deleting project:', error);
    }
  };

  const handleDeleteClick = (project: Project) => {
    setSelectedProject(project);
    setDeleteDialogOpen(true);
  };

  const columns: ColumnDef<Project>[] = [
    {
      id: 'code',
      header: 'Code',
      accessorKey: 'code',
      enableSorting: true,
      enableFiltering: true,
      width: '100px',
      cell: (row) => <div className="font-medium">{row.code}</div>,
    },
    {
      id: 'name',
      header: 'Project Name',
      accessorKey: 'name',
      enableSorting: true,
      enableFiltering: true,
      width: '250px',
      cell: (row) => (
        <div>
          <div className="font-medium">{row.name}</div>
          {row.description && (
            <div className="text-sm text-muted-foreground line-clamp-1">
              {row.description}
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      enableSorting: true,
      enableFiltering: true,
      filterType: 'select',
      filterOptions: [
        { label: 'All Statuses', value: '' },
        { label: 'Planning', value: 'Planning' },
        { label: 'In Progress', value: 'In Progress' },
        { label: 'On Hold', value: 'On Hold' },
        { label: 'Completed', value: 'Completed' },
        { label: 'Cancelled', value: 'Cancelled' },
      ],
      width: '130px',
      cell: (row) => (
        <Badge className={getStatusBadgeColor(row.status)}>
          {row.status || 'Planning'}
        </Badge>
      ),
    },
    {
      id: 'manager',
      header: 'Manager',
      accessorKey: 'manager',
      enableSorting: true,
      enableFiltering: true,
      width: '150px',
      cell: (row) => <div className="text-sm">{row.manager || '-'}</div>,
    },
    {
      id: 'dates',
      header: 'Duration',
      accessorKey: 'startDate',
      enableSorting: true,
      enableFiltering: false,
      width: '180px',
      cell: (row) => (
        <div className="text-sm">
          {row.startDate ? format(new Date(row.startDate), 'dd MMM yyyy') : '-'}
          {' - '}
          {row.endDate ? format(new Date(row.endDate), 'dd MMM yyyy') : 'Ongoing'}
        </div>
      ),
    },
    {
      id: 'budget',
      header: 'Budget',
      accessorKey: 'budget',
      enableSorting: true,
      enableFiltering: false,
      width: '120px',
      cell: (row) => (
        <div className="text-sm">
          {row.budget ? `₹${row.budget.toLocaleString('en-IN')}` : '-'}
        </div>
      ),
    },
    {
      id: 'actualCost',
      header: 'Actual Cost',
      accessorKey: 'actualCost',
      enableSorting: true,
      enableFiltering: false,
      width: '120px',
      cell: (row) => (
        <div className="text-sm">
          {row.actualCost ? `₹${row.actualCost.toLocaleString('en-IN')}` : '-'}
        </div>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      accessorKey: 'id',
      enableSorting: false,
      width: '100px',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(row as Project)}
            title="Edit Project"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as Project)}
            title="Delete Project"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Projects</h1>
          <p className="text-muted-foreground">
            Manage project tracking and budgeting
          </p>
        </div>
        <Button onClick={() => navigate('/projects/new')}>
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      <AdvancedDataTable
        data={projects}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search projects..."
        searchKeys={['name', 'code', 'manager']}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete project{' '}
              <span className="font-semibold">{selectedProject?.name}</span>.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
