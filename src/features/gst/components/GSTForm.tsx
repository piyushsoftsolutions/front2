import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { toast } from 'sonner@2.0.3';
import { ArrowLeft, Save, Percent } from 'lucide-react';
import type { GSTFormData } from '../types/gstTypes';

interface GSTFormProps {
  gstId?: string | null;
  onSubmit: (data: GSTFormData) => void;
  onCancel: () => void;
  initialData?: GSTFormData;
}

export function GSTForm({ gstId, onSubmit, onCancel, initialData }: GSTFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<GSTFormData>({
    defaultValues: initialData || {
      name: '',
      code: '',
      rate: 0,
      cgstRate: 0,
      sgstRate: 0,
      igstRate: 0,
      hsnCode: '',
      description: '',
    },
  });

  const rate = watch('rate');
  
  // Auto-split GST into CGST/SGST and IGST
  useEffect(() => {
    if (rate >= 0) {
      const halfRate = rate / 2;
      setValue('cgstRate', halfRate);
      setValue('sgstRate', halfRate);
      setValue('igstRate', rate);
    }
  }, [rate, setValue]);

  const handleFormSubmit = async (data: GSTFormData) => {
    // Validate that CGST + SGST = Rate
    if (Math.abs(data.cgstRate + data.sgstRate - data.rate) > 0.01) {
      toast.error('CGST + SGST must equal Total Rate');
      return;
    }

    // Validate that IGST = Rate
    if (Math.abs(data.igstRate - data.rate) > 0.01) {
      toast.error('IGST must equal Total Rate');
      return;
    }

    try {
      await onSubmit(data);
      toast.success(gstId ? 'GST updated successfully!' : 'GST created successfully!');
    } catch (error) {
      toast.error('Failed to save GST');
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button type="button" variant="ghost" size="icon" onClick={onCancel}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1>{gstId ? 'Edit GST Rate' : 'Create New GST Rate'}</h1>
            <p className="text-sm text-muted-foreground">
              Configure GST rate master
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? 'Saving...' : gstId ? 'Update' : 'Create'}
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="mb-4 flex items-center gap-2">
              <Percent className="h-4 w-4" />
              GST Rate Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">GST Name *</Label>
                <Input
                  id="name"
                  {...register('name', { required: 'Name is required' })}
                  placeholder="e.g., Standard Rate"
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="code">GST Code *</Label>
                <Input
                  id="code"
                  {...register('code', { required: 'Code is required' })}
                  placeholder="e.g., GST18"
                />
                {errors.code && (
                  <p className="text-sm text-destructive">{errors.code.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="rate">Total GST Rate (%) *</Label>
                <Input
                  id="rate"
                  type="number"
                  step="0.01"
                  {...register('rate', {
                    required: 'Rate is required',
                    min: { value: 0, message: 'Rate must be non-negative' },
                    max: { value: 100, message: 'Rate cannot exceed 100%' },
                  })}
                  placeholder="e.g., 18"
                />
                {errors.rate && (
                  <p className="text-sm text-destructive">{errors.rate.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="hsnCode">HSN/SAC Code</Label>
                <Input
                  id="hsnCode"
                  {...register('hsnCode')}
                  placeholder="e.g., 9971"
                />
              </div>
            </div>
          </div>

          {/* GST Split */}
          <div>
            <h3 className="mb-4">Rate Breakdown</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Auto-calculated based on total rate. For intra-state: CGST + SGST = Total Rate. For inter-state: IGST = Total Rate
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cgstRate">CGST Rate (%)</Label>
                <Input
                  id="cgstRate"
                  type="number"
                  step="0.01"
                  {...register('cgstRate', {
                    required: 'CGST rate is required',
                    min: { value: 0, message: 'Rate must be non-negative' },
                  })}
                  placeholder="e.g., 9"
                  readOnly
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sgstRate">SGST Rate (%)</Label>
                <Input
                  id="sgstRate"
                  type="number"
                  step="0.01"
                  {...register('sgstRate', {
                    required: 'SGST rate is required',
                    min: { value: 0, message: 'Rate must be non-negative' },
                  })}
                  placeholder="e.g., 9"
                  readOnly
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="igstRate">IGST Rate (%)</Label>
                <Input
                  id="igstRate"
                  type="number"
                  step="0.01"
                  {...register('igstRate', {
                    required: 'IGST rate is required',
                    min: { value: 0, message: 'Rate must be non-negative' },
                  })}
                  placeholder="e.g., 18"
                  readOnly
                  className="bg-muted"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Enter description for this GST rate..."
              rows={3}
            />
          </div>
        </div>
      </Card>
    </form>
  );
}
