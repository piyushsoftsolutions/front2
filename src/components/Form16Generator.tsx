import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { User, Download, Eye, Plus, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface Employee {
  id: string;
  name: string;
  pan: string;
  designation: string;
  grossSalary: number;
  taxDeducted: number;
  financialYear: string;
  form16Generated: boolean;
  generatedDate?: string;
}

export function Form16Generator() {
  const [selectedYear, setSelectedYear] = useState('2024-25');

  // Mock employee data
  const employees: Employee[] = [
    {
      id: 'EMP-001',
      name: 'Rajesh Kumar',
      pan: 'ABCDE1234F',
      designation: 'Manager',
      grossSalary: 1200000,
      taxDeducted: 125000,
      financialYear: '2024-25',
      form16Generated: true,
      generatedDate: '15-May-2024',
    },
    {
      id: 'EMP-002',
      name: 'Priya Sharma',
      pan: 'FGHIJ5678K',
      designation: 'Senior Executive',
      grossSalary: 900000,
      taxDeducted: 75000,
      financialYear: '2024-25',
      form16Generated: true,
      generatedDate: '15-May-2024',
    },
    {
      id: 'EMP-003',
      name: 'Amit Patel',
      pan: 'LMNOP9012Q',
      designation: 'Executive',
      grossSalary: 600000,
      taxDeducted: 35000,
      financialYear: '2024-25',
      form16Generated: false,
    },
    {
      id: 'EMP-004',
      name: 'Sneha Desai',
      pan: 'RSTUV3456W',
      designation: 'Team Leader',
      grossSalary: 1000000,
      taxDeducted: 95000,
      financialYear: '2024-25',
      form16Generated: true,
      generatedDate: '15-May-2024',
    },
    {
      id: 'EMP-005',
      name: 'Vikram Singh',
      pan: 'WXYZ7890A',
      designation: 'Assistant Manager',
      grossSalary: 850000,
      taxDeducted: 68000,
      financialYear: '2024-25',
      form16Generated: false,
    },
  ];

  const filteredEmployees = employees.filter(emp => emp.financialYear === selectedYear);
  const totalEmployees = filteredEmployees.length;
  const form16Generated = filteredEmployees.filter(emp => emp.form16Generated).length;
  const form16Pending = totalEmployees - form16Generated;
  const totalTaxDeducted = filteredEmployees.reduce((sum, emp) => sum + emp.taxDeducted, 0);

  const handleGenerateAll = () => {
    const pendingCount = form16Pending;
    toast.success('Generating Form 16 for all pending employees', {
      description: `${pendingCount} Form 16 certificates will be generated`
    });
    console.log('Generate All Pending Form 16');
  };

  const handleDownloadAll = () => {
    toast.success('Downloading all Form 16 certificates', {
      description: `${form16Generated} certificates as ZIP file`
    });
    console.log('Download All Form 16');
  };

  const handleViewForm16 = (employee: Employee) => {
    toast.info(`Viewing Form 16 for ${employee.name}`, {
      description: `PAN: ${employee.pan}, TDS: ₹${employee.taxDeducted.toLocaleString('en-IN')}`
    });
    console.log('View Form 16:', employee);
  };

  const handleDownloadForm16 = (employee: Employee) => {
    const report = `
FORM 16 - TDS CERTIFICATE
═══════════════════════════════════════════════════

PART A - CERTIFICATE UNDER SECTION 203

Financial Year: ${employee.financialYear}
Employee Details:
  Name: ${employee.name}
  PAN: ${employee.pan}
  Employee ID: ${employee.id}
  Designation: ${employee.designation}

PART B - DETAILS OF SALARY PAID AND TAX DEDUCTED

Gross Salary: ₹${employee.grossSalary.toLocaleString('en-IN')}
Tax Deducted at Source: ₹${employee.taxDeducted.toLocaleString('en-IN')}

Certificate Generated: ${employee.generatedDate}
Generated on: ${new Date().toLocaleString()}

This is a computer-generated document.
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Form16_${employee.id}_${employee.name.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success(`Form 16 downloaded for ${employee.name}!`);
  };

  const handleGenerateForm16 = (employee: Employee) => {
    toast.success(`Generating Form 16 for ${employee.name}`, {
      description: 'Certificate will be ready in a moment'
    });
    console.log('Generate Form 16:', employee);
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-muted-foreground mb-1">Total Employees</p>
          <p className="text-2xl font-bold text-blue-700">{totalEmployees}</p>
          <Badge variant="outline" className="mt-2 text-xs">FY {selectedYear}</Badge>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200">
          <p className="text-sm text-muted-foreground mb-1">Form 16 Generated</p>
          <p className="text-2xl font-bold text-green-700">{form16Generated}</p>
          <Badge variant="outline" className="mt-2 text-xs text-green-700">
            {((form16Generated / totalEmployees) * 100).toFixed(0)}% Complete
          </Badge>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200">
          <p className="text-sm text-muted-foreground mb-1">Pending Generation</p>
          <p className="text-2xl font-bold text-orange-700">{form16Pending}</p>
          <Badge variant="destructive" className="mt-2 text-xs">Action Required</Badge>
        </Card>

        <Card className="p-4 bg-indigo-50 border-indigo-200">
          <p className="text-sm text-muted-foreground mb-1">Total TDS</p>
          <p className="text-2xl font-bold text-indigo-700">₹{(totalTaxDeducted / 100000).toFixed(2)}L</p>
          <Badge variant="outline" className="mt-2 text-xs">Deducted</Badge>
        </Card>
      </div>

      {/* Form 16 Generation */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <User className="h-6 w-6 text-indigo-600" />
              Form 16 - TDS Certificate Generator
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Generate Form 16 Part A & B for employees
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >
              <option value="2024-25">FY 2024-25</option>
              <option value="2023-24">FY 2023-24</option>
              <option value="2022-23">FY 2022-23</option>
            </select>
            <Button 
              className="bg-gradient-to-r from-indigo-600 to-purple-600"
              disabled={form16Pending === 0}
              onClick={handleGenerateAll}
            >
              <Plus className="h-4 w-4 mr-2" />
              Generate All Pending
            </Button>
            <Button variant="outline" onClick={handleDownloadAll}>
              <Download className="h-4 w-4 mr-2" />
              Download All
            </Button>
          </div>
        </div>

        {/* Employees Table */}
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3 font-semibold text-sm">Employee Details</th>
                <th className="text-left p-3 font-semibold text-sm">PAN</th>
                <th className="text-left p-3 font-semibold text-sm">Designation</th>
                <th className="text-right p-3 font-semibold text-sm">Gross Salary</th>
                <th className="text-right p-3 font-semibold text-sm">TDS Deducted</th>
                <th className="text-left p-3 font-semibold text-sm">Form 16 Status</th>
                <th className="text-center p-3 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-3">
                    <div>
                      <p className="font-medium text-blue-600">{employee.name}</p>
                      <p className="text-xs text-muted-foreground">{employee.id}</p>
                    </div>
                  </td>
                  <td className="p-3 font-mono text-sm">{employee.pan}</td>
                  <td className="p-3 text-sm">{employee.designation}</td>
                  <td className="p-3 text-right text-sm">
                    ₹{employee.grossSalary.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-right text-sm font-semibold text-green-700">
                    ₹{employee.taxDeducted.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">
                    {employee.form16Generated ? (
                      <div>
                        <Badge className="bg-green-600 mb-1">Generated</Badge>
                        <p className="text-xs text-muted-foreground">
                          Date: {employee.generatedDate}
                        </p>
                      </div>
                    ) : (
                      <Badge variant="destructive">Pending</Badge>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2 justify-center">
                      {employee.form16Generated ? (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleViewForm16(employee)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDownloadForm16(employee)}>
                            <Download className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" className="bg-indigo-600" onClick={() => handleGenerateForm16(employee)}>
                          <Plus className="h-4 w-4 mr-1" />
                          Generate
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-blue-50 border-t-2 border-blue-200">
              <tr>
                <td colSpan={3} className="p-3 font-bold text-right">Total:</td>
                <td className="p-3 text-right font-bold">
                  ₹{filteredEmployees.reduce((sum, emp) => sum + emp.grossSalary, 0).toLocaleString('en-IN')}
                </td>
                <td className="p-3 text-right font-bold text-green-700">
                  ₹{totalTaxDeducted.toLocaleString('en-IN')}
                </td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>

      {/* Form 16 Information */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-600" />
          About Form 16
        </h3>
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-medium mb-2">What is Form 16?</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• TDS certificate issued by employer to employee</li>
              <li>• Shows salary paid and tax deducted during the financial year</li>
              <li>• Required for filing Income Tax Return (ITR)</li>
              <li>• Must be issued by 15th June of assessment year</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Form 16 Parts</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• <strong>Part A:</strong> Details from TDS returns (Form 24Q)</li>
              <li>• <strong>Part B:</strong> Salary breakup and tax computation</li>
              <li>• Both parts together constitute complete Form 16</li>
              <li>• Must be digitally signed by employer</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
