import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { DatePicker } from "../../../components/ui/date-picker";
import { Textarea } from "../../../components/ui/textarea";
import { Switch } from "../../../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { Calculator, Save } from "lucide-react";
import { TDSSection } from "./TDS";
import { parseLocalDate, formatLocalDate } from '../../../utils/dateHelpers';

interface TDSFormProps {
  tds?: TDSSection;
  onSave: (tdsData: Omit<TDSSection, 'id'>) => void;
  onCancel: () => void;
}

const frequencyOptions = [
  { value: 'per_transaction', label: 'Per Transaction' },
  { value: 'financial_year', label: 'Financial Year' },
  { value: 'monthly', label: 'Monthly' }
];

const commonDeductorTypes = [
  'Employer',
  'Bank/Financial institutions',
  'Company paying dividends',
  'Individual/HUF (if under tax audit)',
  'Company, Firm',
  'Tenant (if liable for tax audit)',
  'Buyer of property',
  'All persons making payment',
  'Any resident making payment to non-resident',
  'Individuals/HUFs (not liable for audit)',
  'E-commerce operator',
  'Banking company, co-operative society, post office',
  'Company/Government',
  'Person responsible for paying winnings',
  'Life insurance company'
];

const commonPaymentTypes = [
  'Salary payments',
  'Interest income',
  'Dividend payments',
  'Payments to contractors/sub-contractors',
  'Rent payments',
  'Professional and technical services',
  'Property purchase',
  'Commission or brokerage',
  'Payments to non-residents',
  'Payment to e-commerce participant',
  'Cash withdrawal',
  'Interest on securities',
  'Lottery/gambling winnings',
  'Life insurance policy payouts'
];

export function TDSForm({ tds, onSave, onCancel }: TDSFormProps) {
  const isEdit = Boolean(tds);

  const [formData, setFormData] = useState<Omit<TDSSection, 'id'>>(tds || {
    section: '',
    sectionCode: '',
    description: '',
    deductorType: '',
    paymentType: '',
    threshold: 0,
    thresholdSeniorCitizen: undefined,
    rate: 0,
    rateIndividual: undefined,
    rateOthers: undefined,
    applicableFrom: formatLocalDate(new Date()),
    isActive: true,
    notes: '',
    exemptionLimit: undefined,
    frequency: 'per_transaction'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.section.trim()) {
      newErrors.section = 'TDS Section name is required';
    }
    if (!formData.sectionCode.trim()) {
      newErrors.sectionCode = 'Section code is required';
    }
    if (!formData.deductorType.trim()) {
      newErrors.deductorType = 'Deductor type is required';
    }
    if (!formData.paymentType.trim()) {
      newErrors.paymentType = 'Payment type is required';
    }
    if (formData.rate <= 0) {
      newErrors.rate = 'TDS rate must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-lg bg-amber-600 text-white">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-medium">
            {isEdit ? 'Edit TDS Section' : 'New TDS Section'}
          </h2>
          <p className="text-muted-foreground">
            Configure Tax Deducted at Source (TDS) section
          </p>
        </div>
      </div>

      {/* Basic Details */}
      <Card>
        <CardHeader>
          <CardTitle>Section Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="section">TDS Section Name *</Label>
              <Input
                id="section"
                value={formData.section}
                onChange={(e) => updateField('section', e.target.value)}
                placeholder="e.g., Section 194A"
              />
              {errors.section && <p className="text-sm text-destructive">{errors.section}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sectionCode">Section Code *</Label>
              <Input
                id="sectionCode"
                value={formData.sectionCode}
                onChange={(e) => updateField('sectionCode', e.target.value)}
                placeholder="e.g., 194A"
              />
              {errors.sectionCode && <p className="text-sm text-destructive">{errors.sectionCode}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Describe the TDS section..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="deductorType">Deductor Type *</Label>
              <Select
                value={formData.deductorType}
                onValueChange={(value) => updateField('deductorType', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select deductor type" />
                </SelectTrigger>
                <SelectContent>
                  {commonDeductorTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.deductorType && <p className="text-sm text-destructive">{errors.deductorType}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentType">Payment Type *</Label>
              <Select
                value={formData.paymentType}
                onValueChange={(value) => updateField('paymentType', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select payment type" />
                </SelectTrigger>
                <SelectContent>
                  {commonPaymentTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.paymentType && <p className="text-sm text-destructive">{errors.paymentType}</p>}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rates & Thresholds */}
      <Card>
        <CardHeader>
          <CardTitle>TDS Rates & Thresholds</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rate">TDS Rate (%) *</Label>
              <Input
                id="rate"
                type="number"
                step="0.01"
                value={formData.rate}
                onChange={(e) => updateField('rate', parseFloat(e.target.value) || 0)}
                placeholder="10.00"
              />
              {errors.rate && <p className="text-sm text-destructive">{errors.rate}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="rateIndividual">Rate - Individual (%)</Label>
              <Input
                id="rateIndividual"
                type="number"
                step="0.01"
                value={formData.rateIndividual || ''}
                onChange={(e) => updateField('rateIndividual', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rateOthers">Rate - Others (%)</Label>
              <Input
                id="rateOthers"
                type="number"
                step="0.01"
                value={formData.rateOthers || ''}
                onChange={(e) => updateField('rateOthers', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="threshold">Threshold Amount (₹)</Label>
              <Input
                id="threshold"
                type="number"
                value={formData.threshold}
                onChange={(e) => updateField('threshold', parseFloat(e.target.value) || 0)}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="thresholdSeniorCitizen">Threshold - Senior Citizen (₹)</Label>
              <Input
                id="thresholdSeniorCitizen"
                type="number"
                value={formData.thresholdSeniorCitizen || ''}
                onChange={(e) => updateField('thresholdSeniorCitizen', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="exemptionLimit">Exemption Limit (₹)</Label>
              <Input
                id="exemptionLimit"
                type="number"
                value={formData.exemptionLimit || ''}
                onChange={(e) => updateField('exemptionLimit', parseFloat(e.target.value) || undefined)}
                placeholder="Optional"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select
              value={formData.frequency}
              onValueChange={(value: any) => updateField('frequency', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {frequencyOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Additional Details */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="applicableFrom">Applicable From</Label>
              <DatePicker 
                restrictToFinancialYear={false}
                date={parseLocalDate(formData.applicableFrom)} 
                onDateChange={(date) => updateField('applicableFrom', formatLocalDate(date))} 
              />
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <Label htmlFor="isActive" className="cursor-pointer">Active Status</Label>
              <Switch
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => updateField('isActive', checked)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Additional notes or compliance details..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          <Save className="h-4 w-4 mr-2" />
          {isEdit ? 'Update TDS Section' : 'Save TDS Section'}
        </Button>
      </div>
    </form>
  );
}
