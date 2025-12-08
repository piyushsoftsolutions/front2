/**
 * Maker Entry - Create and submit authorization requests
 */

import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { Send, Save, FileText, AlertCircle, Shield, Users, ArrowRight, CheckCircle, Info } from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Badge } from '../../../components/ui/badge';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { HelpTooltip, FieldLabel, InlineHelp } from '../../../components/HelpTooltip';
import { authorizationApi } from '../api/authorizationApi';
import { AuthorizationRequest, TransactionType, RiskLevel } from '../types/authorizationTypes';

interface MakerEntryProps {
  onSuccess?: (request: AuthorizationRequest) => void;
  onCancel?: () => void;
}

// Mock series data with authorization info (in real app, fetch from backend)
const availableSeries = [
  {
    id: 'INV-2024',
    code: 'INV-2024',
    description: 'Sales Invoice 2024',
    type: 'invoice' as TransactionType,
    requiresAuthorization: true,
    autoRouting: true,
    approvalLevels: [
      {
        level: 1,
        name: 'Junior Checker',
        minAmount: 0,
        maxAmount: 50000,
        approvers: ['Rajesh Kumar', 'Priya Sharma']
      },
      {
        level: 2,
        name: 'Senior Manager',
        minAmount: 50000,
        maxAmount: 999999999,
        approvers: ['Sunita Reddy']
      }
    ]
  },
  {
    id: 'PUR-2024',
    code: 'PUR-2024',
    description: 'Purchase Entry 2024',
    type: 'purchase' as TransactionType,
    requiresAuthorization: true,
    autoRouting: true,
    approvalLevels: [
      {
        level: 1,
        name: 'Purchase Checker',
        minAmount: 0,
        maxAmount: 100000,
        approvers: ['Vikram Singh', 'Neha Gupta']
      },
      {
        level: 2,
        name: 'Purchase Manager',
        minAmount: 100000,
        maxAmount: 999999999,
        approvers: ['Amit Patel']
      }
    ]
  },
  {
    id: 'JV-2024',
    code: 'JV-2024',
    description: 'Journal Voucher 2024',
    type: 'journal' as TransactionType,
    requiresAuthorization: true,
    autoRouting: false,
    approvalLevels: []
  },
  {
    id: 'SO-2024',
    code: 'SO-2024',
    description: 'Sales Order 2024',
    type: 'sales_order' as TransactionType,
    requiresAuthorization: false,
    autoRouting: false,
    approvalLevels: []
  },
  {
    id: 'RV-2024',
    code: 'RV-2024',
    description: 'Receipt Voucher 2024',
    type: 'receipt' as TransactionType,
    requiresAuthorization: true,
    autoRouting: true,
    approvalLevels: [
      {
        level: 1,
        name: 'Accounts Checker',
        minAmount: 0,
        maxAmount: 999999999,
        approvers: ['Rajesh Kumar']
      }
    ]
  }
];

export function MakerEntry({ onSuccess, onCancel }: MakerEntryProps) {
  const [loading, setLoading] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState<typeof availableSeries[0] | null>(null);
  const [amount, setAmount] = useState('');
  const [predictedRoute, setPredictedRoute] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    transactionType: 'invoice' as TransactionType,
    transactionNumber: '',
    amount: '',
    riskLevel: 'medium' as RiskLevel,
    makerComments: '',
    seriesId: ''
  });

  // Update predicted routing when series or amount changes
  useEffect(() => {
    if (selectedSeries && selectedSeries.requiresAuthorization && amount) {
      const amountNum = parseFloat(amount);
      if (!isNaN(amountNum) && selectedSeries.autoRouting) {
        const level = selectedSeries.approvalLevels?.find(
          l => amountNum >= (l.minAmount || 0) && amountNum <= (l.maxAmount || 999999999)
        );
        setPredictedRoute(level || null);
      } else {
        setPredictedRoute(null);
      }
    } else {
      setPredictedRoute(null);
    }
  }, [selectedSeries, amount]);

  const handleSeriesChange = (seriesId: string) => {
    const series = availableSeries.find(s => s.id === seriesId);
    setSelectedSeries(series || null);
    setFormData({ ...formData, seriesId, transactionType: series?.type || 'invoice' });
  };

  const handleSubmit = async (asDraft = false) => {
    try {
      setLoading(true);

      // Validation
      if (!formData.transactionNumber.trim()) {
        toast.error('Transaction number is required');
        return;
      }
      if (!formData.amount || parseFloat(formData.amount) <= 0) {
        toast.error('Valid amount is required');
        return;
      }

      // Create request
      const request = await authorizationApi.createDraft({
        transactionType: formData.transactionType,
        transactionId: `temp-${Date.now()}`,
        transactionNumber: formData.transactionNumber,
        amount: parseFloat(formData.amount),
        currency: 'INR',
        riskLevel: formData.riskLevel,
        makerId: 'user-001', // TODO: Get from auth context
        makerName: 'Current User',
        makerEmail: 'user@example.com',
        makerComments: formData.makerComments,
        companyId: 'comp-001',
        divisionId: 'div-001',
        financialYear: '2024-25',
        transactionData: {}
      });

      if (!asDraft) {
        // Submit for approval
        await authorizationApi.submitForApproval(request.id, formData.makerComments);
        toast.success('Request submitted for approval', {
          description: `${formData.transactionNumber} submitted successfully`
        });
      } else {
        toast.success('Draft saved', {
          description: 'You can submit it for approval later'
        });
      }

      onSuccess?.(request);
    } catch (error: any) {
      toast.error('Failed to save request', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const getRiskLevelColor = (level: RiskLevel) => {
    switch (level) {
      case 'low': return 'bg-forest-green/10 text-forest-green';
      case 'medium': return 'bg-warm-amber/20 text-warm-amber';
      case 'high': return 'bg-destructive/10 text-destructive';
    }
  };

  return (
    <TraditionalCard 
      title="Create Authorization Request"
      icon={<FileText className="h-5 w-5" />}
    >
      <div className="space-y-6">
        {/* Info Alert */}
        <Alert className="border-saffron/20 bg-cream/50">
          <AlertCircle className="h-4 w-4 text-saffron" />
          <AlertDescription>
            As a Maker, you can create and submit transactions for approval. 
            All transactions require Checker authorization before posting.
          </AlertDescription>
        </Alert>

        {/* Transaction Type */}
        <div className="space-y-2">
          <FieldLabel 
            label="Transaction Type"
            required
            htmlFor="transactionType"
            helpText="Select the type of business transaction you want to create. This determines which numbering series are available."
          />
          <Select 
            value={formData.transactionType}
            onValueChange={(value) => setFormData({ ...formData, transactionType: value as TransactionType })}
          >
            <SelectTrigger id="transactionType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="invoice">Sales Invoice</SelectItem>
              <SelectItem value="purchase">Purchase</SelectItem>
              <SelectItem value="voucher">Payment/Receipt Voucher</SelectItem>
              <SelectItem value="sales_order">Sales Order</SelectItem>
              <SelectItem value="purchase_order">Purchase Order</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
              <SelectItem value="journal">Journal Entry</SelectItem>
              <SelectItem value="payment">Payment</SelectItem>
              <SelectItem value="receipt">Receipt</SelectItem>
              <SelectItem value="debit_note">Debit Note</SelectItem>
              <SelectItem value="credit_note">Credit Note</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Series Selection - NEW */}
        <div className="space-y-2">
          <FieldLabel 
            label="Numbering Series"
            required
            htmlFor="series"
            helpText={
              <div className="space-y-1">
                <p className="font-medium">Choose Document Series</p>
                <p>Select the numbering series for this transaction.</p>
                <p className="text-xs opacity-80 mt-1">🛡️ Shield = Authorization required</p>
                <p className="text-xs opacity-80">"Auto-Route" = Automatic checker assignment</p>
              </div>
            }
          />
          <Select 
            value={formData.seriesId}
            onValueChange={handleSeriesChange}
          >
            <SelectTrigger id="series">
              <SelectValue placeholder="Select series..." />
            </SelectTrigger>
            <SelectContent>
              {availableSeries
                .filter(s => s.type === formData.transactionType)
                .map((series) => (
                  <SelectItem key={series.id} value={series.id}>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono">{series.code}</span>
                      <span className="text-muted-foreground">-</span>
                      <span>{series.description}</span>
                      {series.requiresAuthorization && (
                        <Shield className="h-3 w-3 text-saffron ml-2" />
                      )}
                      {series.autoRouting && (
                        <Badge variant="outline" className="text-xs ml-1">Auto-Route</Badge>
                      )}
                    </div>
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
          
          {/* Series Authorization Info */}
          {selectedSeries && (
            <div className="mt-2 p-3 rounded-lg border bg-muted/30">
              <div className="flex items-start space-x-2">
                {selectedSeries.requiresAuthorization ? (
                  <>
                    <Shield className="h-4 w-4 text-saffron mt-0.5" />
                    <div className="flex-1 text-xs space-y-1">
                      <p className="font-medium text-saffron">Authorization Required</p>
                      {selectedSeries.autoRouting ? (
                        <p className="text-muted-foreground">
                          ✓ Auto-routing enabled - Will be automatically assigned to checker
                        </p>
                      ) : (
                        <p className="text-muted-foreground">
                          ⚠ Manual assignment - You'll need to select a checker
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <div className="flex-1 text-xs">
                      <p className="font-medium text-green-600">No Authorization Required</p>
                      <p className="text-muted-foreground">
                        Transaction will be posted directly
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Transaction Number */}
        <div className="space-y-2">
          <FieldLabel 
            label="Transaction Number"
            required
            htmlFor="transactionNumber"
            helpText="Enter a unique transaction number or leave blank for auto-generation based on the selected series."
          />
          <Input
            id="transactionNumber"
            placeholder={selectedSeries ? `e.g., ${selectedSeries.code}-001` : "e.g., INV-2024-001"}
            value={formData.transactionNumber}
            onChange={(e) => setFormData({ ...formData, transactionNumber: e.target.value })}
          />
        </div>

        {/* Amount */}
        <div className="space-y-2">
          <FieldLabel 
            label="Amount (₹)"
            required
            htmlFor="amount"
            helpText={
              <div className="space-y-1">
                <p className="font-medium">Transaction Amount</p>
                <p>Enter the total transaction amount. This determines which approval level will review your request.</p>
                <p className="text-xs opacity-80 mt-1">💡 Watch the "Predicted Approval Route" update automatically!</p>
              </div>
            }
          />
          <Input
            id="amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => {
              setFormData({ ...formData, amount: e.target.value });
              setAmount(e.target.value);
            }}
          />
          <InlineHelp>
            Amount will determine the approval route based on configured levels
          </InlineHelp>
        </div>

        {/* Predicted Routing Preview - NEW */}
        {predictedRoute && (
          <Card className="border-2 border-saffron/30 bg-gradient-to-br from-saffron/5 to-amber-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center space-x-2">
                <Info className="h-4 w-4 text-saffron" />
                <span>Predicted Approval Route</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 flex-1">
                  <Badge className="saffron-gradient text-white">
                    Level {predictedRoute.level}
                  </Badge>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-sm">{predictedRoute.name}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  <span>Will be assigned to:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {predictedRoute.approvers?.map((approver: string, idx: number) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {approver}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="text-xs text-muted-foreground pt-2 border-t">
                Amount range: ₹{predictedRoute.minAmount?.toLocaleString('en-IN')} - ₹{predictedRoute.maxAmount?.toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Risk Level */}
        <div className="space-y-2">
          <FieldLabel 
            label="Risk Level"
            htmlFor="riskLevel"
            helpText={
              <div className="space-y-1">
                <p className="font-medium">Transaction Risk Assessment</p>
                <p><strong>Low:</strong> Routine, low-value, or standard transactions</p>
                <p><strong>Medium:</strong> Regular business transactions with moderate risk</p>
                <p><strong>High:</strong> Large-value, unusual, or sensitive transactions requiring extra scrutiny</p>
              </div>
            }
          />
          <div className="flex gap-3">
            {(['low', 'medium', 'high'] as RiskLevel[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData({ ...formData, riskLevel: level })}
                className={`
                  flex-1 px-4 py-2 rounded-md border-2 transition-all
                  ${formData.riskLevel === level 
                    ? 'border-saffron bg-saffron/10' 
                    : 'border-border hover:border-saffron/50'
                  }
                `}
              >
                <Badge className={getRiskLevelColor(level)}>
                  {level.toUpperCase()}
                </Badge>
              </button>
            ))}
          </div>
          <InlineHelp>
            Higher risk levels may trigger additional approval requirements or notifications
          </InlineHelp>
        </div>

        {/* Comments */}
        <div className="space-y-2">
          <FieldLabel 
            label="Comments / Remarks"
            htmlFor="comments"
            helpText="Provide context, justification, or any relevant information that will help the approver make an informed decision."
          />
          <Textarea
            id="comments"
            placeholder="Add any relevant details or justification..."
            rows={4}
            value={formData.makerComments}
            onChange={(e) => setFormData({ ...formData, makerComments: e.target.value })}
          />
          <InlineHelp>
            💡 Tip: Include vendor name, purpose, or reference numbers for faster approval
          </InlineHelp>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleSubmit(true)}
            disabled={loading}
            className="flex-1"
          >
            <Save className="h-4 w-4 mr-2" />
            Save as Draft
          </Button>
          <Button
            type="button"
            onClick={() => handleSubmit(false)}
            disabled={loading}
            className="flex-1 bg-saffron hover:bg-saffron/90"
          >
            <Send className="h-4 w-4 mr-2" />
            Submit for Approval
          </Button>
        </div>

        {onCancel && (
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
            disabled={loading}
            className="w-full"
          >
            Cancel
          </Button>
        )}
      </div>
    </TraditionalCard>
  );
}