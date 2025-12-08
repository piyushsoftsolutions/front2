import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Plus } from 'lucide-react';
import { CitiesTable } from '../../features/cities';
import { TraditionalHeader } from '../../components/TraditionalHeader';
import { MapPin } from 'lucide-react';

export function CitiesPage() {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      <TraditionalHeader
        title="City Master"
        subtitle="Manage your city database"
        icon={MapPin}
      />
      
      <div className="flex justify-between items-center">
        <div></div>
        <Button onClick={() => navigate('/masters/cities/new')} className="saffron-gradient">
          <Plus className="h-4 w-4 mr-2" />
          Add New City
        </Button>
      </div>

      <CitiesTable />
    </div>
  );
}
