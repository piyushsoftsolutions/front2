import { useNavigate, useParams } from 'react-router-dom';
import { CustomerForm } from '../../features/customers/components/CustomerForm';
import { useGetCustomersQuery } from '../../features/customers';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function CustomerEntryPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data: customers = [] } = useGetCustomersQuery();
  
  const customer = id ? customers.find((c: any) => c.id === id) : undefined;
  const isEdit = Boolean(id);

  const handleSuccess = () => {
    toast.success(isEdit ? 'Customer updated successfully' : 'Customer created successfully');
    navigate('/customers');
  };

  const handleCancel = () => {
    navigate('/customers');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/customers')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>{isEdit ? 'Edit Customer' : 'Add New Customer'}</h1>
          <p className="text-muted-foreground">
            {isEdit ? 'Update customer information' : 'Create a new customer record'}
          </p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Information</CardTitle>
          <CardDescription>
            Fill in the customer details below
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CustomerForm
            customer={customer}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
          />
        </CardContent>
      </Card>
    </div>
  );
}
