import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Building2, ChevronRight, CheckCircle2, Smartphone } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setCompany } from '../../features/auth/slices/authSlice';
import { toast } from 'sonner@2.0.3';
import { mockCompanies } from '../../services/mockData';

interface MobileCompanySelectionProps {
  onCompanySelected: () => void;
}

export function MobileCompanySelection({ onCompanySelected }: MobileCompanySelectionProps) {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  // Filter companies based on user access
  const filteredCompanies = mockCompanies.filter(company => {
    if (!user) return false;
    // If user is admin, show all companies
    if (user.role === 'System Administrator') return true;
    // Otherwise, only show companies user has access to
    return user.companies?.includes(company.id);
  });

  const handleCompanySelect = (companyId: string) => {
    setSelectedCompanyId(companyId);
  };

  const handleContinue = () => {
    if (!selectedCompanyId) {
      toast.error('Please select a company');
      return;
    }

    const company = filteredCompanies.find(c => c.id === selectedCompanyId);
    console.log('Company Continue clicked:', { selectedCompanyId, company, allCompanies: mockCompanies });
    
    if (company) {
      dispatch(setCompany(company));
      toast.success(`Selected ${company.name}`);
      onCompanySelected();
    } else {
      console.error('Company not found!');
      toast.error('Company not found');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 p-4">
      <div className="max-w-2xl mx-auto space-y-6 py-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-amber-900">Select Company</h1>
            <p className="text-sm text-muted-foreground">Choose a company to continue</p>
          </div>
        </div>

        {/* Companies List */}
        {filteredCompanies.length === 0 ? (
          <Card className="p-8 text-center">
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No companies available</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredCompanies.map((company) => (
              <Card
                key={company.id}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  selectedCompanyId === company.id
                    ? 'border-orange-500 bg-orange-50 shadow-lg scale-[1.02]'
                    : 'border-gray-200 hover:border-orange-300 hover:shadow-md'
                }`}
                onClick={() => handleCompanySelect(company.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        selectedCompanyId === company.id
                          ? 'bg-orange-500'
                          : 'bg-gradient-to-br from-orange-400 to-orange-500'
                      }`}
                    >
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {company.name}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {company.code} • {company.type}
                      </p>
                      {company.gstNumber && (
                        <p className="text-xs text-muted-foreground mt-1">
                          GST: {company.gstNumber}
                        </p>
                      )}
                    </div>
                  </div>
                  {selectedCompanyId === company.id ? (
                    <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Continue Button */}
        {filteredCompanies.length > 0 && (
          <Button
            onClick={handleContinue}
            disabled={!selectedCompanyId}
            className="w-full h-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
          >
            Continue
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}