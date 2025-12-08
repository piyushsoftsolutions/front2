import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { setDivision, clearCompany, logout } from "../../auth/slices/authSlice";
import { mockDivisions } from "../../../services/mockData";
import type { Division } from "../../../app/types";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Label } from "../../../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { Separator } from "../../../components/ui/separator";
import { Badge } from "../../../components/ui/badge";
import { TraditionalCard } from "../../../components/TraditionalCard";
import { Alert, AlertDescription } from "../../../components/ui/alert";
import { 
  Building, 
  MapPin, 
  Users,
  ArrowRight,
  CheckCircle,
  ArrowLeft,
  Home,
  Building2,
  Warehouse,
  Store,
  Plus,
  AlertCircle
} from "lucide-react";

export function DivisionSelection() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(state => state.auth.user);
  const company = useAppSelector(state => state.auth.company);
  const [selectedDivision, setSelectedDivision] = useState<string>("");
  const [loading, setLoading] = useState(false);

  // Use local mock data
  // Filter divisions for the selected company
  const divisions = mockDivisions.filter(div => div.companyId === company?.id);

  // Filter divisions user has access to
  const userDivisions = divisions.filter(division => {
    if (!division.isActive) return false;
    
    // If user is admin, show all divisions for this company
    if (user?.role === 'System Administrator' || user?.role === 'Administrator') {
      return true;
    }
    
    // Otherwise, check if user has access to this division (check against division.id)
    return user?.divisions?.includes(division.id) || false;
  });

  const handleDivisionSelect = async (divisionId: string) => {
    setLoading(true);
    setSelectedDivision(divisionId);
    
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const division = divisions.find(d => d.id === divisionId);
    if (division) {
      dispatch(setDivision(division));
      
      // Persist division to localStorage
      const session = localStorage.getItem('erpSession');
      if (session) {
        const sessionData = JSON.parse(session);
        sessionData.division = division;
        localStorage.setItem('erpSession', JSON.stringify(sessionData));
      }
      
      navigate('/dashboard');
    }
    
    setLoading(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleBack = () => {
    // Clear company and division, reset auth state to 'company'
    dispatch(clearCompany());
    navigate('/select-company');
  };

  const getDivisionIcon = (type: string) => {
    switch (type) {
      case 'Head Office': return Home;
      case 'Branch Office': return Building2;
      case 'Warehouse': return Warehouse;
      case 'Sales Office': return Store;
      case 'Factory': return Building;
      default: return Building;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Head Office': return 'bg-purple-100 text-purple-800';
      case 'Branch Office': return 'bg-blue-100 text-blue-800';
      case 'Warehouse': return 'bg-orange-100 text-orange-800';
      case 'Sales Office': return 'bg-green-100 text-green-800';
      case 'Factory': return 'bg-red-100 text-red-800';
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
              <Building className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Division Selection</h1>
              <p className="text-sm text-muted-foreground">
                Select division for <span className="font-medium text-primary">{company?.displayName}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <span>User: {user?.name}</span>
            <span>•</span>
            <span>Role: {user?.role}</span>
            <span>•</span>
            <span>Access: {userDivisions.length} Divisions</span>
          </div>
        </div>

        {/* Division Selection */}
        <TraditionalCard className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Building className="h-5 w-5 text-primary" />
                <h3 className="font-medium">Select Division to Access</h3>
              </div>
              <Button variant="outline" size="sm" onClick={handleBack} className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Companies</span>
              </Button>
            </div>

            {userDivisions.length === 0 ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="flex flex-col items-center gap-4">
                  <div className="text-center">
                    <Building className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="font-medium">No divisions found for {company?.displayName}</p>
                    <p className="text-sm text-muted-foreground">Create your first division to get started</p>
                  </div>
                  <Button 
                    onClick={() => navigate('/masters/divisions/create')}
                    className="saffron-gradient"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Division
                  </Button>
                </AlertDescription>
              </Alert>
            ) : (
              <RadioGroup value={selectedDivision} onValueChange={setSelectedDivision}>
                <div className="space-y-4">
                  {userDivisions.map((division) => {
                    const IconComponent = getDivisionIcon(division.type);
                    return (
                      <div key={division.id} className="relative">
                        <RadioGroupItem 
                          value={division.id} 
                          id={division.id}
                          className="peer sr-only"
                        />
                        <Label 
                          htmlFor={division.id}
                          onClick={() => handleDivisionSelect(division.id)}
                          className="flex items-start space-x-4 p-4 rounded-lg border-2 border-border hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 cursor-pointer transition-all duration-200"
                        >
                          <div className="flex-shrink-0">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeColor(division.type)}`}>
                              <IconComponent className="h-6 w-6" />
                            </div>
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <h4 className="font-medium text-base">{division.displayName}</h4>
                                  <Badge variant="outline" className={getTypeColor(division.type)}>
                                    {division.type}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{division.description}</p>
                                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                                  <span className="flex items-center space-x-1">
                                    <MapPin className="h-3 w-3" />
                                    <span>{division.city}, {division.state}</span>
                                  </span>
                                  {division.employeeCount && (
                                    <span className="flex items-center space-x-1">
                                      <Users className="h-3 w-3" />
                                      <span>{division.employeeCount} employees</span>
                                    </span>
                                  )}
                                  {division.headOfDivision && (
                                    <span>In-charge: {division.headOfDivision}</span>
                                  )}
                                </div>
                              </div>
                              
                              {selectedDivision === division.id && (
                                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                              )}
                            </div>
                            
                            <div className="mt-3 pt-3 border-t border-border/50">
                              <div className="grid grid-cols-2 gap-4 text-xs">
                                <div>
                                  <span className="text-muted-foreground">Division Code:</span>
                                  <span className="ml-2 font-mono">{division.code}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Phone:</span>
                                  <span className="ml-2">{division.phone}</span>
                                </div>
                                {division.established && (
                                  <div>
                                    <span className="text-muted-foreground">Established:</span>
                                    <span className="ml-2">{division.established}</span>
                                  </div>
                                )}
                                <div>
                                  <span className="text-muted-foreground">PIN Code:</span>
                                  <span className="ml-2 font-mono">{division.pincode}</span>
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
            )}
          </div>
        </TraditionalCard>

        {/* Loading Info */}
        {loading && (
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-center text-sm">
              <span className="text-primary font-medium">
                Loading division...
              </span>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}