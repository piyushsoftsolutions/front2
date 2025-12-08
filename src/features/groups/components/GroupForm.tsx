import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Textarea } from '../../../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { useCreateGroupMutation, useUpdateGroupMutation, useGetGroupsQuery } from '../api/groupsApi';
import type { Group, GroupFormData } from '../types/groupTypes';

interface GroupFormProps {
  group?: Group;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function GroupForm({ group, onSuccess, onCancel }: GroupFormProps) {
  const isEdit = !!group;
  const { data: groups = [] } = useGetGroupsQuery();
  const [createGroup, { isLoading: isCreating }] = useCreateGroupMutation();
  const [updateGroup, { isLoading: isUpdating }] = useUpdateGroupMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GroupFormData>({
    defaultValues: {
      code: '',
      name: '',
      type: 'Asset',
      parent: '',
      description: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (group) {
      reset(group);
    }
  }, [group, reset]);

  const onSubmit = async (data: GroupFormData) => {
    try {
      if (isEdit && group) {
        await updateGroup({ id: group.id, ...data }).unwrap();
        toast.success('Group updated successfully');
      } else {
        await createGroup(data).unwrap();
        toast.success('Group created successfully');
        reset();
      }
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save group');
    }
  };

  const typeOptions = [
    { value: 'Asset', label: 'Asset' },
    { value: 'Liability', label: 'Liability' },
    { value: 'Equity', label: 'Equity' },
    { value: 'Income', label: 'Income' },
    { value: 'Expense', label: 'Expense' },
  ];

  const parentOptions = groups
    .filter(g => g.isActive && g.id !== group?.id)
    .map(g => ({
      value: g.id,
      label: g.name,
      description: g.code,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEdit ? 'Edit Group' : 'Create New Group'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Group Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'Group code is required' })}
                placeholder="e.g., G001"
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Group Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'Group name is required' })}
                placeholder="e.g., Current Assets"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Group Type *</Label>
              <Controller
                name="type"
                control={control}
                rules={{ required: 'Group type is required' }}
                render={({ field }) => (
                  <Autocomplete
                    options={typeOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select type"
                    searchable={false}
                  />
                )}
              />
              {errors.type && (
                <p className="text-sm text-destructive">{errors.type.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="parent">Parent Group</Label>
              <Controller
                name="parent"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={parentOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select parent group (optional)"
                  />
                )}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register('description')}
                placeholder="Brief description of the group"
                rows={3}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <Switch
                  id="isActive"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <Label htmlFor="isActive">Active</Label>
          </div>

          <div className="flex gap-2 justify-end">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isCreating || isUpdating}>
              <Save className="mr-2 h-4 w-4" />
              {isCreating || isUpdating ? 'Saving...' : isEdit ? 'Update Group' : 'Create Group'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}