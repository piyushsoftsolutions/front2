import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { ProductForm } from './ProductForm';
import { toast } from 'sonner@2.0.3';
import { useGetProductByIdQuery } from '../api/productsApi';
import { useTerminology } from '../../../hooks/useIndustryConfig';

interface ProductEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function ProductEntry({ onSave, onCancel }: ProductEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const terminology = useTerminology();

  const { data: product, isLoading } = useGetProductByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    toast.success(isEdit ? `${terminology.productLabel} updated successfully` : `${terminology.productLabel} created successfully`);
    navigate('/products');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/products');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading {terminology.productLabel.toLowerCase()}...</p>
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
          <h1>{isEdit ? `Edit ${terminology.productLabel}` : `New ${terminology.productLabel}`}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? `Update ${terminology.productLabel.toLowerCase()} details` : `Create a new ${terminology.productLabel.toLowerCase()}`}
          </p>
        </div>
      </div>

      <ProductForm
        product={product}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}