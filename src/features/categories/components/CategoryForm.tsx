import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Textarea } from '../../../components/ui/textarea';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { toast } from 'sonner@2.0.3';
import { Save, ArrowLeft } from 'lucide-react';
import { useCreateCategoryMutation, useUpdateCategoryMutation, useGetCategoriesQuery } from '../api/categoriesApi';
import type { Category, CategoryFormData } from '../types/categoryTypes';

interface CategoryFormProps {
  category?: Category;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function CategoryForm({ category, onSuccess, onCancel }: CategoryFormProps) {
  const isEdit = !!category;
  const { data: categories = [] } = useGetCategoriesQuery();
  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CategoryFormData>({
    defaultValues: {
      code: '',
      name: '',
      type: 'Product',
      parent: '',
      description: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (category) {
      reset(category);
    }
  }, [category, reset]);

  const onSubmit = async (data: CategoryFormData) => {
    try {
      if (isEdit && category) {
        await updateCategory({ id: category.id, ...data }).unwrap();
        toast.success('Category updated successfully');
      } else {
        await createCategory(data).unwrap();
        toast.success('Category created successfully');
        reset();
      }
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save category');
    }
  };

  const typeOptions = [
    { value: 'Product', label: 'Product' },
    { value: 'Service', label: 'Service' },
    { value: 'Expense', label: 'Expense' },
    { value: 'Asset', label: 'Asset' },
  ];

  const parentOptions = categories
    .filter(c => c.isActive && c.id !== category?.id)
    .map(c => ({
      value: c.id,
      label: c.name,
      description: c.code,
    }));

  const isActive = watch('isActive');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header with Back Navigation and Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onCancel}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1>{isEdit ? 'Edit Category' : 'Create New Category'}</h1>
            <p className="text-sm text-muted-foreground">
              {isEdit ? 'Update category details' : 'Add a new category to the system'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isActive ? (
            <Badge variant="default" className="bg-green-600">
              Active
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-gray-500 text-white">
              Inactive
            </Badge>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isCreating || isUpdating}>
            <Save className="mr-2 h-4 w-4" />
            {isCreating || isUpdating ? 'Saving...' : isEdit ? 'Update Category' : 'Create Category'}
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Category Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'Category code is required' })}
                placeholder="e.g., C001"
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Category Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'Category name is required' })}
                placeholder="e.g., Electronics"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Category Type *</Label>
              <Controller
                name="type"
                control={control}
                rules={{ required: 'Category type is required' }}
                render={({ field }) => (
                  <Autocomplete
                    options={typeOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select type"
                  />
                )}
              />
              {errors.type && (
                <p className="text-sm text-destructive">{errors.type.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="parent">Parent Category</Label>
              <Controller
                name="parent"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={parentOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select parent category (optional)"
                  />
                )}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register('description')}
                placeholder="Brief description of the category"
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
        </div>
      </Card>
    </form>
  );
}
