import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calculator, Save, RefreshCw, Download, IndianRupee } from 'lucide-react';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

export function IncomeTaxCalculator() {
  const [financialYear, setFinancialYear] = useState('2024-25');
  const [regime, setRegime] = useState<'old' | 'new'>('new');
  const [incomes, setIncomes] = useState({
    salary: 1500000,
    houseProperty: 0,
    businessProfession: 0,
    capitalGains: 0,
    otherSources: 0,
  });

  const [deductions, setDeductions] = useState({
    section80C: 150000,
    section80D: 25000,
    section80G: 0,
    section24B: 0,
    standardDeduction: 50000,
  });

  // Calculate total income
  const totalIncome = Object.values(incomes).reduce((sum, val) => sum + val, 0);
  
  // Calculate total deductions (only for old regime)
  const totalDeductions = regime === 'old' 
    ? Object.values(deductions).reduce((sum, val) => sum + val, 0)
    : deductions.standardDeduction; // Only standard deduction in new regime

  const taxableIncome = Math.max(0, totalIncome - totalDeductions);

  // Calculate tax based on regime
  const calculateTax = () => {
    let tax = 0;
    
    if (regime === 'new') {
      // New Regime Slabs (FY 2024-25)
      if (taxableIncome <= 300000) {
        tax = 0;
      } else if (taxableIncome <= 600000) {
        tax = (taxableIncome - 300000) * 0.05;
      } else if (taxableIncome <= 900000) {
        tax = 15000 + (taxableIncome - 600000) * 0.10;
      } else if (taxableIncome <= 1200000) {
        tax = 45000 + (taxableIncome - 900000) * 0.15;
      } else if (taxableIncome <= 1500000) {
        tax = 90000 + (taxableIncome - 1200000) * 0.20;
      } else {
        tax = 150000 + (taxableIncome - 1500000) * 0.30;
      }
    } else {
      // Old Regime Slabs
      if (taxableIncome <= 250000) {
        tax = 0;
      } else if (taxableIncome <= 500000) {
        tax = (taxableIncome - 250000) * 0.05;
      } else if (taxableIncome <= 1000000) {
        tax = 12500 + (taxableIncome - 500000) * 0.20;
      } else {
        tax = 112500 + (taxableIncome - 1000000) * 0.30;
      }
    }

    // Add 4% cess
    const totalTax = tax * 1.04;
    
    return {
      baseTax: tax,
      cess: tax * 0.04,
      totalTax: totalTax,
      effectiveRate: ((totalTax / totalIncome) * 100).toFixed(2),
    };
  };

  const taxCalculation = calculateTax();

  const handleReset = () => {
    setIncomes({
      salary: 0,
      houseProperty: 0,
      businessProfession: 0,
      capitalGains: 0,
      otherSources: 0,
    });
    setDeductions({
      section80C: 0,
      section80D: 0,
      section80G: 0,
      section24B: 0,
      standardDeduction: 50000,
    });
    toast.success('Calculator reset successfully');
  };

  const handleSave = () => {
    const calculation = {
      financialYear,
      regime,
      totalIncome,
      totalDeductions,
      taxableIncome,
      ...taxCalculation,
      savedAt: new Date().toLocaleString(),
    };
    console.log('Saved Calculation:', calculation);
    toast.success('Tax calculation saved successfully!', {
      description: `FY ${financialYear} - ${regime === 'new' ? 'New' : 'Old'} Regime`
    });
  };

  const handleDownload = () => {
    const report = `
╔═══════════════════════════════════════════════════════════╗
║          INCOME TAX CALCULATION REPORT                     ║
║          Financial Year: ${financialYear}                 ║
║          Tax Regime: ${regime === 'new' ? 'New' : 'Old'}                                    ║
╚═══════════════════════════════════════════════════════════╝

INCOME DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Salary Income:              ₹${incomes.salary.toLocaleString('en-IN')}
House Property Income:      ₹${incomes.houseProperty.toLocaleString('en-IN')}
Business/Profession Income: ₹${incomes.businessProfession.toLocaleString('en-IN')}
Capital Gains:              ₹${incomes.capitalGains.toLocaleString('en-IN')}
Other Sources:              ₹${incomes.otherSources.toLocaleString('en-IN')}
                           ─────────────────────
Total Income:               ₹${totalIncome.toLocaleString('en-IN')}

DEDUCTIONS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Section 80C:                ₹${deductions.section80C.toLocaleString('en-IN')}
Section 80D:                ₹${deductions.section80D.toLocaleString('en-IN')}
Section 80G:                ₹${deductions.section80G.toLocaleString('en-IN')}
Section 24B:                ₹${deductions.section24B.toLocaleString('en-IN')}
Standard Deduction:         ₹${deductions.standardDeduction.toLocaleString('en-IN')}
                           ─────────────────────
Total Deductions:           ₹${totalDeductions.toLocaleString('en-IN')}

TAX CALCULATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Taxable Income:             ₹${taxableIncome.toLocaleString('en-IN')}
Base Tax:                   ₹${Math.round(taxCalculation.baseTax).toLocaleString('en-IN')}
Health & Education Cess:    ₹${Math.round(taxCalculation.cess).toLocaleString('en-IN')}
                           ─────────────────────
Total Tax Liability:        ₹${Math.round(taxCalculation.totalTax).toLocaleString('en-IN')}
Effective Tax Rate:         ${taxCalculation.effectiveRate}%

Generated on: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Tax_Calculation_FY${financialYear}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Tax calculation report downloaded!');
  };

  return (
    <div className="space-y-6">
      {/* Tax Regime Selection */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Calculator className="h-6 w-6 text-indigo-600" />
              Income Tax Calculator
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Calculate your tax liability for Financial Year {financialYear}
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={financialYear}
              onChange={(e) => setFinancialYear(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >
              <option value="2024-25">FY 2024-25</option>
              <option value="2023-24">FY 2023-24</option>
              <option value="2022-23">FY 2022-23</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card 
            className={`p-4 cursor-pointer transition-all ${
              regime === 'new' 
                ? 'bg-indigo-50 border-indigo-500 border-2' 
                : 'hover:bg-gray-50'
            }`}
            onClick={() => setRegime('new')}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">New Tax Regime</h3>
                <p className="text-xs text-muted-foreground mt-1">Lower rates, no deductions</p>
              </div>
              {regime === 'new' && <Badge className="bg-indigo-600">Selected</Badge>}
            </div>
            <div className="mt-3 text-xs text-muted-foreground">
              <p>Slabs: 0%, 5%, 10%, 15%, 20%, 30%</p>
              <p>Standard Deduction: ₹50,000</p>
            </div>
          </Card>

          <Card 
            className={`p-4 cursor-pointer transition-all ${
              regime === 'old' 
                ? 'bg-blue-50 border-blue-500 border-2' 
                : 'hover:bg-gray-50'
            }`}
            onClick={() => setRegime('old')}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Old Tax Regime</h3>
                <p className="text-xs text-muted-foreground mt-1">Higher rates, with deductions</p>
              </div>
              {regime === 'old' && <Badge className="bg-blue-600">Selected</Badge>}
            </div>
            <div className="mt-3 text-xs text-muted-foreground">
              <p>Slabs: 0%, 5%, 20%, 30%</p>
              <p>All deductions applicable (80C, 80D, etc.)</p>
            </div>
          </Card>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* Income Section */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <IndianRupee className="h-5 w-5 text-green-600" />
            Income Details
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="salary">Salary Income</Label>
              <Input
                id="salary"
                type="number"
                value={incomes.salary}
                onChange={(e) => setIncomes({ ...incomes, salary: Number(e.target.value) })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="houseProperty">Income from House Property</Label>
              <Input
                id="houseProperty"
                type="number"
                value={incomes.houseProperty}
                onChange={(e) => setIncomes({ ...incomes, houseProperty: Number(e.target.value) })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="business">Business/Profession Income</Label>
              <Input
                id="business"
                type="number"
                value={incomes.businessProfession}
                onChange={(e) => setIncomes({ ...incomes, businessProfession: Number(e.target.value) })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="capitalGains">Capital Gains</Label>
              <Input
                id="capitalGains"
                type="number"
                value={incomes.capitalGains}
                onChange={(e) => setIncomes({ ...incomes, capitalGains: Number(e.target.value) })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="otherSources">Income from Other Sources</Label>
              <Input
                id="otherSources"
                type="number"
                value={incomes.otherSources}
                onChange={(e) => setIncomes({ ...incomes, otherSources: Number(e.target.value) })}
                className="mt-1"
              />
            </div>
            <div className="pt-3 border-t">
              <div className="flex justify-between font-semibold">
                <span>Total Income:</span>
                <span className="text-green-700">₹{totalIncome.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Deductions Section */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            Deductions & Exemptions
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="section80C">Section 80C (PPF, LIC, ELSS, etc.)</Label>
              <Input
                id="section80C"
                type="number"
                value={deductions.section80C}
                onChange={(e) => setDeductions({ ...deductions, section80C: Number(e.target.value) })}
                className="mt-1"
                disabled={regime === 'new'}
              />
              <p className="text-xs text-muted-foreground mt-1">Max: ₹1,50,000</p>
            </div>
            <div>
              <Label htmlFor="section80D">Section 80D (Health Insurance)</Label>
              <Input
                id="section80D"
                type="number"
                value={deductions.section80D}
                onChange={(e) => setDeductions({ ...deductions, section80D: Number(e.target.value) })}
                className="mt-1"
                disabled={regime === 'new'}
              />
              <p className="text-xs text-muted-foreground mt-1">Max: ₹25,000 (Self) + ₹25,000 (Parents)</p>
            </div>
            <div>
              <Label htmlFor="section80G">Section 80G (Donations)</Label>
              <Input
                id="section80G"
                type="number"
                value={deductions.section80G}
                onChange={(e) => setDeductions({ ...deductions, section80G: Number(e.target.value) })}
                className="mt-1"
                disabled={regime === 'new'}
              />
            </div>
            <div>
              <Label htmlFor="section24B">Section 24B (Home Loan Interest)</Label>
              <Input
                id="section24B"
                type="number"
                value={deductions.section24B}
                onChange={(e) => setDeductions({ ...deductions, section24B: Number(e.target.value) })}
                className="mt-1"
                disabled={regime === 'new'}
              />
              <p className="text-xs text-muted-foreground mt-1">Max: ₹2,00,000</p>
            </div>
            <div>
              <Label htmlFor="standardDeduction">Standard Deduction</Label>
              <Input
                id="standardDeduction"
                type="number"
                value={deductions.standardDeduction}
                onChange={(e) => setDeductions({ ...deductions, standardDeduction: Number(e.target.value) })}
                className="mt-1"
              />
            </div>
            <div className="pt-3 border-t">
              <div className="flex justify-between font-semibold">
                <span>Total Deductions:</span>
                <span className="text-blue-700">₹{totalDeductions.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tax Calculation Result */}
      <Card className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50">
        <h3 className="font-semibold text-lg mb-4">Tax Calculation Summary</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Income:</span>
              <span className="font-semibold">₹{totalIncome.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Less: Deductions:</span>
              <span className="font-semibold text-blue-700">-₹{totalDeductions.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between font-bold border-t pt-3">
              <span>Taxable Income:</span>
              <span className="text-indigo-700">₹{taxableIncome.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Base Tax:</span>
              <span className="font-semibold">₹{Math.round(taxCalculation.baseTax).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Health & Education Cess (4%):</span>
              <span className="font-semibold">₹{Math.round(taxCalculation.cess).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between font-bold border-t pt-3">
              <span>Total Tax Liability:</span>
              <span className="text-red-700 text-xl">₹{Math.round(taxCalculation.totalTax).toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t flex items-center justify-between">
          <div>
            <Badge className="bg-indigo-600 text-base px-4 py-2">
              Effective Tax Rate: {taxCalculation.effectiveRate}%
            </Badge>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleReset}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button variant="outline" onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Calculation
            </Button>
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
