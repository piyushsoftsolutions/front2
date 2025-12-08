import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { CategoryForm } from './CategoryForm';
import { toast } from 'sonner@2.0.3';
import { useGetCategoryByIdQuery } from '../api/categoriesApi';

interface CategoryEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function CategoryEntry({ onSave, onCancel }: CategoryEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: category, isLoading } = useGetCategoryByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    toast.success(isEdit ? 'Category updated successfully' : 'Category created successfully');
    navigate('/masters/categories');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/masters/categories');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading category...</p>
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
          <h1>{isEdit ? 'Edit Category' : 'New Category'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update product category details' : 'Create a new product category'}
          </p>
        </div>
      </div>

      <CategoryForm
        category={category}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}