import { useNavigate } from 'react-router-dom';
import { useGetGroupsQuery, useDeleteGroupMutation } from '../../features/groups/api/groupsApi';
import { GroupsTable } from '../../features/groups/components/GroupsTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { Plus, FolderTree, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import type { Group } from '../../features/groups/types/groupTypes';

export function GroupsPage() {
  const navigate = useNavigate();
  const { data: groups = [], isLoading, refetch } = useGetGroupsQuery();
  const [deleteGroup] = useDeleteGroupMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState<Group | null>(null);

  const handleEdit = (group: Group) => {
    navigate(`/masters/groups/${group.id}/edit`);
  };

  const handleDeleteClick = (groupId: string) => {
    const group = groups.find((g: Group) => g.id === groupId);
    if (group) {
      setGroupToDelete(group);
      setDeleteDialogOpen(true);
    }
  };

  const handleDelete = async () => {
    if (!groupToDelete) return;

    try {
      await deleteGroup(groupToDelete.id).unwrap();
      toast.success('Group deleted successfully');
      setDeleteDialogOpen(false);
      setGroupToDelete(null);
      refetch();
    } catch (error) {
      toast.error('Failed to delete group');
      console.error('Error deleting group:', error);
    }
  };

  // Calculate stats
  const activeGroups = groups.filter((g: Group) => g.isActive !== false).length;
  const inactiveGroups = groups.length - activeGroups;

  return (
    <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1>Account Groups</h1>
            <p className="text-muted-foreground">Manage account group hierarchy</p>
          </div>
          <Button onClick={() => navigate('/masters/groups/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Group
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Groups</CardTitle>
              <FolderTree className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groups.length}</div>
              <p className="text-xs text-muted-foreground">
                All account groups
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Groups</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {activeGroups}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive Groups</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {inactiveGroups}
              </div>
              <p className="text-xs text-muted-foreground">
                Not active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Groups Table */}
        <Card>
          <CardHeader>
            <CardTitle>Group List</CardTitle>
            <CardDescription>
              View and manage all account groups
            </CardDescription>
          </CardHeader>
          <CardContent>
            <GroupsTable
              groups={groups}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Delete Group Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the group.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}