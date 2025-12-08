import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { setCompany, logout } from "../slices/authSlice";
import { mockCompanies } from "../../../services/mockData";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Label } from "../../../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { Separator } from "../../../components/ui/separator";
import { Badge } from "../../../components/ui/badge";
import { TraditionalCard } from "../../../components/TraditionalCard";
import { Alert, AlertDescription } from "../../../components/ui/alert";
import { 
  Building2, 
  MapPin, 
  Calendar,
  Users,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Factory,
  Briefcase,
  Plus,
  AlertCircle
} from "lucide-react";

interface Company {
  id: string;
  code: string;
  name: string;
  displayName: string;
  type: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  gstNumber: string;
  panNumber: string;
  incorporationDate: string;
  financialYear: string;
  baseCurrency: string;
  isActive: boolean;
  employeeCount?: number;
  lastAccessed?: string;
  description?: string;
}

export function CompanySelection() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(state => state.auth.user);
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [loading, setLoading] = useState(false);

  // Use local mock data
  const companies = mockCompanies;

  // Filter companies user has access to
  const userCompanies = companies.filter(company => 
    user?.companies?.includes(company.id) && company.isActive
  );

  const handleCompanySelect = async (companyId: string) => {
    setLoading(true);
    setSelectedCompany(companyId);
    
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const company = companies.find(c => c.id === companyId);
    if (company) {
      dispatch(setCompany(company));
      
      // Persist company to localStorage
      const session = localStorage.getItem('erpSession');
      if (session) {
        const sessionData = JSON.parse(session);
        sessionData.company = company;
        localStorage.setItem('erpSession', JSON.stringify(sessionData));
      }
      
      navigate('/select-division');
    }
    
    setLoading(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  const getCompanyIcon = (type: string) => {
    switch (type) {
      case 'Manufacturing': return Factory;
      case 'Trading': return Briefcase;
      case 'Service': return Users;
      case 'Retail': return Building2;
      default: return Building2;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Manufacturing': return 'bg-blue-100 text-blue-800';
      case 'Trading': return 'bg-green-100 text-green-800';
      case 'Service': return 'bg-purple-100 text-purple-800';
      case 'Retail': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-saffron to-deep-orange rounded-full flex items-center justify-center">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Company Selection</h1>
              <p className="text-sm text-muted-foreground">
                Welcome back, <span className="font-medium text-primary">{user.name}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <span>Role: {user.role}</span>
            <span>•</span>
            <span>Access: {userCompanies.length} Companies</span>
            <span>•</span>
            <Button variant="link" size="sm" onClick={handleLogout} className="p-0 h-auto text-xs">
              Logout
            </Button>
          </div>
        </div>

        {/* Company Selection */}
        <TraditionalCard className="p-6">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Building2 className="h-5 w-5 text-primary" />
              <h3 className="font-medium">Select Company to Access</h3>
            </div>

            <RadioGroup value={selectedCompany} onValueChange={setSelectedCompany}>
              <div className="space-y-4">
                {userCompanies.map((company) => {
                  const IconComponent = getCompanyIcon(company.type);
                  return (
                    <div key={company.id} className="relative">
                      <RadioGroupItem 
                        value={company.id} 
                        id={company.id}
                        className="peer sr-only"
                      />
                      <Label 
                        htmlFor={company.id}
                        onClick={() => handleCompanySelect(company.id)}
                        className="flex items-start space-x-4 p-4 rounded-lg border-2 border-border hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 cursor-pointer transition-all duration-200"
                      >
                        <div className="flex-shrink-0">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeColor(company.type)}`}>
                            <IconComponent className="h-6 w-6" />
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <h4 className="font-medium text-base">{company.displayName}</h4>
                                <Badge variant="outline" className={getTypeColor(company.type)}>
                                  {company.type}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{company.description}</p>
                              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                                <span className="flex items-center space-x-1">
                                  <MapPin className="h-3 w-3" />
                                  <span>{company.city}, {company.state}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <Users className="h-3 w-3" />
                                  <span>{company.employeeCount} employees</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <Calendar className="h-3 w-3" />
                                  <span>FY {company.financialYear}</span>
                                </span>
                              </div>
                            </div>
                            
                            {selectedCompany === company.id && (
                              <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                            )}
                          </div>
                          
                          <div className="mt-3 pt-3 border-t border-border/50">
                            <div className="grid grid-cols-2 gap-4 text-xs">
                              <div>
                                <span className="text-muted-foreground">Company Code:</span>
                                <span className="ml-2 font-mono">{company.code}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">GST Number:</span>
                                <span className="ml-2 font-mono">{company.gstNumber}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Phone:</span>
                                <span className="ml-2">{company.phone}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Last Accessed:</span>
                                <span className="ml-2">{company.lastAccessed || 'Never'}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Label>
                    </div>
                  );
                })}
              </div>
            </RadioGroup>

            {userCompanies.length === 0 && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="flex flex-col items-center gap-4">
                  <div className="text-center">
                    <Building2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="font-medium">No companies found</p>
                    <p className="text-sm text-muted-foreground">Create your first company to get started</p>
                  </div>
                  <Button 
                    onClick={() => navigate('/masters/companies/create')}
                    className="saffron-gradient"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Company
                  </Button>
                </AlertDescription>
              </Alert>
            )}
          </div>
        </TraditionalCard>

        {/* Loading Info */}
        {loading && (
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-center text-sm">
              <span className="text-primary font-medium">
                Loading company...
              </span>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}