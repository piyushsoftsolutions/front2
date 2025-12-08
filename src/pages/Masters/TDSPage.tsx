import { useNavigate } from 'react-router-dom';
import { TDS } from '../../features/tds/components/TDS';

export function TDSPage() {
  const navigate = useNavigate();

  const handleCreateTDS = () => {
    navigate('/masters/tds/new');
  };

  const handleEditTDS = (tds: any) => {
    navigate(`/masters/tds/${tds._id}/edit`);
  };

  const handleDeleteTDS = (id: string) => {
    console.log('Delete TDS:', id);
    // Add delete logic here
  };

  return (
    <TDS
      onCreateTDS={handleCreateTDS}
      onEditTDS={handleEditTDS}
      onDeleteTDS={handleDeleteTDS}
    />
  );
}
