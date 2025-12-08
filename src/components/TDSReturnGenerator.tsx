import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { 
  FileText, 
  Download, 
  CheckCircle,
  AlertCircle,
  Building2,
  Calendar,
  Info,
  Upload,
  Eye,
  FileSpreadsheet,
  Shield
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { Separator } from './ui/separator';

interface TDSReturnData {
  deductorTan: string;
  deductorName: string;
  deductorPan: string;
  assessmentYear: string;
  quarter: string;
  returnType: string;
  totalDeductees: number;
  totalTdsDeducted: number;
  totalTdsDeposited: number;
  totalChallanCount: number;
  formStatus: 'draft' | 'validated' | 'ready' | 'filed';
}

const RETURN_TYPES = [
  { value: '24Q', label: 'Form 24Q - TDS on Salaries', description: 'For TDS u/s 192' },
  { value: '26Q', label: 'Form 26Q - TDS on Non-Salary Payments', description: 'For all sections except 192, 194-IA, 194-IB, 194M, 194S' },
  { value: '27Q', label: 'Form 27Q - TDS on Non-Resident Payments', description: 'For TDS u/s 195' },
  { value: '26QB', label: 'Form 26QB - TDS on Property Sale', description: 'For TDS u/s 194-IA' },
  { value: '26QC', label: 'Form 26QC - TDS on Rent by Individuals', description: 'For TDS u/s 194-IB' },
  { value: '26QD', label: 'Form 26QD - TDS on Contracts/Professional', description: 'For TDS u/s 194M' },
];

const QUARTERS = [
  { value: 'Q1', label: 'Q1 (Apr-Jun)', months: 'April to June', dueDate: '31st July' },
  { value: 'Q2', label: 'Q2 (Jul-Sep)', months: 'July to September', dueDate: '31st October' },
  { value: 'Q3', label: 'Q3 (Oct-Dec)', months: 'October to December', dueDate: '31st January' },
  { value: 'Q4', label: 'Q4 (Jan-Mar)', months: 'January to March', dueDate: '31st May' },
];

export function TDSReturnGenerator() {
  const [returnType, setReturnType] = useState('26Q');
  const [assessmentYear, setAssessmentYear] = useState(getCurrentAssessmentYear());
  const [quarter, setQuarter] = useState(getCurrentQuarter());
  const [deductorTan, setDeductorTan] = useState('');
  const [deductorName, setDeductorName] = useState('');
  const [deductorPan, setDeductorPan] = useState('');
  const [responsiblePerson, setResponsiblePerson] = useState('');
  const [designation, setDesignation] = useState('');
  const [loading, setLoading] = useState(false);
  const [returnData, setReturnData] = useState<TDSReturnData | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  function getCurrentAssessmentYear() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    if (month >= 3) {
      return `${year}-${(year + 1).toString().slice(-2)}`;
    } else {
      return `${year - 1}-${year.toString().slice(-2)}`;
    }
  }

  function getCurrentQuarter() {
    const month = new Date().getMonth();
    if (month >= 3 && month <= 5) return 'Q1';
    if (month >= 6 && month <= 8) return 'Q2';
    if (month >= 9 && month <= 11) return 'Q3';
    return 'Q4';
  }

  const loadDeductorDetails = async () => {
    try {
      // Use mock data for now since backend is not implemented
      const mockDeductorData = {
        tan: 'MUMM12345E',
        companyName: 'ABC Private Limited',
        pan: 'AABCA1234F',
        responsiblePerson: 'Rajesh Kumar',
        designation: 'Chief Financial Officer'
      };
      
      setDeductorTan(mockDeductorData.tan);
      setDeductorName(mockDeductorData.companyName);
      setDeductorPan(mockDeductorData.pan);
      setResponsiblePerson(mockDeductorData.responsiblePerson);
      setDesignation(mockDeductorData.designation);
      
      // Uncomment when backend is ready:
      /*
      const response = await fetch('/api/company/tds-details', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDeductorTan(data.tan || '');
        setDeductorName(data.companyName || '');
        setDeductorPan(data.pan || '');
        setResponsiblePerson(data.responsiblePerson || '');
        setDesignation(data.designation || '');
      }
      */
    } catch (error) {
      console.error('Error loading deductor details:', error);
      // Silently fail and use default values
    }
  };

  useEffect(() => {
    loadDeductorDetails();
  }, []);

  const validateReturn = async () => {
    const errors: string[] = [];

    // Validate TAN
    if (!deductorTan || deductorTan.length !== 10) {
      errors.push('Valid 10-character TAN is required');
    }

    // Validate PAN
    if (!deductorPan || deductorPan.length !== 10) {
      errors.push('Valid 10-character PAN is required');
    }

    // Validate deductor name
    if (!deductorName) {
      errors.push('Deductor name is required');
    }

    // Validate responsible person
    if (!responsiblePerson) {
      errors.push('Responsible person name is required');
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const generateReturn = async () => {
    if (!await validateReturn()) {
      toast.error('Please fix validation errors');
      return;
    }

    setLoading(true);
    try {
      // Mock data - Replace with actual API call when backend is ready
      const mockReturnData: TDSReturnData = {
        deductorTan: deductorTan,
        deductorName: deductorName,
        deductorPan: deductorPan,
        assessmentYear: assessmentYear,
        quarter: quarter,
        returnType: returnType,
        totalDeductees: 12,
        totalTdsDeducted: 125000,
        totalTdsDeposited: 125000,
        totalChallanCount: 3,
        formStatus: 'validated',
      };
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setReturnData(mockReturnData);
      toast.success('TDS Return generated successfully');
      
      // Uncomment when backend is ready:
      /*
      const response = await fetch('/api/tds/generate-return', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
        body: JSON.stringify({
          returnType,
          assessmentYear,
          quarter,
          deductorTan,
          deductorName,
          deductorPan,
          responsiblePerson,
          designation,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setReturnData(data);
        toast.success('TDS Return generated successfully');
      } else {
        const error = await response.json();
        toast.error(error.message || 'Failed to generate return');
      }
      */
    } catch (error) {
      console.error('Return generation error:', error);
      toast.error('Failed to generate TDS return');
    } finally {
      setLoading(false);
    }
  };

  const downloadReturn = async (format: 'text' | 'csv' | 'fvu') => {
    if (!returnData) {
      toast.error('Please generate the return first');
      return;
    }

    try {
      // Mock download - Replace with actual API call when backend is ready
      const mockFileName = `${returnType}_${assessmentYear}_${quarter}_${Date.now()}.${format === 'fvu' ? 'txt' : format}`;
      const mockContent = format === 'fvu' 
        ? `FVU|${returnType}|${assessmentYear}|${quarter}|${returnData.deductorTan}|${returnData.deductorName}\nMOCK FVU FILE CONTENT - Replace with actual FVU generation`
        : format === 'csv'
        ? `Deductee Name,PAN,TDS Amount,Section,Date\nMock Deductee 1,ABCDE1234F,10000,194C,2024-11-15\nMock Deductee 2,FGHIJ5678K,25000,194J,2024-11-18`
        : `TDS Return ${returnType}\nAssessment Year: ${assessmentYear}\nQuarter: ${quarter}\n\nDeductor Details:\nTAN: ${returnData.deductorTan}\nName: ${returnData.deductorName}\nPAN: ${returnData.deductorPan}\n\nSummary:\nTotal Deductees: ${returnData.totalDeductees}\nTotal TDS Deducted: ₹${returnData.totalTdsDeducted.toLocaleString()}\nTotal TDS Deposited: ₹${returnData.totalTdsDeposited.toLocaleString()}\nTotal Challans: ${returnData.totalChallanCount}`;

      // Create blob and download
      const blob = new Blob([mockContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = mockFileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      toast.success(`Return downloaded successfully (${format.toUpperCase()} format)`);
      
      // Uncomment when backend is ready:
      /*
      const response = await fetch('/api/tds/download-return', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
        body: JSON.stringify({
          returnType,
          assessmentYear,
          quarter,
          format,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        
        let extension = format === 'fvu' ? 'txt' : format;
        a.download = `${returnType}_${assessmentYear}_${quarter}_${Date.now()}.${extension}`;
        a.click();
        
        toast.success(`Return downloaded successfully (${format.toUpperCase()} format)`);
      } else {
        toast.error('Failed to download return');
      }
      */
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download return');
    }
  };

  const getQuarterInfo = () => {
    return QUARTERS.find(q => q.value === quarter);
  };

  const getReturnTypeInfo = () => {
    return RETURN_TYPES.find(r => r.value === returnType);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-3">
            <Shield className="h-7 w-7 text-blue-600" />
            TDS Return Generator (CBDT Compliant)
          </h2>
          <p className="text-muted-foreground mt-1">
            Generate quarterly TDS returns for filing with Income Tax Department
          </p>
        </div>
      </div>

      {/* Return Configuration */}
      <Card className="p-6 space-y-6">
        <div>
          <h3 className="font-semibold text-lg mb-4">Return Configuration</h3>
          <Separator className="mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Return Type *</Label>
            <Select value={returnType} onValueChange={setReturnType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {RETURN_TYPES.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    <div>
                      <div className="font-medium">{type.label}</div>
                      <div className="text-xs text-muted-foreground">{type.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {getReturnTypeInfo() && (
              <p className="text-xs text-muted-foreground">
                {getReturnTypeInfo()?.description}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Assessment Year *</Label>
            <Input
              value={assessmentYear}
              onChange={(e) => setAssessmentYear(e.target.value)}
              placeholder="2024-25"
            />
            <p className="text-xs text-muted-foreground">
              Financial year + 1
            </p>
          </div>

          <div className="space-y-2">
            <Label>Quarter *</Label>
            <Select value={quarter} onValueChange={setQuarter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {QUARTERS.map(q => (
                  <SelectItem key={q.value} value={q.value}>
                    <div>
                      <div className="font-medium">{q.label}</div>
                      <div className="text-xs text-muted-foreground">Due: {q.dueDate}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {getQuarterInfo() && (
              <p className="text-xs text-muted-foreground">
                Period: {getQuarterInfo()?.months} | Due: {getQuarterInfo()?.dueDate}
              </p>
            )}
          </div>
        </div>
      </Card>

      {/* Deductor Details */}
      <Card className="p-6 space-y-6">
        <div>
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-orange-600" />
            Deductor Information
          </h3>
          <Separator className="mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>TAN (Tax Deduction Account Number) *</Label>
            <Input
              value={deductorTan}
              onChange={(e) => setDeductorTan(e.target.value.toUpperCase())}
              placeholder="ABCD12345E"
              maxLength={10}
              className="uppercase"
            />
            <p className="text-xs text-muted-foreground">
              10-character TAN issued by Income Tax Department
            </p>
          </div>

          <div className="space-y-2">
            <Label>PAN (Permanent Account Number) *</Label>
            <Input
              value={deductorPan}
              onChange={(e) => setDeductorPan(e.target.value.toUpperCase())}
              placeholder="ABCDE1234F"
              maxLength={10}
              className="uppercase"
            />
            <p className="text-xs text-muted-foreground">
              10-character PAN of the deductor
            </p>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Deductor Name *</Label>
            <Input
              value={deductorName}
              onChange={(e) => setDeductorName(e.target.value)}
              placeholder="Enter company/organization name"
            />
          </div>

          <div className="space-y-2">
            <Label>Responsible Person Name *</Label>
            <Input
              value={responsiblePerson}
              onChange={(e) => setResponsiblePerson(e.target.value)}
              placeholder="Name of person responsible for TDS"
            />
          </div>

          <div className="space-y-2">
            <Label>Designation *</Label>
            <Input
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="e.g., Director, Accountant, CFO"
            />
          </div>
        </div>

        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Card className="p-4 bg-red-50 border-red-200">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-900">
                <p className="font-medium mb-2">Validation Errors:</p>
                <ul className="list-disc list-inside space-y-1">
                  {validationErrors.map((error, i) => (
                    <li key={i}>{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        )}
      </Card>

      {/* Generate Button */}
      <div className="flex justify-center">
        <Button 
          onClick={generateReturn} 
          disabled={loading}
          size="lg"
          className="saffron-gradient"
        >
          {loading ? (
            <>
              <div className="animate-spin h-5 w-5 mr-2 border-2 border-white border-t-transparent rounded-full" />
              Generating Return...
            </>
          ) : (
            <>
              <FileSpreadsheet className="h-5 w-5 mr-2" />
              Generate TDS Return
            </>
          )}
        </Button>
      </div>

      {/* Return Summary */}
      {returnData && (
        <Card className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Return Generated Successfully
            </h3>
            <Badge className="bg-green-100 text-green-700 border-green-300">
              {returnData.formStatus.toUpperCase()}
            </Badge>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4 bg-blue-50 border-blue-200">
              <p className="text-sm text-muted-foreground mb-1">Total Deductees</p>
              <p className="text-3xl font-bold text-blue-700">{returnData.totalDeductees}</p>
            </Card>

            <Card className="p-4 bg-green-50 border-green-200">
              <p className="text-sm text-muted-foreground mb-1">TDS Deducted</p>
              <p className="text-3xl font-bold text-green-700">
                ₹{returnData.totalTdsDeducted.toLocaleString()}
              </p>
            </Card>

            <Card className="p-4 bg-purple-50 border-purple-200">
              <p className="text-sm text-muted-foreground mb-1">TDS Deposited</p>
              <p className="text-3xl font-bold text-purple-700">
                ₹{returnData.totalTdsDeposited.toLocaleString()}
              </p>
            </Card>

            <Card className="p-4 bg-orange-50 border-orange-200">
              <p className="text-sm text-muted-foreground mb-1">Challans</p>
              <p className="text-3xl font-bold text-orange-700">{returnData.totalChallanCount}</p>
            </Card>
          </div>

          {/* Download Options */}
          <div className="space-y-4">
            <h4 className="font-medium">Download Return Files</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                onClick={() => downloadReturn('fvu')} 
                variant="outline"
                className="w-full"
              >
                <Download className="h-4 w-4 mr-2" />
                Download FVU File (.txt)
              </Button>

              <Button 
                onClick={() => downloadReturn('text')} 
                variant="outline"
                className="w-full"
              >
                <FileText className="h-4 w-4 mr-2" />
                Download Text File (.txt)
              </Button>

              <Button 
                onClick={() => downloadReturn('csv')} 
                variant="outline"
                className="w-full"
              >
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Download CSV File (.csv)
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Instructions */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-medium mb-3">Filing Instructions:</p>
            <ol className="list-decimal list-inside space-y-2">
              <li>Generate the TDS return using above form</li>
              <li>Download the FVU file (.txt format)</li>
              <li>Validate the file using "File Validation Utility (FVU)" software from NSDL/TRACES</li>
              <li>After successful validation, upload to TRACES portal (traces.gov.in)</li>
              <li>Generate Form 27A (Annexure-I) from TRACES</li>
              <li>Digitally sign using DSC (Digital Signature Certificate)</li>
              <li>Submit the return online</li>
              <li>Download acknowledgment after successful filing</li>
            </ol>
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded">
              <p className="font-medium text-amber-900 mb-2">⚠️ Important Links:</p>
              <ul className="space-y-1">
                <li>• TRACES Portal: <a href="https://traces.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-medium">traces.gov.in</a></li>
                <li>• FVU Download: <a href="https://www.tdscpc.gov.in/app/tapn/tdsfvu.xhtml" target="_blank" rel="noopener noreferrer" className="underline font-medium">tdscpc.gov.in/fvu</a></li>
                <li>• TDS Help: <a href="https://www.incometax.gov.in/iec/foportal" target="_blank" rel="noopener noreferrer" className="underline font-medium">incometax.gov.in</a></li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}