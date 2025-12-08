import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Building, ChevronRight, CheckCircle2, MapPin } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setDivision } from '../../features/auth/slices/authSlice';
import { toast } from 'sonner@2.0.3';
import { mockDivisions } from '../../services/mockData';

interface MobileDivisionSelectionProps {
  onDivisionSelected: () => void;
}

export function MobileDivisionSelection({ onDivisionSelected }: MobileDivisionSelectionProps) {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const selectedCompany = useAppSelector((state) => state.auth.company);
  const [selectedDivisionId, setSelectedDivisionId] = useState<string | null>(null);

  // TEMPORARILY SHOW ALL DIVISIONS - NO FILTER
  const filteredDivisions = mockDivisions;

  const handleDivisionSelect = (divisionId: string) => {
    console.log('🔵 Division clicked:', divisionId);
    
    const division = filteredDivisions.find(d => d.id === divisionId);
    console.log('🔵 Found division:', division);
    
    if (division) {
      dispatch(setDivision(division));
      toast.success(`Selected ${division.name}`);
      console.log('🔵 Navigating to dashboard');
      onDivisionSelected();
    } else {
      toast.error('Division not found');
    }
  };

  const handleContinue = () => {
    console.log('🟢 Continue clicked, selectedDivisionId:', selectedDivisionId);
    
    if (!selectedDivisionId) {
      toast.error('Please select a division');
      return;
    }

    const division = filteredDivisions.find(d => d.id === selectedDivisionId);
    console.log('🟢 Found division:', division);
    
    if (division) {
      dispatch(setDivision(division));
      toast.success(`Selected ${division.name}`);
      console.log('🟢 Calling onDivisionSelected');
      onDivisionSelected();
    } else {
      toast.error('Division not found');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 p-4">
      <div className="max-w-2xl mx-auto space-y-6 py-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Building className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-amber-900">Select Division</h1>
            <p className="text-sm text-muted-foreground">
              {selectedCompany?.name || 'Choose a division to continue'}
            </p>
          </div>
        </div>

        {/* Divisions List */}
        {filteredDivisions.length === 0 ? (
          <Card className="p-8 text-center space-y-4">
            <Building className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <div>
              <p className="text-muted-foreground font-semibold mb-2">No divisions available</p>
              {!selectedCompany && (
                <p className="text-sm text-red-600">No company selected</p>
              )}
              {selectedCompany && (
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>Company: {selectedCompany.name}</p>
                  <p>User: {user?.name} ({user?.role})</p>
                  <p>Total divisions in system: {mockDivisions.length}</p>
                  <p>Divisions for this company: {mockDivisions.filter(d => d.companyId === selectedCompany.id).length}</p>
                </div>
              )}
            </div>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredDivisions.map((division) => (
              <Card
                key={division.id}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  selectedDivisionId === division.id
                    ? 'border-green-500 bg-green-50 shadow-lg scale-[1.02]'
                    : 'border-gray-200 hover:border-green-300 hover:shadow-md'
                }`}
                onClick={() => handleDivisionSelect(division.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        selectedDivisionId === division.id
                          ? 'bg-green-500'
                          : 'bg-gradient-to-br from-green-400 to-green-500'
                      }`}
                    >
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {division.name}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {division.code} • {division.type}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {division.city}, {division.state}
                      </p>
                    </div>
                  </div>
                  {selectedDivisionId === division.id ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Continue Button */}
        {filteredDivisions.length > 0 && (
          <Button
            onClick={handleContinue}
            disabled={!selectedDivisionId}
            className="w-full h-12 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
          >
            Continue to Dashboard
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}