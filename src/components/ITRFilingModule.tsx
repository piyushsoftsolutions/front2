import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { FileText, Upload, Download, CheckCircle, AlertCircle, Calendar, Eye } from 'lucide-react';
import { toast } from 'sonner';

interface ITRFiling {
  assessmentYear: string;
  financialYear: string;
  itrForm: string;
  status: 'not-filed' | 'filed' | 'processed' | 'verified';
  filingDate?: string;
  acknowledgmentNo?: string;
  verificationDate?: string;
  refundStatus?: string;
  refundAmount?: number;
}

export function ITRFilingModule() {
  const [selectedYear, setSelectedYear] = useState('2024-25');

  // Mock ITR filing history
  const itrFilings: ITRFiling[] = [
    {
      assessmentYear: '2024-25',
      financialYear: '2023-24',
      itrForm: 'ITR-3',
      status: 'verified',
      filingDate: '25-Jul-2024',
      acknowledgmentNo: '123456789012345',
      verificationDate: '30-Jul-2024',
      refundStatus: 'Processed',
      refundAmount: 45000,
    },
    {
      assessmentYear: '2023-24',
      financialYear: '2022-23',
      itrForm: 'ITR-3',
      status: 'verified',
      filingDate: '20-Jul-2023',
      acknowledgmentNo: '987654321098765',
      verificationDate: '25-Jul-2023',
      refundStatus: 'Processed',
      refundAmount: 32000,
    },
    {
      assessmentYear: '2025-26',
      financialYear: '2024-25',
      itrForm: 'ITR-3',
      status: 'not-filed',
    },
  ];

  const currentFiling = itrFilings.find(itr => itr.financialYear === selectedYear);

  const handleStartFiling = () => {
    toast.info('Starting ITR Filing Process', {
      description: `FY ${selectedYear} - ITR-3 Form`
    });
    console.log('Start ITR Filing for:', selectedYear);
  };

  const handleViewPrefilledData = () => {
    toast.info('Fetching pre-filled data from Income Tax Portal', {
      description: 'This will show Form 26AS, AIS, and TIS data'
    });
    console.log('View Pre-filled Data:', selectedYear);
  };

  const handleViewReturn = (filing: ITRFiling) => {
    toast.info(`Viewing ITR for AY ${filing.assessmentYear}`, {
      description: `Filed on: ${filing.filingDate}`
    });
    console.log('View Return:', filing);
  };

  const handleDownloadReturn = (filing: ITRFiling) => {
    const report = `
INCOME TAX RETURN - ${filing.itrForm}
═══════════════════════════════════════════════════

Assessment Year: ${filing.assessmentYear}
Financial Year: ${filing.financialYear}
ITR Form: ${filing.itrForm}
Filing Date: ${filing.filingDate || 'Not Filed'}
Acknowledgment No: ${filing.acknowledgmentNo || 'N/A'}
Status: ${filing.status}

${filing.refundAmount ? `
REFUND DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Refund Amount: ₹${filing.refundAmount.toLocaleString('en-IN')}
Refund Status: ${filing.refundStatus}
` : ''}

Generated on: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ITR_${filing.itrForm}_AY${filing.assessmentYear}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('ITR downloaded successfully!');
  };

  const handleFileNow = (filing: ITRFiling) => {
    toast.info(`Filing ITR for AY ${filing.assessmentYear}`, {
      description: 'Redirecting to ITR filing portal...'
    });
    console.log('File Now:', filing);
  };

  const handleExportHistory = () => {
    const report = `
ITR FILING HISTORY
═══════════════════════════════════════════════════

${itrFilings.map(filing => `
Assessment Year: ${filing.assessmentYear}
Financial Year: ${filing.financialYear}
ITR Form: ${filing.itrForm}
Filing Date: ${filing.filingDate || 'Not Filed'}
Acknowledgment: ${filing.acknowledgmentNo || 'N/A'}
Status: ${filing.status}
${filing.refundAmount ? `Refund: ₹${filing.refundAmount.toLocaleString('en-IN')}` : ''}
${'─'.repeat(50)}
`).join('\n')}

Generated on: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ITR_Filing_History.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('ITR filing history downloaded!');
  };

  return (
    <div className="space-y-6">
      {/* Current Year ITR Status */}
      <Card className={`p-6 ${
        currentFiling?.status === 'not-filed' 
          ? 'bg-orange-50 border-orange-200' 
          : 'bg-green-50 border-green-200'
      }`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                currentFiling?.status === 'not-filed' 
                  ? 'bg-orange-600 text-white' 
                  : 'bg-green-600 text-white'
              }`}>
                {currentFiling?.status === 'not-filed' ? (
                  <AlertCircle className="h-6 w-6" />
                ) : (
                  <CheckCircle className="h-6 w-6" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold">ITR for FY {selectedYear}</h3>
                <p className="text-sm text-muted-foreground">
                  Assessment Year: {selectedYear.split('-')[0] === '2024' ? '2025-26' : '2024-25'}
                </p>
              </div>
              <Badge 
                variant={currentFiling?.status === 'not-filed' ? 'destructive' : 'default'}
                className="ml-4"
              >
                {currentFiling?.status === 'not-filed' ? 'Not Filed' : 'Filed & Verified'}
              </Badge>
            </div>

            {currentFiling?.status === 'not-filed' ? (
              <div className="ml-15 space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-orange-600" />
                  <p className="text-sm">
                    Due Date: <strong>31st July 2025</strong> (For individuals without audit)
                  </p>
                </div>
                <div className="flex gap-3 mt-4">
                  <Button className="bg-gradient-to-r from-indigo-600 to-purple-600" onClick={handleStartFiling}>
                    <Upload className="h-4 w-4 mr-2" />
                    Start ITR Filing
                  </Button>
                  <Button variant="outline" onClick={handleViewPrefilledData}>
                    <FileText className="h-4 w-4 mr-2" />
                    View Pre-filled Data
                  </Button>
                </div>
              </div>
            ) : (
              <div className="ml-15 grid grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">ITR Form</p>
                  <p className="font-semibold">{currentFiling?.itrForm}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Filing Date</p>
                  <p className="font-semibold">{currentFiling?.filingDate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Acknowledgment No.</p>
                  <p className="font-semibold font-mono text-sm">{currentFiling?.acknowledgmentNo}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Verification</p>
                  <p className="font-semibold text-green-700">{currentFiling?.verificationDate}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* ITR Filing Process Steps */}
      {currentFiling?.status === 'not-filed' && (
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4">ITR Filing Process</h3>
          <div className="grid grid-cols-5 gap-4">
            {[
              { step: 1, title: 'Gather Documents', desc: 'Form 16, 26AS, AIS' },
              { step: 2, title: 'Choose ITR Form', desc: 'ITR-1 to ITR-7' },
              { step: 3, title: 'Fill Details', desc: 'Income, Deductions, Tax' },
              { step: 4, title: 'Submit Return', desc: 'Upload XML/JSON' },
              { step: 5, title: 'E-Verify', desc: 'Aadhaar OTP/DSC' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center mx-auto mb-2">
                  {item.step}
                </div>
                <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* ITR Filing History */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="h-6 w-6 text-indigo-600" />
              ITR Filing History
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Track your past income tax return filings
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
            <Button variant="outline" onClick={handleExportHistory}>
              <Download className="h-4 w-4 mr-2" />
              Export History
            </Button>
          </div>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3 font-semibold text-sm">Assessment Year</th>
                <th className="text-left p-3 font-semibold text-sm">Financial Year</th>
                <th className="text-left p-3 font-semibold text-sm">ITR Form</th>
                <th className="text-left p-3 font-semibold text-sm">Filing Date</th>
                <th className="text-left p-3 font-semibold text-sm">Acknowledgment No.</th>
                <th className="text-left p-3 font-semibold text-sm">Status</th>
                <th className="text-right p-3 font-semibold text-sm">Refund</th>
                <th className="text-center p-3 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {itrFilings.map((filing, index) => (
                <tr key={index} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-3 font-medium">{filing.assessmentYear}</td>
                  <td className="p-3">{filing.financialYear}</td>
                  <td className="p-3">
                    <Badge variant="outline">{filing.itrForm}</Badge>
                  </td>
                  <td className="p-3 text-sm">
                    {filing.filingDate || <span className="text-muted-foreground">-</span>}
                  </td>
                  <td className="p-3 text-sm font-mono">
                    {filing.acknowledgmentNo || <span className="text-muted-foreground">-</span>}
                  </td>
                  <td className="p-3">
                    <Badge 
                      variant={
                        filing.status === 'verified' ? 'default' :
                        filing.status === 'filed' ? 'secondary' :
                        filing.status === 'processed' ? 'outline' :
                        'destructive'
                      }
                    >
                      {filing.status === 'not-filed' ? 'Not Filed' :
                       filing.status === 'filed' ? 'Filed' :
                       filing.status === 'processed' ? 'Processed' :
                       'Verified'}
                    </Badge>
                  </td>
                  <td className="p-3 text-right font-semibold text-green-700">
                    {filing.refundAmount 
                      ? `₹${filing.refundAmount.toLocaleString('en-IN')}` 
                      : <span className="text-muted-foreground">-</span>
                    }
                  </td>
                  <td className="p-3 text-center">
                    {filing.status !== 'not-filed' ? (
                      <div className="flex gap-2 justify-center">
                        <Button variant="ghost" size="sm" onClick={() => handleViewReturn(filing)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDownloadReturn(filing)}>
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" className="bg-indigo-600" onClick={() => handleFileNow(filing)}>
                        File Now
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Refund Status */}
      {currentFiling?.status === 'verified' && currentFiling.refundAmount && (
        <Card className="p-6 bg-green-50 border-green-200">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Refund Status - AY {currentFiling.assessmentYear}
          </h3>
          <div className="grid grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Refund Amount</p>
              <p className="text-2xl font-bold text-green-700">
                ₹{currentFiling.refundAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Refund Status</p>
              <Badge className="bg-green-600">{currentFiling.refundStatus}</Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Credit Date</p>
              <p className="font-semibold">05-Sep-2024</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Bank Account</p>
              <p className="font-semibold">HDFC BANK - **4567</p>
            </div>
          </div>
        </Card>
      )}

      {/* ITR Form Guide */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-3">Which ITR Form Should You File?</h3>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">ITR-1 (SAHAJ)</h4>
            <ul className="space-y-1 text-muted-foreground text-xs">
              <li>• Salary income up to ₹50 lakhs</li>
              <li>• One house property</li>
              <li>• Other sources income</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">ITR-2</h4>
            <ul className="space-y-1 text-muted-foreground text-xs">
              <li>• Salary & multiple house properties</li>
              <li>• Capital gains income</li>
              <li>• Foreign income/assets</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">ITR-3</h4>
            <ul className="space-y-1 text-muted-foreground text-xs">
              <li>• Business/Professional income</li>
              <li>• Partnership firm partners</li>
              <li>• All income heads</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
