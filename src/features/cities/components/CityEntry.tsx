import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { CityForm } from './CityForm';
import { useGetCityByIdQuery } from '../api/citiesApi';

export function CityEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const { data: city, isLoading } = useGetCityByIdQuery(id!, {
    skip: !id,
  });

  const handleSuccess = () => {
    navigate('/masters/cities');
  };

  const handleCancel = () => {
    navigate('/masters/cities');
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p>Loading...</p>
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
          <h1>{isEdit ? 'Edit City' : 'New City'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update city details' : 'Create a new city'}
          </p>
        </div>
      </div>

      <CityForm
        city={city}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}
