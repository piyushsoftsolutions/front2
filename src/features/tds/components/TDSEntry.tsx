import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { TDSForm } from "./TDSForm";
import { toast } from "sonner@2.0.3";
import { useState, useEffect } from "react";
import { TDSSection } from "./TDS";

export function TDSEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [tds, setTds] = useState<TDSSection | null>(null);
  const [isLoading, setIsLoading] = useState(isEdit);

  // Load TDS data when editing
  useEffect(() => {
    if (isEdit && id) {
      loadTDSData(id);
    }
  }, [id, isEdit]);

  const loadTDSData = async (tdsId: string) => {
    setIsLoading(true);
    try {
      // Mock data - Replace with actual API call when backend is ready
      // Simulate fetching TDS data based on ID
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock TDS data based on ID
      const mockTDSData: TDSSection = {
        id: tdsId,
        section: '194C',
        sectionCode: '194C',
        description: 'Payments to contractors and sub-contractors',
        deductorType: 'All persons',
        paymentType: 'Contractual payments',
        threshold: 30000,
        thresholdSeniorCitizen: undefined,
        rate: 1,
        rateIndividual: 1,
        rateOthers: 2,
        dueDate: '07 of next month',
        panRequirement: 'Mandatory',
        effectiveFrom: new Date().toISOString().split('T')[0],
        effectiveTo: undefined,
        notes: 'TDS on payments to contractors and sub-contractors',
        frequency: 'per_transaction',
        isActive: true,
        isRecurring: false,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };
      
      setTds(mockTDSData);
      
      // Uncomment when backend is ready:
      /*
      const response = await fetch(`/api/tds/${tdsId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setTds(data);
      } else {
        toast.error('Failed to load TDS section');
        navigate('/masters/tds');
      }
      */
    } catch (error) {
      console.error('Error loading TDS data:', error);
      toast.error('Failed to load TDS section');
      navigate('/masters/tds');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (data: any) => {
    try {
      // Mock save - Replace with actual API mutation when backend is ready
      console.log('Saving TDS section:', { id, ...data });
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success(isEdit ? 'TDS section updated successfully!' : 'TDS section created successfully!');
      navigate('/masters/tds');
      
      // Uncomment when backend is ready:
      /*
      const url = isEdit ? `/api/tds/${id}` : '/api/tds';
      const method = isEdit ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        toast.success(isEdit ? 'TDS section updated successfully!' : 'TDS section created successfully!');
        navigate('/masters/tds');
      } else {
        const error = await response.json();
        toast.error(error.message || 'Failed to save TDS section');
      }
      */
    } catch (error) {
      console.error('Error saving TDS:', error);
      toast.error('Failed to save TDS section');
    }
  };

  const handleCancel = () => {
    navigate('/masters/tds');
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading TDS section...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={handleCancel}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
      </div>

      <TDSForm tds={tds} onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}